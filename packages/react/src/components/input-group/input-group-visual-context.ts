import { createContext } from 'react';

import { activeLook } from '../../looks/active-look';

import type { InputGroupVisualRecipe } from './input-group.recipe';
export const InputGroupVisualContext = createContext<InputGroupVisualRecipe>(
  activeLook.inputGroup
);
