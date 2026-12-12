import { clampChroma, parse } from 'culori';

import { apcaLc, compositeOver, wcagRatio } from './measure.ts';
import { formatOklch } from './oklch-format.ts';
import { seedOklch } from './ramp.ts';
import { EDGE_RATIO, type Pair, TIER_FLOORS, type TokenMap } from './types.ts';

type TextPair = Extract<Pair, { kind: 'text' }>;
type EdgePair = Extract<Pair, { kind: 'edge' }>;
/** Dark (0) or light (1) side; also the OKLCH lightness of black or white. */
type Side = 0 | 1;

const SIDES: readonly Side[] = [0, 1];
const BISECT_STEPS = 12;
const MAX_ROUNDS = 4;
/** Each passing pair a plan breaks costs as much as half the lightness range of move. */
const BROKEN_PAIR_COST = 0.5;

function color(map: TokenMap, name: string): string {
  const value = map[name];
  if (value === undefined) throw new Error(`fix: missing token '${name}'`);
  return value;
}

function stopsOf(pair: Pair): readonly string[] {
  const stops = typeof pair.bg === 'string' ? [pair.bg] : pair.bg;
  if (stops.length === 0) throw new Error(`fix: ${pair.fg} has no background`);
  return stops;
}

function nameOf(pair: Pair): string {
  return `${pair.fg} on ${stopsOf(pair).join(', ')}`;
}

/**
 * A pair's foreground or stop. Contrast measures ignore alpha, so only the
 * pair's layers may be translucent.
 */
function opaqueColor(map: TokenMap, name: string, pair: Pair): string {
  const value = color(map, name);
  if ((parse(value)?.alpha ?? 1) < 1) {
    throw new Error(
      `fix: ${nameOf(pair)} needs an opaque '${name}', got '${value}'`
    );
  }
  return value;
}

function floorOf(pair: Pair): number {
  return pair.kind === 'edge' ? EDGE_RATIO : TIER_FLOORS[pair.tier];
}

/** `input` at OKLCH lightness `l`, chroma clamped to sRGB so it renders as measured. */
function withLightness(input: string, l: number): string {
  return formatOklch(clampChroma({ ...seedOklch(input), l }, 'oklch', 'rgb'));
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
    // Rounded down, so a near miss never prints as the floor itself.
    const shown = (Math.floor(measured * 10) / 10).toFixed(1);
    super(`${nameOf(pair)}: ${shown} < ${floor}`);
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
      apcaLc(fg, compositeOver(opaqueColor(map, stop, pair), layers))
    )
  );
}

/** Text pairs: worst APCA Lc across stops, sheen blended. Edge pairs: WCAG ratio. */
export function measure(map: TokenMap, pair: Pair): number {
  const fg = opaqueColor(map, pair.fg, pair);
  if (pair.kind === 'edge')
    return wcagRatio(fg, opaqueColor(map, pair.bg, pair));
  return textLc(map, pair, fg);
}

export function passes(map: TokenMap, pair: Pair): boolean {
  return measure(map, pair) >= floorOf(pair);
}

/** Total OKLCH lightness distance across every color `plan` changed. */
function moveSize(map: TokenMap, plan: TokenMap): number {
  let total = 0;
  for (const [name, value] of Object.entries(plan)) {
    const before = color(map, name);
    if (value === before) continue;
    total += Math.abs(seedOklch(value).l - seedOklch(before).l);
  }
  return total;
}

/** Total lightness move, plus a penalty for each passing pair `plan` breaks. */
function planCost(
  map: TokenMap,
  plan: TokenMap,
  pairs: readonly Pair[]
): number {
  const broken = pairs.filter(
    (pair) => passes(map, pair) && !passes(plan, pair)
  ).length;
  return moveSize(map, plan) + BROKEN_PAIR_COST * broken;
}

/** Move each stop `reader` can't read on toward `far`, just far enough. */
function moveStops(
  plan: TokenMap,
  pair: TextPair,
  reader: string,
  far: Side,
  locked: ReadonlySet<string>
): FixError | undefined {
  const layers = layerColors(plan, pair);
  const readable = (stop: string) =>
    apcaLc(reader, compositeOver(stop, layers)) >= TIER_FLOORS[pair.tier];
  for (const stop of stopsOf(pair)) {
    const current = opaqueColor(plan, stop, pair);
    if (readable(current)) continue;
    if (locked.has(stop)) return new FixError(pair, textLc(plan, pair, reader));
    const at = (l: number) => withLightness(current, l);
    if (!readable(at(far)))
      return new FixError(
        pair,
        textLc({ ...plan, [stop]: at(far) }, pair, reader)
      );
    plan[stop] = at(bisect(seedOklch(current).l, far, (l) => readable(at(l))));
  }
  return undefined;
}

/**
 * The map with `fg` reading as `side` text on all its pairs, or the pair that blocks it.
 * An unlocked fg is checked at black or white, its stops move away from it, then it
 * moves the least distance that passes. A locked fg stays and only its stops move.
 */
function planText(
  map: TokenMap,
  fg: string,
  pairs: readonly TextPair[],
  side: Side,
  locked: ReadonlySet<string>
): TokenMap | FixError {
  const current = color(map, fg);
  const reader = locked.has(fg) ? current : withLightness(current, side);
  const plan = { ...map };
  for (const pair of pairs) {
    const blocked = moveStops(plan, pair, reader, side === 0 ? 1 : 0, locked);
    if (blocked) return blocked;
  }
  if (locked.has(fg) || pairs.every((pair) => passes(plan, pair))) return plan;

  const at = (l: number) => withLightness(current, l);
  const readsEverywhere = (l: number) =>
    pairs.every((pair) => textLc(plan, pair, at(l)) >= TIER_FLOORS[pair.tier]);
  plan[fg] = at(bisect(seedOklch(current).l, side, readsEverywhere));
  return plan;
}

/**
 * Solve one foreground against every text pair that shares it. Of the dark and light
 * plans that need no locked color moved, take the cheaper one. Throw only when
 * neither plan is possible.
 */
function solveText(
  map: TokenMap,
  fg: string,
  pairs: readonly TextPair[],
  allPairs: readonly Pair[],
  locked: ReadonlySet<string>
): void {
  if (pairs.every((pair) => passes(map, pair))) return;

  const plans = SIDES.map((side) => planText(map, fg, pairs, side, locked));
  const feasible = plans.filter(
    (plan): plan is TokenMap => !(plan instanceof FixError)
  );
  const errors = plans.filter(
    (plan): plan is FixError => plan instanceof FixError
  );
  if (feasible.length === 0)
    throw errors.reduce((a, b) =>
      b.measured - b.floor > a.measured - a.floor ? b : a
    );

  const best = feasible.reduce((a, b) =>
    planCost(map, b, allPairs) < planCost(map, a, allPairs) ? b : a
  );
  Object.assign(map, best);
}

/**
 * Move an edge away from its surface until it reaches 3:1, on its own side first.
 * Throws when the edge is locked or reaches 3:1 at neither black nor white.
 */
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
  const ownSide: Side = seedOklch(edge).l > seedOklch(surface).l ? 1 : 0;
  const extreme = [ownSide, 1 - ownSide].find(reaches);
  if (extreme === undefined) {
    const best = Math.max(...SIDES.map((side) => wcagRatio(at(side), surface)));
    throw new FixError(pair, best);
  }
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
    solveText(map, pair.fg, shared, pairs, locked);
  }
}

/**
 * A copy of `map` in which every pair passes. Colors in `locked` never move.
 * Throws `FixError` when a foreground can read as neither dark nor light text
 * without moving a locked color, when an edge is locked or can reach 3:1 at
 * neither extreme, or when pairs that share colors still conflict after four
 * rounds.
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
