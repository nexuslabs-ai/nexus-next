import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { LookScope } from '../../looks/look-scope';
import { Button } from '../button/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../dropdown-menu/dropdown-menu';
import { Input } from '../input/input';
import { Label } from '../label/label';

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
} from './dialog';

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  decorators: [
    (Story) => (
      <LookScope mode="light">
        <Story />
      </LookScope>
    ),
  ],
  parameters: {
    authoredLook: true,
    layout: 'padded',
    docs: {
      description: {
        component:
          'Dialog opens a modal for a task that interrupts the page. The user can dismiss it without making a choice.\n\n- If the user must confirm or cancel a consequential action, use AlertDialog.\n- For a panel at the screen edge, such as settings or filters, use Sheet.\n- For a mobile-style panel with drag-to-dismiss, use Drawer.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Dialog>;

// ============================================
// BASIC STORIES
// ============================================

export const Default: Story = {
  tags: ['docs'],
  render: (_args) => (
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
          <p className="nx:typography-body-default nx:text-foreground">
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
          <DialogBody className="nx:grid nx:gap-4 nx:py-4">
            <div className="nx:grid nx:grid-cols-4 nx:items-center nx:gap-4">
              <Label htmlFor={nameId} className="nx:justify-end">
                Name
              </Label>
              <Input
                id={nameId}
                defaultValue="John Doe"
                className="nx:col-span-3"
              />
            </div>
            <div className="nx:grid nx:grid-cols-4 nx:items-center nx:gap-4">
              <Label htmlFor={usernameId} className="nx:justify-end">
                Username
              </Label>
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
  render: (_args) => (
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
  render: (_args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Terms & Conditions</Button>
      </DialogTrigger>
      <DialogContent className="nx:max-h-[300px]">
        <DialogHeader>
          <DialogTitle>Terms of Service</DialogTitle>
          <DialogDescription>
            Please read the following terms carefully.
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="nx:space-y-4 nx:typography-label-default nx:text-foreground">
          {Array.from({ length: 10 }).map((_, i) => (
            <p key={i}>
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
};

export const ViewportBoundContent: Story = {
  render: (_args) => (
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
        <DialogBody className="nx:space-y-4 nx:typography-label-default nx:text-foreground">
          {Array.from({ length: 16 }).map((_, i) => (
            <p key={i}>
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
  render: (_args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open invite dialog</Button>
      </DialogTrigger>
      <DialogContent
        title="Invite teammate"
        description="Send an invitation to a teammate and assign their first workspace role."
        body={
          <p className="nx:typography-body-default nx:text-foreground">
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
  render: (_args) => (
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

    // Dialog should not be visible initially
    const trigger = canvas.getByRole('button', { name: 'Open Dialog' });
    await expect(trigger).toBeInTheDocument();

    // Open the dialog
    await userEvent.click(trigger);

    // Dialog content should now be visible (in document body)
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toHaveAttribute('data-slot', 'dialog-content');

    // Title should be visible
    const title = within(dialog).getByText('Interaction Test');
    await expect(title).toBeInTheDocument();

    // Close the dialog using the footer button (not the X button which also has "Close" sr-only text)
    const dismissButton = within(dialog).getByRole('button', {
      name: 'Dismiss',
    });
    await userEvent.click(dismissButton);

    await waitFor(() => expect(dialog).not.toBeInTheDocument());

    // Reopen and close with the corner close button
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
  render: (_args) => (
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

    // Open dialog by clicking the trigger
    const trigger = canvas.getByRole('button', { name: 'Open Dialog' });
    await userEvent.click(trigger);

    // Dialog should be open
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog).toBeInTheDocument();

    // Close with Escape key
    await userEvent.keyboard('{Escape}');

    // Wait for dialog to be removed from DOM
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

export const WithDataAttributes: Story = {
  render: (_args) => (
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
          <p className="nx:typography-body-default">Content here</p>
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

    // Open the dialog
    const trigger = canvas.getByRole('button', { name: 'Open Dialog' });
    await userEvent.click(trigger);

    // Wait for dialog to be visible
    await within(document.body).findByRole('dialog');

    // Check data-slot attributes using querySelector on document body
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

    const content = document.querySelector('[data-slot="dialog-content"]');
    await expect(content).toHaveAttribute('data-variant', 'default');
    await expect(content).toHaveAttribute('data-orientation', 'horizontal');
    await expect(content).toHaveAttribute('data-size', 'default');
    await expect(
      document.querySelector('[data-slot="dialog-header"]')
    ).toContainElement(
      document.querySelector('[data-slot="dialog-close-button"]')
    );
    await expect(
      document.querySelector('[data-slot="dialog-body"]')
    ).toHaveAttribute('tabindex', '0');

    // Close the dialog
    await userEvent.keyboard('{Escape}');
  },
};

export const CloseButtonFocus: Story = {
  render: (_args) => (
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
// NESTED OVERLAY STACKING (z-index layering)
// ============================================

/**
 * Verifies the z-index layering contract: a DropdownMenu opened inside a Dialog
 * must render *above* the dialog (popover z=70 > modal z=50) so the menu stays
 * usable when nested. See issue #91.
 */
export const NestedOverlayStacking: Story = {
  render: (_args) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open stacking dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nested overlay stacking</DialogTitle>
          <DialogDescription>
            The dropdown below must appear above this dialog.
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Open menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);

    // Open the dialog (modal layer).
    await userEvent.click(
      canvas.getByRole('button', { name: 'Open stacking dialog' })
    );
    const dialog = await body.findByRole('dialog');
    await expect(dialog).toHaveAttribute('data-slot', 'dialog-content');

    // Open the dropdown nested inside the dialog (popover layer).
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Open menu' })
    );
    const menu = await body.findByRole('menu');
    await expect(menu).toHaveClass('nx:z-popover');
    await expect(
      within(menu).getByRole('menuitem', { name: 'Profile' })
    ).toBeInTheDocument();

    // The popover layer must stack above the modal layer.
    const zIndexOf = (el: Element) => Number(getComputedStyle(el).zIndex);
    await expect(zIndexOf(menu)).toBeGreaterThan(zIndexOf(dialog));

    // Cleanup: close the menu, then the dialog.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.querySelector('[role="menu"]')).toBeNull();
    });
    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(document.querySelector('[role="dialog"]')).toBeNull();
    });
  },
};

// ============================================
// ALL VARIANTS GRID
// ============================================

export const AllVariants: Story = {
  render: (_args) => (
    <div className="nx:flex nx:flex-col nx:gap-8">
      <div>
        <h3 className="nx:text-foreground nx:mb-4 nx:typography-label-default">
          Dialog Trigger Variants
        </h3>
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
        <h3 className="nx:text-foreground nx:mb-4 nx:typography-label-default">
          Dialog with Footer Actions
        </h3>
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
        <h3 className="nx:text-foreground nx:mb-4 nx:typography-label-default">
          Dialog without Close Button
        </h3>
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
  parameters: {
    layout: 'padded',
  },
};

// ============================================
// A11Y is tested automatically on ALL stories
// via addon-a11y with test: 'error'
// ============================================

// The dialog renders into document.body, outside the story canvas.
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
    await userEvent.tab();
    await expect(
      dialog.querySelector('[data-slot="dialog-body"]')
    ).toHaveFocus();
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
    const hosts = document.querySelectorAll('[data-look-portal]').length;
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
      await expect(
        document.querySelectorAll('[data-look-portal]')
      ).toHaveLength(hosts);
    }
  },
};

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
};
export const Large: Story = {
  ...Small,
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
};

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
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Connection details',
    });
    await expect(dialog).toHaveAccessibleDescription(
      'Review the destination before continuing.'
    );
    await expect(within(dialog).getByRole('textbox')).toHaveAccessibleName(
      'Destination'
    );
  },
};
export const DarkOpenAccessibility: Story = {
  ...OpenAccessibility,
  decorators: [
    (Story) => (
      <LookScope mode="dark">
        <Story />
      </LookScope>
    ),
  ],
};
