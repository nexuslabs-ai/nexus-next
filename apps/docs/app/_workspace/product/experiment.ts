import {
  DEFAULT_NXDS_APPEARANCE,
  type NxdsAppearanceState,
  sanitizeNxdsAppearance,
} from '@nxds/core';

import {
  BACKFILL_STATUSES,
  type BackfillData,
  type BackfillPalette,
  SODIUM_BACKFILL,
  SODIUM_MONO,
  SODIUM_PALETTES,
} from '@/blocks/jobs/backfill/backfill-model';

export const PRODUCT_STORAGE_KEY = 'nxds-product-sodium-v1';
export const PREVIEW_CHANNEL = 'nxds-backfill-v1';
export const PREVIEW_PATH = '/preview/backfill';

export interface ProductExperiment {
  version: 1;
  appearance: NxdsAppearanceState & { mode: 'light' | 'dark' };
  palettes: Record<'light' | 'dark', BackfillPalette>;
  width: number;
  spacing: number;
  motionDuration: number;
  data: BackfillData;
}

export function sodiumExperiment(
  mode: 'light' | 'dark' = 'light'
): ProductExperiment {
  return {
    version: 1,
    appearance: {
      ...DEFAULT_NXDS_APPEARANCE,
      mode,
      brandColor: '#ffd400',
      corners: 'square',
      elevation: 'flat',
      stroke: 'normal',
      prefs: {
        ...DEFAULT_NXDS_APPEARANCE.prefs,
        uiFont: SODIUM_MONO,
        headingFont: null,
        codeFont: SODIUM_MONO,
        uiFontSize: 12,
        codeFontSize: 12,
      },
    },
    palettes: structuredClone(SODIUM_PALETTES),
    width: 384,
    spacing: 1,
    motionDuration: 800,
    data: structuredClone(SODIUM_BACKFILL),
  };
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function bounded(value: unknown, fallback: number, min: number, max: number) {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : fallback;
}

function text(value: unknown, fallback: string) {
  return typeof value === 'string' ? value.slice(0, 200) : fallback;
}

function status(value: unknown, fallback: BackfillData['status']) {
  return BACKFILL_STATUSES.find((item) => item === value) ?? fallback;
}

/** Validate both stored experiments and preview messages. */
export function readExperiment(raw: unknown): ProductExperiment | null {
  if (
    !record(raw) ||
    raw.version !== 1 ||
    !record(raw.appearance) ||
    !record(raw.data) ||
    !record(raw.palettes)
  )
    return null;
  const result = sodiumExperiment(
    raw.appearance.mode === 'dark' ? 'dark' : 'light'
  );
  result.appearance = {
    ...sanitizeNxdsAppearance(raw.appearance),
    mode: result.appearance.mode,
  };
  for (const mode of ['light', 'dark'] as const) {
    const palette = raw.palettes[mode];
    if (!record(palette)) continue;
    for (const key of Object.keys(
      result.palettes[mode]
    ) as (keyof BackfillPalette)[]) {
      const value = palette[key];
      if (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value))
        result.palettes[mode][key] = value;
    }
  }
  result.width = bounded(raw.width, 384, 280, 900);
  result.spacing = bounded(raw.spacing, 1, 0.75, 2);
  result.motionDuration = bounded(raw.motionDuration, 800, 200, 2000);
  for (const key of [
    'title',
    'runId',
    'elapsed',
    'rows',
    'workers',
    'failed',
    'remaining',
  ] as const)
    result.data[key] = text(raw.data[key], result.data[key]);
  result.data.total = Math.round(bounded(raw.data.total, 1240, 1, 100000000));
  result.data.completed = Math.round(
    bounded(raw.data.completed, 812, 0, result.data.total)
  );
  result.data.status = status(raw.data.status, 'running');
  const steps = raw.data.steps;
  if (Array.isArray(steps) && steps.length === result.data.steps.length) {
    result.data.steps = result.data.steps.map((step, index) => {
      const source = steps[index];
      if (!record(source)) return step;
      return {
        label: text(source.label, step.label),
        detail: text(source.detail, step.detail),
        duration: text(source.duration, step.duration),
        tab: text(source.tab, step.tab),
        status: status(source.status, step.status),
      };
    });
  }
  return result;
}
