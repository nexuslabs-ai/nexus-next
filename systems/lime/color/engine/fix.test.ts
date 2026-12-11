import { describe, expect, it } from 'vitest';

import { fixColors, FixError, measure, passes } from './fix.ts';
import type { Pair } from './types.ts';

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
      sheen: 'rgb(255 255 255 / 0.3)',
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
      sheen: 'rgb(255 255 255 / 0.3)',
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
});
