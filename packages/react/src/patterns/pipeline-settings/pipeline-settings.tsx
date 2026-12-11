import { useEffect, useId, useRef, useState } from 'react';

import { Button } from '../../components/button/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMeta,
  CardTitle,
} from '../../components/card/card';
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
} from '../../components/dialog/dialog';
import { Input } from '../../components/input/input';

export type PipelineSettingsValue = { name: string; destination: string };
type Errors = Partial<Record<keyof PipelineSettingsValue, string>>;

function focusFailure(node: HTMLParagraphElement | null) {
  node?.focus();
}

/** A local integration example; the caller owns persistence and its outcome. */
export function PipelineSettings({
  onSave,
}: {
  onSave: (value: PipelineSettingsValue) => Promise<void>;
}) {
  const id = useId();
  const [saved, setSaved] = useState<PipelineSettingsValue>({
    name: 'sessions-rollup',
    destination: 'warehouse.sessions',
  });
  const [draft, setDraft] = useState(saved);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<
    'idle' | 'pending' | 'failure' | 'success'
  >('idle');
  const [errors, setErrors] = useState<Errors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const destinationRef = useRef<HTMLInputElement>(null);
  const requestRef = useRef(0);
  const pending = state === 'pending';

  // A dismissed/unmounted editor must not accept a late callback result.
  useEffect(
    () => () => {
      requestRef.current += 1;
    },
    []
  );

  function changeOpen(next: boolean) {
    requestRef.current += 1;
    setOpen(next);
    setState('idle');
    setErrors({});
    if (next) setDraft(saved);
  }

  function changeField(key: keyof PipelineSettingsValue, value: string) {
    setDraft({ ...draft, [key]: value });
    setErrors({ ...errors, [key]: undefined });
    if (state === 'failure') setState('idle');
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const value = {
      name: draft.name.trim(),
      destination: draft.destination.trim(),
    };
    const nextErrors: Errors = {};
    if (!value.name) nextErrors.name = 'Enter a pipeline name.';
    if (!/^[a-z_]\w*\.[a-z_]\w*$/i.test(value.destination)) {
      nextErrors.destination = 'Use a destination such as warehouse.sessions.';
    }
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.destination) {
      setState('idle');
      (nextErrors.name ? nameRef : destinationRef).current?.focus();
      return;
    }
    const request = ++requestRef.current;
    setState('pending');
    try {
      await onSave(value);
      if (request !== requestRef.current) return;
      setSaved(value);
      setState('success');
      setOpen(false);
    } catch {
      if (request !== requestRef.current) return;
      setState('failure');
    }
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <Card asChild>
        <section aria-labelledby={`${id}-title`}>
          <CardHeader>
            <CardTitle asChild>
              <h3 id={`${id}-title`}>Pipeline settings</h3>
            </CardTitle>
            <CardMeta>1 pipeline</CardMeta>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Name this pipeline and choose where its results go.
            </CardDescription>
            <div className="nx:flex nx:flex-col nx:gap-2">
              <label htmlFor={`${id}-saved-name`}>Saved pipeline name</label>
              <Input id={`${id}-saved-name`} value={saved.name} readOnly />
            </div>
            <div className="nx:flex nx:flex-col nx:gap-2">
              <label htmlFor={`${id}-saved-destination`}>
                Saved destination
              </label>
              <Input
                id={`${id}-saved-destination`}
                value={saved.destination}
                readOnly
              />
            </div>
            <p role="status" className="nx:m-0">
              {state === 'success'
                ? 'Pipeline settings saved.'
                : 'Changes apply after you save.'}
            </p>
          </CardContent>
          <CardFooter>
            <DialogTrigger asChild>
              <Button variant="secondary" size="sm">
                Edit settings
              </Button>
            </DialogTrigger>
          </CardFooter>
        </section>
      </Card>
      <DialogContent data-pipeline-editor="">
        <DialogHeader>
          <DialogTitle>Edit pipeline settings</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            Update the pipeline name and destination. Cancel keeps your saved
            settings.
          </DialogDescription>
          <form
            id={`${id}-form`}
            aria-busy={pending || undefined}
            noValidate
            onSubmit={submit}
            className="nx:flex nx:flex-col nx:gap-3"
          >
            <div className="nx:flex nx:flex-col nx:gap-2">
              <label htmlFor={`${id}-name`}>Pipeline name</label>
              <Input
                ref={nameRef}
                id={`${id}-name`}
                name="pipeline-name"
                value={draft.name}
                onChange={(event) => changeField('name', event.target.value)}
                readOnly={pending}
                required
                maxLength={80}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${id}-name-error` : undefined}
              />
              {errors.name && (
                <p className="nx:m-0" id={`${id}-name-error`}>
                  {errors.name}
                </p>
              )}
            </div>
            <div className="nx:flex nx:flex-col nx:gap-2">
              <label htmlFor={`${id}-destination`}>Destination</label>
              <Input
                ref={destinationRef}
                id={`${id}-destination`}
                name="destination"
                value={draft.destination}
                onChange={(event) =>
                  changeField('destination', event.target.value)
                }
                readOnly={pending}
                required
                maxLength={120}
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={Boolean(errors.destination)}
                aria-describedby={`${id}-destination-help`}
              />
              <p className="nx:m-0" id={`${id}-destination-help`}>
                {errors.destination ??
                  'Use schema.table, for example warehouse.sessions.'}
              </p>
            </div>
          </form>
          <p role="status" className="nx:m-0">
            {pending ? 'Saving pipeline settings…' : ''}
          </p>
          {state === 'failure' && (
            <p ref={focusFailure} role="alert" tabIndex={-1}>
              Could not save settings. Your edits are still here. Try Save again
              or Cancel.
            </p>
          )}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
          </DialogClose>
          <Button size="sm" type="submit" form={`${id}-form`} loading={pending}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
