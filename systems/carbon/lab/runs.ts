export type RunState = 'passed' | 'running' | 'failed';

export type Run = {
  id: string;
  label: string;
  state: RunState;
  elapsed: string;
};

/** The proving screen's data. Every mode, width and story uses the same six runs. */
export const fixtureRuns: readonly Run[] = [
  {
    id: 'run-8f3a2c',
    label: 'Nightly export',
    state: 'passed',
    elapsed: '2m 14s',
  },
  {
    id: 'run-41d9e7',
    label: 'Schema migration check',
    state: 'running',
    elapsed: '0m 48s',
  },
  {
    id: 'run-c27b10',
    label: 'Warehouse sync',
    state: 'failed',
    elapsed: '5m 02s',
  },
  {
    id: 'run-9e04fd',
    label:
      'Backfill the analytics events table for every region after the storage outage in eu-west-1',
    state: 'passed',
    elapsed: '41m 07s',
  },
  {
    id: 'run-5a6c83',
    label: 'Dependency audit',
    state: 'running',
    elapsed: '1m 33s',
  },
  {
    id: 'run-e1f272',
    label: 'Cache warm-up',
    state: 'failed',
    elapsed: '0m 12s',
  },
];
