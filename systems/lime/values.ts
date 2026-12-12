import type { Mode } from './color/engine/types.ts';

/** Non-color custom properties, written as they appear in CSS. */
export type Values = Record<`--nx-${string}`, string>;

const shadow = (alpha: number) =>
  `color-mix(in srgb, var(--nx-color-shadow) ${alpha}%, transparent)`;

const shared = {
  '--nx-typography-family-font-sans':
    '"Hanken Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  '--nx-typography-size-sm': '14px',
  '--nx-typography-size-base': '16px',
  '--nx-typography-size-lg': '18px',
  '--nx-typography-size-xl': '22px',
  '--nx-typography-line-height-tight': '1.2',
  '--nx-typography-line-height-normal': '1.5',
  '--nx-typography-letterspacing-tight': '-0.01em',
  '--nx-typography-weight-medium': '500',
  '--nx-typography-font-body':
    '400 calc(var(--nx-typography-size-sm) * var(--nx-ui-scale))/var(--nx-typography-line-height-normal) var(--nx-typography-family-font-sans)',
  '--nx-control-height-sm': '32px',
  '--nx-control-height-md': '40px',
  '--nx-control-height-lg': '48px',
  '--nx-radius-sm': '6px',
  '--nx-radius-field': '12px',
  '--nx-radius-panel': '16px',
  '--nx-radius-sheet': '24px',
  '--nx-radius-control': '999px',
  '--nx-motion-duration-faster': '80ms',
  '--nx-motion-duration-fast': '140ms',
  '--nx-motion-duration-default': '200ms',
  '--nx-motion-duration-slow': '280ms',
  '--nx-motion-duration-spin': '900ms',
  '--nx-motion-ease-enter': 'cubic-bezier(0.16, 1, 0.3, 1)',
  '--nx-motion-ease-exit': 'cubic-bezier(0.4, 0, 1, 1)',
  '--nx-motion-scale-enter': '0.97',
  '--nx-motion-scale-press': '0.98',
  '--nx-z-index-modal': '40',
  '--nx-overlay-width-sm': '384px',
  '--nx-overlay-width-md': '480px',
  '--nx-overlay-width-lg': '640px',
  '--nx-focus-offset': '2px',
  '--nx-borderwidth-focus': '2px',
} satisfies Values;

/** Every value that is not a color, per mode. */
export const values: Record<Mode, Values> = {
  light: {
    ...shared,
    '--nx-shadow-overlay': `0 24px 48px -12px ${shadow(24)}, 0 4px 12px ${shadow(8)}`,
    '--nx-glow-light-primary': '1',
    '--nx-glow-light-error': '0.4',
  },
  dark: {
    ...shared,
    '--nx-shadow-overlay': `0 24px 48px -12px ${shadow(70)}, 0 0 0 1px var(--nx-color-border-hairline)`,
    '--nx-glow-light-primary': '0.25',
    '--nx-glow-light-error': '1',
  },
};
