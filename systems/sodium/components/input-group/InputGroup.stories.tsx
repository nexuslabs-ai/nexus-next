import * as React from 'react';

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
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
          'InputGroup frames an input or textarea with icons, text, buttons or key hints in one field. Use it for search boxes, URL prefixes and inline actions. Set `mono` on the group for technical values such as IDs. For a plain field, use Input.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof InputGroup>;

const SIZES = [
  { size: 'sm', height: 26, glyph: 14 },
  { size: 'default', height: 32, glyph: 16 },
  { size: 'lg', height: 36, glyph: 16 },
] as const;

/** Reduce motion settles each state at once, so a play reads its final look. */
const settledScope: Decorator = (Story) => (
  <SystemScope mode="light" preferences={{ reduceMotion: true }}>
    <Story />
  </SystemScope>
);

/** The painted field: what a state changes. */
function fieldLook(element: Element) {
  const style = getComputedStyle(element);
  return {
    fill: style.backgroundColor,
    edge: style.borderTopColor,
    halo: style.boxShadow,
    text: style.color,
  };
}

/** A color token from the element's scope, as the browser computes it. */
function scopeColor(element: Element, name: string) {
  const scope = element.closest('[data-nx-scope]') as HTMLElement;
  const probe = document.createElement('span');
  probe.style.color = getComputedStyle(scope).getPropertyValue(name);
  scope.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

function groupOf(element: Element) {
  const group = element.closest<HTMLElement>('[data-slot="input-group"]');
  if (!group) throw new Error('Missing input group');
  return group;
}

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

// Technical text: the group sets its value in mono and keeps it as typed.
export const Mono: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Set `mono` on the group for technical values, such as IDs.',
      },
    },
  },
  render: () => (
    <InputGroup className="nx:w-80" mono>
      <InputGroupAddon>
        <InputGroupText>Commit</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Commit" defaultValue="a1b2c3d" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    const style = getComputedStyle(input);
    await expect(style.fontFamily).toMatch(/^"Commit Mono"/);
    await expect(style.fontSize).toBe('13px');
    await expect(style.lineHeight).toBe('20px');
    await expect(style.textTransform).toBe('none');
    await expect(input).toHaveValue('a1b2c3d');
    await expect(groupOf(input).getBoundingClientRect().height).toBe(32);
    // Technical text is not prose, so the browser leaves its spelling alone.
    await expect(input).toHaveAttribute('spellcheck', 'false');
    await expect(input).toHaveAttribute('autocapitalize', 'none');
    await expect(input).toHaveAttribute('autocorrect', 'off');
  },
};

// A mono group's textarea takes the same mono text and editing attributes as
// its input. A value the caller passes wins, and a sans group's textarea
// keeps the browser's defaults.
export const MonoTextarea: Story = {
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-4">
      <InputGroup mono>
        <InputGroupTextarea aria-label="Query" defaultValue="select 1;" />
      </InputGroup>
      <InputGroup mono>
        <InputGroupTextarea
          aria-label="Checked query"
          defaultValue="select 1;"
          spellCheck
        />
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-label="Note" defaultValue="Runs nightly" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const query = canvas.getByRole('textbox', { name: 'Query' });
    const style = getComputedStyle(query);
    await expect(style.fontFamily).toMatch(/^"Commit Mono"/);
    await expect(style.fontSize).toBe('13px');
    await expect(style.lineHeight).toBe('20px');
    await expect(query).toHaveAttribute('spellcheck', 'false');
    await expect(query).toHaveAttribute('autocapitalize', 'none');
    await expect(query).toHaveAttribute('autocorrect', 'off');

    const checked = canvas.getByRole('textbox', { name: 'Checked query' });
    await expect(checked).toHaveAttribute('spellcheck', 'true');
    await expect(checked).toHaveAttribute('autocapitalize', 'none');

    const note = canvas.getByRole('textbox', { name: 'Note' });
    for (const name of ['spellcheck', 'autocapitalize', 'autocorrect']) {
      await expect(note, name).not.toHaveAttribute(name);
    }
  },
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

// The in-field button sizes. Each is a flush cell as tall as the field inside
// its edge.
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
      await expect(button.getBoundingClientRect().height).toBe(30);
    }
  },
};

// The spec's flush action cell: a trailing or leading button reaches the
// field's edge, and an icon action is the height token minus the 2px edge.
export const FlushActionCell: Story = {
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      {SIZES.map(({ size }) => (
        <InputGroup key={size}>
          <InputGroupInput size={size} aria-label={`Search, ${size}`} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label={`Clear, ${size}`}>
              <XIcon aria-hidden />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
      <InputGroup>
        <InputGroupInput aria-label="Email" placeholder="you@example.com" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Subscribe</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupButton size="icon-xs" aria-label="Show password">
            <EyeIcon aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupInput aria-label="Password" type="password" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const { size, height, glyph } of SIZES) {
      const button = canvas.getByRole('button', { name: `Clear, ${size}` });
      const cell = button.getBoundingClientRect();
      const field = groupOf(button).getBoundingClientRect();
      await expect(field.height, size).toBe(height);
      await expect(cell.width, size).toBe(height - 2);
      await expect(cell.height, size).toBe(height - 2);
      await expect(field.right - cell.right, size).toBe(1);
      await expect(cell.top - field.top, size).toBe(1);
      const icon = button.querySelector('svg') as SVGElement;
      await expect(icon.getBoundingClientRect().width, size).toBe(glyph);
    }

    const text = canvas.getByRole('button', { name: 'Subscribe' });
    const textCell = text.getBoundingClientRect();
    const textField = groupOf(text).getBoundingClientRect();
    await expect(textField.right - textCell.right).toBe(1);
    await expect(textCell.height).toBe(30);

    const leading = canvas.getByRole('button', { name: 'Show password' });
    const leadingCell = leading.getBoundingClientRect();
    await expect(
      leadingCell.left - groupOf(leading).getBoundingClientRect().left
    ).toBe(1);
  },
};

// The spec's glyph inset: a 14px or 16px glyph sits (height - glyph) / 2 - 1px
// inside the edge, so it is as far from the side as from the top.
export const GlyphInset: Story = {
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      {SIZES.map(({ size }) => (
        <InputGroup key={size}>
          <InputGroupAddon data-testid={`lead-${size}`}>
            <MagnifyingGlassIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput size={size} aria-label={`Search, ${size}`} />
          <InputGroupAddon align="inline-end" data-testid={`trail-${size}`}>
            <EyeIcon aria-hidden />
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const { size, height, glyph } of SIZES) {
      const lead = canvas.getByTestId(`lead-${size}`).querySelector('svg');
      const trail = canvas.getByTestId(`trail-${size}`).querySelector('svg');
      if (!lead || !trail) throw new Error('Missing glyph');
      const field = groupOf(lead).getBoundingClientRect();
      const start = lead.getBoundingClientRect();
      const end = trail.getBoundingClientRect();
      const inset = (height - glyph) / 2;
      await expect(start.width, size).toBe(glyph);
      await expect(start.left - field.left, size).toBe(inset);
      await expect(start.top - field.top, size).toBe(inset);
      await expect(field.right - end.right, size).toBe(inset);
    }
  },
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
    const group = groupOf(addon);
    await expect(addon.getBoundingClientRect().right).toBeLessThanOrEqual(
      group.getBoundingClientRect().right
    );
  },
};

// The spec's keycap inset: a 20px keycap sits (height - 20px) / 2 - 1px inside
// the edge.
export const KeycapInset: Story = {
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      {SIZES.map(({ size }) => (
        <InputGroup key={size}>
          <InputGroupInput size={size} aria-label={`Search, ${size}`} />
          <InputGroupAddon align="inline-end">
            <kbd data-testid={`kbd-${size}`}>⌘K</kbd>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await document.fonts.ready;
    for (const { size, height } of SIZES) {
      const key = canvas.getByTestId(`kbd-${size}`);
      const cap = key.getBoundingClientRect();
      const field = groupOf(key).getBoundingClientRect();
      const inset = (height - 20) / 2;
      await expect(cap.height, size).toBe(20);
      await expect(field.right - cap.right, size).toBe(inset);
      await expect(cap.top - field.top, size).toBe(inset);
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
    await expect(getComputedStyle(group).borderTopColor).toBe(
      scopeColor(group, '--nx-color-error-border')
    );
    await expect(getComputedStyle(input).borderTopWidth).toBe('0px');
  },
};

// The spec's invalid and focused state on the group: the fail edge doubles
// inward, inside the same outer ring, on the focused fill. The inner control
// paints no fill, edge or halo of its own.
export const InvalidFocus: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupInput aria-label="Valid email" defaultValue="jane@x.io" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          aria-label="Invalid email"
          defaultValue="jane@"
          aria-invalid
        />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const valid = canvas.getByRole('textbox', { name: 'Valid email' });
    const invalid = canvas.getByRole('textbox', { name: 'Invalid email' });

    const invalidRest = fieldLook(groupOf(invalid));
    await expect(invalidRest.halo).not.toContain('inset');

    await userEvent.click(valid);
    const validFocus = fieldLook(groupOf(valid));
    await expect(validFocus.halo).not.toContain('inset');

    await userEvent.click(invalid);
    const invalidFocus = fieldLook(groupOf(invalid));
    await expect(invalidFocus.edge).toBe(invalidRest.edge);
    await expect(invalidFocus.halo).toBe(
      `${invalidRest.edge} 0px 0px 0px 1px inset, ${invalidRest.halo}`
    );
    await expect(invalidFocus.fill).toBe(validFocus.fill);

    const control = getComputedStyle(invalid);
    await expect(control.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(control.borderTopWidth).toBe('0px');
    await expect(control.boxShadow).toBe('rgba(0, 0, 0, 0) 0px 0px 0px 0px');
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
    const group = groupOf(input);
    await expect(getComputedStyle(group).cursor).toBe('not-allowed');
  },
};

// A disabled textarea dims its group the same way.
export const DisabledTextarea: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupInput aria-label="Disabled note" disabled />
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-label="Disabled message" disabled />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Disabled note' });
    const textarea = canvas.getByRole('textbox', { name: 'Disabled message' });
    await expect(textarea).toBeDisabled();
    await expect(fieldLook(groupOf(textarea))).toEqual(
      fieldLook(groupOf(input))
    );
    await expect(getComputedStyle(textarea).cursor).toBe('not-allowed');
    await expect(getComputedStyle(textarea).color).toBe(
      scopeColor(textarea, '--nx-color-disabled-foreground')
    );
  },
};

// Disabled outranks invalid with focus: a disabled, invalid control beside a
// focused button draws its group as disabled.
export const DisabledInvalid: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupInput aria-label="Disabled email" disabled />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Edit</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          aria-label="Disabled invalid email"
          aria-invalid
          disabled
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Fix</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const disabled = canvas.getByRole('textbox', { name: 'Disabled email' });
    const both = canvas.getByRole('textbox', {
      name: 'Disabled invalid email',
    });
    const fix = canvas.getByRole('button', { name: 'Fix' });
    fix.focus();
    await expect(fix).toHaveFocus();
    await expect(fieldLook(groupOf(both))).toEqual(
      fieldLook(groupOf(disabled))
    );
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

// The spec's read-only state on the group: hovering anywhere on the group,
// addon included, lifts an editable field and leaves a read-only one at rest.
// Storybook's `userEvent` dispatches synthetic events, which never set
// `:hover`. Vitest's moves the real pointer, so this story runs only in the
// test runner.
export const ReadOnlyNoHoverLift: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupAddon data-testid="editable-addon">
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput aria-label="Editable account" defaultValue="acct_1" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon data-testid="read-only-addon">
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Read-only account"
          defaultValue="acct_1"
          readOnly
        />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const { userEvent: pointer } = await import('vitest/browser');
    const canvas = within(canvasElement);
    const editable = canvas.getByRole('textbox', { name: 'Editable account' });
    const readOnly = canvas.getByRole('textbox', {
      name: 'Read-only account',
    });
    const editableGroup = groupOf(editable);
    const readOnlyGroup = groupOf(readOnly);

    const rest = fieldLook(editableGroup);
    await expect(fieldLook(readOnlyGroup)).toEqual(rest);

    await pointer.hover(canvas.getByTestId('editable-addon'));
    await expect(editableGroup.matches(':hover')).toBe(true);
    await expect(fieldLook(editableGroup)).not.toEqual(rest);

    await pointer.hover(canvas.getByTestId('read-only-addon'));
    await expect(readOnlyGroup.matches(':hover')).toBe(true);
    await expect(fieldLook(readOnlyGroup)).toEqual(rest);

    await userEvent.click(editable);
    const focus = fieldLook(editableGroup);
    await userEvent.click(readOnly);
    await expect(readOnly).toHaveFocus();
    await expect(fieldLook(readOnlyGroup)).toEqual(focus);
  },
};

// Hovering an addon lifts the whole group. The inner control takes the group's
// fill, so its autofill paint matches the group in every state. Runs only in
// the test runner, for the real pointer.
export const ControlFollowsGroupFill: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <InputGroup className="nx:w-80">
      <InputGroupAddon data-testid="addon">
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const { userEvent: pointer } = await import('vitest/browser');
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Search' });
    const group = groupOf(input);
    const fill = (element: Element) =>
      getComputedStyle(element).getPropertyValue('--nx-field-fill');

    const rest = fill(group);
    await pointer.hover(canvas.getByTestId('addon'));
    await expect(input.matches(':hover')).toBe(false);
    await expect(fill(group)).not.toBe(rest);
    await expect(fill(input)).toBe(fill(group));
  },
};

const stateLabelClasses =
  'nx:[font:var(--nx-typography-font-body-sm)] nx:[color:var(--nx-color-foreground)]';
const errorMessageClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-error-subtle-foreground)]';

export const StateMatrix: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Compose every field state from InputGroup parts, with no `aria-invalid` on warning and a pending mark addon for loading.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:w-[420px] nx:flex-col nx:gap-4">
      <div className="nx:grid nx:gap-1.5">
        <span className={stateLabelClasses}>Default</span>
        <InputGroup>
          <InputGroupInput
            aria-label="Default email"
            placeholder="jane@example.com"
          />
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-1.5">
        <span className={stateLabelClasses}>Read-only</span>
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
        <span className={stateLabelClasses}>Disabled</span>
        <InputGroup>
          <InputGroupInput
            aria-label="Disabled email"
            defaultValue="jane@example.com"
            disabled
          />
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-1.5">
        <span className={stateLabelClasses}>Warning</span>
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
        <span className={stateLabelClasses}>Error</span>
        <InputGroup>
          <InputGroupInput
            aria-label="Invalid email"
            aria-errormessage="state-error-message"
            aria-invalid
            defaultValue="jane@"
          />
        </InputGroup>
        <p
          id="state-error-message"
          role="alert"
          className={errorMessageClasses}
        >
          Enter a complete email address.
        </p>
      </div>
      <div className="nx:grid nx:gap-1.5">
        <span className={stateLabelClasses}>Loading</span>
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
              className="nx:pending-mark"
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
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cases = [
      { name: 'Search, small', height: 26, inset: '7px' },
      { name: 'Search, default', height: 32, inset: '10px' },
      { name: 'Search, large', height: 36, inset: '11px' },
    ];
    for (const { name, height, inset } of cases) {
      const group = groupOf(canvas.getByRole('textbox', { name }));
      await expect(group.getBoundingClientRect().height, name).toBe(height);
      await expect(getComputedStyle(group).paddingInlineStart, name).toBe(
        inset
      );
    }
  },
};

// Addon text and in-field buttons share the label type: uppercase mono, 12px,
// or 13px beside a large control. Addon text takes the placeholder's color.
export const AddonType: Story = {
  render: () => (
    <div className="nx:flex nx:w-96 nx:flex-col nx:gap-3">
      {SIZES.map(({ size }) => (
        <InputGroup key={size}>
          <InputGroupAddon>
            <InputGroupText data-testid={`text-${size}`}>
              https://
            </InputGroupText>
          </InputGroupAddon>
          <InputGroupInput size={size} aria-label={`Site, ${size}`} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>{`Open ${size}`}</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const fontSizes = { sm: '12px', default: '12px', lg: '13px' };
    for (const { size } of SIZES) {
      const text = canvas.getByTestId(`text-${size}`);
      const button = canvas.getByRole('button', { name: `Open ${size}` });
      for (const part of [text, button]) {
        const style = getComputedStyle(part);
        await expect(style.fontFamily, size).toMatch(/^"Commit Mono"/);
        await expect(style.fontSize, size).toBe(fontSizes[size]);
        await expect(style.textTransform, size).toBe('uppercase');
      }
      await expect(getComputedStyle(text).color, size).toBe(
        scopeColor(text, '--nx-color-muted-foreground-subtle')
      );
    }
  },
};

// At twice the UI text size each group grows with its text, as a standalone
// Input does, and its icon action keeps the height token's width. A mono
// group follows the code text size instead, which is unchanged here.
export const LargerText: Story = {
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ uiFontSize: 28 }}>
        <Story />
      </SystemScope>
    ),
  ],
  render: () => (
    <div className="nx:flex nx:w-96 nx:flex-col nx:gap-3">
      {SIZES.map(({ size }) => (
        <InputGroup key={size}>
          <InputGroupInput size={size} aria-label={`Search, ${size}`} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label={`Clear, ${size}`}>
              <XIcon aria-hidden />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
      <InputGroup mono>
        <InputGroupInput aria-label="Run ID" defaultValue="run_8f2a91" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await document.fonts.ready;
    const grown = { sm: 44, default: 48, lg: 56 };
    for (const { size, height } of SIZES) {
      const button = canvas.getByRole('button', { name: `Clear, ${size}` });
      const cell = button.getBoundingClientRect();
      const field = groupOf(button).getBoundingClientRect();
      await expect(field.height, size).toBe(grown[size]);
      await expect(cell.height, size).toBe(grown[size] - 2);
      await expect(cell.width, size).toBe(height - 2);
      await expect(field.right - cell.right, size).toBe(1);
    }
    const mono = groupOf(canvas.getByRole('textbox', { name: 'Run ID' }));
    await expect(mono.getBoundingClientRect().height).toBe(32);
  },
};

// At twice the UI text size, a 272px column (a 320px viewport less 24px each
// side) cannot fit a text prefix, a 96px control and an action on one row. The
// action wraps onto its own row and stays flush with the field's end, so the
// control keeps at least 96px.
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
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Copy</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await document.fonts.ready;
    const control = canvas.getByRole('textbox', { name: 'Host' });
    const cell = canvas
      .getByRole('button', { name: 'Copy' })
      .getBoundingClientRect();
    const field = groupOf(control).getBoundingClientRect();
    await expect(control.clientWidth).toBeGreaterThanOrEqual(96);
    await expect(cell.top).toBeGreaterThanOrEqual(
      control.getBoundingClientRect().bottom
    );
    await expect(field.right - cell.right).toBe(1);
  },
};

// ============================================
// ALL VARIANTS GRID
// ============================================

// Icon-prefixed search, a text prefix with a trailing clear button, a mono
// value with a key hint, and a textarea with a footer addon.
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
      <InputGroup mono>
        <InputGroupInput aria-label="Run ID" defaultValue="run_8f2a91" />
        <InputGroupAddon align="inline-end">
          <kbd>⌘K</kbd>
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

/** Stories that drive Vitest's real pointer and keys, with states settled. */
const realInput = {
  tags: ['!dev', '!autodocs'],
  parameters: { systemScope: false },
  decorators: [settledScope],
} satisfies StoryObj<typeof InputGroup>;

/** Parks the real pointer on the scope's corner and returns it. */
async function parkedPointer(canvasElement: HTMLElement) {
  const { userEvent: pointer } = await import('vitest/browser');
  const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
  await pointer.hover(scope, { position: { x: 1, y: 1 } });
  return pointer;
}

/** The control has focus, and its group shows the field's focus edge. */
async function expectFocusedField(control: Element, label: string) {
  const group = groupOf(control);
  await expect(control, label).toHaveFocus();
  await expect(fieldLook(group).edge, label).toBe(
    scopeColor(group, '--nx-color-control-border-focus')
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
        <InputGroupText>Commit</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Commit" defaultValue="a1b2c3d" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Copy</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await parkedPointer(canvasElement);
    const canvas = within(canvasElement);
    const control = canvas.getByRole('textbox', { name: 'Commit' });
    const group = groupOf(control);
    const copy = canvas.getByRole('button', { name: 'Copy' });
    await expect(getComputedStyle(group).cursor).toBe('text');
    await expect(getComputedStyle(copy).cursor).toBe('default');

    await pointer.click(canvas.getByText('Commit'));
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
      <InputGroupInput aria-label="Interval" defaultValue="15" />
      <InputGroupAddon align="inline-end">
        <select aria-label="Unit" defaultValue="min">
          <option>min</option>
          <option>h</option>
        </select>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await parkedPointer(canvasElement);
    const canvas = within(canvasElement);
    const unit = canvas.getByRole('combobox', { name: 'Unit' });
    await pointer.click(unit);
    await expect(unit).toHaveFocus();
    await expect(
      canvas.getByRole('textbox', { name: 'Interval' })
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
      <DialogContent title="Source" className="nx:[max-height:320px]">
        <DialogBody>
          {Array.from({ length: 12 }, (_, row) => (
            <p key={row} className="nx:[margin:0]">
              {`Run ${row + 1}: orders_daily, 2,140 rows in 38 seconds.`}
            </p>
          ))}
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>Host</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput aria-label="Host" defaultValue="db.internal" />
          </InputGroup>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const { userEvent: pointer } = await import('vitest/browser');
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Source',
    });
    const body = dialog.querySelector('[data-slot="dialog-body"]');
    await expect(dialog).toHaveAttribute('tabindex', '-1');
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));
    const control = within(dialog).getByRole('textbox', { name: 'Host' });

    await pointer.click(within(dialog).getByText('Host'));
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
      <InputGroupInput aria-label="Commit" defaultValue="a1b2c3d" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton onClick={pressCopy}>Copy</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await parkedPointer(canvasElement);
    const canvas = within(canvasElement);
    const control = canvas.getByRole('textbox', { name: 'Commit' });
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
      <NoteForm name="Deploy">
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
    const note = noteIn('Deploy');
    note.focus();
    await keys.keyboard('Backfill{Enter}Rerun');
    await expect(note).toHaveValue('Backfill\nRerun');
    await expect(submitNote).not.toHaveBeenCalled();

    await keys.keyboard('{Control>}{Enter}{/Control}');
    await expect(submitNote).toHaveBeenCalledTimes(1);
    await keys.keyboard('{Meta>}{Enter}{/Meta}');
    await expect(submitNote).toHaveBeenCalledTimes(2);
    await expect(note).toHaveValue('Backfill\nRerun');

    let repeats = 0;
    function countRepeat(event: KeyboardEvent) {
      if (event.repeat) repeats += 1;
    }
    note.addEventListener('keydown', countRepeat);
    await keys.keyboard('{Control>}{Enter>3/}{/Control}');
    note.removeEventListener('keydown', countRepeat);
    await expect(repeats, 'repeated keydowns').toBe(2);
    await expect(submitNote).toHaveBeenCalledTimes(3);
    await expect(note).toHaveValue('Backfill\nRerun');

    for (const name of ['Saving', 'Locked', 'Draft']) {
      noteIn(name).focus();
      await keys.keyboard('{Control>}{Enter}{/Control}');
    }
    await expect(submitNote.mock.calls).toEqual([
      ['Deploy'],
      ['Deploy'],
      ['Deploy'],
      ['Draft'],
    ]);
  },
};

// An in-group button is a flush cell inside the field's edge. Its hit area
// reaches over the edge, so a press anywhere across the field's height lands
// on it, at every size, but not past the field.
export const InGroupButtonHitArea: Story = {
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-4">
      {SIZES.map(({ size }) => (
        <InputGroup key={size} aria-label={`Commit, ${size}`}>
          <InputGroupInput
            size={size}
            aria-label="SHA"
            defaultValue="a1b2c3d"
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
    await expect(buttons).toHaveLength(SIZES.length * 2);
    for (const button of buttons) {
      const group = groupOf(button);
      const name = `${group.getAttribute('aria-label')}, ${button.textContent || button.getAttribute('aria-label')}`;
      const field = group.getBoundingClientRect();
      const cell = button.getBoundingClientRect();
      const x = cell.left + cell.width / 2;
      const hit = (y: number) => document.elementFromPoint(x, y);
      await expect(hit(field.top + 0.5), `${name} edge top`).toBe(button);
      await expect(hit(field.bottom - 0.5), `${name} edge bottom`).toBe(button);
      await expect(hit(field.top - 1), `${name} above`).not.toBe(button);
      await expect(hit(field.bottom + 1), `${name} below`).not.toBe(button);
    }
  },
};
