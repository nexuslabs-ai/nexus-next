export const LIME_CHANNEL = 'nxds-lime-v1';
export const LIME_STORAGE_KEY = 'nxds-product-lime-v1';
export const LIME_FONT =
  '"Hanken Grotesk", ui-sans-serif, system-ui, sans-serif';

export interface LimeExperiment {
  version: 1;
  mode: 'light' | 'dark';
  name: string;
  initials: string;
  balance: number;
  saved: number;
  target: number;
  fund: string;
  glow: boolean;
  simulateError: boolean;
  processing: boolean;
  reset: number;
}

export function defaultLime(): LimeExperiment {
  return {
    version: 1,
    mode: 'light',
    name: 'Arlan',
    initials: 'AM',
    balance: 2481.2,
    saved: 290,
    target: 480,
    fund: 'Vacation fund',
    glow: true,
    simulateError: false,
    processing: false,
    reset: 0,
  };
}

export function readLime(value: unknown): LimeExperiment | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string, unknown>;
  if (v.version !== 1 || (v.mode !== 'light' && v.mode !== 'dark')) return null;
  if (['name', 'initials', 'fund'].some((k) => typeof v[k] !== 'string'))
    return null;
  if (
    ['balance', 'saved', 'target', 'reset'].some(
      (k) => typeof v[k] !== 'number' || !Number.isFinite(v[k])
    )
  )
    return null;
  if (
    ['glow', 'simulateError', 'processing'].some(
      (k) => typeof v[k] !== 'boolean'
    )
  )
    return null;
  const target = Math.max(1, Math.min(1000000, v.target as number));
  return {
    version: 1,
    mode: v.mode,
    name: (v.name as string).slice(0, 80),
    initials: (v.initials as string).slice(0, 3),
    fund: (v.fund as string).slice(0, 80),
    balance: Math.max(0, Math.min(1000000, v.balance as number)),
    saved: Math.max(0, Math.min(target, v.saved as number)),
    target,
    glow: v.glow as boolean,
    simulateError: v.simulateError as boolean,
    processing: v.processing as boolean,
    reset: Math.max(0, Math.floor(v.reset as number)),
  };
}

export function money(value: number, cents = true) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  }).format(value);
}
