// Opens the built lab at phone and desktop widths, at 100% and 200% text, and
// fails on horizontal page scroll or text that overflows its control.
// Run `pnpm lime:lab:build` first.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const root = join(import.meta.dirname, 'dist');
if (!existsSync(join(root, 'index.html'))) {
  console.error('No lab build found. Run `pnpm lime:lab:build` first.');
  process.exit(1);
}

const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.svg': 'image/svg+xml',
};

const server = createServer((request, response) => {
  const path = normalize(new URL(request.url, 'http://x').pathname);
  let file = join(root, path === '/' ? 'index.html' : path);
  if (
    !file.startsWith(root) ||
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
  { width: 390, height: 844 },
  { width: 1280, height: 800 },
];
const textSizes = ['100', '200'];

/**
 * Overflow rule: a rendered `[data-slot]` element fails when its content is
 * wider than its box (`scrollWidth > clientWidth + 1`). That covers a control
 * (button, card) and each text part (label, title, description). Inline
 * elements report 0 for both and are skipped, and so are text fields, which
 * scroll a long value by design (a field squeezed off the page is caught by the
 * page scroll check). While a dialog is open, only the dialog is searched.
 */
function findOverflows() {
  const failures = [];
  const scope = document.querySelector('[role=dialog]') ?? document;
  for (const el of scope.querySelectorAll('[data-slot]')) {
    if (el.clientWidth === 0 || el.matches('input, textarea')) continue;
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
  try {
    await page.goto(`${origin}/?text=${text}`);
    await page.evaluate(() => document.fonts.ready);
    failures.push(...(await page.evaluate(pageOverflow)));
    failures.push(...(await page.evaluate(findOverflows)));

    // Each dialog size, open, in both scopes.
    for (const mode of ['light', 'dark']) {
      const triggers = page.locator(`[data-lab-mode=${mode}] button`, {
        hasText: /^Open .* dialog$/,
      });
      for (let i = 0; i < (await triggers.count()); i++) {
        const trigger = triggers.nth(i);
        const name = await trigger.innerText();
        await trigger.scrollIntoViewIfNeeded();
        await trigger.click();
        await page.getByRole('dialog').waitFor();
        await page.waitForTimeout(350);
        const found = [
          ...(await page.evaluate(pageOverflow)),
          ...(await page.evaluate(findOverflows)),
        ];
        failures.push(...found.map((message) => `${mode} ${name}: ${message}`));
        await page.keyboard.press('Escape');
        await page.getByRole('dialog').waitFor({ state: 'detached' });
      }
    }
  } finally {
    await page.close();
  }
  return failures;
}

let failed = false;
const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of viewports) {
    for (const text of textSizes) {
      const failures = await checkRun(browser, viewport, text);
      const label = `${viewport.width}x${viewport.height} at ${text}% text`;
      if (failures.length === 0) {
        console.log(`PASS ${label}`);
        continue;
      }
      failed = true;
      console.log(`FAIL ${label}`);
      for (const failure of [...new Set(failures)]) console.log(`  ${failure}`);
    }
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
