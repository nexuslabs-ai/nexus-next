import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const output='docs/phase-5/color-proposal';
const browser=await chromium.launch({headless:true});
const report={testedAt:new Date().toISOString(),browser:browser.version(),appliedToApp:false,captures:[]};
try {
 for(const candidate of [false,true]) {
  const page=await browser.newPage({viewport:{width:1280,height:900}});await page.goto('http://127.0.0.1:4311');await page.evaluate(()=>document.fonts.ready);
  if(candidate) await page.addStyleTag({content:await readFile(`${output}/candidate.css`,'utf8')});
  const stage=candidate?'candidate':'source';
  for(const variant of ['destructive','error']) {
   const selector=page.locator(`[data-gallery-mode=dark] [data-proof-variant=${variant}]`);await selector.scrollIntoViewIfNeeded();await page.mouse.move(0,0);await page.waitForTimeout(400);const name=`${stage}-dark-${variant}.png`;await selector.screenshot({path:`${output}/${name}`});report.captures.push(name);
  }
  await page.setViewportSize({width:390,height:844});
  for(const mode of ['light','dark']) {
   await page.locator(`[data-pipeline-mode=${mode}]`).getByRole('button',{name:'Edit settings'}).click();const dialog=page.getByRole('dialog');await page.mouse.move(0,0);await page.waitForTimeout(400);const name=`${stage}-${mode}-editor.png`;await dialog.screenshot({path:`${output}/${name}`});report.captures.push(name);await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
  }
  await page.close();
 }
 await writeFile(`${output}/captures.json`,JSON.stringify(report,null,2)+'\n');
} finally {await browser.close();}
