import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { SystemScope } from '../../scope/scope.tsx';
import { Dialog, DialogBody, DialogContent } from '../dialog/dialog.tsx';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from './input-group.tsx';

function Icon({
  path,
  ...props
}: React.ComponentProps<'svg'> & { path: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      {...props}
    >
      <path d={path} />
    </svg>
  );
}
const MagnifyingGlassIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon path="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM11 11l3.5 3.5" {...props} />
);
const EnvelopeIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon path="M2 3.5h12v9H2zM2.5 4l5.5 4.5L13.5 4" {...props} />
);
const EyeIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon
    path="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8zM8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"
    {...props}
  />
);
const XIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon path="M3.5 3.5l9 9M12.5 3.5l-9 9" {...props} />
);

const meta: Meta<typeof InputGroup> = {
  title: 'Components/InputGroup',
  component: InputGroup,
  parameters: {
    docs: {
      description: {
        component:
          'InputGroup frames an input or textarea with icons, text, buttons or key hints in one field. Use it for search boxes, URL prefixes and inline actions. For a plain field, use Input.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof InputGroup>;

// A search field: a leading icon addon and the input.
export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search…" />
    </InputGroup>
  ),
};

// A trailing button addon.
export const WithButton: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: "Add a trailing button for an action on the field's value.",
      },
    },
  },
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupInput aria-label="Email" placeholder="you@example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Subscribe</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

// A text prefix addon.
export const WithText: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story:
          'Show a fixed text prefix, such as a URL scheme, before the input.',
      },
    },
  },
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Site URL" placeholder="nxds.dev" />
    </InputGroup>
  ),
};

// Addons at each alignment — inline start/end and stacked block start/end.
export const Alignments: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Place addons at the start, end, top or bottom of the field.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <EnvelopeIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput aria-label="Email" placeholder="you@example.com" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Search" placeholder="Search projects" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Clear">
            <XIcon aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon align="block-start">
          <InputGroupText>Bio</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Bio" placeholder="A few words about you" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          aria-label="Status"
          placeholder="What are you working on?"
        />
        <InputGroupAddon align="block-end">
          <InputGroupText>0 / 200</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

// The compact in-field button sizes.
export const ButtonSizes: Story = {
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupInput aria-label="Text buttons" placeholder="xs / sm" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="xs">xs</InputGroupButton>
          <InputGroupButton size="sm">sm</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Icon buttons" placeholder="icon sizes" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Show">
            <EyeIcon aria-hidden />
          </InputGroupButton>
          <InputGroupButton size="icon-sm" aria-label="Clear">
            <XIcon aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');

    await document.fonts.ready;
    for (const button of buttons) {
      await expect(getComputedStyle(button).paddingTop).toBe('0px');
      await expect(getComputedStyle(button).paddingBottom).toBe('0px');
      await expect(button.getBoundingClientRect().height).toBe(32);
    }
  },
};

// A textarea with a stacked footer addon.
export const WithTextarea: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: { story: 'Pair a textarea with a footer addon below it.' },
    },
  },
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupTextarea aria-label="Message" placeholder="Your message…" />
      <InputGroupAddon align="block-end">
        <InputGroupText>Markdown supported</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Message',
    });
    await userEvent.type(textarea, 'Release notes');
    await expect(textarea).toHaveValue('Release notes');
  },
};

// The group is a role=group field; control, addon, text, and button carry
// data-slot hooks, and the control mirrors Input's data-size.
export const WithDataAttributes: Story = {
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Site URL" placeholder="nxds.dev" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton aria-label="Clear">Clear</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('[data-slot="input-group"]');
    await expect(group).toBeInTheDocument();
    await expect(group).toHaveAttribute('role', 'group');
    await expect(
      canvasElement.querySelector('[data-slot="input-group-addon"]')
    ).toBeInTheDocument();
    await expect(
      canvasElement.querySelector('[data-slot="input-group-text"]')
    ).toBeInTheDocument();

    const control = canvasElement.querySelector(
      '[data-slot="input-group-control"]'
    );
    await expect(control).toBeInTheDocument();
    await expect(control).toHaveAttribute('data-size', 'default');

    const button = canvasElement.querySelector(
      '[data-slot="input-group-button"]'
    );
    await expect(button).toBeInTheDocument();
    await expect(button).toHaveAttribute('data-size', 'xs');
  },
};

// Clicking an in-field button fires its handler (event bubbles to the group).
export const ClickInteraction: Story = {
  args: { onClick: fn() },
  render: (args) => (
    <InputGroup className="nx:w-80" onClick={args.onClick}>
      <InputGroupInput aria-label="Email" placeholder="you@example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Subscribe</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

// Typing into the control updates its value.
export const KeyboardInteraction: Story = {
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search…" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Search' });
    await userEvent.type(input, 'nxds');
    await expect(input).toHaveValue('nxds');
  },
};

// The group draws the error edge; the inner control draws none.
export const Invalid: Story = {
  render: () => (
    <InputGroup className="nx:w-80" data-testid="ig-invalid">
      <InputGroupInput aria-label="Email" aria-invalid defaultValue="jane@" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByTestId('ig-invalid');
    const input = canvas.getByRole('textbox', { name: 'Email' });
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(getComputedStyle(group).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(input).borderTopWidth).toBe('0px');
  },
};

// A disabled control dims the group through :has() on its input.
export const Disabled: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Disable the control and the group dims along with it.',
      },
    },
  },
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupInput
        aria-label="Email"
        placeholder="you@example.com"
        disabled
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton disabled>Subscribe</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Email' });
    await expect(input).toBeDisabled();
    await expect(
      canvas.getByRole('button', { name: 'Subscribe' })
    ).toBeDisabled();
    const group = input.closest('[data-slot="input-group"]') as Element;
    await expect(getComputedStyle(group).cursor).toBe('not-allowed');
  },
};

// A disabled or pending button leaves its group enabled. A pending button is
// busy, not natively disabled, so it keeps focus.
export const DisabledButtonOnly: Story = {
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-4">
      {[
        { label: 'Enabled', disabled: false, loading: false },
        { label: 'Disabled button', disabled: true, loading: false },
        { label: 'Pending button', disabled: false, loading: true },
      ].map(({ label, disabled, loading }) => (
        <InputGroup key={label} aria-label={label}>
          <InputGroupInput aria-label="Email" defaultValue="jane@example.com" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton disabled={disabled} loading={loading}>
              Subscribe
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const enabled = canvas.getByRole('group', { name: 'Enabled' });
    const enabledStyle = getComputedStyle(enabled);
    const enabledText = getComputedStyle(within(enabled).getByRole('textbox'));
    await expect(
      within(canvas.getByRole('group', { name: 'Disabled button' })).getByRole(
        'button'
      )
    ).toBeDisabled();
    // A pending button is busy, not natively disabled, so it keeps focus.
    const pending = within(
      canvas.getByRole('group', { name: 'Pending button' })
    ).getByRole('button');
    await expect(pending).not.toBeDisabled();
    await expect(pending).toHaveAttribute('aria-disabled', 'true');
    await expect(pending).toHaveAttribute('aria-busy', 'true');
    for (const name of ['Disabled button', 'Pending button']) {
      const group = canvas.getByRole('group', { name });
      const style = getComputedStyle(group);
      await expect(style.backgroundColor).toBe(enabledStyle.backgroundColor);
      await expect(style.borderTopColor).toBe(enabledStyle.borderTopColor);
      await expect(style.cursor).toBe(enabledStyle.cursor);
      await expect(style.cursor).not.toBe('not-allowed');
      await expect(
        getComputedStyle(within(group).getByRole('textbox')).color
      ).toBe(enabledText.color);
    }
  },
};

export const StateMatrix: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Compose every field state from InputGroup parts, with no `aria-invalid` on warning and a Spinner addon for loading.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:w-[420px] nx:flex-col nx:gap-4">
      <div className="nx:grid nx:gap-1.5">
        <span className="nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Default
        </span>
        <InputGroup>
          <InputGroupInput
            aria-label="Default email"
            placeholder="jane@example.com"
          />
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-1.5">
        <span className="nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Read-only
        </span>
        <InputGroup>
          <InputGroupInput
            aria-label="Read-only email"
            aria-describedby="state-readonly-message"
            defaultValue="jane@example.com"
            readOnly
          />
          <InputGroupAddon align="block-end">
            <InputGroupText id="state-readonly-message">
              Submitted value; selectable, focusable, and not editable here.
            </InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-1.5">
        <span className="nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Disabled
        </span>
        <InputGroup>
          <InputGroupInput
            aria-label="Disabled email"
            defaultValue="jane@example.com"
            disabled
          />
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-1.5">
        <span className="nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Warning
        </span>
        <InputGroup>
          <InputGroupInput
            aria-label="Warning email"
            aria-describedby="state-warning-message"
            defaultValue="jane@contractor.example"
          />
          <InputGroupAddon align="block-end">
            <InputGroupText id="state-warning-message">
              External domain. You can continue after review.
            </InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-1.5">
        <span className="nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Error
        </span>
        <InputGroup>
          <InputGroupInput
            aria-label="Invalid email"
            aria-errormessage="state-error-message"
            aria-invalid
            defaultValue="jane@"
          />
          <InputGroupAddon align="block-end">
            <InputGroupText
              id="state-error-message"
              role="alert"
              className="nx:[color:var(--nx-color-error-subtle-foreground)]"
            >
              Enter a complete email address.
            </InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-1.5">
        <span className="nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Loading
        </span>
        <InputGroup data-testid="state-loading-group" aria-busy="true">
          <InputGroupInput
            aria-label="Loading username"
            aria-describedby="state-loading-message"
            defaultValue="janedoe"
          />
          <InputGroupAddon align="inline-end">
            <span
              role="status"
              aria-label="Checking username"
              className="nx:spinner nx:[color:var(--nx-color-muted-foreground)]"
            />
          </InputGroupAddon>
          <InputGroupAddon align="block-end">
            <InputGroupText id="state-loading-message">
              Checking availability...
            </InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const readOnly = canvas.getByRole('textbox', { name: 'Read-only email' });
    const disabled = canvas.getByRole('textbox', { name: 'Disabled email' });
    const warning = canvas.getByRole('textbox', { name: 'Warning email' });
    const error = canvas.getByRole('textbox', { name: 'Invalid email' });

    await expect(readOnly).toHaveAttribute('readonly');
    await expect(readOnly).not.toBeDisabled();
    await expect(disabled).toBeDisabled();
    await expect(warning).not.toHaveAttribute('aria-invalid');
    await expect(warning).toHaveAttribute(
      'aria-describedby',
      'state-warning-message'
    );
    await expect(error).toHaveAttribute('aria-invalid', 'true');
    await expect(error).toHaveAttribute(
      'aria-errormessage',
      'state-error-message'
    );
    await expect(canvas.getByTestId('state-loading-group')).toHaveAttribute(
      'aria-busy',
      'true'
    );
    await expect(
      canvas.getByRole('status', { name: 'Checking username' })
    ).toBeInTheDocument();
  },
};

// The three sizes — sm / default (implicit) / lg — match standalone Input.
export const Sizes: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Match the height of a standalone Input at each control size.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          size="sm"
          aria-label="Search, small"
          placeholder="Search"
        />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search, default" placeholder="Search" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          size="lg"
          aria-label="Search, large"
          placeholder="Search"
        />
      </InputGroup>
    </div>
  ),
};

// A trailing keyboard hint stays inside its grouped field.
export const WithKbd: Story = {
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupInput aria-label="Search" placeholder="Search…" />
      <InputGroupAddon align="inline-end" data-testid="ig-kbd-addon">
        <kbd>⌘K</kbd>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const addon = canvas.getByTestId('ig-kbd-addon');
    const group = addon.closest('[data-slot="input-group"]');
    if (!group) throw new Error('Missing input group');
    await expect(addon.getBoundingClientRect().right).toBeLessThanOrEqual(
      group.getBoundingClientRect().right
    );
  },
};

// At twice the UI text size, a 272px column (a 320px viewport less 24px each
// side) cannot fit a text prefix, a 96px control and an action on one row. The
// action wraps onto its own row at the field's end, so the control keeps at
// least 96px.
export const NarrowLargerText: Story = {
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ uiFontSize: 28 }}>
        <Story />
      </SystemScope>
    ),
  ],
  render: () => (
    <div className="nx:[width:272px]">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Host" defaultValue="warehouse.example" />
        <InputGroupAddon align="inline-end" data-testid="ig-action-addon">
          <InputGroupButton>Copy</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await document.fonts.ready;
    const control = canvas.getByRole('textbox', { name: 'Host' });
    const addon = canvas.getByTestId('ig-action-addon').getBoundingClientRect();
    const group = control.closest('[data-slot="input-group"]');
    if (!group) throw new Error('Missing input group');
    await expect(control.clientWidth).toBeGreaterThanOrEqual(96);
    await expect(addon.top).toBeGreaterThanOrEqual(
      control.getBoundingClientRect().bottom
    );
    await expect(group.getBoundingClientRect().right - addon.right).toBe(1);
  },
};

// ============================================
// ALL VARIANTS GRID
// ============================================

// Icon-prefixed search, a text prefix with a trailing clear button, and a
// textarea with a footer addon. Reused by the per-base variant generator.
export const AllVariants: Story = {
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search" placeholder="Search…" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="URL" placeholder="nxds.dev" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Clear">
            <XIcon aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-label="Message" placeholder="Your message…" />
        <InputGroupAddon align="block-end">
          <InputGroupText>0 / 200</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const KeyboardActionOrder: Story = {
  args: { onClick: fn() },
  render: (args) => (
    <InputGroup onClick={args.onClick}>
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Pipeline" defaultValue="orders-daily" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Inspect</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Pipeline' });
    input.focus();
    await userEvent.tab();
    const button = canvas.getByRole('button', { name: 'Inspect' });
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.tab({ shift: true });
    await expect(input).toHaveFocus();
  },
};

// ============================================
// PRESSES AND KEYS
// ============================================

/** Stories that drive Vitest's real pointer and keys. */
const realInput = { tags: ['!dev', '!autodocs'] };

/** Parks the real pointer on the scope's corner and returns it. */
async function parkedPointer(canvasElement: HTMLElement) {
  const { userEvent: pointer } = await import('vitest/browser');
  const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
  await pointer.hover(scope, { position: { x: 1, y: 1 } });
  return pointer;
}

function groupOf(element: Element) {
  const group = element.closest<HTMLElement>('[data-slot="input-group"]');
  if (!group) throw new Error('Missing input group');
  return group;
}

/** The control has focus, and its group shows the field's focus ring. */
async function expectFocusedField(control: Element, label: string) {
  await expect(control, label).toHaveFocus();
  await expect(getComputedStyle(groupOf(control)).outlineStyle, label).toBe(
    'solid'
  );
}

// A press on an addon's text or on the inset focuses the control, so the
// whole field takes a click. The field shows the text cursor, and an in-group
// button keeps the arrow.
export const AddonFocusesControl: Story = {
  ...realInput,
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Site URL" defaultValue="nxds.dev" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Copy</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await parkedPointer(canvasElement);
    const canvas = within(canvasElement);
    const control = canvas.getByRole('textbox', { name: 'Site URL' });
    const group = groupOf(control);
    const copy = canvas.getByRole('button', { name: 'Copy' });
    await expect(getComputedStyle(group).cursor).toBe('text');
    await expect(getComputedStyle(copy).cursor).toBe('default');

    await pointer.click(canvas.getByText('https://'));
    await expectFocusedField(control, 'addon text');

    control.blur();
    await expect(control).not.toHaveFocus();
    const box = group.getBoundingClientRect();
    await pointer.click(group, { position: { x: 4, y: box.height / 2 } });
    await expectFocusedField(control, 'start inset');
  },
};

// An interactive element an addon holds keeps its own press and focus.
export const AddonControlKeepsItsPress: Story = {
  ...realInput,
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupInput aria-label="Amount" defaultValue="42.50" />
      <InputGroupAddon align="inline-end">
        <select aria-label="Currency" defaultValue="USD">
          <option>USD</option>
          <option>EUR</option>
        </select>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await parkedPointer(canvasElement);
    const canvas = within(canvasElement);
    const currency = canvas.getByRole('combobox', { name: 'Currency' });
    await pointer.click(currency);
    await expect(currency).toHaveFocus();
    await expect(
      canvas.getByRole('textbox', { name: 'Amount' })
    ).not.toHaveFocus();
    await pointer.keyboard('{Escape}');
  },
};

// A press on an addon focuses the control inside a scrolling Dialog body too.
// The body's tabindex is an ancestor match outside the group, so it doesn't
// count as the press's own target.
export const AddonFocusesControlInDialog: Story = {
  ...realInput,
  render: () => (
    <Dialog defaultOpen>
      <DialogContent title="Connection" className="nx:[max-height:320px]">
        <DialogBody>
          {Array.from({ length: 6 }, (_, row) => (
            <p key={row} className="nx:[margin:0]">
              {`Table ${row + 1}: orders_daily, replicated every 15 minutes.`}
            </p>
          ))}
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput aria-label="Host" defaultValue="db.example.com" />
          </InputGroup>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const { userEvent: pointer } = await import('vitest/browser');
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Connection',
    });
    const body = dialog.querySelector('[data-slot="dialog-body"]');
    await expect(dialog).toHaveAttribute('tabindex', '-1');
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));
    const control = within(dialog).getByRole('textbox', { name: 'Host' });

    await pointer.click(within(dialog).getByText('https://'));
    await expectFocusedField(control, 'addon text in a dialog');
  },
};

const pressCopy = fn();

// A press on an in-group button runs it and leaves focus in the field.
export const PressKeepsFieldFocus: Story = {
  ...realInput,
  beforeEach: () => {
    pressCopy.mockClear();
  },
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupInput aria-label="Site URL" defaultValue="nxds.dev" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton onClick={pressCopy}>Copy</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await parkedPointer(canvasElement);
    const canvas = within(canvasElement);
    const control = canvas.getByRole('textbox', { name: 'Site URL' });
    await pointer.click(control);
    await expectFocusedField(control, 'before Copy');

    await pointer.click(canvas.getByRole('button', { name: 'Copy' }));
    await expect(pressCopy).toHaveBeenCalledTimes(1);
    await expectFocusedField(control, 'after Copy');
  },
};

const submitNote = fn();

function handleNoteSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  submitNote(event.currentTarget.getAttribute('aria-label'));
}

/** A form named `name` around a note textarea. Children are its addons. */
function NoteForm({
  name,
  children,
}: {
  name: string;
  children?: React.ReactNode;
}) {
  return (
    <form aria-label={name} onSubmit={handleNoteSubmit}>
      <InputGroup className="nx:w-80">
        <InputGroupTextarea aria-label={`${name} note`} />
        {children}
      </InputGroup>
    </form>
  );
}

// Ctrl or Meta with Enter submits a textarea's form as Enter does in a
// one-line field: it clicks the form's submit button. A pending or disabled
// button blocks it, and a form without one still submits. Plain Enter adds a
// line. A held key repeats its keydown, and only the first one submits.
export const TextareaSubmitsWithModEnter: Story = {
  ...realInput,
  beforeEach: () => {
    submitNote.mockClear();
  },
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-4">
      <NoteForm name="Release">
        <InputGroupAddon align="block-end">
          <InputGroupButton type="submit">Save note</InputGroupButton>
        </InputGroupAddon>
      </NoteForm>
      <NoteForm name="Saving">
        <InputGroupAddon align="block-end">
          <InputGroupButton type="submit" loading>
            Save note
          </InputGroupButton>
        </InputGroupAddon>
      </NoteForm>
      <NoteForm name="Locked">
        <InputGroupAddon align="block-end">
          <InputGroupButton type="submit" disabled>
            Save note
          </InputGroupButton>
        </InputGroupAddon>
      </NoteForm>
      <NoteForm name="Draft" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const { userEvent: keys } = await import('vitest/browser');
    const canvas = within(canvasElement);
    const noteIn = (name: string) =>
      canvas.getByRole('textbox', { name: `${name} note` });
    const note = noteIn('Release');
    note.focus();
    await keys.keyboard('Fixes{Enter}Docs');
    await expect(note).toHaveValue('Fixes\nDocs');
    await expect(submitNote).not.toHaveBeenCalled();

    await keys.keyboard('{Control>}{Enter}{/Control}');
    await expect(submitNote).toHaveBeenCalledTimes(1);
    await keys.keyboard('{Meta>}{Enter}{/Meta}');
    await expect(submitNote).toHaveBeenCalledTimes(2);
    await expect(note).toHaveValue('Fixes\nDocs');

    let repeats = 0;
    function countRepeat(event: KeyboardEvent) {
      if (event.repeat) repeats += 1;
    }
    note.addEventListener('keydown', countRepeat);
    await keys.keyboard('{Control>}{Enter>3/}{/Control}');
    note.removeEventListener('keydown', countRepeat);
    await expect(repeats, 'repeated keydowns').toBe(2);
    await expect(submitNote).toHaveBeenCalledTimes(3);
    await expect(note).toHaveValue('Fixes\nDocs');

    for (const name of ['Saving', 'Locked', 'Draft']) {
      noteIn(name).focus();
      await keys.keyboard('{Control>}{Enter}{/Control}');
    }
    await expect(submitNote.mock.calls).toEqual([
      ['Release'],
      ['Release'],
      ['Release'],
      ['Draft'],
    ]);
  },
};

// An in-group button takes a press anywhere across the field's height, at
// every size. The 32px button sits inside a taller field, and its hit area
// reaches the field's edges, but not past them.
export const InGroupButtonHitArea: Story = {
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-4">
      {(['sm', 'default', 'lg'] as const).map((size) => (
        <InputGroup key={size} aria-label={`Site URL, ${size}`}>
          <InputGroupInput
            size={size}
            aria-label="URL"
            defaultValue="nxds.dev"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Copy</InputGroupButton>
            <InputGroupButton size="icon-xs" aria-label="Clear">
              <XIcon aria-hidden />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole('button');
    await expect(buttons).toHaveLength(6);
    for (const button of buttons) {
      const group = groupOf(button);
      const name = `${group.getAttribute('aria-label')}, ${button.textContent || button.getAttribute('aria-label')}`;
      const field = group.getBoundingClientRect();
      const cell = button.getBoundingClientRect();
      // The addon shares the control's row, so the field is one row tall.
      await expect(cell.top, `${name} row`).toBeGreaterThan(field.top);
      await expect(cell.bottom, `${name} row`).toBeLessThan(field.bottom);
      const x = cell.left + cell.width / 2;
      const hit = (y: number) => document.elementFromPoint(x, y);
      await expect(hit(field.top + 1), `${name} top`).toBe(button);
      await expect(hit(field.bottom - 1), `${name} bottom`).toBe(button);
      await expect(hit(field.top - 1), `${name} above`).not.toBe(button);
      await expect(hit(field.bottom + 1), `${name} below`).not.toBe(button);
    }
  },
};

// At twice the text size the field and its buttons grow, and the hit area
// still spans the field's height.
export const InGroupButtonHitAreaLargerText: Story = {
  ...InGroupButtonHitArea,
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ uiFontSize: 28 }}>
        <Story />
      </SystemScope>
    ),
  ],
};
