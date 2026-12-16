// Checks the built lab. The lab's layout script builds it, then runs this.
//
// First, the gallery must import every folder in components/, so a component
// missing from the gallery fails instead of passing unseen.
//
// Then it opens the gallery and the proving screen at five widths, at 100% and
// 200% text: the gallery's light and dark scopes side by side, and the screen
// in light, then in dark after its Dark toggle, each with every dialog open in
// turn. Two more runs, at 320 and 390px with 200% text, block the DM Sans
// files, so the same rules check the system-ui fallback. A run fails on:
//
// - horizontal page scroll
// - content wider than its box, or a box outside the viewport or its control
// - a field under six of its characters wide, or under 96px
// - a dialog away from its anchor or within 32px of the viewport's bottom
// - a dialog part that does not scroll, with a child past its top or bottom
// - a compact icon action whose hit area is under 44px or overlaps a neighbor
// - a media slot painted like its card, or with no text and no named image
// - an Input and a Button of one size at different heights
// - a pending Button wider or narrower than its idle twin
// - screen navigation in the wrong form for the width
// - a rendered nx: class with no CSS rule
// - a page error, a failed request, or a response with HTTP status 400 or more
// - with the font files blocked, a DM Sans face that loads, or none that fails
// - a rule that checked nothing
//
// Before the runs, the media rule must accept a slot holding an <img> with alt
// text or a named role=img, and reject one with an empty alt or nothing in it.
// After them, a reach run opens the screen's goal Dialog at 320x640 with 200%
// text and the longest lesson title chosen. Save, Cancel, Keep editing and
// Discard must each scroll into view inside the panel and take a press at
// their center. A glyph probe checks that DM Sans draws every character of both pages, their
// field values and the screen's save states. Each lab toggle is pressed twice
// and must flip its aria-pressed and its scope each time. Last, it tabs through
// each page and its dialogs, in normal and in forced colors, and fails on a
// focus stop without a 2px solid outline at a 2px offset (2px inside the edge
// for the Dialog body, the group's outline for a text control in an
// InputGroup). In normal colors it also fails when a grouped text control
// draws an outline of its own.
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

const componentNames = readdirSync(join(import.meta.dirname, '../components'), {
  withFileTypes: true,
})
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
const gallerySource = readFileSync(
  join(import.meta.dirname, 'gallery.tsx'),
  'utf8'
);
const notInGallery = componentNames.filter(
  (name) => !gallerySource.includes(`'../components/${name}/${name}.tsx'`)
);
if (componentNames.length === 0 || notInGallery.length > 0) {
  console.error(
    componentNames.length === 0
      ? 'FAIL gallery imports: no component folders found'
      : `FAIL gallery imports: the gallery does not import ${notInGallery.join(', ')}`
  );
  process.exit(1);
}
console.log(
  `PASS gallery imports ${componentNames.length} of ${componentNames.length} components: ${componentNames.join(', ')}`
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

/** The desktop reference, where the toggles, glyphs and focus are checked. */
const DESKTOP_VIEWPORT = { width: 1280, height: 800 };
/** The phone reference, where the screen's focus is checked too. */
const PHONE_VIEWPORT = { width: 390, height: 844 };

/**
 * The lab's pages. Each is checked at every viewport and text size, in each of
 * its modes. `enter` reaches a mode on a loaded page. `dialogTriggers` finds the
 * page's visible dialog triggers. `requires` names the run counts and
 * `focusRequires` the focus-sweep counts that must not be 0 on this page.
 * `focusViewports` lists the sizes the focus sweep runs at, each with the
 * dialogs, by accessible name, that must take focus stops there.
 */
const pages = [
  {
    name: 'gallery',
    path: '/',
    // The light and dark scopes render side by side.
    modes: [{ name: 'light and dark', enter: null }],
    dialogTriggers: (page) =>
      page.getByRole('button', { name: DIALOG_TRIGGER }),
    requires: [
      'elements',
      'fields',
      'dialogs',
      'dialog parts',
      'classes',
      'hit-area targets',
      'hit-area pairs',
      'media slots',
      'size cells',
      'pending twins',
    ],
    focusRequires: ['stops', 'dialogs', 'grouped fields'],
    focusViewports: [{ viewport: DESKTOP_VIEWPORT, dialogs: [] }],
    navigation: false,
    hitAreaPairs: true,
    sizePairs: true,
  },
  {
    name: 'screen',
    path: '/?view=screen',
    modes: [
      { name: 'light', enter: (page) => enterScreenMode(page, 'light') },
      { name: 'dark', enter: (page) => enterScreenMode(page, 'dark') },
    ],
    dialogTriggers: (page) => page.locator('[data-screen-dialog]:visible'),
    requires: [
      'elements',
      'fields',
      'dialogs',
      'dialog parts',
      'classes',
      'hit-area targets',
      'navigation checks',
      'media slots',
    ],
    focusRequires: ['stops', 'dialogs'],
    // Below 768px the Course menu opens the Courses Dialog.
    focusViewports: [
      { viewport: DESKTOP_VIEWPORT, dialogs: [] },
      { viewport: PHONE_VIEWPORT, dialogs: ['Courses'] },
    ],
    navigation: true,
    hitAreaPairs: false,
    sizePairs: false,
  },
];

const viewports = [
  { width: 320, height: 640 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
];
const textSizes = ['100', '200'];
/** With the DM Sans files blocked, the narrowest widths at 200% text. */
const fallbackRuns = [
  { viewport: { width: 320, height: 640 }, text: '200' },
  { viewport: { width: 390, height: 844 }, text: '200' },
];
/** Each viewport at each text size, then the runs with the font files blocked. */
const runs = [
  ...viewports.flatMap((viewport) =>
    textSizes.map((text) => ({ viewport, text, blockFonts: false }))
  ),
  ...fallbackRuns.map((run) => ({ ...run, blockFonts: true })),
];
const FONT_FAMILY = 'DM Sans';
const FONT_WEIGHTS = [400, 600];
/** A letter outside DM Sans's Latin subset. The probe must find it missing. */
const MISSING_CANARY = 'Ж';

/** A field's floor, in its own font size: six characters, 96px at 16px text. */
const FIELD_WIDTH_EMS = 6;
const MIN_FIELD_WIDTH = 96;
const MIN_TARGET_SIZE = 44;
/** From this width the screen's course links are a sidebar. */
const SIDEBAR_MIN_WIDTH = 768;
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
 * FIELD_WIDTH_EMS (6) times its own font size wide, and never under
 * MIN_FIELD_WIDTH (96px), so a field never shrinks to an unusable sliver at
 * any text size.
 *
 * Dialog placement rule: an open dialog's top sits at max(32px, 16% of the
 * viewport height), or where centering puts it when that is higher, and its
 * bottom stays at least 32px above the viewport's bottom. A long body scrolls
 * inside it.
 *
 * Vertical rule: an open dialog fits the viewport, and each of its
 * `[data-slot^=dialog-]` parts, the panel included, holds its children: a
 * child whose box ends below the part's bottom or starts above its top fails.
 * A part that scrolls (`overflow-y` auto or scroll) is exempt, since scrolling
 * reaches what it holds. A `display: contents` child, such as a form around
 * the body and footer, has no box, so its children count instead.
 */
function findOverflows({ fieldEms, minFieldWidth }) {
  const failures = [];
  let elements = 0;
  let fields = 0;
  let dialogParts = 0;
  const scope = document.querySelector('[role=dialog]') ?? document;
  const hideHitAreas = document.createElement('style');
  hideHitAreas.textContent = `.${CSS.escape('nx:hit-area')}::after { display: none !important; }`;
  document.head.append(hideHitAreas);
  for (const el of scope.querySelectorAll('[data-slot]')) {
    if (el.getClientRects().length === 0) continue;
    if (el.matches('input, textarea')) {
      fields += 1;
      const floor = Math.max(
        minFieldWidth,
        fieldEms * parseFloat(getComputedStyle(el).fontSize)
      );
      if (el.clientWidth < floor) {
        failures.push(
          `${el.getAttribute('data-slot')} "${el.getAttribute('aria-label')}" is ${el.clientWidth}px wide, under the ${floor}px floor`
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
  if (dialog) {
    const { top, bottom, height } = dialog.getBoundingClientRect();
    const viewport = window.innerHeight;
    const placed = Math.min(
      Math.max(32, 0.16 * viewport),
      (viewport - height) / 2
    );
    if (Math.abs(top - placed) > 1) {
      failures.push(
        `dialog top ${top.toFixed(1)}px, not ${placed.toFixed(1)}px (anchor or centered, ${height.toFixed(1)}px tall in ${viewport}px)`
      );
    }
    if (bottom > viewport - 32 + 1) {
      failures.push(
        `dialog bottom ${bottom.toFixed(1)}px leaves under 32px below it in ${viewport}px`
      );
    }
    if (top < -1 || bottom > viewport + 1) {
      failures.push(
        `dialog ${top.toFixed(1)}-${bottom.toFixed(1)}px leaves the ${viewport}px viewport`
      );
    }
    const boxed = (child) =>
      getComputedStyle(child).display === 'contents'
        ? [...child.children].flatMap(boxed)
        : [child];
    for (const part of [
      dialog,
      ...dialog.querySelectorAll('[data-slot^="dialog-"]'),
    ]) {
      if (part.getClientRects().length === 0) continue;
      const { overflowY } = getComputedStyle(part);
      if (overflowY === 'auto' || overflowY === 'scroll') continue;
      dialogParts += 1;
      const box = part.getBoundingClientRect();
      const slot = part.getAttribute('data-slot');
      for (const child of [...part.children].flatMap(boxed)) {
        if (child.getClientRects().length === 0) continue;
        const rect = child.getBoundingClientRect();
        if (rect.bottom > box.bottom + 1 || rect.top < box.top - 1) {
          const name = child.getAttribute('data-slot') ?? child.localName;
          failures.push(
            `${name} ${rect.top.toFixed(1)}-${rect.bottom.toFixed(1)}px is outside its ${slot}'s ${box.top.toFixed(1)}-${box.bottom.toFixed(1)}px`
          );
        }
      }
    }
  }
  return { failures, elements, fields, dialogParts };
}

/**
 * Hit-area rule: a standalone `icon-sm` Button (not an action inside a field)
 * draws a hit area of at least MIN_TARGET_SIZE (44px) square. Its box grown to
 * that size around its center must not overlap the box of any other control in
 * the same row, grown the same way when that control is a compact icon action
 * too. `targets` counts the compact controls measured, `pairs` the neighbours
 * compared.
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
  return { failures, pairs, targets: targets.length };
}

const pageOverflow = () => {
  const { scrollWidth, clientWidth } = document.documentElement;
  return scrollWidth > clientWidth
    ? [`page scrolls horizontally: ${scrollWidth}px > ${clientWidth}px`]
    : [];
};

/**
 * Media rule: every rendered `[data-lab-media]` slot paints a background that
 * differs from its card's, so the 16:9 slot shows in a frame and a panel Card.
 * It also holds visible text, such as an art-direction note, or a rendered
 * image with a name: an `<img>` with alt text, or a `role=img` element with an
 * aria-label. So no slot is a blank box. While a dialog is open, only the
 * dialog is searched.
 */
function findMediaProblems() {
  const failures = [];
  let slots = 0;
  const scope = document.querySelector('[role=dialog]') ?? document;
  for (const slot of scope.querySelectorAll('[data-lab-media]')) {
    if (slot.getClientRects().length === 0) continue;
    slots += 1;
    const name = `media slot "${slot.getAttribute('data-lab-media')}"`;
    const card = slot.closest('[data-slot=card]');
    if (!card) {
      failures.push(`${name} is not inside a Card`);
      continue;
    }
    const fill = getComputedStyle(slot).backgroundColor;
    const cardFill = getComputedStyle(card).backgroundColor;
    if (fill === cardFill || fill === 'rgba(0, 0, 0, 0)') {
      failures.push(`${name} paints ${fill}, the same as its card`);
    }
    const text = (slot.innerText ?? '').trim();
    const image = [...slot.querySelectorAll('img, [role=img]')].some(
      (el) =>
        el.getClientRects().length > 0 &&
        (el.getAttribute(el.matches('img') ? 'alt' : 'aria-label') ?? '').trim()
          .length > 0
    );
    if (text.length === 0 && !image) {
      failures.push(`${name} shows no text and no named image`);
    }
  }
  return { failures, slots };
}

/** A 1×1 transparent GIF, so a probe image loads without a request. */
const BLANK_IMAGE =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/**
 * Probe slots for the media rule. The lab's art is named SVG, and real course
 * art will be an <img> with alt text, so the rule must accept both. Each probe
 * holds no text, so only its image can pass it.
 */
const MEDIA_PROBES = [
  {
    holding: 'an <img> with alt text',
    passes: true,
    html: `<img src="${BLANK_IMAGE}" alt="A lit sphere on ruled paper" width="160" height="90">`,
  },
  {
    holding: 'a named role=img',
    passes: true,
    html: '<svg role="img" aria-label="A looping pen stroke" width="160" height="90"></svg>',
  },
  {
    holding: 'an <img> with an empty alt',
    passes: false,
    html: `<img src="${BLANK_IMAGE}" alt="" width="160" height="90">`,
  },
  { holding: 'nothing', passes: false, html: '' },
];

/**
 * Checks the media rule itself. Each probe is a copy of the gallery's first
 * media slot, placed in the same Card, so only its content differs.
 */
async function checkMediaRule(browser) {
  const page = await browser.newPage({ viewport: DESKTOP_VIEWPORT });
  try {
    await page.goto(pageUrl('/', '100'));
    const probeTexts = await page.evaluate((probes) => {
      const slot = [...document.querySelectorAll('[data-lab-media]')].find(
        (el) => el.getClientRects().length > 0
      );
      if (!slot) return [];
      let anchor = slot;
      return probes.map(({ holding, html }) => {
        const probe = slot.cloneNode(false);
        probe.setAttribute('data-lab-media', `probe holding ${holding}`);
        probe.innerHTML = html;
        anchor.after(probe);
        anchor = probe;
        return probe.innerText.trim();
      });
    }, MEDIA_PROBES);
    if (probeTexts.length === 0) {
      return { failures: ['the gallery has no media slot to copy'], probes: 0 };
    }
    await page.evaluate(() =>
      Promise.all([...document.images].map((image) => image.decode()))
    );
    const found = (await page.evaluate(findMediaProblems)).failures;
    const failures = [];
    MEDIA_PROBES.forEach(({ holding, passes }, i) => {
      if (probeTexts[i]) {
        failures.push(`the probe holding ${holding} shows text`);
      }
      const failed = found.some((failure) =>
        failure.startsWith(`media slot "probe holding ${holding}"`)
      );
      if (failed === passes) {
        failures.push(
          `the media rule ${passes ? 'rejects' : 'accepts'} a slot holding ${holding}`
        );
      }
    });
    return { failures, probes: probeTexts.length };
  } finally {
    await page.close();
  }
}

/**
 * Size-pair rule: in each rendered `[data-lab-size-cell]`, the Input and the
 * Button of one size are the same height. In each `[data-lab-twins]` pair, the
 * pending Button is as wide as its idle twin with the same label. While a
 * dialog is open, only the dialog is searched.
 */
function findSizePairProblems() {
  const failures = [];
  let cells = 0;
  let twins = 0;
  const scope = document.querySelector('[role=dialog]') ?? document;
  const rendered = (el) => el.getClientRects().length > 0;
  const size = (el) => el.getBoundingClientRect();
  for (const cell of scope.querySelectorAll('[data-lab-size-cell]')) {
    if (!rendered(cell)) continue;
    cells += 1;
    const name = `size cell "${cell.getAttribute('data-lab-size-cell')}"`;
    const input = cell.querySelector('input');
    const button = cell.querySelector('button');
    if (!input || !button) {
      failures.push(`${name} lacks an Input or a Button`);
      continue;
    }
    const [field, action] = [size(input).height, size(button).height];
    if (Math.abs(field - action) > 0.5) {
      failures.push(`${name}: Input ${field}px tall, Button ${action}px`);
    }
  }
  for (const pair of scope.querySelectorAll('[data-lab-twins]')) {
    if (!rendered(pair)) continue;
    twins += 1;
    const idle = pair.querySelector('[data-lab-twin=idle]');
    const pending = pair.querySelector('[data-lab-twin=pending]');
    if (!idle || !pending) {
      failures.push('a pending twin pair lacks its idle or pending Button');
      continue;
    }
    const [rest, busy] = [size(idle).width, size(pending).width];
    if (Math.abs(rest - busy) > 0.5) {
      failures.push(
        `pending twin "${idle.textContent}" (${idle.getAttribute('data-variant')}): idle ${rest}px wide, pending ${busy}px`
      );
    }
  }
  return { failures, cells, twins };
}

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

/**
 * Sets the screen's mode with its one Dark toggle, pressing it only when it
 * reads the other mode, and waits for its scope to follow. The toggle must
 * then read `aria-pressed` true in dark and false in light.
 */
async function enterScreenMode(page, mode) {
  const dark = mode === 'dark';
  const toggle = page
    .getByRole('group', { name: 'Screen options' })
    .getByRole('button', { name: 'Dark', exact: true });
  if ((await toggle.getAttribute('aria-pressed')) !== String(dark)) {
    await toggle.click();
  }
  const scope = page.locator('[data-nx-scope]:not([data-nx-portal])');
  const darkScope = scope.and(page.locator('.dark'));
  if (dark) await darkScope.waitFor();
  else await darkScope.waitFor({ state: 'detached' });
  const pressed = await toggle.getAttribute('aria-pressed');
  if (pressed !== String(dark)) {
    throw new Error(`the Dark toggle reads aria-pressed ${pressed} in ${mode}`);
  }
}

/** The narrowest run at 200% text, where a long lesson title fills the goal Dialog. */
const REACH_VIEWPORT = { width: 320, height: 640 };
/** The goal Dialog's description holds the lesson title, so it must be this long. */
const LONG_TITLE_CHARACTERS = 90;

/**
 * Whether each named button in the open dialog can be reached: scrolled into
 * view, its box sits inside the panel, and a press at its center lands on it.
 * Returns a failure per button that cannot.
 */
function findUnreachable(names) {
  const dialog = document.querySelector('[role=dialog]');
  const panel = dialog.getBoundingClientRect();
  const failures = [];
  for (const name of names) {
    const button = [...dialog.querySelectorAll('button')].find(
      (el) => el.textContent.trim() === name
    );
    if (!button) {
      failures.push(`no "${name}" button in the dialog`);
      continue;
    }
    button.scrollIntoView({ block: 'nearest' });
    const box = button.getBoundingClientRect();
    const hit = document.elementFromPoint(
      box.left + box.width / 2,
      box.top + box.height / 2
    );
    if (
      box.top < panel.top - 1 ||
      box.bottom > panel.bottom + 1 ||
      !button.contains(hit)
    ) {
      failures.push(
        `"${name}" at ${box.top.toFixed(1)}-${box.bottom.toFixed(1)}px cannot be reached in the ${panel.top.toFixed(1)}-${panel.bottom.toFixed(1)}px panel`
      );
    }
  }
  return failures;
}

/**
 * Reach rule: at REACH_VIEWPORT with 200% text, the screen's goal Dialog for
 * the "Reading rhythm" lesson with the 90-character title. Its header and
 * footer then fill the panel. Save and Cancel must be reachable, and after
 * an edit and Escape, Keep editing and Discard under the discard question.
 */
async function checkLongTitleReach(browser) {
  const page = await browser.newPage({ viewport: REACH_VIEWPORT });
  const failures = [];
  let reached = 0;
  try {
    await page.goto(pageUrl('/?view=screen', '200'));
    await page.evaluate(() => document.fonts.ready);
    const card = page.getByRole('region', { name: 'Reading rhythm' });
    await card.getByRole('radio', { name: /^Lesson 3\b/ }).click();
    await card.getByRole('button', { name: 'Set learning goal' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.and(page.locator('[data-state=open]')).waitFor();
    await dialog.evaluate((el) =>
      Promise.all(el.getAnimations().map((a) => a.finished))
    );
    const description = await dialog
      .locator('[data-slot=dialog-description]')
      .innerText();
    if (description.length < LONG_TITLE_CHARACTERS) {
      failures.push(
        `the description "${description}" is under ${LONG_TITLE_CHARACTERS} characters`
      );
    }
    const steps = [
      { label: 'actions', names: ['Cancel', 'Save'] },
      { label: 'discard question', names: ['Keep editing', 'Discard'] },
    ];
    for (const { label, names } of steps) {
      if (label === 'discard question') {
        await page.keyboard.type(' today');
        await page.keyboard.press('Escape');
        await dialog.getByText('Discard your goal?').waitFor();
      }
      const found = await page.evaluate(findUnreachable, names);
      failures.push(...found.map((message) => `${label}: ${message}`));
      reached += names.length - found.length;
    }
  } finally {
    await page.close();
  }
  if (reached === 0) failures.push('reached 0 buttons');
  return { failures, reached };
}

/** The lab toggles: the page, the toggle's name and what it switches. */
const labToggles = [
  { path: '/', name: '200% text', switches: 'text' },
  { path: '/?view=screen', name: 'Dark', switches: 'mode' },
  { path: '/?view=screen', name: '200% text', switches: 'text' },
];

/** Whether the page's first scope is in the toggle's on state. */
const scopeIsOn = (switches) => {
  const scope = document.querySelector('[data-nx-scope]:not([data-nx-portal])');
  if (switches === 'mode') return scope.classList.contains('dark');
  return (
    getComputedStyle(scope).getPropertyValue('--nx-ui-scale').trim() === '2'
  );
};

/**
 * Toggle rule: each lab option is one toggle. Pressed twice from off, it must
 * read `aria-pressed` true and then false, and its scope must follow each
 * press: "Dark" switches the scope to dark, "200% text" doubles its text
 * scale.
 */
async function checkToggles(browser) {
  const page = await browser.newPage({ viewport: DESKTOP_VIEWPORT });
  const failures = [];
  let presses = 0;
  try {
    for (const toggle of labToggles) {
      await page.goto(pageUrl(toggle.path, '100'));
      const button = page.getByRole('button', {
        name: toggle.name,
        exact: true,
      });
      const name = `${toggle.path} "${toggle.name}"`;
      for (const expected of [true, false]) {
        await button.click();
        presses += 1;
        const pressed = await button.getAttribute('aria-pressed');
        const on = await page.evaluate(scopeIsOn, toggle.switches);
        if (pressed !== String(expected) || on !== expected) {
          failures.push(
            `${name}: after press ${presses % 2 === 1 ? 1 : 2}, aria-pressed is ${pressed} and the scope is ${on ? 'on' : 'off'}`
          );
        }
      }
    }
  } finally {
    await page.close();
  }
  if (presses === 0) failures.push('pressed 0 toggles');
  return { failures, presses };
}

/**
 * Navigation rule: from SIDEBAR_MIN_WIDTH (768px) the screen's course links
 * are a visible `nav[aria-label="Course navigation"]` sidebar and no Course
 * menu button shows. Below it the sidebar is hidden and a visible button named
 * "Course menu" takes its place.
 */
async function findNavigationProblems(page, width) {
  const sidebar = page.locator('nav[aria-label="Course navigation"]');
  const menu = page.getByRole('button', {
    name: 'Course menu',
    exact: true,
    includeHidden: true,
  });
  const sidebars = await sidebar.count();
  const menus = await menu.count();
  if (sidebars !== 1 || menus !== 1) {
    return [
      `found ${sidebars} course sidebars and ${menus} Course menu buttons, not 1 of each`,
    ];
  }
  const wide = width >= SIDEBAR_MIN_WIDTH;
  const failures = [];
  if ((await sidebar.isVisible()) !== wide) {
    failures.push(
      `the course sidebar is ${wide ? 'hidden' : 'visible'} at ${width}px`
    );
  }
  if ((await menu.isVisible()) === wide) {
    failures.push(
      `the Course menu button is ${wide ? 'visible' : 'hidden'} at ${width}px`
    );
  }
  return failures;
}

/** The mode a gallery trigger sits in, or the page's mode. */
const triggerMode = (trigger, fallback) =>
  trigger.evaluate(
    (el, mode) =>
      el.closest('[data-lab-mode]')?.getAttribute('data-lab-mode') ?? mode,
    fallback
  );

/** How many of `family`'s font faces loaded and how many failed to load. */
const fontFaces = (family) => {
  const faces = [...document.fonts].filter(
    (face) => face.family.replaceAll('"', '') === family
  );
  return {
    loaded: faces.filter((face) => face.status === 'loaded').length,
    failed: faces.filter((face) => face.status === 'error').length,
  };
};

/**
 * Checks every page, in each of its modes, at one viewport and text size.
 * With `blockFonts`, every .woff2 request is aborted, so text renders in the
 * fallback stack. The run then fails unless every DM Sans face it used failed
 * to load, and counts those faces.
 */
async function checkRun(browser, viewport, text, { blockFonts = false } = {}) {
  const page = await browser.newPage({ viewport });
  const failures = [];
  const counts = {};
  page.on('pageerror', (error) =>
    failures.push(`page error: ${error.message}`)
  );
  page.on('requestfailed', (request) => {
    if (blockFonts && request.url().endsWith('.woff2')) return;
    failures.push(`request failed: ${request.url()}`);
  });
  if (blockFonts) await page.route('**/*.woff2', (route) => route.abort());
  page.on('response', (response) => {
    if (response.status() >= 400) {
      failures.push(`HTTP ${response.status()}: ${response.url()}`);
    }
  });

  async function inspect(prefix, pageCounts, classes) {
    const overflow = await page.evaluate(findOverflows, {
      fieldEms: FIELD_WIDTH_EMS,
      minFieldWidth: MIN_FIELD_WIDTH,
    });
    const hitAreas = await page.evaluate(findHitAreaOverlaps, MIN_TARGET_SIZE);
    const media = await page.evaluate(findMediaProblems);
    const pairs = await page.evaluate(findSizePairProblems);
    const found = [
      ...(await page.evaluate(pageOverflow)),
      ...overflow.failures,
      ...hitAreas.failures,
      ...media.failures,
      ...pairs.failures,
    ];
    failures.push(...found.map((message) => `${prefix}${message}`));
    pageCounts.elements += overflow.elements;
    pageCounts.fields += overflow.fields;
    pageCounts['dialog parts'] += overflow.dialogParts;
    pageCounts['hit-area targets'] += hitAreas.targets;
    if ('hit-area pairs' in pageCounts) {
      pageCounts['hit-area pairs'] += hitAreas.pairs;
    }
    pageCounts['media slots'] += media.slots;
    if ('size cells' in pageCounts) {
      pageCounts['size cells'] += pairs.cells;
      pageCounts['pending twins'] += pairs.twins;
    }
    for (const name of await page.evaluate(renderedClasses)) classes.add(name);
  }

  try {
    for (const target of pages) {
      const pageCounts = {
        elements: 0,
        fields: 0,
        dialogs: 0,
        'dialog parts': 0,
        classes: 0,
        'hit-area targets': 0,
        ...(target.hitAreaPairs ? { 'hit-area pairs': 0 } : {}),
        'media slots': 0,
      };
      if (target.navigation) pageCounts['navigation checks'] = 0;
      if (target.sizePairs) {
        pageCounts['size cells'] = 0;
        pageCounts['pending twins'] = 0;
      }
      if (blockFonts) pageCounts['blocked font faces'] = 0;
      counts[target.name] = pageCounts;
      const classes = new Set();
      await page.goto(pageUrl(target.path, text));
      await page.evaluate(() => document.fonts.ready);
      if (blockFonts) {
        const faces = await page.evaluate(fontFaces, FONT_FAMILY);
        pageCounts['blocked font faces'] = faces.failed;
        if (faces.loaded > 0) {
          failures.push(
            `${target.name}: ${faces.loaded} ${FONT_FAMILY} faces loaded with the font files blocked`
          );
        }
      }

      for (const mode of target.modes) {
        const prefix = `${target.name} ${mode.name}`;
        await mode.enter?.(page);
        await inspect(`${prefix}: `, pageCounts, classes);
        if (target.navigation) {
          const found = await findNavigationProblems(page, viewport.width);
          failures.push(...found.map((message) => `${prefix}: ${message}`));
          pageCounts['navigation checks'] += 1;
        }

        // Each dialog, open.
        const triggers = target.dialogTriggers(page);
        const triggerCount = await triggers.count();
        for (let i = 0; i < triggerCount; i++) {
          const trigger = triggers.nth(i);
          const name = await trigger.innerText();
          const scope = await triggerMode(trigger, mode.name);
          await trigger.scrollIntoViewIfNeeded();
          await trigger.click();
          const dialog = page.getByRole('dialog');
          await dialog.and(page.locator('[data-state=open]')).waitFor();
          await dialog.evaluate((el) =>
            Promise.all(el.getAnimations().map((a) => a.finished))
          );
          await inspect(
            `${target.name} ${scope} ${name}: `,
            pageCounts,
            classes
          );
          pageCounts.dialogs += 1;
          await page.keyboard.press('Escape');
          await dialog.waitFor({ state: 'detached' });
        }
      }

      const rules = await page.evaluate(findClassesWithoutRules, {
        names: [...classes],
        marker: MARKER_CLASSES.source,
      });
      pageCounts.classes = rules.checked;
      failures.push(
        ...rules.missing.map(
          (name) => `${target.name}: class ${name} has no CSS rule`
        )
      );
      const required = blockFonts
        ? [...target.requires, 'blocked font faces']
        : target.requires;
      for (const name of required) {
        if (pageCounts[name] === 0) {
          failures.push(`${target.name}: checked 0 ${name}`);
        }
      }
    }
  } finally {
    await page.close();
  }
  return { failures, counts };
}

/** The page's text, every open dialog's included, as a string. */
const pageText = () => document.body.textContent ?? '';

/**
 * The value and placeholder of each rendered field in `root`: text the page
 * draws that its textContent leaves out.
 */
function fieldTexts(root = document) {
  return [...root.querySelectorAll('input, textarea')]
    .flatMap((field) => [field.value, field.placeholder])
    .filter((text) => text.length > 0);
}

/**
 * Walks the screen's goal Dialog through the states a save renders, and
 * returns the Dialog's text in each: saving, failed, and the discard
 * question. The lab's first save on a page fails, so a fresh page shows all
 * three.
 */
async function screenSaveStates(page) {
  await page.goto(pageUrl('/?view=screen', '100'));
  await page.evaluate(() => document.fonts.ready);
  const states = [];
  const dialog = page.getByRole('dialog');
  const dialogText = () => dialog.evaluate((el) => el.textContent ?? '');
  await page.getByRole('button', { name: 'Set learning goal' }).first().click();
  await dialog.and(page.locator('[data-state=open]')).waitFor();
  await page.keyboard.type('Shade three cast shadows');
  await page.keyboard.press('Enter');
  await dialog.getByRole('status').filter({ hasText: 'Saving' }).waitFor();
  states.push(await dialogText());
  await dialog.getByRole('alert').waitFor();
  states.push(await dialogText());
  await page.keyboard.press('Escape');
  await dialog.getByRole('group', { name: 'Discard your goal?' }).waitFor();
  states.push(await dialogText());
  await dialog.getByRole('button', { name: 'Discard' }).click();
  await dialog.waitFor({ state: 'detached' });
  return states;
}

/**
 * Adds one span per character of `text` per weight to the page's first scope,
 * in the scope's sans family, and returns how many it added. The browser
 * records which fonts draw each span's text.
 */
function addGlyphSpans({ text, weights }) {
  const probe = document.createElement('div');
  probe.setAttribute('data-glyph-probe', '');
  for (const weight of weights) {
    for (const char of text) {
      const span = document.createElement('span');
      span.setAttribute('data-glyph', `${char} at ${weight}`);
      span.style.fontFamily = 'var(--nx-typography-family-font-sans)';
      span.style.fontWeight = String(weight);
      // A line each, so no ligature (fl, fi) joins two spans' characters.
      span.style.display = 'block';
      span.textContent = char;
      probe.append(span);
    }
  }
  document.querySelector('[data-nx-scope]').append(probe);
  return probe.children.length;
}

/**
 * The characters of `text` that `family` does not draw at each weight. Each
 * character's span is drawn, then Chromium names the fonts that drew it
 * (CDP `CSS.getPlatformFontsForNode`). Any font but `family` is a fallback.
 */
async function missingGlyphs(page, { family, weights, text }) {
  const added = await page.evaluate(addGlyphSpans, { text, weights });
  await page.evaluate(() => document.fonts.ready);
  const client = await page.context().newCDPSession(page);
  try {
    await client.send('DOM.enable');
    await client.send('CSS.enable');
    const { root } = await client.send('DOM.getDocument', { depth: -1 });
    const { nodeIds } = await client.send('DOM.querySelectorAll', {
      nodeId: root.nodeId,
      selector: '[data-glyph-probe] > [data-glyph]',
    });
    if (nodeIds.length !== added) {
      throw new Error(`found ${nodeIds.length} of ${added} glyph spans`);
    }
    const missing = [];
    for (const nodeId of nodeIds) {
      const { fonts } = await client.send('CSS.getPlatformFontsForNode', {
        nodeId,
      });
      const others = fonts.filter(
        (font) => !font.isCustomFont || !font.familyName.startsWith(family)
      );
      if (fonts.length > 0 && others.length === 0) continue;
      const { attributes } = await client.send('DOM.getAttributes', { nodeId });
      const glyph = attributes[attributes.indexOf('data-glyph') + 1];
      missing.push(
        `${glyph} (${others.map((font) => font.familyName).join(', ') || 'no font'})`
      );
    }
    return missing;
  } finally {
    await client.detach();
    await page.evaluate(() =>
      document.querySelector('[data-glyph-probe]')?.remove()
    );
  }
}

/**
 * Collects the text of each page and of each of its dialogs, every field's
 * value and placeholder, and the screen's save states as they render, and
 * fails on a character DM Sans does not draw at 400 or 600. It also fails if
 * it read no field text or rendered no save state. The canary, a letter
 * outside the Latin subset, must come back missing at both weights, so a
 * probe that finds nothing missing has not silently passed.
 */
async function checkGlyphs(browser) {
  const page = await browser.newPage({ viewport: DESKTOP_VIEWPORT });
  const sources = [];
  const chars = new Set();
  /** Adds the characters of `texts` that draw something, and counts the new ones. */
  const collect = (name, texts) => {
    const before = chars.size;
    for (const char of texts.join('')) if (!/\s/.test(char)) chars.add(char);
    sources.push(`${chars.size - before} from ${name}`);
  };
  try {
    const fields = [];
    for (const target of pages) {
      await page.goto(pageUrl(target.path, '100'));
      await page.evaluate(() => document.fonts.ready);
      const texts = [await page.evaluate(pageText)];
      fields.push(...(await page.evaluate(fieldTexts)));
      const triggers = target.dialogTriggers(page);
      const triggerCount = await triggers.count();
      for (let i = 0; i < triggerCount; i++) {
        await triggers.nth(i).click();
        const dialog = page.getByRole('dialog');
        await dialog.and(page.locator('[data-state=open]')).waitFor();
        texts.push(await dialog.evaluate((el) => el.textContent ?? ''));
        fields.push(...(await dialog.evaluate(fieldTexts)));
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'detached' });
      }
      collect(`the ${target.name} and its ${triggerCount} dialogs`, texts);
    }
    collect(`${fields.length} field values and placeholders`, fields);
    const states = await screenSaveStates(page);
    collect(`${states.length} screen save states`, states);
    const text = [...chars].join('');
    const failures = [];
    if (text.length === 0) failures.push('checked 0 characters');
    if (fields.length === 0)
      failures.push('read 0 field values or placeholders');
    if (states.length === 0) failures.push('rendered 0 screen save states');
    const missing = await missingGlyphs(page, {
      family: FONT_FAMILY,
      weights: FONT_WEIGHTS,
      text,
    });
    failures.push(...missing.map((glyph) => `${FONT_FAMILY} lacks ${glyph}`));
    const canary = await missingGlyphs(page, {
      family: FONT_FAMILY,
      weights: FONT_WEIGHTS,
      text: MISSING_CANARY,
    });
    if (canary.length !== FONT_WEIGHTS.length) {
      failures.push(
        `the probe finds ${MISSING_CANARY} drawn by ${FONT_FAMILY}, so it cannot see a missing glyph`
      );
    }
    return { failures, characters: text.length, sources };
  } finally {
    await page.close();
  }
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

/**
 * Tabs through one page at each of its focus viewports, in each of its modes,
 * in normal and in forced colors, then through each of its dialogs opened
 * from the keyboard. Every dialog must take at least one stop.
 */
async function checkFocus(browser, target) {
  const failures = [];
  const summary = {};
  const sweeps = target.focusViewports.flatMap(({ viewport, dialogs }) =>
    target.modes.flatMap((mode) =>
      ['none', 'active'].map((forcedColors) => ({
        viewport,
        dialogs,
        mode,
        forcedColors,
      }))
    )
  );
  for (const { viewport, dialogs, mode, forcedColors } of sweeps) {
    const colors = forcedColors === 'active' ? 'forced' : 'normal';
    const label = `${mode.name} at ${viewport.width}x${viewport.height}, ${colors} colors`;
    const page = await browser.newPage({ viewport });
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
      if (mode.enter) {
        await mode.enter(page);
        // Pressing the toggle focused it. A click on the page's top corner
        // moves focus back to the start, so the sweep covers every stop.
        await page.mouse.click(1, 1);
        const reset = await page.evaluate(
          () => document.activeElement === document.body
        );
        if (!reset)
          throw new Error(`${label}: focus did not return to the page`);
      }
      const stops = await tabStops(page);

      // Each dialog, opened from the keyboard, with focus kept inside it.
      const triggers = target.dialogTriggers(page);
      const triggerCount = await triggers.count();
      let dialogStops = 0;
      /** Each swept dialog's accessible name, with its stop count. */
      const swept = new Map();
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
        const name = await dialog.evaluate(
          (el) =>
            document.getElementById(el.getAttribute('aria-labelledby') ?? '')
              ?.textContent ?? ''
        );
        swept.set(name, inside.length);
        if (inside.length === 0) {
          failures.push(`${label}: the ${name} dialog has no focus stops`);
        }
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
      const ringed = grouped.filter((stop) => passesOutline(stop.group, '2px'));
      const found = {
        stops: stops.length,
        dialogs: triggerCount,
        'grouped fields': grouped.length,
      };
      for (const name of target.focusRequires) {
        if (found[name] === 0) failures.push(`${label}: no ${name}`);
      }
      for (const name of dialogs) {
        if (!swept.get(name)) {
          failures.push(`${label}: swept no stops in the ${name} dialog`);
        }
      }
      summary[label] = {
        colors,
        stops: stops.length,
        dialogs: triggerCount,
        dialogStops,
        required: dialogs.map((name) => `${name} ${swept.get(name) ?? 0}`),
        grouped: grouped.length,
        ringed: ringed.length,
        ownOutline: grouped.filter((stop) => draws(stop.own)).length,
        doubled: ringed.filter((stop) => draws(stop.own)).length,
      };
    } finally {
      await page.close();
    }
  }
  // The group draws the field's one outline. The pilot rules keep the
  // control's `outline-hidden`, which forced colors may paint, so only normal
  // colors fail on it.
  for (const [label, mode] of Object.entries(summary)) {
    if (mode.colors === 'normal' && mode.ownOutline > 0) {
      failures.push(
        `${label}: ${mode.ownOutline} grouped text controls draw their own outline`
      );
    }
  }
  return { failures, summary };
}

/** Both outlines are measured: the group's, and the control's own. */
const outlines = ({ grouped, ringed, ownOutline, doubled }) =>
  `${ringed} of ${grouped} grouped text controls draw the group's outline, ${ownOutline} their own; ${doubled} show both (2 outlines)`;

/** An aborted run's first error line, and the step Playwright was waiting on. */
function abortMessage(error) {
  const lines = error.message.split('\n');
  const waiting = lines.find((line) => line.includes('waiting for'));
  const step = waiting ? ` (${waiting.trim().replace(/^- /, '')})` : '';
  return `run aborted: ${lines[0]}${step}`;
}

const describeCounts = (counts) =>
  Object.entries(counts)
    .map(([name, count]) => `${count} ${name}`)
    .join(', ');

/** Each page's modes, as the PASS line names them. */
const pageModes = (target) =>
  target.modes.map((mode) => mode.name).join(' then ');

let failed = false;
let browser;
try {
  browser = await chromium.launch({ headless: true });

  let media;
  try {
    media = await checkMediaRule(browser);
  } catch (error) {
    media = { failures: [abortMessage(error)], probes: 0 };
  }
  if (media.failures.length === 0) {
    console.log(
      `PASS media rule: ${media.probes} probe slots; an <img> with alt text and a named role=img pass, an empty alt and an empty slot fail`
    );
  } else {
    failed = true;
    console.log('FAIL media rule');
    for (const failure of media.failures) console.log(`  ${failure}`);
  }

  for (const { viewport, text, blockFonts } of runs) {
    const fonts = blockFonts ? ` with ${FONT_FAMILY} blocked` : '';
    const label = `${viewport.width}x${viewport.height} at ${text}% text${fonts}`;
    let result;
    try {
      result = await checkRun(browser, viewport, text, { blockFonts });
    } catch (error) {
      result = { failures: [abortMessage(error)] };
    }
    if (result.failures.length === 0) {
      const checked = pages.map(
        (target) =>
          `${target.name} (${pageModes(target)}): ${describeCounts(result.counts[target.name])}`
      );
      console.log(`PASS ${label}; checked ${checked.join('; ')}`);
      continue;
    }
    failed = true;
    console.log(`FAIL ${label}`);
    for (const failure of [...new Set(result.failures)]) {
      console.log(`  ${failure}`);
    }
  }

  let reach;
  try {
    reach = await checkLongTitleReach(browser);
  } catch (error) {
    reach = { failures: [abortMessage(error)], reached: 0 };
  }
  const reachLabel = `${REACH_VIEWPORT.width}x${REACH_VIEWPORT.height} at 200% text, the goal Dialog with a ${LONG_TITLE_CHARACTERS}-character lesson title`;
  if (reach.failures.length === 0) {
    console.log(
      `PASS reach: ${reachLabel}; ${reach.reached} buttons scrolled into view and took a press`
    );
  } else {
    failed = true;
    console.log(`FAIL reach: ${reachLabel}`);
    for (const failure of reach.failures) console.log(`  ${failure}`);
  }

  let glyphs;
  try {
    glyphs = await checkGlyphs(browser);
  } catch (error) {
    glyphs = { failures: [abortMessage(error)], characters: 0, sources: [] };
  }
  const glyphLine = `${FONT_FAMILY} draws all ${glyphs.characters} characters at ${FONT_WEIGHTS.join(' and ')} (${glyphs.sources.join(', ')}); the canary ${MISSING_CANARY} falls back`;
  if (glyphs.failures.length === 0) {
    console.log(`PASS glyph coverage: ${glyphLine}`);
  } else {
    failed = true;
    console.log('FAIL glyph coverage');
    for (const failure of glyphs.failures) console.log(`  ${failure}`);
  }

  let toggles;
  try {
    toggles = await checkToggles(browser);
  } catch (error) {
    toggles = { failures: [abortMessage(error)], presses: 0 };
  }
  if (toggles.failures.length === 0) {
    console.log(
      `PASS toggles: ${labToggles.length} toggles pressed twice each (${toggles.presses} presses); aria-pressed and the scope followed every press`
    );
  } else {
    failed = true;
    console.log('FAIL toggles');
    for (const failure of toggles.failures) console.log(`  ${failure}`);
  }

  const focusFailures = [];
  const focusLines = [];
  const stopTotals = [];
  for (const target of pages) {
    let focus;
    try {
      focus = await checkFocus(browser, target);
    } catch (error) {
      focus = {
        failures: [abortMessage(error)],
        summary: {},
      };
    }
    const total = Object.values(focus.summary).reduce(
      (sum, { stops }) => sum + stops,
      0
    );
    stopTotals.push(`${target.name} ${total} stops`);
    for (const [label, mode] of Object.entries(focus.summary)) {
      const grouped = mode.grouped > 0 ? `; ${outlines(mode)}` : '';
      const required =
        mode.required.length > 0
          ? ` (stops in ${mode.required.join(', ')})`
          : '';
      focusLines.push(
        `  ${target.name} ${label}: ${mode.stops} stops, ${mode.dialogStops} in ${mode.dialogs} dialogs${required}${grouped}`
      );
    }
    focusFailures.push(
      ...focus.failures.map((failure) => `  ${target.name} ${failure}`)
    );
  }
  console.log(
    `${focusFailures.length === 0 ? 'PASS' : 'FAIL'} forced-colors focus (${stopTotals.join(', ')})`
  );
  for (const line of focusLines) console.log(line);
  if (focusFailures.length > 0) {
    failed = true;
    for (const failure of [...new Set(focusFailures)]) console.log(failure);
  }
} catch (error) {
  failed = true;
  console.log(`FAIL setup: ${error.message.split('\n')[0]}`);
} finally {
  await browser?.close();
  server.close();
}
process.exit(failed ? 1 : 0);
