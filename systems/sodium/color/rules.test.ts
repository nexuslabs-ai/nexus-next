// @vitest-environment node
import { differenceEuclidean, oklch, parse } from 'culori';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { brands } from './brands.ts';
import { evaluateRules, lockedTokens } from './engine/rules.ts';
import type { Mode } from './engine/types.ts';
import { type ColorToken, rules } from './rules.ts';

type Ledger = Record<string, string>;

/** Appendix A of the spec: each source token's value, per mode. */
function parseAppendix(path: string): Record<Mode, Ledger> {
  const appendix = readFileSync(new URL(path, import.meta.url), 'utf8').split(
    '## Appendix A'
  )[1];
  const rows = [
    ...(appendix ?? '').matchAll(
      /^\| `(--[^`]+)` \| `([^`]+)` \| `([^`]+)` \|$/gm
    ),
  ];
  return {
    light: Object.fromEntries(rows.map((row) => [row[1], row[2]])),
    dark: Object.fromEntries(rows.map((row) => [row[1], row[3]])),
  };
}

/** The spec value of `name`, with a `var(--x)` alias followed in the same mode. */
function resolve(ledger: Ledger, name: string): string {
  const value = ledger[name];
  if (value === undefined) throw new Error(`the spec has no ${name}`);
  const alias = /^var\((--[^)]+)\)$/.exec(value)?.[1];
  return alias === undefined ? value : resolve(ledger, alias);
}

const deltaE = differenceEuclidean('oklab');
const alphaOf = (color: string) => parse(color)?.alpha ?? 1;

/** OKLCH chroma above 0.05, with a hue from 345° through 0° to 30°. */
function isRed(color: string): boolean {
  const lch = oklch(color);
  if (!lch) throw new Error(`cannot parse ${color}`);
  const hue = lch.h ?? 0;
  return lch.c > 0.05 && (hue >= 345 || hue <= 30);
}

const appendix = parseAppendix('../spec/SODIUM.md');

/** Spec token → the color tokens that carry it. */
const SPEC_NAMES: Record<string, ColorToken[]> = {
  '--page': ['background'],
  '--panel': ['container', 'popover'],
  '--well': ['disabled'],
  '--hover': ['background-hover'],
  '--pressed': ['background-active'],
  '--scrim': ['overlay'],
  '--text-1': ['foreground'],
  '--text-2': ['muted-foreground'],
  '--text-3': ['muted-foreground-subtle'],
  '--text-disabled': ['disabled-foreground'],
  '--line': ['border-default'],
  '--line-faint': ['border-hairline'],
  '--field-bg': ['control-background'],
  '--field-hover': ['control-background-hover'],
  '--field-focus-bg': ['control-background-focus'],
  '--field-edge': ['control-border'],
  '--field-edge-hover': ['control-border-hover'],
  '--field-focus-edge': ['control-border-focus'],
  '--field-ring-hover': ['control-ring-hover'],
  '--field-ring-focus': ['control-ring-focus'],
  '--field-ring-fail': ['error-ring'],
  '--focus': ['focus-default'],
  '--primary-bg': ['primary-background'],
  '--primary-hover': ['primary-background-hover'],
  '--primary-pressed': ['primary-background-active'],
  '--primary-text': ['primary-foreground'],
  '--primary-edge': ['primary-border'],
  '--primary-edge-hover': ['primary-border-hover'],
  '--primary-light': ['primary-light'],
  '--primary-light-hover': ['primary-light-hover'],
  '--primary-ring': ['primary-ring'],
  '--secondary-bg': ['secondary-background'],
  '--secondary-hover': ['secondary-background-hover'],
  '--secondary-pressed': ['secondary-background-active'],
  '--secondary-edge': ['secondary-border'],
  '--secondary-edge-hover': ['secondary-border-hover'],
  '--secondary-light': ['secondary-light'],
  '--secondary-light-hover': ['secondary-light-hover'],
  '--secondary-ring': ['secondary-ring'],
  '--fail': ['error-border'],
  '--fail-text': ['error-subtle-foreground'],
  '--fail-tint': ['error-subtle'],
};

/** Tokens with no spec value: the share of each button light that reaches the label. */
const LABEL_LAYERS: ColorToken[] = [
  'primary-light-label',
  'primary-light-label-hover',
  'secondary-light-label',
  'secondary-light-label-hover',
];

/** Tokens whose rule deliberately leaves the spec value. Each has a GAPS.md entry. */
const DEVIATIONS = new Set<string>([
  'light control-border',
  'dark control-border',
  'light control-border-hover',
  'dark control-border-hover',
]);

describe('rules', () => {
  it('carries a spec token in every color token but the label layers', () => {
    expect(
      new Set([...Object.values(SPEC_NAMES).flat(), ...LABEL_LAYERS])
    ).toEqual(new Set(Object.keys(rules.light)));
  });

  it('reproduces the spec for its own yellow before the fixer runs', () => {
    for (const mode of ['light', 'dark'] as const) {
      const map = evaluateRules('#ffd400', rules, mode);
      for (const [source, tokens] of Object.entries(SPEC_NAMES))
        for (const token of tokens) {
          if (DEVIATIONS.has(`${mode} ${token}`)) continue;
          const spec = resolve(appendix[mode], source);
          const value = map[token] ?? '';
          expect(deltaE(value, spec), `${mode} ${token}`).toBeLessThan(0.03);
          expect(alphaOf(value), `${mode} ${token} alpha`).toBe(alphaOf(spec));
        }
    }
  });

  it('sets each label layer at 30% of its light', () => {
    for (const mode of ['light', 'dark'] as const) {
      const map = evaluateRules('#ffd400', rules, mode);
      for (const layer of LABEL_LAYERS) {
        const light = layer.replace('-label', '');
        expect(alphaOf(map[layer] ?? ''), `${mode} ${layer}`).toBeCloseTo(
          0.3 * alphaOf(map[light] ?? ''),
          3
        );
      }
    }
  });

  it('evaluates for every listed brand in both modes', () => {
    for (const { value } of brands)
      for (const mode of ['light', 'dark'] as const)
        expect(() => evaluateRules(value, rules, mode)).not.toThrow();
  });

  it('locks only the light brand fill', () => {
    expect([...lockedTokens(rules, 'light')]).toEqual(['primary-background']);
    expect([...lockedTokens(rules, 'dark')]).toEqual([]);
  });

  it('lists the spec yellow first and no red', () => {
    expect(brands[0].value).toBe('#ffd400');
    for (const { value } of brands) expect(isRed(value)).toBe(false);
  });
});
