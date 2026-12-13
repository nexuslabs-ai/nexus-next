import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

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
  args: {
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  argTypes: {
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

const caption =
  'nx:text-[length:12px] nx:[color:var(--nx-color-muted-foreground)]';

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
    await expect(getComputedStyle(input).borderTopColor).not.toBe(
      getComputedStyle(document.body).color
    );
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
        <p id="input-readonly-note" className={caption}>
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
        <p id="input-disabled-note" className={caption}>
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
        <p id="input-warning-message" className={caption}>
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
        <p id="input-error-help" className={caption}>
          Enter a value from 0 to 100.
        </p>
        <p
          id="input-error-message"
          role="alert"
          className="nx:text-[length:12px] nx:[color:var(--nx-color-error-subtle-foreground)]"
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
    await expect(input.getBoundingClientRect().height).toBe(32);
  },
};

export const SizeLarge: Story = {
  args: { size: 'lg', placeholder: 'Large input' },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox');
    await expect(input.getBoundingClientRect().height).toBe(48);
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

const payeeSubmitted = fn();

function submitPayee(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  payeeSubmitted();
}

// A held Enter in a field submits its form once. The key's repeats submit
// nothing. Real keys only: Storybook's synthetic keys never repeat.
export const HeldEnterSubmitsOnce: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: () => {
    payeeSubmitted.mockClear();
  },
  render: () => (
    <form onSubmit={submitPayee}>
      <Input aria-label="Payee" defaultValue="Northwind Utilities" />
    </form>
  ),
  play: async ({ canvasElement }) => {
    const { userEvent: keys } = await import('vitest/browser');
    within(canvasElement).getByRole('textbox', { name: 'Payee' }).focus();
    await keys.keyboard('{Enter>4}');
    await keys.keyboard('{/Enter}');
    await expect(payeeSubmitted).toHaveBeenCalledTimes(1);
    await keys.keyboard('{Enter}');
    await expect(payeeSubmitted).toHaveBeenCalledTimes(2);
  },
};

// A tap on a field acts at once, with no wait for a double-tap zoom.
export const TapActsAtOnce: Story = {
  args: { 'aria-label': 'Payee', defaultValue: 'Northwind Utilities' },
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
