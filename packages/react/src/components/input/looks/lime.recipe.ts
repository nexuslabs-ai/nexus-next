import type { InputVisualRecipe } from '../input.recipe';

export const limeInput = {
  parts: {
    root: 'nx:lime-field nx:lime-input nx:[min-height:var(--nx-lime-control-height)]',
  },
  variants: {
    bordered:
      'nx:[--nx-lime-field-edge:var(--nx-lime-line-strong)] nx:[--nx-lime-field-fill:var(--nx-lime-field)]',
    borderless:
      'nx:[--nx-lime-field-edge:transparent] nx:[--nx-lime-field-fill:var(--nx-lime-field)]',
    ghost:
      'nx:[--nx-lime-field-edge:transparent] nx:[--nx-lime-field-fill:transparent]',
  },
  sizes: {
    sm: 'nx:[--nx-lime-control-height:max(var(--nx-lime-control-sm),calc(1lh+8px))] nx:[font-size:calc(var(--nx-lime-text-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))]',
    default:
      'nx:[--nx-lime-control-height:max(var(--nx-lime-control-md),calc(1lh+8px))] nx:[font-size:calc(var(--nx-lime-text-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))]',
    lg: 'nx:[--nx-lime-control-height:max(var(--nx-lime-control-lg),calc(1lh+8px))] nx:[font-size:calc(var(--nx-lime-text-base)*var(--nx-ui-scale))] nx:[line-height:calc(24px*var(--nx-ui-scale))]',
  },
  mono: {
    sm: 'nx:[font-family:var(--nx-lime-font-mono)] nx:[font-size:calc(var(--nx-lime-text-sm)*var(--nx-code-scale))]',
    default:
      'nx:[font-family:var(--nx-lime-font-mono)] nx:[font-size:calc(var(--nx-lime-text-sm)*var(--nx-code-scale))]',
    lg: 'nx:[font-family:var(--nx-lime-font-mono)] nx:[font-size:calc(var(--nx-lime-text-sm)*var(--nx-code-scale))]',
  },
} satisfies InputVisualRecipe;
