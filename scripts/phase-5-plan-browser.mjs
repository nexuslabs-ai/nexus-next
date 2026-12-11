import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const path=process.argv.includes('--preview')?'/Users/temp/code/nexus-next/docs/phase-5/plan-preview/sodium-implementation-plan.html':'/Users/temp/.codex/visualizations/2026/12/09/01a25ac7-8d2a-75e0-b687-a6deceb31b6f/sodium-implementation-plan.html';
const browser=await chromium.launch({headless:true});const checks=[];
try {
 for(const width of [1280,390]) {
  const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(`file://${path}`);
  assert.ok(await page.getByText('PHASE 5 IMPLEMENTED · ACCEPTANCE OPEN',{exact:true}).isVisible());
  const phase=page.locator('details.phase').filter({hasText:'Prove the system and package it'});assert.match(await phase.innerText(),/792 unit tests, 152 stories/);assert.match(await phase.innerText(),/real-iPhone/);assert.match(await phase.innerText(),/not applied/);
  await page.locator('button[data-component=dialog]').click();assert.equal(await page.locator('#component-dialog').isVisible(),true);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);
  await page.screenshot({path:`docs/phase-5/plan-${width}.png`,fullPage:true});await phase.screenshot({path:`docs/phase-5/plan-phase5-${width}.png`});checks.push({width,statusVisible:true,phase5Evidence:true,tabs:true,noOverflow:true,errors});await page.close();
 }
 await writeFile('docs/phase-5/plan-validation.json',JSON.stringify({path,checks},null,2)+'\n');
} finally {await browser.close();}
