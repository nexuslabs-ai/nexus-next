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
  'nx:text-[length:12px] nx:[color:var(--nx-color-muted-foreground)]';

export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card content goes here.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancel</Button>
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
          <CardDescription>
            Use a section-level heading when the card sits directly below a page
            heading.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Campaign metrics belong to this section of the page outline.</p>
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
        <CardDescription>This card has an action button.</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Content with an action button in the header.</p>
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
        <CardDescription>This card demonstrates footer usage.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>The footer is useful for action buttons.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancel</Button>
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
        <p>A card with only content, no header or footer.</p>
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
        <CardDescription>
          This card only has a header section with title and description.
        </CardDescription>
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
        <CardDescription>Published on January 23, 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris.
        </p>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="link">Read more</Button>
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
        <CardDescription>Updated 12 minutes ago</CardDescription>
      </CardHeader>
      <CardContent>
        <p>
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
            <CardDescription>
              Enter your email and password to continue.
            </CardDescription>
          </CardHeader>
          <CardContent className="nx:grid nx:gap-4">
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

export const BorderedFooter: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Plan Usage</CardTitle>
        <CardDescription>
          Seats and billing are managed together.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="nx:flex nx:items-baseline nx:gap-2">
          <span className="nx:text-[length:24px] nx:font-semibold nx:[color:var(--nx-color-foreground)]">
            $49
          </span>
          <span className={caption}>per seat</span>
        </div>
      </CardContent>
      <CardFooter className="nx:border-t nx:[border-color:var(--nx-color-border-hairline)] nx:pt-4">
        <Button variant="outline">Compare</Button>
        <Button>Upgrade</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const footer = canvasElement.querySelector<HTMLElement>(
      '[data-slot="card-footer"]'
    );
    await expect(footer).toBeInTheDocument();
    const style = getComputedStyle(footer as HTMLElement);
    await expect(style.borderTopWidth).toBe('1px');

    const probe = (footer as HTMLElement).appendChild(
      document.createElement('span')
    );
    probe.style.color = 'var(--nx-color-border-hairline)';
    const hairline = getComputedStyle(probe).color;
    probe.remove();
    await expect(style.borderTopColor).toBe(hairline);
  },
};

export const StatsCard: Story = {
  render: () => (
    <Card className="nx:w-[200px]">
      <CardHeader>
        <CardDescription>Total Revenue</CardDescription>
        <p className="nx:m-0 nx:text-[length:24px] nx:font-semibold nx:[color:var(--nx-color-foreground)]">
          $45,231
        </p>
      </CardHeader>
      <CardContent>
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
        <CardDescription>
          The title retains its full accessible name.
        </CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Long names wrap; actions remain available.</p>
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

    const separated =
      titleRect.right <= actionRect.left + 0.5 ||
      titleRect.bottom <= actionRect.top + 0.5;
    await expect(separated).toBe(true);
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
        <CardDescription>Testing data-slot attributes.</CardDescription>
        <CardAction>
          <Button size="sm">Edit</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Content area.</p>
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
          <CardDescription>Filled surface.</CardDescription>
        </CardHeader>
      </Card>
      <Card variant="panel" className="nx:w-[220px]" data-testid="panel">
        <CardHeader>
          <CardTitle>Panel</CardTitle>
          <CardDescription>Outlined on the page.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const frame = canvas.getByTestId('frame');
    const panel = canvas.getByTestId('panel');
    await expect(frame).toHaveAttribute('data-variant', 'frame');
    await expect(panel).toHaveAttribute('data-variant', 'panel');
    await expect(getComputedStyle(frame).borderTopWidth).toBe('0px');
    await expect(getComputedStyle(panel).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(frame).backgroundColor).not.toBe(
      getComputedStyle(panel).backgroundColor
    );
  },
};

const allVariantsParts = (
  <>
    <CardHeader>
      <CardTitle>Card Title</CardTitle>
      <CardDescription>Card description text.</CardDescription>
    </CardHeader>
    <CardContent>
      <p>Card content goes here.</p>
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
              <CardDescription>Includes action buttons.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Main content area.</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Confirm</Button>
            </CardFooter>
          </Card>
          <Card variant={variant} className="nx:w-[350px]">
            <CardHeader>
              <CardTitle>Card with Action</CardTitle>
              <CardDescription>Has an action in the header.</CardDescription>
              <CardAction>
                <Button size="sm" variant="outline">
                  Edit
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <p>Content with header action.</p>
            </CardContent>
          </Card>
          <div className="nx:flex nx:gap-4">
            <Card variant={variant} className="nx:w-[180px]">
              <CardHeader>
                <CardDescription>Revenue</CardDescription>
                <p className="nx:m-0 nx:text-[length:20px] nx:font-semibold nx:[color:var(--nx-color-foreground)]">
                  $12,345
                </p>
              </CardHeader>
              <CardContent>
                <p className={caption}>+12% growth</p>
              </CardContent>
            </Card>
            <Card variant={variant} className="nx:w-[180px]">
              <CardHeader>
                <CardDescription>Users</CardDescription>
                <p className="nx:m-0 nx:text-[length:20px] nx:font-semibold nx:[color:var(--nx-color-foreground)]">
                  1,234
                </p>
              </CardHeader>
              <CardContent>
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
        <CardRow>09:42 · Completed</CardRow>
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
    const rows = canvasElement.querySelectorAll('[data-slot="card-row"]');
    await expect(rows).toHaveLength(2);
    await expect(getComputedStyle(rows[0] as Element).borderBottomWidth).toBe(
      '1px'
    );
    await expect(getComputedStyle(rows[1] as Element).borderBottomWidth).toBe(
      '0px'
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
