import type { Rule, RuleTable } from './engine/rules.ts';

/** Near-black or white, whichever reads better on the brand fill. */
const label: Rule = {
  readable: ['#161512', '#ffffff'],
  on: 'primary-background',
};

/**
 * The brand color itself. A `brand` rule would lock it, so this mixes the
 * brand with itself: the same color, which the contrast fixer may move.
 */
const brandColor: Rule = { mix: ['brand', 'brand'], amount: 100 };

const darker = (of: string, amount: number): Rule => ({
  mix: [of, '#000000'],
  amount,
});
const lighter = (of: string, amount: number): Rule => ({
  mix: [of, '#ffffff'],
  amount,
});
/** Dark-mode primary fills: the brand mixed into the dark page. */
const darkTint = (amount: number): Rule => ({
  mix: ['brand', 'background'],
  amount,
});
const sheen = (alpha: number): Rule => ({
  fixed: `rgb(255 255 255 / ${alpha})`,
});
/**
 * The share of a button light that reaches the label: 30% of the light's
 * alpha. Only the contrast pairs read it. See GAPS.md, "Which light covers the
 * label".
 */
const underLabel = (light: string, alpha: number): Rule => ({
  alpha: Math.round(0.3 * alpha * 1000) / 1000,
  of: light,
});
/** The hovered field edge: one step from the resting edge toward the text. */
const fieldEdgeHover: Rule = {
  mix: ['control-border', 'foreground'],
  amount: 70,
};

/** Each button light's alpha, shared by the light and its share under the label. */
const LIGHT_ALPHA = {
  light: {
    primary: 0.55,
    primaryHover: 0.85,
    secondary: 0.95,
    secondaryHover: 1,
  },
  dark: {
    primary: 0.22,
    primaryHover: 0.36,
    secondary: 0.06,
    secondaryHover: 0.11,
  },
} as const;

const light = {
  background: { fixed: '#ffffff' },
  container: { fixed: '#fafaf7' },
  popover: { fixed: '#fafaf7' },
  disabled: { fixed: '#f4f3ee' },
  'background-hover': { fixed: 'rgb(22 21 18 / 0.04)' },
  'background-active': { fixed: 'rgb(22 21 18 / 0.08)' },
  overlay: { fixed: 'rgb(22 21 18 / 0.32)' },
  foreground: { fixed: '#161512' },
  'muted-foreground': { fixed: '#55524a' },
  'muted-foreground-subtle': { fixed: '#6b675e' },
  'disabled-foreground': { fixed: '#a8a499' },
  'border-default': { fixed: '#e2dfd5' },
  'border-hairline': { fixed: '#efede6' },
  'focus-default': darker('brand', 56),

  'control-background': { fixed: '#f8f7f3' },
  'control-background-hover': { fixed: '#fefefd' },
  'control-background-focus': { fixed: '#ffffff' },
  'control-border': { fixed: '#8a8478' },
  'control-border-hover': fieldEdgeHover,
  'control-border-focus': darker('brand', 73),
  'control-ring-hover': { fixed: '#f4f3ee' },
  'control-ring-focus': lighter('brand', 39),

  'primary-background': { brand: true },
  'primary-background-hover': lighter('brand', 90),
  'primary-background-active': brandColor,
  'primary-foreground': label,
  'primary-border': darker('brand', 89),
  'primary-border-hover': darker('brand', 97),
  'primary-light': sheen(LIGHT_ALPHA.light.primary),
  'primary-light-hover': sheen(LIGHT_ALPHA.light.primaryHover),
  'primary-light-label': underLabel('primary-light', LIGHT_ALPHA.light.primary),
  'primary-light-label-hover': underLabel(
    'primary-light-hover',
    LIGHT_ALPHA.light.primaryHover
  ),
  'primary-ring': lighter('brand', 19),

  'secondary-background': { fixed: '#f8f7f3' },
  'secondary-background-hover': { fixed: '#fefefd' },
  'secondary-background-active': { fixed: '#f8f7f3' },
  'secondary-border': { fixed: '#e2dfd5' },
  'secondary-border-hover': { fixed: '#ecebe5' },
  'secondary-light': sheen(LIGHT_ALPHA.light.secondary),
  'secondary-light-hover': sheen(LIGHT_ALPHA.light.secondaryHover),
  'secondary-light-label': underLabel(
    'secondary-light',
    LIGHT_ALPHA.light.secondary
  ),
  'secondary-light-label-hover': underLabel(
    'secondary-light-hover',
    LIGHT_ALPHA.light.secondaryHover
  ),
  'secondary-ring': { fixed: '#f4f3ee' },

  'error-border': { fixed: '#b3261e' },
  'error-subtle-foreground': { fixed: '#b3261e' },
  'error-subtle': { fixed: '#fdecea' },
  'error-ring': { fixed: '#fbdcd8' },
} satisfies Record<string, Rule>;

/** Every color token. The dark table must set each one. */
export type ColorToken = keyof typeof light;

const dark: Record<ColorToken, Rule> = {
  background: { fixed: '#141412' },
  container: { fixed: '#1c1b19' },
  popover: { fixed: '#1c1b19' },
  disabled: { fixed: '#22211e' },
  'background-hover': { fixed: 'rgb(245 243 238 / 0.04)' },
  'background-active': { fixed: 'rgb(245 243 238 / 0.08)' },
  overlay: { fixed: 'rgb(0 0 0 / 0.64)' },
  foreground: { fixed: '#f5f3ee' },
  'muted-foreground': { fixed: '#c4c0b6' },
  'muted-foreground-subtle': { fixed: '#a19c90' },
  'disabled-foreground': { fixed: '#5e5a52' },
  'border-default': { fixed: '#2c2a25' },
  'border-hairline': { fixed: '#22211e' },
  'focus-default': brandColor,

  'control-background': { fixed: '#181715' },
  'control-background-hover': { fixed: '#21201e' },
  'control-background-focus': { fixed: '#141412' },
  'control-border': { fixed: '#736d61' },
  'control-border-hover': fieldEdgeHover,
  'control-border-focus': darker('brand', 84),
  'control-ring-hover': { fixed: 'rgb(245 243 238 / 0.045)' },
  'control-ring-focus': { alpha: 0.16, of: 'brand' },

  'primary-background': darkTint(19),
  'primary-background-hover': darkTint(26),
  'primary-background-active': darkTint(13),
  'primary-foreground': brandColor,
  'primary-border': brandColor,
  'primary-border-hover': brandColor,
  'primary-light': { alpha: LIGHT_ALPHA.dark.primary, of: 'brand' },
  'primary-light-hover': { alpha: LIGHT_ALPHA.dark.primaryHover, of: 'brand' },
  'primary-light-label': underLabel('primary-light', LIGHT_ALPHA.dark.primary),
  'primary-light-label-hover': underLabel(
    'primary-light-hover',
    LIGHT_ALPHA.dark.primaryHover
  ),
  'primary-ring': { alpha: 0.1, of: 'brand' },

  'secondary-background': { fixed: '#181715' },
  'secondary-background-hover': { fixed: '#21201e' },
  'secondary-background-active': { fixed: '#2a2926' },
  'secondary-border': { fixed: '#2c2a25' },
  'secondary-border-hover': { fixed: '#2c2a25' },
  'secondary-light': {
    fixed: `rgb(245 243 238 / ${LIGHT_ALPHA.dark.secondary})`,
  },
  'secondary-light-hover': {
    fixed: `rgb(245 243 238 / ${LIGHT_ALPHA.dark.secondaryHover})`,
  },
  'secondary-light-label': underLabel(
    'secondary-light',
    LIGHT_ALPHA.dark.secondary
  ),
  'secondary-light-label-hover': underLabel(
    'secondary-light-hover',
    LIGHT_ALPHA.dark.secondaryHover
  ),
  'secondary-ring': { fixed: 'rgb(245 243 238 / 0.045)' },

  'error-border': { fixed: '#ff6b57' },
  'error-subtle-foreground': { fixed: '#ff6b57' },
  'error-subtle': { fixed: '#3a1915' },
  'error-ring': { fixed: 'rgb(255 107 87 / 0.18)' },
};

export const rules: RuleTable = { light, dark };
