import type { Oklch } from 'culori';

function round(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function finite(value: number | undefined): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

/** `oklch(L C H)`, or `oklch(L C H / A)` when translucent; hue is 0 when chroma is 0. */
export function formatOklch(color: Oklch): string {
  const l = round(finite(color.l), 4);
  const c = round(finite(color.c), 4);
  const h = c && color.h !== undefined ? round(finite(color.h), 3) : 0;
  const alpha = color.alpha === undefined ? 1 : round(color.alpha, 4);
  return alpha < 1
    ? `oklch(${l} ${c} ${h} / ${alpha})`
    : `oklch(${l} ${c} ${h})`;
}
