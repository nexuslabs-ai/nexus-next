import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const path = '/Users/temp/.codex/visualizations/2026/12/09/01a25ac7-8d2a-75e0-b687-a6deceb31b6f/sodium-implementation-plan.html';
const browser = await chromium.launch({ headless: true });
const checks = [];
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`file://${path}`);
    assert.ok(await page.getByText('PHASE 6 LIME IMPLEMENTED', { exact: true }).isVisible());
    assert.ok(await page.getByText('PHASE 5 IMPLEMENTED · ACCEPTANCE OPEN', { exact: true }).isVisible());
    const phase = page.locator('details.phase').filter({ hasText: 'Lime reference proof' });
    assert.match(await phase.innerText(), /Source contrast conflicts and real-phone limits remain explicit/);
    await phase.locator('summary').click();
    assert.equal(await phase.getAttribute('open'), null);
    await phase.locator('summary').click();
    await page.locator('button[data-component=dialog]').click();
    assert.ok(await page.locator('#component-dialog').isVisible());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors, []);
    await phase.screenshot({ path: `docs/phase-6/plan-phase6-${width}.png` });
    checks.push({ width, phase6Visible: true, sodiumAcceptanceOpen: true, disclosures: true, tabs: true, noOverflow: true, errors });
    await page.close();
  }
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:4311/');
  assert.ok(await page.locator('[data-look="sodium"]').count() > 0);
  assert.equal(await page.locator('[data-look="lime"]').count(), 0);
  await page.goto('http://127.0.0.1:4313/');
  assert.ok(await page.locator('[data-look="lime"]').count() > 0);
  checks.push({ retainedSodiumPreview4311: true, limePreview4313: true });
  await writeFile('docs/phase-6/plan-validation.json', JSON.stringify({ path, checks, passed: true }, null, 2) + '\n');
  console.log(JSON.stringify({ passed: true, checks: checks.length }));
} finally {
  await browser.close();
}
