import { sodiumTypography } from '../../../looks/foundation-classes';
import type { CardVisualRecipe } from '../card.recipe';

export const sodiumCard = {
  parts: {
    root: 'nx:relative nx:flex nx:flex-col nx:box-border nx:[min-width:0] nx:[border:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)] nx:[border-radius:var(--nx-sodium-radius)] nx:[box-shadow:none] nx:[color:var(--nx-sodium-text-1)]',
    header: [
      sodiumTypography.header,
      'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:box-border nx:[min-width:0] nx:[min-height:var(--nx-sodium-head)] nx:[gap:var(--nx-sodium-space-3)] nx:[padding-inline:var(--nx-sodium-inset)] nx:[background:var(--nx-sodium-panel)] nx:[border-block-end:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)]',
    ].join(' '),
    title: [
      sodiumTypography.header,
      'nx:[margin:0] nx:[min-width:0] nx:[flex:1_1_12ch] nx:truncate nx:[color:var(--nx-sodium-text-1)]',
    ].join(' '),
    description: [
      sodiumTypography['body-sm'],
      'nx:[margin:0] nx:[min-width:0] nx:[max-width:var(--nx-sodium-measure-hint)] nx:[color:var(--nx-sodium-text-2)] nx:[overflow-wrap:anywhere]',
    ].join(' '),
    action:
      'nx:flex nx:flex-wrap nx:items-center nx:[gap:var(--nx-sodium-space-2)] nx:[margin-inline-start:auto] nx:[margin-inline-end:calc((var(--nx-sodium-control-sm)-var(--nx-sodium-icon))/-2)] nx:[min-width:0] nx:[max-width:100%]',
    content: [
      sodiumTypography['body-sm'],
      'nx:flex nx:flex-1 nx:flex-col nx:[min-width:0] nx:[[data-slot=card-content]+&]:[border-block-start:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)]',
    ].join(' '),
    footer:
      'nx:flex nx:flex-wrap nx:items-center nx:justify-end nx:[gap:var(--nx-sodium-space-2)] nx:[padding:var(--nx-sodium-inset)] nx:[border-block-start:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)] nx:[min-width:0]',
    meta: [
      sodiumTypography['code-sm'],
      'nx:[min-width:0] nx:[color:var(--nx-sodium-text-2)] nx:[overflow-wrap:anywhere] nx:[[data-slot=card-footer]>&]:[margin-inline-end:auto]',
    ].join(' '),
    row: 'nx:flex nx:flex-wrap nx:items-center nx:[gap:var(--nx-sodium-space-3)] nx:[padding:var(--nx-sodium-inset)] nx:[min-width:0] nx:[overflow-wrap:anywhere] nx:[border-block-end:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line-faint)] nx:last:[border-block-end-width:0]',
  },
  variants: {
    frame: 'nx:[background:var(--nx-sodium-page)]',
    panel: 'nx:[background:var(--nx-sodium-panel)]',
  },
  padding: {
    default:
      'nx:[padding:var(--nx-sodium-inset)] nx:[gap:var(--nx-sodium-space-3)]',
    none: 'nx:[padding:0]',
  },
} satisfies CardVisualRecipe;
