import {
  Badge,
  type BadgeProps,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
  Separator,
} from '@nxds/react';

import {
  BACKFILL_STATUS_LABELS,
  type BackfillData,
  type BackfillStatus,
} from '@/blocks/jobs/backfill/backfill-model';

const STATUS_VARIANTS: Record<BackfillStatus, BadgeProps['variant']> = {
  queued: 'secondary',
  running: 'information',
  paused: 'warning',
  done: 'success',
  warning: 'warning',
  failed: 'error',
};

export function NxdsBackfill({ data }: { data: BackfillData }) {
  const progress = Math.min(
    100,
    Math.max(0, (data.completed / data.total) * 100)
  );
  const metrics = [
    ['Rows', data.rows],
    ['Workers', data.workers],
    ['Failed', data.failed],
    ['Remaining', data.remaining],
  ];

  return (
    <article
      aria-label={`nxds backfill ${data.runId}`}
      className="nx:w-full nx:max-w-md"
    >
      <Card>
        <CardHeader>
          <CardTitle className="nx:wrap-anywhere">{data.title}</CardTitle>
          <CardDescription className="nx:wrap-anywhere">
            <code className="nx:typography-code-inline">{data.runId}</code>
          </CardDescription>
        </CardHeader>
        <CardContent className="nx:space-y-6">
          <div className="nx:space-y-3">
            <div className="nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:gap-2">
              <Badge
                variant={STATUS_VARIANTS[data.status]}
                fill="light"
                isCaps={false}
              >
                {BACKFILL_STATUS_LABELS[data.status]}
              </Badge>
              <span className="nx:typography-body-small nx:text-muted-foreground nx:wrap-anywhere">
                Elapsed {data.elapsed}
              </span>
            </div>
            <Progress
              value={progress}
              aria-label="Partitions"
              aria-valuetext={`${data.completed} of ${data.total} partitions`}
            />
            <p className="nx:m-0 nx:typography-body-small nx:text-muted-foreground">
              {data.completed.toLocaleString('en-US')} /{' '}
              {data.total.toLocaleString('en-US')} partitions
            </p>
          </div>
          <dl className="nx:m-0 nx:grid nx:grid-cols-2 nx:gap-4">
            {metrics.map(([label, value]) => (
              <div key={label} className="nx:min-w-0 nx:space-y-1">
                <dt className="nx:typography-body-small nx:text-muted-foreground">
                  {label}
                </dt>
                <dd className="nx:m-0 nx:typography-label-default nx:wrap-anywhere">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <Separator />
          <ol
            aria-label="Run steps"
            className="nx:m-0 nx:list-none nx:space-y-4 nx:p-0"
          >
            {data.steps.map((step, index) => (
              <li
                key={index}
                className="nx:flex nx:flex-wrap nx:items-start nx:justify-between nx:gap-2"
              >
                <div className="nx:min-w-0 nx:flex-1 nx:space-y-1">
                  <p className="nx:m-0 nx:typography-label-default nx:wrap-anywhere">
                    {step.label}
                  </p>
                  {step.detail && (
                    <p className="nx:m-0 nx:typography-code-inline nx:text-muted-foreground nx:wrap-anywhere">
                      {step.detail}
                    </p>
                  )}
                  {step.tab && (
                    <p className="nx:m-0 nx:typography-body-small nx:text-muted-foreground nx:wrap-anywhere">
                      {step.tab}
                    </p>
                  )}
                </div>
                <div className="nx:flex nx:flex-col nx:items-end nx:gap-1">
                  <Badge
                    variant={STATUS_VARIANTS[step.status]}
                    fill="light"
                    isCaps={false}
                  >
                    {BACKFILL_STATUS_LABELS[step.status]}
                  </Badge>
                  {step.duration && (
                    <span className="nx:typography-body-small nx:text-muted-foreground nx:wrap-anywhere">
                      {step.duration}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </CardContent>
        <CardFooter className="nx:flex-wrap">
          <Button
            disabled={data.status !== 'running' && data.status !== 'paused'}
          >
            {data.status === 'paused' ? 'Resume run' : 'Pause run'}
          </Button>
          <span className="nx:typography-body-small nx:text-muted-foreground">
            Visual preview
          </span>
        </CardFooter>
      </Card>
    </article>
  );
}
