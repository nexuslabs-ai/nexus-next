import { displayable } from 'culori';
import { describe, expect, it } from 'vitest';

import { fixColors, FixError, measure, passes } from './fix.ts';
import { seedOklch } from './ramp.ts';
import type { Pair } from './types.ts';

const lightness = (color: string | undefined) => seedOklch(color ?? '').l;
const sheen = 'rgb(255 255 255 / 0.3)';

describe('fixColors', () => {
  it('leaves a passing pair untouched', () => {
    const map = { foreground: '#0f0f0d', background: '#ffffff' };
    const pair = {
      kind: 'text',
      fg: 'foreground',
      bg: 'background',
      tier: 'body',
    } as const;
    expect(fixColors(map, [pair], new Set())).toEqual(map);
  });
  it('moves text, not the surface, to reach its floor', () => {
    const map = { 'muted-foreground': '#c9c7be', container: '#1a1a17' };
    const pair = {
      kind: 'text',
      fg: 'muted-foreground',
      bg: 'container',
      tier: 'body',
    } as const;
    const fixed = fixColors(map, [pair], new Set());
    expect(fixed.container).toBe('#1a1a17');
    expect(measure(fixed, pair)).toBeGreaterThanOrEqual(75);
  });
  it('measures gradient text after blending sheen', () => {
    const map = {
      'error-foreground': '#0f0f0d',
      from: '#e45a5f',
      to: '#f98285',
      sheen,
    };
    const pair = {
      kind: 'text',
      fg: 'error-foreground',
      bg: ['from', 'to'],
      tier: 'ui',
      layers: ['sheen'],
    } as const;
    expect(measure(map, pair)).toBeLessThan(60);
    expect(
      measure(fixColors(map, [pair], new Set()), pair)
    ).toBeGreaterThanOrEqual(60);
  });
  it('raises a field edge to 3:1 without moving the page', () => {
    const map = { 'control-border': '#cfcdc6', background: '#ffffff' };
    const pair = {
      kind: 'edge',
      fg: 'control-border',
      bg: 'background',
    } as const;
    const fixed = fixColors(map, [pair], new Set());
    expect(fixed.background).toBe('#ffffff');
    expect(measure(fixed, pair)).toBeGreaterThanOrEqual(3);
  });
  it('throws when a locked fill leaves no readable text', () => {
    const map = {
      'primary-foreground': '#0f0f0d',
      'primary-background': '#14b8a6',
    };
    const pair = {
      kind: 'text',
      fg: 'primary-foreground',
      bg: 'primary-background',
      tier: 'ui',
    } as const;
    expect(() =>
      fixColors(map, [pair], new Set(['primary-background']))
    ).toThrow(/primary-foreground on primary-background/);
  });
  it('re-checks text whose surface moved for another foreground', () => {
    const map = {
      placeholder: '#ffffff',
      foreground: '#000000',
      container: '#b0b0b0',
    };
    const before = { ...map };
    const pairs: readonly Pair[] = [
      { kind: 'text', fg: 'placeholder', bg: 'container', tier: 'incidental' },
      { kind: 'text', fg: 'foreground', bg: 'container', tier: 'body' },
    ];
    const fixed = fixColors(map, pairs, new Set());
    expect(fixed.container).not.toBe(map.container);
    expect(fixed.placeholder).not.toBe(map.placeholder);
    expect(pairs.every((pair) => passes(fixed, pair))).toBe(true);
    expect(map).toEqual(before);
  });
  it('throws rather than return a map where some pair still fails', () => {
    const map = {
      foreground: '#000000',
      background: '#ffffff',
      container: '#b0b0b0',
    };
    const pairs: readonly Pair[] = [
      { kind: 'text', fg: 'foreground', bg: 'background', tier: 'body' },
      { kind: 'text', fg: 'foreground', bg: 'container', tier: 'body' },
      { kind: 'edge', fg: 'container', bg: 'background' },
    ];
    expect(() => fixColors(map, pairs, new Set())).toThrow(
      /^foreground on container: \d+\.\d < 75$/
    );
  });
  it('names every gradient stop when locked stops leave no readable text', () => {
    const map = {
      'error-foreground': '#0f0f0d',
      'error-glow-from': '#e45a5f',
      'error-glow-to': '#f98285',
      sheen,
    };
    const pair = {
      kind: 'text',
      fg: 'error-foreground',
      bg: ['error-glow-from', 'error-glow-to'],
      tier: 'ui',
      layers: ['sheen'],
    } as const;
    const fix = () =>
      fixColors(map, [pair], new Set(['error-glow-from', 'error-glow-to']));
    expect(fix).toThrow(FixError);
    expect(fix).toThrow(
      /^error-foreground on error-glow-from, error-glow-to: \d+\.\d < 60$/
    );
  });
  it('names a token the pair references but the map lacks', () => {
    const pair = {
      kind: 'text',
      fg: 'foreground',
      bg: 'background',
      tier: 'body',
    } as const;
    expect(() => measure({ foreground: '#0f0f0d' }, pair)).toThrow(
      /background/
    );
  });
  it('moves the label, never the locked brand fill it sits on', () => {
    const map = {
      'primary-foreground': '#7a7a70',
      'primary-background': '#e4f222',
    };
    const pair = {
      kind: 'text',
      fg: 'primary-foreground',
      bg: 'primary-background',
      tier: 'ui',
    } as const;
    const fixed = fixColors(map, [pair], new Set(['primary-background']));
    expect(fixed['primary-background']).toBe('#e4f222');
    expect(fixed['primary-foreground']).not.toBe('#7a7a70');
    expect(measure(fixed, pair)).toBeGreaterThanOrEqual(60);
  });
  it('keeps a white label on a locked violet brand by darkening the lighter glow stop', () => {
    const map = {
      'primary-foreground': '#ffffff',
      'primary-background': '#7c3aed',
      'primary-glow-to': '#a78bfa',
      sheen,
    };
    const pair = {
      kind: 'text',
      fg: 'primary-foreground',
      bg: ['primary-background', 'primary-glow-to'],
      tier: 'ui',
      layers: ['sheen'],
    } as const;
    const fixed = fixColors(map, [pair], new Set(['primary-background']));
    expect(fixed['primary-foreground']).toBe('#ffffff');
    expect(fixed['primary-background']).toBe('#7c3aed');
    expect(lightness(fixed['primary-glow-to'])).toBeLessThan(
      lightness('#a78bfa')
    );
    expect(measure(fixed, pair)).toBeGreaterThanOrEqual(60);
  });
  it('darkens dark-mode glow stops under white text instead of flipping the text', () => {
    const map = {
      'primary-foreground': '#ffffff',
      'primary-glow-from': '#2563eb',
      'primary-glow-to': '#60a5fa',
      sheen,
    };
    const pair = {
      kind: 'text',
      fg: 'primary-foreground',
      bg: ['primary-glow-from', 'primary-glow-to'],
      tier: 'ui',
      layers: ['sheen'],
    } as const;
    const fixed = fixColors(map, [pair], new Set());
    expect(fixed['primary-foreground']).toBe('#ffffff');
    expect(lightness(fixed['primary-glow-to'])).toBeLessThan(
      lightness('#60a5fa')
    );
    expect(measure(fixed, pair)).toBeGreaterThanOrEqual(60);
  });
  it('moves the surface under a locked text color', () => {
    const map = { link: '#7c3aed', container: '#3a3a36' };
    const pair = {
      kind: 'text',
      fg: 'link',
      bg: 'container',
      tier: 'ui',
    } as const;
    const fixed = fixColors(map, [pair], new Set(['link']));
    expect(fixed.link).toBe('#7c3aed');
    expect(measure(fixed, pair)).toBeGreaterThanOrEqual(60);
  });
  it('throws when no surface lets a locked text color read', () => {
    const map = { foreground: '#808080', container: '#3a3a36' };
    const pair = {
      kind: 'text',
      fg: 'foreground',
      bg: 'container',
      tier: 'body',
    } as const;
    expect(() => fixColors(map, [pair], new Set(['foreground']))).toThrow(
      /^foreground on container: \d+\.\d < 75$/
    );
  });
  it('lightens an edge on a dark surface', () => {
    const map = { 'control-border': '#2a2a28', container: '#1a1a17' };
    const pair = {
      kind: 'edge',
      fg: 'control-border',
      bg: 'container',
    } as const;
    const fixed = fixColors(map, [pair], new Set());
    expect(fixed.container).toBe('#1a1a17');
    expect(lightness(fixed['control-border'])).toBeGreaterThan(
      lightness('#2a2a28')
    );
    expect(measure(fixed, pair)).toBeGreaterThanOrEqual(3);
  });
  it('moves an edge away from a mid-tone surface on its own side', () => {
    const map = { 'control-border': '#808080', muted: '#777777' };
    const pair = { kind: 'edge', fg: 'control-border', bg: 'muted' } as const;
    const fixed = fixColors(map, [pair], new Set());
    expect(lightness(fixed['control-border'])).toBeGreaterThan(
      lightness('#808080')
    );
    expect(measure(fixed, pair)).toBeGreaterThanOrEqual(3);
  });
  it('throws for a locked edge below 3:1', () => {
    const map = { 'control-border': '#cfcdc6', background: '#ffffff' };
    const pair = {
      kind: 'edge',
      fg: 'control-border',
      bg: 'background',
    } as const;
    expect(() => fixColors(map, [pair], new Set(['control-border']))).toThrow(
      /^control-border on background: 1\.5 < 3$/
    );
  });
  it('throws when one edge cannot reach 3:1 on every surface it meets', () => {
    const map = {
      'control-border': '#cfcdc6',
      background: '#ffffff',
      muted: '#777777',
      inverse: '#000000',
    };
    const pairs: readonly Pair[] = [
      { kind: 'edge', fg: 'control-border', bg: 'background' },
      { kind: 'edge', fg: 'control-border', bg: 'muted' },
      { kind: 'edge', fg: 'control-border', bg: 'inverse' },
    ];
    expect(() => fixColors(map, pairs, new Set())).toThrow(
      /^control-border on \w+: \d+\.\d < 3$/
    );
  });
  it('writes a moved color inside sRGB, so the measured color is the one rendered', () => {
    const map = { ring: '#e4f222', background: '#ffffff' };
    const pair = { kind: 'edge', fg: 'ring', bg: 'background' } as const;
    const fixed = fixColors(map, [pair], new Set());
    expect(fixed.ring).not.toBe('#e4f222');
    expect(displayable(fixed.ring ?? '')).toBe(true);
  });
  it('rounds a near miss down so the message never shows a passing value', () => {
    const pair = {
      kind: 'text',
      fg: 'foreground',
      bg: 'background',
      tier: 'body',
    } as const;
    expect(new FixError(pair, 74.96).message).toBe(
      'foreground on background: 74.9 < 75'
    );
  });
  it('rejects a translucent foreground, naming the pair', () => {
    const map = { foreground: 'rgb(15 15 13 / 0.5)', background: '#ffffff' };
    const pair = {
      kind: 'text',
      fg: 'foreground',
      bg: 'background',
      tier: 'body',
    } as const;
    expect(() => measure(map, pair)).toThrow(
      /^fix: foreground on background needs an opaque 'foreground'/
    );
  });
  it('rejects a translucent gradient stop, naming the pair', () => {
    const map = {
      'primary-foreground': '#0f0f0d',
      'primary-glow-from': '#e4f222',
      'primary-glow-to': 'rgb(228 242 34 / 0.4)',
    };
    const pair = {
      kind: 'text',
      fg: 'primary-foreground',
      bg: ['primary-glow-from', 'primary-glow-to'],
      tier: 'ui',
    } as const;
    expect(() => fixColors(map, [pair], new Set())).toThrow(
      /^fix: primary-foreground on primary-glow-from, primary-glow-to needs an opaque 'primary-glow-to'/
    );
  });
  it('rejects a translucent edge surface, naming the pair', () => {
    const map = { 'control-border': '#85827a', overlay: 'rgb(0 0 0 / 0.5)' };
    const pair = { kind: 'edge', fg: 'control-border', bg: 'overlay' } as const;
    expect(() => measure(map, pair)).toThrow(
      /^fix: control-border on overlay needs an opaque 'overlay'/
    );
  });
  it('names the foreground of a pair with no background stops', () => {
    const pair = {
      kind: 'text',
      fg: 'foreground',
      bg: [],
      tier: 'body',
    } as const;
    expect(() => measure({ foreground: '#0f0f0d' }, pair)).toThrow(
      /foreground/
    );
  });
});
