import type { CardVisualRecipe } from '../card.recipe';

/** frame → surface; panel → outline. Other source Card variants are unsupported. */
export const limeCard = {
  parts: {
    root: 'nx:flex nx:[min-width:0] nx:flex-col nx:[gap:16px] nx:[padding:20px] nx:[border-radius:var(--nx-lime-radius-panel)] nx:[color:var(--nx-lime-fg)] nx:[font:var(--nx-lime-font-body)]',
    header: 'nx:flex nx:[min-width:0] nx:flex-col nx:[gap:4px]',
    title:
      'nx:[margin:0] nx:[min-width:0] nx:[overflow-wrap:anywhere] nx:[font-size:calc(var(--nx-lime-text-lg)*var(--nx-ui-scale))] nx:[font-weight:600] nx:[line-height:var(--nx-lime-leading-tight)]',
    description:
      'nx:[margin:0] nx:[color:var(--nx-lime-fg-2)] nx:[overflow-wrap:anywhere]',
    action: 'nx:flex nx:flex-wrap nx:items-center nx:[gap:8px]',
    content: 'nx:flex nx:[min-width:0] nx:flex-col nx:[gap:12px]',
    footer: 'nx:flex nx:flex-wrap nx:items-center nx:[gap:8px]',
    meta: 'nx:[color:var(--nx-lime-fg-3)]',
    row: 'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:[gap:8px] nx:[padding-block:12px] nx:[border-bottom:1px_solid_var(--nx-lime-line)] nx:last:[border-bottom:0]',
  },
  variants: {
    frame: 'nx:[background:var(--nx-lime-surface)] nx:[border:0]',
    panel:
      'nx:[background:var(--nx-lime-page)] nx:[border:1px_solid_var(--nx-lime-line)]',
  },
  padding: {
    default: '',
    none: 'nx:[gap:0]',
  },
} satisfies CardVisualRecipe;
