export const GLAZE_CHANNEL = 'nxds-glaze-v1';
export const GLAZE_STORAGE_KEY = 'nxds-product-glaze-v1';
export const GLAZE_FONT =
  '"Geist Variable", ui-sans-serif, system-ui, sans-serif';
export interface GlazeExperiment {
  version: 1;
  mode: 'light' | 'dark';
  venue: string;
  when: string;
  deposit: string;
  state: 'pending' | 'approved' | 'declined' | 'processing';
  material: boolean;
  simulateError: boolean;
  error: boolean;
  reset: number;
}
export function defaultGlaze(): GlazeExperiment {
  return {
    version: 1,
    mode: 'light',
    venue: 'Linden Table',
    when: 'Fri, Oct 23, 7:30 pm',
    deposit: '$40',
    state: 'pending',
    material: true,
    simulateError: false,
    error: false,
    reset: 0,
  };
}
export function readGlaze(value: unknown): GlazeExperiment | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string, unknown>;
  if (v.version !== 1 || (v.mode !== 'light' && v.mode !== 'dark')) return null;
  if (
    v.state !== 'pending' &&
    v.state !== 'approved' &&
    v.state !== 'declined' &&
    v.state !== 'processing'
  )
    return null;
  if (
    typeof v.venue !== 'string' ||
    typeof v.when !== 'string' ||
    typeof v.deposit !== 'string'
  )
    return null;
  if (
    typeof v.material !== 'boolean' ||
    typeof v.simulateError !== 'boolean' ||
    typeof v.error !== 'boolean'
  )
    return null;
  if (typeof v.reset !== 'number' || !Number.isFinite(v.reset)) return null;
  return {
    version: 1,
    mode: v.mode,
    venue: v.venue.slice(0, 160),
    when: v.when.slice(0, 120),
    deposit: v.deposit.slice(0, 40),
    state: v.state,
    material: v.material,
    simulateError: v.simulateError,
    error: v.error,
    reset: Math.max(0, Math.floor(v.reset)),
  };
}
export function glazeAction(
  experiment: GlazeExperiment,
  state: 'approved' | 'declined'
): GlazeExperiment {
  if (experiment.state !== 'pending') return experiment;
  return experiment.simulateError
    ? { ...experiment, error: true }
    : { ...experiment, state, error: false };
}
