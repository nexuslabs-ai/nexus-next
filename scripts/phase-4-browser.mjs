import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const output = 'docs/phase-4';
await mkdir(output, {recursive:true});
const browser = await chromium.launch({headless:true});
const report = {testedAt:new Date().toISOString(),target:'http://127.0.0.1:4311',browser:browser.version(),matrices:[],checks:[]};
const rect = el => {const r=el.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};};
const measure = el => {
  const box = node => {const r=node.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom};};
  const part = name => el.querySelector(`[data-slot=dialog-${name}]`);
  const css = node => {const c=getComputedStyle(node);return {fill:c.backgroundColor,ink:c.color,border:c.borderWidth,radius:c.borderRadius,shadow:c.boxShadow,blur:c.backdropFilter,font:c.fontFamily,fontSize:c.fontSize,lineHeight:c.lineHeight,weight:c.fontWeight,case:c.textTransform,padding:c.padding,gap:c.gap,duration:c.transitionDuration,ease:c.transitionTimingFunction,outline:[c.outlineWidth,c.outlineOffset,c.outlineColor],scrollPadding:c.scrollPaddingTop};};
  return {box:box(el),...css(el),maxHeight:getComputedStyle(el).maxHeight,header:{box:box(part('header')),...css(part('header'))},title:css(part('title')),meta:css(part('header-meta')),body:{box:box(part('body')),...css(part('body')),scrollHeight:part('body').scrollHeight,clientHeight:part('body').clientHeight},footer:{box:box(part('footer')),...css(part('footer'))},close:{box:box(part('close-button')),...css(part('close-button')),insideHeader:part('header').contains(part('close-button'))},glyph:box(part('close-button').querySelector('svg')),overlay:css(el.parentElement.querySelector('[data-slot=dialog-overlay]')),host:{mode:el.closest('[data-look-portal]').classList.contains('dark')?'dark':'light',owner:el.closest('[data-look-portal]').dataset.lookOwner},input:css(el.querySelector('input'))};
};
try {
 for (const width of [1280,390]) {
  const page=await browser.newPage({viewport:{width,height:900}});page.setDefaultTimeout(10000);console.log('Viewport',width);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{window.phase4Html=[];document.addEventListener('DOMContentLoaded',()=>new MutationObserver(rs=>window.phase4Html.push(...rs.map(r=>r.attributeName))).observe(document.documentElement,{attributes:true}));});
  await page.goto(report.target);await page.evaluate(()=>document.fonts.ready);
  const hosts=await page.locator('[data-look-portal]').count();
  for (const size of ['sm','default','lg']) for(const mode of ['light','dark']) {
   await page.getByLabel('Dialog size',{exact:true}).selectOption(size);
   const trigger=page.getByRole('button',{name:`Open ${mode} dialog`,exact:true});
   const owner=await trigger.evaluate(el=>el.closest('[data-look]').dataset.lookOwner);
   await trigger.click();const dialog=page.getByRole('dialog',{name:'Review connection'});await page.mouse.move(0,0);await page.waitForTimeout(300);
   const m=await dialog.evaluate(measure);const id=`${width}/${size}/${mode}`;console.log('Geometry',id);
   assert.equal(m.box.width,Math.min(width-32,{sm:400,default:480,lg:640}[size]),id);
   assert.ok(m.box.x>=16,id);assert.ok(m.box.y>=32,id);assert.equal(m.maxHeight,'836px',id);
   assert.equal(m.fill,mode==='light'?'rgb(250, 250, 247)':'rgb(28, 27, 25)',id);
   assert.equal(m.overlay.fill,mode==='light'?'rgba(22, 21, 18, 0.32)':'rgba(0, 0, 0, 0.64)',id);
   assert.equal(m.border,'1px');assert.equal(m.radius,'0px');assert.equal(m.shadow,'none');assert.equal(m.overlay.blur,'none');
   assert.equal(m.header.box.height,38);assert.equal(m.header.padding,'0px 12px');assert.equal(m.title.fontSize,'13px');assert.equal(m.title.lineHeight,'20px');assert.match(m.title.font,/Commit Mono/);assert.equal(m.title.case,'none');assert.equal(m.meta.fontSize,'12px');
   assert.equal(m.body.padding,'12px');assert.equal(m.body.gap,'12px');assert.equal(m.body.fontSize,'14px');assert.equal(m.body.lineHeight,'20px');assert.equal(m.footer.padding,'12px');assert.equal(m.footer.gap,'8px');
   assert.equal(m.close.box.width,26);assert.equal(m.close.box.height,26);assert.equal(m.glyph.width,16);assert.equal(m.close.insideHeader,true);
   assert.equal(m.box.right-1-m.glyph.right,12);assert.equal(m.duration,'0.16s');assert.equal(m.ease,'cubic-bezier(0.2, 0.8, 0.2, 1)');assert.equal(m.overlay.duration,'0.16s');assert.equal(m.overlay.ease,'cubic-bezier(0, 0, 0.2, 1)');
   assert.deepEqual(m.host,{mode,owner});assert.equal(m.input.fontSize,'13px');
   // Inherited appearance attributes do not alter authored geometry.
   await dialog.evaluate(el=>{const host=el.closest('[data-look-portal]');host.dataset.density='comfortable';host.dataset.radius='full';host.dataset.borderwidth='thick';host.dataset.shadow='raised';});
   const changed=await dialog.evaluate(measure);assert.deepEqual(changed,m);
   if(size==='default') await page.screenshot({path:`${output}/dialog-${mode}-${width}.png`});
   report.matrices.push({width,size,mode,measurement:m});
   // Keyboard wrapping includes the header close, scroll body, field and footer.
   const close=dialog.getByRole('button',{name:'Close',exact:true});await close.focus();await page.keyboard.press('Shift+Tab');assert.equal(await dialog.getByRole('button',{name:'Verify',exact:true}).evaluate(el=>document.activeElement===el),true);await page.keyboard.press('Tab');assert.equal(await close.evaluate(el=>document.activeElement===el),true);
   await page.keyboard.press('Tab');assert.equal(await dialog.locator('[data-slot=dialog-body]').evaluate(el=>document.activeElement===el),true);
   await page.keyboard.press('Tab');assert.equal(await dialog.getByLabel('Destination',{exact:true}).evaluate(el=>document.activeElement===el),true);
   // Observe exit before unmount without replacing the primitive's presence.
   const exit=await dialog.evaluate(async el=>{el.querySelector('[data-slot=dialog-close-button]').click();await new Promise(requestAnimationFrame);const c=getComputedStyle(el),overlay=el.parentElement.querySelector('[data-slot=dialog-overlay]');return {connected:el.isConnected,state:el.dataset.state,duration:c.transitionDuration,ease:c.transitionTimingFunction,animation:c.animationName,animationDuration:c.animationDuration,overlayDuration:getComputedStyle(overlay).transitionDuration,overlayEase:getComputedStyle(overlay).transitionTimingFunction};});
   assert.equal(exit.connected,true);assert.equal(exit.state,'closed');assert.equal(exit.duration,'0.12s');assert.equal(exit.ease,'cubic-bezier(0.4, 0, 1, 1)');assert.equal(exit.animationDuration,'0.12s');assert.equal(exit.animation,'nx-sodium-dialog-presence');assert.equal(exit.overlayDuration,'0.12s');assert.equal(exit.overlayEase,'cubic-bezier(0, 0, 0.2, 1)');
   await dialog.waitFor({state:'detached'});await page.waitForFunction(()=>!document.body.hasAttribute('data-scroll-locked'));
   assert.equal(await trigger.evaluate(el=>document.activeElement===el),true);assert.equal(await page.locator('[data-slot=dialog-overlay]').count(),0);report.checks.push({id,keyboard:true,exit});
  }
  await page.getByLabel('Dialog size',{exact:true}).selectOption('default');await page.getByLabel('Long body',{exact:true}).check();
  for(const scale of [1,2]) {console.log('Long body',width,scale);
   await page.getByLabel('Larger text',{exact:true}).setChecked(scale===2);
   for(const mode of ['light','dark']) {
    await page.getByRole('button',{name:`Open ${mode} dialog`,exact:true}).click();const dialog=page.getByRole('dialog');await page.waitForTimeout(200);
    const m=await dialog.evaluate(measure);assert.ok(m.body.scrollHeight>m.body.clientHeight);assert.ok(m.box.height<=836.1);assert.ok(m.box.y>=31.9);assert.equal(m.title.fontSize,`${13*scale}px`);
    const body=dialog.locator('[data-slot=dialog-body]');await body.focus();await page.keyboard.press('End');await page.waitForFunction(()=>document.querySelector('[data-slot=dialog-body]').scrollTop>0);
    const last=dialog.getByLabel('Column mapping 18',{exact:true});await last.focus();await page.waitForTimeout(50);
    const visible=await last.evaluate(el=>{const r=el.getBoundingClientRect(),body=el.closest('[data-slot=dialog-body]'),b=body.getBoundingClientRect();return{top:r.top-b.top,bottom:b.bottom-r.bottom,left:r.left-b.left,right:b.right-r.right};});
    assert.ok(visible.top>=3&&visible.bottom>=3&&visible.left>=3&&visible.right>=3,JSON.stringify({width,scale,mode,visible}));
    const after=await dialog.evaluate(measure);assert.deepEqual(after.header.box,m.header.box);assert.deepEqual(after.footer.box,m.footer.box);assert.ok(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth));
    await page.screenshot({path:`${output}/dialog-long-${mode}-${width}-${scale}x.png`});
    report.checks.push({width,scale,mode,longBody:true,visible,measurement:after});await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
   }
  }
  await page.getByLabel('Long body',{exact:true}).uncheck();
  for(const outer of ['light','dark']) {console.log('Nested',width,outer);
   await page.getByRole('button',{name:`Open nested-${outer} dialog`,exact:true}).click();const dialog=page.getByRole('dialog');
   const m=await dialog.evaluate(measure);assert.equal(m.host.mode,outer==='light'?'dark':'light');assert.equal(m.title.fontSize,'13px');assert.equal(m.input.fontSize,'13px');assert.equal(m.duration,'0s');report.checks.push({width,nested:outer,measurement:m});await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});
  }
  await page.getByLabel('Larger text',{exact:true}).uncheck();
  for(const state of ['invalid','pending','failure','success']) {console.log('Fixture',width,state);
   await page.getByLabel('Dialog state',{exact:true}).selectOption(state);await page.getByRole('button',{name:'Open dark dialog',exact:true}).click();const dialog=page.getByRole('dialog');
   if(state==='invalid'){assert.equal(await dialog.getByLabel('Destination').getAttribute('aria-invalid'),'true');assert.match(await dialog.getByRole('alert').innerText(),/destination/);}
   if(state==='pending'){assert.equal(await dialog.getAttribute('aria-busy'),'true');assert.equal(await dialog.getByRole('button',{name:'Verify'}).isDisabled(),true);}
   if(state==='failure') assert.match(await dialog.getByRole('alert').innerText(),/could not/);
   if(state==='success') assert.match(await dialog.getByRole('status').innerText(),/verified/);
   await page.waitForTimeout(200);await page.screenshot({path:`${output}/dialog-${state}-${width}.png`});await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});report.checks.push({width,fixture:state,ordinaryDismiss:true});
  }
  await page.getByLabel('Dialog state',{exact:true}).selectOption('ordinary');
  // Reopening during exit keeps one panel and one scrim, then cleans both.
  console.log('Interrupted exit',width);const trigger=page.getByRole('button',{name:'Open light dialog',exact:true});const triggerNode=await trigger.elementHandle();await trigger.click();await page.waitForTimeout(200);
  await triggerNode.evaluate(async button=>{document.querySelector('[data-slot=dialog-close-button]').click();await new Promise(requestAnimationFrame);button.click();});
  await page.waitForTimeout(200);assert.equal(await page.getByRole('dialog').count(),1);assert.equal(await page.locator('[data-slot=dialog-overlay]').count(),1);assert.equal(await page.getByRole('dialog').getAttribute('data-state'),'open');await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'detached'});
  await page.getByLabel('Reduced motion',{exact:true}).check();await trigger.click();const reduced=await page.getByRole('dialog').evaluate(measure);assert.equal(reduced.duration,'0s');assert.equal(reduced.overlay.duration,'0s');await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'detached'});
  assert.equal(await page.locator('[data-look-portal]').count(),hosts);assert.equal(await page.locator('[data-slot=dialog-overlay]').count(),0);assert.equal(await page.locator('[data-radix-focus-guard]').count(),0);assert.equal(await page.evaluate(()=>document.body.style.pointerEvents),'');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(await page.evaluate(()=>window.phase4Html),[]);assert.deepEqual(errors,[]);
  report.checks.push({width,interruptedExit:true,reducedMotion:true,cleanup:true,htmlUntouched:true,errors});await page.close();
 }
 report.passed=true;await writeFile(`${output}/browser-results.json`,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({passed:true,matrices:report.matrices.length,checks:report.checks.length}));
} catch(error) {await writeFile(`${output}/browser-failure-${Date.now()}.json`,JSON.stringify({...report,error:error.stack},null,2)+'\n');throw error;} finally {await browser.close();}
