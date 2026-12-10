import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from 'storybook/test';

import { Backfill } from './backfill';
import { SODIUM_BACKFILL, SODIUM_PALETTES } from './backfill-model';

const meta = {
  title: 'Blocks/Jobs/Backfill',
  component: Backfill,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Backfill shows a job, segmented partition progress, its metrics, and connected steps. The consumer owns the data and run actions.',
      },
    },
  },
  args: { reduceMotion: true },
} satisfies Meta<typeof Backfill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  tags: ['docs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('region', { name: 'Backfill run_91c0d4' })
    ).toBeVisible();
    await expect(
      canvas.getByRole('progressbar', { name: 'Partitions' })
    ).toHaveAttribute('aria-valuenow', '812');
    await expect(canvas.getByRole('progressbar')).toHaveAttribute(
      'aria-valuemax',
      '1240'
    );
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
  },
};

export const Dark: Story = { args: { palette: SODIUM_PALETTES.dark } };
export const Paused: Story = {
  args: { data: { ...SODIUM_BACKFILL, status: 'paused' } },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Paused')).toBeVisible();
    await expect(within(canvasElement).getByText('Resume run')).toBeVisible();
  },
};
export const Complete: Story = {
  args: {
    data: {
      ...SODIUM_BACKFILL,
      status: 'done',
      completed: 1240,
      remaining: '0s',
      steps: SODIUM_BACKFILL.steps.map((step) => ({ ...step, status: 'done' })),
    },
  },
};
export const Failed: Story = {
  args: {
    data: {
      ...SODIUM_BACKFILL,
      status: 'failed',
      failed: '3',
      steps: SODIUM_BACKFILL.steps.map((step, index) =>
        index === 2 ? { ...step, status: 'failed', tab: 'Write failed' } : step
      ),
    },
  },
};
export const InvalidRange: Story = {
  args: { data: { ...SODIUM_BACKFILL, completed: -10, total: 0 } },
  play: async ({ canvasElement }) => {
    const bar = within(canvasElement).getByRole('progressbar');
    await expect(bar).toHaveAttribute('aria-valuenow', '0');
    await expect(bar).toHaveAttribute('aria-valuemax', '1');
  },
};
export const Narrow: Story = {
  args: {
    width: 280,
    data: {
      ...SODIUM_BACKFILL,
      title: 'sessions-rollup-with-a-long-pipeline-name',
    },
  },
};
