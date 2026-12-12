import { type ReactNode, StrictMode, useId, useState } from 'react';
import { createRoot } from 'react-dom/client';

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

import './lab.css';

type Mode = 'light' | 'dark';

const SAVE_DELAY_MS = 1200;
const CONNECTION_NAME = 'Warehouse';

const pageClass =
  'nx:mx-auto nx:flex nx:flex-col nx:[gap:24px] nx:[max-width:1120px] nx:[padding:32px_20px] nx:lg:[padding:48px_32px]';
const headerClass =
  'nx:flex nx:flex-wrap nx:items-start nx:justify-between nx:[gap:16px]';
const titleClass =
  'nx:[margin:0] nx:[font-weight:600] nx:[font-size:calc(var(--nx-typography-size-xl)*var(--nx-ui-scale))] nx:[line-height:var(--nx-typography-line-height-tight)] nx:[letter-spacing:var(--nx-typography-letterspacing-tight)]';
const mutedClass = 'nx:[margin:0] nx:[color:var(--nx-color-muted-foreground)]';
const errorClass =
  'nx:[margin:0] nx:[color:var(--nx-color-error-subtle-foreground)]';
const rowClass = 'nx:flex nx:flex-wrap nx:items-center nx:[gap:8px]';
const gridClass =
  'nx:grid nx:grid-cols-1 nx:[gap:24px] nx:lg:grid-cols-3 nx:lg:items-start';
const fieldClass = 'nx:flex nx:flex-col nx:[gap:6px]';
const labelClass = 'nx:[font-weight:var(--nx-typography-weight-medium)]';
const fieldsClass = 'nx:flex nx:flex-col nx:[gap:16px]';

function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: { id: string; text: string };
  children: ReactNode;
}) {
  return (
    <div className={fieldClass}>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      {children}
      {hint && <p className={mutedClass}>{hint}</p>}
      {error && (
        <p id={error.id} className={errorClass}>
          {error.text}
        </p>
      )}
    </div>
  );
}

function ConnectionDetails() {
  const id = useId();
  const schemaError = `${id}-schema-error`;

  return (
    <Card variant="frame" className="nx:lg:col-span-2">
      <CardHeader>
        <CardTitle>Connection details</CardTitle>
        <CardDescription>
          Every pipeline that writes to this warehouse uses these settings.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className={fieldsClass}>
          <Field label="Connection name" htmlFor={`${id}-name`}>
            <Input id={`${id}-name`} defaultValue={CONNECTION_NAME} />
          </Field>
          <Field
            label="Host"
            htmlFor={`${id}-host`}
            hint="The address your pipelines connect to."
          >
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>https://</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                id={`${id}-host`}
                defaultValue="warehouse.example.com"
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton>Copy</InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field
            label="Schema"
            htmlFor={`${id}-schema`}
            error={{
              id: schemaError,
              text: 'Use lowercase letters, numbers and underscores.',
            }}
          >
            <Input
              id={`${id}-schema`}
              defaultValue="Analytics Events"
              aria-invalid="true"
              aria-describedby={schemaError}
            />
          </Field>
          <Field label="Notes" htmlFor={`${id}-notes`}>
            <InputGroup>
              <InputGroupTextarea
                id={`${id}-notes`}
                defaultValue="Nightly loads run at 02:00 UTC."
              />
              <InputGroupAddon align="block-end">
                <InputGroupText>Visible to your team</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </div>
      </CardContent>
    </Card>
  );
}

function ConnectionStatus() {
  return (
    <Card variant="panel">
      <CardHeader>
        <CardTitle>Status</CardTitle>
        <CardMeta>Synced 4 minutes ago</CardMeta>
        <CardAction>
          <Button variant="ghost" size="sm">
            Refresh
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent padding="none">
        <CardRow>
          <span>Connection</span>
          <span>Ready</span>
        </CardRow>
        <CardRow>
          <span>Destination</span>
          <span>analytics.events</span>
        </CardRow>
        <CardRow>
          <span>Region</span>
          <span>eu-west-1</span>
        </CardRow>
        <CardRow>
          <span>Last run</span>
          <span>09:42 · Completed</span>
        </CardRow>
      </CardContent>
      <CardFooter>
        <Button variant="secondary">View run history</Button>
      </CardFooter>
    </Card>
  );
}

function DangerZone() {
  const id = useId();
  const [confirmation, setConfirmation] = useState('');

  return (
    <Card variant="frame">
      <CardHeader>
        <CardTitle>Delete connection</CardTitle>
        <CardDescription>
          Pipelines that use this warehouse stop at their next run.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Dialog onOpenChange={() => setConfirmation('')}>
          <DialogTrigger asChild>
            <Button variant="destructive">Delete connection</Button>
          </DialogTrigger>
          <DialogContent size="sm">
            <DialogHeader>
              <DialogTitle>Delete {CONNECTION_NAME}?</DialogTitle>
              <DialogDescription>
                This removes the connection and its run history. Type its name
                to confirm.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              <Field label="Connection name" htmlFor={`${id}-confirm`}>
                <Input
                  id={`${id}-confirm`}
                  value={confirmation}
                  onChange={(event) => setConfirmation(event.target.value)}
                  placeholder={CONNECTION_NAME}
                />
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button
                  variant="destructive"
                  disabled={confirmation !== CONNECTION_NAME}
                >
                  Delete connection
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}

function ConnectionSettingsScreen() {
  const [mode, setMode] = useState<Mode>('light');
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  function handleSave() {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedAt(new Date().toLocaleTimeString([], { timeStyle: 'short' }));
    }, SAVE_DELAY_MS);
  }

  return (
    <SystemScope mode={mode} className="nx:[min-height:100svh]">
      <main className={pageClass}>
        <header className={headerClass}>
          <div className="nx:flex nx:flex-col nx:[gap:4px]">
            <h1 className={titleClass}>Warehouse connection</h1>
            <p className={mutedClass}>
              {savedAt ? `Saved at ${savedAt}` : 'Changes are not saved yet.'}
            </p>
          </div>
          <div className={rowClass}>
            <div role="group" aria-label="Color mode" className={rowClass}>
              {(['light', 'dark'] as const).map((value) => (
                <Button
                  key={value}
                  size="sm"
                  variant={value === mode ? 'secondary' : 'ghost'}
                  aria-pressed={value === mode}
                  onClick={() => setMode(value)}
                >
                  {value === 'light' ? 'Light' : 'Dark'}
                </Button>
              ))}
            </div>
            <Button variant="outline">Cancel</Button>
            <Button loading={saving} onClick={handleSave}>
              Save changes
            </Button>
          </div>
        </header>
        <div className={gridClass}>
          <ConnectionDetails />
          <div className="nx:flex nx:flex-col nx:[gap:24px]">
            <ConnectionStatus />
            <DangerZone />
          </div>
        </div>
      </main>
    </SystemScope>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Lime screen root is missing.');
createRoot(root).render(
  <StrictMode>
    <ConnectionSettingsScreen />
  </StrictMode>
);
