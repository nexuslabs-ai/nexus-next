import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import {
  pointerAway,
  pointerClick,
  pointerOver,
} from '../../.storybook/pointer.ts';
import { scopeColor, settledScope } from '../../.storybook/scope-colors.tsx';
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

const variants = ['bordered', 'borderless', 'ghost', 'mono'] as const;
const sizes = ['sm', 'default', 'lg'] as const;
const heightTokens = {
  sm: '--nx-control-height-sm',
  default: '--nx-control-height-md',
  lg: '--nx-control-height-lg',
};

const meta = {
  title: 'Components/InputGroup',
  component: InputGroup,
  decorators: [
    (Story) => (
      <div className="nx:w-[400px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'InputGroup frames an input or textarea with icons, text, buttons or key hints in one field. Use it for search boxes, identifier prefixes and inline actions. Set `variant` on the group, not on the input. For a plain field, use Input.',
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: sizes },
  },
} satisfies Meta<typeof InputGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

const captionClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[letter-spacing:var(--nx-typography-letterspacing-caption)] nx:[color:var(--nx-color-muted-foreground)]';

/** The painted shell: what a state changes. */
function shellLook(element: Element) {
  const style = getComputedStyle(element);
  return {
    fill: style.backgroundColor,
    edge: style.borderTopColor,
    text: style.color,
  };
}

function groupOf(element: Element) {
  const group = element.closest('[data-slot="input-group"]');
  if (!group) throw new Error('Missing input group');
  return group;
}

const transparent = 'rgba(0, 0, 0, 0)';

export const Default: Story = {
  tags: ['docs'],
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search…" />
    </InputGroup>
  ),
};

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
    <InputGroup>
      <InputGroupInput aria-label="Email" placeholder="you@example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Invite</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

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
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Site URL" placeholder="example.com" />
    </InputGroup>
  ),
};

export const Mono: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Set `variant="mono"` on the group for technical values.',
      },
    },
  },
  render: () => (
    <InputGroup variant="mono">
      <InputGroupAddon>
        <InputGroupText>Commit</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Commit" defaultValue="a1b2c3d" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    const style = getComputedStyle(input);
    await expect(style.fontFamily.startsWith('"IBM Plex Mono"')).toBe(true);
    await expect(input).toHaveValue('a1b2c3d');
    await expect(input).toHaveAttribute('data-variant', 'mono');
    await expect(groupOf(input).getBoundingClientRect().height).toBe(40);
  },
};

export const MonoTextarea: Story = {
  render: () => (
    <InputGroup variant="mono">
      <InputGroupTextarea aria-label="Query" defaultValue="select 1;" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(within(canvasElement).getByRole('textbox'));
    await expect(style.fontFamily.startsWith('"IBM Plex Mono"')).toBe(true);
  },
};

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
    <div className="nx:flex nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <EnvelopeIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput aria-label="Email" placeholder="you@example.com" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Search" placeholder="Search projects" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon" aria-label="Clear">
            <XIcon aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon align="block-start">
          <InputGroupText>Note</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Note"
          placeholder="Why this run was retried"
        />
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          aria-label="Incident summary"
          placeholder="What failed, and what fixed it"
        />
        <InputGroupAddon align="block-end">
          <InputGroupText>0 / 200</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const note = canvas.getByRole('textbox', { name: 'Note' });
    const summary = canvas.getByRole('textbox', { name: 'Incident summary' });
    const noteLabel = canvas.getByText('Note');
    const count = canvas.getByText('0 / 200');
    await expect(noteLabel.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      note.getBoundingClientRect().top
    );
    await expect(count.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      summary.getBoundingClientRect().bottom
    );
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {sizes.map((size) => (
        <InputGroup key={size} size={size}>
          <InputGroupAddon>
            <MagnifyingGlassIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput aria-label={`Search, ${size}`} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Go</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const size of sizes) {
      const input = canvas.getByRole('textbox', { name: `Search, ${size}` });
      const group = groupOf(input);
      const button = within(group as HTMLElement).getByRole('button');
      const height = Number.parseFloat(
        getComputedStyle(
          group.closest('[data-nx-scope]') as Element
        ).getPropertyValue(heightTokens[size])
      );
      await expect(input).toHaveAttribute('data-size', size);
      await expect(group.getBoundingClientRect().height, size).toBe(height);
      await expect(button.getBoundingClientRect().height, size).toBe(
        height - 8
      );
    }
  },
};

export const Variants: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      {variants.map((variant) => (
        <InputGroup key={variant} variant={variant}>
          <InputGroupAddon>
            <MagnifyingGlassIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput aria-label={variant} defaultValue="Value" />
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await pointerAway();
    const look = (name: string) =>
      shellLook(groupOf(canvas.getByRole('textbox', { name })));
    const scoped = groupOf(canvas.getByRole('textbox', { name: 'bordered' }));

    await expect(look('bordered').edge).toBe(
      scopeColor(scoped, '--nx-color-control-border')
    );
    await expect(look('mono').edge).toBe(look('bordered').edge);
    await expect(look('borderless').edge).toBe(transparent);
    await expect(look('borderless').fill).toBe(look('bordered').fill);
    await expect(look('ghost').edge).toBe(transparent);
    await expect(look('ghost').fill).toBe(transparent);

    const focusEdge = scopeColor(scoped, '--nx-color-focus-default');
    for (const name of ['bordered', 'mono']) {
      await userEvent.click(canvas.getByRole('textbox', { name }));
      await expect(look(name).edge, name).toBe(focusEdge);
    }
    for (const name of ['borderless', 'ghost']) {
      await userEvent.click(canvas.getByRole('textbox', { name }));
      await expect(look(name).edge, name).toBe(transparent);
      await expect(
        getComputedStyle(groupOf(canvas.getByRole('textbox', { name })))
          .outlineStyle,
        name
      ).toBe('solid');
    }
  },
};

// The prefix is muted text, not focusable. The input takes the remaining width
// and Copy sits 4px from the shell on every side.
export const IdentifierPrefixAndCopy: Story = {
  render: () => (
    <InputGroup variant="mono">
      <InputGroupAddon>
        <InputGroupText data-testid="prefix">run_</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Run ID" defaultValue="8f2a91" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Copy</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const prefix = canvas.getByTestId('prefix');
    const input = canvas.getByRole('textbox', { name: 'Run ID' });
    const copy = canvas.getByRole('button', { name: 'Copy' });
    const group = groupOf(input).getBoundingClientRect();

    await expect(getComputedStyle(prefix).color).toBe(
      scopeColor(prefix, '--nx-color-muted-foreground')
    );
    await expect(prefix.closest('[tabindex], button, a, input')).toBeNull();
    await expect(input.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      prefix.getBoundingClientRect().right
    );
    const gap = 8;
    const inner =
      group.width -
      2 * parseFloat(getComputedStyle(groupOf(input)).borderLeftWidth) -
      parseFloat(getComputedStyle(groupOf(input)).paddingLeft) -
      parseFloat(getComputedStyle(groupOf(input)).paddingRight);
    const prefixWidth = prefix.getBoundingClientRect().width;
    // The Copy addon's end margin pulls the Button out of the group padding.
    const copyAddon = copy.parentElement as HTMLElement;
    const copyWidth =
      copyAddon.getBoundingClientRect().width +
      parseFloat(getComputedStyle(copyAddon).marginRight);
    await expect(
      Math.abs(
        input.getBoundingClientRect().width -
          (inner - prefixWidth - copyWidth - 2 * gap)
      )
    ).toBeLessThanOrEqual(1);

    const box = copy.getBoundingClientRect();
    await expect(box.top - group.top).toBe(4);
    await expect(group.bottom - box.bottom).toBe(4);
    await expect(group.right - box.right).toBe(4);
    await expect(getComputedStyle(copy).backgroundColor).toBe(transparent);
  },
};

// Tab moves from the input to Copy. Copy draws its own outline and the shell
// draws none.
export const CopyHasItsOwnFocus: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:w-80">
      <InputGroup>
        <InputGroupInput aria-label="Token" defaultValue="tok_8f2a91" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Copy</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Token' });
    const copy = canvas.getByRole('button', { name: 'Copy' });
    const group = getComputedStyle(groupOf(input));

    await userEvent.tab();
    await expect(input).toHaveFocus();
    await expect(group.outlineStyle).toBe('solid');

    await userEvent.tab();
    await expect(copy).toHaveFocus();
    const outline = getComputedStyle(copy);
    await expect(outline.outlineStyle).toBe('solid');
    await expect(outline.outlineWidth).toBe('2px');
    await expect(outline.outlineColor).toBe(
      scopeColor(copy, '--nx-color-focus-default')
    );
    await expect(group.outlineStyle).toBe('none');
  },
};

// Focusing the input outlines the shell, 2px at a 2px offset. The input draws
// no outline of its own.
export const ShellFocusOutline: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:w-80">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    const group = getComputedStyle(groupOf(input));

    await expect(group.outlineStyle).toBe('none');
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await expect(group.outlineStyle).toBe('solid');
    await expect(group.outlineWidth).toBe('2px');
    await expect(group.outlineOffset).toBe('2px');
    await expect(group.outlineColor).toBe(
      scopeColor(input, '--nx-color-focus-default')
    );
    await expect(getComputedStyle(input).outlineStyle).toBe('none');
  },
};

// A long prefix wraps onto its own row inside the shell. The input keeps at
// least 96px.
export const LongPrefixWraps: Story = {
  decorators: [
    (Story) => (
      <div className="nx:w-[320px]">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText data-testid="prefix">
          https://workspace-with-a-very-long-name.internal.example-company.com/projects/
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Path" placeholder="path" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const prefix = canvas.getByTestId('prefix').getBoundingClientRect();
    const input = canvas.getByRole('textbox', { name: 'Path' });
    const group = groupOf(input);
    const box = input.getBoundingClientRect();

    await expect(prefix.bottom).toBeLessThanOrEqual(box.top);
    await expect(box.width).toBeGreaterThanOrEqual(96);
    await expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth);
    await expect(prefix.right).toBeLessThanOrEqual(
      group.getBoundingClientRect().right
    );
  },
};

// The group holds no interactive element inside another.
export const NoNestedInteractive: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Site" defaultValue="example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon" aria-label="Clear">
          <XIcon aria-hidden />
        </InputGroupButton>
        <InputGroupButton>Copy</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const selector = 'a[href], button, input, select, textarea, [tabindex]';
    const controls = [...canvasElement.querySelectorAll(selector)];
    await expect(controls).toHaveLength(3);
    for (const control of controls) {
      await expect(control.querySelector(selector)).toBeNull();
      await expect(control.parentElement?.closest(selector) ?? null).toBeNull();
    }
    const text = canvasElement.querySelector('[data-slot="input-group-text"]');
    await expect(text?.matches(selector)).toBe(false);
  },
};

// The icon's centre sits on the first text line's centre.
export const SearchIconOnFirstLine: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon data-testid="addon">
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupTextarea
        aria-label="Notes"
        defaultValue={'First line\nSecond line'}
      />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icon = canvas.getByTestId('addon').querySelector('svg');
    const textarea = canvas.getByRole('textbox', { name: 'Notes' });
    if (!icon) throw new Error('Missing icon');
    const style = getComputedStyle(textarea);
    const lineHeight = Number.parseFloat(style.lineHeight);
    const firstLineCenter =
      textarea.getBoundingClientRect().top +
      Number.parseFloat(style.paddingTop) +
      lineHeight / 2;
    const box = icon.getBoundingClientRect();

    await expect(
      Math.abs(box.top + box.height / 2 - firstLineCenter)
    ).toBeLessThanOrEqual(1);
    await expect(textarea.scrollHeight).toBeGreaterThan(lineHeight * 1.5);
  },
};

// The hint renders below the shell and names the input through
// `aria-describedby`.
export const HintBelowShell: Story = {
  render: () => (
    <div className="nx:grid nx:gap-2">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Site"
          aria-describedby="site-hint"
          defaultValue="example.com"
        />
      </InputGroup>
      <p id="site-hint" className={captionClasses}>
        Use the public address.
      </p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Site' });
    const hint = canvas.getByText('Use the public address.');
    await expect(input).toHaveAccessibleDescription('Use the public address.');
    await expect(groupOf(input).contains(hint)).toBe(false);
    await expect(hint.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      groupOf(input).getBoundingClientRect().bottom
    );
  },
};

export const WithKbd: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Search" placeholder="Search…" />
      <InputGroupAddon align="inline-end" data-testid="kbd-addon">
        <kbd>⌘K</kbd>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const addon = within(canvasElement).getByTestId('kbd-addon');
    await expect(addon.getBoundingClientRect().right).toBeLessThanOrEqual(
      groupOf(addon).getBoundingClientRect().right
    );
  },
};

export const WithTextarea: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: { story: 'Pair a textarea with a footer addon below it.' },
    },
  },
  render: () => (
    <InputGroup>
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

export const WithDataAttributes: Story = {
  render: () => (
    <InputGroup variant="ghost" size="lg">
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Site URL" placeholder="example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Clear</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('[data-slot="input-group"]');
    await expect(group).toHaveAttribute('role', 'group');
    await expect(group).toHaveAttribute('data-variant', 'ghost');
    await expect(group).toHaveAttribute('data-size', 'lg');
    await expect(
      canvasElement.querySelector('[data-slot="input-group-addon"]')
    ).toBeInTheDocument();
    await expect(
      canvasElement.querySelector('[data-slot="input-group-text"]')
    ).toBeInTheDocument();
    const control = canvasElement.querySelector(
      '[data-slot="input-group-control"]'
    );
    await expect(control).toHaveAttribute('data-variant', 'ghost');
    await expect(control).toHaveAttribute('data-size', 'lg');
    await expect(
      canvasElement.querySelector('[data-slot="input-group-button"]')
    ).toBeInTheDocument();
  },
};

export const ClickInteraction: Story = {
  args: { onClick: fn() },
  render: (args) => (
    <InputGroup onClick={args.onClick}>
      <InputGroupInput aria-label="Email" placeholder="you@example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Invite</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement, args }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Invite' })
    );
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

// A mono group holds identifiers, so its text controls turn the browser's
// spelling help off. A bordered group leaves it alone.
export const MonoTurnsOffTextHelp: Story = {
  render: () => (
    <div className="nx:grid nx:gap-2">
      <InputGroup variant="mono">
        <InputGroupInput aria-label="Mono input" />
      </InputGroup>
      <InputGroup variant="mono">
        <InputGroupTextarea aria-label="Mono area" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Bordered input" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const name of ['Mono input', 'Mono area']) {
      const control = canvas.getByRole('textbox', { name });
      await expect(control, name).toHaveAttribute('spellcheck', 'false');
      await expect(control, name).toHaveAttribute('autocapitalize', 'off');
      await expect(control, name).toHaveAttribute('autocorrect', 'off');
    }
    const bordered = canvas.getByRole('textbox', { name: 'Bordered input' });
    for (const name of ['spellcheck', 'autocapitalize', 'autocorrect']) {
      await expect(bordered).not.toHaveAttribute(name);
    }
  },
};

export const KeyboardInteraction: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search…" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', {
      name: 'Search',
    });
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await userEvent.keyboard('warehouse');
    await expect(input).toHaveValue('warehouse');
  },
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
    await expect(canvas.getByRole('button', { name: 'Inspect' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.tab({ shift: true });
    await expect(input).toHaveFocus();
  },
};

// Pressing the field, an addon or the inset around the control, focuses the
// text control, so the box works as one field. The field shows the text
// cursor, and an action in it keeps the arrow.
export const PressingAddonFocusesControl: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText data-testid="prefix">https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Host" defaultValue="warehouse.example" />
      <InputGroupAddon align="inline-end">
        <MagnifyingGlassIcon aria-hidden data-testid="icon" />
        <InputGroupButton>Check</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Host' });
    const group = groupOf(input) as HTMLElement;
    // Real presses: the prefix, the icon, and the group's padding at its
    // corner, clear of the input.
    const presses = [
      { part: canvas.getByTestId('prefix'), position: undefined },
      { part: canvas.getByTestId('icon'), position: undefined },
      { part: group, position: { x: 2, y: 2 } },
    ];
    for (const { part, position } of presses) {
      input.blur();
      await pointerClick(part, position);
      await expect(input, part.tagName).toHaveFocus();
    }
    await expect(getComputedStyle(group).cursor).toBe('text');
    await expect(
      getComputedStyle(canvas.getByRole('button', { name: 'Check' })).cursor
    ).toBe('default');
  },
};

// Inside a Dialog, Radix gives the panel tabindex="-1", and an overflowing body
// takes tabindex="0". A press on the prefix or the group's padding still
// focuses the control. Only a control inside the group keeps its own press.
export const AddonFocusesControlInDialog: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent title="Edit endpoint" className="nx:[max-height:320px]">
        <DialogBody>
          {Array.from({ length: 6 }, (_, line) => (
            <p key={line} className="nx:[margin:0]">
              {`Step ${line + 1}: the export posts each batch to this host.`}
            </p>
          ))}
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput
              aria-label="Host"
              defaultValue="warehouse.example"
            />
          </InputGroup>
        </DialogBody>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await within(document.body).findByRole('dialog', {
      name: 'Edit endpoint',
    });
    const body = dialog.querySelector('[data-slot="dialog-body"]');
    await expect(dialog).toHaveAttribute('tabindex', '-1');
    await waitFor(() => expect(body).toHaveAttribute('tabindex', '0'));
    const input = within(dialog).getByRole('textbox', { name: 'Host' });
    const group = groupOf(input) as HTMLElement;
    const presses = [
      { part: within(dialog).getByText('https://'), position: undefined },
      { part: group, position: { x: 2, y: 2 } },
    ];
    for (const { part, position } of presses) {
      input.blur();
      await pointerClick(part, position);
      await expect(input, part.tagName).toHaveFocus();
    }
  },
};

// Pressing Copy runs it and leaves focus in the field, so the caret stays.
// Tab still reaches Copy (CopyHasItsOwnFocus).
const copyToken = fn();

export const ButtonKeepsFieldFocus: Story = {
  beforeEach: () => {
    copyToken.mockClear();
  },
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Token" defaultValue="tok_8f2a91" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton onClick={copyToken}>Copy</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Token' });
    input.focus();
    await userEvent.click(canvas.getByRole('button', { name: 'Copy' }));
    await expect(copyToken).toHaveBeenCalledTimes(1);
    await expect(input).toHaveFocus();
  },
};

const submitNote = fn();

function handleNoteSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  submitNote(new FormData(event.currentTarget).get('note'));
}

/** Presses Ctrl plus Enter as one keydown with the given extra fields. */
function pressControlEnter(target: Element, init: KeyboardEventInit) {
  target.dispatchEvent(
    new KeyboardEvent('keydown', {
      key: 'Enter',
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
      ...init,
    })
  );
}

// Ctrl or Meta plus Enter submits the textarea's form. Plain Enter adds a line.
// An Enter that ends an IME composition, or a held key's repeat, sends nothing.
export const TextareaSubmitsWithModifierEnter: Story = {
  beforeEach: () => {
    submitNote.mockClear();
  },
  render: () => (
    <form onSubmit={handleNoteSubmit}>
      <InputGroup>
        <InputGroupTextarea aria-label="Note" name="note" />
        <InputGroupAddon align="block-end">
          <InputGroupButton type="submit">Post</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  ),
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Note',
    });
    const note = 'Retry at 02:00\nthen page on-call';
    await userEvent.click(textarea);
    await userEvent.keyboard('Retry at 02:00{Enter}then page on-call');
    await expect(textarea).toHaveValue(note);
    await expect(submitNote).not.toHaveBeenCalled();

    await userEvent.keyboard('{Control>}{Enter}{/Control}');
    await expect(submitNote).toHaveBeenCalledTimes(1);
    await expect(submitNote).toHaveBeenCalledWith(note);
    await userEvent.keyboard('{Meta>}{Enter}{/Meta}');
    await expect(submitNote).toHaveBeenCalledTimes(2);
    await expect(textarea).toHaveValue(note);

    pressControlEnter(textarea, { isComposing: true });
    pressControlEnter(textarea, { repeat: true });
    await expect(submitNote).toHaveBeenCalledTimes(2);
  },
};

/** A token field with a Copy action. */
function CopyField({ name }: { name: string }) {
  return (
    <div className="nx:w-80">
      <InputGroup>
        <InputGroupInput aria-label={name} defaultValue="tok_8f2a91" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Copy</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

// Hovering an in-group Button leaves its field at rest, so the Button's hover
// fill shows against the field's resting fill, in both modes. Hovering the
// field anywhere else still fills it.
export const InGroupButtonHover: Story = {
  parameters: { systemScope: false },
  render: () => (
    <div className="nx:flex nx:flex-col">
      <SystemScope
        mode="light"
        preferences={{ reduceMotion: true }}
        className="nx:p-6"
      >
        <CopyField name="Token, light" />
      </SystemScope>
      <SystemScope
        mode="dark"
        preferences={{ reduceMotion: true }}
        className="nx:p-6"
      >
        <CopyField name="Token, dark" />
      </SystemScope>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const mode of ['light', 'dark']) {
      const input = canvas.getByRole('textbox', { name: `Token, ${mode}` });
      const group = groupOf(input);
      const button = within(group as HTMLElement).getByRole('button', {
        name: 'Copy',
      });
      await pointerAway();
      const fieldRest = shellLook(group).fill;

      await pointerOver(button);
      await expect(group.matches(':hover'), mode).toBe(true);
      await expect(shellLook(group).fill, mode).toBe(fieldRest);
      const buttonHover = getComputedStyle(button).backgroundColor;
      await expect(buttonHover, mode).toBe(
        scopeColor(button, '--nx-color-background-hover')
      );
      await expect(buttonHover, mode).not.toBe(fieldRest);

      await pointerOver(input);
      await expect(shellLook(group).fill, mode).toBe(
        scopeColor(group, '--nx-color-background-hover')
      );
    }
    await pointerAway();
  },
};

const postReply = fn();

/** Records which Button submitted the form. */
function recordSubmitter(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const { submitter } = event.nativeEvent as SubmitEvent;
  postReply(submitter?.textContent ?? 'no submitter');
}

/** A reply form whose Post turns pending once it submits. */
function ReplyForm() {
  const [pending, setPending] = React.useState(false);
  function post(event: React.FormEvent<HTMLFormElement>) {
    recordSubmitter(event);
    setPending(true);
  }
  return (
    <form onSubmit={post}>
      <InputGroup>
        <InputGroupTextarea aria-label="Reply" name="reply" />
        <InputGroupAddon align="block-end">
          <InputGroupButton type="submit" loading={pending}>
            Post
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}

// Ctrl or Meta plus Enter presses the form's submit Button, as Enter in a
// field does. The form learns which Button submitted, and a pending Button
// blocks a second submit.
export const ModifierEnterPressesSubmitButton: Story = {
  beforeEach: () => {
    postReply.mockClear();
  },
  render: () => <ReplyForm />,
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Reply',
    });
    await userEvent.click(textarea);
    await userEvent.keyboard('Rerun at noon');
    await userEvent.keyboard('{Control>}{Enter}{/Control}');
    await expect(postReply).toHaveBeenCalledTimes(1);
    await expect(postReply).toHaveBeenCalledWith('Post');

    await expect(
      within(canvasElement).getByRole('button', { name: 'Post' })
    ).toHaveAttribute('aria-busy', 'true');
    await userEvent.keyboard('{Control>}{Enter}{/Control}');
    await userEvent.keyboard('{Meta>}{Enter}{/Meta}');
    await expect(postReply).toHaveBeenCalledTimes(1);
    await expect(textarea).toHaveValue('Rerun at noon');
  },
};

/** A reply form whose Post is natively disabled. */
function DisabledReplyForm() {
  return (
    <form onSubmit={recordSubmitter}>
      <InputGroup>
        <InputGroupTextarea aria-label="Reply" name="reply" />
        <InputGroupAddon align="block-end">
          <InputGroupButton type="submit" disabled>
            Post
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}

// Ctrl or Meta plus Enter presses the form's submit Button. A natively
// disabled one ignores the press, so the form does not submit.
export const ModifierEnterWithDisabledSubmitSendsNothing: Story = {
  beforeEach: () => {
    postReply.mockClear();
  },
  render: () => <DisabledReplyForm />,
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Reply',
    });
    await userEvent.click(textarea);
    await userEvent.keyboard('Rerun at noon');
    await userEvent.keyboard('{Control>}{Enter}{/Control}');
    await userEvent.keyboard('{Meta>}{Enter}{/Meta}');
    await expect(
      within(canvasElement).getByRole('button', { name: 'Post' })
    ).toBeDisabled();
    await expect(postReply).not.toHaveBeenCalled();
    await expect(textarea).toHaveValue('Rerun at noon');
  },
};

/** The fill a field box reads for its state, as the browser computes it. */
const fillSlot = (element: Element) =>
  getComputedStyle(element).getPropertyValue('--nx-field-fill').trim();

// The inner input reads the group's fill. The browser's autofill paints the
// input, and the field covers it with that fill, so an autofilled value never
// shows a patch of another state. Hovering the prefix hovers only the group.
export const InnerInputFollowsGroupFill: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:w-80">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Host" defaultValue="warehouse.example" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Host' });
    const group = groupOf(input);
    await pointerAway();
    await expect(fillSlot(input)).toBe(fillSlot(group));

    await pointerOver(within(canvasElement).getByText('https://'));
    await expect(input.matches(':hover')).toBe(false);
    await expect(shellLook(group).fill).toBe(
      scopeColor(group, '--nx-color-background-hover')
    );
    await expect(fillSlot(input), 'over the prefix').toBe(fillSlot(group));
    await pointerAway();
  },
};

// A natively disabled or a pending in-group button shows no hover of its own,
// so the field keeps its hover while the pointer is over it. An enabled button
// still takes the hover itself.
export const DisabledButtonKeepsFieldHover: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:w-80 nx:flex-col nx:gap-3">
      {[
        { name: 'Token', disabled: false, loading: false },
        { name: 'Locked token', disabled: true, loading: false },
        { name: 'Copying token', disabled: false, loading: true },
      ].map(({ name, disabled, loading }) => (
        <InputGroup key={name}>
          <InputGroupInput aria-label={name} defaultValue="tok_8f2a91" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton disabled={disabled} loading={loading}>
              Copy
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const open = groupOf(canvas.getByRole('textbox', { name: 'Token' }));
    await pointerAway();
    const rest = shellLook(open).fill;
    const hover = scopeColor(open, '--nx-color-background-hover');

    for (const name of ['Locked token', 'Copying token']) {
      const group = groupOf(canvas.getByRole('textbox', { name }));
      await pointerOver(within(group as HTMLElement).getByRole('button'));
      await expect(shellLook(group).fill, name).toBe(hover);
    }

    await pointerOver(within(open as HTMLElement).getByRole('button'));
    await expect(shellLook(open).fill).toBe(rest);
    await pointerAway();
  },
};

// The inner input paints no shell of its own: the group draws the one box.
export const InnerInputPaintsNothing: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:w-80">
      <InputGroup>
        <InputGroupInput aria-label="Email" aria-invalid defaultValue="jane@" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    const group = getComputedStyle(groupOf(input));
    await expect(group.borderTopColor).toBe(
      scopeColor(input, '--nx-color-error-border')
    );
    await expect(getComputedStyle(input).borderTopWidth).toBe('0px');
    await expect(getComputedStyle(input).backgroundColor).toBe(transparent);
    await userEvent.click(input);
    await expect(getComputedStyle(input).outlineStyle).toBe('none');
    await expect(getComputedStyle(input).borderTopWidth).toBe('0px');
    await expect(getComputedStyle(input).backgroundColor).toBe(transparent);
    await expect(group.outlineStyle).toBe('solid');
  },
};

// A consumer class on the input wins over the group's own classes.
export const ConsumerOverrides: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput
        aria-label="Name"
        className="nx:[padding-inline:16px] nx:[min-height:60px]"
      />
      <InputGroupTextarea
        aria-label="Notes"
        className="nx:[padding-inline:16px]"
      />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = getComputedStyle(
      canvas.getByRole('textbox', { name: 'Name' })
    );
    const textarea = getComputedStyle(
      canvas.getByRole('textbox', { name: 'Notes' })
    );
    await expect(input.paddingLeft).toBe('16px');
    await expect(input.minHeight).toBe('60px');
    await expect(textarea.paddingLeft).toBe('16px');
  },
};

export const Invalid: Story = {
  render: () => (
    <InputGroup data-testid="invalid">
      <InputGroupInput aria-label="Email" aria-invalid defaultValue="jane@" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByTestId('invalid');
    await expect(getComputedStyle(group).borderTopColor).toBe(
      scopeColor(group, '--nx-color-error-border')
    );
    await expect(getComputedStyle(group).backgroundColor).toBe(
      scopeColor(group, '--nx-color-error-subtle')
    );
  },
};

export const Disabled: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Disable the control, and the group takes the disabled look.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupInput
          aria-label="Email"
          placeholder="you@example.com"
          disabled
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton disabled>Invite</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-label="Message" disabled />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Email' });
    const textarea = canvas.getByRole('textbox', { name: 'Message' });
    await expect(input).toBeDisabled();
    await expect(textarea).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Invite' })).toBeDisabled();
    await expect(getComputedStyle(groupOf(input)).cursor).toBe('not-allowed');
    await expect(shellLook(groupOf(textarea))).toEqual(
      shellLook(groupOf(input))
    );
    await expect(getComputedStyle(textarea).cursor).toBe('not-allowed');
  },
};

// A disabled or pending button leaves its group enabled.
export const DisabledButtonOnly: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-4">
      {[
        { label: 'Enabled', disabled: false, loading: false },
        { label: 'Disabled button', disabled: true, loading: false },
        { label: 'Pending button', disabled: false, loading: true },
      ].map(({ label, disabled, loading }) => (
        <InputGroup key={label} aria-label={label}>
          <InputGroupInput aria-label="Email" defaultValue="jane@example.com" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton disabled={disabled} loading={loading}>
              Invite
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const enabled = canvas.getByRole('group', { name: 'Enabled' });
    const disabled = within(
      canvas.getByRole('group', { name: 'Disabled button' })
    ).getByRole('button');
    const pending = within(
      canvas.getByRole('group', { name: 'Pending button' })
    ).getByRole('button');
    // The disabled button is natively disabled. The pending one stays
    // focusable, so it reads aria-disabled only.
    await expect(disabled).toBeDisabled();
    await expect(pending).not.toBeDisabled();
    await expect(pending).toHaveAttribute('aria-disabled', 'true');
    for (const name of ['Disabled button', 'Pending button']) {
      const group = canvas.getByRole('group', { name });
      await expect(shellLook(group)).toEqual(shellLook(enabled));
      await expect(getComputedStyle(group).cursor).not.toBe('not-allowed');
    }
  },
};

export const ReadOnly: Story = {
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
        <InputGroupAddon data-testid="readonly-addon">
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Read-only account"
          defaultValue="acct_2"
          readOnly
        />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const editable = groupOf(
      canvas.getByRole('textbox', { name: 'Editable account' })
    );
    const readOnly = groupOf(
      canvas.getByRole('textbox', { name: 'Read-only account' })
    );
    await expect(shellLook(readOnly).fill).toBe(
      scopeColor(readOnly, '--nx-color-muted')
    );

    await pointerAway();
    const restFill = shellLook(editable).fill;
    await pointerOver(canvas.getByTestId('editable-addon'));
    await expect(shellLook(editable).fill).not.toBe(restFill);

    await pointerAway();
    const readOnlyRest = shellLook(readOnly).fill;
    await pointerOver(canvas.getByTestId('readonly-addon'));
    await expect(shellLook(readOnly).fill).toBe(readOnlyRest);
    await pointerAway();
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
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
        <InputGroupInput aria-label="URL" placeholder="example.com" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon" aria-label="Clear">
            <XIcon aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup variant="mono">
        <InputGroupInput aria-label="Run ID" defaultValue="run_8f2a91" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon" aria-label="Reveal">
            <EyeIcon aria-hidden />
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
