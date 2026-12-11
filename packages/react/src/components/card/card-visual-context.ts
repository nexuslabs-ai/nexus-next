import { createContext } from 'react';

import { activeLook } from '../../looks/active-look';

import type { CardVisualRecipe } from './card.recipe';
export const CardVisualContext = createContext<CardVisualRecipe>(
  activeLook.card
);
