// @vitest-environment node
import { oklab } from 'culori';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { values } from '../values.ts';

import { brands } from './brands.ts';
import { passes } from './engine/fix.ts';
import { ladders, pairs } from './pairs.ts';
import { generatePalette, tokensCss } from './palette.ts';
import { RECIPE_TOKENS, recipePalette } from './recipe.ts';
import { ladderProblems, textRatio } from './states.ts';
import { fixerMoves, movesBlock } from './summary.ts';

const MODES = ['light', 'dark'] as const;

function lightness(color: string): number {
  const converted = oklab(color);
  if (!converted) throw new Error(`cannot parse ${color}`);
  return converted.l;
}

describe('generatePalette', () => {
  it('keeps the picked brand exact in light mode', () => {
    expect(brands.length).toBeGreaterThan(0);
    for (const { value } of brands)
      expect(generatePalette(value).light['primary-background']).toBe(value);
  });

  it('passes every pair for every listed brand color', () => {
    let checked = 0;
    for (const { value } of brands) {
      const palette = generatePalette(value);
      for (const mode of MODES)
        for (const pair of pairs[mode]) {
          checked++;
          expect(
            passes(palette[mode], pair),
            `${value} ${mode} ${pair.fg}`
          ).toBe(true);
        }
    }
    expect(checked, 'pairs checked').toBeGreaterThan(100);
  });

  it('passes WCAG AA for every text pair and brand', () => {
    let checked = 0;
    for (const { value } of brands) {
      const palette = generatePalette(value);
      for (const mode of MODES)
        for (const pair of pairs[mode])
          if (pair.kind === 'text') {
            checked++;
            expect(
              textRatio(palette[mode], pair),
              `${value} ${mode} ${pair.fg} on ${pair.bg}`
            ).toBeGreaterThanOrEqual(4.5);
          }
    }
    expect(checked, 'text pairs checked').toBeGreaterThan(100);
  });

  it('keeps every state ladder apart and in the recipe order for every brand', () => {
    for (const { value } of brands) {
      const palette = generatePalette(value);
      for (const mode of MODES)
        expect(
          ladderProblems(palette[mode], ladders, mode),
          `${value} ${mode}`
        ).toEqual([]);
    }
  });

  it('unreadable brand color throws', () => {
    expect(() => generatePalette('#14b8a6')).toThrow(
      /primary-foreground on primary-background/
    );
  });
});

describe('pairs', () => {
  it('checks InputGroup addon text as ui text on every field fill', () => {
    // Rest and focus, hover, read-only and invalid.
    const fieldFills = [
      'control-background',
      'background-hover',
      'muted',
      'error-subtle',
    ];
    for (const mode of MODES)
      for (const bg of fieldFills)
        expect(pairs[mode], `${mode} muted-foreground on ${bg}`).toContainEqual(
          { kind: 'text', fg: 'muted-foreground', bg, tier: 'ui' }
        );
  });
});

describe('ladders', () => {
  it('declares each ladder order as the recipe values give it', () => {
    const recipe = recipePalette();
    const roleOf = new Map(
      Object.entries(RECIPE_TOKENS).flatMap(([role, tokens]) =>
        tokens.map((token) => [token as string, role] as const)
      )
    );
    const recipeLightness = (token: string, mode: 'light' | 'dark') => {
      const role = roleOf.get(token);
      if (role === undefined) throw new Error(`${token} has no recipe role`);
      const color = recipe[role]?.[mode];
      if (color === undefined) throw new Error(`no recipe color for ${role}`);
      return lightness(color);
    };

    const ordered = ladders.filter((ladder) => ladder.order);
    expect(ordered.length, 'ordered ladders').toBeGreaterThan(0);
    let checked = 0;
    for (const ladder of ordered)
      for (const mode of MODES)
        ladder.steps.slice(1).forEach((next, i) => {
          const from = ladder.steps[i] as string;
          const actual =
            recipeLightness(next, mode) > recipeLightness(from, mode)
              ? 'lighter'
              : 'darker';
          expect(actual, `${ladder.name} ${mode} ${from}→${next}`).toBe(
            ladder.order?.[mode][i]
          );
          checked++;
        });
    expect(checked, 'ordered steps checked').toBeGreaterThan(20);
  });

  it('gives every Button and Input variant a ladder', () => {
    const names = ladders.map((ladder) => ladder.name);
    for (const name of [
      'default',
      'secondary',
      'destructive',
      'error',
      'link',
      'field',
    ])
      expect(names).toContain(name);
    for (const surface of ['background', 'container', 'popover', 'muted'])
      expect(names).toEqual(
        expect.arrayContaining([
          `neutral on ${surface}`,
          `ghost field on ${surface}`,
        ])
      );
  });
});

describe('fixerMoves', () => {
  // No move at all is a valid result, so only the brands it compares must
  // be non-empty.
  it('lists every fixer move and nothing it did not move', () => {
    expect(brands.length, 'brands compared').toBeGreaterThan(0);
    const moves = fixerMoves();
    for (const move of moves)
      expect(
        move.distance,
        `${move.brand} ${move.mode} ${move.token}`
      ).toBeGreaterThanOrEqual(0.02);
    expect(
      readFileSync(new URL('../GAPS.md', import.meta.url), 'utf8')
    ).toContain(movesBlock(moves));
  });
});

/** Each `{ … }` block of the CSS as a map of its custom properties. */
function blocksOf(css: string): Record<string, string>[] {
  return [...css.matchAll(/\{([^}]*)\}/g)].map(([, body]) =>
    Object.fromEntries(
      [...(body ?? '').matchAll(/(--[\w-]+): ([^;]+);/g)].map(
        ([, name, value]) => [name, value]
      )
    )
  );
}

describe('tokensCss', () => {
  it('writes tokens without the system name', () => {
    const css = tokensCss(generatePalette('#66d8ee'), values);
    expect(css).toContain('--nx-color-primary-background: #66d8ee');
    const names = [...css.matchAll(/(--[\w-]+):/g)].map(([, name]) => name);
    expect(names.length, 'token names').toBeGreaterThan(50);
    for (const name of names) expect(name).not.toMatch(/current|lime|sodium/i);
  });

  it('writes every value in light and only the changed ones in dark', () => {
    const palette = generatePalette('#66d8ee');
    const [light = {}, dark = {}] = blocksOf(tokensCss(palette, values));
    const darkMode = { ...light, ...dark };
    for (const mode of MODES) {
      const resolved = mode === 'light' ? light : darkMode;
      for (const [name, value] of Object.entries(palette[mode]))
        expect(resolved[`--nx-color-${name}`], `${mode} ${name}`).toBe(value);
      for (const [name, value] of Object.entries(values[mode]))
        expect(resolved[name], `${mode} ${name}`).toBe(value);
    }
    for (const [name, value] of Object.entries(dark))
      expect(value, name).not.toBe(light[name]);
    expect(dark).toHaveProperty('--nx-color-background');
    expect(dark).not.toHaveProperty('--nx-control-height-md');
  });
});
