import * as React from 'react';

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import {
  fieldLook,
  movePointerAway,
  realInput,
  scopeColor,
} from '../../.storybook/story-support.ts';
import {
  errorMessageClasses,
  FieldErrorGlyph,
} from '../../lab/field-error.tsx';
import { SystemScope } from '../../scope/scope.tsx';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  type InputGroupProps,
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

type Variant = NonNullable<InputGroupProps['variant']>;

const variants: Variant[] = ['bordered', 'borderless', 'ghost', 'mono'];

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
          'InputGroup is one field around a text prefix or icon, an input and an optional named action. Use it for search boxes, URL prefixes and invite entry. Set `variant` on the group as on Input. For a plain field, use Input.',
      },
    },
  },
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Storybook reads tags from the story file itself, so this list stays local.
// Stories with it run only in the test runner, which drives the real browser.
const testOnlyTags = ['!dev', '!autodocs'];

/** The recipe's sizes: field height, text inset and glyph size. */
const sizes = [
  { size: 'sm', height: 40, inset: 14, glyph: 16 },
  { size: 'default', height: 48, inset: 20, glyph: 20 },
  { size: 'lg', height: 56, inset: 24, glyph: 20 },
] as const;

/** The recipe's 4px inset between the action and the field's inner edge. */
const actionInset = 4;

/** The recipe's rest look for a variant: fill and edge roles. */
const restRoles: Record<Variant, { fill: string; edge: string }> = {
  bordered: { fill: 'control-background', edge: 'control-border' },
  borderless: { fill: 'control-background', edge: 'transparent' },
  ghost: { fill: 'transparent', edge: 'transparent' },
  mono: { fill: 'control-background', edge: 'control-border' },
};

const labelClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-label)] nx:[color:var(--nx-color-foreground)]';
const invitedListClasses =
  'nx:m-0 nx:list-none nx:p-0 nx:[font:var(--nx-typography-font-body)]';

/** Reduce motion settles each state at once, so a play reads its final look. */
const settledScope: Decorator = (Story) => (
  <SystemScope
    mode="light"
    preferences={{ reduceMotion: true }}
    className="nx:p-6"
  >
    <Story />
  </SystemScope>
);

function groupOf(element: Element) {
  const group = element.closest('[data-slot="input-group"]');
  if (!group) throw new Error('Missing input group');
  return group;
}

/** The group's box inside its edge. */
function innerEdge(group: Element) {
  const box = group.getBoundingClientRect();
  const edge = parseFloat(getComputedStyle(group).borderTopWidth);
  return {
    top: box.top + edge,
    right: box.right - edge,
    bottom: box.bottom - edge,
    left: box.left + edge,
  };
}

/** Every element in the story that draws an outline. */
function outlinedIn(root: Element) {
  const elements = [...root.querySelectorAll('*')];
  if (elements.length === 0) throw new Error('The story rendered nothing');
  return elements.filter((element) => {
    const style = getComputedStyle(element);
    return style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
  });
}

const interactiveSelector =
  'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"], [role="button"], [role="link"]';

/** The interactive elements around an element, up to the story's root. */
function interactiveAncestors(element: Element, root: Element) {
  const found: Element[] = [];
  for (
    let node = element.parentElement;
    node && node !== root;
    node = node.parentElement
  ) {
    if (node.matches(interactiveSelector)) found.push(node);
  }
  return found;
}

// A search field: a leading icon addon and the input.
export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search lessons" />
    </InputGroup>
  ),
};

// A trailing action.
export const WithButton: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story:
          "Add a trailing action for the field's value. Name it for what it does.",
      },
    },
  },
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Email" placeholder="ada@example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Add</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
};

// A text prefix. Tab skips it and reaches the input.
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
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Site URL' });
    const prefix = canvas.getByText('https://');
    await expect(prefix.closest(interactiveSelector)).toBeNull();
    await userEvent.tab();
    await expect(input).toHaveFocus();
  },
};

// Technical text: the value takes the code font, and the prefix keeps the body
// font.
export const Mono: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story:
          'Set `variant="mono"` on the group for technical values, such as IDs.',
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
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Commit' });
    const style = getComputedStyle(input);
    await expect(style.fontFamily).toBe('ui-monospace, monospace');
    await expect(style.fontSize).toBe('16px');
    await expect(style.lineHeight).toBe('24px');
    await expect(input).toHaveValue('a1b2c3d');
    await expect(getComputedStyle(canvas.getByText('Commit')).fontFamily).toBe(
      '"DM Sans", system-ui, sans-serif'
    );
    await expect(groupOf(input)).toHaveAttribute('data-variant', 'mono');
    await expect(groupOf(input).getBoundingClientRect().height).toBe(48);
    // An ID is not prose, so the browser leaves its spelling alone.
    await expect(input).toHaveAttribute('spellcheck', 'false');
    await expect(input).toHaveAttribute('autocapitalize', 'none');
    await expect(input).toHaveAttribute('autocorrect', 'off');
  },
};

// A mono group's textarea takes the code font and the mono editing
// attributes too. A value the caller passes wins, and a bordered group's
// textarea keeps the browser's defaults.
export const MonoTextarea: Story = {
  render: () => (
    <div className="nx:grid nx:gap-3">
      <InputGroup variant="mono">
        <InputGroupTextarea aria-label="Query" defaultValue="select 1;" />
      </InputGroup>
      <InputGroup variant="mono">
        <InputGroupTextarea
          aria-label="Checked query"
          defaultValue="select 1;"
          spellCheck
        />
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-label="Notes" defaultValue="Practice twice" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const query = canvas.getByRole('textbox', { name: 'Query' });
    const style = getComputedStyle(query);
    await expect(style.fontFamily).toBe('ui-monospace, monospace');
    await expect(style.fontSize).toBe('16px');
    await expect(style.lineHeight).toBe('24px');
    await expect(query).toHaveAttribute('spellcheck', 'false');
    await expect(query).toHaveAttribute('autocapitalize', 'none');
    await expect(query).toHaveAttribute('autocorrect', 'off');

    const checked = canvas.getByRole('textbox', { name: 'Checked query' });
    await expect(checked).toHaveAttribute('spellcheck', 'true');
    await expect(checked).toHaveAttribute('autocapitalize', 'none');

    const notes = canvas.getByRole('textbox', { name: 'Notes' });
    for (const name of ['spellcheck', 'autocapitalize', 'autocorrect']) {
      await expect(notes, name).not.toHaveAttribute(name);
    }
  },
};

// Each variant paints the group's fill and edge from the recipe's roles. The
// text control inside paints no box of its own.
export const VariantRestPaint: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {variants.map((variant) => (
        <InputGroup key={variant} variant={variant}>
          <InputGroupAddon>
            <MagnifyingGlassIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput aria-label={variant} />
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('textbox')).toHaveLength(variants.length);
    for (const variant of variants) {
      const input = canvas.getByRole('textbox', { name: variant });
      const group = groupOf(input);
      const look = fieldLook(group);
      await expect(look.fill, variant).toBe(
        scopeColor(group, restRoles[variant].fill)
      );
      await expect(look.edge, variant).toBe(
        scopeColor(group, restRoles[variant].edge)
      );
      await expect(getComputedStyle(group).borderTopWidth, variant).toBe('1px');
      await expect(group, variant).toHaveAttribute('data-variant', variant);

      const control = getComputedStyle(input);
      await expect(control.backgroundColor, variant).toBe('rgba(0, 0, 0, 0)');
      await expect(control.borderTopWidth, variant).toBe('0px');
      await expect(control.color, variant).toBe(
        scopeColor(input, 'foreground')
      );
    }
  },
};

// Addons at each alignment: inline start and end, and stacked above or below.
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
        <InputGroupInput aria-label="Email" placeholder="ada@example.com" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Search" placeholder="Search lessons" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="ghost" size="icon-xs" aria-label="Clear">
            <XIcon aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon align="block-start">
          <InputGroupText>Learning goal</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Learning goal"
          placeholder="Finish unit 3"
        />
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          aria-label="Note"
          placeholder="What are you studying?"
        />
        <InputGroupAddon align="block-end">
          <InputGroupText>0 / 200</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

// The action sizes in a default field: each is 38px tall, with no block
// padding, and the icon sizes are square.
export const ButtonSizes: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupInput aria-label="Text actions" placeholder="xs / sm" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="xs">xs</InputGroupButton>
          <InputGroupButton size="sm">sm</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Icon actions" placeholder="icon sizes" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="ghost" size="icon-xs" aria-label="Show">
            <EyeIcon aria-hidden />
          </InputGroupButton>
          <InputGroupButton variant="ghost" size="icon-sm" aria-label="Clear">
            <XIcon aria-hidden />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');
    await expect(buttons).toHaveLength(4);

    await document.fonts.ready;
    for (const button of buttons) {
      const name = button.textContent || button.getAttribute('aria-label');
      const style = getComputedStyle(button);
      await expect(style.paddingTop, `${name}`).toBe('0px');
      await expect(style.paddingBottom, `${name}`).toBe('0px');
      await expect(button.getBoundingClientRect().height, `${name}`).toBe(38);
    }
    for (const name of ['Show', 'Clear']) {
      const button = canvas.getByRole('button', { name });
      await expect(button.getBoundingClientRect().width, name).toBe(38);
    }
  },
};

// The recipe's action inset: an action's box sits 4px inside the field's inner
// edge, above, below and at its end. An icon action is square.
export const ActionInset: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {sizes.map(({ size }) => (
        <React.Fragment key={size}>
          <InputGroup>
            <InputGroupInput size={size} aria-label={`Email, ${size}`} />
            <InputGroupAddon align="inline-end">
              <InputGroupButton>{`Add, ${size}`}</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupAddon>
              <InputGroupButton
                variant="ghost"
                size="icon-xs"
                aria-label={`Show password, ${size}`}
              >
                <EyeIcon aria-hidden />
              </InputGroupButton>
            </InputGroupAddon>
            <InputGroupInput
              size={size}
              type="password"
              aria-label={`Password, ${size}`}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                variant="ghost"
                size="icon-xs"
                aria-label={`Clear, ${size}`}
              >
                <XIcon aria-hidden />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </React.Fragment>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('button')).toHaveLength(sizes.length * 3);
    await document.fonts.ready;
    for (const { size, height, glyph } of sizes) {
      const action = height - 2 - 2 * actionInset;
      const add = canvas.getByRole('button', { name: `Add, ${size}` });
      const clear = canvas.getByRole('button', { name: `Clear, ${size}` });
      for (const button of [add, clear]) {
        const name = `${button.textContent || button.getAttribute('aria-label')}`;
        const group = groupOf(button);
        const inner = innerEdge(group);
        const box = button.getBoundingClientRect();
        await expect(group.getBoundingClientRect().height, name).toBe(height);
        await expect(box.height, name).toBe(action);
        await expect(box.top - inner.top, name).toBe(actionInset);
        await expect(inner.bottom - box.bottom, name).toBe(actionInset);
        await expect(inner.right - box.right, name).toBe(actionInset);
      }

      const leading = canvas.getByRole('button', {
        name: `Show password, ${size}`,
      });
      const leadingBox = leading.getBoundingClientRect();
      await expect(leadingBox.left - innerEdge(groupOf(leading)).left).toBe(
        actionInset
      );

      for (const button of [leading, clear]) {
        const box = button.getBoundingClientRect();
        await expect([box.width, box.height], size).toEqual([action, action]);
        const icon = button.querySelector('svg');
        if (!icon) throw new Error('Missing glyph');
        await expect(icon.getBoundingClientRect().width, size).toBe(glyph);
      }
    }
  },
};

// An action takes a press across the field's full height. Its hit area runs
// from its own box to the field's outer edge above and below, and no further.
// Its sides stay on its own box, so it never reaches the text control.
export const InGroupButtonHitArea: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {sizes.map(({ size }) => (
        <InputGroup key={size}>
          <InputGroupAddon>
            <InputGroupButton
              variant="ghost"
              size="icon-xs"
              aria-label="Show password"
            >
              <EyeIcon aria-hidden />
            </InputGroupButton>
          </InputGroupAddon>
          <InputGroupInput
            size={size}
            type="password"
            aria-label={`Password, ${size}`}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Add</InputGroupButton>
            <InputGroupButton variant="link">Reset</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole('button');
    await expect(buttons).toHaveLength(sizes.length * 3);
    await document.fonts.ready;
    for (const button of buttons) {
      const group = groupOf(button);
      const field = group.getBoundingClientRect();
      const { size, height } = sizes.find(
        (entry) =>
          group.querySelector(
            `[data-slot="input-group-control"][data-size="${entry.size}"]`
          ) !== null
      )!;
      const name = `${button.textContent || button.getAttribute('aria-label')} at ${size}`;
      // One row, so the field's edges are the action's row edges.
      await expect(field.height, `${name} field`).toBe(height);
      const cell = button.getBoundingClientRect();
      const x = cell.left + cell.width / 2;
      const y = cell.top + cell.height / 2;
      const hit = (atX: number, atY: number) =>
        document.elementFromPoint(atX, atY);
      await expect(cell.top - innerEdge(group).top, `${name} inset`).toBe(
        actionInset
      );
      await expect(hit(x, field.top + 1), `${name} top`).toBe(button);
      await expect(hit(x, field.bottom - 1), `${name} bottom`).toBe(button);
      await expect(hit(x, field.top - 1), `${name} above`).not.toBe(button);
      await expect(hit(x, field.bottom + 1), `${name} below`).not.toBe(button);
      await expect(hit(cell.left - 1, y), `${name} start`).not.toBe(button);
      await expect(hit(cell.right + 1, y), `${name} end`).not.toBe(button);
    }
  },
};

// A glyph or text prefix sits at the field's text inset, as the text of a
// plain Input does, with the 8px icon-label gap before the input.
export const AdornmentPosition: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {sizes.map(({ size }) => (
        <InputGroup key={size}>
          <InputGroupAddon data-testid={`lead-${size}`}>
            <MagnifyingGlassIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput size={size} aria-label={`Search, ${size}`} />
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const { size, height, inset, glyph } of sizes) {
      const icon = canvas.getByTestId(`lead-${size}`).querySelector('svg');
      if (!icon) throw new Error('Missing glyph');
      const input = canvas.getByRole('textbox', { name: `Search, ${size}` });
      const group = groupOf(icon);
      const inner = innerEdge(group);
      const box = icon.getBoundingClientRect();
      await expect(group.getBoundingClientRect().height, size).toBe(height);
      await expect(box.width, size).toBe(glyph);
      await expect(box.left - inner.left, size).toBe(inset);
      await expect(box.top - inner.top, size).toBe(inner.bottom - box.bottom);
      await expect(input.getBoundingClientRect().left - box.right, size).toBe(
        8
      );
      await expect(icon).toHaveAttribute('aria-hidden', 'true');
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
    <InputGroup>
      <InputGroupTextarea aria-label="Message" placeholder="Your message" />
      <InputGroupAddon align="block-end">
        <InputGroupText>Plain text only</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const textarea = within(canvasElement).getByRole('textbox', {
      name: 'Message',
    });
    await userEvent.type(textarea, 'Finish the unit 3 quiz');
    await expect(textarea).toHaveValue('Finish the unit 3 quiz');
  },
};

// The group is a role=group field with its variant; the control, addon, text
// and action carry data-slot hooks, and the control carries its size.
export const WithDataAttributes: Story = {
  render: () => (
    <InputGroup variant="borderless">
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Site URL" placeholder="example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Open</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('[data-slot="input-group"]');
    await expect(group).toBeInTheDocument();
    await expect(group).toHaveAttribute('role', 'group');
    await expect(group).toHaveAttribute('data-variant', 'borderless');

    const addons = canvasElement.querySelectorAll(
      '[data-slot="input-group-addon"]'
    );
    await expect(addons).toHaveLength(2);
    await expect(addons[0]).toHaveAttribute('data-align', 'inline-start');
    await expect(addons[1]).toHaveAttribute('data-align', 'inline-end');
    await expect(
      canvasElement.querySelector('[data-slot="input-group-text"]')
    ).toBeInTheDocument();

    const control = canvasElement.querySelector(
      '[data-slot="input-group-control"]'
    );
    await expect(control).toBeInTheDocument();
    await expect(control).toHaveAttribute('data-size', 'default');

    // The group is the field box. The text control's own rules, for its
    // placeholder, autofill and outline, sit on the control alone.
    await expect(group).toHaveClass('nx:field');
    await expect(group).not.toHaveClass('nx:field-input');
    await expect(control).toHaveClass('nx:field-input');

    const button = canvasElement.querySelector(
      '[data-slot="input-group-button"]'
    );
    await expect(button).toBeInTheDocument();
    await expect(button).toHaveAttribute('data-size', 'xs');
    await expect(button).toHaveAttribute('type', 'button');
  },
};

// A tap acts at once: the group skips the browser's double-tap zoom, and so
// does everything in it, its control and action included.
export const TapSkipsDoubleTapZoom: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Email" placeholder="ada@example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Add</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const group = canvasElement.querySelector(
      '[data-slot="input-group"]'
    ) as Element;
    await expect(group).toBeInTheDocument();
    await expect(getComputedStyle(group).touchAction).toBe('manipulation');
    await expect(
      getComputedStyle(canvas.getByRole('button', { name: 'Add' })).touchAction
    ).toBe('manipulation');
  },
};

// Clicking the action fires its handler, and the event bubbles to the group.
export const ClickInteraction: Story = {
  args: { onClick: fn() },
  render: (args) => (
    <InputGroup onClick={args.onClick}>
      <InputGroupInput aria-label="Email" placeholder="ada@example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Add</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

// Typing into the control updates its value.
export const KeyboardInteraction: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search lessons" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Search' });
    await userEvent.type(input, 'fractions');
    await expect(input).toHaveValue('fractions');
  },
};

// The group draws the error edge and fill; the inner control draws neither.
export const Invalid: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Email" aria-invalid defaultValue="ada@" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Email' });
    const group = groupOf(input);
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(getComputedStyle(group).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(group).borderTopColor).toBe(
      scopeColor(group, 'error-border')
    );
    await expect(getComputedStyle(group).backgroundColor).toBe(
      scopeColor(group, 'error-subtle')
    );
    await expect(getComputedStyle(input).borderTopWidth).toBe('0px');
    await expect(getComputedStyle(input).backgroundColor).toBe(
      'rgba(0, 0, 0, 0)'
    );
  },
};

// The spec's invalid and focused state on the group: the error edge and fill,
// with the same outer outline as a valid focused group. The inner control
// paints no fill, edge or outline of its own.
export const InvalidAndFocused: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupInput aria-label="Valid email" defaultValue="ada@x.io" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          aria-label="Invalid email"
          defaultValue="ada@"
          aria-invalid
        />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const valid = canvas.getByRole('textbox', { name: 'Valid email' });
    const invalid = canvas.getByRole('textbox', { name: 'Invalid email' });

    await expect(fieldLook(groupOf(invalid)).outline).toMatch(/^none /);

    await userEvent.click(valid);
    const validFocus = fieldLook(groupOf(valid));
    await expect(validFocus.edge).toBe(scopeColor(valid, 'focus-default'));
    await expect(validFocus.outline).toBe(
      `solid 2px ${scopeColor(valid, 'focus-default')}`
    );

    await userEvent.click(invalid);
    await expect(invalid).toHaveFocus();
    const invalidFocus = fieldLook(groupOf(invalid));
    await expect(invalidFocus.edge).toBe(scopeColor(invalid, 'error-border'));
    await expect(invalidFocus.fill).toBe(scopeColor(invalid, 'error-subtle'));
    await expect(invalidFocus.outline).toBe(validFocus.outline);

    const control = getComputedStyle(invalid);
    await expect(control.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(control.borderTopWidth).toBe('0px');
    await expect(control.outlineStyle).toBe('none');
  },
};

// One field box, one focus outline: with the input focused, the group draws
// the field outline and nothing else in the story draws one, in every variant.
export const OneFocusOutline: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {variants.map((variant) => (
        <InputGroup key={variant} variant={variant}>
          <InputGroupAddon>
            <MagnifyingGlassIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput aria-label={variant} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Go</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('textbox')).toHaveLength(variants.length);
    await expect(outlinedIn(canvasElement)).toEqual([]);
    for (const variant of variants) {
      const input = canvas.getByRole('textbox', { name: variant });
      const group = groupOf(input);
      await userEvent.click(input);
      await expect(input, variant).toHaveFocus();
      await expect(outlinedIn(canvasElement), variant).toEqual([group]);
      const style = getComputedStyle(group);
      await expect(style.outlineStyle, variant).toBe('solid');
      await expect(style.outlineWidth, variant).toBe('2px');
      await expect(style.outlineOffset, variant).toBe('2px');
      await expect(style.outlineColor, variant).toBe(
        scopeColor(group, 'focus-default')
      );
      await expect(style.borderTopColor, variant).toBe(
        scopeColor(group, 'focus-default')
      );
    }
  },
};

// The action is a real Button with its own outline. Tab moves from the input
// to the action, the field outline leaves, and the action's outline is the only
// one. The action holds no interactive element and sits in none.
export const ActionOwnFocus: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Email" defaultValue="ada@example.com" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Add</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const input = await realInput();
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Email' });
    const action = canvas.getByRole('button', { name: 'Add' });
    const group = groupOf(field);

    await input.click(field);
    await expect(field).toHaveFocus();
    await expect(outlinedIn(canvasElement)).toEqual([group]);

    await input.tab();
    await expect(action).toHaveFocus();
    await expect(action.matches(':focus-visible')).toBe(true);
    await expect(outlinedIn(canvasElement)).toEqual([action]);
    const style = getComputedStyle(action);
    await expect(style.outlineStyle).toBe('solid');
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
    await expect(style.outlineColor).toBe(scopeColor(action, 'focus-default'));
    // The outline fills the 4px inset and stops at the field's inner edge.
    await expect(
      innerEdge(group).right - action.getBoundingClientRect().right
    ).toBe(parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset));

    await expect(interactiveAncestors(action, canvasElement)).toEqual([]);
    await expect(action.querySelectorAll(interactiveSelector)).toHaveLength(0);

    await input.tab({ shift: true });
    await expect(field).toHaveFocus();
    await expect(outlinedIn(canvasElement)).toEqual([group]);
    await movePointerAway();
  },
};

/** Fails unless the control has focus and the group draws the focus edge and outline. */
async function expectFocusedField(control: Element, label: string) {
  const group = groupOf(control);
  const focus = scopeColor(group, 'focus-default');
  await expect(control, label).toHaveFocus();
  await expect(fieldLook(group).edge, label).toBe(focus);
  await expect(fieldLook(group).outline, label).toBe(`solid 2px ${focus}`);
  await expect(getComputedStyle(group).outlineOffset, label).toBe('2px');
}

// The whole field takes a click. A press on a text addon or on the inset
// around the control hands focus to the control. The field shows the text
// cursor, and an action keeps the arrow. The group sits in a `tabindex="-1"`
// element, as it does in a Dialog panel, and still hands the press on.
export const AddonFocusesControl: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [
    settledScope,
    (Story) => (
      <div tabIndex={-1}>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Course site" defaultValue="course.example" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Copy</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    const canvas = within(canvasElement);
    const control = canvas.getByRole('textbox', { name: 'Course site' });
    const group = groupOf(control);
    const copy = canvas.getByRole('button', { name: 'Copy' });
    await expect(getComputedStyle(group).cursor).toBe('text');
    await expect(getComputedStyle(copy).cursor).toBe('default');

    await pointer.click(canvas.getByText('https://'));
    await expectFocusedField(control, 'https://');

    control.blur();
    await expect(control).not.toHaveFocus();
    const box = group.getBoundingClientRect();
    await pointer.click(group, { position: { x: 4, y: box.height / 2 } });
    await expectFocusedField(control, 'start inset');
    await movePointerAway();
  },
};

// A press on an interactive element in an addon, such as a native select,
// stays with that element. Only a press on decoration hands focus to the
// control.
export const AddonControlKeepsItsPress: Story = {
  tags: testOnlyTags,
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Lesson length" defaultValue="20" />
      <InputGroupAddon align="inline-end">
        <select aria-label="Unit" defaultValue="minutes">
          <option>minutes</option>
          <option>hours</option>
        </select>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    const canvas = within(canvasElement);
    const unit = canvas.getByRole('combobox', { name: 'Unit' });
    await pointer.click(unit);
    await expect(unit).toHaveFocus();
    await expect(
      canvas.getByRole('textbox', { name: 'Lesson length' })
    ).not.toHaveFocus();
    await pointer.keyboard('{Escape}');
    await movePointerAway();
  },
};

const pressCopy = fn();

// A pointer press on an action leaves focus in the field, so the caret stays
// and the field keeps its focus edge and outline. Tab still reaches the
// action (KeyboardActionOrder).
export const PressKeepsFieldFocus: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope],
  beforeEach: () => {
    pressCopy.mockClear();
  },
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Course site" defaultValue="course.example" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton onClick={pressCopy}>Copy</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    const canvas = within(canvasElement);
    const control = canvas.getByRole('textbox', { name: 'Course site' });
    await pointer.click(control);
    await expectFocusedField(control, 'before Copy');

    await pointer.click(canvas.getByRole('button', { name: 'Copy' }));
    await expect(pressCopy).toHaveBeenCalledTimes(1);
    await expectFocusedField(control, 'after Copy');
    await movePointerAway();
  },
};

const submitNote = fn();

function handleNoteSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  submitNote(event.currentTarget.getAttribute('aria-label'));
}

/** A form named `name` around a notes textarea. Children are its addons. */
function NoteForm({
  name,
  children,
}: {
  name: string;
  children?: React.ReactNode;
}) {
  return (
    <form aria-label={name} onSubmit={handleNoteSubmit}>
      <InputGroup>
        <InputGroupTextarea aria-label={`${name} notes`} />
        {children}
      </InputGroup>
    </form>
  );
}

// Ctrl or Meta with Enter submits a textarea's form as Enter does in a
// one-line field: it clicks the form's submit button. A pending or disabled
// button blocks it, and a form without one still submits. Plain Enter adds a
// line. A held key, or an Enter that ends an input method's composition,
// submits nothing more.
export const TextareaSubmitsWithModEnter: Story = {
  tags: testOnlyTags,
  beforeEach: () => {
    submitNote.mockClear();
  },
  render: () => (
    <div className="nx:grid nx:gap-3">
      <NoteForm name="Lesson">
        <InputGroupAddon align="block-end">
          <InputGroupButton type="submit">Save notes</InputGroupButton>
        </InputGroupAddon>
      </NoteForm>
      <NoteForm name="Saving">
        <InputGroupAddon align="block-end">
          <InputGroupButton type="submit" loading>
            Save notes
          </InputGroupButton>
        </InputGroupAddon>
      </NoteForm>
      <NoteForm name="Locked">
        <InputGroupAddon align="block-end">
          <InputGroupButton type="submit" disabled>
            Save notes
          </InputGroupButton>
        </InputGroupAddon>
      </NoteForm>
      <NoteForm name="Draft" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const keys = await realInput();
    const canvas = within(canvasElement);
    const notesIn = (name: string) =>
      canvas.getByRole('textbox', { name: `${name} notes` });
    const notes = notesIn('Lesson');
    notes.focus();
    await keys.keyboard('Clap{Enter}Play');
    await expect(notes).toHaveValue('Clap\nPlay');
    await expect(submitNote).not.toHaveBeenCalled();

    await keys.keyboard('{Control>}{Enter}{/Control}');
    await expect(submitNote).toHaveBeenCalledTimes(1);
    await keys.keyboard('{Meta>}{Enter}{/Meta}');
    await expect(submitNote).toHaveBeenCalledTimes(2);
    await expect(notes).toHaveValue('Clap\nPlay');

    let repeats = 0;
    function countRepeat(event: KeyboardEvent) {
      if (event.repeat) repeats += 1;
    }
    notes.addEventListener('keydown', countRepeat);
    await keys.keyboard('{Control>}{Enter>3/}{/Control}');
    notes.removeEventListener('keydown', countRepeat);
    await expect(repeats, 'repeated keydowns').toBe(2);
    await expect(submitNote).toHaveBeenCalledTimes(3);
    await expect(notes).toHaveValue('Clap\nPlay');

    // An Enter that confirms an input method's composition is not a submit.
    notes.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Enter',
        ctrlKey: true,
        isComposing: true,
        bubbles: true,
        cancelable: true,
      })
    );
    await expect(submitNote).toHaveBeenCalledTimes(3);

    for (const name of ['Saving', 'Locked', 'Draft']) {
      notesIn(name).focus();
      await keys.keyboard('{Control>}{Enter}{/Control}');
    }
    await expect(submitNote.mock.calls).toEqual([
      ['Lesson'],
      ['Lesson'],
      ['Lesson'],
      ['Draft'],
    ]);
  },
};

const submitSite = fn();

function handleSiteSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  submitSite();
}

// A held Enter in the group's input submits its form once.
export const HeldEnterSubmitsOnce: Story = {
  tags: testOnlyTags,
  beforeEach: () => {
    submitSite.mockClear();
  },
  render: () => (
    <form onSubmit={handleSiteSubmit}>
      <InputGroup>
        <InputGroupInput
          aria-label="Course site"
          defaultValue="course.example"
        />
      </InputGroup>
    </form>
  ),
  play: async ({ canvasElement }) => {
    const keys = await realInput();
    const input = within(canvasElement).getByRole('textbox', {
      name: 'Course site',
    });
    let repeats = 0;
    function countRepeat(event: KeyboardEvent) {
      if (event.repeat) repeats += 1;
    }
    input.addEventListener('keydown', countRepeat);
    input.focus();
    await keys.keyboard('{Enter>3/}');
    input.removeEventListener('keydown', countRepeat);
    await expect(repeats, 'repeated keydowns').toBe(2);
    await expect(submitSite).toHaveBeenCalledTimes(1);
  },
};

/** A site field with a quiet ghost Clear action and a secondary Copy action. */
function ActionsField({ name }: { name: string }) {
  return (
    <InputGroup>
      <InputGroupInput aria-label={name} defaultValue="course.example" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          variant="ghost"
          size="icon-xs"
          aria-label={`Clear ${name}`}
        >
          <XIcon aria-hidden />
        </InputGroupButton>
        <InputGroupButton variant="secondary">{`Copy ${name}`}</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}

// Hovering an action leaves its field at rest, so the action's own hover fill
// reads against the field's resting fill, in both modes. Hovering the input
// still paints the field's hover.
export const InGroupActionHover: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:grid nx:gap-3">
      <ActionsField name="light site" />
      <SystemScope
        mode="dark"
        preferences={{ reduceMotion: true }}
        className="nx:p-6"
      >
        <ActionsField name="dark site" />
      </SystemScope>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    const canvas = within(canvasElement);
    for (const mode of ['light', 'dark']) {
      const name = `${mode} site`;
      const control = canvas.getByRole('textbox', { name });
      const group = groupOf(control);
      const rest = fieldLook(group).fill;
      await expect(rest, mode).toBe(scopeColor(group, 'control-background'));
      for (const action of [
        canvas.getByRole('button', { name: `Clear ${name}` }),
        canvas.getByRole('button', { name: `Copy ${name}` }),
      ]) {
        const label = `${mode}, ${action.getAttribute('aria-label') ?? action.textContent}`;
        const actionRest = getComputedStyle(action).backgroundColor;
        await pointer.hover(action);
        await expect(action.matches(':hover'), label).toBe(true);
        await expect(group.matches(':hover'), label).toBe(true);
        await expect(fieldLook(group).fill, label).toBe(rest);
        const actionHover = getComputedStyle(action).backgroundColor;
        await expect(actionHover, label).toBe(
          scopeColor(action, 'background-hover')
        );
        await expect(actionHover, label).not.toBe(actionRest);
        await expect(actionHover, label).not.toBe(rest);
      }
      await pointer.hover(control);
      await expect(fieldLook(group).fill, `${mode}, input`).toBe(
        scopeColor(group, 'background-hover')
      );
    }
    await movePointerAway();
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
    <InputGroup>
      <InputGroupInput
        aria-label="Email"
        placeholder="ada@example.com"
        disabled
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton disabled>Add</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Email' });
    const group = groupOf(input);
    await expect(input).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Add' })).toBeDisabled();
    await expect(getComputedStyle(group).cursor).toBe('not-allowed');
    await expect(getComputedStyle(input).cursor).toBe('not-allowed');
    await expect(fieldLook(group).fill).toBe(scopeColor(group, 'disabled'));
    await expect(getComputedStyle(input).color).toBe(
      scopeColor(input, 'disabled-foreground')
    );
  },
};

// A disabled textarea dims its group the same way.
export const DisabledTextarea: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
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
      scopeColor(textarea, 'disabled-foreground')
    );
  },
};

// Disabled outranks invalid: a disabled, invalid control beside a focused
// action draws its group as disabled.
export const DisabledInvalid: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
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
    await expect(fieldLook(groupOf(both)).fill).toBe(
      scopeColor(both, 'disabled')
    );
  },
};

// A disabled or pending action leaves its group enabled. A pending action is
// busy, not natively disabled, so it keeps focus. An enabled action shows the
// arrow over the field's text cursor, and a blocked one keeps its own.
export const DisabledButtonOnly: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-4">
      {[
        { label: 'Enabled', disabled: false, loading: false },
        { label: 'Disabled action', disabled: true, loading: false },
        { label: 'Pending action', disabled: false, loading: true },
      ].map(({ label, disabled, loading }) => (
        <InputGroup key={label} aria-label={label}>
          <InputGroupInput aria-label="Email" defaultValue="ada@example.com" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton disabled={disabled} loading={loading}>
              Add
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
    const actionIn = (name: string) =>
      within(canvas.getByRole('group', { name })).getByRole('button');
    await expect(actionIn('Disabled action')).toBeDisabled();
    const pending = actionIn('Pending action');
    await expect(pending).not.toBeDisabled();
    await expect(pending).toHaveAttribute('aria-disabled', 'true');
    await expect(pending).toHaveAttribute('aria-busy', 'true');
    const cursorOf = (element: Element) => getComputedStyle(element).cursor;
    await expect(cursorOf(actionIn('Enabled'))).toBe('default');
    await expect(cursorOf(actionIn('Disabled action'))).toBe('not-allowed');
    await expect(cursorOf(pending)).toBe('progress');
    const names = ['Disabled action', 'Pending action'];
    for (const name of names) {
      const group = canvas.getByRole('group', { name });
      const style = getComputedStyle(group);
      await expect(style.backgroundColor, name).toBe(
        enabledStyle.backgroundColor
      );
      await expect(style.borderTopColor, name).toBe(
        enabledStyle.borderTopColor
      );
      await expect(style.cursor, name).toBe(enabledStyle.cursor);
      await expect(style.cursor, name).not.toBe('not-allowed');
      await expect(
        getComputedStyle(within(group).getByRole('textbox')).color,
        name
      ).toBe(enabledText.color);
    }
  },
};

// The spec's read-only state on the group: hovering anywhere on the group,
// addon included, paints an editable field `background-hover` and leaves a
// read-only one at its `muted` rest. A read-only field still takes focus.
export const ReadOnlyNoHoverLift: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <InputGroup>
        <InputGroupAddon data-testid="editable-addon">
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput aria-label="Editable course" defaultValue="Algebra" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon data-testid="read-only-addon">
          <MagnifyingGlassIcon aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          aria-label="Read-only course"
          defaultValue="Algebra"
          readOnly
        />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    const canvas = within(canvasElement);
    const editable = canvas.getByRole('textbox', { name: 'Editable course' });
    const readOnly = canvas.getByRole('textbox', { name: 'Read-only course' });
    const editableGroup = groupOf(editable);
    const readOnlyGroup = groupOf(readOnly);

    const rest = fieldLook(readOnlyGroup);
    await expect(rest.fill).toBe(scopeColor(readOnly, 'muted'));
    await expect(fieldLook(readOnly).text).toBe(
      scopeColor(readOnly, 'foreground')
    );

    await pointer.hover(canvas.getByTestId('editable-addon'));
    await expect(editableGroup.matches(':hover')).toBe(true);
    await expect(fieldLook(editableGroup).fill).toBe(
      scopeColor(editable, 'background-hover')
    );

    await pointer.hover(canvas.getByTestId('read-only-addon'));
    await expect(readOnlyGroup.matches(':hover')).toBe(true);
    await expect(fieldLook(readOnlyGroup)).toEqual(rest);

    await pointer.click(readOnly);
    await expect(readOnly).toHaveFocus();
    const focus = fieldLook(readOnlyGroup);
    await expect(focus.fill).toBe(scopeColor(readOnly, 'muted'));
    await expect(focus.edge).toBe(scopeColor(readOnly, 'focus-default'));
    await expect(focus.outline).toBe(
      `solid 2px ${scopeColor(readOnly, 'focus-default')}`
    );
    await movePointerAway();
  },
};

// Hovering an addon lifts the whole group. The inner control inherits the
// group's fill variable, so its autofill paint matches the group in every
// state.
export const ControlFollowsGroupFill: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <InputGroup>
      <InputGroupAddon data-testid="addon">
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" />
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Search' });
    const group = groupOf(input);
    const fill = (element: Element) =>
      getComputedStyle(element).getPropertyValue('--nx-field-fill');

    const rest = fill(group);
    await expect(fill(input)).toBe(rest);
    await pointer.hover(canvas.getByTestId('addon'));
    await expect(input.matches(':hover')).toBe(false);
    await expect(fill(group)).not.toBe(rest);
    await expect(fill(input)).toBe(fill(group));
    await movePointerAway();
  },
};

const stateLabelClasses =
  'nx:[font:var(--nx-typography-font-label)] nx:[color:var(--nx-color-foreground)]';

export const StateMatrix: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Compose every field state from InputGroup parts, with no `aria-invalid` on warning and a pending arc addon for loading.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-4">
      <div className="nx:grid nx:gap-2">
        <span className={stateLabelClasses}>Default</span>
        <InputGroup>
          <InputGroupInput
            aria-label="Default email"
            placeholder="ada@example.com"
          />
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-2">
        <span className={stateLabelClasses}>Read-only</span>
        <InputGroup>
          <InputGroupInput
            aria-label="Read-only email"
            aria-describedby="state-readonly-message"
            defaultValue="ada@example.com"
            readOnly
          />
          <InputGroupAddon align="block-end">
            <InputGroupText id="state-readonly-message">
              Submitted value. You can select it but not edit it here.
            </InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-2">
        <span className={stateLabelClasses}>Disabled</span>
        <InputGroup>
          <InputGroupInput
            aria-label="Disabled email"
            defaultValue="ada@example.com"
            disabled
          />
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-2">
        <span className={stateLabelClasses}>Warning</span>
        <InputGroup>
          <InputGroupInput
            aria-label="Warning email"
            aria-describedby="state-warning-message"
            defaultValue="ada@another-school.example"
          />
          <InputGroupAddon align="block-end">
            <InputGroupText id="state-warning-message">
              This learner is outside your school. They join after review.
            </InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div className="nx:grid nx:gap-2">
        <span className={stateLabelClasses}>Error</span>
        <InputGroup>
          <InputGroupInput
            aria-label="Invalid email"
            aria-describedby="state-error-message"
            aria-invalid
            defaultValue="ada@"
          />
        </InputGroup>
        <p id="state-error-message" className={errorMessageClasses}>
          Add a domain after the @, such as ada@example.com.
        </p>
      </div>
      <div className="nx:grid nx:gap-2">
        <span className={stateLabelClasses}>Loading</span>
        <InputGroup data-testid="state-loading-group" aria-busy="true">
          <InputGroupInput
            aria-label="Loading username"
            aria-describedby="state-loading-message"
            defaultValue="ada"
          />
          <InputGroupAddon align="inline-end">
            <span aria-hidden="true" className="nx:pending-arc" />
          </InputGroupAddon>
          <InputGroupAddon align="block-end">
            <InputGroupText id="state-loading-message" role="status">
              Checking availability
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
    await expect(warning).toHaveAccessibleDescription(
      'This learner is outside your school. They join after review.'
    );
    await expect(error).toHaveAttribute('aria-invalid', 'true');
    await expect(error).toHaveAccessibleDescription(
      'Add a domain after the @, such as ada@example.com.'
    );
    await expect(canvas.getByTestId('state-loading-group')).toHaveAttribute(
      'aria-busy',
      'true'
    );
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Checking availability'
    );
  },
};

// The three sizes match a standalone Input's height and text inset.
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
    <div className="nx:flex nx:flex-col nx:gap-3">
      {sizes.map(({ size }) => (
        <InputGroup key={size}>
          <InputGroupAddon>
            <MagnifyingGlassIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            size={size}
            aria-label={`Search, ${size}`}
            placeholder="Search"
          />
        </InputGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('textbox')).toHaveLength(sizes.length);
    for (const { size, height, inset } of sizes) {
      const name = `Search, ${size}`;
      const group = groupOf(canvas.getByRole('textbox', { name }));
      await expect(group.getBoundingClientRect().height, name).toBe(height);
      await expect(getComputedStyle(group).paddingInlineStart, name).toBe(
        `${inset}px`
      );
      await expect(getComputedStyle(group).borderTopLeftRadius, name).toBe(
        '10px'
      );
    }
  },
};

// Addon text is the body type in `muted-foreground` at every size and in a mono
// group. The action keeps the Button label type.
export const AddonType: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {sizes.map(({ size }) => (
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
      <InputGroup variant="mono">
        <InputGroupAddon>
          <InputGroupText data-testid="text-mono">Commit</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Commit" defaultValue="a1b2c3d" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Open mono</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cases = [...sizes.map(({ size }) => size), 'mono'];
    await expect(canvas.getAllByRole('button')).toHaveLength(cases.length);
    for (const name of cases) {
      const text = canvas.getByTestId(`text-${name}`);
      const style = getComputedStyle(text);
      await expect(style.fontFamily, name).toBe(
        '"DM Sans", system-ui, sans-serif'
      );
      await expect(style.fontSize, name).toBe('16px');
      await expect(style.lineHeight, name).toBe('24px');
      await expect(style.fontWeight, name).toBe('400');
      await expect(style.color, name).toBe(
        scopeColor(text, 'muted-foreground')
      );

      const button = canvas.getByRole('button', { name: `Open ${name}` });
      const label = getComputedStyle(button);
      await expect(label.fontWeight, name).toBe('600');
      await expect(label.fontSize, name).toBe('16px');
    }
  },
};

// At 200% text each group grows with its text, as a standalone Input does. Its
// action still sits 4px inside the edge, and an icon action keeps its width. A
// mono group follows the code text size instead, which is unchanged here.
export const LargerText: Story = {
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ uiFontSize: 32 }}>
        <Story />
      </SystemScope>
    ),
  ],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {sizes.map(({ size }) => (
        <InputGroup key={size}>
          <InputGroupInput size={size} aria-label={`Search, ${size}`} />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              variant="ghost"
              size="icon-xs"
              aria-label={`Clear, ${size}`}
            >
              <XIcon aria-hidden />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
      <InputGroup>
        <InputGroupInput aria-label="Email" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Add</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup variant="mono">
        <InputGroupInput aria-label="Run ID" defaultValue="run_8f2a91" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await document.fonts.ready;
    // The 48px line plus 8px above and below.
    const grown = 64;
    const actions = [
      ...sizes.map(({ size, height }) => ({
        name: `Clear, ${size}`,
        width: height - 2 - 2 * actionInset,
      })),
      { name: 'Add', width: undefined },
    ];
    for (const { name, width } of actions) {
      const button = canvas.getByRole('button', { name });
      const box = button.getBoundingClientRect();
      const group = groupOf(button);
      const inner = innerEdge(group);
      await expect(group.getBoundingClientRect().height, name).toBe(grown);
      await expect(box.height, name).toBe(grown - 2 - 2 * actionInset);
      await expect(box.top - inner.top, name).toBe(actionInset);
      await expect(inner.right - box.right, name).toBe(actionInset);
      if (width !== undefined) await expect(box.width, name).toBe(width);
      // The hit area still reaches the grown field's edges.
      const field = group.getBoundingClientRect();
      const x = box.left + box.width / 2;
      await expect(document.elementFromPoint(x, field.top + 1), name).toBe(
        button
      );
      await expect(document.elementFromPoint(x, field.bottom - 1), name).toBe(
        button
      );
    }
    // The hit area reaches past the action's box, so the label's own box,
    // not the action's scroll size, shows the label fits.
    const add = canvas.getByRole('button', { name: 'Add' });
    const label = add.querySelector('[data-slot="button-label"]') as Element;
    await expect(label.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      add.getBoundingClientRect().top
    );
    await expect(label.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      add.getBoundingClientRect().bottom
    );
    await expect(add.scrollWidth).toBeLessThanOrEqual(add.clientWidth);
    const mono = groupOf(canvas.getByRole('textbox', { name: 'Run ID' }));
    await expect(mono.getBoundingClientRect().height).toBe(48);
  },
};

// A prefix and an action that would leave the input under 6em (96px) wrap the
// action to a second row inside the field. The input keeps the first row. The
// action sits the 8px row gap and its 4px inset below it, at the end, 4px
// inside the edge.
export const ActionWrapsBeforeInputSqueezes: Story = {
  render: () => (
    <div className="nx:w-[240px]">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Host" defaultValue="course.example" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Copy</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await document.fonts.ready;
    const input = canvas.getByRole('textbox', { name: 'Host' });
    const field = input.getBoundingClientRect();
    const action = canvas.getByRole('button', { name: 'Copy' });
    const box = action.getBoundingClientRect();
    const inner = innerEdge(groupOf(input));
    const rowGap = parseFloat(getComputedStyle(groupOf(input)).rowGap);
    await expect(rowGap).toBe(8);
    await expect(field.width, 'input width').toBeGreaterThanOrEqual(96);
    await expect(box.top - field.bottom, 'below the input').toBe(
      rowGap + actionInset
    );
    await expect(inner.right - box.right, 'end inset').toBe(actionInset);
    await expect(inner.bottom - box.bottom, 'bottom inset').toBe(actionInset);
  },
};

/**
 * Grouped field text never drops under 16px, whatever the text-size
 * preference, in an input or a textarea, mono included. The addon text
 * follows the preference.
 */
export const FieldTextFloor: Story = {
  parameters: { systemScope: false },
  render: () => (
    <SystemScope
      mode="light"
      preferences={{ uiFontSize: 14, codeFontSize: 14 }}
      className="nx:flex nx:flex-col nx:[gap:12px] nx:[padding:24px]"
    >
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Course site" />
      </InputGroup>
      <InputGroup variant="mono">
        <InputGroupInput aria-label="Lesson ID" defaultValue="lesson_3" />
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea aria-label="Lesson note" />
      </InputGroup>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const controls = canvas.getAllByRole('textbox');
    await expect(controls).toHaveLength(3);
    for (const control of controls) {
      const name = control.getAttribute('aria-label') ?? '';
      await expect(getComputedStyle(control).fontSize, name).toBe('16px');
    }
    await expect(getComputedStyle(canvas.getByText('https://')).fontSize).toBe(
      '14px'
    );
  },
};

/**
 * The input's basis follows its text: 6em, 96px at 100% text. At 200% text in
 * a phone-width field a prefix and an action still leave it six of its own
 * characters wide, and the action wraps to a second row instead.
 */
export const InputBasisFollowsText: Story = {
  parameters: { systemScope: false },
  render: () => (
    <SystemScope
      mode="light"
      preferences={{ uiFontSize: 32 }}
      className="nx:[width:288px]"
    >
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Host" defaultValue="course.example" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Copy</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await document.fonts.ready;
    const input = canvas.getByRole('textbox', { name: 'Host' });
    const size = parseFloat(getComputedStyle(input).fontSize);
    await expect(size).toBe(32);
    await expect(
      input.getBoundingClientRect().width,
      'input width'
    ).toBeGreaterThanOrEqual(6 * size);
    const action = canvas.getByRole('button', { name: 'Copy' });
    await expect(action.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      input.getBoundingClientRect().bottom
    );
  },
};

// The recipe's invite entry: an email field and an Add action. A rejected
// address stays in the field, the error below the group says how to fix it,
// and focus returns to the field. A valid address is added and the field
// clears.
export const InviteEntry: Story = {
  tags: ['docs'],
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: function InviteEntryStory() {
    const id = React.useId();
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [error, setError] = React.useState('');
    const [invited, setInvited] = React.useState<string[]>([]);
    function submit(event: React.FormEvent<HTMLFormElement>) {
      event.preventDefault();
      const form = event.currentTarget;
      const email = String(new FormData(form).get('email')).trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        setError(
          'Enter an email address with an @ and a domain, such as ada@example.com.'
        );
        inputRef.current?.focus();
        return;
      }
      setError('');
      setInvited([...invited, email]);
      form.reset();
    }
    return (
      <form noValidate onSubmit={submit} className="nx:grid nx:gap-2">
        <label htmlFor={id} className={labelClasses}>
          Invite by email
        </label>
        <InputGroup>
          <InputGroupAddon>
            <EnvelopeIcon aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            ref={inputRef}
            id={id}
            name="email"
            type="email"
            placeholder="ada@example.com"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton type="submit">Add</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        {error && (
          <p id={`${id}-error`} className={errorMessageClasses}>
            <FieldErrorGlyph />
            {error}
          </p>
        )}
        <ul aria-label="Invited" className={invitedListClasses}>
          {invited.map((email) => (
            <li key={email}>{email}</li>
          ))}
        </ul>
      </form>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Invite by email' });
    const group = groupOf(input);
    const correction =
      'Enter an email address with an @ and a domain, such as ada@example.com.';

    await userEvent.type(input, 'not-an-email');
    await userEvent.click(canvas.getByRole('button', { name: 'Add' }));
    await expect(input).toHaveValue('not-an-email');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveFocus();
    await expect(input).toHaveAccessibleDescription(correction);
    await expect(getComputedStyle(group).borderTopColor).toBe(
      scopeColor(group, 'error-border')
    );

    // The error sits below the group, outside the field box: its alert
    // glyph, hidden from assistive tech, and the correction.
    const error = document.getElementById(
      input.getAttribute('aria-describedby') ?? ''
    ) as HTMLElement;
    await expect(error).toHaveTextContent(correction);
    await expect(
      error.querySelectorAll('svg[aria-hidden="true"]')
    ).toHaveLength(1);
    await expect(group.contains(error)).toBe(false);
    await expect(error.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      group.getBoundingClientRect().bottom
    );

    await userEvent.clear(input);
    await userEvent.type(input, 'ada@example.com{Enter}');
    await expect(input).toHaveValue('');
    await expect(input).not.toHaveAttribute('aria-invalid');
    await expect(canvas.queryByText(correction)).toBeNull();
    const list = canvas.getByRole('list', { name: 'Invited' });
    await expect(within(list).getAllByRole('listitem')).toHaveLength(1);
    await expect(within(list).getByText('ada@example.com')).toBeVisible();
  },
};

// Each variant with an icon prefix, a text prefix and an action, an icon
// action, and a textarea with a footer addon.
export const AllVariants: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-6">
      {variants.map((variant) => (
        <div key={variant} className="nx:flex nx:flex-col nx:gap-3">
          <h3 className={labelClasses}>{variant}</h3>
          <InputGroup variant={variant}>
            <InputGroupAddon>
              <MagnifyingGlassIcon aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              aria-label={`Search, ${variant}`}
              placeholder="Search lessons"
            />
          </InputGroup>
          <InputGroup variant={variant}>
            <InputGroupAddon>
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput
              aria-label={`URL, ${variant}`}
              placeholder="example.com"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                variant="ghost"
                size="icon-xs"
                aria-label={`Clear, ${variant}`}
              >
                <XIcon aria-hidden />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup variant={variant}>
            <InputGroupInput
              aria-label={`Email, ${variant}`}
              placeholder="ada@example.com"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton>Add</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup variant={variant}>
            <InputGroupTextarea
              aria-label={`Message, ${variant}`}
              placeholder="Your message"
            />
            <InputGroupAddon align="block-end">
              <InputGroupText>0 / 200</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll('[data-slot="input-group"]');
    await expect(groups).toHaveLength(variants.length * 4);
  },
};

export const KeyboardActionOrder: Story = {
  args: { onClick: fn() },
  render: (args) => (
    <InputGroup onClick={args.onClick}>
      <InputGroupAddon>
        <MagnifyingGlassIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Course" defaultValue="Algebra basics" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Open</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Course' });
    input.focus();
    await userEvent.tab();
    const button = canvas.getByRole('button', { name: 'Open' });
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.tab({ shift: true });
    await expect(input).toHaveFocus();
  },
};
