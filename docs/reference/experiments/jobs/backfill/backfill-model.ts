export const BACKFILL_STATUSES = [
  'queued',
  'running',
  'paused',
  'done',
  'warning',
  'failed',
] as const;
export type BackfillStatus = (typeof BACKFILL_STATUSES)[number];

export interface BackfillStep {
  label: string;
  detail: string;
  status: BackfillStatus;
  duration: string;
  tab: string;
}

export interface BackfillData {
  title: string;
  runId: string;
  status: BackfillStatus;
  elapsed: string;
  completed: number;
  total: number;
  rows: string;
  workers: string;
  failed: string;
  remaining: string;
  steps: BackfillStep[];
}

export interface BackfillPalette {
  page: string;
  panel: string;
  text: string;
  muted: string;
  border: string;
  connector: string;
  accent: string;
  accentText: string;
  accentEdge: string;
  selected: string;
  button: string;
  buttonText: string;
  buttonBorder: string;
  success: string;
  warning: string;
  failure: string;
}

export const SODIUM_PALETTES: Record<'light' | 'dark', BackfillPalette> = {
  light: {
    page: '#ffffff',
    panel: '#fafaf7',
    text: '#161512',
    muted: '#55524a',
    border: '#e2dfd5',
    connector: '#8a8478',
    accent: '#ffd400',
    accentText: '#7a5d00',
    accentEdge: '#c9a700',
    selected: '#fff4bf',
    button: '#ffd400',
    buttonText: '#161512',
    buttonBorder: '#d9b400',
    success: '#2c6a3a',
    warning: '#a14b00',
    failure: '#b3261e',
  },
  dark: {
    page: '#141412',
    panel: '#1c1b19',
    text: '#f5f3ee',
    muted: '#c4c0b6',
    border: '#2c2a25',
    connector: '#736d61',
    accent: '#ffd400',
    accentText: '#ffd400',
    accentEdge: '#ffd400',
    selected: '#3a3107',
    button: '#3a3107',
    buttonText: '#ffd400',
    buttonBorder: '#ffd400',
    success: '#8cc79a',
    warning: '#ff9a52',
    failure: '#ff6b57',
  },
};

export const SODIUM_BACKFILL: BackfillData = {
  title: 'sessions-rollup',
  runId: 'run_91c0d4',
  status: 'running',
  elapsed: '6m 12s',
  completed: 812,
  total: 1240,
  rows: '48.2M',
  workers: '12 / 16',
  failed: '0',
  remaining: 'about 4m',
  steps: [
    {
      label: 'Read source',
      detail: 'raw.sessions',
      status: 'done',
      duration: '4.1s',
      tab: '',
    },
    {
      label: 'Dedupe rows',
      detail: '1.2M rows',
      status: 'done',
      duration: '38s',
      tab: '',
    },
    {
      label: 'Write partitions',
      detail: 'wh.sessions_daily',
      status: 'running',
      duration: '',
      tab: 'Writing partitions',
    },
    {
      label: 'Compact files',
      detail: '',
      status: 'queued',
      duration: '',
      tab: '',
    },
  ],
};

export const BACKFILL_STATUS_LABELS: Record<BackfillStatus, string> = {
  queued: 'Queued',
  running: 'Running',
  paused: 'Paused',
  done: 'Done',
  warning: 'Warning',
  failed: 'Failed',
};

export const SODIUM_MONO = '"Commit Mono", ui-monospace, monospace';
export const SODIUM_SANS = '"Inter Display", system-ui, sans-serif';
