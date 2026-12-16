// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import {
  colorMoves,
  comparedCount,
  movesMarkdown,
  summaryMarkdown,
} from './summary.ts';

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

  it('marks the dark action colors as rule outputs and the moved text as fixer moves', () => {
    const coral = colorMoves().filter(
      (move) => move.brand === 'coral' && move.mode === 'dark'
    );
    expect(coral).toContainEqual(
      expect.objectContaining({
        token: 'primary-background-active',
        movedBy: 'rule',
      })
    );
    expect(coral).toContainEqual(
      expect.objectContaining({ token: 'muted-foreground', movedBy: 'fixer' })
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
      /^Compared 256 colors \(.+\)\. \d+ differ by 0\.02 or more\.$/m
    );
  });

  it('keeps the GAPS.md block fresh', () => {
    const gaps = readFileSync(new URL('../GAPS.md', import.meta.url), 'utf8');
    expect(gaps).toContain(movesMarkdown(colorMoves(), comparedCount()));
  });
});

describe('summaryMarkdown', () => {
  it('counts the moves by brand and by cause, and the counts add up', () => {
    const moves = colorMoves();
    const text = summaryMarkdown(moves, comparedCount()).replace(/\n/g, ' ');
    const match = text.match(
      /^Of the (\d+) generated colors \(.+?\), (\d+) sit .+ By brand, that is (.+)\. The contrast fixer moved (\d+) of them, and (\d+) are rule outputs\.$/
    );
    expect(match).not.toBeNull();
    const [, compared, total, byBrand, fixer, rule] = match ?? [];
    expect(Number(compared)).toBe(comparedCount());
    expect(Number(total)).toBe(moves.length);
    expect(Number(fixer) + Number(rule)).toBe(moves.length);
    const brandCounts = (byBrand ?? '').match(/\d+/g)?.map(Number) ?? [];
    expect(brandCounts.reduce((sum, count) => sum + count, 0)).toBe(
      moves.length
    );
  });

  it('keeps the GAPS.md summary sentence fresh', () => {
    const gaps = readFileSync(new URL('../GAPS.md', import.meta.url), 'utf8');
    expect(gaps).toContain(summaryMarkdown(colorMoves(), comparedCount()));
  });
});
