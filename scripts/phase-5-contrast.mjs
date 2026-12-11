import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';

const require = createRequire(new URL('../packages/core/package.json', import.meta.url));
const { APCAcontrast, sRGBtoY } = require('apca-w3');
const proposal=process.argv.includes('--proposal');
const output = proposal ? 'docs/phase-5/color-proposal/contrast' : 'docs/phase-5/contrast';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
const rows = [];
const parse = css => css.match(/[\d.]+/g).map(Number);
const luminance = rgb => rgb.slice(0,3).map(x => x/255).map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4).reduce((s,x,i) => s+x*[.2126,.7152,.0722][i],0);
const ratio = (a,b) => {const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
async function sample(locator, id, tier = 'ui', placeholder = false) {
  await locator.scrollIntoViewIfNeeded();
  await page.mouse.move(0,0);
  await page.waitForTimeout(360);
  const before = await locator.evaluate((el, placeholder) => {
    const c=getComputedStyle(el), ink=placeholder?getComputedStyle(el,'::placeholder').color:c.color;
    const result={ink,font:c.fontFamily,fontSize:c.fontSize,weight:c.fontWeight,fill:c.backgroundColor,image:c.backgroundImage,disabled:el.matches(':disabled'),pending:el.getAttribute('aria-busy')==='true',style:el.getAttribute('style')};
    // Hide glyph paint only. Keep currentColor, gradients, borders, ancestor
    // alpha composition and layout exactly as rendered by production CSS.
    el.style.webkitTextFillColor='transparent';el.style.caretColor='transparent';
    for(const child of el.children) {child.dataset.phase5Visibility=child.style.visibility;child.style.visibility='hidden';}
    return result;
  }, placeholder);
  const buffer=await locator.screenshot({animations:'disabled'});
  if (/button\/(default|secondary|destructive)\/(rest|hover)$|dialog\/description/.test(id)) await writeFile(`${output}/${id.replaceAll('/','-')}-surface.png`,buffer);
  const png=PNG.sync.read(buffer), fg=parse(before.ink), colors=new Map();
  for(let y=4;y<png.height-4;y++) for(let x=4;x<png.width-4;x++) {
    const i=(png.width*y+x)*4, bg=[png.data[i],png.data[i+1],png.data[i+2]];
    colors.set(bg.join(','),bg);
  }
  const candidates=[...colors.values()].map(bg=>{const ink=fg.slice(0,3).map((v,i)=>v*(fg[3]??1)+bg[i]*(1-(fg[3]??1)));return {background:bg,lc:Math.abs(Number(APCAcontrast(sRGBtoY(ink),sRGBtoY(bg)))),ratio:ratio(ink,bg)};});
  const worst=candidates.reduce((a,b)=>a.lc<b.lc?a:b);
  const worstRatio=Math.min(...candidates.map(x=>x.ratio));
  const floor={body:75,ui:60,incidental:45}[tier];
  rows.push({id,tier,...before,style:undefined,pixelColors:colors.size,sampling:'all interior pixels, 4px edge inset, glyph paint hidden; conservative full interior gradient minimum',worst,worstRatio,floor,apcaPass:worst.lc>=floor,wcagTextPass:worstRatio>=4.5,exempt:before.disabled&&!before.pending});
  await locator.evaluate((el, style)=>{if(style===null)el.removeAttribute('style');else el.setAttribute('style',style);for(const child of el.children){child.style.visibility=child.dataset.phase5Visibility;delete child.dataset.phase5Visibility;}},before.style);
}
try {
  await page.goto('http://127.0.0.1:4311');await page.evaluate(()=>document.fonts.ready);
  if(proposal) await page.addStyleTag({content:await readFile('docs/phase-5/color-proposal/candidate.css','utf8')});
  // Prevent an empty placeholder's text from contaminating the surface capture.
  await page.addStyleTag({content:'[data-phase5-hide-placeholder]::placeholder{-webkit-text-fill-color:transparent !important;}'});
  for(const mode of ['light','dark']) {
    const buttons=page.locator(`[data-gallery-mode=${mode}] [data-proof-variant]`);
    for(const article of await buttons.all()) {
      const variant=await article.getAttribute('data-proof-variant');
      for(const button of await article.locator('[data-proof-state]').all()) {
        const state=await button.getAttribute('data-proof-state');
        await sample(button,`${mode}/button/${variant}/${state}`);
      }
    }
    for(const input of await page.locator(`[data-field-mode=${mode}] input[data-field-state]`).all()) {
      const state=await input.getAttribute('data-field-state'),variant=await input.getAttribute('data-variant');
      await input.evaluate(el=>el.setAttribute('data-phase5-hide-placeholder',''));
      await sample(input,`${mode}/input/${variant}/${state}`,state==='empty'?'incidental':'body',state==='empty');
    }
    for(const group of await page.locator(`[data-field-mode=${mode}] [data-group-state]`).all()) {
      const state=await group.getAttribute('data-group-state'),variant=await group.getAttribute('data-variant');
      const control=group.locator('input');await control.evaluate(el=>el.setAttribute('data-phase5-hide-placeholder',''));
      await sample(control,`${mode}/group/${variant}/${state}`,state==='empty'?'incidental':'body',state==='empty');
    }
    const card=page.locator(`[data-pipeline-mode=${mode}]`);
    for(const [slot,tier] of [['title','ui'],['description','body'],['meta','incidental']]) await sample(card.locator(`[data-slot=card-${slot}]`),`${mode}/card/${slot}`,tier);
    await card.getByRole('button',{name:'Edit settings'}).click();
    const dialog=page.getByRole('dialog');await page.waitForTimeout(180);
    for(const [slot,tier] of [['title','ui'],['description','body']]) await sample(dialog.locator(`[data-slot=dialog-${slot}]`),`${mode}/dialog/${slot}`,tier);
    for(const button of await dialog.locator('button').all()) await sample(button,`${mode}/dialog/${await button.getAttribute('aria-label')||await button.innerText()}`);
    await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
  }
  const active=rows.filter(x=>!x.exempt);
  const report={testedAt:new Date().toISOString(),browser:browser.version(),source:proposal?'Temporary candidate CSS over production :4311; not applied to source':'production :4311, source-pinned Sodium',method:'Chromium rasterized surfaces include layered gradients, transparent ghost controls and parent fills. Foreground computed from production CSS. Full interior pixel sweep excludes 4px edges and text paint; no antialiased text pixels used as nominal ink.',standards:{apca:'apca-w3 0.1.9 absolute Lc; project floors body 75 / UI 60 / incidental 45. These floors are not a full APCA font-size/weight conformance claim.',wcag:'WCAG 2.2 SC 1.4.3 4.5:1 normal text; disabled inactive controls exempt. Informative second comparison, no source correction applied.'},rows,activePairs:active.length,apcaFailures:active.filter(x=>!x.apcaPass).map(x=>x.id),wcagTextFailures:active.filter(x=>!x.wcagTextPass).map(x=>x.id),limits:['Fixed 1280px production geometry and default sizes. Gradients sampled conservatively over full interiors, not only exact glyph footprints.','No assertion of all-content, cross-browser, all-screen or screen-reader conformance.','Control-edge/focus non-text contrast requires separate evaluation.','Pending values evaluate nominal indicator ink, not the 32% decorative trail cells.']};
  await writeFile(`${output}/results.json`,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({pairs:rows.length,activePairs:active.length,apcaFailures:report.apcaFailures,wcagTextFailures:report.wcagTextFailures}));
} finally {await browser.close();}
