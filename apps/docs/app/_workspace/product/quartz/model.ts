export const QUARTZ_CHANNEL = 'nxds-quartz-v1';
export const QUARTZ_STORAGE_KEY = 'nxds-product-quartz-v1';
export const QUARTZ_FONT =
  '"Geist Variable", ui-sans-serif, system-ui, sans-serif';

export interface QuartzExperiment {
  version: 1;
  mode: 'light' | 'dark';
  title: string;
  description: string;
  state: 'paused' | 'running' | 'rolled-back';
  seconds: number;
  material: boolean;
  simulateError: boolean;
  error: boolean;
  reset: number;
}

export function defaultQuartz(): QuartzExperiment {
  return {
    version: 1,
    mode: 'light',
    title: 'Triage prompt',
    description: 'Shorter refund replies',
    state: 'paused',
    seconds: 165,
    material: true,
    simulateError: false,
    error: false,
    reset: 0,
  };
}

export function readQuartz(value: unknown): QuartzExperiment | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string, unknown>;
  if (v.version !== 1 || (v.mode !== 'light' && v.mode !== 'dark')) return null;
  if (
    v.state !== 'paused' &&
    v.state !== 'running' &&
    v.state !== 'rolled-back'
  )
    return null;
  if (typeof v.title !== 'string' || typeof v.description !== 'string')
    return null;
  if (
    ['seconds', 'reset'].some(
      (k) => typeof v[k] !== 'number' || !Number.isFinite(v[k])
    )
  )
    return null;
  if (
    ['material', 'simulateError', 'error'].some(
      (k) => typeof v[k] !== 'boolean'
    )
  )
    return null;
  return {
    version: 1,
    mode: v.mode,
    title: v.title.slice(0, 100),
    description: v.description.slice(0, 200),
    state: v.state,
    seconds: Math.max(0, Math.min(1800, Math.floor(v.seconds as number))),
    material: v.material as boolean,
    simulateError: v.simulateError as boolean,
    error: v.error as boolean,
    reset: Math.max(0, Math.floor(v.reset as number)),
  };
}

export function quartzAction(
  experiment: QuartzExperiment,
  state: QuartzExperiment['state']
): QuartzExperiment {
  if (experiment.simulateError) return { ...experiment, error: true };
  return { ...experiment, state, error: false };
}

export function advanceQuartz(experiment: QuartzExperiment): QuartzExperiment {
  if (experiment.state !== 'paused') return experiment;
  const seconds = Math.max(0, experiment.seconds - 30);
  const next = { ...experiment, seconds };
  return seconds === 0 ? quartzAction(next, 'rolled-back') : next;
}
