import { APCAcontrast, sRGBtoY } from 'apca-w3';
import {
  clampChroma,
  type Color,
  converter,
  formatHex,
  oklch,
  parse,
  type Rgb,
  wcagContrast,
} from 'culori';

const convertRgb = converter('rgb');

export function toRgb(color: Color): Rgb {
  return convertRgb(color);
}

type SrgbInts = [number, number, number];

function parseColor(input: string) {
  const parsed = parse(input);
  if (!parsed) throw new Error(`measure: cannot parse color '${input}'`);
  return parsed;
}

function channel(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value * 255)));
}

function toSrgbInts(input: string): SrgbInts {
  const converted = oklch(parseColor(input));
  const rgb = toRgb(clampChroma(converted, 'oklch', 'rgb'));
  return [channel(rgb.r), channel(rgb.g), channel(rgb.b)];
}

/** Whether `input` has no transparency. APCA measures ignore alpha. */
export function isOpaque(input: string): boolean {
  return (parseColor(input).alpha ?? 1) >= 1;
}

/** Absolute APCA Lc of `fg` on `bg`. Inputs must be opaque. */
export function apcaLc(fg: string, bg: string): number {
  return Math.abs(
    APCAcontrast(sRGBtoY(toSrgbInts(fg)), sRGBtoY(toSrgbInts(bg))) as number
  );
}

/** WCAG 2 contrast ratio between two opaque colors. */
export function wcagRatio(a: string, b: string): number {
  return wcagContrast(parseColor(a), parseColor(b));
}

/** Opaque `#rrggbb` after painting each layer over `base`, in order. */
export function compositeOver(base: string, layers: readonly string[]): string {
  let backdrop = toSrgbInts(base);
  for (const layer of layers) {
    const rgb = toRgb(parseColor(layer));
    const alpha = rgb.alpha ?? 1;
    const top = [rgb.r, rgb.g, rgb.b].map(channel);
    backdrop = backdrop.map((under, i) =>
      Math.round((top[i] as number) * alpha + under * (1 - alpha))
    ) as SrgbInts;
  }
  return formatHex({
    mode: 'rgb',
    r: backdrop[0] / 255,
    g: backdrop[1] / 255,
    b: backdrop[2] / 255,
  });
}
