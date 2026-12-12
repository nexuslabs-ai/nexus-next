import { describe, expect, it } from 'vitest';

import { values } from '../values.ts';

import { brands } from './brands.ts';
import { passes } from './engine/fix.ts';
import { seedOklch } from './engine/ramp.ts';
import { pairs } from './pairs.ts';
import { generatePalette, tokensCss } from './palette.ts';

describe('generatePalette', () => {
  it('keeps the picked brand exact in light mode', () => {
    for (const { value } of brands)
      expect(generatePalette(value).light['primary-background']).toBe(value);
  });

  it('passes every pair for every listed brand color', () => {
    for (const { value } of brands) {
      const palette = generatePalette(value);
      for (const mode of ['light', 'dark'] as const)
        for (const pair of pairs[mode])
          expect(
            passes(palette[mode], pair),
            `${value} ${mode} ${pair.fg}`
          ).toBe(true);
    }
  });

  it('navy label flips to white', () => {
    const light = generatePalette('#1e3a8a').light;
    expect(seedOklch(light['primary-foreground'] ?? '').l).toBeGreaterThan(0.9);
  });

  it('unreadable brand color throws', () => {
    expect(() => generatePalette('#14b8a6')).toThrow(
      /primary-foreground on primary-background/
    );
  });
});

describe('pairs', () => {
  it('every glow label pair lists its stops and sheen', () => {
    for (const mode of ['light', 'dark'] as const)
      for (const family of ['primary', 'error'])
        for (const state of ['', '-lit', '-press']) {
          const fg = `${family}-foreground`;
          const bg = [
            `${family}-glow-from${state}`,
            `${family}-glow-to${state}`,
          ];
          const bloom = `${family}-glow-${state === '-lit' ? 'bloom-lit' : 'bloom'}`;
          const pair = { kind: 'text', fg, bg, tier: 'ui' };
          expect(pairs[mode]).toContainEqual(pair);
          expect(pairs[mode]).toContainEqual({ ...pair, layers: [bloom] });
        }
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
    const css = tokensCss(generatePalette('#e4f222'), values);
    expect(css).toContain('--nx-color-primary-background: #e4f222');
    expect(css).not.toMatch(/lime/i);
  });

  it('writes every value in light and only the changed ones in dark', () => {
    const palette = generatePalette('#e4f222');
    const [light = {}, dark = {}] = blocksOf(tokensCss(palette, values));
    const darkMode = { ...light, ...dark };
    for (const mode of ['light', 'dark'] as const) {
      const resolved = mode === 'light' ? light : darkMode;
      for (const [name, value] of Object.entries(palette[mode]))
        expect(resolved[`--nx-color-${name}`], `${mode} ${name}`).toBe(value);
      for (const [name, value] of Object.entries(values[mode]))
        expect(resolved[name], `${mode} ${name}`).toBe(value);
    }
    for (const [name, value] of Object.entries(dark))
      expect(value, name).not.toBe(light[name]);
    expect(dark).toHaveProperty('--nx-color-background');
    expect(dark).not.toHaveProperty('--nx-motion-scale-press');
  });
});
