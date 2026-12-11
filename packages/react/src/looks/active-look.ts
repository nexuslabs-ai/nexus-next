import { sodiumButton } from '../components/button/looks/sodium.recipe';
import { sodiumCard } from '../components/card/looks/sodium.recipe';
import { sodiumDialog } from '../components/dialog/looks/sodium.recipe';
import { sodiumInput } from '../components/input/looks/sodium.recipe';
import { sodiumInputGroup } from '../components/input-group/looks/sodium.recipe';

/** One source-level selection; recipes never import component renderers. */
export const activeLook = {
  id: 'sodium',
  button: sodiumButton,
  input: sodiumInput,
  inputGroup: sodiumInputGroup,
  card: sodiumCard,
  dialog: sodiumDialog,
  scopeClassName:
    'nx:[color:var(--nx-color-foreground)] nx:[font:var(--nx-sodium-font-body)]',
} as const;
