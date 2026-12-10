'use client';

import {
  type CSSProperties,
  type FormEvent,
  useId,
  useRef,
  useState,
} from 'react';

import {
  Avatar,
  AvatarFallback,
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
  Input,
  Label,
} from '@nxds/react';

import { type LimeExperiment, money } from './model';

const noAvatarHairline: CSSProperties & {
  '--nx-color-border-hairline': string;
} = { '--nx-color-border-hairline': 'transparent' };

export const LIME_PALETTES = {
  light: {
    page: '#ffffff',
    text: '#0f0f0d',
    muted: '#6b6a63',
    secondaryText: '#4a4943',
    control: '#efeeea',
    track: '#e6e4df',
    accent: '#e4f222',
    accentText: '#0f0f0d',
    focus: '#7c8700',
  },
  dark: {
    page: '#0e0e0c',
    text: '#f4f3ee',
    muted: '#9a9890',
    secondaryText: '#c9c7be',
    control: '#262622',
    track: '#32322d',
    accent: '#cad649',
    accentText: '#0f0f0d',
    focus: '#cad649',
  },
};

export const NXDS_LIME_PALETTE: typeof LIME_PALETTES.light = {
  page: 'var(--nx-color-background)',
  text: 'var(--nx-color-foreground)',
  muted: 'var(--nx-color-muted-foreground)',
  secondaryText: 'var(--nx-color-muted-foreground)',
  control: 'var(--nx-color-secondary-background)',
  track: 'var(--nx-color-control-background)',
  accent: 'var(--nx-color-primary-background)',
  accentText: 'var(--nx-color-primary-foreground)',
  focus: 'var(--nx-color-focus-default)',
};

// The light material is specific to Lime; it is not an nxds elevation preset.
const LIME_GLOW: Record<LimeExperiment['mode'], CSSProperties> = {
  light: {
    backgroundImage:
      'linear-gradient(rgb(255 255 255 / .3), transparent 45%), radial-gradient(110% 90% at 22% 0%, rgb(255 255 255 / .24), transparent 60%), radial-gradient(70% 60% at 50% 115%, rgb(255 255 255 / .32), transparent 70%), linear-gradient(0deg, rgb(0 0 0 / .05), transparent 18%), linear-gradient(#dbec1c, #f6ff7c)',
    boxShadow:
      'inset 0 1px 0 rgb(255 255 255 / .75), inset 0 -1.5px 2px rgb(255 255 255 / .7), inset 0 0 0 1px rgb(255 255 255 / .2), inset 0 0 12px rgb(255 255 255 / .28), 0 0 0 1px rgb(112 120 20 / .22)',
    color: '#0f0f0d',
  },
  dark: {
    backgroundImage:
      'linear-gradient(rgb(255 255 255 / .075), transparent 45%), radial-gradient(110% 90% at 22% 0%, rgb(255 255 255 / .06), transparent 60%), radial-gradient(70% 60% at 50% 115%, rgb(255 255 255 / .08), transparent 70%), linear-gradient(0deg, rgb(0 0 0 / .05), transparent 18%), linear-gradient(#c2cd3f, #d1e376)',
    boxShadow:
      'inset 0 1px 0 rgb(255 255 255 / .1875), inset 0 -1.5px 2px rgb(255 255 255 / .3), inset 0 0 0 1px rgb(255 255 255 / .05), inset 0 0 12px rgb(255 255 255 / .12), 0 0 0 1px rgb(0 0 0 / .22)',
    color: '#0f0f0d',
  },
};

type Action = 'Add' | 'Send' | 'Request';
const ACTION_PATHS: Record<Action, string> = {
  Add: 'M17 15V8H15V15H8V17H15V24H17V17H24V15Z',
  Send: 'M16 4L6 14L7.41 15.41L15 7.83V28H17V7.83L24.59 15.41L26 14Z',
  Request: 'M24.59 16.59L17 24.17V4H15V24.17L7.41 16.59L6 18L16 28L26 18Z',
};

function LimeAction({
  action,
  experiment,
  palette,
  onChange,
}: {
  action: Action;
  experiment: LimeExperiment;
  palette: typeof LIME_PALETTES.light;
  onChange: (next: LimeExperiment) => void;
}) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('25.00');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  function changeOpen(next: boolean) {
    setOpen(next);
    if (next) {
      setError('');
      setReceipt('');
      setAmount('25.00');
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (experiment.processing) return;
    const number = Number(amount);
    if (!/^\d+(\.\d{1,2})?$/.test(amount) || number <= 0 || number > 1000000) {
      setError(
        'Enter an amount from $0.01 to $1,000,000, with at most two decimal places.'
      );
      input.current?.focus();
      return;
    }
    if (action === 'Send' && number > experiment.balance) {
      setError('This exceeds the available balance.');
      input.current?.focus();
      return;
    }
    if (action === 'Add' && number + experiment.balance > 1000000) {
      setError('The demo balance cannot exceed $1,000,000.');
      input.current?.focus();
      return;
    }
    if (experiment.simulateError) {
      setError(
        'Simulated service error. Turn off the error control and try again.'
      );
      return;
    }
    const balance =
      action === 'Add'
        ? experiment.balance + number
        : action === 'Send'
          ? experiment.balance - number
          : experiment.balance;
    onChange({ ...experiment, balance: Math.round(balance * 100) / 100 });
    setReceipt(
      `${action === 'Add' ? 'Added' : action === 'Send' ? 'Sent' : 'Requested'} ${money(number)} in this demo.`
    );
  }

  return (
    <div className="nx:flex nx:flex-col nx:items-center nx:gap-2">
      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogTrigger asChild>
          <Button
            type="button"
            size="icon-lg"
            variant={action === 'Add' ? 'default' : 'secondary'}
            aria-label={action}
            className="nx:rounded-full nx:border-0 nx:p-0 nx:active:scale-95 nx:[&_svg]:size-5"
            style={{
              backgroundColor:
                action === 'Add' ? palette.accent : palette.control,
              color: action === 'Add' ? palette.accentText : palette.text,
              outlineColor: palette.focus,
              ...(action === 'Add' && experiment.glow
                ? LIME_GLOW[experiment.mode]
                : {}),
            }}
          >
            <svg
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d={ACTION_PATHS[action]} />
            </svg>
          </Button>
        </DialogTrigger>
        <DialogContent
          title={`${action} money`}
          description="Local simulation only. No account is connected."
          className="nx:max-w-sm"
        >
          <DialogBody>
            {receipt ? (
              <p role="status">{receipt}</p>
            ) : (
              <form
                id={`${id}-form`}
                noValidate
                onSubmit={submit}
                className="nx:space-y-3"
              >
                <Label htmlFor={id}>Amount in USD</Label>
                <Input
                  ref={input}
                  id={id}
                  name="amount"
                  inputMode="decimal"
                  value={amount}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${id}-error` : undefined}
                  onChange={(event) => {
                    setAmount(event.target.value);
                    setError('');
                  }}
                />
                {error && (
                  <p
                    id={`${id}-error`}
                    role="alert"
                    className="nx:typography-body-small nx:text-error-subtle-foreground"
                  >
                    {error}
                  </p>
                )}
              </form>
            )}
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{receipt ? 'Done' : 'Cancel'}</Button>
            </DialogClose>
            {!receipt && (
              <Button
                form={`${id}-form`}
                type="submit"
                disabled={experiment.processing}
                aria-busy={experiment.processing}
              >
                {experiment.processing
                  ? 'Processing fixture…'
                  : `${action} in demo`}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <span
        className="nx:typography-body-small"
        style={{ color: palette.secondaryText }}
      >
        {action}
      </span>
    </div>
  );
}

export function LimeHome({
  experiment,
  palette,
  onChange,
}: {
  experiment: LimeExperiment;
  palette: typeof LIME_PALETTES.light;
  onChange: (next: LimeExperiment) => void;
}) {
  return (
    <section
      aria-label="Lime Home"
      data-slot="lime-home"
      className="nx:flex nx:w-full nx:flex-col nx:gap-7 nx:typography-body-default"
      style={{ maxWidth: 'var(--nx-spacing-80)', color: palette.text }}
    >
      <div className="nx:flex nx:items-center nx:justify-between nx:gap-3">
        <p
          className="nx:m-0 nx:min-w-0 nx:wrap-anywhere"
          style={{ color: palette.muted }}
        >
          Good morning, {experiment.name}
        </p>
        <Avatar size="sm" style={noAvatarHairline}>
          <AvatarFallback
            role="img"
            aria-label={`${experiment.name}'s avatar`}
            className="nx:typography-label-small"
            style={{
              backgroundColor: palette.control,
              color: palette.secondaryText,
            }}
          >
            {experiment.initials}
          </AvatarFallback>
        </Avatar>
      </div>
      <div className="nx:flex nx:flex-col nx:items-center nx:gap-1 nx:text-center">
        <p className="nx:m-0" style={{ color: palette.muted }}>
          Available
        </p>
        <p
          data-slot="lime-balance"
          className="nx:m-0 nx:max-w-full nx:tabular-nums nx:wrap-anywhere"
          style={{
            fontSize: 'var(--nx-typography-size-4xl)',
            fontWeight: 'var(--nx-typography-weight-semibold)',
            lineHeight: '42px',
            letterSpacing: '-.01em',
          }}
        >
          {money(experiment.balance)}
        </p>
      </div>
      <div className="nx:flex nx:justify-center nx:gap-8">
        {(['Add', 'Send', 'Request'] as const).map((action) => (
          <LimeAction
            key={action}
            action={action}
            experiment={experiment}
            palette={palette}
            onChange={onChange}
          />
        ))}
      </div>
      <div className="nx:flex nx:flex-col nx:gap-2.5">
        <div className="nx:flex nx:items-baseline nx:justify-between nx:gap-3">
          <p
            className="nx:m-0 nx:min-w-0 nx:typography-label-default nx:wrap-anywhere"
            style={{ lineHeight: 1.5 }}
          >
            {experiment.fund}
          </p>
          <p
            className="nx:m-0 nx:shrink-0 nx:tabular-nums"
            style={{ color: palette.muted }}
          >
            {money(experiment.saved, false)} of{' '}
            {money(experiment.target, false)}
          </p>
        </div>
        <div
          role="meter"
          aria-label={`Saved toward ${experiment.fund}`}
          aria-valuemin={0}
          aria-valuemax={experiment.target}
          aria-valuenow={experiment.saved}
          aria-valuetext={`${money(experiment.saved)} of ${money(experiment.target)}`}
          className="nx:h-2 nx:w-full nx:overflow-hidden nx:rounded-full"
          style={{ backgroundColor: palette.track }}
        >
          <div
            className="nx:h-full nx:rounded-full nx:transition-[width] nx:duration-moderate nx:ease-enter"
            style={{
              width: `${(experiment.saved / experiment.target) * 100}%`,
              backgroundColor: palette.accent,
            }}
          />
        </div>
      </div>
    </section>
  );
}
