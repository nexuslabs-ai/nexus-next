import type { ButtonVisualRecipe } from '../button.recipe';

/** Pinned Lime materials; error/dashed and centered pending are reviewed adaptations. */
export const limeButton = {
  parts: {
    root: 'nx:lime-button nx:group/button',
    label: 'nx:[min-width:0] nx:truncate',
    startIcon:
      'nx:inline-flex nx:shrink-0 nx:[&_svg]:[width:16px] nx:[&_svg]:[height:16px] nx:[&_svg]:pointer-events-none',
    endIcon:
      'nx:inline-flex nx:shrink-0 nx:[&_svg]:[width:16px] nx:[&_svg]:[height:16px] nx:[&_svg]:pointer-events-none',
    loadingContent:
      'nx:relative nx:z-[1] nx:grid nx:[min-width:0] nx:place-items-center',
    loadingLabel:
      'nx:col-start-1 nx:row-start-1 nx:inline-flex nx:max-w-full nx:[min-width:0] nx:items-center nx:justify-center nx:[gap:8px] nx:group-data-[loading]/button:opacity-0',
    loadingIndicator: 'nx:lime-spinner nx:absolute',
  },
  variants: {
    default:
      'nx:lime-glow nx:lime-glow-before nx:lime-glow-state nx:[--nx-lime-glow-from:var(--nx-lime-glow-accent-from)] nx:[--nx-lime-glow-to:var(--nx-lime-glow-accent-to)] nx:[--nx-lime-glow-edge:var(--nx-lime-glow-accent-edge)] nx:[--nx-lime-glow-bloom:var(--nx-lime-glow-accent-bloom)] nx:[--nx-lime-glow-cast:var(--nx-lime-glow-accent-cast)] nx:[--nx-lime-glow-light:var(--nx-lime-glow-accent-light)] nx:[--nx-lime-glow-from-lit:var(--nx-lime-glow-accent-from-lit)] nx:[--nx-lime-glow-to-lit:var(--nx-lime-glow-accent-to-lit)] nx:[--nx-lime-glow-edge-lit:var(--nx-lime-glow-accent-edge-lit)] nx:[--nx-lime-glow-bloom-lit:var(--nx-lime-glow-accent-bloom-lit)] nx:[--nx-lime-glow-press-from:var(--nx-lime-glow-accent-from-press)] nx:[--nx-lime-glow-press-to:var(--nx-lime-glow-accent-to-press)] nx:[background-color:var(--nx-lime-accent)] nx:[color:var(--nx-lime-glow-accent-fg)]',
    secondary:
      'nx:[background:var(--nx-lime-surface-2)] nx:[color:var(--nx-lime-fg)] nx:hover:enabled:[background:var(--nx-lime-surface-3)]',
    ghost:
      'nx:[background:transparent] nx:[color:var(--nx-lime-fg)] nx:hover:enabled:[background:var(--nx-lime-surface-2)]',
    outline:
      'nx:[border:1px_solid_var(--nx-lime-line-strong)] nx:[background:transparent] nx:[color:var(--nx-lime-fg)] nx:hover:enabled:[background:var(--nx-lime-surface)]',
    dashed:
      'nx:[border:1px_dashed_var(--nx-lime-line-strong)] nx:[background:transparent] nx:[color:var(--nx-lime-fg)] nx:hover:enabled:[background:var(--nx-lime-surface)]',
    destructive:
      'nx:lime-glow nx:lime-glow-before nx:lime-glow-state nx:[--nx-lime-glow-from:var(--nx-lime-glow-danger-from)] nx:[--nx-lime-glow-to:var(--nx-lime-glow-danger-to)] nx:[--nx-lime-glow-edge:var(--nx-lime-glow-danger-edge)] nx:[--nx-lime-glow-bloom:var(--nx-lime-glow-danger-bloom)] nx:[--nx-lime-glow-cast:var(--nx-lime-glow-danger-cast)] nx:[--nx-lime-glow-light:var(--nx-lime-glow-danger-light)] nx:[--nx-lime-glow-from-lit:var(--nx-lime-glow-danger-from-lit)] nx:[--nx-lime-glow-to-lit:var(--nx-lime-glow-danger-to-lit)] nx:[--nx-lime-glow-edge-lit:var(--nx-lime-glow-danger-edge-lit)] nx:[--nx-lime-glow-bloom-lit:var(--nx-lime-glow-danger-bloom-lit)] nx:[--nx-lime-glow-press-from:var(--nx-lime-glow-danger-from-press)] nx:[--nx-lime-glow-press-to:var(--nx-lime-glow-danger-to-press)] nx:[background-color:var(--nx-lime-danger)] nx:[color:var(--nx-lime-on-danger)]',
    error:
      'nx:[border:1px_solid_transparent] nx:[background:var(--nx-lime-danger-tint)] nx:[color:var(--nx-lime-danger-text)] nx:hover:enabled:[border:1px_solid_var(--nx-lime-danger-text)]',
    link: 'nx:[background:transparent] nx:[color:var(--nx-lime-fg)] nx:[border-radius:var(--nx-lime-radius-sm)] nx:[padding-inline:0]! nx:[height:auto]! nx:[min-height:max(24px,1lh)]! nx:underline-offset-4 nx:hover:enabled:underline',
  },
  sizes: {
    sm: 'nx:[min-height:max(var(--nx-lime-control-sm),calc(1lh+8px))] nx:[font-size:calc(var(--nx-lime-text-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))] nx:[padding-inline:12px] nx:data-[variant=default]:lime-glow-subtle nx:data-[variant=destructive]:lime-glow-subtle nx:data-[variant=default]:lime-glow-subtle-before nx:data-[variant=destructive]:lime-glow-subtle-before',
    default:
      'nx:[min-height:max(var(--nx-lime-control-md),calc(1lh+8px))] nx:[font-size:calc(var(--nx-lime-text-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))] nx:[padding-inline:16px]',
    lg: 'nx:[min-height:max(var(--nx-lime-control-lg),calc(1lh+8px))] nx:[font-size:calc(var(--nx-lime-text-base)*var(--nx-ui-scale))] nx:[line-height:calc(24px*var(--nx-ui-scale))] nx:[padding-inline:24px]',
    'icon-sm':
      'nx:[min-height:max(var(--nx-lime-control-sm),calc(1lh+8px))] nx:[font-size:calc(var(--nx-lime-text-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))] nx:[padding-inline:0px] nx:[width:max(var(--nx-lime-control-sm),calc(1lh+8px))] nx:data-[variant=default]:lime-glow-subtle nx:data-[variant=destructive]:lime-glow-subtle nx:data-[variant=default]:lime-glow-subtle-before nx:data-[variant=destructive]:lime-glow-subtle-before',
    icon: 'nx:[min-height:max(var(--nx-lime-control-md),calc(1lh+8px))] nx:[font-size:calc(var(--nx-lime-text-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))] nx:[padding-inline:0px] nx:[width:max(var(--nx-lime-control-md),calc(1lh+8px))]',
    'icon-lg':
      'nx:[min-height:max(var(--nx-lime-control-lg),calc(1lh+8px))] nx:[font-size:calc(var(--nx-lime-text-base)*var(--nx-ui-scale))] nx:[line-height:calc(24px*var(--nx-ui-scale))] nx:[padding-inline:0px] nx:[width:max(var(--nx-lime-control-lg),calc(1lh+8px))]',
  },
} satisfies ButtonVisualRecipe;
