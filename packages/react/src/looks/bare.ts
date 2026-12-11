import type { ButtonVisualRecipe } from '../components/button/button.recipe';
import type { CardVisualRecipe } from '../components/card/card.recipe';
import type { DialogVisualRecipe } from '../components/dialog/dialog.recipe';
import type { InputVisualRecipe } from '../components/input/input.recipe';
import type { InputGroupVisualRecipe } from '../components/input-group/input-group.recipe';

/** Test-only visual lists. Components start consuming these contracts in Phase 2. */
export const bareLook = {
  button: {
    parts: {
      root: '',
      label: '',
      startIcon: '',
      endIcon: '',
      loadingContent: '',
      loadingLabel: '',
      loadingIndicator: '',
    },
    variants: {
      default: '',
      secondary: '',
      ghost: '',
      destructive: '',
      error: '',
      outline: '',
      dashed: '',
      link: '',
    },
    sizes: {
      sm: '',
      default: '',
      lg: '',
      'icon-sm': '',
      icon: '',
      'icon-lg': '',
    },
  } satisfies ButtonVisualRecipe,
  input: {
    parts: {
      root: '',
    },
    variants: {
      bordered: '',
      borderless: '',
      ghost: '',
    },
    sizes: {
      sm: '',
      default: '',
      lg: '',
    },
    mono: { sm: '', default: '', lg: '' },
  } satisfies InputVisualRecipe,
  inputGroup: {
    parts: {
      root: '',
      addon: '',
      text: '',
      control: '',
      textarea: '',
      action: '',
    },
    variants: { bordered: '', borderless: '' },
    align: {
      'inline-start': '',
      'inline-end': '',
      'block-start': '',
      'block-end': '',
    },
    actionSizes: { xs: '', sm: '', 'icon-xs': '', 'icon-sm': '' },
  } satisfies InputGroupVisualRecipe,
  card: {
    parts: {
      root: '',
      header: '',
      title: '',
      description: '',
      action: '',
      content: '',
      footer: '',
      meta: '',
      row: '',
    },
    variants: {
      frame: '',
      panel: '',
    },
    padding: {
      default: '',
      none: '',
    },
  } satisfies CardVisualRecipe,
  dialog: {
    parts: {
      overlay: '',
      content: '',
      header: '',
      headerMeta: '',
      title: '',
      description: '',
      body: '',
      footer: '',
      footerMeta: '',
      close: '',
      closeIcon: '',
    },
    sizes: {
      sm: '',
      default: '',
      lg: '',
    },
  } satisfies DialogVisualRecipe,
} as const;
