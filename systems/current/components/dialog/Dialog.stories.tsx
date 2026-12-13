/// <reference types="vite/client" />
import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import {
  afterFocusFixup,
  atViewportWidth,
  box,
  expectBalanced,
  expectOnFirstLine,
  holdExit,
  holdExits,
  overlaps,
  realInput,
  scopeColor,
  settled,
  textLines,
  token,
} from '../../.storybook/story-support.ts';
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
          'Dialog opens a modal for a task that interrupts the page. The user can dismiss it without making a choice, and dismissing never submits.',
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

// Storybook reads tags from the story file itself, so this list stays local.
// Stories with it run only in the test runner, which drives the real browser.
const testOnlyTags = ['!dev', '!autodocs'];

/** A color as the generated tokens' dark block writes it. */
const darkToken = (name: string) =>
  new RegExp(`\\[data-nx-scope\\]\\.dark \\{[^}]*${name}: ([^;]+);`).exec(
    tokensCss
  )?.[1];
const darkBackground = darkToken('--nx-color-background');
const darkOverlay = darkToken('--nx-color-overlay');
const darkBorder = darkToken('--nx-color-border-default');

const transparent = 'rgba(0, 0, 0, 0)';

/** The overlay shadow from the element's scope, as the browser computes it. */
function scopeShadow(element: Element) {
  const scope = element.closest('[data-nx-scope]') as HTMLElement;
  const probe = document.createElement('span');
  probe.style.boxShadow = token(scope, '--nx-shadow-overlay');
  scope.append(probe);
  const shadow = getComputedStyle(probe).boxShadow;
  probe.remove();
  return shadow;
}

/** The dialog's named part. */
function part(dialog: HTMLElement, slot: string) {
  const element = dialog.querySelector<HTMLElement>(`[data-slot="${slot}"]`);
  if (!element) throw new Error(`No ${slot} in the dialog`);
  return element;
}

/** The close glyph's distance from the panel's inner end edge. */
function closeGlyphInset(dialog: HTMLElement) {
  const close = within(dialog).getByRole('button', { name: 'Close' });
  const glyph = box(close.querySelector('svg') as SVGElement);
  const panel = box(dialog);
  if (getComputedStyle(dialog).direction === 'rtl') {
    return glyph.left - (panel.left + dialog.clientLeft);
  }
  return panel.right - dialog.clientLeft - glyph.right;
}

type Edges = { left: number; top: number; right: number; bottom: number };

/** A box grown by `by` on every side, as a focus outline grows a control. */
const grown = (rect: Edges, by: number): Edges => ({
  left: rect.left - by,
  top: rect.top - by,
  right: rect.right + by,
  bottom: rect.bottom + by,
});

/** How far a focus outline reaches past its control: its width plus offset. */
const outlineReach = (element: Element) =>
  parseFloat(token(element, '--nx-borderwidth-focus')) +
  parseFloat(token(element, '--nx-focus-offset'));

/** The part of an element's box that shows, inside its border and scrollbars. */
function visibleBox(element: HTMLElement): Edges {
  const rect = box(element);
  const left = rect.left + element.clientLeft;
  const top = rect.top + element.clientTop;
  return {
    left,
    top,
    right: left + element.clientWidth,
    bottom: top + element.clientHeight,
  };
}

async function expectInside(inner: Edges, outer: Edges, label: string) {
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

/**
 * Expects `rect` where the panel's scroll area shows it: inside its visible
 * box, with each corner inside the area's rounded corners, which clip too.
 */
async function expectInScrollArea(
  rect: Edges,
  scroll: HTMLElement,
  label: string
) {
  const area = visibleBox(scroll);
  await expectInside(rect, area, label);
  const radius = parseFloat(getComputedStyle(scroll).borderTopLeftRadius);
  for (const x of [rect.left, rect.right]) {
    for (const y of [rect.top, rect.bottom]) {
      const centerX = Math.min(
        Math.max(x, area.left + radius),
        area.right - radius
      );
      const centerY = Math.min(
        Math.max(y, area.top + radius),
        area.bottom - radius
      );
      await expect(
        Math.hypot(x - centerX, y - centerY),
        `${label} corner at ${x.toFixed(1)}, ${y.toFixed(1)}`
      ).toBeLessThanOrEqual(radius + 0.01);
    }
  }
}

/** A control's hit area, the `hit-area` layer centered on the control. */
function hitArea(control: HTMLElement): Edges {
  const rect = box(control);
  const area = getComputedStyle(control, '::after');
  const halfWidth = parseFloat(area.width) / 2;
  const halfHeight = parseFloat(area.height) / 2;
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  return {
    left: x - halfWidth,
    top: y - halfHeight,
    right: x + halfWidth,
    bottom: y + halfHeight,
  };
}

export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog title</DialogTitle>
          <DialogDescription>
            This is a basic dialog with a title and description.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="nx:[margin:0]">
            Dialog content goes here. You can add any content you need.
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
        story: 'Add a DialogDescription and a short form to edit a profile.',
      },
    },
  },
  render: function WithDescriptionStory() {
    const nameId = React.useId();
    const usernameId = React.useId();

    return (
      <Dialog>
        <DialogTrigger asChild>
          <Button>Edit profile</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <div className="nx:grid nx:gap-2">
              <label htmlFor={nameId}>Name</label>
              <Input id={nameId} defaultValue="John Doe" />
            </div>
            <div className="nx:grid nx:gap-2">
              <label htmlFor={usernameId}>Username</label>
              <Input id={usernameId} defaultValue="@johndoe" />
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
      name: 'Open dialog',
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
        <Button variant="secondary">Open dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>No close button</DialogTitle>
          <DialogDescription>
            This dialog has no close button in the header. Use the buttons below
            to close.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Confirm</Button>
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
        <Button variant="secondary">Terms & Conditions</Button>
      </DialogTrigger>
      <DialogContent className="nx:[max-height:300px]">
        <DialogHeader>
          <DialogTitle>Terms of Service</DialogTitle>
          <DialogDescription>
            Please read the following terms carefully.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          {Array.from({ length: 10 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Decline</Button>
          </DialogClose>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Terms & Conditions' })
    );
    const dialog = await settled(
      await within(document.body).findByRole('dialog', {
        name: 'Terms of Service',
      })
    );
    const header = part(dialog, 'dialog-header');
    const body = part(dialog, 'dialog-body');
    const footer = part(dialog, 'dialog-footer');

    // A body that scrolls is a tab stop, so keyboard users can scroll it. Its
    // focus outline is drawn inside its edge.
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await waitFor(() => expect(close).toHaveFocus());
    await userEvent.tab();
    await expect(body).toHaveFocus();
    await expect(body).toHaveAttribute('tabindex', '0');
    await expect(getComputedStyle(body).outlineStyle).toBe('solid');
    await expect(getComputedStyle(body).outlineWidth).toBe('2px');
    await expect(getComputedStyle(body).outlineOffset).toBe('-2px');
    await expect(getComputedStyle(body).outlineColor).toBe(
      scopeColor(body, 'focus-default')
    );
    // The body, and so its outline, sits inside the panel's scroll area,
    // which has nothing to scroll while the header and footer fit.
    const scroll = part(dialog, 'dialog-scroll');
    await expectInScrollArea(box(body), scroll, 'body');
    await expect(scroll.scrollHeight).toBe(scroll.clientHeight);

    // Only the body scrolls. The header and footer keep their place in the panel.
    await expect(box(dialog).height).toBeLessThanOrEqual(300);
    await expect(getComputedStyle(body).overflowY).toBe('auto');
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    const headerTop = box(header).top;
    const footerBottom = box(footer).bottom;
    body.scrollTop = body.scrollHeight;
    await expect(body.scrollTop).toBeGreaterThan(0);
    await expect(box(header).top).toBe(headerTop);
    await expect(box(footer).bottom).toBe(footerBottom);
    await expect(footerBottom).toBeLessThanOrEqual(box(dialog).bottom);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

export const ViewportBoundContent: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open viewport-bound dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Viewport bounded dialog</DialogTitle>
          <DialogDescription>
            Long modal content stays within the stable visible viewport.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          {Array.from({ length: 16 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              A representative row of dialog content that makes the modal tall
              enough to exercise its viewport max-height contract.
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Close viewport-bound dialog</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Manual check: on a narrow viewport, long DialogBody content scrolls while the close button stays pinned.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Open viewport-bound dialog' })
    );

    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Viewport bounded dialog',
    });

    // The panel is capped at calc(100svh - 64px); the body owns the scroll.
    await expect(getComputedStyle(dialog).maxHeight).toBe(
      `${window.innerHeight - 64}px`
    );
    // 16px clear on each side below the width cap.
    await expect(getComputedStyle(dialog).width).toBe(
      `${Math.min(560, document.documentElement.clientWidth - 32)}px`
    );
    const body = dialog.querySelector('[data-slot="dialog-body"]');
    const closeButton = within(dialog).getByRole('button', { name: 'Close' });
    await expect(body).toHaveAttribute('tabindex', '0');
    expect(body).not.toContainElement(closeButton);

    await userEvent.click(
      within(dialog).getByRole('button', {
        name: 'Close viewport-bound dialog',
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
        title="Invite a classmate"
        description="Invite a classmate to study this course with you."
        body={
          <p className="nx:[margin:0]">
            The invitation expires in seven days, and you can take it back from
            the course page.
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
      name: 'Invite a classmate',
    });
    await expect(dialog).toHaveAttribute('data-variant', 'default');
    await expect(dialog).toHaveAttribute('data-orientation', 'horizontal');

    const header = part(dialog, 'dialog-header');
    await expect(header).toHaveAttribute('data-variant', 'default');
    await expect(part(dialog, 'dialog-title')).toHaveTextContent(
      'Invite a classmate'
    );
    await expect(part(dialog, 'dialog-description')).toHaveTextContent(
      'Invite a classmate to study this course'
    );
    const body = part(dialog, 'dialog-body');

    // A description in the header takes a row under the title. The header's
    // 24px and the body's 24px separate it from the body's text.
    const title = box(within(header).getByRole('heading'));
    const description = box(part(dialog, 'dialog-description'));
    const bodyText = box(within(body).getByText(/^The invitation expires/));
    await expect(description.top).toBeGreaterThanOrEqual(title.bottom);
    await expect(description.left).toBe(title.left);
    await expect(box(header).bottom - description.bottom).toBe(24);
    await expect(bodyText.top - box(header).bottom).toBe(24);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

export const OpenCloseInteraction: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Interaction test</DialogTitle>
          <DialogDescription>
            Testing open and close behavior.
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

    const trigger = canvas.getByRole('button', { name: 'Open dialog' });
    await expect(trigger).toBeInTheDocument();

    await userEvent.click(trigger);

    // The content renders in the scope's portal, outside the canvas.
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toHaveAttribute('data-slot', 'dialog-content');

    const title = within(dialog).getByText('Interaction test');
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
        <Button variant="secondary">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Keyboard test</DialogTitle>
          <DialogDescription>Testing keyboard interactions.</DialogDescription>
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

    const trigger = canvas.getByRole('button', { name: 'Open dialog' });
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

export const WithDataAttributes: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Data attributes</DialogTitle>
          <DialogDescription>Testing data-slot attributes.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="nx:[margin:0]">Content here</p>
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

    const trigger = canvas.getByRole('button', { name: 'Open dialog' });
    await userEvent.click(trigger);

    await within(document.body).findByRole('dialog');

    const slots = [
      'dialog-overlay',
      'dialog-content',
      'dialog-header',
      'dialog-title',
      'dialog-description',
      'dialog-footer',
      'dialog-close-button',
      'dialog-body',
    ];
    await waitFor(() => {
      for (const slot of slots) {
        expect(
          document.querySelector(`[data-slot="${slot}"]`),
          slot
        ).toBeInTheDocument();
      }
    });

    const content = document.querySelector(
      '[data-slot="dialog-content"]'
    ) as HTMLElement;
    await expect(content).toHaveAttribute('data-variant', 'default');
    await expect(content).toHaveAttribute('data-orientation', 'horizontal');
    await expect(content).toHaveAttribute('data-size', 'default');
    await expect(getComputedStyle(content).width).toBe(
      `${Math.min(560, document.documentElement.clientWidth - 32)}px`
    );

    await expect(
      document.querySelector('[data-slot="dialog-header"]')
    ).toContainElement(
      document.querySelector('[data-slot="dialog-close-button"]')
    );
    // One short paragraph does not scroll, so the body is no tab stop.
    await expect(
      document.querySelector('[data-slot="dialog-body"]')
    ).not.toHaveAttribute('tabindex');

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
        <Button variant="secondary">Open focus dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Close button focus</DialogTitle>
          <DialogDescription>
            The close button keeps the canonical focus outline.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Open focus dialog' })
    );

    const dialog = await within(document.body).findByRole('dialog');
    const closeButton = within(dialog).getByRole('button', { name: 'Close' });

    await waitFor(() => expect(closeButton).toHaveFocus());
    await expect(closeButton).toHaveAccessibleName('Close');
    await expect(
      dialog.querySelector('[data-slot="dialog-header"]')
    ).toContainElement(closeButton);

    // Its outline and hit area stay inside the panel's scroll area, whose
    // edges and rounded corners clip what it holds.
    const scroll = part(dialog, 'dialog-scroll');
    await expectInScrollArea(
      grown(box(closeButton), outlineReach(closeButton)),
      scroll,
      'outline'
    );
    await expectInScrollArea(hitArea(closeButton), scroll, 'hit area');

    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

/** The panel and its parts: header with the close action, body and footer. */
export const PanelGeometry: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open learning goal</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader meta="Week 3">
          <DialogTitle>Set a goal</DialogTitle>
          <DialogDescription>Lessons to finish this week.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="nx:[margin:0]">Goals reset every Monday.</p>
          <p className="nx:[margin:0]">Change the goal at any time.</p>
        </DialogBody>
        <DialogFooter meta="3 left">
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Save goal</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open learning goal' })
    );
    const dialog = await settled(
      await within(document.body).findByRole('dialog', { name: 'Set a goal' })
    );
    const overlay = dialog.previousElementSibling as HTMLElement;
    await expect(overlay).toHaveAttribute('data-slot', 'dialog-overlay');

    // An 18px popover panel with a 1px line edge and the overlay shadow.
    const panel = getComputedStyle(dialog);
    await expect(panel.backgroundColor).toBe(scopeColor(dialog, 'popover'));
    await expect(panel.borderTopStyle).toBe('solid');
    await expect(panel.borderTopWidth).toBe('1px');
    await expect(panel.borderTopColor).toBe(
      scopeColor(dialog, 'border-default')
    );
    await expect(panel.borderRadius).toBe('18px');
    await expect(panel.boxShadow).toBe(scopeShadow(dialog));
    await expect(panel.backdropFilter).toBe('none');
    await expect(panel.fontFamily).toMatch(/^"DM Sans"/);
    await expect(panel.containerType).toBe('inline-size');
    await expect(getComputedStyle(overlay).backgroundColor).toBe(
      scopeColor(dialog, 'overlay')
    );

    // The header: 24px padding, the title, its meta, then the close action.
    const header = part(dialog, 'dialog-header');
    const headerStyle = getComputedStyle(header);
    for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const) {
      await expect(headerStyle[`padding${side}`], side).toBe('24px');
    }
    await expect(headerStyle.borderBottomWidth).toBe('0px');

    const title = within(dialog).getByRole('heading');
    const titleStyle = getComputedStyle(title);
    await expect(titleStyle.fontSize).toBe('20px');
    await expect(titleStyle.lineHeight).toBe('26px');
    await expect(titleStyle.fontWeight).toBe('600');
    await expect(titleStyle.color).toBe(scopeColor(dialog, 'foreground'));

    const description = getComputedStyle(part(dialog, 'dialog-description'));
    await expect(description.fontSize).toBe('16px');
    await expect(description.lineHeight).toBe('24px');
    await expect(description.color).toBe(
      scopeColor(dialog, 'muted-foreground')
    );

    const headerMeta = getComputedStyle(within(header).getByText('Week 3'));
    await expect(headerMeta.fontSize).toBe('14px');
    await expect(headerMeta.lineHeight).toBe('20px');
    await expect(headerMeta.color).toBe(scopeColor(dialog, 'muted-foreground'));

    // The close action is a 40px ghost icon Button in the title's row.
    const close = within(dialog).getByRole('button', { name: 'Close' });
    const closeBox = box(close);
    const titleBox = box(title);
    await expect(close.parentElement).toBe(header);
    await expect(close).toHaveAttribute('data-variant', 'ghost');
    await expect(close).toHaveAttribute('data-size', 'icon-sm');
    await expect(closeBox.width).toBe(40);
    await expect(closeBox.height).toBe(40);
    await expect(closeBox.top + closeBox.height / 2).toBeCloseTo(
      titleBox.top + titleBox.height / 2,
      0
    );
    await expect(getComputedStyle(close).position).not.toMatch(
      /absolute|fixed/
    );
    // Its 16px glyph ends on the 24px inset.
    const glyph = box(close.querySelector('svg') as SVGElement);
    await expect(glyph.width).toBe(16);
    await expect(glyph.height).toBe(16);
    await expect(closeGlyphInset(dialog)).toBeCloseTo(24, 1);

    // The body: 24px padding and a 16px gap.
    const body = getComputedStyle(part(dialog, 'dialog-body'));
    for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const) {
      await expect(body[`padding${side}`], side).toBe('24px');
    }
    await expect(body.rowGap).toBe('16px');
    await expect(body.fontSize).toBe('16px');
    await expect(body.lineHeight).toBe('24px');

    // The footer: 24px padding, a line above it and 8px between its parts.
    const footer = part(dialog, 'dialog-footer');
    const footerStyle = getComputedStyle(footer);
    for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const) {
      await expect(footerStyle[`padding${side}`], side).toBe('24px');
    }
    await expect(footerStyle.borderTopStyle).toBe('solid');
    await expect(footerStyle.borderTopWidth).toBe('1px');
    await expect(footerStyle.borderTopColor).toBe(
      scopeColor(dialog, 'border-default')
    );
    await expect(footerStyle.columnGap).toBe('8px');
    await expect(footerStyle.rowGap).toBe('8px');
    const save = within(footer).getByRole('button', { name: 'Save goal' });
    await expect(box(save).right).toBe(box(footer).right - 24);
    const footerMeta = within(footer).getByText('3 left');
    await expect(box(footerMeta).left).toBe(box(footer).left + 24);
    await expect(getComputedStyle(footerMeta).color).toBe(headerMeta.color);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

function LongTitleDialog({ trigger }: { trigger: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">{trigger}</Button>
      </DialogTrigger>
      <DialogContent
        title="Finish the typography fundamentals course before the end of May"
        description="The title wraps rather than clipping."
      />
    </Dialog>
  );
}

/**
 * A long title wraps and balances its lines. The close action stays at the
 * end of its first line, centered on it, at 100% and at 200% text.
 */
export const LongTitleWraps: Story = {
  render: () => (
    <div className="nx:flex nx:gap-4">
      <LongTitleDialog trigger="Open long title" />
      <SystemScope mode="light" preferences={{ uiFontSize: 32 }}>
        <LongTitleDialog trigger="Open long title at 200%" />
      </SystemScope>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const triggers = ['Open long title', 'Open long title at 200%'];
    await expect(triggers).toHaveLength(2);
    for (const [index, trigger] of triggers.entries()) {
      await userEvent.click(
        within(canvasElement).getByRole('button', { name: trigger })
      );
      const dialog = await settled(
        await within(document.body).findByRole('dialog', {
          name: /^Finish the typography/,
        })
      );
      const title = within(dialog).getByRole('heading');
      const style = getComputedStyle(title);
      const line = parseFloat(style.lineHeight);
      await expect(line, trigger).toBe(26 * (index + 1));
      await expect(style.whiteSpace).toBe('normal');
      await expect(style.textOverflow).toBe('clip');
      await expect(box(title).height, trigger).toBeGreaterThanOrEqual(2 * line);
      if (index === 0) await expectBalanced(title);
      const close = within(dialog).getByRole('button', { name: 'Close' });
      await expect(box(close).left).toBeGreaterThan(box(title).right);
      // The pull is sized for the 40px close at 100% text.
      if (index === 0) await expect(closeGlyphInset(dialog)).toBeCloseTo(24, 1);
      await expectOnFirstLine(close, title);
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
    }
  },
};

/**
 * The description starts 8px under the title's last line, with or without
 * the close action and after a wrapped title.
 */
export const TitleToDescriptionGap: Story = {
  render: () => (
    <div className="nx:flex nx:gap-4">
      {[
        { trigger: 'Open with close', title: 'Set a goal', close: true },
        { trigger: 'Open without close', title: 'Set a goal', close: false },
        {
          trigger: 'Open wrapped title',
          title:
            'Set a weekly goal for the typography fundamentals course and its rhythm unit',
          close: true,
        },
      ].map(({ trigger, title, close }) => (
        <Dialog key={trigger}>
          <DialogTrigger asChild>
            <Button variant="secondary">{trigger}</Button>
          </DialogTrigger>
          <DialogContent
            size="sm"
            showCloseButton={close}
            title={title}
            description="Lessons to finish this week."
          >
            <DialogFooter>
              <DialogClose asChild>
                <Button>Done</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const triggers = [
      'Open with close',
      'Open without close',
      'Open wrapped title',
    ];
    await expect(triggers).toHaveLength(3);
    for (const trigger of triggers) {
      await userEvent.click(
        within(canvasElement).getByRole('button', { name: trigger })
      );
      const dialog = await settled(
        await within(document.body).findByRole('dialog')
      );
      const title = part(dialog, 'dialog-title');
      const description = part(dialog, 'dialog-description');
      const lines = textLines(title);
      await expect(lines.length, trigger).toBeGreaterThan(0);
      if (trigger === 'Open wrapped title') {
        await expect(lines.length, trigger).toBeGreaterThan(1);
      }
      await expect(lines[lines.length - 1]!.bottom, trigger).toBeCloseTo(
        box(title).bottom,
        0
      );
      await expect(
        box(description).top - box(title).bottom,
        `${trigger}: gap`
      ).toBe(8);
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
    }
  },
};

/** A layer's opacity and vertical offset, in px. */
type Look = { opacity: number; offset: number };

type LayerMotion = {
  properties: string[];
  duration: string;
  easing: string;
  /** The layer's look where its transitions start and where they end. */
  from: Look;
  to: Look;
};

/**
 * Pauses the CSS transitions running on `layer` and reads them: what they
 * move, over how long, on which curve, and the layer's look at their start
 * and end. `release` lets them finish.
 */
function heldMotion(layer: Element) {
  const transitions = layer
    .getAnimations()
    .filter((motion) => motion instanceof CSSTransition);
  for (const transition of transitions) transition.pause();
  const style = getComputedStyle(layer);
  function lookAt(time: number): Look {
    for (const transition of transitions) transition.currentTime = time;
    return {
      opacity: Number(style.opacity),
      offset: new DOMMatrix(style.transform).m42,
    };
  }
  const motion: LayerMotion = {
    properties: transitions
      .map((transition) => transition.transitionProperty)
      .sort(),
    duration: style.transitionDuration,
    easing: style.transitionTimingFunction,
    from: lookAt(0),
    to: lookAt(200),
  };
  return {
    motion,
    release() {
      for (const transition of transitions) transition.finish();
    },
  };
}

/**
 * The panel fades in as it rises 4px over 200ms, and reverses on the way out.
 * The scrim fades with it. Both are transitions, and the panel never scales.
 */
export const RiseAndFade: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open moving dialog</Button>
      </DialogTrigger>
      <DialogContent
        title="Moving dialog"
        description="The panel changes its opacity and moves 4px."
      />
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Open moving dialog',
      })
    );
    const dialog = within(document.body).getByRole('dialog');
    const scrim = dialog.previousElementSibling as Element;
    await expect(scrim).toHaveAttribute('data-slot', 'dialog-overlay');
    const curve = 'cubic-bezier(0.2, 0, 0, 1)';
    const opening = [heldMotion(dialog), heldMotion(scrim)] as const;
    try {
      await expect(opening[0].motion).toEqual({
        properties: ['opacity', 'transform'],
        duration: '0.2s',
        easing: curve,
        from: { opacity: 0, offset: 4 },
        to: { opacity: 1, offset: 0 },
      });
      await expect(opening[1].motion).toEqual({
        properties: ['opacity'],
        duration: '0.2s',
        easing: curve,
        from: { opacity: 0, offset: 0 },
        to: { opacity: 1, offset: 0 },
      });
    } finally {
      for (const { release } of opening) release();
    }
    await expect(getComputedStyle(dialog).scale).toBe('none');

    const release = holdExit(dialog);
    try {
      await userEvent.keyboard('{Escape}');
      await expect(dialog).toHaveAttribute('data-state', 'closed');
      await expect(heldMotion(dialog).motion).toEqual({
        properties: ['opacity', 'transform'],
        duration: '0.2s',
        easing: curve,
        from: { opacity: 1, offset: 0 },
        to: { opacity: 0, offset: 4 },
      });
    } finally {
      release();
    }
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** The element's opacity, as the browser computes it now. */
const opacityOf = (element: Element) =>
  Number(getComputedStyle(element).opacity);

/**
 * Closing a dialog partway into its fade-in starts the fade-out at the
 * opacity each layer has reached. The panel and the scrim never jump back to
 * full opacity, and only grow fainter from there.
 */
export const ClosingMidEntryTurnsAround: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open lesson summary</Button>
      </DialogTrigger>
      <DialogContent
        title="Lesson summary"
        description="You finished three of five lessons."
      />
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open lesson summary' })
    );
    const dialog = within(document.body).getByRole('dialog', {
      name: 'Lesson summary',
    });
    const scrim = dialog.previousElementSibling as HTMLElement;
    await expect(scrim).toHaveAttribute('data-slot', 'dialog-overlay');
    const layers = [dialog, scrim];

    // Hold both layers 20ms into their entry.
    for (const layer of layers) {
      const entry = layer.getAnimations();
      await expect(entry.length, `${layer.dataset.slot} entry`).toBeGreaterThan(
        0
      );
      for (const motion of entry) {
        motion.pause();
        motion.currentTime = 20;
      }
    }
    const entering = new Map(layers.map((layer) => [layer, opacityOf(layer)]));
    for (const [layer, opacity] of entering) {
      await expect(opacity, layer.dataset.slot).toBeGreaterThan(0.05);
      await expect(opacity, layer.dataset.slot).toBeLessThan(0.95);
    }

    const releases = layers.map(holdExit);
    try {
      await userEvent.keyboard('{Escape}');
      await expect(dialog).toHaveAttribute('data-state', 'closed');
      for (const [layer, opacity] of entering) {
        const name = layer.dataset.slot;
        await expect(
          Math.abs(opacityOf(layer) - opacity),
          `${name} starts its exit where it was`
        ).toBeLessThan(0.05);
        // Step the held fade forward: the opacity never rises.
        const fade = layer
          .getAnimations()
          .filter((motion) => motion instanceof CSSTransition);
        let previous = opacityOf(layer);
        for (const time of [40, 80, 120, 160, 200]) {
          for (const motion of fade) motion.currentTime = time;
          const now = opacityOf(layer);
          await expect(now, `${name} at ${time}ms`).toBeLessThanOrEqual(
            previous
          );
          previous = now;
        }
      }
    } finally {
      for (const release of releases) release();
    }
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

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
        <Button variant="secondary">Open stacking dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nested overlay stacking</DialogTitle>
          <DialogDescription>
            The second dialog must appear above this dialog.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Open second dialog</Button>
            </DialogTrigger>
            <DialogContent
              size="sm"
              title="Second dialog"
              description="This layer sits above the first."
            />
          </Dialog>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const body = within(document.body);
    const outerTrigger = within(canvasElement).getByRole('button', {
      name: 'Open stacking dialog',
    });

    await userEvent.click(outerTrigger);
    const outer = await body.findByRole('dialog', {
      name: 'Nested overlay stacking',
    });
    await expect(outer).toHaveAttribute('data-slot', 'dialog-content');

    const innerTrigger = within(outer).getByRole('button', {
      name: 'Open second dialog',
    });
    await userEvent.click(innerTrigger);
    const inner = await body.findByRole('dialog', { name: 'Second dialog' });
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
        <Button variant="secondary">Open course settings</Button>
      </DialogTrigger>
      <DialogContent
        title="Course settings"
        description="Reset your progress to start the course again."
      >
        <DialogBody>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Reset progress</Button>
            </DialogTrigger>
            <DialogContent
              size="sm"
              title="Reset progress"
              description="Completed lessons keep their notes."
            />
          </Dialog>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const page = within(document.body);
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: 'Open course settings',
      })
    );
    const parent = await page.findByRole('dialog', { name: 'Course settings' });
    const parentScrim = parent.previousElementSibling as Element;
    await expect(parentScrim).toHaveAttribute('data-slot', 'dialog-overlay');
    const dim = getComputedStyle(parent, '::after');
    await expect(dim.opacity).toBe('0');
    await expect(dim.pointerEvents).toBe('none');
    // The panel clips nothing, so the dim covers its 1px border. Its scroll
    // area is a child, so the dim never scrolls away with the content.
    await expect(getComputedStyle(parent).overflow).toBe('visible');
    await expect(dim.top).toBe('-1px');
    await expect(dim.left).toBe('-1px');
    await expect(part(parent, 'dialog-scroll').parentElement).toBe(parent);
    await expect(dim.transitionDuration).toBe('0.2s');
    await expect(dim.borderRadius).toBe('18px');
    await expect(dim.backgroundColor).toBe(
      getComputedStyle(parentScrim).backgroundColor
    );

    await userEvent.click(
      within(parent).getByRole('button', { name: 'Reset progress' })
    );
    const child = await page.findByRole('dialog', { name: 'Reset progress' });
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
        Change course
      </Button>
      <Dialog open={choosing} onOpenChange={setChoosing}>
        <DialogContent
          title="Choose a course"
          description="Pick the course to continue with."
        >
          <DialogFooter>
            <Button onClick={continueToConfirm}>Continue</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent
          title="Confirm course"
          description="Your progress in the current course is kept."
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
      within(canvasElement).getByRole('button', { name: 'Change course' })
    );
    const first = await page.findByRole('dialog', { name: 'Choose a course' });

    const exits = holdExits(first.parentElement as Element);
    await userEvent.click(
      within(first).getByRole('button', { name: 'Continue' })
    );
    await waitFor(() => expect(exits.layers).toContain(first));
    const next = await page.findByRole('dialog', { name: 'Confirm course' });
    // The first panel is still mounted, closing, and hidden by the new modal.
    await expect(first).toHaveAttribute('data-state', 'closed');
    await waitFor(() => expect(first).toHaveAttribute('aria-hidden', 'true'));

    const scrim = next.previousElementSibling as Element;
    await expect(scrim).toHaveAttribute('data-slot', 'dialog-overlay');
    await expect(getComputedStyle(scrim).backgroundColor).not.toBe(transparent);
    await expect(settledDim(first)).toBe('0');

    exits.release();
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
        <Button variant="secondary">Edit goal</Button>
      </DialogTrigger>
      <DialogContent
        title="Edit goal"
        description="Lessons to finish this week."
      >
        <DialogFooter>
          <Dialog open={confirming} onOpenChange={setConfirming}>
            <DialogTrigger asChild>
              <Button variant="secondary">Cancel</Button>
            </DialogTrigger>
            <DialogContent
              size="sm"
              title="Discard changes?"
              description="Your edits to this goal will be lost."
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
      within(canvasElement).getByRole('button', { name: 'Edit goal' })
    );
    const parent = await page.findByRole('dialog', { name: 'Edit goal' });
    await userEvent.click(
      within(parent).getByRole('button', { name: 'Cancel' })
    );
    const child = await page.findByRole('dialog', { name: 'Discard changes?' });
    await waitFor(() => expect(settledDim(parent)).toBe('1'));
    const childScrim = child.previousElementSibling as Element;
    await expect(childScrim).toHaveAttribute('data-slot', 'dialog-overlay');

    const exits = holdExits(parent.parentElement as Element);
    await userEvent.click(
      within(child).getByRole('button', { name: 'Discard' })
    );
    // Both scrims and both panels are mounted, closing.
    await waitFor(() => expect(exits.layers).toHaveLength(4));
    await expect(parent).toHaveAttribute('data-state', 'closed');
    await expect(parent).toHaveAttribute('aria-hidden', 'true');
    await expect(child).toHaveAttribute('data-state', 'closed');
    await expect(getComputedStyle(childScrim).backgroundColor).toBe(
      transparent
    );
    await expect(settledDim(parent)).toBe('1');

    exits.release();
    await waitFor(() => expect(parent).not.toBeInTheDocument());
    await expect(child).not.toBeInTheDocument();
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-8">
      <div>
        <h3 className="nx:[margin:0_0_16px] nx:[font:var(--nx-typography-font-label)]">
          Trigger variants
        </h3>
        <div className="nx:flex nx:flex-wrap nx:gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Default trigger</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Default button trigger</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Secondary trigger</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Secondary button trigger</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost">Ghost trigger</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Ghost button trigger</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div>
        <h3 className="nx:[margin:0_0_16px] nx:[font:var(--nx-typography-font-label)]">
          With footer actions
        </h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Open with actions</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm action</DialogTitle>
              <DialogDescription>
                Are you sure you want to proceed with this action?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div>
        <h3 className="nx:[margin:0_0_16px] nx:[font:var(--nx-typography-font-label)]">
          Without a close button
        </h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Open without a close button</Button>
          </DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>No close button</DialogTitle>
              <DialogDescription>
                Close this dialog using the button below.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Got it</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  ),
};

// The dialog renders into the scope's portal on document.body, outside the canvas.
const page = within(document.body);

async function openDialog(canvasElement: HTMLElement) {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Edit profile' })
  );
  return page.findByRole('dialog', { name: 'Edit profile' });
}

async function expectClosed() {
  await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
}

function EditProfileDialog(props: React.ComponentProps<typeof DialogContent>) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Edit profile</Button>
      </DialogTrigger>
      <DialogContent {...props}>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile, then save.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export const OverlayClick: Story = {
  render: () => <EditProfileDialog />,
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
        <Button>Review lesson</Button>
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader meta="Lesson 4">
          <DialogTitle>Review lesson</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            Check the lesson title before continuing.
          </DialogDescription>
          <label htmlFor="dialog-review-title">Lesson title</label>
          <Input id="dialog-review-title" defaultValue="Kerning and spacing" />
        </DialogBody>
        <DialogFooter meta="1 lesson">
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Review lesson',
    });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Review lesson',
    });
    await expect(dialog).toHaveAccessibleDescription(
      'Check the lesson title before continuing.'
    );
    const close = within(dialog).getByRole('button', { name: 'Close' });
    const done = within(dialog).getByRole('button', { name: 'Done' });
    await waitFor(() => expect(close).toHaveFocus());
    await userEvent.tab({ shift: true });
    await expect(done).toHaveFocus();
    await userEvent.tab();
    await expect(close).toHaveFocus();
    // The body does not scroll, so it is no tab stop.
    await expect(part(dialog, 'dialog-body')).not.toHaveAttribute('tabindex');
    await userEvent.tab();
    await expect(within(dialog).getByRole('textbox')).toHaveFocus();
    await userEvent.tab();
    await expect(done).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

const composedBodyRef = React.createRef<HTMLDivElement>();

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
              <DialogBody ref={composedBodyRef}>Composed body</DialogBody>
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
    // A ref on DialogBody reaches its element beside the body's own ref.
    await expect(composedBodyRef.current).toBe(part(dialog, 'dialog-body'));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(composedBodyRef.current).toBeNull();
  },
};

/**
 * A practice plan whose footer adds and removes steps. Its body holds a fixed
 * height, as a body at the panel's height cap does, so the steps change what
 * overflows without resizing the body.
 */
function GrowingPlan() {
  const [steps, setSteps] = React.useState(1);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open practice plan</Button>
      </DialogTrigger>
      <DialogContent
        title="Practice plan"
        description="Steps for this week's lesson."
      >
        <DialogBody className="nx:[height:120px]">
          {Array.from({ length: steps }, (_, step) => (
            <p key={step} className="nx:[margin:0]">
              {`Step ${step + 1}: clap the pattern, then play it slowly.`}
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setSteps(1)}>
            Fewer steps
          </Button>
          <Button onClick={() => setSteps(12)}>More steps</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * The body's tab stop follows its content. Steps added while the body keeps
 * its size make it a stop, and steps removed take the stop away.
 */
export const BodyTabStopFollowsContent: Story = {
  render: () => <GrowingPlan />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open practice plan' })
    );
    const dialog = await settled(
      await page.findByRole('dialog', { name: 'Practice plan' })
    );
    const body = part(dialog, 'dialog-body');
    const height = box(body).height;
    await expect(body).not.toHaveAttribute('tabindex');

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'More steps' })
    );
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    await expect(box(body).height).toBe(height);
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Fewer steps' })
    );
    await expect(body.scrollHeight).toBeLessThanOrEqual(body.clientHeight);
    await waitFor(() => expect(body).not.toHaveAttribute('tabindex'));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * A focused body keeps its tab stop when its content stops overflowing, so
 * focus stays in the dialog. The stop goes once focus leaves.
 */
export const FocusedBodyKeepsItsStop: Story = {
  render: () => <GrowingPlan />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open practice plan' })
    );
    const dialog = await page.findByRole('dialog', { name: 'Practice plan' });
    const body = part(dialog, 'dialog-body');
    const fewer = within(dialog).getByRole('button', { name: 'Fewer steps' });
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'More steps' })
    );
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));
    body.focus();
    await expect(body).toHaveFocus();

    // `click()` changes the steps without moving focus.
    fewer.click();
    await waitFor(() =>
      expect(body.scrollHeight).toBeLessThanOrEqual(body.clientHeight)
    );
    await afterFocusFixup();
    await expect(body).toHaveFocus();
    await expect(body).toHaveAttribute('tabindex', '0');

    await userEvent.tab();
    await expect(fewer).toHaveFocus();
    await expect(body).not.toHaveAttribute('tabindex');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const noteEscape = fn();

function LessonNoteDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Edit lesson note</Button>
      </DialogTrigger>
      <DialogContent
        title="Lesson note"
        description="A note only you can see."
        onEscapeKeyDown={noteEscape}
      >
        <DialogBody>
          <Input aria-label="Note" defaultValue="Clap twice" />
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

/**
 * An Escape that ends an input method's composition only cancels the
 * composition. The dialog stays open and the caller's handler does not run.
 * A plain Escape still closes it.
 */
export const ComposingEscapeKeepsDialog: Story = {
  beforeEach: () => {
    noteEscape.mockClear();
  },
  render: () => <LessonNoteDialog />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Edit lesson note' })
    );
    const dialog = await page.findByRole('dialog', { name: 'Lesson note' });
    const note = within(dialog).getByRole('textbox', { name: 'Note' });
    note.focus();
    const composing: [string, KeyboardEventInit][] = [
      ['isComposing', { isComposing: true }],
      ['keyCode 229', { keyCode: 229 }],
    ];
    await expect(composing).toHaveLength(2);
    for (const [name, init] of composing) {
      note.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: 'Escape',
          bubbles: true,
          cancelable: true,
          ...init,
        })
      );
      await expect(dialog, name).toHaveAttribute('data-state', 'open');
      await expect(noteEscape, name).not.toHaveBeenCalled();
    }

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(noteEscape).toHaveBeenCalledTimes(1);
  },
};

const saveAfterCancel = fn();

function SaveGoalDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Edit goal</Button>
      </DialogTrigger>
      <DialogContent
        title="Weekly goal"
        description="Lessons to finish this week."
      >
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button onClick={saveAfterCancel}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * A closing panel is inert, so it takes no clicks. While it sinks out after
 * Cancel, a real pointer click at Save's center does not reach Save, so it
 * can't save. The
 * click skips Playwright's checks, which wait for an element that takes
 * pointer events.
 */
export const ClosingPanelTakesNoClicks: Story = {
  tags: testOnlyTags,
  beforeEach: () => {
    saveAfterCancel.mockClear();
  },
  render: () => <SaveGoalDialog />,
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Edit goal' })
    );
    const dialog = await page.findByRole('dialog', { name: 'Weekly goal' });
    const save = within(dialog).getByRole('button', { name: 'Save' });
    const exits = holdExits(dialog.parentElement as Element);
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Cancel' })
    );
    await waitFor(() => expect(exits.layers).toContain(dialog));
    await expect(dialog).toHaveAttribute('data-state', 'closed');

    await pointer.click(save, { force: true });
    await expect(saveAfterCancel).not.toHaveBeenCalled();
    await expect(dialog.inert).toBe(true);
    const target = box(save);
    const hit = document.elementFromPoint(
      target.left + target.width / 2,
      target.top + target.height / 2
    );
    await expect(save.contains(hit)).toBe(false);

    exits.release();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

export const HeaderlessClose: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open named dialog</Button>
      </DialogTrigger>
      <DialogContent aria-label="Named dialog" aria-describedby={undefined}>
        <DialogBody>
          <DialogTitle>Named dialog</DialogTitle>Dismiss using the generated
          header action.
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open named dialog' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Named dialog',
    });
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await expect(part(dialog, 'dialog-header')).toContainElement(close);
    // Alone in the header, the close action still sits at the end.
    await expect(closeGlyphInset(dialog)).toBeCloseTo(24, 1);
    await userEvent.click(close);
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

export const RepeatedLifetime: Story = {
  ...FocusTrapAndReturn,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Review lesson',
    });
    const hosts = document.querySelectorAll('[data-nx-portal]').length;
    await expect(hosts).toBeGreaterThan(0);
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
        title="Review lesson"
        description="Check the lesson title before continuing."
      >
        <DialogFooter meta="1 lesson">
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Review lesson',
    });
    const footer = part(dialog, 'dialog-footer');
    const meta = within(footer).getByText('1 lesson');
    const done = within(footer).getByRole('button', { name: 'Done' });

    // Right to left: the close glyph takes the end (left) inset, the meta the
    // start (right) inset, and the action ends on the left inset.
    await expect(closeGlyphInset(dialog)).toBeCloseTo(24, 1);
    await expect(box(meta).right).toBe(box(footer).right - 24);
    await expect(box(done).left).toBe(box(footer).left + 24);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** The panel takes its size's width, less 16px each side on a narrow page. */
async function expectWidth(
  canvasElement: HTMLElement,
  trigger: string,
  width: number
) {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: trigger })
  );
  const dialog = await within(document.body).findByRole('dialog');
  await expect(getComputedStyle(dialog).width).toBe(
    `${Math.min(width, document.documentElement.clientWidth - 32)}px`
  );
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
        title="Lesson details"
        description="A 400px panel."
        body="Kerning and spacing"
      />
    </Dialog>
  ),
  play: ({ canvasElement }) =>
    expectWidth(canvasElement, 'Open small dialog', 400),
};

export const Large: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open large dialog</Button>
      </DialogTrigger>
      <DialogContent
        size="lg"
        title="Lesson details"
        description="A 720px panel."
        body="Kerning and spacing"
      />
    </Dialog>
  ),
  play: ({ canvasElement }) =>
    expectWidth(canvasElement, 'Open large dialog', 720),
};

async function expectOpenDialogAccessible() {
  const dialog = await within(document.body).findByRole('dialog', {
    name: 'Lesson details',
  });
  await expect(dialog).toHaveAccessibleDescription(
    'Review the lesson title before continuing.'
  );
  await expect(within(dialog).getByRole('textbox')).toHaveAccessibleName(
    'Lesson title'
  );
  return dialog;
}

// Keep the panel open and include the portal in the styled axe check.
export const OpenAccessibility: Story = {
  parameters: { a11y: { context: 'body' } },
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader meta="Lesson 4">
          <DialogTitle>Lesson details</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            Review the lesson title before continuing.
          </DialogDescription>
          <label htmlFor="open-dialog-title">Lesson title</label>
          <Input id="open-dialog-title" defaultValue="Kerning and spacing" />
        </DialogBody>
        <DialogFooter meta="1 lesson">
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
    // The panel's edge is the dark line, so the panel stands off the scrim.
    await expect(darkBorder).toBeDefined();
    await expect(token(dialog, '--nx-color-border-default')).toBe(darkBorder);
    await expect(getComputedStyle(dialog).borderTopColor).toBe(
      scopeColor(dialog, 'border-default')
    );
    // The panel's dim layer reads the dark scrim too.
    const overlay = dialog.previousElementSibling as Element;
    await expect(overlay).toHaveAttribute('data-slot', 'dialog-overlay');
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

const sizes = [
  ['sm', 400],
  ['default', 560],
  ['lg', 720],
] as const;

/** The panel width at each size: the size's cap, within 16px side gutters. */
export const WidthsAndGutters: Story = {
  tags: testOnlyTags,
  render: () => (
    <div className="nx:flex nx:flex-wrap nx:gap-4">
      {sizes.map(([size, width]) => (
        <Dialog key={size}>
          <DialogTrigger asChild>
            <Button variant="secondary">{`Open ${size} dialog`}</Button>
          </DialogTrigger>
          <DialogContent
            size={size}
            title={`Lesson details, ${size}`}
            description={`At most ${width}px wide.`}
          />
        </Dialog>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    async function open(size: string) {
      await userEvent.click(
        within(canvasElement).getByRole('button', {
          name: `Open ${size} dialog`,
        })
      );
      return within(document.body).findByRole('dialog');
    }
    async function close(dialog: HTMLElement) {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
    }
    await expect(sizes).toHaveLength(3);

    await atViewportWidth(1440, async () => {
      for (const [size, width] of sizes) {
        const dialog = await open(size);
        await expect(dialog).toHaveAttribute('data-size', size);
        await expect(box(dialog).width, size).toBe(width);
        await close(dialog);
      }
    });

    await atViewportWidth(390, async () => {
      const pageWidth = document.documentElement.clientWidth;
      for (const [size] of sizes) {
        const dialog = await open(size);
        await expect(box(dialog).left, `${size} start gutter`).toBe(16);
        await expect(pageWidth - box(dialog).right, `${size} end gutter`).toBe(
          16
        );
        await close(dialog);
      }
    });
  },
};

function FooterSample({ size }: { size: 'sm' | 'default' }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">{`Open ${size} goal`}</Button>
      </DialogTrigger>
      <DialogContent
        size={size}
        title={`Edit goal, ${size}`}
        description="Lessons to finish this week."
      >
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button>Save goal</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Below a 480px panel, footer actions stack at full width in reading order.
 * The panel is the container, so a small dialog stacks on a wide page.
 */
export const FooterStacksBelow480: Story = {
  tags: testOnlyTags,
  render: () => (
    <div className="nx:flex nx:flex-wrap nx:gap-4">
      <FooterSample size="sm" />
      <FooterSample size="default" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    async function openFooter(size: string) {
      await userEvent.click(
        within(canvasElement).getByRole('button', { name: `Open ${size} goal` })
      );
      const dialog = await settled(
        await within(document.body).findByRole('dialog')
      );
      const footer = part(dialog, 'dialog-footer');
      const actions = within(footer).getAllByRole('button');
      await expect(actions).toHaveLength(2);
      return { dialog, footer, actions: actions as [HTMLElement, HTMLElement] };
    }

    await atViewportWidth(1440, async () => {
      const small = await openFooter('sm');
      await expect(box(small.dialog).width).toBe(400);
      await expect(getComputedStyle(small.footer).flexDirection).toBe('column');
      const [cancel, save] = small.actions;
      const inner = box(small.footer).width - 2 * 24;
      await expect(box(cancel).width).toBe(inner);
      await expect(box(save).width).toBe(inner);
      // Reading order: Cancel above Save, and Tab moves from Cancel to Save.
      await expect(box(save).top).toBe(box(cancel).bottom + 8);
      cancel.focus();
      await userEvent.tab();
      await expect(save).toHaveFocus();
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(small.dialog).not.toBeInTheDocument());

      const wide = await openFooter('default');
      await expect(box(wide.dialog).width).toBe(560);
      await expect(getComputedStyle(wide.footer).flexDirection).toBe('row');
      const [wideCancel, wideSave] = wide.actions;
      await expect(box(wideCancel).top).toBe(box(wideSave).top);
      await expect(box(wideCancel).right + 8).toBe(box(wideSave).left);
      await expect(box(wideSave).right).toBe(box(wide.footer).right - 24);
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(wide.dialog).not.toBeInTheDocument());
    });
  },
};

function HeaderMetaSample({ size }: { size: 'sm' | 'default' }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">{`Open ${size} lesson`}</Button>
      </DialogTrigger>
      <DialogContent size={size}>
        <DialogHeader meta="Lesson 3 of 8">
          <DialogTitle>Resume lesson</DialogTitle>
          <DialogDescription>Pick up where you stopped.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Below a 480px panel the header meta drops under the description, so the
 * title keeps the row's width beside the close action. At 200% text a meta in
 * row 1 left the title a few characters wide, or none at 320px.
 */
export const HeaderMetaBelow480: Story = {
  tags: testOnlyTags,
  render: () => (
    <div className="nx:flex nx:flex-wrap nx:gap-4">
      <HeaderMetaSample size="sm" />
      <HeaderMetaSample size="default" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    async function openHeader(size: string) {
      await userEvent.click(
        within(canvasElement).getByRole('button', {
          name: `Open ${size} lesson`,
        })
      );
      const dialog = await settled(
        await within(document.body).findByRole('dialog')
      );
      return {
        dialog,
        header: part(dialog, 'dialog-header'),
        title: part(dialog, 'dialog-title'),
        description: part(dialog, 'dialog-description'),
        meta: part(dialog, 'dialog-header-meta'),
        close: within(dialog).getByRole('button', { name: 'Close' }),
      };
    }

    await atViewportWidth(1440, async () => {
      const small = await openHeader('sm');
      await expect(box(small.dialog).width).toBe(400);
      // The title runs from the inset to the close action's track: the 12px
      // gap, then the close action, shifted 12px onto the inset.
      await expect(box(small.title).left).toBe(box(small.header).left + 24);
      await expect(box(small.close).left - box(small.title).right).toBe(24);
      await expect(box(small.meta).top).toBe(box(small.description).bottom);
      await expect(box(small.meta).left).toBe(box(small.title).left);
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(small.dialog).not.toBeInTheDocument());

      const wide = await openHeader('default');
      await expect(box(wide.dialog).width).toBe(560);
      await expect(box(wide.meta).left).toBeGreaterThan(box(wide.title).right);
      await expect(box(wide.meta).right).toBeLessThan(box(wide.close).left);
      await expect(box(wide.meta).top).toBeLessThan(box(wide.description).top);
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(wide.dialog).not.toBeInTheDocument());
    });
  },
};

const longMeta =
  'Lesson 3 of 8 in Reading rhythm, saved 2 minutes ago on mobile';

/**
 * A long header meta wraps in its own column. The title keeps at least 12ch,
 * the close action stays on the title's first line, and the description takes
 * the header's full width under both.
 */
export const LongHeaderMeta: Story = {
  tags: testOnlyTags,
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open long meta</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader meta={longMeta}>
          <DialogTitle>Resume lesson</DialogTitle>
          <DialogDescription>
            Pick up where you stopped last time.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    await expect(longMeta).toHaveLength(62);
    await atViewportWidth(1440, async () => {
      await userEvent.click(
        within(canvasElement).getByRole('button', { name: 'Open long meta' })
      );
      const dialog = await settled(await page.findByRole('dialog'));
      await expect(box(dialog).width).toBe(560);
      const header = part(dialog, 'dialog-header');
      const title = part(dialog, 'dialog-title');
      const description = part(dialog, 'dialog-description');
      const meta = part(dialog, 'dialog-header-meta');
      const close = within(dialog).getByRole('button', { name: 'Close' });

      const probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;width:12ch;visibility:hidden';
      header.append(probe);
      const twelveCh = box(probe).width;
      probe.remove();
      await expect(twelveCh).toBeGreaterThan(0);
      await expect(
        box(title).width,
        `title ${box(title).width}px, 12ch ${twelveCh}px`
      ).toBeGreaterThanOrEqual(twelveCh - 0.5);

      const content = box(header).width - 48;
      await expect(box(meta).left).toBeGreaterThanOrEqual(box(header).left);
      await expect(box(meta).right).toBeLessThanOrEqual(box(header).right);
      await expect(overlaps(box(meta), box(title)), 'meta on title').toBe(
        false
      );
      await expect(
        overlaps(box(meta), box(description)),
        'meta on description'
      ).toBe(false);
      await expect(
        overlaps(box(close), box(description)),
        'close on description'
      ).toBe(false);
      await expectOnFirstLine(close, title);
      await expect(box(description).width).toBeCloseTo(content, 0);
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
    });
  },
};

/**
 * At 320px with 200% text the title's 12ch floor gives way to the close
 * action, so the header fits its 238px and the close action, its outline and
 * its hit area stay inside the panel's scroll area.
 */
export const HeaderFitsNarrowLargeText: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  render: () => (
    <SystemScope mode="light" preferences={{ uiFontSize: 32 }}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary">Open narrow goal</Button>
        </DialogTrigger>
        <DialogContent
          size="sm"
          title="Edit learning goal"
          description="Your goal shows on the course overview."
        />
      </Dialog>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    await atViewportWidth(320, async () => {
      await userEvent.click(
        within(canvasElement).getByRole('button', { name: 'Open narrow goal' })
      );
      const dialog = await settled(await page.findByRole('dialog'));
      const header = part(dialog, 'dialog-header');
      const close = within(dialog).getByRole('button', { name: 'Close' });
      await expect(box(dialog).width).toBe(288);
      await expect(
        header.scrollWidth,
        `header content ${header.scrollWidth}px in ${header.clientWidth}px`
      ).toBeLessThanOrEqual(header.clientWidth);
      await expect(box(close).right).toBeLessThanOrEqual(
        box(dialog).right - dialog.clientLeft
      );
      const scroll = part(dialog, 'dialog-scroll');
      await expectInScrollArea(
        grown(box(close), outlineReach(close)),
        scroll,
        'outline'
      );
      await expectInScrollArea(hitArea(close), scroll, 'hit area');
      await expectOnFirstLine(close, part(dialog, 'dialog-title'));
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
    });
  },
};

/**
 * A body taller than the panel's cap scrolls inside the panel. While the
 * header and footer fit, the panel's scroll area has nothing to scroll, so
 * they stay at the panel's edges.
 */
export const HeaderAndFooterFixedWhenTheyFit: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open lesson notes</Button>
      </DialogTrigger>
      <DialogContent
        title="Lesson notes"
        description="Notes from every lesson in this course."
      >
        <DialogBody>
          {Array.from({ length: 24 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              {`Lesson ${i + 1}. Kerning sets the space between two letters, and tracking sets it across a whole word.`}
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Close notes</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open lesson notes' })
    );
    const dialog = await settled(
      await within(document.body).findByRole('dialog', { name: 'Lesson notes' })
    );
    const scroll = part(dialog, 'dialog-scroll');
    const header = part(dialog, 'dialog-header');
    const body = part(dialog, 'dialog-body');
    const footer = part(dialog, 'dialog-footer');

    // The panel stops at the viewport height less 64px. Its scroll area fills
    // it with nothing to scroll, and the body scrolls.
    await expect(box(dialog).height).toBe(window.innerHeight - 64);
    await expect(scroll.scrollHeight).toBe(scroll.clientHeight);
    await expect(scroll.scrollWidth).toBe(scroll.clientWidth);
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    await expect(getComputedStyle(header).flexShrink).toBe('0');
    await expect(getComputedStyle(footer).flexShrink).toBe('0');

    const panel = box(dialog);
    await expect(box(header).top).toBe(panel.top + 1);
    await expect(box(footer).bottom).toBe(panel.bottom - 1);
    const headerBox = box(header).toJSON();
    const footerBox = box(footer).toJSON();

    body.scrollTop = body.scrollHeight;
    await expect(body.scrollTop).toBeGreaterThan(0);
    await expect(scroll.scrollTop).toBe(0);
    await expect(box(header).toJSON()).toEqual(headerBox);
    await expect(box(footer).toJSON()).toEqual(footerBox);
    await expect(
      within(footer).getByRole('button', { name: 'Close notes' })
    ).toBeVisible();

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const narrowTitle = 'Set a learning goal for counting quarter notes aloud';

/**
 * At a 320px viewport with 200% text, the header and footer leave the body no
 * room. The panel's scroll area then scrolls them all, so every footer action
 * stays reachable, by scrolling and by Tab, with its outline in view.
 */
export const NarrowLargeTextReachesFooter: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  render: () => (
    <SystemScope mode="dark" preferences={{ uiFontSize: 32 }}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary">Open narrow goal</Button>
        </DialogTrigger>
        <DialogContent
          title={narrowTitle}
          description="For lesson 3: Counting quarter notes, eighth notes and rests aloud before clapping the full rhythm lines."
        >
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary">Cancel</Button>
            </DialogClose>
            <Button>Save goal</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    await atViewportWidth(
      320,
      async () => {
        await userEvent.click(
          within(canvasElement).getByRole('button', {
            name: 'Open narrow goal',
          })
        );
        const dialog = await settled(
          await page.findByRole('dialog', { name: narrowTitle })
        );

        // The panel fits the viewport, and the header and footer overflow it,
        // so its scroll area scrolls. The panel itself clips nothing.
        await expectInside(
          box(dialog),
          { left: 0, top: 0, right: 320, bottom: 640 },
          'panel'
        );
        await expect(getComputedStyle(dialog).overflow).toBe('visible');
        const scroll = part(dialog, 'dialog-scroll');
        await expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight);
        await expect(scroll.scrollWidth).toBe(scroll.clientWidth);

        // Each footer action scrolls into view inside the panel.
        const actions = [
          within(dialog).getByRole('button', { name: 'Cancel' }),
          within(dialog).getByRole('button', { name: 'Save goal' }),
        ];
        for (const action of actions) {
          scroll.scrollTop = 0;
          action.scrollIntoView({ block: 'nearest' });
          await expectInScrollArea(
            box(action),
            scroll,
            `${action.textContent} in view`
          );
        }

        // Tab reaches each from the close action, its whole outline in view.
        scroll.scrollTop = 0;
        const close = within(dialog).getByRole('button', { name: 'Close' });
        close.focus();
        for (const action of actions) {
          await userEvent.tab();
          await expect(action).toHaveFocus();
          await expect(getComputedStyle(action).outlineStyle).toBe('solid');
          await expectInScrollArea(
            grown(box(action), outlineReach(action)),
            scroll,
            `${action.textContent} outline`
          );
        }

        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(dialog).not.toBeInTheDocument());
      },
      640
    );
  },
};

function PlacementSamples() {
  return (
    <div className="nx:flex nx:flex-wrap nx:gap-4">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary">Open short dialog</Button>
        </DialogTrigger>
        <DialogContent
          title="Lesson complete"
          description="You finished lesson 3."
        />
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary">Open tall dialog</Button>
        </DialogTrigger>
        <DialogContent
          title="Course notes"
          description="Notes from every lesson in this course."
        >
          <DialogBody>
            {Array.from({ length: 24 }).map((_, i) => (
              <p key={i} className="nx:[margin:0]">
                {`Lesson ${i + 1}. Shade the far side of each form first, then the cast shadow.`}
              </p>
            ))}
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/**
 * A panel's top sits at max(32px, 16svh), so content that grows below it
 * moves nothing above it. A panel too tall for that sits centered, never
 * lower than centering would put it, so it keeps 32px below.
 */
export const TopAnchorsShortPanels: Story = {
  tags: testOnlyTags,
  render: () => <PlacementSamples />,
  play: async ({ canvasElement }) => {
    async function open(name: string) {
      await userEvent.click(
        within(canvasElement).getByRole('button', { name })
      );
      return settled(await page.findByRole('dialog'));
    }
    async function close(dialog: HTMLElement) {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
    }
    const viewports = [
      [1280, 800],
      [390, 844],
    ] as const;
    await expect(viewports).toHaveLength(2);
    for (const [width, height] of viewports) {
      await atViewportWidth(
        width,
        async () => {
          const anchor = Math.max(32, 0.16 * height);
          const short = await open('Open short dialog');
          await expect(
            Math.abs(box(short).top - anchor),
            `${width}x${height} short top ${box(short).top}px`
          ).toBeLessThanOrEqual(1);
          await close(short);

          const tall = await open('Open tall dialog');
          const panel = box(tall);
          await expect(panel.height).toBeGreaterThan(0.68 * height);
          await expect(
            Math.abs(panel.top - (height - panel.height) / 2),
            `${width}x${height} tall top ${panel.top}px`
          ).toBeLessThanOrEqual(1);
          await expect(height - panel.bottom).toBeGreaterThanOrEqual(31);
          await close(tall);
        },
        height
      );
    }
  },
};

function SavingFooter() {
  const [saving, setSaving] = React.useState(false);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open saving goal</Button>
      </DialogTrigger>
      <DialogContent
        size="sm"
        title="Weekly goal"
        description="Lessons to finish this week."
      >
        <DialogFooter
          meta={<span role="status">{saving ? 'Saving your goal…' : ''}</span>}
        >
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button onClick={() => setSaving(true)}>Save goal</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * In a stacked footer the meta keeps one caption line even while empty, so a
 * status that fills it moves neither action.
 */
export const FooterMetaHoldsActions: Story = {
  render: () => <SavingFooter />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open saving goal' })
    );
    const dialog = await settled(
      await page.findByRole('dialog', { name: 'Weekly goal' })
    );
    const footer = part(dialog, 'dialog-footer');
    await expect(getComputedStyle(footer).flexDirection).toBe('column');
    const status = within(footer).getByRole('status');
    await expect(status).toHaveTextContent('');
    const actions = within(footer).getAllByRole('button');
    await expect(actions).toHaveLength(2);
    const tops = () => actions.map((action) => box(action).top);
    const before = tops();

    await userEvent.click(
      within(footer).getByRole('button', { name: 'Save goal' })
    );
    await expect(status).toHaveTextContent('Saving your goal…');
    await expect(tops()).toEqual(before);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const submitGoal = fn();

function GoalForm() {
  const fieldId = React.useId();

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitGoal();
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Edit weekly goal</Button>
      </DialogTrigger>
      <DialogContent
        title="Weekly goal"
        description="Lessons to finish this week."
      >
        <form onSubmit={save} className="nx:contents">
          <DialogBody>
            <label htmlFor={fieldId}>Lessons per week</label>
            <Input id={fieldId} defaultValue="3" />
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save goal</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Ordinary dismissal never submits: Escape, the close control, Cancel and the
 * scrim each close the dialog without calling the form's submit handler.
 */
export const EscapeDoesNotSubmit: Story = {
  // Runs before the render, so a replayed story starts with no calls.
  beforeEach: () => {
    submitGoal.mockClear();
  },
  render: () => <GoalForm />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Edit weekly goal',
    });
    const dismissals: [string, (dialog: HTMLElement) => Promise<unknown>][] = [
      ['Escape', () => userEvent.keyboard('{Escape}')],
      [
        'the close control',
        (dialog) =>
          userEvent.click(
            within(dialog).getByRole('button', { name: 'Close' })
          ),
      ],
      [
        'Cancel',
        (dialog) =>
          userEvent.click(
            within(dialog).getByRole('button', { name: 'Cancel' })
          ),
      ],
      [
        'the scrim',
        (dialog) => userEvent.click(dialog.previousElementSibling as Element),
      ],
    ];
    await expect(dismissals).toHaveLength(4);

    for (const [name, dismiss] of dismissals) {
      await userEvent.click(trigger);
      const dialog = await page.findByRole('dialog', { name: 'Weekly goal' });
      within(dialog).getByRole('textbox').focus();
      await dismiss(dialog);
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
      await expect(submitGoal, name).not.toHaveBeenCalled();
    }

    // Enter in the field submits, so the form is live.
    await userEvent.click(trigger);
    const dialog = await page.findByRole('dialog', { name: 'Weekly goal' });
    await userEvent.type(within(dialog).getByRole('textbox'), '{Enter}');
    await expect(submitGoal).toHaveBeenCalledTimes(1);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(submitGoal).toHaveBeenCalledTimes(1);
  },
};

/**
 * A closing panel is inert, so it takes no keys. Focus stays in it while it
 * fades out, so Enter in the field would submit the form, and Enter or Space
 * on Save would press it. Once the panel is gone, focus returns to the
 * trigger. Real keys, so it runs only in the test runner.
 */
export const ClosingPanelIgnoresKeys: Story = {
  tags: testOnlyTags,
  beforeEach: () => {
    submitGoal.mockClear();
  },
  render: () => <GoalForm />,
  play: async ({ canvasElement }) => {
    const keyboard = await realInput();
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Edit weekly goal',
    });
    const focused = ['Lessons per week', 'Save goal'];
    await expect(focused).toHaveLength(2);
    for (const name of focused) {
      await userEvent.click(trigger);
      const dialog = await settled(
        await page.findByRole('dialog', { name: 'Weekly goal' })
      );
      const target =
        within(dialog).queryByRole('textbox', { name }) ??
        within(dialog).getByRole('button', { name });
      target.focus();
      const release = holdExit(dialog);
      try {
        await keyboard.keyboard('{Escape}');
        await expect(dialog).toHaveAttribute('data-state', 'closed');
        await keyboard.keyboard('{Enter}');
        await keyboard.keyboard(' ');
        await expect(
          submitGoal,
          `${name} during the exit`
        ).not.toHaveBeenCalled();
        await expect(dialog.inert, name).toBe(true);
        await expect(dialog.contains(document.activeElement), name).toBe(false);
      } finally {
        release();
      }
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
      await waitFor(() => expect(trigger).toHaveFocus());
    }
  },
};

/** A goal Dialog that refuses to close while its goal is unsaved. */
function UnsavedGoalDialog() {
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog open={open} onOpenChange={(next) => next && setOpen(true)}>
      <DialogTrigger asChild>
        <Button variant="secondary">Edit unsaved goal</Button>
      </DialogTrigger>
      <DialogContent
        title="Unsaved goal"
        description="Save or discard the goal to close."
      >
        <DialogBody>
          <Input aria-label="Goal" defaultValue="Two lessons" />
        </DialogBody>
        <DialogFooter>
          <Button onClick={() => setOpen(false)}>Discard</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * A press on the scrim never moves focus. When the dialog refuses to close,
 * focus stays on the control that had it, inside the panel.
 */
export const ScrimPressKeepsFocus: Story = {
  render: () => <UnsavedGoalDialog />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Edit unsaved goal' })
    );
    const dialog = await settled(
      await page.findByRole('dialog', { name: 'Unsaved goal' })
    );
    const scrim = dialog.previousElementSibling as HTMLElement;
    await expect(scrim).toHaveAttribute('data-slot', 'dialog-overlay');
    const field = within(dialog).getByRole('textbox', { name: 'Goal' });
    field.focus();
    await userEvent.click(scrim);
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await expect(field).toHaveFocus();
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Discard' })
    );
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/** A Dialog with a field. `children` adds actions to its body. */
function ScopedDialog({ children }: { children?: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open scoped dialog</Button>
      </DialogTrigger>
      <DialogContent
        title="Scoped dialog"
        description="The portal keeps the scope's mode and preferences."
      >
        <DialogBody>
          <Input aria-label="Dialog field" defaultValue="Persist this edit" />
          {children}
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

function DialogModeFixture() {
  const [mode, setMode] = React.useState<'light' | 'dark'>('dark');
  const toggleMode = () =>
    setMode((current) => (current === 'dark' ? 'light' : 'dark'));
  return (
    <SystemScope mode={mode} className="nx:[padding:24px]">
      <ScopedDialog>
        <Button variant="secondary" onClick={toggleMode}>
          Switch mode
        </Button>
      </ScopedDialog>
    </SystemScope>
  );
}

export const DialogIsolationAndPortal: Story = {
  parameters: { systemScope: false },
  render: () => <DialogModeFixture />,
  play: async ({ canvasElement }) => {
    const before = document.documentElement.outerHTML.split('>')[0];
    const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Open scoped dialog',
    });
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Scoped dialog',
    });
    const host = dialog.closest('[data-nx-portal]');
    await expect(host?.parentElement).toBe(document.body);
    await expect(host).toHaveClass('dark');
    await expect(token(dialog, '--nx-color-popover')).toBe(
      token(scope, '--nx-color-popover')
    );
    const overlay = host?.querySelector(
      '[data-slot="dialog-overlay"]'
    ) as Element;
    await expect(token(overlay, '--nx-color-overlay')).toBe(
      token(scope, '--nx-color-overlay')
    );
    await expect(getComputedStyle(overlay).backgroundColor).not.toBe(
      transparent
    );
    const darkPanel = getComputedStyle(dialog).backgroundColor;

    const field = within(dialog).getByRole('textbox');
    await userEvent.clear(field);
    await userEvent.type(field, 'Retained value');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Switch mode' })
    );
    await expect(dialog.closest('[data-nx-portal]')).toBe(host);
    await expect(field).toHaveValue('Retained value');
    await expect(host).not.toHaveClass('dark');
    await expect(token(dialog, '--nx-color-popover')).toBe(
      token(scope, '--nx-color-popover')
    );
    await expect(getComputedStyle(dialog).backgroundColor).not.toBe(darkPanel);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(document.documentElement.outerHTML.split('>')[0]).toBe(before);
  },
};

/** Whether the dialog panel was inside a scope portal each time it attached. */
const panelPlacements: boolean[] = [];
function recordPanelPlacement(node: HTMLDivElement | null) {
  if (!node) return;
  panelPlacements.push(node.closest('[data-nx-portal]') !== null);
}

export const ExistingDialogUsesScope: Story = {
  parameters: { systemScope: false },
  // Runs before the render, so a replayed story starts with an empty record.
  beforeEach: () => {
    panelPlacements.length = 0;
  },
  render: () => (
    <React.StrictMode>
      <SystemScope mode="dark">
        <Dialog defaultOpen>
          <DialogContent
            ref={recordPanelPlacement}
            title="Inherited dialog"
            description="An initially open dialog renders in the scope's portal."
          />
        </Dialog>
      </SystemScope>
    </React.StrictMode>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Inherited dialog',
    });
    const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
    // The panel never mounts in document.body before the scope portal exists.
    await expect(panelPlacements).toContain(true);
    await expect(panelPlacements).not.toContain(false);
    await expect(document.querySelectorAll('[data-nx-portal]')).toHaveLength(1);
    await expect(dialog.closest('[data-nx-portal]')).not.toBeNull();
    await expect(token(dialog, '--nx-color-popover')).toBe(
      token(scope, '--nx-color-popover')
    );
    const overlay = dialog.previousElementSibling as Element;
    await expect(overlay).toHaveAttribute('data-slot', 'dialog-overlay');
    await expect(token(overlay, '--nx-color-overlay')).toBe(
      token(scope, '--nx-color-overlay')
    );
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * Resolves with the animation a dialog panel runs as it starts to close, read
 * before it can end.
 */
function closingAnimation(dialog: Element) {
  return new Promise<{ name: string; duration: string }>((resolve) => {
    const observer = new MutationObserver(() => {
      if (dialog.getAttribute('data-state') !== 'closed') return;
      observer.disconnect();
      const style = getComputedStyle(dialog);
      resolve({ name: style.animationName, duration: style.animationDuration });
    });
    observer.observe(dialog, { attributeFilter: ['data-state'] });
  });
}

// 200% text is 32px, and reduced motion makes every motion instant, the panel's
// dim layer and the close action's color change included.
export const DialogPreferences: Story = {
  parameters: { systemScope: false },
  render: () => (
    <SystemScope
      mode="light"
      preferences={{ uiFontSize: 32, reduceMotion: true }}
    >
      <ScopedDialog />
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open scoped dialog' })
    );
    const dialog = await within(document.body).findByRole('dialog');
    const overlay = dialog.previousElementSibling as Element;
    await expect(overlay).toHaveAttribute('data-slot', 'dialog-overlay');
    await expect(token(dialog, '--nx-ui-scale')).toBe('2');
    await expect(
      getComputedStyle(within(dialog).getByRole('textbox')).fontSize
    ).toBe('32px');
    await expect(
      getComputedStyle(within(dialog).getByRole('heading')).fontSize
    ).toBe('40px');
    await expect(getComputedStyle(dialog).transitionDuration).toBe('0s');
    await expect(getComputedStyle(overlay).transitionDuration).toBe('0s');
    await expect(getComputedStyle(dialog, '::after').transitionDuration).toBe(
      '0s'
    );
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await expect(getComputedStyle(close).transitionDuration).toBe('0s');
    // The closing hold is zeroed too, so the dialog unmounts at once.
    const closing = closingAnimation(dialog);
    await userEvent.keyboard('{Escape}');
    await expect(await closing).toEqual({ name: 'nx-hold', duration: '0s' });
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

// An inner scope without preferences returns to the defaults, not its parent's.
export const NestedDialogPreferenceIsolation: Story = {
  parameters: { systemScope: false },
  render: () => (
    <SystemScope
      mode="dark"
      preferences={{ uiFontSize: 32, reduceMotion: true }}
    >
      <SystemScope mode="light">
        <ScopedDialog />
      </SystemScope>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const [outer, inner] = canvasElement.querySelectorAll('[data-nx-scope]');
    if (!outer || !inner) throw new Error('Expected two scopes');
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open scoped dialog' })
    );
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog.closest('[data-nx-portal]')).not.toHaveClass('dark');
    await expect(token(dialog, '--nx-color-background')).toBe(
      token(inner, '--nx-color-background')
    );
    await expect(token(dialog, '--nx-color-background')).not.toBe(
      token(outer, '--nx-color-background')
    );
    await expect(
      getComputedStyle(within(dialog).getByRole('textbox')).fontSize
    ).toBe('16px');
    await expect(getComputedStyle(dialog).transitionDuration).toBe('0.2s');
    await expect(getComputedStyle(dialog, '::after').transitionDuration).toBe(
      '0.2s'
    );
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await expect(getComputedStyle(close).transitionDuration).toBe('0.16s');
    const closing = closingAnimation(dialog);
    await userEvent.keyboard('{Escape}');
    await expect(await closing).toEqual({ name: 'nx-hold', duration: '0.2s' });
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

function RemovableOpenScope() {
  const [visible, setVisible] = React.useState(true);
  if (!visible) return <p>Scope removed</p>;
  return (
    <SystemScope mode="dark">
      <Dialog defaultOpen>
        <DialogContent
          title="Remove scope"
          description="Clean up an open portal."
          body={<Button onClick={() => setVisible(false)}>Remove scope</Button>}
        />
      </Dialog>
    </SystemScope>
  );
}
export const OpenScopeCleanup: Story = {
  parameters: { systemScope: false },
  render: () => <RemovableOpenScope />,
  play: async ({ canvasElement }) => {
    const dialog = await within(document.body).findByRole('dialog');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Remove scope' })
    );
    await expect(
      within(canvasElement).getByText('Scope removed')
    ).toBeVisible();
    await expect(document.querySelector('[data-nx-portal]')).toBeNull();
    await expect(document.body.style.pointerEvents).not.toBe('none');
    await expect(document.body).not.toHaveAttribute('data-scroll-locked');
  },
};

export const DialogWithoutScope: Story = {
  parameters: { systemScope: false },
  render: () => <ScopedDialog />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Open scoped dialog',
    });
    await userEvent.click(trigger);
    const dialog = await within(document.body).findByRole('dialog');
    await expect(document.querySelector('[data-nx-portal]')).toBeNull();
    await expect(dialog.parentElement).toBe(document.body);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
