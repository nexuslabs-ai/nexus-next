'use client';
import { type CSSProperties, useEffect, useId, useRef } from 'react';

import { Button, Card } from '@nxds/react';

import {
  type BackfillProps,
  ScrambledText,
  StatusMark,
} from '@/blocks/jobs/backfill/backfill';
import {
  BACKFILL_STATUS_LABELS,
  type BackfillStatus,
  SODIUM_BACKFILL,
} from '@/blocks/jobs/backfill/backfill-model';

const palette = {
  page: 'var(--nx-color-background)',
  panel: 'var(--nx-color-container)',
  text: 'var(--nx-color-foreground)',
  muted: 'var(--nx-color-muted-foreground)',
  border: 'var(--nx-color-border-default)',
  connector: 'var(--nx-color-muted-foreground)',
  accentText: 'var(--nx-color-primary-subtle-foreground)',
  accentEdge: 'var(--nx-color-primary-border)',
  selected: 'var(--nx-color-primary-subtle)',
  success: 'var(--nx-color-success-subtle-foreground)',
  warning: 'var(--nx-color-warning-subtle-foreground)',
  failure: 'var(--nx-color-error-subtle-foreground)',
};
function statusColor(status: BackfillStatus, colors: typeof palette) {
  if (status === 'done') return colors.success;
  if (status === 'warning') return colors.warning;
  if (status === 'failed') return colors.failure;
  if (status === 'queued') return colors.muted;
  return colors.text;
}

/** A controlled backfill summary with segmented progress and connected steps. */
export function SodiumTokenBackfill({
  data = SODIUM_BACKFILL,
  width = 384,
  elevated = false,
  spacing = 1,
  reduceMotion = false,
  motionDuration = 800,
  onPause,
}: Pick<
  BackfillProps,
  | 'data'
  | 'width'
  | 'elevated'
  | 'spacing'
  | 'reduceMotion'
  | 'motionDuration'
  | 'onPause'
>) {
  const root = useRef<HTMLDivElement>(null);
  const progressId = useId();
  const maximum = Number.isFinite(data.total) ? Math.max(1, data.total) : 1;
  const completed = Number.isFinite(data.completed)
    ? Math.min(maximum, Math.max(0, data.completed))
    : 0;
  const space = (step: string) =>
    `calc(var(--nx-spacing-${step}) * ${spacing})`;
  const inset = space('3');
  const font = 'var(--nx-typography-family-font-mono)';
  const headingFont = font;
  const codeFont = font;
  const fontSize = 'var(--nx-typography-size-xs)';
  const codeFontSize = fontSize;
  const label: CSSProperties = {
    fontSize,
    lineHeight: 'var(--nx-typography-line-height-xs)',
    letterSpacing: '.06em',
    textTransform: 'uppercase',
    fontWeight: 'var(--nx-typography-weight-normal)',
  };
  const code: CSSProperties = {
    fontFamily: codeFont,
    fontSize: codeFontSize,
    lineHeight: 'var(--nx-typography-line-height-xs)',
    letterSpacing: 0,
  };
  const rule: CSSProperties = {
    borderColor: palette.border,
    borderWidth: 'var(--nx-borderwidth-default)',
  };

  useEffect(() => {
    if (reduceMotion || !root.current) return;
    const animations = Array.from(
      root.current.querySelectorAll<HTMLElement>('[data-backfill-enter]')
    ).map((element, index) =>
      element.animate(
        [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }],
        {
          duration: motionDuration / 2,
          delay: (index * motionDuration) / 8,
          easing:
            element.dataset.backfillEnter === 'text'
              ? 'steps(12, end)'
              : 'linear',
          fill: 'backwards',
        }
      )
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [reduceMotion, motionDuration]);

  const metrics = [
    ['Rows', data.rows],
    ['Workers', data.workers],
    ['Failed', data.failed],
    ['Left', data.remaining],
  ];

  return (
    <div
      ref={root}
      data-slot="token-backfill"
      className="nx:flex nx:w-full nx:min-w-0 nx:flex-col"
      style={{
        maxWidth: width,
        gap: space('4'),
        color: palette.text,
        fontFamily: font,
        fontWeight: 'var(--nx-typography-weight-normal)',
      }}
    >
      <Card
        role="region"
        aria-label={`Backfill ${data.runId}`}
        className="nx:rounded-base nx:shadow-sm"
        style={{
          ...rule,
          background: palette.page,
          color: palette.text,
          boxShadow: elevated ? undefined : 'none',
        }}
      >
        <div
          className="nx:flex nx:flex-wrap nx:items-center"
          style={{
            minHeight: 38 * spacing,
            padding: `${space('2')} ${inset}`,
            gap: space('3'),
            background: palette.panel,
            borderBottom: `var(--nx-borderwidth-default) solid ${palette.border}`,
          }}
        >
          <h2
            className="nx:m-0 nx:min-w-0 nx:flex-1 nx:break-words"
            style={{
              fontFamily: headingFont,
              fontSize: 'calc(var(--nx-typography-size-xs) + 1px)',
              lineHeight: 'var(--nx-typography-line-height-sm)',
            }}
          >
            {data.title}
          </h2>
          <span
            className="nx:inline-flex nx:items-center nx:gap-2"
            style={{ ...label, color: statusColor(data.status, palette) }}
          >
            <StatusMark
              status={data.status}
              still={reduceMotion}
              duration={motionDuration}
            />
            {BACKFILL_STATUS_LABELS[data.status]}
          </span>
          <span style={{ ...code, color: palette.muted }}>{data.elapsed}</span>
        </div>
        <div style={{ padding: inset }}>
          <div
            className="nx:flex nx:flex-wrap nx:items-baseline nx:justify-between nx:gap-2"
            style={{ marginBottom: space('2') }}
          >
            <span id={progressId} style={{ ...label, color: palette.muted }}>
              Partitions
            </span>
            <span
              style={{
                ...code,
                fontSize: 'calc(var(--nx-typography-size-xs) + 1px)',
                lineHeight: 'var(--nx-typography-line-height-sm)',
              }}
            >
              {completed.toLocaleString('en-US')} /{' '}
              {maximum.toLocaleString('en-US')}
            </span>
          </div>
          <div
            role="progressbar"
            aria-labelledby={progressId}
            aria-valuemin={0}
            aria-valuemax={maximum}
            aria-valuenow={completed}
            aria-valuetext={`${completed} of ${maximum} partitions`}
            className="nx:h-2 nx:w-full nx:overflow-hidden"
            style={{
              background: palette.border,
              maskImage:
                'repeating-linear-gradient(to right, currentColor 0 var(--nx-spacing-1), transparent var(--nx-spacing-1) calc(var(--nx-spacing-1) + var(--nx-spacing-0_5)))',
            }}
          >
            <div
              className="nx:h-full"
              style={{
                width: `${(completed / maximum) * 100}%`,
                background:
                  data.status === 'failed' ? palette.failure : palette.text,
                transition: reduceMotion
                  ? 'none'
                  : 'width var(--nx-motion-duration-moderate) var(--nx-motion-ease-linear)',
              }}
            />
          </div>
        </div>
        <dl
          className="nx:m-0 nx:grid nx:grid-cols-2"
          style={{
            borderTop: `var(--nx-borderwidth-default) solid ${palette.border}`,
          }}
        >
          {metrics.map(([name, value], index) => (
            <div
              key={name}
              className="nx:min-w-0"
              style={{
                padding: inset,
                borderRight:
                  index % 2 === 0
                    ? `var(--nx-borderwidth-default) solid ${palette.border}`
                    : undefined,
                borderBottom:
                  index < 2
                    ? `var(--nx-borderwidth-default) solid ${palette.border}`
                    : undefined,
              }}
            >
              <dt
                style={{
                  ...label,
                  color: palette.muted,
                  marginBottom: space('0_5'),
                }}
              >
                {name}
              </dt>
              <dd
                className="nx:m-0 nx:break-words"
                style={{
                  ...code,
                  fontSize: 'calc(var(--nx-typography-size-xs) + 1px)',
                  lineHeight: 'var(--nx-typography-line-height-sm)',
                }}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div
          className="nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:gap-2"
          style={{
            padding: inset,
            borderTop: `var(--nx-borderwidth-default) solid ${palette.border}`,
          }}
        >
          <span
            className="nx:min-w-0 nx:break-all"
            style={{ ...code, color: palette.muted }}
          >
            {data.runId}
          </span>
          <Button
            type="button"
            size="sm"
            onClick={onPause}
            aria-label={
              onPause
                ? undefined
                : `${data.status === 'paused' ? 'Resume' : 'Pause'} run (visual preview)`
            }
            className="nx:relative nx:overflow-hidden nx:active:scale-100 nx:bg-primary-subtle nx:text-primary-subtle-foreground nx:border-primary-border nx:hover:bg-primary-subtle-hover nx:active:bg-primary-subtle-active"
            style={{
              ...label,
              height: 'auto',
              minHeight: 26 * spacing,
              padding: `${space('1')} ${space('2_5')}`,
              outlineColor: palette.accentText,
            }}
          >
            {data.status === 'paused' ? 'Resume run' : 'Pause run'}
          </Button>
        </div>
      </Card>
      <ol
        aria-label={`Steps of ${data.runId}`}
        className="nx:m-0 nx:flex nx:list-none nx:flex-col nx:p-0"
        style={{ gap: space('5'), paddingLeft: space('4') }}
      >
        {data.steps.map((step, index) => {
          const active = ['running', 'warning', 'failed'].includes(step.status);
          return (
            <li
              key={index}
              className="nx:relative nx:min-w-0"
              aria-label={`${step.label}: ${BACKFILL_STATUS_LABELS[step.status]}`}
            >
              {index < data.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  data-backfill-enter="line"
                  className="nx:absolute nx:w-0 nx:border-l nx:border-dashed"
                  style={{
                    left: `calc(-1 * ${space('3')})`,
                    top: space('4'),
                    height: `calc(100% + ${space('5')} + var(--nx-borderwidth-default))`,
                    borderColor: palette.connector,
                  }}
                />
              )}
              <span
                aria-hidden="true"
                data-backfill-enter="line"
                className="nx:absolute nx:flex nx:w-3 nx:items-center"
                style={{ right: '100%', top: space('4') }}
              >
                <span
                  className="nx:flex-1 nx:border-t nx:border-dashed"
                  style={{ borderColor: palette.connector }}
                />
                <span
                  className="nx:size-1"
                  style={{ background: palette.connector }}
                />
              </span>
              <div
                className="nx:relative nx:@container/step nx:rounded-base nx:border"
                style={{
                  ...rule,
                  background: palette.page,
                  borderColor: active ? palette.connector : palette.border,
                }}
              >
                {active && (
                  <span
                    className="nx:absolute nx:bottom-full nx:flex nx:max-w-full nx:items-center nx:gap-1.5 nx:border nx:px-1.5"
                    style={{
                      ...label,
                      left: 'calc(-1 * var(--nx-borderwidth-default))',
                      fontSize: 'var(--nx-typography-size-xxs)',
                      lineHeight:
                        'calc(var(--nx-typography-line-height-xs) - 2px)',
                      color:
                        step.status === 'running'
                          ? palette.accentText
                          : statusColor(step.status, palette),
                      background: palette.selected,
                      borderColor: palette.accentEdge,
                    }}
                  >
                    {step.status === 'running' && (
                      <StatusMark
                        status="running"
                        still={reduceMotion}
                        duration={motionDuration}
                        horizontal
                      />
                    )}
                    <ScrambledText
                      text={step.tab || BACKFILL_STATUS_LABELS[step.status]}
                      still={reduceMotion}
                      duration={motionDuration / 2}
                    />
                  </span>
                )}
                <div
                  className="nx:flex nx:flex-wrap nx:items-center nx:gap-x-3 nx:gap-y-0.5 nx:@min-[22rem]/step:flex-nowrap"
                  style={{
                    minHeight: space('8'),
                    padding: `${space('1_5')} ${inset}`,
                  }}
                >
                  <span
                    data-backfill-enter="text"
                    className="nx:min-w-0 nx:break-words"
                    style={{
                      ...label,
                      color:
                        step.status === 'queued' ? palette.muted : palette.text,
                    }}
                  >
                    [{step.label}]
                  </span>
                  {step.detail && (
                    <span
                      className="nx:order-last nx:min-w-0 nx:basis-full nx:break-all nx:@min-[22rem]/step:order-none nx:@min-[22rem]/step:flex-1 nx:@min-[22rem]/step:basis-auto nx:@min-[22rem]/step:truncate"
                      style={{ ...code, color: palette.muted }}
                    >
                      {step.detail}
                    </span>
                  )}
                  <span className="nx:ml-auto nx:flex nx:shrink-0 nx:items-center nx:gap-3">
                    {step.duration && (
                      <span style={{ ...code, color: palette.muted }}>
                        {step.duration}
                      </span>
                    )}
                    {!active && (
                      <span
                        style={{
                          ...label,
                          color: statusColor(step.status, palette),
                        }}
                      >
                        {BACKFILL_STATUS_LABELS[step.status]}
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
