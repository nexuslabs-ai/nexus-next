import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import { animationNamed } from '../../.storybook/animations.ts';
import { pressKeys } from '../../.storybook/keyboard.ts';
import {
  holdPress,
  pointAt,
  pointerAway,
  pointerOver,
} from '../../.storybook/pointer.ts';
import { SystemScope } from '../../scope/scope.tsx';

import { Button } from './button.tsx';

const variants = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'error',
  'dashed',
  'link',
] as const;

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
const PlayIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon path="M5 3.5v9l7.5-4.5z" {...props} />
);
const CheckIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon path="M3 8.5l3 3 7-7" {...props} />
);
const ArrowRightIcon = (props: React.ComponentProps<'svg'>) => (
  <Icon path="M2.5 8h11M9 3.5L13.5 8 9 12.5" {...props} />
);

function labelBox(button: HTMLElement) {
  const box = (
    button.querySelector('[data-slot="button-label"]') as HTMLElement
  ).getBoundingClientRect();
  return { x: box.x, y: box.y, width: box.width, height: box.height };
}

/** The spread of the first shadow, such as `1px` in `rgb(0, 0, 0) 0px 0px 0px 1px inset`. */
function shadowSpread(button: HTMLElement) {
  const lengths = getComputedStyle(button).boxShadow.match(/-?[\d.]+px/g);
  return lengths?.[3];
}

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: `
Button triggers an action. Use it for short, visible labels.

- Use one decorative icon slot at most: \`startIcon\` or \`endIcon\`.
- A loading button keeps focus and blocks activation. After one state duration, a ring replaces its label and icons.
- Icon-only buttons need \`aria-label\` or \`aria-labelledby\`.
        `,
      },
    },
  },
  args: {
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'select',
      options: variants,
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

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Delete',
  },
};

export const ErrorVariant: Story = {
  args: {
    variant: 'error',
    children: 'Remove access',
  },
};

export const Dashed: Story = {
  args: {
    variant: 'dashed',
    children: 'Add item',
  },
};

export const LinkVariant: Story = {
  args: {
    variant: 'link',
    children: 'View run log',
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
      { name: 'Small', height: 36, padding: '12px' },
      { name: 'Medium', height: 40, padding: '14px' },
      { name: 'Large', height: 48, padding: '18px' },
    ];
    for (const { name, height, padding } of textSizes) {
      const button = canvas.getByRole('button', { name });
      const style = getComputedStyle(button);
      await expect(button.getBoundingClientRect().height, name).toBe(height);
      await expect(style.paddingInlineStart, name).toBe(padding);
      await expect(style.paddingInlineEnd, name).toBe(padding);
      await expect(style.fontSize, name).toBe('14px');
      await expect(style.fontWeight, name).toBe('500');
      await expect(style.fontFamily, name).toMatch(/Inter/);
      await expect(style.textTransform, name).toBe('none');
    }

    const iconSizes = [
      { name: 'Small star', side: 36, glyph: 16 },
      { name: 'Star', side: 40, glyph: 20 },
      { name: 'Large star', side: 48, glyph: 20 },
    ];
    for (const { name, side, glyph } of iconSizes) {
      const button = canvas.getByRole('button', { name });
      const box = button.getBoundingClientRect();
      const icon = button.querySelector('svg') as SVGElement;
      await expect([box.width, box.height], name).toEqual([side, side]);
      await expect(icon.getBoundingClientRect().width, name).toBe(glyph);
    }
  },
};

// A Button renders no icon slot with `asChild`, and an icon slot adds no
// trailing padding, so the inset is the same on both sides.
export const AsChildRendersNoIconSlots: Story = {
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
    const cases = [
      { role: 'link', name: 'Small docs', padding: '12px' },
      { role: 'link', name: 'Docs', padding: '14px' },
      { role: 'link', name: 'Large docs', padding: '18px' },
      { role: 'button', name: 'Small next', padding: '12px' },
      { role: 'button', name: 'Next', padding: '14px' },
      { role: 'button', name: 'Large next', padding: '18px' },
    ];
    for (const { role, name, padding } of cases) {
      const element = canvas.getByRole(role, { name });
      const style = getComputedStyle(element);
      await expect(style.paddingInlineStart, name).toBe(padding);
      await expect(style.paddingInlineEnd, name).toBe(padding);
      await expect(
        element.querySelector('[data-slot="button-end-icon"]') !== null,
        name
      ).toBe(role === 'button');
      await expect(element.hasAttribute('data-end-icon'), name).toBe(
        role === 'button'
      );
    }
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

// Content grows. A label wraps to a second line, the Button gets taller and
// nothing is clipped or cut with an ellipsis.
export const LongLabelWraps: Story = {
  render: () => (
    <div className="nx:[width:200px]">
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
    const lineHeight = parseFloat(getComputedStyle(label).lineHeight);

    await expect(button.getBoundingClientRect().width).toBeLessThanOrEqual(200);
    await expect(button.getBoundingClientRect().height).toBeGreaterThan(40);
    await expect(label.getBoundingClientRect().height).toBe(lineHeight * 2);
    await expect(getComputedStyle(label).textOverflow).toBe('clip');
    await expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth);
    await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth);
    await expect(button.scrollHeight).toBeLessThanOrEqual(button.clientHeight);
  },
};

export const GrowsWithText: Story = {
  args: { children: 'Save changes' },
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="dark" preferences={{ uiFontSize: 28 }}>
        <Story />
      </SystemScope>
    ),
  ],
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save changes',
    });
    const label = button.querySelector(
      '[data-slot="button-label"]'
    ) as HTMLElement;
    const box = button.getBoundingClientRect();
    const labelRect = label.getBoundingClientRect();

    await expect(getComputedStyle(button).fontSize).toBe('28px');
    await expect(box.height).toBeGreaterThan(40);
    await expect(labelRect.top).toBeGreaterThanOrEqual(box.top);
    await expect(labelRect.bottom).toBeLessThanOrEqual(box.bottom);
    await expect(labelRect.left).toBeGreaterThanOrEqual(box.left);
    await expect(labelRect.right).toBeLessThanOrEqual(box.right);
    await expect(button.scrollHeight).toBeLessThanOrEqual(button.clientHeight);
    await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth);
  },
};

export const IconHitArea: Story = {
  render: () => (
    <div className="nx:p-6">
      <Button size="icon-sm" aria-label="Star">
        <StarIcon />
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Star' });
    const box = button.getBoundingClientRect();
    const middle = box.top + box.height / 2;
    const center = box.left + box.width / 2;

    await expect(box.width).toBe(36);
    await expect(document.elementFromPoint(box.right + 3, middle)).toBe(button);
    await expect(document.elementFromPoint(box.left - 3, middle)).toBe(button);
    await expect(document.elementFromPoint(center, box.top - 3)).toBe(button);
    await expect(document.elementFromPoint(center, box.bottom + 3)).toBe(
      button
    );
    await expect(document.elementFromPoint(box.right + 6, middle)).not.toBe(
      button
    );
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

    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('disabled');

    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const DisabledLooksTheSameForEveryVariant: Story = {
  render: () => (
    <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
      {variants.map((variant) => (
        <Button key={variant} variant={variant} disabled>
          {variant}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole('button');
    const look = (button: HTMLElement) => {
      const style = getComputedStyle(button);
      return {
        background: style.backgroundColor,
        text: style.color,
        border: style.borderTopColor,
        borderStyle: style.borderTopStyle,
        opacity: style.opacity,
      };
    };

    await expect(buttons).toHaveLength(variants.length);
    const first = look(buttons[0] as HTMLElement);
    await expect(first.opacity).toBe('1');
    for (const button of buttons) {
      await expect(look(button), button.textContent).toEqual(first);
    }
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    startIcon: <PlayIcon />,
    endIcon: <ArrowRightIcon />,
    children: 'Starting run',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Starting run' });
    const loadingLabel = button.querySelector(
      '[data-slot="button-loading-label"]'
    );

    // A loading button blocks activation but stays focusable.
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
    await expect(loadingLabel).toHaveTextContent('Starting run');
    await expect(button).toHaveAccessibleName('Starting run');

    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const LoadingWithVariants: Story = {
  render: () => (
    <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
      {variants.map((variant) => (
        <Button key={variant} loading variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

// A pending button takes the disabled look, hides its label and draws a 16px
// ring centred over it. The ring is whole in the label color, and a mask cuts
// its gap.
export const PendingArc: Story = {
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
    const arc = pending.querySelector(
      '[data-slot="button-loading-indicator"]'
    ) as HTMLElement;
    const label = pending.querySelector(
      '[data-slot="button-loading-label"]'
    ) as HTMLElement;
    const arcBox = arc.getBoundingClientRect();
    const buttonBox = pending.getBoundingClientRect();
    const arcStyle = getComputedStyle(arc);

    await expect([arcBox.width, arcBox.height]).toEqual([16, 16]);
    await expect(arcBox.left + arcBox.width / 2).toBeCloseTo(
      buttonBox.left + buttonBox.width / 2,
      0
    );
    await expect(arcBox.top + arcBox.height / 2).toBeCloseTo(
      buttonBox.top + buttonBox.height / 2,
      0
    );
    const turn = animationNamed(arc, 'nx-arc');
    await expect(turn?.effect?.getTiming().easing).toBe('linear');
    const ink = getComputedStyle(pending).color;
    await expect([
      arcStyle.borderTopColor,
      arcStyle.borderRightColor,
      arcStyle.borderBottomColor,
      arcStyle.borderLeftColor,
    ]).toEqual([ink, ink, ink, ink]);
    await expect(arcStyle.maskImage).toMatch(/^conic-gradient\(/);
    // After one state duration the arc has replaced the label.
    await waitFor(() => {
      expect(getComputedStyle(label).opacity).toBe('0');
      expect(getComputedStyle(arc).opacity).toBe('1');
    });
    await expect(pending.getBoundingClientRect().width).toBe(
      rest.getBoundingClientRect().width
    );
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

// Forced colors repaint every border side in one system color, so a border
// side cannot hold the arc's gap. The mask's clear top quarter holds it.
export const PendingArcUnderForcedColors: Story = {
  render: () => <Button loading>Save changes</Button>,
  play: async ({ canvasElement }) => {
    const arc = within(canvasElement)
      .getByRole('button', { name: 'Save changes' })
      .querySelector('[data-slot="button-loading-indicator"]') as HTMLElement;

    await withForcedColors(async () => {
      const style = getComputedStyle(arc);
      const sides = new Set([
        style.borderTopColor,
        style.borderRightColor,
        style.borderBottomColor,
        style.borderLeftColor,
      ]);
      await expect(sides.size).toBe(1);
      // Clear from 0deg to 45deg and from 315deg on: the top quarter.
      await expect(style.maskImage).toMatch(
        /^conic-gradient\(rgba\(0, 0, 0, 0\) 0deg, rgba\(0, 0, 0, 0\) 45deg, .+ 315deg, rgba\(0, 0, 0, 0\) 0deg\)$/
      );
    });
  },
};

// A Button pressed with the pointer holds focus. Turning pending keeps it there,
// so a Dialog's focus trap holds, and the guards still block every activation.
export const PendingKeepsFocus: Story = {
  render: function PendingKeepsFocusExample() {
    const [pending, setPending] = React.useState(false);
    const [count, setCount] = React.useState(0);
    function save() {
      setCount((value) => value + 1);
      setPending(true);
    }
    return (
      <>
        <Button loading={pending} onClick={save}>
          Save changes
        </Button>
        <output aria-label="Request count">{count}</output>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Save changes' });

    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-busy', 'true');
    // The browser drops focus from a disabled control at its next rendering
    // step, so look after two frames.
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve))
    );
    await expect(button).toHaveFocus();
    await expect(button).not.toHaveAttribute('disabled');
    await expect(button).toHaveAttribute('aria-disabled', 'true');

    await userEvent.click(button);
    await userEvent.keyboard('{Enter} ');
    await expect(canvas.getByLabelText('Request count')).toHaveTextContent('1');
    await expect(button).toHaveFocus();
  },
};

// The arc replaces the label one state duration after the Button turns
// pending, so a save that ends sooner never flashes the arc. Until then the
// Button shows its disabled look with the label in place.
export const PendingArcWaitsOneStateDuration: Story = {
  render: function PendingArcWaitsExample() {
    const [pending, setPending] = React.useState(false);
    return (
      <Button loading={pending} onClick={() => setPending(true)}>
        Save changes
      </Button>
    );
  },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save changes',
    });
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-busy', 'true');
    const arc = button.querySelector(
      '[data-slot="button-loading-indicator"]'
    ) as HTMLElement;
    const label = button.querySelector(
      '[data-slot="button-loading-label"]'
    ) as HTMLElement;
    const wait = parseFloat(
      getComputedStyle(button).getPropertyValue('--nx-motion-duration-state')
    );
    const arcHold = animationNamed(arc, 'nx-fade-in');
    const labelHold = animationNamed(label, 'nx-fade-out');
    await expect(arcHold, 'the arc waits').toBeDefined();
    await expect(labelHold, 'the label waits').toBeDefined();

    // Each wait is the state duration. Hold both at its start, then at its end.
    for (const hold of [arcHold, labelHold] as Animation[]) {
      await expect(hold.effect?.getTiming().delay).toBe(wait);
      hold.pause();
      hold.currentTime = 0;
    }
    await expect(getComputedStyle(arc).opacity).toBe('0');
    await expect(getComputedStyle(label).opacity).toBe('1');
    for (const hold of [arcHold, labelHold] as Animation[]) hold.finish();
    await expect(getComputedStyle(arc).opacity).toBe('1');
    await expect(getComputedStyle(label).opacity).toBe('0');
  },
};

const submitForm = fn();

// Enter in a field submits through the form's default Button. A pending
// default Button blocks it, so a save in flight is never sent twice. The
// forms' onSubmit handlers have no guard of their own.
export const PendingBlocksImplicitSubmission: Story = {
  beforeEach: () => {
    submitForm.mockClear();
  },
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-4">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submitForm('ready');
        }}
      >
        <label htmlFor="ready-label">Ready label</label>
        <input id="ready-label" defaultValue="Nightly export" />
        <Button type="submit">Save</Button>
      </form>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submitForm('pending');
        }}
      >
        <label htmlFor="pending-label">Pending label</label>
        <input id="pending-label" defaultValue="Nightly export" />
        <Button type="submit" loading>
          Save
        </Button>
      </form>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    canvas.getByRole('textbox', { name: 'Ready label' }).focus();
    await pressKeys('{Enter}');
    await expect(submitForm).toHaveBeenCalledTimes(1);
    await expect(submitForm).toHaveBeenCalledWith('ready');

    canvas.getByRole('textbox', { name: 'Pending label' }).focus();
    await pressKeys('{Enter}');
    await expect(submitForm).toHaveBeenCalledTimes(1);
  },
};

export const PendingKeepsWidth: Story = {
  render: function PendingKeepsWidthExample() {
    const [pending, setPending] = React.useState(false);
    return (
      <Button
        loading={pending}
        onClick={() => setPending(true)}
        startIcon={<CheckIcon />}
      >
        Save changes
      </Button>
    );
  },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save changes',
    });
    const before = button.getBoundingClientRect();

    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toHaveAccessibleName('Save changes');
    await expect(button.getBoundingClientRect().width).toBe(before.width);
    await expect(button.getBoundingClientRect().height).toBe(before.height);
  },
};

// ============================================
// INTERACTION TESTS
// ============================================

export const ClickInteraction: Story = {
  args: {
    children: 'Retry run',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const KeyboardInteraction: Story = {
  args: {
    children: 'Retry run',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    await expect(button).not.toHaveFocus();

    await userEvent.tab();
    await expect(button).toHaveFocus();

    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);

    await userEvent.tab({ shift: true });
    await expect(button).not.toHaveFocus();
  },
};

/**
 * A held Enter presses the button once. The key's repeats press nothing, so
 * holding Enter on a trigger never reaches what the trigger opens.
 */
export const HeldEnterPressesOnce: Story = {
  args: { children: 'Retry run' },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button');
    button.focus();
    await pressKeys('{Enter>4}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await pressKeys('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

/**
 * A tap acts at once. The button never waits for a double-tap zoom.
 */
export const TapActsAtOnce: Story = {
  args: { children: 'Retry run' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button');
    await expect(getComputedStyle(button).touchAction).toBe('manipulation');
  },
};

export const FocusOutline: Story = {
  args: { children: 'Retry run' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button');

    await userEvent.tab();
    await expect(button).toHaveFocus();
    const style = getComputedStyle(button);
    await expect(style.outlineStyle).toBe('solid');
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
  },
};

// The label stays where it is at rest, on hover and while pressed. The edge is
// always 1px, and the error edge and the link underline grow without it.
export const StatesDoNotMoveText: Story = {
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-6">
      <Button variant="error">Remove access</Button>
      <Button variant="link">View run log</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const name of ['Remove access', 'View run log']) {
      const button = canvas.getByRole('button', { name });
      await pointerAway();
      const rest = labelBox(button);

      await pointerOver(button);
      await expect(labelBox(button), `${name} on hover`).toEqual(rest);

      const release = await holdPress(button);
      try {
        await expect(labelBox(button), `${name} pressed`).toEqual(rest);
      } finally {
        await release();
      }
      await pointerAway();
    }
  },
};

// Hover and press change nothing on a disabled or pending Button.
export const BlockedButtonsIgnorePointer: Story = {
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-6">
      <Button variant="error" disabled>
        Disabled
      </Button>
      <Button variant="error" loading>
        Pending
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const { cdp } = await import('vitest/browser');
    const wait = () => new Promise((resolve) => setTimeout(resolve, 200));
    const look = (button: HTMLElement) => {
      const style = getComputedStyle(button);
      return {
        background: style.backgroundColor,
        text: style.color,
        border: style.borderTopColor,
        shadow: style.boxShadow,
      };
    };

    for (const name of ['Disabled', 'Pending']) {
      const button = within(canvasElement).getByRole('button', { name });
      await pointerAway();
      const rest = look(button);

      await pointerOver(button);
      await wait();
      await expect(look(button), `${name} on hover`).toEqual(rest);

      const point = pointAt(button);
      const input = (type: 'mousePressed' | 'mouseReleased') =>
        cdp().send('Input.dispatchMouseEvent', {
          type,
          button: 'left',
          clickCount: 1,
          ...point,
        });
      await input('mousePressed');
      try {
        await wait();
        await expect(look(button), `${name} pressed`).toEqual(rest);
      } finally {
        await input('mouseReleased');
      }
      await pointerAway();
    }
  },
};

export const ErrorInsetEdges: Story = {
  args: { variant: 'error', children: 'Remove access' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button');

    await pointerAway();
    await waitFor(() => expect(shadowSpread(button)).toBe('0px'));

    await pointerOver(button);
    await waitFor(() => expect(shadowSpread(button)).toBe('1px'));

    const release = await holdPress(button);
    try {
      await waitFor(() => expect(shadowSpread(button)).toBe('2px'));
    } finally {
      await release();
    }
    await pointerAway();
  },
};

export const LinkUnderlines: Story = {
  args: { variant: 'link', children: 'View run log' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button');
    const thickness = () => getComputedStyle(button).textDecorationThickness;

    await pointerAway();
    await expect(getComputedStyle(button).textDecorationLine).toBe('underline');
    await expect(getComputedStyle(button).textUnderlineOffset).toBe('3px');
    await expect(getComputedStyle(button).fontWeight).toBe('400');
    await expect(getComputedStyle(button).paddingInlineStart).toBe('4px');
    await expect(thickness()).toBe('1px');

    await pointerOver(button);
    await waitFor(() => expect(thickness()).toBe('2px'));

    const release = await holdPress(button);
    try {
      await waitFor(() => expect(thickness()).toBe('3px'));
      await expect(getComputedStyle(button).textUnderlineOffset).toBe('3px');
    } finally {
      await release();
    }
    await pointerAway();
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
      <a href="https://example.com">View run log</a>
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link');

    await expect(link).toHaveAttribute('href', 'https://example.com');
    await expect(link).toHaveAttribute('data-slot', 'button');
    await expect(getComputedStyle(link).textDecorationLine).toBe('none');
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
    startIcon: <PlayIcon data-testid="start-icon" />,
    children: 'Start run',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Start run' });
    const startIcon = button.querySelector('[data-slot="button-start-icon"]');

    await expect(startIcon).toBeInTheDocument();
    await expect(startIcon).toHaveAttribute('aria-hidden', 'true');
    await expect(canvas.getByTestId('start-icon')).toBeInTheDocument();
    await expect(button).toHaveAccessibleName('Start run');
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

const sectionTitleClasses =
  'nx:mb-2 nx:[font:var(--nx-typography-font-label)] nx:[color:var(--nx-color-foreground)]';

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
        <h3 className={sectionTitleClasses}>Variants</h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          {variants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <h3 className={sectionTitleClasses}>Sizes</h3>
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
        <h3 className={sectionTitleClasses}>Icon slots</h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          <Button startIcon={<PlayIcon />}>Start icon</Button>
          <Button endIcon={<ArrowRightIcon />}>End icon</Button>
        </div>
      </div>
      <div>
        <h3 className={sectionTitleClasses}>Disabled</h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} disabled>
              {variant}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <h3 className={sectionTitleClasses}>Loading</h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} loading>
              {variant}
            </Button>
          ))}
        </div>
      </div>
    </div>
  ),
};

// ============================================
// EDGE CASES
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
        <Button loading={pending} onClick={save} startIcon={<CheckIcon />}>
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
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).toHaveAccessibleName('Save changes');
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toHaveFocus();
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

// A pending link Button stays in the tab order, as a pending native Button
// does, and its press does nothing.
export const PendingAsChildStaysFocusable: Story = {
  render: function PendingAsChildExample() {
    const [count, setCount] = React.useState(0);
    return (
      <>
        <Button asChild loading>
          <a
            href="#pending"
            onClick={() => setCount((value) => value + 1)}
            onKeyDown={() => setCount((value) => value + 1)}
          >
            Saving
          </a>
        </Button>
        <output aria-label="Activations">{count}</output>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link');
    await expect(link).toHaveAttribute('aria-disabled', 'true');
    await expect(link).not.toHaveAttribute('tabindex', '-1');
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await pressKeys('{Enter}');
    await userEvent.click(link);
    await expect(link).toHaveFocus();
    await expect(canvas.getByLabelText('Activations')).toHaveTextContent('0');
  },
};

export const ReducedMotionStopsPendingArc: Story = {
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
    const arc = button.querySelector(
      '[data-slot="button-loading-indicator"]'
    ) as Element;
    const label = button.querySelector(
      '[data-slot="button-loading-label"]'
    ) as Element;
    const wait = parseFloat(
      getComputedStyle(button).getPropertyValue('--nx-motion-duration-state')
    );
    // The turn stands still, so the arc is static. The wait runs.
    const arcStyle = getComputedStyle(arc);
    await expect(arcStyle.animationName).toBe('nx-fade-in, nx-arc');
    await expect(arcStyle.animationPlayState).toBe('running, paused');
    // The wait is not motion. It still runs for the state duration, so a fast
    // save never flashes the arc here either.
    const arcHold = animationNamed(arc, 'nx-fade-in');
    const labelHold = animationNamed(label, 'nx-fade-out');
    await expect(arcHold, 'the arc waits').toBeDefined();
    await expect(labelHold, 'the label waits').toBeDefined();
    for (const hold of [arcHold, labelHold] as Animation[]) {
      await expect(hold.playState).toBe('running');
      await expect(hold.effect?.getTiming().delay).toBe(wait);
      hold.pause();
      hold.currentTime = 0;
    }
    await expect(getComputedStyle(arc).opacity).toBe('0');
    await expect(getComputedStyle(label).opacity).toBe('1');
    for (const hold of [arcHold, labelHold] as Animation[]) hold.finish();
    await expect(getComputedStyle(arc).opacity).toBe('1');
    await expect(getComputedStyle(label).opacity).toBe('0');
  },
};
