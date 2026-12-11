import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, mocked, userEvent, waitFor, within } from 'storybook/test';

import { LookScope } from '../../looks/look-scope';

import { PipelineSettings } from './pipeline-settings';

const meta: Meta<typeof PipelineSettings> = {
  title: 'Patterns/PipelineSettings',
  component: PipelineSettings,
  decorators: [
    (Story) => (
      <LookScope mode="light">
        <Story />
      </LookScope>
    ),
  ],
  args: { onSave: fn(async () => {}) },
  parameters: { authoredLook: true, a11y: { context: 'body' } },
};
export default meta;
type Story = StoryObj<typeof PipelineSettings>;

export const SaveAndReopen: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement),
      body = within(document.body);
    const trigger = canvas.getByRole('button', { name: 'Edit settings' });
    await userEvent.click(trigger);
    const dialog = within(await body.findByRole('dialog'));
    await userEvent.clear(dialog.getByLabelText('Pipeline name'));
    await userEvent.type(
      dialog.getByLabelText('Pipeline name'),
      'daily-sessions'
    );
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));
    await waitFor(() =>
      expect(body.queryByRole('dialog')).not.toBeInTheDocument()
    );
    await expect(args.onSave).toHaveBeenCalledWith({
      name: 'daily-sessions',
      destination: 'warehouse.sessions',
    });
    await expect(canvas.getByLabelText('Saved pipeline name')).toHaveValue(
      'daily-sessions'
    );
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Pipeline settings saved.'
    );
    await expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    await expect(body.getByLabelText('Pipeline name')).toHaveValue(
      'daily-sessions'
    );
    await userEvent.keyboard('{Escape}');
  },
};

export const Validation: Story = {
  play: async ({ canvasElement, args }) => {
    const body = within(document.body);
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Edit settings' })
    );
    const dialog = within(await body.findByRole('dialog'));
    const name = dialog.getByLabelText('Pipeline name'),
      destination = dialog.getByLabelText('Destination', { exact: true });
    await userEvent.clear(name);
    await userEvent.clear(destination);
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));
    await expect(name).toHaveFocus();
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(name).toHaveAccessibleDescription('Enter a pipeline name.');
    await expect(args.onSave).not.toHaveBeenCalled();
    await userEvent.type(name, 'sessions');
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));
    await expect(destination).toHaveFocus();
    await expect(destination).toHaveAccessibleDescription(
      'Use a destination such as warehouse.sessions.'
    );
    await userEvent.keyboard('{Escape}');
  },
};

export const FailedSaveAndRetry: Story = {
  args: {
    onSave: fn(async () => {}),
  },
  play: async ({ canvasElement, args }) => {
    mocked(args.onSave)
      .mockRejectedValueOnce(new Error('Fixture'))
      .mockResolvedValue(undefined);
    const body = within(document.body),
      canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Edit settings' })
    );
    const dialog = within(await body.findByRole('dialog'));
    await userEvent.clear(dialog.getByLabelText('Pipeline name'));
    await userEvent.type(
      dialog.getByLabelText('Pipeline name'),
      'retry-sessions'
    );
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));
    const alert = await dialog.findByRole('alert');
    await expect(alert).toHaveFocus();
    await expect(dialog.getByLabelText('Pipeline name')).toHaveValue(
      'retry-sessions'
    );
    await userEvent.tab();
    await expect(dialog.getByRole('button', { name: 'Cancel' })).toHaveFocus();
    await userEvent.tab();
    await expect(dialog.getByRole('button', { name: 'Save' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() =>
      expect(body.queryByRole('dialog')).not.toBeInTheDocument()
    );
    await expect(args.onSave).toHaveBeenCalledTimes(2);
    await expect(canvas.getByLabelText('Saved pipeline name')).toHaveValue(
      'retry-sessions'
    );
  },
};

export const PendingDismissalAndLateResult: Story = {
  play: async ({ canvasElement, args }) => {
    let finish!: () => void;
    mocked(args.onSave).mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        })
    );
    const body = within(document.body),
      canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Edit settings' });
    await userEvent.click(trigger);
    const dialog = within(await body.findByRole('dialog'));
    await userEvent.type(dialog.getByLabelText('Pipeline name'), '-discarded');
    const save = dialog.getByRole('button', { name: 'Save' });
    await userEvent.click(save);
    await expect(save).toBeDisabled();
    await expect(save).toHaveAttribute('aria-busy', 'true');
    await expect(save).toHaveAccessibleName('Save');
    await expect(dialog.getByLabelText('Pipeline name')).toHaveAttribute(
      'readonly'
    );
    await expect(dialog.getByRole('status')).toHaveTextContent(
      'Saving pipeline settings…'
    );
    await userEvent.click(save);
    await expect(args.onSave).toHaveBeenCalledTimes(1);
    await userEvent.click(dialog.getByRole('button', { name: 'Cancel' }));
    await waitFor(() =>
      expect(body.queryByRole('dialog')).not.toBeInTheDocument()
    );
    await expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    finish();
    await expect(body.getByLabelText('Pipeline name')).toHaveValue(
      'sessions-rollup'
    );
    await expect(canvas.getByLabelText('Saved pipeline name')).toHaveValue(
      'sessions-rollup'
    );
    await expect(body.getByRole('dialog')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
  },
};

export const CancelDiscardsEdits: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement),
      body = within(document.body);
    const trigger = canvas.getByRole('button', { name: 'Edit settings' });
    await userEvent.click(trigger);
    await userEvent.type(body.getByLabelText('Pipeline name'), '-discarded');
    await userEvent.click(body.getByRole('button', { name: 'Cancel' }));
    await waitFor(() =>
      expect(body.queryByRole('dialog')).not.toBeInTheDocument()
    );
    await expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    await expect(body.getByLabelText('Pipeline name')).toHaveValue(
      'sessions-rollup'
    );
    await userEvent.keyboard('{Escape}');
  },
};

export const OpenLight: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Edit settings' })
    );
    await expect(
      within(document.body).getByRole('dialog')
    ).toHaveAccessibleName('Edit pipeline settings');
  },
};
export const OpenDark: Story = {
  decorators: [
    (Story) => (
      <LookScope mode="dark">
        <Story />
      </LookScope>
    ),
  ],
  play: OpenLight.play,
};

export const UnmountDuringSave: Story = {
  render: function MountExample(args) {
    const [mounted, setMounted] = useState(true);
    return (
      <>
        <button onClick={() => setMounted(false)}>Remove example</button>
        {mounted && <PipelineSettings {...args} />}
      </>
    );
  },
  play: async ({ canvasElement, args }) => {
    let reject!: (reason: Error) => void;
    mocked(args.onSave).mockImplementationOnce(
      () =>
        new Promise<void>((_resolve, fail) => {
          reject = fail;
        })
    );
    const canvas = within(canvasElement),
      body = within(document.body);
    const remove = canvas.getByRole('button', { name: 'Remove example' });
    await userEvent.click(
      canvas.getByRole('button', { name: 'Edit settings' })
    );
    await userEvent.click(body.getByRole('button', { name: 'Save' }));
    remove.click();
    reject(new Error('Late failure'));
    await waitFor(() =>
      expect(body.queryByRole('dialog')).not.toBeInTheDocument()
    );
    await expect(body.queryByRole('alert')).not.toBeInTheDocument();
  },
};
