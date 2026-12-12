import { describe, expect, it } from 'vitest';

import { values } from '../values.ts';

import { brands } from './brands.ts';
import { measure, passes } from './engine/fix.ts';
import { seedOklch } from './engine/ramp.ts';
import { pairs } from './pairs.ts';
import {
  checkTextRatio,
  generatePalette,
  textRatio,
  tokensCss,
} from './palette.ts';

describe('generatePalette', () => {
  it('keeps the picked brand exact in light mode', () => {
    for (const { value } of brands)
      expect(generatePalette(value).light['primary-background']).toBe(value);
  });

  it('passes every pair, APCA and WCAG, for every listed brand color', () => {
    let checked = 0;
    for (const { value } of brands) {
      const palette = generatePalette(value);
      for (const mode of ['light', 'dark'] as const)
        for (const pair of pairs[mode]) {
          expect(
            passes(palette[mode], pair),
            `${value} ${mode} ${pair.fg} on ${String(pair.bg)}`
          ).toBe(true);
          if (pair.kind === 'text')
            expect(
              textRatio(palette[mode], pair),
              `${value} ${mode} ${pair.fg} on ${String(pair.bg)}`
            ).toBeGreaterThanOrEqual(4.5);
          checked++;
        }
    }
    expect(checked).toBeGreaterThan(0);
    expect(checked).toBe(
      brands.length * (pairs.light.length + pairs.dark.length)
    );
  });

  it('checks all 45 pairs in each mode', () => {
    expect(pairs.light).toHaveLength(45);
    expect(pairs.dark).toHaveLength(45);
  });

  it('refuses a translucent text color or stop', () => {
    const pair = { kind: 'text', fg: 'fg', bg: 'bg', tier: 'ui' } as const;
    expect(() =>
      textRatio({ fg: 'rgba(0,0,0,0.5)', bg: '#ffffff' }, pair)
    ).toThrow(
      /palette: fg on bg needs an opaque 'fg', got 'rgba\(0,0,0,0\.5\)'/
    );
    expect(() =>
      textRatio({ fg: '#000000', bg: 'rgba(255,255,255,0.5)' }, pair)
    ).toThrow(/needs an opaque 'bg'/);
  });

  it('fails a text pair that clears APCA but sits under 4.5:1', () => {
    // #777777 on white: APCA Lc 71 clears ui 60, WCAG is 4.478:1.
    const map = { fg: '#777777', bg: '#ffffff' };
    const pair = { kind: 'text', fg: 'fg', bg: 'bg', tier: 'ui' } as const;
    expect(measure(map, pair)).toBeGreaterThanOrEqual(60);
    expect(() => checkTextRatio(map, [pair])).toThrow(
      'fg on bg: 4.47:1 < 4.5:1'
    );
  });

  it('dark Button fills stay readable while pressed stays darker than rest', () => {
    for (const { value } of brands) {
      const dark = generatePalette(value).dark;
      const l = (token: string) => seedOklch(dark[token] ?? '').l;
      expect(l('primary-background-active'), value).toBeLessThan(
        l('primary-background')
      );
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

  it('white labels on every light brand', () => {
    for (const { value } of brands)
      expect(
        seedOklch(generatePalette(value).light['primary-foreground'] ?? '').l,
        value
      ).toBeGreaterThan(0.9);
  });

  it('unreadable brand color throws', () => {
    expect(() => generatePalette('#14b8a6')).toThrow(
      /primary-foreground on primary-background/
    );
  });
});

describe('pairs', () => {
  it('checks the pending arc and every field edge on every surface', () => {
    for (const mode of ['light', 'dark'] as const) {
      expect(pairs[mode]).toContainEqual({
        kind: 'edge',
        fg: 'muted-foreground',
        bg: 'muted',
      });
      for (const bg of ['background', 'container', 'muted'])
        for (const fg of ['control-border', 'focus-default', 'error-border'])
          expect(pairs[mode]).toContainEqual({ kind: 'edge', fg, bg });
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
  it('writes tokens without a system name', () => {
    const css = tokensCss(generatePalette('#a7352a'), values);
    expect(css).toContain('--nx-color-primary-background: #a7352a');
    expect(css).not.toMatch(/carbon|sodium|lime/i);
  });

  it('writes every value in light and only the changed ones in dark', () => {
    const palette = generatePalette('#a7352a');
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
