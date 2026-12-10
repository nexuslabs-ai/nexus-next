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

export function App() {
  const [presses, setPresses] = useState(0);

  return (
    <main className="nx:mx-auto nx:flex nx:min-h-svh nx:w-full nx:max-w-3xl nx:flex-col nx:gap-6 nx:px-6 nx:py-12">
      <header className="nx:flex nx:flex-col nx:gap-3">
        <p className="nx:m-0 nx:typography-label-small nx:text-muted-foreground">
          Nexus Next / Phase 0
        </p>
        <h1 className="nx:m-0 nx:typography-heading-large">
          A separate place to build the next look.
        </h1>
        <p className="nx:m-0 nx:typography-body-default nx:text-muted-foreground">
          The copied components are running here with their existing Nexus
          appearance. Sodium recipes begin in Phase 1.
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
                <DialogTitle>Dialog baseline</DialogTitle>
                <DialogDescription>
                  This checks the copied component before the Sodium recipe work
                  starts.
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
