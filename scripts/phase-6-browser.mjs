import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const output='docs/phase-6';await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true});
const report={testedAt:new Date().toISOString(),browser:browser.version(),target:'production :4313',cases:[],checks:[]};
const geometry=el=>{const c=getComputedStyle(el),r=el.getBoundingClientRect();return{width:r.width,height:r.height,x:r.x,y:r.y,bottom:r.bottom,font:c.fontSize,family:c.fontFamily,fill:c.backgroundColor,ink:c.color,border:c.borderWidth,radius:c.borderRadius,shadow:c.boxShadow,padding:c.padding};};
try {
 for(const width of [1280,390]) {
  const page=await browser.newPage({viewport:{width,height:844}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{window.phase6Html=[];document.addEventListener('DOMContentLoaded',()=>new MutationObserver(rs=>window.phase6Html.push(...rs.map(r=>r.attributeName))).observe(document.documentElement,{attributes:true}));});
  await page.goto('http://127.0.0.1:4313');await page.evaluate(()=>document.fonts.ready);
  assert.ok(await page.evaluate(()=>document.fonts.check('14px "Hanken Grotesk"')&&document.fonts.check('14px "Hanken Grotesk"')));
  const hostBefore=await page.locator('header').first().evaluate(geometry),portalCount=await page.locator('[data-look-portal]').count();
  for(const mode of ['light','dark']) {
   const scope=page.locator(`[data-pipeline-mode=${mode}]`),trigger=scope.getByRole('button',{name:'Edit settings'});
   await scope.screenshot({path:`${output}/settings-${mode}-${width}.png`});
   await trigger.click();const dialog=page.getByRole('dialog',{name:'Edit pipeline settings'});await page.waitForTimeout(320);
   const name=dialog.getByLabel('Pipeline name',{exact:true}),destination=dialog.getByLabel('Destination',{exact:true}),save=dialog.getByRole('button',{name:'Save',exact:true}),cancel=dialog.getByRole('button',{name:'Cancel'});
   const m=await dialog.evaluate(geometry);assert.equal(m.width,Math.min(480,width-32));assert.equal(m.fill,mode==='light'?'rgb(255, 255, 255)':'rgb(31, 31, 28)');assert.equal(await dialog.evaluate(el=>el.closest('[data-look-portal]').classList.contains('dark')),mode==='dark');
   assert.ok(await dialog.getAttribute('aria-labelledby'));assert.ok(await dialog.getAttribute('aria-describedby'));
   await page.screenshot({path:`${output}/editor-${mode}-${width}.png`});
   await name.fill('');await destination.fill('invalid');await save.click();assert.equal(await name.evaluate(el=>document.activeElement===el),true);assert.equal(await name.getAttribute('aria-invalid'),'true');
   await name.fill('a-long-pipeline-name-for-daily-session-rollups-and-warehouse-analysis');await save.click();assert.equal(await destination.evaluate(el=>document.activeElement===el),true);await destination.fill('analytics.daily_sessions');
   await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});assert.equal(await trigger.evaluate(el=>document.activeElement===el),true);
   await page.getByLabel('Simulate a failed save').check();await trigger.click();await name.fill('daily-sessions');await destination.fill('analytics.sessions');
   await save.focus();await page.keyboard.press('Enter');await page.waitForTimeout(120);assert.equal(await save.isDisabled(),true);assert.equal(await save.getAttribute('aria-busy'),'true');assert.ok(await name.getAttribute('readonly')!==null);
   const duringPending=await page.evaluate(()=>({tag:document.activeElement.tagName,slot:document.activeElement.getAttribute('data-slot')}));
   await page.screenshot({path:`${output}/pending-${mode}-${width}.png`});
   const failure=dialog.getByRole('alert');await failure.waitFor();assert.equal(await failure.evaluate(el=>document.activeElement===el),true);assert.equal(await name.inputValue(),'daily-sessions');
   await page.keyboard.press('Tab');assert.equal(await cancel.evaluate(el=>document.activeElement===el),true);await page.keyboard.press('Tab');assert.equal(await save.evaluate(el=>document.activeElement===el),true);
   await page.screenshot({path:`${output}/failure-${mode}-${width}.png`});
   await save.click();await dialog.waitFor({state:'detached'});assert.equal(await scope.getByLabel('Saved pipeline name').inputValue(),'daily-sessions');assert.equal(await trigger.evaluate(el=>document.activeElement===el),true);
   await page.getByLabel('Simulate a failed save').uncheck();await trigger.click();assert.equal(await name.inputValue(),'daily-sessions');await name.fill('daily-sessions');await destination.fill('analytics.sessions');await save.click();await dialog.waitFor({state:'detached'});assert.equal(await scope.getByLabel('Saved pipeline name').inputValue(),'daily-sessions');assert.match(await scope.getByRole('status').innerText(),/saved/);assert.equal(await trigger.evaluate(el=>document.activeElement===el),true);
   await trigger.click();await name.fill('must-not-be-saved');await save.click();await cancel.click();await dialog.waitFor({state:'detached'});await trigger.click();await page.waitForTimeout(1100);assert.equal(await name.inputValue(),'daily-sessions');assert.equal(await dialog.count(),1);
   // Tab wrapping and real focus-visible outline.
   const close=dialog.getByRole('button',{name:'Close',exact:true});await close.focus();await page.keyboard.press('Shift+Tab');assert.equal(await save.evaluate(el=>document.activeElement===el),true);await page.keyboard.press('Tab');assert.equal(await close.evaluate(el=>document.activeElement===el),true);
   await name.focus();await page.emulateMedia({forcedColors:'active'});const outline=await name.evaluate(el=>{const c=getComputedStyle(el);return[c.outlineWidth,c.outlineStyle,c.outlineOffset,c.outlineColor,c.boxShadow];});assert.equal(outline[0],'2px');assert.equal(outline[1],'solid');assert.equal(outline[2],'0px');assert.equal(outline[4],'none');await page.screenshot({path:`${output}/forced-${mode}-${width}.png`});await page.emulateMedia({forcedColors:'none'});
   await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
   // Explicit 200% text preference, with overflowing long values and title.
   await page.getByLabel('Larger text',{exact:true}).check();await trigger.click();await name.fill('a-long-pipeline-name-for-daily-session-rollups-and-warehouse-analysis');await destination.fill('warehouse.a_very_long_destination_for_the_daily_session_rollup');
   await dialog.locator('[data-slot=dialog-title]').evaluate(el=>el.textContent='Edit pipeline settings for an unusually long project and pipeline name');
   await name.focus();await page.keyboard.press('Tab');await page.waitForTimeout(320);const large=await dialog.evaluate(geometry),field=await destination.evaluate(geometry),body=await dialog.locator('[data-slot=dialog-body]').evaluate(geometry);
   assert.equal(field.font,'28px');assert.ok(large.height<=780);assert.ok(field.y>=body.y&&field.bottom<=body.bottom);assert.ok(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth));assert.ok(await save.evaluate(el=>{const r=el.getBoundingClientRect();return r.bottom<=innerHeight&&r.x>=16;}));
   await page.screenshot({path:`${output}/large-text-${mode}-${width}.png`});await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});await page.getByLabel('Larger text',{exact:true}).uncheck();
   report.cases.push({width,mode,geometry:m,failedSaveFocus:'alert',retryWithPreservedEdits:true,duringPending,keyboard:true,forcedColors:outline,lateResultIgnored:true,largeText:{dialog:large,field,body}});
  }
  // Change one shared authored role in a temporary runtime proof, with both the
  // owner scope and its stable portal inheriting from the same ancestor.
  const scope=page.locator('[data-pipeline-mode=light]'),trigger=scope.getByRole('button',{name:'Edit settings'});await trigger.click();const dialog=page.getByRole('dialog');
  const outside=scope.locator('input').first(),inside=dialog.locator('input').first(),insideButton=dialog.getByRole('button',{name:'Cancel'});
  const buttonBefore=await Promise.all([scope.locator('button').evaluate(geometry),insideButton.evaluate(geometry)]);
  const before=await Promise.all([outside.evaluate(geometry),inside.evaluate(geometry)]);
  const undo=await page.addStyleTag({content:'[data-look="lime"], [data-look-portal] { --nx-lime-field: rgb(221, 232, 243) !important; --nx-lime-surface-2: rgb(221, 232, 243) !important; }'});
  await page.mouse.move(0,0);await dialog.locator('[data-slot=dialog-title]').click();await page.waitForTimeout(400);
  const changed=await Promise.all([outside.evaluate(geometry),inside.evaluate(geometry)]);assert.equal(changed[0].fill,'rgb(221, 232, 243)');assert.equal(changed[1].fill,'rgb(221, 232, 243)');
  const buttonChanged=await Promise.all([scope.locator('button').evaluate(geometry),insideButton.evaluate(geometry)]);assert.equal(buttonChanged[0].fill,'rgb(221, 232, 243)');assert.equal(buttonChanged[1].fill,'rgb(221, 232, 243)');
  await undo.evaluate(el=>el.remove());await page.waitForTimeout(400);const restored=await Promise.all([outside.evaluate(geometry),inside.evaluate(geometry)]);assert.equal(restored[0].fill,before[0].fill);assert.equal(restored[1].fill,before[1].fill);
  const buttonRestored=await Promise.all([scope.locator('button').evaluate(geometry),insideButton.evaluate(geometry)]);assert.equal(buttonRestored[0].fill,buttonBefore[0].fill);assert.equal(buttonRestored[1].fill,buttonBefore[1].fill);
  await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
  await page.getByLabel('Reduced motion',{exact:true}).check();await trigger.click();assert.equal(await page.getByRole('dialog').evaluate(el=>getComputedStyle(el).transitionDuration),'0s');await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'detached'});
  assert.equal(await page.locator('[data-look-portal]').count(),portalCount);assert.equal(await page.locator('[data-slot=dialog-overlay]').count(),0);assert.equal(await page.locator('[data-radix-focus-guard]').count(),0);assert.equal(await page.evaluate(()=>document.body.style.pointerEvents),'');assert.equal(await page.evaluate(()=>document.body.hasAttribute('data-scroll-locked')),false);assert.deepEqual(await page.evaluate(()=>window.phase6Html),[]);const hostAfter=await page.locator('header').first().evaluate(geometry);for(const key of ['y','bottom']){delete hostBefore[key];delete hostAfter[key];}assert.deepEqual(hostAfter,hostBefore);assert.deepEqual(errors,[]);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  report.checks.push({width,fontsLoaded:true,reuse:{fields:{before,changed,restored},buttons:{before:buttonBefore,changed:buttonChanged,restored:buttonRestored}},isolation:true,htmlUntouched:true,reducedMotion:true,cleanup:true,errors});await page.close();
 }
 report.passed=true;await writeFile(`${output}/browser-results.json`,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({passed:true,cases:report.cases.length,checks:report.checks.length}));
} catch(error) {await writeFile(`${output}/browser-failure-${Date.now()}.json`,JSON.stringify({...report,error:error.stack},null,2)+'\n');throw error;} finally {await browser.close();}
