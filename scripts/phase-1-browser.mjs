import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const output = resolve('docs/phase-1');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const results = [];
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      window.phase1Observations = { htmlMutations: [], dialogs: [] };
      document.addEventListener('DOMContentLoaded', () => {
        new MutationObserver(records => window.phase1Observations.htmlMutations.push(...records.map(record => record.attributeName))).observe(document.documentElement, { attributes: true });
        new MutationObserver(records => {
          for (const record of records) for (const node of record.addedNodes) {
            if (!(node instanceof Element)) continue;
            const dialogs = [...node.querySelectorAll('[role="dialog"]')];
            if (node.matches('[role="dialog"]')) dialogs.push(node);
            for (const dialog of dialogs) window.phase1Observations.dialogs.push({ scoped: Boolean(dialog.closest('[data-look-portal]')), panel: getComputedStyle(dialog).getPropertyValue('--nx-color-popover').trim() });
          }
        }).observe(document.body, { subtree: true, childList: true });
      });
    });
    await page.goto('http://127.0.0.1:4311/');
    await page.evaluate(() => document.fonts.ready);
    const light = page.locator('section[aria-label="Sodium foundation proof"] > [data-look]').nth(0);
    const dark = page.locator('section[aria-label="Sodium foundation proof"] > [data-look]').nth(1);
    const values = await dark.evaluate(element => {
      const css = getComputedStyle(element);
      return { page: css.getPropertyValue('--nx-color-background').trim(), panel: css.getPropertyValue('--nx-color-container').trim(), field: css.getPropertyValue('--nx-color-control-background').trim(), well: css.getPropertyValue('--nx-sodium-well').trim() };
    });
    assert.deepEqual(values, { page: '#141412', panel: '#1c1b19', field: '#181715', well: '#22211e' });
    const heights = await dark.locator('[data-proof^="control-"]').evaluateAll(elements => elements.map(element => element.getBoundingClientRect().height));
    assert.deepEqual(heights, [26, 32, 36]);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.screenshot({ path: resolve(output, `lab-${width}.png`), fullPage: true });
    const trigger = dark.getByRole('button', { name: 'Open scoped dialog' });
    await trigger.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await dialog.waitFor();
    assert.equal(await dialog.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(28, 27, 25)');
    assert.equal(await page.locator('[data-proof="overlay"]').evaluate(el => getComputedStyle(el).backgroundColor), 'rgba(0, 0, 0, 0.64)');
    await dialog.getByRole('textbox').fill('Production draft');
    await dialog.evaluate(el => { window.phase1Host = el.parentElement; window.phase1Dialog = el; });
    for (let index = 0; index < 5; index++) {
      await page.keyboard.press('Tab');
      assert.equal(await dialog.evaluate(el => el.contains(document.activeElement)), true);
    }
    const rect = await dialog.boundingBox();
    assert.ok(rect.x >= 0 && rect.x + rect.width <= width);
    assert.ok(rect.y >= 0 && rect.y + rect.height <= 900);
    await page.screenshot({ path: resolve(output, `dialog-${width}.png`), fullPage: true });
    await dialog.getByRole('button', { name: 'Switch dialog mode' }).click();
    assert.equal(await dialog.evaluate(el => el === window.phase1Dialog && el.parentElement === window.phase1Host), true);
    assert.equal(await dialog.getByRole('textbox').inputValue(), 'Production draft');
    assert.equal(await dialog.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(250, 250, 247)');
    assert.equal(await light.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(255, 255, 255)');
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'detached' });
    await page.waitForFunction(element => element === document.activeElement, await trigger.elementHandle());
    await page.getByLabel('Larger text', { exact: true }).check();
    await page.getByLabel('Reduced motion', { exact: true }).check();
    await page.getByLabel('Pointer cursors', { exact: true }).check();
    await page.getByLabel('Font smoothing', { exact: true }).check();
    assert.equal(await dark.getByRole('textbox').evaluate(el => el.getBoundingClientRect().height), 48);
    assert.equal(await dark.locator('[data-proof="motion"]').evaluate(el => getComputedStyle(el).transitionDuration), '0s');
    assert.equal(await trigger.evaluate(el => getComputedStyle(el).cursor), 'pointer');
    await trigger.click();
    await dialog.waitFor();
    assert.equal(await dialog.getByRole('textbox').evaluate(el => getComputedStyle(el).fontSize), '28px');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.screenshot({ path: resolve(output, `large-text-dialog-${width}.png`), fullPage: true });
    await dialog.getByRole('button', { name: 'Done' }).click();
    await dialog.waitFor({ state: 'detached' });
    const observations = await page.evaluate(() => window.phase1Observations);
    assert.deepEqual(observations.htmlMutations, []);
    assert.ok(observations.dialogs.length >= 2);
    assert.ok(observations.dialogs.every(entry => entry.scoped));
    assert.deepEqual(errors, []);
    results.push({ width, values, heights, dialogBounds: rect, observations, errors, passed: true });
    await page.close();
  }
  await writeFile(resolve(output, 'browser-results.json'), JSON.stringify({ testedAt: new Date().toISOString(), target: 'production preview :4311', results }, null, 2) + '\n');
  console.log(JSON.stringify(results.map(({ width, passed }) => ({ width, passed }))));
} finally { await browser.close(); }
