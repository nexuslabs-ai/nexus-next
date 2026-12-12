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
- A loading button shows a four-cell pending mark in place of its label and icons.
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
      options: ['default', 'secondary', 'ghost', 'destructive'],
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

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost',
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

export const SizeGeometry: Story = {
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-2">
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon-sm" aria-label="Small star">
        <StarIcon />
      </Button>
      <Button size="icon" aria-label="Star">
        <StarIcon />
      </Button>
      <Button size="icon-lg" aria-label="Large star">
        <StarIcon />
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textSizes = [
      { name: 'Small', height: 26, padding: '10px', fontSize: '12px' },
      { name: 'Medium', height: 32, padding: '12px', fontSize: '13px' },
      { name: 'Large', height: 36, padding: '16px', fontSize: '14px' },
    ];
    for (const { name, height, padding, fontSize } of textSizes) {
      const button = canvas.getByRole('button', { name });
      const style = getComputedStyle(button);
      await expect(button.getBoundingClientRect().height, name).toBe(height);
      await expect(style.paddingInlineStart, name).toBe(padding);
      await expect(style.paddingInlineEnd, name).toBe(padding);
      await expect(style.fontSize, name).toBe(fontSize);
      await expect(style.fontFamily, name).toMatch(/Commit Mono/);
      await expect(style.textTransform, name).toBe('uppercase');
    }

    const iconSizes = [
      { name: 'Small star', side: 26 },
      { name: 'Star', side: 32 },
      { name: 'Large star', side: 36 },
    ];
    for (const { name, side } of iconSizes) {
      const button = canvas.getByRole('button', { name });
      const box = button.getBoundingClientRect();
      const glyph = button.querySelector('svg') as SVGElement;
      await expect([box.width, box.height], name).toEqual([side, side]);
      await expect(glyph.getBoundingClientRect().width, name).toBe(16);
    }
  },
};

// The spec's end padding beside a direct trailing SVG: 8, 10 and 14px.
export const TrailingIconPadding: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:items-start nx:gap-2">
      <Button size="sm">
        Small continue
        <ArrowRightIcon />
      </Button>
      <Button>
        Continue
        <ArrowRightIcon />
      </Button>
      <Button size="lg">
        Large continue
        <ArrowRightIcon />
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cases = [
      { name: 'Small continue', start: '10px', end: '8px' },
      { name: 'Continue', start: '12px', end: '10px' },
      { name: 'Large continue', start: '16px', end: '14px' },
    ];
    for (const { name, start, end } of cases) {
      const style = getComputedStyle(canvas.getByRole('button', { name }));
      await expect(style.paddingInlineStart, name).toBe(start);
      await expect(style.paddingInlineEnd, name).toBe(end);
    }
  },
};

// `asChild` renders no icon slot, so an `endIcon` there leaves the end padding
// equal to the start padding.
export const AsChildEndIconKeepsPadding: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:items-start nx:gap-2">
      <Button asChild size="sm" endIcon={<ArrowRightIcon />}>
        <a href="#small-docs">Small docs</a>
      </Button>
      <Button asChild endIcon={<ArrowRightIcon />}>
        <a href="#docs">Docs</a>
      </Button>
      <Button asChild size="lg" endIcon={<ArrowRightIcon />}>
        <a href="#large-docs">Large docs</a>
      </Button>
      <Button size="sm" endIcon={<ArrowRightIcon />}>
        Small next
      </Button>
      <Button endIcon={<ArrowRightIcon />}>Next</Button>
      <Button size="lg" endIcon={<ArrowRightIcon />}>
        Large next
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const links = [
      { name: 'Small docs', padding: '10px' },
      { name: 'Docs', padding: '12px' },
      { name: 'Large docs', padding: '16px' },
    ];
    for (const { name, padding } of links) {
      const style = getComputedStyle(canvas.getByRole('link', { name }));
      await expect(style.paddingInlineStart, name).toBe(padding);
      await expect(style.paddingInlineEnd, name).toBe(padding);
    }

    const buttons = [
      { name: 'Small next', start: '10px', end: '8px' },
      { name: 'Next', start: '12px', end: '10px' },
      { name: 'Large next', start: '16px', end: '14px' },
    ];
    for (const { name, start, end } of buttons) {
      const style = getComputedStyle(canvas.getByRole('button', { name }));
      await expect(style.paddingInlineStart, name).toBe(start);
      await expect(style.paddingInlineEnd, name).toBe(end);
    }
  },
};

export const LongLabelTruncates: Story = {
  render: () => (
    <div className="nx:[width:160px]">
      <Button>Publish every scheduled change</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Publish every scheduled change',
    });
    const label = button.querySelector(
      '[data-slot="button-label"]'
    ) as HTMLElement;

    await expect(button.getBoundingClientRect().width).toBeLessThanOrEqual(160);
    await expect(getComputedStyle(label).textOverflow).toBe('ellipsis');
    await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
    await expect(button.getBoundingClientRect().height).toBe(32);
  },
};

export const NoPressScale: Story = {
  args: { children: 'Save' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Save' });
    const style = getComputedStyle(button);

    await expect(style.scale).toBe('none');
    await expect(style.transform).toBe('none');
    await expect(style.transitionProperty).not.toMatch(/scale|transform/);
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
      <Button loading variant="ghost">
        Ghost
      </Button>
      <Button loading variant="destructive">
        Destructive
      </Button>
    </div>
  ),
};

// A pending button keeps its resting paint and width and shows four 3px cells
// with 2px gaps.
export const PendingMark: Story = {
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-2">
      <Button>Save changes</Button>
      <Button loading>Save changes</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [rest, pending] = within(canvasElement).getAllByRole('button', {
      name: 'Save changes',
    }) as [HTMLElement, HTMLElement];
    const mark = pending.querySelector(
      '[data-slot="button-loading-indicator"]'
    ) as HTMLElement;
    const markBox = mark.getBoundingClientRect();
    const markStyle = getComputedStyle(mark);

    await expect([markBox.width, markBox.height]).toEqual([18, 3]);
    await expect(markStyle.animationName).toBe('nx-pending');
    await expect(markStyle.animationTimingFunction).toBe('steps(4)');
    await expect(pending.getBoundingClientRect().width).toBe(
      rest.getBoundingClientRect().width
    );
    await expect(getComputedStyle(pending).backgroundColor).toBe(
      getComputedStyle(rest).backgroundColor
    );
    await expect(getComputedStyle(pending).color).toBe(
      getComputedStyle(rest).color
    );
    await expect(getComputedStyle(pending).borderColor).toBe(
      getComputedStyle(rest).borderColor
    );
  },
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
          <Button variant="ghost">Ghost</Button>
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
          <Button variant="ghost" disabled>
            Ghost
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
          <Button variant="ghost" loading>
            Ghost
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

export const ReducedMotionStopsPendingMark: Story = {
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
