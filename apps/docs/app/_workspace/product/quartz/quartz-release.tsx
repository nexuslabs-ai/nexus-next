'use client';

import type { CSSProperties, ReactNode } from 'react';

import { Badge, Button, Card, Progress } from '@nxds/react';

import { quartzAction, type QuartzExperiment } from './model';

interface QuartzPalette {
  canvas: string;
  page: string;
  frame: string;
  text: string;
  secondary: string;
  muted: string;
  edge: string;
  row: string;
  control: string;
  primary: string;
  onPrimary: string;
  tint: string;
  tintText: string;
  error: string;
  warning: string;
  track: string;
  focus: string;
}

export const QUARTZ_PALETTES: Record<'light' | 'dark', QuartzPalette> = {
  light: {
    canvas: 'oklch(99.1% .002 250)',
    page: 'oklch(99.7% .001 250)',
    frame: 'oklch(97.445% .00265 252.75)',
    text: 'oklch(20% .024 262)',
    secondary: 'oklch(20% .024 262 / .8)',
    muted: 'oklch(20% .024 262 / .66)',
    edge: 'oklch(20% .024 262 / .14)',
    row: 'oklch(20% .024 262 / .08)',
    control: 'oklch(20% .024 262 / .16)',
    primary: 'oklch(20% .024 262)',
    onPrimary: 'oklch(99.7% .001 250)',
    tint: 'lab(86.7322% 6.56956 -17.4649)',
    tintText: 'lab(27.3364% 9.60857 -21.1124)',
    error: 'oklch(51% .18 26)',
    warning: 'oklch(62% .132 68)',
    track: 'oklch(20% .024 262 / .07)',
    focus: 'oklch(20% .024 262)',
  },
  dark: {
    canvas: 'oklch(15% .014 262)',
    page: 'oklch(18.5% .016 262)',
    frame: 'oklch(21.25% .0171 262)',
    text: 'oklch(96.5% .006 250)',
    secondary: 'oklch(96.5% .006 250 / .8)',
    muted: 'oklch(96.5% .006 250 / .66)',
    edge: 'oklch(96.5% .006 250 / .2)',
    row: 'oklch(96.5% .006 250 / .08)',
    control: 'oklch(96.5% .006 250 / .16)',
    primary: 'oklch(96.5% .006 250)',
    onPrimary: 'oklch(18.5% .016 262)',
    tint: 'lab(18.271% 6.84133 -15.3603)',
    tintText: 'lab(85.5158% 7.30175 -19.1742)',
    error: 'lab(70.824% 43.4731 25.5537)',
    warning: 'lab(76.444% 25.6963 64.5054)',
    track: 'oklch(96.5% .006 250 / .07)',
    focus: 'oklch(96.5% .006 250)',
  },
};

export const NXDS_QUARTZ_PALETTE: QuartzPalette = {
  canvas: 'var(--nx-color-background)',
  page: 'var(--nx-color-container)',
  frame: 'var(--nx-color-secondary-background)',
  text: 'var(--nx-color-foreground)',
  secondary: 'var(--nx-color-foreground)',
  muted: 'var(--nx-color-muted-foreground)',
  edge: 'var(--nx-color-border-default)',
  row: 'var(--nx-color-border-default)',
  control: 'var(--nx-color-border-default)',
  primary: 'var(--nx-color-foreground)',
  onPrimary: 'var(--nx-color-background)',
  tint: 'var(--nx-color-primary-subtle)',
  tintText: 'var(--nx-color-primary-subtle-foreground)',
  error: 'var(--nx-color-error-subtle-foreground)',
  warning: 'var(--nx-color-warning-background)',
  track: 'var(--nx-color-control-background)',
  focus: 'var(--nx-color-focus-default)',
};

const label: CSSProperties = {
  fontSize: 'var(--nx-typography-size-sm)',
  lineHeight: 'var(--nx-typography-line-height-xs)',
  fontWeight: 'var(--nx-typography-weight-normal)',
};
const small: CSSProperties = {
  fontSize: 'calc(var(--nx-typography-size-xs) + 1px)',
  lineHeight: '18px',
  fontWeight: 380,
};
const frameRadius = 'calc(var(--nx-radius-lg) + var(--nx-spacing-1))';

function QuartzPanel({
  title,
  meta,
  palette,
  children,
  footer,
}: {
  title: string;
  meta?: ReactNode;
  palette: QuartzPalette;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <Card
      role="region"
      aria-label={title}
      className="nx:relative nx:flex nx:min-w-0 nx:flex-col nx:border-0 nx:shadow-none"
      style={{
        backgroundColor: palette.frame,
        color: palette.text,
        borderRadius: frameRadius,
      }}
    >
      <span
        aria-hidden="true"
        className="nx:pointer-events-none nx:absolute nx:inset-0 nx:z-10 nx:border-default nx:rounded-[inherit]"
        style={{ borderColor: palette.edge }}
      />
      <header
        data-slot="quartz-panel-header"
        className="nx:flex nx:min-h-10 nx:min-w-0 nx:items-center nx:gap-2 nx:px-4"
      >
        <h2
          className="nx:m-0 nx:min-w-0 nx:truncate"
          style={label}
          title={title}
        >
          {title}
        </h2>
        {meta}
      </header>
      <div
        data-slot="quartz-panel-body"
        className="nx:relative nx:mx-1 nx:flex nx:min-w-0 nx:flex-col nx:overflow-hidden nx:rounded-lg"
        style={{
          backgroundColor: palette.page,
          marginBottom: footer ? 0 : 'var(--nx-spacing-1)',
        }}
      >
        <span
          aria-hidden="true"
          className="nx:pointer-events-none nx:absolute nx:inset-0 nx:z-10 nx:rounded-[inherit] nx:border-default"
          style={{ borderColor: palette.row }}
        />
        {children}
      </div>
      {footer && (
        <footer
          data-slot="quartz-panel-footer"
          className="nx:flex nx:min-h-11 nx:flex-wrap nx:items-center nx:justify-end nx:gap-2 nx:py-2 nx:pr-2 nx:pl-4"
        >
          {footer}
        </footer>
      )}
    </Card>
  );
}

function QuartzButton({
  children,
  primary = false,
  disabled,
  palette,
  material,
  onClick,
}: {
  children: ReactNode;
  primary?: boolean;
  disabled?: boolean;
  palette: QuartzPalette;
  material: boolean;
  onClick: () => void;
}) {
  const shadow = primary
    ? `inset 0 2px 0 -1px rgb(255 255 255 / .2), inset 0 -2px 0 -1px rgb(0 0 0 / .3), inset 0 0 0 1px ${palette.control}, 0 1px 1px ${palette.control}, 0 2px 5px -2px ${palette.control}`
    : `inset 0 0 0 1px ${palette.control}, 0 1px 2px -1px ${palette.control}`;
  return (
    <Button
      size="sm"
      variant={primary ? 'default' : 'secondary'}
      disabled={disabled}
      onClick={onClick}
      className="nx:h-7 nx:max-w-full nx:border-0 nx:rounded-lg nx:px-3 nx:active:scale-[.98] nx:disabled:opacity-40"
      style={{
        ...label,
        color: primary ? palette.onPrimary : palette.text,
        backgroundColor: primary ? palette.primary : palette.page,
        backgroundImage:
          material && primary
            ? `linear-gradient(color-mix(in oklch, ${palette.primary}, white 16%), color-mix(in oklch, ${palette.primary}, black 6%))`
            : undefined,
        boxShadow: material ? shadow : undefined,
        outlineColor: palette.focus,
      }}
    >
      {children}
    </Button>
  );
}

function StepMark({ kind }: { kind: 'done' | 'paused' | 'failed' | 'queued' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="nx:size-3 nx:shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {kind === 'done' && <path d="m3 8 3 3 7-9" />}
      {kind === 'paused' && <path d="M5 3v10M11 3v10" strokeWidth="3" />}
      {kind === 'failed' && <path d="m3 3 10 10M13 3 3 13" />}
      {kind === 'queued' && <path d="M6 2a6 6 0 1 0 4 0" />}
    </svg>
  );
}

export function QuartzRelease({
  experiment,
  palette,
  onChange,
}: {
  experiment: QuartzExperiment;
  palette: QuartzPalette;
  onChange: (next: QuartzExperiment) => void;
}) {
  const rolledBack = experiment.state === 'rolled-back';
  const paused = experiment.state === 'paused';
  const remaining = rolledBack ? 0 : experiment.seconds;
  const steps = [
    {
      title: 'Draft',
      meta: '',
      detail: 'Saved v14, shorter refund replies',
      status: 'OK',
      time: '21.0s',
      kind: 'done' as const,
    },
    {
      title: 'Canary',
      meta: '10%',
      detail: rolledBack
        ? 'Conversations went back to v13'
        : '10% of conversations since 14:02',
      status: rolledBack ? 'Rolled back' : paused ? 'Paused' : 'Running',
      time: '2m 22s',
      kind: paused ? ('paused' as const) : ('queued' as const),
    },
    {
      title: 'Evals',
      meta: '2 of 3',
      detail: 'refund-policy scored 37 of 40',
      status: 'Failed',
      time: '1m 23s',
      kind: 'failed' as const,
    },
    {
      title: 'Everyone',
      meta: '',
      detail: rolledBack
        ? 'v13 stays live'
        : paused
          ? 'Starts when the canary resumes'
          : 'Waiting for the canary',
      status: rolledBack ? 'Skipped' : 'Queued',
      time: '',
      kind: 'queued' as const,
    },
  ];
  function rollback() {
    onChange(quartzAction(experiment, 'rolled-back'));
  }
  function toggleRollout() {
    onChange(quartzAction(experiment, paused ? 'running' : 'paused'));
  }
  return (
    <section
      aria-label="Quartz prompt release"
      data-slot="quartz-release"
      className="nx:flex nx:w-full nx:flex-col nx:gap-3"
      style={{
        maxWidth: 'calc(var(--nx-spacing-96) + var(--nx-spacing-16))',
        fontSize: 'var(--nx-typography-size-sm)',
        lineHeight: 'var(--nx-typography-line-height-sm)',
        fontWeight: 340,
        color: palette.text,
      }}
    >
      <QuartzPanel
        title={experiment.title}
        palette={palette}
        meta={
          <Badge
            isCaps={false}
            className="nx:h-5 nx:rounded-md nx:border-0 nx:px-1.5 nx:py-0.5"
            style={{
              fontSize: 'var(--nx-typography-size-xs)',
              lineHeight: 'var(--nx-typography-line-height-xs)',
              fontWeight: 'var(--nx-typography-weight-normal)',
              backgroundColor: palette.tint,
              color: palette.tintText,
            }}
          >
            v14
          </Badge>
        }
        footer={
          <>
            <QuartzButton
              palette={palette}
              material={experiment.material}
              disabled={rolledBack}
              onClick={rollback}
            >
              Roll back
            </QuartzButton>
            <QuartzButton
              primary
              palette={palette}
              material={experiment.material}
              disabled={rolledBack}
              onClick={toggleRollout}
            >
              {!paused && !rolledBack ? 'Pause rollout' : 'Resume rollout'}
            </QuartzButton>
          </>
        }
      >
        <div
          className="nx:flex nx:flex-wrap nx:items-center nx:gap-x-3 nx:gap-y-1 nx:px-3 nx:py-3"
          style={small}
        >
          <span
            className="nx:min-w-0 nx:truncate"
            title={experiment.description}
          >
            {experiment.description}
          </span>
          <span
            className="nx:flex nx:flex-wrap nx:gap-x-3 nx:tabular-nums"
            style={{ color: palette.muted }}
          >
            <span>14:02</span>
            <span>2m 43s</span>
          </span>
        </div>
        <p
          aria-live="polite"
          className="nx:m-0 nx:px-3 nx:pb-3"
          style={{ color: palette.secondary }}
        >
          {rolledBack ? (
            <>
              Rolled back to <span style={{ color: palette.text }}>v13</span>.
              Conversations are back on the previous release.
            </>
          ) : (
            <>
              {paused ? 'Paused' : 'Running'} at 10% of conversations after the{' '}
              <span style={{ color: palette.text }}>refund-policy</span> eval
              scored 37 of 40.
            </>
          )}
        </p>
        {experiment.error && (
          <p
            role="alert"
            className="nx:m-0 nx:px-3 nx:pb-3"
            style={{ ...small, color: palette.error }}
          >
            Simulated service error. Turn off the error control and try again.
          </p>
        )}
      </QuartzPanel>
      <QuartzPanel
        title="Rollout"
        palette={palette}
        meta={
          <span
            style={{ ...label, color: palette.muted }}
            className="nx:tabular-nums"
          >
            {rolledBack ? '0%' : '10%'}
          </span>
        }
      >
        <ol aria-label="Rollout steps" className="nx:m-0 nx:list-none nx:p-0">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="nx:relative nx:flex nx:min-h-14 nx:items-center nx:gap-3 nx:px-3 nx:py-2"
            >
              <span
                aria-hidden="true"
                className="nx:absolute nx:left-5 nx:w-px nx:-translate-x-1/2"
                style={{
                  backgroundColor: palette.control,
                  top: index === 0 ? '50%' : 0,
                  bottom: index === steps.length - 1 ? '50%' : 0,
                }}
              />
              <span
                className="nx:relative nx:flex nx:size-4 nx:shrink-0 nx:items-center nx:justify-center"
                style={{
                  backgroundColor: palette.page,
                  color: step.kind === 'failed' ? palette.error : palette.muted,
                }}
              >
                <StepMark kind={step.kind} />
              </span>
              <span className="nx:flex nx:min-w-0 nx:flex-1 nx:flex-col">
                <span className="nx:truncate" style={label}>
                  {step.title}
                  {step.meta && (
                    <span
                      className="nx:ml-1.5 nx:tabular-nums"
                      style={{ color: palette.muted }}
                    >
                      {step.meta}
                    </span>
                  )}
                </span>
                <span
                  title={step.detail}
                  className="nx:truncate"
                  style={{ ...small, color: palette.muted }}
                >
                  {step.detail}
                </span>
              </span>
              <span className="nx:flex nx:shrink-0 nx:flex-col nx:items-end nx:tabular-nums">
                {step.status === 'Paused' ? (
                  <Badge
                    isCaps={false}
                    variant="secondary"
                    fill="outline"
                    className="nx:h-6 nx:rounded-md nx:border-0 nx:px-2"
                    style={{
                      ...label,
                      color: palette.text,
                      backgroundColor: palette.page,
                      boxShadow: `inset 0 0 0 1px ${palette.control}`,
                    }}
                  >
                    {step.status}
                  </Badge>
                ) : (
                  <span
                    style={{
                      ...label,
                      color:
                        step.kind === 'failed'
                          ? palette.error
                          : step.kind === 'done'
                            ? palette.secondary
                            : palette.text,
                    }}
                  >
                    {step.status}
                  </span>
                )}
                {step.time && (
                  <span style={{ ...small, color: palette.muted }}>
                    {step.time}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ol>
      </QuartzPanel>
      <QuartzPanel
        title="Automatic roll back"
        palette={palette}
        meta={
          <span
            className="nx:shrink-0 nx:tabular-nums"
            style={{ ...label, color: palette.muted }}
          >
            {paused ? 'at 14:32' : 'Stopped'}
          </span>
        }
        footer={
          <QuartzButton
            palette={palette}
            material={experiment.material}
            disabled={rolledBack}
            onClick={rollback}
          >
            Roll back now
          </QuartzButton>
        }
      >
        <div className="nx:flex nx:flex-col nx:gap-2.5 nx:p-4">
          <p
            className="nx:m-0 nx:flex nx:items-baseline nx:gap-1.5"
            style={label}
          >
            <span role="timer" aria-live="off" className="nx:tabular-nums">
              {Math.floor(remaining / 60)}:
              {String(remaining % 60).padStart(2, '0')}
            </span>
            <span style={{ color: palette.muted }}>
              {paused ? 'left' : 'Timer stopped'}
            </span>
          </p>
          <Progress
            value={(remaining / 1800) * 100}
            aria-label="Time left to roll back automatically"
            getValueLabel={() => `${remaining} seconds remaining`}
            className="nx:h-1 nx:rounded-none"
            style={
              {
                backgroundColor: palette.track,
                '--nx-color-primary-background': palette.warning,
              } as CSSProperties
            }
          />
          <p className="nx:m-0" style={{ ...small, color: palette.secondary }}>
            {rolledBack ? (
              <>
                Conversations are back on{' '}
                <span style={{ color: palette.text }}>v13</span>.
              </>
            ) : (
              <>
                If nobody decides, the 10% of conversations on{' '}
                <span style={{ color: palette.text }}>v14</span> go back to{' '}
                <span style={{ color: palette.text }}>v13</span>.
              </>
            )}
          </p>
        </div>
      </QuartzPanel>
    </section>
  );
}
