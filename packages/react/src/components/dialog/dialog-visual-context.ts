import { createContext } from 'react';

import { activeLook } from '../../looks/active-look';

import type { DialogVisualRecipe } from './dialog.recipe';

/** Internal test seam. Application selection stays in active-look.ts. */
export const DialogVisualContext = createContext<DialogVisualRecipe>(
  activeLook.dialog
);
