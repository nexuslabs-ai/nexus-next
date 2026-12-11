import type { sodiumFoundations } from './foundations';

type SourceToken = keyof typeof sodiumFoundations.light;

/** Only matching meanings are reused. Component state recipes remain Phase 2–4. */
export const sodiumSemanticBindings = {
  '--nx-color-background': '--page',
  '--nx-color-container': '--panel',
  '--nx-color-popover': '--panel',
  '--nx-color-foreground': '--text-1',
  '--nx-color-container-foreground': '--text-1',
  '--nx-color-popover-foreground': '--text-1',
  '--nx-color-muted-foreground': '--text-2',
  '--nx-color-muted-foreground-subtle': '--text-3',
  '--nx-color-disabled-foreground': '--text-disabled',
  '--nx-color-disabled': '--well',
  '--nx-color-border-default': '--line',
  '--nx-color-border-hairline': '--line-faint',
  '--nx-color-primary-background': '--primary-bg',
  '--nx-color-primary-background-hover': '--primary-hover',
  '--nx-color-primary-background-active': '--primary-pressed',
  '--nx-color-primary-foreground': '--primary-text',
  '--nx-color-primary-border': '--primary-edge',
  '--nx-color-secondary-background': '--secondary-bg',
  '--nx-color-secondary-background-hover': '--secondary-hover',
  '--nx-color-secondary-background-active': '--secondary-pressed',
  '--nx-color-secondary-foreground': '--text-1',
  '--nx-color-control-background': '--field-bg',
  '--nx-color-focus-default': '--focus',
  '--nx-color-error-border': '--fail',
  '--nx-color-error-subtle-foreground': '--fail-text',
  '--nx-color-error-subtle': '--fail-tint',
  '--nx-color-overlay': '--scrim',
  '--nx-typography-family-font-sans': '--font-sans',
  '--nx-typography-family-font-heading': '--font-sans',
  '--nx-typography-family-font-mono': '--font-mono',
} as const satisfies Record<`--nx-${string}`, SourceToken>;

/** Typography policy from sections 1, 3–6; headers/code retain written case. */
export const sodiumTypeRoles = {
  display: {
    source: '--type-display',
    tracking: '--tracking-display',
    casing: 'none',
    scale: 'ui',
  },
  title: {
    source: '--type-title',
    tracking: '--tracking-title',
    casing: 'none',
    scale: 'ui',
  },
  heading: {
    source: '--type-heading',
    tracking: '--tracking-heading',
    casing: 'none',
    scale: 'ui',
  },
  'heading-sm': {
    source: '--type-heading-sm',
    tracking: '--tracking-heading',
    casing: 'none',
    scale: 'ui',
  },
  figure: {
    source: '--type-figure',
    tracking: '--tracking-title',
    casing: 'none',
    scale: 'ui',
  },
  body: {
    source: '--type-body',
    tracking: '--tracking-body',
    casing: 'none',
    scale: 'ui',
  },
  'body-sm': {
    source: '--type-body-sm',
    tracking: '--tracking-body',
    casing: 'none',
    scale: 'ui',
  },
  caption: {
    source: '--type-caption',
    tracking: '--tracking-body',
    casing: 'none',
    scale: 'ui',
  },
  'label-lg': {
    source: '--type-label-lg',
    tracking: '--tracking-label-lg',
    casing: 'uppercase',
    scale: 'ui',
  },
  label: {
    source: '--type-label',
    tracking: '--tracking-label',
    casing: 'uppercase',
    scale: 'ui',
  },
  'label-sm': {
    source: '--type-label-sm',
    tracking: '--tracking-label-sm',
    casing: 'uppercase',
    scale: 'ui',
  },
  micro: {
    source: '--type-micro',
    tracking: '--tracking-label-sm',
    casing: 'uppercase',
    scale: 'ui',
  },
  code: {
    source: '--type-code',
    tracking: '--tracking-body',
    casing: 'none',
    scale: 'code',
  },
  'code-sm': {
    source: '--type-code-sm',
    tracking: '--tracking-body',
    casing: 'none',
    scale: 'code',
  },
  header: {
    source: '--type-code',
    tracking: '--tracking-body',
    casing: 'none',
    scale: 'ui',
  },
  'field-sm': {
    source: '--type-caption',
    tracking: '--tracking-body',
    casing: 'none',
    scale: 'ui',
  },
  field: {
    source: '--type-body-sm',
    tracking: '--tracking-body',
    casing: 'none',
    scale: 'ui',
  },
  'field-lg': {
    source: '--type-body',
    tracking: '--tracking-body',
    casing: 'none',
    scale: 'ui',
  },
} as const satisfies Record<
  string,
  {
    source: SourceToken;
    tracking: SourceToken;
    casing: 'none' | 'uppercase';
    scale: 'ui' | 'code';
  }
>;
