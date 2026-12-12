import type { Mode } from './color/engine/types.ts';

/** Non-color custom properties, written as they appear in CSS. */
export type Values = Record<`--nx-${string}`, string>;

const SANS = 'var(--nx-typography-family-font-sans)';
const MONO = 'var(--nx-typography-family-font-mono)';
const UI_SCALE = 'var(--nx-ui-scale)';
const CODE_SCALE = 'var(--nx-code-scale)';

/** A `font` shorthand whose size and line height follow `scale`. */
const font = (
  weight: number,
  size: number,
  lineHeight: number,
  family: string,
  scale: string
) =>
  `${weight} calc(${size}px * ${scale})/calc(${lineHeight}px * ${scale}) ${family}`;

/** Values the recipe does not give. Each has a GAPS.md entry. */
export const GAP_VALUES = {
  '--nx-z-index-modal': '50',
  '--nx-motion-duration-spin': '900ms',
  '--nx-pending-stroke': '2px',
} satisfies Values;

const shared = {
  '--nx-typography-family-font-sans': '"DM Sans", system-ui, sans-serif',
  '--nx-typography-family-font-mono': 'ui-monospace, monospace',
  '--nx-typography-font-body': font(400, 16, 24, SANS, UI_SCALE),
  '--nx-typography-font-code': font(400, 16, 24, MONO, CODE_SCALE),
  '--nx-typography-font-label': font(600, 16, 24, SANS, UI_SCALE),
  '--nx-typography-font-caption': font(400, 14, 20, SANS, UI_SCALE),
  '--nx-typography-font-title': font(600, 20, 26, SANS, UI_SCALE),
  '--nx-typography-font-heading': font(600, 32, 38, SANS, UI_SCALE),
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
