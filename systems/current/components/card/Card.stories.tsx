import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { SystemScope } from '../../scope/scope.tsx';
import { Button } from '../button/button.tsx';
import { Input } from '../input/input.tsx';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMeta,
  CardRow,
  CardTitle,
} from './card.tsx';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Card groups related content. It is static unless you give it interactive semantics. Compose a 16:9 media element in `CardContent padding="none"` above the body.',
      },
    },
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

const caption =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)]';
const figure =
  'nx:m-0 nx:text-[length:24px] nx:[color:var(--nx-color-foreground)]';

/** A color role from the element's scope, as the browser computes it. */
function scopeColor(element: Element, role: string) {
  const scope = element.closest('[data-nx-scope]') as HTMLElement;
  const value = getComputedStyle(scope)
    .getPropertyValue(`--nx-color-${role}`)
    .trim();
  if (!value) throw new Error(`--nx-color-${role} is not set`);
  const probe = document.createElement('span');
  probe.style.color = value;
  scope.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

const box = (element: Element) => element.getBoundingClientRect();

/** Each line of `element`'s text as a box, from the first line down. */
function textLines(element: Element) {
  const range = document.createRange();
  range.selectNodeContents(element);
  const lines: DOMRect[] = [];
  for (const rect of range.getClientRects()) {
    if (rect.width === 0) continue;
    const middle = rect.top + rect.height / 2;
    const line = lines.find(
      ({ top, bottom }) => top <= middle && middle <= bottom
    );
    if (!line) {
      lines.push(DOMRect.fromRect(rect));
      continue;
    }
    const left = Math.min(line.left, rect.left);
    line.width = Math.max(line.right, rect.right) - left;
    line.x = left;
  }
  return lines.sort((a, b) => a.top - b.top);
}

/** Checks a wrapped title is balanced: its shortest line is at least 60% of its longest. */
async function expectBalanced(title: Element) {
  const widths = textLines(title).map((line) => line.width);
  await expect(widths.length, 'title lines').toBeGreaterThanOrEqual(2);
  await expect(
    Math.min(...widths) / Math.max(...widths),
    `line widths ${widths.map(Math.round).join(', ')}px`
  ).toBeGreaterThanOrEqual(0.6);
}

/** Checks `control` is centered on the first line of `title`, within 1px. */
async function expectOnFirstLine(control: Element, title: Element) {
  const [first] = textLines(title);
  if (!first) throw new Error('The title has no text');
  const line = first.top + first.height / 2;
  const middle = box(control).top + box(control).height / 2;
  await expect(
    Math.abs(middle - line),
    `control center ${middle.toFixed(1)}px, first line ${line.toFixed(1)}px`
  ).toBeLessThanOrEqual(1);
}

const PencilIcon = (props: React.ComponentProps<'svg'>) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" {...props}>
    <path d="M2.5 13.5l.6-3L10.5 3l2.5 2.5-7.4 7.4z" />
  </svg>
);

function EditButton() {
  return (
    <Button variant="ghost" size="icon-sm" aria-label="Edit">
      <PencilIcon aria-hidden="true" />
    </Button>
  );
}

export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>Card description goes here.</CardDescription>
        <p className="nx:m-0">Card content goes here.</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Cancel</Button>
        <Button>Submit</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvasElement.querySelector('[data-slot="card"]');
    await expect(card).toHaveAttribute('data-variant', 'frame');
    await expect(
      canvas.getByRole('heading', { level: 3, name: 'Card title' })
    ).toBeInTheDocument();
    await expect(
      canvas.getByText('Card description goes here.')
    ).toHaveAttribute('data-slot', 'card-description');
    await expect(canvas.getAllByRole('button')).toHaveLength(2);
  },
};

export const TitleAsHeading: Story = {
  render: () => (
    <section aria-labelledby="card-section-heading">
      <Card className="nx:w-[350px]">
        <CardHeader>
          <CardTitle asChild>
            <h2 id="card-section-heading">Course overview</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Use a section-level heading when the card sits directly below a page
            heading.
          </CardDescription>
          <p className="nx:m-0">
            Course progress belongs to this section of the page outline.
          </p>
        </CardContent>
      </Card>
    </section>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', {
      level: 2,
      name: 'Course overview',
    });
    await expect(heading).toHaveAttribute('data-slot', 'card-title');
    await expect(canvas.queryByRole('heading', { level: 3 })).toBeNull();
  },
};

export const WithAction: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[560px]">
      <CardHeader>
        <CardTitle>Card with Action</CardTitle>
        <CardAction>
          <EditButton />
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">Content with an action button in the header.</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('[data-slot="card"]') as Element;
    const action = canvasElement.querySelector('[data-slot="card-action"]');
    await expect(action).toBeInTheDocument();
    const edit = within(action as HTMLElement).getByRole('button', {
      name: 'Edit',
    });
    // The pull puts the glyph, not the button, on the card's 20px text inset.
    const glyph = box(edit.querySelector('svg') as SVGElement);
    const innerEnd = box(card).right - card.clientLeft;
    await expect(innerEnd - glyph.right).toBe(20);
  },
};

export const WithFooter: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Card with footer</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">The footer is useful for action buttons.</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Cancel</Button>
        <Button>Save changes</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector('[data-slot="card-footer"]');
    await expect(footer).toBeInTheDocument();
    await expect(
      within(footer as HTMLElement).getAllByRole('button')
    ).toHaveLength(2);
  },
};

export const ContentOnly: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[350px]">
      <CardContent>
        <p className="nx:m-0">A card with only content, no header or footer.</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="card-content"]')
    ).toBeInTheDocument();
    await expect(
      canvasElement.querySelector('[data-slot="card-header"]')
    ).toBeNull();
    await expect(
      canvasElement.querySelector('[data-slot="card-footer"]')
    ).toBeNull();
  },
};

export const HeaderOnly: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Header-only card</CardTitle>
      </CardHeader>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Header-only card' })
    ).toBeInTheDocument();
    await expect(
      canvasElement.querySelector('[data-slot="card-content"]')
    ).toBeNull();
  },
};

export const LongContent: Story = {
  render: () => (
    <Card className="nx:w-[400px]">
      <CardHeader>
        <CardTitle>Article title</CardTitle>
        <CardMeta>Jan 23, 2026</CardMeta>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris.
        </p>
        <p className="nx:m-0">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">Read more</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const content = canvasElement.querySelector('[data-slot="card-content"]');
    await expect(content?.querySelectorAll('p')).toHaveLength(2);
    await expect(
      within(canvasElement).getByRole('button', { name: 'Read more' })
    ).toBeInTheDocument();
  },
};

export const MediaCard: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardContent padding="none">
        <div
          aria-hidden="true"
          data-testid="media"
          className="nx:[aspect-ratio:var(--nx-media-ratio)] nx:[background:var(--nx-color-secondary-background)]"
        />
      </CardContent>
      <CardHeader>
        <CardTitle>Course snapshot</CardTitle>
        <CardMeta>12 minutes ago</CardMeta>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">
          You finished three lessons this week, one more than last week.
        </p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('media')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
    await expect(
      canvas.getByRole('heading', { name: 'Course snapshot' })
    ).toBeInTheDocument();
  },
};

export const LoginCard: Story = {
  tags: ['docs'],
  render: function LoginCardStory() {
    const emailId = React.useId();
    const passwordId = React.useId();

    return (
      <form
        className="nx:w-full nx:max-w-sm"
        onSubmit={(event) => event.preventDefault()}
      >
        <Card>
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
          </CardHeader>
          <CardContent className="nx:grid">
            <CardDescription>
              Enter your email and password to continue.
            </CardDescription>
            <div className="nx:grid nx:gap-1.5">
              <label htmlFor={emailId}>Email</label>
              <Input
                id={emailId}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="nx:grid nx:gap-1.5">
              <label htmlFor={passwordId}>Password</label>
              <Input
                id={passwordId}
                type="password"
                autoComplete="current-password"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="nx:w-full">
              Sign in
            </Button>
          </CardFooter>
        </Card>
      </form>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText('Email')).toHaveAttribute(
      'type',
      'email'
    );
    await expect(canvas.getByLabelText('Password')).toBeRequired();
    await expect(
      canvas.getByRole('button', { name: 'Sign in' })
    ).toHaveAttribute('type', 'submit');
  },
};

export const FooterWithMeta: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Plan usage</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          One plan covers every course in the library.
        </CardDescription>
        <div className="nx:flex nx:items-baseline nx:gap-2">
          <span className={figure}>$49</span>
          <span className={caption}>per month</span>
        </div>
      </CardContent>
      <CardFooter>
        <CardMeta>Renews Jan 23</CardMeta>
        <Button variant="secondary">Compare</Button>
        <Button>Upgrade</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-footer"]'
    ) as HTMLElement;
    const meta = within(footer).getByText('Renews Jan 23');
    const buttons = within(footer).getAllByRole('button');
    await expect(meta.getBoundingClientRect().right).toBeLessThanOrEqual(
      (buttons[0] as HTMLElement).getBoundingClientRect().left
    );
    await expect(getComputedStyle(meta).marginInlineEnd).not.toBe('0px');
  },
};

export const StatsCard: Story = {
  render: () => (
    <Card className="nx:w-[200px]">
      <CardContent>
        <CardDescription>Lessons finished</CardDescription>
        <p className={figure}>12</p>
        <p className={caption}>3 more than last week</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Lessons finished')).toHaveAttribute(
      'data-slot',
      'card-description'
    );
    await expect(canvas.getByText('12')).toBeVisible();
  },
};

function LongTitleCard() {
  return (
    <Card className="nx:w-[560px]">
      <CardHeader>
        <CardTitle>
          Quarterly revenue operations review with customer expansion notes and
          renewal forecasts for every region
        </CardTitle>
        <CardAction>
          <EditButton />
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">Long names wrap; actions remain available.</p>
      </CardContent>
    </Card>
  );
}

/**
 * A long title wraps and balances its lines. The action stays beside it,
 * centered on its first line, at 100% and at 200% text.
 */
export const LongTitleWithAction: Story = {
  render: () => (
    <div className="nx:grid nx:gap-4">
      <LongTitleCard />
      <SystemScope mode="light" preferences={{ uiFontSize: 32 }}>
        <LongTitleCard />
      </SystemScope>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const titles = [
      ...canvasElement.querySelectorAll<HTMLElement>(
        '[data-slot="card-title"]'
      ),
    ];
    const actions = [
      ...canvasElement.querySelectorAll<HTMLElement>(
        '[data-slot="card-action"]'
      ),
    ];
    await expect(titles).toHaveLength(2);
    await expect(actions).toHaveLength(2);
    const [title, action] = [titles[0]!, actions[0]!];
    await expect(box(title).right).toBeLessThanOrEqual(box(action).left + 0.5);
    await expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth);
    await expect(box(title).height).toBeGreaterThan(26);
    await expect(getComputedStyle(title).textOverflow).toBe('clip');
    await expect(title).toHaveAccessibleName(/^Quarterly revenue operations/);
    await expectBalanced(title);
    for (const [index, text] of ['100%', '200%'].entries()) {
      const edit = within(actions[index]!).getByRole('button', {
        name: 'Edit',
      });
      await expect(textLines(titles[index]!).length, text).toBeGreaterThan(1);
      await expectOnFirstLine(edit, titles[index]!);
    }
  },
};

export const WithDataAttributes: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Data attributes test</CardTitle>
        <CardAction>
          <EditButton />
        </CardAction>
      </CardHeader>
      <CardContent>
        <CardDescription>Testing data-slot attributes.</CardDescription>
        <p className="nx:m-0">Content area.</p>
      </CardContent>
      <CardFooter>
        <Button>Action</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const slots = [
      'card',
      'card-header',
      'card-title',
      'card-description',
      'card-action',
      'card-content',
      'card-footer',
    ];
    for (const slot of slots) {
      await expect(
        canvasElement.querySelector(`[data-slot="${slot}"]`)
      ).toBeInTheDocument();
    }
    await expect(
      canvasElement.querySelector('[data-slot="card"]')
    ).toHaveAttribute('data-variant', 'frame');
    await expect(
      canvasElement.querySelector('[data-slot="card-content"]')
    ).toHaveAttribute('data-padding', 'default');
    await expect(
      canvas.getByRole('heading', { level: 3, name: 'Data attributes test' })
    ).toHaveAttribute('data-slot', 'card-title');
  },
};

export const Variants: Story = {
  render: () => (
    <div className="nx:flex nx:gap-4">
      <Card variant="frame" className="nx:w-[220px]" data-testid="frame">
        <CardHeader>
          <CardTitle>Frame</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>Page fill.</CardDescription>
        </CardContent>
      </Card>
      <Card variant="panel" className="nx:w-[220px]" data-testid="panel">
        <CardHeader>
          <CardTitle>Panel</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>Panel fill.</CardDescription>
        </CardContent>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const frame = canvas.getByTestId('frame');
    const panel = canvas.getByTestId('panel');
    await expect(frame).toHaveAttribute('data-variant', 'frame');
    await expect(panel).toHaveAttribute('data-variant', 'panel');
    const fills = { frame: 'container', panel: 'muted' } as const;
    for (const [name, card] of [
      ['frame', frame],
      ['panel', panel],
    ] as const) {
      const style = getComputedStyle(card);
      await expect(style.backgroundColor, name).toBe(
        scopeColor(card, `${fills[name]}`)
      );
      await expect(style.borderTopWidth, name).toBe('1px');
      await expect(style.borderTopStyle, name).toBe('solid');
      await expect(style.borderTopColor, name).toBe(
        scopeColor(card, 'border-default')
      );
      await expect(style.borderTopLeftRadius, name).toBe('14px');
      await expect(style.borderBottomRightRadius, name).toBe('14px');
      await expect(style.boxShadow, name).toBe('none');
      await expect(style.containerType, name).toBe('inline-size');
    }
    await expect(getComputedStyle(frame).backgroundColor).not.toBe(
      getComputedStyle(panel).backgroundColor
    );
  },
};

export const FrameGeometry: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Recent lessons</CardTitle>
        <CardMeta>12 lessons</CardMeta>
        <CardAction>
          <EditButton />
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">Body</p>
        <p className="nx:m-0">Second line</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Cancel</Button>
        <Button>Run</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const card = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card"]'
    ) as HTMLElement;
    const cardBox = box(card);

    const header = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-header"]'
    ) as HTMLElement;
    const headerStyle = getComputedStyle(header);
    // The header's block margin and inline padding are the card's padding.
    await expect(box(header).left - cardBox.left).toBe(1);
    await expect(box(header).right).toBe(cardBox.right - 1);
    await expect(box(header).top - cardBox.top).toBe(21);
    await expect(headerStyle.paddingTop).toBe('0px');
    await expect(headerStyle.paddingLeft).toBe('20px');
    await expect(headerStyle.paddingRight).toBe('20px');
    // The action's pull stays inside the header.
    const action = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-action"]'
    ) as HTMLElement;
    await expect(box(action).right).toBeLessThanOrEqual(box(header).right);
    await expect(header.scrollWidth).toBe(header.clientWidth);

    const content = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-content"]'
    ) as HTMLElement;
    const contentStyle = getComputedStyle(content);
    await expect(contentStyle.paddingLeft).toBe('20px');
    await expect(contentStyle.paddingRight).toBe('20px');
    await expect(contentStyle.paddingBottom).toBe('20px');
    // Under a header the body starts one row gap down.
    await expect(contentStyle.paddingTop).toBe('16px');
    await expect(contentStyle.rowGap).toBe('16px');
    const lines = content.querySelectorAll('p');
    await expect(lines).toHaveLength(2);
    await expect(
      box(lines[1] as Element).top - box(lines[0] as Element).bottom
    ).toBe(16);

    const title = getComputedStyle(
      canvas.getByRole('heading', { name: 'Recent lessons' })
    );
    await expect(title.fontFamily).toMatch(/^"DM Sans"/);
    await expect(title.fontSize).toBe('20px');
    await expect(title.lineHeight).toBe('26px');
    await expect(title.fontWeight).toBe('600');
    await expect(title.color).toBe(scopeColor(card, 'foreground'));

    const meta = getComputedStyle(canvas.getByText('12 lessons'));
    await expect(meta.fontFamily).toMatch(/^"DM Sans"/);
    await expect(meta.fontSize).toBe('14px');
    await expect(meta.lineHeight).toBe('20px');
    await expect(meta.fontWeight).toBe('400');
    await expect(meta.color).toBe(scopeColor(card, 'muted-foreground'));

    const footer = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-footer"]'
    ) as HTMLElement;
    const footerStyle = getComputedStyle(footer);
    await expect(footerStyle.justifyContent).toMatch(/end/);
    await expect(footerStyle.borderTopWidth).toBe('1px');
    await expect(footerStyle.paddingTop).toBe('20px');
    await expect(footerStyle.paddingRight).toBe('20px');
    await expect(footerStyle.columnGap).toBe('8px');
    const last = footer.lastElementChild as HTMLElement;
    await expect(box(footer).right - 20).toBeCloseTo(box(last).right, 0);
  },
};

export const NoClickState: Story = {
  render: () => (
    <Card className="nx:w-[350px]" data-testid="card">
      <CardHeader>
        <CardTitle>Static card</CardTitle>
      </CardHeader>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const card = within(canvasElement).getByTestId('card');
    const rest = getComputedStyle(card);
    const before = [rest.backgroundColor, rest.borderTopColor, rest.cursor];
    await userEvent.hover(card);
    await userEvent.click(card);
    const after = getComputedStyle(card);
    await expect([
      after.backgroundColor,
      after.borderTopColor,
      after.cursor,
    ]).toEqual(before);
    await expect(card).not.toHaveAttribute('tabindex');
  },
};

// A header holding a title is the title's 26px line. A description adds the
// 8px gap and its 24px line. The lines follow the text size; the gap does not.
const headerCards = (
  <div className="nx:grid nx:gap-4">
    <Card className="nx:w-[350px]">
      <CardHeader data-testid="title-only">
        <CardTitle>Title only</CardTitle>
      </CardHeader>
    </Card>
    <Card className="nx:w-[350px]">
      <CardHeader data-testid="with-description">
        <CardTitle>Settings</CardTitle>
        <CardDescription>One line.</CardDescription>
      </CardHeader>
    </Card>
  </div>
);

export const HeaderHeight: Story = {
  render: () => headerCards,
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    await expect(box(canvas.getByTestId('title-only')).height).toBe(26);
    await expect(box(canvas.getByTestId('with-description')).height).toBe(58);
  },
};

export const HeaderHeightLargeText: Story = {
  parameters: { systemScope: false },
  decorators: [
    (Story) => (
      <SystemScope mode="light" preferences={{ uiFontSize: 32 }}>
        <Story />
      </SystemScope>
    ),
  ],
  render: () => headerCards,
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    await expect(box(canvas.getByTestId('title-only')).height).toBe(52);
    await expect(box(canvas.getByTestId('with-description')).height).toBe(108);
  },
};

/**
 * The description starts 8px under the title's last line, with or without an
 * action beside the title and after a wrapped title.
 */
export const TitleToDescriptionGap: Story = {
  render: () => (
    <div className="nx:grid nx:gap-4">
      <Card className="nx:w-[560px]" data-testid="with-action">
        <CardHeader>
          <CardTitle>Practice the second exercise</CardTitle>
          <CardAction>
            <EditButton />
          </CardAction>
          <CardDescription>Clap the pattern twice.</CardDescription>
        </CardHeader>
      </Card>
      <Card className="nx:w-[560px]" data-testid="without-action">
        <CardHeader>
          <CardTitle>Practice the second exercise</CardTitle>
          <CardDescription>Clap the pattern twice.</CardDescription>
        </CardHeader>
      </Card>
      <Card className="nx:w-[560px]" data-testid="wrapped-title">
        <CardHeader>
          <CardTitle>
            Practice the second exercise of the rhythm unit twice before the
            ensemble rehearsal
          </CardTitle>
          <CardAction>
            <EditButton />
          </CardAction>
          <CardDescription>Clap the pattern twice.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const cases = ['with-action', 'without-action', 'wrapped-title'];
    await expect(cases).toHaveLength(3);
    for (const id of cases) {
      const card = within(canvasElement).getByTestId(id);
      const title = card.querySelector('[data-slot="card-title"]') as Element;
      const description = card.querySelector(
        '[data-slot="card-description"]'
      ) as Element;
      const lines = textLines(title);
      await expect(lines.length, id).toBeGreaterThan(0);
      await expect(box(description).top - box(title).bottom, `${id}: gap`).toBe(
        8
      );
      await expect(
        lines[lines.length - 1]!.bottom,
        `${id}: last line`
      ).toBeCloseTo(box(title).bottom, 0);
    }
    const wrapped = within(canvasElement).getByTestId('wrapped-title');
    await expect(
      textLines(wrapped.querySelector('[data-slot="card-title"]') as Element)
        .length
    ).toBeGreaterThan(1);
  },
};

/** Whether two boxes share any area. */
const overlaps = (a: DOMRect, b: DOMRect) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

/** A header whose action is taller than one title line. */
function TallActionCards() {
  return (
    <div className="nx:grid nx:gap-4">
      <Card className="nx:w-[560px]" data-testid="default-size">
        <CardHeader>
          <CardTitle>Practice the second exercise</CardTitle>
          <CardAction>
            <Button variant="secondary">Open step</Button>
          </CardAction>
          <CardDescription>Clap the pattern twice.</CardDescription>
        </CardHeader>
      </Card>
      <Card className="nx:w-[560px]" data-testid="two-rows">
        <CardHeader>
          <CardTitle>Rhythm unit</CardTitle>
          <CardAction>
            {['Review', 'Practice', 'Record', 'Share', 'Archive', 'Print'].map(
              (label) => (
                <Button key={label} variant="secondary" size="sm">
                  {label}
                </Button>
              )
            )}
          </CardAction>
          <CardDescription>Six lessons with exercises.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}

/**
 * An action taller than one title line grows the header instead of reaching
 * into the description: a default-size Button, and an action that wraps to
 * two rows. A small action keeps the title-line height (HeaderHeight).
 */
export const TallHeaderActionGrows: Story = {
  render: () => (
    <div className="nx:grid nx:gap-4">
      <TallActionCards />
      <SystemScope mode="light" preferences={{ uiFontSize: 32 }}>
        <TallActionCards />
      </SystemScope>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const cards = [
      ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="card"]'),
    ];
    await expect(cards).toHaveLength(4);
    for (const card of cards) {
      const name = `${card.dataset.testid} at ${getComputedStyle(card).fontSize}`;
      const title = card.querySelector('[data-slot="card-title"]') as Element;
      const description = card.querySelector(
        '[data-slot="card-description"]'
      ) as Element;
      const controls = within(card).getAllByRole('button');
      await expect(controls.length, name).toBeGreaterThan(0);
      const edge = box(card);
      for (const control of controls) {
        const rect = box(control);
        const label = `${name}: ${control.textContent}`;
        await expect(overlaps(rect, box(title)), `${label} on title`).toBe(
          false
        );
        await expect(
          overlaps(rect, box(description)),
          `${label} on description`
        ).toBe(false);
        await expect(rect.top, `${label} top`).toBeGreaterThanOrEqual(
          edge.top + card.clientTop
        );
        await expect(rect.left, `${label} start`).toBeGreaterThanOrEqual(
          edge.left
        );
        await expect(rect.right, `${label} end`).toBeLessThanOrEqual(
          edge.right
        );
      }
    }
    const twoRows = within(cards[1]!).getAllByRole('button');
    await expect(
      new Set(twoRows.map((control) => box(control).top)).size,
      'action rows'
    ).toBeGreaterThan(1);
  },
};

// Below a 480px card, the action wraps under the title.
export const HeaderActionsStack: Story = {
  render: () => (
    <div className="nx:grid nx:gap-4">
      {[640, 400].map((width) => (
        <Card key={width} style={{ width }} data-testid={`card-${width}`}>
          <CardHeader>
            <CardTitle>Course settings</CardTitle>
            <CardAction>
              <Button variant="secondary" size="sm">
                Edit
              </Button>
            </CardAction>
          </CardHeader>
        </Card>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const parts = (id: string) => {
      const card = canvas.getByTestId(id);
      return {
        card,
        title: card.querySelector('[data-slot="card-title"]') as HTMLElement,
        action: card.querySelector('[data-slot="card-action"]') as HTMLElement,
      };
    };
    const wide = parts('card-640');
    await expect(box(wide.card).width).toBe(640);
    await expect(box(wide.action).left).toBeGreaterThanOrEqual(
      box(wide.title).right
    );
    await expect(box(wide.action).top).toBeLessThan(box(wide.title).bottom);
    const narrow = parts('card-400');
    await expect(box(narrow.card).width).toBe(400);
    await expect(box(narrow.action).top).toBeGreaterThanOrEqual(
      box(narrow.title).bottom
    );
    await expect(box(narrow.action).left).toBeLessThan(
      box(narrow.title).left + 1
    );
  },
};

// The media is composed, not a part: a 16:9 element in padding-none content.
export const MediaAboveBody: Story = {
  render: () => (
    <Card className="nx:w-[400px]" data-testid="card">
      <CardContent padding="none">
        <div
          aria-hidden="true"
          data-testid="media"
          className="nx:[aspect-ratio:var(--nx-media-ratio)] nx:[background:var(--nx-color-secondary-background)]"
        />
      </CardContent>
      <CardContent data-testid="body">
        <CardTitle>Intro to typography</CardTitle>
        <CardMeta>6 lessons</CardMeta>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId('card');
    const media = canvas.getByTestId('media');
    const body = canvas.getByTestId('body');
    const cardBox = box(card);
    await expect(box(media).width).toBe(cardBox.width - 2);
    await expect(box(media).height).toBeCloseTo(
      (cardBox.width - 2) * (9 / 16),
      1
    );
    await expect(box(media).top).toBe(cardBox.top + 1);
    await expect(box(body).top).toBeCloseTo(box(media).bottom, 0);
    await expect(getComputedStyle(body).paddingTop).toBe('20px');
    // The media's top corners sit inside the card's: 14px less the 1px edge.
    const style = getComputedStyle(media);
    await expect(style.borderTopLeftRadius).toBe('13px');
    await expect(style.borderTopRightRadius).toBe('13px');
    await expect(style.borderBottomLeftRadius).toBe('0px');
    // No divider between the media and the body.
    await expect(getComputedStyle(body).borderTopWidth).toBe('0px');
  },
};

// A title in a content column, as in a course card under its media, is as tall
// as its text. Only in the header does it take a flex basis to share its row.
// The card is wider than 480px, where the header's 12ch basis applies.
export const TitleInContentHugsItsText: Story = {
  render: () => (
    <Card className="nx:w-[560px]">
      <CardContent>
        <CardMeta>Music theory</CardMeta>
        <CardTitle>Reading rhythm</CardTitle>
        <CardMeta>6 lessons</CardMeta>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const title = within(canvasElement).getByRole('heading', {
      name: 'Reading rhythm',
    });
    const metas = canvasElement.querySelectorAll('[data-slot="card-meta"]');
    await expect(metas).toHaveLength(2);
    const lineHeight = parseFloat(getComputedStyle(title).lineHeight);
    await expect(lineHeight).toBe(26);
    await expect(box(title).height).toBe(lineHeight);
    // The 16px content gap sits on each side of the one-line title.
    await expect(box(title).top - box(metas[0]!).bottom).toBe(16);
    await expect(box(metas[1]!).top - box(title).bottom).toBe(16);
  },
};

// The card never clips, so a control flush to its edge keeps its whole outline.
export const EdgeFocusNotClipped: Story = {
  render: () => (
    <Card className="nx:w-[350px]" data-testid="card">
      <CardContent padding="none">
        <Button className="nx:w-full" variant="ghost">
          Flush to the edges
        </Button>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId('card');
    const button = canvas.getByRole('button', { name: 'Flush to the edges' });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const style = getComputedStyle(button);
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
    // The outline reaches 4px past the button, beyond the card's edge, and no
    // ancestor clips it.
    await expect(box(button).left - 4).toBeLessThan(box(card).left);
    for (
      let node: HTMLElement | null = button;
      node && node !== canvasElement;
      node = node.parentElement
    ) {
      const overflow = getComputedStyle(node);
      await expect(overflow.overflowX).toBe('visible');
      await expect(overflow.overflowY).toBe('visible');
      await expect(overflow.clipPath).toBe('none');
    }
  },
};

function CourseJump() {
  const titleRef = React.useRef<HTMLHeadingElement>(null);
  return (
    <>
      <Button
        variant="secondary"
        onClick={() => titleRef.current?.focus()}
        className="nx:self-start"
      >
        Go to the course
      </Button>
      <Card className="nx:w-[350px]">
        <CardHeader>
          <CardTitle asChild>
            <h2 ref={titleRef} tabIndex={-1}>
              Reading rhythm
            </h2>
          </CardTitle>
        </CardHeader>
      </Card>
    </>
  );
}

/**
 * A page may move focus to a title, as the lab's Course menu does. A title
 * focused from the keyboard draws the system's 2px outline at 2px, not the
 * browser's ring. Real keys, so it runs only in the test runner.
 */
export const FocusedTitleOutline: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CourseJump />,
  play: async ({ canvasElement }) => {
    const { userEvent: keyboard } = await import('vitest/browser');
    const canvas = within(canvasElement);
    canvas.getByRole('button', { name: 'Go to the course' }).focus();
    await keyboard.keyboard('{Enter}');
    const title = canvas.getByRole('heading', { name: 'Reading rhythm' });
    await expect(title).toHaveFocus();
    await expect(title.matches(':focus-visible')).toBe(true);
    const style = getComputedStyle(title);
    await expect(style.outlineStyle).toBe('solid');
    await expect(style.outlineWidth).toBe('2px');
    await expect(style.outlineOffset).toBe('2px');
    await expect(style.outlineColor).toBe(scopeColor(title, 'focus-default'));
  },
};

const allVariantsParts = (
  <>
    <CardHeader>
      <CardTitle>Card title</CardTitle>
    </CardHeader>
    <CardContent>
      <CardDescription>Card description text.</CardDescription>
      <p className="nx:m-0">Card content goes here.</p>
    </CardContent>
  </>
);

export const AllVariants: Story = {
  render: () => (
    <div className="nx:flex nx:flex-col nx:gap-8">
      {(['frame', 'panel'] as const).map((variant) => (
        <div key={variant} className="nx:flex nx:flex-col nx:gap-4">
          <h3 className="nx:m-0 nx:[font:var(--nx-typography-font-label)]">
            {variant}
          </h3>
          <Card variant={variant} className="nx:w-[350px]">
            {allVariantsParts}
          </Card>
          <Card variant={variant} className="nx:w-[350px]">
            <CardHeader>
              <CardTitle>Card with footer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="nx:m-0">Main content area.</p>
            </CardContent>
            <CardFooter>
              <Button variant="secondary">Cancel</Button>
              <Button>Confirm</Button>
            </CardFooter>
          </Card>
          <Card variant={variant} className="nx:w-[350px]">
            <CardHeader>
              <CardTitle>Card with Action</CardTitle>
              <CardAction>
                <EditButton />
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="nx:m-0">Content with header action.</p>
            </CardContent>
          </Card>
          <div className="nx:flex nx:gap-4">
            <Card variant={variant} className="nx:w-[180px]">
              <CardContent>
                <CardDescription>Lessons</CardDescription>
                <p className={figure}>48</p>
                <p className={caption}>6 this week</p>
              </CardContent>
            </Card>
            <Card variant={variant} className="nx:w-[180px]">
              <CardContent>
                <CardDescription>Classmates</CardDescription>
                <p className={figure}>24</p>
                <p className={caption}>2 joined this week</p>
              </CardContent>
            </Card>
          </div>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('[data-slot="card"]');
    await expect(cards).toHaveLength(10);
    await expect(
      canvasElement.querySelectorAll('[data-variant="frame"]')
    ).toHaveLength(5);
    await expect(
      canvasElement.querySelectorAll('[data-variant="panel"]')
    ).toHaveLength(5);
  },
};

export const MetaAndRows: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Recent lessons</CardTitle>
        <CardMeta>12 lessons</CardMeta>
      </CardHeader>
      <CardContent padding="none">
        <CardRow>
          <span>Cast shadows</span>
          <span>Completed</span>
        </CardRow>
        <CardRow>Shading a sphere · Completed</CardRow>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('12 lessons')).toHaveAttribute(
      'data-slot',
      'card-meta'
    );
    const content = canvasElement.querySelector('[data-slot="card-content"]');
    await expect(content).toHaveAttribute('data-padding', 'none');
    await expect(getComputedStyle(content as Element).paddingTop).toBe('0px');
    const rows = canvasElement.querySelectorAll('[data-slot="card-row"]');
    await expect(rows).toHaveLength(2);
    await expect(getComputedStyle(rows[0] as Element).borderBottomWidth).toBe(
      '1px'
    );
    await expect(getComputedStyle(rows[1] as Element).borderBottomWidth).toBe(
      '0px'
    );
    const row = rows[0] as HTMLElement;
    const end = row.lastElementChild as HTMLElement;
    await expect(end.getBoundingClientRect().right).toBeCloseTo(
      row.getBoundingClientRect().right - 20,
      0
    );
  },
};

export const SecondBody: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Two sections</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">First body.</p>
      </CardContent>
      <CardContent>
        <p className="nx:m-0">Second body.</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const bodies = canvasElement.querySelectorAll('[data-slot="card-content"]');
    await expect(getComputedStyle(bodies[0] as Element).borderTopWidth).toBe(
      '0px'
    );
    await expect(getComputedStyle(bodies[1] as Element).borderTopWidth).toBe(
      '1px'
    );
  },
};

export const NamedRegion: Story = {
  render: () => (
    <Card asChild>
      <section aria-labelledby="card-region-name">
        <CardHeader>
          <CardTitle asChild>
            <h2 id="card-region-name">Recent lessons</h2>
          </CardTitle>
          <CardMeta>12 lessons</CardMeta>
        </CardHeader>
        <CardContent padding="none">
          <CardRow>Cast shadows · Completed</CardRow>
          <CardRow>Shading a sphere · Completed</CardRow>
        </CardContent>
        <CardFooter>
          <Button size="sm">View lessons</Button>
        </CardFooter>
      </section>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = canvas.getByRole('region', { name: 'Recent lessons' });
    await expect(region).toHaveAttribute('data-slot', 'card');
    await expect(
      canvas.getByRole('heading', { level: 2 })
    ).toHaveAccessibleName('Recent lessons');
  },
};

export const DefaultSemantics: Story = {
  render: () => (
    <Card variant="panel">
      <CardHeader>
        <CardTitle>Connection</CardTitle>
      </CardHeader>
      <CardContent>
        <Input aria-label="Connection name" />
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('region')).not.toBeInTheDocument();
    await expect(
      canvas.getByRole('textbox', { name: 'Connection name' })
    ).toBeInTheDocument();
  },
};
