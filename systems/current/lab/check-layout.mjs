// Opens each page of the built lab at five widths, at 100% and 200% text. A run
// fails on horizontal page scroll, text that overflows its control, a squeezed
// field, a dialog taller than the viewport, overlapping 44px hit areas or a
// rendered nx: class with no CSS rule. Then it tabs through each page, and each
// of its dialogs, in normal and in forced colors, and fails on a focus stop
// without a 2px solid outline at a 2px offset.
// The lab's layout script builds the lab, then runs this check.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { chromium } from 'playwright';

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

/** The lab's pages. Each is checked at every viewport and text size. */
const pages = [{ path: '/', name: 'gallery' }];

const viewports = [
  { width: 320, height: 640 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
];
const textSizes = ['100', '200'];
const FOCUS_VIEWPORT = { width: 1280, height: 800 };

const MIN_FIELD_WIDTH = 96;
const MIN_TARGET_SIZE = 44;
/** A dialog trigger's accessible name. */
const DIALOG_TRIGGER = /^Open .* dialog$/;
/** Markers that name a group or peer for other classes' variants. They emit no CSS of their own. */
const MARKER_CLASSES = /^nx:(?:group|peer)(?:\/[\w-]+)?$/;
/** The Dialog body scrolls and clips, so its focus outline sits 2px inside its edge. */
const INSET_FOCUS_SLOTS = new Set(['dialog-body']);

function pageUrl(path, text) {
  const url = new URL(path, origin);
  url.searchParams.set('text', text);
  return url.href;
}

/**
 * Overflow rule: a rendered `[data-slot]` element fails when its content is
 * wider than its box (`scrollWidth > clientWidth + 1`). That covers a control
 * (button, card) and each text part (label, title, description). Inline
 * elements report 0 for both and are skipped, and so are elements with no box
 * and text fields, which scroll a long value by design (a field squeezed off
 * the page is caught by the page scroll check). Any other element is measured,
 * so a part squeezed to 0px wide fails. The `hit-area` utility draws an invisible 44px target
 * past a compact control's box, so those targets are hidden while the rule
 * measures and do not count as content. Every element's box must also stay
 * inside the viewport and inside the box of its parent `[data-slot]` control,
 * on both the left and right edges. While a dialog is open, only the dialog is
 * searched.
 *
 * Squeezed-field rule: every rendered input and textarea must be at least
 * MIN_FIELD_WIDTH (96px) wide, so a field never shrinks to an unusable sliver.
 * A dialog must also fit the viewport height; a long body scrolls inside it.
 */
function findOverflows(minFieldWidth) {
  const failures = [];
  let elements = 0;
  let fields = 0;
  const scope = document.querySelector('[role=dialog]') ?? document;
  const hideHitAreas = document.createElement('style');
  hideHitAreas.textContent = `.${CSS.escape('nx:hit-area')}::after { display: none !important; }`;
  document.head.append(hideHitAreas);
  for (const el of scope.querySelectorAll('[data-slot]')) {
    if (el.getClientRects().length === 0) continue;
    if (el.matches('input, textarea')) {
      fields += 1;
      if (el.clientWidth < minFieldWidth) {
        failures.push(
          `${el.getAttribute('data-slot')} "${el.getAttribute('aria-label')}" is ${el.clientWidth}px wide, under the ${minFieldWidth}px floor`
        );
      }
      continue;
    }
    if (getComputedStyle(el).display === 'inline') continue;
    elements += 1;
    const box = el.getBoundingClientRect();
    const parent = el.parentElement?.closest('[data-slot]');
    const parentBox = parent?.getBoundingClientRect();
    const name = `${el.getAttribute('data-slot')} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)}"`;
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
    if (el.scrollWidth > el.clientWidth + 1) {
      failures.push(
        `${name} content ${el.scrollWidth}px > box ${el.clientWidth}px`
      );
    }
  }
  hideHitAreas.remove();
  const dialog = document.querySelector('[role=dialog]');
  if (
    dialog &&
    dialog.getBoundingClientRect().bottom > window.innerHeight + 1
  ) {
    failures.push(`dialog taller than the viewport (${window.innerHeight}px)`);
  }
  return { failures, elements, fields };
}

/**
 * Hit-area rule: a standalone `icon-sm` Button (not an action inside a field)
 * draws a hit area of at least MIN_TARGET_SIZE (44px) square. Its box grown to
 * that size around its center must not overlap the box of any other control in
 * the same row, grown the same way when that control is a compact icon action
 * too.
 */
function findHitAreaOverlaps(minTarget) {
  const failures = [];
  let pairs = 0;
  const scope = document.querySelector('[role=dialog]') ?? document;
  const compact = '[data-size=icon-sm]:not([data-slot=input-group-button])';
  const controls = 'button, a[href], input, textarea, select, [tabindex]';
  const label = (el) =>
    `${el.getAttribute('data-slot')} "${(el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40)}"`;
  const area = (el) => {
    const box = el.getBoundingClientRect();
    if (!el.matches(compact)) return box;
    const width = Math.max(box.width, minTarget);
    const height = Math.max(box.height, minTarget);
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    return {
      left: x - width / 2,
      right: x + width / 2,
      top: y - height / 2,
      bottom: y + height / 2,
    };
  };
  const compared = new Set();
  const targets = [...scope.querySelectorAll(compact)].filter(
    (el) => el.getClientRects().length > 0
  );
  for (const el of targets) {
    const hit = getComputedStyle(el, '::after');
    if (
      hit.position !== 'absolute' ||
      parseFloat(hit.width) < minTarget ||
      parseFloat(hit.height) < minTarget
    ) {
      failures.push(
        `${label(el)} hit area is ${hit.width} by ${hit.height}, under ${minTarget}px`
      );
    }
    const siblings = [...el.parentElement.children].filter(
      (other) =>
        other !== el &&
        other.matches(controls) &&
        other.getClientRects().length > 0
    );
    for (const other of siblings) {
      if (compared.has(other)) continue;
      pairs += 1;
      const [a, b] = [area(el), area(other)];
      const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (width > 0.01 && height > 0.01) {
        failures.push(
          `${label(el)} hit area overlaps ${label(other)} by ${width.toFixed(1)}x${height.toFixed(1)}px`
        );
      }
    }
    compared.add(el);
  }
  return { failures, pairs };
}

const pageOverflow = () => {
  const { scrollWidth, clientWidth } = document.documentElement;
  return scrollWidth > clientWidth
    ? [`page scrolls horizontally: ${scrollWidth}px > ${clientWidth}px`]
    : [];
};

/** Every nx: class on a rendered element, open dialogs included. */
function renderedClasses() {
  const names = new Set();
  for (const el of document.querySelectorAll('[class]')) {
    for (const name of el.classList) {
      if (name.startsWith('nx:')) names.add(name);
    }
  }
  return [...names];
}

/**
 * Rendered-class rule: every nx: class has a style rule whose selector holds
 * the class, in the page's style sheets, inside @layer, @media, @container and
 * nested rules too. A class assembled at runtime from pieces has none.
 */
function findClassesWithoutRules({ names, marker }) {
  const selectors = [];
  const walk = (rules) => {
    for (const rule of rules) {
      if (rule.selectorText) selectors.push(rule.selectorText);
      if (rule.cssRules) walk(rule.cssRules);
    }
  };
  for (const sheet of document.styleSheets) walk(sheet.cssRules);
  if (selectors.length === 0) throw new Error('The page has no style rules.');
  // The class ends where the identifier does, so `.nx\:flex` is not found
  // inside `.nx\:flex-col`.
  const endsIdentifier = (selector, end) =>
    end === selector.length ||
    (selector.charCodeAt(end) < 0x80 && !/[\w\\-]/.test(selector[end]));
  const hasClass = (selector, needle) => {
    for (
      let at = selector.indexOf(needle);
      at !== -1;
      at = selector.indexOf(needle, at + 1)
    ) {
      if (endsIdentifier(selector, at + needle.length)) return true;
    }
    return false;
  };
  const markerPattern = new RegExp(marker);
  const checked = names.filter((name) => !markerPattern.test(name));
  const missing = checked.filter((name) => {
    const needle = `.${CSS.escape(name)}`;
    return !selectors.some((selector) => hasClass(selector, needle));
  });
  return { checked: checked.length, missing };
}

async function checkRun(browser, target, viewport, text) {
  const page = await browser.newPage({ viewport });
  const failures = [];
  const counts = {
    elements: 0,
    fields: 0,
    dialogs: 0,
    classes: 0,
    'hit-area pairs': 0,
  };
  const classes = new Set();
  page.on('pageerror', (error) =>
    failures.push(`page error: ${error.message}`)
  );
  page.on('requestfailed', (request) =>
    failures.push(`request failed: ${request.url()}`)
  );
  page.on('response', (response) => {
    if (response.status() >= 400) {
      failures.push(`HTTP ${response.status()}: ${response.url()}`);
    }
  });

  async function inspect(prefix) {
    const overflow = await page.evaluate(findOverflows, MIN_FIELD_WIDTH);
    const hitAreas = await page.evaluate(findHitAreaOverlaps, MIN_TARGET_SIZE);
    const found = [
      ...(await page.evaluate(pageOverflow)),
      ...overflow.failures,
      ...hitAreas.failures,
    ];
    failures.push(...found.map((message) => `${prefix}${message}`));
    counts.elements += overflow.elements;
    counts.fields += overflow.fields;
    counts['hit-area pairs'] += hitAreas.pairs;
    for (const name of await page.evaluate(renderedClasses)) classes.add(name);
  }

  try {
    await page.goto(pageUrl(target.path, text));
    await page.evaluate(() => document.fonts.ready);
    await inspect('');

    // Each dialog, open, in every scope.
    const triggers = page.getByRole('button', { name: DIALOG_TRIGGER });
    const triggerCount = await triggers.count();
    for (let i = 0; i < triggerCount; i++) {
      const trigger = triggers.nth(i);
      const name = await trigger.innerText();
      const mode = await trigger.evaluate(
        (el) =>
          el.closest('[data-lab-mode]')?.getAttribute('data-lab-mode') ?? 'page'
      );
      await trigger.scrollIntoViewIfNeeded();
      await trigger.click();
      const dialog = page.getByRole('dialog');
      await dialog.and(page.locator('[data-state=open]')).waitFor();
      await dialog.evaluate((el) =>
        Promise.all(el.getAnimations().map((a) => a.finished))
      );
      await inspect(`${mode} ${name}: `);
      counts.dialogs += 1;
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'detached' });
    }

    const rules = await page.evaluate(findClassesWithoutRules, {
      names: [...classes],
      marker: MARKER_CLASSES.source,
    });
    counts.classes = rules.checked;
    failures.push(
      ...rules.missing.map((name) => `class ${name} has no CSS rule`)
    );
  } finally {
    await page.close();
  }
  for (const [name, count] of Object.entries(counts)) {
    if (count === 0) failures.push(`checked 0 ${name}`);
  }
  return { failures, counts };
}

/**
 * The focused element's outline, and its group's when it sits in an
 * InputGroup. Each stop is new until focus comes back to one already seen.
 */
function focusStop() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const seen = (window.focusStops ??= new WeakSet());
  if (seen.has(el)) return { repeat: true };
  seen.add(el);
  const outline = (node) => {
    const style = getComputedStyle(node);
    return {
      style: style.outlineStyle,
      width: style.outlineWidth,
      offset: style.outlineOffset,
      color: style.outlineColor,
    };
  };
  const group = el.closest('[data-slot=input-group]');
  return {
    repeat: false,
    name: `${el.getAttribute('data-slot') ?? el.tagName.toLowerCase()} "${(el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40)}"`,
    slot: el.getAttribute('data-slot'),
    grouped: Boolean(group) && el.matches('input, textarea'),
    own: outline(el),
    group: group ? outline(group) : null,
  };
}

const draws = (outline) =>
  outline.style !== 'none' &&
  outline.width !== '0px' &&
  outline.color !== 'rgba(0, 0, 0, 0)';

/** A drawn, solid, 2px outline at `offset`. */
const passesOutline = (outline, offset) =>
  Boolean(outline) &&
  draws(outline) &&
  outline.style === 'solid' &&
  outline.width === '2px' &&
  outline.offset === offset;

const describe = (outline) =>
  outline
    ? `${outline.style} ${outline.width} ${outline.color} at ${outline.offset}`
    : 'missing';

/**
 * A stop passes when it, or its InputGroup, draws the outline. A text control
 * in a group must show the group's outline, the field's focus indicator,
 * whatever outline it draws itself.
 */
function focusFailure(stop) {
  const offset = INSET_FOCUS_SLOTS.has(stop.slot) ? '-2px' : '2px';
  if (stop.grouped) {
    if (passesOutline(stop.group, offset)) return null;
    return `${stop.name} group outline is ${describe(stop.group)}, not solid 2px at ${offset}`;
  }
  if (passesOutline(stop.own, offset) || passesOutline(stop.group, offset)) {
    return null;
  }
  return `${stop.name} outline is ${describe(stop.group ?? stop.own)}, not solid 2px at ${offset}`;
}

/** Presses Tab from the current focus until focus repeats or leaves the page. */
async function tabStops(page) {
  await page.evaluate(() => {
    window.focusStops = new WeakSet();
  });
  const stops = [];
  const first = await page.evaluate(focusStop);
  if (first) stops.push(first);
  for (let presses = 0; presses < 2000; presses++) {
    await page.keyboard.press('Tab');
    const stop = await page.evaluate(focusStop);
    if (stop === null && stops.length > 0) return stops;
    if (stop === null) continue;
    if (stop.repeat) return stops;
    stops.push(stop);
  }
  throw new Error('focus did not come back after 2000 Tab presses');
}

async function checkFocus(browser, target) {
  const failures = [];
  const summary = {};
  for (const forcedColors of ['none', 'active']) {
    const page = await browser.newPage({ viewport: FOCUS_VIEWPORT });
    try {
      await page.emulateMedia({ forcedColors });
      await page.goto(pageUrl(target.path, '100'));
      await page.evaluate(() => document.fonts.ready);
      const active = await page.evaluate(
        () => matchMedia('(forced-colors: active)').matches
      );
      if (active !== (forcedColors === 'active')) {
        throw new Error(`forced colors did not turn ${forcedColors}`);
      }
      const label = forcedColors === 'active' ? 'forced' : 'normal';
      const stops = await tabStops(page);
      if (stops.length === 0) failures.push(`${label}: no focus stops`);

      // Each dialog, opened from the keyboard, with focus kept inside it.
      const triggers = page.getByRole('button', { name: DIALOG_TRIGGER });
      const triggerCount = await triggers.count();
      if (triggerCount === 0) failures.push(`${label}: no dialogs`);
      let dialogStops = 0;
      for (let i = 0; i < triggerCount; i++) {
        const trigger = triggers.nth(i);
        await trigger.focus();
        await page.keyboard.press('Enter');
        const dialog = page.getByRole('dialog');
        await dialog.and(page.locator('[data-state=open]')).waitFor();
        await dialog.evaluate((el) =>
          Promise.all(el.getAnimations().map((a) => a.finished))
        );
        const inside = await tabStops(page);
        if (inside.length === 0)
          failures.push(`${label}: dialog ${i} has no focus stops`);
        dialogStops += inside.length;
        stops.push(...inside);
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'detached' });
      }

      for (const stop of stops) {
        const failure = focusFailure(stop);
        if (failure) failures.push(`${label}: ${failure}`);
      }
      const grouped = stops.filter((stop) => stop.grouped);
      if (grouped.length === 0) failures.push(`${label}: no grouped fields`);
      const ringed = grouped.filter((stop) => passesOutline(stop.group, '2px'));
      summary[label] = {
        stops: stops.length,
        dialogStops,
        grouped: grouped.length,
        ringed: ringed.length,
        ownOutline: grouped.filter((stop) => draws(stop.own)).length,
        doubled: ringed.filter((stop) => draws(stop.own)).length,
      };
    } finally {
      await page.close();
    }
  }
  // The group draws the field's one outline. R7 keeps the control's hidden
  // outline, which forced colors may paint, so only normal colors fail on it.
  if (summary.normal?.ownOutline > 0) {
    failures.push(
      `normal: ${summary.normal.ownOutline} grouped text controls draw their own outline`
    );
  }
  return { failures, summary };
}

/** Both outlines are measured: the group's, and the control's own. */
const outlines = ({ grouped, ringed, ownOutline, doubled }) =>
  `${ringed} of ${grouped} grouped text controls draw the group's outline, ${ownOutline} their own; ${doubled} show both (2 outlines)`;

let failed = false;
let browser;
try {
  browser = await chromium.launch({ headless: true });
  for (const target of pages) {
    for (const viewport of viewports) {
      for (const text of textSizes) {
        const label = `${target.name} ${viewport.width}x${viewport.height} at ${text}% text`;
        let result;
        try {
          result = await checkRun(browser, target, viewport, text);
        } catch (error) {
          result = {
            failures: [`run aborted: ${error.message.split('\n')[0]}`],
          };
        }
        if (result.failures.length === 0) {
          const counts = Object.entries(result.counts).map(
            ([name, count]) => `${count} ${name}`
          );
          console.log(
            `PASS ${label} (checked ${counts.slice(0, -1).join(', ')} and ${counts.at(-1)})`
          );
          continue;
        }
        failed = true;
        console.log(`FAIL ${label}`);
        for (const failure of [...new Set(result.failures)]) {
          console.log(`  ${failure}`);
        }
      }
    }

    let focus;
    try {
      focus = await checkFocus(browser, target);
    } catch (error) {
      focus = {
        failures: [`run aborted: ${error.message.split('\n')[0]}`],
        summary: {},
      };
    }
    const total = Object.values(focus.summary).reduce(
      (sum, { stops }) => sum + stops,
      0
    );
    console.log(
      `${focus.failures.length === 0 ? 'PASS' : 'FAIL'} ${target.name} forced-colors focus (${total} stops)`
    );
    for (const [label, mode] of Object.entries(focus.summary)) {
      console.log(
        `  ${label} colors: ${mode.stops} stops, ${mode.dialogStops} in dialogs; ${outlines(mode)}`
      );
    }
    if (focus.failures.length > 0) {
      failed = true;
      for (const failure of [...new Set(focus.failures)]) {
        console.log(`  ${failure}`);
      }
    }
  }
} catch (error) {
  failed = true;
  console.log(`FAIL setup: ${error.message.split('\n')[0]}`);
} finally {
  await browser?.close();
  server.close();
}
process.exit(failed ? 1 : 0);
