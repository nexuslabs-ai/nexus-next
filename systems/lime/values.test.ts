import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { values } from './values.ts';

const appendix = readFileSync(
  resolve(process.cwd(), 'systems/lime/spec/LIME.md'),
  'utf8'
).split('## Appendix A')[1];
const rows = [
  ...(appendix ?? '').matchAll(
    /^\| `(--[^`]+)` \| `([^`]+)` \| `([^`]+)` \|$/gm
  ),
];
const spec = {
  light: Object.fromEntries(rows.map((row) => [row[1], row[2]])),
  dark: Object.fromEntries(rows.map((row) => [row[1], row[3]])),
};

/** Spec token → the value that carries it unchanged. */
const counterparts = {
  '--font-sans': '--nx-typography-family-font-sans',
  '--text-sm': '--nx-typography-size-sm',
  '--text-base': '--nx-typography-size-base',
  '--text-lg': '--nx-typography-size-lg',
  '--text-xl': '--nx-typography-size-xl',
  '--leading-tight': '--nx-typography-line-height-tight',
  '--leading-normal': '--nx-typography-line-height-normal',
  '--tracking-tight': '--nx-typography-letterspacing-tight',
  '--weight-medium': '--nx-typography-weight-medium',
  '--control-sm': '--nx-control-height-sm',
  '--control-md': '--nx-control-height-md',
  '--control-lg': '--nx-control-height-lg',
  '--radius-sm': '--nx-radius-sm',
  '--radius-field': '--nx-radius-field',
  '--radius-panel': '--nx-radius-panel',
  '--radius-sheet': '--nx-radius-sheet',
  '--radius-control': '--nx-radius-control',
  '--dur-instant': '--nx-motion-duration-faster',
  '--dur-fast': '--nx-motion-duration-fast',
  '--dur-base': '--nx-motion-duration-default',
  '--dur-slow': '--nx-motion-duration-slow',
  '--dur-spin': '--nx-motion-duration-spin',
  '--ease-out': '--nx-motion-ease-enter',
  '--ease-in': '--nx-motion-ease-exit',
  '--scale-enter': '--nx-motion-scale-enter',
  '--scale-press': '--nx-motion-scale-press',
  '--z-dialog': '--nx-z-index-modal',
  '--overlay-sm': '--nx-overlay-width-sm',
  '--overlay': '--nx-overlay-width-md',
  '--overlay-lg': '--nx-overlay-width-lg',
  '--focus-offset': '--nx-focus-offset',
  '--line-focus': '--nx-borderwidth-focus',
  '--glow-accent-light': '--nx-glow-light-primary',
  '--glow-danger-light': '--nx-glow-light-error',
} as const;

/** The spec's shadow, with the ink triplet and hairline written as color tokens. */
function asTokens(shadow: string): string {
  return shadow
    .replace(
      /rgb\(var\(--shadow-ink\) \/ ([\d.]+)\)/g,
      (_, alpha: string) =>
        `color-mix(in srgb, var(--nx-color-shadow) ${Number((Number(alpha) * 100).toFixed(2))}%, transparent)`
    )
    .replace('var(--line)', 'var(--nx-color-border-hairline)');
}

describe('values', () => {
  it('reads the spec appendix', () => {
    expect(rows.length).toBeGreaterThan(100);
  });

  it.each(Object.entries(counterparts))(
    '%s carries over as %s in both modes',
    (source, name) => {
      for (const mode of ['light', 'dark'] as const)
        expect(values[mode][name], mode).toBe(spec[mode][source]);
    }
  );

  it('writes the overlay shadow with the shadow color token', () => {
    for (const mode of ['light', 'dark'] as const)
      expect(values[mode]['--nx-shadow-overlay'], mode).toBe(
        asTokens(spec[mode]['--shadow-overlay'] ?? '')
      );
  });
});
