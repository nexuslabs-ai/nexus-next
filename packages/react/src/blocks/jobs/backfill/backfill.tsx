'use client';

import { type CSSProperties, useEffect, useId, useRef } from 'react';

import { Button } from '../../../components/button/button';
import { Card } from '../../../components/card/card';

import {
  BACKFILL_STATUS_LABELS,
  type BackfillData,
  type BackfillPalette,
  type BackfillStatus,
  SODIUM_BACKFILL,
  SODIUM_MONO,
  SODIUM_PALETTES,
} from './backfill-model';

export interface BackfillProps {
  data?: BackfillData;
  palette?: BackfillPalette;
  font?: string;
  headingFont?: string;
  codeFont?: string;
  fontSize?: number;
  codeFontSize?: number;
  width?: number;
  elevated?: boolean;
  spacing?: number;
  reduceMotion?: boolean;
  motionDuration?: number;
  /** Emits the action; the consumer owns the run. */
  onPause?: () => void;
}

function statusColor(status: BackfillStatus, palette: BackfillPalette) {
  if (status === 'done') return palette.success;
  if (status === 'warning') return palette.warning;
  if (status === 'failed') return palette.failure;
  if (status === 'queued') return palette.muted;
  return palette.text;
}

export function ScrambledText({
  text,
  still,
  duration,
}: {
  text: string;
  still: boolean;
  duration: number;
}) {
  const glyphs = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = glyphs.current;
    if (!element || still) return;
    const start = performance.now();
    let frame = 0;
    function draw(now: number) {
      if (!element) return;
      const progress = Math.min(1, (now - start) / duration);
      const count = Math.floor(text.length * progress);
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      element.textContent = [...text]
        .map((letter, index) =>
          index < count || letter === ' '
            ? letter
            : alphabet[
                (index + Math.floor((now - start) / 40)) % alphabet.length
              ]
        )
        .join('');
      if (progress < 1) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      element.textContent = text;
    };
  }, [text, still, duration]);
  return (
    <span className="nx:relative nx:min-w-0 nx:truncate">
      <span className="nx:invisible" aria-hidden="true">
        {text}
      </span>
      <span
        ref={glyphs}
        aria-hidden="true"
        className="nx:absolute nx:inset-0 nx:truncate"
      >
        {text}
      </span>
      <span className="nx:sr-only">{text}</span>
    </span>
  );
}

export function StatusMark({
  status,
  still,
  duration,
  horizontal = false,
}: {
  status: BackfillStatus;
  still: boolean;
  duration: number;
  horizontal?: boolean;
}) {
  const lit = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (still || status !== 'running' || !lit.current) return;
    const animation = lit.current.animate(
      [
        { transform: 'translate(0,0)', easing: 'steps(1, end)' },
        { transform: 'translate(5px,0)', easing: 'steps(1, end)' },
        {
          transform: horizontal ? 'translate(10px,0)' : 'translate(5px,5px)',
          easing: 'steps(1, end)',
        },
        {
          transform: horizontal ? 'translate(15px,0)' : 'translate(0,5px)',
          easing: 'steps(1, end)',
        },
        { transform: 'translate(0,0)', easing: 'steps(1, end)' },
      ],
      { duration, iterations: Infinity }
    );
    return () => animation.cancel();
  }, [still, status, duration, horizontal]);

  if (status === 'running')
    return (
      <span
        aria-hidden="true"
        className="nx:relative nx:grid nx:size-[8px] nx:shrink-0 nx:grid-cols-2 nx:gap-[2px]"
        style={
          horizontal
            ? { width: 18, height: 3, gridTemplateColumns: 'repeat(4, 3px)' }
            : undefined
        }
      >
        {[0, 1, 2, 3].map((cell) => (
          <span
            key={cell}
            className="nx:size-[3px] nx:bg-current nx:opacity-30"
          />
        ))}
        <span
          ref={lit}
          className="nx:absolute nx:top-0 nx:left-0 nx:size-[3px] nx:bg-current"
        />
      </span>
    );
  if (status === 'paused')
    return (
      <span
        aria-hidden="true"
        className="nx:flex nx:size-[8px] nx:shrink-0 nx:justify-between nx:px-px"
      >
        <span className="nx:w-[2px] nx:bg-current" />
        <span className="nx:w-[2px] nx:bg-current" />
      </span>
    );
  if (status === 'queued')
    return (
      <span
        aria-hidden="true"
        className="nx:flex nx:size-[8px] nx:shrink-0 nx:items-center nx:justify-center nx:border nx:border-current"
      >
        <span className="nx:size-[2px] nx:bg-current" />
      </span>
    );
  if (status === 'warning')
    return (
      <span
        aria-hidden="true"
        className="nx:flex nx:size-[8px] nx:shrink-0 nx:items-end nx:border nx:border-current"
      >
        <span className="nx:h-1/2 nx:w-full nx:bg-current" />
      </span>
    );
  return (
    <span
      aria-hidden="true"
      className="nx:block nx:size-[8px] nx:shrink-0 nx:bg-current"
      style={{
        transform: status === 'failed' ? 'rotate(45deg) scale(.75)' : undefined,
      }}
    />
  );
}

/** A controlled backfill summary with segmented progress and connected steps. */
export function Backfill({
  data = SODIUM_BACKFILL,
  palette = SODIUM_PALETTES.light,
  font = SODIUM_MONO,
  headingFont = font,
  codeFont = font,
  fontSize = 12,
  codeFontSize = 12,
  width = 384,
  elevated = false,
  spacing = 1,
  reduceMotion = false,
  motionDuration = 800,
  onPause,
}: BackfillProps) {
  const root = useRef<HTMLDivElement>(null);
  const progressId = useId();
  const maximum = Number.isFinite(data.total) ? Math.max(1, data.total) : 1;
  const completed = Number.isFinite(data.completed)
    ? Math.min(maximum, Math.max(0, data.completed))
    : 0;
  const inset = 12 * spacing;
  const label: CSSProperties = {
    fontSize,
    lineHeight: `${fontSize + 4}px`,
    letterSpacing: '.06em',
    textTransform: 'uppercase',
    fontWeight: 400,
  };
  const code: CSSProperties = {
    fontFamily: codeFont,
    fontSize: codeFontSize,
    lineHeight: `${codeFontSize + 4}px`,
    letterSpacing: 0,
  };
  const rule: CSSProperties = {
    borderColor: palette.border,
    borderWidth: 'var(--nx-borderwidth-default, 1px)',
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
      data-slot="backfill"
      className="nx:flex nx:w-full nx:min-w-0 nx:flex-col"
      style={{
        maxWidth: width,
        gap: 16 * spacing,
        color: palette.text,
        fontFamily: font,
        fontWeight: 400,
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
            padding: `8px ${inset}px`,
            gap: 12 * spacing,
            background: palette.panel,
            borderBottom: `var(--nx-borderwidth-default, 1px) solid ${palette.border}`,
          }}
        >
          <h2
            className="nx:m-0 nx:min-w-0 nx:flex-1 nx:break-words"
            style={{
              fontFamily: headingFont,
              fontSize: fontSize + 1,
              lineHeight: `${fontSize + 8}px`,
            }}
          >
            {data.title}
          </h2>
          <span
            className="nx:inline-flex nx:items-center nx:gap-[8px]"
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
            className="nx:flex nx:flex-wrap nx:items-baseline nx:justify-between nx:gap-[8px]"
            style={{ marginBottom: 8 * spacing }}
          >
            <span id={progressId} style={{ ...label, color: palette.muted }}>
              Partitions
            </span>
            <span
              style={{
                ...code,
                fontSize: codeFontSize + 1,
                lineHeight: `${codeFontSize + 8}px`,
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
            className="nx:h-[8px] nx:w-full nx:overflow-hidden"
            style={{
              background: palette.border,
              maskImage:
                'repeating-linear-gradient(to right, #000 0 4px, transparent 4px 6px)',
            }}
          >
            <div
              className="nx:h-full"
              style={{
                width: `${(completed / maximum) * 100}%`,
                background:
                  data.status === 'failed' ? palette.failure : palette.text,
                transition: reduceMotion ? 'none' : 'width 240ms linear',
              }}
            />
          </div>
        </div>
        <dl
          className="nx:m-0 nx:grid nx:grid-cols-2"
          style={{
            borderTop: `var(--nx-borderwidth-default, 1px) solid ${palette.border}`,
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
                    ? `var(--nx-borderwidth-default, 1px) solid ${palette.border}`
                    : undefined,
                borderBottom:
                  index < 2
                    ? `var(--nx-borderwidth-default, 1px) solid ${palette.border}`
                    : undefined,
              }}
            >
              <dt style={{ ...label, color: palette.muted, marginBottom: 2 }}>
                {name}
              </dt>
              <dd
                className="nx:m-0 nx:break-words"
                style={{
                  ...code,
                  fontSize: codeFontSize + 1,
                  lineHeight: `${codeFontSize + 8}px`,
                }}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div
          className="nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:gap-[8px]"
          style={{
            padding: inset,
            borderTop: `var(--nx-borderwidth-default, 1px) solid ${palette.border}`,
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
            className="nx:relative nx:overflow-hidden nx:active:scale-100 nx:before:pointer-events-none nx:before:absolute nx:before:inset-0 nx:before:bg-linear-to-t nx:before:from-[rgb(255_255_255/0.3)] nx:before:to-transparent nx:before:opacity-0 nx:before:transition-opacity nx:hover:before:opacity-100 nx:active:before:opacity-0"
            style={{
              ...label,
              height: 'auto',
              minHeight: 26 * spacing,
              padding: '4px 10px',
              background: palette.button,
              color: palette.buttonText,
              borderColor: palette.buttonBorder,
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
        style={{ gap: 20 * spacing, paddingLeft: 16 }}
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
                    left: -12,
                    top: 16,
                    height: `calc(100% + ${20 * spacing + 1}px)`,
                    borderColor: palette.connector,
                  }}
                />
              )}
              <span
                aria-hidden="true"
                data-backfill-enter="line"
                className="nx:absolute nx:flex nx:w-[12px] nx:items-center"
                style={{ right: '100%', top: 16 }}
              >
                <span
                  className="nx:flex-1 nx:border-t nx:border-dashed"
                  style={{ borderColor: palette.connector }}
                />
                <span
                  className="nx:size-[4px]"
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
                    className="nx:absolute nx:bottom-full nx:left-[-1px] nx:flex nx:max-w-full nx:items-center nx:gap-[6px] nx:border nx:px-[6px]"
                    style={{
                      ...label,
                      fontSize: fontSize - 1,
                      lineHeight: `${fontSize + 2}px`,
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
                  className="nx:flex nx:flex-wrap nx:items-center nx:gap-x-[12px] nx:gap-y-[2px] nx:@min-[22rem]/step:flex-nowrap"
                  style={{ minHeight: 32 * spacing, padding: `6px ${inset}px` }}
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
                  <span className="nx:ml-auto nx:flex nx:shrink-0 nx:items-center nx:gap-[12px]">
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
