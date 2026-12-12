import type { Mode } from './color/engine/types.ts';

/** Non-color custom properties, written as they appear in CSS. */
export type Values = Record<`--nx-${string}`, string>;

const SANS = 'var(--nx-typography-family-font-sans)';
const MONO = 'var(--nx-typography-family-font-mono)';
const UI_SCALE = 'var(--nx-ui-scale)';
const CODE_SCALE = 'var(--nx-code-scale)';

/** A `font` shorthand at weight 400 whose size and line height follow `scale`. */
const font = (
  size: number,
  lineHeight: number,
  family: string,
  scale: string
) =>
  `400 calc(${size}px * ${scale})/calc(${lineHeight}px * ${scale}) ${family}`;

const shared = {
  '--nx-typography-family-font-sans':
    '"Inter Display", "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  '--nx-typography-family-font-mono':
    '"Commit Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  '--nx-typography-mono-scale': '0.85',
  '--nx-typography-font-body': font(15, 24, SANS, UI_SCALE),
  '--nx-typography-font-body-sm': font(14, 20, SANS, UI_SCALE),
  '--nx-typography-font-caption': font(13, 18, SANS, UI_SCALE),
  '--nx-typography-font-label-lg': font(14, 20, MONO, UI_SCALE),
  '--nx-typography-font-label': font(13, 16, MONO, UI_SCALE),
  '--nx-typography-font-label-sm': font(12, 16, MONO, UI_SCALE),
  '--nx-typography-font-header': font(13, 20, MONO, UI_SCALE),
  '--nx-typography-font-code': font(13, 20, MONO, CODE_SCALE),
  '--nx-typography-font-code-sm': font(12, 16, MONO, CODE_SCALE),
  '--nx-typography-letterspacing-normal': '0em',
  '--nx-typography-letterspacing-label-lg': '0.04em',
  '--nx-typography-letterspacing-label': '0.05em',
  '--nx-typography-letterspacing-label-sm': '0.06em',
  '--nx-typography-measure-hint': '60ch',
  '--nx-control-height-sm': '26px',
  '--nx-control-height-md': '32px',
  '--nx-control-height-lg': '36px',
  '--nx-control-inset-sm': '7px',
  '--nx-control-inset-md': '10px',
  '--nx-control-inset-lg': '11px',
  '--nx-layout-header-height': '38px',
  '--nx-icon-size-sm': '14px',
  '--nx-icon-size-md': '16px',
  '--nx-borderwidth-default': '1px',
  '--nx-borderwidth-focus': '2px',
  '--nx-focus-offset': '2px',
  '--nx-radius-default': '0px',
  '--nx-pending-cell-size': '3px',
  '--nx-motion-duration-faster': '80ms',
  '--nx-motion-duration-fast': '120ms',
  '--nx-motion-duration-default': '160ms',
  '--nx-motion-duration-moderate': '240ms',
  '--nx-motion-duration-slow': '320ms',
  '--nx-motion-duration-pending': '800ms',
  '--nx-motion-ease-enter': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  '--nx-motion-ease-exit': 'cubic-bezier(0.4, 0, 1, 1)',
  '--nx-motion-ease-soft': 'cubic-bezier(0.22, 0.8, 0.24, 1)',
  '--nx-overlay-width-sm': '400px',
  '--nx-overlay-width-md': '480px',
  '--nx-overlay-width-lg': '640px',
  '--nx-z-index-modal': '50',
} satisfies Values;

/** Every value that is not a color, per mode. None differs by mode. */
export const values: Record<Mode, Values> = { light: shared, dark: shared };
