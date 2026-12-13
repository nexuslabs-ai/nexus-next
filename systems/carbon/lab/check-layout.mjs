// Opens the built lab gallery at five widths (320, 390, 768, 1280 and 1440px),
// each at 100% and 200% text. Each run fails on horizontal page scroll, text
// that overflows or is clipped by its control, a field under 96px wide, a dialog
// taller than the viewport, text set in no type role of the system, or an `nx:`
// class on a rendered element that no stylesheet rule selects. Nothing
// truncates, so there is no ellipsis exemption. Each run also prints how many
// elements and text elements it checked and how many dialogs it opened, and
// fails when any is zero.
// At each width and text size the proving screen (`?view=screen`) runs too, once
// per mode. It opens the first run's dialog and presses Escape. At 768px and up
// the navigation rail must show and its trigger must not. Below 768px the rail
// must hide until the trigger opens it, and the open navigation is measured.
// Each screen run prints its rows, elements and dialogs, and fails when any is
// zero.
// A second pass emulates forced colors at 1280x800 for each mode. It tabs
// through the gallery and checks that every focused control shows a solid 2px
// outline at a 2px offset, and that every Button variant, Input variant,
// InputGroup shell, InputGroup button and the Dialog close were each reached.
// Before any run, the gallery must import every folder in components/, so a
// component missing from the gallery fails instead of passing unseen.
// The lab's layout script builds the lab, then runs this check.
import {
  createReadStream,
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { chromium } from 'playwright';

const components = readdirSync(join(import.meta.dirname, '../components'), {
  withFileTypes: true,
})
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
const gallery = readFileSync(join(import.meta.dirname, 'gallery.tsx'), 'utf8');
const notInGallery = components.filter(
  (name) => !gallery.includes(`'../components/${name}/${name}.tsx'`)
);
if (components.length === 0 || notInGallery.length > 0) {
  console.error(
    components.length === 0
      ? 'No component folders found.'
      : `The gallery does not import: ${notInGallery.join(', ')}`
  );
  process.exit(1);
}
console.log(
  `The gallery imports all ${components.length} components: ${components.join(', ')}`
);

const root = join(import.meta.dirname, 'dist');
if (!existsSync(join(root, 'index.html'))) {
  console.error('No lab build found. Build the lab first.');
  process.exit(1);
}

const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.svg': 'image/svg+xml',
};

const server = createServer((request, response) => {
  const path = normalize(new URL(request.url, 'http://x').pathname);
  let file = join(root, path === '/' ? 'index.html' : path);
  if (
    !file.startsWith(root + sep) ||
    !existsSync(file) ||
    statSync(file).isDirectory()
  ) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, {
    'content-type': types[extname(file)] ?? 'application/octet-stream',
  });
  createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const viewports = [
  { width: 320, height: 640 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
];
const textSizes = ['100', '200'];
const modes = ['dark', 'light'];

const MIN_FIELD_WIDTH = 96;
const MARKER = /^nx:(?:group|peer)(?:\/.*)?$/;

/**
 * Overflow rule: a rendered `[data-slot]` element fails when its content is
 * wider than its box (`scrollWidth > clientWidth + 1`). That covers a control
 * (button, card) and each text part (label, title, description). Elements
 * that are not rendered are skipped, and so are inline elements, which report 0
 * for both. An element squeezed to 0px is still measured. Text fields skip this
 * rule, because they scroll a long value by design (a field squeezed off the
 * page is caught by the page scroll check). Nothing is exempt for truncating:
 * labels wrap, so cut text is a failure. Every element's box must also stay
 * inside the viewport and inside the box of its parent `[data-slot]` control,
 * on both the left and right edges. While a dialog is open, only the dialog is
 * searched.
 *
 * Vertical rule: a part with text also fails when its content is taller than its
 * box, unless it scrolls on purpose. A part with no text fails when a child
 * element extends past its box. A `display: contents` child has no box, so its
 * own children count instead. Fields get the viewport and parent-box checks.
 *
 * Squeezed-field rule: every rendered input and textarea must be at least
 * MIN_FIELD_WIDTH (96px) wide, so a field never shrinks to an unusable sliver.
 * A dialog must also fit the viewport height; a long body scrolls inside it.
 *
 * Returns the failures and the number of `[data-slot]` elements it measured.
 */
function findOverflows(minFieldWidth) {
  const failures = [];
  let measured = 0;
  const scope = document.querySelector('[role=dialog]') ?? document;
  const elements = [...scope.querySelectorAll('[data-slot]')];
  if (scope !== document && scope.hasAttribute('data-slot')) {
    elements.unshift(scope);
  }
  for (const el of elements) {
    if (
      el.getClientRects().length === 0 ||
      getComputedStyle(el).display === 'inline'
    ) {
      continue;
    }
    measured++;
    const slot = el.getAttribute('data-slot');
    const isField = el.matches('input, textarea');
    if (isField && el.clientWidth < minFieldWidth) {
      failures.push(
        `${slot} "${el.getAttribute('aria-label')}" is ${el.clientWidth}px wide, under the ${minFieldWidth}px floor`
      );
    }
    const box = el.getBoundingClientRect();
    // The dialog close button hangs into the header padding on purpose, so it
    // is held to the dialog panel, not to its own cell.
    const isClose = el.matches('[data-slot=dialog-close-button]');
    const parent = el.parentElement?.closest(
      isClose ? '[data-slot=dialog-content]' : '[data-slot]'
    );
    if (isClose && !parent) {
      failures.push(
        `${slot} has no dialog-content ancestor to measure against`
      );
    }
    const parentBox = parent?.getBoundingClientRect();
    const text = (el.textContent || '').trim();
    const name = `${slot} "${text.slice(0, 40)}"`;
    if (box.right > window.innerWidth + 1 || box.left < -1) {
      failures.push(
        `${name} box ${Math.round(box.left)}-${Math.round(box.right)}px leaves the ${window.innerWidth}px viewport`
      );
    }
    if (
      parentBox &&
      (box.right > parentBox.right + 1 || box.left < parentBox.left - 1)
    ) {
      failures.push(
        `${name} box ${Math.round(box.left)}-${Math.round(box.right)}px is outside its control's ${Math.round(parentBox.left)}-${Math.round(parentBox.right)}px`
      );
    }
    // A text field scrolls a long value by design.
    if (isField) continue;
    // A part that is meant to scroll, such as the Dialog body, may be taller.
    const overflowY = getComputedStyle(el).overflowY;
    const scrolls = overflowY === 'auto' || overflowY === 'scroll';
    if (text === '') {
      // No text to clip. The 44px hit area is a pseudo-element, not a child,
      // so it is ignored here. The close cell holds the button that hangs out
      // on purpose.
      if (slot === 'dialog-close' || scrolls) continue;
      // A `display: contents` child draws no box of its own, so its children
      // are measured in its place.
      const boxed = (child) =>
        getComputedStyle(child).display === 'contents'
          ? [...child.children].flatMap(boxed)
          : [child];
      for (const child of [...el.children].flatMap(boxed)) {
        const rect = child.getBoundingClientRect();
        if (
          rect.right > box.right + 1 ||
          rect.left < box.left - 1 ||
          rect.bottom > box.bottom + 1 ||
          rect.top < box.top - 1
        ) {
          failures.push(
            `${slot} child <${child.tagName.toLowerCase()}> extends past its ${Math.round(box.width)}x${Math.round(box.height)}px box`
          );
        }
      }
      continue;
    }
    if (el.scrollWidth > el.clientWidth + 1) {
      failures.push(
        `${slot} "${text.slice(0, 40)}" content ${el.scrollWidth}px > box ${el.clientWidth}px`
      );
    }
    if (!scrolls && el.scrollHeight > el.clientHeight + 1) {
      failures.push(
        `${slot} "${text.slice(0, 40)}" content ${el.scrollHeight}px tall > box ${el.clientHeight}px`
      );
    }
  }
  const dialog = document.querySelector('[role=dialog]');
  if (
    dialog &&
    dialog.getBoundingClientRect().bottom > window.innerHeight + 1
  ) {
    failures.push(`dialog taller than the viewport (${window.innerHeight}px)`);
  }
  return { failures, measured };
}

/**
 * Type-role rule: every rendered element that holds text of its own, and every
 * text field, sets one of the system's type roles at its scope's scale. A role
 * is the family, size, line height, weight and tracking that a probe taking
 * `--nx-typography-font-<role>` (and the role's tracking) computes in the same
 * scope. The eight roles must compute eight different signatures, so a missing
 * role token cannot fall back to the inherited body font unnoticed. A field is
 * a textarea or an input that takes typed text. While a dialog is open, only
 * the dialog is searched.
 *
 * Returns the failures and the number of text elements it checked.
 */
function findOffRoleText() {
  const TEXT_INPUT_TYPES = [
    'text',
    'search',
    'email',
    'url',
    'tel',
    'password',
    'number',
  ];
  const roles = [
    ['body', null],
    ['label', null],
    ['title', null],
    ['heading', 'heading'],
    ['field', null],
    ['field-mono', null],
    ['caption', 'caption'],
    ['code', null],
  ];
  const signature = (style) =>
    [
      style.fontFamily,
      style.fontSize,
      style.lineHeight,
      style.fontWeight,
      style.letterSpacing,
    ].join(' ');
  const failures = [];
  const rolesByScope = new Map();
  const rolesIn = (scope) => {
    if (!rolesByScope.has(scope)) {
      const found = new Set();
      for (const [role, tracking] of roles) {
        const probe = document.createElement('span');
        probe.style.font = `var(--nx-typography-font-${role})`;
        if (tracking) {
          probe.style.letterSpacing = `var(--nx-typography-letterspacing-${tracking})`;
        }
        scope.append(probe);
        found.add(signature(getComputedStyle(probe)));
        probe.remove();
      }
      if (found.size !== roles.length) {
        failures.push(
          `a scope computes ${found.size} distinct type roles, not ${roles.length}`
        );
      }
      rolesByScope.set(scope, found);
    }
    return rolesByScope.get(scope);
  };
  const ownText = (el) =>
    [...el.childNodes]
      .filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent.trim())
      .join(' ')
      .trim();

  let checked = 0;
  const root = document.querySelector('[role=dialog]') ?? document;
  for (const el of root.querySelectorAll('*')) {
    const scope = el.closest('[data-nx-scope]');
    if (!scope || el.getClientRects().length === 0) continue;
    const isField =
      el.matches('textarea') ||
      (el.matches('input') && TEXT_INPUT_TYPES.includes(el.type));
    const text = isField ? el.value : ownText(el);
    if (!isField && text === '') continue;
    checked++;
    const style = getComputedStyle(el);
    if (rolesIn(scope).has(signature(style))) continue;
    failures.push(
      `<${el.tagName.toLowerCase()}> "${text.slice(0, 30)}" sets ${signature(style)}, which is no type role`
    );
  }
  return { failures, checked };
}

const pageOverflow = () => {
  const { scrollWidth, clientWidth } = document.documentElement;
  return scrollWidth > clientWidth
    ? [`page scrolls horizontally: ${scrollWidth}px > ${clientWidth}px`]
    : [];
};

/** Every `nx:` class on a rendered element. */
const renderedClasses = () => {
  const found = new Set();
  for (const el of document.querySelectorAll('*')) {
    for (const name of (el.getAttribute('class') ?? '').split(/\s+/)) {
      if (name.startsWith('nx:')) found.add(name);
    }
  }
  return [...found];
};

/**
 * Every class name in any selector of any stylesheet, unescaped. Walks into
 * `@media`, `@layer`, `@container` and `@supports` blocks and nested rules.
 */
const selectedClasses = () => {
  const selected = new Set();
  const unescape = (text) =>
    text.replace(/\\(?:([0-9a-fA-F]{1,6})\s?|(.))/g, (_, hex, char) =>
      hex ? String.fromCodePoint(parseInt(hex, 16)) : char
    );
  const visit = (rules) => {
    for (const rule of rules) {
      if (rule.selectorText) {
        for (const [, name] of rule.selectorText.matchAll(
          /\.((?:\\.|[\w-])+)/g
        )) {
          selected.add(unescape(name));
        }
      }
      if (rule.cssRules) visit(rule.cssRules);
    }
  };
  for (const sheet of document.styleSheets) visit(sheet.cssRules);
  return [...selected];
};

function watchPage(page, failures) {
  page.on('pageerror', (error) =>
    failures.push(`page error: ${error.message}`)
  );
  page.on('console', (message) => {
    if (message.type() === 'error') {
      failures.push(`console error: ${message.text()}`);
    }
  });
  page.on('requestfailed', (request) =>
    failures.push(`request failed: ${request.url()}`)
  );
  page.on('response', (response) => {
    if (response.status() >= 400) {
      failures.push(`HTTP ${response.status()}: ${response.url()}`);
    }
  });
}

async function openDialog(page, trigger, { byKeyboard = false } = {}) {
  await trigger.scrollIntoViewIfNeeded();
  if (byKeyboard) {
    // Keyboard modality is what makes :focus-visible match the dialog's focus.
    await trigger.focus();
    await page.keyboard.press('Enter');
  } else {
    await trigger.click();
  }
  const dialog = page.getByRole('dialog');
  await dialog.waitFor();
  // The panel starts its entry one frame after it opens.
  await dialog
    .and(page.locator('[data-state=open]:not([data-entering])'))
    .waitFor();
  await dialog.evaluate((el) =>
    Promise.all(el.getAnimations().map((a) => a.finished))
  );
  return dialog;
}

/** A run's findings and counts. */
const newRun = () => ({
  failures: [],
  classes: new Set(),
  elements: 0,
  textElements: 0,
  dialogs: 0,
});

/**
 * Measures the page, or its open dialog, checks its type roles and collects its
 * rendered classes.
 */
async function measure(page, run, label) {
  const { failures, measured } = await page.evaluate(
    findOverflows,
    MIN_FIELD_WIDTH
  );
  run.elements += measured;
  const type = await page.evaluate(findOffRoleText);
  run.textElements += type.checked;
  failures.push(...type.failures);
  for (const name of await page.evaluate(renderedClasses)) {
    run.classes.add(name);
  }
  run.failures.push(
    ...[...(await page.evaluate(pageOverflow)), ...failures].map(
      (message) => `${label}${message}`
    )
  );
}

/** Fails on a rendered class no rule selects, and on a run that found nothing. */
async function finish(page, run) {
  const selected = new Set(await page.evaluate(selectedClasses));
  const missing = [...run.classes].filter(
    (name) => !selected.has(name) && !MARKER.test(name)
  );
  run.failures.push(...missing.map((name) => `class "${name}" has no rule`));
  if (run.classes.size === 0) run.failures.push('no nx: classes rendered');
  if (run.elements === 0) run.failures.push('no elements measured');
  if (run.textElements === 0) run.failures.push('no text elements checked');
  if (run.dialogs === 0) run.failures.push('no dialogs opened');
  return { ...run, classes: run.classes.size };
}

async function checkRun(browser, viewport, text) {
  const page = await browser.newPage({ viewport });
  const run = newRun();
  watchPage(page, run.failures);

  try {
    await page.goto(`${origin}/?text=${text}`);
    await page.evaluate(() => document.fonts.ready);
    await measure(page, run, '');

    // Each dialog, open, in both scopes.
    for (const mode of modes) {
      const triggers = page.locator(`[data-lab-mode=${mode}] button`, {
        hasText: /^Open .* dialog$/,
      });
      const count = await triggers.count();
      if (count === 0) run.failures.push(`no dialog triggers in ${mode} mode`);
      for (let i = 0; i < count; i++) {
        const trigger = triggers.nth(i);
        const name = await trigger.innerText();
        const dialog = await openDialog(page, trigger);
        run.dialogs++;
        await measure(page, run, `${mode} ${name}: `);
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'detached' });
      }
    }
    return await finish(page, run);
  } finally {
    await page.close();
  }
}

const NAVIGATION_RAIL_WIDTH = 768;

/** Checks the rail at 768px and up, and its trigger below 768px. */
async function checkNavigation(page, run, viewport) {
  const trigger = page.getByRole('button', { name: 'Navigation' });
  const rail = page.locator('nav[aria-label="Project"]');
  if (viewport.width >= NAVIGATION_RAIL_WIDTH) {
    if (await trigger.isVisible()) {
      run.failures.push('the navigation trigger shows at 768px and up');
    }
    if (!(await rail.isVisible())) {
      run.failures.push('the navigation rail is hidden at 768px and up');
    }
    return;
  }
  if (await rail.isVisible()) {
    run.failures.push('the navigation rail shows before its trigger opens it');
  }
  if (!(await trigger.isVisible())) {
    run.failures.push('no navigation trigger below 768px');
    return;
  }
  await trigger.click();
  if ((await trigger.getAttribute('aria-expanded')) !== 'true') {
    run.failures.push('the open navigation trigger is not aria-expanded');
  }
  if (!(await rail.isVisible())) {
    run.failures.push('the navigation trigger does not show the rail');
  }
  await measure(page, run, 'navigation open: ');
  await trigger.click();
  if ((await trigger.getAttribute('aria-expanded')) !== 'false') {
    run.failures.push('the closed navigation trigger is still aria-expanded');
  }
}

async function checkScreenRun(browser, viewport, text, mode) {
  const page = await browser.newPage({ viewport });
  const run = { ...newRun(), rows: 0 };
  watchPage(page, run.failures);

  try {
    await page.goto(`${origin}/?view=screen&mode=${mode}&text=${text}`);
    await page.evaluate(() => document.fonts.ready);
    const dark = await page
      .locator('[data-nx-scope]')
      .first()
      .evaluate((scope) => scope.classList.contains('dark'));
    if (dark !== (mode === 'dark')) {
      run.failures.push(`the screen did not start in ${mode} mode`);
    }
    await measure(page, run, '');
    await checkNavigation(page, run, viewport);

    const opens = page.getByRole('button', { name: /^Open run-/ });
    run.rows = await opens.count();
    if (run.rows === 0) run.failures.push('no run rows');
    if (run.rows > 0) {
      const dialog = await openDialog(page, opens.first());
      run.dialogs++;
      await measure(page, run, 'dialog: ');
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'detached' });
    }
    return await finish(page, run);
  } finally {
    await page.close();
  }
}

const EXPECTED_OUTLINE = { style: 'solid', width: '2px', offset: '2px' };

const requiredKinds = [
  ...[
    'default',
    'secondary',
    'outline',
    'ghost',
    'destructive',
    'error',
    'dashed',
    'link',
  ].map((variant) => `button ${variant}`),
  ...['bordered', 'borderless', 'ghost', 'mono'].map(
    (variant) => `input ${variant}`
  ),
  'input-group',
  'input-group-button ghost',
  'dialog-close-button ghost',
];

/** The focused element's kind and the outline of the box that shows its focus. */
function readFocus() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const slot = el.getAttribute('data-slot') ?? el.tagName.toLowerCase();
  const variant = el.getAttribute('data-variant');
  const inGroup = slot === 'input-group-control';
  const outlined = inGroup ? el.closest('[data-slot=input-group]') : el;
  const style = getComputedStyle(outlined);
  return {
    kind: inGroup ? 'input-group' : variant ? `${slot} ${variant}` : slot,
    mode: el.closest('[data-lab-mode]')?.getAttribute('data-lab-mode') ?? null,
    label: el.getAttribute('aria-label') ?? (el.textContent || '').trim(),
    outline: {
      style: style.outlineStyle,
      width: style.outlineWidth,
      offset: style.outlineOffset,
    },
  };
}

async function checkForcedColors(browser, mode) {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });
  const failures = [];
  const seen = new Set();
  watchPage(page, failures);

  async function record() {
    const focus = await page.evaluate(readFocus);
    if (!focus) return null;
    seen.add(focus.kind);
    for (const key of Object.keys(EXPECTED_OUTLINE)) {
      if (focus.outline[key] !== EXPECTED_OUTLINE[key]) {
        failures.push(
          `${focus.kind} "${focus.label.slice(0, 30)}" outline ${key} is ${focus.outline[key]}, not ${EXPECTED_OUTLINE[key]}`
        );
      }
    }
    return focus;
  }

  try {
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto(`${origin}/?text=100`);
    await page.evaluate(() => document.fonts.ready);
    const panel = page.locator(`[data-lab-mode=${mode}]`);
    await panel.locator('button:not(:disabled)').first().focus();

    // Tab through this mode's panel, until focus leaves it.
    let tabs = 0;
    let left = false;
    for (let guard = 0; guard < 1000 && !left; guard++) {
      const focus = await record();
      left = !focus || focus.mode !== mode;
      if (left) break;
      tabs++;
      await page.keyboard.press('Tab');
    }
    if (!left) failures.push(`focus never left the ${mode} panel in 1000 tabs`);

    // Open one dialog so its close button is reached.
    const trigger = panel.locator('button', {
      hasText: /^Open default dialog$/,
    });
    const dialog = await openDialog(page, trigger, { byKeyboard: true });
    let reachedClose = false;
    for (let guard = 0; guard < 10 && !reachedClose; guard++) {
      await record();
      reachedClose = seen.has('dialog-close-button ghost');
      if (!reachedClose) await page.keyboard.press('Tab');
    }
    if (!reachedClose) failures.push('Tab never reached the dialog close');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });

    const missing = requiredKinds.filter((kind) => !seen.has(kind));
    if (missing.length > 0) {
      failures.push(`focus kinds never reached: ${missing.join(', ')}`);
    }
    if (tabs === 0) failures.push('no element received focus');
  } finally {
    await page.close();
  }
  return { failures, kinds: [...seen].sort() };
}

let failed = false;
let browser;
try {
  browser = await chromium.launch({ headless: true });
  for (const viewport of viewports) {
    for (const text of textSizes) {
      const label = `${viewport.width}x${viewport.height} at ${text}% text`;
      let run;
      try {
        run = await checkRun(browser, viewport, text);
      } catch (error) {
        run = {
          failures: [`run aborted: ${error.message}`],
        };
      }
      if (run.failures.length === 0) {
        console.log(
          `PASS ${label} (${run.elements} elements, ${run.textElements} text elements on type roles, ${run.dialogs} dialogs)`
        );
        console.log(`  rendered classes: ${run.classes}, all have rules`);
      } else {
        failed = true;
        console.log(`FAIL ${label}`);
        for (const failure of [...new Set(run.failures)]) {
          console.log(`  ${failure}`);
        }
      }

      for (const mode of modes) {
        const screenLabel = `${label}, screen in ${mode}`;
        let screen;
        try {
          screen = await checkScreenRun(browser, viewport, text, mode);
        } catch (error) {
          screen = {
            failures: [`run aborted: ${error.message}`],
          };
        }
        if (screen.failures.length === 0) {
          console.log(
            `PASS ${screenLabel} (${screen.rows} rows, ${screen.elements} elements, ${screen.textElements} text elements on type roles, ${screen.dialogs} dialogs)`
          );
          console.log(`  rendered classes: ${screen.classes}, all have rules`);
          continue;
        }
        failed = true;
        console.log(`FAIL ${screenLabel}`);
        for (const failure of [...new Set(screen.failures)]) {
          console.log(`  ${failure}`);
        }
      }
    }
  }
  for (const mode of modes) {
    let result;
    try {
      result = await checkForcedColors(browser, mode);
    } catch (error) {
      result = {
        failures: [`run aborted: ${error.message}`],
      };
    }
    if (result.failures.length === 0) {
      console.log(`PASS forced colors ${mode} (${result.kinds.length} kinds)`);
      console.log(`  kinds checked: ${result.kinds.join(', ')}`);
      continue;
    }
    failed = true;
    console.log(`FAIL forced colors ${mode}`);
    for (const failure of [...new Set(result.failures)]) {
      console.log(`  ${failure}`);
    }
    if (result.kinds) console.log(`  kinds seen: ${result.kinds.join(', ')}`);
  }
} catch (error) {
  failed = true;
  console.log(`FAIL setup: ${error.message}`);
} finally {
  await browser?.close();
  server.close();
}
process.exit(failed ? 1 : 0);
