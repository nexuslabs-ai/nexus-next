import { type FormEvent, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { Button } from '../components/button/button.tsx';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardMeta,
  CardRow,
  CardTitle,
} from '../components/card/card.tsx';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/dialog/dialog.tsx';
import { Input } from '../components/input/input.tsx';
import { SystemScope } from '../scope/scope.tsx';

import { fixtureRuns, type Run, type RunState } from './runs.ts';

const DEFAULT_FONT_SIZE = 14;
const LARGE_FONT_SIZE = DEFAULT_FONT_SIZE * 2;

const screenClasses =
  'nx:mx-auto nx:box-border nx:flex nx:w-full nx:max-w-[1120px] nx:flex-col nx:[gap:24px] nx:[padding:16px] nx:md:[padding:24px]';
const headerClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:[gap:12px]';
const titleClasses =
  'nx:m-0 nx:[min-width:0] nx:[overflow-wrap:anywhere] nx:text-balance nx:[font:var(--nx-typography-font-heading)] nx:[letter-spacing:var(--nx-typography-letterspacing-heading)]';
const narrowOnlyClasses = 'nx:md:hidden';
const layoutClasses =
  'nx:grid nx:grid-cols-1 nx:items-start nx:[gap:24px] nx:md:grid-cols-[192px_minmax(0,1fr)]';
// Below 768px the rail hides until the navigation trigger opens it.
const railClasses = 'nx:hidden nx:md:block';
const railOpenClasses = 'nx:block';
const navListClasses =
  'nx:m-0 nx:flex nx:list-none nx:flex-col nx:items-start nx:[gap:4px] nx:p-0';
const mainClasses = 'nx:flex nx:min-w-0 nx:flex-col nx:[gap:16px]';
const fieldClasses = 'nx:m-0 nx:flex nx:min-w-0 nx:flex-col nx:[gap:8px]';
const fieldLabelClasses = 'nx:[font:var(--nx-typography-font-label)]';
const hintClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[letter-spacing:var(--nx-typography-letterspacing-caption)] nx:[color:var(--nx-color-muted-foreground)]';
const fieldErrorClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[letter-spacing:var(--nx-typography-letterspacing-caption)] nx:[color:var(--nx-color-error-subtle-foreground)]';
const alertClasses =
  'nx:m-0 nx:flex nx:items-start nx:[gap:8px] nx:[color:var(--nx-color-error-subtle-foreground)]';
const emptyTextClasses =
  'nx:m-0 nx:[overflow-wrap:anywhere] nx:[color:var(--nx-color-muted-foreground)]';
// Each part draws a rule on its start edge, and the parts wrap. The line starts
// one rule and its padding early and the strip clips that, so a line never
// starts with a rule. It clips only across, so marks above or below a line
// still show.
const stripClasses = 'nx:[flex:1_1_24ch] nx:[min-width:0] nx:[overflow-x:clip]';
const stripLineClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:[gap:4px_12px] nx:[margin-inline-start:calc(-1*(12px+var(--nx-borderwidth-default)))]';
// A part with no break point, such as a long identifier, breaks anywhere.
const partClasses =
  'nx:[min-width:0] nx:[overflow-wrap:anywhere] nx:[padding-inline-start:12px] nx:[border-inline-start:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]';
const idClasses = `${partClasses} nx:[font:var(--nx-typography-font-code)]`;
const labelClasses = `${partClasses} nx:[flex:1_1_16ch]`;
const elapsedClasses = `${partClasses} nx:tabular-nums nx:[color:var(--nx-color-muted-foreground)]`;
const washClasses =
  'nx:inline-flex nx:items-center nx:[gap:var(--nx-control-gap)] nx:[padding:0_8px] nx:[border-radius:var(--nx-radius-control)] nx:[font:var(--nx-typography-font-label)]';
const stateClasses: Record<RunState, string> = {
  passed: `${washClasses} nx:[background:var(--nx-color-success-subtle)] nx:[color:var(--nx-color-success-subtle-foreground)]`,
  running: `${washClasses} nx:[background:var(--nx-color-warning-subtle)] nx:[color:var(--nx-color-warning-subtle-foreground)]`,
  failed: `${washClasses} nx:[background:var(--nx-color-error-subtle)] nx:[color:var(--nx-color-error-subtle-foreground)]`,
};
const iconClasses =
  'nx:shrink-0 nx:[width:var(--nx-icon-size-sm)] nx:[height:var(--nx-icon-size-sm)]';
const toolbarClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:[gap:8px] nx:[padding:8px_16px] nx:[border-block-end:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]';
const toolbarGroupClasses = 'nx:flex nx:flex-wrap nx:items-center nx:[gap:8px]';
// "Saving label…" shows on the Save arc's beat, one state duration in.
const pendingStatusClasses = 'nx:show-after-state';

const stateLabels: Record<RunState, string> = {
  passed: 'Passed',
  running: 'Running',
  failed: 'Failed',
};

const navItems = ['Overview', 'Runs', 'Alerts', 'Settings'] as const;

function PassedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={iconClasses}
    >
      <path d="M3 8.5l3 3 7-7" />
    </svg>
  );
}

function RunningIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={iconClasses}
    >
      <circle cx="8" cy="8" r="5.5" />
      <path d="M8 5v3.5l2 1.5" />
    </svg>
  );
}

function FailedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={iconClasses}
    >
      <circle cx="8" cy="8" r="5.5" />
      <path d="M6 6l4 4M10 6l-4 4" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
    </svg>
  );
}

const stateIcons = {
  passed: PassedIcon,
  running: RunningIcon,
  failed: FailedIcon,
};

/** The run's state as a label and icon on its status wash. */
function StateLabel({ state }: { state: RunState }) {
  const Icon = stateIcons[state];
  return (
    <span className={stateClasses[state]}>
      <Icon />
      {stateLabels[state]}
    </span>
  );
}

/** A run-summary strip: identifier, state, label and elapsed time, then Open. */
function RunRow({
  run,
  openId,
  onOpen,
}: {
  run: Run;
  openId: string;
  onOpen: () => void;
}) {
  return (
    <CardRow role="listitem">
      {/* data-slot marks the strip for the lab's layout check. */}
      <div data-slot="run-strip" className={stripClasses}>
        <div className={stripLineClasses}>
          <span className={idClasses}>{run.id}</span>
          <span className={partClasses}>
            <StateLabel state={run.state} />
          </span>
          <span className={labelClasses}>{run.label}</span>
          <span className={elapsedClasses}>{run.elapsed}</span>
        </div>
      </div>
      <Button
        id={openId}
        variant="secondary"
        size="sm"
        aria-label={`Open ${run.id}`}
        className="nx:[margin-inline-start:auto]"
        onClick={onOpen}
      >
        Open
      </Button>
    </CardRow>
  );
}

/** The run list, or why it is empty. */
function RunResults({
  total,
  visible,
  query,
  openId,
  onOpen,
  onClearFilter,
}: {
  total: number;
  visible: readonly Run[];
  query: string;
  openId: (id: string) => string;
  onOpen: (run: Run) => void;
  onClearFilter: () => void;
}) {
  if (total === 0) {
    return (
      <CardContent>
        <p className={emptyTextClasses}>
          No runs yet. Runs appear here when a pipeline starts one.
        </p>
      </CardContent>
    );
  }
  if (visible.length === 0) {
    return (
      <CardContent>
        <p className={emptyTextClasses}>{`No runs match “${query}”.`}</p>
        <Button
          variant="secondary"
          size="sm"
          className="nx:self-start"
          onClick={onClearFilter}
        >
          Clear filter
        </Button>
      </CardContent>
    );
  }
  return (
    <CardContent padding="none" role="list" aria-label="Runs">
      {visible.map((run) => (
        <RunRow
          key={run.id}
          run={run}
          openId={openId(run.id)}
          onOpen={() => onOpen(run)}
        />
      ))}
    </CardContent>
  );
}

/**
 * Edits one run's label. It mounts open, so each opening starts from the run's
 * current label. Closing returns focus through `onClosed`.
 */
function EditRunDialog({
  run,
  saveLabel,
  onSaved,
  onClosed,
}: {
  run: Run;
  saveLabel: (id: string, label: string) => Promise<void>;
  onSaved: (id: string, label: string) => void;
  onClosed: () => void;
}) {
  const id = useId();
  const fieldRef = useRef<HTMLInputElement>(null);
  const keepEditingRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(true);
  const [draft, setDraft] = useState(run.label);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState<'idle' | 'pending' | 'failed'>('idle');
  const [confirming, setConfirming] = useState(false);
  const pending = saving === 'pending';
  const changed = draft !== run.label;
  const empty = submitted && draft.trim() === '';
  const formId = `${id}-form`;
  const fieldId = `${id}-field`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const questionId = `${id}-question`;

  function selectLabel(event: Event) {
    event.preventDefault();
    fieldRef.current?.focus();
    fieldRef.current?.select();
  }

  function focusAfterClose(event: Event) {
    event.preventDefault();
    onClosed();
  }

  function askToDiscard() {
    flushSync(() => setConfirming(true));
    keepEditingRef.current?.focus();
  }

  /** Waits for a pending save, and asks before it drops a changed label. */
  function requestClose() {
    if (pending) return;
    if (changed) {
      askToDiscard();
      return;
    }
    setOpen(false);
  }

  function handleOpenChange(next: boolean) {
    if (!next) requestClose();
  }

  function holdForEscape(event: KeyboardEvent) {
    if (!pending && !changed) return;
    event.preventDefault();
    requestClose();
  }

  function holdForOutside(event: Event) {
    if (pending || changed) event.preventDefault();
  }

  function keepEditing() {
    setConfirming(false);
    fieldRef.current?.focus();
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setSubmitted(true);
    const label = draft.trim();
    if (label === '') {
      fieldRef.current?.focus();
      return;
    }
    setConfirming(false);
    setSaving('pending');
    try {
      await saveLabel(run.id, label);
    } catch {
      setSaving('failed');
      fieldRef.current?.focus();
      return;
    }
    onSaved(run.id, label);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        onOpenAutoFocus={selectLabel}
        onCloseAutoFocus={focusAfterClose}
        onEscapeKeyDown={holdForEscape}
        onInteractOutside={holdForOutside}
      >
        <DialogHeader>
          <DialogTitle>Edit run label</DialogTitle>
          <DialogDescription>
            {`Change how ${run.id} appears in the run list.`}
          </DialogDescription>
        </DialogHeader>
        <DialogBody>
          <form id={formId} noValidate onSubmit={save} className={fieldClasses}>
            <label htmlFor={fieldId} className={fieldLabelClasses}>
              Label
            </label>
            <Input
              ref={fieldRef}
              id={fieldId}
              autoComplete="off"
              spellCheck={false}
              value={draft}
              readOnly={pending}
              aria-invalid={empty || undefined}
              aria-describedby={empty ? `${errorId} ${hintId}` : hintId}
              onChange={(event) => setDraft(event.target.value)}
            />
            {empty && (
              <p id={errorId} className={fieldErrorClasses}>
                Enter a label.
              </p>
            )}
            <p id={hintId} className={hintClasses}>
              Teammates see this label in the run list.
            </p>
            {saving === 'failed' && (
              <p role="alert" className={alertClasses}>
                <FailedIcon />
                The label wasn’t saved. Try again.
              </p>
            )}
          </form>
        </DialogBody>
        <DialogFooter
          role={confirming ? 'group' : undefined}
          aria-labelledby={confirming ? questionId : undefined}
          meta={
            <>
              <span
                role="status"
                className={pending ? pendingStatusClasses : undefined}
              >
                {pending ? 'Saving label…' : ''}
              </span>
              {confirming && <span id={questionId}>Discard your changes?</span>}
            </>
          }
        >
          {confirming ? (
            <>
              <Button
                key="keep-editing"
                ref={keepEditingRef}
                variant="secondary"
                onClick={keepEditing}
              >
                Keep editing
              </Button>
              <Button
                key="discard"
                variant="destructive"
                onClick={() => setOpen(false)}
              >
                Discard
              </Button>
            </>
          ) : (
            <>
              <Button
                key="cancel"
                variant="secondary"
                disabled={pending}
                onClick={requestClose}
              >
                Cancel
              </Button>
              <Button key="save" type="submit" form={formId} loading={pending}>
                Save
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function matches(run: Run, query: string) {
  const text = query.trim().toLowerCase();
  return (
    run.id.toLowerCase().includes(text) ||
    run.label.toLowerCase().includes(text)
  );
}

/**
 * Project diagnostics: filter the runs, open one, edit its label in a Dialog
 * and save it. The saved label shows in the same row.
 */
export function RunsScreen({
  runs,
  onSaveLabel,
}: {
  runs: readonly Run[];
  onSaveLabel: (id: string, label: string) => Promise<void>;
}) {
  const id = useId();
  const filterRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState(runs);
  const [query, setQuery] = useState('');
  const [navOpen, setNavOpen] = useState(false);
  const [editing, setEditing] = useState<{
    run: Run;
    session: number;
  } | null>(null);
  const [savedMessage, setSavedMessage] = useState('No labels changed yet.');
  const navId = `${id}-nav`;
  const filterId = `${id}-filter`;
  const openId = (runId: string) => `${id}-open-${runId}`;
  const visible = rows.filter((run) => matches(run, query));

  function openRun(run: Run) {
    setEditing((current) => ({ run, session: (current?.session ?? 0) + 1 }));
  }

  function showSaved(runId: string, label: string) {
    setRows((current) =>
      current.map((run) => (run.id === runId ? { ...run, label } : run))
    );
    setSavedMessage(`Saved “${label}” for ${runId}.`);
  }

  /** Back to the row's Open, or to the filter if the row is filtered out. */
  function returnFocus() {
    const button = editing && document.getElementById(openId(editing.run.id));
    (button ?? filterRef.current)?.focus();
  }

  function clearFilter() {
    setQuery('');
    filterRef.current?.focus();
  }

  return (
    <div className={screenClasses}>
      <header className={headerClasses}>
        <h1 data-slot="screen-title" className={titleClasses}>
          {/* The soft hyphen breaks "diagnostics" the same way on every platform. */}
          Project diag&shy;nostics
        </h1>
        <div className={narrowOnlyClasses}>
          <Button
            variant="secondary"
            aria-expanded={navOpen}
            aria-controls={navId}
            startIcon={<MenuIcon />}
            onClick={() => setNavOpen((current) => !current)}
          >
            Navigation
          </Button>
        </div>
      </header>
      <div className={layoutClasses}>
        <nav
          id={navId}
          aria-label="Project"
          className={navOpen ? railOpenClasses : railClasses}
        >
          <ul className={navListClasses}>
            {navItems.map((item) => (
              <li key={item}>
                <Button
                  asChild
                  size="sm"
                  variant={item === 'Runs' ? 'outline' : 'ghost'}
                >
                  <a
                    href={`#${item.toLowerCase()}`}
                    aria-current={item === 'Runs' ? 'page' : undefined}
                  >
                    {item}
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <main className={mainClasses}>
          <Card variant="frame">
            <CardHeader>
              <CardTitle asChild>
                <h2>Runs</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={fieldClasses}>
                <label htmlFor={filterId} className={fieldLabelClasses}>
                  Filter runs
                </label>
                <Input
                  ref={filterRef}
                  id={filterId}
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </CardContent>
            <RunResults
              total={rows.length}
              visible={visible}
              query={query.trim()}
              openId={openId}
              onOpen={openRun}
              onClearFilter={clearFilter}
            />
            <CardFooter>
              <CardMeta role="status">{savedMessage}</CardMeta>
            </CardFooter>
          </Card>
        </main>
      </div>
      {editing && (
        <EditRunDialog
          key={editing.session}
          run={editing.run}
          saveLabel={onSaveLabel}
          onSaved={showSaved}
          onClosed={returnFocus}
        />
      )}
    </div>
  );
}

/** The `?mode=` and `?text=` queries set the starting options, so a script needs no clicks. */
function initialMode(): 'light' | 'dark' {
  const mode = new URLSearchParams(window.location.search).get('mode');
  return mode === 'light' ? 'light' : 'dark';
}

function initialFontSize() {
  const text = new URLSearchParams(window.location.search).get('text');
  return text === '200' ? LARGE_FONT_SIZE : DEFAULT_FONT_SIZE;
}

/** The lab's save. It always succeeds, after 600ms. */
function fakeSave() {
  return new Promise<void>((resolve) => window.setTimeout(resolve, 600));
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
      variant={pressed ? 'outline' : 'ghost'}
      aria-pressed={pressed}
      onClick={onPress}
    >
      {children}
    </Button>
  );
}

/** The proving screen with the fixture runs, dark first. */
export function Screen() {
  const [mode, setMode] = useState(initialMode);
  const [fontSize, setFontSize] = useState(initialFontSize);

  function toggleMode() {
    setMode((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  function toggleTextSize() {
    setFontSize((size) =>
      size === LARGE_FONT_SIZE ? DEFAULT_FONT_SIZE : LARGE_FONT_SIZE
    );
  }

  return (
    <SystemScope
      mode={mode}
      preferences={{ uiFontSize: fontSize, codeFontSize: fontSize }}
      className="nx:min-h-svh"
    >
      <div className={toolbarClasses}>
        <Button asChild variant="ghost" size="sm">
          <a href="./">Gallery</a>
        </Button>
        <div
          role="group"
          aria-label="Screen options"
          className={toolbarGroupClasses}
        >
          <ToolbarToggle pressed={mode === 'dark'} onPress={toggleMode}>
            Dark
          </ToolbarToggle>
          <ToolbarToggle
            pressed={fontSize === LARGE_FONT_SIZE}
            onPress={toggleTextSize}
          >
            200% text
          </ToolbarToggle>
        </div>
      </div>
      <RunsScreen runs={fixtureRuns} onSaveLabel={fakeSave} />
    </SystemScope>
  );
}
