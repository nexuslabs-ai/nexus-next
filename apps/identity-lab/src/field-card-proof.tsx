import { useState } from 'react';

import type { NxdsAppearancePrefs } from '@nxds/core/preferences';
import {
  ArrowClockwiseIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
} from '@phosphor-icons/react/ssr';

import { Button } from '@/components/button/button';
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
} from '@/components/card/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/dialog/dialog';
import { Input, type InputProps } from '@/components/input/input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/input-group/input-group';
import { LookScope } from '@/looks/look-scope';

const states = [
  'empty',
  'filled',
  'hover',
  'focus',
  'invalid',
  'invalid-focus',
  'disabled',
  'readonly',
  'long',
] as const;
const variants = ['bordered', 'borderless', 'ghost'] as const;
type Size = NonNullable<InputProps['size']>;

export function FieldCardProof({
  preferences,
}: {
  preferences: Partial<NxdsAppearancePrefs>;
}) {
  const [size, setSize] = useState<Size>('default');
  const [mono, setMono] = useState(false);
  const [actions, setActions] = useState(0);
  return (
    <section
      id="phase-3"
      aria-label="Input and Card recipe proof"
      className="nx:mx-auto nx:[max-width:1100px]"
    >
      <header className="nx:[padding:24px]">
        <h2>Fields and regions, shared recipes</h2>
        <p>
          Bordered follows the source. Borderless and ghost are derived. Pinned
          hover/focus examples sit beside native, editable controls.
        </p>
        <label htmlFor="field-size">Field size </label>
        <select
          id="field-size"
          value={size}
          onChange={(event) => setSize(event.target.value as Size)}
        >
          <option>sm</option>
          <option>default</option>
          <option>lg</option>
        </select>{' '}
        <input
          id="field-mono"
          type="checkbox"
          checked={mono}
          onChange={(event) => setMono(event.target.checked)}
        />
        <label htmlFor="field-mono">Technical values</label>
        {' · '}
        <a href="/phase-3-design-review.md" target="_blank" rel="noreferrer">
          Read the design review
        </a>
      </header>
      {(['light', 'dark'] as const).map((mode) => (
        <LookScope key={mode} mode={mode} preferences={preferences}>
          <div data-field-mode={mode} className="nx:[padding:24px]">
            <h3>
              {mode} / {size}
            </h3>
            {variants.map((variant) => (
              <article key={variant} data-field-variant={variant}>
                <h4>
                  {variant} — {variant === 'bordered' ? 'source' : 'derived'}
                </h4>
                <div className="nx:grid nx:[grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))] nx:[gap:16px]">
                  {states.map((state) => (
                    <div key={state} className="nx:[min-width:0]">
                      <label htmlFor={`${mode}-${variant}-${state}`}>
                        {state}
                      </label>
                      <Input
                        id={`${mode}-${variant}-${state}`}
                        data-field-state={state}
                        variant={variant}
                        size={size}
                        mono={mono}
                        data-force-hover={state === 'hover' || undefined}
                        data-force-focus={state.includes('focus') || undefined}
                        aria-invalid={state.startsWith('invalid') || undefined}
                        disabled={state === 'disabled'}
                        readOnly={state === 'readonly'}
                        defaultValue={
                          state === 'empty'
                            ? ''
                            : state === 'long'
                              ? 'orders-daily-production-europe-west-with-a-very-long-identifier'
                              : 'orders-daily'
                        }
                        placeholder="Pipeline name"
                      />
                    </div>
                  ))}
                </div>
              </article>
            ))}
            <h4>Composed fields / glyph + action</h4>
            {(['bordered', 'borderless'] as const).map((variant) => (
              <article key={variant}>
                <p>{variant}</p>
                <div className="nx:grid nx:[grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))] nx:[gap:16px]">
                  {states
                    .filter((state) => state !== 'long')
                    .map((state) => (
                      <div key={state} className="nx:[min-width:0]">
                        <label htmlFor={`${mode}-group-${variant}-${state}`}>
                          {state}
                        </label>
                        <InputGroup
                          variant={variant}
                          data-group-state={state}
                          data-force-hover={state === 'hover' || undefined}
                          data-force-focus={
                            state.includes('focus') || undefined
                          }
                        >
                          <InputGroupAddon>
                            <MagnifyingGlassIcon aria-hidden />
                          </InputGroupAddon>
                          <InputGroupInput
                            id={`${mode}-group-${variant}-${state}`}
                            size={size}
                            mono={mono}
                            placeholder="Find a pipeline"
                            defaultValue={
                              state === 'empty' ? '' : 'orders-daily'
                            }
                            disabled={state === 'disabled'}
                            readOnly={state === 'readonly'}
                            aria-invalid={
                              state.startsWith('invalid') || undefined
                            }
                          />
                          <InputGroupAddon align="inline-end">
                            <InputGroupButton
                              size="icon-xs"
                              aria-label="Inspect pipeline"
                              disabled={state === 'disabled'}
                              onClick={() => setActions((value) => value + 1)}
                            >
                              <ArrowRightIcon aria-hidden />
                            </InputGroupButton>
                          </InputGroupAddon>
                        </InputGroup>
                      </div>
                    ))}
                </div>
              </article>
            ))}
            <p role="status">Inspect actions: {actions}</p>
            <div
              className="nx:grid nx:[gap:24px] nx:[margin-block:32px]"
              data-card-gallery
            >
              <Card asChild variant="frame" data-card-proof="data">
                <section aria-labelledby={`${mode}-data-title`}>
                  <CardHeader>
                    <CardTitle asChild>
                      <h4 id={`${mode}-data-title`}>
                        orders-daily-production-europe-west
                      </h4>
                    </CardTitle>
                    <CardMeta>12 runs · eu-west-1</CardMeta>
                    <CardAction>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Refresh runs"
                        onClick={() => setActions((value) => value + 1)}
                      >
                        <ArrowClockwiseIcon aria-hidden />
                      </Button>
                    </CardAction>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>
                      Recent runs share one region edge. A second body supplies
                      its own divider.
                    </CardDescription>
                  </CardContent>
                  <CardContent padding="none">
                    <CardRow>
                      <span>09:42 · Completed</span>
                      <CardMeta>128,408 rows</CardMeta>
                    </CardRow>
                    <CardRow>
                      <span>08:42 · Completed</span>
                      <CardMeta>126,904 rows</CardMeta>
                    </CardRow>
                    <CardRow>
                      <Button size="sm" variant="ghost">
                        View earlier runs
                      </Button>
                    </CardRow>
                  </CardContent>
                  <CardFooter>
                    <CardMeta>Updated just now</CardMeta>
                    <Button size="sm" variant="secondary">
                      View run history
                    </Button>
                    <Button size="sm">Run pipeline</Button>
                  </CardFooter>
                </section>
              </Card>
              <Card variant="panel" data-card-proof="form">
                <CardHeader>
                  <CardTitle>Connection settings</CardTitle>
                  <CardMeta>Local draft</CardMeta>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    The panel stays warm while fields use their own inset
                    surface.
                  </CardDescription>
                  <label htmlFor={`${mode}-connection-name`}>
                    Connection name
                  </label>
                  <Input
                    id={`${mode}-connection-name`}
                    size={size}
                    defaultValue="Warehouse production"
                  />
                  <label htmlFor={`${mode}-endpoint`}>Endpoint</label>
                  <InputGroup>
                    <InputGroupInput
                      id={`${mode}-endpoint`}
                      size={size}
                      mono
                      defaultValue="warehouse.example.internal"
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        size="icon-xs"
                        aria-label="Test endpoint"
                        onClick={() => setActions((value) => value + 1)}
                      >
                        <ArrowRightIcon aria-hidden />
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </CardContent>
                <CardFooter>
                  <CardMeta>Changes are local</CardMeta>
                  <Button size="sm" variant="ghost">
                    Discard changes
                  </Button>
                  <Button size="sm" variant="secondary">
                    Test connection
                  </Button>
                  <Button size="sm">Save connection</Button>
                </CardFooter>
              </Card>
            </div>
            <LookScope
              mode={mode === 'light' ? 'dark' : 'light'}
              preferences={{ uiFontSize: 14, codeFontSize: 12 }}
            >
              <div data-field-nested className="nx:[padding:12px]">
                <label htmlFor={`${mode}-nested-field`}>
                  Nested opposite mode · standard text
                </label>
                <Input
                  id={`${mode}-nested-field`}
                  defaultValue="Isolated field"
                />
              </div>
            </LookScope>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary">{`Open ${mode} field dialog`}</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Shared field recipe</DialogTitle>
                <DialogDescription>
                  Dialog styling remains inherited. This checks the same Input
                  inside its scoped portal.
                </DialogDescription>
                <label htmlFor={`${mode}-portal-input`}>Portal pipeline</label>
                <Input
                  id={`${mode}-portal-input`}
                  size={size}
                  defaultValue="orders-daily"
                />
                <DialogClose asChild>
                  <Button variant="secondary">Close field proof</Button>
                </DialogClose>
              </DialogContent>
            </Dialog>
            <form
              autoComplete="on"
              data-autofill-form
              className="nx:grid nx:[gap:12px]"
            >
              <h4>Browser autofill inspection</h4>
              <label htmlFor={`${mode}-autofill-name`}>Full name</label>
              <Input
                id={`${mode}-autofill-name`}
                name="name"
                autoComplete="name"
              />
              <label htmlFor={`${mode}-autofill-street`}>Street address</label>
              <InputGroup>
                <InputGroupInput
                  id={`${mode}-autofill-street`}
                  name="street-address"
                  autoComplete="street-address"
                />
              </InputGroup>
              <label htmlFor={`${mode}-autofill-city`}>City</label>
              <Input
                id={`${mode}-autofill-city`}
                variant="borderless"
                name="address-level2"
                autoComplete="address-level2"
              />
              <label htmlFor={`${mode}-autofill-postal`}>Postal code</label>
              <Input
                id={`${mode}-autofill-postal`}
                variant="ghost"
                name="postal-code"
                autoComplete="postal-code"
              />
            </form>
          </div>
        </LookScope>
      ))}
    </section>
  );
}
