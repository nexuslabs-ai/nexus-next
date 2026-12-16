import { useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { Button } from '../components/button/button.tsx';
import {
  Card,
  CardContent,
  CardDescription,
  CardMeta,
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
import { SystemScope } from '../scope/scope.tsx';

import { CourseArt } from './course-art.tsx';
import {
  type Course,
  type CourseImage,
  type Lesson,
  screenCourses,
} from './course-fixture.ts';
import { alertGlyphPath } from './field-error.tsx';
import {
  initialTextSize,
  textPreferences,
  type TextSize,
  toggledTextSize,
  ToolbarToggle,
} from './gallery.tsx';

export type CourseOverviewProps = {
  courses: Course[];
  saveGoal: (lessonId: string, goal: string) => Promise<void>;
};

const SAVE_DELAY_MS = 900;

const toolbarClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:[gap:var(--nx-spacing-2)] nx:[padding:var(--nx-spacing-2)_var(--nx-spacing-4)] nx:[border-block-end:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]';
const rowClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:[gap:var(--nx-control-gap)]';
// In a card under 30rem (480px) the next actions stack at full width.
const actionRowClasses = `${rowClasses} nx:@max-[30rem]:flex-col nx:@max-[30rem]:items-stretch`;
const shellClasses =
  'nx:mx-auto nx:box-border nx:grid nx:w-full nx:max-w-[1120px] nx:grid-cols-1 nx:items-start nx:[gap:var(--nx-spacing-6)] nx:[padding:var(--nx-spacing-4)] nx:md:grid-cols-[240px_minmax(0,1fr)] nx:md:[padding:var(--nx-spacing-6)]';
const sidebarClasses = 'nx:hidden nx:min-w-0 nx:md:block';
const mainClasses =
  'nx:flex nx:min-w-0 nx:flex-col nx:[gap:var(--nx-spacing-6)]';
const headerClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:[gap:var(--nx-spacing-3)]';
const headingClasses =
  'nx:m-0 nx:min-w-0 nx:[font:var(--nx-typography-font-heading)] nx:[letter-spacing:var(--nx-typography-letterspacing-heading)] nx:[overflow-wrap:anywhere] nx:text-balance';
const narrowOnlyClasses = 'nx:md:hidden';
const linkListClasses =
  'nx:m-0 nx:flex nx:list-none nx:flex-col nx:p-0 nx:[gap:var(--nx-spacing-1)]';
const linkTextClasses = 'nx:w-full nx:min-w-0 nx:text-start';
// As many 20rem columns as fit, so wide screens show courses side by side.
const courseListClasses =
  'nx:grid nx:[grid-template-columns:repeat(auto-fill,minmax(min(100%,20rem),1fr))] nx:[gap:var(--nx-spacing-6)]';
const courseTextClasses = 'nx:grid nx:min-w-0 nx:[gap:var(--nx-spacing-1)]';
const mediaClasses =
  'nx:block nx:[aspect-ratio:var(--nx-media-ratio)] nx:[overflow:clip] nx:[background:var(--nx-color-muted)]';
const placeholderClasses =
  'nx:flex nx:flex-col nx:items-center nx:justify-center nx:text-center nx:[gap:var(--nx-spacing-2)] nx:[aspect-ratio:var(--nx-media-ratio)] nx:[padding:var(--nx-spacing-4)] nx:[background:var(--nx-color-muted)] nx:[color:var(--nx-color-muted-foreground)] nx:[font:var(--nx-typography-font-caption)]';
const iconClasses = 'nx:shrink-0 nx:size-[var(--nx-icon-size-md)]';
const stripClasses =
  'nx:m-0 nx:flex nx:list-none nx:flex-col nx:items-stretch nx:p-0 nx:[gap:var(--nx-spacing-2)] nx:@min-[30rem]:flex-row nx:@min-[30rem]:flex-wrap';
const stepItemClasses = 'nx:flex nx:min-w-0 nx:max-w-full';
// The text keeps at least 6em beside the marker. Its 6em is a minimum width,
// not a basis, so it counts in the control's own width and a short title
// stays beside the marker. With less room, the text wraps under the marker and
// takes the control's width, so words do not break.
const stepClasses =
  'nx:flex nx:min-w-0 nx:flex-wrap nx:items-center nx:text-start nx:[gap:var(--nx-spacing-3)]';
const stepTextClasses =
  'nx:flex nx:flex-col nx:[flex:1_1_0] nx:[min-width:6em]';
const stepLabelClasses =
  'nx:inline-flex nx:items-center nx:[gap:var(--nx-spacing-1)] nx:[font:var(--nx-typography-font-caption)]';
const markerBaseClasses =
  'nx:inline-flex nx:shrink-0 nx:items-center nx:justify-center nx:box-border nx:rounded-full nx:[width:max(var(--nx-step-marker-size),1lh)] nx:[height:max(var(--nx-step-marker-size),1lh)] nx:[font:var(--nx-typography-font-label)]';
const markerClasses: Record<Lesson['progress'], string> = {
  completed: `${markerBaseClasses} nx:[border:var(--nx-borderwidth-default)_solid_transparent] nx:[background:var(--nx-color-success-subtle)] nx:[color:var(--nx-color-success-subtle-foreground)]`,
  active: `${markerBaseClasses} nx:[border:var(--nx-borderwidth-strong)_solid_var(--nx-color-primary-subtle-foreground)]`,
  upcoming: `${markerBaseClasses} nx:[border:var(--nx-borderwidth-default)_solid_var(--nx-color-control-border)]`,
};
const actionStackClasses = 'nx:flex nx:flex-col';
const statusClasses = 'nx:flex nx:flex-col nx:items-start';
const pillClasses =
  'nx:inline-flex nx:items-center nx:[gap:var(--nx-spacing-2)] nx:[padding:var(--nx-spacing-1)_var(--nx-spacing-3)] nx:[border-radius:var(--nx-radius-control)] nx:[background:var(--nx-color-success-subtle)] nx:[color:var(--nx-color-success-subtle-foreground)] nx:[font:var(--nx-typography-font-label)]';
const completedClasses = `${pillClasses} nx:self-start nx:[margin:0]`;
const noLessonsClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-body)] nx:[color:var(--nx-color-muted-foreground)]';
const savedClasses = `${pillClasses} nx:[margin:var(--nx-spacing-3)_0_0]`;
const resumeClasses =
  'nx:[margin:var(--nx-spacing-3)_0_0] nx:[font:var(--nx-typography-font-body)] nx:[overflow-wrap:anywhere]';
const emptyTextClasses = 'nx:grid nx:[gap:var(--nx-spacing-2)]';
const fieldClasses = 'nx:flex nx:flex-col nx:[gap:var(--nx-spacing-2)]';
const labelClasses =
  'nx:[font:var(--nx-typography-font-label)] nx:[color:var(--nx-color-foreground)]';
const hintClasses =
  'nx:m-0 nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)]';
const alertClasses =
  'nx:m-0 nx:flex nx:items-start nx:[gap:var(--nx-spacing-2)] nx:[padding:var(--nx-spacing-3)] nx:[border-radius:var(--nx-radius-control)] nx:[background:var(--nx-color-error-subtle)] nx:[color:var(--nx-color-error-subtle-foreground)] nx:[font:var(--nx-typography-font-body)]';
const questionClasses =
  'nx:[margin:0_auto_0_0] nx:[font:var(--nx-typography-font-label)] nx:[color:var(--nx-color-foreground)]';
// "Saving your goal…" shows on the Save arc's beat, one state duration in.
const pendingStatusClasses = 'nx:show-after-state';

function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClasses}
    >
      <path d={path} />
    </svg>
  );
}
const ArrowRightIcon = () => <Icon path="M2.5 8h11M9 3.5L13.5 8 9 12.5" />;
const CheckIcon = () => <Icon path="M3 8.5l3 3 7-7" />;
const MenuIcon = () => <Icon path="M2.5 4h11M2.5 8h11M2.5 12h11" />;
const AlertIcon = () => <Icon path={alertGlyphPath} />;
const MissingImageIcon = () => (
  <Icon path="M2 3h12v10H2zM2 11l4-4 3 3 2-2 3 3M2 2l12 12" />
);

const courseAnchor = (course: Course) => `course-${course.id}`;
const courseTitleId = (anchor: string) => `${anchor}-title`;
const totalMinutes = (lessons: Lesson[]) =>
  lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
/** `count` with its noun, singular for one: "1 lesson", "12 minutes". */
const counted = (count: number, noun: string) =>
  `${count} ${noun}${count === 1 ? '' : 's'}`;

/** Focuses the element when it mounts. Stable, so it runs only then. */
function focusOnMount(node: HTMLElement | null) {
  node?.focus();
}

function CourseLinks({
  courses,
  onChoose,
}: {
  courses: Course[];
  onChoose?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <ul className={linkListClasses}>
      {courses.map((course) => (
        <li key={course.id}>
          <Button asChild variant="ghost" className="nx:w-full">
            <a href={`#${courseAnchor(course)}`} onClick={onChoose}>
              <span className={linkTextClasses}>{course.title}</span>
            </a>
          </Button>
        </li>
      ))}
    </ul>
  );
}

/** Below 768px, the course links in a Dialog. A chosen link focuses its course. */
function CourseMenu({ courses }: { courses: Course[] }) {
  const [open, setOpen] = useState(false);
  const chosen = useRef<string | null>(null);

  function choose(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    chosen.current = event.currentTarget.hash.slice(1);
    setOpen(false);
  }

  function focusChosenCourse(event: Event) {
    const anchor = chosen.current;
    chosen.current = null;
    if (!anchor) return;
    event.preventDefault();
    document.getElementById(courseTitleId(anchor))?.focus();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="secondary"
          startIcon={<MenuIcon />}
          data-screen-dialog=""
        >
          Course menu
        </Button>
      </DialogTrigger>
      <DialogContent size="sm" onCloseAutoFocus={focusChosenCourse}>
        <DialogHeader>
          <DialogTitle>Courses</DialogTitle>
          <DialogDescription>Go to a course on this page.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <CourseLinks courses={courses} onChoose={choose} />
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

function CourseMedia({ image }: { image: CourseImage | null }) {
  if (!image) {
    return (
      <div data-lab-media="unavailable" className={placeholderClasses}>
        <MissingImageIcon />
        Course image unavailable
      </div>
    );
  }
  return (
    <div data-lab-media="art" className={mediaClasses}>
      <CourseArt image={image} />
    </div>
  );
}

function StepLabel({ progress }: { progress: Lesson['progress'] }) {
  if (progress === 'completed') {
    return (
      <span className={stepLabelClasses}>
        <CheckIcon />
        Completed
      </span>
    );
  }
  if (progress === 'active') {
    return <span className={stepLabelClasses}>Current</span>;
  }
  return null;
}

/** Arrow keys and the step each takes through the lessons. */
const ARROW_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

/**
 * The numbered lessons, as a radio group: the checked lesson is the one the
 * next action and the goal apply to. It is the group's one Tab stop, and the
 * arrow keys move to the next or previous lesson and check it, wrapping at
 * the ends.
 */
function LessonStrip({
  lessons,
  chosenId,
  onChoose,
}: {
  lessons: Lesson[];
  chosenId: string | null;
  onChoose: (lessonId: string) => void;
}) {
  const tabStopId = chosenId ?? lessons[0]?.id;

  function moveChoice(event: React.KeyboardEvent<HTMLButtonElement>) {
    const step = ARROW_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const radios = [
      ...(event.currentTarget
        .closest('[role="radiogroup"]')
        ?.querySelectorAll<HTMLButtonElement>('[role="radio"]') ?? []),
    ];
    const from = radios.indexOf(event.currentTarget);
    const to = (from + step + radios.length) % radios.length;
    const lesson = lessons[to];
    if (!lesson) return;
    onChoose(lesson.id);
    radios[to]?.focus();
  }

  return (
    <div className="nx:@container">
      <ol role="radiogroup" aria-label="Lessons" className={stripClasses}>
        {lessons.map((lesson) => {
          const chosen = lesson.id === chosenId;
          return (
            <li
              key={lesson.id}
              role="none"
              data-progress={lesson.progress}
              className={stepItemClasses}
            >
              <Button
                role="radio"
                aria-checked={chosen}
                tabIndex={lesson.id === tabStopId ? 0 : -1}
                variant={chosen ? 'outline' : 'ghost'}
                className="nx:w-full nx:justify-start"
                aria-current={lesson.progress === 'active' ? 'step' : undefined}
                onClick={() => onChoose(lesson.id)}
                onKeyDown={moveChoice}
              >
                <span className={stepClasses}>
                  <span
                    data-lab-lesson-marker
                    className={markerClasses[lesson.progress]}
                  >
                    <span className="nx:sr-only">Lesson </span>
                    {lesson.number}
                  </span>
                  <span data-lab-lesson-text className={stepTextClasses}>
                    <span>{lesson.title}</span>
                    <StepLabel progress={lesson.progress} />
                  </span>
                </span>
              </Button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Sets a lesson's goal. Save shows its pending state, a failed save keeps the
 * text and says what to do, and dismissing unsaved text asks first.
 */
function GoalDialog({
  lesson,
  savedGoal,
  saveGoal,
  onSaved,
}: {
  lesson: Lesson;
  savedGoal: string;
  saveGoal: CourseOverviewProps['saveGoal'];
  onSaved: (lessonId: string, goal: string) => void;
}) {
  const id = useId();
  const fieldRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(savedGoal);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const fieldId = `${id}-goal`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const questionId = `${id}-question`;

  // Escape, Cancel, the close control and the scrim all ask Radix to close.
  function changeOpen(next: boolean) {
    if (next) {
      setDraft(savedGoal);
      setFailed(false);
      setConfirming(false);
      setOpen(true);
      return;
    }
    if (saving || confirming) return;
    if (draft !== savedGoal) {
      setConfirming(true);
      return;
    }
    setOpen(false);
  }

  function keepEditing() {
    setConfirming(false);
    fieldRef.current?.focus();
  }

  /** While the discard choice shows, Escape backs out of it. */
  function keepEditingOnEscape(event: KeyboardEvent) {
    if (!confirming) return;
    event.preventDefault();
    keepEditing();
  }

  function discard() {
    setConfirming(false);
    setFailed(false);
    setOpen(false);
  }

  function focusField(event: Event) {
    event.preventDefault();
    fieldRef.current?.focus();
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Enter in the field submits too, so a save in flight ignores it.
    if (saving) return;
    setConfirming(false);
    setFailed(false);
    setSaving(true);
    try {
      await saveGoal(lesson.id, draft);
    } catch {
      // Render the alert before focus moves, so the field is described by it.
      flushSync(() => {
        setSaving(false);
        setFailed(true);
      });
      fieldRef.current?.focus();
      return;
    }
    setSaving(false);
    setOpen(false);
    onSaved(lesson.id, draft);
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" data-screen-dialog="">
          Set learning goal
        </Button>
      </DialogTrigger>
      <DialogContent
        onOpenAutoFocus={focusField}
        onEscapeKeyDown={keepEditingOnEscape}
      >
        <DialogHeader>
          <DialogTitle>Set learning goal</DialogTitle>
          <DialogDescription>
            For lesson {lesson.number}: {lesson.title}.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={save} className="nx:contents">
          <DialogBody>
            <div className={fieldClasses}>
              <label htmlFor={fieldId} className={labelClasses}>
                Learning goal
              </label>
              <Input
                ref={fieldRef}
                id={fieldId}
                autoComplete="off"
                enterKeyHint="done"
                value={draft}
                readOnly={saving}
                aria-describedby={failed ? `${hintId} ${errorId}` : hintId}
                onChange={(event) => setDraft(event.target.value)}
              />
              <p id={hintId} className={hintClasses}>
                Say what you want to get from this lesson.
              </p>
            </div>
            {failed && (
              <p id={errorId} role="alert" className={alertClasses}>
                <AlertIcon />
                Your goal wasn’t saved. Check your connection, then select Save
                again.
              </p>
            )}
          </DialogBody>
          {/* Distinct keys, so React never reuses Keep editing's button as
              Save: a real press's activation runs after the swap and would
              submit the form. */}
          {confirming ? (
            <DialogFooter
              key="question"
              role="group"
              aria-labelledby={questionId}
            >
              <p id={questionId} className={questionClasses}>
                Discard your goal?
              </p>
              <Button
                ref={focusOnMount}
                variant="secondary"
                onClick={keepEditing}
              >
                Keep editing
              </Button>
              <Button variant="destructive" onClick={discard}>
                Discard
              </Button>
            </DialogFooter>
          ) : (
            <DialogFooter
              key="actions"
              meta={
                <span
                  role="status"
                  className={saving ? pendingStatusClasses : undefined}
                >
                  {saving ? 'Saving your goal…' : ''}
                </span>
              }
            >
              <DialogClose asChild>
                <Button variant="secondary" disabled={saving}>
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" loading={saving}>
                Save
              </Button>
            </DialogFooter>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Where a course with no next lesson stands: finished, or nothing yet. */
function CourseEnd({ hasLessons }: { hasLessons: boolean }) {
  if (!hasLessons) return <p className={noLessonsClasses}>No lessons yet</p>;
  return (
    <p className={completedClasses}>
      <CheckIcon />
      Course completed
    </p>
  );
}

function CourseCard({
  course,
  saveGoal,
}: {
  course: Course;
  saveGoal: CourseOverviewProps['saveGoal'];
}) {
  const anchor = courseAnchor(course);
  const titleId = courseTitleId(anchor);
  const hasLessons = course.lessons.length > 0;
  const nextLesson = course.lessons.find(
    (lesson) => lesson.progress !== 'completed'
  );
  // The current lesson is checked at first, so the shown choice is always
  // the one Continue lesson and the goal act on.
  const [chosenId, setChosenId] = useState(nextLesson?.id ?? null);
  const [goals, setGoals] = useState<Record<string, string>>({});
  const [savedLessonId, setSavedLessonId] = useState<string | null>(null);
  const [resumed, setResumed] = useState<Lesson | null>(null);
  const target = course.lessons.find((lesson) => lesson.id === chosenId);
  const savedLesson = course.lessons.find(
    (lesson) => lesson.id === savedLessonId
  );

  function recordGoal(lessonId: string, goal: string) {
    setGoals((saved) => ({ ...saved, [lessonId]: goal }));
    setSavedLessonId(lessonId);
  }

  return (
    <Card asChild variant="frame">
      <section id={anchor} aria-labelledby={titleId}>
        <CardContent padding="none">
          <CourseMedia image={course.image} />
        </CardContent>
        <CardContent>
          <div className={courseTextClasses}>
            <CardMeta>{course.category}</CardMeta>
            <CardTitle asChild>
              <h2 id={titleId} tabIndex={-1}>
                {course.title}
              </h2>
            </CardTitle>
            <CardMeta>
              {counted(course.lessons.length, 'lesson')} ·{' '}
              {counted(totalMinutes(course.lessons), 'minute')}
            </CardMeta>
          </div>
          {hasLessons && (
            <LessonStrip
              lessons={course.lessons}
              chosenId={chosenId}
              onChoose={setChosenId}
            />
          )}
          {nextLesson && target ? (
            <div className={actionStackClasses}>
              <div className={actionRowClasses}>
                <Button
                  endIcon={<ArrowRightIcon />}
                  onClick={() => setResumed(target)}
                >
                  Continue lesson
                </Button>
                <GoalDialog
                  lesson={target}
                  savedGoal={goals[target.id] ?? ''}
                  saveGoal={saveGoal}
                  onSaved={recordGoal}
                />
              </div>
              <div role="status" className={statusClasses}>
                {savedLesson && (
                  <p className={savedClasses}>
                    <CheckIcon />
                    Goal saved for lesson {savedLesson.number}
                  </p>
                )}
                {resumed && (
                  <p className={resumeClasses}>
                    Resuming lesson {resumed.number}: {resumed.title}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <CourseEnd hasLessons={hasLessons} />
          )}
        </CardContent>
      </section>
    </Card>
  );
}

function NoCourses() {
  return (
    <Card variant="frame">
      <CardContent>
        <div className={emptyTextClasses}>
          <CardTitle asChild>
            <h2>No courses yet</h2>
          </CardTitle>
          <CardDescription>Courses you enroll in show up here.</CardDescription>
        </div>
        <Button className="nx:self-start">Browse courses</Button>
      </CardContent>
    </Card>
  );
}

/**
 * The course overview: a page heading, course navigation (a sidebar from
 * 768px, a Course menu below) and a card per course.
 */
export function CourseOverview({ courses, saveGoal }: CourseOverviewProps) {
  const hasCourses = courses.length > 0;
  return (
    <div className={shellClasses}>
      {hasCourses && (
        <nav aria-label="Course navigation" className={sidebarClasses}>
          <CourseLinks courses={courses} />
        </nav>
      )}
      <main className={mainClasses}>
        <header className={headerClasses}>
          <h1 className={headingClasses}>My courses</h1>
          {hasCourses && (
            <div className={narrowOnlyClasses}>
              <CourseMenu courses={courses} />
            </div>
          )}
        </header>
        {hasCourses ? (
          <div className={courseListClasses}>
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} saveGoal={saveGoal} />
            ))}
          </div>
        ) : (
          <NoCourses />
        )}
      </main>
    </div>
  );
}

/** The lab's save: its first call fails, every later call succeeds. */
function createLabSave(): CourseOverviewProps['saveGoal'] {
  let calls = 0;
  return () => {
    calls += 1;
    const fails = calls === 1;
    return new Promise<void>((resolve, reject) => {
      window.setTimeout(() => {
        if (fails) reject(new Error('The lab fails its first save.'));
        else resolve();
      }, SAVE_DELAY_MS);
    });
  };
}

/** The proving screen in the lab, with its mode and text-size options. */
export function Screen() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [textSize, setTextSize] = useState<TextSize>(initialTextSize);
  const [saveGoal] = useState(createLabSave);

  return (
    <SystemScope
      mode={mode}
      preferences={textPreferences(textSize)}
      className="nx:min-h-svh"
    >
      <div className={toolbarClasses}>
        <Button asChild variant="ghost" size="sm">
          <a href="./">Gallery</a>
        </Button>
        <div role="group" aria-label="Screen options" className={rowClasses}>
          <ToolbarToggle
            pressed={mode === 'dark'}
            onPress={() =>
              setMode((previous) => (previous === 'dark' ? 'light' : 'dark'))
            }
          >
            Dark
          </ToolbarToggle>
          <ToolbarToggle
            pressed={textSize === '200'}
            onPress={() => setTextSize(toggledTextSize)}
          >
            200% text
          </ToolbarToggle>
        </div>
      </div>
      <CourseOverview courses={screenCourses} saveGoal={saveGoal} />
    </SystemScope>
  );
}
