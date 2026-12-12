import { readFileSync } from 'node:fs';

import type { Mode } from './engine/types.ts';
import type { ColorToken } from './rules.ts';

const RECIPE_URL = new URL('../spec/CARBON.md', import.meta.url);

/** The recipe text. A failed read throws. */
export function readRecipe(): string {
  return readFileSync(RECIPE_URL, 'utf8');
}

/**
 * The Semantic colors table of the recipe, by role. Throws when the section or
 * rows are missing, so a changed recipe never yields a partial palette.
 */
export function readRecipePalette(): Record<Mode, Record<string, string>> {
  const section = readRecipe()
    .split('### Semantic colors')[1]
    ?.split(/^#{1,3} /m)[0];
  if (section === undefined)
    throw new Error('the recipe has no Semantic colors');
  const rows = [
    ...section.matchAll(
      /^\| ([a-z-]+) \| (#[0-9A-Fa-f]{6}) \| (#[0-9A-Fa-f]{6}) \|$/gm
    ),
  ];
  if (rows.length < 25)
    throw new Error(`the recipe palette has ${rows.length} roles, not 25`);
  return {
    light: Object.fromEntries(rows.map((row) => [row[1], row[2]])),
    dark: Object.fromEntries(rows.map((row) => [row[1], row[3]])),
  };
}

/** Recipe role → the color tokens that carry it. */
export const RECIPE_ROLES: Record<string, readonly ColorToken[]> = {
  page: ['background'],
  surface: ['container'],
  well: ['muted'],
  field: ['control-background'],
  'surface-hover': ['background-hover'],
  'surface-pressed': ['background-active'],
  text: ['foreground'],
  muted: ['muted-foreground'],
  line: ['border-default'],
  'control-edge': ['control-border'],
  action: ['primary-background'],
  'on-action': ['primary-foreground'],
  'action-hover': ['primary-background-hover'],
  'action-pressed': ['primary-background-active'],
  link: ['link-foreground'],
  focus: ['focus-default'],
  danger: ['error-background', 'error-subtle-foreground', 'error-border'],
  'on-danger': ['error-foreground'],
  'danger-hover': ['error-background-hover'],
  'danger-pressed': ['error-background-active'],
  'danger-wash': ['error-subtle'],
  success: ['success-subtle-foreground'],
  'success-wash': ['success-subtle'],
  warning: ['warning-subtle-foreground'],
  'warning-wash': ['warning-subtle'],
};
