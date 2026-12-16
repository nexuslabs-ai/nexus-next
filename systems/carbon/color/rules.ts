import type { Rule, RuleTable } from './engine/rules.ts';

const darker = (of: string, amount: number): Rule => ({
  mix: [of, '#000000'],
  amount,
});

/**
 * A dark-mode brand tint: a point between ladder steps 300 and 200. Mixing the
 * brand with white would lose chroma, so the tints stay on the ladder.
 */
const darkTint = (amount: number): Rule => ({
  mix: ['primary-ramp-300', 'primary-ramp-200'],
  amount,
});

/** The recipe's Dialog scrim, the same in both modes. */
const scrim: Rule = { fixed: 'rgba(0,0,0,0.64)' };

/** The brand ladder's step 300 and step 200, which the dark tints mix. */
const ramp300: Rule = { step: '300' };
const ramp200: Rule = { step: '200' };

/** The text color or white, whichever reads better on the brand fill. */
const label: Rule = {
  readable: ['foreground', '#ffffff'],
  on: 'primary-background',
};

/** The `error` Button fills: `error-subtle` moved toward `error-background`. */
const errorFill = (amount: number): Rule => ({
  mix: ['error-subtle', 'error-background'],
  amount,
});

const light = {
  background: { fixed: '#f5f6f8' },
  container: { fixed: '#ffffff' },
  muted: { fixed: '#eaedf1' },
  'control-background': { fixed: '#ffffff' },
  'background-hover': { fixed: '#e1e6ed' },
  'background-active': { fixed: '#d3dae4' },
  foreground: { fixed: '#18202a' },
  'muted-foreground': { fixed: '#536173' },
  'border-default': { fixed: '#d7dde5' },
  'control-border': { fixed: '#737f8e' },
  overlay: scrim,

  'primary-ramp-300': ramp300,
  'primary-ramp-200': ramp200,
  'primary-background': { brand: true },
  'primary-background-hover': darker('brand', 90),
  'primary-background-active': darker('brand', 80),
  'primary-foreground': label,
  'link-foreground': darker('brand', 94),
  'focus-default': darker('brand', 94),

  'error-background': { fixed: '#a62535' },
  'error-foreground': { fixed: '#ffffff' },
  'error-background-hover': { fixed: '#8d1d2b' },
  'error-background-active': { fixed: '#741724' },
  'error-subtle-foreground': { fixed: '#a62535' },
  'error-border': { fixed: '#a62535' },
  'error-subtle': { fixed: '#fcecef' },
  'error-subtle-hover': errorFill(90),
  'error-subtle-active': errorFill(80),

  'success-subtle-foreground': { fixed: '#17623d' },
  'success-subtle': { fixed: '#e6f4ec' },
  'warning-subtle-foreground': { fixed: '#785000' },
  'warning-subtle': { fixed: '#fff3d8' },
} satisfies Record<string, Rule>;

/** Every color token. The dark table must set each one. */
export type ColorToken = keyof typeof light;

const dark: Record<ColorToken, Rule> = {
  background: { fixed: '#101216' },
  container: { fixed: '#181b20' },
  muted: { fixed: '#22262d' },
  'control-background': { fixed: '#12151a' },
  'background-hover': { fixed: '#2b313b' },
  'background-active': { fixed: '#343d49' },
  foreground: { fixed: '#edf1f5' },
  'muted-foreground': { fixed: '#acb8c8' },
  'border-default': { fixed: '#343b46' },
  'control-border': { fixed: '#7f8b9c' },
  overlay: scrim,

  'primary-ramp-300': ramp300,
  'primary-ramp-200': ramp200,
  'primary-background': darkTint(66),
  'primary-background-hover': darkTint(29),
  'primary-background-active': darkTint(91),
  'primary-foreground': darker('brand', 40),
  'link-foreground': darkTint(51),
  'focus-default': darkTint(8),

  'error-background': { fixed: '#ffacb4' },
  'error-foreground': { fixed: '#351019' },
  'error-background-hover': { fixed: '#ffc1c7' },
  'error-background-active': { fixed: '#f7909c' },
  'error-subtle-foreground': { fixed: '#ffacb4' },
  'error-border': { fixed: '#ffacb4' },
  'error-subtle': { fixed: '#3c1e27' },
  'error-subtle-hover': errorFill(90),
  'error-subtle-active': errorFill(80),

  'success-subtle-foreground': { fixed: '#9be1b8' },
  'success-subtle': { fixed: '#17382b' },
  'warning-subtle-foreground': { fixed: '#f4d28e' },
  'warning-subtle': { fixed: '#3b301a' },
};

export const rules: RuleTable = { light, dark };
