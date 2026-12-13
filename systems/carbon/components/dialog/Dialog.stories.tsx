/// <reference types="vite/client" />
import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { pressKeys } from '../../.storybook/keyboard.ts';
import { clickAtCentre, pointerClick } from '../../.storybook/pointer.ts';
import { resolvedColor } from '../../.storybook/scope-colors.tsx';
import { chWidth, lineWidths } from '../../.storybook/text-metrics.ts';
import { SystemScope } from '../../scope/scope.tsx';
import tokensCss from '../../styles/tokens.css?raw';
import { Button } from '../button/button.tsx';
import { Input } from '../input/input.tsx';

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog.tsx';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component:
          'Dialog opens a modal for a task that interrupts the page. The user can dismiss it without making a choice. Dismissing it never submits or confirms anything.',
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

const token = (element: Element, name: string) =>
  getComputedStyle(element).getPropertyValue(name).trim();

const tokenBlock = (selector: string) =>
  new RegExp(`${selector} \\{([^}]*)\\}`).exec(tokensCss)?.[1] ?? '';
const baseBlock = tokenBlock('\\[data-nx-scope\\]');
const darkBlock = tokenBlock('\\[data-nx-scope\\]\\.dark');
const declared = (block: string, name: string) =>
  new RegExp(`${name}: ([^;]+);`).exec(block)?.[1];

/**
 * A color as the generated tokens write it for dark mode. The dark block holds
 * only the colors that differ, so the rest come from the base block.
 */
const darkToken = (name: string) =>
  declared(darkBlock, name) ?? declared(baseBlock, name);
const darkBackground = darkToken('--nx-color-background');
const darkOverlay = darkToken('--nx-color-overlay');

const transparent = 'rgba(0, 0, 0, 0)';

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

/** The named slot inside `root`. */
const part = (root: ParentNode, slot: string) =>
  root.querySelector<HTMLElement>(`[data-slot="${slot}"]`) as HTMLElement;

/** Resolves once every animation running on the element has finished. */
async function settled(element: Element) {
  await Promise.all(
    element.getAnimations().map((animation) => animation.finished)
  );
}

/** The close glyph's distance from the panel's inner end edge. */
function closeGlyphInset(dialog: HTMLElement) {
  const close = within(dialog).getByRole('button', { name: 'Close' });
  const glyph = (
    close.querySelector('svg') as SVGElement
  ).getBoundingClientRect();
  const panel = dialog.getBoundingClientRect();
  if (getComputedStyle(dialog).direction === 'rtl') {
    return glyph.left - (panel.left + dialog.clientLeft);
  }
  return panel.right - dialog.clientLeft - glyph.right;
}

/** The vertical centre of a box. */
const middle = (rect: DOMRect) => rect.top + rect.height / 2;

type Box = { left: number; top: number; right: number; bottom: number };

/** A box grown by `by` on every side, as a focus ring grows a control. */
const grown = (rect: Box, by: number): Box => ({
  left: rect.left - by,
  top: rect.top - by,
  right: rect.right + by,
  bottom: rect.bottom + by,
});

/** The part of a box that it shows, inside its border and scrollbars. */
function visibleBox(element: HTMLElement): Box {
  const rect = element.getBoundingClientRect();
  const left = rect.left + element.clientLeft;
  const top = rect.top + element.clientTop;
  return {
    left,
    top,
    right: left + element.clientWidth,
    bottom: top + element.clientHeight,
  };
}

/** How far a focus ring reaches past its control: outline width plus offset. */
const ringReach = (element: Element) =>
  parseFloat(token(element, '--nx-borderwidth-focus')) +
  parseFloat(token(element, '--nx-focus-offset'));

async function expectInside(inner: Box, outer: Box, label: string) {
  await expect(inner.left, `${label} left`).toBeGreaterThanOrEqual(
    outer.left - 0.01
  );
  await expect(inner.top, `${label} top`).toBeGreaterThanOrEqual(
    outer.top - 0.01
  );
  await expect(inner.right, `${label} right`).toBeLessThanOrEqual(
    outer.right + 0.01
  );
  await expect(inner.bottom, `${label} bottom`).toBeLessThanOrEqual(
    outer.bottom + 0.01
  );
}

/** The close button's 44px hit area, centred on the button. */
function hitArea(close: HTMLElement): Box {
  const rect = close.getBoundingClientRect();
  const area = getComputedStyle(close, '::after');
  const halfWidth = parseFloat(area.width) / 2;
  const halfHeight = parseFloat(area.height) / 2;
  const x = rect.left + rect.width / 2;
  const y = middle(rect);
  return {
    left: x - halfWidth,
    top: y - halfHeight,
    right: x + halfWidth,
    bottom: y + halfHeight,
  };
}

// ============================================
// BASIC STORIES
// ============================================

export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Edit retry policy</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Retry policy</DialogTitle>
          <DialogDescription>
            Applies to every failed run of the nightly export.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="nx:[margin:0]">
            A failed run retries twice, five minutes apart.
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const WithDescription: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Add a DialogDescription and a short form.',
      },
    },
  },
  render: function WithDescriptionStory() {
    const nameId = React.useId();
    const ownerId = React.useId();

    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button>Edit pipeline</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit pipeline</DialogTitle>
            <DialogDescription>
              Change the pipeline&apos;s name and owner, then save.
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <div className="nx:grid nx:grid-cols-4 nx:items-center nx:gap-3">
              <label htmlFor={nameId} className="nx:text-end">
                Name
              </label>
              <Input
                id={nameId}
                defaultValue="Nightly export"
                className="nx:col-span-3"
              />
            </div>
            <div className="nx:grid nx:grid-cols-4 nx:items-center nx:gap-3">
              <label htmlFor={ownerId} className="nx:text-end">
                Owner
              </label>
              <Input
                id={ownerId}
                defaultValue="@data-platform"
                className="nx:col-span-3"
              />
            </div>
          </DialogBody>
          <DialogFooter>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  },
};

export const NoCloseButton: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Discard draft',
    });
    await userEvent.click(trigger);
    const dialog = await within(document.body).findByRole('dialog');
    await expect(
      within(dialog).queryByRole('button', { name: 'Close' })
    ).toBeNull();
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancel' })
    );
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Discard draft</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Discard draft?</DialogTitle>
          <DialogDescription>
            Discarding drops your edits to this pipeline.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Discard</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const ScrollableContent: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story:
          'Long DialogBody content scrolls while the header and footer stay in place.',
      },
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open audit log</Button>
      </DialogTrigger>
      <DialogContent className="nx:[max-height:300px]">
        <DialogHeader>
          <DialogTitle>Audit log</DialogTitle>
          <DialogDescription>
            Every change to this pipeline, newest first.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          {Array.from({ length: 10 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              {`Change ${10 - i}: data-platform moved the nightly export to 02:00 UTC and kept the retry limit at two.`}
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Done</Button>
          </DialogClose>
          <Button>Export log</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open audit log' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Audit log',
    });
    const header = part(dialog, 'dialog-header');
    const body = part(dialog, 'dialog-body');
    const footer = part(dialog, 'dialog-footer');

    // Only the body scrolls. The header and footer keep their place in the panel.
    await expect(dialog.getBoundingClientRect().height).toBeLessThanOrEqual(
      300
    );
    await expect(getComputedStyle(body).overflowY).toBe('auto');
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    await settled(dialog);
    const headerTop = header.getBoundingClientRect().top;
    const footerBottom = footer.getBoundingClientRect().bottom;
    body.scrollTop = body.scrollHeight;
    await expect(body.scrollTop).toBeGreaterThan(0);
    await expect(header.getBoundingClientRect().top).toBe(headerTop);
    await expect(footer.getBoundingClientRect().bottom).toBe(footerBottom);
    await expect(footerBottom).toBeLessThanOrEqual(
      dialog.getBoundingClientRect().bottom
    );

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

export const ViewportBoundContent: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open run history</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Run history</DialogTitle>
          <DialogDescription>
            The last 16 runs of the nightly export.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          {Array.from({ length: 16 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              {`Run ${16 - i} loaded 48,000 events into analytics.events from the eu-west-1 warehouse and finished in 2m 14s.`}
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Close history</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'On a narrow viewport, a long DialogBody scrolls while the close button stays in the header.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Open run history' })
    );

    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Run history',
    });

    // 16px clear on each side below the width cap.
    await expect(getComputedStyle(dialog).width).toBe(
      `${Math.min(560, document.documentElement.clientWidth - 32)}px`
    );
    const body = part(dialog, 'dialog-body');
    const closeButton = within(dialog).getByRole('button', { name: 'Close' });
    await expect(body).toHaveAttribute('tabindex', '0');
    expect(body).not.toContainElement(closeButton);

    await userEvent.click(
      within(dialog).getByRole('button', {
        name: 'Close history',
      })
    );
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

export const PropDrivenContent: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story:
          'Pass `title`, `description` and `body` to DialogContent instead of composing the header and body.',
      },
    },
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open invite dialog</Button>
      </DialogTrigger>
      <DialogContent
        title="Invite teammate"
        description="Send an invitation to a teammate and assign their first workspace role."
        body={
          <p className="nx:[margin:0]">
            The invitation expires in seven days and can be revoked from team
            settings.
          </p>
        }
      >
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Send invite</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Open invite dialog' })
    );

    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Invite teammate',
    });
    await expect(dialog).not.toHaveAttribute('data-variant');
    await expect(dialog).not.toHaveAttribute('data-orientation');

    const header = part(dialog, 'dialog-header');
    await expect(part(dialog, 'dialog-title')).toHaveTextContent(
      'Invite teammate'
    );
    await expect(part(dialog, 'dialog-description')).toHaveTextContent(
      'Send an invitation to a teammate'
    );
    await expect(part(dialog, 'dialog-body')).toBeInTheDocument();

    // The description sits 4px under the title, aligned with it, and the
    // header's 20px padding follows it.
    const title = within(header).getByRole('heading').getBoundingClientRect();
    const description = within(header)
      .getByText(/^Send an invitation/)
      .getBoundingClientRect();
    await expect(description.top - title.bottom).toBeCloseTo(4, 1);
    await expect(description.left).toBeCloseTo(title.left, 1);
    await expect(
      header.getBoundingClientRect().bottom - description.bottom
    ).toBeCloseTo(20, 1);
    await expect(dialog).toHaveTextContent(
      'The invitation expires in seven days'
    );

    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

// ============================================
// INTERACTION TESTS
// ============================================

export const OpenCloseInteraction: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Pause pipeline</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pause the nightly export</DialogTitle>
          <DialogDescription>
            New runs wait until you resume the pipeline.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Dismiss</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const trigger = canvas.getByRole('button', { name: 'Pause pipeline' });
    await expect(trigger).toBeInTheDocument();

    await userEvent.click(trigger);

    // The content renders in the scope's portal, outside the canvas.
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toHaveAttribute('data-slot', 'dialog-content');

    const title = within(dialog).getByText('Pause the nightly export');
    await expect(title).toBeInTheDocument();

    const dismissButton = within(dialog).getByRole('button', {
      name: 'Dismiss',
    });
    await userEvent.click(dismissButton);

    await waitFor(() => expect(dialog).not.toBeInTheDocument());

    // Reopen and close with the header close button.
    await userEvent.click(trigger);
    const reopened = await within(document.body).findByRole('dialog');
    await userEvent.click(
      within(reopened).getByRole('button', { name: 'Close' })
    );
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

export const KeyboardInteraction: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Resume pipeline</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Resume the nightly export</DialogTitle>
          <DialogDescription>
            Queued runs start as soon as you resume.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const trigger = canvas.getByRole('button', { name: 'Resume pipeline' });
    await userEvent.click(trigger);

    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog).toBeInTheDocument();

    await userEvent.keyboard('{Escape}');

    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

const submitLabel = fn();

function handleLabelSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  submitLabel(new FormData(event.currentTarget).get('label'));
}

/** A label form whose submit action sits in the footer, outside the form. */
function LabelFormDialog() {
  const formId = React.useId();
  const fieldId = React.useId();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit label</Button>
      </DialogTrigger>
      <DialogContent
        title="Edit run label"
        description="The label shows in the run list."
      >
        <DialogBody>
          <form
            id={formId}
            onSubmit={handleLabelSubmit}
            className="nx:flex nx:flex-col nx:gap-2"
          >
            <label htmlFor={fieldId}>Label</label>
            <Input id={fieldId} name="label" defaultValue="nightly export" />
          </form>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button type="submit" form={formId}>
            Save label
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Escape closes the dialog with the edit in progress and submits nothing. */
export const EscapeDoesNotSubmit: Story = {
  beforeEach: () => {
    submitLabel.mockClear();
  },
  render: () => <LabelFormDialog />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Edit label',
    });
    await userEvent.click(trigger);
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Edit run label',
    });
    const field = within(dialog).getByRole('textbox', { name: 'Label' });
    await userEvent.clear(field);
    await userEvent.type(field, 'retry export');
    await expect(field).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(submitLabel).not.toHaveBeenCalled();

    // The footer action still submits, so the spy is wired to the form.
    await userEvent.click(trigger);
    const reopened = await within(document.body).findByRole('dialog', {
      name: 'Edit run label',
    });
    await userEvent.click(
      within(reopened).getByRole('button', { name: 'Save label' })
    );
    await expect(submitLabel).toHaveBeenCalledTimes(1);
    await expect(submitLabel).toHaveBeenCalledWith('nightly export');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(reopened).not.toBeInTheDocument());
    await expect(submitLabel).toHaveBeenCalledTimes(1);
  },
};

const runLogBody = React.createRef<HTMLDivElement>();

/** A body that cannot grow, so new lines overflow it without resizing it. */
const fixedBodyClasses = 'nx:[height:96px]';

/** A run log whose footer adds or removes lines. */
function RunLogDialog({
  bodyClassName,
  bodyTabIndex,
}: {
  bodyClassName?: string;
  bodyTabIndex?: number;
}) {
  const [lines, setLines] = React.useState(1);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open run log</Button>
      </DialogTrigger>
      <DialogContent title="Run log" className="nx:[max-height:320px]">
        <DialogBody
          ref={runLogBody}
          className={bodyClassName}
          tabIndex={bodyTabIndex}
        >
          {Array.from({ length: lines }, (_, i) => (
            <p key={i} className="nx:[margin:0]">
              {`Step ${i + 1}: copied a batch of events to the bucket.`}
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setLines(1)}>
            Show less
          </Button>
          <Button onClick={() => setLines(40)}>Show more</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * The body is a Tab stop only while its content overflows, so a keyboard user
 * can scroll it. A body that fits adds no stop between the controls.
 */
export const BodyTabStopOnlyWhileOverflowing: Story = {
  render: () => <RunLogDialog />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open run log' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Run log',
    });
    const body = part(dialog, 'dialog-body');
    const close = within(dialog).getByRole('button', { name: 'Close' });
    const less = within(dialog).getByRole('button', { name: 'Show less' });
    await expect(runLogBody.current).toBe(body);

    await expect(body.scrollHeight).toBeLessThanOrEqual(body.clientHeight);
    await expect(body).not.toHaveAttribute('tabindex');
    close.focus();
    await userEvent.tab();
    await expect(less).toHaveFocus();

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Show more' })
    );
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));
    close.focus();
    await userEvent.tab();
    await expect(body).toHaveFocus();
    // Its focus outline is drawn inside its edge.
    await expect(getComputedStyle(body).outlineStyle).toBe('solid');
    await expect(getComputedStyle(body).outlineWidth).toBe('2px');
    await expect(getComputedStyle(body).outlineOffset).toBe('-2px');

    await userEvent.click(less);
    await waitFor(() => expect(body).not.toHaveAttribute('tabindex'));

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(runLogBody.current).toBeNull();
  },
};

/** Waits two frames, so a ResizeObserver has run. */
const nextFrames = () =>
  new Promise((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(resolve))
  );

/** Opens the run log and returns its parts. */
async function openRunLog(canvasElement: HTMLElement) {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Open run log' })
  );
  const dialog = await within(document.body).findByRole('dialog', {
    name: 'Run log',
  });
  return {
    dialog,
    body: part(dialog, 'dialog-body'),
    close: within(dialog).getByRole('button', { name: 'Close' }),
    less: within(dialog).getByRole('button', { name: 'Show less' }),
    more: within(dialog).getByRole('button', { name: 'Show more' }),
  };
}

/**
 * Lines added to a body that cannot grow overflow it without resizing it. The
 * body still becomes a Tab stop.
 */
export const BodyTabStopWhenContentArrives: Story = {
  render: () => <RunLogDialog bodyClassName={fixedBodyClasses} />,
  play: async ({ canvasElement }) => {
    const { dialog, body, more } = await openRunLog(canvasElement);
    await expect(body).not.toHaveAttribute('tabindex');
    const height = body.getBoundingClientRect().height;

    more.click();
    await waitFor(() =>
      expect(body.scrollHeight).toBeGreaterThan(body.clientHeight)
    );
    await expect(body.getBoundingClientRect().height).toBe(height);
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * A focused body keeps its Tab stop when its content stops overflowing, so
 * focus never drops to the page. The stop goes once focus leaves.
 */
export const FocusedBodyKeepsTabStop: Story = {
  render: () => <RunLogDialog />,
  play: async ({ canvasElement }) => {
    const { dialog, body, close, less, more } = await openRunLog(canvasElement);
    await userEvent.click(more);
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));
    close.focus();
    await userEvent.tab();
    await expect(body).toHaveFocus();

    // A click that moves no focus shortens the log.
    less.click();
    await waitFor(() =>
      expect(body.scrollHeight).toBeLessThanOrEqual(body.clientHeight)
    );
    await nextFrames();
    await expect(body).toHaveFocus();
    await expect(body).toHaveAttribute('tabindex', '0');

    less.focus();
    await waitFor(() => expect(body).not.toHaveAttribute('tabindex'));

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** A caller's own tabIndex on the body wins over the overflow check. */
export const CallerTabIndexWins: Story = {
  render: () => <RunLogDialog bodyTabIndex={-1} />,
  play: async ({ canvasElement }) => {
    const { dialog, body, more } = await openRunLog(canvasElement);
    await expect(body).toHaveAttribute('tabindex', '-1');
    await userEvent.click(more);
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    await nextFrames();
    await expect(body).toHaveAttribute('tabindex', '-1');

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const saveDuringExit = fn();

/**
 * A closing panel takes no pointer input. Radix keeps it clickable while it
 * fades out, so a click just after Cancel could otherwise still save.
 */
export const ClosingPanelIgnoresPointer: Story = {
  beforeEach: () => {
    saveDuringExit.mockClear();
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit label</Button>
      </DialogTrigger>
      <DialogContent title="Edit run label">
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button onClick={saveDuringExit}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Edit label' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Edit run label',
    });
    await settled(dialog);
    const save = within(dialog).getByRole('button', { name: 'Save' });
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancel' })
    );

    // Hold the exit, so the closing panel stays where it was.
    const exit = dialog.getAnimations();
    for (const animation of exit) animation.pause();
    try {
      await expect(exit.length).toBeGreaterThan(0);
      await expect(dialog).toHaveAttribute('data-state', 'closed');
      await expect(dialog.inert).toBe(true);
      await clickAtCentre(save);
      await expect(saveDuringExit).not.toHaveBeenCalled();
    } finally {
      for (const animation of exit) animation.finish();
    }
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** Holds a dialog's exit from the moment it starts. Returns the release. */
function holdExit(dialog: HTMLElement) {
  const observer = new MutationObserver(() => {
    if (dialog.getAttribute('data-state') !== 'closed') return;
    observer.disconnect();
    for (const animation of dialog.getAnimations()) animation.pause();
  });
  observer.observe(dialog, { attributeFilter: ['data-state'] });
  return () => {
    observer.disconnect();
    for (const animation of dialog.getAnimations()) animation.finish();
  };
}

/**
 * A closing panel takes no keys. Focus stays in it while it fades out, so
 * Enter in the field would submit the form, and Enter or Space on Save would
 * press it. Once the panel is gone, focus returns to the trigger.
 */
export const ClosingPanelIgnoresKeys: Story = {
  beforeEach: () => {
    submitLabel.mockClear();
  },
  render: () => <LabelFormDialog />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Edit label',
    });
    for (const focused of ['Label', 'Save label']) {
      await userEvent.click(trigger);
      const dialog = await within(document.body).findByRole('dialog', {
        name: 'Edit run label',
      });
      await settled(dialog);
      const target =
        within(dialog).queryByRole('textbox', { name: focused }) ??
        within(dialog).getByRole('button', { name: focused });
      target.focus();
      const release = holdExit(dialog);
      try {
        await pressKeys('{Escape}');
        await expect(dialog).toHaveAttribute('data-state', 'closed');
        await pressKeys('{Enter}');
        await pressKeys(' ');
        await expect(
          submitLabel,
          `${focused} during the exit`
        ).not.toHaveBeenCalled();
        await expect(dialog.inert).toBe(true);
        await expect(dialog.contains(document.activeElement)).toBe(false);
      } finally {
        release();
      }
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
      await waitFor(() => expect(trigger).toHaveFocus());
    }
  },
};

/** The element's opacity, as the browser computes it now. */
const opacityOf = (element: Element) =>
  Number(getComputedStyle(element).opacity);

/**
 * A dialog closed while it fades in fades out from its current opacity. Its
 * panel and scrim never jump back to full opacity first.
 */
export const ClosingMidEntryStartsWhereItIs: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open run summary</Button>
      </DialogTrigger>
      <DialogContent
        title="Run summary"
        description="Run 4812 copied every event to the bucket."
      />
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open run summary' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Run summary',
    });
    const scrim = dialog.previousElementSibling as HTMLElement;
    await expect(scrim).toHaveAttribute('data-slot', 'dialog-overlay');
    const layers = [dialog, scrim];

    // Hold both layers a tenth of the way into their entry.
    await waitFor(() => {
      for (const layer of layers) {
        expect(layer.getAnimations().length).toBeGreaterThan(0);
      }
    });
    for (const layer of layers) {
      for (const animation of layer.getAnimations()) {
        animation.pause();
        animation.currentTime = 16;
      }
    }
    const entering = new Map(layers.map((layer) => [layer, opacityOf(layer)]));
    for (const opacity of entering.values()) {
      await expect(opacity).toBeGreaterThan(0.05);
      await expect(opacity).toBeLessThan(0.95);
    }

    const releases = layers.map(holdExit);
    try {
      await userEvent.keyboard('{Escape}');
      await expect(dialog).toHaveAttribute('data-state', 'closed');
      for (const [layer, opacity] of entering) {
        await expect(
          Math.abs(opacityOf(layer) - opacity),
          `${layer.dataset.slot} starts its exit where it was`
        ).toBeLessThan(0.02);
      }
    } finally {
      for (const release of releases) release();
    }
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const openChanges = fn();

/**
 * Holding Enter on the trigger opens the dialog once. The key's repeats then
 * reach the close button, and press nothing.
 */
export const HeldEnterOpensOnce: Story = {
  beforeEach: () => {
    openChanges.mockClear();
  },
  render: () => (
    <Dialog onOpenChange={openChanges}>
      <DialogTrigger asChild>
        <Button variant="secondary">Open run settings</Button>
      </DialogTrigger>
      <DialogContent
        title="Run settings"
        description="Change how run 4812 copies events."
      />
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Open run settings',
    });
    trigger.focus();
    await pressKeys('{Enter>6}');
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Run settings',
    });
    await expect(
      within(dialog).getByRole('button', { name: 'Close' })
    ).toHaveFocus();
    await expect(openChanges).toHaveBeenCalledTimes(1);
    await expect(openChanges).toHaveBeenCalledWith(true);
    await expect(dialog).toHaveAttribute('data-state', 'open');

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** A keydown for Escape, as an input method sends it while composing text. */
function composingEscape(flag: 'isComposing' | 'keyCode') {
  const event = new KeyboardEvent('keydown', {
    key: 'Escape',
    bubbles: true,
    cancelable: true,
    isComposing: flag === 'isComposing',
  });
  if (flag === 'keyCode')
    Object.defineProperty(event, 'keyCode', { value: 229 });
  return event;
}

const escapeHandler = fn();

/**
 * An Escape that ends text composition belongs to the input method. It keeps
 * the dialog open and never reaches the caller's Escape handler. A plain
 * Escape still closes it.
 */
export const ComposingEscapeKeepsDialogOpen: Story = {
  beforeEach: () => {
    escapeHandler.mockClear();
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Name the run</Button>
      </DialogTrigger>
      <DialogContent title="Name the run" onEscapeKeyDown={escapeHandler}>
        <DialogBody>
          <Input aria-label="Run name" defaultValue="夜間エクスポート" />
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Name the run' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Name the run',
    });
    const field = within(dialog).getByRole('textbox', { name: 'Run name' });
    field.focus();
    for (const flag of ['isComposing', 'keyCode'] as const) {
      field.dispatchEvent(composingEscape(flag));
      await new Promise((resolve) => requestAnimationFrame(resolve));
      await expect(dialog, flag).toHaveAttribute('data-state', 'open');
    }
    await expect(escapeHandler).not.toHaveBeenCalled();

    await userEvent.keyboard('{Escape}');
    await expect(escapeHandler).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** An import form whose Import adds an error line under the field each time. */
function GrowingImportDialog() {
  const [errors, setErrors] = React.useState(0);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Import runs</Button>
      </DialogTrigger>
      <DialogContent
        title="Import runs"
        description="Paste the IDs of the runs to import."
      >
        <DialogBody>
          <Input aria-label="Run IDs" defaultValue="run-8f3a2c" />
          {Array.from({ length: errors }, (_, index) => (
            <p key={index} className="nx:[margin:0]">
              {`Run ${index + 1} wasn’t found. Check its ID and try again.`}
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <Button onClick={() => setErrors((count) => count + 1)}>
            Import
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Content that appears under a field grows the panel downward. The panel's
 * top edge and the field stay where they were, so nothing jumps while the
 * user reads or types.
 */
export const GrowingBodyKeepsFieldStill: Story = {
  render: () => <GrowingImportDialog />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Import runs' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Import runs',
    });
    await settled(dialog);
    const field = within(dialog).getByRole('textbox', { name: 'Run IDs' });
    const panelTop = dialog.getBoundingClientRect().top;
    const fieldTop = field.getBoundingClientRect().top;
    const panelHeight = dialog.getBoundingClientRect().height;

    const importButton = within(dialog).getByRole('button', { name: 'Import' });
    for (let error = 1; error <= 3; error++) {
      await userEvent.click(importButton);
      await expect(
        dialog.getBoundingClientRect().height,
        `taller after error ${error}`
      ).toBeGreaterThan(panelHeight);
      await expect(dialog.getBoundingClientRect().top).toBeCloseTo(panelTop, 1);
      await expect(field.getBoundingClientRect().top).toBeCloseTo(fieldTop, 1);
    }

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * An import form tall enough to sit near the height cap. Import shows a
 * two-line error alert under the field.
 */
function TallImportDialog() {
  const [failed, setFailed] = React.useState(false);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Import a batch</Button>
      </DialogTrigger>
      <DialogContent
        title="Import a batch"
        description="Paste the IDs of the runs to import."
      >
        <DialogBody>
          <Input aria-label="Batch run IDs" defaultValue="run-8f3a2c" />
          {failed && (
            <p role="alert" className="nx:[margin:0] nx:[max-width:40ch]">
              Two runs weren’t found. Check their IDs, or remove them from the
              batch, and import again.
            </p>
          )}
          <div
            aria-hidden="true"
            className="nx:[height:calc(100svh-400px)] nx:[background:var(--nx-color-muted)]"
          />
        </DialogBody>
        <DialogFooter>
          <Button onClick={() => setFailed(true)}>Import</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * A tall panel near the height cap shows an error under its field. The field
 * moves no further than it would if the panel were centred: half the panel's
 * growth. Main session decision, from Current's round 3 measurement.
 */
export const TallPanelMovesNoMoreThanCentred: Story = {
  render: () => <TallImportDialog />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Import a batch' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Import a batch',
    });
    await settled(dialog);
    const field = within(dialog).getByRole('textbox', {
      name: 'Batch run IDs',
    });
    const cap = window.innerHeight - 64;
    const heightBefore = dialog.getBoundingClientRect().height;
    const fieldBefore = field.getBoundingClientRect().top;

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Import' })
    );
    await expect(within(dialog).getByRole('alert')).toBeVisible();
    const heightAfter = dialog.getBoundingClientRect().height;
    const growth = heightAfter - heightBefore;
    // Both heights stay under the cap, so a centred panel would move up by
    // half the growth.
    await expect(heightBefore).toBeGreaterThan(cap - 160);
    await expect(heightAfter).toBeLessThan(cap);
    await expect(growth).toBeGreaterThan(20);
    const centredMove = growth / 2;
    const fieldMove = fieldBefore - field.getBoundingClientRect().top;
    await expect(fieldMove).toBeLessThanOrEqual(centredMove + 0.5);
    // The panel keeps the cap's 32px margin below it.
    await expect(
      window.innerHeight - dialog.getBoundingClientRect().bottom
    ).toBeGreaterThanOrEqual(32 - 0.5);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

export const WithDataAttributes: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open pipeline details</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pipeline details</DialogTitle>
          <DialogDescription>
            Owner, schedule and destination.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="nx:[margin:0]">
            Runs nightly at 02:00 UTC into analytics.events.
          </p>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const trigger = canvas.getByRole('button', {
      name: 'Open pipeline details',
    });
    await userEvent.click(trigger);

    await within(document.body).findByRole('dialog');

    await waitFor(() => {
      for (const slot of [
        'dialog-overlay',
        'dialog-content',
        'dialog-header',
        'dialog-title',
        'dialog-description',
        'dialog-footer',
        'dialog-close-button',
        'dialog-body',
      ]) {
        expect(part(document, slot)).toBeInTheDocument();
      }
    });

    const content = part(document, 'dialog-content');
    await expect(content).toHaveAttribute('data-size', 'default');
    await expect(getComputedStyle(content).width).toBe('560px');

    await expect(part(document, 'dialog-header')).toContainElement(
      part(document, 'dialog-close-button')
    );
    // The body fits its content, so it is no Tab stop.
    await expect(part(document, 'dialog-body')).not.toHaveAttribute('tabindex');

    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

export const CloseButtonFocus: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open pipeline owner</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pipeline owner</DialogTitle>
          <DialogDescription>
            The data-platform team owns this pipeline.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Open pipeline owner' })
    );

    const dialog = await within(document.body).findByRole('dialog');
    const closeButton = within(dialog).getByRole('button', { name: 'Close' });

    await waitFor(() => expect(closeButton).toHaveFocus());
    await expect(closeButton).toHaveAccessibleName('Close');
    await expect(part(dialog, 'dialog-header')).toContainElement(closeButton);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

// ============================================
// PANEL GEOMETRY
// ============================================

/** A raised panel: header, scrolling body and a ruled footer. */
export const PanelGeometry: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open run label</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader meta="run 4812">
          <DialogTitle>Edit run label</DialogTitle>
          <DialogDescription>
            The label shows in the run list.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="nx:[margin:0]">
            Everyone on the project sees the new label.
          </p>
        </DialogBody>
        <DialogFooter meta="1 run">
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Save label</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open run label' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Edit run label',
    });
    const overlay = dialog.parentElement?.querySelector(
      '[data-slot="dialog-overlay"]'
    ) as HTMLElement;
    const borderDefault = resolvedColor(
      dialog,
      'var(--nx-color-border-default)'
    );

    // A 560px container panel with a 1px line edge, 8px corners and the
    // recipe's shadow. Nothing blurs.
    const panel = getComputedStyle(dialog);
    await expect(dialog.getBoundingClientRect().width).toBe(560);
    await expect(panel.backgroundColor).toBe(
      resolvedColor(dialog, 'var(--nx-color-container)')
    );
    await expect(panel.borderTopStyle).toBe('solid');
    await expect(panel.borderTopWidth).toBe('1px');
    await expect(panel.borderTopColor).toBe(borderDefault);
    await expect(panel.borderRadius).toBe('8px');
    await expect(panel.boxShadow).toBe('rgba(0, 0, 0, 0.28) 0px 20px 56px 0px');
    await expect(panel.backdropFilter).toBe('none');
    await expect(getComputedStyle(overlay).backdropFilter).toBe('none');
    await expect(getComputedStyle(overlay).backgroundColor).toBe(
      'rgba(0, 0, 0, 0.64)'
    );

    // Header, body and footer each pad 20px on every side.
    for (const slot of ['dialog-header', 'dialog-body', 'dialog-footer']) {
      const style = getComputedStyle(part(dialog, slot));
      for (const side of [
        style.paddingTop,
        style.paddingRight,
        style.paddingBottom,
        style.paddingLeft,
      ]) {
        await expect(side, slot).toBe('20px');
      }
    }

    // Only the footer is ruled.
    const header = part(dialog, 'dialog-header');
    const footer = part(dialog, 'dialog-footer');
    await expect(getComputedStyle(header).borderBottomWidth).toBe('0px');
    const footerStyle = getComputedStyle(footer);
    await expect(footerStyle.borderTopStyle).toBe('solid');
    await expect(footerStyle.borderTopWidth).toBe('1px');
    await expect(footerStyle.borderTopColor).toBe(borderDefault);

    // The title is the recipe's title type. The description and meta are muted.
    const title = getComputedStyle(within(dialog).getByRole('heading'));
    await expect(title.fontFamily).toMatch(/^Inter\b/);
    await expect(title.fontSize).toBe('16px');
    await expect(title.lineHeight).toBe('24px');
    await expect(title.fontWeight).toBe('600');
    const muted = resolvedColor(dialog, 'var(--nx-color-muted-foreground)');
    await expect(
      getComputedStyle(part(dialog, 'dialog-description')).color
    ).toBe(muted);
    const headerMeta = getComputedStyle(within(header).getByText('run 4812'));
    await expect(headerMeta.color).toBe(muted);
    await expect(headerMeta.fontSize).toBe('12px');
    await expect(headerMeta.lineHeight).toBe('18px');
    // Metadata takes the recipe's 0.01em tracking.
    await expect(headerMeta.letterSpacing).toBe('0.12px');

    // The actions end on the footer's 20px inset, and its meta starts on it.
    const save = within(footer).getByRole('button', { name: 'Save label' });
    await expect(save.offsetLeft + save.offsetWidth).toBe(
      footer.offsetLeft + footer.offsetWidth - 20
    );
    const footerMeta = within(footer).getByText('1 run');
    await expect(footerMeta.offsetLeft).toBe(footer.offsetLeft + 20);
    await expect(getComputedStyle(footerMeta).color).toBe(muted);
    await expect(getComputedStyle(footerMeta).letterSpacing).toBe('0.12px');

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** The close action shares the title's row, and its glyph ends on the inset. */
export const CloseOnTitleRow: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open run label</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit run label</DialogTitle>
          <DialogDescription>
            The label shows in the run list for everyone on the project.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open run label' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Edit run label',
    });
    const header = part(dialog, 'dialog-header');
    const close = within(dialog).getByRole('button', { name: 'Close' });

    // An icon-sm ghost Button in the header, with a 16px glyph and a 44px hit area.
    await expect(header).toContainElement(close);
    await expect(close).toHaveAttribute('data-variant', 'ghost');
    await expect(close).toHaveAttribute('data-size', 'icon-sm');
    await expect(getComputedStyle(close).position).not.toMatch(
      /absolute|fixed/
    );
    const closeRect = close.getBoundingClientRect();
    await expect(closeRect.width).toBe(36);
    await expect(closeRect.height).toBe(36);
    const glyph = (
      close.querySelector('svg') as SVGElement
    ).getBoundingClientRect();
    await expect(glyph.width).toBe(16);
    await expect(glyph.height).toBe(16);
    const area = getComputedStyle(close, '::after');
    await expect(parseFloat(area.width)).toBeGreaterThanOrEqual(44);
    await expect(parseFloat(area.height)).toBeGreaterThanOrEqual(44);

    // The glyph sits on the title's line, and the title keeps the 20px padding.
    const headerRect = header.getBoundingClientRect();
    const title = within(header).getByRole('heading').getBoundingClientRect();
    await expect(middle(glyph)).toBeCloseTo(middle(title), 1);
    await expect(title.top - headerRect.top).toBeCloseTo(20, 1);
    await expect(closeGlyphInset(dialog)).toBeCloseTo(20, 1);

    // The hit area and the focus ring stay inside the panel's padding box, so
    // a scrolling panel never clips them.
    const panel = visibleBox(dialog);
    await expectInside(hitArea(close), panel, 'hit area');
    await expectInside(grown(closeRect, ringReach(close)), panel, 'ring');

    // The description takes the row below, beside nothing.
    const description = part(
      dialog,
      'dialog-description'
    ).getBoundingClientRect();
    await expect(description.top).toBeGreaterThanOrEqual(title.bottom);
    await expect(description.right).toBeLessThanOrEqual(closeRect.left);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const longTitle =
  'Rename warehouse.events.customer-activity.nightly-export and every run that copies it to the analytics bucket';

/** A long title wraps and the header grows. Nothing truncates. */
export const LongTitleWraps: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open long title</Button>
      </DialogTrigger>
      <DialogContent
        size="sm"
        title={longTitle}
        description="The label shows in the run list."
      />
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open long title' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: longTitle,
    });
    const heading = within(dialog).getByRole('heading');
    const style = getComputedStyle(heading);
    await expect(style.textOverflow).not.toBe('ellipsis');
    await expect(style.whiteSpace).toBe('normal');
    await expect(heading.scrollWidth).toBeLessThanOrEqual(heading.clientWidth);
    // Three lines or more at 24px each.
    await expect(heading.getBoundingClientRect().height).toBeGreaterThanOrEqual(
      72
    );
    // The close action stays beside the title, centred on its first line.
    const close = within(dialog).getByRole('button', { name: 'Close' });
    const title = heading.getBoundingClientRect();
    const glyph = (
      close.querySelector('svg') as SVGElement
    ).getBoundingClientRect();
    await expect(part(dialog, 'dialog-header')).toContainElement(close);
    await expect(close.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      title.right
    );
    await expect(middle(glyph)).toBeCloseTo(
      title.top + parseFloat(style.lineHeight) / 2,
      1
    );
    await expect(getComputedStyle(dialog).width).toBe('384px');

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const unevenTitle = 'Move the nightly export to the analytics bucket';

/** A title that wraps splits into even lines, so its last line is never one short word. */
export const TitleLinesBalance: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open uneven title</Button>
      </DialogTrigger>
      <DialogContent size="sm" title={unevenTitle} />
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open uneven title' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: unevenTitle,
    });
    const widths = lineWidths(within(dialog).getByRole('heading'));
    await expect(widths).toHaveLength(2);
    await expect(Math.min(...widths) / Math.max(...widths)).toBeGreaterThan(
      0.6
    );

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const longDescription =
  'Every run that copies the nightly export moves to the new bucket at the next schedule. Runs already in progress finish in the old bucket, and their links keep working.';

/** A description in a large Dialog keeps a reading measure of 65 characters. */
export const DescriptionKeepsMeasure: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open long description</Button>
      </DialogTrigger>
      <DialogContent
        size="lg"
        title="Move the export"
        description={longDescription}
      />
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Open long description',
      })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Move the export',
    });
    const description = part(dialog, 'dialog-description');
    const title = part(dialog, 'dialog-title');
    // The title's column is wider than 65 characters of description text.
    await expect(title.getBoundingClientRect().width).toBeGreaterThan(
      chWidth(description, 65) + 32
    );
    await expect(lineWidths(description).length).toBeGreaterThan(1);
    await expect(description.getBoundingClientRect().width).toBeLessThanOrEqual(
      chWidth(description, 65) + 0.5
    );

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** A run label dialog with two footer actions. */
function RunLabelDialog({
  trigger,
  size,
}: {
  trigger: string;
  size?: React.ComponentProps<typeof DialogContent>['size'];
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">{trigger}</Button>
      </DialogTrigger>
      <DialogContent
        size={size}
        title="Edit run label"
        description="The label shows in the run list."
      >
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Save label</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * At 200% text the close Button grows. Its glyph still centres on the title's
 * first line. Its shift stops where its focus ring meets the panel's padding
 * box, so the glyph sits 4px inside the 20px inset.
 */
export const CloseAtLargeText: Story = {
  parameters: { systemScope: false },
  render: () => (
    <SystemScope mode="dark" preferences={{ uiFontSize: 28 }}>
      <RunLabelDialog trigger="Open at large text" />
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open at large text' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Edit run label',
    });
    const close = within(dialog).getByRole('button', { name: 'Close' });
    // The Button grows to its line plus 16px: 56px at 200% text.
    await expect(close.getBoundingClientRect().width).toBe(56);
    const heading = within(dialog).getByRole('heading');
    const title = heading.getBoundingClientRect();
    const glyph = (
      close.querySelector('svg') as SVGElement
    ).getBoundingClientRect();
    // The shift stops at 16px: the 20px padding less the 2px ring and its 2px
    // offset. The Button's end is then 4px inside the panel, and its glyph
    // 4px + (56px - 16px) / 2 = 24px.
    await expect(closeGlyphInset(dialog)).toBeCloseTo(24, 1);
    const panel = visibleBox(dialog);
    await expectInside(hitArea(close), panel, 'hit area');
    await expectInside(
      grown(close.getBoundingClientRect(), ringReach(close)),
      panel,
      'ring'
    );
    await expect(middle(glyph)).toBeCloseTo(
      title.top + parseFloat(getComputedStyle(heading).lineHeight) / 2,
      1
    );

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * A field below the fold keeps its whole focus ring when Tab reaches it. When
 * code scrolls it to the nearest edge, the body's 20px scroll padding keeps it
 * clear of that edge.
 */
export const ScrollPaddingKeepsRing: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open run settings</Button>
      </DialogTrigger>
      <DialogContent
        title="Run settings"
        description="Change how run 4812 copies events."
      >
        <DialogBody>
          {Array.from({ length: 40 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              Step {i + 1}: copied a batch of customer events to the analytics
              bucket.
            </p>
          ))}
          <Input aria-label="Retry limit" defaultValue="3" />
          {Array.from({ length: 10 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              Retry {i + 1}: waits a minute longer than the one before.
            </p>
          ))}
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open run settings' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Run settings',
    });
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await waitFor(() => expect(close).toHaveFocus());
    await settled(dialog);
    const body = part(dialog, 'dialog-body');
    const field = within(dialog).getByRole('textbox', { name: 'Retry limit' });
    const visibleBottom = () =>
      body.getBoundingClientRect().top + body.clientHeight;
    await expect(body.scrollTop).toBe(0);
    await expect(field.getBoundingClientRect().top).toBeGreaterThan(
      visibleBottom()
    );

    // Tab reaches the field. The body scrolls, and the whole ring is in view.
    await userEvent.tab();
    await userEvent.tab();
    await expect(field).toHaveFocus();
    await expect(body.scrollTop).toBeGreaterThan(0);
    const style = getComputedStyle(field);
    await expect(style.outlineStyle).toBe('solid');
    const reach =
      parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
    const box = field.getBoundingClientRect();
    await expect(box.top - reach).toBeGreaterThanOrEqual(
      body.getBoundingClientRect().top
    );
    await expect(box.bottom + reach).toBeLessThanOrEqual(visibleBottom());

    // Scrolled to the nearest edge, the field stops 20px short of it.
    body.scrollTop = 0;
    field.scrollIntoView({ block: 'nearest' });
    await expect(
      visibleBottom() - field.getBoundingClientRect().bottom
    ).toBeCloseTo(20, 0);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** At a 390px viewport the panel keeps 16px clear on each side. */
export const FitsSideGutters: Story = {
  parameters: phoneViewport,
  globals: { viewport: { value: 'phone', isRotated: false } },
  render: () => <RunLabelDialog trigger="Open on a phone" />,
  play: async ({ canvasElement }) => {
    await expect(document.documentElement.clientWidth).toBe(390);
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open on a phone' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Edit run label',
    });
    const rect = dialog.getBoundingClientRect();
    await expect(rect.width).toBe(358);
    await expect(rect.left).toBe(16);
    await expect(390 - rect.right).toBe(16);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** A long body scrolls inside the panel, which stops 32px from each edge. */
export const HeightCap: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open run log</Button>
      </DialogTrigger>
      <DialogContent title="Run log" description="Every step of run 4812.">
        <DialogBody>
          {Array.from({ length: 40 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              Step {i + 1}: copied a batch of customer events to the analytics
              bucket.
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Close log</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open run log' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Run log',
    });
    await settled(dialog);
    const cap = window.innerHeight - 64;
    await expect(getComputedStyle(dialog).maxHeight).toBe(`${cap}px`);
    const rect = dialog.getBoundingClientRect();
    await expect(rect.height).toBeCloseTo(cap, 1);
    await expect(rect.top).toBeCloseTo(32, 1);
    await expect(window.innerHeight - rect.bottom).toBeCloseTo(32, 1);

    // The body scrolls. The header and footer stay whole inside the panel.
    const body = part(dialog, 'dialog-body');
    await expect(getComputedStyle(body).overflowY).toBe('auto');
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    const header = part(dialog, 'dialog-header').getBoundingClientRect();
    const footer = part(dialog, 'dialog-footer').getBoundingClientRect();
    await expect(header.top).toBeGreaterThanOrEqual(rect.top);
    await expect(footer.bottom).toBeLessThanOrEqual(rect.bottom);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * When the header and footer fit, only the body scrolls. The panel's scroll
 * area has nothing to scroll, so the header and footer stay put.
 */
export const HeaderAndFooterFixedWhenTheyFit: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open run history</Button>
      </DialogTrigger>
      <DialogContent
        title="Run history"
        description="Every run of the nightly export."
      >
        <DialogBody>
          {Array.from({ length: 60 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              Run {4812 - i}: copied the night&apos;s customer events.
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Close history</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open run history' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Run history',
    });
    await settled(dialog);
    const scroll = part(dialog, 'dialog-scroll');
    const body = part(dialog, 'dialog-body');
    await expect(scroll.scrollHeight).toBe(scroll.clientHeight);
    await expect(scroll.scrollWidth).toBe(scroll.clientWidth);
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);

    const header = part(dialog, 'dialog-header');
    const footer = part(dialog, 'dialog-footer');
    const headerTop = header.getBoundingClientRect().top;
    const footerBottom = footer.getBoundingClientRect().bottom;
    body.scrollTop = body.scrollHeight;
    await expect(body.scrollTop).toBeGreaterThan(0);
    scroll.scrollTop = scroll.scrollHeight;
    await expect(scroll.scrollTop, 'the scroll area cannot scroll').toBe(0);
    await expect(header.getBoundingClientRect().top).toBe(headerTop);
    await expect(footer.getBoundingClientRect().bottom).toBe(footerBottom);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const narrowTitle =
  'Edit the label of run 4812 in the nightly warehouse export';

/**
 * At a 320px viewport with 200% text, the header and footer leave the body no
 * room. The panel's scroll area then scrolls, so every footer action stays
 * reachable, by scrolling and by Tab, with its focus ring in view.
 */
export const NarrowLargeTextReachesFooter: Story = {
  parameters: { ...narrowViewport, systemScope: false },
  globals: { viewport: { value: 'narrow', isRotated: false } },
  render: () => (
    <SystemScope mode="dark" preferences={{ uiFontSize: 28 }}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary">Open narrow label</Button>
        </DialogTrigger>
        <DialogContent
          title={narrowTitle}
          description="The label shows in the run list for everyone on the project, and in every alert about this run."
        >
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary">Cancel</Button>
            </DialogClose>
            <Button>Save label</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    await expect(document.documentElement.clientWidth).toBe(320);
    await expect(document.documentElement.clientHeight).toBe(640);
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Open narrow label',
      })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: narrowTitle,
    });
    await settled(dialog);

    // The panel fits the viewport.
    await expectInside(
      dialog.getBoundingClientRect(),
      { left: 0, top: 0, right: 320, bottom: 640 },
      'panel'
    );

    // The header and footer overflow the panel, so its scroll area scrolls.
    // It rounds with the panel, so a scrollbar keeps the panel's corners.
    const scroll = part(dialog, 'dialog-scroll');
    await expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight);
    const innerRadius = `${parseFloat(token(dialog, '--nx-radius-overlay')) - 1}px`;
    for (const corner of [
      'borderTopLeftRadius',
      'borderTopRightRadius',
      'borderBottomRightRadius',
      'borderBottomLeftRadius',
    ] as const) {
      await expect(getComputedStyle(scroll)[corner], corner).toBe(innerRadius);
    }

    // Each footer action scrolls into view inside the panel, its whole ring
    // in view after the least scroll that shows it.
    const actions = [
      within(dialog).getByRole('button', { name: 'Cancel' }),
      within(dialog).getByRole('button', { name: 'Save label' }),
    ];
    for (const action of actions) {
      scroll.scrollTop = 0;
      action.scrollIntoView({ block: 'nearest' });
      await expectInside(
        grown(action.getBoundingClientRect(), ringReach(action)),
        visibleBox(scroll),
        `${action.textContent} ring in view`
      );
    }

    // Tab reaches each one from the close, its whole ring in view.
    scroll.scrollTop = 0;
    const close = within(dialog).getByRole('button', { name: 'Close' });
    close.focus();
    for (const action of actions) {
      await userEvent.tab();
      await expect(action).toHaveFocus();
      await expect(getComputedStyle(action).outlineStyle).toBe('solid');
      await expectInside(
        grown(action.getBoundingClientRect(), ringReach(action)),
        visibleBox(scroll),
        `${action.textContent} ring`
      );
    }

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** A focused field in the body keeps its whole focus ring. Nothing clips it. */
export const BodyKeepsFocusRings: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open destination</Button>
      </DialogTrigger>
      <DialogContent
        title="Destination"
        description="Pick the bucket that receives the events."
      >
        <DialogBody>
          <Input aria-label="Bucket" defaultValue="analytics-events" />
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open destination' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Destination',
    });
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await waitFor(() => expect(close).toHaveFocus());
    // The body fits, so Tab goes from the close straight to the field.
    await userEvent.tab();
    const field = within(dialog).getByRole('textbox', { name: 'Bucket' });
    await expect(field).toHaveFocus();
    await settled(dialog);

    const style = getComputedStyle(field);
    await expect(style.outlineStyle).toBe('solid');
    const reach =
      parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
    await expect(reach).toBeGreaterThan(0);
    const box = field.getBoundingClientRect();
    const body = part(dialog, 'dialog-body');
    const bodyRect = body.getBoundingClientRect();

    // The body and the panel's scroll area clip at their padding boxes, and
    // both hold the whole ring. The panel itself clips nothing.
    await expect(getComputedStyle(dialog).overflow).toBe('visible');
    await expectInside(
      grown(field.getBoundingClientRect(), reach),
      visibleBox(part(dialog, 'dialog-scroll')),
      'ring in the scroll area'
    );
    await expect(box.left - reach).toBeGreaterThanOrEqual(bodyRect.left);
    await expect(box.right + reach).toBeLessThanOrEqual(
      bodyRect.left + body.clientWidth
    );
    await expect(box.top - reach).toBeGreaterThanOrEqual(bodyRect.top);
    await expect(box.bottom + reach).toBeLessThanOrEqual(
      bodyRect.top + body.clientHeight
    );

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * With no footer the body ends the panel. Its inset focus ring rounds with the
 * panel's inner corner, so no corner of the ring pokes past the panel's edge.
 */
export const BodyRingFollowsPanelCorner: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open change log</Button>
      </DialogTrigger>
      <DialogContent title="Change log">
        <DialogBody>
          {Array.from({ length: 30 }, (_, i) => (
            <p key={i} className="nx:[margin:0]">
              {`Line ${i + 1}: the export moved to the analytics bucket.`}
            </p>
          ))}
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open change log' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Change log',
    });
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await waitFor(() => expect(close).toHaveFocus());
    await userEvent.tab();
    const body = part(dialog, 'dialog-body');
    await expect(body).toHaveFocus();
    await settled(dialog);

    const panel = getComputedStyle(dialog);
    const inner = `${parseFloat(panel.borderBottomLeftRadius) - parseFloat(panel.borderBottomWidth)}px`;
    const ring = getComputedStyle(body);
    await expect(ring.outlineStyle).toBe('solid');
    await expect(body.nextElementSibling).toBeNull();
    // The bottom corners meet the panel's; the top corners meet the header.
    await expect(ring.borderBottomLeftRadius).toBe(inner);
    await expect(ring.borderBottomRightRadius).toBe(inner);
    await expect(ring.borderTopLeftRadius).toBe('0px');
    await expect(ring.borderTopRightRadius).toBe('0px');

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * Below a 480px panel, footer actions stack at full width. Reading and Tab
 * order stay the source order.
 */
export const FooterStacksUnder480: Story = {
  render: () => (
    <div className="nx:flex nx:gap-4">
      <RunLabelDialog trigger="Open small dialog" size="sm" />
      <RunLabelDialog trigger="Open default dialog" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(document.body);

    // The small panel is 384px wide, so its footer stacks.
    await userEvent.click(
      canvas.getByRole('button', { name: 'Open small dialog' })
    );
    const small = await page.findByRole('dialog', { name: 'Edit run label' });
    const footer = part(small, 'dialog-footer');
    await expect(getComputedStyle(footer).flexDirection).toBe('column');
    const cancel = within(footer).getByRole('button', { name: 'Cancel' });
    const save = within(footer).getByRole('button', { name: 'Save label' });
    const width = footer.clientWidth - 40;
    await expect(cancel.getBoundingClientRect().width).toBeCloseTo(width, 1);
    await expect(save.getBoundingClientRect().width).toBeCloseTo(width, 1);
    await expect(cancel.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      save.getBoundingClientRect().top
    );
    cancel.focus();
    await userEvent.tab();
    await expect(save).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(small).not.toBeInTheDocument());

    // The default panel is 560px wide, so its actions share a row.
    await userEvent.click(
      canvas.getByRole('button', { name: 'Open default dialog' })
    );
    const wide = await page.findByRole('dialog', { name: 'Edit run label' });
    const row = part(wide, 'dialog-footer');
    await expect(getComputedStyle(row).flexDirection).toBe('row');
    const rowCancel = within(row).getByRole('button', { name: 'Cancel' });
    const rowSave = within(row).getByRole('button', { name: 'Save label' });
    await expect(rowSave.getBoundingClientRect().left).toBeGreaterThan(
      rowCancel.getBoundingClientRect().right
    );
    await expect(rowSave.getBoundingClientRect().width).toBeLessThan(
      row.clientWidth - 40
    );
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(wide).not.toBeInTheDocument());
  },
};

type PanelFrame = {
  duration: string;
  easing: string;
  opacity: string;
  transform: DOMMatrixReadOnly;
  scale: string;
};

/**
 * Runs `action` and resolves with the dialog panel's style at one end of its
 * motion: the first frame of an entry, the last of an exit. The listener lives
 * on the story's own portal element and is removed once the motion starts or
 * the action fails.
 */
async function panelFrame(
  portal: Element,
  edge: 'entry' | 'exit',
  action: () => Promise<unknown>
) {
  let stopListening = () => {};
  const captured = new Promise<PanelFrame>((resolve) => {
    function record(event: TransitionEvent) {
      const panel = event.target as HTMLElement;
      if (panel.getAttribute('role') !== 'dialog') return;
      if (event.propertyName !== 'opacity') return;
      const closing = panel.getAttribute('data-state') === 'closed';
      if (closing !== (edge === 'exit')) return;
      const transitions = panel
        .getAnimations()
        .filter((animation) => animation instanceof CSSTransition);
      for (const transition of transitions) {
        transition.pause();
        const end = transition.effect?.getComputedTiming().endTime ?? 0;
        transition.currentTime = edge === 'entry' ? 0 : Number(end);
      }
      const style = getComputedStyle(panel);
      resolve({
        duration: style.transitionDuration,
        easing: style.transitionTimingFunction,
        opacity: style.opacity,
        transform: new DOMMatrixReadOnly(style.transform),
        scale: style.scale,
      });
      for (const transition of transitions) {
        if (edge === 'entry') transition.play();
        else transition.finish();
      }
    }
    portal.addEventListener('transitionrun', record as EventListener);
    stopListening = () =>
      portal.removeEventListener('transitionrun', record as EventListener);
  });
  try {
    await action();
    return await captured;
  } finally {
    stopListening();
  }
}

/**
 * The panel fades in while rising at most 4px, and fades out while sinking as
 * far. The scrim fades over the same 160ms. Nothing scales.
 */
export const EntersWithShortTranslate: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open moving dialog</Button>
      </DialogTrigger>
      <DialogContent
        title="Moving dialog"
        description="The panel fades and moves a few pixels."
      />
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const portal = document.querySelector('[data-nx-portal]') as Element;
    await expect(portal).not.toBeNull();
    const opening = await panelFrame(portal, 'entry', () =>
      userEvent.click(
        within(canvasElement).getByRole('button', {
          name: 'Open moving dialog',
        })
      )
    );
    await expect(opening.duration).toBe('0.16s');
    await expect(opening.easing).toBe('cubic-bezier(0.2, 0, 0, 1)');
    await expect(opening.opacity).toBe('0');
    await expect(opening.transform.m41).toBe(0);
    await expect(opening.transform.m42).toBeGreaterThan(0);
    await expect(opening.transform.m42).toBeLessThanOrEqual(4);
    await expect(opening.transform.a).toBe(1);
    await expect(opening.transform.d).toBe(1);
    await expect(opening.scale).toBe('none');

    const dialog = await within(document.body).findByRole('dialog');
    const overlay = dialog.parentElement?.querySelector(
      '[data-slot="dialog-overlay"]'
    ) as Element;
    const scrim = getComputedStyle(overlay);
    await expect(scrim.transitionProperty).toBe('opacity');
    await expect(scrim.transitionDuration).toBe('0.16s');
    await expect(scrim.transitionTimingFunction).toBe(
      'cubic-bezier(0.2, 0, 0, 1)'
    );

    // Closed once fully open, the exit runs its whole 160ms.
    await settled(dialog);
    const closing = await panelFrame(portal, 'exit', () =>
      userEvent.keyboard('{Escape}')
    );
    await expect(closing.duration).toBe('0.16s');
    await expect(closing.easing).toBe('cubic-bezier(0.2, 0, 0, 1)');
    await expect(closing.opacity).toBe('0');
    await expect(closing.transform.m42).toBeGreaterThan(0);
    await expect(closing.transform.m42).toBeLessThanOrEqual(4);
    await expect(closing.scale).toBe('none');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

// ============================================
// NESTED OVERLAY STACKING
// ============================================

const zIndexOf = (element: Element) => Number(getComputedStyle(element).zIndex);

/**
 * Two fixed layers in the same portal element stack by z-index, then by
 * document order when the z-index ties.
 */
function stacksAbove(upper: Element, lower: Element) {
  if (zIndexOf(upper) !== zIndexOf(lower)) {
    return zIndexOf(upper) > zIndexOf(lower);
  }
  return Boolean(
    lower.compareDocumentPosition(upper) & Node.DOCUMENT_POSITION_FOLLOWING
  );
}

/**
 * A second overlay opened from inside a Dialog stacks above it, and Escape
 * closes the top layer first.
 */
export const NestedOverlayStacking: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open pipeline settings</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pipeline settings</DialogTitle>
          <DialogDescription>
            Schedule, retries and the signing key.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Rotate key</Button>
            </DialogTrigger>
            <DialogContent
              size="sm"
              title="Rotate signing key"
              description="Runs signed with the old key still verify for a day."
            />
          </Dialog>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const body = within(document.body);
    const outerTrigger = within(canvasElement).getByRole('button', {
      name: 'Open pipeline settings',
    });

    await userEvent.click(outerTrigger);
    const outer = await body.findByRole('dialog', {
      name: 'Pipeline settings',
    });
    await expect(outer).toHaveAttribute('data-slot', 'dialog-content');

    const innerTrigger = within(outer).getByRole('button', {
      name: 'Rotate key',
    });
    await userEvent.click(innerTrigger);
    const inner = await body.findByRole('dialog', {
      name: 'Rotate signing key',
    });
    const overlays = document.querySelectorAll('[data-slot="dialog-overlay"]');
    await expect(overlays).toHaveLength(2);
    const innerOverlay = overlays[1] as Element;

    await expect(inner.parentElement).toBe(outer.parentElement);
    await expect(stacksAbove(innerOverlay, outer)).toBe(true);
    await expect(stacksAbove(inner, innerOverlay)).toBe(true);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(inner).not.toBeInTheDocument());
    await expect(outer).toBeInTheDocument();
    await waitFor(() => expect(innerTrigger).toHaveFocus());

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(outer).not.toBeInTheDocument());
    await waitFor(() => expect(outerTrigger).toHaveFocus());
  },
};

/**
 * A dialog opened above another dims the one below with a scrim-colored layer
 * over its panel. The page keeps one scrim: the upper dialog draws none.
 */
export const NestedDialogDimsParent: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open signing keys</Button>
      </DialogTrigger>
      <DialogContent
        title="Signing keys"
        description="Rotate a key to sign new events with a fresh secret."
      >
        <DialogBody>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary" size="sm">
                Rotate key
              </Button>
            </DialogTrigger>
            <DialogContent
              size="sm"
              title="Rotate key"
              description="Existing events keep their signature."
            />
          </Dialog>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const page = within(document.body);
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open signing keys' })
    );
    const parent = await page.findByRole('dialog', { name: 'Signing keys' });
    const parentScrim = parent.parentElement?.querySelector(
      '[data-slot="dialog-overlay"]'
    ) as Element;
    const dim = getComputedStyle(parent, '::after');
    await expect(dim.opacity).toBe('0');
    await expect(dim.pointerEvents).toBe('none');
    // The panel is not a scroll container, so the dim covers its border, and
    // a scrolling panel could not carry the dim away.
    await expect(getComputedStyle(parent).overflow).toBe('visible');
    await expect(dim.top).toBe('-1px');
    await expect(dim.left).toBe('-1px');
    await expect(dim.transitionDuration).toBe('0.16s');
    await expect(dim.borderRadius).toBe('8px');
    await expect(dim.backgroundColor).toBe(
      getComputedStyle(parentScrim).backgroundColor
    );

    await userEvent.click(
      within(parent).getByRole('button', { name: 'Rotate key' })
    );
    const child = await page.findByRole('dialog', { name: 'Rotate key' });
    await waitFor(() => expect(dim.opacity).toBe('1'));
    await expect(getComputedStyle(child, '::after').opacity).toBe('0');
    const scrims = document.querySelectorAll('[data-slot="dialog-overlay"]');
    await expect(scrims).toHaveLength(2);
    await expect(getComputedStyle(parentScrim).backgroundColor).not.toBe(
      transparent
    );
    await expect(getComputedStyle(scrims[1] as Element).backgroundColor).toBe(
      transparent
    );

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(child).not.toBeInTheDocument());
    await waitFor(() => expect(dim.opacity).toBe('0'));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(parent).not.toBeInTheDocument());
  },
};

/** The animation a closing panel and a closing scrim run while they fade. */
const exits = new Set(['nx-hold']);

/**
 * Pauses each layer in `portal` as its exit starts, so closing layers stay
 * mounted. `layers` lists the held layers. `release` lets them finish. The
 * listener lives on the story's own portal element, so it ends with the story.
 */
function holdExits(portal: Element) {
  const layers: Element[] = [];
  function hold(event: AnimationEvent) {
    if (!exits.has(event.animationName)) return;
    const layer = event.target as Element;
    for (const animation of layer.getAnimations()) animation.pause();
    layers.push(layer);
  }
  portal.addEventListener('animationstart', hold as EventListener);
  return {
    layers,
    release() {
      portal.removeEventListener('animationstart', hold as EventListener);
      for (const layer of layers) {
        for (const animation of layer.getAnimations()) animation.play();
      }
    },
  };
}

/** A panel's dim opacity once its running transition reaches its target. */
function settledDim(panel: Element) {
  for (const animation of panel.getAnimations({ subtree: true })) {
    const effect = animation.effect as KeyframeEffect | null;
    if (effect?.pseudoElement === '::after') animation.finish();
  }
  return getComputedStyle(panel, '::after').opacity;
}

function DialogHandoff() {
  const [choosing, setChoosing] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);

  function continueToConfirm() {
    setChoosing(false);
    setConfirming(true);
  }

  return (
    <>
      <Button variant="secondary" onClick={() => setChoosing(true)}>
        Rotate signing key
      </Button>
      <Dialog open={choosing} onOpenChange={setChoosing}>
        <DialogContent
          title="Choose a key"
          description="Pick the signing key to rotate."
        >
          <DialogFooter>
            <Button onClick={continueToConfirm}>Continue</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent
          title="Confirm rotation"
          description="Existing events keep their signature."
        />
      </Dialog>
    </>
  );
}

/**
 * A dialog that closes as the next one opens keeps the page's scrim. The new
 * modal hides the closing panel, which neither dims nor clears the new scrim.
 */
export const DialogHandoffKeepsScrim: Story = {
  render: () => <DialogHandoff />,
  play: async ({ canvasElement }) => {
    const page = within(document.body);
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Rotate signing key' })
    );
    const first = await page.findByRole('dialog', { name: 'Choose a key' });

    const held = holdExits(first.parentElement as Element);
    await userEvent.click(
      within(first).getByRole('button', { name: 'Continue' })
    );
    await waitFor(() => expect(held.layers).toContain(first));
    const next = await page.findByRole('dialog', { name: 'Confirm rotation' });
    // The first panel is still mounted, closing, and hidden by the new modal.
    await expect(first).toHaveAttribute('data-state', 'closed');
    await waitFor(() => expect(first).toHaveAttribute('aria-hidden', 'true'));

    const scrim = next.previousElementSibling as Element;
    await expect(scrim).toHaveAttribute('data-slot', 'dialog-overlay');
    await expect(getComputedStyle(scrim).backgroundColor).not.toBe(transparent);
    await expect(settledDim(first)).toBe('0');

    held.release();
    await waitFor(() => expect(first).not.toBeInTheDocument());
    await expect(getComputedStyle(scrim).backgroundColor).not.toBe(transparent);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(next).not.toBeInTheDocument());
  },
};

function DiscardChanges() {
  const [editing, setEditing] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);

  function discard() {
    setConfirming(false);
    setEditing(false);
  }

  return (
    <Dialog open={editing} onOpenChange={setEditing}>
      <DialogTrigger asChild>
        <Button variant="secondary">Edit webhook</Button>
      </DialogTrigger>
      <DialogContent
        title="Edit webhook"
        description="Events are sent to this endpoint as they happen."
      >
        <DialogFooter>
          <Dialog open={confirming} onOpenChange={setConfirming}>
            <DialogTrigger asChild>
              <Button variant="secondary">Cancel</Button>
            </DialogTrigger>
            <DialogContent
              size="sm"
              title="Discard changes?"
              description="Your edits to this webhook will be lost."
            >
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="secondary">Keep editing</Button>
                </DialogClose>
                <Button variant="destructive" onClick={discard}>
                  Discard
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * One action that closes a nested dialog and its parent fades the stack as
 * one: the parent keeps its dim and the page keeps one scrim.
 */
export const NestedStackClosesTogether: Story = {
  render: () => <DiscardChanges />,
  play: async ({ canvasElement }) => {
    const page = within(document.body);
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Edit webhook' })
    );
    const parent = await page.findByRole('dialog', { name: 'Edit webhook' });
    await userEvent.click(
      within(parent).getByRole('button', { name: 'Cancel' })
    );
    const child = await page.findByRole('dialog', { name: 'Discard changes?' });
    await waitFor(() => expect(settledDim(parent)).toBe('1'));
    const childScrim = child.previousElementSibling as Element;
    await expect(childScrim).toHaveAttribute('data-slot', 'dialog-overlay');

    const held = holdExits(parent.parentElement as Element);
    await userEvent.click(
      within(child).getByRole('button', { name: 'Discard' })
    );
    // Both scrims and both panels are mounted, closing.
    await waitFor(() => expect(held.layers).toHaveLength(4));
    await expect(parent).toHaveAttribute('data-state', 'closed');
    await expect(parent).toHaveAttribute('aria-hidden', 'true');
    await expect(child).toHaveAttribute('data-state', 'closed');
    await expect(getComputedStyle(childScrim).backgroundColor).toBe(
      transparent
    );
    await expect(settledDim(parent)).toBe('1');

    held.release();
    await waitFor(() => expect(parent).not.toBeInTheDocument());
    await expect(child).not.toBeInTheDocument();
  },
};

// ============================================
// ALL VARIANTS GRID
// ============================================

export const AllVariants: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-8">
      <div>
        <h3 className="nx:[margin:0_0_16px]">Triggers</h3>
        <div className="nx:flex nx:gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Run now</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Run the nightly export now</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Edit schedule</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit schedule</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost">View owner</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Pipeline owner</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div>
        <h3 className="nx:[margin:0_0_16px]">Footer actions</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Delete pipeline</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete the nightly export?</DialogTitle>
              <DialogDescription>
                Its runs stop, and its run history is deleted.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button variant="destructive">Delete</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div>
        <h3 className="nx:[margin:0_0_16px]">No close button</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Export runs</Button>
          </DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Export started</DialogTitle>
              <DialogDescription>
                The export runs in the background. Its file appears in the run
                list.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Done</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  ),
};

// ============================================
// BEHAVIOR
// ============================================

// The dialog renders into the scope's portal on document.body, outside the canvas.
const page = within(document.body);

async function openDialog(canvasElement: HTMLElement) {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Rename pipeline' })
  );
  return page.findByRole('dialog', { name: 'Rename pipeline' });
}

async function expectClosed() {
  await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
}

function RenamePipelineDialog(
  props: React.ComponentProps<typeof DialogContent>
) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Rename pipeline</Button>
      </DialogTrigger>
      <DialogContent {...props}>
        <DialogHeader>
          <DialogTitle>Rename pipeline</DialogTitle>
          <DialogDescription>
            The new name shows on every run.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export const OverlayClick: Story = {
  render: () => <RenamePipelineDialog />,
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement);
    const overlay = document.querySelector<HTMLElement>(
      '[data-slot="dialog-overlay"]'
    );

    await userEvent.click(overlay!);
    await expectClosed();
  },
};

export const FocusTrapAndReturn: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Review connection</Button>
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader meta="v14">
          <DialogTitle>Review connection</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            Check the destination before continuing.
          </DialogDescription>
          <label htmlFor="dialog-review-destination">Destination</label>
          <Input
            id="dialog-review-destination"
            defaultValue="warehouse.events"
          />
        </DialogBody>
        <DialogFooter meta="1 connection">
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Review connection',
    });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Review connection',
    });
    await expect(dialog).toHaveAccessibleDescription(
      'Check the destination before continuing.'
    );
    const close = within(dialog).getByRole('button', { name: 'Close' });
    const done = within(dialog).getByRole('button', { name: 'Done' });
    await waitFor(() => expect(close).toHaveFocus());
    await userEvent.tab({ shift: true });
    await expect(done).toHaveFocus();
    await userEvent.tab();
    await expect(close).toHaveFocus();
    // The body fits, so it adds no stop before the field.
    await userEvent.tab();
    await expect(within(dialog).getByRole('textbox')).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const ComposedSlotsAndNativeProps: Story = {
  render: function ComposedSlots() {
    const ref = React.useRef<HTMLDivElement>(null);
    const [reported, setReported] = React.useState(false);
    return (
      <>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Inspect composition</Button>
          </DialogTrigger>
          <DialogContent
            ref={ref}
            size="lg"
            title="Ignored fallback"
            body="Ignored body"
            onOpenAutoFocus={() =>
              setReported(ref.current?.dataset.size === 'lg')
            }
          >
            <>
              <DialogHeader>
                <DialogTitle>Composed title</DialogTitle>
                <DialogDescription>Composed description</DialogDescription>
              </DialogHeader>
              <DialogBody>Composed body</DialogBody>
            </>
          </DialogContent>
        </Dialog>
        <output>{reported ? 'Ref forwarded' : 'Waiting'}</output>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Inspect composition' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Composed title',
    });
    await expect(dialog).toHaveAccessibleDescription('Composed description');
    await expect(dialog).not.toHaveTextContent('Ignored');
    await expect(
      dialog.querySelectorAll('[data-slot="dialog-header"]')
    ).toHaveLength(1);
    await expect(
      dialog.querySelectorAll('[data-slot="dialog-body"]')
    ).toHaveLength(1);
    await expect(
      within(canvasElement).getByText('Ref forwarded')
    ).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

export const HeaderlessClose: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open run notes</Button>
      </DialogTrigger>
      <DialogContent aria-label="Run notes" aria-describedby={undefined}>
        <DialogBody>
          <DialogTitle>Run notes</DialogTitle>The nightly export finished
          without warnings.
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open run notes' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Run notes',
    });
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await expect(part(dialog, 'dialog-header')).toContainElement(close);
    // Alone in the header, the close action still sits at the end.
    await expect(closeGlyphInset(dialog)).toBeCloseTo(20, 1);
    await userEvent.click(close);
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

export const RepeatedLifetime: Story = {
  ...FocusTrapAndReturn,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Review connection',
    });
    const hosts = document.querySelectorAll('[data-nx-portal]').length;
    for (let cycle = 0; cycle < 3; cycle++) {
      await userEvent.click(trigger);
      const dialog = await within(document.body).findByRole('dialog');
      await userEvent.click(
        within(dialog).getByRole('button', { name: 'Close' })
      );
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
      await waitFor(() => expect(trigger).toHaveFocus());
      await expect(
        document.querySelector('[data-slot="dialog-overlay"]')
      ).toBeNull();
      await expect(document.body).not.toHaveAttribute('data-scroll-locked');
      await expect(document.querySelectorAll('[data-nx-portal]')).toHaveLength(
        hosts
      );
    }
  },
};

export const RightToLeft: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent
        dir="rtl"
        title="Review connection"
        description="Check the destination before continuing."
      >
        <DialogFooter meta="1 connection">
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Review connection',
    });
    const footer = part(dialog, 'dialog-footer');
    const meta = within(footer).getByText('1 connection');
    const done = within(footer).getByRole('button', { name: 'Done' });

    // Right to left: the close glyph takes the end (left) inset, the meta the
    // start (right) inset.
    await expect(closeGlyphInset(dialog)).toBeCloseTo(20, 1);
    await expect(meta.offsetLeft + meta.offsetWidth).toBe(
      footer.offsetLeft + footer.offsetWidth - 20
    );
    await expect(done.offsetLeft).toBe(footer.offsetLeft + 20);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

async function expectWidth(
  canvasElement: HTMLElement,
  trigger: string,
  width: string
) {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: trigger })
  );
  const dialog = await within(document.body).findByRole('dialog');
  await expect(getComputedStyle(dialog).width).toBe(width);
  await userEvent.keyboard('{Escape}');
  await waitFor(() => expect(dialog).not.toBeInTheDocument());
}

export const Small: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open small dialog</Button>
      </DialogTrigger>
      <DialogContent
        size="sm"
        title="Connection details"
        description="A 384px panel."
        body="warehouse.events"
      />
    </Dialog>
  ),
  play: ({ canvasElement }) =>
    expectWidth(canvasElement, 'Open small dialog', '384px'),
};

export const Large: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open large dialog</Button>
      </DialogTrigger>
      <DialogContent
        size="lg"
        title="Connection details"
        description="A 720px panel."
        body="warehouse.events"
      />
    </Dialog>
  ),
  play: ({ canvasElement }) =>
    expectWidth(canvasElement, 'Open large dialog', '720px'),
};

async function expectOpenDialogAccessible() {
  const dialog = await within(document.body).findByRole('dialog', {
    name: 'Connection details',
  });
  await expect(dialog).toHaveAccessibleDescription(
    'Review the destination before continuing.'
  );
  await expect(within(dialog).getByRole('textbox')).toHaveAccessibleName(
    'Destination'
  );
  return dialog;
}

// Keep the panel open and include the portal in the styled axe check.
export const OpenAccessibility: Story = {
  parameters: { a11y: { context: 'body' } },
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader meta="v14">
          <DialogTitle>Connection details</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            Review the destination before continuing.
          </DialogDescription>
          <label htmlFor="open-dialog-destination">Destination</label>
          <Input id="open-dialog-destination" defaultValue="warehouse.events" />
        </DialogBody>
        <DialogFooter meta="1 connection">
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    await expectOpenDialogAccessible();
  },
};

export const DarkOpenAccessibility: Story = {
  ...OpenAccessibility,
  globals: { mode: 'dark' },
  play: async ({ canvasElement }) => {
    const dialog = await expectOpenDialogAccessible();
    const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
    await expect(scope).toHaveClass('dark');
    await expect(dialog.closest('[data-nx-portal]')).toHaveClass('dark');
    // The scope's value comes from the tokens' dark block.
    await expect(token(dialog, '--nx-color-background')).toBe(
      token(scope, '--nx-color-background')
    );
    await expect(darkBackground).toBeDefined();
    await expect(token(dialog, '--nx-color-background')).toBe(darkBackground);
    // The panel's dim layer reads the dark scrim too.
    const overlay = dialog.parentElement?.querySelector(
      '[data-slot="dialog-overlay"]'
    ) as Element;
    const dim = getComputedStyle(dialog, '::after');
    await expect(darkOverlay).toBeDefined();
    await expect(dim.getPropertyValue('--nx-color-overlay').trim()).toBe(
      darkOverlay
    );
    await expect(dim.backgroundColor).toBe(
      getComputedStyle(overlay).backgroundColor
    );
  },
};

// A Dialog that refuses to close must keep focus when its scrim is pressed.
// The press lands on the scrim, outside the focus trap, so it needs a real one.
export const ScrimPressKeepsFocus: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent
        title="Unsaved changes"
        onInteractOutside={(event) => event.preventDefault()}
      >
        <DialogBody>
          <Input aria-label="Run label" defaultValue="Nightly export" />
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Unsaved changes',
    });
    const field = within(dialog).getByRole('textbox', { name: 'Run label' });
    field.focus();
    await expect(field).toHaveFocus();

    const scrim = document.querySelector(
      '[data-slot="dialog-overlay"]'
    ) as HTMLElement;
    await pointerClick(scrim, { x: 4, y: 4 });
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await expect(field).toHaveFocus();
  },
};
