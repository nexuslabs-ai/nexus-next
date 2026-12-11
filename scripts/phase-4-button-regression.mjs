// Prior Button proof rerun without overwriting historical evidence.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const output = resolve('docs/phase-4/button-regression');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const report = { testedAt: new Date().toISOString(), target: 'production preview :4311', matrices: [], checks: [] };
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      window.phase2Mutations = [];
      document.addEventListener('DOMContentLoaded', () => new MutationObserver(records => window.phase2Mutations.push(...records.map(record => record.attributeName))).observe(document.documentElement, { attributes: true }));
    });
    await page.goto('http://127.0.0.1:4311/');
    await page.evaluate(() => document.fonts.ready);
    for (const size of ['sm', 'default', 'lg', 'icon-sm', 'icon', 'icon-lg']) {
      await page.getByLabel('Button size', { exact: true }).selectOption(size);
      await page.waitForTimeout(400);
      const matrix = await page.locator('[data-gallery-mode] [data-proof-state]').evaluateAll(elements => elements.map(element => {
        const c = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        const state = element.dataset.proofState;
        const variant = element.dataset.variant;
        const mode = element.closest('[data-gallery-mode]').dataset.galleryMode;
        const token = name => c.getPropertyValue('--nx-sodium-' + name).trim();
        const normalize = value => {
          const probe = document.createElement('span');
          probe.style.color = value;
          element.append(probe);
          const result = getComputedStyle(probe).color;
          probe.remove();
          return result;
        };
        const normalizeImage = value => {
          const probe = document.createElement('span'); probe.style.backgroundImage = value; element.append(probe);
          const result = getComputedStyle(probe).backgroundImage; probe.remove(); return result;
        };
        const derived = ['outline', 'dashed', 'error', 'link'].includes(variant);
        const tone = variant === 'default' ? 'primary' : variant === 'secondary' ? 'secondary' : null;
        let fill, edge, text;
        if (tone) {
          fill = state === 'disabled' ? 'well' : state === 'hover' ? tone + '-hover' : state === 'pressed' ? tone + '-pressed' : tone + '-bg';
          edge = state === 'disabled' ? 'line' : state === 'hover' ? tone + '-edge-hover' : tone + '-edge';
          text = state === 'disabled' ? 'text-disabled' : tone === 'primary' ? 'primary-text' : 'text-1';
        } else if (variant === 'ghost') {
          fill = state === 'hover' ? 'hover' : state === 'pressed' ? 'pressed' : null;
          text = state === 'disabled' ? 'text-disabled' : ['hover', 'pressed'].includes(state) ? 'text-1' : 'text-2';
        } else if (variant === 'destructive') {
          fill = state === 'disabled' ? 'well' : 'fail-tint'; edge = state === 'disabled' ? 'line' : 'fail'; text = state === 'disabled' ? 'text-disabled' : 'fail-text';
        }
        let expectedImage = null, expectedLight = null, expectedHalo = null;
        if (tone) {
          const lightColor = ['pressed', 'pending', 'disabled'].includes(state) ? 'transparent' : token(tone + (state === 'hover' ? '-light-hover' : '-light'));
          expectedLight = normalize(lightColor);
          expectedImage = normalizeImage(`radial-gradient(95% 140% at 50% 150%, ${lightColor}, transparent 68%), linear-gradient(color-mix(in srgb, ${lightColor} 45%, transparent), transparent 40%)`);
          expectedHalo = state === 'disabled' ? 'none' : `${normalize(['hover', 'pressed'].includes(state) ? token(tone + '-ring') : 'transparent')} 0px 0px 0px 1px`;
        } else if (variant === 'destructive') {
          expectedImage = ['hover', 'pressed'].includes(state) ? normalizeImage(`linear-gradient(${token(state === 'hover' ? 'hover' : 'pressed')}, ${token(state === 'hover' ? 'hover' : 'pressed')})`) : 'none';
        } else if (variant === 'ghost') expectedImage = 'none';
        const mark = element.querySelector('[data-slot="button-loading-indicator"]');
        const label = element.querySelector('[data-slot="button-loading-label"]');
        return { mode, variant, state, derived, size: element.dataset.size, width: rect.width, height: rect.height, fill: c.backgroundColor, edge: c.borderColor, edgeStyle: c.borderStyle, text: c.color, radius: c.borderRadius, borderWidth: c.borderWidth, image: c.backgroundImage, expectedImage, expectedLight, expectedHalo, transitionDuration: c.transitionDuration, easing: c.transitionTimingFunction, padding: [c.paddingInlineStart, c.paddingInlineEnd], fontSize: c.fontSize, lineHeight: c.lineHeight, weight: c.fontWeight, iconSize: element.querySelector('svg')?.getBoundingClientRect().width, light: c.getPropertyValue('--nx-sodium-k').trim(), halo: c.boxShadow, font: c.font, family: c.fontFamily, tracking: c.letterSpacing, textTransform: c.textTransform, scale: c.scale, transform: c.transform, outline: [c.outlineWidth, c.outlineStyle, c.outlineOffset], expectedFill: derived ? null : fill ? normalize(token(fill)) : 'rgba(0, 0, 0, 0)', expectedEdge: edge ? normalize(token(edge)) : null, expectedText: text ? normalize(token(text)) : null, disabled: element.disabled, busy: element.getAttribute('aria-busy'), labelOpacity: getComputedStyle(label).opacity, decoration: getComputedStyle(element.querySelector('[data-slot="button-label"]') ?? element).textDecorationLine, pending: mark ? { width: mark.getBoundingClientRect().width, height: mark.getBoundingClientRect().height, animation: getComputedStyle(mark).animationName, duration: getComputedStyle(mark).animationDuration, timing: getComputedStyle(mark).animationTimingFunction } : null };
      }));
      for (const item of matrix) {
        const id = `${width}/${size}/${item.mode}/${item.variant}/${item.state}`;
        const expectedHeight = size.includes('sm') ? 26 : size.includes('lg') ? 36 : 32;
        assert.equal(item.height, expectedHeight, `${id} height`);
        if (size.startsWith('icon')) assert.equal(item.width, expectedHeight, `${id} square`);
        else { assert.match(item.family, /Commit Mono/, `${id} font`); assert.equal(item.textTransform, 'uppercase', `${id} case`); }
        assert.equal(item.radius, '0px', `${id} radius`);
        assert.equal(item.borderWidth, '1px', `${id} edge`);
        assert.equal(item.scale, 'none', `${id} scale`);
        assert.equal(item.transform, 'none', `${id} transform`);
        if (!size.startsWith('icon')) {
          const typography = size === 'sm' ? ['12px', '16px', '10px'] : size === 'lg' ? ['14px', '20px', '16px'] : ['13px', '16px', '12px'];
          assert.deepEqual([item.fontSize, item.lineHeight, item.padding[0]], typography, `${id} typography and padding`);
          assert.equal(item.weight, '400');
        } else { assert.equal(item.iconSize, 16); assert.deepEqual(item.padding, ['0px', '0px']); }
        if (item.expectedImage) assert.equal(item.image, item.expectedImage, `${id} material image`);
        if (item.expectedLight) assert.equal(item.light, item.expectedLight, `${id} light`);
        if (item.expectedHalo) assert.equal(item.halo, item.expectedHalo, `${id} halo`);
        if (['default', 'secondary'].includes(item.variant)) {
          assert.equal(item.transitionDuration, item.state === 'pressed' ? '0.08s' : '0.24s, 0.24s, 0.24s, 0.24s, 0.32s', `${id} transitions`);
          assert.equal(item.easing, item.state === 'pressed' ? 'cubic-bezier(0.2, 0.8, 0.2, 1)' : 'cubic-bezier(0.22, 0.8, 0.24, 1)', `${id} easing`);
        }
        if (item.expectedFill) assert.equal(item.fill, item.expectedFill, `${id} fill`);
        if (item.expectedEdge) assert.equal(item.edge, item.expectedEdge, `${id} edge color`);
        if (item.expectedText) assert.equal(item.text, item.expectedText, `${id} text`);
        if (item.variant === 'link' && !size.startsWith('icon')) assert.equal(item.decoration, 'underline', `${id} link affordance`);
        if (item.state === 'focus') assert.deepEqual(item.outline, ['2px', 'solid', '2px'], `${id} focus`);
        if (item.state === 'disabled' || item.state === 'pending') assert.equal(item.disabled, true, `${id} disabled`);
        if (item.state === 'pending') {
          assert.equal(item.busy, 'true', `${id} busy`);
          assert.equal(item.labelOpacity, '0', `${id} hidden idle geometry`);
          assert.deepEqual(item.pending, { width: 18, height: 3, animation: 'nx-sodium-pending', duration: '0.8s', timing: 'steps(4)' }, `${id} pending mark`);
        }
      }
      for (const item of matrix.filter(item => item.state === 'pending')) {
        const rest = matrix.find(other => other.mode === item.mode && other.variant === item.variant && other.state === 'rest');
        assert.equal(item.width, rest.width, `${item.mode}/${item.variant}/${size} pending width`);
      }
      report.matrices.push({ width, size, states: matrix });
    }
    await page.getByLabel('Button size', { exact: true }).selectOption('default');
    for (const mode of ['light', 'dark']) {
      const scope = page.locator(`[data-gallery-mode="${mode}"]`);
      await scope.screenshot({ path: resolve(output, `buttons-${mode}-${width}.png`) });
      const button = scope.locator('[data-proof-variant="default"] [data-proof-state="rest"]');
      await button.focus();
      await page.keyboard.press('Tab');
      await page.keyboard.press('Shift+Tab');
      assert.deepEqual(await button.evaluate(element => { const c = getComputedStyle(element); return [c.outlineWidth, c.outlineStyle, c.outlineOffset]; }), ['2px', 'solid', '2px']);
      // Real pointer states must agree with the pinned comparison states.
      await button.hover();
      await page.waitForTimeout(400);
      const hoverFill = await button.evaluate(element => getComputedStyle(element).backgroundColor);
      assert.equal(hoverFill, await scope.locator('[data-proof-variant="default"] [data-proof-state="hover"]').evaluate(element => getComputedStyle(element).backgroundColor));
      await page.mouse.down();
      await page.waitForTimeout(100);
      assert.equal(await button.evaluate(element => getComputedStyle(element).backgroundColor), await scope.locator('[data-proof-variant="default"] [data-proof-state="pressed"]').evaluate(element => getComputedStyle(element).backgroundColor));
      await page.mouse.up();
      const pendingButton = scope.locator('[data-proof="pending-toggle"]');
      const before = await pendingButton.boundingBox();
      await pendingButton.focus();
      await page.keyboard.press('Enter');
      const after = await pendingButton.boundingBox();
      assert.equal(after.width, before.width);
      assert.equal(after.height, before.height);
      assert.equal(await pendingButton.getAttribute('aria-busy'), 'true');
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const focusAfterPending = await page.evaluate(() => ({ tag: document.activeElement.tagName, slot: document.activeElement.getAttribute('data-slot') }));
      await scope.getByRole('button', { name: 'Reset pending' }).click();
      const trigger = scope.getByRole('button', { name: 'Open Button proof dialog' });
      await trigger.click();
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      const portalButton = dialog.locator('[data-proof="portal-button"]');
      await page.mouse.move(0, 0);
      await page.waitForTimeout(400);
      assert.equal(await portalButton.evaluate(element => Boolean(element.closest('[data-look-portal]'))), true);
      assert.equal(await portalButton.evaluate(element => getComputedStyle(element).backgroundColor), await scope.locator('[data-proof-variant="default"] [data-proof-state="pending"]').evaluate(element => getComputedStyle(element).backgroundColor));
      await portalButton.click();
      await dialog.waitFor({ state: 'detached' });
      await page.waitForFunction(element => element === document.activeElement, await trigger.elementHandle());
      report.checks.push({ width, mode, pendingWidth: before.width, focusAfterPending, portal: true, realFocusAndPointer: true });
    }
    await page.getByLabel('Larger text', { exact: true }).check();
    await page.getByLabel('Reduced motion', { exact: true }).check();
    const large = await page.locator('[data-gallery-mode] [data-proof-state="rest"]').evaluateAll(elements => elements.map(element => ({ height: element.getBoundingClientRect().height, fontSize: getComputedStyle(element).fontSize })));
    assert.ok(large.every(item => item.height === 40 && item.fontSize === '26px'));
    const motion = await page.locator('[data-gallery-mode] [data-slot="button-loading-indicator"]').evaluateAll(elements => elements.map(element => ({ duration: getComputedStyle(element).animationDuration, iterations: getComputedStyle(element).animationIterationCount, playState: getComputedStyle(element).animationPlayState })));
    assert.ok(motion.every(item => item.duration === '0s' && item.iterations === '1' && item.playState === 'paused'));
    const largeSizes = [];
    for (const [size, expected] of [['sm', 40], ['default', 40], ['lg', 48], ['icon-sm', 26], ['icon', 32], ['icon-lg', 36]]) {
      await page.getByLabel('Button size', { exact: true }).selectOption(size);
      const heights = await page.locator('[data-gallery-mode] [data-proof-state="rest"]').evaluateAll(elements => elements.map(element => element.getBoundingClientRect().height));
      assert.ok(heights.every(height => height === expected));
      largeSizes.push({ size, height: expected });
    }
    await page.getByLabel('Button size', { exact: true }).selectOption('default');
    const long = await page.locator('[data-gallery-mode] [data-proof="long-label"]').evaluateAll(elements => elements.map(element => ({ width: element.getBoundingClientRect().width, labelWidth: element.querySelector('[data-slot="button-label"]').clientWidth, labelScroll: element.querySelector('[data-slot="button-label"]').scrollWidth })));
    assert.ok(long.every(item => item.width <= 220 && item.labelScroll > item.labelWidth));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.locator('[data-gallery-mode="dark"]').screenshot({ path: resolve(output, `buttons-large-text-${width}.png`) });
    assert.deepEqual(errors, []);
    assert.deepEqual(await page.evaluate(() => window.phase2Mutations), []);
    await page.emulateMedia({ forcedColors: 'active' });
    const forced = page.locator('[data-gallery-mode="light"] [data-proof-variant="default"] [data-proof-state="rest"]');
    await forced.focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    const forcedFocus = await forced.evaluate(element => { const c = getComputedStyle(element); return { width: c.outlineWidth, style: c.outlineStyle, color: c.outlineColor }; });
    assert.equal(forcedFocus.width, '2px');
    assert.equal(forcedFocus.style, 'solid');
    assert.notEqual(forcedFocus.color, 'rgba(0, 0, 0, 0)');
    report.checks.push({ width, largeSizes, forcedFocus, large, motion, long, htmlMutations: [], errors, passed: true });
    await page.close();
  }
  report.passed = true;
  await writeFile(resolve(output, 'browser-results.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ passed: true, matrixStates: report.matrices.reduce((sum, matrix) => sum + matrix.states.length, 0), checks: report.checks.length }));
} catch (error) {
  await writeFile(resolve(output, 'browser-failure.json'), JSON.stringify({ ...report, error: error.stack }, null, 2) + '\n');
  throw error;
} finally { await browser.close(); }
