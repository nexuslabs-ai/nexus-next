import { useState } from 'react';

import { chosenBrand } from '../brand.config.ts';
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

const DEFAULT_FONT_SIZE = 14;
const textSizes = { '100': DEFAULT_FONT_SIZE, '200': DEFAULT_FONT_SIZE * 2 };
type TextSize = keyof typeof textSizes;

const variants = ['default', 'secondary', 'ghost', 'destructive'] as const;
const sizes = ['sm', 'default', 'lg'] as const;
const iconSizes = ['icon-sm', 'icon', 'icon-lg'] as const;
const dialogSizes = ['sm', 'default', 'lg'] as const;

const mutedClass = 'nx:[color:var(--nx-color-muted-foreground)]';
const rowClass = 'nx:flex nx:flex-wrap nx:items-center nx:[gap:12px]';
const stackClass = 'nx:flex nx:flex-col nx:[gap:12px]';

/** The `?text=200` query sets the starting text size so a script needs no clicks. */
function initialTextSize(): TextSize {
  const value = new URLSearchParams(window.location.search).get('text');
  return value === '200' ? '200' : '100';
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className={stackClass}>
      <h3 className={`nx:[margin:0] ${mutedClass}`}>{title}</h3>
      {children}
    </section>
  );
}

function ButtonsSection() {
  return (
    <>
      {variants.map((variant) => (
        <Section key={variant} title={`Button · ${variant}`}>
          <div className={rowClass}>
            <Button variant={variant}>Save settings</Button>
            <Button variant={variant} disabled>
              Unavailable
            </Button>
            <Button variant={variant} loading>
              Saving changes
            </Button>
          </div>
        </Section>
      ))}
      <Section title="Button · long label">
        <div className={rowClass}>
          <Button>
            Save every warehouse connection setting and notify the whole team
          </Button>
        </div>
      </Section>
      <Section title="Button · sizes">
        <div className={rowClass}>
          {sizes.map((size) => (
            <Button key={size} size={size}>
              {`${size} action`}
            </Button>
          ))}
        </div>
        <div className={rowClass}>
          {iconSizes.map((size) => (
            <Button key={size} size={size} aria-label={`${size} button`}>
              +
            </Button>
          ))}
        </div>
      </Section>
    </>
  );
}

function InputsSection({ scopeId }: { scopeId: string }) {
  return (
    <>
      <Section title="Input · states">
        <Input aria-label={`${scopeId} empty`} placeholder="Vacation fund" />
        <Input aria-label={`${scopeId} filled`} defaultValue="Warehouse" />
        <Input
          aria-label={`${scopeId} invalid`}
          aria-invalid
          defaultValue="Needs a correction"
        />
        <Input aria-label={`${scopeId} mono`} mono defaultValue="wh_7f3a91c2" />
        <Input
          aria-label={`${scopeId} disabled`}
          disabled
          defaultValue="Unavailable"
        />
        <Input
          aria-label={`${scopeId} read only`}
          readOnly
          defaultValue="Read only"
        />
      </Section>
      <Section title="Input · sizes">
        {sizes.map((size) => (
          <Input
            key={size}
            size={size}
            aria-label={`${scopeId} ${size} size`}
            defaultValue={`${size} field`}
          />
        ))}
      </Section>
      <Section title="InputGroup">
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            aria-label={`${scopeId} host`}
            defaultValue="warehouse.example"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Copy</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput
            aria-label={`${scopeId} invalid host`}
            aria-invalid
            defaultValue="not a host"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Clear">
              x
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput
            aria-label={`${scopeId} disabled host`}
            disabled
            defaultValue="unavailable.example"
          />
        </InputGroup>
        <InputGroup>
          <InputGroupInput
            aria-label={`${scopeId} read only host`}
            readOnly
            defaultValue="readonly.example"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-sm" aria-label="Copy host">
              c
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon align="block-start">
            <InputGroupText>Notes</InputGroupText>
          </InputGroupAddon>
          <InputGroupTextarea
            aria-label={`${scopeId} notes`}
            defaultValue="Multiline notes"
          />
          <InputGroupAddon align="block-end">
            <InputGroupText>Notes are private</InputGroupText>
            <InputGroupButton size="sm">Save</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea
            aria-label={`${scopeId} invalid notes`}
            aria-invalid
            defaultValue="Needs a correction"
          />
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea
            aria-label={`${scopeId} disabled notes`}
            disabled
            defaultValue="Unavailable"
          />
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea
            aria-label={`${scopeId} read only notes`}
            readOnly
            defaultValue="Read only"
          />
        </InputGroup>
      </Section>
    </>
  );
}

function CardsSection() {
  return (
    <>
      {(['frame', 'panel'] as const).map((variant) => (
        <Section key={variant} title={`Card · ${variant}`}>
          <Card variant={variant}>
            <CardHeader>
              <CardTitle>Warehouse connection</CardTitle>
              <CardDescription>
                Quiet content and a single shared action.
              </CardDescription>
              <CardMeta>Updated 2 minutes ago</CardMeta>
              <CardAction>
                <Button variant="ghost" size="sm">
                  Edit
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
            </CardContent>
            <CardFooter>
              <Button variant="secondary">View connection</Button>
            </CardFooter>
          </Card>
        </Section>
      ))}
      <Section title="Card · long title">
        <Card>
          <CardHeader>
            <CardTitle>
              Warehouse connection for the analytics events pipeline in
              eu-west-1
            </CardTitle>
            <CardAction>
              <Button variant="ghost" size="sm">
                Edit
              </Button>
            </CardAction>
          </CardHeader>
        </Card>
      </Section>
    </>
  );
}

const longBody = Array.from(
  { length: 24 },
  (_, i) =>
    `Line ${i + 1}: every connection that uses this warehouse is updated.`
);

function DialogsSection() {
  return (
    <Section title="Dialog · sizes and options">
      <div className={rowClass}>
        {dialogSizes.map((size) => (
          <Dialog key={size}>
            <DialogTrigger asChild>
              <Button variant="secondary">{`Open ${size} dialog`}</Button>
            </DialogTrigger>
            <DialogContent size={size}>
              <DialogHeader>
                <DialogTitle>Edit settings ({size})</DialogTitle>
                <DialogDescription>
                  Changes apply to every connection that uses this warehouse.
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <Input
                  aria-label={`${size} dialog name`}
                  defaultValue="Warehouse"
                />
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="secondary">Cancel</Button>
                </DialogClose>
                <Button>Save changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        ))}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Open no-close dialog</Button>
          </DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Discard changes</DialogTitle>
              <DialogDescription>
                Choose a button to leave this dialog.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Keep editing</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button variant="destructive">Discard</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Open long title dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Edit settings for every warehouse connection in the analytics
                events pipeline
              </DialogTitle>
              <DialogDescription>
                The title truncates and the dialog stays inside the viewport.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Done</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Open scrolling dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Change log</DialogTitle>
              <DialogDescription>
                The body scrolls inside the dialog.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              {longBody.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Done</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">Open long-title dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Rename the orders-daily pipeline that syncs Postgres to the
                warehouse
              </DialogTitle>
              <DialogDescription>
                The new name shows in the pipeline list, in every run of this
                pipeline and in each alert about its runs. Dashboards and saved
                queries that use the old name keep working until the next
                deploy.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button>Rename pipeline</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Section>
  );
}

function ModePanel({
  mode,
  textSize,
}: {
  mode: 'light' | 'dark';
  textSize: TextSize;
}) {
  return (
    <SystemScope
      mode={mode}
      preferences={{ uiFontSize: textSizes[textSize] }}
      className="nx:[padding:24px]"
    >
      <div data-lab-mode={mode} className="nx:flex nx:flex-col nx:[gap:32px]">
        <h2 className="nx:[margin:0]">{mode === 'light' ? 'Light' : 'Dark'}</h2>
        <ButtonsSection />
        <InputsSection scopeId={mode} />
        <CardsSection />
        <DialogsSection />
      </div>
    </SystemScope>
  );
}

/** Every component, variant, size and state, in both modes. */
export function Gallery() {
  const [textSize, setTextSize] = useState<TextSize>(initialTextSize);

  return (
    <main>
      <SystemScope
        mode="light"
        preferences={{ uiFontSize: textSizes[textSize] }}
        className="nx:[padding:24px]"
      >
        <header className={rowClass}>
          <h1 className="nx:[margin:0]">Lab ({chosenBrand})</h1>
          <Button asChild variant="ghost" size="sm">
            <a href="?view=screen">Screen</a>
          </Button>
          <Button
            size="sm"
            variant={textSize === '200' ? 'default' : 'secondary'}
            aria-pressed={textSize === '200'}
            onClick={() => setTextSize(textSize === '200' ? '100' : '200')}
          >
            200% text
          </Button>
        </header>
      </SystemScope>
      <div className="nx:grid nx:grid-cols-1 nx:xl:grid-cols-2">
        <ModePanel mode="light" textSize={textSize} />
        <ModePanel mode="dark" textSize={textSize} />
      </div>
    </main>
  );
}
