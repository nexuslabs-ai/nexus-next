import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';

const proposal=process.argv.includes('--proposal');
const output=proposal?'docs/phase-5/color-proposal/contrast':'docs/phase-5/contrast';await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1280,height:900},deviceScaleFactor:1});
const rows=[];
const lum=a=>a.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
try {
 await page.goto('http://127.0.0.1:4311');await page.evaluate(()=>document.fonts.ready);
 if(proposal) await page.addStyleTag({content:await readFile('docs/phase-5/color-proposal/candidate.css','utf8')});
 for(const mode of ['light','dark']) {
  await page.locator(`[data-pipeline-mode=${mode}]`).getByRole('button',{name:'Edit settings'}).click();const dialog=page.getByRole('dialog');
  const field=dialog.getByLabel('Pipeline name',{exact:true});await field.fill('');
  for(const state of ['rest','focus','invalid','invalid-focus']) {
   await field.evaluate((el,state)=>el.setAttribute('aria-invalid',String(state.startsWith('invalid'))),state);
   if(state.endsWith('focus')) await field.focus();else await dialog.locator('[data-slot=dialog-title]').click();
   await page.mouse.move(0,0);await page.waitForTimeout(400);
   const box=await field.boundingBox(),clip={x:Math.floor(box.x)-6,y:Math.floor(box.y)-6,width:Math.ceil(box.width)+12,height:Math.ceil(box.height)+12};
   const buffer=await page.screenshot({clip});const png=PNG.sync.read(buffer);const x=Math.floor(png.width/2);
   const pixel=y=>{const i=(y*png.width+x)*4;return [...png.data.slice(i,i+3)];};
   const outside=pixel(1),inside=pixel(10);
   const actual=await field.evaluate(el=>{const c=getComputedStyle(el);return{edge:c.borderTopColor,fill:c.backgroundColor,shadow:c.boxShadow};});
   const expected=actual.edge.match(/[\d.]+/g).map(Number);
   const edgeRow=[6,7,8].find(y=>pixel(y).every((v,i)=>v===expected[i]));assert.notEqual(edgeRow,undefined,'Raster border must match the computed opaque edge');
   const border=pixel(edgeRow),halo=pixel(edgeRow-1);
   rows.push({mode,state,actual,edgeRow,pixels:{outside,border,inside,halo},edgeOutsideRatio:ratio(border,outside),edgeInsideRatio:ratio(border,inside),haloOutsideRatio:ratio(halo,outside),threshold:3,edgeOutsidePass:ratio(border,outside)>=3});
   await writeFile(`${output}/field-edge-${mode}-${state}.png`,buffer);
  }
  await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
 }
 await writeFile(`${output}/nontext.json`,JSON.stringify({testedAt:new Date().toISOString(),browser:browser.version(),method:'Actual field border, fill, halo and adjacent panel pixels at the top midpoint; screenshot at CSS/device scale 1. Empty editable field avoids text as an alternative boundary cue.',standard:'WCAG 2.2 SC 1.4.11 3:1 against adjacent background for required field boundary/focus information. Not a full conformance audit.',rows},null,2)+'\n');
 console.log(JSON.stringify(rows.map(({mode,state,edgeOutsideRatio,edgeOutsidePass})=>({mode,state,edgeOutsideRatio,edgeOutsidePass}))));
} finally {await browser.close();}
