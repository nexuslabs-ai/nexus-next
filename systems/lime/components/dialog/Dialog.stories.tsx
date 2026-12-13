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

/** `--nx-color-background` as the generated tokens' dark block writes it. */
const darkBackground =
  /\[data-nx-scope\]\.dark \{[^}]*--nx-color-background: ([^;]+);/.exec(
    tokensCss
  )?.[1];

// ============================================
// BASIC STORIES
// ============================================

export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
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
            <Button variant="outline">Cancel</Button>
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
          <DialogBody className="nx:grid nx:gap-4">
            <div className="nx:grid nx:grid-cols-4 nx:items-center nx:gap-4">
              <label htmlFor={nameId} className="nx:text-end">
                Name
              </label>
              <Input
                id={nameId}
                defaultValue="John Doe"
                className="nx:col-span-3"
              />
            </div>
            <div className="nx:grid nx:grid-cols-4 nx:items-center nx:gap-4">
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
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>No Close Button</DialogTitle>
          <DialogDescription>
            This dialog has no close button in the corner. Use the buttons below
            to close.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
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
        <Button variant="outline">Terms & Conditions</Button>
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
            <Button variant="outline">Decline</Button>
          </DialogClose>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  // A body that scrolls is a tab stop, so keyboard users can scroll it. It
  // shows the focus outline.
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Terms & Conditions' })
    );
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Terms of Service',
    });
    const body = dialog.querySelector('[data-slot="dialog-body"]') as Element;
    const close = within(dialog).getByRole('button', { name: 'Close' });
    await waitFor(() => expect(close).toHaveFocus());
    await expect(body).toHaveAttribute('tabindex', '0');
    await userEvent.tab();
    await expect(body).toHaveFocus();
    await expect(getComputedStyle(body).outlineStyle).toBe('solid');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
  },
};

export const ViewportBoundContent: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open viewport-bound dialog</Button>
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
            <Button variant="outline">Close viewport-bound dialog</Button>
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
        <Button variant="outline">Open invite dialog</Button>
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
            <Button variant="outline">Cancel</Button>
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
        <Button variant="outline">Open Dialog</Button>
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
            <Button>Dismiss</Button>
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

    // Reopen and close with the corner close button.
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
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Keyboard Test</DialogTitle>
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
        <Button variant="outline">Open Dialog</Button>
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
            <Button>Close</Button>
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

    // Offsets ignore the opening scale. Each distance is from the panel's outer edge.
    const header = content.querySelector(
      '[data-slot="dialog-header"]'
    ) as HTMLElement;
    const close = content.querySelector(
      '[data-slot="dialog-close-button"]'
    ) as HTMLElement;
    await expect(getComputedStyle(content).borderTopStyle).toBe('solid');
    await expect(getComputedStyle(content).borderTopWidth).toBe('1px');
    await expect(header.offsetLeft + content.clientLeft).toBe(24);
    await expect(header.offsetTop + content.clientTop).toBe(24);
    await expect(close.offsetTop + content.clientTop).toBe(12);
    await expect(
      content.offsetWidth -
        content.clientLeft -
        close.offsetLeft -
        close.offsetWidth
    ).toBe(12);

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
        <Button variant="outline">Open focus dialog</Button>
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
        <Button variant="outline">Open stacking dialog</Button>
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
              <Button variant="outline">Open second dialog</Button>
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
              <Button variant="outline">Outline Trigger</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Outline Button Trigger</DialogTitle>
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
        </div>
      </div>

      <div>
        <h3 className="nx:[margin:0_0_16px]">Dialog with Footer Actions</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open with Actions</Button>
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
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div>
        <h3 className="nx:[margin:0_0_16px]">Dialog without Close Button</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open without X</Button>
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
                <Button>Got it</Button>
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
        <Button variant="outline">Edit profile</Button>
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
    await expect(
      dialog.querySelector('[data-slot="dialog-header"]')
    ).toContainElement(close);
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
    const close = within(dialog).getByRole('button', { name: 'Close' });
    const footer = dialog.querySelector(
      '[data-slot="dialog-footer"]'
    ) as HTMLElement;
    const meta = within(footer).getByText('1 connection');
    const done = within(footer).getByRole('button', { name: 'Done' });

    // Right to left: the close button takes the end (left) edge, the meta the start (right) edge.
    await expect(close.offsetLeft + dialog.clientLeft).toBe(12);
    await expect(meta.offsetLeft + meta.offsetWidth).toBe(
      footer.offsetLeft + footer.offsetWidth
    );
    await expect(done.offsetLeft).toBe(footer.offsetLeft);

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
        description="A 384px panel."
        body="warehouse.events"
      />
    </Dialog>
  ),
  play: ({ canvasElement }) =>
    expectMaxWidth(canvasElement, 'Open small dialog', '384px'),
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
        <Button variant="outline">Edit label</Button>
      </DialogTrigger>
      <DialogContent title="Edit connection label">
        <DialogBody>
          <form id={formId} onSubmit={handleLabelSubmit}>
            <Input aria-label="Label" defaultValue="warehouse.events" />
          </form>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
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
        <Button variant="outline">Name the connection</Button>
      </DialogTrigger>
      <DialogContent
        title="Name the connection"
        onEscapeKeyDown={escapeHandler}
      >
        <DialogBody>
          <Input aria-label="Connection name" defaultValue="倉庫イベント" />
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await openFrom(canvasElement, 'Name the connection');
    const field = within(dialog).getByRole('textbox', {
      name: 'Connection name',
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
 * A list of synced tables whose footer adds and removes rows. Its body holds
 * a fixed height, as a body at the panel's height cap does, so the rows change
 * what overflows without resizing the body.
 */
function GrowingTables() {
  const [rows, setRows] = React.useState(1);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open synced tables</Button>
      </DialogTrigger>
      <DialogContent title="Synced tables">
        <DialogBody className="nx:[height:120px]">
          {Array.from({ length: rows }, (_, row) => (
            <p key={row} className="nx:[margin:0]">
              {`Table ${row + 1}: orders_daily, replicated every 15 minutes.`}
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <Button variant="outline" onClick={() => setRows(1)}>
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
  render: () => <GrowingTables />,
  play: async ({ canvasElement }) => {
    const dialog = await openFrom(canvasElement, 'Open synced tables');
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
  render: () => <GrowingTables />,
  play: async ({ canvasElement }) => {
    const dialog = await openFrom(canvasElement, 'Open synced tables');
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
          <Button variant="outline">View connection</Button>
        </DialogTrigger>
        <DialogContent
          title="Connection details"
          description="Replicates orders_daily every 15 minutes."
        />
      </Dialog>
      <Dialog onOpenChange={heldEnterChanges}>
        <DialogTrigger asChild>
          <Button variant="outline">Edit host</Button>
        </DialogTrigger>
        <DialogContent
          title="Edit host"
          description="The new host applies to this connection only."
          onOpenAutoFocus={focusField}
        >
          <DialogBody>
            <form id={formId} onSubmit={handleHostSubmit}>
              <Input
                ref={fieldRef}
                aria-label="Host"
                defaultValue="db.example.com"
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

    canvas.getByRole('button', { name: 'View connection' }).focus();
    await keys.keyboard('{Enter>6}');
    const details = await page.findByRole('dialog', {
      name: 'Connection details',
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
        <Button variant="outline">Edit pending note</Button>
      </DialogTrigger>
      <DialogContent
        title="Pending note"
        description="Wait for the save, or discard the note to close."
      >
        <DialogBody>
          <Input aria-label="Note" defaultValue="Check the warehouse grants." />
        </DialogBody>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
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
        <Button variant="outline">Open run history</Button>
      </DialogTrigger>
      <DialogContent title="Run history" description="Every run of the sync.">
        <DialogBody>
          {Array.from({ length: 60 }).map((_, i) => (
            <p key={i} className="nx:[margin:0]">
              {`Table {i + 1}: orders_daily, replicated every 15 minutes.`}
            </p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close history</Button>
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
  'Rename the warehouse connection that every nightly export pipeline uses';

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
          <Button variant="outline">Open narrow rename</Button>
        </DialogTrigger>
        <DialogContent
          title={narrowTitle}
          description="The new name shows in the connection list, in every pipeline that uses this warehouse and in each alert about its runs."
        >
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Rename connection</Button>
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
        within(dialog).getByRole('button', { name: 'Rename connection' }),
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
