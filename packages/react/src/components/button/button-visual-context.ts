import { createContext } from 'react';

import { activeLook } from '../../looks/active-look';

import type { ButtonVisualRecipe } from './button.recipe';

/** Internal test seam. Application selection stays in active-look.ts. */
export const ButtonVisualContext = createContext<ButtonVisualRecipe>(
  activeLook.button
);
