import { describe, expect, it } from 'vitest';

import { values } from '../values.ts';

import { brands } from './brands.ts';
import { measure, passes } from './engine/fix.ts';
import { seedOklch } from './engine/ramp.ts';
import { evaluateRules } from './engine/rules.ts';
import { pairs } from './pairs.ts';
import { generatePalette, tokensCss } from './palette.ts';
import { rules } from './rules.ts';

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

  it('dark labels stay readable for every brand', () => {
    for (const { value } of brands) {
      const dark = generatePalette(value).dark;
      for (const bg of [
        'primary-background',
        'primary-background-hover',
        'primary-background-active',
      ])
        expect(
          measure(dark, {
            kind: 'text',
            fg: 'primary-foreground',
            bg,
            tier: 'ui',
          }),
          `${value} ${bg}`
        ).toBeGreaterThanOrEqual(60);
    }
  });

  it('leaves both field edges at their rule values for every brand', () => {
    for (const { value } of brands)
      for (const mode of ['light', 'dark'] as const) {
        const start = evaluateRules(value, rules, mode);
        const fixed = generatePalette(value)[mode];
        for (const token of ['control-border', 'control-border-hover'])
          expect(fixed[token], `${value} ${mode} ${token}`).toBe(start[token]);
      }
  });

  it('unreadable brand color throws', () => {
    expect(() => generatePalette('#14b8a6')).toThrow(
      /primary-foreground on primary-background/
    );
  });
});

describe('pairs', () => {
  it('every lit label pair lists its light layer', () => {
    for (const mode of ['light', 'dark'] as const)
      for (const family of ['primary', 'secondary'])
        expect(
          pairs[mode].some(
            (pair) =>
              pair.kind === 'text' &&
              pair.layers?.some((layer) => layer.startsWith(`${family}-light`))
          ),
          `${mode} ${family}`
        ).toBe(true);
  });

  it('lists the Phase 5 misses as pairs', () => {
    for (const layer of [undefined, 'background-hover', 'background-active'])
      expect(pairs.dark).toContainEqual(
        expect.objectContaining({
          fg: 'error-subtle-foreground',
          bg: 'error-subtle',
          tier: 'ui',
          ...(layer && { layers: [layer] }),
        })
      );
    for (const bg of ['background', 'popover'])
      expect(pairs.dark).toContainEqual(
        expect.objectContaining({ fg: 'muted-foreground', bg, tier: 'body' })
      );
  });

  it('checks the resting field edge on every surface', () => {
    for (const mode of ['light', 'dark'] as const)
      for (const bg of ['background', 'container', 'popover'])
        expect(pairs[mode]).toContainEqual({
          kind: 'edge',
          fg: 'control-border',
          bg,
        });
  });

  it('checks ghost InputGroup button labels on every field fill', () => {
    for (const mode of ['light', 'dark'] as const)
      for (const bg of [
        'control-background',
        'control-background-hover',
        'control-background-focus',
      ]) {
        const rest = { kind: 'text', fg: 'muted-foreground', bg, tier: 'ui' };
        expect(pairs[mode]).toContainEqual(rest);
        for (const layer of ['background-hover', 'background-active'])
          expect(pairs[mode]).toContainEqual({
            kind: 'text',
            fg: 'foreground',
            bg,
            tier: 'ui',
            layers: [layer],
          });
      }
  });

  it('checks placeholder and addon text on every field fill', () => {
    for (const mode of ['light', 'dark'] as const)
      for (const bg of [
        'control-background',
        'control-background-hover',
        'control-background-focus',
      ])
        expect(pairs[mode]).toContainEqual({
          kind: 'text',
          fg: 'muted-foreground-subtle',
          bg,
          tier: 'ui',
        });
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
    const css = tokensCss(generatePalette('#ffd400'), values);
    expect(css).toContain('--nx-color-primary-background: #ffd400');
    expect(css).not.toMatch(/sodium|lime/i);
  });

  it('writes every value in light and only the changed ones in dark', () => {
    const palette = generatePalette('#ffd400');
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
    expect(dark).not.toHaveProperty('--nx-control-height-md');
  });
});
