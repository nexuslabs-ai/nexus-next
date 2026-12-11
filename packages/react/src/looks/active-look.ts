import { limeButton } from '../components/button/looks/lime.recipe';
import { limeCard } from '../components/card/looks/lime.recipe';
import { limeDialog } from '../components/dialog/looks/lime.recipe';
import { limeInput } from '../components/input/looks/lime.recipe';
import { limeInputGroup } from '../components/input-group/looks/lime.recipe';

/** One source-level selection; recipes never import component renderers. */
export const activeLook = {
  id: 'lime',
  button: limeButton,
  input: limeInput,
  inputGroup: limeInputGroup,
  card: limeCard,
  dialog: limeDialog,
  scopeClassName:
    'nx:[color:var(--nx-color-foreground)] nx:[font:var(--nx-lime-font-body)]',
} as const;
