import * as React from 'react';

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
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

/**
 * Waits two frames. The browser blurs a focused control that turned disabled
 * when it next updates the rendering, so a focus check after this sees it.
 */
async function afterFocusFixup() {
  for (let frame = 0; frame < 2; frame += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}

/** A pending Button's label and mark, and their running motions. */
function pendingParts(button: Element) {
  const label = button.querySelector(
    '[data-slot="button-loading-label"]'
  ) as HTMLElement;
  const mark = button.querySelector(
    '[data-slot="button-loading-indicator"]'
  ) as HTMLElement;
  const motions = [...label.getAnimations(), ...mark.getAnimations()].map(
    (motion) => motion as CSSAnimation
  );
  return { label, mark, motions };
}

/** Pauses the pending motions at `time` ms. Returns the label's and the mark's opacity. */
function pendingOpacitiesAt(button: Element, time: number) {
  const { label, mark, motions } = pendingParts(button);
  for (const motion of motions) {
    motion.pause();
    motion.currentTime = time;
  }
  return [getComputedStyle(label).opacity, getComputedStyle(mark).opacity];
}

// The spec's state duration, --dur-state. Pending holds the label this long
// before the mark shows.
const PENDING_HOLD_MS = 120;

/** A scope that applies the reduced-motion preference. */
const reducedMotionScope: Decorator = (Story) => (
  <SystemScope mode="light" preferences={{ reduceMotion: true }}>
    <Story />
  </SystemScope>
);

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

    // A loading button is busy, not natively disabled, so it can keep focus.
    await expect(button).not.toBeDisabled();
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
    // The cycle, then the pending hold's step.
    await expect(markStyle.animationName).toBe('nx-pending, nx-fade-in');
    await expect(markStyle.animationTimingFunction).toMatch(/^steps\(4\), /);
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
  // A pending Button is busy, not natively disabled, so it keeps focus and its
  // place in the tab order. The capture guards block every further press.
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Save changes' });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await afterFocusFixup();
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).not.toBeDisabled();
    await expect(button).toHaveAccessibleName('Save changes');
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await userEvent.click(button);
    await expect(button).toHaveFocus();
    await expect(canvas.getByLabelText('Request count')).toHaveTextContent('1');
  },
};

const deployRun = fn();

function handleDeploySubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  deployRun(event.currentTarget.getAttribute('aria-label'));
}

// Enter in a field clicks its form's submit button. A pending Button is not
// natively disabled, so it gets that click, and its capture guard cancels it.
// The idle form shows that Enter submits here.
export const PendingBlocksImplicitSubmit: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: () => {
    deployRun.mockClear();
  },
  render: () => (
    <div className="nx:flex nx:flex-col nx:[gap:8px]">
      <form aria-label="Idle deploy" onSubmit={handleDeploySubmit}>
        <input aria-label="Idle commit" defaultValue="a1b2c3d" />
        <Button type="submit">Deploy</Button>
      </form>
      <form aria-label="Pending deploy" onSubmit={handleDeploySubmit}>
        <input aria-label="Pending commit" defaultValue="a1b2c3d" />
        <Button type="submit" loading>
          Deploying
        </Button>
      </form>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const { userEvent: keys } = await import('vitest/browser');
    const canvas = within(canvasElement);
    canvas.getByRole('textbox', { name: 'Idle commit' }).focus();
    await keys.keyboard('{Enter}');
    canvas.getByRole('textbox', { name: 'Pending commit' }).focus();
    await keys.keyboard('{Enter}');
    await expect(deployRun.mock.calls).toEqual([['Idle deploy']]);
  },
};

// Pending holds the label for the state duration, and only then shows the
// mark, so a fast answer never flashes it. The block applies at once. The
// motions are paused and stepped, never waited for.
export const PendingHoldsLabelFirst: Story = {
  args: { loading: true, children: 'Save changes' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save changes',
    });
    const { motions } = pendingParts(button);
    await expect(motions.map((motion) => motion.animationName).sort()).toEqual([
      'nx-fade-in',
      'nx-fade-out',
      'nx-pending',
    ]);
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(
      pendingOpacitiesAt(button, PENDING_HOLD_MS / 2),
      'label, mark during the hold'
    ).toEqual(['1', '0']);
    await expect(
      pendingOpacitiesAt(button, PENDING_HOLD_MS * 1.5),
      'label, mark after the hold'
    ).toEqual(['0', '1']);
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
  decorators: [reducedMotionScope],
  // The cycle stops. The hold is a flash guard, not motion, so it stays: the
  // mark is hidden during the hold and shows, still, after it.
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save changes',
    });
    await expect(button).toHaveAttribute('aria-busy', 'true');
    const { mark, motions } = pendingParts(button);
    const style = getComputedStyle(mark);
    await expect(style.animationName).toBe('nx-pending, nx-fade-in');
    await expect(style.animationPlayState).toBe('paused, running');
    // The play states above show the steps run. The cycle lasts 0ms here and
    // fills nothing, so it has no effect and is not listed. The hold's two
    // steps fill both ways, so they are listed whether or not they finished.
    await expect(motions.map((motion) => motion.animationName)).toEqual([
      'nx-fade-out',
      'nx-fade-in',
    ]);
    await expect(
      pendingOpacitiesAt(button, PENDING_HOLD_MS / 2),
      'label, mark during the hold'
    ).toEqual(['1', '0']);
    await expect(
      pendingOpacitiesAt(button, PENDING_HOLD_MS * 1.5),
      'label, mark after the hold'
    ).toEqual(['0', '1']);
  },
};

// The pointer cursor preference reaches every Button that can act. A pending
// Button keeps the progress cursor, and a disabled one not-allowed. The same
// holds for a Button rendered as an anchor.
export const PointerPreferenceSkipsBlocked: Story = {
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ pointerCursors: true }}>
        <Story />
      </SystemScope>
    ),
  ],
  render: () => (
    <div className="nx:flex nx:[gap:8px]">
      <Button>Save changes</Button>
      <Button loading>Deploy</Button>
      <Button disabled>Unavailable</Button>
      <Button asChild variant="ghost">
        <a href="#logs">View logs</a>
      </Button>
      <Button asChild variant="ghost" disabled>
        <a href="#archive">Archived logs</a>
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cursorOf = (role: 'button' | 'link', name: string) =>
      getComputedStyle(canvas.getByRole(role, { name })).cursor;
    await expect(cursorOf('button', 'Save changes')).toBe('pointer');
    await expect(cursorOf('button', 'Deploy')).toBe('progress');
    await expect(cursorOf('button', 'Unavailable')).toBe('not-allowed');
    await expect(cursorOf('link', 'View logs')).toBe('pointer');
    await expect(cursorOf('link', 'Archived logs')).toBe('not-allowed');
  },
};

// A tap acts at once. The Button never waits to see whether a second tap
// zooms the page.
export const TapActsAtOnce: Story = {
  args: { children: 'Deploy' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button');
    await expect(getComputedStyle(button).touchAction).toBe('manipulation');
  },
};

/**
 * Runs `check` with forced colors emulated through the test browser's
 * DevTools session, then turns the emulation off.
 */
async function withForcedColors(check: () => Promise<void>) {
  const { cdp } = await import('vitest/browser');
  const session = cdp();
  const emulate = (value: string) =>
    session.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'forced-colors', value }],
    });
  await emulate('active');
  try {
    await expect(matchMedia('(forced-colors: active)').matches).toBe(true);
    await check();
  } finally {
    await emulate('');
  }
}

// Forced colors drop a gradient background, so cells painted that way vanish.
// The cells are a top border in the label color, which forced colors repaint
// and keep, cut apart by a mask: the lit cell whole, the others dimmed.
// Computed style only: a screenshot here would disturb other stories that
// share the page.
export const PendingMarkUnderForcedColors: Story = {
  render: () => <Button loading>Save changes</Button>,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save changes',
    });
    const mark = button.querySelector(
      '[data-slot="button-loading-indicator"]'
    ) as HTMLElement;

    await withForcedColors(async () => {
      const style = getComputedStyle(mark);
      await expect(style.borderTopWidth).toBe('3px');
      await expect(style.borderTopColor).toBe(getComputedStyle(button).color);
      await expect(style.borderTopColor).not.toBe('rgba(0, 0, 0, 0)');
      await expect(style.maskImage).toMatch(
        /^linear-gradient\(.+\), repeating-linear-gradient\(to right, rgba\(0, 0, 0, 0\.32\) 0px, /
      );
    });
  },
};
