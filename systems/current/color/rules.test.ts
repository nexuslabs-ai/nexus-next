// @vitest-environment node
import { differenceEuclidean, oklch, parse } from 'culori';
import { describe, expect, it } from 'vitest';

import { brands } from './brands.ts';
import { evaluateRules, lockedTokens } from './engine/rules.ts';
import { RECIPE_TOKENS, recipePalette } from './recipe.ts';
import { type ColorToken, rules } from './rules.ts';

const deltaE = differenceEuclidean('oklab');
const alphaOf = (color: string) => parse(color)?.alpha ?? 1;

/** OKLCH chroma above 0.05, with a hue from 345° through 0° to 30°. */
function isRed(color: string): boolean {
  const lch = oklch(color);
  if (!lch) throw new Error(`cannot parse ${color}`);
  const hue = lch.h ?? 0;
  return lch.c > 0.05 && (hue >= 345 || hue <= 30);
}

function lightnessOf(color: string): number {
  const lch = oklch(color);
  if (!lch) throw new Error(`cannot parse ${color}`);
  return lch.l;
}

/** The recipe's Semantic colors table plus the Dialog scrim: role → { light, dark }. */
const recipe = recipePalette();

/** Tokens with no recipe value. Each has a GAPS.md entry. */
const FLOOR_TOKENS: ColorToken[] = [
  'error-subtle-hover',
  'error-subtle-active',
  'primary-subtle-foreground-hover',
  'primary-subtle-foreground-active',
];

/** Tokens whose rule deliberately leaves the recipe value. Each has a GAPS.md entry. */
const DEVIATIONS = new Set<string>([]);

describe('rules', () => {
  it('reads every recipe role', () => {
    expect(Object.keys(recipe).length).toBeGreaterThanOrEqual(26);
    expect(new Set(Object.keys(RECIPE_TOKENS))).toEqual(
      new Set(Object.keys(recipe))
    );
  });

  it('carries a recipe role in every token but the floor tokens', () => {
    const named = Object.values(RECIPE_TOKENS).flat();
    expect(named.length).toBeGreaterThan(0);
    expect(new Set([...named, ...FLOOR_TOKENS])).toEqual(
      new Set(Object.keys(rules.light))
    );
    expect(Object.keys(rules.dark).sort()).toEqual(
      Object.keys(rules.light).sort()
    );
  });

  it('reproduces the recipe for cyan before the fixer runs', () => {
    let checked = 0;
    for (const mode of ['light', 'dark'] as const) {
      const map = evaluateRules('#66d8ee', rules, mode);
      for (const [role, tokens] of Object.entries(RECIPE_TOKENS))
        for (const token of tokens) {
          if (DEVIATIONS.has(`${mode} ${token}`)) continue;
          const spec = (recipe[role] as { light: string; dark: string })[mode];
          const value = map[token] ?? '';
          expect(deltaE(value, spec), `${mode} ${token}`).toBeLessThan(0.03);
          expect(alphaOf(value), `${mode} ${token} alpha`).toBe(alphaOf(spec));
          checked += 1;
        }
    }
    expect(checked).toBeGreaterThan(60);
  });

  it('evaluates for every listed brand in both modes', () => {
    expect(brands.length).toBeGreaterThan(0);
    for (const { value } of brands)
      for (const mode of ['light', 'dark'] as const)
        expect(() => evaluateRules(value, rules, mode)).not.toThrow();
  });

  it('locks only the light brand fill', () => {
    expect([...lockedTokens(rules, 'light')]).toEqual(['primary-background']);
    expect([...lockedTokens(rules, 'dark')]).toEqual([]);
  });

  it('lists the recipe cyan first, one dark color, one mid-tone and no red', () => {
    expect(brands[0].value).toBe(recipe.action?.light.toLowerCase());
    const lightness = brands.map(({ value }) => lightnessOf(value));
    expect(lightness.filter((l) => l < 0.4)).toHaveLength(1);
    expect(
      lightness.filter((l) => l >= 0.4 && l <= 0.7).length
    ).toBeGreaterThanOrEqual(1);
    for (const { value } of brands) expect(isRed(value)).toBe(false);
  });
});
