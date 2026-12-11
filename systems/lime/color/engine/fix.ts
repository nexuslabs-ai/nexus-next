import { clampChroma } from 'culori';

import { apcaLc, compositeOver, wcagRatio } from './measure.ts';
import { formatOklch } from './oklch-format.ts';
import { seedOklch } from './ramp.ts';
import { EDGE_RATIO, type Pair, TIER_FLOORS, type TokenMap } from './types.ts';

type TextPair = Extract<Pair, { kind: 'text' }>;
type EdgePair = Extract<Pair, { kind: 'edge' }>;
/** OKLCH lightness of black (0) or white (1). */
type Endpoint = 0 | 1;

const BISECT_STEPS = 12;
const MAX_ROUNDS = 4;

function color(map: TokenMap, name: string): string {
  const value = map[name];
  if (value === undefined) throw new Error(`fix: missing token '${name}'`);
  return value;
}

function stopsOf(pair: Pair): readonly string[] {
  return typeof pair.bg === 'string' ? [pair.bg] : pair.bg;
}

function floorOf(pair: Pair): number {
  return pair.kind === 'edge' ? EDGE_RATIO : TIER_FLOORS[pair.tier];
}

/** `input` at OKLCH lightness `l`, chroma clamped to P3. */
function withLightness(input: string, l: number): string {
  return formatOklch(clampChroma({ ...seedOklch(input), l }, 'oklch', 'p3'));
}

/** Narrow a failing and a passing bound; returns the passing value closest to `fail`. */
function bisect(
  fail: number,
  pass: number,
  reaches: (value: number) => boolean
): number {
  for (let i = 0; i < BISECT_STEPS; i++) {
    const middle = (fail + pass) / 2;
    if (reaches(middle)) pass = middle;
    else fail = middle;
  }
  return pass;
}

export class FixError extends Error {
  readonly pair: Pair;
  readonly measured: number;
  readonly floor: number;

  constructor(pair: Pair, measured: number) {
    const floor = floorOf(pair);
    super(
      `${pair.fg} on ${stopsOf(pair).join(', ')}: ${measured.toFixed(1)} < ${floor}`
    );
    this.name = 'FixError';
    this.pair = pair;
    this.measured = measured;
    this.floor = floor;
  }
}

function layerColors(map: TokenMap, pair: TextPair): string[] {
  return (pair.layers ?? []).map((name) => color(map, name));
}

/** Worst APCA Lc of `fg` across the pair's stops, each with the pair's layers painted over it. */
function textLc(map: TokenMap, pair: TextPair, fg: string): number {
  const layers = layerColors(map, pair);
  return Math.min(
    ...stopsOf(pair).map((stop) =>
      apcaLc(fg, compositeOver(color(map, stop), layers))
    )
  );
}

/** Text pairs: worst APCA Lc across stops, sheen blended. Edge pairs: WCAG ratio. */
export function measure(map: TokenMap, pair: Pair): number {
  if (pair.kind === 'edge')
    return wcagRatio(color(map, pair.fg), color(map, pair.bg));
  return textLc(map, pair, color(map, pair.fg));
}

export function passes(map: TokenMap, pair: Pair): boolean {
  return measure(map, pair) >= floorOf(pair);
}

/** Black or white, whichever leaves the larger worst margin over the floors. */
function pickEndpoint(
  map: TokenMap,
  pairs: readonly TextPair[],
  fg: string
): Endpoint {
  const worstMargin = (endpoint: Endpoint) =>
    Math.min(
      ...pairs.map(
        (pair) =>
          textLc(map, pair, withLightness(fg, endpoint)) -
          TIER_FLOORS[pair.tier]
      )
    );
  return worstMargin(1) > worstMargin(0) ? 1 : 0;
}

/** Move each stop the endpoint can't read on away from it, just far enough. */
function moveStops(
  map: TokenMap,
  pair: TextPair,
  fg: string,
  endpoint: Endpoint,
  locked: ReadonlySet<string>
): void {
  const best = withLightness(fg, endpoint);
  const layers = layerColors(map, pair);
  const readable = (stop: string) =>
    apcaLc(best, compositeOver(stop, layers)) >= TIER_FLOORS[pair.tier];
  const far = 1 - endpoint;
  for (const stop of stopsOf(pair)) {
    const current = color(map, stop);
    if (readable(current)) continue;
    const at = (l: number) => withLightness(current, l);
    if (locked.has(stop) || !readable(at(far)))
      throw new FixError(pair, textLc(map, pair, best));
    map[stop] = at(bisect(seedOklch(current).l, far, (l) => readable(at(l))));
  }
}

/** Solve one foreground against every text pair that shares it. */
function solveText(
  map: TokenMap,
  pairs: readonly TextPair[],
  locked: ReadonlySet<string>
): void {
  const failing = pairs.find((pair) => !passes(map, pair));
  if (!failing) return;
  const name = failing.fg;
  if (locked.has(name)) throw new FixError(failing, measure(map, failing));

  const fg = color(map, name);
  const endpoint = pickEndpoint(map, pairs, fg);
  for (const pair of pairs) moveStops(map, pair, fg, endpoint, locked);
  if (pairs.every((pair) => passes(map, pair))) return;

  const at = (l: number) => withLightness(fg, l);
  const readsEverywhere = (l: number) =>
    pairs.every((pair) => textLc(map, pair, at(l)) >= TIER_FLOORS[pair.tier]);
  map[name] = at(bisect(seedOklch(fg).l, endpoint, readsEverywhere));
}

/** Darken an edge on a light surface, lighten it on a dark one, until it reaches 3:1. */
function solveEdge(
  map: TokenMap,
  pair: EdgePair,
  locked: ReadonlySet<string>
): void {
  if (passes(map, pair)) return;
  if (locked.has(pair.fg)) throw new FixError(pair, measure(map, pair));

  const edge = color(map, pair.fg);
  const surface = color(map, pair.bg);
  const at = (l: number) => withLightness(edge, l);
  const reaches = (l: number) => wcagRatio(at(l), surface) >= EDGE_RATIO;
  const extreme: Endpoint =
    wcagRatio('#000000', surface) >= wcagRatio('#ffffff', surface) ? 0 : 1;
  if (!reaches(extreme))
    throw new FixError(pair, wcagRatio(at(extreme), surface));
  map[pair.fg] = at(bisect(seedOklch(edge).l, extreme, reaches));
}

function solveRound(
  map: TokenMap,
  pairs: readonly Pair[],
  locked: ReadonlySet<string>
): void {
  const solved = new Set<string>();
  for (const pair of pairs) {
    if (pair.kind === 'edge') {
      solveEdge(map, pair, locked);
      continue;
    }
    if (solved.has(pair.fg)) continue;
    solved.add(pair.fg);
    const shared = pairs.filter(
      (other): other is TextPair =>
        other.kind === 'text' && other.fg === pair.fg
    );
    solveText(map, shared, locked);
  }
}

/**
 * A copy of `map` in which every pair passes. Colors in `locked` never move.
 * Throws `FixError` for the first pair no move can make pass.
 */
export function fixColors(
  map: TokenMap,
  pairs: readonly Pair[],
  locked: ReadonlySet<string>
): TokenMap {
  const fixed = { ...map };
  // A stop moved for one foreground can break a pair solved earlier in the round.
  for (let round = 0; round < MAX_ROUNDS; round++) {
    if (pairs.every((pair) => passes(fixed, pair))) return fixed;
    solveRound(fixed, pairs, locked);
  }
  const failing = pairs.find((pair) => !passes(fixed, pair));
  if (failing) throw new FixError(failing, measure(fixed, failing));
  return fixed;
}
