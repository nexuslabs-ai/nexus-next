import assert from 'node:assert/strict';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { chromium } from 'playwright';

const root = join(import.meta.dirname, 'dist');
if (!existsSync(join(root, 'index.html'))) {
  console.error('No lab build found. Run `pnpm test:lab`.');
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

let browser;
try {
  // Autofill.trigger needs the full browser, not Chromium headless shell.
  browser = await chromium.launch({ channel: 'chromium', headless: true });
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    await page.getByLabel('Reduced motion', { exact: true }).check();
    const portalCount = await page.locator('[data-look-portal]').count();

    for (const enlarged of [false, true]) {
      await page
        .getByLabel('Larger text', { exact: true })
        .setChecked(enlarged);
      for (const size of ['sm', 'default', 'lg']) {
        await page.getByLabel('Field size', { exact: true }).selectOption(size);
        const heights = await page
          .locator('[data-field-state], [data-group-state]')
          .evaluateAll((elements) =>
            elements.map((element) => element.getBoundingClientRect().height)
          );
        const expected = enlarged
          ? { sm: 44, default: 48, lg: 56 }
          : { sm: 26, default: 32, lg: 36 };
        assert.ok(heights.length > 0);
        assert.ok(
          heights.every((height) => height === expected[size]),
          `Field growth: ${width}/${size}/${enlarged}`
        );
      }
      await page
        .getByLabel('Field size', { exact: true })
        .selectOption('default');
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth
        ),
        true,
        'Page overflow'
      );
      const cardsFit = await page
        .locator('[data-card-proof]')
        .evaluateAll(
          (elements) =>
            elements.length > 0 &&
            elements.every(
              (element) => element.scrollWidth <= element.clientWidth + 1
            )
        );
      assert.ok(cardsFit, 'Card overflow');
      for (const size of ['sm', 'default', 'lg']) {
        await page
          .getByLabel('Button size', { exact: true })
          .selectOption(size);
        const heights = await page
          .locator('[data-gallery-mode] [data-proof-state="rest"]')
          .evaluateAll((elements) =>
            elements.map((element) => element.getBoundingClientRect().height)
          );
        const expected = enlarged
          ? { sm: 40, default: 40, lg: 48 }
          : { sm: 26, default: 32, lg: 36 };
        assert.ok(heights.length > 0);
        assert.ok(
          heights.every((height) => height === expected[size]),
          `Button growth: ${width}/${size}/${enlarged}`
        );
      }
      await page
        .getByLabel('Button size', { exact: true })
        .selectOption('default');
      assert.ok(
        await page
          .locator('[data-gallery-mode] [data-slot="button-loading-indicator"]')
          .evaluateAll(
            (elements) =>
              elements.length > 0 &&
              elements.every((element) => {
                const css = getComputedStyle(element);
                return (
                  css.animationDuration === '0s' &&
                  css.animationPlayState === 'paused'
                );
              })
          ),
        'Pending indicators honor reduced motion'
      );
      await page.getByLabel('Long body', { exact: true }).check();
      for (const mode of ['light', 'dark']) {
        const trigger = page.getByRole('button', {
          name: `Open ${mode} dialog`,
          exact: true,
        });
        await trigger.click();
        const dialog = page.getByRole('dialog');
        const body = dialog.locator('[data-slot=dialog-body]');
        const bounds = await dialog.boundingBox();
        assert.ok(bounds.x >= 16 && bounds.x + bounds.width <= width - 16);
        assert.ok(bounds.y >= 31.9 && bounds.y + bounds.height <= 868.1);
        assert.ok(
          await body.evaluate(
            (element) => element.scrollHeight > element.clientHeight
          )
        );
        const header = await dialog
          .locator('[data-slot=dialog-header]')
          .boundingBox();
        const footer = await dialog
          .locator('[data-slot=dialog-footer]')
          .boundingBox();
        await body.focus();
        await page.keyboard.press('End');
        await page.waitForFunction(
          () => document.querySelector('[data-slot=dialog-body]').scrollTop > 0
        );
        const last = dialog.getByLabel('Column mapping 18', { exact: true });
        await last.focus();
        assert.ok(
          await last.evaluate((element) => {
            const field = element.getBoundingClientRect();
            const container = element
              .closest('[data-slot=dialog-body]')
              .getBoundingClientRect();
            return (
              field.top >= container.top + 3 &&
              field.bottom <= container.bottom - 3 &&
              field.left >= container.left + 3 &&
              field.right <= container.right - 3
            );
          }),
          'Focused field must remain visible inside scrolling dialog'
        );
        assert.deepEqual(
          await dialog.locator('[data-slot=dialog-header]').boundingBox(),
          header
        );
        assert.deepEqual(
          await dialog.locator('[data-slot=dialog-footer]').boundingBox(),
          footer
        );
        assert.ok(
          await dialog.evaluate(
            (element) => element.scrollWidth <= element.clientWidth
          )
        );
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'detached' });
        assert.ok(
          await trigger.evaluate(
            (element) => element === document.activeElement
          )
        );
      }
      await page.getByLabel('Long body', { exact: true }).uncheck();
    }
    await page.getByLabel('Larger text', { exact: true }).uncheck();

    for (const mode of ['light', 'dark']) {
      const scope = page.locator(`[data-field-mode=${mode}]`);
      const native = scope.locator(
        'input[data-field-state=filled][data-variant=bordered]'
      );
      const group = scope.locator(
        '[data-group-state=filled][data-variant=bordered]'
      );
      const button = page.locator(
        `[data-gallery-mode=${mode}] [data-proof-variant=default] [data-proof-state=rest]`
      );
      await page.emulateMedia({ forcedColors: 'active' });
      for (const [box, control] of [
        [native, native],
        [group, group.locator('input')],
        [button, button],
      ]) {
        await control.focus();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Shift+Tab');
        assert.ok(
          await control.evaluate(
            (element) => element === document.activeElement
          )
        );
        const outline = await box.evaluate((element) => {
          const css = getComputedStyle(element);
          return {
            width: css.outlineWidth,
            style: css.outlineStyle,
            color: css.outlineColor,
          };
        });
        assert.equal(outline.width, '2px');
        assert.equal(outline.style, 'solid');
        assert.notEqual(outline.color, 'rgba(0, 0, 0, 0)');
      }
      await page.emulateMedia({ forcedColors: 'none' });

      const cdp = await page.context().newCDPSession(page);
      try {
        await cdp.send('Autofill.enable');
        await cdp.send('DOM.enable');
        const { root: documentRoot } = await cdp.send('DOM.getDocument');
        const { nodeId } = await cdp.send('DOM.querySelector', {
          nodeId: documentRoot.nodeId,
          selector: `#${mode}-autofill-name`,
        });
        const { node } = await cdp.send('DOM.describeNode', { nodeId });
        await cdp.send('Autofill.trigger', {
          fieldId: node.backendNodeId,
          address: {
            fields: [
              { name: 'NAME_FULL', value: 'Ada Example' },
              {
                name: 'ADDRESS_HOME_STREET_ADDRESS',
                value: '42 Example Street',
              },
              { name: 'ADDRESS_HOME_CITY', value: 'London' },
              { name: 'ADDRESS_HOME_ZIP', value: 'SW1A 1AA' },
              { name: 'ADDRESS_HOME_COUNTRY', value: 'GB' },
            ],
          },
        });
        await scope
          .locator('[data-autofill-form] input:autofill')
          .first()
          .waitFor();
        const fields = await scope
          .locator('[data-autofill-form] input')
          .evaluateAll((elements) =>
            elements.map((element) => ({
              value: element.value,
              autofilled: element.matches(':autofill'),
              shadow: getComputedStyle(element).boxShadow,
              clip: getComputedStyle(element).backgroundClip,
            }))
          );
        assert.equal(fields[0].value, 'Ada Example');
        assert.ok(
          fields.every((field) => field.autofilled && field.value.length > 0)
        );
        assert.ok(
          fields.every(
            (field) => field.shadow.includes('1000px') && field.clip === 'text'
          )
        );
      } finally {
        await cdp.detach();
      }
    }
    await page.getByLabel('Reduced motion', { exact: true }).uncheck();
    const trigger = page.getByRole('button', {
      name: 'Open light dialog',
      exact: true,
    });
    const triggerNode = await trigger.elementHandle();
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await dialog.waitFor();
    await triggerNode.evaluate(async (button) => {
      document.querySelector('[data-slot=dialog-close-button]').click();
      await new Promise(requestAnimationFrame);
      button.click();
    });
    await page.waitForFunction(
      () =>
        document.querySelector('[role=dialog]')?.getAttribute('data-state') ===
        'open'
    );
    assert.equal(await dialog.count(), 1);
    assert.equal(await page.locator('[data-slot=dialog-overlay]').count(), 1);
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
    await page.waitForFunction(
      () => !document.body.hasAttribute('data-scroll-locked')
    );
    assert.equal(await page.locator('[data-look-portal]').count(), portalCount);
    assert.equal(await page.locator('[data-slot=dialog-overlay]').count(), 0);
    assert.equal(
      await page.evaluate(() => document.body.style.pointerEvents),
      ''
    );
    assert.deepEqual(errors, []);
    await page.close();
    console.log(
      `PASS ${width}px: field growth, overflow, modal scrolling, forced-colors focus and autofill`
    );
  }
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
