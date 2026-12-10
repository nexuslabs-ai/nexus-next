'use client';

import type { CSSProperties, ReactNode } from 'react';

import {
  Button,
  Card,
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@nxds/react';

import { glazeAction, type GlazeExperiment } from './model';

interface GlazePalette {
  canvas: string;
  shell: string;
  panel: string;
  text: string;
  muted: string;
  faint: string;
  line: string;
  confirm: string;
  onConfirm: string;
  edge: string;
  focus: string;
  error: string;
}
export const GLAZE_PALETTES: Record<'light' | 'dark', GlazePalette> = {
  light: {
    canvas: '#fbfbfa',
    shell: '#f1f1f0',
    panel: '#fff',
    text: 'rgb(5 5 5 / .8)',
    muted: 'rgb(5 5 5 / .6)',
    faint: 'rgb(5 5 5 / .06)',
    line: 'rgb(5 5 5 / .15)',
    confirm: 'rgb(6 86 40 / .88)',
    onConfirm: 'rgb(255 255 255 / .9)',
    edge: 'rgb(4 64 28 / .56)',
    focus: 'rgb(5 5 5 / .8)',
    error: '#b42318',
  },
  dark: {
    canvas: '#0c0c0c',
    shell: '#161616',
    panel: '#1f1f1f',
    text: '#f4f4f3',
    muted: 'rgb(244 244 243 / .6)',
    faint: 'rgb(244 244 243 / .06)',
    line: 'rgb(244 244 243 / .15)',
    confirm: 'rgb(110 215 150 / .86)',
    onConfirm: 'rgb(5 5 5 / .9)',
    edge: 'rgb(110 215 150 / .4)',
    focus: '#f4f4f3',
    error: '#ffb4a9',
  },
};
export const NXDS_GLAZE_PALETTE: GlazePalette = {
  canvas: 'var(--nx-color-background)',
  shell: 'var(--nx-color-secondary-background)',
  panel: 'var(--nx-color-container)',
  text: 'var(--nx-color-foreground)',
  muted: 'var(--nx-color-muted-foreground)',
  faint: 'var(--nx-color-border-hairline)',
  line: 'var(--nx-color-border-default)',
  confirm: 'var(--nx-color-success-background)',
  onConfirm: 'var(--nx-color-success-foreground)',
  edge: 'var(--nx-color-success-background)',
  focus: 'var(--nx-color-focus-default)',
  error: 'var(--nx-color-error-subtle-foreground)',
};
const small: CSSProperties = {
  fontSize: 'calc(var(--nx-typography-size-xs) + 1px)',
  lineHeight: 1.35,
  fontWeight: 'var(--nx-typography-weight-medium)',
};
function GlazeButton({
  children,
  primary = false,
  palette,
  experiment,
  onClick,
}: {
  children: ReactNode;
  primary?: boolean;
  palette: GlazePalette;
  experiment: GlazeExperiment;
  onClick: () => void;
}) {
  const dark = experiment.mode === 'dark';
  return (
    <Button
      size="sm"
      variant={primary ? 'default' : 'secondary'}
      disabled={experiment.state !== 'pending'}
      onClick={onClick}
      className="nx:max-w-full nx:rounded-full nx:border-0 nx:px-2.5 nx:py-0 nx:shadow-none nx:active:scale-[.98] nx:disabled:opacity-50"
      style={{
        height: 'calc(var(--nx-spacing-6) + 2px)',
        fontSize: 'var(--nx-typography-size-xs)',
        lineHeight: 1.35,
        fontWeight: 'var(--nx-typography-weight-medium)',
        letterSpacing: '.02em',
        color: primary ? palette.onConfirm : palette.text,
        backgroundColor: primary ? palette.confirm : palette.panel,
        outlineColor: palette.focus,
        backgroundImage:
          primary && experiment.material
            ? `radial-gradient(65.62% 65.62%, rgb(0 0 0 / ${dark ? '0' : '.32'}), transparent), linear-gradient(rgb(255 255 255 / ${dark ? '.16' : '.12'}), transparent), linear-gradient(rgb(255 255 255 / ${dark ? '.14' : '.06'}) 0%, rgb(255 255 255 / ${dark ? '.055' : '.024'}) 50%, transparent 50%, transparent 100%)`
            : undefined,
        boxShadow:
          primary && experiment.material
            ? `inset 0 -12px 16px rgb(255 255 255 / .06), inset 0 4px 16px rgb(255 255 255 / .16), inset 0 .75px .25px rgb(255 255 255 / .12), inset 0 .25px .25px rgb(255 255 255 / .32), 0 0 0 .75px ${palette.edge}`
            : `0 0 0 1px ${primary ? palette.edge : palette.faint}`,
      }}
    >
      {children}
    </Button>
  );
}
export function GlazeBooking({
  experiment,
  palette,
  onChange,
}: {
  experiment: GlazeExperiment;
  palette: GlazePalette;
  onChange: (next: GlazeExperiment) => void;
}) {
  const rows = [
    ['When', experiment.when],
    ['Where', experiment.venue],
    ['Deposit', experiment.deposit],
  ];
  function approve() {
    onChange(glazeAction(experiment, 'approved'));
  }
  function decline() {
    onChange(glazeAction(experiment, 'declined'));
  }
  const status =
    experiment.state === 'approved'
      ? 'Booked · demo only'
      : experiment.state === 'declined'
        ? 'Not booked'
        : experiment.state === 'processing'
          ? 'Booking…'
          : 'Held till 6 pm';
  return (
    <section
      aria-label="Glaze booking conversation"
      data-slot="glaze-booking"
      className="nx:flex nx:w-full nx:max-w-96 nx:flex-col nx:gap-3"
      style={{
        color: palette.text,
        fontSize: 'var(--nx-typography-size-sm)',
        lineHeight: 1.5,
        fontWeight: 'var(--nx-typography-weight-normal)',
      }}
    >
      <div className="nx:flex nx:justify-end nx:py-2">
        <p
          className="nx:m-0 nx:max-w-[85%] nx:border-default nx:px-3 nx:py-2"
          style={{
            borderColor: palette.line,
            borderRadius: 'calc(var(--nx-radius-lg) + var(--nx-spacing-1))',
          }}
        >
          <span className="nx:sr-only">You: </span>Book a quiet table for four
          on Friday.
        </p>
      </div>
      <div className="nx:flex nx:min-w-0 nx:flex-col nx:gap-2 nx:py-2">
        <p className="nx:m-0">
          <span className="nx:sr-only">Assistant: </span>Found a corner table.
          It needs a deposit, so I&apos;m asking first.
        </p>
        <Card
          aria-label="Table for four"
          className="nx:min-w-0 nx:border-default nx:shadow-none"
          style={{
            backgroundColor: palette.shell,
            color: palette.text,
            borderColor: palette.faint,
            padding: 'calc(var(--nx-spacing-1) - 1px)',
            borderRadius: 'calc(var(--nx-radius-lg) + var(--nx-spacing-2))',
          }}
        >
          <div
            className="nx:min-w-0 nx:overflow-hidden nx:border-default"
            style={{
              backgroundColor: palette.panel,
              borderColor: palette.faint,
              borderRadius:
                'calc(var(--nx-radius-lg) + var(--nx-spacing-1) + 1px)',
            }}
          >
            <h2 className="nx:m-0 nx:p-3" style={small}>
              Table for four
            </h2>
            <DescriptionList
              className="nx:gap-0 nx:border-t-default"
              style={{ borderColor: palette.faint }}
            >
              {rows.map(([term, value], index) => (
                <DescriptionListItem
                  key={term}
                  className="nx:flex-row nx:items-center nx:gap-3 nx:px-3 nx:py-1.5"
                  style={{
                    minHeight: 'var(--nx-spacing-9)',
                    borderTop: index ? `1px solid ${palette.faint}` : undefined,
                  }}
                >
                  <DescriptionListTerm
                    className="nx:shrink-0"
                    style={{ ...small, color: palette.muted }}
                  >
                    {term}
                  </DescriptionListTerm>
                  <DescriptionListDescription
                    className="nx:text-right"
                    style={{
                      ...small,
                      lineHeight: 1.5,
                      fontWeight: 'var(--nx-typography-weight-normal)',
                      color: palette.text,
                    }}
                  >
                    {value}
                  </DescriptionListDescription>
                </DescriptionListItem>
              ))}
            </DescriptionList>
          </div>
          <footer
            className="nx:flex nx:flex-wrap nx:items-center nx:gap-2"
            style={{
              padding:
                'calc(var(--nx-spacing-1) + 2px) 3px 3px calc(var(--nx-spacing-3) + 1px)',
            }}
          >
            <span
              role="status"
              className="nx:mr-auto"
              style={{
                fontSize: 'var(--nx-typography-size-xs)',
                lineHeight: 1.35,
                color: palette.muted,
              }}
            >
              {status}
            </span>
            <GlazeButton
              palette={palette}
              experiment={experiment}
              onClick={decline}
            >
              Not now
            </GlazeButton>
            <GlazeButton
              primary
              palette={palette}
              experiment={experiment}
              onClick={approve}
            >
              Book table
            </GlazeButton>
          </footer>
          {experiment.error && (
            <p
              role="alert"
              className="nx:m-0 nx:px-3 nx:py-2"
              style={{ ...small, color: palette.error }}
            >
              Simulated failure. Turn off the error control and try again.
            </p>
          )}
        </Card>
      </div>
    </section>
  );
}
