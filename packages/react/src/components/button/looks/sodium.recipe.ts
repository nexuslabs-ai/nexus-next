import {
  controlGeometry,
  sodiumTypography,
} from '../../../looks/foundation-classes';
import type { ButtonVisualRecipe } from '../button.recipe';

// Pinned Sodium materials. Extra variants are reviewed in docs/phase-2/DESIGN-REVIEW.md.
export const sodiumButton = {
  parts: {
    root: `
      nx:relative nx:inline-flex nx:box-border nx:max-w-full nx:shrink-0 nx:items-center nx:justify-center nx:whitespace-nowrap
      nx:select-none nx:[margin:0] nx:[padding-block:0] nx:[border-radius:0] nx:[gap:6px] nx:no-underline
      nx:[-webkit-tap-highlight-color:transparent] nx:[&_svg]:pointer-events-none nx:[&_svg]:size-[16px] nx:[&_svg]:shrink-0
      nx:disabled:cursor-not-allowed nx:aria-disabled:cursor-not-allowed nx:aria-busy:cursor-progress
      nx:focus-visible:[outline:var(--nx-sodium-focus-width)_solid_var(--nx-sodium-focus)]
      nx:focus-visible:[outline-offset:var(--nx-sodium-focus-offset)]
      nx:data-[force-focus]:[outline:var(--nx-sodium-focus-width)_solid_var(--nx-sodium-focus)]
      nx:data-[force-focus]:[outline-offset:var(--nx-sodium-focus-offset)] nx:group/button
    `,
    label: 'nx:[min-width:0] nx:truncate',
    startIcon: 'nx:inline-flex nx:shrink-0',
    endIcon: 'nx:inline-flex nx:shrink-0',
    loadingContent:
      'nx:grid nx:[min-width:0] nx:max-w-full nx:place-items-center',
    loadingLabel:
      'nx:inline-flex nx:[min-width:0] nx:max-w-full nx:items-center nx:[gap:6px] nx:[grid-area:1/1] nx:group-data-[loading=true]/button:opacity-0',
    loadingIndicator: `
      nx:absolute nx:[display:inline-block] nx:[grid-area:1/1]
      nx:[width:calc(var(--nx-sodium-pending-cell)_*_4_+_var(--nx-sodium-space-0-5)_*_3)]
      nx:[height:var(--nx-sodium-pending-cell)]
      nx:[background-image:linear-gradient(currentColor,currentColor),repeating-linear-gradient(to_right,color-mix(in_srgb,currentColor_32%,transparent)_0_var(--nx-sodium-pending-cell),transparent_var(--nx-sodium-pending-cell)_calc(var(--nx-sodium-pending-cell)_+_var(--nx-sodium-space-0-5)))]
      nx:[background-size:var(--nx-sodium-pending-cell)_var(--nx-sodium-pending-cell),100%_100%]
      nx:[background-repeat:no-repeat] nx:[animation:nx-sodium-pending_var(--nx-sodium-dur-pending)_steps(4)_infinite]
      nx:[animation-play-state:var(--nx-preference-animation-play-state)] nx:rtl:[scale:-1_1]
    `,
  },
  variants: {
    default: `
      nx:[--nx-sodium-k:var(--nx-sodium-primary-light)] nx:[color:var(--nx-sodium-primary-text)]
      nx:[background-color:var(--nx-sodium-primary-bg)]
      nx:[background-image:radial-gradient(95%_140%_at_50%_150%,_var(--nx-sodium-k),_transparent_68%),_linear-gradient(color-mix(in_srgb,_var(--nx-sodium-k)_45%,_transparent),_transparent_40%)]
      nx:[border:var(--nx-sodium-line-width)_solid_var(--nx-sodium-primary-edge)]
      nx:[box-shadow:0_0_0_var(--nx-sodium-line-width)_transparent]
      nx:[transition-property:background-color,color,border-color,box-shadow,--nx-sodium-k]
      nx:[transition-duration:var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-glow)]
      nx:[transition-timing-function:var(--nx-sodium-ease-soft)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:var(--nx-sodium-primary-light-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-primary-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-primary-edge-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-primary-ring)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:var(--nx-sodium-primary-light-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-primary-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-primary-edge-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-primary-ring)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-primary-pressed)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-primary-edge)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-primary-ring)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-duration:var(--nx-sodium-dur-press)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-primary-pressed)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-primary-edge)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-primary-ring)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-duration:var(--nx-sodium-dur-press)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:aria-busy:[--nx-sodium-k:transparent]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[box-shadow:none]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[background-color:var(--nx-sodium-well)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[border-color:var(--nx-sodium-line)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[color:var(--nx-sodium-text-disabled)]
    `,
    secondary: `
      nx:[--nx-sodium-k:var(--nx-sodium-secondary-light)] nx:[color:var(--nx-sodium-text-1)]
      nx:[background-color:var(--nx-sodium-secondary-bg)]
      nx:[background-image:radial-gradient(95%_140%_at_50%_150%,_var(--nx-sodium-k),_transparent_68%),_linear-gradient(color-mix(in_srgb,_var(--nx-sodium-k)_45%,_transparent),_transparent_40%)]
      nx:[border:var(--nx-sodium-line-width)_solid_var(--nx-sodium-secondary-edge)]
      nx:[box-shadow:0_0_0_var(--nx-sodium-line-width)_transparent]
      nx:[transition-property:background-color,color,border-color,box-shadow,--nx-sodium-k]
      nx:[transition-duration:var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-glow)]
      nx:[transition-timing-function:var(--nx-sodium-ease-soft)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:var(--nx-sodium-secondary-light-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:var(--nx-sodium-secondary-light-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-pressed)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-duration:var(--nx-sodium-dur-press)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-pressed)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-duration:var(--nx-sodium-dur-press)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:aria-busy:[--nx-sodium-k:transparent]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[box-shadow:none]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[background-color:var(--nx-sodium-well)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[border-color:var(--nx-sodium-line)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[color:var(--nx-sodium-text-disabled)]
    `,
    outline: `
      nx:[--nx-sodium-k:transparent] nx:[color:var(--nx-sodium-text-1)] nx:[background-color:transparent]
      nx:[background-image:none] nx:[border:var(--nx-sodium-line-width)_solid_var(--nx-sodium-secondary-edge)]
      nx:[box-shadow:0_0_0_var(--nx-sodium-line-width)_transparent]
      nx:[transition-property:background-color,color,border-color,box-shadow,--nx-sodium-k]
      nx:[transition-duration:var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-glow)]
      nx:[transition-timing-function:var(--nx-sodium-ease-soft)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-pressed)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-duration:var(--nx-sodium-dur-press)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-pressed)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-duration:var(--nx-sodium-dur-press)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:aria-busy:[--nx-sodium-k:transparent]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[box-shadow:none]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[background-color:var(--nx-sodium-well)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[border-color:var(--nx-sodium-line)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[color:var(--nx-sodium-text-disabled)]
    `,
    dashed: `
      nx:[--nx-sodium-k:transparent] nx:[color:var(--nx-sodium-text-1)] nx:[background-color:transparent]
      nx:[background-image:none] nx:[border:var(--nx-sodium-line-width)_dashed_var(--nx-sodium-secondary-edge)]
      nx:[box-shadow:0_0_0_var(--nx-sodium-line-width)_transparent]
      nx:[transition-property:background-color,color,border-color,box-shadow,--nx-sodium-k]
      nx:[transition-duration:var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-light),var(--nx-sodium-dur-glow)]
      nx:[transition-timing-function:var(--nx-sodium-ease-soft)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-pressed)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-duration:var(--nx-sodium-dur-press)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-secondary-pressed)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[border-color:var(--nx-sodium-secondary-edge)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[box-shadow:0_0_0_var(--nx-sodium-line-width)_var(--nx-sodium-secondary-ring)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-duration:var(--nx-sodium-dur-press)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:aria-busy:[--nx-sodium-k:transparent]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[--nx-sodium-k:transparent]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[box-shadow:none]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[background-color:var(--nx-sodium-well)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[border-color:var(--nx-sodium-line)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[color:var(--nx-sodium-text-disabled)]
    `,
    ghost: `
      nx:[color:var(--nx-sodium-text-2)] nx:[background-color:transparent] nx:[background-image:none]
      nx:[border:var(--nx-sodium-line-width)_solid_transparent] nx:[box-shadow:none]
      nx:[transition-property:background-color,color,border-color] nx:[transition-duration:var(--nx-sodium-dur-press)]
      nx:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-text-1)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-text-1)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-pressed)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-text-1)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-pressed)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-text-1)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[color:var(--nx-sodium-text-disabled)]
    `,
    destructive: `
      nx:[color:var(--nx-sodium-fail-text)] nx:[background-color:var(--nx-sodium-fail-tint)] nx:[background-image:none]
      nx:[border:var(--nx-sodium-line-width)_solid_var(--nx-sodium-fail)] nx:[box-shadow:none]
      nx:[transition-property:background-color,color,border-color] nx:[transition-duration:var(--nx-sodium-dur-press)]
      nx:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-image:linear-gradient(var(--nx-sodium-hover),_var(--nx-sodium-hover))]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-image:linear-gradient(var(--nx-sodium-hover),_var(--nx-sodium-hover))]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-image:linear-gradient(var(--nx-sodium-pressed),_var(--nx-sodium-pressed))]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-image:linear-gradient(var(--nx-sodium-pressed),_var(--nx-sodium-pressed))]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[color:var(--nx-sodium-text-disabled)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[background-color:var(--nx-sodium-well)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[border-color:var(--nx-sodium-line)]
    `,
    error: `
      nx:[color:var(--nx-sodium-fail-text)] nx:[background-color:transparent] nx:[background-image:none]
      nx:[border:var(--nx-sodium-line-width)_solid_transparent] nx:[box-shadow:none]
      nx:[transition-property:background-color,color,border-color] nx:[transition-duration:var(--nx-sodium-dur-press)]
      nx:[transition-timing-function:var(--nx-sodium-ease-out)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-fail-tint)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-fail-text)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-fail-tint)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-fail-text)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-pressed)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-fail-text)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-pressed)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-fail-text)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[color:var(--nx-sodium-text-disabled)]
    `,
    link: `
      nx:[color:var(--nx-sodium-focus)] nx:[background-color:transparent] nx:[background-image:none]
      nx:[border:var(--nx-sodium-line-width)_solid_transparent] nx:[box-shadow:none]
      nx:[transition-property:background-color,color,border-color] nx:[transition-duration:var(--nx-sodium-dur-press)]
      nx:[transition-timing-function:var(--nx-sodium-ease-out)] nx:underline nx:[&_[data-slot=button-label]]:underline
      nx:[text-underline-offset:2px]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-hover)]
      nx:hover:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-focus)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-hover)]
      nx:data-[force-hover]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-focus)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-pressed)]
      nx:active:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-focus)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[background-color:var(--nx-sodium-pressed)]
      nx:data-[force-active]:[&:not(:disabled,[aria-disabled=true],[aria-busy=true])]:[color:var(--nx-sodium-focus)]
      nx:[&:is(:disabled,[aria-disabled=true]):not([aria-busy=true])]:[color:var(--nx-sodium-text-disabled)]
    `,
  },
  sizes: {
    sm: `${controlGeometry.sm} ${sodiumTypography['label-sm']} nx:[padding-inline:10px] nx:has-[[data-slot=button-loading-label]>svg:last-child]:[padding-inline-end:8px] nx:data-[end-icon=true]:[padding-inline-end:8px]`,
    default: `${controlGeometry.default} ${sodiumTypography['label']} nx:[padding-inline:12px] nx:has-[[data-slot=button-loading-label]>svg:last-child]:[padding-inline-end:10px] nx:data-[end-icon=true]:[padding-inline-end:10px]`,
    lg: `${controlGeometry.lg} ${sodiumTypography['label-lg']} nx:[padding-inline:16px] nx:has-[[data-slot=button-loading-label]>svg:last-child]:[padding-inline-end:14px] nx:data-[end-icon=true]:[padding-inline-end:14px]`,
    'icon-sm':
      'nx:[width:var(--nx-sodium-control-sm)] nx:[height:var(--nx-sodium-control-sm)] nx:[padding:0]',
    icon: 'nx:[width:var(--nx-sodium-control)] nx:[height:var(--nx-sodium-control)] nx:[padding:0]',
    'icon-lg':
      'nx:[width:var(--nx-sodium-control-lg)] nx:[height:var(--nx-sodium-control-lg)] nx:[padding:0]',
  },
} satisfies ButtonVisualRecipe;
