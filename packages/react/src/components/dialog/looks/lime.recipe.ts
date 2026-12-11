import type { DialogVisualRecipe } from '../dialog.recipe';

export const limeDialog = {
  parts: {
    overlay:
      'nx:fixed nx:[inset:0] nx:[z-index:var(--nx-lime-z-dialog)] nx:[background:var(--nx-lime-scrim)] nx:lime-scrim-presence',
    content:
      'nx:fixed nx:top-1/2 nx:left-1/2 nx:-translate-x-1/2 nx:-translate-y-1/2 nx:flex nx:[min-height:0] nx:flex-col nx:[gap:16px] nx:[width:calc(100vw-32px)] nx:[max-height:calc(100svh-64px)] nx:[padding:24px] nx:[border:0_solid_transparent] nx:[border-radius:var(--nx-lime-radius-sheet)] nx:[background:var(--nx-lime-raised)] nx:[color:var(--nx-lime-fg)] nx:[box-shadow:var(--nx-lime-shadow-overlay)] nx:[font:var(--nx-lime-font-body)] nx:[z-index:var(--nx-lime-z-dialog)] nx:outline-hidden nx:lime-dialog-presence',
    header:
      'nx:flex nx:shrink-0 nx:flex-col nx:[gap:6px] nx:[padding-inline-end:32px]',
    headerMeta: 'nx:[color:var(--nx-lime-fg-3)]',
    title:
      'nx:[margin:0] nx:[overflow-wrap:anywhere] nx:[font-size:calc(var(--nx-lime-text-xl)*var(--nx-ui-scale))] nx:[font-weight:600] nx:[line-height:var(--nx-lime-leading-tight)] nx:[letter-spacing:var(--nx-lime-tracking-tight)]',
    description:
      'nx:[margin:0] nx:[color:var(--nx-lime-fg-2)] nx:[overflow-wrap:anywhere]',
    body: 'nx:flex nx:flex-col nx:[gap:16px] nx:[min-height:0] nx:overflow-y-auto nx:overscroll-contain nx:[padding:2px] nx:[margin:-2px] nx:focus-visible:[outline:2px_solid_var(--nx-lime-ring)]',
    footer:
      'nx:flex nx:shrink-0 nx:flex-col-reverse nx:[gap:8px] nx:sm:flex-row nx:sm:flex-wrap nx:sm:justify-end',
    footerMeta: 'nx:[color:var(--nx-lime-fg-3)] nx:sm:mr-auto',
    close: 'nx:absolute nx:[inset-inline-end:12px] nx:[top:12px]',
    closeIcon: 'nx:[width:20px] nx:[height:20px]',
  },
  sizes: {
    sm: 'nx:[max-width:var(--nx-lime-overlay-sm)]',
    default: 'nx:[max-width:var(--nx-lime-overlay)]',
    lg: 'nx:[max-width:var(--nx-lime-overlay-lg)]',
  },
} satisfies DialogVisualRecipe;
