import * as React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { chWidth, lineWidths } from '../../.storybook/text-metrics.ts';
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
          'Card groups related content under a title. A frame card is one surface. A panel card keeps the header and footer on the container fill and sets the body on the muted fill. A static card takes no focus. Make it interactive only by adding your own control inside.',
      },
    },
  },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

const captionClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[letter-spacing:var(--nx-typography-letterspacing-caption)] nx:[color:var(--nx-color-muted-foreground)]';
const figureClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-title)] nx:[color:var(--nx-color-foreground)]';

const PencilIcon = (props: React.ComponentProps<'svg'>) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    {...props}
  >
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

const slot = (root: ParentNode, name: string) =>
  root.querySelector<HTMLElement>(`[data-slot="${name}"]`) as HTMLElement;

/** A slot's four corner radii, in the order top-left, top-right, bottom-right, bottom-left. */
function corners(element: Element) {
  const style = getComputedStyle(element);
  return [
    style.borderTopLeftRadius,
    style.borderTopRightRadius,
    style.borderBottomRightRadius,
    style.borderBottomLeftRadius,
  ];
}

const headerOf = (card: HTMLElement) => slot(card, 'card-header');

export const Default: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Nightly export</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          Loads run events into analytics.events.
        </CardDescription>
        <p className="nx:m-0">The last run finished in 2m 14s.</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">View runs</Button>
        <Button>Run now</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(slot(canvasElement, 'card')).toHaveAttribute(
      'data-variant',
      'frame'
    );
    await expect(
      canvas.getByRole('heading', { level: 3, name: 'Nightly export' })
    ).toBeInTheDocument();
    await expect(
      canvas.getByText('Loads run events into analytics.events.')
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
            <h2 id="card-section-heading">Pipeline overview</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Every pipeline in this project, with its last run.
          </CardDescription>
          <p className="nx:m-0">
            Twelve pipelines ran today. Two failed and retried.
          </p>
        </CardContent>
      </Card>
    </section>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', {
      level: 2,
      name: 'Pipeline overview',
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
        <CardTitle>Warehouse connection</CardTitle>
        <CardAction>
          <EditButton />
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">Syncs every hour from eu-west-1.</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const action = slot(canvasElement, 'card-action');
    await expect(action).toBeInTheDocument();
    await expect(
      within(action).getByRole('button', { name: 'Edit' })
    ).toBeInTheDocument();
  },
};

export const WithFooter: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Retry policy</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">Failed runs retry twice, five minutes apart.</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Cancel</Button>
        <Button>Save changes</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const footer = slot(canvasElement, 'card-footer');
    await expect(within(footer).getAllByRole('button')).toHaveLength(2);
  },
};

export const ContentOnly: Story = {
  tags: ['docs'],
  render: () => (
    <Card className="nx:w-[350px]">
      <CardContent>
        <p className="nx:m-0">No alerts in the last 24 hours.</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await expect(slot(canvasElement, 'card-content')).toBeInTheDocument();
    await expect(
      canvasElement.querySelector('[data-slot="card-header"]')
    ).toBeNull();
    await expect(
      canvasElement.querySelector('[data-slot="card-footer"]')
    ).toBeNull();
    // The only slot is first and last, so it takes all four inner corners.
    await expect(corners(slot(canvasElement, 'card-content'))).toEqual([
      '5px',
      '5px',
      '5px',
      '5px',
    ]);
  },
};

export const HeaderOnly: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Alerts</CardTitle>
      </CardHeader>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('heading', { name: 'Alerts' })
    ).toBeInTheDocument();
    await expect(
      canvasElement.querySelector('[data-slot="card-content"]')
    ).toBeNull();
    // The header is first and last, so it takes all four inner corners.
    await expect(corners(slot(canvasElement, 'card-header'))).toEqual([
      '5px',
      '5px',
      '5px',
      '5px',
    ]);
  },
};

export const LongContent: Story = {
  render: () => (
    <Card className="nx:w-[400px]">
      <CardHeader>
        <CardTitle>Incident summary</CardTitle>
        <CardMeta>Dec 12, 2026</CardMeta>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">
          The storage outage in eu-west-1 stopped the nightly export for 41
          minutes. Runs queued behind it and started once the bucket came back.
        </p>
        <p className="nx:m-0">
          A backfill reloaded the missing events. No run lost data, and the
          retry limit stays at two.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">Open incident</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      slot(canvasElement, 'card-content').querySelectorAll('p')
    ).toHaveLength(2);
    await expect(
      within(canvasElement).getByRole('button', { name: 'Open incident' })
    ).toBeInTheDocument();
  },
};

export const MediaCard: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <div
        aria-hidden="true"
        data-testid="media"
        className="nx:aspect-video nx:[background:var(--nx-color-muted)]"
      />
      <CardHeader>
        <CardTitle>Event throughput</CardTitle>
        <CardMeta>12 minutes ago</CardMeta>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">
          Events per minute into analytics.events over the last hour.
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
      canvas.getByRole('heading', { name: 'Event throughput' })
    ).toBeInTheDocument();
  },
};

export const FormInCard: Story = {
  tags: ['docs'],
  render: function FormInCardStory() {
    const urlId = React.useId();
    const secretId = React.useId();

    return (
      <form
        className="nx:w-full nx:max-w-sm"
        onSubmit={(event) => event.preventDefault()}
      >
        <Card>
          <CardHeader>
            <CardTitle>Add a webhook</CardTitle>
          </CardHeader>
          <CardContent className="nx:grid">
            <CardDescription>
              Each finished run posts its result to this address.
            </CardDescription>
            <div className="nx:grid nx:gap-2">
              <label htmlFor={urlId}>Webhook URL</label>
              <Input
                id={urlId}
                type="url"
                autoComplete="off"
                placeholder="https://hooks.example/runs"
                required
              />
            </div>
            <div className="nx:grid nx:gap-2">
              <label htmlFor={secretId}>Signing secret</label>
              <Input
                id={secretId}
                type="password"
                autoComplete="off"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="nx:w-full">
              Add webhook
            </Button>
          </CardFooter>
        </Card>
      </form>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText('Webhook URL')).toHaveAttribute(
      'type',
      'url'
    );
    await expect(canvas.getByLabelText('Signing secret')).toBeRequired();
    await expect(
      canvas.getByRole('button', { name: 'Add webhook' })
    ).toHaveAttribute('type', 'submit');
  },
};

export const FooterWithMeta: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Run minutes</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          Minutes every pipeline used this month.
        </CardDescription>
        <div className="nx:flex nx:items-baseline nx:gap-2">
          <span className={figureClasses}>1,240</span>
          <span className={captionClasses}>of 2,000</span>
        </div>
      </CardContent>
      <CardFooter>
        <CardMeta>Resets Jan 1</CardMeta>
        <Button variant="secondary">View usage</Button>
        <Button>Raise limit</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const footer = slot(canvasElement, 'card-footer');
    const meta = within(footer).getByText('Resets Jan 1');
    const buttons = within(footer).getAllByRole('button');
    await expect(meta.getBoundingClientRect().right).toBeLessThanOrEqual(
      (buttons[0] as HTMLElement).getBoundingClientRect().left
    );
    // Metadata is 12px with the recipe's 0.01em tracking.
    await expect(getComputedStyle(meta).fontSize).toBe('12px');
    await expect(getComputedStyle(meta).letterSpacing).toBe('0.12px');
  },
};

export const StatsCard: Story = {
  render: () => (
    <Card className="nx:w-[200px]">
      <CardContent>
        <CardDescription>Runs today</CardDescription>
        <p className={figureClasses}>128</p>
        <p className={captionClasses}>6 failed, 2 running</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Runs today')).toHaveAttribute(
      'data-slot',
      'card-description'
    );
    await expect(canvas.getByText('128')).toBeVisible();
  },
};

const longTitle =
  'Warehouse connection for the analytics events pipeline in eu-west-1';

/** A long title wraps and the header grows. Nothing is cut off. */
export const LongTitleWraps: Story = {
  render: () => (
    <Card className="nx:w-[320px]">
      <CardHeader>
        <CardTitle>{longTitle}</CardTitle>
        <CardAction>
          <EditButton />
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">Syncs every hour.</p>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const header = slot(canvasElement, 'card-header');
    const title = slot(canvasElement, 'card-title');
    const action = slot(canvasElement, 'card-action');
    const titleStyle = getComputedStyle(title);
    const lineHeight = parseFloat(titleStyle.lineHeight);

    await expect(titleStyle.textOverflow).toBe('clip');
    await expect(titleStyle.whiteSpace).not.toBe('nowrap');
    await expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth);
    await expect(title.getBoundingClientRect().height).toBeGreaterThanOrEqual(
      lineHeight * 2
    );
    await expect(header.getBoundingClientRect().height).toBeGreaterThan(56);
    await expect(header.getBoundingClientRect().height).toBeGreaterThanOrEqual(
      title.getBoundingClientRect().height + 16
    );
    await expect(title.getBoundingClientRect().right).toBeLessThanOrEqual(
      action.getBoundingClientRect().left + 0.5
    );
    await expect(title).toHaveAccessibleName(longTitle);
  },
};

const unevenTitle = 'Schema migration checks for the analytics pipeline';

/** A title that wraps splits into even lines, so its last line is never one short word. */
export const TitleLinesBalance: Story = {
  render: () => (
    <Card className="nx:w-[400px]">
      <CardHeader>
        <CardTitle>{unevenTitle}</CardTitle>
      </CardHeader>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const widths = lineWidths(slot(canvasElement, 'card-title'));
    await expect(widths).toHaveLength(2);
    await expect(Math.min(...widths) / Math.max(...widths)).toBeGreaterThan(
      0.6
    );
  },
};

const longDescription =
  'Runs, failures and durations for every pipeline, refreshed each night from the warehouse. Open a row to see the runs behind it and the notes the team left on them.';

/** A description in a wide Card keeps a reading measure of 65 characters. */
export const DescriptionKeepsMeasure: Story = {
  render: () => (
    <Card className="nx:w-[900px]">
      <CardHeader>
        <CardTitle>Pipeline health</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{longDescription}</CardDescription>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const description = slot(canvasElement, 'card-description');
    const content = slot(canvasElement, 'card-content');
    // The text is long enough to fill the content box without a cap.
    await expect(lineWidths(description).length).toBeGreaterThan(1);
    await expect(content.clientWidth).toBeGreaterThan(
      chWidth(description, 65) + 32
    );
    await expect(description.getBoundingClientRect().width).toBeLessThanOrEqual(
      chWidth(description, 65) + 0.5
    );
  },
};

export const WithDataAttributes: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Warehouse connection</CardTitle>
        <CardAction>
          <EditButton />
        </CardAction>
      </CardHeader>
      <CardContent>
        <CardDescription>Syncs every hour from eu-west-1.</CardDescription>
        <p className="nx:m-0">The last sync finished at 09:42.</p>
      </CardContent>
      <CardFooter>
        <Button>Sync now</Button>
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
    for (const name of slots) {
      await expect(slot(canvasElement, name)).toBeInTheDocument();
    }
    await expect(slot(canvasElement, 'card')).toHaveAttribute(
      'data-variant',
      'frame'
    );
    await expect(slot(canvasElement, 'card-content')).toHaveAttribute(
      'data-padding',
      'default'
    );
    await expect(
      canvas.getByRole('heading', { level: 3, name: 'Warehouse connection' })
    ).toHaveAttribute('data-slot', 'card-title');
  },
};

function VariantPair() {
  return (
    <div className="nx:flex nx:gap-4">
      {(['frame', 'panel'] as const).map((variant) => (
        <Card
          key={variant}
          variant={variant}
          className="nx:w-[220px]"
          data-testid={variant}
        >
          <CardHeader>
            <CardTitle>{variant}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Syncs every hour.</CardDescription>
          </CardContent>
          <CardFooter>
            <Button size="sm">Done</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

const fillOf = (element: HTMLElement) =>
  getComputedStyle(element).backgroundColor;

export const Variants: Story = {
  render: () => <VariantPair />,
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
      await expect(style.borderTopLeftRadius).toBe('6px');
    }
    await expect(fillOf(slot(frame, 'card-content'))).not.toBe(
      fillOf(slot(panel, 'card-content'))
    );
  },
};

/** The panel body is the muted surface. Its header and footer stay on the container. */
export const PanelHeaderUsesSurface: Story = {
  render: () => <VariantPair />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const frame = canvas.getByTestId('frame');
    const panel = canvas.getByTestId('panel');
    const container = fillOf(frame);

    await expect(fillOf(slot(frame, 'card-header'))).toBe(container);
    await expect(fillOf(slot(frame, 'card-footer'))).toBe(container);
    await expect(fillOf(panel)).toBe(container);
    await expect(fillOf(slot(panel, 'card-header'))).toBe(container);
    await expect(fillOf(slot(panel, 'card-footer'))).toBe(container);

    const scope = panel.closest('[data-nx-scope]') as HTMLElement;
    const probe = document.createElement('div');
    probe.style.background = 'var(--nx-color-muted)';
    scope.appendChild(probe);
    const muted = fillOf(probe);
    probe.remove();
    await expect(fillOf(slot(panel, 'card-content'))).toBe(muted);
    await expect(muted).not.toBe(container);
  },
};

export const NoShadow: Story = {
  render: () => <VariantPair />,
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('[data-slot="card"]');
    await expect(cards).toHaveLength(2);
    for (const card of cards) {
      await expect(getComputedStyle(card).boxShadow).toBe('none');
    }
  },
};

/** The header is 56px with a title alone and with a 36px action. */
export const HeaderHeightIsExact: Story = {
  render: () => (
    <div className="nx:grid nx:gap-4">
      <Card className="nx:w-[350px]" data-testid="title-only">
        <CardHeader>
          <CardTitle>Title only</CardTitle>
        </CardHeader>
      </Card>
      <Card className="nx:w-[350px]" data-testid="with-action">
        <CardHeader>
          <CardTitle>Pipeline runs</CardTitle>
          <CardAction>
            <EditButton />
          </CardAction>
        </CardHeader>
      </Card>
      <Card className="nx:w-[350px]" data-testid="with-meta">
        <CardHeader>
          <CardTitle>Pipeline runs</CardTitle>
          <CardMeta>12 runs</CardMeta>
          <CardAction>
            <EditButton />
          </CardAction>
        </CardHeader>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    for (const id of ['title-only', 'with-action', 'with-meta']) {
      const header = headerOf(canvas.getByTestId(id));
      await expect(header.getBoundingClientRect().height).toBe(56);
    }
    const button = canvas.getAllByRole('button', { name: 'Edit' })[0];
    await expect(button?.getBoundingClientRect().height).toBe(36);
  },
};

/**
 * A description in the header takes a line of its own under the title, at the
 * title's start. The title keeps its action on the first line.
 */
export const HeaderDescriptionTakesItsOwnLine: Story = {
  render: () => (
    <div className="nx:grid nx:gap-4">
      <Card className="nx:w-[350px]" data-testid="narrow">
        <CardHeader>
          <CardTitle>Warehouse connection</CardTitle>
          <CardDescription>Syncs every hour from eu-west-1.</CardDescription>
          <CardAction>
            <EditButton />
          </CardAction>
        </CardHeader>
      </Card>
      <Card className="nx:w-[900px]" data-testid="wide">
        <CardHeader>
          <CardTitle>Warehouse connection</CardTitle>
          <CardDescription>Syncs every hour from eu-west-1.</CardDescription>
          <CardAction>
            <EditButton />
          </CardAction>
        </CardHeader>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    for (const id of ['narrow', 'wide']) {
      const card = canvas.getByTestId(id);
      const title = slot(card, 'card-title').getBoundingClientRect();
      const descriptionSlot = slot(card, 'card-description');
      const description = descriptionSlot.getBoundingClientRect();
      const action = slot(card, 'card-action').getBoundingClientRect();
      // It keeps the 65-character measure on its own line.
      await expect(description.width).toBeLessThanOrEqual(
        chWidth(descriptionSlot, 65) + 0.5
      );
      await expect(
        description.top,
        `${id} under the title`
      ).toBeGreaterThanOrEqual(title.bottom - 0.5);
      await expect(
        Math.abs(description.left - title.left),
        `${id} start`
      ).toBeLessThanOrEqual(0.5);
      await expect(
        action.bottom,
        `${id} action on the title line`
      ).toBeLessThanOrEqual(description.top + 0.5);
    }
  },
};

/** At 480px the actions move under the title when they cannot fit. */
export const ActionsWrapAt480: Story = {
  render: () => (
    <div className="nx:w-[480px]" data-testid="frame-480">
      <Card>
        <CardHeader>
          <CardTitle>Deployment settings</CardTitle>
          <CardAction>
            <Button variant="secondary">Duplicate</Button>
            <Button variant="secondary">Archive</Button>
            <Button>Publish changes</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="nx:m-0">Runs deploy to eu-west-1 and us-east-1.</p>
        </CardContent>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const container = within(canvasElement).getByTestId('frame-480');
    const header = slot(container, 'card-header');
    const title = slot(container, 'card-title');
    const action = slot(container, 'card-action');
    const box = container.getBoundingClientRect();

    await expect(action.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      title.getBoundingClientRect().bottom - 0.5
    );
    await expect(header.scrollWidth).toBeLessThanOrEqual(header.clientWidth);
    for (const button of within(action).getAllByRole('button')) {
      const rect = button.getBoundingClientRect();
      await expect(rect.left).toBeGreaterThanOrEqual(box.left);
      await expect(rect.right).toBeLessThanOrEqual(box.right);
    }
    await expect(container.scrollWidth).toBeLessThanOrEqual(
      container.clientWidth
    );
  },
};

/** A flush body keeps an empty-state line inset from the card edge. */
export const FlushBodyKeepsEmptyStateReadable: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Pipeline runs</CardTitle>
      </CardHeader>
      <CardContent padding="none">
        <CardRow>
          <span>No runs yet. Start one to see it here.</span>
        </CardRow>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const content = slot(canvasElement, 'card-content');
    const line = within(content).getByText(
      'No runs yet. Start one to see it here.'
    );
    const edge = content.getBoundingClientRect();
    const text = line.getBoundingClientRect();
    await expect(getComputedStyle(content).paddingLeft).toBe('0px');
    await expect(line).toBeVisible();
    await expect(text.left - edge.left).toBeGreaterThanOrEqual(16);
    await expect(edge.right - text.right).toBeGreaterThanOrEqual(16);
  },
};

/** The corners are drawn by the slots, so nothing clips a focus ring. */
export const FlushControlKeepsFocusRing: Story = {
  render: () => (
    <Card className="nx:w-[350px]" data-testid="flush">
      <CardHeader>
        <CardTitle>Pipeline runs</CardTitle>
      </CardHeader>
      <CardContent padding="none">
        <Button variant="ghost" className="nx:w-full">
          Open latest run
        </Button>
      </CardContent>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId('flush');
    const control = canvas.getByRole('button', { name: 'Open latest run' });
    await userEvent.tab();
    await expect(control).toHaveFocus();

    await expect(getComputedStyle(card).overflow).toBe('visible');
    const outline = getComputedStyle(control);
    await expect(outline.outlineWidth).toBe('2px');
    await expect(outline.outlineStyle).toBe('solid');

    const scope = card.closest('[data-nx-scope]');
    for (
      let node = control.parentElement;
      node && node !== scope;
      node = node.parentElement
    ) {
      await expect(getComputedStyle(node).overflow).toBe('visible');
    }

    const edge = card.getBoundingClientRect();
    const box = control.getBoundingClientRect();
    await expect(box.left - 4).toBeLessThan(edge.left + 1);
    await expect(box.right + 4).toBeGreaterThan(edge.right - 1);
  },
};

/** Header and footer fills follow the card's rounded corners. */
export const SlotsFollowCardRadius: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Retry policy</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">Failed runs retry twice.</p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Done</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    const header = getComputedStyle(slot(canvasElement, 'card-header'));
    const footer = getComputedStyle(slot(canvasElement, 'card-footer'));
    const content = getComputedStyle(slot(canvasElement, 'card-content'));
    await expect(header.borderTopLeftRadius).toBe('5px');
    await expect(header.borderTopRightRadius).toBe('5px');
    await expect(header.borderBottomLeftRadius).toBe('0px');
    await expect(footer.borderBottomLeftRadius).toBe('5px');
    await expect(footer.borderBottomRightRadius).toBe('5px');
    await expect(footer.borderTopLeftRadius).toBe('0px');
    await expect(content.borderBottomLeftRadius).toBe('0px');
  },
};

export const CardGeometry: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Pipeline runs</CardTitle>
        <CardMeta>12 runs</CardMeta>
        <CardAction>
          <EditButton />
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">The last run finished at 09:42.</p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">Cancel</Button>
        <Button>Run</Button>
      </CardFooter>
    </Card>
  ),
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const header = slot(canvasElement, 'card-header');
    const headerStyle = getComputedStyle(header);
    await expect(headerStyle.paddingTop).toBe('8px');
    await expect(headerStyle.paddingBottom).toBe('8px');
    await expect(headerStyle.paddingLeft).toBe('16px');
    await expect(headerStyle.paddingRight).toBe('16px');
    await expect(headerStyle.alignItems).toBe('center');
    await expect(headerStyle.borderBottomWidth).toBe('1px');

    const title = getComputedStyle(slot(canvasElement, 'card-title'));
    await expect(title.fontSize).toBe('16px');
    await expect(title.lineHeight).toBe('24px');
    await expect(title.fontWeight).toBe('600');

    const description = getComputedStyle(
      within(canvasElement).getByText('12 runs')
    );
    await expect(description.fontSize).toBe('12px');

    const content = getComputedStyle(slot(canvasElement, 'card-content'));
    await expect(content.paddingTop).toBe('16px');
    await expect(content.paddingLeft).toBe('16px');
    await expect(content.rowGap).toBe('12px');

    const footer = slot(canvasElement, 'card-footer');
    const footerStyle = getComputedStyle(footer);
    await expect(footerStyle.justifyContent).toMatch(/end/);
    await expect(footerStyle.borderTopWidth).toBe('1px');
    await expect(footerStyle.paddingTop).toBe('16px');
    await expect(footerStyle.paddingRight).toBe('16px');
    await expect(footerStyle.columnGap).toBe('8px');
    const last = footer.lastElementChild as HTMLElement;
    await expect(footer.getBoundingClientRect().right - 16).toBeCloseTo(
      last.getBoundingClientRect().right,
      0
    );
  },
};

const allVariantsParts = (
  <>
    <CardHeader>
      <CardTitle>Nightly export</CardTitle>
    </CardHeader>
    <CardContent>
      <CardDescription>Loads run events into analytics.events.</CardDescription>
      <p className="nx:m-0">The last run finished in 2m 14s.</p>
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
              <CardTitle>Retry policy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="nx:m-0">Failed runs retry twice.</p>
            </CardContent>
            <CardFooter>
              <Button variant="secondary">Cancel</Button>
              <Button>Save changes</Button>
            </CardFooter>
          </Card>
          <Card variant={variant} className="nx:w-[350px]">
            <CardHeader>
              <CardTitle>Warehouse connection</CardTitle>
              <CardAction>
                <EditButton />
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="nx:m-0">Syncs every hour from eu-west-1.</p>
            </CardContent>
          </Card>
          <div className="nx:flex nx:gap-4">
            <Card variant={variant} className="nx:w-[180px]">
              <CardContent>
                <CardDescription>Runs today</CardDescription>
                <p className={figureClasses}>128</p>
                <p className={captionClasses}>6 failed</p>
              </CardContent>
            </Card>
            <Card variant={variant} className="nx:w-[180px]">
              <CardContent>
                <CardDescription>Median duration</CardDescription>
                <p className={figureClasses}>2m 14s</p>
                <p className={captionClasses}>Last 7 days</p>
              </CardContent>
            </Card>
          </div>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll('[data-slot="card"]')
    ).toHaveLength(10);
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
    await expect(within(canvasElement).getByText('12 runs')).toHaveAttribute(
      'data-slot',
      'card-meta'
    );
    const content = slot(canvasElement, 'card-content');
    await expect(content).toHaveAttribute('data-padding', 'none');
    await expect(getComputedStyle(content).paddingTop).toBe('0px');
    const rows = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="card-row"]'
    );
    await expect(rows).toHaveLength(2);
    const first = getComputedStyle(rows[0] as Element);
    await expect(first.paddingTop).toBe('12px');
    await expect(first.paddingLeft).toBe('16px');
    await expect(first.borderBottomWidth).toBe('1px');
    await expect(getComputedStyle(rows[1] as Element).borderBottomWidth).toBe(
      '0px'
    );
    const row = rows[0] as HTMLElement;
    const end = row.lastElementChild as HTMLElement;
    await expect(end.getBoundingClientRect().right).toBeCloseTo(
      row.getBoundingClientRect().right - 16,
      0
    );
  },
};

export const SecondBody: Story = {
  render: () => (
    <Card className="nx:w-[350px]">
      <CardHeader>
        <CardTitle>Run settings</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="nx:m-0">Runs start at 02:00 UTC.</p>
      </CardContent>
      <CardContent>
        <p className="nx:m-0">Failed runs retry twice.</p>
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

/** A static card has no role, no tab stop and no pointer cursor. */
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
    const card = slot(canvasElement, 'card');
    await expect(canvas.queryByRole('region')).not.toBeInTheDocument();
    await expect(card).not.toHaveAttribute('tabindex');
    await expect(getComputedStyle(card).cursor).not.toBe('pointer');
    await userEvent.tab();
    await expect(
      canvas.getByRole('textbox', { name: 'Connection name' })
    ).toHaveFocus();
  },
};
