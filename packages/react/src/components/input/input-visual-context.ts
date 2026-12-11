import { createContext } from 'react';

import { activeLook } from '../../looks/active-look';

import type { InputVisualRecipe } from './input.recipe';
/** Internal bare-behavior test seam; applications select their look in source. */
export const InputVisualContext = createContext<InputVisualRecipe>(
  activeLook.input
);
