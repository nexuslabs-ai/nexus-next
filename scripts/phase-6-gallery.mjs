import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const output='docs/phase-6';
const browser=await chromium.launch({headless:true});
const report={testedAt:new Date().toISOString(),browser:browser.version(),cases:[],checks:[]};
try {
 for(const width of [1280,390]) {
  const page=await browser.newPage({viewport:{width,height:844}});await page.goto('http://127.0.0.1:4313');await page.evaluate(()=>document.fonts.ready);
  const cdp=await page.context().newCDPSession(page);await cdp.send('DOM.enable');await cdp.send('CSS.enable');
  async function force(locator,states) {
   await page.locator('[data-force-target]').evaluateAll(els=>els.forEach(el=>el.removeAttribute('data-force-target')));
   await locator.evaluate(el=>el.setAttribute('data-force-target',''));
   const {root}=await cdp.send('DOM.getDocument');const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:'[data-force-target]'});
   await cdp.send('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:states});return nodeId;
  }
  for(const mode of ['light','dark']) {
   const scope=page.locator(`[data-lime-mode=${mode}]`);
   for(const article of await scope.locator('[data-lime-variant]').all()) {
    const variant=await article.getAttribute('data-lime-variant');const buttons=article.locator('button');
    for(const [state,index,pseudo] of [['rest',0,[]],['hover',0,['hover']],['pressed',0,['active','hover']],['focus',0,['focus-visible']],['disabled',1,[]],['pending',2,[]]]) {
     const el=buttons.nth(index),nodeId=await force(el,pseudo);await page.waitForTimeout(220);
     const got=await el.evaluate(el=>{const c=getComputedStyle(el);return{font:c.fontFamily,size:c.fontSize,height:el.offsetHeight,radius:c.borderRadius,fill:c.backgroundColor,image:c.backgroundImage,shadow:c.boxShadow,scale:c.scale,outline:[c.outlineWidth,c.outlineStyle],beforeOpacity:getComputedStyle(el,'::before').opacity,text:el.textContent,disabled:el.disabled,busy:el.getAttribute('aria-busy')};});
     assert.match(got.font,/Hanken Grotesk/);assert.equal(got.size,'14px');assert.equal(got.height,variant==='link'?24:40);
     if(state==='pressed')assert.equal(got.scale,'0.98');
     if(state==='focus')assert.deepEqual(got.outline,['2px','solid']);
     if(['default','destructive'].includes(variant)) {
      assert.equal(got.radius,'999px');
      if(state==='disabled')assert.equal(got.image,'none');else assert.match(got.image,/linear-gradient/);
      if(state==='hover')assert.equal(got.beforeOpacity,'1');
      if(state==='pressed')assert.equal(got.beforeOpacity,'0');
     }
     if(state==='pending'){assert.equal(got.busy,'true');assert.equal(got.disabled,true);assert.match(got.text,/Save settings/);}
     report.cases.push({width,mode,variant,state,...got});await cdp.send('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:[]});
    }
    await article.screenshot({path:`${output}/review-${mode}-${variant}-${width}.png`});
   }
   for(const [i,button] of (await scope.locator('[data-lime-sizes] button').all()).entries()) {
    assert.equal(await button.evaluate(el=>el.offsetHeight),[32,40,48][i]);
   }
   for(const article of await scope.locator('[data-lime-field]').all()) {
    const variant=await article.getAttribute('data-lime-field');await article.screenshot({path:`${output}/review-${mode}-field-${variant}-${width}.png`});
    const field=article.locator('input').first();assert.equal(await field.evaluate(el=>el.offsetHeight),40);assert.equal(await field.evaluate(el=>getComputedStyle(el).borderRadius),'12px');
   }
   const group=scope.locator('[data-slot=input-group]');assert.equal(await group.evaluate(el=>el.offsetHeight),40);await group.screenshot({path:`${output}/review-${mode}-group-${width}.png`});
   for(const card of await scope.locator('[data-slot=card]').all()) {
    const got=await card.evaluate(el=>{const c=getComputedStyle(el);return{radius:c.borderRadius,padding:c.padding,shadow:c.boxShadow,overflow:el.scrollWidth>el.clientWidth};});assert.equal(got.radius,'16px');assert.equal(got.padding,'20px');assert.equal(got.shadow,'none');assert.equal(got.overflow,false);
   }
   await scope.locator('[data-slot=card]').first().screenshot({path:`${output}/review-${mode}-card-${width}.png`});
   report.checks.push({width,mode,sourceControlSizes:[32,40,48],groupHeight:40,fieldRadius:12,cardRadius:16,cardPadding:20});
  }
  await page.getByLabel('Reduced motion',{exact:true}).check();const button=page.locator('[data-lime-mode=light] [data-lime-variant=default] button').first();const nodeId=await force(button,['active']);assert.equal(await button.evaluate(el=>getComputedStyle(el).scale),'1');await cdp.send('CSS.forcePseudoState',{nodeId,forcedPseudoClasses:[]});await cdp.detach();await page.close();
 }
 report.passed=true;await writeFile(`${output}/gallery-results.json`,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({passed:true,cases:report.cases.length,checks:report.checks.length}));
} catch(error) {await writeFile(`${output}/gallery-failure-${Date.now()}.json`,JSON.stringify({...report,error:error.stack},null,2)+'\n');throw error;} finally {await browser.close();}
