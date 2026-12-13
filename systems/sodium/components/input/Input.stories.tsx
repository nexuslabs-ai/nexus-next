import * as React from 'react';

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { SystemScope } from '../../scope/scope.tsx';

import { Input } from './input.tsx';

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
          'Input collects one line of text. Give every input a visible label or an `aria-label`. Set `mono` for technical values such as IDs.',
      },
    },
  },
  args: {
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  argTypes: {
    size: { control: 'select', options: ['default', 'sm', 'lg'] },
    mono: { control: 'boolean' },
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
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)]';
const errorMessageClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-error-subtle-foreground)]';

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
      <div className="nx:grid nx:gap-1.5">
        <label htmlFor={inputId}>Full name</label>
        <Input id={inputId} placeholder="Ada Lovelace" />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Full name');
    await expect(input).toHaveAttribute('data-slot', 'input');
  },
};

// Technical text is not prose, so the browser does not mark it as misspelled,
// capitalize it or correct it. A value the caller passes wins, and a sans
// field keeps the browser's defaults.
export const Mono: Story = {
  tags: ['docs'],
  render: () => (
    <div className="nx:flex nx:flex-col nx:[gap:12px]">
      <Input mono aria-label="Commit" defaultValue="a1b2c3d" />
      <Input
        mono
        aria-label="Release note"
        defaultValue="Fixes the export"
        spellCheck
        autoCapitalize="sentences"
      />
      <Input aria-label="Pipeline" defaultValue="Orders daily" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Commit' });
    const style = getComputedStyle(input);
    await expect(style.fontFamily.startsWith('"Commit Mono"')).toBe(true);
    await expect(style.textTransform).toBe('none');
    await expect(input).toHaveValue('a1b2c3d');
    await expect(input).toHaveAttribute('spellcheck', 'false');
    await expect(input).toHaveAttribute('autocapitalize', 'none');
    await expect(input).toHaveAttribute('autocorrect', 'off');

    const note = canvas.getByRole('textbox', { name: 'Release note' });
    await expect(note).toHaveAttribute('spellcheck', 'true');
    await expect(note).toHaveAttribute('autocapitalize', 'sentences');
    await expect(note).toHaveAttribute('autocorrect', 'off');

    const sans = canvas.getByRole('textbox', { name: 'Pipeline' });
    for (const name of ['spellcheck', 'autocapitalize', 'autocorrect']) {
      await expect(sans, name).not.toHaveAttribute(name);
    }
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
      scopeColor(input, '--nx-color-error-border')
    );
  },
};

// The spec's invalid and focused state: the fail edge doubles inward, inside
// the same outer ring, on the focused fill.
export const InvalidFocus: Story = {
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
    await expect(invalidRest.halo).not.toContain('inset');

    await userEvent.click(valid);
    const validFocus = fieldLook(valid);
    await expect(validFocus.halo).not.toContain('inset');

    await userEvent.click(invalid);
    const invalidFocus = fieldLook(invalid);
    await expect(invalidFocus.edge).toBe(invalidRest.edge);
    await expect(invalidFocus.halo).toBe(
      `${invalidRest.edge} 0px 0px 0px 1px inset, ${invalidRest.halo}`
    );
    await expect(invalidFocus.fill).toBe(validFocus.fill);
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
  },
};

export const ReadOnlyVsDisabled: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-4">
      <div className="nx:grid nx:gap-1.5">
        <span>Read-only</span>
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
      <div className="nx:grid nx:gap-1.5">
        <span>Disabled</span>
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

// The spec's read-only state: the resting look, no hover lift, and the focus
// look once focused. Storybook's `userEvent` dispatches synthetic events, which
// never set `:hover`. Vitest's moves the real pointer, so this story runs only
// in the test runner.
export const ReadOnlyNoHoverLift: Story = {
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
    const { userEvent: pointer } = await import('vitest/browser');
    const canvas = within(canvasElement);
    const editable = canvas.getByRole('textbox', {
      name: 'Editable account id',
    });
    const readOnly = canvas.getByRole('textbox', {
      name: 'Read-only account id',
    });

    const rest = fieldLook(editable);
    await expect(fieldLook(readOnly)).toEqual(rest);

    await pointer.hover(editable);
    await expect(editable.matches(':hover')).toBe(true);
    await expect(fieldLook(editable)).not.toEqual(rest);

    await pointer.hover(readOnly);
    await expect(readOnly.matches(':hover')).toBe(true);
    await expect(fieldLook(readOnly)).toEqual(rest);

    await userEvent.click(editable);
    const focus = fieldLook(editable);
    await userEvent.click(readOnly);
    await expect(readOnly).toHaveFocus();
    await expect(fieldLook(readOnly)).toEqual(focus);
  },
};

export const InvalidWithErrorMessage: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-4">
      <div className="nx:grid nx:gap-1.5">
        <span>Warning</span>
        <Input
          aria-label="Warning budget"
          aria-describedby="input-warning-message"
          defaultValue="95"
        />
        <p id="input-warning-message" className={captionClasses}>
          Near the monthly limit. You can continue.
        </p>
      </div>
      <div className="nx:grid nx:gap-1.5">
        <span>Error</span>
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
  args: { size: 'sm', placeholder: 'Small input' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input.getBoundingClientRect().height).toBe(26);
  },
};

export const SizeLarge: Story = {
  args: { size: 'lg', placeholder: 'Large input' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input.getBoundingClientRect().height).toBe(36);
  },
};

// The spec's sizes: height, text inset, and sans or mono value text.
export const SizeGeometry: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <Input size="sm" aria-label="Small" />
      <Input aria-label="Default" />
      <Input size="lg" aria-label="Large" />
      <Input size="sm" mono aria-label="Small mono" />
      <Input mono aria-label="Default mono" />
      <Input size="lg" mono aria-label="Large mono" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sizes = [
      { name: 'Small', height: 26, inset: '7px', font: '13px', line: '18px' },
      {
        name: 'Default',
        height: 32,
        inset: '10px',
        font: '14px',
        line: '20px',
      },
      { name: 'Large', height: 36, inset: '11px', font: '15px', line: '24px' },
      {
        name: 'Small mono',
        height: 26,
        inset: '7px',
        font: '12px',
        line: '16px',
      },
      {
        name: 'Default mono',
        height: 32,
        inset: '10px',
        font: '13px',
        line: '20px',
      },
      {
        name: 'Large mono',
        height: 36,
        inset: '11px',
        font: '13px',
        line: '20px',
      },
    ];
    for (const { name, height, inset, font, line } of sizes) {
      const input = canvas.getByRole('textbox', { name });
      const style = getComputedStyle(input);
      await expect(input.getBoundingClientRect().height, name).toBe(height);
      await expect(style.paddingInlineStart, name).toBe(inset);
      await expect(style.paddingInlineEnd, name).toBe(inset);
      await expect(style.fontSize, name).toBe(font);
      await expect(style.lineHeight, name).toBe(line);
      await expect(style.fontFamily, name).toMatch(
        name.endsWith('mono') ? /^"Commit Mono"/ : /^"Inter Display"/
      );
    }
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

const pipelineSubmitted = fn();

function submitPipeline(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  pipelineSubmitted();
}

// A held Enter in a field submits its form once. The key's repeats submit
// nothing. Real keys only: Storybook's synthetic keys never repeat.
export const HeldEnterSubmitsOnce: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: () => {
    pipelineSubmitted.mockClear();
  },
  render: () => (
    <form onSubmit={submitPipeline}>
      <Input aria-label="Pipeline" defaultValue="Orders daily" />
    </form>
  ),
  play: async ({ canvasElement }) => {
    const { userEvent: keys } = await import('vitest/browser');
    within(canvasElement).getByRole('textbox', { name: 'Pipeline' }).focus();
    await keys.keyboard('{Enter>4}');
    await keys.keyboard('{/Enter}');
    await expect(pipelineSubmitted).toHaveBeenCalledTimes(1);
    await keys.keyboard('{Enter}');
    await expect(pipelineSubmitted).toHaveBeenCalledTimes(2);
  },
};

// A tap on a field acts at once, with no wait for a double-tap zoom.
export const TapActsAtOnce: Story = {
  args: { 'aria-label': 'Pipeline', defaultValue: 'Orders daily' },
  play: async ({ canvasElement }) => {
    const field = within(canvasElement).getByRole('textbox');
    await expect(getComputedStyle(field).touchAction).toBe('manipulation');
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
  args: { size: 'lg', placeholder: 'Test input' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input).toHaveAttribute('data-slot', 'input');
    await expect(input).toHaveAttribute('data-size', 'lg');
  },
};

export const AllVariants: Story = {
  tags: ['docs'],
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-8">
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3>Sizes</h3>
        <Input size="sm" placeholder="Small input" />
        <Input size="default" placeholder="Default input" />
        <Input size="lg" placeholder="Large input" />
      </div>
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3>Mono</h3>
        <Input size="sm" mono defaultValue="a1b2c3d" aria-label="Small mono" />
        <Input mono defaultValue="a1b2c3d" aria-label="Default mono" />
        <Input size="lg" mono defaultValue="a1b2c3d" aria-label="Large mono" />
      </div>
      <div className="nx:flex nx:flex-col nx:gap-3">
        <h3>States</h3>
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
        <h3>Types</h3>
        <Input type="text" placeholder="Text input" />
        <Input type="email" placeholder="email@example.com" />
        <Input type="password" placeholder="••••••••" />
        <Input type="number" placeholder="0" />
        <Input type="file" aria-label="File upload" />
      </div>
    </div>
  ),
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
