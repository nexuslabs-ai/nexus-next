import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';

const require = createRequire(new URL('../packages/core/package.json', import.meta.url));
const { APCAcontrast, sRGBtoY } = require('apca-w3');
const output = 'docs/phase-6/contrast';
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
    const result={ink,font:c.fontFamily,fontSize:c.fontSize,weight:c.fontWeight,fill:c.backgroundColor,image:c.backgroundImage,disabled:el.matches(':disabled'),pending:el.getAttribute('aria-busy')==='true',radius:c.borderRadius,style:el.getAttribute('style')};
    // Hide glyph paint only. Keep currentColor, gradients, borders, ancestor
    // alpha composition and layout exactly as rendered by production CSS.
    el.style.webkitTextFillColor='transparent';el.style.caretColor='transparent';
    for(const child of el.children) {child.dataset.phase6Visibility=child.style.visibility;child.style.visibility='hidden';}
    return result;
  }, placeholder);
  const buffer=await locator.screenshot({animations:'disabled'});
  if (/button\/(default|secondary|destructive)\/(rest|hover)$|dialog\/description/.test(id)) await writeFile(`${output}/${id.replaceAll('/','-')}-surface.png`,buffer);
  const png=PNG.sync.read(buffer), fg=parse(before.ink), colors=new Map();
  const radius=Math.min(parseFloat(before.radius)||0,png.width/2,png.height/2);
  const insetX=Math.min(Math.ceil(radius)+4,Math.floor(png.width/2)-2);
  for(let y=6;y<png.height-6;y++) for(let x=Math.max(4,insetX);x<png.width-Math.max(4,insetX);x++) {
    const i=(png.width*y+x)*4, bg=[png.data[i],png.data[i+1],png.data[i+2]];
    colors.set(bg.join(','),bg);
  }
  const candidates=[...colors.values()].map(bg=>{const ink=fg.slice(0,3).map((v,i)=>v*(fg[3]??1)+bg[i]*(1-(fg[3]??1)));return {background:bg,lc:Math.abs(Number(APCAcontrast(sRGBtoY(ink),sRGBtoY(bg)))),ratio:ratio(ink,bg)};});
  const worst=candidates.reduce((a,b)=>a.lc<b.lc?a:b);
  const worstRatio=Math.min(...candidates.map(x=>x.ratio));
  const floor={body:75,ui:60,incidental:45}[tier];
  rows.push({id,tier,...before,style:undefined,pixelColors:colors.size,sampling:'all interior pixels, 6px vertical inset; central strip excluding rounded corners and edge paint, glyph paint hidden; conservative full interior gradient minimum',worst,worstRatio,floor,apcaPass:worst.lc>=floor,wcagTextPass:worstRatio>=4.5,exempt:before.disabled&&!before.pending});
  await locator.evaluate((el, style)=>{if(style===null)el.removeAttribute('style');else el.setAttribute('style',style);for(const child of el.children){child.style.visibility=child.dataset.phase6Visibility;delete child.dataset.phase6Visibility;}},before.style);
}
try {
  await page.goto('http://127.0.0.1:4313');await page.evaluate(()=>document.fonts.ready);

  // Prevent an empty placeholder's text from contaminating the surface capture.
  await page.addStyleTag({content:'[data-phase6-hide-placeholder]::placeholder{-webkit-text-fill-color:transparent !important;}'});
  for(const mode of ['light','dark']) {
    const cdp=await page.context().newCDPSession(page); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    async function force(locator, states) {
      await page.locator('[data-contrast-target]').evaluateAll(els=>els.forEach(el=>el.removeAttribute('data-contrast-target')));
      await locator.evaluate(el=>el.setAttribute('data-contrast-target',''));
      const {root}=await cdp.send('DOM.getDocument'); const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:'[data-contrast-target]'});
      await cdp.send('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:states}); return nodeId;
    }
    for(const article of await page.locator(`[data-lime-mode=${mode}] [data-lime-variant]`).all()) {
      const variant=await article.getAttribute('data-lime-variant'), buttons=article.locator('button');
      for(const [state,index,pseudo] of [['rest',0,[]],['hover',0,['hover']],['pressed',0,['active','hover']],['focus',0,['focus-visible']],['disabled',1,[]],['pending',2,[]]]) {
        const button=buttons.nth(index),nodeId=await force(button,pseudo);
        await sample(button,`${mode}/button/${variant}/${state}`);await cdp.send('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:[]});
      }
    }
    for(const article of await page.locator(`[data-lime-mode=${mode}] [data-lime-field]`).all()) {
      const variant=await article.getAttribute('data-lime-field'), inputs=article.locator('input');
      for(const [state,index,pseudo] of [['empty',0,[]],['hover',0,['hover']],['focus',0,['focus-visible']],['invalid',1,[]],['invalid-focus',1,['focus-visible']],['disabled',2,[]],['read-only',3,[]]]) {
        const input=inputs.nth(index),nodeId=await force(input,pseudo);await input.evaluate(el=>el.setAttribute('data-phase6-hide-placeholder',''));
        await sample(input,`${mode}/input/${variant}/${state}`,index===0?'incidental':'body',index===0);await cdp.send('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:[]});
      }
    }
    const group=page.locator(`[data-lime-mode=${mode}] [data-lime-group] input`);await sample(group,`${mode}/group/bordered/filled`,'body');
    await cdp.detach();
    const card=page.locator(`[data-pipeline-mode=${mode}]`);
    for(const [slot,tier] of [['title','ui'],['description','body'],['meta','incidental']]) await sample(card.locator(`[data-slot=card-${slot}]`),`${mode}/card/${slot}`,tier);
    await card.getByRole('button',{name:'Edit settings'}).click();
    const dialog=page.getByRole('dialog');await page.waitForTimeout(320);
    for(const [slot,tier] of [['title','ui'],['description','body']]) await sample(dialog.locator(`[data-slot=dialog-${slot}]`),`${mode}/dialog/${slot}`,tier);
    for(const button of await dialog.locator('button').all()) await sample(button,`${mode}/dialog/${await button.getAttribute('aria-label')||await button.innerText()}`);
    await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
  }
  const active=rows.filter(x=>!x.exempt);
  const report={testedAt:new Date().toISOString(),browser:browser.version(),source:'production :4313, source-pinned Lime',method:'Chromium rasterized surfaces include layered gradients, transparent ghost controls and parent fills. Foreground computed from production CSS. Central-strip pixel sweep excludes rounded corners, edges and text paint; no antialiased text pixels used as nominal ink.',standards:{apca:'apca-w3 0.1.9 absolute Lc; project floors body 75 / UI 60 / incidental 45. These floors are not a full APCA font-size/weight conformance claim.',wcag:'WCAG 2.2 SC 1.4.3 4.5:1 normal text; disabled inactive controls exempt. Informative second comparison, no source correction applied.'},rows,activePairs:active.length,apcaFailures:active.filter(x=>!x.apcaPass).map(x=>x.id),wcagTextFailures:active.filter(x=>!x.wcagTextPass).map(x=>x.id),limits:['Fixed 1280px production geometry and default sizes. Gradients sampled conservatively over full interiors, not only exact glyph footprints.','No assertion of all-content, cross-browser, all-screen or screen-reader conformance.','Control-edge/focus non-text contrast requires separate evaluation.','Pending values evaluate nominal indicator ink, not antialiased arc pixels.']};
  await writeFile(`${output}/results.json`,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({pairs:rows.length,activePairs:active.length,apcaFailures:report.apcaFailures,wcagTextFailures:report.wcagTextFailures}));
} finally {await browser.close();}
