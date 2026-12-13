// Opens the built lab's gallery and screen at 320px, phone and desktop widths,
// at 100% and 200% text, and fails on horizontal page scroll or text that
// overflows its control. It also checks that each lab option is one toggle,
// and that a pending mark still reads as pending under forced colors.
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

const viewports = [
  { width: 320, height: 640 },
  { width: 390, height: 844 },
  { width: 1280, height: 800 },
];
const textSizes = ['100', '200'];

const MIN_FIELD_WIDTH = 96;

/**
 * Overflow rule: a rendered `[data-slot]` element fails when its content is
 * wider than its box (`scrollWidth > clientWidth + 1`). That covers a control
 * (button, card) and each text part (label, title, description), even one
 * squeezed to 0px. Unrendered and inline elements are skipped, and so are text
 * fields, which scroll a long value by design (a field squeezed off the page is
 * caught by the page scroll check). An element with `text-overflow: ellipsis`,
 * `nowrap` and hidden or clipped overflow is exempt: its text is cut inside its
 * own box. Every element's box must also stay inside the viewport and inside the
 * box it is placed against, on both the left and right edges. That box is the
 * nearest parent `[data-slot]` element's, or for an absolutely positioned
 * element its containing block's (`offsetParent`), so a part placed at a panel
 * corner is measured against the panel. A fixed element has no containing
 * block but the viewport. While a dialog is open, only the dialog is searched.
 *
 * Squeezed-field rule: every rendered input and textarea, even one squeezed to
 * 0px, must be at least MIN_FIELD_WIDTH (96px) wide, so a field never shrinks
 * to an unusable sliver. A dialog must also fit the viewport height; a long body
 * scrolls inside it.
 */
function findOverflows(minFieldWidth) {
  const failures = [];
  const scope = document.querySelector('[role=dialog]') ?? document;
  for (const el of scope.querySelectorAll('[data-slot]')) {
    if (el.matches('input, textarea')) {
      if (el.getClientRects().length > 0 && el.clientWidth < minFieldWidth) {
        failures.push(
          `${el.getAttribute('data-slot')} "${el.getAttribute('aria-label')}" is ${el.clientWidth}px wide, under the ${minFieldWidth}px floor`
        );
      }
      continue;
    }
    const style = getComputedStyle(el);
    if (el.getClientRects().length === 0 || style.display === 'inline') {
      continue;
    }
    const box = el.getBoundingClientRect();
    const outOfFlow =
      style.position === 'absolute' || style.position === 'fixed';
    const parent = outOfFlow
      ? el.offsetParent
      : el.parentElement?.closest('[data-slot]');
    const name = `${el.getAttribute('data-slot')} "${(el.textContent || '').trim().slice(0, 40)}"`;
    if (box.right > window.innerWidth + 1 || box.left < -1) {
      failures.push(
        `${name} box ${Math.round(box.left)}-${Math.round(box.right)}px leaves the ${window.innerWidth}px viewport`
      );
    }
    const parentBox = parent?.getBoundingClientRect();
    if (
      parentBox &&
      (box.right > parentBox.right + 1 || box.left < parentBox.left - 1)
    ) {
      failures.push(
        `${name} box ${Math.round(box.left)}-${Math.round(box.right)}px is outside ${parent.getAttribute('data-slot') ?? parent.localName} ${Math.round(parentBox.left)}-${Math.round(parentBox.right)}px`
      );
    }
    // Ellipsis truncation is intended: the text is cut inside its own box.
    const truncates =
      style.textOverflow === 'ellipsis' &&
      style.whiteSpace === 'nowrap' &&
      (style.overflowX === 'hidden' || style.overflowX === 'clip');
    if (truncates) continue;
    if (el.scrollWidth > el.clientWidth + 1) {
      const text = (
        el.textContent ||
        el.getAttribute('aria-label') ||
        ''
      ).trim();
      failures.push(
        `${el.getAttribute('data-slot')} "${text.slice(0, 40)}" content ${el.scrollWidth}px > box ${el.clientWidth}px`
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
  return failures;
}

const pageOverflow = () => {
  const { scrollWidth, clientWidth } = document.documentElement;
  return scrollWidth > clientWidth
    ? [`page scrolls horizontally: ${scrollWidth}px > ${clientWidth}px`]
    : [];
};

async function checkRun(browser, viewport, text) {
  const page = await browser.newPage({ viewport });
  const failures = [];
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
  try {
    await page.goto(`${origin}/?text=${text}`);
    await page.evaluate(() => document.fonts.ready);
    failures.push(...(await page.evaluate(pageOverflow)));
    failures.push(...(await page.evaluate(findOverflows, MIN_FIELD_WIDTH)));

    // Each dialog, open, in both scopes.
    for (const mode of ['light', 'dark']) {
      const triggers = page.locator(`[data-lab-mode=${mode}] button`, {
        hasText: /^Open .* dialog$/,
      });
      for (let i = 0; i < (await triggers.count()); i++) {
        const trigger = triggers.nth(i);
        const name = await trigger.innerText();
        await trigger.scrollIntoViewIfNeeded();
        await trigger.click();
        const dialog = page.getByRole('dialog');
        await dialog.waitFor();
        await dialog.and(page.locator('[data-state=open]')).waitFor();
        await dialog.evaluate((el) =>
          Promise.all(el.getAnimations().map((a) => a.finished))
        );
        const found = [
          ...(await page.evaluate(pageOverflow)),
          ...(await page.evaluate(findOverflows, MIN_FIELD_WIDTH)),
        ];
        failures.push(...found.map((message) => `${mode} ${name}: ${message}`));
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'detached' });
      }
    }

    // The screen, then each of its dialogs open.
    await page.goto(`${origin}/?view=screen&text=${text}`);
    await page.evaluate(() => document.fonts.ready);
    const screenFound = [
      ...(await page.evaluate(pageOverflow)),
      ...(await page.evaluate(findOverflows, MIN_FIELD_WIDTH)),
    ];
    failures.push(...screenFound.map((message) => `screen: ${message}`));
    const screenTriggers = page.locator('[data-screen-dialog]');
    for (let i = 0; i < (await screenTriggers.count()); i++) {
      const trigger = screenTriggers.nth(i);
      const name = await trigger.innerText();
      await trigger.scrollIntoViewIfNeeded();
      await trigger.click();
      const dialog = page.getByRole('dialog');
      await dialog.and(page.locator('[data-state=open]')).waitFor();
      await dialog.evaluate((el) =>
        Promise.all(el.getAnimations().map((a) => a.finished))
      );
      const found = [
        ...(await page.evaluate(pageOverflow)),
        ...(await page.evaluate(findOverflows, MIN_FIELD_WIDTH)),
      ];
      failures.push(...found.map((message) => `screen ${name}: ${message}`));
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'detached' });
    }
  } finally {
    await page.close();
  }
  return failures;
}

/**
 * Each lab option is one toggle whose pressed state says what is on: the
 * gallery's "200% text", and the screen's "Dark" and "200% text". A second
 * press turns the option off again.
 */
async function checkToggles(browser) {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });
  const failures = [];
  async function pressTwice(toggle, label, isOn) {
    for (const pressed of ['false', 'true', 'false']) {
      const state = await toggle.getAttribute('aria-pressed');
      if (state !== pressed) {
        failures.push(`${label}: aria-pressed ${state}, expected ${pressed}`);
      }
      if ((await isOn()) !== (pressed === 'true')) {
        failures.push(`${label}: pressed ${pressed}, but the option disagrees`);
      }
      await toggle.click();
    }
  }
  const rootFontSize = () =>
    page.evaluate(() =>
      getComputedStyle(document.querySelector('[data-nx-scope]'))
        .getPropertyValue('--nx-ui-scale')
        .trim()
    );
  try {
    await page.goto(`${origin}/`);
    const textToggles = page.getByRole('button', { name: /% text$/ });
    const count = await textToggles.count();
    if (count !== 1)
      failures.push(`gallery: ${count} text-size toggles, expected 1`);
    await pressTwice(
      page.getByRole('button', { name: '200% text' }),
      'gallery 200% text',
      async () => (await rootFontSize()) === '2'
    );

    await page.goto(`${origin}/?view=screen`);
    const group = page.getByRole('group', { name: 'Screen options' });
    const options = group.getByRole('button');
    const names = await options.allTextContents();
    if (names.join(', ') !== 'Dark, 200% text') {
      failures.push(
        `screen options: ${names.join(', ')}, expected Dark, 200% text`
      );
    }
    await pressTwice(
      group.getByRole('button', { name: 'Dark', exact: true }),
      'screen Dark',
      () =>
        page.evaluate(() =>
          document.querySelector('[data-nx-scope]').classList.contains('dark')
        )
    );
    await pressTwice(
      group.getByRole('button', { name: '200% text', exact: true }),
      'screen 200% text',
      async () => (await rootFontSize()) === '2'
    );
  } finally {
    await page.close();
  }
  return failures;
}

/**
 * Settles each pending mark in the page: its hold ends and its motion stops at
 * the start, so a screenshot shows the mark as it first appears.
 */
async function settlePendingMarks(page) {
  await page.evaluate(() => {
    for (const mark of document.querySelectorAll(
      '[data-slot="button-loading-indicator"]'
    )) {
      const button = mark.closest('button');
      const label = button.querySelector('[data-slot="button-loading-label"]');
      for (const motion of [
        ...mark.getAnimations(),
        ...label.getAnimations(),
      ]) {
        if (motion.animationName === 'nx-pending') {
          motion.pause();
          motion.currentTime = 0;
        } else {
          motion.finish();
        }
      }
    }
  });
}

/** The RGB of each CSS-pixel point in a device-scale screenshot of `box`. */
async function pixelsIn(page, box, points) {
  const png = await page.screenshot({ clip: box, scale: 'device' });
  return page.evaluate(
    async ({ data, points, width }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0);
      const scale = image.width / width;
      return points.map(([x, y]) => [
        ...context
          .getImageData(Math.floor(x * scale), Math.floor(y * scale), 1, 1)
          .data.slice(0, 3),
      ]);
    },
    { data: png.toString('base64'), points, width: box.width }
  );
}

/** How far apart two RGB colors are, summed over the channels. */
const colorDistance = (a, b) =>
  a.reduce((sum, channel, index) => sum + Math.abs(channel - b[index]), 0);

/**
 * Under forced colors, every pending mark still reads as pending: the lit cell
 * stands out from the dim cells, and every cell shows against the background
 * in the gaps between them.
 */
async function checkPendingUnderForcedColors(browser) {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 2,
  });
  const failures = [];
  try {
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto(`${origin}/`);
    const forced = await page.evaluate(
      () => window.matchMedia('(forced-colors: active)').matches
    );
    if (!forced) failures.push('forced colors did not apply');
    await settlePendingMarks(page);
    const marks = page.locator('[data-slot="button-loading-indicator"]');
    const count = await marks.count();
    if (count === 0) failures.push('no pending mark in the gallery');
    for (let index = 0; index < count; index += 1) {
      const mark = marks.nth(index);
      await mark.scrollIntoViewIfNeeded();
      const box = await mark.boundingBox();
      const name = await mark.evaluate((element) =>
        element.closest('button').textContent.trim()
      );
      // Four 3px cells with 2px gaps. At the start the first cell is lit.
      const middle = box.height / 2;
      const [lit, ...rest] = await pixelsIn(page, box, [
        [1.5, middle],
        [6.5, middle],
        [11.5, middle],
        [16.5, middle],
        [4, middle],
      ]);
      const gap = rest.pop();
      if (colorDistance(lit, gap) < 60) {
        failures.push(`${name}: the lit cell does not show`);
      }
      for (const dim of rest) {
        if (colorDistance(dim, gap) < 20) {
          failures.push(`${name}: a dim cell does not show`);
        }
        if (colorDistance(lit, dim) < 60) {
          failures.push(`${name}: the lit cell looks like the dim cells`);
        }
      }
    }
  } finally {
    await page.close();
  }
  return failures;
}

let failed = false;
let browser;
try {
  browser = await chromium.launch({ headless: true });
  const pendingFailures = await checkPendingUnderForcedColors(browser);
  if (pendingFailures.length === 0) {
    console.log('PASS pending mark under forced colors');
  } else {
    failed = true;
    console.log('FAIL pending mark under forced colors');
    for (const failure of [...new Set(pendingFailures)]) {
      console.log(`  ${failure}`);
    }
  }
  const toggleFailures = await checkToggles(browser);
  if (toggleFailures.length === 0) {
    console.log('PASS lab toggles');
  } else {
    failed = true;
    console.log('FAIL lab toggles');
    for (const failure of toggleFailures) console.log(`  ${failure}`);
  }
  for (const viewport of viewports) {
    for (const text of textSizes) {
      const label = `${viewport.width}x${viewport.height} at ${text}% text`;
      let failures;
      try {
        failures = await checkRun(browser, viewport, text);
      } catch (error) {
        failures = [`run aborted: ${error.message.split('\n')[0]}`];
      }
      if (failures.length === 0) {
        console.log(`PASS ${label}`);
        continue;
      }
      failed = true;
      console.log(`FAIL ${label}`);
      for (const failure of [...new Set(failures)]) console.log(`  ${failure}`);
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
