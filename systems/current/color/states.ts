import { differenceEuclidean, oklab } from 'culori';

import { compositeOver, isOpaque, wcagRatio } from './engine/measure.ts';
import type { Mode, Pair, TokenMap } from './engine/types.ts';

export const STATE_DISTANCE = 0.02;
export const TEXT_RATIO = 4.5;

export type Direction = 'lighter' | 'darker';
export type Ladder<Token extends string = string> = {
  name: string;
  steps: readonly Token[];
  /** Direction of each step to the next, per mode. Without it only distance is checked. */
  order?: Record<Mode, readonly Direction[]>;
};
type TextPair = Extract<Pair, { kind: 'text' }>;

const oklabDistance = differenceEuclidean('oklab');

export class FloorError extends Error {
  readonly problems: string[];

  constructor(problems: string[]) {
    super(problems.join('\n'));
    this.name = 'FloorError';
    this.problems = problems;
  }
}

function color(map: TokenMap, name: string): string {
  const value = map[name];
  if (value === undefined) throw new Error(`states: missing token '${name}'`);
  return value;
}

function opaque(map: TokenMap, name: string, owner: string): string {
  const value = color(map, name);
  if (!isOpaque(value)) {
    throw new Error(
      `states: ${owner} needs an opaque '${name}', got '${value}'`
    );
  }
  return value;
}

function lightness(value: string): number {
  const converted = oklab(value);
  if (!converted) throw new Error(`states: cannot parse color '${value}'`);
  return converted.l;
}

/** Neighbouring steps of each ladder that sit under STATE_DISTANCE apart or step the wrong way. */
export function ladderProblems(
  map: TokenMap,
  ladders: readonly Ladder[],
  mode: Mode
): string[] {
  if (ladders.length === 0) throw new Error('states: no ladders to check');
  const problems: string[] = [];
  for (const ladder of ladders) {
    if (ladder.steps.length < 2) {
      throw new Error(`states: ladder '${ladder.name}' needs at least 2 steps`);
    }
    const directions = ladder.order?.[mode];
    if (directions && directions.length !== ladder.steps.length - 1) {
      throw new Error(
        `states: ladder '${ladder.name}' has ${directions.length} ${mode} directions for ${ladder.steps.length} steps`
      );
    }
    ladder.steps.slice(1).forEach((next, i) => {
      const from = ladder.steps[i] as string;
      const owner = `${ladder.name} ${mode}`;
      const before = opaque(map, from, owner);
      const after = opaque(map, next, owner);
      const distance = oklabDistance(before, after);
      if (distance < STATE_DISTANCE) {
        problems.push(
          `${owner} ${from}→${next} ${distance.toFixed(3)} < ${STATE_DISTANCE}`
        );
      }
      const expected = directions?.[i];
      if (!expected) return;
      const actual =
        lightness(after) > lightness(before) ? 'lighter' : 'darker';
      if (actual !== expected) {
        problems.push(`${owner} ${from}→${next} should be ${expected}`);
      }
    });
  }
  return problems;
}

function nameOf(pair: TextPair): string {
  const stops = typeof pair.bg === 'string' ? [pair.bg] : pair.bg;
  return `${pair.fg} on ${stops.join(', ')}`;
}

/** Worst WCAG 2 ratio of the pair's foreground across its stops, layers painted over each. */
export function textRatio(map: TokenMap, pair: TextPair): number {
  const owner = nameOf(pair);
  const stops = typeof pair.bg === 'string' ? [pair.bg] : pair.bg;
  if (stops.length === 0)
    throw new Error(`states: ${pair.fg} has no background`);
  const fg = opaque(map, pair.fg, owner);
  const layers = (pair.layers ?? []).map((name) => color(map, name));
  return Math.min(
    ...stops.map((stop) =>
      wcagRatio(fg, compositeOver(opaque(map, stop, owner), layers))
    )
  );
}

/** One line per text pair under TEXT_RATIO; edge pairs are skipped. */
export function textRatioProblems(
  map: TokenMap,
  pairs: readonly Pair[]
): string[] {
  const textPairs = pairs.filter((pair) => pair.kind === 'text');
  if (textPairs.length === 0) throw new Error('states: no text pairs to check');
  const problems: string[] = [];
  for (const pair of textPairs) {
    const ratio = textRatio(map, pair);
    if (ratio < TEXT_RATIO) {
      problems.push(
        `${nameOf(pair)}: ratio ${ratio.toFixed(2)} < ${TEXT_RATIO}`
      );
    }
  }
  return problems;
}
