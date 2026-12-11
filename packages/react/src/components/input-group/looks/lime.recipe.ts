import type { InputGroupVisualRecipe } from '../input-group.recipe';

/** Derived composition of the source field and shared actions. */
export const limeInputGroup = {
  parts: {
    root: 'nx:lime-field nx:flex nx:flex-wrap nx:items-center',
    addon:
      'nx:flex nx:shrink-0 nx:items-center nx:[gap:8px] nx:[padding-inline:12px] nx:[color:var(--nx-lime-fg-3)] nx:[&_svg]:[width:16px] nx:[&_svg]:[height:16px]',
    text: 'nx:[font:var(--nx-lime-font-body)]',
    control:
      'nx:lime-input nx:[min-height:calc(var(--nx-lime-control-height)-2px)] nx:[min-width:0] nx:flex-1 nx:[border:0] nx:[background:transparent] nx:[color:inherit] nx:focus-visible:outline-hidden nx:disabled:cursor-not-allowed',
    textarea:
      'nx:basis-full nx:resize-y nx:[min-height:96px] nx:[padding-block:8px]',
    action: 'nx:[padding-block:0]',
  },
  variants: {
    bordered:
      'nx:[--nx-lime-field-edge:var(--nx-lime-line-strong)] nx:[--nx-lime-field-fill:var(--nx-lime-field)]',
    borderless:
      'nx:[--nx-lime-field-edge:transparent] nx:[--nx-lime-field-fill:var(--nx-lime-field)]',
  },
  align: {
    'inline-start': 'nx:order-first',
    'inline-end': 'nx:order-last',
    'block-start': 'nx:order-first nx:basis-full nx:[padding-block:8px]',
    'block-end': 'nx:order-last nx:basis-full nx:[padding-block:8px]',
  },
  actionSizes: {
    xs: 'nx:[min-height:var(--nx-lime-control-sm)] nx:[padding-inline:8px]',
    sm: 'nx:[min-height:var(--nx-lime-control-sm)] nx:[padding-inline:12px]',
    'icon-xs':
      'nx:[min-height:var(--nx-lime-control-sm)] nx:[width:var(--nx-lime-control-sm)] nx:[padding:0]',
    'icon-sm':
      'nx:[min-height:var(--nx-lime-control-sm)] nx:[width:var(--nx-lime-control-sm)] nx:[padding:0]',
  },
} satisfies InputGroupVisualRecipe;
