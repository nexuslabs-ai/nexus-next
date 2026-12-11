import { sodiumTypography } from '../../../looks/foundation-classes';
import type { DialogVisualRecipe } from '../dialog.recipe';

const fade =
  'nx:[opacity:1] nx:[transition-property:opacity] nx:[transition-duration:var(--nx-sodium-dur-overlay)] nx:starting:[opacity:0] nx:data-[state=closed]:[opacity:0] nx:data-[state=closed]:[transition-duration:var(--nx-sodium-dur-state)] nx:data-[state=closed]:[animation:nx-sodium-dialog-presence_var(--nx-sodium-dur-state)_linear]';

export const sodiumDialog = {
  parts: {
    overlay: [
      fade,
      'nx:fixed nx:[inset:0] nx:[z-index:var(--nx-sodium-z-overlay)] nx:[background:var(--nx-sodium-scrim)] nx:[backdrop-filter:none] nx:[transition-timing-function:cubic-bezier(0,0,0.2,1)]',
    ].join(' '),
    content: [
      fade,
      sodiumTypography['body-sm'],
      'nx:fixed nx:[inset:0] nx:[margin:auto] nx:[z-index:var(--nx-sodium-z-overlay)] nx:flex nx:flex-col nx:box-border nx:[height:fit-content] nx:[min-height:0] nx:[min-width:0] nx:[width:calc(100%-var(--nx-sodium-space-4)*2)] nx:[max-height:calc(100svh-64px)] nx:[padding:0] nx:[background:var(--nx-sodium-panel)] nx:[color:var(--nx-sodium-text-1)] nx:[border:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)] nx:[border-radius:var(--nx-sodium-radius)] nx:[box-shadow:none] nx:[outline:none] nx:[transition-timing-function:var(--nx-sodium-ease-out)] nx:data-[state=closed]:[transition-timing-function:var(--nx-sodium-ease-in)]',
    ].join(' '),
    header: [
      sodiumTypography.header,
      'nx:grid nx:[grid-template-columns:minmax(0,1fr)] nx:has-[[data-slot=dialog-header-meta],[data-slot=dialog-close-button]]:[grid-template-columns:minmax(0,1fr)_auto] nx:has-[[data-slot=dialog-header-meta]]:has-[[data-slot=dialog-close-button]]:[grid-template-columns:minmax(0,1fr)_auto_auto] nx:items-center nx:shrink-0 nx:box-border nx:[min-width:0] nx:[min-height:var(--nx-sodium-head)] nx:[column-gap:var(--nx-sodium-space-3)] nx:[padding-inline:var(--nx-sodium-inset)] nx:[background:var(--nx-sodium-panel)] nx:[border-block-end:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)]',
    ].join(' '),
    headerMeta: [
      sodiumTypography['code-sm'],
      'nx:[grid-column:2] nx:[grid-row:1] nx:[color:var(--nx-sodium-text-2)] nx:truncate',
    ].join(' '),
    footerMeta: [
      sodiumTypography['code-sm'],
      'nx:[min-width:0] nx:[margin-inline-end:auto] nx:[color:var(--nx-sodium-text-2)] nx:[overflow-wrap:anywhere]',
    ].join(' '),
    title: [
      sodiumTypography.header,
      'nx:[margin:0] nx:[min-width:0] nx:[grid-column:1] nx:[grid-row:1] nx:truncate nx:[color:var(--nx-sodium-text-1)]',
    ].join(' '),
    description: [
      sodiumTypography['body-sm'],
      'nx:[margin:0] nx:[min-width:0] nx:[max-width:var(--nx-sodium-measure-hint)] nx:[color:var(--nx-sodium-text-2)] nx:[overflow-wrap:anywhere] nx:[[data-slot=dialog-header]>&]:[grid-column:1/-1] nx:[[data-slot=dialog-header]>&]:[grid-row:2] nx:[[data-slot=dialog-header]>&]:[padding-block-end:var(--nx-sodium-inset)]',
    ].join(' '),
    body: [
      sodiumTypography['body-sm'],
      'nx:flex nx:flex-1 nx:flex-col nx:[min-height:0] nx:[min-width:0] nx:[gap:var(--nx-sodium-space-3)] nx:overflow-y-auto nx:overscroll-contain nx:[padding:var(--nx-sodium-inset)] nx:[scroll-padding:var(--nx-sodium-inset)] nx:[color:var(--nx-sodium-text-1)] nx:focus-visible:[outline:var(--nx-sodium-focus-width)_solid_var(--nx-sodium-focus)] nx:focus-visible:[outline-offset:calc(var(--nx-sodium-focus-width)*-1)]',
    ].join(' '),
    footer:
      'nx:flex nx:shrink-0 nx:flex-wrap nx:items-center nx:justify-end nx:[min-width:0] nx:[gap:var(--nx-sodium-space-2)] nx:[padding:var(--nx-sodium-inset)] nx:[border-block-start:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)]',
    close:
      'nx:[min-width:var(--nx-sodium-control-sm)] nx:[grid-column:-2/-1] nx:[grid-row:1] nx:[margin-inline-start:auto] nx:[margin-inline-end:calc((var(--nx-sodium-control-sm)-var(--nx-sodium-icon))/-2)]',
    closeIcon:
      'nx:[width:var(--nx-sodium-icon)] nx:[height:var(--nx-sodium-icon)] nx:shrink-0',
  },
  sizes: {
    sm: 'nx:[max-width:var(--nx-sodium-overlay-sm)]',
    default: 'nx:[max-width:var(--nx-sodium-overlay)]',
    lg: 'nx:[max-width:var(--nx-sodium-overlay-lg)]',
  },
} satisfies DialogVisualRecipe;
