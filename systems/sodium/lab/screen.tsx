import { useId, useRef, useState } from 'react';

import { Button } from '../components/button/button.tsx';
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
} from '../components/card/card.tsx';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/dialog/dialog.tsx';
import { Input } from '../components/input/input.tsx';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '../components/input-group/input-group.tsx';
import { SystemScope } from '../scope/scope.tsx';

const PIPELINE = 'orders-ingest';
const HOST = 'db-7.eu-west-1.internal';
const DEFAULT_FONT_SIZE = 14;

const shellClasses =
  'nx:mx-auto nx:flex nx:max-w-[1120px] nx:flex-col nx:[gap:16px] nx:[padding:16px] nx:lg:[padding:24px]';
const headerClasses =
  'nx:flex nx:flex-wrap nx:items-end nx:justify-between nx:[gap:12px] nx:[padding-block-end:16px] nx:[border-block-end:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]';
const rowClasses = 'nx:flex nx:flex-wrap nx:items-center nx:[gap:8px]';
const gridClasses =
  'nx:grid nx:grid-cols-1 nx:items-start nx:[gap:16px] nx:lg:grid-cols-[minmax(0,1fr)_320px]';
const columnClasses = 'nx:flex nx:min-w-0 nx:flex-col nx:[gap:16px]';
const formClasses = 'nx:grid nx:grid-cols-1 nx:[gap:16px] nx:sm:grid-cols-2';
const fieldClasses = 'nx:flex nx:min-w-0 nx:flex-col nx:[gap:6px]';
const wideFieldClasses = `${fieldClasses} nx:sm:col-span-2`;
const labelClasses =
  'nx:uppercase nx:[font:var(--nx-typography-font-label-sm)] nx:[letter-spacing:var(--nx-typography-letterspacing-label-sm)] nx:[color:var(--nx-color-muted-foreground)]';
const crumbClasses =
  'nx:m-0 nx:uppercase nx:[font:var(--nx-typography-font-label-sm)] nx:[letter-spacing:var(--nx-typography-letterspacing-label-sm)] nx:[color:var(--nx-color-muted-foreground)]';
const titleClasses =
  'nx:m-0 nx:uppercase nx:[font:var(--nx-typography-font-label-lg)] nx:[letter-spacing:var(--nx-typography-letterspacing-label-lg)]';
const summaryClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-body-sm)] nx:[color:var(--nx-color-muted-foreground)]';
const hintClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)]';
const errorClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-error-subtle-foreground)]';
const codeClasses =
  'nx:min-w-0 nx:truncate nx:[font:var(--nx-typography-font-code)]';
const figureClasses =
  'nx:shrink-0 nx:[font:var(--nx-typography-font-code-sm)] nx:[color:var(--nx-color-muted-foreground)]';
const failedClasses =
  'nx:shrink-0 nx:[font:var(--nx-typography-font-code-sm)] nx:[color:var(--nx-color-error-subtle-foreground)]';
const rowTextClasses = 'nx:flex nx:min-w-0 nx:flex-col nx:[gap:2px]';
const listClasses =
  'nx:m-0 nx:flex nx:list-none nx:flex-col nx:[gap:8px] nx:p-0';
const listItemClasses =
  'nx:flex nx:flex-wrap nx:justify-between nx:[gap:2px_12px] nx:[font:var(--nx-typography-font-code-sm)]';
const toolbarClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:[gap:8px] nx:[padding:8px_16px] nx:[border-block-end:var(--nx-borderwidth-default)_solid_var(--nx-color-border-hairline)]';

const destinations = [
  { name: 'warehouse.analytics', rate: '12,481 rows/s', lag: '4s lag' },
  { name: 'lake.raw_orders', rate: '3,092 rows/s', lag: '41s lag' },
];

const runs = [
  { id: '#4812', at: '12:04', took: '2m 11s', failed: false },
  { id: '#4811', at: '11:49', took: '0m 38s', failed: true },
  { id: '#4810', at: '11:34', took: '2m 06s', failed: false },
  { id: '#4809', at: '11:19', took: '2m 14s', failed: false },
];

const changes = [
  { field: 'schedule', from: 'every 30 min', to: 'every 15 min' },
  { field: 'tables', from: '1 table', to: '2 tables' },
  { field: 'replication slot', from: 'orders_slot', to: 'orders_slot_v2' },
];

function CopyIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8" height="8" stroke="currentColor" />
      <path d="M10.5 3.5V2.5H2.5V10.5H3.5" stroke="currentColor" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2.5V13.5M2.5 8H13.5" stroke="currentColor" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <rect x="2" y="7" width="2" height="2" />
      <rect x="7" y="7" width="2" height="2" />
      <rect x="12" y="7" width="2" height="2" />
    </svg>
  );
}

function SourceCard() {
  const id = useId();
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState('Saved 2 min ago');

  function save() {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedAt('Saved just now');
    }, 900);
  }

  return (
    <Card variant="frame">
      <CardHeader>
        <CardTitle>Source</CardTitle>
        <CardMeta>postgres 16</CardMeta>
      </CardHeader>
      <CardContent>
        <div className={formClasses}>
          <div className={fieldClasses}>
            <label htmlFor={`${id}-name`} className={labelClasses}>
              Connection name
            </label>
            <Input id={`${id}-name`} defaultValue="orders-primary" />
          </div>
          <div className={fieldClasses}>
            <label htmlFor={`${id}-port`} className={labelClasses}>
              Port
            </label>
            <Input
              id={`${id}-port`}
              mono
              inputMode="numeric"
              defaultValue="5432"
            />
          </div>
          <div className={wideFieldClasses}>
            <label htmlFor={`${id}-host`} className={labelClasses}>
              Host
            </label>
            <InputGroup mono>
              <InputGroupInput id={`${id}-host`} defaultValue={HOST} />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-sm"
                  aria-label="Copy host"
                  onClick={() => navigator.clipboard?.writeText(HOST)}
                >
                  <CopyIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div className={fieldClasses}>
            <label htmlFor={`${id}-schedule`} className={labelClasses}>
              Schedule
            </label>
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>Every</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                id={`${id}-schedule`}
                inputMode="numeric"
                defaultValue="15"
              />
              <InputGroupAddon align="inline-end">
                <InputGroupText>min</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div className={fieldClasses}>
            <label htmlFor={`${id}-slot`} className={labelClasses}>
              Replication slot
            </label>
            <Input
              id={`${id}-slot`}
              mono
              defaultValue="Orders_Slot_v2"
              aria-invalid="true"
              aria-describedby={`${id}-slot-error`}
            />
            <p id={`${id}-slot-error`} className={errorClasses}>
              Use lowercase letters, digits and underscores.
            </p>
          </div>
          <div className={wideFieldClasses}>
            <label htmlFor={`${id}-tables`} className={labelClasses}>
              Tables
            </label>
            <InputGroup mono>
              <InputGroupTextarea
                id={`${id}-tables`}
                rows={2}
                aria-describedby={`${id}-tables-hint`}
                defaultValue={'public.orders\npublic.order_items'}
              />
            </InputGroup>
            <p id={`${id}-tables-hint`} className={hintClasses}>
              One table per line. New tables backfill on the next run.
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <CardMeta aria-live="polite">{savedAt}</CardMeta>
        <Button variant="secondary" size="sm">
          Discard
        </Button>
        <Button size="sm" loading={saving} onClick={save}>
          Save source
        </Button>
      </CardFooter>
    </Card>
  );
}

function DestinationsCard() {
  return (
    <Card variant="panel">
      <CardHeader>
        <CardTitle>Destinations</CardTitle>
        <CardMeta>2 active</CardMeta>
        <CardAction>
          <Button variant="ghost" size="icon-sm" aria-label="Add destination">
            <PlusIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent padding="none">
        {destinations.map((destination) => (
          <CardRow key={destination.name}>
            <span className={rowTextClasses}>
              <span className={codeClasses}>{destination.name}</span>
              <span className={figureClasses}>
                {destination.rate} · {destination.lag}
              </span>
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Options for ${destination.name}`}
            >
              <MoreIcon />
            </Button>
          </CardRow>
        ))}
      </CardContent>
    </Card>
  );
}

function RunsCard() {
  return (
    <Card variant="panel">
      <CardHeader>
        <CardTitle>Recent runs</CardTitle>
        <CardMeta>last hour</CardMeta>
      </CardHeader>
      <CardContent>
        <ol className={listClasses}>
          {runs.map((run) => (
            <li key={run.id} className={listItemClasses}>
              <span>
                {run.id} · {run.at}
              </span>
              <span className={run.failed ? failedClasses : figureClasses}>
                {run.failed ? 'failed' : run.took}
              </span>
            </li>
          ))}
        </ol>
      </CardContent>
      <CardFooter>
        <Button variant="ghost" size="sm">
          All runs
        </Button>
      </CardFooter>
    </Card>
  );
}

function DeployDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button data-screen-dialog="">Deploy changes</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Deploy {PIPELINE}</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            {changes.length} changes go live on the next run. Running jobs
            finish on the old settings.
          </DialogDescription>
          <ul className={listClasses}>
            {changes.map((change) => (
              <li key={change.field} className={listItemClasses}>
                <span>{change.field}</span>
                <span className={figureClasses}>
                  {change.from} → {change.to}
                </span>
              </li>
            ))}
          </ul>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button size="sm">Deploy</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DeleteDialog() {
  const id = useId();
  const confirmRef = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState('');
  const matches = typed.trim() === PIPELINE;

  function focusConfirm(event: Event) {
    event.preventDefault();
    confirmRef.current?.focus();
  }

  return (
    <Dialog onOpenChange={() => setTyped('')}>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm" data-screen-dialog="">
          Delete pipeline
        </Button>
      </DialogTrigger>
      <DialogContent size="sm" onOpenAutoFocus={focusConfirm}>
        <DialogHeader>
          <DialogTitle>Delete {PIPELINE}</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            This removes the source, both destinations and 30 days of run
            history. It can’t be undone. Type {PIPELINE} below to confirm.
          </DialogDescription>
          <div className={fieldClasses}>
            <label htmlFor={`${id}-confirm`} className={labelClasses}>
              Pipeline name
            </label>
            <Input
              ref={confirmRef}
              id={`${id}-confirm`}
              mono
              autoComplete="off"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive" size="sm" disabled={!matches}>
              Delete
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function DangerCard() {
  return (
    <Card variant="frame">
      <CardHeader>
        <CardTitle>Danger zone</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          Pausing keeps the replication slot. Deleting drops it.
        </CardDescription>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" size="sm">
          Pause
        </Button>
        <DeleteDialog />
      </CardFooter>
    </Card>
  );
}

/** The `?text=200` query sets the starting text size so a script needs no clicks. */
function initialFontSize() {
  const text = new URLSearchParams(window.location.search).get('text');
  return text === '200' ? DEFAULT_FONT_SIZE * 2 : DEFAULT_FONT_SIZE;
}

function ToolbarToggle({
  pressed,
  onPress,
  children,
}: {
  pressed: boolean;
  onPress: () => void;
  children: string;
}) {
  return (
    <Button
      size="sm"
      variant={pressed ? 'default' : 'secondary'}
      aria-pressed={pressed}
      onClick={onPress}
    >
      {children}
    </Button>
  );
}

/** A pipeline settings screen built only from the system's components. */
export function Screen() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [fontSize, setFontSize] = useState(initialFontSize);

  return (
    <SystemScope
      mode={mode}
      preferences={{ uiFontSize: fontSize }}
      className="nx:min-h-svh"
    >
      <div className={toolbarClasses}>
        <Button asChild variant="ghost" size="sm">
          <a href="./">Gallery</a>
        </Button>
        <div role="group" aria-label="Screen options" className={rowClasses}>
          <ToolbarToggle
            pressed={mode === 'light'}
            onPress={() => setMode('light')}
          >
            Light
          </ToolbarToggle>
          <ToolbarToggle
            pressed={mode === 'dark'}
            onPress={() => setMode('dark')}
          >
            Dark
          </ToolbarToggle>
          <ToolbarToggle
            pressed={fontSize === DEFAULT_FONT_SIZE * 2}
            onPress={() =>
              setFontSize((size) =>
                size === DEFAULT_FONT_SIZE
                  ? DEFAULT_FONT_SIZE * 2
                  : DEFAULT_FONT_SIZE
              )
            }
          >
            200% text
          </ToolbarToggle>
        </div>
      </div>
      <main className={shellClasses}>
        <header className={headerClasses}>
          <div className={rowTextClasses}>
            <p className={crumbClasses}>Pipelines / Postgres</p>
            <h1 className={titleClasses}>{PIPELINE}</h1>
            <p className={summaryClasses}>
              Postgres to warehouse and lake, every 15 minutes.
            </p>
          </div>
          <div className={rowClasses}>
            <Button variant="ghost">View logs</Button>
            <DeployDialog />
          </div>
        </header>
        <div className={gridClasses}>
          <div className={columnClasses}>
            <SourceCard />
            <DestinationsCard />
          </div>
          <aside className={columnClasses} aria-label="Runs and danger zone">
            <RunsCard />
            <DangerCard />
          </aside>
        </div>
      </main>
    </SystemScope>
  );
}
