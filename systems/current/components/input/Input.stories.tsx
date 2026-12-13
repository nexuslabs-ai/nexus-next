import * as React from 'react';

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { SystemScope } from '../../scope/scope.tsx';

import { Input, type InputProps } from './input.tsx';

type Variant = NonNullable<InputProps['variant']>;
type Size = NonNullable<InputProps['size']>;

const variants: Variant[] = ['bordered', 'borderless', 'ghost', 'mono'];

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
          'Input collects one line of text. Give every input a visible label or an `aria-label`. Set `variant="mono"` for technical values such as IDs.',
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

const labelClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-label)] nx:[color:var(--nx-color-foreground)]';
const captionClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)]';
// A field error is the alert glyph, centered on the first line, and the text.
const errorMessageClasses =
  'nx:m-0 nx:flex nx:items-start nx:[gap:var(--nx-spacing-2)] nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-error-subtle-foreground)]';
const errorGlyphClasses =
  'nx:shrink-0 nx:size-[var(--nx-icon-size-sm)] nx:[margin-block:calc((1lh-var(--nx-icon-size-sm))/2)]';

function AlertIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={errorGlyphClasses}
    >
      <path d="M8 1.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM8 4.5v4M8 11v.5" />
    </svg>
  );
}

/** Reduce motion settles each state at once, so a play reads its final look. */
const settledScope: Decorator = (Story) => (
  <SystemScope mode="light" preferences={{ reduceMotion: true }}>
    <Story />
  </SystemScope>
);

/** A color role from the element's scope, as the browser computes it. */
function scopeColor(element: Element, role: string) {
  const scope = element.closest('[data-nx-scope]') as HTMLElement;
  const value =
    role === 'transparent'
      ? 'transparent'
      : getComputedStyle(scope).getPropertyValue(`--nx-color-${role}`).trim();
  if (!value) throw new Error(`--nx-color-${role} is not set`);
  const probe = document.createElement('span');
  probe.style.color = value;
  scope.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

/** The painted field: what a state changes. */
function fieldLook(element: Element) {
  const style = getComputedStyle(element);
  return {
    fill: style.backgroundColor,
    edge: style.borderTopColor,
    text: style.color,
    outline: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`,
  };
}

/** The recipe's rest look for a variant: fill and edge roles. */
const restRoles: Record<Variant, { fill: string; edge: string }> = {
  bordered: { fill: 'control-background', edge: 'control-border' },
  borderless: { fill: 'control-background', edge: 'transparent' },
  ghost: { fill: 'transparent', edge: 'transparent' },
  mono: { fill: 'control-background', edge: 'control-border' },
};

const sizeGeometry: Record<Size, { height: number; inset: string }> = {
  sm: { height: 40, inset: '14px' },
  default: { height: 48, inset: '20px' },
  lg: { height: 56, inset: '24px' },
};

// Storybook's `userEvent` dispatches synthetic events, which never set `:hover`.
// Vitest's moves the real pointer, so stories that use it run only in the test
// runner.
async function realPointer() {
  const { userEvent: pointer } = await import('vitest/browser');
  return pointer;
}

const testOnlyTags = ['!dev', '!autodocs'];

export const TypeEmail: Story = {
  tags: ['docs'],
  args: { type: 'email', placeholder: 'email@example.com' },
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
          Full name
        </label>
        <Input id={inputId} placeholder="Ada Lovelace" />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Full name');
    await expect(input).toHaveAttribute('data-slot', 'input');
  },
};

// An ID is not prose, so the browser does not mark it as misspelled,
// capitalize it or correct it. A value the caller passes wins, and the other
// variants keep the browser's defaults.
export const Mono: Story = {
  tags: ['docs'],
  render: () => (
    <div className="nx:grid nx:gap-3">
      <Input variant="mono" aria-label="Commit" defaultValue="a1b2c3d" />
      <Input
        variant="mono"
        aria-label="Course note"
        defaultValue="Practice twice"
        spellCheck
        autoCapitalize="sentences"
      />
      <Input aria-label="Goal" defaultValue="Practice twice" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Commit' });
    const style = getComputedStyle(input);
    await expect(style.fontFamily).toBe('ui-monospace, monospace');
    await expect(style.textTransform).toBe('none');
    await expect(input).toHaveValue('a1b2c3d');
    await expect(input).toHaveAttribute('spellcheck', 'false');
    await expect(input).toHaveAttribute('autocapitalize', 'none');
    await expect(input).toHaveAttribute('autocorrect', 'off');

    const note = canvas.getByRole('textbox', { name: 'Course note' });
    await expect(note).toHaveAttribute('spellcheck', 'true');
    await expect(note).toHaveAttribute('autocapitalize', 'sentences');
    await expect(note).toHaveAttribute('autocorrect', 'off');

    const goal = canvas.getByRole('textbox', { name: 'Goal' });
    for (const name of ['spellcheck', 'autocapitalize', 'autocorrect']) {
      await expect(goal, name).not.toHaveAttribute(name);
    }
  },
};

// Mono changes the editable text only: the value and the placeholder. The
// label and the error beside the field keep the body family.
export const MonoTextOnly: Story = {
  render: function MonoTextOnlyStory() {
    const id = React.useId();
    return (
      <div className="nx:grid nx:gap-2">
        <label htmlFor={id} className={labelClasses}>
          Commit
        </label>
        <Input
          id={id}
          variant="mono"
          placeholder="a1b2c3d"
          aria-describedby={`${id}-error`}
          aria-invalid
          defaultValue="a1b2c3"
        />
        <p id={`${id}-error`} className={errorMessageClasses}>
          Use 7 characters, such as a1b2c3d.
        </p>
        <Input variant="mono" placeholder="a1b2c3d" aria-label="Empty commit" />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Commit' });
    const mono = 'ui-monospace, monospace';
    await expect(getComputedStyle(field).fontFamily).toBe(mono);
    await expect(
      getComputedStyle(canvas.getByText('Commit')).fontFamily
    ).toContain('DM Sans');
    await expect(
      getComputedStyle(canvas.getByText(/^Use 7 characters/)).fontFamily
    ).toContain('DM Sans');

    // The placeholder inherits the field's family.
    const empty = canvas.getByRole('textbox', { name: 'Empty commit' });
    await expect(getComputedStyle(empty, '::placeholder').fontFamily).toBe(
      mono
    );
  },
};

export const Disabled: Story = {
  tags: ['docs'],
  args: { placeholder: 'Disabled input', disabled: true },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('textbox');
    await userEvent.type(input, 'Blocked');
    await expect(input).toBeDisabled();
    await expect(input).toHaveValue('');
    await expect(args.onChange).not.toHaveBeenCalled();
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
    await expect(getComputedStyle(input).borderTopColor).toBe(
      scopeColor(input, 'error-border')
    );
    await expect(getComputedStyle(input).backgroundColor).toBe(
      scopeColor(input, 'error-subtle')
    );
  },
};

// The spec's invalid and focused state: danger edge, danger-wash fill and the
// focus outline show together. The outline is separate from the edge.
export const InvalidAndFocused: Story = {
  parameters: { systemScope: false },
  decorators: [settledScope],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <Input aria-label="Valid email" defaultValue="ada@example.com" />
      <Input aria-label="Invalid email" defaultValue="invalid@" aria-invalid />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const valid = canvas.getByRole('textbox', { name: 'Valid email' });
    const invalid = canvas.getByRole('textbox', { name: 'Invalid email' });

    const invalidRest = fieldLook(invalid);
    await expect(invalidRest.outline).toMatch(/^none /);

    await userEvent.click(valid);
    const validFocus = fieldLook(valid);
    await expect(validFocus.edge).toBe(scopeColor(valid, 'focus-default'));
    await expect(validFocus.outline).toBe(
      `solid 2px ${scopeColor(valid, 'focus-default')}`
    );

    await userEvent.click(invalid);
    await expect(invalid).toHaveFocus();
    const invalidFocus = fieldLook(invalid);
    await expect(invalidFocus.edge).toBe(scopeColor(invalid, 'error-border'));
    await expect(invalidFocus.fill).toBe(scopeColor(invalid, 'error-subtle'));
    await expect(invalidFocus.outline).toBe(validFocus.outline);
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
    await expect(fieldLook(both).fill).toBe(scopeColor(both, 'disabled'));
    await expect(fieldLook(both).text).toBe(
      scopeColor(both, 'disabled-foreground')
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

// The spec's read-only state: `muted` fill with the normal text, reachable by
// Tab, and no hover change. It keeps the focus look once focused.
export const ReadOnlyStaysFocusable: Story = {
  tags: testOnlyTags,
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
    const pointer = await realPointer();
    const canvas = within(canvasElement);
    const editable = canvas.getByRole('textbox', {
      name: 'Editable account id',
    });
    const readOnly = canvas.getByRole('textbox', {
      name: 'Read-only account id',
    });

    const rest = fieldLook(readOnly);
    await expect(rest.fill).toBe(scopeColor(readOnly, 'muted'));
    await expect(rest.text).toBe(fieldLook(editable).text);
    await expect(rest.text).toBe(scopeColor(readOnly, 'foreground'));

    await pointer.hover(editable);
    await expect(editable.matches(':hover')).toBe(true);
    await expect(fieldLook(editable).fill).toBe(
      scopeColor(editable, 'background-hover')
    );

    await pointer.hover(readOnly);
    await expect(readOnly.matches(':hover')).toBe(true);
    await expect(fieldLook(readOnly)).toEqual(rest);

    // Tab reaches it from the editable field.
    await userEvent.click(editable);
    await userEvent.tab();
    await expect(readOnly).toHaveFocus();
    const focus = fieldLook(readOnly);
    await expect(focus.fill).toBe(scopeColor(readOnly, 'muted'));
    await expect(focus.edge).toBe(scopeColor(readOnly, 'focus-default'));
    await expect(focus.outline).toBe(
      `solid 2px ${scopeColor(readOnly, 'focus-default')}`
    );
  },
};

// Hover paints `background-hover` and leaves the edge alone, on every variant.
export const HoverPaintsSurfaceHover: Story = {
  tags: testOnlyTags,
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
    const pointer = await realPointer();
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('textbox')).toHaveLength(variants.length);
    for (const variant of variants) {
      const input = canvas.getByRole('textbox', { name: variant });
      const rest = fieldLook(input);
      await pointer.hover(input);
      await expect(input.matches(':hover'), variant).toBe(true);
      const hover = fieldLook(input);
      await expect(hover.fill, variant).toBe(
        scopeColor(input, 'background-hover')
      );
      await expect(hover.edge, variant).toBe(rest.edge);
    }
    await pointer.hover(document.body, { position: { x: 1, y: 1 } });
  },
};

// Each variant at rest paints its fill and edge from the recipe's roles.
export const VariantRestPaint: Story = {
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
    await expect(canvas.getAllByRole('textbox')).toHaveLength(variants.length);
    for (const variant of variants) {
      const input = canvas.getByRole('textbox', { name: variant });
      const look = fieldLook(input);
      await expect(look.fill, variant).toBe(
        scopeColor(input, restRoles[variant].fill)
      );
      await expect(look.edge, variant).toBe(
        scopeColor(input, restRoles[variant].edge)
      );
      await expect(look.text, variant).toBe(scopeColor(input, 'foreground'));
      await expect(input, variant).toHaveAttribute('data-variant', variant);
      // The edge is reserved on every variant, so a state never moves text.
      await expect(getComputedStyle(input).borderTopWidth, variant).toBe('1px');
    }
  },
};

// A visible label, a hint and an error that names the correction, both linked
// to the field through aria-describedby.
export const LabelHintAndError: Story = {
  render: function LabelHintAndErrorStory() {
    const id = React.useId();
    return (
      <div className="nx:grid nx:gap-2">
        <label htmlFor={id} className={labelClasses}>
          Monthly budget
        </label>
        <Input
          id={id}
          aria-describedby={`${id}-hint ${id}-error`}
          aria-invalid
          defaultValue="125"
        />
        <p id={`${id}-hint`} className={captionClasses}>
          Enter a value from 0 to 100.
        </p>
        <p id={`${id}-error`} className={errorMessageClasses}>
          <AlertIcon />
          Lower the budget to 100 or less.
        </p>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Monthly budget' });
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(
      'Enter a value from 0 to 100. Lower the budget to 100 or less.'
    );
    // The error is its alert glyph, hidden from assistive tech, and the text.
    const error = document.getElementById(
      (input.getAttribute('aria-describedby') ?? '').split(' ')[1] ?? ''
    );
    await expect(error).toHaveTextContent('Lower the budget to 100 or less.');
    await expect(error).toBeVisible();
    await expect(
      error?.querySelectorAll('svg[aria-hidden="true"]')
    ).toHaveLength(1);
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
  args: { size: 'sm', placeholder: 'Small input' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input.getBoundingClientRect().height).toBe(40);
  },
};

export const SizeLarge: Story = {
  args: { size: 'lg', placeholder: 'Large input' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input.getBoundingClientRect().height).toBe(56);
  },
};

// The spec's sizes: height and text inset per size. Text is the body font at
// every size, and mono swaps only the family.
export const SizeGeometry: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {(Object.keys(sizeGeometry) as Size[]).map((size) => (
        <Input key={size} size={size} aria-label={size} />
      ))}
      {(Object.keys(sizeGeometry) as Size[]).map((size) => (
        <Input
          key={size}
          size={size}
          variant="mono"
          aria-label={`${size} mono`}
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('textbox')).toHaveLength(6);
    for (const [size, { height, inset }] of Object.entries(sizeGeometry)) {
      for (const name of [size, `${size} mono`]) {
        const input = canvas.getByRole('textbox', { name });
        const style = getComputedStyle(input);
        await expect(input.getBoundingClientRect().height, name).toBe(height);
        await expect(style.paddingInlineStart, name).toBe(inset);
        await expect(style.paddingInlineEnd, name).toBe(inset);
        await expect(style.borderTopLeftRadius, name).toBe('10px');
        await expect(style.lineHeight, name).toBe('24px');
      }
    }
  },
};

// Field text is 16px at every size and variant, so a phone does not zoom in on focus.
export const SixteenPixelText: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      {variants.flatMap((variant) =>
        (['sm', 'default', 'lg'] as Size[]).map((size) => (
          <Input
            key={`${variant}-${size}`}
            variant={variant}
            size={size}
            aria-label={`${variant} ${size}`}
            defaultValue="Aa 123"
          />
        ))
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const inputs = within(canvasElement).getAllByRole('textbox');
    await expect(inputs).toHaveLength(12);
    for (const input of inputs) {
      const name = input.getAttribute('aria-label') ?? undefined;
      await expect(getComputedStyle(input).fontSize, name).toBe('16px');
    }
  },
};

const floorSizes = [8, 14, 32];

/**
 * Field text never drops under 16/24px, whatever the text-size preference,
 * so a phone never zooms in on focus. Above 16px it follows the preference,
 * and so does the text around the field at every size.
 */
export const FieldTextFloor: Story = {
  parameters: { systemScope: false },
  render: () => (
    <>
      {floorSizes.map((size) => (
        <SystemScope
          key={size}
          mode="light"
          preferences={{ uiFontSize: size, codeFontSize: size }}
        >
          {variants.map((variant) => (
            <Input
              key={variant}
              variant={variant}
              aria-label={`${variant} at ${size}px`}
              defaultValue="Three lessons"
            />
          ))}
          <p data-floor-hint={size}>Say what you want from this lesson.</p>
        </SystemScope>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(floorSizes).toHaveLength(3);
    for (const size of floorSizes) {
      const text = Math.max(16, size);
      for (const variant of variants) {
        const name = `${variant} at ${size}px`;
        const style = getComputedStyle(canvas.getByRole('textbox', { name }));
        await expect(style.fontSize, name).toBe(`${text}px`);
        await expect(style.lineHeight, name).toBe(`${text * 1.5}px`);
      }
      const hint = canvasElement.querySelector(
        `[data-floor-hint="${size}"]`
      ) as Element;
      await expect(getComputedStyle(hint).fontSize, `hint at ${size}px`).toBe(
        `${size}px`
      );
    }
  },
};

/** Sets the browser's default font size over CDP, as a reader can. */
async function browserFontSize(px: number) {
  const { cdp } = await import('vitest/browser');
  await cdp().send('Page.setFontSizes', { fontSizes: { standard: px } });
  await waitFor(() =>
    expect(getComputedStyle(document.documentElement).fontSize).toBe(`${px}px`)
  );
}

/**
 * The floor is 16px, not 1rem. A larger browser font size still lifts field
 * text above it, and a smaller one cannot take it under 16px. Text around the
 * field follows both.
 */
export const FieldFloorAndBrowserFontSize: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  render: () => (
    <SystemScope mode="light" preferences={{ uiFontSize: 14 }}>
      <Input aria-label="Learning goal" defaultValue="Three lessons" />
      <p data-floor-hint="">Say what you want from this lesson.</p>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox', {
      name: 'Learning goal',
    });
    const hint = canvasElement.querySelector('[data-floor-hint]') as Element;
    const size = (element: Element) =>
      parseFloat(getComputedStyle(element).fontSize);
    // The browser default, then field and hint text at a 14px preference.
    const cases = [
      [24, 21, 21],
      [12, 16, 10.5],
    ] as const;
    await expect(cases).toHaveLength(2);
    try {
      for (const [browser, text, around] of cases) {
        await browserFontSize(browser);
        await expect(size(field), `field at ${browser}px`).toBe(text);
        await expect(size(hint), `hint at ${browser}px`).toBe(around);
      }
    } finally {
      await browserFontSize(16);
    }
    await expect(size(field)).toBe(16);
  },
};

export const TypeInteraction: Story = {
  args: { placeholder: 'Type here...' },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('textbox');
    await userEvent.type(input, 'Hello World');
    await expect(input).toHaveValue('Hello World');
    await expect(args.onChange).toHaveBeenCalled();
  },
};

export const FocusBlurInteraction: Story = {
  args: { placeholder: 'Focus me...' },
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
  args: { size: 'lg', variant: 'ghost', placeholder: 'Test input' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input).toHaveAttribute('data-slot', 'input');
    await expect(input).toHaveAttribute('data-variant', 'ghost');
    await expect(input).toHaveAttribute('data-size', 'lg');
  },
};

// A tap acts at once: the field skips the browser's double-tap zoom.
export const TapSkipsDoubleTapZoom: Story = {
  args: { 'aria-label': 'Learning goal' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', {
      name: 'Learning goal',
    });
    await expect(getComputedStyle(input).touchAction).toBe('manipulation');
  },
};

export const AllVariants: Story = {
  tags: ['docs'],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-8">
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3 className="nx:m-0 nx:[font:var(--nx-typography-font-label)]">
          Variants
        </h3>
        <Input variant="bordered" placeholder="Bordered" />
        <Input variant="borderless" placeholder="Borderless" />
        <Input variant="ghost" placeholder="Ghost" />
        <Input variant="mono" placeholder="Mono" />
      </div>
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3 className="nx:m-0 nx:[font:var(--nx-typography-font-label)]">
          Sizes
        </h3>
        <Input size="sm" placeholder="Small input" />
        <Input size="default" placeholder="Default input" />
        <Input size="lg" placeholder="Large input" />
      </div>
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3 className="nx:m-0 nx:[font:var(--nx-typography-font-label)]">
          States
        </h3>
        <Input placeholder="Placeholder text" />
        <Input defaultValue="Filled value" aria-label="Filled input" />
        <Input
          defaultValue="invalid@"
          aria-invalid
          aria-label="Invalid input"
        />
        <Input defaultValue="acct_1024" readOnly aria-label="Read-only input" />
        <Input placeholder="Disabled" disabled />
      </div>
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3 className="nx:m-0 nx:[font:var(--nx-typography-font-label)]">
          Types
        </h3>
        <Input type="text" placeholder="Text input" />
        <Input type="email" placeholder="email@example.com" />
        <Input type="password" placeholder="••••••••" />
        <Input type="number" placeholder="0" />
        <Input type="file" aria-label="File upload" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll('input');
    await expect(inputs).toHaveLength(17);
  },
};

// A rejected submit keeps what the person typed, and the error says what to fix.
export const KeepsValueAfterFailedSubmit: Story = {
  render: function KeepsValueStory() {
    const id = React.useId();
    const [error, setError] = React.useState('');
    function submit(event: React.FormEvent<HTMLFormElement>) {
      event.preventDefault();
      const email = String(new FormData(event.currentTarget).get('email'));
      setError(
        /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
          ? ''
          : 'Add a domain after the @, such as ada@example.com.'
      );
    }
    return (
      <form noValidate onSubmit={submit} className="nx:grid nx:gap-2">
        <label htmlFor={id} className={labelClasses}>
          Email
        </label>
        <Input
          id={id}
          name="email"
          type="email"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {error && (
          <p id={`${id}-error`} className={errorMessageClasses}>
            {error}
          </p>
        )}
        <button type="submit">Send invite</button>
      </form>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Email' });
    await userEvent.type(input, 'ada@');
    await userEvent.click(canvas.getByRole('button', { name: 'Send invite' }));
    await expect(input).toHaveValue('ada@');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(
      'Add a domain after the @, such as ada@example.com.'
    );

    await userEvent.type(input, 'example.com');
    await userEvent.click(canvas.getByRole('button', { name: 'Send invite' }));
    await expect(input).toHaveValue('ada@example.com');
    await expect(input).not.toHaveAttribute('aria-invalid');
  },
};

const submitGoal = fn();

function handleGoalSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  submitGoal();
}

// A held Enter repeats its keydown. Only the first press submits the form,
// so a held key cannot submit again, or submit a field it just landed in.
export const HeldEnterSubmitsOnce: Story = {
  tags: testOnlyTags,
  beforeEach: () => {
    submitGoal.mockClear();
  },
  render: () => (
    <form onSubmit={handleGoalSubmit}>
      <Input aria-label="Weekly goal" defaultValue="Three lessons" />
    </form>
  ),
  play: async ({ canvasElement }) => {
    const keyboard = await realPointer();
    const input = within(canvasElement).getByRole('textbox', {
      name: 'Weekly goal',
    });
    let repeats = 0;
    function countRepeat(event: KeyboardEvent) {
      if (event.repeat) repeats += 1;
    }
    input.addEventListener('keydown', countRepeat);
    input.focus();
    await keyboard.keyboard('{Enter>3/}');
    input.removeEventListener('keydown', countRepeat);
    await expect(repeats, 'repeated keydowns').toBe(2);
    await expect(submitGoal).toHaveBeenCalledTimes(1);

    // A new press submits again.
    await keyboard.keyboard('{Enter}');
    await expect(submitGoal).toHaveBeenCalledTimes(2);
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

// Moved from the scope stories. At 200% text (32px) a field grows past its
// 48px minimum, and the mono field follows its own code size.
export const FieldPreferences: Story = {
  parameters: { systemScope: false },
  render: () => (
    <SystemScope
      mode="light"
      preferences={{ uiFontSize: 32, codeFontSize: 24, reduceMotion: true }}
    >
      <Input aria-label="Scoped field" defaultValue="analytics.events" />
      <Input
        variant="mono"
        aria-label="Scoped mono field"
        defaultValue="a1b2c3d"
      />
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Scoped field' });
    await expect(getComputedStyle(field).fontFamily).toContain('DM Sans');
    await expect(getComputedStyle(field).fontSize).toBe('32px');
    await expect(getComputedStyle(field).lineHeight).toBe('48px');
    // The line plus 8px above and below.
    await expect(field.getBoundingClientRect().height).toBe(64);
    await expect(getComputedStyle(field).transitionDuration).toBe('0s');

    const mono = canvas.getByRole('textbox', { name: 'Scoped mono field' });
    await expect(getComputedStyle(mono).fontSize).toBe('24px');
    await expect(getComputedStyle(mono).lineHeight).toBe('36px');
    await expect(mono.getBoundingClientRect().height).toBe(52);
  },
};

// An inner scope without preferences returns to the defaults, not its parent's.
export const NestedFieldPreferenceIsolation: Story = {
  parameters: { systemScope: false },
  render: () => (
    <SystemScope
      mode="light"
      preferences={{ uiFontSize: 32, codeFontSize: 24, reduceMotion: true }}
    >
      <SystemScope mode="light">
        <Input aria-label="Inner field" defaultValue="Persist this edit" />
        <Input
          variant="mono"
          aria-label="Inner mono field"
          defaultValue="a1b2c3d"
        />
      </SystemScope>
    </SystemScope>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', { name: 'Inner field' });
    await expect(getComputedStyle(field).fontSize).toBe('16px');
    await expect(getComputedStyle(field).transitionDuration).toBe('0.16s');
    await expect(field.getBoundingClientRect().height).toBe(48);
    const mono = canvas.getByRole('textbox', { name: 'Inner mono field' });
    await expect(getComputedStyle(mono).fontSize).toBe('16px');
  },
};

// Density, radius, shadow and border-width attributes around a scope do not
// change a field's geometry.
export const FixedGeometry: Story = {
  parameters: { systemScope: false },
  render: () => (
    <>
      {[
        'tight',
        'compact',
        'default',
        'comfortable',
        'relaxed',
        'spacious',
      ].map((density) => (
        <div
          key={density}
          data-density={density}
          data-radius="round"
          data-shadow="strong"
          data-borderwidth="strong"
        >
          <SystemScope mode="light">
            <Input size="sm" aria-label={`${density} small`} />
            <Input aria-label={`${density} default`} />
            <Input size="lg" aria-label={`${density} large`} />
          </SystemScope>
        </div>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    const fields = canvasElement.querySelectorAll('input');
    await expect(fields).toHaveLength(18);
    for (const [index, field] of [...fields].entries()) {
      await expect(field.getBoundingClientRect().height).toBe(
        [40, 48, 56][index % 3]
      );
      await expect(getComputedStyle(field).borderTopLeftRadius).toBe('10px');
      await expect(getComputedStyle(field).borderTopWidth).toBe('1px');
    }
  },
};
