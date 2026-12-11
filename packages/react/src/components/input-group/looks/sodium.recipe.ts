import { sodiumTypography } from '../../../looks/foundation-classes';
import {
  fieldControl,
  fieldSizes,
  fieldSurface,
  fieldVariants,
} from '../../input/looks/sodium.recipe';
import type { InputGroupVisualRecipe } from '../input-group.recipe';

export const sodiumInputGroup = {
  parts: {
    root: [
      fieldSurface,
      fieldSizes.default,
      'nx:group/field nx:flex nx:items-center nx:cursor-text nx:[gap:var(--nx-sodium-space-2)] nx:[padding-inline:var(--nx-field-inset)]',
      'nx:[--nx-field-glyph-pull:calc((var(--nx-field-size)-var(--nx-field-icon))/2-var(--nx-sodium-line-width)-var(--nx-field-inset))] nx:[--nx-field-key-pull:calc((var(--nx-field-size)-20px)/2-var(--nx-sodium-line-width)-var(--nx-field-inset))]',
      'nx:not-has-[>[data-align^=block]]:not-has-[>textarea]:[height:max(var(--nx-field-size),calc(1lh+var(--nx-sodium-space-2)))]',
      'nx:has-[>[data-align^=block]]:flex-col nx:has-[>textarea]:flex-col',
      'nx:has-[>[data-slot=input-group-control][data-size=sm]]:[font:var(--nx-sodium-font-field-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-size:var(--nx-sodium-control-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-inset:var(--nx-sodium-field-inset-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-icon:var(--nx-sodium-icon-sm)]',
      'nx:has-[>[data-slot=input-group-control][data-size=default]]:[font:var(--nx-sodium-font-field)] nx:has-[>[data-slot=input-group-control][data-size=default]]:[--nx-field-size:var(--nx-sodium-control)] nx:has-[>[data-slot=input-group-control][data-size=default]]:[--nx-field-inset:var(--nx-sodium-field-inset)] nx:has-[>[data-slot=input-group-control][data-size=default]]:[--nx-field-icon:var(--nx-sodium-icon)]',
      'nx:has-[>[data-slot=input-group-control][data-size=lg]]:[font:var(--nx-sodium-font-field-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-size:var(--nx-sodium-control-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-inset:var(--nx-sodium-field-inset-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-icon:var(--nx-sodium-icon)]',
    ].join(' '),
    control: [
      fieldControl,
      'nx:w-full nx:flex-1 nx:[border:0] nx:[background:transparent] nx:[color:var(--nx-field-ink)] nx:[padding:0] nx:focus:[outline:none]',
      'nx:[height:calc(max(var(--nx-field-size),1lh+var(--nx-sodium-space-2))-2*var(--nx-sodium-line-width))]',
      'nx:autofill:[box-shadow:inset_0_0_0_1000px_var(--nx-field-fill)]',
    ].join(' '),
    textarea:
      'nx:resize-none nx:w-full nx:[min-height:64px] nx:[padding-block:var(--nx-sodium-space-3)]',
    addon: [
      sodiumTypography['label-sm'],
      'nx:flex nx:shrink-0 nx:items-center nx:self-stretch nx:[gap:var(--nx-sodium-space-2)] nx:select-none nx:[color:var(--nx-sodium-text-2)]',
      'nx:[&_svg]:[width:var(--nx-field-icon)] nx:[&_svg]:[height:var(--nx-field-icon)] nx:[&_svg]:shrink-0 nx:[&_svg]:[color:var(--nx-sodium-text-3)]',
      'nx:group-has-[[data-slot=input-group-control]:disabled]/field:[color:var(--nx-sodium-text-disabled)] nx:group-has-[[data-slot=input-group-control]:disabled]/field:[&_svg]:[color:var(--nx-sodium-text-disabled)]',
      'nx:[&>kbd]:[height:20px] nx:[&>kbd]:[font:inherit] nx:[&>kbd]:[padding-inline:4px] nx:[&>kbd]:[border:var(--nx-sodium-line-width)_solid_var(--nx-sodium-line)]',
      'nx:group-has-[[data-size=lg]]/field:[font:var(--nx-sodium-font-label)]',
    ].join(' '),
    text: 'nx:flex nx:items-center nx:[gap:var(--nx-sodium-space-2)] nx:[font:inherit] nx:[overflow-wrap:anywhere]',
    action:
      'nx:group-has-[[data-size=lg]]/field:[font:var(--nx-sodium-font-label)] nx:group-has-[[data-size=lg]]/field:[letter-spacing:var(--nx-sodium-tracking-label)] nx:[height:auto] nx:[min-height:0] nx:self-stretch nx:[padding-block:0] nx:[&_svg]:[width:var(--nx-field-icon)] nx:[&_svg]:[height:var(--nx-field-icon)]',
  },
  variants: {
    bordered: fieldVariants.bordered,
    borderless: fieldVariants.borderless,
  },
  align: {
    'inline-start':
      'nx:order-first nx:has-[>svg:first-child]:[margin-inline-start:var(--nx-field-glyph-pull)] nx:has-[>button:first-child]:[margin-inline-start:calc(-1*var(--nx-field-inset))]',
    'inline-end':
      'nx:order-last nx:has-[>svg:last-child]:[margin-inline-end:var(--nx-field-glyph-pull)] nx:has-[>kbd:last-child]:[margin-inline-end:var(--nx-field-key-pull)] nx:has-[>button:last-child]:[margin-inline-end:calc(-1*var(--nx-field-inset))]',
    'block-start':
      'nx:order-first nx:w-full nx:[padding-block-start:var(--nx-sodium-space-3)]',
    'block-end':
      'nx:order-last nx:w-full nx:[padding-block-end:var(--nx-sodium-space-3)]',
  },
  actionSizes: {
    xs: 'nx:[padding-inline:var(--nx-sodium-space-3)]',
    sm: 'nx:[padding-inline:var(--nx-sodium-space-3)]',
    'icon-xs':
      'nx:[width:calc(var(--nx-field-size)-2*var(--nx-sodium-line-width))] nx:[padding-inline:0]',
    'icon-sm':
      'nx:[width:calc(var(--nx-field-size)-2*var(--nx-sodium-line-width))] nx:[padding-inline:0]',
  },
} satisfies InputGroupVisualRecipe;
