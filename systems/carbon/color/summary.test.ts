// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { colorMoves, comparedCount, movesMarkdown } from './summary.ts';

describe('colorMoves', () => {
  it('lists the deliberate dark pressed move for coral against the recipe', () => {
    expect(colorMoves()).toContainEqual(
      expect.objectContaining({
        brand: 'coral',
        mode: 'dark',
        token: 'primary-background-active',
        reference: 'recipe',
      })
    );
  });

  it('lists only moves of 0.02 or more', () => {
    const moves = colorMoves();
    expect(moves.length).toBeGreaterThan(0);
    for (const move of moves)
      expect(move.distance).toBeGreaterThanOrEqual(0.02);
  });
});

describe('movesMarkdown', () => {
  it('states how many colors it compared', () => {
    expect(movesMarkdown(colorMoves(), 256)).toMatch(
      /^Compared 256 colors \(.+\); \d+ differ by 0\.02 or more\.$/m
    );
  });

  it('keeps the GAPS.md block fresh', () => {
    const gaps = readFileSync(new URL('../GAPS.md', import.meta.url), 'utf8');
    expect(gaps).toContain(movesMarkdown(colorMoves(), comparedCount()));
  });
});
