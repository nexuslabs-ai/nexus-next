import { sodiumTypography } from '../../../looks/foundation-classes';
import type { InputVisualRecipe } from '../input.recipe';

// Both field boxes consume these exact states. Exclusive selectors make precedence
// independent of Tailwind's rule order. Local variables also carry autofill ink/fill.
export const fieldSurface = [
  'nx:box-border nx:w-full nx:[min-width:0] nx:[margin:0] nx:[border-radius:var(--nx-sodium-radius)]',
  'nx:[--nx-field-fill:var(--nx-sodium-field-bg)] nx:[--nx-field-edge:var(--nx-sodium-field-edge)] nx:[--nx-field-ink:var(--nx-sodium-text-1)] nx:[--nx-field-halo:0_0_0_var(--nx-sodium-line-width)_transparent]',
  'nx:[background-color:var(--nx-field-fill)] nx:[border:var(--nx-sodium-line-width)_solid_var(--nx-field-edge)] nx:[color:var(--nx-field-ink)] nx:[box-shadow:var(--nx-field-halo)]',
  'nx:[transition-property:background-color,border-color,color,box-shadow] nx:[transition-duration:var(--nx-sodium-dur-light)] nx:[transition-timing-function:var(--nx-sodium-ease-soft)] nx:[-webkit-tap-highlight-color:transparent]',
  'nx:hover:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):not(:is([aria-invalid=true],:has(>[data-slot=input-group-control][aria-invalid=true]))):not(:is(:focus-within,[data-force-focus=true])):not(:is([readonly],:has(>[data-slot=input-group-control][readonly])))]:[--nx-field-fill:var(--nx-sodium-field-hover)] nx:hover:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):not(:is([aria-invalid=true],:has(>[data-slot=input-group-control][aria-invalid=true]))):not(:is(:focus-within,[data-force-focus=true])):not(:is([readonly],:has(>[data-slot=input-group-control][readonly])))]:[--nx-field-edge:var(--nx-sodium-field-edge-hover)] nx:hover:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):not(:is([aria-invalid=true],:has(>[data-slot=input-group-control][aria-invalid=true]))):not(:is(:focus-within,[data-force-focus=true])):not(:is([readonly],:has(>[data-slot=input-group-control][readonly])))]:[--nx-field-halo:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-field-ring-hover)]',
  'nx:data-[force-hover=true]:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):not(:is([aria-invalid=true],:has(>[data-slot=input-group-control][aria-invalid=true]))):not(:is(:focus-within,[data-force-focus=true])):not(:is([readonly],:has(>[data-slot=input-group-control][readonly])))]:[--nx-field-fill:var(--nx-sodium-field-hover)] nx:data-[force-hover=true]:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):not(:is([aria-invalid=true],:has(>[data-slot=input-group-control][aria-invalid=true]))):not(:is(:focus-within,[data-force-focus=true])):not(:is([readonly],:has(>[data-slot=input-group-control][readonly])))]:[--nx-field-edge:var(--nx-sodium-field-edge-hover)] nx:data-[force-hover=true]:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):not(:is([aria-invalid=true],:has(>[data-slot=input-group-control][aria-invalid=true]))):not(:is(:focus-within,[data-force-focus=true])):not(:is([readonly],:has(>[data-slot=input-group-control][readonly])))]:[--nx-field-halo:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-field-ring-hover)]',
  'nx:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):is(:focus-within,[data-force-focus=true])]:[--nx-field-fill:var(--nx-sodium-field-focus-bg)] nx:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):is(:focus-within,[data-force-focus=true])]:[--nx-field-edge:var(--nx-sodium-field-focus-edge)] nx:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):is(:focus-within,[data-force-focus=true])]:[--nx-field-halo:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-field-ring-focus)] nx:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):is(:focus-within,[data-force-focus=true])]:outline-hidden',
  'nx:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):is([aria-invalid=true],:has(>[data-slot=input-group-control][aria-invalid=true]))]:[--nx-field-edge:var(--nx-sodium-fail)] nx:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):is([aria-invalid=true],:has(>[data-slot=input-group-control][aria-invalid=true])):not(:is(:focus-within,[data-force-focus=true]))]:[--nx-field-halo:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-field-ring-fail)]',
  'nx:[&:not(:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))):is([aria-invalid=true],:has(>[data-slot=input-group-control][aria-invalid=true])):is(:focus-within,[data-force-focus=true])]:[--nx-field-halo:inset_0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-fail),0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-field-ring-fail)]',
  'nx:[&:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))]:[--nx-field-fill:var(--nx-sodium-well)] nx:[&:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))]:[--nx-field-edge:var(--nx-sodium-line)] nx:[&:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))]:[--nx-field-ink:var(--nx-sodium-text-disabled)] nx:[&:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))]:[--nx-field-halo:0_0_0_0_transparent] nx:[&:is(:disabled,[data-disabled=true],:has(>[data-slot=input-group-control]:disabled))]:cursor-not-allowed',
].join(' ');

export const fieldSizes = {
  sm: `${sodiumTypography['field-sm']} nx:[--nx-field-size:var(--nx-sodium-control-sm)] nx:[--nx-field-inset:var(--nx-sodium-field-inset-sm)] nx:[--nx-field-icon:var(--nx-sodium-icon-sm)]`,
  default: `${sodiumTypography['field']} nx:[--nx-field-size:var(--nx-sodium-control)] nx:[--nx-field-inset:var(--nx-sodium-field-inset)] nx:[--nx-field-icon:var(--nx-sodium-icon)]`,
  lg: `${sodiumTypography['field-lg']} nx:[--nx-field-size:var(--nx-sodium-control-lg)] nx:[--nx-field-inset:var(--nx-sodium-field-inset-lg)] nx:[--nx-field-icon:var(--nx-sodium-icon)]`,
} as const;

export const fieldVariants = {
  bordered: '',
  borderless: 'nx:[--nx-field-edge:transparent]',
  ghost: 'nx:[--nx-field-fill:transparent] nx:[--nx-field-edge:transparent]',
} as const;

export const fieldControl = [
  'nx:box-border nx:[min-width:0] nx:[margin:0] nx:[border-radius:0] nx:[text-transform:none] nx:[letter-spacing:0]',
  'nx:placeholder:[color:var(--nx-sodium-text-3)] nx:disabled:placeholder:[color:var(--nx-sodium-text-disabled)] nx:disabled:cursor-not-allowed nx:read-only:cursor-default',
  'nx:autofill:[background-clip:text] nx:autofill:[-webkit-text-fill-color:var(--nx-field-ink)] nx:autofill:[caret-color:var(--nx-field-ink)]',
  'nx:file:[border:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)] nx:file:[background:var(--nx-sodium-page)] nx:file:[color:inherit] nx:file:[font:var(--nx-sodium-font-label-sm)] nx:file:[margin-inline-end:var(--nx-sodium-space-2)]',
].join(' ');

export const sodiumInput = {
  parts: {
    root: [
      fieldSurface,
      fieldControl,
      'nx:[height:max(var(--nx-field-size),calc(1lh+var(--nx-sodium-space-2)))] nx:[padding-block:0] nx:[padding-inline:var(--nx-field-inset)]',
      'nx:autofill:[box-shadow:var(--nx-field-halo),inset_0_0_0_1000px_var(--nx-field-fill)]',
    ].join(' '),
  },
  variants: fieldVariants,
  sizes: fieldSizes,
  mono: {
    sm: sodiumTypography['code-sm'],
    default: sodiumTypography.code,
    lg: sodiumTypography.code,
  },
} satisfies InputVisualRecipe;
