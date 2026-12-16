import flatGrid from './perceptual-grid.json' with { type: 'json' };
import type { Shade } from './shades.ts';

export const PERCEPTUAL_L_GRID: Readonly<Record<Shade, number>> =
  Object.freeze(flatGrid);
