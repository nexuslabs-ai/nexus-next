import type { Mode } from './color/engine/types.ts';

/** Non-color custom properties, written as they appear in CSS. */
export type Values = Record<`--nx-${string}`, string>;

const SANS = 'var(--nx-typography-family-font-sans)';
const MONO = 'var(--nx-typography-family-font-mono)';
const UI_SCALE = 'var(--nx-ui-scale)';
const CODE_SCALE = 'var(--nx-code-scale)';

/**
 * A `font` shorthand. Size and line height are recipe px, emitted in rem times
 * the text-size preference `scale`.
 */
const font = (
  weight: number,
  size: number,
  lineHeight: number,
  family: string,
  scale: string
) =>
  `${weight} calc(${size / 16}rem * ${scale})/calc(${lineHeight / 16}rem * ${scale}) ${family}`;

/**
 * A field role. As `font` at the ui scale, but a smaller text size never takes
 * it under its recipe size, which the recipe sets as a minimum.
 */
const fieldFont = (
  weight: number,
  size: number,
  lineHeight: number,
  family: string
) =>
  `${weight} max(${size / 16}rem, calc(${size / 16}rem * ${UI_SCALE}))/max(${lineHeight / 16}rem, calc(${lineHeight / 16}rem * ${UI_SCALE})) ${family}`;

const shared = {
  '--nx-typography-family-font-sans': 'Inter, system-ui, sans-serif',
  '--nx-typography-family-font-mono':
    '"IBM Plex Mono", ui-monospace, monospace',
  '--nx-typography-font-body': font(400, 14, 20, SANS, UI_SCALE),
  '--nx-typography-font-label': font(500, 14, 20, SANS, UI_SCALE),
  '--nx-typography-font-title': font(600, 16, 24, SANS, UI_SCALE),
  '--nx-typography-font-heading': font(600, 28, 34, SANS, UI_SCALE),
  '--nx-typography-letterspacing-heading': '-0.02em',
  '--nx-typography-font-field': fieldFont(400, 16, 24, SANS),
  '--nx-typography-font-field-mono': fieldFont(400, 16, 24, MONO),
  '--nx-typography-font-caption': font(400, 12, 18, SANS, UI_SCALE),
  '--nx-typography-letterspacing-caption': '0.01em',
  '--nx-typography-font-code': font(400, 14, 20, MONO, CODE_SCALE),
  '--nx-control-height-sm': '36px',
  '--nx-control-height-md': '40px',
  '--nx-control-height-lg': '48px',
  '--nx-control-inset-sm': '12px',
  '--nx-control-inset-md': '14px',
  '--nx-control-inset-lg': '18px',
  '--nx-control-gap': '8px',
  '--nx-icon-size-sm': '16px',
  '--nx-icon-size-md': '20px',
  '--nx-icon-size-lg': '20px',
  '--nx-radius-control': '4px',
  '--nx-radius-card': '6px',
  '--nx-radius-overlay': '8px',
  '--nx-card-padding': '16px',
  '--nx-card-gap': '12px',
  '--nx-layout-header-height': '56px',
  '--nx-overlay-width-sm': '384px',
  '--nx-overlay-width-md': '560px',
  '--nx-overlay-width-lg': '720px',
  '--nx-overlay-padding': '20px',
  '--nx-overlay-gutter': '16px',
  '--nx-overlay-max-height': 'calc(100svh - 64px)',
  '--nx-overlay-top': 'max((100svh - var(--nx-overlay-max-height)) / 2, 16svh)',
  '--nx-shadow-overlay': '0 20px 56px rgb(0 0 0 / 0.28)',
  '--nx-borderwidth-default': '1px',
  '--nx-borderwidth-focus': '2px',
  '--nx-focus-offset': '2px',
  '--nx-hit-area-min': '44px',
  '--nx-input-group-inset': '4px',
  '--nx-pending-size': '16px',
  '--nx-underline-width': '1px',
  '--nx-underline-width-hover': '2px',
  '--nx-underline-width-press': '3px',
  '--nx-underline-offset': '3px',
  '--nx-motion-duration-state': '120ms',
  '--nx-motion-duration-overlay': '160ms',
  '--nx-motion-duration-pending': '800ms',
  '--nx-motion-ease-standard': 'cubic-bezier(0.2, 0, 0, 1)',
  '--nx-motion-distance-overlay': '4px',
  '--nx-z-index-modal': '50',
} satisfies Values;

/** Every value that is not a color, per mode. None differs by mode. */
export const values: Record<Mode, Values> = { light: shared, dark: shared };
