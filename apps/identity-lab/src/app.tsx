import { useState } from 'react';

import { Button } from '@/components/button/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/card/card';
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
import { Label } from '@/components/label/label';
import { FoundationProof } from '@/looks/foundation-proof';
import { LookScope } from '@/looks/look-scope';

import { ButtonProof } from './button-proof';
import { DialogProof } from './dialog-proof';
import { FieldCardProof } from './field-card-proof';
import { PipelineProof } from './pipeline-proof';

function Baseline() {
  const [presses, setPresses] = useState(0);

  return (
    <main className="nx:mx-auto nx:flex nx:min-h-svh nx:w-full nx:max-w-3xl nx:flex-col nx:gap-6 nx:px-6 nx:py-12">
      <header className="nx:flex nx:flex-col nx:gap-3">
        <p className="nx:m-0 nx:typography-label-small nx:text-muted-foreground">
          Shared component recipes
        </p>
        <h1 className="nx:m-0 nx:typography-heading-large">
          Dialog and recipe reuse
        </h1>
        <p className="nx:m-0 nx:typography-body-default nx:text-muted-foreground">
          Dialog, Button, Input and Card use shared Sodium recipes.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle asChild>
            <h2>Component baseline</h2>
          </CardTitle>
          <CardDescription>
            Button, Input, Card and Dialog, reused from the independent copy.
          </CardDescription>
        </CardHeader>
        <CardContent className="nx:flex nx:flex-col nx:gap-6">
          <div className="nx:flex nx:flex-col nx:gap-2">
            <Label htmlFor="pipeline-name">Pipeline name</Label>
            <Input id="pipeline-name" defaultValue="sessions-rollup" />
          </div>
          <div className="nx:flex nx:flex-wrap nx:items-center nx:gap-3">
            <Button onClick={() => setPresses(presses + 1)}>Test button</Button>
            <p
              role="status"
              className="nx:m-0 nx:typography-body-small nx:text-muted-foreground"
            >
              Button activated {presses} times.
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary">Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Shared Dialog recipe</DialogTitle>
                <DialogDescription>
                  This uses the same Dialog, Button and Input recipes as the
                  gallery.
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <div className="nx:flex nx:flex-col nx:gap-2">
                  <Label htmlFor="dialog-pipeline-name">Pipeline name</Label>
                  <Input
                    id="dialog-pipeline-name"
                    defaultValue="sessions-rollup"
                  />
                </div>
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>Done</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardFooter>
      </Card>
      <p className="nx:m-0 nx:typography-body-small nx:text-muted-foreground">
        Local only · React 19 · Original Nexus unchanged
      </p>
    </main>
  );
}

export function App() {
  const [largeText, setLargeText] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [pointerCursors, setPointerCursors] = useState(false);
  const [fontSmoothing, setFontSmoothing] = useState(false);
  const preferences = {
    uiFontSize: largeText ? 28 : 14,
    codeFontSize: largeText ? 24 : 12,
    reduceMotion,
    pointerCursors,
    fontSmoothing,
  };
  return (
    <>
      <header className="nx:mx-auto nx:[max-width:1100px] nx:[padding:40px_24px]">
        <p>Nexus Next / Phase 5</p>
        <h1 className="nx:[font-size:clamp(28px,4vw,44px)] nx:[font-weight:400] nx:[letter-spacing:-0.035em]">
          Sodium in a working screen.
        </h1>
        <p>
          Button, Input, Card and Dialog now share authored Sodium recipes. The
          settings flow combines them with local validation and saving.
        </p>
        <div className="nx:flex nx:flex-wrap nx:[gap:16px]">
          <div>
            <input
              type="checkbox"
              id="pref-largeText"
              checked={largeText}
              onChange={(event) => setLargeText(event.target.checked)}
            />{' '}
            <label htmlFor="pref-largeText">Larger text</label>
          </div>
          <div>
            <input
              type="checkbox"
              id="pref-reduceMotion"
              checked={reduceMotion}
              onChange={(event) => setReduceMotion(event.target.checked)}
            />{' '}
            <label htmlFor="pref-reduceMotion">Reduced motion</label>
          </div>
          <div>
            <input
              type="checkbox"
              id="pref-pointerCursors"
              checked={pointerCursors}
              onChange={(event) => setPointerCursors(event.target.checked)}
            />{' '}
            <label htmlFor="pref-pointerCursors">Pointer cursors</label>
          </div>
          <div>
            <input
              type="checkbox"
              id="pref-fontSmoothing"
              checked={fontSmoothing}
              onChange={(event) => setFontSmoothing(event.target.checked)}
            />{' '}
            <label htmlFor="pref-fontSmoothing">Font smoothing</label>
          </div>
        </div>
      </header>
      <PipelineProof preferences={preferences} />
      <section
        aria-label="Sodium foundation proof"
        className="nx:mx-auto nx:grid nx:grid-cols-1 nx:md:grid-cols-2 nx:[max-width:1100px]"
      >
        <FoundationProof initialMode="light" preferences={preferences} />
        <FoundationProof initialMode="dark" preferences={preferences} />
      </section>
      <DialogProof preferences={preferences} />
      <ButtonProof preferences={preferences} />
      <FieldCardProof preferences={preferences} />
      <LookScope mode="light" preferences={preferences}>
        <Baseline />
      </LookScope>
    </>
  );
}
