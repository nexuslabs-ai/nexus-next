import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { animationNamed } from '../.storybook/animations.ts';
import { clickAtCentre } from '../.storybook/pointer.ts';

import { Gallery } from './gallery.tsx';
import { fixtureRuns, type Run } from './runs.ts';
import { RunsScreen, Screen } from './screen.tsx';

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

/** A 320px phone, the recipe's narrowest width. */
const narrowViewport = {
  viewport: {
    options: {
      narrow: {
        name: 'Narrow',
        styles: { width: '320px', height: '640px' },
        type: 'mobile',
      },
    },
  },
};

/** The page title. A soft hyphen marks the one break inside "diagnostics". */
const pageTitle = 'Project diag\u00ADnostics';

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
      canvas.getByRole('heading', { level: 1, name: pageTitle })
    ).toBeVisible();
    await expect(
      canvas.getByText(
        'No runs yet. Runs appear here when a pipeline starts one.'
      )
    ).toBeVisible();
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
    await expect(canvas.getByText('No runs match “zzz”.')).toBeVisible();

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
    // Each row is a Card row, and its state label keeps the 8px icon gap.
    await expect(runRows(canvasElement)[0]).toHaveAttribute(
      'data-slot',
      'card-row'
    );
    await expect(
      getComputedStyle(canvas.getAllByText('Passed')[0] as HTMLElement)
        .columnGap
    ).toBe('8px');

    // Before any save, the status line says none has happened.
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'No labels saved yet.'
    );

    const filter = canvas.getByRole('textbox', { name: 'Filter runs' });
    await expect(filter).toHaveAttribute('spellcheck', 'false');
    await userEvent.type(filter, '8f3a');
    await expect(runRows(canvasElement)).toHaveLength(1);

    const { open, dialog, field } = await editLabel(
      canvasElement,
      'run-8f3a2c',
      'Nightly export v2'
    );
    await expect(dialog).toHaveAccessibleDescription(/run-8f3a2c/);
    await expect(field).toHaveValue('Nightly export v2');
    // Identifiers are not words, so neither field marks them as misspelled.
    await expect(field).toHaveAttribute('spellcheck', 'false');
    const saveButton = within(dialog).getByRole('button', { name: 'Save' });
    await userEvent.click(saveButton);

    await expect(onSaveLabel).toHaveBeenCalledWith(
      'run-8f3a2c',
      'Nightly export v2'
    );
    await expect(saveButton).toHaveAttribute('aria-busy', 'true');
    // The pending Save keeps focus, so focus stays inside the Dialog.
    await expect(saveButton).toHaveFocus();
    await expect(within(dialog).getByRole('status')).toHaveTextContent(
      'Saving label…'
    );

    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    const [row] = runRows(canvasElement);
    await expect(row).toHaveTextContent('Nightly export v2');
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saved “Nightly export v2” for run-8f3a2c.'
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
    // A second Enter while the save is pending sends nothing.
    await userEvent.keyboard('{Enter}');
    await expect(onSaveLabel).toHaveBeenCalledTimes(1);

    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(runRows(canvasElement)[0]).toHaveTextContent(
      'Warehouse sync retry'
    );
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saved “Warehouse sync retry” for run-c27b10.'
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
    await expect(canvas.getByText('No runs match “warehouse”.')).toBeVisible();
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saved “Nightly sync” for run-c27b10.'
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
      'The label wasn’t saved. Try again.'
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
      'Saved “Schema migration check v2” for run-41d9e7.'
    );
    await waitFor(() => expect(open).toHaveFocus());
  },
};

/**
 * "Saving label…" and the Save arc show together, one state duration after the
 * save starts, so a fast save flashes neither. The live region still
 * announces the text at once.
 */
export const PendingStatusWaitsForArc: Story = {
  play: async ({ canvasElement }) => {
    const { dialog } = await editLabel(
      canvasElement,
      'run-8f3a2c',
      'Nightly export v3'
    );
    const saveButton = within(dialog).getByRole('button', { name: 'Save' });
    await userEvent.click(saveButton);
    const status = within(dialog).getByRole('status');
    await expect(status).toHaveTextContent('Saving label…');

    const arc = saveButton.querySelector(
      '[data-slot="button-loading-indicator"]'
    ) as HTMLElement;
    const statusHold = animationNamed(status, 'nx-fade-in');
    const arcHold = animationNamed(arc, 'nx-fade-in');
    await expect(statusHold, 'the status waits').toBeDefined();
    await expect(arcHold, 'the arc waits').toBeDefined();
    await expect(statusHold?.effect?.getTiming().delay).toBe(
      arcHold?.effect?.getTiming().delay
    );
    await expect(arcHold?.effect?.getTiming().delay).toBeGreaterThan(0);

    for (const hold of [statusHold, arcHold] as Animation[]) {
      hold.pause();
      hold.currentTime = 0;
    }
    await expect(getComputedStyle(status).opacity).toBe('0');
    await expect(getComputedStyle(arc).opacity).toBe('0');
    for (const hold of [statusHold, arcHold] as Animation[]) hold.finish();
    await expect(getComputedStyle(status).opacity).toBe('1');
    await expect(getComputedStyle(arc).opacity).toBe('1');

    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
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

    // A pointer outside the panel does nothing, and asks nothing.
    await userEvent.click(
      document.querySelector('[data-slot="dialog-overlay"]') as HTMLElement
    );
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await expect(prompt()).toBeNull();
    await expect(field).toHaveValue('Cache warm-up v2');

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

/**
 * The footer swaps between Cancel and Save and Keep editing and Discard. A real
 * press on each swapped button does what its own label says, and nothing else.
 */
export const DiscardPromptTakesRealPresses: Story = {
  play: async ({ canvasElement }) => {
    await expect(runRows(canvasElement)).toHaveLength(6);
    const { open, dialog, field } = await editLabel(
      canvasElement,
      'run-e1f272',
      'Cache warm-up v3'
    );
    const prompt = () =>
      within(dialog).queryByRole('group', { name: 'Discard your changes?' });

    await userEvent.keyboard('{Escape}');
    await expect(prompt()).toBeVisible();
    await clickAtCentre(
      within(dialog).getByRole('button', { name: 'Keep editing' })
    );
    await waitFor(() => expect(prompt()).toBeNull());
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await expect(field).toHaveValue('Cache warm-up v3');
    await expect(onSaveLabel).not.toHaveBeenCalled();

    await userEvent.keyboard('{Escape}');
    await expect(prompt()).toBeVisible();
    await clickAtCentre(
      within(dialog).getByRole('button', { name: 'Discard' })
    );
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(onSaveLabel).not.toHaveBeenCalled();
    await expect(runRows(canvasElement)[5]).not.toHaveTextContent(
      'Cache warm-up v3'
    );
    await waitFor(() => expect(open).toHaveFocus());
  },
};

/** Enter in the field while the discard prompt shows saves, and the same status line announces it. */
export const SaveFromDiscardPrompt: Story = {
  play: async ({ canvasElement }) => {
    await expect(runRows(canvasElement)).toHaveLength(6);
    const { dialog, field } = await editLabel(
      canvasElement,
      'run-5a6c83',
      'Dependency audit nightly'
    );
    const status = within(dialog).getByRole('status');
    await expect(status.textContent).toBe('');

    await userEvent.keyboard('{Escape}');
    await expect(
      within(dialog).getByRole('group', { name: 'Discard your changes?' })
    ).toBeVisible();
    await expect(within(dialog).getByRole('status')).toBe(status);

    await userEvent.click(field);
    await userEvent.keyboard('{Enter}');
    await expect(onSaveLabel).toHaveBeenCalledWith(
      'run-5a6c83',
      'Dependency audit nightly'
    );
    await expect(
      within(dialog).queryByRole('group', { name: 'Discard your changes?' })
    ).toBeNull();
    await expect(within(dialog).getByRole('status')).toBe(status);
    await expect(status).toHaveTextContent('Saving label…');

    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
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
      'Saved “Backfill after the outage” for run-9e04fd.'
    );
    await waitFor(() => expect(open).toHaveFocus());
  },
};

const longLabel =
  'Backfill the analytics events table for every region after the storage outage, second pass';

/** On a phone a long saved message wraps, and the rows above it stay put. */
export const SavedMessageKeepsRows: Story = {
  parameters: phoneViewport,
  globals: { viewport: { value: 'phone', isRotated: false } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(document.documentElement.clientWidth).toBe(390);
    await expect(runRows(canvasElement)).toHaveLength(6);
    // Measured from the top of the page, because focus may scroll it.
    const firstRowTop = () =>
      (runRows(canvasElement)[0] as HTMLElement).getBoundingClientRect().top +
      window.scrollY;
    const topBefore = firstRowTop();

    const { open, dialog } = await editLabel(
      canvasElement,
      'run-9e04fd',
      longLabel
    );
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));
    save.resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(canvas.getByRole('status')).toHaveTextContent(
      `Saved “${longLabel}” for run-9e04fd.`
    );
    await expect(firstRowTop()).toBe(topBefore);
    await waitFor(() => expect(open).toHaveFocus());
  },
};

/** The lab page's 200% text option doubles the UI text and the identifiers. */
export const ScreenTextSize: Story = {
  parameters: { systemScope: false },
  render: () => <Screen />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(runRows(canvasElement)).toHaveLength(6);
    const identifier = canvas.getByText('run-8f3a2c');
    const label = canvas.getByText('Nightly export');
    await expect(getComputedStyle(identifier).fontSize).toBe('14px');
    await expect(getComputedStyle(label).fontSize).toBe('14px');

    const option = canvas.getByRole('button', { name: '200% text' });
    await userEvent.click(option);
    await expect(option).toHaveAttribute('aria-pressed', 'true');
    await expect(getComputedStyle(identifier).fontSize).toBe('28px');
    await expect(getComputedStyle(label).fontSize).toBe('28px');
  },
};

/**
 * The line and width of `text`'s character at `index`. At a break Chromium may
 * also report the drawn hyphen in the next character's rects, so the line is
 * the one its last rect sits on.
 */
function lineTop(text: Text, index: number) {
  const range = document.createRange();
  range.setStart(text, index);
  range.setEnd(text, index + 1);
  const rects = [...range.getClientRects()];
  const last = rects[rects.length - 1];
  if (!last) throw new Error(`Character ${index} is not rendered`);
  return { top: Math.round(last.top), width: last.width };
}

/**
 * At 320px with 200% text "diagnostics" is wider than the page. It breaks at
 * the title's soft hyphen and draws the hyphen, on every platform, never at an
 * arbitrary letter.
 */
export const TitleBreaksAtSoftHyphen: Story = {
  parameters: { ...narrowViewport, systemScope: false },
  globals: { viewport: { value: 'narrow', isRotated: false } },
  render: () => <Screen />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(document.documentElement.clientWidth).toBe(320);
    await userEvent.click(canvas.getByRole('button', { name: '200% text' }));
    await document.fonts.ready;
    const title = canvas.getByRole('heading', { level: 1, name: pageTitle });
    const text = title.firstChild as Text;
    const softHyphen = text.data.indexOf('\u00AD');
    await expect(softHyphen).toBeGreaterThan(0);
    const before = lineTop(text, softHyphen - 1);
    const hyphen = lineTop(text, softHyphen);
    const after = lineTop(text, softHyphen + 1);
    // "diag" and the drawn hyphen end one line, and "nostics" starts the next.
    await expect(hyphen.top).toBe(before.top);
    await expect(hyphen.width).toBeGreaterThan(0);
    await expect(after.top).toBeGreaterThan(before.top);
  },
};

/** The screen's scope element, which paints the page. */
const scopeOf = (canvasElement: HTMLElement) =>
  canvasElement.querySelector('[data-nx-scope]') as HTMLElement;

const edgeOf = (element: HTMLElement) =>
  getComputedStyle(element).borderTopColor;

/** A CSS color as the browser renders it: sRGB channels 0 to 255 and alpha. */
function rendered(color: string) {
  const context = document
    .createElement('canvas')
    .getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No 2D canvas context');
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 0] = context.getImageData(0, 0, 1, 1).data;
  return { channels: [r, g, b], alpha: a / 255 };
}

const alphaOf = (color: string) => rendered(color).alpha;

/** The WCAG 2 contrast ratio of two opaque colors. */
function contrast(first: string, second: string) {
  const luminance = (color: string) => {
    const { channels, alpha } = rendered(color);
    if (alpha !== 1) throw new Error(`${color} is not opaque`);
    const [r = 0, g = 0, b = 0] = channels.map((value) => {
      const c = value / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [light, dark] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a
  );
  return ((light ?? 0) + 0.05) / ((dark ?? 0) + 0.05);
}

/**
 * Coral marks the principal action, so the run list shows none at rest. A
 * pressed option and the current link read as such through an edge that
 * reaches 3:1 on the page. In the Dialog, Save is the only coral Button.
 */
export const CoralMarksOnlySave: Story = {
  parameters: { systemScope: false },
  render: () => <Screen />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const coral = () =>
      [
        ...document.querySelectorAll(
          '[data-slot="button"][data-variant="default"]'
        ),
      ].map((button) => button.textContent);
    await expect(runRows(canvasElement)).toHaveLength(6);
    await expect(coral()).toEqual([]);

    const options = within(
      canvas.getByRole('group', { name: 'Screen options' })
    );
    const dark = options.getByRole('button', { name: 'Dark' });
    const largeText = options.getByRole('button', { name: '200% text' });
    const current = within(
      canvas.getByRole('navigation', { name: 'Project' })
    ).getByRole('link', { name: 'Runs' });
    await expect(current).toHaveAttribute('aria-current', 'page');

    /** The pressed option and the current link draw an edge at 3:1 or more on the page. */
    async function expectEdgeCues(pressed: HTMLElement, other: HTMLElement) {
      await Promise.all(
        [pressed, other, current]
          .flatMap((element) => element.getAnimations())
          .map((animation) => animation.finished)
      );
      await expect(pressed).toHaveAttribute('aria-pressed', 'true');
      await expect(other).toHaveAttribute('aria-pressed', 'false');
      const page = getComputedStyle(scopeOf(canvasElement)).backgroundColor;
      await expect(contrast(edgeOf(pressed), page)).toBeGreaterThanOrEqual(3);
      await expect(contrast(edgeOf(current), page)).toBeGreaterThanOrEqual(3);
      await expect(alphaOf(edgeOf(other))).toBe(0);
    }
    await expectEdgeCues(dark, largeText);
    await userEvent.click(dark);
    await userEvent.click(largeText);
    await expect(scopeOf(canvasElement)).not.toHaveClass('dark');
    await expectEdgeCues(largeText, dark);
    await userEvent.click(largeText);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Open run-8f3a2c' })
    );
    const dialog = await findDialog();
    await expect(coral()).toEqual(['Save']);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * Each screen option is one toggle whose pressed state says what is on. "Dark"
 * turns dark mode off and on again, and "200% text" doubles the text and
 * restores it. Neither stays pressed after a second press.
 */
export const ScreenOptionsToggle: Story = {
  parameters: { systemScope: false },
  render: () => <Screen />,
  play: async ({ canvasElement }) => {
    const options = within(
      within(canvasElement).getByRole('group', { name: 'Screen options' })
    );
    await expect(options.getAllByRole('button')).toHaveLength(2);
    const dark = options.getByRole('button', { name: 'Dark' });
    const largeText = options.getByRole('button', { name: '200% text' });
    const label = within(canvasElement).getByText('Nightly export');

    for (const pressed of [true, false, true]) {
      await expect(dark).toHaveAttribute('aria-pressed', String(pressed));
      await expect(scopeOf(canvasElement).classList.contains('dark')).toBe(
        pressed
      );
      await userEvent.click(dark);
    }
    for (const pressed of [false, true, false]) {
      await expect(largeText).toHaveAttribute('aria-pressed', String(pressed));
      await expect(getComputedStyle(label).fontSize).toBe(
        pressed ? '28px' : '14px'
      );
      await userEvent.click(largeText);
    }
  },
};

/** The gallery's one text option doubles the text, and a second press restores it. */
export const GalleryTextSizeToggle: Story = {
  parameters: { systemScope: false },
  render: () => <Gallery mode="dark" textSize="100" />,
  play: async ({ canvasElement }) => {
    const header = within(
      within(canvasElement).getByRole('heading', { level: 1 })
        .parentElement as HTMLElement
    );
    await expect(
      header.getAllByRole('button', { name: /% text$/ })
    ).toHaveLength(1);
    const largeText = header.getByRole('button', { name: '200% text' });
    const title = within(canvasElement).getByRole('heading', { level: 1 });
    for (const pressed of [false, true, false]) {
      await expect(largeText).toHaveAttribute('aria-pressed', String(pressed));
      await expect(getComputedStyle(title).fontSize).toBe(
        pressed ? '56px' : '28px'
      );
      await userEvent.click(largeText);
    }
  },
};

const longId = 'run_9f8e7d6c5b4a4c3d8e2f1a0b9c8d7e6f';
const longIdRun: Run = {
  id: longId,
  label: 'Nightly export',
  state: 'passed',
  elapsed: '2m 14s',
};

/**
 * At 320px a long identifier with no break point wraps inside its strip. The
 * strip clips only across, to hide each line's leading rule, so marks above
 * or below a line still show.
 */
export const LongRunIdWraps: Story = {
  parameters: narrowViewport,
  globals: { viewport: { value: 'narrow', isRotated: false } },
  args: { runs: [longIdRun] },
  play: async ({ canvasElement }) => {
    await expect(document.documentElement.clientWidth).toBe(320);
    const id = within(canvasElement).getByText(longId);
    const strip = id.closest('[data-slot="run-strip"]') as HTMLElement;
    await expect(id.scrollWidth).toBeLessThanOrEqual(id.clientWidth + 1);
    await expect(id.getBoundingClientRect().right).toBeLessThanOrEqual(
      strip.getBoundingClientRect().right + 0.5
    );
    const style = getComputedStyle(strip);
    await expect(style.overflowX).toBe('clip');
    await expect(style.overflowY).toBe('visible');
  },
};
