import { readFileSync } from 'node:fs';

import type { ColorToken } from './rules.ts';

export type RecipeColor = { light: string; dark: string };

/** The recipe's Semantic colors table has 25 roles. */
const MIN_ROLES = 25;

/** Recipe role → the color tokens that carry it. `scrim` is the Dialog's scrim. */
export const RECIPE_TOKENS: Record<string, readonly ColorToken[]> = {
  page: ['background'],
  surface: ['container', 'popover'],
  well: ['muted', 'secondary-background', 'disabled'],
  field: ['control-background'],
  'surface-hover': ['background-hover'],
  'surface-pressed': ['background-active'],
  text: ['foreground'],
  muted: ['muted-foreground', 'disabled-foreground'],
  line: ['border-default'],
  'control-edge': ['control-border'],
  action: ['primary-background'],
  'on-action': ['primary-foreground'],
  'action-hover': ['primary-background-hover'],
  'action-pressed': ['primary-background-active'],
  link: ['primary-subtle-foreground'],
  focus: ['focus-default'],
  danger: ['error-background', 'error-border', 'error-subtle-foreground'],
  'on-danger': ['error-foreground'],
  'danger-hover': ['error-background-hover'],
  'danger-pressed': ['error-background-active'],
  'danger-wash': ['error-subtle'],
  success: ['success-subtle-foreground'],
  'success-wash': ['success-subtle'],
  warning: ['warning-subtle-foreground'],
  'warning-wash': ['warning-subtle'],
  scrim: ['overlay'],
};

/**
 * Role → { light, dark } from `spec/CURRENT.md`: the rows of "Semantic colors"
 * plus the Dialog scrim as `scrim`. Throws rather than return part of the table.
 */
export function recipePalette(): Record<string, RecipeColor> {
  const spec = readFileSync(
    new URL('../spec/CURRENT.md', import.meta.url),
    'utf8'
  );
  const section = spec.split('### Semantic colors')[1]?.split('\n### ')[0];
  if (section === undefined) throw new Error('recipe: no Semantic colors');

  const palette: Record<string, RecipeColor> = {};
  const rows = section.matchAll(
    /^\| ([a-z-]+) \| (#[0-9A-Fa-f]{6}) \| (#[0-9A-Fa-f]{6}) \|$/gm
  );
  for (const [, role, light, dark] of rows) {
    palette[role as string] = { light: light as string, dark: dark as string };
  }
  const count = Object.keys(palette).length;
  if (count < MIN_ROLES) {
    throw new Error(
      `recipe: found ${count} color roles, expected ${MIN_ROLES}`
    );
  }

  const scrim = /Scrim (rgba\([^)]+\)) light \/ (rgba\([^)]+\)) dark/.exec(
    spec
  );
  if (scrim === null) throw new Error('recipe: no Dialog scrim');
  palette.scrim = { light: scrim[1] as string, dark: scrim[2] as string };
  return palette;
}
