// @vitest-environment node
import { differenceEuclidean, oklch, parse } from 'culori';
import { describe, expect, it } from 'vitest';

import { brands } from './brands.ts';
import { evaluateRules, lockedTokens } from './engine/rules.ts';
import { readRecipe, readRecipePalette, RECIPE_ROLES } from './recipe.ts';
import { rules } from './rules.ts';

const deltaE = differenceEuclidean('oklab');
const alphaOf = (color: string) => parse(color)?.alpha ?? 1;

function hueOf(color: string): { chroma: number; hue: number } {
  const lch = oklch(color);
  if (!lch) throw new Error(`cannot parse ${color}`);
  return { chroma: lch.c, hue: lch.h ?? 0 };
}

/** OKLCH chroma above 0.05, with a hue from 345° through 0° to 30°. */
function isRed(color: string): boolean {
  const { chroma, hue } = hueOf(color);
  return chroma > 0.05 && (hue >= 345 || hue <= 30);
}

/** OKLCH chroma above 0.05, with a hue from 120° to 180°. */
function isGreen(color: string): boolean {
  const { chroma, hue } = hueOf(color);
  return chroma > 0.05 && hue >= 120 && hue <= 180;
}

const palette = readRecipePalette();

/** Tokens whose rule deliberately leaves the recipe value. Each has a GAPS.md entry. */
const DEVIATIONS = new Set<string>(['dark primary-background-active']);

/** Tokens with no recipe palette role. */
const GAP_TOKENS = [
  'overlay',
  'error-subtle-hover',
  'error-subtle-active',
  'primary-ramp-300',
  'primary-ramp-200',
];

describe('rules', () => {
  it('reads all 25 recipe roles', () => {
    expect(Object.keys(palette.light)).toHaveLength(25);
    expect(Object.keys(palette.dark)).toHaveLength(25);
  });

  it('maps every recipe role, and every token comes from a role or a listed gap', () => {
    expect(new Set(Object.keys(RECIPE_ROLES))).toEqual(
      new Set(Object.keys(palette.light))
    );
    expect(
      new Set([...Object.values(RECIPE_ROLES).flat(), ...GAP_TOKENS])
    ).toEqual(new Set(Object.keys(rules.light)));
    expect(new Set(Object.keys(rules.dark))).toEqual(
      new Set(Object.keys(rules.light))
    );
  });

  it('reproduces the recipe for coral before the fixer runs', () => {
    let compared = 0;
    for (const mode of ['light', 'dark'] as const) {
      const map = evaluateRules('#a7352a', rules, mode);
      for (const [role, tokens] of Object.entries(RECIPE_ROLES))
        for (const token of tokens) {
          if (DEVIATIONS.has(`${mode} ${token}`)) continue;
          expect(
            deltaE(map[token] ?? '', palette[mode][role] ?? ''),
            `${mode} ${token}`
          ).toBeLessThan(0.03);
          compared++;
        }
    }
    expect(compared).toBeGreaterThan(50);
  });

  it('steps the error fills apart by at least 0.03 for coral', () => {
    let compared = 0;
    for (const mode of ['light', 'dark'] as const) {
      const map = evaluateRules('#a7352a', rules, mode);
      const steps = [
        map['error-subtle'],
        map['error-subtle-hover'],
        map['error-subtle-active'],
      ];
      for (let i = 1; i < steps.length; i++) {
        expect(
          deltaE(steps[i - 1] ?? '', steps[i] ?? ''),
          `${mode} step ${i}`
        ).toBeGreaterThanOrEqual(0.03);
        compared++;
      }
    }
    expect(compared).toBe(4);
  });

  it('uses the recipe scrim in both modes', () => {
    const scrim = /Scrim is (rgba\([^)]*\)) in both themes/.exec(
      readRecipe()
    )?.[1];
    expect(scrim).toBeDefined();
    for (const mode of ['light', 'dark'] as const) {
      const overlay = evaluateRules('#a7352a', rules, mode).overlay ?? '';
      expect(deltaE(overlay, scrim ?? '')).toBe(0);
      expect(alphaOf(overlay)).toBe(alphaOf(scrim ?? ''));
    }
  });

  it('evaluates for every listed brand in both modes', () => {
    expect(brands).toHaveLength(4);
    for (const { value } of brands)
      for (const mode of ['light', 'dark'] as const)
        expect(() => evaluateRules(value, rules, mode)).not.toThrow();
  });

  it('locks only the light brand fill', () => {
    expect([...lockedTokens(rules, 'light')]).toEqual(['primary-background']);
    expect([...lockedTokens(rules, 'dark')]).toEqual([]);
  });

  it('lists the recipe coral first, and no other brand is red or green', () => {
    expect(brands[0].value).toBe('#a7352a');
    expect(brands.slice(1)).toHaveLength(3);
    for (const { value } of brands.slice(1)) {
      expect(isRed(value), value).toBe(false);
      expect(isGreen(value), value).toBe(false);
    }
  });
});
