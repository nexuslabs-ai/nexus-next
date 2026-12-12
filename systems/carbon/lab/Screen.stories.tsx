import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { fixtureRuns } from './runs.ts';
import { RunsScreen } from './screen.tsx';

/** A save the story settles itself, so it can look at the pending state first. */
function deferred() {
  let resolve!: () => void;
  let reject!: (reason: Error) => void;
  const promise = new Promise<void>((done, fail) => {
    resolve = done;
    reject = fail;
  });
  return { promise, resolve, reject };
}

let save = deferred();
const onSaveLabel = fn<(id: string, label: string) => Promise<void>>(
  () => save.promise
);

const meta = {
  title: 'Lab/Screen',
  component: RunsScreen,
  args: { runs: fixtureRuns, onSaveLabel },
  beforeEach: () => {
    save = deferred();
    onSaveLabel.mockClear();
  },
  parameters: {
    docs: {
      description: {
        component:
          'The proving flow. Filter the runs, open one, edit its label in a Dialog and save it. The saved label shows in the same row.',
      },
    },
  },
} satisfies Meta<typeof RunsScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A 390px phone, the recipe's narrow reference width. */
const phoneViewport = {
  viewport: {
    options: {
      phone: {
        name: 'Phone',
        styles: { width: '390px', height: '844px' },
        type: 'mobile',
      },
    },
  },
};

/** The rows of the run list. No list means no rows. */
function runRows(canvasElement: HTMLElement) {
  const list = within(canvasElement).queryByRole('list', { name: 'Runs' });
  return list ? within(list).getAllByRole('listitem') : [];
}

const findDialog = () =>
  within(document.body).findByRole('dialog', { name: 'Edit run label' });

/** Presses Tab until `target` has focus, and fails after 20 presses. */
async function tabTo(target: HTMLElement) {
  for (
    let presses = 0;
    presses < 20 && document.activeElement !== target;
    presses++
  ) {
    await userEvent.tab();
  }
  await expect(target).toHaveFocus();
}

/** Opens a run's Dialog with the pointer and replaces its label. */
async function editLabel(
  canvasElement: HTMLElement,
  id: string,
  label: string
) {
  const open = within(canvasElement).getByRole('button', {
    name: `Open ${id}`,
  });
  await userEvent.click(open);
  const dialog = await findDialog();
  const field = within(dialog).getByRole('textbox', { name: 'Label' });
  await userEvent.clear(field);
  await userEvent.type(field, label);
  return { open, dialog, field };
}

export const NoRuns: Story = {
  args: { runs: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(runRows(canvasElement)).toHaveLength(0);
    await expect(
      canvas.getByRole('heading', { level: 1, name: 'Project diagnostics' })
    ).toBeVisible();
    await expect(canvas.getByText('No runs yet.')).toBeVisible();
    await expect(
      canvas.queryByRole('button', { name: 'Clear filter' })
    ).toBeNull();
  },
};

export const NoFilterMatches: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(runRows(canvasElement)).toHaveLength(6);
    const filter = canvas.getByRole('textbox', { name: 'Filter runs' });

    await userEvent.type(filter, 'zzz');
    await expect(runRows(canvasElement)).toHaveLength(0);
    await expect(canvas.getByText('No runs match "zzz".')).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: 'Clear filter' }));
    await expect(runRows(canvasElement)).toHaveLength(6);
    await expect(filter).toHaveValue('');
    await expect(filter).toHaveFocus();
  },
};

export const EditWithPointer: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(runRows(canvasElement)).toHaveLength(6);
    // At 1200px the rail shows and the navigation trigger does not.
    await expect(
      canvas.getByRole('navigation', { name: 'Project' })
    ).toBeVisible();
    await expect(
      canvas.queryByRole('button', { name: 'Navigation' })
    ).toBeNull();

    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Filter runs' }),
      '8f3a'
    );
    await expect(runRows(canvasElement)).toHaveLength(1);

    const { open, dialog, field } = await editLabel(
      canvasElement,
      'run-8f3a2c',
      'Nightly export v2'
    );
    await expect(dialog).toHaveAccessibleDescription(/run-8f3a2c/);
    await expect(field).toHaveValue('Nightly export v2');
    const saveButton = within(dialog).getByRole('button', { name: 'Save' });
    await userEvent.click(saveButton);

    await expect(onSaveLabel).toHaveBeenCalledWith(
      'run-8f3a2c',
      'Nightly export v2'
    );
    await expect(saveButton).toHaveAttribute('aria-busy', 'true');
    await expect(within(dialog).getByRole('status')).toHaveTextContent(
      'Saving label…'
    );

    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    const [row] = runRows(canvasElement);
    await expect(row).toHaveTextContent('Nightly export v2');
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saved "Nightly export v2" for run-8f3a2c.'
    );
    await waitFor(() => expect(open).toHaveFocus());
  },
};

export const EditWithKeyboard: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(runRows(canvasElement)).toHaveLength(6);

    const filter = canvas.getByRole('textbox', { name: 'Filter runs' });
    await tabTo(filter);
    await userEvent.keyboard('c27b');
    await expect(runRows(canvasElement)).toHaveLength(1);

    const open = canvas.getByRole('button', { name: 'Open run-c27b10' });
    await tabTo(open);
    await userEvent.keyboard('{Enter}');
    const dialog = await findDialog();
    const field = within(dialog).getByRole('textbox', { name: 'Label' });
    await waitFor(() => expect(field).toHaveFocus());

    // The label opens selected, so typing replaces it.
    await userEvent.keyboard('Warehouse sync retry');
    await expect(field).toHaveValue('Warehouse sync retry');
    await userEvent.keyboard('{Enter}');

    await expect(onSaveLabel).toHaveBeenCalledWith(
      'run-c27b10',
      'Warehouse sync retry'
    );
    await expect(within(dialog).getByRole('status')).toHaveTextContent(
      'Saving label…'
    );
    await expect(field).toHaveFocus();

    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(runRows(canvasElement)[0]).toHaveTextContent(
      'Warehouse sync retry'
    );
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saved "Warehouse sync retry" for run-c27b10.'
    );
    await waitFor(() => expect(open).toHaveFocus());
  },
};

/** A saved label that no longer matches the filter takes its row out, so focus goes to the filter. */
export const SavedRowLeavesFilter: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(runRows(canvasElement)).toHaveLength(6);
    const filter = canvas.getByRole('textbox', { name: 'Filter runs' });
    await userEvent.type(filter, 'warehouse');
    await expect(runRows(canvasElement)).toHaveLength(1);

    const { dialog } = await editLabel(
      canvasElement,
      'run-c27b10',
      'Nightly sync'
    );
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));
    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());

    await expect(runRows(canvasElement)).toHaveLength(0);
    await expect(canvas.getByText('No runs match "warehouse".')).toBeVisible();
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saved "Nightly sync" for run-c27b10.'
    );
    await waitFor(() => expect(filter).toHaveFocus());
  },
};

export const EmptyLabelNamesCorrection: Story = {
  play: async ({ canvasElement }) => {
    await expect(runRows(canvasElement)).toHaveLength(6);
    const open = within(canvasElement).getByRole('button', {
      name: 'Open run-8f3a2c',
    });
    await userEvent.click(open);
    const dialog = await findDialog();
    const field = within(dialog).getByRole('textbox', { name: 'Label' });
    await userEvent.clear(field);
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));

    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(/Enter a label\./);
    await expect(within(dialog).getByText('Enter a label.')).toBeVisible();
    await expect(field).toHaveFocus();
    await expect(onSaveLabel).not.toHaveBeenCalled();
    await expect(dialog).toBeInTheDocument();

    // A label clears the error, and the save goes through.
    await userEvent.type(field, 'Nightly export v3');
    await expect(field).not.toHaveAttribute('aria-invalid', 'true');
    await expect(within(dialog).queryByText('Enter a label.')).toBeNull();
    await userEvent.keyboard('{Enter}');
    await expect(onSaveLabel).toHaveBeenCalledWith(
      'run-8f3a2c',
      'Nightly export v3'
    );
    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(open).toHaveFocus());
  },
};

export const ServerErrorKeepsInput: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(runRows(canvasElement)).toHaveLength(6);
    const { open, dialog, field } = await editLabel(
      canvasElement,
      'run-41d9e7',
      'Schema migration check v2'
    );
    const saveButton = within(dialog).getByRole('button', { name: 'Save' });
    await userEvent.click(saveButton);
    await expect(saveButton).toHaveAttribute('aria-busy', 'true');

    save.reject(new Error('The server is unavailable.'));
    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      "The label wasn't saved. Try again."
    );
    await expect(dialog).toBeInTheDocument();
    await expect(field).toHaveValue('Schema migration check v2');
    await expect(field).toHaveFocus();
    await expect(saveButton).not.toHaveAttribute('aria-busy');
    await expect(saveButton).toBeEnabled();
    // The Dialog hides the page from the accessibility tree, so look by text.
    await expect(canvas.getByText('Schema migration check')).toBeVisible();

    // Save works again.
    save = deferred();
    await userEvent.click(saveButton);
    await expect(within(dialog).queryByRole('alert')).toBeNull();
    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());

    await expect(onSaveLabel).toHaveBeenCalledTimes(2);
    await expect(onSaveLabel).toHaveBeenNthCalledWith(
      2,
      'run-41d9e7',
      'Schema migration check v2'
    );
    await expect(runRows(canvasElement)).toHaveLength(6);
    await expect(canvas.getAllByText('Schema migration check v2')).toHaveLength(
      1
    );
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saved "Schema migration check v2" for run-41d9e7.'
    );
    await waitFor(() => expect(open).toHaveFocus());
  },
};

export const EscapeWhilePendingKeepsDialog: Story = {
  play: async ({ canvasElement }) => {
    await expect(runRows(canvasElement)).toHaveLength(6);
    const { open, dialog } = await editLabel(
      canvasElement,
      'run-5a6c83',
      'Dependency audit weekly'
    );
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));
    await expect(within(dialog).getByRole('status')).toHaveTextContent(
      'Saving label…'
    );

    // Escape, a pointer outside the panel, Close and Cancel all do nothing.
    await userEvent.keyboard('{Escape}');
    await expect(dialog).toHaveAttribute('data-state', 'open');
    const overlay = document.querySelector(
      '[data-slot="dialog-overlay"]'
    ) as HTMLElement;
    await userEvent.click(overlay);
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Close' })
    );
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await expect(
      within(dialog).getByRole('button', { name: 'Cancel' })
    ).toBeDisabled();
    await expect(
      within(dialog).queryByText('Discard your changes?')
    ).toBeNull();

    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(runRows(canvasElement)[4]).toHaveTextContent(
      'Dependency audit weekly'
    );
    await waitFor(() => expect(open).toHaveFocus());
  },
};

export const DiscardNeedsDecision: Story = {
  play: async ({ canvasElement }) => {
    await expect(runRows(canvasElement)).toHaveLength(6);
    const { open, dialog, field } = await editLabel(
      canvasElement,
      'run-e1f272',
      'Cache warm-up v2'
    );
    const prompt = () =>
      within(dialog).queryByRole('group', { name: 'Discard your changes?' });
    const keepEditing = () =>
      within(dialog).getByRole('button', { name: 'Keep editing' });

    // Escape asks first, and Keep editing keeps the value.
    await userEvent.keyboard('{Escape}');
    await expect(prompt()).toBeVisible();
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await expect(keepEditing()).toHaveFocus();
    await userEvent.click(keepEditing());
    await expect(prompt()).toBeNull();
    await expect(field).toHaveValue('Cache warm-up v2');
    await expect(field).toHaveFocus();

    // Close asks too.
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Close' })
    );
    await expect(prompt()).toBeVisible();
    await userEvent.click(keepEditing());

    // So does Cancel. Discard closes and leaves the row as it was.
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancel' })
    );
    await expect(prompt()).toBeVisible();
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Discard' })
    );
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(runRows(canvasElement)[5]).toHaveTextContent('Cache warm-up');
    await expect(runRows(canvasElement)[5]).not.toHaveTextContent(
      'Cache warm-up v2'
    );
    await expect(onSaveLabel).not.toHaveBeenCalled();
    await waitFor(() => expect(open).toHaveFocus());

    // An unchanged label closes without asking.
    await userEvent.keyboard('{Enter}');
    const reopened = await findDialog();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(reopened).not.toBeInTheDocument());
  },
};

export const NarrowNavigation: Story = {
  parameters: phoneViewport,
  globals: { viewport: { value: 'phone', isRotated: false } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(document.documentElement.clientWidth).toBe(390);
    await expect(runRows(canvasElement)).toHaveLength(6);

    const trigger = canvas.getByRole('button', { name: 'Navigation' });
    await expect(trigger).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    const rail = document.getElementById(
      trigger.getAttribute('aria-controls') ?? ''
    );
    await expect(rail).not.toBeVisible();

    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(rail).toBeVisible();
    await expect(rail).toHaveAccessibleName('Project');
    await expect(
      within(rail as HTMLElement).getByRole('link', { name: 'Runs' })
    ).toHaveAttribute('aria-current', 'page');

    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(rail).not.toBeVisible();
  },
};

export const LightMode: Story = {
  globals: { mode: 'light' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(runRows(canvasElement)).toHaveLength(6);
    await expect(
      canvasElement.querySelector('[data-nx-scope]')
    ).not.toHaveClass('dark');

    const { open, dialog } = await editLabel(
      canvasElement,
      'run-9e04fd',
      'Backfill after the outage'
    );
    await expect(dialog.closest('[data-nx-scope]')).not.toHaveClass('dark');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));
    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(runRows(canvasElement)[3]).toHaveTextContent(
      'Backfill after the outage'
    );
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saved "Backfill after the outage" for run-9e04fd.'
    );
    await waitFor(() => expect(open).toHaveFocus());
  },
};
