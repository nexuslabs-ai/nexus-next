/// <reference types="vite/client" />
import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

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
          'Dialog opens a modal for a task that interrupts the page. The user can dismiss it without making a choice.',
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

const token = (element: Element, name: string) =>
  getComputedStyle(element).getPropertyValue(name).trim();

/** A color as the generated tokens' dark block writes it. */
const darkToken = (name: string) =>
  new RegExp(`\\[data-nx-scope\\]\\.dark \\{[^}]*${name}: ([^;]+);`).exec(
    tokensCss
  )?.[1];
const darkBackground = darkToken('--nx-color-background');
const darkOverlay = darkToken('--nx-color-overlay');

const transparent = 'rgba(0, 0, 0, 0)';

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

// ============================================
// BASIC STORIES
// ============================================

export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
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
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
          </DialogClose>
          <Button size="sm">Save</Button>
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
          <Button>Edit Profile</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <DialogBody>
            <div className="nx:grid nx:grid-cols-4 nx:items-center nx:gap-3">
              <label htmlFor={nameId} className="nx:text-end">
                Name
              </label>
              <Input
                id={nameId}
                defaultValue="John Doe"
                className="nx:col-span-3"
              />
            </div>
            <div className="nx:grid nx:grid-cols-4 nx:items-center nx:gap-3">
              <label htmlFor={usernameId} className="nx:text-end">
                Username
              </label>
              <Input
                id={usernameId}
                defaultValue="@johndoe"
                className="nx:col-span-3"
              />
            </div>
          </DialogBody>
          <DialogFooter>
            <Button type="submit" size="sm">
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  },
};

export const NoCloseButton: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Open Dialog',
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
        <Button variant="secondary">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>No Close Button</DialogTitle>
          <DialogDescription>
            This dialog has no close button in the header. Use the buttons below
            to close.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button size="sm">Confirm</Button>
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
            <Button variant="secondary" size="sm">
              Decline
            </Button>
          </DialogClose>
          <Button size="sm">Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Terms & Conditions' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Terms of Service',
    });
    const part = (slot: string) =>
      dialog.querySelector<HTMLElement>(`[data-slot="${slot}"]`) as HTMLElement;
    const header = part('dialog-header');
    const body = part('dialog-body');
    const footer = part('dialog-footer');

    // A body that scrolls is a tab stop, so keyboard users can scroll it. Its
    // focus outline is drawn inside its edge.
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await waitFor(() => expect(close).toHaveFocus());
    await expect(body).toHaveAttribute('tabindex', '0');
    await userEvent.tab();
    await expect(body).toHaveFocus();
    await expect(getComputedStyle(body).outlineStyle).toBe('solid');
    await expect(getComputedStyle(body).outlineWidth).toBe('2px');
    await expect(getComputedStyle(body).outlineOffset).toBe('-2px');

    // Only the body scrolls. The header and footer keep their place in the panel.
    await expect(dialog.getBoundingClientRect().height).toBeLessThanOrEqual(
      300
    );
    await expect(getComputedStyle(body).overflowY).toBe('auto');
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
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
            <Button variant="secondary" size="sm">
              Close viewport-bound dialog
            </Button>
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
      `${Math.min(480, document.documentElement.clientWidth - 32)}px`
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
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
          </DialogClose>
          <Button size="sm">Send invite</Button>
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
    await expect(dialog).toHaveAttribute('data-variant', 'default');
    await expect(dialog).toHaveAttribute('data-orientation', 'horizontal');

    await expect(
      document.querySelector('[data-slot="dialog-header"]')
    ).toHaveAttribute('data-variant', 'default');
    await expect(
      document.querySelector('[data-slot="dialog-title"]')
    ).toHaveTextContent('Invite teammate');
    await expect(
      document.querySelector('[data-slot="dialog-description"]')
    ).toHaveTextContent('Send an invitation to a teammate');
    await expect(
      document.querySelector('[data-slot="dialog-body"]')
    ).toBeInTheDocument();

    // A description in the header takes a row under the title, and its text
    // ends 12px above the header's line.
    const header = dialog.querySelector(
      '[data-slot="dialog-header"]'
    ) as HTMLElement;
    const title = within(header).getByRole('heading').getBoundingClientRect();
    const description = within(header).getByText(
      /^Send an invitation/
    ) as HTMLElement;
    const descriptionRect = description.getBoundingClientRect();
    const textBottom =
      descriptionRect.bottom -
      parseFloat(getComputedStyle(description).paddingBottom);
    const lineTop =
      header.getBoundingClientRect().bottom -
      parseFloat(getComputedStyle(header).borderBottomWidth);
    await expect(descriptionRect.top).toBeGreaterThanOrEqual(title.bottom);
    await expect(descriptionRect.left).toBe(title.left);
    await expect(lineTop - textBottom).toBeCloseTo(12, 1);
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
        <Button variant="secondary">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Interaction Test</DialogTitle>
          <DialogDescription>
            Testing open and close behavior.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button size="sm">Dismiss</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const trigger = canvas.getByRole('button', { name: 'Open Dialog' });
    await expect(trigger).toBeInTheDocument();

    await userEvent.click(trigger);

    // The content renders in the scope's portal, outside the canvas.
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toHaveAttribute('data-slot', 'dialog-content');

    const title = within(dialog).getByText('Interaction Test');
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
        <Button variant="secondary">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Keyboard Test</DialogTitle>
          <DialogDescription>Testing keyboard interactions.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button size="sm">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const trigger = canvas.getByRole('button', { name: 'Open Dialog' });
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
        <Button variant="secondary">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Data Attributes</DialogTitle>
          <DialogDescription>Testing data-slot attributes.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <p className="nx:[margin:0]">Content here</p>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button size="sm">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const trigger = canvas.getByRole('button', { name: 'Open Dialog' });
    await userEvent.click(trigger);

    await within(document.body).findByRole('dialog');

    await waitFor(() => {
      expect(
        document.querySelector('[data-slot="dialog-overlay"]')
      ).toBeInTheDocument();
      expect(
        document.querySelector('[data-slot="dialog-content"]')
      ).toBeInTheDocument();
      expect(
        document.querySelector('[data-slot="dialog-header"]')
      ).toBeInTheDocument();
      expect(
        document.querySelector('[data-slot="dialog-title"]')
      ).toBeInTheDocument();
      expect(
        document.querySelector('[data-slot="dialog-description"]')
      ).toBeInTheDocument();
      expect(
        document.querySelector('[data-slot="dialog-footer"]')
      ).toBeInTheDocument();
      expect(
        document.querySelector('[data-slot="dialog-close-button"]')
      ).toBeInTheDocument();
      expect(
        document.querySelector('[data-slot="dialog-body"]')
      ).toBeInTheDocument();
    });

    const content = document.querySelector(
      '[data-slot="dialog-content"]'
    ) as HTMLElement;
    await expect(content).toHaveAttribute('data-variant', 'default');
    await expect(content).toHaveAttribute('data-orientation', 'horizontal');
    await expect(content).toHaveAttribute('data-size', 'default');
    await expect(getComputedStyle(content).maxWidth).toBe('480px');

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

    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

// ============================================
// PANEL GEOMETRY
// ============================================

/** The frame's anatomy: a header row with the close action, a body and a footer. */
export const PanelGeometry: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open key rotation</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader meta="v14">
          <DialogTitle>Rotate signing key</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            New events are signed with a fresh secret.
          </DialogDescription>
          <p className="nx:[margin:0]">Existing events keep their signature.</p>
        </DialogBody>
        <DialogFooter meta="1 key">
          <DialogClose asChild>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
          </DialogClose>
          <Button size="sm">Rotate key</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Open key rotation' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Rotate signing key',
    });
    const part = (slot: string) =>
      dialog.querySelector<HTMLElement>(`[data-slot="${slot}"]`) as HTMLElement;
    const overlay = dialog.parentElement?.querySelector(
      '[data-slot="dialog-overlay"]'
    ) as HTMLElement;

    // A square 1px frame on the panel fill, with no shadow and no blur.
    const panel = getComputedStyle(dialog);
    await expect(panel.borderTopStyle).toBe('solid');
    await expect(panel.borderTopWidth).toBe('1px');
    await expect(panel.borderTopColor).not.toBe(transparent);
    await expect(panel.borderRadius).toBe('0px');
    await expect(panel.boxShadow).toBe('none');
    await expect(panel.backdropFilter).toBe('none');
    await expect(getComputedStyle(overlay).backdropFilter).toBe('none');
    await expect(getComputedStyle(overlay).backgroundColor).not.toBe(
      transparent
    );

    // The header is a 38px row: title, meta, then the close action.
    const header = part('dialog-header');
    const headerStyle = getComputedStyle(header);
    await expect(header.getBoundingClientRect().height).toBe(38);
    await expect(headerStyle.paddingLeft).toBe('12px');
    await expect(headerStyle.paddingRight).toBe('12px');
    await expect(headerStyle.borderBottomWidth).toBe('1px');

    const title = within(dialog).getByRole('heading');
    const titleStyle = getComputedStyle(title);
    await expect(titleStyle.fontFamily).toMatch(/^"Commit Mono"/);
    await expect(titleStyle.fontSize).toBe('13px');
    await expect(titleStyle.lineHeight).toBe('20px');
    await expect(titleStyle.fontWeight).toBe('400');

    const headerMeta = getComputedStyle(within(header).getByText('v14'));
    await expect(headerMeta.fontFamily).toMatch(/^"Commit Mono"/);
    await expect(headerMeta.fontSize).toBe('12px');
    await expect(headerMeta.lineHeight).toBe('16px');

    // The close action is a 26px ghost icon Button in the header row.
    const close = within(dialog).getByRole('button', { name: 'Close' });
    const closeRect = close.getBoundingClientRect();
    const titleRect = title.getBoundingClientRect();
    await expect(close.parentElement).toBe(header);
    await expect(close).toHaveAttribute('data-variant', 'ghost');
    await expect(close).toHaveAttribute('data-size', 'icon-sm');
    await expect(closeRect.width).toBe(26);
    await expect(closeRect.height).toBe(26);
    await expect(closeRect.top + closeRect.height / 2).toBeCloseTo(
      titleRect.top + titleRect.height / 2,
      0
    );
    await expect(getComputedStyle(close).position).not.toMatch(
      /absolute|fixed/
    );
    // Its 16px glyph ends on the header's 12px inset.
    const glyph = (
      close.querySelector('svg') as SVGElement
    ).getBoundingClientRect();
    await expect(glyph.width).toBe(16);
    await expect(glyph.height).toBe(16);
    await expect(closeGlyphInset(dialog)).toBeCloseTo(12, 1);

    // The body: 12px inset and gap, 14/20 sans, and a 60ch description.
    const body = getComputedStyle(part('dialog-body'));
    await expect(body.paddingTop).toBe('12px');
    await expect(body.paddingLeft).toBe('12px');
    await expect(body.rowGap).toBe('12px');
    await expect(body.fontFamily).toMatch(/^"Inter Display"/);
    await expect(body.fontSize).toBe('14px');
    await expect(body.lineHeight).toBe('20px');
    const description = getComputedStyle(part('dialog-description'));
    await expect(description.color).not.toBe(getComputedStyle(dialog).color);
    const probe = document.createElement('span');
    probe.style.cssText = 'position: absolute; display: block; width: 60ch';
    part('dialog-description').append(probe);
    await expect(parseFloat(description.maxWidth)).toBeCloseTo(
      parseFloat(getComputedStyle(probe).width),
      1
    );
    probe.remove();

    // The footer: 12px inset, 8px gaps, a top line and 26px actions at the end.
    const footer = part('dialog-footer');
    const footerStyle = getComputedStyle(footer);
    await expect(footerStyle.paddingTop).toBe('12px');
    await expect(footerStyle.paddingLeft).toBe('12px');
    await expect(footerStyle.columnGap).toBe('8px');
    await expect(footerStyle.borderTopWidth).toBe('1px');
    await expect(footerStyle.justifyContent).toMatch(/end/);
    const rotate = within(footer).getByRole('button', { name: 'Rotate key' });
    await expect(rotate.getBoundingClientRect().height).toBe(26);
    await expect(rotate.offsetLeft + rotate.offsetWidth).toBe(
      footer.offsetLeft + footer.offsetWidth - 12
    );
    const footerMeta = within(footer).getByText('1 key');
    await expect(footerMeta.offsetLeft).toBe(footer.offsetLeft + 12);
    await expect(getComputedStyle(footerMeta).color).toBe(headerMeta.color);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

type PanelFade = { duration: string; easing: string; properties: string[] };

/**
 * Runs `action` and resolves with the named fade a dialog panel in `portal`
 * starts. The listener lives on the story's own portal element and is removed
 * once the fade starts or the action fails.
 */
async function panelFade(
  portal: Element,
  name: 'nx-fade-in' | 'nx-fade-out',
  action: () => Promise<unknown>
) {
  let stopListening = () => {};
  const started = new Promise<PanelFade>((resolve) => {
    function record(event: AnimationEvent) {
      const panel = event.target as HTMLElement;
      if (event.animationName !== name) return;
      if (panel.getAttribute('role') !== 'dialog') return;
      const style = getComputedStyle(panel);
      const frames = panel
        .getAnimations()
        .flatMap(
          (animation) =>
            (animation.effect as KeyframeEffect | null)?.getKeyframes() ?? []
        );
      const timing = new Set([
        'offset',
        'computedOffset',
        'easing',
        'composite',
      ]);
      resolve({
        duration: style.animationDuration,
        easing: style.animationTimingFunction,
        properties: [
          ...new Set(frames.flatMap((frame) => Object.keys(frame))),
        ].filter((key) => !timing.has(key)),
      });
    }
    portal.addEventListener('animationstart', record as EventListener);
    stopListening = () =>
      portal.removeEventListener('animationstart', record as EventListener);
  });
  try {
    await action();
    return await started;
  } finally {
    stopListening();
  }
}

/** The panel fades in over 160ms and out over 120ms, and never scales. */
export const FadeWithoutScale: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open fading dialog</Button>
      </DialogTrigger>
      <DialogContent
        title="Fading dialog"
        description="The panel changes only its opacity."
      />
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const portal = document.querySelector('[data-nx-portal]') as Element;
    await expect(portal).not.toBeNull();
    const opening = await panelFade(portal, 'nx-fade-in', () =>
      userEvent.click(
        within(canvasElement).getByRole('button', {
          name: 'Open fading dialog',
        })
      )
    );
    await expect(opening).toEqual({
      duration: '0.16s',
      easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      properties: ['opacity'],
    });
    const dialog = await within(document.body).findByRole('dialog');
    await expect(getComputedStyle(dialog).scale).toBe('none');

    const closing = await panelFade(portal, 'nx-fade-out', () =>
      userEvent.keyboard('{Escape}')
    );
    await expect(closing).toEqual({
      duration: '0.12s',
      easing: 'cubic-bezier(0.4, 0, 1, 1)',
      properties: ['opacity'],
    });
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
    await expect(dim.transitionDuration).toBe('0.12s');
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

/**
 * Pauses each layer in `portal` as its fade-out starts, so closing layers stay
 * mounted. `layers` lists the held layers. `release` lets them finish. The
 * listener lives on the story's own portal element, so it ends with the story.
 */
function holdFadeOuts(portal: Element) {
  const layers: Element[] = [];
  function hold(event: AnimationEvent) {
    if (event.animationName !== 'nx-fade-out') return;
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
            <Button size="sm" onClick={continueToConfirm}>
              Continue
            </Button>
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

    const fades = holdFadeOuts(first.parentElement as Element);
    await userEvent.click(
      within(first).getByRole('button', { name: 'Continue' })
    );
    await waitFor(() => expect(fades.layers).toContain(first));
    const next = await page.findByRole('dialog', { name: 'Confirm rotation' });
    // The first panel is still mounted, closing, and hidden by the new modal.
    await expect(first).toHaveAttribute('data-state', 'closed');
    await waitFor(() => expect(first).toHaveAttribute('aria-hidden', 'true'));

    const scrim = next.previousElementSibling as Element;
    await expect(scrim).toHaveAttribute('data-slot', 'dialog-overlay');
    await expect(getComputedStyle(scrim).backgroundColor).not.toBe(transparent);
    await expect(settledDim(first)).toBe('0');

    fades.release();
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
              <Button variant="secondary" size="sm">
                Cancel
              </Button>
            </DialogTrigger>
            <DialogContent
              size="sm"
              title="Discard changes?"
              description="Your edits to this webhook will be lost."
            >
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="secondary" size="sm">
                    Keep editing
                  </Button>
                </DialogClose>
                <Button variant="destructive" size="sm" onClick={discard}>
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

    const fades = holdFadeOuts(parent.parentElement as Element);
    await userEvent.click(
      within(child).getByRole('button', { name: 'Discard' })
    );
    // Both scrims and both panels are mounted, closing.
    await waitFor(() => expect(fades.layers).toHaveLength(4));
    await expect(parent).toHaveAttribute('data-state', 'closed');
    await expect(parent).toHaveAttribute('aria-hidden', 'true');
    await expect(child).toHaveAttribute('data-state', 'closed');
    await expect(getComputedStyle(childScrim).backgroundColor).toBe(
      transparent
    );
    await expect(settledDim(parent)).toBe('1');

    fades.release();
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
        <h3 className="nx:[margin:0_0_16px]">Dialog Trigger Variants</h3>
        <div className="nx:flex nx:gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Default Trigger</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Default Button Trigger</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Secondary Trigger</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Secondary Button Trigger</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost">Ghost Trigger</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Ghost Button Trigger</DialogTitle>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div>
        <h3 className="nx:[margin:0_0_16px]">Dialog with Footer Actions</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Open with Actions</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Action</DialogTitle>
              <DialogDescription>
                Are you sure you want to proceed with this action?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary" size="sm">
                  Cancel
                </Button>
              </DialogClose>
              <Button size="sm">Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div>
        <h3 className="nx:[margin:0_0_16px]">Dialog without Close Button</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Open without X</Button>
          </DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>No Close Button</DialogTitle>
              <DialogDescription>
                Close this dialog using the button below.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button size="sm">Got it</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  ),
};

// ============================================
// A11Y is tested automatically on ALL stories
// via addon-a11y with test: 'error'
// ============================================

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
            <Button size="sm">Done</Button>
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
    // The body does not scroll, so it is no tab stop.
    await expect(
      dialog.querySelector('[data-slot="dialog-body"]')
    ).not.toHaveAttribute('tabindex');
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
    await expect(composedBodyRef.current).toBe(
      dialog.querySelector('[data-slot="dialog-body"]')
    );
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expect(composedBodyRef.current).toBeNull();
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
    const header = dialog.querySelector(
      '[data-slot="dialog-header"]'
    ) as HTMLElement;
    await expect(header).toContainElement(close);
    // Alone in the header, the close action still sits at the end.
    await expect(closeGlyphInset(dialog)).toBeCloseTo(12, 1);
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
            <Button size="sm">Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Review connection',
    });
    const footer = dialog.querySelector(
      '[data-slot="dialog-footer"]'
    ) as HTMLElement;
    const meta = within(footer).getByText('1 connection');
    const done = within(footer).getByRole('button', { name: 'Done' });

    // Right to left: the close glyph takes the end (left) inset, the meta the
    // start (right) inset.
    await expect(closeGlyphInset(dialog)).toBeCloseTo(12, 1);
    await expect(meta.offsetLeft + meta.offsetWidth).toBe(
      footer.offsetLeft + footer.offsetWidth - 12
    );
    await expect(done.offsetLeft).toBe(footer.offsetLeft + 12);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

async function expectMaxWidth(
  canvasElement: HTMLElement,
  trigger: string,
  width: string
) {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: trigger })
  );
  const dialog = await within(document.body).findByRole('dialog');
  await expect(getComputedStyle(dialog).maxWidth).toBe(width);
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
        description="A 400px panel."
        body="warehouse.events"
      />
    </Dialog>
  ),
  play: ({ canvasElement }) =>
    expectMaxWidth(canvasElement, 'Open small dialog', '400px'),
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
        description="A 640px panel."
        body="warehouse.events"
      />
    </Dialog>
  ),
  play: ({ canvasElement }) =>
    expectMaxWidth(canvasElement, 'Open large dialog', '640px'),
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
            <Button size="sm">Done</Button>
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

// ============================================
// CLOSING, BODY TAB STOP AND KEYS
// ============================================

const testRunnerOnly = ['!dev', '!autodocs'];

/** Resolves with the element once every animation running on it has finished. */
async function settled(element: HTMLElement) {
  await Promise.all(
    element.getAnimations().map((animation) => animation.finished)
  );
  return element;
}

/** Opens the dialog from the trigger with this name and waits for it to settle. */
async function openFrom(canvasElement: HTMLElement, trigger: string) {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: trigger })
  );
  return settled(await page.findByRole('dialog'));
}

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

/** Presses keys with real keyboard input, which the browser routes as a person's. */
async function pressKeys(keys: string) {
  const { userEvent: realInput } = await import('vitest/browser');
  await realInput.keyboard(keys);
}

/**
 * Waits two frames. The browser moves focus off an element that stopped being
 * focusable when it next updates the rendering, so a focus check after this
 * sees it.
 */
async function afterFocusFixup() {
  for (let frame = 0; frame < 2; frame += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}

const saveLabel = fn();

function handleLabelSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  saveLabel();
}

/** A label form whose Save submits it. Cancel closes without saving. */
function LabelFormDialog() {
  const formId = React.useId();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Edit label</Button>
      </DialogTrigger>
      <DialogContent title="Edit pipeline label">
        <DialogBody>
          <form id={formId} onSubmit={handleLabelSubmit}>
            <Input aria-label="Label" defaultValue="orders-daily" />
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

/**
 * A closing panel takes no clicks. While it fades out after Cancel, a real
 * pointer click at Save's center does not reach Save, so it can't save. The
 * click skips Playwright's checks, which wait for an element that takes
 * pointer events.
 */
export const ClosingPanelTakesNoClicks: Story = {
  tags: testRunnerOnly,
  beforeEach: () => {
    saveLabel.mockClear();
  },
  render: () => <LabelFormDialog />,
  play: async ({ canvasElement }) => {
    const { userEvent: pointer } = await import('vitest/browser');
    const dialog = await openFrom(canvasElement, 'Edit label');
    const save = within(dialog).getByRole('button', { name: 'Save label' });
    const release = holdExit(dialog);
    try {
      await userEvent.click(
        within(dialog).getByRole('button', { name: 'Cancel' })
      );
      await expect(dialog).toHaveAttribute('data-state', 'closed');
      await expect(dialog.inert).toBe(true);
      await pointer.click(save, { force: true });
      await expect(saveLabel).not.toHaveBeenCalled();
    } finally {
      release();
    }
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

/**
 * A closing panel takes no keys. Focus stays in it while it fades out, so
 * Enter in the field would submit the form, and Enter or Space on Save would
 * press it. Once the panel is gone, focus returns to the trigger.
 */
export const ClosingPanelIgnoresKeys: Story = {
  tags: testRunnerOnly,
  beforeEach: () => {
    saveLabel.mockClear();
  },
  render: () => <LabelFormDialog />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Edit label',
    });
    for (const focused of ['Label', 'Save label']) {
      const dialog = await openFrom(canvasElement, 'Edit label');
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
          saveLabel,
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
 * Escape still closes it. A real input method is not tested.
 */
export const ComposingEscapeKeepsDialogOpen: Story = {
  beforeEach: () => {
    escapeHandler.mockClear();
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Name the pipeline</Button>
      </DialogTrigger>
      <DialogContent title="Name the pipeline" onEscapeKeyDown={escapeHandler}>
        <DialogBody>
          <Input aria-label="Pipeline name" defaultValue="注文の同期" />
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await openFrom(canvasElement, 'Name the pipeline');
    const field = within(dialog).getByRole('textbox', {
      name: 'Pipeline name',
    });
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

/**
 * A list of pipeline runs whose footer adds and removes rows. Its body holds
 * a fixed height, as a body at the panel's height cap does, so the rows change
 * what overflows without resizing the body.
 */
function GrowingRuns() {
  const [rows, setRows] = React.useState(1);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Open runs</Button>
      </DialogTrigger>
      <DialogContent title="Runs">
        <DialogBody className="nx:[height:120px]">
          {Array.from({ length: rows }, (_, row) => (
            <p key={row} className="nx:[margin:0]">
              {`Run ${row + 1}: orders_daily, 2,140 rows in 38 seconds.`}
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setRows(1)}>
            Fewer rows
          </Button>
          <Button onClick={() => setRows(12)}>More rows</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * The body's tab stop follows its content. Rows added while the body keeps
 * its size make it a stop, and rows removed take the stop away.
 */
export const BodyTabStopFollowsContent: Story = {
  render: () => <GrowingRuns />,
  play: async ({ canvasElement }) => {
    const dialog = await openFrom(canvasElement, 'Open runs');
    const body = dialog.querySelector('[data-slot="dialog-body"]') as Element;
    const height = body.getBoundingClientRect().height;
    await expect(body).not.toHaveAttribute('tabindex');

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'More rows' })
    );
    await expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
    await expect(body.getBoundingClientRect().height).toBe(height);
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Fewer rows' })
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
  render: () => <GrowingRuns />,
  play: async ({ canvasElement }) => {
    const dialog = await openFrom(canvasElement, 'Open runs');
    const body = dialog.querySelector(
      '[data-slot="dialog-body"]'
    ) as HTMLElement;
    const fewer = within(dialog).getByRole('button', { name: 'Fewer rows' });
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'More rows' })
    );
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));
    body.focus();
    await expect(body).toHaveFocus();

    // `click()` changes the rows without moving focus.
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

const heldEnterChanges = fn();
const saveHost = fn();

function handleHostSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  saveHost();
}

/** One dialog opens on its Close, the other on a form's field. */
function HeldEnterDialogs() {
  const fieldRef = React.useRef<HTMLInputElement>(null);
  const formId = React.useId();

  function focusField(event: Event) {
    event.preventDefault();
    fieldRef.current?.focus();
  }

  return (
    <div className="nx:flex nx:[gap:8px]">
      <Dialog onOpenChange={heldEnterChanges}>
        <DialogTrigger asChild>
          <Button variant="secondary">View pipeline</Button>
        </DialogTrigger>
        <DialogContent
          title="Pipeline details"
          description="Syncs orders_daily every 15 minutes."
        />
      </Dialog>
      <Dialog onOpenChange={heldEnterChanges}>
        <DialogTrigger asChild>
          <Button variant="secondary">Edit host</Button>
        </DialogTrigger>
        <DialogContent
          title="Edit host"
          description="The new host applies to this pipeline only."
          onOpenAutoFocus={focusField}
        >
          <DialogBody>
            <form id={formId} onSubmit={handleHostSubmit}>
              <Input
                ref={fieldRef}
                aria-label="Host"
                defaultValue="db.internal"
              />
            </form>
          </DialogBody>
          <DialogFooter>
            <Button type="submit" form={formId}>
              Save host
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/**
 * Holding Enter on a trigger opens its dialog once. The key's repeats then
 * reach what has focus in the dialog. They neither press its Close nor submit
 * its form. Real keys only: Storybook's synthetic keys never repeat.
 */
export const HeldEnterOpensOnce: Story = {
  tags: testRunnerOnly,
  beforeEach: () => {
    heldEnterChanges.mockClear();
    saveHost.mockClear();
  },
  render: () => <HeldEnterDialogs />,
  play: async ({ canvasElement }) => {
    const { userEvent: keys } = await import('vitest/browser');
    const canvas = within(canvasElement);

    canvas.getByRole('button', { name: 'View pipeline' }).focus();
    await keys.keyboard('{Enter>6}');
    const details = await page.findByRole('dialog', {
      name: 'Pipeline details',
    });
    await expect(
      within(details).getByRole('button', { name: 'Close' })
    ).toHaveFocus();
    await keys.keyboard('{/Enter}');
    await expect(details).toHaveAttribute('data-state', 'open');
    await expect(heldEnterChanges.mock.calls).toEqual([[true]]);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(details).not.toBeInTheDocument());

    heldEnterChanges.mockClear();
    canvas.getByRole('button', { name: 'Edit host' }).focus();
    await keys.keyboard('{Enter>6}');
    const host = await page.findByRole('dialog', { name: 'Edit host' });
    await expect(
      within(host).getByRole('textbox', { name: 'Host' })
    ).toHaveFocus();
    await keys.keyboard('{/Enter}');
    await expect(host).toHaveAttribute('data-state', 'open');
    await expect(heldEnterChanges.mock.calls).toEqual([[true]]);
    await expect(saveHost).not.toHaveBeenCalled();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(host).not.toBeInTheDocument());
  },
};

/** A Dialog that refuses to close while its save is pending. */
function PendingSaveDialog() {
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog open={open} onOpenChange={(next) => next && setOpen(true)}>
      <DialogTrigger asChild>
        <Button variant="secondary">Edit pending note</Button>
      </DialogTrigger>
      <DialogContent
        title="Pending note"
        description="Wait for the save, or discard the note to close."
      >
        <DialogBody>
          <Input aria-label="Note" defaultValue="Backfill after the deploy." />
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Discard
          </Button>
          <Button loading>Save note</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * A press on the scrim never moves focus. When the dialog refuses to close,
 * focus stays on the control that had it, the field or the pending Save.
 * Real pointer presses only: a synthetic click doesn't move focus the way the
 * browser does.
 */
export const ScrimPressKeepsFocus: Story = {
  tags: testRunnerOnly,
  render: () => <PendingSaveDialog />,
  play: async ({ canvasElement }) => {
    const { userEvent: pointer } = await import('vitest/browser');
    const dialog = await openFrom(canvasElement, 'Edit pending note');
    const scrim = dialog.previousElementSibling as HTMLElement;
    await expect(scrim).toHaveAttribute('data-slot', 'dialog-overlay');
    const field = within(dialog).getByRole('textbox', { name: 'Note' });
    const save = within(dialog).getByRole('button', { name: 'Save note' });
    for (const control of [field, save]) {
      control.focus();
      await pointer.click(scrim, { position: { x: 4, y: 4 } });
      await expect(dialog).toHaveAttribute('data-state', 'open');
      await expect(control).toHaveFocus();
    }
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Discard' })
    );
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

// ============================================
// HEADER AND FOOTER REACH
// ============================================

type Box = { left: number; top: number; right: number; bottom: number };

/** The named slot inside `root`. */
const part = (root: ParentNode, slot: string) =>
  root.querySelector<HTMLElement>(`[data-slot="${slot}"]`) as HTMLElement;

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

/** `box` grown by `by` on every side. */
const grown = (box: Box, by: number): Box => ({
  left: box.left - by,
  top: box.top - by,
  right: box.right + by,
  bottom: box.bottom + by,
});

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
      <DialogContent title="Run history" description="Every run of the sync.">
        <DialogBody>
          {Array.from({ length: 60 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              {`Run {4812 - i}: orders_daily, 2,140 rows in 38 seconds.`}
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
    const dialog = await openFrom(canvasElement, 'Open run history');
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
    await expect(scroll.scrollTop).toBe(0);
    await expect(header.getBoundingClientRect().top).toBe(headerTop);
    await expect(footer.getBoundingClientRect().bottom).toBe(footerBottom);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

const narrowTitle =
  'Rename the orders-daily pipeline that syncs Postgres to the warehouse';

/**
 * At a 320px viewport with 200% text, the header and footer leave the body no
 * room. The panel's scroll area then scrolls, so every footer action stays
 * reachable, by scrolling and by Tab, with its focus ring in view.
 */
export const NarrowLargeTextReachesFooter: Story = {
  parameters: { systemScope: false },
  render: () => (
    <SystemScope mode="light" preferences={{ uiFontSize: 28 }}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="secondary">Open narrow rename</Button>
        </DialogTrigger>
        <DialogContent
          title={narrowTitle}
          description="The new name shows in the pipeline list, in every run of this pipeline and in each alert about its runs. Dashboards and saved queries that use the old name keep working until the next deploy."
        >
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary">Cancel</Button>
            </DialogClose>
            <Button>Rename pipeline</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const { page: browserPage } = await import('vitest/browser');
    const restore = { width: window.innerWidth, height: window.innerHeight };
    await browserPage.viewport(320, 640);
    try {
      await expect(document.documentElement.clientWidth).toBe(320);
      const dialog = await openFrom(canvasElement, 'Open narrow rename');

      // The panel fits the viewport.
      await expectInside(
        dialog.getBoundingClientRect(),
        { left: 0, top: 0, right: 320, bottom: 640 },
        'panel'
      );

      // The header and footer overflow the panel, so its scroll area scrolls.
      const scroll = part(dialog, 'dialog-scroll');
      await expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight);

      // Each footer action scrolls into view inside the panel.
      const actions = [
        within(dialog).getByRole('button', { name: 'Cancel' }),
        within(dialog).getByRole('button', { name: 'Rename pipeline' }),
      ];
      for (const action of actions) {
        scroll.scrollTop = 0;
        action.scrollIntoView({ block: 'nearest' });
        await expectInside(
          action.getBoundingClientRect(),
          visibleBox(scroll),
          `${action.textContent} in view`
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
    } finally {
      await browserPage.viewport(restore.width, restore.height);
    }
  },
};
