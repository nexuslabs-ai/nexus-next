import * as React from 'react';

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';

import {
  afterFocusFixup,
  movePointerAway,
  realInput,
  scopeColor,
} from '../../.storybook/story-support.ts';
import { SystemScope } from '../../scope/scope.tsx';
import { Input } from '../input/input.tsx';

import { Button, type ButtonProps } from './button.tsx';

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

type Variant = NonNullable<ButtonProps['variant']>;

const variantLabels: Record<Variant, string> = {
  default: 'Default',
  secondary: 'Secondary',
  outline: 'Outline',
  ghost: 'Ghost',
  destructive: 'Destructive',
  error: 'Error',
  dashed: 'Dashed',
  link: 'Link',
};
const variants = Object.keys(variantLabels) as Variant[];

type State = 'rest' | 'hover' | 'pressed';
const stateIndex = { rest: 0, hover: 1, pressed: 2 } as const;
type Ladder = [rest: string, hover: string, pressed: string];

/** The recipe's Button table as color roles. `transparent` has no role. */
const recipePaint: Record<
  Variant,
  { fill: Ladder; text: Ladder; edge: string }
> = {
  default: {
    fill: [
      'primary-background',
      'primary-background-hover',
      'primary-background-active',
    ],
    text: ['primary-foreground', 'primary-foreground', 'primary-foreground'],
    edge: 'transparent',
  },
  secondary: {
    fill: ['secondary-background', 'background-hover', 'background-active'],
    text: ['foreground', 'foreground', 'foreground'],
    edge: 'border-default',
  },
  outline: {
    fill: ['transparent', 'background-hover', 'background-active'],
    text: ['foreground', 'foreground', 'foreground'],
    edge: 'control-border',
  },
  ghost: {
    fill: ['transparent', 'background-hover', 'background-active'],
    text: ['foreground', 'foreground', 'foreground'],
    edge: 'transparent',
  },
  destructive: {
    fill: [
      'error-background',
      'error-background-hover',
      'error-background-active',
    ],
    text: ['error-foreground', 'error-foreground', 'error-foreground'],
    edge: 'transparent',
  },
  error: {
    fill: ['error-subtle', 'error-subtle-hover', 'error-subtle-active'],
    text: [
      'error-subtle-foreground',
      'error-subtle-foreground',
      'error-subtle-foreground',
    ],
    edge: 'error-border',
  },
  dashed: {
    fill: ['transparent', 'background-hover', 'background-active'],
    text: ['foreground', 'foreground', 'foreground'],
    edge: 'control-border',
  },
  link: {
    fill: ['transparent', 'transparent', 'transparent'],
    text: [
      'primary-subtle-foreground',
      'primary-subtle-foreground-hover',
      'primary-subtle-foreground-active',
    ],
    edge: 'transparent',
  },
};

/** The painted button: what a state changes. */
function buttonLook(element: Element) {
  const style = getComputedStyle(element);
  return {
    fill: style.backgroundColor,
    text: style.color,
    edge: style.borderTopColor,
    edgeStyle: style.borderTopStyle,
  };
}

/** The look the recipe gives a variant in a state. */
function recipeLook(element: Element, variant: Variant, state: State) {
  const paint = recipePaint[variant];
  const step = stateIndex[state];
  return {
    fill: scopeColor(element, paint.fill[step]),
    text: scopeColor(element, paint.text[step]),
    edge: scopeColor(element, paint.edge),
    edgeStyle: variant === 'dashed' ? 'dashed' : 'solid',
  };
}

function boxOf(element: Element) {
  const { x, y, width, height } = element.getBoundingClientRect();
  return { x, y, width, height };
}

/** Reduce motion settles each state at once, so a play reads its final look. */
function settledScope(mode: 'light' | 'dark'): Decorator {
  return (Story) => (
    <SystemScope
      mode={mode}
      preferences={{ reduceMotion: true }}
      className="nx:p-6"
    >
      <Story />
    </SystemScope>
  );
}

/** Holds the real pointer down on the element and reads it while `:active`. */
async function whilePressed<T>(element: HTMLElement, read: () => T) {
  const pointer = await realInput();
  // `Promise.resolve` starts the click. Its mouseup comes after `delay`.
  const released = Promise.resolve(pointer.click(element, { delay: 300 }));
  await waitFor(() => expect(element.matches(':active')).toBe(true), {
    interval: 10,
  });
  const value = read();
  await released;
  return value;
}

/** A pending Button's label and arc, and their running motions. */
function pendingParts(button: Element) {
  const label = button.querySelector(
    '[data-slot="button-loading-label"]'
  ) as HTMLElement;
  const arc = button.querySelector(
    '[data-slot="button-loading-indicator"]'
  ) as HTMLElement;
  const motions = [...label.getAnimations(), ...arc.getAnimations()].map(
    (motion) => motion as CSSAnimation
  );
  return { label, arc, motions };
}

/** The 0ms steps that end the pending hold. */
const holdSteps = new Set(['nx-fade-in', 'nx-fade-out']);

/** Pauses the pending motions at `time` ms. Returns the label's and the arc's opacity. */
function pendingOpacitiesAt(button: Element, time: number) {
  const { label, arc, motions } = pendingParts(button);
  for (const motion of motions) {
    motion.pause();
    motion.currentTime = time;
  }
  return [getComputedStyle(label).opacity, getComputedStyle(arc).opacity];
}

/** Ends the pending hold at once, so the arc shows in place of the label. */
function skipPendingHold(button: Element) {
  for (const motion of pendingParts(button).motions) {
    if (holdSteps.has(motion.animationName)) motion.finish();
  }
}

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: `
Button triggers an action. Use a specific, visible label, such as Continue lesson.

- Use one decorative icon slot at most: \`startIcon\` or \`endIcon\`.
- A pending button shows a centered arc in place of its label and icons. Announce the result outside the button.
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
      options: variants,
      description: 'Visual style.',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon-sm', 'icon', 'icon-lg'],
      description: 'Minimum height, or a square icon-only size.',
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

// Storybook reads tags from the story file itself, so this list stays local.
// Stories with it run only in the test runner, which drives the real browser.
const testOnlyTags = ['!dev', '!autodocs'];

export const Default: Story = {
  tags: ['docs'],
  args: { children: 'Continue lesson' },
};

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'View syllabus' },
};

export const Outline: Story = {
  args: { variant: 'outline', children: 'Preview lesson' },
};

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Skip for now' },
};

export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Delete course' },
};

export const ErrorVariant: Story = {
  args: { variant: 'error', children: 'Retry upload' },
};

export const Dashed: Story = {
  args: { variant: 'dashed', children: 'Add lesson' },
};

export const Link: Story = {
  args: { variant: 'link', children: 'Read lesson notes' },
};

export const Small: Story = {
  args: { size: 'sm', children: 'Small' },
};

export const Large: Story = {
  args: { size: 'lg', children: 'Large' },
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

// The recipe's heights are minima: 40, 48 and 56px, with 14, 20 and 24px
// padding, label type in every size and 16, 20 and 20px icons 8px from the
// label. Icon-only sizes are square at the same minimum.
export const SizeGeometry: Story = {
  render: () => (
    <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
      <Button size="sm" startIcon={<StarIcon />}>
        Small
      </Button>
      <Button startIcon={<StarIcon />}>Medium</Button>
      <Button size="lg" startIcon={<StarIcon />}>
        Large
      </Button>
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
      { name: 'Small', height: 40, padding: '14px', icon: 16 },
      { name: 'Medium', height: 48, padding: '20px', icon: 20 },
      { name: 'Large', height: 56, padding: '24px', icon: 20 },
    ];
    for (const { name, height, padding, icon } of textSizes) {
      const button = canvas.getByRole('button', { name });
      const style = getComputedStyle(button);
      const glyph = button.querySelector('svg') as SVGElement;
      const label = button.querySelector(
        '[data-slot="button-label"]'
      ) as HTMLElement;
      await expect(button.getBoundingClientRect().height, name).toBe(height);
      await expect(style.paddingInlineStart, name).toBe(padding);
      await expect(style.paddingInlineEnd, name).toBe(padding);
      await expect(style.borderRadius, name).toBe('10px');
      await expect(style.fontSize, name).toBe('16px');
      await expect(style.lineHeight, name).toBe('24px');
      await expect(style.fontWeight, name).toBe('600');
      await expect(style.fontFamily, name).toMatch(/DM Sans/);
      await expect(boxOf(glyph), name).toMatchObject({
        width: icon,
        height: icon,
      });
      await expect(
        label.getBoundingClientRect().left -
          glyph.getBoundingClientRect().right,
        name
      ).toBe(8);
    }

    const iconSizes = [
      { name: 'Small star', side: 40, icon: 16 },
      { name: 'Star', side: 48, icon: 20 },
      { name: 'Large star', side: 56, icon: 20 },
    ];
    for (const { name, side, icon } of iconSizes) {
      const button = canvas.getByRole('button', { name });
      const glyph = button.querySelector('svg') as SVGElement;
      await expect(boxOf(button), name).toMatchObject({
        width: side,
        height: side,
      });
      await expect(boxOf(glyph), name).toMatchObject({
        width: icon,
        height: icon,
      });
    }
  },
};

// At 200% text the label line is 48px, so every size grows to 64px: the line
// plus 8px above and below. Icon-only sizes stay square.
export const GrowsWithTextSize: Story = {
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ uiFontSize: 32 }}>
        <Story />
      </SystemScope>
    ),
  ],
  render: () => (
    <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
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
    const buttons = within(canvasElement).getAllByRole('button');
    await expect(buttons).toHaveLength(6);
    for (const button of buttons) {
      const name = button.textContent || button.getAttribute('aria-label');
      await expect(getComputedStyle(button).fontSize, `${name}`).toBe('32px');
      await expect(button.getBoundingClientRect().height, `${name}`).toBe(64);
    }
    for (const button of buttons.slice(3)) {
      await expect(button.getBoundingClientRect().width).toBe(64);
    }
  },
};

export const LongLabelWraps: Story = {
  render: () => (
    <div className="nx:[width:200px]">
      <Button>Continue with the next lesson</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Continue with the next lesson',
    });
    const label = button.querySelector(
      '[data-slot="button-label"]'
    ) as HTMLElement;
    const lineHeight = parseFloat(getComputedStyle(label).lineHeight);

    await expect(button.getBoundingClientRect().width).toBeLessThanOrEqual(200);
    await expect(label.getBoundingClientRect().height / lineHeight).toBe(2);
    await expect(button.getBoundingClientRect().height).toBeGreaterThan(48);
    await expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth);
    await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth);
    await expect(button.scrollHeight).toBeLessThanOrEqual(button.clientHeight);
  },
};

// Every Button sets the label type except the link, which uses body type.
export const LinkUsesBodyType: Story = {
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-2">
      <Button>Continue lesson</Button>
      <Button variant="link">Lesson notes</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const label = getComputedStyle(
      canvas.getByRole('button', { name: 'Continue lesson' })
    );
    const link = getComputedStyle(
      canvas.getByRole('button', { name: 'Lesson notes' })
    );
    await expect(label.fontWeight).toBe('600');
    await expect(link.fontWeight).toBe('400');
    for (const style of [label, link]) {
      await expect(style.fontSize).toBe('16px');
      await expect(style.lineHeight).toBe('24px');
      await expect(style.fontFamily).toMatch(/DM Sans/);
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

function VariantRow() {
  return (
    <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-3">
      {variants.map((variant) => (
        <Button key={variant} variant={variant}>
          {variantLabels[variant]}
        </Button>
      ))}
    </div>
  );
}

async function playVariantStates({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) {
  const pointer = await realInput();
  const canvas = within(canvasElement);
  for (const variant of variants) {
    const button = canvas.getByRole('button', {
      name: variantLabels[variant],
    });
    await expect(buttonLook(button), `${variant} rest`).toEqual(
      recipeLook(button, variant, 'rest')
    );

    await pointer.hover(button);
    await expect(button.matches(':hover'), `${variant} hovered`).toBe(true);
    await expect(buttonLook(button), `${variant} hover`).toEqual(
      recipeLook(button, variant, 'hover')
    );

    const pressed = await whilePressed(button, () => buttonLook(button));
    await expect(pressed, `${variant} pressed`).toEqual(
      recipeLook(button, variant, 'pressed')
    );
  }
  await movePointerAway();
}

// Each variant's fill, text and edge at rest, under the real pointer and held
// down, against the recipe's roles.
export const VariantStates: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope('light')],
  render: () => <VariantRow />,
  play: playVariantStates,
};

export const VariantStatesDark: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope('dark')],
  render: () => <VariantRow />,
  play: playVariantStates,
};

// The error edge grows inside the 1px border: a 1px inset on hover and 2px held,
// so the edge reads 2px and 3px. Neither the box nor the label moves.
export const ErrorEdgeGrows: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope('light')],
  render: () => <Button variant="error">Retry upload</Button>,
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    const button = within(canvasElement).getByRole('button', {
      name: 'Retry upload',
    });
    const label = button.querySelector(
      '[data-slot="button-label"]'
    ) as HTMLElement;
    const edge = scopeColor(button, 'error-border');
    const geometry = () => ({ button: boxOf(button), label: boxOf(label) });
    const rest = geometry();

    await expect(getComputedStyle(button).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(button).boxShadow).toBe('none');

    await pointer.hover(button);
    await expect(getComputedStyle(button).boxShadow).toBe(
      `${edge} 0px 0px 0px 1px inset`
    );
    await expect(geometry()).toEqual(rest);

    const pressed = await whilePressed(button, () => ({
      shadow: getComputedStyle(button).boxShadow,
      geometry: geometry(),
    }));
    await expect(pressed).toEqual({
      shadow: `${edge} 0px 0px 0px 2px inset`,
      geometry: rest,
    });
    await movePointerAway();
  },
};

export const LinkUnderlineGrows: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope('light')],
  render: () => <Button variant="link">Read lesson notes</Button>,
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    const button = within(canvasElement).getByRole('button', {
      name: 'Read lesson notes',
    });
    const underline = () => {
      const style = getComputedStyle(button);
      return {
        line: style.textDecorationLine,
        thickness: style.textDecorationThickness,
        offset: style.textUnderlineOffset,
      };
    };

    await expect(underline()).toEqual({
      line: 'underline',
      thickness: '1px',
      offset: '3px',
    });
    await pointer.hover(button);
    await expect(underline()).toEqual({
      line: 'underline',
      thickness: '2px',
      offset: '3px',
    });
    await expect(await whilePressed(button, underline)).toEqual({
      line: 'underline',
      thickness: '3px',
      offset: '3px',
    });
    await movePointerAway();
  },
};

// Disabled and pending override the variant: well fill, muted text and line
// edge, at full opacity.
export const DisabledAndPendingMatch: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-3">
      <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
        {variants.map((variant) => (
          <Button key={variant} variant={variant} disabled>
            {`${variantLabels[variant]} disabled`}
          </Button>
        ))}
      </div>
      <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
        {variants.map((variant) => (
          <Button key={variant} variant={variant} loading>
            {`${variantLabels[variant]} pending`}
          </Button>
        ))}
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole('button');
    await expect(buttons).toHaveLength(variants.length * 2);
    for (const button of buttons) {
      const name = button.textContent;
      const look = buttonLook(button);
      await expect(
        { fill: look.fill, text: look.text, edge: look.edge },
        `${name}`
      ).toEqual({
        fill: scopeColor(button, 'disabled'),
        text: scopeColor(button, 'disabled-foreground'),
        edge: scopeColor(button, 'border-default'),
      });
      await expect(getComputedStyle(button).opacity, `${name}`).toBe('1');
    }
  },
};

export const DisabledIgnoresHover: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  decorators: [settledScope('light')],
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-2">
      <Button disabled>Disabled</Button>
      <Button loading>Pending</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const pointer = await realInput();
    const buttons = within(canvasElement).getAllByRole('button');
    await expect(buttons).toHaveLength(2);
    for (const button of buttons) {
      const rest = buttonLook(button);
      await pointer.hover(button);
      await expect(button.matches(':hover')).toBe(true);
      await expect(buttonLook(button), `${button.textContent}`).toEqual(rest);
    }
    await movePointerAway();
  },
};

// The 2px outline sits 2px outside the button, and no shadow stands in for it.
export const FocusOutline: Story = {
  tags: testOnlyTags,
  args: { children: 'Continue lesson' },
  play: async ({ canvasElement }) => {
    const keyboard = await realInput();
    const button = within(canvasElement).getByRole('button', {
      name: 'Continue lesson',
    });
    await keyboard.tab();
    await expect(button).toHaveFocus();
    await expect(button.matches(':focus-visible')).toBe(true);

    const style = getComputedStyle(button);
    await expect(style.outlineStyle).toBe('solid');
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
    await expect(style.outlineColor).toBe(scopeColor(button, 'focus-default'));
    await expect(style.boxShadow).toBe('none');
  },
};

// The small icon button is 40px, and its hit area reaches 44px: 2px each side.
export const IconSmallHitArea: Story = {
  render: () => (
    <Button size="icon-sm" aria-label="Bookmark lesson">
      <StarIcon />
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Bookmark lesson',
    });
    const box = button.getBoundingClientRect();
    const centerX = box.left + box.width / 2;
    const centerY = box.top + box.height / 2;
    const hits = (x: number, y: number) =>
      document.elementFromPoint(x, y)?.closest('button') === button;

    await expect([box.width, box.height]).toEqual([40, 40]);
    await expect(hits(box.left - 1, centerY)).toBe(true);
    await expect(hits(box.right + 1, centerY)).toBe(true);
    await expect(hits(centerX, box.top - 1)).toBe(true);
    await expect(hits(centerX, box.bottom + 1)).toBe(true);
    await expect(hits(box.left - 3, centerY)).toBe(false);
    await expect(hits(box.right + 3, centerY)).toBe(false);
  },
};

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

    // A pending button is busy and blocked, not natively disabled.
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

// A caller's aria-busy gives the pending look, so it blocks the Button as
// `loading` does: a click, Enter and Space do nothing, and it reads disabled.
export const CallerBusyBlocks: Story = {
  args: {
    'aria-busy': true,
    children: 'Checking goal',
  },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Checking goal',
    });
    await userEvent.click(button);
    button.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(button).not.toBeDisabled();
  },
};

// A pending button keeps its width and height. Its content stays in place at
// opacity 0, and a 16px arc turns at its center.
export const PendingKeepsWidth: Story = {
  render: () => (
    <div className="nx:flex nx:items-center nx:gap-2">
      <Button startIcon={<RocketIcon />}>Save goal</Button>
      <Button startIcon={<RocketIcon />} loading>
        Save goal
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [rest, pending] = within(canvasElement).getAllByRole('button', {
      name: 'Save goal',
    }) as [HTMLElement, HTMLElement];
    skipPendingHold(pending);
    const arc = pending.querySelector(
      '[data-slot="button-loading-indicator"]'
    ) as HTMLElement;
    const content = pending.querySelector(
      '[data-slot="button-loading-label"]'
    ) as HTMLElement;
    const arcBox = arc.getBoundingClientRect();
    const buttonBox = pending.getBoundingClientRect();

    await expect(boxOf(pending)).toMatchObject({
      width: rest.getBoundingClientRect().width,
      height: rest.getBoundingClientRect().height,
    });
    await expect(getComputedStyle(content).opacity).toBe('0');
    await expect([arcBox.width, arcBox.height]).toEqual([16, 16]);
    await expect(
      Math.abs(
        arcBox.left + arcBox.width / 2 - (buttonBox.left + buttonBox.width / 2)
      )
    ).toBeLessThanOrEqual(0.5);
    await expect(
      Math.abs(
        arcBox.top + arcBox.height / 2 - (buttonBox.top + buttonBox.height / 2)
      )
    ).toBeLessThanOrEqual(0.5);
    await expect(getComputedStyle(arc).opacity).toBe('1');
    const spin = pendingParts(pending).motions.find(
      (motion) => motion.animationName === 'nx-arc-spin'
    );
    await expect(spin?.playState).toBe('running');
  },
};

/**
 * Runs `check` with forced colors emulated through the test browser's
 * DevTools session, then turns the emulation off.
 */
async function withForcedColors(check: () => Promise<void>) {
  const { cdp } = await import('vitest/browser');
  const emulate = (value: string) =>
    cdp().send('Emulation.setEmulatedMedia', {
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

// The arc is a whole 2px ring in the label color, and a mask cuts its quarter
// gap. Forced colors repaint every border side in one color, so a gap drawn as
// a transparent side would close into a full ring. A masked gap stays open.
export const PendingArcGapIsMasked: Story = {
  tags: testOnlyTags,
  render: () => <Button loading>Save goal</Button>,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save goal',
    });
    skipPendingHold(button);
    const { arc } = pendingParts(button);
    async function expectMaskedRing(ink: string) {
      const style = getComputedStyle(arc);
      await expect([
        style.borderTopColor,
        style.borderRightColor,
        style.borderBottomColor,
        style.borderLeftColor,
      ]).toEqual([ink, ink, ink, ink]);
      await expect(style.borderTopWidth).toBe('2px');
      await expect(style.maskImage).toMatch(/^conic-gradient\(/);
    }
    await expectMaskedRing(getComputedStyle(button).color);
    await withForcedColors(async () => {
      await expectMaskedRing(getComputedStyle(arc).borderTopColor);
      await expect(getComputedStyle(arc).borderTopColor).not.toBe(
        'rgba(0, 0, 0, 0)'
      );
    });
  },
};

// Pending holds the label for the first 160ms, the state duration, and only
// then shows the arc, so a fast answer never flashes it. The disabled look
// applies at once. The motions are paused and stepped, never waited for.
export const PendingHoldsLabelFirst: Story = {
  args: { loading: true, children: 'Save goal' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save goal',
    });
    const { motions } = pendingParts(button);
    await expect(motions.map((motion) => motion.animationName).sort()).toEqual([
      'nx-arc-spin',
      'nx-fade-in',
      'nx-fade-out',
    ]);
    await expect(
      pendingOpacitiesAt(button, 100),
      'label, arc at 100ms'
    ).toEqual(['1', '0']);
    await expect(button).toHaveAttribute('aria-disabled', 'true');
    await expect(getComputedStyle(button).backgroundColor).toBe(
      scopeColor(button, 'disabled')
    );
    await expect(
      pendingOpacitiesAt(button, 200),
      'label, arc at 200ms'
    ).toEqual(['0', '1']);
  },
};

// The button stays named while pending. A status beside it says what happens.
export const PendingWithStatus: Story = {
  render: function PendingWithStatusExample() {
    const [pending, setPending] = React.useState(false);
    return (
      <div className="nx:flex nx:items-center nx:gap-3">
        <Button loading={pending} onClick={() => setPending(true)}>
          Save goal
        </Button>
        <p role="status" className="nx:m-0">
          {pending ? 'Saving your goal' : ''}
        </p>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Save goal' });
    await expect(canvas.getByRole('status')).toHaveTextContent('');
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await expect(button).toHaveAccessibleName('Save goal');
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saving your goal'
    );
  },
};

export const ReducedMotionStopsArc: Story = {
  args: { loading: true, children: 'Save goal' },
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ reduceMotion: true }}>
        <Story />
      </SystemScope>
    ),
  ],
  // The turn stops. The hold is a flash guard, not motion, so it stays: the
  // arc is hidden at 100ms and shows, still, at 200ms.
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save goal',
    });
    await expect(button).toHaveAttribute('aria-busy', 'true');
    const { arc, motions } = pendingParts(button);
    const style = getComputedStyle(arc);
    await expect(style.animationName).toBe('nx-arc-spin, nx-fade-in');
    await expect(style.animationPlayState).toBe('paused, running');
    // The turn lasts 0ms here and fills nothing, so it is not listed. The
    // hold's two steps fill both ways, so they are listed even once finished.
    await expect(motions.map((motion) => motion.animationName)).toEqual([
      'nx-fade-out',
      'nx-fade-in',
    ]);
    // Left to run, the step ends on its own and the static arc shows.
    await Promise.all(motions.map(({ finished }) => finished));
    await expect(style.opacity).toBe('1');
    await expect(
      pendingOpacitiesAt(button, 100),
      'label, arc at 100ms'
    ).toEqual(['1', '0']);
    await expect(
      pendingOpacitiesAt(button, 200),
      'label, arc at 200ms'
    ).toEqual(['0', '1']);
    await expect(style.rotate).toBe('none');
  },
};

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

/** Each keydown a key handler saw: whether it repeated, and was default-prevented. */
const keydownsSeen = (handler: ReturnType<typeof fn>) =>
  handler.mock.calls.map(([event]) => {
    const { repeat, defaultPrevented } = (event as React.KeyboardEvent)
      .nativeEvent;
    return { repeat, defaultPrevented };
  });

// A held Enter repeats its keydown. Only the first press activates, so a
// held key cannot open something and then act on whatever takes focus. Each
// repeat is default-prevented and still reaches the caller's capture and
// bubble key handlers, which can check `repeat` or `defaultPrevented`.
export const HeldEnterActivatesOnce: Story = {
  tags: testOnlyTags,
  args: {
    children: 'Open lesson',
    onKeyDownCapture: fn(),
    onKeyDown: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const keyboard = await realInput();
    const button = within(canvasElement).getByRole('button', {
      name: 'Open lesson',
    });
    button.focus();
    await keyboard.keyboard('{Enter>3/}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    const held = [
      { repeat: false, defaultPrevented: false },
      { repeat: true, defaultPrevented: true },
      { repeat: true, defaultPrevented: true },
    ];
    await expect(
      keydownsSeen(args.onKeyDownCapture as ReturnType<typeof fn>),
      'capture handler'
    ).toEqual(held);
    await expect(
      keydownsSeen(args.onKeyDown as ReturnType<typeof fn>),
      'bubble handler'
    ).toEqual(held);

    // A new press activates again.
    await keyboard.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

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

// A tap acts at once: the Button skips the browser's double-tap zoom, so the
// browser waits for no second tap.
export const TapSkipsDoubleTapZoom: Story = {
  args: { children: 'Save goal' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Save goal',
    });
    await expect(getComputedStyle(button).touchAction).toBe('manipulation');
  },
};

/** A scope whose mode its own Button switches, with a field beside it. */
function ModeSwitch() {
  const [mode, setMode] = React.useState<'light' | 'dark'>('light');
  const switchMode = () =>
    setMode((current) => (current === 'dark' ? 'light' : 'dark'));
  return (
    <SystemScope mode={mode} className="nx:[padding:24px]">
      <Button variant="secondary" onClick={switchMode}>
        Switch mode
      </Button>
      <Input aria-label="Learning goal" defaultValue="Shade three shadows" />
    </SystemScope>
  );
}

/** The CSS transitions running on each element. */
const transitionsOn = (elements: Element[]) =>
  elements.flatMap((element) =>
    element
      .getAnimations()
      .filter((animation) => animation instanceof CSSTransition)
  );

/**
 * A mode switch recolors every control at once, with the page around it. The
 * state transitions are off for the switch, so no fill tweens behind the
 * page, and they come back for the next state change.
 */
export const ModeSwitchRecolorsAtOnce: Story = {
  parameters: { systemScope: false },
  render: () => <ModeSwitch />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Switch mode' });
    const field = canvas.getByRole('textbox', { name: 'Learning goal' });
    const scope = canvasElement.querySelector('[data-nx-scope]') as Element;
    button.focus();
    for (const mode of ['dark', 'light']) {
      await userEvent.keyboard('{Enter}');
      await expect(scope.classList.contains('dark'), mode).toBe(
        mode === 'dark'
      );
      await expect(transitionsOn([button, field]), mode).toEqual([]);
      await waitFor(() =>
        expect(getComputedStyle(button).transitionDuration).toBe('0.16s')
      );
      await expect(getComputedStyle(field).transitionDuration).toBe('0.16s');
    }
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

// A Button rendered as a link draws no browser underline unless it is the
// link variant.
export const AsLink: Story = {
  render: (args) => (
    <div className="nx:flex nx:items-center nx:gap-2">
      <Button {...args} asChild>
        <a href="https://example.com">Visit Website</a>
      </Button>
      <Button {...args} variant="link" asChild>
        <a href="https://example.com/notes">Lesson notes</a>
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByRole('link', { name: 'Visit Website' });
    const notes = canvas.getByRole('link', { name: 'Lesson notes' });

    await expect(link).toHaveAttribute('href', 'https://example.com');
    await expect(link).toHaveAttribute('data-slot', 'button');
    await expect(getComputedStyle(link).textDecorationLine).toBe('none');
    await expect(getComputedStyle(notes).textDecorationLine).toBe('underline');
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

const headingClasses =
  'nx:m-0 nx:mb-2 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)]';

export const AllVariants: Story = {
  tags: ['docs'],
  parameters: {
    docs: {
      description: {
        story:
          'Compare every variant, size, icon slot, disabled and pending state.',
      },
    },
  },
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-6">
      <div>
        <h3 className={headingClasses}>Variants</h3>
        <VariantRow />
      </div>
      <div>
        <h3 className={headingClasses}>Sizes</h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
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
        <h3 className={headingClasses}>Icon slots</h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          <Button startIcon={<RocketIcon />}>Start icon</Button>
          <Button endIcon={<ArrowRightIcon />}>End icon</Button>
        </div>
      </div>
      <div>
        <h3 className={headingClasses}>Disabled</h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} disabled>
              {variantLabels[variant]}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <h3 className={headingClasses}>Pending</h3>
        <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-2">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} loading>
              {variantLabels[variant]}
            </Button>
          ))}
        </div>
      </div>
    </div>
  ),
};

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

const submitGoal = fn();

function handleGoalSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  submitGoal(event.currentTarget.getAttribute('aria-label'));
}

// Enter in a field clicks its form's submit button. A pending Button is not
// natively disabled, so it gets that click, and its capture guard cancels it.
// The idle form shows that Enter submits here.
export const PendingBlocksImplicitSubmit: Story = {
  tags: testOnlyTags,
  beforeEach: () => {
    submitGoal.mockClear();
  },
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-2">
      <form aria-label="Idle goal" onSubmit={handleGoalSubmit}>
        <input aria-label="Idle minutes" defaultValue="20" />
        <Button type="submit">Save goal</Button>
      </form>
      <form aria-label="Pending goal" onSubmit={handleGoalSubmit}>
        <input aria-label="Pending minutes" defaultValue="20" />
        <Button type="submit" loading>
          Save goal
        </Button>
      </form>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const keyboard = await realInput();
    const canvas = within(canvasElement);
    canvas.getByRole('textbox', { name: 'Idle minutes' }).focus();
    await keyboard.keyboard('{Enter}');
    canvas.getByRole('textbox', { name: 'Pending minutes' }).focus();
    await keyboard.keyboard('{Enter}');
    await expect(submitGoal.mock.calls).toEqual([['Idle goal']]);
  },
};

// The pointer cursor preference reaches every Button that can act. A pending
// or aria-busy Button keeps the progress cursor, and a disabled or
// aria-disabled one, link Buttons included, keeps not-allowed.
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
    <div className="nx:flex nx:flex-wrap nx:gap-2">
      <Button>Save goal</Button>
      <Button loading>Saving goal</Button>
      <Button disabled>Unavailable</Button>
      <Button aria-disabled="true">Locked lesson</Button>
      <Button aria-busy="true">Checking goal</Button>
      <Button asChild variant="link">
        <a href="#notes">Lesson notes</a>
      </Button>
      <Button asChild variant="link" disabled>
        <a href="#archive">Archived notes</a>
      </Button>
      <Button asChild variant="link" aria-busy="true">
        <a href="#sync">Syncing notes</a>
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cursorOf = (role: 'button' | 'link', name: string) =>
      getComputedStyle(canvas.getByRole(role, { name })).cursor;
    await expect(cursorOf('button', 'Save goal')).toBe('pointer');
    await expect(cursorOf('button', 'Saving goal')).toBe('progress');
    await expect(cursorOf('button', 'Unavailable')).toBe('not-allowed');
    await expect(cursorOf('button', 'Locked lesson')).toBe('not-allowed');
    await expect(cursorOf('button', 'Checking goal')).toBe('progress');
    await expect(cursorOf('link', 'Lesson notes')).toBe('pointer');
    await expect(cursorOf('link', 'Archived notes')).toBe('not-allowed');
    await expect(cursorOf('link', 'Syncing notes')).toBe('progress');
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
