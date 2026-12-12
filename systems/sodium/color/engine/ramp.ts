import { clampChroma, type Oklch, oklch, parse } from 'culori';

import { formatOklch } from './oklch-format.ts';
import { PERCEPTUAL_L_GRID } from './perceptual-grid.ts';
import { type Shade, SHADES } from './shades.ts';

// P3 chroma, sitting just inside the cusp.
const EMIT_GAMUT = 'p3';
const CUSP_FRACTION = 0.95;

/** Parse any CSS color string to OKLCH. Throws on unparseable input. */
export function seedOklch(input: string): Oklch {
  const parsed = parse(input);
  if (!parsed) throw new Error(`ramp: cannot parse color '${input}'`);
  const converted = oklch(parsed);
  if (!converted) throw new Error(`ramp: cannot convert '${input}' to OKLCH`);
  return converted;
}

function shadeOklch(seed: Oklch, shade: Shade): string {
  const l = PERCEPTUAL_L_GRID[shade];
  const hue = seed.h ?? 0;
  const cuspC =
    clampChroma({ mode: 'oklch', l, c: 0.5, h: hue }, 'oklch', EMIT_GAMUT).c ??
    0;
  // Capping at the seed's chroma keeps a muted seed muted and an achromatic seed neutral.
  const c = Math.min(cuspC * CUSP_FRACTION, seed.c ?? 0);
  return formatOklch(
    clampChroma({ mode: 'oklch', l, c, h: hue }, 'oklch', EMIT_GAMUT)
  );
}

/** Full 50 to 950 ramp from one seed color. */
export function rampFromSeed(seed: string): Record<Shade, string> {
  const seedColor = seedOklch(seed);
  return Object.fromEntries(
    SHADES.map((shade) => [shade, shadeOklch(seedColor, shade)])
  ) as Record<Shade, string>;
}
