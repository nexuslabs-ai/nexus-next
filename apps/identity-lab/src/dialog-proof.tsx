import { useId, useState } from 'react';

import type { NxdsAppearancePrefs } from '@nxds/core/preferences';

import { Button } from '@/components/button/button';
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
} from '@/components/dialog/dialog';
import { Input } from '@/components/input/input';
import { LookScope } from '@/looks/look-scope';

type Fixture = 'ordinary' | 'invalid' | 'pending' | 'failure' | 'success';

function Specimen({
  name,
  size,
  longBody,
  fixture,
}: {
  name: string;
  size: 'sm' | 'default' | 'lg';
  longBody: boolean;
  fixture: Fixture;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [destination, setDestination] = useState('warehouse.events');
  const pending = fixture === 'pending';
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary">{`Open ${name} dialog`}</Button>
      </DialogTrigger>
      <DialogContent
        size={size}
        aria-busy={pending || undefined}
        data-dialog-proof={name}
      >
        <DialogHeader meta="v14">
          <DialogTitle>Review connection</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription>
            Review the destination and keep the connection ready for the next
            run.
          </DialogDescription>
          <form
            id={`${id}-form`}
            onSubmit={(event) => event.preventDefault()}
            className="nx:flex nx:flex-col nx:[gap:8px]"
          >
            <label htmlFor={`${id}-destination`}>Destination</label>
            <Input
              id={`${id}-destination`}
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              mono
              readOnly={pending}
              aria-invalid={fixture === 'invalid' || undefined}
              aria-describedby={
                fixture === 'invalid' ? `${id}-error` : undefined
              }
            />
            {fixture === 'invalid' && (
              <p id={`${id}-error`} role="alert">
                Enter a destination that belongs to this workspace.
              </p>
            )}
          </form>
          {longBody &&
            Array.from({ length: 18 }, (_, i) => (
              <div key={i} className="nx:flex nx:flex-col nx:[gap:8px]">
                <label
                  htmlFor={`${id}-mapping-${i}`}
                >{`Column mapping ${i + 1}`}</label>
                <Input
                  id={`${id}-mapping-${i}`}
                  defaultValue={`source.event_${i + 1}`}
                  mono
                />
              </div>
            ))}
          {fixture === 'failure' && (
            <p role="alert">
              The connection could not be verified. Your values are still here.
            </p>
          )}
          {fixture === 'success' && <p role="status">Connection verified.</p>}
          {pending && <p role="status">Verifying connection…</p>}
        </DialogBody>
        <DialogFooter meta="1 connection">
          <DialogClose asChild>
            <Button variant="secondary" size="sm">
              Cancel
            </Button>
          </DialogClose>
          <Button size="sm" type="submit" form={`${id}-form`} loading={pending}>
            Verify
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DialogProof({
  preferences,
}: {
  preferences: Partial<NxdsAppearancePrefs>;
}) {
  const [size, setSize] = useState<'sm' | 'default' | 'lg'>('default');
  const [longBody, setLongBody] = useState(false);
  const [fixture, setFixture] = useState<Fixture>('ordinary');
  function changeSize(event: React.ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    if (value === 'sm' || value === 'default' || value === 'lg') setSize(value);
  }
  function changeFixture(event: React.ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    if (
      value === 'ordinary' ||
      value === 'invalid' ||
      value === 'pending' ||
      value === 'failure' ||
      value === 'success'
    )
      setFixture(value);
  }
  return (
    <section
      id="dialog-proof"
      aria-label="Dialog proof"
      className="nx:mx-auto nx:[max-width:1100px] nx:[padding:24px]"
    >
      <h2>Sodium Dialog</h2>
      <p>
        One shared recipe for the panel, scrim, header and scrolling body. These
        are explicit state fixtures; Verify does not run a save flow.
      </p>
      <div className="nx:flex nx:flex-wrap nx:[gap:16px] nx:[margin-block:16px]">
        <div>
          <label htmlFor="dialog-size">Dialog size </label>
          <select id="dialog-size" value={size} onChange={changeSize}>
            <option value="sm">Small · 400px</option>
            <option value="default">Default · 480px</option>
            <option value="lg">Large · 640px</option>
          </select>
        </div>
        <div>
          <label htmlFor="dialog-fixture">Dialog state </label>
          <select id="dialog-fixture" value={fixture} onChange={changeFixture}>
            <option value="ordinary">Ordinary</option>
            <option value="invalid">Invalid</option>
            <option value="pending">Pending</option>
            <option value="failure">Failure</option>
            <option value="success">Success</option>
          </select>
        </div>
        <div>
          <input
            id="dialog-long"
            type="checkbox"
            checked={longBody}
            onChange={(event) => setLongBody(event.target.checked)}
          />
          <label htmlFor="dialog-long"> Long body</label>
        </div>
      </div>
      <div className="nx:grid nx:grid-cols-1 nx:md:grid-cols-2 nx:[gap:16px]">
        {(['light', 'dark'] as const).map((mode) => (
          <LookScope
            key={mode}
            mode={mode}
            preferences={preferences}
            className="nx:[padding:20px]"
          >
            <div
              data-dialog-mode={mode}
              className="nx:flex nx:flex-col nx:[gap:16px]"
            >
              <h3>{mode === 'light' ? 'Light' : 'Dark'}</h3>
              <Specimen
                name={mode}
                size={size}
                longBody={longBody}
                fixture={fixture}
              />
              <LookScope
                mode={mode === 'light' ? 'dark' : 'light'}
                preferences={{
                  uiFontSize: 14,
                  codeFontSize: 12,
                  reduceMotion: true,
                }}
                className="nx:[padding:12px]"
              >
                <p>Nested opposite mode · standard text · reduced motion</p>
                <Specimen
                  name={`nested-${mode}`}
                  size={size}
                  longBody={longBody}
                  fixture={fixture}
                />
              </LookScope>
            </div>
          </LookScope>
        ))}
      </div>
    </section>
  );
}
