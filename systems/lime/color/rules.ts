import type { Rule, RuleTable } from './engine/rules.ts';

/** Near-black or white, whichever reads better on the brand fill. */
const label: Rule = {
  readable: ['#0f0f0d', '#ffffff'],
  on: 'primary-background',
  tier: 'ui',
};

/** The dark-mode accent: the brand pulled toward a mid gray. */
const darkAccent: Rule = { mix: ['brand', '#696969'], amount: 80 };

const darker = (of: string, amount: number): Rule => ({
  mix: [of, '#000000'],
  amount,
});
const lighter = (of: string, amount: number): Rule => ({
  mix: [of, '#ffffff'],
  amount,
});
/** Dark-mode error fills: each spec color mixed toward white by one amount. */
const errorFill = (spec: string): Rule => lighter(spec, 58);
const sheen = (alpha: number): Rule => ({
  fixed: `rgb(255 255 255 / ${alpha})`,
});

export const rules: RuleTable = {
  light: {
    background: { fixed: '#ffffff' },
    container: { fixed: '#f6f5f2' },
    'secondary-background': { fixed: '#efeeea' },
    'secondary-background-hover': { fixed: '#e6e4df' },
    popover: { fixed: '#ffffff' },
    'control-background': { fixed: '#f6f5f2' },
    overlay: { fixed: 'rgb(15 15 13 / 0.5)' },
    shadow: { fixed: '#282414' },
    foreground: { fixed: '#0f0f0d' },
    'muted-foreground': { fixed: '#4a4943' },
    'muted-foreground-subtle': { fixed: '#6b6a63' },
    'disabled-foreground': { fixed: '#a6a49b' },
    'border-hairline': { fixed: '#e6e4df' },
    'border-default': { fixed: '#cfcdc6' },
    'control-border': { fixed: '#85827a' },
    'control-border-hover': {
      mix: ['control-border', 'foreground'],
      amount: 70,
    },

    'primary-background': { brand: true },
    'primary-foreground': label,
    'primary-border': darker('brand', 65),
    'focus-default': darker('brand', 65),
    'primary-glow-from': darker('brand', 98),
    'primary-glow-to': lighter('brand', 72),
    'primary-glow-from-lit': lighter('brand', 99),
    'primary-glow-to-lit': lighter('brand', 57),
    'primary-glow-from-press': darker('brand', 92),
    'primary-glow-to-press': lighter('brand', 92),
    'primary-glow-edge': sheen(0.7),
    'primary-glow-edge-lit': sheen(0.9),
    'primary-glow-bloom': sheen(0.28),
    'primary-glow-bloom-lit': sheen(0.4),
    'primary-glow-cast': darker('brand', 60),

    'error-background': { fixed: '#d93636' },
    'error-foreground': { fixed: '#ffffff' },
    'error-subtle-foreground': { fixed: '#b42323' },
    'error-glow-from': { fixed: '#a31f1f' },
    'error-glow-to': { fixed: '#c42b2b' },
    'error-glow-from-lit': { fixed: '#b02424' },
    'error-glow-to-lit': { fixed: '#d03333' },
    'error-glow-from-press': { fixed: '#8a1818' },
    'error-glow-to-press': { fixed: '#a82121' },
    'error-glow-edge': sheen(0.4),
    'error-glow-edge-lit': sheen(0.6),
    'error-glow-bloom': sheen(0.16),
    'error-glow-bloom-lit': sheen(0.24),
    'error-glow-cast': { fixed: '#821e1e' },
  },
  dark: {
    background: { fixed: '#0e0e0c' },
    container: { fixed: '#1a1a17' },
    'secondary-background': { fixed: '#262622' },
    'secondary-background-hover': { fixed: '#32322d' },
    popover: { fixed: '#1f1f1c' },
    'control-background': { fixed: '#1a1a17' },
    overlay: { fixed: 'rgb(0 0 0 / 0.64)' },
    shadow: { fixed: '#000000' },
    foreground: { fixed: '#f4f3ee' },
    'muted-foreground': { fixed: '#c9c7be' },
    'muted-foreground-subtle': { fixed: '#9a9890' },
    'disabled-foreground': { fixed: '#5e5d57' },
    'border-hairline': { fixed: '#2e2e29' },
    'border-default': { fixed: '#3f3f39' },
    'control-border': { fixed: '#8a8880' },
    'control-border-hover': {
      mix: ['control-border', 'foreground'],
      amount: 70,
    },

    'primary-background': darkAccent,
    'primary-foreground': label,
    'primary-border': darkAccent,
    'focus-default': darkAccent,
    'primary-glow-from': darker('primary-background', 97),
    'primary-glow-to': lighter('primary-background', 80),
    'primary-glow-from-lit': darker('primary-background', 99),
    'primary-glow-to-lit': lighter('primary-background', 71),
    'primary-glow-from-press': darker('primary-background', 93),
    'primary-glow-to-press': lighter('primary-background', 95),
    'primary-glow-edge': sheen(0.3),
    'primary-glow-edge-lit': sheen(0.45),
    'primary-glow-bloom': sheen(0.12),
    'primary-glow-bloom-lit': sheen(0.18),
    'primary-glow-cast': { fixed: '#000000' },

    'error-background': errorFill('#e5484d'),
    'error-foreground': { fixed: '#0f0f0d' },
    'error-subtle-foreground': { fixed: '#ff8a8a' },
    'error-glow-from': errorFill('#da474c'),
    'error-glow-to': errorFill('#f36a6f'),
    'error-glow-from-lit': errorFill('#e45a5f'),
    'error-glow-to-lit': errorFill('#f98285'),
    'error-glow-from-press': errorFill('#d24449'),
    'error-glow-to-press': errorFill('#ec6368'),
    'error-glow-edge': sheen(0.5),
    'error-glow-edge-lit': sheen(0.75),
    'error-glow-bloom': sheen(0.2),
    'error-glow-bloom-lit': sheen(0.3),
    'error-glow-cast': { fixed: '#000000' },
  },
};
