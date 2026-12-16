import type { Mode } from './color/engine/types.ts';

/** Non-color custom properties, written as they appear in CSS. */
export type Values = Record<`--nx-${string}`, string>;

const SANS = 'var(--nx-typography-family-font-sans)';
const MONO = 'var(--nx-typography-family-font-mono)';
const UI_SCALE = 'var(--nx-ui-scale)';
const CODE_SCALE = 'var(--nx-code-scale)';

/** A length in rem that follows a preference `scale`. */
const scaled = (rem: number, scale: string) => `calc(${rem}rem * ${scale})`;

/**
 * A `font` shorthand in rem, so it follows the reader's browser font size,
 * whose size and line height also follow `scale`. `lineHeight` is rem, or the
 * variable that holds the role's line height.
 */
const font = (
  weight: number,
  size: number,
  lineHeight: number | string,
  family: string,
  scale: string
) => {
  const line =
    typeof lineHeight === 'number' ? scaled(lineHeight, scale) : lineHeight;
  return `${weight} ${scaled(size, scale)}/${line} ${family}`;
};

/**
 * The recipe's `px` at the default text size, in rem times a preference
 * `scale`, and never under `px` itself, whatever the browser's font size.
 */
const floored = (px: number, scale: string) =>
  `max(${px}px, ${scaled(px / 16, scale)})`;

/**
 * A field's `font` shorthand: its size and line height follow the reader's
 * browser font size and the preference `scale` up, and never drop under the
 * recipe's px.
 */
const fieldFont = (
  weight: number,
  size: number,
  lineHeight: number,
  family: string,
  scale: string
) =>
  `${weight} ${floored(size, scale)}/${floored(lineHeight, scale)} ${family}`;

/** Values the recipe does not give. Each has a GAPS.md entry. */
export const GAP_VALUES = {
  '--nx-z-index-modal': '50',
  '--nx-motion-duration-spin': '900ms',
  '--nx-pending-stroke': '2px',
  // A dialog's top, never lower than centering puts it. 32px is half the
  // height cap's 64px.
  '--nx-overlay-top': 'max(32px, 16svh)',
} satisfies Values;

const shared = {
  '--nx-typography-family-font-sans': '"DM Sans", system-ui, sans-serif',
  '--nx-typography-family-font-mono': 'ui-monospace, monospace',
  '--nx-typography-font-body': font(400, 1, 1.5, SANS, UI_SCALE),
  '--nx-typography-font-code': font(400, 1, 1.5, MONO, CODE_SCALE),
  '--nx-typography-font-field': fieldFont(400, 16, 24, SANS, UI_SCALE),
  '--nx-typography-font-field-code': fieldFont(400, 16, 24, MONO, CODE_SCALE),
  '--nx-typography-font-label': font(600, 1, 1.5, SANS, UI_SCALE),
  '--nx-typography-font-caption': font(400, 0.875, 1.25, SANS, UI_SCALE),
  // Card and Dialog headers size their first row from the title's line.
  '--nx-typography-line-height-title': scaled(1.625, UI_SCALE),
  '--nx-typography-font-title': font(
    600,
    1.25,
    'var(--nx-typography-line-height-title)',
    SANS,
    UI_SCALE
  ),
  '--nx-typography-font-heading': font(600, 2, 2.375, SANS, UI_SCALE),
  '--nx-typography-letterspacing-heading': '-0.02em',
  '--nx-control-height-sm': '40px',
  '--nx-control-height-md': '48px',
  '--nx-control-height-lg': '56px',
  '--nx-control-inset-sm': '14px',
  '--nx-control-inset-md': '20px',
  '--nx-control-inset-lg': '24px',
  '--nx-control-gap': '8px',
  '--nx-icon-size-sm': '16px',
  '--nx-icon-size-md': '20px',
  '--nx-icon-size-lg': '20px',
  '--nx-target-size-min': '44px',
  '--nx-field-action-inset': '4px',
  '--nx-pending-size': '16px',
  '--nx-radius-control': '10px',
  '--nx-radius-panel': '14px',
  '--nx-radius-sheet': '18px',
  '--nx-card-padding': '20px',
  '--nx-card-gap': '16px',
  '--nx-media-ratio': '16 / 9',
  '--nx-step-marker-size': '32px',
  '--nx-spacing-1': '4px',
  '--nx-spacing-2': '8px',
  '--nx-spacing-3': '12px',
  '--nx-spacing-4': '16px',
  '--nx-spacing-6': '24px',
  '--nx-spacing-8': '32px',
  '--nx-spacing-12': '48px',
  '--nx-spacing-16': '64px',
  '--nx-borderwidth-default': '1px',
  '--nx-borderwidth-strong': '2px',
  '--nx-borderwidth-heavy': '3px',
  '--nx-borderwidth-focus': '2px',
  '--nx-focus-offset': '2px',
  '--nx-underline-offset': '3px',
  '--nx-overlay-width-sm': '400px',
  '--nx-overlay-width-md': '560px',
  '--nx-overlay-width-lg': '720px',
  '--nx-overlay-padding': '24px',
  '--nx-overlay-gutter': '16px',
  '--nx-overlay-max-height': 'calc(100svh - 64px)',
  '--nx-shadow-overlay': '0 20px 60px rgba(0,0,0,0.22)',
  '--nx-motion-duration-fast': '160ms',
  '--nx-motion-duration-default': '200ms',
  '--nx-motion-ease-default': 'cubic-bezier(0.2, 0, 0, 1)',
  '--nx-motion-distance-enter': '4px',
  ...GAP_VALUES,
} satisfies Values;

/** Every value that is not a color, per mode. None differs by mode. */
export const values: Record<Mode, Values> = { light: shared, dark: shared };
