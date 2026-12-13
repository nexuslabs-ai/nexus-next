import { useId, useState } from 'react';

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

const DEFAULT_FONT_SIZE = 16;
const textSizes = { '100': DEFAULT_FONT_SIZE, '200': DEFAULT_FONT_SIZE * 2 };
export type TextSize = keyof typeof textSizes;

const buttonVariantNames = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'error',
  'dashed',
  'link',
] as const;
const buttonSizes = ['sm', 'default', 'lg'] as const;
/** Product copy for each Button size in a variant's row. */
const sizeCopy = {
  sm: 'Save goal',
  default: 'Continue lesson',
  lg: 'Start course',
} as const;
const iconSizes = ['icon-sm', 'icon', 'icon-lg'] as const;
const inputVariantNames = ['bordered', 'borderless', 'ghost', 'mono'] as const;
const fieldSizes = ['sm', 'default', 'lg'] as const;
const dialogSizes = ['sm', 'default', 'lg'] as const;

const headingClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-heading)] nx:[letter-spacing:var(--nx-typography-letterspacing-heading)] nx:text-balance';
const modeTitleClasses = 'nx:m-0 nx:[font:var(--nx-typography-font-title)]';
const labelClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-label)] nx:[color:var(--nx-color-foreground)]';
const captionClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)]';
// A field error is the alert glyph, centered on the first line, and the text.
const errorMessageClasses =
  'nx:m-0 nx:flex nx:items-start nx:[gap:var(--nx-spacing-2)] nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-error-subtle-foreground)]';
const errorGlyphClasses =
  'nx:shrink-0 nx:size-[var(--nx-icon-size-sm)] nx:[margin-block:calc((1lh-var(--nx-icon-size-sm))/2)]';
const paragraphClasses = 'nx:m-0';
// An Input beside a Button of the same size. The Input's 6rem basis is a
// literal on it, because the appearance lint reads only literal classes there.
const pairRowClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:[gap:var(--nx-control-gap)]';
const rowClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:[gap:var(--nx-spacing-3)]';
const compactRowClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:[gap:var(--nx-control-gap)]';
const stackClasses = 'nx:flex nx:flex-col nx:[gap:var(--nx-spacing-3)]';
const fieldStackClasses = 'nx:flex nx:flex-col nx:[gap:var(--nx-spacing-2)]';
const panelClasses = 'nx:flex nx:flex-col nx:[gap:var(--nx-spacing-8)]';
const scopePaddingClasses = 'nx:[padding:var(--nx-spacing-6)]';
// The stand-in for course media. The pressed wash differs from both card
// fills in both modes, so the 16:9 slot shows in a panel Card too.
const mediaClasses =
  'nx:[aspect-ratio:var(--nx-media-ratio)] nx:[background:var(--nx-color-background-active)]';

/** The `?text=200` query sets the starting text size so a script needs no clicks. */
export function initialTextSize(): TextSize {
  const value = new URLSearchParams(window.location.search).get('text');
  return value === '200' ? '200' : '100';
}

/** The other text size: 200% from 100%, and back. */
export function toggledTextSize(textSize: TextSize): TextSize {
  return textSize === '100' ? '200' : '100';
}

/**
 * A lab option that is on or off. Pressing it flips `aria-pressed`. Pressed,
 * it is outlined, as a chosen lesson is, and ghost when not.
 */
export function ToolbarToggle({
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

/** The text-size preference scales the body and the code text together. */
export function textPreferences(textSize: TextSize) {
  return {
    uiFontSize: textSizes[textSize],
    codeFontSize: textSizes[textSize],
  };
}

function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d={path} />
    </svg>
  );
}
const StarIcon = () => (
  <Icon path="M8 1.5l1.9 4.2 4.6.4-3.5 3 1.1 4.5L8 11.2l-4.1 2.4 1.1-4.5-3.5-3 4.6-.4z" />
);
const ArrowLeftIcon = () => <Icon path="M13.5 8h-11M7 3.5L2.5 8 7 12.5" />;
const ArrowRightIcon = () => <Icon path="M2.5 8h11M9 3.5L13.5 8 9 12.5" />;
const BookmarkIcon = () => <Icon path="M4 1.5h8v13L8 11l-4 3.5z" />;
const ShareIcon = () => (
  <Icon path="M8 10V1.5M4.5 5L8 1.5 11.5 5M2.5 9v5.5h11V9" />
);
const MagnifyingGlassIcon = () => (
  <Icon path="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM11 11l3.5 3.5" />
);
const EnvelopeIcon = () => <Icon path="M2 3.5h12v9H2zM2.5 4l5.5 4.5L13.5 4" />;
const XIcon = () => <Icon path="M3.5 3.5l9 9M12.5 3.5l-9 9" />;
const PencilIcon = () => <Icon path="M2.5 13.5l.6-3L10.5 3l2.5 2.5-7.4 7.4z" />;
/** The field error's glyph, as the proving screen's failed-save alert draws it. */
const AlertIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    className={errorGlyphClasses}
  >
    <path d="M8 1.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM8 4.5v4M8 11v.5" />
  </svg>
);

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className={stackClasses}>
      <h3 className={captionClasses}>{title}</h3>
      {children}
    </section>
  );
}

function ButtonVariantSection({
  variant,
}: {
  variant: (typeof buttonVariantNames)[number];
}) {
  return (
    <Section title={`Button · ${variant}`}>
      <div className={rowClasses}>
        {buttonSizes.map((size) => (
          <Button key={size} variant={variant} size={size}>
            {sizeCopy[size]}
          </Button>
        ))}
      </div>
      <div className={rowClasses}>
        {iconSizes.map((size) => (
          <Button
            key={size}
            variant={variant}
            size={size}
            aria-label={`Favorite (${variant}, ${size})`}
          >
            <StarIcon />
          </Button>
        ))}
      </div>
      <div className={rowClasses}>
        <Button variant={variant} startIcon={<ArrowLeftIcon />}>
          Back to course
        </Button>
        <Button variant={variant} endIcon={<ArrowRightIcon />}>
          Continue lesson
        </Button>
        <Button variant={variant} disabled>
          Unavailable
        </Button>
        <div data-lab-twins="" className={compactRowClasses}>
          <Button variant={variant} data-lab-twin="idle">
            Save goal
          </Button>
          <Button variant={variant} loading data-lab-twin="pending">
            Save goal
          </Button>
        </div>
      </div>
    </Section>
  );
}

function ButtonsSection() {
  return (
    <>
      {buttonVariantNames.map((variant) => (
        <ButtonVariantSection key={variant} variant={variant} />
      ))}
      <Section title="Button · long labels">
        <div className={rowClasses}>
          <Button>
            Continue the lesson on reading rhythm and tell every learner in the
            group
          </Button>
          <Button variant="secondary" endIcon={<ArrowRightIcon />}>
            Resume the lesson you left halfway through last week
          </Button>
          <Button variant="outline">
            Pneumonoultramicroscopicsilicovolcanoconiosis
          </Button>
        </div>
      </Section>
      <Section title="Button · compact icon actions">
        <div
          role="group"
          aria-label="Lesson actions"
          className={compactRowClasses}
        >
          <Button variant="ghost" size="icon-sm" aria-label="Previous lesson">
            <ArrowLeftIcon />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Next lesson">
            <ArrowRightIcon />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Save lesson">
            <BookmarkIcon />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Share lesson">
            <ShareIcon />
          </Button>
        </div>
      </Section>
    </>
  );
}

const inputValues = {
  bordered: 'Morning practice',
  borderless: 'Morning practice',
  ghost: 'Morning practice',
  mono: 'crs_7f3a91c2',
} as const;

function InputVariantSection({
  variant,
  scopeId,
}: {
  variant: (typeof inputVariantNames)[number];
  scopeId: string;
}) {
  return (
    <Section title={`Input · ${variant}`}>
      {fieldSizes.map((size) => (
        <Input
          key={size}
          variant={variant}
          size={size}
          aria-label={`${scopeId} ${variant} ${size}`}
          defaultValue={inputValues[variant]}
        />
      ))}
      <Input
        variant={variant}
        aria-label={`${scopeId} ${variant} empty`}
        placeholder="Name your goal"
      />
      <Input
        variant={variant}
        aria-label={`${scopeId} ${variant} invalid`}
        aria-invalid
        defaultValue="Needs a correction"
      />
      <Input
        variant={variant}
        aria-label={`${scopeId} ${variant} disabled`}
        disabled
        defaultValue="Unavailable"
      />
      <Input
        variant={variant}
        aria-label={`${scopeId} ${variant} read only`}
        readOnly
        defaultValue="Read only"
      />
    </Section>
  );
}

function LabelledField() {
  const id = useId();
  return (
    <div className={fieldStackClasses}>
      <label htmlFor={id} className={labelClasses}>
        Weekly learning goal
      </label>
      <Input
        id={id}
        aria-describedby={`${id}-hint ${id}-error`}
        aria-invalid
        defaultValue="Practice"
      />
      <p id={`${id}-hint`} className={captionClasses}>
        Say what you want to finish this week.
      </p>
      <p id={`${id}-error`} className={errorMessageClasses}>
        <AlertIcon />
        Write at least 12 characters.
      </p>
    </div>
  );
}

function InputsSection({ scopeId }: { scopeId: string }) {
  return (
    <>
      {inputVariantNames.map((variant) => (
        <InputVariantSection
          key={variant}
          variant={variant}
          scopeId={scopeId}
        />
      ))}
      <Section title="Input beside Button · sizes">
        {fieldSizes.map((size) => (
          <div
            key={size}
            data-lab-size-cell={size}
            className={fieldStackClasses}
          >
            <p className={captionClasses}>{size}</p>
            <div className={pairRowClasses}>
              <Input
                size={size}
                aria-label={`${scopeId} ${size} goal beside Save`}
                defaultValue="Three lessons"
                className="nx:grow-1 nx:[flex-basis:6rem]"
              />
              <Button size={size}>Save</Button>
            </div>
          </div>
        ))}
      </Section>
      <Section title="Input · long value">
        <Input
          aria-label={`${scopeId} long value`}
          defaultValue="A long learning goal that keeps going past the edge of the field so the value scrolls inside it"
        />
      </Section>
      <Section title="Input · label, hint and error">
        <LabelledField />
      </Section>
    </>
  );
}

function InviteEntry() {
  const id = useId();
  return (
    <div className={fieldStackClasses}>
      <label htmlFor={id} className={labelClasses}>
        Invite a learner
      </label>
      <InputGroup>
        <InputGroupAddon>
          <EnvelopeIcon />
        </InputGroupAddon>
        <InputGroupInput
          id={id}
          type="email"
          aria-invalid
          aria-describedby={`${id}-error`}
          defaultValue="sam@example"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Add</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p id={`${id}-error`} className={errorMessageClasses}>
        <AlertIcon />
        Enter a full email address, such as sam@example.com.
      </p>
    </div>
  );
}

function InputGroupsSection({ scopeId }: { scopeId: string }) {
  return (
    <>
      <Section title="InputGroup · variants">
        {inputVariantNames.map((variant) => (
          <InputGroup key={variant} variant={variant}>
            <InputGroupAddon>
              <MagnifyingGlassIcon />
            </InputGroupAddon>
            <InputGroupInput
              aria-label={`${scopeId} ${variant} search`}
              defaultValue={inputValues[variant]}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                variant="ghost"
                size="icon-xs"
                aria-label={`Clear ${variant} search`}
              >
                <XIcon />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        ))}
      </Section>
      <Section title="InputGroup · sizes">
        {fieldSizes.map((size) => (
          <InputGroup key={size}>
            <InputGroupAddon>
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput
              size={size}
              aria-label={`${scopeId} ${size} host`}
              defaultValue="course.example"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="sm">Copy</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        ))}
      </Section>
      <Section title="InputGroup · mono with prefix and action">
        <InputGroup variant="mono">
          <InputGroupAddon>
            <InputGroupText>id</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            aria-label={`${scopeId} course id`}
            defaultValue="crs_7f3a91c2"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Copy</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Section>
      <Section title="InputGroup · states">
        <InputGroup>
          <InputGroupInput
            aria-label={`${scopeId} invalid host`}
            aria-invalid
            defaultValue="not a host"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              variant="ghost"
              size="icon-sm"
              aria-label="Clear host"
            >
              <XIcon />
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
            <InputGroupButton variant="secondary">Copy</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput
            aria-label={`${scopeId} pending email`}
            type="email"
            defaultValue="sam@example.com"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton loading>Add</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon>
            <MagnifyingGlassIcon />
          </InputGroupAddon>
          <InputGroupInput
            aria-label={`${scopeId} long search`}
            defaultValue="A long search for every lesson about reading rhythm and keeping time"
          />
        </InputGroup>
      </Section>
      <Section title="InputGroup · textarea">
        <InputGroup>
          <InputGroupAddon align="block-start">
            <InputGroupText>Notes</InputGroupText>
          </InputGroupAddon>
          <InputGroupTextarea
            aria-label={`${scopeId} notes`}
            defaultValue="Practice the second exercise twice before the next lesson."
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
      <Section title="InputGroup · invite with an error">
        <InviteEntry />
      </Section>
    </>
  );
}

function CardsSection() {
  return (
    <>
      {(['frame', 'panel'] as const).map((variant) => (
        <Section key={variant} title={`Card · ${variant} with media`}>
          <Card variant={variant}>
            <CardContent padding="none">
              <div
                aria-hidden="true"
                data-lab-media={variant}
                className={mediaClasses}
              />
            </CardContent>
            <CardContent>
              <CardMeta>Music theory</CardMeta>
              <CardTitle>Reading rhythm</CardTitle>
              <CardMeta>Lesson 3 of 8 · 12 minutes</CardMeta>
              <Button className="nx:self-start" endIcon={<ArrowRightIcon />}>
                Continue lesson
              </Button>
            </CardContent>
          </Card>
        </Section>
      ))}
      <Section title="Card · learning step">
        <Card>
          <CardHeader>
            <CardTitle>Practice the second exercise</CardTitle>
            <CardAction>
              <Button variant="ghost" size="icon-sm" aria-label="Edit step">
                <PencilIcon />
              </Button>
            </CardAction>
            <CardDescription>
              Clap the pattern twice, then play it slowly.
            </CardDescription>
          </CardHeader>
          <CardContent padding="none">
            <CardRow>
              <span>Status</span>
              <span>Upcoming</span>
            </CardRow>
            <CardRow>
              <span>Length</span>
              <span>8 minutes</span>
            </CardRow>
          </CardContent>
          <CardFooter>
            <CardMeta>Updated 2 minutes ago</CardMeta>
            <Button variant="secondary">Open step</Button>
          </CardFooter>
        </Card>
      </Section>
      <Section title="Card · long title">
        <Card>
          <CardHeader>
            <CardTitle>
              Reading rhythm and keeping time in compound meters for the
              intermediate ensemble course
            </CardTitle>
            <CardAction>
              <Button variant="ghost" size="sm">
                Edit
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className={paragraphClasses}>
              Six lessons, each with a short practice exercise.
            </p>
          </CardContent>
        </Card>
      </Section>
    </>
  );
}

const longBody = Array.from(
  { length: 24 },
  (_, i) => `Step ${i + 1}: clap the pattern, then play it slowly once more.`
);

function DialogsSection() {
  return (
    <Section title="Dialog · sizes and options">
      <div className={rowClasses}>
        {dialogSizes.map((size) => (
          <Dialog key={size}>
            <DialogTrigger asChild>
              <Button variant="secondary">{`Open ${size} dialog`}</Button>
            </DialogTrigger>
            <DialogContent size={size}>
              <DialogHeader>
                <DialogTitle>{`Edit learning goal (${size})`}</DialogTitle>
                <DialogDescription>
                  Your goal shows on the course overview.
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <Input
                  aria-label={`${size} dialog goal`}
                  defaultValue="Finish the rhythm unit"
                />
              </DialogBody>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="secondary">Cancel</Button>
                </DialogClose>
                <Button>Save goal</Button>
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
                Edit the learning goal for reading rhythm and keeping time in
                compound meters
              </DialogTitle>
              <DialogDescription>
                The title wraps and the dialog stays inside the viewport.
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
              <DialogTitle>Practice plan</DialogTitle>
              <DialogDescription>
                The body scrolls inside the dialog.
              </DialogDescription>
            </DialogHeader>
            <DialogBody>
              {longBody.map((line) => (
                <p key={line} className={paragraphClasses}>
                  {line}
                </p>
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
            <Button variant="secondary">Open meta dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader meta="Lesson 3 of 8">
              <DialogTitle>Resume lesson</DialogTitle>
              <DialogDescription>
                Pick up where you stopped last time.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter meta="Saved 2 minutes ago">
              <DialogClose asChild>
                <Button variant="secondary">Not now</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button endIcon={<ArrowRightIcon />}>Resume</Button>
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
      preferences={textPreferences(textSize)}
      className={scopePaddingClasses}
    >
      <div data-lab-mode={mode} className={panelClasses}>
        <h2 className={modeTitleClasses}>
          {mode === 'light' ? 'Light' : 'Dark'}
        </h2>
        <ButtonsSection />
        <InputsSection scopeId={mode} />
        <InputGroupsSection scopeId={mode} />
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
        preferences={textPreferences(textSize)}
        className={scopePaddingClasses}
      >
        <header className={rowClasses}>
          <h1 className={headingClasses}>{`Lab (${chosenBrand})`}</h1>
          <Button asChild variant="ghost" size="sm">
            <a href="?view=screen">Screen</a>
          </Button>
          <ToolbarToggle
            pressed={textSize === '200'}
            onPress={() => setTextSize(toggledTextSize)}
          >
            200% text
          </ToolbarToggle>
        </header>
      </SystemScope>
      <div className="nx:grid nx:grid-cols-1 nx:xl:grid-cols-2">
        <ModePanel mode="light" textSize={textSize} />
        <ModePanel mode="dark" textSize={textSize} />
      </div>
    </main>
  );
}
