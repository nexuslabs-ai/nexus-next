// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { values } from './values.ts';

const appendix = readFileSync(
  new URL('./spec/SODIUM.md', import.meta.url),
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
  '--font-mono': '--nx-typography-family-font-mono',
  '--mono-scale': '--nx-typography-mono-scale',
  '--tracking-body': '--nx-typography-letterspacing-normal',
  '--tracking-label-lg': '--nx-typography-letterspacing-label-lg',
  '--tracking-label': '--nx-typography-letterspacing-label',
  '--tracking-label-sm': '--nx-typography-letterspacing-label-sm',
  '--measure-hint': '--nx-typography-measure-hint',
  '--control-sm': '--nx-control-height-sm',
  '--control': '--nx-control-height-md',
  '--control-lg': '--nx-control-height-lg',
  '--field-inset-sm': '--nx-control-inset-sm',
  '--field-inset': '--nx-control-inset-md',
  '--field-inset-lg': '--nx-control-inset-lg',
  '--head': '--nx-layout-header-height',
  '--icon-sm': '--nx-icon-size-sm',
  '--icon': '--nx-icon-size-md',
  '--line-width': '--nx-borderwidth-default',
  '--focus-width': '--nx-borderwidth-focus',
  '--focus-offset': '--nx-focus-offset',
  '--radius': '--nx-radius-default',
  '--pending-cell': '--nx-pending-cell-size',
  '--dur-press': '--nx-motion-duration-faster',
  '--dur-state': '--nx-motion-duration-fast',
  '--dur-overlay': '--nx-motion-duration-default',
  '--dur-light': '--nx-motion-duration-moderate',
  '--dur-glow': '--nx-motion-duration-slow',
  '--dur-pending': '--nx-motion-duration-pending',
  '--ease-out': '--nx-motion-ease-enter',
  '--ease-in': '--nx-motion-ease-exit',
  '--ease-soft': '--nx-motion-ease-soft',
  '--overlay-sm': '--nx-overlay-width-sm',
  '--overlay': '--nx-overlay-width-md',
  '--overlay-lg': '--nx-overlay-width-lg',
  '--z-overlay': '--nx-z-index-modal',
} as const;

/** Type role, the spec role it carries, and the preference scale it follows. */
const typeRoles = [
  ['--nx-typography-font-body', '--type-body', 'ui'],
  ['--nx-typography-font-body-sm', '--type-body-sm', 'ui'],
  ['--nx-typography-font-caption', '--type-caption', 'ui'],
  ['--nx-typography-font-label-lg', '--type-label-lg', 'ui'],
  ['--nx-typography-font-label', '--type-label', 'ui'],
  ['--nx-typography-font-label-sm', '--type-label-sm', 'ui'],
  ['--nx-typography-font-header', '--type-code', 'ui'],
  ['--nx-typography-font-code', '--type-code', 'code'],
  ['--nx-typography-font-code-sm', '--type-code-sm', 'code'],
] as const;

/** The spec's `400 13px/16px var(--font-mono)`, each length times the scale and the family renamed. */
function scaled(font: string, scale: 'ui' | 'code'): string {
  return font
    .replace(/(\d+)px/g, `calc($1px * var(--nx-${scale}-scale))`)
    .replace(
      /var\(--font-(sans|mono)\)/,
      'var(--nx-typography-family-font-$1)'
    );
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

  it.each(typeRoles)('%s carries %s at the %s scale', (name, source, scale) => {
    for (const mode of ['light', 'dark'] as const)
      expect(values[mode][name], mode).toBe(
        scaled(spec[mode][source] ?? '', scale)
      );
  });

  it('holds only spec values and the type roles', () => {
    const known = new Set<string>([
      ...Object.values(counterparts),
      ...typeRoles.map(([name]) => name),
    ]);
    for (const mode of ['light', 'dark'] as const)
      expect(
        Object.keys(values[mode]).filter((name) => !known.has(name)),
        mode
      ).toEqual([]);
  });
});
