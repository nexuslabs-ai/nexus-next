import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';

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
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

const caption =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)]';
const figure =
  'nx:m-0 nx:text-[length:24px] nx:[color:var(--nx-color-foreground)]';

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
        <CardTitle>Card Title</CardTitle>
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
      canvas.getByRole('heading', { level: 3, name: 'Card Title' })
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
            <h2 id="card-section-heading">Campaign overview</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Use a section-level heading when the card sits directly below a page
            heading.
          </CardDescription>
          <p className="nx:m-0">
            Campaign metrics belong to this section of the page outline.
          </p>
        </CardContent>
      </Card>
    </section>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', {
      level: 2,
      name: 'Campaign overview',
    });
    await expect(heading).toHaveAttribute('data-slot', 'card-title');
    await expect(canvas.queryByRole('heading', { level: 3 })).toBeNull();
  },
};

export const WithAction: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[350px]">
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
    const action = canvasElement.querySelector('[data-slot="card-action"]');
    await expect(action).toBeInTheDocument();
    await expect(
      within(action as HTMLElement).getByRole('button', { name: 'Edit' })
    ).toBeInTheDocument();
  },
};

export const WithFooter: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Card with Footer</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">The footer is useful for action buttons.</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Cancel</Button>
        <Button>Save Changes</Button>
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
        <CardTitle>Header Only Card</CardTitle>
      </CardHeader>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Header Only Card' })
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
        <CardTitle>Article Title</CardTitle>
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
      <div
        aria-hidden="true"
        data-testid="media"
        className="nx:aspect-video nx:[background:var(--nx-color-secondary-background)]"
      />
      <CardHeader>
        <CardTitle>Campaign Snapshot</CardTitle>
        <CardMeta>12 minutes ago</CardMeta>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">
          Performance improved across three regions after the latest rollout.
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
      canvas.getByRole('heading', { name: 'Campaign Snapshot' })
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
        <CardTitle>Plan Usage</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          Seats and billing are managed together.
        </CardDescription>
        <div className="nx:flex nx:items-baseline nx:gap-2">
          <span className={figure}>$49</span>
          <span className={caption}>per seat</span>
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
        <CardDescription>Total Revenue</CardDescription>
        <p className={figure}>$45,231</p>
        <p className={caption}>+20.1% from last month</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Total Revenue')).toHaveAttribute(
      'data-slot',
      'card-description'
    );
    await expect(canvas.getByText('$45,231')).toBeVisible();
  },
};

export const LongTitleWithAction: Story = {
  render: () => (
    <Card className="nx:w-[320px]">
      <CardHeader>
        <CardTitle>
          Quarterly revenue operations review with customer expansion notes
        </CardTitle>
        <CardAction>
          <EditButton />
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">Long names truncate; actions remain available.</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;

    const title = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-title"]'
    );
    const action = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-action"]'
    );

    if (!title || !action) {
      throw new Error('Expected card title and action to render.');
    }

    const titleRect = title.getBoundingClientRect();
    const actionRect = action.getBoundingClientRect();

    await expect(titleRect.right).toBeLessThanOrEqual(actionRect.left + 0.5);
    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth);
    await expect(getComputedStyle(title).textOverflow).toBe('ellipsis');
    await expect(title).toHaveAccessibleName(
      'Quarterly revenue operations review with customer expansion notes'
    );
  },
};

export const WithDataAttributes: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Data Attributes Test</CardTitle>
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
      canvas.getByRole('heading', { level: 3, name: 'Data Attributes Test' })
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
    for (const card of [frame, panel]) {
      const style = getComputedStyle(card);
      await expect(style.borderTopWidth).toBe('1px');
      await expect(style.borderTopStyle).toBe('solid');
      await expect(style.borderTopLeftRadius).toBe('0px');
      await expect(style.boxShadow).toBe('none');
    }
    await expect(getComputedStyle(frame).backgroundColor).not.toBe(
      getComputedStyle(panel).backgroundColor
    );
  },
};

export const FrameGeometry: Story = {
  render: () => (
    <div className="nx:grid nx:gap-4">
      <Card className="nx:w-[350px]" data-testid="title-only">
        <CardHeader>
          <CardTitle>Title only</CardTitle>
        </CardHeader>
      </Card>
      <Card className="nx:w-[350px]">
        <CardHeader>
          <CardTitle>Pipeline runs</CardTitle>
          <CardMeta>12 runs</CardMeta>
          <CardAction>
            <EditButton />
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="nx:m-0">Body</p>
        </CardContent>
        <CardFooter>
          <Button variant="secondary">Cancel</Button>
          <Button>Run</Button>
        </CardFooter>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const header = canvas
      .getByText('Pipeline runs')
      .closest<HTMLElement>('[data-slot="card-header"]') as HTMLElement;
    const headerStyle = getComputedStyle(header);
    await expect(header.getBoundingClientRect().height).toBe(38);
    const titleOnlyHeader = canvas
      .getByTestId('title-only')
      .querySelector<HTMLElement>('[data-slot="card-header"]') as HTMLElement;
    await expect(titleOnlyHeader.getBoundingClientRect().height).toBe(38);
    await expect(headerStyle.paddingLeft).toBe('12px');
    await expect(headerStyle.paddingRight).toBe('12px');
    await expect(headerStyle.columnGap).toBe('12px');
    await expect(headerStyle.borderBottomWidth).toBe('1px');

    const title = getComputedStyle(
      canvas.getByRole('heading', { name: 'Pipeline runs' })
    );
    await expect(title.fontFamily).toMatch(/^"Commit Mono"/);
    await expect(title.fontSize).toBe('13px');
    await expect(title.lineHeight).toBe('20px');
    await expect(title.fontWeight).toBe('400');

    const meta = getComputedStyle(canvas.getByText('12 runs'));
    await expect(meta.fontFamily).toMatch(/^"Commit Mono"/);
    await expect(meta.fontSize).toBe('12px');
    await expect(meta.lineHeight).toBe('16px');

    const button = canvas.getByRole('button', { name: 'Edit' });
    const rect = button.getBoundingClientRect();
    await expect(button).toHaveAttribute('data-variant', 'ghost');
    await expect(rect.width).toBe(26);
    await expect(rect.height).toBe(26);
    const action = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-action"]'
    ) as HTMLElement;
    await expect(getComputedStyle(action).marginRight).toBe('-5px');

    const footer = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-footer"]'
    ) as HTMLElement;
    const footerStyle = getComputedStyle(footer);
    await expect(footerStyle.justifyContent).toMatch(/end/);
    await expect(footerStyle.borderTopWidth).toBe('1px');
    await expect(footerStyle.paddingTop).toBe('12px');
    await expect(footerStyle.columnGap).toBe('8px');
    const last = footer.lastElementChild as HTMLElement;
    await expect(footer.getBoundingClientRect().right - 12).toBeCloseTo(
      last.getBoundingClientRect().right,
      0
    );
  },
};

const allVariantsParts = (
  <>
    <CardHeader>
      <CardTitle>Card Title</CardTitle>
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
          <h3>{variant}</h3>
          <Card variant={variant} className="nx:w-[350px]">
            {allVariantsParts}
          </Card>
          <Card variant={variant} className="nx:w-[350px]">
            <CardHeader>
              <CardTitle>Card with Footer</CardTitle>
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
                <CardDescription>Revenue</CardDescription>
                <p className={figure}>$12,345</p>
                <p className={caption}>+12% growth</p>
              </CardContent>
            </Card>
            <Card variant={variant} className="nx:w-[180px]">
              <CardContent>
                <CardDescription>Users</CardDescription>
                <p className={figure}>1,234</p>
                <p className={caption}>+5% growth</p>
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
        <CardTitle>Pipeline runs</CardTitle>
        <CardMeta>12 runs</CardMeta>
      </CardHeader>
      <CardContent padding="none">
        <CardRow>
          <span>09:42</span>
          <span>Completed</span>
        </CardRow>
        <CardRow>08:42 · Completed</CardRow>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('12 runs')).toHaveAttribute(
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
      row.getBoundingClientRect().right - 12,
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
            <h2 id="card-region-name">Pipeline runs</h2>
          </CardTitle>
          <CardMeta>12 runs</CardMeta>
        </CardHeader>
        <CardContent padding="none">
          <CardRow>09:42 · Completed</CardRow>
          <CardRow>08:42 · Completed</CardRow>
        </CardContent>
        <CardFooter>
          <Button size="sm">View runs</Button>
        </CardFooter>
      </section>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const region = canvas.getByRole('region', { name: 'Pipeline runs' });
    await expect(region).toHaveAttribute('data-slot', 'card');
    await expect(
      canvas.getByRole('heading', { level: 2 })
    ).toHaveAccessibleName('Pipeline runs');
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
