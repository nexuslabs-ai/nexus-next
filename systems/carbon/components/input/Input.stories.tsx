import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { pressKeys } from '../../.storybook/keyboard.ts';
import { pointerAway, pointerOver } from '../../.storybook/pointer.ts';
import { scopeColor, settledScope } from '../../.storybook/scope-colors.tsx';
import { SystemScope } from '../../scope/scope.tsx';

import { Input } from './input.tsx';

const variants = ['bordered', 'borderless', 'ghost', 'mono'] as const;
const sizes = ['sm', 'default', 'lg'] as const;

const meta = {
  title: 'Components/Input',
  component: Input,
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
          'Input collects one line of text. Give every input a visible label or an `aria-label`. Use the `mono` variant for technical values such as IDs.',
      },
    },
  },
  args: {
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  argTypes: {
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: ['default', 'sm', 'lg'] },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
    },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

const captionClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[letter-spacing:var(--nx-typography-letterspacing-caption)] nx:[color:var(--nx-color-muted-foreground)]';
const errorMessageClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[letter-spacing:var(--nx-typography-letterspacing-caption)] nx:[color:var(--nx-color-error-subtle-foreground)]';
const labelClasses = 'nx:[font:var(--nx-typography-font-label)]';

/** The painted field: what a state changes. */
function fieldLook(element: Element) {
  const style = getComputedStyle(element);
  return {
    fill: style.backgroundColor,
    edge: style.borderTopColor,
    text: style.color,
  };
}

const transparent = 'rgba(0, 0, 0, 0)';

export const TypeEmail: Story = {
  tags: ['docs'],
  args: {
    type: 'email',
    'aria-label': 'Email',
    placeholder: 'email@example.com',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input).toHaveAttribute('type', 'email');
  },
};

export const WithLabel: Story = {
  tags: ['docs'],
  render: function WithLabelStory() {
    const inputId = React.useId();
    return (
      <div className="nx:grid nx:gap-2">
        <label htmlFor={inputId} className={labelClasses}>
          Run label
        </label>
        <Input id={inputId} placeholder="Nightly export" />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Run label');
    await expect(input).toHaveAttribute('data-slot', 'input');
  },
};

export const Bordered: Story = {
  tags: ['docs'],
  args: {
    variant: 'bordered',
    'aria-label': 'Bordered',
    defaultValue: 'Value',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input).toHaveAttribute('data-variant', 'bordered');
    await expect(getComputedStyle(input).borderTopColor).toBe(
      scopeColor(input, '--nx-color-control-border')
    );
    await expect(getComputedStyle(input).backgroundColor).toBe(
      scopeColor(input, '--nx-color-control-background')
    );
  },
};

export const Borderless: Story = {
  tags: ['docs'],
  args: {
    variant: 'borderless',
    'aria-label': 'Borderless',
    defaultValue: 'Value',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input).toHaveAttribute('data-variant', 'borderless');
    await expect(getComputedStyle(input).backgroundColor).toBe(
      scopeColor(input, '--nx-color-control-background')
    );
  },
};

export const Ghost: Story = {
  tags: ['docs'],
  args: { variant: 'ghost', 'aria-label': 'Ghost', defaultValue: 'Value' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input).toHaveAttribute('data-variant', 'ghost');
    await expect(getComputedStyle(input).backgroundColor).toBe(transparent);
  },
};

export const Mono: Story = {
  tags: ['docs'],
  args: { variant: 'mono', 'aria-label': 'Commit', defaultValue: 'a1b2c3d' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    const style = getComputedStyle(input);
    await expect(input).toHaveAttribute('data-variant', 'mono');
    await expect(style.fontFamily.startsWith('"IBM Plex Mono"')).toBe(true);
    await expect(style.textTransform).toBe('none');
    await expect(input).toHaveValue('a1b2c3d');
    await expect(style.borderTopColor).toBe(
      scopeColor(input, '--nx-color-control-border')
    );
  },
};

// A mono field holds identifiers, so the browser's spelling help stays off.
// A caller's own prop wins.
export const MonoTurnsOffTextHelp: Story = {
  render: () => (
    <div className="nx:grid nx:gap-2">
      <Input variant="mono" aria-label="Mono" />
      <Input variant="bordered" aria-label="Bordered" />
      <Input variant="mono" spellCheck aria-label="Mono checked" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const mono = canvas.getByRole('textbox', { name: 'Mono' });
    await expect(mono).toHaveAttribute('spellcheck', 'false');
    await expect(mono).toHaveAttribute('autocapitalize', 'off');
    await expect(mono).toHaveAttribute('autocorrect', 'off');

    const bordered = canvas.getByRole('textbox', { name: 'Bordered' });
    for (const name of ['spellcheck', 'autocapitalize', 'autocorrect']) {
      await expect(bordered).not.toHaveAttribute(name);
    }

    const checked = canvas.getByRole('textbox', { name: 'Mono checked' });
    await expect(checked).toHaveAttribute('spellcheck', 'true');
  },
};

// The recipe's mono Input changes only the editable text family: the label and
// the error message keep the sans family.
export const MonoChangesOnlyTheValue: Story = {
  render: () => (
    <div className="nx:grid nx:gap-2">
      <label htmlFor="mono-commit" className={labelClasses}>
        Commit
      </label>
      <Input
        id="mono-commit"
        variant="mono"
        aria-invalid
        aria-errormessage="mono-commit-error"
        defaultValue="a1b2c3d"
      />
      <p id="mono-commit-error" role="alert" className={errorMessageClasses}>
        No commit has that hash.
      </p>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Commit' });
    const bordered = getComputedStyle(input);
    await expect(bordered.fontFamily).toMatch(/^"IBM Plex Mono"/);
    await expect(
      getComputedStyle(canvas.getByText('Commit')).fontFamily
    ).toMatch(/^Inter/);
    await expect(
      getComputedStyle(canvas.getByText('No commit has that hash.')).fontFamily
    ).toMatch(/^Inter/);
  },
};

// The recipe's borderless and ghost fields keep the 1px reserved edge but paint
// it transparent. Ghost's rest fill is transparent too.
export const BorderlessAndGhostHaveNoEdge: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <Input variant="bordered" aria-label="Bordered" />
      <Input variant="borderless" aria-label="Borderless" />
      <Input variant="ghost" aria-label="Ghost" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bordered = canvas.getByRole('textbox', { name: 'Bordered' });
    const borderless = canvas.getByRole('textbox', { name: 'Borderless' });
    const ghost = canvas.getByRole('textbox', { name: 'Ghost' });

    await expect(fieldLook(bordered).edge).not.toBe(transparent);
    for (const field of [borderless, ghost]) {
      await expect(fieldLook(field).edge).toBe(transparent);
      await expect(getComputedStyle(field).borderTopWidth).toBe('1px');
    }
    await expect(fieldLook(borderless).fill).toBe(
      scopeColor(borderless, '--nx-color-control-background')
    );
    await expect(fieldLook(ghost).fill).toBe(transparent);
  },
};

// Focus draws the same outer 2px outline at a 2px offset for every variant,
// with no box-shadow, and the edge takes the focus color.
export const FocusIsAnOuterOutline: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {variants.map((variant) => (
        <Input key={variant} variant={variant} aria-label={variant} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const variant of variants) {
      const input = canvas.getByRole('textbox', { name: variant });
      await userEvent.tab();
      await expect(input, variant).toHaveFocus();
      const style = getComputedStyle(input);
      const focus = scopeColor(input, '--nx-color-focus-default');
      await expect(style.outlineStyle, variant).toBe('solid');
      await expect(style.outlineWidth, variant).toBe('2px');
      await expect(style.outlineOffset, variant).toBe('2px');
      await expect(style.outlineColor, variant).toBe(focus);
      await expect(style.boxShadow, variant).toBe('none');
      await expect(style.borderTopColor, variant).toBe(
        variant === 'borderless' || variant === 'ghost' ? transparent : focus
      );
      await expect(style.backgroundColor, variant).toBe(
        scopeColor(input, '--nx-color-control-background')
      );
    }
  },
};

// The recipe keeps invalid and focused separate: the danger edge and the focus
// outline show together, on the field fill.
export const InvalidAndFocusedTogether: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <Input aria-label="Invalid email" defaultValue="invalid@" aria-invalid />
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    const rest = fieldLook(input);
    await expect(rest.edge).toBe(scopeColor(input, '--nx-color-error-border'));
    await expect(rest.fill).toBe(scopeColor(input, '--nx-color-error-subtle'));
    await expect(getComputedStyle(input).outlineStyle).toBe('none');

    await userEvent.tab();
    await expect(input).toHaveFocus();
    const style = getComputedStyle(input);
    await expect(style.borderTopColor).toBe(rest.edge);
    await expect(style.backgroundColor).toBe(rest.fill);
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
    await expect(style.outlineColor).toBe(
      scopeColor(input, '--nx-color-focus-default')
    );
    await expect(style.boxShadow).toBe('none');
  },
};

export const Disabled: Story = {
  tags: ['docs'],
  args: {
    'aria-label': 'Run label',
    placeholder: 'Nightly export',
    disabled: true,
  },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('textbox');
    await userEvent.type(input, 'Blocked');
    await expect(input).toBeDisabled();
    await expect(input).toHaveValue('');
    await expect(args.onChange).not.toHaveBeenCalled();
    await expect(getComputedStyle(input).cursor).toBe('not-allowed');
    await expect(fieldLook(input).fill).toBe(
      scopeColor(input, '--nx-color-muted')
    );
    await expect(fieldLook(input).edge).toBe(
      scopeColor(input, '--nx-color-border-default')
    );
  },
};

export const Invalid: Story = {
  tags: ['docs'],
  args: {
    defaultValue: 'invalid@',
    'aria-invalid': true,
    'aria-label': 'Invalid email',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(fieldLook(input).edge).toBe(
      scopeColor(input, '--nx-color-error-border')
    );
    await expect(fieldLook(input).fill).toBe(
      scopeColor(input, '--nx-color-error-subtle')
    );
  },
};

// Disabled outranks invalid: a disabled, invalid field draws as disabled.
export const DisabledInvalid: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <Input aria-label="Disabled email" defaultValue="invalid@" disabled />
      <Input
        aria-label="Disabled invalid email"
        defaultValue="invalid@"
        aria-invalid
        disabled
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const disabled = canvas.getByRole('textbox', { name: 'Disabled email' });
    const both = canvas.getByRole('textbox', {
      name: 'Disabled invalid email',
    });
    await expect(both).toHaveAttribute('aria-invalid', 'true');
    await expect(fieldLook(both)).toEqual(fieldLook(disabled));
    await expect(fieldLook(both).fill).toBe(
      scopeColor(both, '--nx-color-muted')
    );
  },
};

export const ReadOnlyVsDisabled: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-4">
      <div className="nx:grid nx:gap-2">
        <span className={labelClasses}>Read-only</span>
        <Input
          aria-label="Read-only account id"
          aria-describedby="input-readonly-note"
          defaultValue="acct_1024"
          readOnly
        />
        <p id="input-readonly-note" className={captionClasses}>
          Value can be selected and submitted, but not edited here.
        </p>
      </div>
      <div className="nx:grid nx:gap-2">
        <span className={labelClasses}>Disabled</span>
        <Input
          aria-label="Disabled account id"
          aria-describedby="input-disabled-note"
          defaultValue="acct_1024"
          disabled
        />
        <p id="input-disabled-note" className={captionClasses}>
          Value is unavailable and should not be submitted from this control.
        </p>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const readOnly = canvas.getByRole('textbox', {
      name: 'Read-only account id',
    });
    const disabled = canvas.getByRole('textbox', {
      name: 'Disabled account id',
    });

    await expect(readOnly).toHaveAttribute('readonly');
    await expect(readOnly).not.toBeDisabled();
    await userEvent.tab();
    await expect(readOnly).toHaveFocus();
    await expect(disabled).toBeDisabled();
  },
};

// The recipe's read-only state: the muted fill, no hover fill, and still
// focusable. Storybook's `userEvent` dispatches synthetic events, which never
// set `:hover`. Vitest's moves the real pointer, so this story runs only in the
// test runner.
export const ReadOnlyStaysFocusable: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <Input aria-label="Editable account id" defaultValue="acct_1024" />
      <Input
        aria-label="Read-only account id"
        defaultValue="acct_1024"
        readOnly
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const editable = canvas.getByRole('textbox', {
      name: 'Editable account id',
    });
    const readOnly = canvas.getByRole('textbox', {
      name: 'Read-only account id',
    });

    const muted = scopeColor(readOnly, '--nx-color-muted');
    await expect(fieldLook(readOnly).fill).toBe(muted);
    await expect(fieldLook(editable).fill).not.toBe(muted);

    try {
      await pointerOver(readOnly);
      await expect(fieldLook(readOnly).fill).toBe(muted);
      await pointerOver(editable);
      await expect(fieldLook(editable).fill).toBe(
        scopeColor(editable, '--nx-color-background-hover')
      );
    } finally {
      await pointerAway();
    }

    editable.focus();
    await userEvent.tab();
    await expect(readOnly).toHaveFocus();
    await expect(getComputedStyle(readOnly).outlineWidth).toBe('2px');
    await expect(fieldLook(readOnly).fill).toBe(muted);
    await expect(fieldLook(readOnly).edge).toBe(
      scopeColor(readOnly, '--nx-color-focus-default')
    );
  },
};

// The hover fill is `background-hover`. It shows on a resting field of each
// variant, and not on a focused, invalid or disabled one.
export const HoverFill: Story = {
  tags: ['!dev', '!autodocs'],
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {variants.map((variant) => (
        <Input key={variant} variant={variant} aria-label={variant} />
      ))}
      <Input aria-label="Invalid" aria-invalid />
      <Input aria-label="Disabled" disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const hoverFill = scopeColor(
      canvas.getByRole('textbox', { name: 'bordered' }),
      '--nx-color-background-hover'
    );
    try {
      for (const variant of variants) {
        const input = canvas.getByRole('textbox', { name: variant });
        const rest = fieldLook(input);
        await pointerOver(input);
        await expect(fieldLook(input).fill, variant).toBe(hoverFill);
        await expect(fieldLook(input).fill, variant).not.toBe(rest.fill);
        await expect(fieldLook(input).edge, variant).toBe(rest.edge);
        await pointerAway();
        await waitFor(() => expect(fieldLook(input).fill).toBe(rest.fill));
      }

      for (const name of ['Invalid', 'Disabled']) {
        const input = canvas.getByRole('textbox', { name });
        const rest = fieldLook(input);
        await pointerOver(input);
        await expect(fieldLook(input), name).toEqual(rest);
        await pointerAway();
      }

      const focused = canvas.getByRole('textbox', { name: 'bordered' });
      await userEvent.tab();
      await expect(focused).toHaveFocus();
      const focusLook = fieldLook(focused);
      await pointerOver(focused);
      await expect(fieldLook(focused)).toEqual(focusLook);
    } finally {
      await pointerAway();
    }
  },
};

export const InvalidWithErrorMessage: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-4">
      <div className="nx:grid nx:gap-2">
        <span className={labelClasses}>Warning</span>
        <Input
          aria-label="Warning budget"
          aria-describedby="input-warning-message"
          defaultValue="95"
        />
        <p id="input-warning-message" className={captionClasses}>
          Near the monthly limit. You can continue.
        </p>
      </div>
      <div className="nx:grid nx:gap-2">
        <span className={labelClasses}>Error</span>
        <Input
          aria-label="Invalid budget"
          aria-describedby="input-error-help"
          aria-errormessage="input-error-message"
          aria-invalid
          defaultValue="125"
        />
        <p id="input-error-help" className={captionClasses}>
          Enter a value from 0 to 100.
        </p>
        <p
          id="input-error-message"
          role="alert"
          className={errorMessageClasses}
        >
          Budget cannot exceed 100.
        </p>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const warning = canvas.getByRole('textbox', { name: 'Warning budget' });
    const error = canvas.getByRole('textbox', { name: 'Invalid budget' });

    await expect(warning).not.toHaveAttribute('aria-invalid');
    await expect(error).toHaveAttribute('aria-invalid', 'true');
    await expect(error).toHaveAttribute(
      'aria-errormessage',
      'input-error-message'
    );
  },
};

export const TypeFile: Story = {
  args: { type: 'file', 'aria-label': 'File upload' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('File upload');
    await expect(input).toHaveAttribute('type', 'file');
    const file = new File(['hello'], 'notes.txt', { type: 'text/plain' });
    await userEvent.upload(input, file);
    await expect((input as HTMLInputElement).files?.[0]).toBe(file);
  },
};

export const SizeSmall: Story = {
  args: {
    size: 'sm',
    'aria-label': 'Run label',
    placeholder: 'Nightly export',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input.getBoundingClientRect().height).toBe(36);
  },
};

export const SizeLarge: Story = {
  args: {
    size: 'lg',
    'aria-label': 'Run label',
    placeholder: 'Nightly export',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input.getBoundingClientRect().height).toBe(48);
  },
};

// The recipe's sizes: height and text inset. Sans and mono value text share the
// field role's 16px size.
export const SizeGeometry: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <Input size="sm" aria-label="Small" />
      <Input aria-label="Default" />
      <Input size="lg" aria-label="Large" />
      <Input size="sm" variant="mono" aria-label="Small mono" />
      <Input variant="mono" aria-label="Default mono" />
      <Input size="lg" variant="mono" aria-label="Large mono" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const geometry = [
      { name: 'Small', height: 36, inset: '12px' },
      { name: 'Default', height: 40, inset: '14px' },
      { name: 'Large', height: 48, inset: '18px' },
      { name: 'Small mono', height: 36, inset: '12px' },
      { name: 'Default mono', height: 40, inset: '14px' },
      { name: 'Large mono', height: 48, inset: '18px' },
    ];
    for (const { name, height, inset } of geometry) {
      const input = canvas.getByRole('textbox', { name });
      const style = getComputedStyle(input);
      await expect(input.getBoundingClientRect().height, name).toBe(height);
      await expect(style.paddingInlineStart, name).toBe(inset);
      await expect(style.paddingInlineEnd, name).toBe(inset);
      await expect(style.borderTopLeftRadius, name).toBe('4px');
      await expect(style.fontFamily, name).toMatch(
        name.endsWith('mono') ? /^"IBM Plex Mono"/ : /^Inter/
      );
    }
  },
};

// Field text is 16px at every size and variant, on a 24px line.
export const FieldTextIsSixteenPx: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {variants.flatMap((variant) =>
        sizes.map((size) => (
          <Input
            key={`${variant}-${size}`}
            variant={variant}
            size={size}
            aria-label={`${variant} ${size}`}
          />
        ))
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const fields = within(canvasElement).getAllByRole('textbox');
    await expect(fields).toHaveLength(variants.length * sizes.length);
    for (const field of fields) {
      const style = getComputedStyle(field);
      const name = field.getAttribute('aria-label');
      await expect(style.fontSize, name ?? '').toBe('16px');
      await expect(style.lineHeight, name ?? '').toBe('24px');
    }
  },
};

// The recipe sets field text at 16px or more in every size. A smaller text
// size preference shrinks body text, but no field value drops under 16px.
export const FieldTextFloorsAtSixteenPx: Story = {
  parameters: { systemScope: false },
  render: () => (
    <SystemScope mode="dark" preferences={{ uiFontSize: 10 }}>
      <div className="nx:flex nx:flex-col nx:gap-3">
        <p
          data-testid="body"
          className="nx:m-0 nx:[font:var(--nx-typography-font-body)]"
        >
          Runs start at 02:00 UTC.
        </p>
        {variants.map((variant) => (
          <Input
            key={variant}
            variant={variant}
            aria-label={variant}
            defaultValue="Nightly export"
          />
        ))}
      </div>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      parseFloat(getComputedStyle(canvas.getByTestId('body')).fontSize)
    ).toBeLessThan(14);
    const fields = canvas.getAllByRole('textbox');
    await expect(fields).toHaveLength(variants.length);
    for (const field of fields) {
      const style = getComputedStyle(field);
      const name = field.getAttribute('aria-label') ?? '';
      await expect(parseFloat(style.fontSize), name).toBeGreaterThanOrEqual(16);
      await expect(parseFloat(style.lineHeight), name).toBeGreaterThanOrEqual(
        24
      );
    }
  },
};

// The placeholder and a disabled value keep their own color and full opacity,
// whatever the browser's built-in text fill would do.
export const UnconditionalTextFill: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <Input aria-label="Empty" placeholder="Placeholder" />
      <Input aria-label="Locked" defaultValue="Locked value" disabled />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const empty = canvas.getByRole('textbox', { name: 'Empty' });
    const locked = canvas.getByRole('textbox', { name: 'Locked' });

    await expect(
      getComputedStyle(empty, '::placeholder').getPropertyValue(
        '-webkit-text-fill-color'
      )
    ).toBe(scopeColor(empty, '--nx-color-muted-foreground'));
    await expect(getComputedStyle(empty, '::placeholder').opacity).toBe('1');
    await expect(
      getComputedStyle(locked).getPropertyValue('-webkit-text-fill-color')
    ).toBe(scopeColor(locked, '--nx-color-muted-foreground'));
    await expect(getComputedStyle(locked).opacity).toBe('1');
  },
};

export const TypeInteraction: Story = {
  args: { 'aria-label': 'Run label', placeholder: 'Nightly export' },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('textbox');
    await userEvent.type(input, 'Weekly export');
    await expect(input).toHaveValue('Weekly export');
    await expect(args.onChange).toHaveBeenCalled();
  },
};

export const FocusBlurInteraction: Story = {
  args: { 'aria-label': 'Run label', placeholder: 'Nightly export' },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('textbox');

    await userEvent.click(input);
    await expect(input).toHaveFocus();
    await expect(args.onFocus).toHaveBeenCalled();

    await userEvent.tab();
    await expect(input).not.toHaveFocus();
    await expect(args.onBlur).toHaveBeenCalled();
  },
};

export const StaticValue: Story = {
  render: () => <Input aria-label="Account id" value="acct_1024" readOnly />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', {
      name: 'Account id',
    });
    await expect(input).toHaveValue('acct_1024');
  },
};

export const WithDataAttributes: Story = {
  args: {
    size: 'lg',
    variant: 'ghost',
    'aria-label': 'Run label',
    placeholder: 'Nightly export',
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input).toHaveAttribute('data-slot', 'input');
    await expect(input).toHaveAttribute('data-size', 'lg');
    await expect(input).toHaveAttribute('data-variant', 'ghost');
  },
};

export const AllVariants: Story = {
  tags: ['docs'],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-8">
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3>Variants</h3>
        <Input
          variant="bordered"
          aria-label="Bordered"
          placeholder="Bordered"
        />
        <Input
          variant="borderless"
          aria-label="Borderless"
          placeholder="Borderless"
        />
        <Input variant="ghost" aria-label="Ghost" placeholder="Ghost" />
        <Input variant="mono" defaultValue="a1b2c3d" aria-label="Mono" />
      </div>
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3>Sizes</h3>
        <Input size="sm" aria-label="Small" placeholder="Small" />
        <Input size="default" aria-label="Default" placeholder="Default" />
        <Input size="lg" aria-label="Large" placeholder="Large" />
      </div>
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3>States</h3>
        <Input aria-label="Empty" placeholder="Nightly export" />
        <Input defaultValue="Filled value" aria-label="Filled input" />
        <Input
          defaultValue="invalid@"
          aria-invalid
          aria-label="Invalid input"
        />
        <Input defaultValue="acct_1024" readOnly aria-label="Read-only input" />
        <Input aria-label="Disabled" placeholder="Disabled" disabled />
      </div>
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3>Types</h3>
        <Input type="text" aria-label="Text" placeholder="Nightly export" />
        <Input
          type="email"
          aria-label="Email"
          placeholder="email@example.com"
        />
        <Input type="password" aria-label="Password" placeholder="••••••••" />
        <Input type="number" aria-label="Retry limit" placeholder="0" />
        <Input type="file" aria-label="File upload" />
      </div>
    </div>
  ),
};

const labelSubmitted = fn();

function submitLabel(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  labelSubmitted();
}

/**
 * A held Enter in a field submits its form once. The key's repeats submit
 * nothing.
 */
export const HeldEnterSubmitsOnce: Story = {
  beforeEach: () => {
    labelSubmitted.mockClear();
  },
  render: () => (
    <form onSubmit={submitLabel}>
      <Input aria-label="Run label" defaultValue="Nightly export" />
    </form>
  ),
  play: async ({ canvasElement }) => {
    within(canvasElement).getByRole('textbox', { name: 'Run label' }).focus();
    await pressKeys('{Enter>4}');
    await expect(labelSubmitted).toHaveBeenCalledTimes(1);
    await pressKeys('{Enter}');
    await expect(labelSubmitted).toHaveBeenCalledTimes(2);
  },
};

/** A tap on a field acts at once, with no wait for a double-tap zoom. */
export const FieldTapActsAtOnce: Story = {
  args: { 'aria-label': 'Run label', defaultValue: 'Nightly export' },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox');
    await expect(getComputedStyle(field).touchAction).toBe('manipulation');
  },
};

export const NativeFormAndRef: Story = {
  render: function NativeForm() {
    const ref = React.useRef<HTMLInputElement>(null);
    const [submitted, setSubmitted] = React.useState('');
    function submit(event: React.FormEvent<HTMLFormElement>) {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setSubmitted(
        `${data.get('name')} / ${data.get('account')} / ${data.has('locked')}`
      );
    }
    return (
      <form onSubmit={submit}>
        <label htmlFor="native-name">Display name</label>
        <Input id="native-name" name="name" ref={ref} defaultValue="Orders" />
        <Input
          aria-label="Account"
          name="account"
          defaultValue="acct_1024"
          readOnly
        />
        <Input
          aria-label="Locked"
          name="locked"
          defaultValue="Hidden"
          disabled
        />
        <button type="button" onClick={() => ref.current?.focus()}>
          Focus name
        </button>
        <button type="submit">Submit</button>
        <output>{submitted}</output>
      </form>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Focus name' }));
    await expect(
      canvas.getByRole('textbox', { name: 'Display name' })
    ).toHaveFocus();
    await userEvent.tab();
    await expect(
      canvas.getByRole('textbox', { name: 'Account' })
    ).toHaveFocus();
    await userEvent.keyboard('changed');
    await expect(canvas.getByRole('textbox', { name: 'Account' })).toHaveValue(
      'acct_1024'
    );
    await userEvent.tab();
    await expect(
      canvas.getByRole('button', { name: 'Focus name' })
    ).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Orders / acct_1024 / false'
    );
  },
};
