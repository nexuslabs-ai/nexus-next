import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { SystemScope } from '../../scope/scope.tsx';

import { Button } from './button.tsx';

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
const StarIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon
    path="M8 1.5l1.9 4.2 4.6.4-3.5 3 1.1 4.5L8 11.2l-4.1 2.4 1.1-4.5-3.5-3 4.6-.4z"
    {...props}
  />
);
const RocketIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon
    path="M8 1.5c2.5 1.5 3.5 4 3.5 6.5l-1.5 2.5h-4L4.5 8C4.5 5.5 5.5 3 8 1.5zM6 10.5l-1.5 3M10 10.5l1.5 3"
    {...props}
  />
);
const ArrowRightIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon path="M2.5 8h11M9 3.5L13.5 8 9 12.5" {...props} />
);

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: `
Button triggers an action. Use it for short, visible labels.

- Use one decorative icon slot at most: \`startIcon\` or \`endIcon\`.
- A loading button shows a spinning ring in place of its label and icons.
- Icon-only buttons need \`aria-label\` or \`aria-labelledby\`.
        `,
      },
    },
  },
  args: {
    onClick: fn(), // Spy function for testing
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'destructive',
        'outline',
        'secondary',
        'ghost',
        'link',
      ],
      description: 'Visual style.',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon-sm', 'icon', 'icon-lg'],
      description: 'Height, or a square icon-only size.',
    },
    startIcon: {
      control: false,
      description: 'Decorative icon before the label.',
    },
    endIcon: {
      control: false,
      description: 'Decorative icon after the label.',
    },
    disabled: {
      control: 'boolean',
      description: 'Prevents interaction.',
    },
    asChild: {
      control: 'boolean',
      description: 'Renders the child element instead.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// ============================================
// VARIANT STORIES (visual documentation)
// ============================================

export const Default: Story = {
  tags: ['docs'],
  args: {
    children: 'Button',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Delete',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost',
  },
};

export const Link: Story = {
  render: () => (
    <Button variant="link" data-testid="button-link">
      Link
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Link' });

    await expect(button).toHaveAccessibleName('Link');
  },
};

// ============================================
// SIZE STORIES
// ============================================

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large',
  },
};

export const IconOnlySizes: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Show the three icon-only sizes, each named with `aria-label`.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-2">
      <Button size="icon-sm" aria-label="Small icon">
        <StarIcon />
      </Button>
      <Button size="icon" aria-label="Default icon">
        <StarIcon />
      </Button>
      <Button size="icon-lg" aria-label="Large icon">
        <StarIcon />
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const name of ['Small icon', 'Default icon', 'Large icon']) {
      await expect(canvas.getByRole('button', { name })).toHaveAccessibleName(
        name
      );
    }
  },
};

/** The glow's edge and bloom shadows on the button and on its hover layer. */
function glowShadows(button: HTMLElement) {
  return {
    rest: getComputedStyle(button).boxShadow,
    hover: getComputedStyle(button, '::before').boxShadow,
  };
}

export const SmallGlowIsSubtle: Story = {
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-2">
      <Button size="sm">Small save</Button>
      <Button>Save</Button>
      <Button variant="destructive" size="sm">
        Small delete
      </Button>
      <Button variant="destructive">Delete</Button>
      <Button size="icon-sm" aria-label="Small star">
        <StarIcon />
      </Button>
      <Button size="icon" aria-label="Star">
        <StarIcon />
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const pairs = [
      ['Small save', 'Save'],
      ['Small delete', 'Delete'],
      ['Small star', 'Star'],
    ] as const;

    for (const [small, regular] of pairs) {
      const smallGlow = glowShadows(
        canvas.getByRole('button', { name: small })
      );
      const regularGlow = glowShadows(
        canvas.getByRole('button', { name: regular })
      );
      await expect(smallGlow.rest, small).not.toBe(regularGlow.rest);
      await expect(smallGlow.hover, small).not.toBe(regularGlow.hover);
    }
  },
};

// ============================================
// STATE STORIES (with interaction tests)
// ============================================

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    // Verify disabled state
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('disabled');

    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    startIcon: <RocketIcon />,
    endIcon: <ArrowRightIcon />,
    children: 'Submitting',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Submitting' });
    const loadingLabel = button.querySelector(
      '[data-slot="button-loading-label"]'
    );

    // Loading button should be disabled
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).toHaveAttribute('data-loading', 'true');
    await expect(
      button.querySelector('[data-slot="button-start-icon"]')
    ).toHaveAttribute('aria-hidden', 'true');
    await expect(
      button.querySelector('[data-slot="button-end-icon"]')
    ).toHaveAttribute('aria-hidden', 'true');
    await expect(
      button.querySelector('[data-slot="button-loading-indicator"]')
    ).toBeInTheDocument();
    await expect(loadingLabel).toBeInTheDocument();
    await expect(loadingLabel).toHaveTextContent('Submitting');
    await expect(button).toHaveAccessibleName('Submitting');

    await userEvent.click(button);
    // Click should not trigger onClick
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const LoadingWithVariants: Story = {
  render: () => (
    <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
      <Button loading variant="default">
        Default
      </Button>
      <Button loading variant="secondary">
        Secondary
      </Button>
      <Button loading variant="destructive">
        Destructive
      </Button>
      <Button loading variant="outline">
        Outline
      </Button>
    </div>
  ),
};

// ============================================
// INTERACTION TESTS
// ============================================

export const ClickInteraction: Story = {
  args: {
    children: 'Click me',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    // Button should be clickable
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    // Multiple clicks should increment
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const KeyboardInteraction: Story = {
  args: {
    children: 'Press Enter',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    await expect(button).not.toHaveFocus();

    // Tab to focus
    await userEvent.tab();
    await expect(button).toHaveFocus();

    // Enter triggers click
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    // Space triggers click
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);

    // Shift+Tab should blur
    await userEvent.tab({ shift: true });
    await expect(button).not.toHaveFocus();
  },
};

// ============================================
// PROPS & ATTRIBUTES TESTS
// ============================================

export const WithDataAttributes: Story = {
  render: () => (
    <div className="nx:flex nx:flex-wrap nx:gap-2">
      <Button>Default attrs</Button>
      <Button variant="secondary" size="lg">
        Explicit attrs
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const defaultButton = canvas.getByRole('button', {
      name: 'Default attrs',
    });
    const explicitButton = canvas.getByRole('button', {
      name: 'Explicit attrs',
    });

    await expect(defaultButton).toHaveAttribute('data-slot', 'button');
    await expect(defaultButton).toHaveAttribute('data-variant', 'default');
    await expect(defaultButton).toHaveAttribute('data-size', 'default');
    await expect(defaultButton).toHaveAttribute('type', 'button');
    await expect(explicitButton).toHaveAttribute('data-slot', 'button');
    await expect(explicitButton).toHaveAttribute('data-variant', 'secondary');
    await expect(explicitButton).toHaveAttribute('data-size', 'lg');
  },
};

const saveRef = React.createRef<HTMLButtonElement>();

// A ref on Button reaches the native button.
export const RefForwarding: Story = {
  render: () => <Button ref={saveRef}>Save</Button>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(saveRef.current).toBe(
      canvas.getByRole('button', { name: 'Save' })
    );
  },
};

// ============================================
// COMPOSITION (asChild)
// ============================================

export const AsLink: Story = {
  render: (args) => (
    <Button {...args} asChild>
      <a href="https://example.com">Visit Website</a>
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link');

    await expect(link).toHaveAttribute('href', 'https://example.com');
    await expect(link).toHaveAttribute('data-slot', 'button');
  },
};

export const DisabledAsLink: Story = {
  args: {
    disabled: true,
    children: 'Disabled link',
  },
  render: ({ children, ...args }) => (
    <Button {...args} asChild>
      <a href="#disabled-as-link">{children}</a>
    </Button>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link');

    await expect(link).not.toHaveAttribute('disabled');
    await expect(link).not.toHaveAttribute('type');
    await expect(link).toHaveAttribute('aria-disabled', 'true');
    await expect(link).toHaveAttribute('tabindex', '-1');
    await userEvent.click(link);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// ============================================
// AUTHORING CONTRACTS
// ============================================

export const StartIconSlot: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Add a decorative icon before the label with `startIcon`.',
      },
    },
  },
  args: {
    startIcon: <RocketIcon data-testid="start-icon" />,
    children: 'Launch',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Launch' });
    const startIcon = button.querySelector('[data-slot="button-start-icon"]');

    await expect(startIcon).toBeInTheDocument();
    await expect(startIcon).toHaveAttribute('aria-hidden', 'true');
    await expect(canvas.getByTestId('start-icon')).toBeInTheDocument();
    await expect(button).toHaveAccessibleName('Launch');
  },
};

export const EndIconSlot: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story: 'Add a decorative icon after the label with `endIcon`.',
      },
    },
  },
  args: {
    endIcon: <ArrowRightIcon data-testid="end-icon" />,
    children: 'Continue',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Continue' });
    const endIcon = button.querySelector('[data-slot="button-end-icon"]');

    await expect(endIcon).toBeInTheDocument();
    await expect(endIcon).toHaveAttribute('aria-hidden', 'true');
    await expect(canvas.getByTestId('end-icon')).toBeInTheDocument();
    await expect(button).toHaveAccessibleName('Continue');
  },
};

// ============================================
// ALL VARIANTS GRID (visual reference)
// ============================================

export const AllVariants: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story:
          'Compare every variant, size, icon slot, disabled and loading state.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-6">
      <div>
        <h3 className="nx:mb-2 nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Variants
        </h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
      </div>
      <div>
        <h3 className="nx:mb-2 nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Sizes
        </h3>
        <div className="nx:flex nx:items-center nx:gap-2">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon-sm" aria-label="Small icon">
            <StarIcon />
          </Button>
          <Button size="icon" aria-label="Icon">
            <StarIcon />
          </Button>
          <Button size="icon-lg" aria-label="Large icon">
            <StarIcon />
          </Button>
        </div>
      </div>
      <div>
        <h3 className="nx:mb-2 nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Icon slots
        </h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          <Button startIcon={<RocketIcon />}>Start icon</Button>
          <Button endIcon={<ArrowRightIcon />}>End icon</Button>
        </div>
      </div>
      <div>
        <h3 className="nx:mb-2 nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Disabled
        </h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          <Button variant="default" disabled>
            Default
          </Button>
          <Button variant="secondary" disabled>
            Secondary
          </Button>
          <Button variant="destructive" disabled>
            Destructive
          </Button>
          <Button variant="outline" disabled>
            Outline
          </Button>
          <Button variant="ghost" disabled>
            Ghost
          </Button>
          <Button variant="link" disabled>
            Link
          </Button>
        </div>
      </div>
      <div>
        <h3 className="nx:mb-2 nx:text-[length:14px] nx:font-medium nx:[color:var(--nx-color-foreground)]">
          Loading
        </h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          <Button variant="default" loading>
            Default
          </Button>
          <Button variant="secondary" loading>
            Secondary
          </Button>
          <Button variant="destructive" loading>
            Destructive
          </Button>
          <Button variant="outline" loading>
            Outline
          </Button>
        </div>
      </div>
    </div>
  ),
};

// ============================================
// A11Y is tested automatically on ALL stories
// via addon-a11y with test: 'error'
// ============================================

export const FormSubmission: Story = {
  render: function FormSubmissionExample() {
    const [saved, setSaved] = React.useState(0);
    function submit(event: React.FormEvent) {
      event.preventDefault();
      setSaved((value) => value + 1);
    }
    return (
      <form onSubmit={submit}>
        <Button>Preview</Button>
        <Button type="submit">Save form</Button>
        <output aria-label="Saved count">{saved}</output>
      </form>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Preview' }));
    await expect(canvas.getByLabelText('Saved count')).toHaveTextContent('0');
    await userEvent.click(canvas.getByRole('button', { name: 'Save form' }));
    await expect(canvas.getByLabelText('Saved count')).toHaveTextContent('1');
  },
};

export const PendingTransition: Story = {
  render: function PendingTransitionExample() {
    const [pending, setPending] = React.useState(false);
    const [count, setCount] = React.useState(0);
    function save() {
      setCount((value) => value + 1);
      setPending(true);
    }
    return (
      <>
        <Button loading={pending} onClick={save} startIcon={<RocketIcon />}>
          Save changes
        </Button>
        <output aria-label="Request count">{count}</output>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Save changes' });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect(button).toBeDisabled();
    await expect(button).toHaveAccessibleName('Save changes');
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    await userEvent.keyboard('{Enter} ');
    await expect(canvas.getByLabelText('Request count')).toHaveTextContent('1');
  },
};

export const DisabledChildHandler: Story = {
  render: function DisabledChildHandlerExample() {
    const [count, setCount] = React.useState(0);
    return (
      <>
        <Button asChild disabled>
          <a
            href="#blocked"
            onClickCapture={() => setCount((value) => value + 1)}
            onKeyDownCapture={() => setCount((value) => value + 1)}
            onClick={() => setCount((value) => value + 1)}
          >
            Blocked action
          </a>
        </Button>
        <output aria-label="Child activations">{count}</output>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link');
    await userEvent.click(link);
    link.focus();
    await userEvent.keyboard('{Enter} ');
    await expect(canvas.getByLabelText('Child activations')).toHaveTextContent(
      '0'
    );
  },
};

export const ReducedMotionStopsSpinner: Story = {
  args: { loading: true, children: 'Save changes' },
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ reduceMotion: true }}>
        <Story />
      </SystemScope>
    ),
  ],
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save changes',
    });
    await expect(button).toHaveAttribute('aria-busy', 'true');
    const mark = button.querySelector(
      '[data-slot="button-loading-indicator"]'
    ) as Element;
    await expect(getComputedStyle(mark).animationPlayState).toBe('paused');
  },
};

// At twice the UI text size, a label longer than a 272px column (a 320px
// viewport less 24px each side) wraps onto a second line and the button grows
// taller. No part is cut, whether the label is one string or several children.
export const LongLabelWraps: Story = {
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ uiFontSize: 28 }}>
        <Story />
      </SystemScope>
    ),
  ],
  render: () => {
    const size = 'default';
    return (
      <div className="nx:flex nx:[width:272px] nx:flex-col nx:items-start nx:[gap:12px]">
        <Button variant="outline">Open no-close dialog</Button>
        <Button variant="outline">Open {size} dialog</Button>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await document.fonts.ready;
    for (const name of ['Open no-close dialog', 'Open default dialog']) {
      const button = canvas.getByRole('button', { name });
      const lineHeight = parseFloat(getComputedStyle(button).lineHeight);
      await expect(button.getBoundingClientRect().width, name).toBe(272);
      await expect(button.clientHeight, name).toBeGreaterThanOrEqual(
        2 * lineHeight
      );
      for (const part of button.querySelectorAll<HTMLElement>('[data-slot]')) {
        await expect(part.scrollWidth, name).toBeLessThanOrEqual(
          part.clientWidth + 1
        );
      }
    }
  },
};
