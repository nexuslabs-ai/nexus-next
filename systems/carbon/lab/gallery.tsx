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

const buttonVariants = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'error',
  'dashed',
  'link',
] as const;
const inputVariants = ['bordered', 'borderless', 'ghost', 'mono'] as const;
const sizes = ['sm', 'default', 'lg'] as const;
const iconSizes = ['icon-sm', 'icon', 'icon-lg'] as const;

const mutedClass = 'nx:[color:var(--nx-color-muted-foreground)]';
const errorTextClass = 'nx:[color:var(--nx-color-error-subtle-foreground)]';
const rowClass = 'nx:flex nx:flex-wrap nx:items-center nx:[gap:12px]';
const stackClass = 'nx:flex nx:flex-col nx:[gap:12px]';
// The headings take the system's type roles, not the browser's sizes.
const pageTitleClass =
  'nx:[margin:0] nx:[font:var(--nx-typography-font-heading)] nx:[letter-spacing:var(--nx-typography-letterspacing-heading)]';
const modeTitleClass =
  'nx:[margin:0] nx:[font:var(--nx-typography-font-title)]';
const sectionTitleClass =
  'nx:[margin:0] nx:[font:var(--nx-typography-font-label)]';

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
      <h3 className={`${sectionTitleClass} ${mutedClass}`}>{title}</h3>
      {children}
    </section>
  );
}

function PlusIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2.5 8h11M9 3.5L13.5 8 9 12.5" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M5.5 5.5h7v7h-7zM10.5 5.5v-2h-7v7h2" />
    </svg>
  );
}

function ButtonsSection() {
  return (
    <>
      {buttonVariants.map((variant) => (
        <Section key={variant} title={`Button · ${variant}`}>
          <div className={rowClass}>
            {sizes.map((size) => (
              <Button key={size} variant={variant} size={size}>
                {`${size} action`}
              </Button>
            ))}
          </div>
          <div className={rowClass}>
            {iconSizes.map((size) => (
              <Button
                key={size}
                variant={variant}
                size={size}
                aria-label={`${variant} ${size} button`}
              >
                <PlusIcon />
              </Button>
            ))}
            <Button variant={variant} disabled>
              Unavailable
            </Button>
            <Button variant={variant} loading>
              Saving changes
            </Button>
            <Button variant={variant} startIcon={<PlusIcon />}>
              Add item
            </Button>
            <Button variant={variant} endIcon={<ArrowIcon />}>
              Next step
            </Button>
          </div>
        </Section>
      ))}
      <Section title="Button · long label">
        <div className={rowClass}>
          <Button>
            Save every warehouse connection setting and notify the whole team
          </Button>
          <Button variant="secondary" startIcon={<PlusIcon />}>
            Add another warehouse connection to the analytics events pipeline
          </Button>
        </div>
      </Section>
    </>
  );
}

function InputsSection({ scopeId }: { scopeId: string }) {
  const errorId = `${scopeId}-name-error`;
  return (
    <>
      {inputVariants.map((variant) => (
        <Section key={variant} title={`Input · ${variant}`}>
          {sizes.map((size) => (
            <Input
              key={size}
              variant={variant}
              size={size}
              aria-label={`${scopeId} ${variant} ${size} field`}
              defaultValue={`${size} field`}
            />
          ))}
        </Section>
      ))}
      <Section title="Input · states">
        <Input aria-label={`${scopeId} empty`} placeholder="Nightly export" />
        <Input
          aria-label={`${scopeId} read only`}
          readOnly
          defaultValue="Read only"
        />
        <Input
          aria-label={`${scopeId} invalid`}
          aria-invalid
          aria-describedby={errorId}
          defaultValue="Needs a correction"
        />
        <p id={errorId} className={`nx:[margin:0] ${errorTextClass}`}>
          Enter a name that is not already in use.
        </p>
        <Input
          aria-label={`${scopeId} disabled`}
          disabled
          defaultValue="Unavailable"
        />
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
        {inputVariants.map((variant) => (
          <InputGroup key={variant} variant={variant}>
            <InputGroupInput
              aria-label={`${scopeId} ${variant} group`}
              defaultValue={`${variant} group`}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon" aria-label={`Copy ${variant}`}>
                <CopyIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        ))}
        <InputGroup>
          <InputGroupInput
            aria-label={`${scopeId} invalid host`}
            aria-invalid
            defaultValue="not a host"
          />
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
            <InputGroupButton>Save</InputGroupButton>
          </InputGroupAddon>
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
                Syncs every hour from eu-west-1.
              </CardDescription>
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
              <CardMeta>Updated 2 minutes ago</CardMeta>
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
  (_, i) => `Change ${24 - i}: data-platform updated the sync settings.`
);

function DialogsSection({ scopeId }: { scopeId: string }) {
  return (
    <Section title="Dialog · sizes and options">
      <div className={rowClass}>
        {sizes.map((size) => (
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
                  aria-label={`${scopeId} ${size} dialog name`}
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
                Discarding drops your edits to this connection.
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
                Changes apply to every connection that uses this warehouse.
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
                Every change to this warehouse, newest first.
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
        <h2 className={modeTitleClass}>
          {mode === 'light' ? 'Light' : 'Dark'}
        </h2>
        <ButtonsSection />
        <InputsSection scopeId={mode} />
        <CardsSection />
        <DialogsSection scopeId={mode} />
      </div>
    </SystemScope>
  );
}

/** Every component, variant, size and state, dark first and light second. */
export function Gallery({ mode }: { mode: 'light' | 'dark' }) {
  const [textSize, setTextSize] = useState<TextSize>(initialTextSize);

  function toggleTextSize() {
    setTextSize((size) => (size === '200' ? '100' : '200'));
  }

  return (
    <main>
      <SystemScope
        mode={mode}
        preferences={{ uiFontSize: textSizes[textSize] }}
        className="nx:[padding:24px]"
      >
        <header className={rowClass}>
          <h1 className={pageTitleClass}>Lab ({chosenBrand})</h1>
          <Button asChild variant="ghost" size="sm">
            <a href="?view=screen">Screen</a>
          </Button>
          <Button
            size="sm"
            variant={textSize === '200' ? 'outline' : 'ghost'}
            aria-pressed={textSize === '200'}
            onClick={toggleTextSize}
          >
            200% text
          </Button>
        </header>
      </SystemScope>
      <div className="nx:grid nx:grid-cols-1 nx:xl:grid-cols-2">
        <ModePanel mode="dark" textSize={textSize} />
        <ModePanel mode="light" textSize={textSize} />
      </div>
    </main>
  );
}
