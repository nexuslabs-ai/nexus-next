import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, spyOn, userEvent, waitFor, within } from 'storybook/test';

import { SystemScope } from '../scope/scope.tsx';

import {
  completedCourse,
  enrolledCourses,
  noCourses,
} from './course-fixture.ts';
import { CourseOverview, type CourseOverviewProps, Screen } from './screen.tsx';

const meta = {
  title: 'Lab/Screen',
  component: CourseOverview,
  args: { courses: enrolledCourses, saveGoal: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'The proving screen: a course overview whose goal Dialog saves through `saveGoal`. A test fixture, not a product screen.',
      },
    },
  },
} satisfies Meta<typeof CourseOverview>;
export default meta;
type Story = StoryObj<typeof meta>;

type SaveGoal = CourseOverviewProps['saveGoal'];
type SaveCall = {
  lessonId: string;
  goal: string;
  resolve: () => void;
  reject: (reason: Error) => void;
};

/** Makes every saveGoal call wait until the story settles it. */
function holdSaves(saveGoal: SaveGoal) {
  const calls: SaveCall[] = [];
  (saveGoal as ReturnType<typeof fn<SaveGoal>>).mockImplementation(
    (lessonId, goal) =>
      new Promise<void>((resolve, reject) => {
        calls.push({ lessonId, goal, resolve, reject });
      })
  );
  return calls;
}

/** The call a story settles next. */
function call(calls: SaveCall[], index: number) {
  const found = calls[index];
  if (!found)
    throw new Error(`saveGoal has ${calls.length} calls, not ${index + 1}`);
  return found;
}

/** A color role from the element's scope, as the browser computes it. */
function scopeColor(element: Element, role: string) {
  const scope = element.closest('[data-nx-scope]') as HTMLElement;
  const value = getComputedStyle(scope)
    .getPropertyValue(`--nx-color-${role}`)
    .trim();
  if (!value) throw new Error(`--nx-color-${role} is not set`);
  const probe = document.createElement('span');
  probe.style.color = value;
  scope.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

const box = (element: Element) => element.getBoundingClientRect();

const page = within(document.body);

/** A course's card, the region its title names. */
function courseCard(canvasElement: HTMLElement, title: string) {
  return within(canvasElement).getByRole('region', { name: title });
}

/** A lesson's radio in the strip, named from its number. */
function lessonControl(card: HTMLElement, number: number) {
  return within(card).getByRole('radio', {
    name: new RegExp(`^Lesson ${number}\\b`),
  });
}

/** The card's checked lessons, and the lessons in the Tab order. */
function lessonChoice(card: HTMLElement) {
  const radios = within(card).getAllByRole('radio');
  return {
    checked: radios.filter(
      (radio) => radio.getAttribute('aria-checked') === 'true'
    ),
    tabStops: radios.filter((radio) => radio.tabIndex === 0),
  };
}

/**
 * Checks that only `lesson` draws the control-border edge, so the choice has a
 * 3:1 indicator on the card, and that every other lesson draws no edge.
 */
async function expectChosenEdge(card: HTMLElement, lesson: HTMLElement) {
  const radios = within(card).getAllByRole('radio');
  await expect(radios.length).toBeGreaterThan(1);
  // The edge color moves over the state duration; read it once it settles.
  await Promise.all(
    radios.flatMap((radio) =>
      radio.getAnimations().map(({ finished }) => finished)
    )
  );
  const edge = scopeColor(lesson, 'control-border');
  for (const radio of radios) {
    const style = getComputedStyle(radio);
    const name = radio.textContent ?? '';
    if (radio === lesson) {
      await expect(style.borderTopColor, name).toBe(edge);
      await expect(style.borderTopStyle, name).toBe('solid');
      await expect(parseFloat(style.borderTopWidth), name).toBeGreaterThan(0);
      continue;
    }
    await expect(style.borderTopColor, name).not.toBe(edge);
    await expect(style.borderTopColor, name).toBe('rgba(0, 0, 0, 0)');
  }
}

/** Checks that `lesson` is the one checked lesson and the group's one Tab stop. */
async function expectChosen(card: HTMLElement, lesson: HTMLElement) {
  const { checked, tabStops } = lessonChoice(card);
  await expect(checked).toEqual([lesson]);
  await expect(tabStops).toEqual([lesson]);
}

const steps = [
  'overview',
  'lesson chosen',
  'dialog open',
  'busy',
  'error',
  'busy',
  'success',
  'resumed',
];

const GOAL = 'Shade three cast shadows from one lamp';

// Storybook's own runner has no viewport control and dispatches synthetic
// keys. Vitest's resizes the frame and drives the real keyboard, so stories
// that use either run only in the test runner.
const testOnlyTags = ['!dev', '!autodocs'];

async function realKeyboard() {
  const { userEvent: keyboard } = await import('vitest/browser');
  return keyboard;
}

/**
 * Waits two frames. The browser blurs a focused control that turned disabled
 * when it next updates the rendering, so a focus check after this sees it.
 */
async function afterFocusFixup() {
  for (let frame = 0; frame < 2; frame += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}

/** Presses Tab, or Shift+Tab, until `target` has focus. */
async function tabTo(
  target: HTMLElement,
  { shift = false, limit = 40 }: { shift?: boolean; limit?: number } = {}
) {
  const keyboard = await realKeyboard();
  for (let presses = 0; presses < limit; presses++) {
    if (document.activeElement === target) return;
    await keyboard.tab({ shift });
  }
  await expect(target, `focus after ${limit} Tab presses`).toHaveFocus();
}

/**
 * Runs `check` in a viewport `width` px wide and `height` px tall, then
 * restores the test's own.
 */
async function atViewportWidth(
  width: number,
  check: () => Promise<void>,
  height = 900
) {
  const { page: browser } = await import('vitest/browser');
  const { innerWidth, innerHeight } = window;
  try {
    await browser.viewport(width, height);
    await waitFor(() => expect(window.innerWidth).toBe(width));
    await waitFor(() => expect(window.innerHeight).toBe(height));
    await check();
  } finally {
    await browser.viewport(innerWidth, innerHeight);
  }
}

/** Waits for the element's running motion to end, so its box holds still. */
async function settled(element: HTMLElement) {
  await Promise.all(element.getAnimations().map(({ finished }) => finished));
  return element;
}

/** Holds a dialog's exit from the moment it starts. Returns the release. */
function holdExit(dialog: HTMLElement) {
  const observer = new MutationObserver(() => {
    if (dialog.getAttribute('data-state') !== 'closed') return;
    observer.disconnect();
    for (const animation of dialog.getAnimations()) animation.pause();
  });
  observer.observe(dialog, { attributeFilter: ['data-state'] });
  return () => {
    observer.disconnect();
    for (const animation of dialog.getAnimations()) animation.finish();
  };
}

/** React's warnings about updates outside its test scope. */
const ACT_WARNING = /inside an `act` scope|not wrapped in act\(/;

/**
 * Records console errors until the returned function is called, which stops
 * and returns React's act warnings among them. The story setup lets those
 * through, so a story that must cause none checks them itself.
 */
function watchActWarnings() {
  const errors = spyOn(console, 'error');
  return async () => {
    await afterFocusFixup();
    const warnings = errors.mock.calls
      .map(([message]) => String(message))
      .filter((message) => ACT_WARNING.test(message));
    errors.mockRestore();
    return warnings;
  };
}

/** Opens the card's goal Dialog and types the goal. */
async function openGoal(card: HTMLElement) {
  await userEvent.click(
    within(card).getByRole('button', { name: 'Set learning goal' })
  );
  const dialog = await settled(
    await page.findByRole('dialog', { name: 'Set learning goal' })
  );
  const field = within(dialog).getByRole('textbox', { name: 'Learning goal' });
  await userEvent.type(field, GOAL);
  return { dialog, field };
}

/** Closes a goal Dialog with unsaved text: Escape, then Discard. */
async function discardGoal(dialog: HTMLElement) {
  await userEvent.keyboard('{Escape}');
  const choice = await within(dialog).findByRole('group', {
    name: 'Discard your goal?',
  });
  await userEvent.click(
    within(choice).getByRole('button', { name: 'Discard' })
  );
  await waitFor(() => expect(dialog).not.toBeInTheDocument());
}

/**
 * Sizes the frame so the lesson strip's query container is `width` px wide.
 * The frame starts that wide, so the course list holds one column, then each
 * pass widens it by what the container still lacks.
 */
async function stripContainerAt(
  frame: HTMLElement,
  strip: HTMLElement,
  width: number
) {
  const container = strip.parentElement as HTMLElement;
  frame.style.width = `${width}px`;
  for (let pass = 0; pass < 3; pass++) {
    const missing = width - box(container).width;
    if (missing === 0) break;
    frame.style.width = `${box(frame).width + missing}px`;
  }
  await expect(box(container).width, `frame ${box(frame).width}px`).toBe(width);
}

function Framed(args: CourseOverviewProps) {
  return (
    <div data-testid="frame" className="nx:w-full nx:shrink-0">
      <CourseOverview {...args} />
    </div>
  );
}

/** Checks each lesson's progress: a marker, and its label and check. */
async function expectProgress(card: HTMLElement) {
  const controls = within(card).getAllByRole('radio');
  await expect(controls).toHaveLength(5);
  const items = controls.map((control) => control.closest('li') as HTMLElement);
  for (const [index, control] of controls.entries()) {
    const item = items[index]!;
    const marker = within(control).getByText(String(index + 1));
    await expect(marker).toHaveTextContent(`Lesson ${index + 1}`);
    await expect(box(marker).width).toBeGreaterThanOrEqual(32);
    await expect(box(marker).height).toBeGreaterThanOrEqual(32);
    const progress = item.getAttribute('data-progress');
    if (progress === 'completed') {
      await expect(control).toHaveTextContent(/Completed$/);
      await expect(control.querySelectorAll('svg')).toHaveLength(1);
      await expect(control).not.toHaveAttribute('aria-current');
      continue;
    }
    if (progress === 'active') {
      await expect(control).toHaveTextContent(/Current$/);
      await expect(control).toHaveAttribute('aria-current', 'step');
      const style = getComputedStyle(marker);
      await expect(style.borderTopWidth).toBe('2px');
      await expect(style.borderTopStyle).toBe('solid');
      await expect(style.borderTopColor).toBe(
        scopeColor(marker, 'primary-subtle-foreground')
      );
      continue;
    }
    await expect(progress).toBe('upcoming');
    await expect(control).not.toHaveTextContent(/Completed|Current/);
    await expect(control.querySelectorAll('svg')).toHaveLength(0);
    await expect(control).not.toHaveAttribute('aria-current');
  }
  const progress = items.map((item) => item.getAttribute('data-progress'));
  await expect(progress).toEqual([
    'completed',
    'completed',
    'active',
    'upcoming',
    'upcoming',
  ]);
}

/** Checks the failed-save alert: its text, colors and link to the field. */
async function expectSaveAlert(dialog: HTMLElement, field: HTMLElement) {
  const alert = await within(dialog).findByRole('alert');
  await expect(alert).toHaveTextContent(
    'Your goal wasn’t saved. Check your connection, then select Save again.'
  );
  const style = getComputedStyle(alert);
  await expect(style.color).toBe(scopeColor(alert, 'error-subtle-foreground'));
  await expect(style.backgroundColor).toBe(scopeColor(alert, 'error-subtle'));
  await expect(field.getAttribute('aria-describedby')).toContain(alert.id);
}

/** Checks the card's "Goal saved" status names the lesson, and its colors. */
async function expectGoalSaved(card: HTMLElement, lesson: number) {
  const status = within(card).getByRole('status');
  const saved = within(status).getByText(`Goal saved for lesson ${lesson}`);
  const style = getComputedStyle(saved);
  await expect(style.color).toBe(
    scopeColor(saved, 'success-subtle-foreground')
  );
  await expect(style.backgroundColor).toBe(scopeColor(saved, 'success-subtle'));
}

/**
 * The status's opacity at `time` ms into its pending hold, with its motions
 * paused there. Returns '1' when nothing holds it.
 */
function statusOpacityAt(status: Element, time: number) {
  for (const motion of status.getAnimations()) {
    motion.pause();
    motion.currentTime = time;
  }
  return getComputedStyle(status).opacity;
}

/**
 * While a save is in flight the field is read-only, so typing changes
 * nothing, Cancel is disabled, and Escape, the close control and the scrim
 * leave the Dialog open with no discard question.
 */
async function expectSaveHoldsDialog(dialog: HTMLElement, field: HTMLElement) {
  await expect(field).toHaveAttribute('readonly');
  await expect(
    within(dialog).getByRole('button', { name: 'Cancel' })
  ).toBeDisabled();
  await userEvent.type(field, ' twice');
  await expect(field).toHaveValue(GOAL);
  const dismissals: [string, () => Promise<unknown>][] = [
    ['Escape', () => userEvent.keyboard('{Escape}')],
    [
      'the close control',
      () =>
        userEvent.click(within(dialog).getByRole('button', { name: 'Close' })),
    ],
    [
      'the scrim',
      () => userEvent.click(dialog.previousElementSibling as Element),
    ],
  ];
  await expect(dismissals).toHaveLength(3);
  for (const [name, dismiss] of dismissals) {
    await dismiss();
    await expect(dialog, name).toHaveAttribute('data-state', 'open');
    await expect(
      within(dialog).queryByRole('group', { name: 'Discard your goal?' }),
      name
    ).toBeNull();
  }
}

/**
 * The recipe's flow with the pointer: choose lesson 3, the current lesson,
 * open the goal Dialog, save, fail, save again, succeed, then resume it.
 * Lesson 3 is checked at first, so the walk moves the choice to lesson 4 and
 * back, and the step fails if choosing does nothing.
 */
export const ProvingFlow: Story = {
  play: async ({ canvasElement, args }) => {
    const reached: string[] = [];
    const calls = holdSaves(args.saveGoal);
    const card = courseCard(canvasElement, 'Drawing light and shadow');

    await expect(within(canvasElement).getAllByRole('region')).toHaveLength(
      enrolledCourses.length
    );
    await expectProgress(card);
    const lesson = lessonControl(card, 3);
    await expectChosen(card, lesson);
    reached.push('overview');

    const next = lessonControl(card, 4);
    await userEvent.click(next);
    await expectChosen(card, next);
    await expect(lesson).toHaveAttribute('aria-current', 'step');
    await userEvent.click(lesson);
    await expectChosen(card, lesson);
    reached.push('lesson chosen');

    await userEvent.click(
      within(card).getByRole('button', { name: 'Set learning goal' })
    );
    const dialog = await page.findByRole('dialog', {
      name: 'Set learning goal',
    });
    await expect(dialog).toHaveAccessibleDescription(
      'For lesson 3: Cast shadows.'
    );
    const field = within(dialog).getByRole('textbox', {
      name: 'Learning goal',
    });
    await waitFor(() => expect(field).toHaveFocus());
    // Enter saves, so a phone keyboard labels its key "done", not "return".
    await expect(field).toHaveAttribute('enterkeyhint', 'done');
    reached.push('dialog open');

    await userEvent.type(field, GOAL);
    const save = within(dialog).getByRole('button', { name: 'Save' });
    await userEvent.click(save);
    await expect(save).toHaveAttribute('aria-busy', 'true');
    const status = within(dialog).getByRole('status');
    await expect(status).toHaveTextContent('Saving your goal…');
    // The status shows on the arc's beat, one state duration in.
    await expect(statusOpacityAt(status, 100), 'status at 100ms').toBe('0');
    await expect(statusOpacityAt(status, 200), 'status at 200ms').toBe('1');
    await expect(calls).toHaveLength(1);
    await expect(call(calls, 0)).toMatchObject({
      lessonId: 'cast-shadows',
      goal: GOAL,
    });
    await expectSaveHoldsDialog(dialog, field);
    reached.push('busy');

    call(calls, 0).reject(new Error('The network request failed.'));
    await expectSaveAlert(dialog, field);
    await expect(field).toHaveValue(GOAL);
    await waitFor(() => expect(field).toHaveFocus());
    await expect(save).not.toHaveAttribute('aria-busy');
    await expect(within(dialog).getByRole('status')).toHaveTextContent('');
    reached.push('error');

    await userEvent.click(save);
    await expect(save).toHaveAttribute('aria-busy', 'true');
    await expect(within(dialog).queryByRole('alert')).toBeNull();
    await expect(within(dialog).getByRole('status')).toHaveTextContent(
      'Saving your goal…'
    );
    await expect(calls).toHaveLength(2);
    reached.push('busy');

    call(calls, 1).resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() =>
      expect(
        within(card).getByRole('button', { name: 'Set learning goal' })
      ).toHaveFocus()
    );
    await expectGoalSaved(card, 3);
    reached.push('success');

    await userEvent.click(
      within(card).getByRole('button', { name: 'Continue lesson' })
    );
    await expect(within(card).getByRole('status')).toHaveTextContent(
      'Resuming lesson 3: Cast shadows'
    );
    reached.push('resumed');

    await expect(reached).toEqual(steps);

    // The goal reopens as saved: the text typed while saving was never added.
    await userEvent.click(
      within(card).getByRole('button', { name: 'Set learning goal' })
    );
    const reopened = await page.findByRole('dialog', {
      name: 'Set learning goal',
    });
    await expect(
      within(reopened).getByRole('textbox', { name: 'Learning goal' })
    ).toHaveValue(GOAL);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(reopened).not.toBeInTheDocument());
  },
};

/**
 * The same walk on the real keyboard: Tab, the arrow keys in the lesson
 * group, Enter, Space and Escape.
 */
export const KeyboardFlow: Story = {
  tags: testOnlyTags,
  play: async ({ canvasElement, args }) => {
    const keyboard = await realKeyboard();
    const reached: string[] = [];
    const calls = holdSaves(args.saveGoal);
    const card = courseCard(canvasElement, 'Drawing light and shadow');
    const lesson = lessonControl(card, 3);
    await expectChosen(card, lesson);
    reached.push('overview');

    // The checked lesson is the group's Tab stop. Arrows move and check.
    await tabTo(lesson);
    await keyboard.keyboard('{ArrowRight}');
    const next = lessonControl(card, 4);
    await expect(next).toHaveFocus();
    await expectChosen(card, next);
    await keyboard.keyboard('{ArrowLeft}');
    await expect(lesson).toHaveFocus();
    await expectChosen(card, lesson);
    reached.push('lesson chosen');

    const trigger = within(card).getByRole('button', {
      name: 'Set learning goal',
    });
    await tabTo(trigger);
    await keyboard.keyboard('{Enter}');
    const dialog = await page.findByRole('dialog', {
      name: 'Set learning goal',
    });
    const field = within(dialog).getByRole('textbox', {
      name: 'Learning goal',
    });
    await waitFor(() => expect(field).toHaveFocus());
    reached.push('dialog open');

    await keyboard.keyboard(GOAL);
    await keyboard.keyboard('{Enter}');
    const save = within(dialog).getByRole('button', { name: 'Save' });
    await expect(save).toHaveAttribute('aria-busy', 'true');
    await expect(within(dialog).getByRole('status')).toHaveTextContent(
      'Saving your goal…'
    );
    // The field keeps focus and is read-only while it saves.
    await expect(field).toHaveFocus();
    await keyboard.keyboard(' twice');
    await expect(field).toHaveValue(GOAL);
    reached.push('busy');

    call(calls, 0).reject(new Error('The network request failed.'));
    await expectSaveAlert(dialog, field);
    await waitFor(() => expect(field).toHaveFocus());
    await expect(field).toHaveValue(GOAL);
    // Escape asks before discarding, and Escape again keeps editing.
    await keyboard.keyboard('{Escape}');
    const choice = await within(dialog).findByRole('group', {
      name: 'Discard your goal?',
    });
    await waitFor(() =>
      expect(
        within(choice).getByRole('button', { name: 'Keep editing' })
      ).toHaveFocus()
    );
    await keyboard.keyboard('{Escape}');
    await waitFor(() =>
      expect(
        within(dialog).queryByRole('group', { name: 'Discard your goal?' })
      ).toBeNull()
    );
    await expect(dialog).toBeInTheDocument();
    await expect(field).toHaveFocus();
    await expect(field).toHaveValue(GOAL);
    reached.push('error');

    // The footer that comes back after the question is a new one.
    const retry = within(dialog).getByRole('button', { name: 'Save' });
    await tabTo(retry);
    await keyboard.keyboard(' ');
    await expect(retry).toHaveAttribute('aria-busy', 'true');
    await expect(calls).toHaveLength(2);
    // Save is busy, not natively disabled, so it keeps focus, and Tab stays
    // in the dialog.
    await afterFocusFixup();
    await expect(retry).toHaveFocus();
    await keyboard.tab();
    await expect(dialog).toContainElement(
      document.activeElement as HTMLElement
    );
    reached.push('busy');

    call(calls, 1).resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await expectGoalSaved(card, 3);
    reached.push('success');

    await tabTo(within(card).getByRole('button', { name: 'Continue lesson' }), {
      shift: true,
    });
    await keyboard.keyboard('{Enter}');
    await expect(within(card).getByRole('status')).toHaveTextContent(
      'Resuming lesson 3: Cast shadows'
    );
    reached.push('resumed');

    await expect(reached).toEqual(steps);
  },
};

/**
 * With unsaved edits, Escape, Cancel, the close control and the scrim ask
 * first. A click on the scrim while the question shows leaves it showing.
 * Keep editing returns to the text, and Discard closes without saving. Real
 * keys and pointer, so React logs no act() warning, and the story checks it.
 */
export const DiscardUnsavedGoal: Story = {
  tags: testOnlyTags,
  play: async ({ canvasElement, args }) => {
    const actWarnings = watchActWarnings();
    const { userEvent: real } = await import('vitest/browser');
    const card = courseCard(canvasElement, 'Drawing light and shadow');
    const trigger = within(card).getByRole('button', {
      name: 'Set learning goal',
    });
    await real.click(trigger);
    const dialog = await settled(
      await page.findByRole('dialog', { name: 'Set learning goal' })
    );
    const field = within(dialog).getByRole('textbox', {
      name: 'Learning goal',
    });
    const scrim = dialog.previousElementSibling as HTMLElement;
    await expect(scrim).toHaveAttribute('data-slot', 'dialog-overlay');
    // A corner of the scrim, outside the panel.
    const pressScrim = () => real.click(scrim, { position: { x: 4, y: 4 } });
    await waitFor(() => expect(field).toHaveFocus());
    await real.keyboard(GOAL);

    const dismissals: [string, () => Promise<unknown>][] = [
      ['Escape', () => real.keyboard('{Escape}')],
      [
        'Cancel',
        () =>
          real.click(within(dialog).getByRole('button', { name: 'Cancel' })),
      ],
      [
        'the close control',
        () => real.click(within(dialog).getByRole('button', { name: 'Close' })),
      ],
      ['the scrim', pressScrim],
    ];
    await expect(dismissals).toHaveLength(4);
    for (const [index, [name, dismiss]] of dismissals.entries()) {
      await dismiss();
      const choice = await within(dialog).findByRole('group', {
        name: 'Discard your goal?',
      });
      await expect(dialog, name).toHaveAttribute('data-state', 'open');
      const keep = within(choice).getByRole('button', { name: 'Keep editing' });
      await waitFor(() => expect(keep, name).toHaveFocus());
      // The scrim leaves the question showing, with focus on Keep editing.
      await pressScrim();
      await expect(dialog, name).toHaveAttribute('data-state', 'open');
      await expect(choice, name).toBeInTheDocument();
      await expect(keep, name).toHaveFocus();
      // Pressed by key and by pointer in turn.
      if (index % 2 === 0) await real.keyboard('{Enter}');
      else await real.click(keep);
      // Save takes Keep editing's place, and a real press must not reach it.
      await expect(dialog, name).toHaveAttribute('data-state', 'open');
      await expect(args.saveGoal, name).not.toHaveBeenCalled();
      await expect(
        within(dialog).queryByRole('group', { name: 'Discard your goal?' }),
        name
      ).toBeNull();
      await expect(field, name).toHaveValue(GOAL);
      await expect(field, name).toHaveFocus();
    }

    await real.keyboard('{Escape}');
    const choice = await within(dialog).findByRole('group', {
      name: 'Discard your goal?',
    });
    await real.click(within(choice).getByRole('button', { name: 'Discard' }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(args.saveGoal).not.toHaveBeenCalled();
    await expect(within(card).getByRole('status')).toHaveTextContent('');

    // The draft is gone: the field reopens empty, and closes without asking.
    await real.click(trigger);
    const reopened = await page.findByRole('dialog', {
      name: 'Set learning goal',
    });
    await expect(
      within(reopened).getByRole('textbox', { name: 'Learning goal' })
    ).toHaveValue('');
    await real.keyboard('{Escape}');
    await waitFor(() => expect(reopened).not.toBeInTheDocument());
    await expect(await actWarnings()).toEqual([]);
  },
};

export const NoEnrolledCourses: Story = {
  args: { courses: noCourses },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', {
      level: 2,
      name: 'No courses yet',
    });
    const card = heading.closest('[data-slot="card"]') as HTMLElement;
    await expect(card).not.toBeNull();
    const sentences = card.querySelectorAll('p');
    await expect(sentences).toHaveLength(1);
    await expect(sentences[0]).toHaveTextContent(
      'Courses you enroll in show up here.'
    );
    await expect(
      within(card).getByRole('button', { name: 'Browse courses' })
    ).toBeVisible();
    await expect(canvas.queryAllByRole('list')).toHaveLength(0);
    await expect(canvas.queryAllByRole('radiogroup')).toHaveLength(0);
    await expect(canvas.queryAllByRole('region')).toHaveLength(0);
  },
};

export const UnavailableCourseImage: Story = {
  args: { courses: [{ ...enrolledCourses[0]!, image: null }] },
  play: async ({ canvasElement }) => {
    const card = courseCard(canvasElement, 'Drawing light and shadow');
    const placeholder = within(card).getByText('Course image unavailable');
    const slot = box(placeholder);
    await expect(Math.abs(slot.height - (slot.width * 9) / 16)).toBeLessThan(1);
    await expect(slot.width).toBeGreaterThan(box(card).width - 3);
    await expect(within(card).queryAllByRole('img')).toHaveLength(0);
    const style = getComputedStyle(placeholder);
    await expect(style.color).toBe(scopeColor(placeholder, 'muted-foreground'));
    await expect(style.backgroundColor).toBe(scopeColor(placeholder, 'muted'));
  },
};

/**
 * The course art fills its 16:9 slot, which clips it to the card's inner
 * corners: 13px, the 14px card radius less its 1px edge.
 */
export const CourseArtStaysInItsSlot: Story = {
  args: { courses: [enrolledCourses[0]!] },
  play: async ({ canvasElement }) => {
    const card = courseCard(canvasElement, 'Drawing light and shadow');
    const slot = card.querySelector<HTMLElement>('[data-lab-media="art"]');
    if (!slot) throw new Error('The card has no art slot');
    const style = getComputedStyle(slot);
    await expect(style.overflowX).toBe('clip');
    await expect(style.overflowY).toBe('clip');
    await expect(style.borderTopLeftRadius).toBe('13px');
    await expect(style.borderTopRightRadius).toBe('13px');
    const art = within(slot).getByRole('img');
    const outer = box(slot);
    const inner = box(art);
    await expect(inner.left).toBeGreaterThanOrEqual(outer.left);
    await expect(inner.right).toBeLessThanOrEqual(outer.right);
    await expect(inner.top).toBeGreaterThanOrEqual(outer.top);
    await expect(inner.bottom).toBeLessThanOrEqual(outer.bottom);
    await expect(Math.abs(outer.height - (outer.width * 9) / 16)).toBeLessThan(
      1
    );
  },
};

export const CompletedCourse: Story = {
  args: { courses: [completedCourse] },
  play: async ({ canvasElement }) => {
    const card = courseCard(canvasElement, completedCourse.title);
    const radios = within(card).getAllByRole('radio');
    await expect(radios).toHaveLength(completedCourse.lessons.length);
    for (const radio of radios) {
      await expect(radio.closest('li')).toHaveAttribute(
        'data-progress',
        'completed'
      );
      await expect(radio).toHaveTextContent(/Completed$/);
    }
    // No lesson is current, so none is checked and the first is the Tab stop.
    const { checked, tabStops } = lessonChoice(card);
    await expect(checked).toHaveLength(0);
    await expect(tabStops).toEqual([radios[0]]);
    const done = within(card).getByText('Course completed');
    await expect(getComputedStyle(done).color).toBe(
      scopeColor(done, 'success-subtle-foreground')
    );
    await expect(
      within(card).queryByRole('button', { name: 'Continue lesson' })
    ).toBeNull();
    await expect(
      within(card).queryByRole('button', { name: 'Set learning goal' })
    ).toBeNull();
  },
};

const shadowCourse = enrolledCourses[0]!;

/** A course of one one-minute lesson: its counts read in the singular. */
export const OneLessonCourse: Story = {
  args: {
    courses: [
      {
        ...shadowCourse,
        id: 'quick-sketch',
        title: 'Quick sketch',
        lessons: [{ ...shadowCourse.lessons[2]!, number: 1, minutes: 1 }],
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const card = courseCard(canvasElement, 'Quick sketch');
    await expect(within(card).getByText('1 lesson · 1 minute')).toBeVisible();
    await expect(within(card).getAllByRole('radio')).toHaveLength(1);
  },
};

/**
 * A course with no lessons yet has nothing to choose or continue, and is not
 * completed: no lesson group, no actions, and a muted line that says so.
 */
export const CourseWithoutLessons: Story = {
  args: {
    courses: [
      {
        ...shadowCourse,
        id: 'new-course',
        title: 'Ink washes',
        lessons: [],
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const card = courseCard(canvasElement, 'Ink washes');
    await expect(within(card).queryByRole('radiogroup')).toBeNull();
    await expect(within(card).queryByText('Course completed')).toBeNull();
    await expect(within(card).queryAllByRole('button')).toHaveLength(0);
    const empty = within(card).getByText('No lessons yet');
    await expect(getComputedStyle(empty).color).toBe(
      scopeColor(empty, 'muted-foreground')
    );
  },
};

const longLesson = enrolledCourses
  .flatMap((course) => course.lessons)
  .find((lesson) => lesson.title.length === 90);

/** A 90-character title wraps inside its control in both strip layouts. */
export const LongLessonTitles: Story = {
  render: (args) => <Framed {...args} />,
  play: async ({ canvasElement }) => {
    if (!longLesson) throw new Error('No 90-character lesson in the fixture');
    const canvas = within(canvasElement);
    const title = canvas.getByText(longLesson.title);
    const control = title.closest('button') as HTMLElement;
    await expect(control).toHaveAccessibleName(
      new RegExp(longLesson.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    );
    const strip = control.closest('ol') as HTMLElement;
    const widths = [400, 560];
    await expect(widths).toHaveLength(2);
    for (const width of widths) {
      await stripContainerAt(canvas.getByTestId('frame'), strip, width);
      const style = getComputedStyle(title);
      const lines = box(title).height / parseFloat(style.lineHeight);
      await expect(lines, `${width}px`).toBeGreaterThanOrEqual(2);
      await expect(style.textOverflow, `${width}px`).not.toBe('ellipsis');
      await expect(title.scrollWidth, `${width}px`).toBeLessThanOrEqual(
        title.clientWidth
      );
      const inner = box(title);
      const outer = box(control);
      await expect(inner.left, `${width}px`).toBeGreaterThanOrEqual(outer.left);
      await expect(inner.right, `${width}px`).toBeLessThanOrEqual(outer.right);
      await expect(inner.bottom, `${width}px`).toBeLessThanOrEqual(
        outer.bottom
      );
    }
  },
};

/** The strip flows in rows from a 480px container and stacks below it. */
export const LessonStripStacks: Story = {
  args: { courses: [enrolledCourses[0]!] },
  render: (args) => <Framed {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const strip = canvas.getByRole('radiogroup', { name: 'Lessons' });
    await expect(strip.tagName).toBe('OL');
    const controls = within(strip).getAllByRole('radio');
    await expect(controls).toHaveLength(5);
    const items = controls.map(
      (control) => control.closest('li') as HTMLElement
    );
    const frame = canvas.getByTestId('frame');

    await stripContainerAt(frame, strip, 560);
    await expect(getComputedStyle(strip).flexDirection).toBe('row');
    const [first, second] = items.map(box);
    await expect(Math.abs(first!.top - second!.top)).toBeLessThan(1);
    await expect(second!.left).toBeGreaterThan(first!.right);
    for (const control of controls) {
      await expect(box(control).height).toBeGreaterThanOrEqual(44);
    }

    // In rows each lesson takes its content's width.
    const rowWidths = controls.map((control) => box(control).width);
    await expect(Math.min(...rowWidths)).toBeLessThan(box(strip).width / 2);

    await stripContainerAt(frame, strip, 400);
    await expect(getComputedStyle(strip).flexDirection).toBe('column');
    const rows = items.map(box);
    for (let i = 1; i < rows.length; i++) {
      await expect(rows[i]!.top, `lesson ${i + 1}`).toBeGreaterThanOrEqual(
        rows[i - 1]!.bottom
      );
      await expect(rows[i]!.left, `lesson ${i + 1}`).toBe(rows[0]!.left);
    }
    // In a column every lesson takes the list's width, its content at the start.
    for (const control of controls) {
      await expect(box(control).height).toBeGreaterThanOrEqual(44);
      await expect(box(control).width, control.textContent ?? '').toBeCloseTo(
        box(strip).width,
        0
      );
      const marker = within(control).getByText(/^\d$/);
      await expect(
        box(marker).left - box(control).left,
        control.textContent ?? ''
      ).toBe(21);
    }

    const current = controls.filter(
      (control) => control.getAttribute('aria-current') === 'step'
    );
    await expect(current).toEqual([controls[2]]);
  },
};

/**
 * The checked lesson is what the actions use: with lesson 4 chosen, the goal
 * Dialog, the saved goal and Continue lesson all name lesson 4.
 */
export const ChosenLessonDrivesActions: Story = {
  play: async ({ canvasElement, args }) => {
    const calls = holdSaves(args.saveGoal);
    const card = courseCard(canvasElement, 'Drawing light and shadow');
    await expectChosenEdge(card, lessonControl(card, 3));
    const chosen = lessonControl(card, 4);
    await userEvent.click(chosen);
    await expectChosen(card, chosen);
    // The edge moves with the choice, and the hover fill does not replace it.
    await expectChosenEdge(card, chosen);
    await expect(lessonControl(card, 3)).toHaveAttribute(
      'aria-current',
      'step'
    );

    await userEvent.click(
      within(card).getByRole('button', { name: 'Set learning goal' })
    );
    const dialog = await page.findByRole('dialog', {
      name: 'Set learning goal',
    });
    await expect(dialog).toHaveAccessibleDescription(
      'For lesson 4: Reflected light.'
    );
    const field = within(dialog).getByRole('textbox', {
      name: 'Learning goal',
    });
    await userEvent.type(field, GOAL);
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));
    await expect(calls).toHaveLength(1);
    await expect(call(calls, 0)).toMatchObject({
      lessonId: 'reflected-light',
      goal: GOAL,
    });
    call(calls, 0).resolve();
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await expectGoalSaved(card, 4);

    await userEvent.click(
      within(card).getByRole('button', { name: 'Continue lesson' })
    );
    await expect(within(card).getByRole('status')).toHaveTextContent(
      'Resuming lesson 4: Reflected light'
    );

    // The message keeps naming the lesson saved, after the choice moves.
    await userEvent.click(lessonControl(card, 3));
    await expectChosen(card, lessonControl(card, 3));
    await expectGoalSaved(card, 4);
  },
};

/**
 * The lessons are a radio group with one Tab stop, the checked lesson. Right
 * and Down move to the next lesson and check it, Left and Up to the previous
 * one, wrapping at the ends.
 */
export const LessonGroupKeyboard: Story = {
  tags: testOnlyTags,
  args: { courses: [enrolledCourses[0]!] },
  play: async ({ canvasElement }) => {
    const keyboard = await realKeyboard();
    const card = courseCard(canvasElement, 'Drawing light and shadow');
    const group = within(card).getByRole('radiogroup', { name: 'Lessons' });
    const radios = within(group).getAllByRole('radio');
    await expect(radios).toHaveLength(5);

    await tabTo(radios[2]!);
    await expectChosen(card, radios[2]!);
    const moves: [key: string, lands: number][] = [
      ['{ArrowRight}', 3],
      ['{ArrowDown}', 4],
      ['{ArrowRight}', 0],
      ['{ArrowLeft}', 4],
      ['{ArrowUp}', 3],
    ];
    await expect(moves).toHaveLength(5);
    for (const [key, lands] of moves) {
      await keyboard.keyboard(key);
      await expect(radios[lands], key).toHaveFocus();
      await expectChosen(card, radios[lands]!);
    }

    // Tab leaves the group, and Shift+Tab comes back to the checked lesson.
    await keyboard.tab();
    await expect(
      within(card).getByRole('button', { name: 'Continue lesson' })
    ).toHaveFocus();
    await keyboard.tab({ shift: true });
    await expect(radios[3]).toHaveFocus();
  },
};

/**
 * From 768px the course links are a sidebar. Below it a Course menu opens the
 * same links in a Dialog, and choosing one moves focus to that course.
 */
export const CourseNavigation: Story = {
  tags: testOnlyTags,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const titles = enrolledCourses.map((course) => course.title);
    await expect(titles).toHaveLength(2);

    await atViewportWidth(1024, async () => {
      const nav = canvas.getByRole('navigation', {
        name: 'Course navigation',
      });
      await expect(nav).toBeVisible();
      const links = within(nav).getAllByRole('link');
      await expect(links.map((link) => link.textContent)).toEqual(titles);
      await expect(
        canvas.queryByRole('button', { name: 'Course menu' })
      ).toBeNull();
    });

    await atViewportWidth(390, async () => {
      await expect(
        canvas.queryByRole('navigation', { name: 'Course navigation' })
      ).toBeNull();
      const menu = canvas.getByRole('button', { name: 'Course menu' });
      await expect(menu).toHaveAttribute('data-screen-dialog');
      await userEvent.click(menu);
      const dialog = await page.findByRole('dialog', { name: 'Courses' });
      const links = within(dialog).getAllByRole('link');
      await expect(links.map((link) => link.textContent)).toEqual(titles);
      await userEvent.click(
        within(dialog).getByRole('link', { name: 'Reading rhythm' })
      );
      await waitFor(() => expect(dialog).not.toBeInTheDocument());
      await waitFor(() =>
        expect(
          canvas.getByRole('heading', { level: 2, name: 'Reading rhythm' })
        ).toHaveFocus()
      );

      // Chosen by keyboard, the focused title draws the system's outline.
      const keyboard = await realKeyboard();
      menu.focus();
      await keyboard.keyboard('{Enter}');
      const again = await page.findByRole('dialog', { name: 'Courses' });
      const link = within(again).getByRole('link', {
        name: 'Drawing light and shadow',
      });
      await waitFor(() => expect(again).toHaveAttribute('data-state', 'open'));
      link.focus();
      await keyboard.keyboard('{Enter}');
      await waitFor(() => expect(again).not.toBeInTheDocument());
      const title = canvas.getByRole('heading', {
        level: 2,
        name: 'Drawing light and shadow',
      });
      await waitFor(() => expect(title).toHaveFocus());
      await expect(title.matches(':focus-visible')).toBe(true);
      const style = getComputedStyle(title);
      await expect(style.outlineStyle).toBe('solid');
      await expect(style.outlineWidth).toBe('2px');
      await expect(style.outlineOffset).toBe('2px');
      await expect(style.outlineColor).toBe(scopeColor(title, 'focus-default'));
    });
  },
};

/** The lab's screen: the enrolled courses, then the completed one. */
const screenCourses = [...enrolledCourses, completedCourse];

/** The proving screen in a bare scope at a text size, as the lab shows it. */
function LabScope({
  uiFontSize,
  ...args
}: CourseOverviewProps & { uiFontSize: number }) {
  return (
    <SystemScope
      mode="light"
      preferences={{ uiFontSize, codeFontSize: uiFontSize }}
    >
      <CourseOverview {...args} />
    </SystemScope>
  );
}

/** The client rects of each word in `root`'s text, word by word. */
function wordRects(root: Element) {
  const words: { word: string; rects: DOMRect[] }[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (const match of (node.textContent ?? '').matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      words.push({
        word: match[0],
        rects: [...range.getClientRects()].filter((rect) => rect.width > 0),
      });
    }
  }
  return words;
}

/**
 * At 320px with 200% text, no lesson word breaks across lines: when the text
 * beside the marker would be too narrow, it wraps under the marker and takes
 * the control's full width.
 */
export const LessonWordsStayWhole: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  args: { courses: screenCourses },
  render: (args) => <LabScope {...args} uiFontSize={32} />,
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    await atViewportWidth(320, async () => {
      const strips = within(canvasElement).getAllByRole('radiogroup', {
        name: 'Lessons',
      });
      await expect(strips).toHaveLength(screenCourses.length);
      const words = strips.flatMap(wordRects);
      await expect(words.length, 'words checked').toBeGreaterThan(40);
      const split = words
        .filter(({ rects }) => new Set(rects.map((r) => r.top)).size > 1)
        .map(({ word }) => word);
      await expect(split, `${words.length} words checked`).toEqual([]);
    });
  },
};

/**
 * At 1440 by 900 the courses sit two to a row, so each enrolled course's next
 * step shows in the first screen.
 */
export const NextStepsInFirstScreen: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  args: { courses: screenCourses },
  render: (args) => <LabScope {...args} uiFontSize={16} />,
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const { page: browser } = await import('vitest/browser');
    const { innerWidth, innerHeight } = window;
    try {
      await browser.viewport(1440, 900);
      await waitFor(() => expect(window.innerWidth).toBe(1440));
      const actions = within(canvasElement).getAllByRole('button', {
        name: 'Continue lesson',
      });
      await expect(actions).toHaveLength(enrolledCourses.length);
      for (const action of actions) {
        await expect(box(action).bottom).toBeLessThanOrEqual(900);
      }
    } finally {
      await browser.viewport(innerWidth, innerHeight);
    }
  },
};

/**
 * In a card under 480px the next actions stack at full width, Continue lesson
 * first, as the Dialog footer does. In a wider card they share one row.
 */
export const CardActionsStack: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  args: { courses: [enrolledCourses[0]!] },
  render: (args) => <LabScope {...args} uiFontSize={16} />,
  play: async ({ canvasElement }) => {
    const card = courseCard(canvasElement, 'Drawing light and shadow');
    const actions = () => {
      const next = within(card).getByRole('button', {
        name: 'Continue lesson',
      });
      const goal = within(card).getByRole('button', {
        name: 'Set learning goal',
      });
      return { next, goal, row: next.parentElement as HTMLElement };
    };

    await atViewportWidth(390, async () => {
      const { next, goal, row } = actions();
      await expect(box(card).width).toBeLessThan(480);
      await expect(box(next).bottom).toBeLessThanOrEqual(box(goal).top);
      for (const button of [next, goal]) {
        await expect(box(button).width, button.textContent ?? '').toBeCloseTo(
          box(row).width,
          0
        );
      }
    });

    await atViewportWidth(640, async () => {
      const { next, goal } = actions();
      await expect(box(card).width).toBeGreaterThanOrEqual(480);
      await expect(Math.abs(box(next).top - box(goal).top)).toBeLessThan(1);
      await expect(box(goal).left).toBeGreaterThan(box(next).right);
    });
  },
};

/**
 * A held Enter activates once. On Set learning goal it opens the Dialog, and
 * the repeats that reach the field submit nothing. On the Course menu at 390px
 * the repeats that reach the close action leave the menu open.
 */
export const HeldEnterOnTriggers: Story = {
  tags: testOnlyTags,
  play: async ({ canvasElement, args }) => {
    const keyboard = await realKeyboard();
    const repeats: Element[] = [];
    function recordRepeat(event: KeyboardEvent) {
      if (event.key === 'Enter' && event.repeat) {
        repeats.push(event.target as Element);
      }
    }
    async function holdEnterOn(trigger: HTMLElement) {
      repeats.length = 0;
      trigger.focus();
      document.addEventListener('keydown', recordRepeat, true);
      try {
        await keyboard.keyboard('{Enter>3/}');
      } finally {
        document.removeEventListener('keydown', recordRepeat, true);
      }
      await expect(repeats, 'repeated keydowns').toHaveLength(2);
    }

    const card = courseCard(canvasElement, 'Drawing light and shadow');
    await holdEnterOn(
      within(card).getByRole('button', { name: 'Set learning goal' })
    );
    const dialog = await page.findByRole('dialog', {
      name: 'Set learning goal',
    });
    const field = within(dialog).getByRole('textbox', {
      name: 'Learning goal',
    });
    await expect(repeats).toContain(field);
    await expect(args.saveGoal).not.toHaveBeenCalled();
    await expect(
      within(dialog).getByRole('button', { name: 'Save' })
    ).not.toHaveAttribute('aria-busy');
    await keyboard.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeInTheDocument());

    await atViewportWidth(390, async () => {
      await holdEnterOn(
        within(canvasElement).getByRole('button', { name: 'Course menu' })
      );
      const menu = await page.findByRole('dialog', { name: 'Courses' });
      await expect(repeats).toContain(
        within(menu).getByRole('button', { name: 'Close' })
      );
      await expect(menu).toHaveAttribute('data-state', 'open');
      await keyboard.keyboard('{Escape}');
      await waitFor(() => expect(menu).not.toBeInTheDocument());
    });
  },
};

/**
 * An Escape that ends an input method's composition in the goal field only
 * cancels the composition: no discard question. A plain Escape still asks.
 */
export const ComposingEscapeKeepsGoal: Story = {
  tags: testOnlyTags,
  play: async ({ canvasElement }) => {
    const keyboard = await realKeyboard();
    const card = courseCard(canvasElement, 'Drawing light and shadow');
    await userEvent.click(
      within(card).getByRole('button', { name: 'Set learning goal' })
    );
    const dialog = await page.findByRole('dialog', {
      name: 'Set learning goal',
    });
    const field = within(dialog).getByRole('textbox', {
      name: 'Learning goal',
    });
    await userEvent.type(field, GOAL);
    field.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Escape',
        isComposing: true,
        bubbles: true,
        cancelable: true,
      })
    );
    await expect(dialog).toHaveAttribute('data-state', 'open');
    await expect(
      within(dialog).queryByRole('group', { name: 'Discard your goal?' })
    ).toBeNull();
    await expect(field).toHaveValue(GOAL);

    await keyboard.keyboard('{Escape}');
    await within(dialog).findByRole('group', { name: 'Discard your goal?' });
  },
};

/**
 * Escape closes the goal Dialog when the field is unchanged. Enter in the
 * field during its exit saves nothing, and the card shows no status.
 */
export const ClosingGoalIgnoresEnter: Story = {
  tags: testOnlyTags,
  play: async ({ canvasElement, args }) => {
    const keyboard = await realKeyboard();
    const card = courseCard(canvasElement, 'Drawing light and shadow');
    const trigger = within(card).getByRole('button', {
      name: 'Set learning goal',
    });
    await userEvent.click(trigger);
    const dialog = await settled(
      await page.findByRole('dialog', { name: 'Set learning goal' })
    );
    const field = within(dialog).getByRole('textbox', {
      name: 'Learning goal',
    });
    await waitFor(() => expect(field).toHaveFocus());

    const release = holdExit(dialog);
    try {
      await keyboard.keyboard('{Escape}');
      await expect(dialog).toHaveAttribute('data-state', 'closed');
      await keyboard.keyboard('{Enter}');
      await expect(args.saveGoal).not.toHaveBeenCalled();
      await expect(dialog.inert).toBe(true);
    } finally {
      release();
    }
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(args.saveGoal).not.toHaveBeenCalled();
    await expect(within(card).getByRole('status')).toHaveTextContent('');
  },
};

/**
 * The failed-save alert grows the goal Dialog under its field. The panel's
 * top holds, so the field does not move, and Save moves down, off its old
 * spot, which never lands on Cancel. Below 480px the footer stacks, and the
 * saving status fills a line it already keeps, so pressing Save moves
 * nothing.
 */
export const GoalFieldHoldsStill: Story = {
  tags: testOnlyTags,
  play: async ({ canvasElement, args }) => {
    // Width, height, and whether the footer stacks there.
    const viewports = [
      [1280, 800, false],
      [390, 844, true],
    ] as const;
    await expect(viewports).toHaveLength(2);
    for (const [width, height, stacks] of viewports) {
      await atViewportWidth(
        width,
        async () => {
          const name = `${width}x${height}`;
          const calls = holdSaves(args.saveGoal);
          const card = courseCard(canvasElement, 'Drawing light and shadow');
          const { dialog, field } = await openGoal(card);
          const save = within(dialog).getByRole('button', { name: 'Save' });
          const cancel = within(dialog).getByRole('button', { name: 'Cancel' });
          const fieldTop = box(field).top;
          const saveBox = box(save);

          await userEvent.click(save);
          await expect(within(dialog).getByRole('status')).toHaveTextContent(
            'Saving your goal…'
          );
          await expect(box(save).top, `${name} Save while saving`).toBe(
            saveBox.top
          );

          call(calls, 0).reject(new Error('The network request failed.'));
          await within(dialog).findByRole('alert');
          await expect(
            Math.abs(box(field).top - fieldTop),
            `${name} field moved from ${fieldTop}px to ${box(field).top}px`
          ).toBeLessThanOrEqual(1);
          // Only a stacked footer puts Cancel where Save was, one row up.
          const footer = save.closest('[data-slot="dialog-footer"]') as Element;
          await expect(
            getComputedStyle(footer).flexDirection,
            `${name} footer`
          ).toBe(stacks ? 'column' : 'row');
          if (stacks) {
            const x = saveBox.left + saveBox.width / 2;
            const y = saveBox.top + saveBox.height / 2;
            const onCancel = box(cancel);
            await expect(
              x >= onCancel.left &&
                x <= onCancel.right &&
                y >= onCancel.top &&
                y <= onCancel.bottom,
              `${name} Save's old center lands on Cancel`
            ).toBe(false);
          }
          await discardGoal(dialog);
        },
        height
      );
    }
  },
};

/**
 * At 200% text on a 390 by 844 screen the alert takes the goal Dialog to its
 * height cap, so the panel must move. It moves no further than centering
 * would: half of what the panel grew. The story first checks that it measures
 * a case where an anchor pushed up at the bottom margin would move further,
 * so the bound tells the two apart.
 */
export const GoalFieldNearHeightCap: Story = {
  tags: testOnlyTags,
  parameters: { systemScope: false },
  args: { courses: [enrolledCourses[0]!] },
  render: (args) => <LabScope {...args} uiFontSize={32} />,
  play: async ({ canvasElement, args }) => {
    await atViewportWidth(
      390,
      async () => {
        const calls = holdSaves(args.saveGoal);
        const card = courseCard(canvasElement, 'Drawing light and shadow');
        const { dialog, field } = await openGoal(card);
        const fieldTop = box(field).top;
        const panelHeight = box(dialog).height;

        await userEvent.click(
          within(dialog).getByRole('button', { name: 'Save' })
        );
        call(calls, 0).reject(new Error('The network request failed.'));
        await within(dialog).findByRole('alert');
        await waitFor(() => expect(field).toHaveFocus());
        const grew = box(dialog).height - panelHeight;
        await expect(grew, 'the panel grows').toBeGreaterThan(0);
        // The grown panel sits where centering puts it, above the anchor, and
        // an anchor pushed up at the 32px bottom margin would move it by more
        // than the bound.
        const viewport = window.innerHeight;
        const anchor = Math.max(32, 0.16 * viewport);
        const grown = box(dialog).height;
        await expect((viewport - grown) / 2, 'centered top').toBeLessThan(
          anchor
        );
        const pushedTop = (height: number) =>
          Math.min(anchor, viewport - 32 - height);
        await expect(
          Math.abs(pushedTop(grown) - pushedTop(panelHeight)),
          'a pushed-up anchor would move it'
        ).toBeGreaterThan(grew / 2 + 1);
        await expect(
          Math.abs(box(field).top - fieldTop),
          `field moved from ${fieldTop}px to ${box(field).top}px; the panel grew ${grew}px`
        ).toBeLessThanOrEqual(grew / 2 + 1);
        await discardGoal(dialog);
      },
      844
    );
  },
};

/** The scope element the lab screen draws in. */
function screenScope(canvasElement: HTMLElement) {
  const scope = canvasElement.querySelector<HTMLElement>(
    '[data-nx-scope]:not([data-nx-portal])'
  );
  if (!scope) throw new Error('The screen has no scope');
  return scope;
}

/**
 * The lab screen's options are honest toggles. Dark and 200% text each flip
 * `aria-pressed` on every press, and the scope follows.
 */
export const ScreenToggles: Story = {
  parameters: { systemScope: false },
  render: () => <Screen />,
  play: async ({ canvasElement }) => {
    const options = within(canvasElement).getByRole('group', {
      name: 'Screen options',
    });
    const buttons = within(options).getAllByRole('button');
    await expect(buttons.map((button) => button.textContent)).toEqual([
      'Dark',
      '200% text',
    ]);
    const scope = () => screenScope(canvasElement);
    const dark = within(options).getByRole('button', { name: 'Dark' });
    const text = within(options).getByRole('button', { name: '200% text' });
    const scale = () =>
      getComputedStyle(scope()).getPropertyValue('--nx-ui-scale').trim();

    await expect(dark).toHaveAttribute('aria-pressed', 'false');
    await expect(scope()).not.toHaveClass('dark');
    for (const pressed of [true, false]) {
      await userEvent.click(dark);
      await expect(dark).toHaveAttribute('aria-pressed', String(pressed));
      await expect(scope().classList.contains('dark')).toBe(pressed);
    }

    await expect(text).toHaveAttribute('aria-pressed', 'false');
    await expect(scale()).toBe('1');
    for (const pressed of [true, false]) {
      await userEvent.click(text);
      await expect(text).toHaveAttribute('aria-pressed', String(pressed));
      await expect(scale()).toBe(pressed ? '2' : '1');
    }
  },
};
