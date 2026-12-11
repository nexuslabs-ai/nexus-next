/** Foundation samples, not finished component recipes. */
export const sodiumTypography = {
  mono: 'nx:[font-family:var(--nx-sodium-font-mono)] nx:[font-size:calc(1em*var(--nx-sodium-mono-scale))] nx:[letter-spacing:0]',
  data: 'nx:tabular-nums',
  display:
    'nx:[font:var(--nx-sodium-font-display)] nx:[letter-spacing:var(--nx-sodium-tracking-display-role)] nx:[text-transform:var(--nx-sodium-case-display)]',
  title:
    'nx:[font:var(--nx-sodium-font-title)] nx:[letter-spacing:var(--nx-sodium-tracking-title-role)] nx:[text-transform:var(--nx-sodium-case-title)]',
  heading:
    'nx:[font:var(--nx-sodium-font-heading)] nx:[letter-spacing:var(--nx-sodium-tracking-heading-role)] nx:[text-transform:var(--nx-sodium-case-heading)]',
  'heading-sm':
    'nx:[font:var(--nx-sodium-font-heading-sm)] nx:[letter-spacing:var(--nx-sodium-tracking-heading-sm-role)] nx:[text-transform:var(--nx-sodium-case-heading-sm)]',
  figure:
    'nx:[font:var(--nx-sodium-font-figure)] nx:[letter-spacing:var(--nx-sodium-tracking-figure-role)] nx:[text-transform:var(--nx-sodium-case-figure)] nx:tabular-nums',
  body: 'nx:[font:var(--nx-sodium-font-body)] nx:[letter-spacing:var(--nx-sodium-tracking-body-role)] nx:[text-transform:var(--nx-sodium-case-body)]',
  'body-sm':
    'nx:[font:var(--nx-sodium-font-body-sm)] nx:[letter-spacing:var(--nx-sodium-tracking-body-sm-role)] nx:[text-transform:var(--nx-sodium-case-body-sm)]',
  caption:
    'nx:[font:var(--nx-sodium-font-caption)] nx:[letter-spacing:var(--nx-sodium-tracking-caption-role)] nx:[text-transform:var(--nx-sodium-case-caption)]',
  'label-lg':
    'nx:[font:var(--nx-sodium-font-label-lg)] nx:[letter-spacing:var(--nx-sodium-tracking-label-lg-role)] nx:[text-transform:var(--nx-sodium-case-label-lg)] nx:tabular-nums',
  label:
    'nx:[font:var(--nx-sodium-font-label)] nx:[letter-spacing:var(--nx-sodium-tracking-label-role)] nx:[text-transform:var(--nx-sodium-case-label)] nx:tabular-nums',
  'label-sm':
    'nx:[font:var(--nx-sodium-font-label-sm)] nx:[letter-spacing:var(--nx-sodium-tracking-label-sm-role)] nx:[text-transform:var(--nx-sodium-case-label-sm)] nx:tabular-nums',
  micro:
    'nx:[font:var(--nx-sodium-font-micro)] nx:[letter-spacing:var(--nx-sodium-tracking-micro-role)] nx:[text-transform:var(--nx-sodium-case-micro)] nx:tabular-nums',
  code: 'nx:[font:var(--nx-sodium-font-code)] nx:[letter-spacing:var(--nx-sodium-tracking-code-role)] nx:[text-transform:var(--nx-sodium-case-code)] nx:tabular-nums',
  'code-sm':
    'nx:[font:var(--nx-sodium-font-code-sm)] nx:[letter-spacing:var(--nx-sodium-tracking-code-sm-role)] nx:[text-transform:var(--nx-sodium-case-code-sm)] nx:tabular-nums',
  header:
    'nx:[font:var(--nx-sodium-font-header)] nx:[letter-spacing:var(--nx-sodium-tracking-header-role)] nx:[text-transform:var(--nx-sodium-case-header)] nx:tabular-nums',
  'field-sm':
    'nx:[font:var(--nx-sodium-font-field-sm)] nx:[letter-spacing:var(--nx-sodium-tracking-field-sm-role)] nx:[text-transform:var(--nx-sodium-case-field-sm)]',
  field:
    'nx:[font:var(--nx-sodium-font-field)] nx:[letter-spacing:var(--nx-sodium-tracking-field-role)] nx:[text-transform:var(--nx-sodium-case-field)]',
  'field-lg':
    'nx:[font:var(--nx-sodium-font-field-lg)] nx:[letter-spacing:var(--nx-sodium-tracking-field-lg-role)] nx:[text-transform:var(--nx-sodium-case-field-lg)]',
} as const;

export const foundationSamples = {
  button:
    'nx:[background:var(--nx-color-primary-background)] nx:[color:var(--nx-color-primary-foreground)]',
  input:
    'nx:[background:var(--nx-color-control-background)] nx:[color:var(--nx-color-foreground)]',
  card: 'nx:[background:var(--nx-color-container)] nx:[color:var(--nx-color-container-foreground)]',
  dialog:
    'nx:[background:var(--nx-color-popover)] nx:[color:var(--nx-color-popover-foreground)]',
  overlay: 'nx:[background:var(--nx-color-overlay)]',
  well: 'nx:[background:var(--nx-sodium-well)]',
  edge: 'nx:[border:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)] nx:[border-radius:var(--nx-sodium-radius)] nx:[box-shadow:var(--nx-sodium-shadow-none)]',
} as const;

export const controlGeometry = {
  sm: 'nx:[height:var(--nx-sodium-height-sm)]',
  default: 'nx:[height:var(--nx-sodium-height-default)]',
  lg: 'nx:[height:var(--nx-sodium-height-lg)]',
} as const;
