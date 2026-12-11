import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const output = 'docs/phase-4/field-regression';
await mkdir(output, {recursive:true});
const browser = await chromium.launch({channel:'chrome',headless:true});
const report = {testedAt:new Date().toISOString(),target:'production preview :4311', browser:browser.version(), channel:'chrome (isolated temporary profile)',matrices:[],checks:[],autofill:[]};
const settle = page => page.waitForTimeout(300);
const measure = el => {
  const c = getComputedStyle(el), r=el.getBoundingClientRect();
  const control = el.matches('input') ? el : el.querySelector('input');
  const t=getComputedStyle(control??el);
  const norm=value=>{const p=document.createElement('span');p.style.color=value;el.parentElement.append(p);const v=getComputedStyle(p).color;p.remove();return v;};
  const token=name=>norm(c.getPropertyValue('--nx-sodium-'+name));
  const state=el.dataset.fieldState??el.dataset.groupState;
  const invalid=state?.startsWith('invalid'),focus=state?.includes('focus'),disabled=state==='disabled',hover=state==='hover';
  const variant=el.dataset.variant;
  const fill=disabled?'well':focus?'field-focus-bg':hover?'field-hover':variant==='ghost'?null:'field-bg';
  const edge=disabled?'line':invalid?'fail':focus?'field-focus-edge':hover?'field-edge-hover':variant!=='bordered'?null:'field-edge';
  const ring=invalid?'field-ring-fail':focus?'field-ring-focus':hover?'field-ring-hover':null;
  const glyph=el.querySelector('[data-slot=input-group-addon] > svg');
  const action=el.querySelector('button');
  return {mode:el.closest('[data-field-mode]')?.dataset.fieldMode,variant,state,slot:el.dataset.slot,mono:control?.dataset.mono==='true',height:r.height,width:r.width,fontSize:t.fontSize,lineHeight:t.lineHeight,font:t.fontFamily,weight:t.fontWeight,case:t.textTransform,tracking:t.letterSpacing,fill:c.backgroundColor,edge:c.borderColor,ink:t.color,placeholder:control?getComputedStyle(control,'::placeholder').color:null,halo:c.boxShadow,border:c.borderWidth,radius:c.borderRadius,padding:c.paddingInlineStart,duration:c.transitionDuration,easing:c.transitionTimingFunction,outline:[c.outlineWidth,c.outlineStyle,c.outlineOffset,c.outlineColor],expectedFill:fill?token(fill):'rgba(0, 0, 0, 0)',expectedEdge:edge?token(edge):'rgba(0, 0, 0, 0)',expectedInk:token(disabled?'text-disabled':'text-1'),expectedPlaceholder:token(disabled?'text-disabled':'text-3'),expectedHalo:disabled?'rgba(0, 0, 0, 0) 0px 0px 0px 0px':`${invalid&&focus?token('fail')+' 0px 0px 0px 1px inset, ':''}${ring?token(ring):'rgba(0, 0, 0, 0)'} 0px 0px 0px 1px`,glyph:glyph?{width:glyph.getBoundingClientRect().width,inset:glyph.getBoundingClientRect().left-r.left}:null,action:action?{width:action.getBoundingClientRect().width,height:action.getBoundingClientRect().height,end:r.right-action.getBoundingClientRect().right}:null,localFill:c.getPropertyValue('--nx-field-fill')};
};
try {
 for(const width of [1280,390]){
  const page=await browser.newPage({viewport:{width,height:1000}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{window.phase3Mutations=[];document.addEventListener('DOMContentLoaded',()=>new MutationObserver(rs=>window.phase3Mutations.push(...rs.map(r=>r.attributeName))).observe(document.documentElement,{attributes:true}));});
  await page.goto('http://127.0.0.1:4311/');await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.evaluate(()=>document.fonts.check('14px "Inter Display"')&&document.fonts.check('13px "Commit Mono"')),true);
  for(const mono of [false,true]) for(const size of ['sm','default','lg']){
   await page.getByLabel('Field size',{exact:true}).selectOption(size);
   await page.getByLabel('Technical values',{exact:true}).setChecked(mono);
   await page.mouse.move(0,0);await settle(page);
   const rows=await page.locator('[data-field-state], [data-group-state]').evaluateAll((els,src)=>els.map(el=>(0,eval)('('+src+')')(el)),measure.toString());
   for(const item of rows){
    const id=`${width}/${size}/${mono}/${item.mode}/${item.variant}/${item.slot}/${item.state}`;
    assert.equal(item.height,{sm:26,default:32,lg:36}[size],`${id} height`);
    for(const [actual,expected] of [['fill','expectedFill'],['edge','expectedEdge'],['ink','expectedInk'],['placeholder','expectedPlaceholder'],['halo','expectedHalo']]) assert.equal(item[actual],item[expected],`${id} ${actual}`);
    assert.equal(item.border,'1px',id);assert.equal(item.radius,'0px',id);
    assert.equal(item.fontSize,mono?(size==='sm'?'12px':'13px'):{sm:'13px',default:'14px',lg:'15px'}[size],id);
    assert.equal(item.lineHeight,mono?(size==='sm'?'16px':'20px'):{sm:'18px',default:'20px',lg:'24px'}[size],id);
    assert.match(item.font,mono?/Commit Mono/:/Inter Display/,id);assert.equal(item.weight,'400',id);assert.equal(item.case,'none',id);assert.equal(item.tracking,'normal',id);
    assert.equal(item.padding,{sm:'7px',default:'10px',lg:'11px'}[size],id);
    assert.equal(item.duration,'0.24s',id);assert.equal(item.easing,'cubic-bezier(0.22, 0.8, 0.24, 1)',id);
    if(item.glyph){const h={sm:26,default:32,lg:36}[size],g=size==='sm'?14:16;assert.equal(item.glyph.width,g,`${id} glyph`);assert.equal(item.glyph.inset,(h-g)/2,`${id} glyph inset`);assert.deepEqual(item.action,{width:h-2,height:h-2,end:1},`${id} action`);}
   }
   report.matrices.push({width,size,mono,rows});
  }
  await page.getByLabel('Technical values',{exact:true}).uncheck();await page.getByLabel('Field size',{exact:true}).selectOption('default');await settle(page);
  for(const mode of ['light','dark']){
   const scope=page.locator(`[data-field-mode=${mode}]`);
   const geometry=await scope.locator('[data-field-state=empty], [data-group-state=empty], [data-card-proof]').evaluateAll(els=>els.map(el=>{const c=getComputedStyle(el);return [el.getBoundingClientRect().height,c.padding,c.borderWidth,c.borderRadius,c.fontSize];}));
   for(const density of ['compact','default','comfortable']){await scope.evaluate((el,d)=>{const host=el.closest('[data-look]');host.dataset.density=d;host.dataset.radius='full';host.dataset.borderwidth='thick';host.dataset.shadow='raised';},density);const after=await scope.locator('[data-field-state=empty], [data-group-state=empty], [data-card-proof]').evaluateAll(els=>els.map(el=>{const c=getComputedStyle(el);return [el.getBoundingClientRect().height,c.padding,c.borderWidth,c.borderRadius,c.fontSize];}));assert.deepEqual(after,geometry);}
   report.checks.push({width,mode,engineGeometryIndependent:true});
   await scope.screenshot({path:`${output}/fields-${mode}-${width}.png`});
   await scope.locator('[data-card-gallery]').screenshot({path:`${output}/cards-${mode}-${width}.png`});
   const cards=await scope.locator('[data-card-proof]').evaluateAll(els=>els.map(el=>{const c=getComputedStyle(el);const q=s=>el.querySelector(`[data-slot=card-${s}]`);const head=getComputedStyle(q('header'));const title=getComputedStyle(q('title'));const content=getComputedStyle(q('content'));return {variant:el.dataset.variant,tag:el.tagName,fill:c.backgroundColor,shadow:c.boxShadow,radius:c.borderRadius,border:c.borderWidth,overflow:c.overflow,head:{minHeight:head.minHeight,height:q('header').getBoundingClientRect().height,inset:head.paddingInlineStart,gap:head.gap},title:{font:title.fontSize,line:title.lineHeight,family:title.fontFamily,case:title.textTransform},content:{padding:content.padding,gap:content.gap},bodies:[...el.querySelectorAll('[data-slot=card-content]')].map(x=>({padding:getComputedStyle(x).padding,top:getComputedStyle(x).borderTopWidth})),rows:[...el.querySelectorAll('[data-slot=card-row]')].map(x=>getComputedStyle(x).borderBottomWidth),footer:{padding:getComputedStyle(q('footer')).padding,wrap:getComputedStyle(q('footer')).flexWrap},metaFont:getComputedStyle(q('meta')).fontSize};}));
   for(const card of cards){assert.equal(card.radius,'0px');assert.equal(card.border,'1px');assert.equal(card.shadow,'none');assert.equal(card.overflow,'visible');assert.equal(card.head.minHeight,'38px');assert.ok(card.head.height>=38);assert.equal(card.head.inset,'12px');assert.equal(card.head.gap,'12px');assert.equal(card.title.font,'13px');assert.equal(card.title.line,'20px');assert.match(card.title.family,/Commit Mono/);assert.equal(card.content.padding,'12px');assert.equal(card.content.gap,'12px');assert.equal(card.metaFont,'12px');assert.deepEqual(card.footer,{padding:'12px',wrap:'wrap'});if(card.variant==='frame'){assert.equal(card.tag,'SECTION');assert.deepEqual(card.rows,['1px','1px','0px']);assert.deepEqual(card.bodies,[{padding:'12px',top:'0px'},{padding:'0px',top:'1px'}]);}else assert.equal(card.tag,'DIV');}
   report.checks.push({width,mode,cards});
   const native=scope.locator('input[data-field-state=filled][data-variant=bordered]');
   await native.hover();await settle(page);let actual=await native.evaluate(measure);assert.equal(actual.fill,mode==='light'?'rgb(254, 254, 253)':'rgb(33, 32, 30)');
   await native.focus();await settle(page);actual=await native.evaluate(measure);assert.equal(actual.fill,mode==='light'?'rgb(255, 255, 255)':'rgb(20, 20, 18)');
   await native.fill('Edited by keyboard');assert.equal(await native.inputValue(),'Edited by keyboard');
   await native.evaluate(el=>{el.setAttribute('aria-invalid','true');});await settle(page);actual=await native.evaluate(measure);assert.match(actual.halo,/inset/);
   await native.evaluate(el=>{el.disabled=true;});await settle(page);actual=await native.evaluate(measure);assert.equal(actual.fill,mode==='light'?'rgb(244, 243, 238)':'rgb(34, 33, 30)');assert.equal(actual.halo,'rgba(0, 0, 0, 0) 0px 0px 0px 0px');
   await native.evaluate(el=>{el.disabled=false;el.removeAttribute('aria-invalid');});
   const readonly=scope.locator('input[data-field-state=readonly][data-variant=bordered]');await readonly.hover();await settle(page);actual=await readonly.evaluate(measure);assert.equal(actual.fill,actual.expectedFill);await readonly.focus();assert.equal(await readonly.evaluate(el=>document.activeElement===el),true);
   const group=scope.locator('[data-group-state=filled][data-variant=bordered]');const control=group.locator('input');
   await control.focus();await page.keyboard.press('Tab');assert.equal(await group.locator('button').evaluate(el=>el===document.activeElement),true);await settle(page);assert.equal((await group.evaluate(measure)).fill,mode==='light'?'rgb(255, 255, 255)':'rgb(20, 20, 18)');
   await page.keyboard.press('Enter');assert.match(await scope.getByRole('status').innerText(),/Inspect actions: [1-9]/);
   // System high contrast removes box-shadows; the focused outer box must retain an outline.
   await page.emulateMedia({forcedColors:'active'});
   for(const [kind,box,focus] of [['native',native,native],['group',group,control]]){await focus.focus();await settle(page);const fc=await box.evaluate(measure);assert.equal(fc.outline[0],'2px');assert.equal(fc.outline[1],'solid');assert.equal(fc.outline[2],'2px');assert.notEqual(fc.outline[3],'rgba(0, 0, 0, 0)');assert.equal(fc.halo,'none');report.checks.push({width,mode,forcedColors:kind,outline:fc.outline});await box.locator('..').screenshot({path:`${output}/forced-${mode}-${kind}-${width}.png`});}
   await page.emulateMedia({forcedColors:'none'});
   // Same field recipe inside the completed Sodium Dialog and stable themed portal.
   await scope.getByRole('button',{name:`Open ${mode} field dialog`}).click();const dialog=page.getByRole('dialog',{name:'Shared field recipe'});const portal=dialog.getByLabel('Portal pipeline');await portal.focus();await settle(page);
   const reuse=await portal.evaluate(el=>{const c=getComputedStyle(el);return {scoped:!!el.closest('[data-look-portal]'),dark:el.closest('[data-look-portal]').classList.contains('dark'),font:c.fontSize,height:el.getBoundingClientRect().height,fill:c.backgroundColor};});assert.equal(reuse.scoped,true);assert.equal(reuse.dark,mode==='dark');assert.equal(reuse.height,32);assert.equal(reuse.font,'14px');assert.equal(reuse.fill,mode==='light'?'rgb(255, 255, 255)':'rgb(20, 20, 18)');report.checks.push({width,mode,portal:reuse});await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});assert.equal(await dialog.count(),0);
   // Real Chromium autofill, seeded only with a local fictional address.
   const cdp=await page.context().newCDPSession(page);await cdp.send('Autofill.enable');await cdp.send('DOM.enable');
   const {root}=await cdp.send('DOM.getDocument');const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:`#${mode}-autofill-name`});const {node}=await cdp.send('DOM.describeNode',{nodeId});
   await cdp.send('Autofill.trigger',{fieldId:node.backendNodeId,address:{fields:[{name:'NAME_FULL',value:'Ada Example'},{name:'ADDRESS_HOME_STREET_ADDRESS',value:'42 Example Street'},{name:'ADDRESS_HOME_CITY',value:'London'},{name:'ADDRESS_HOME_ZIP',value:'SW1A 1AA'},{name:'ADDRESS_HOME_COUNTRY',value:'GB'}]}});
   await settle(page);const autofill=await scope.locator('[data-autofill-form] input').evaluateAll(els=>els.map(el=>{const c=getComputedStyle(el);return {id:el.id,value:el.value,autofilled:el.matches(':autofill'),ink:c.webkitTextFillColor,shadow:c.boxShadow,fill:c.backgroundColor,clip:c.backgroundClip};}));
   assert.equal(autofill[0].value,'Ada Example');assert.ok(autofill.every(row=>row.autofilled));assert.ok(autofill.every(row=>row.shadow.includes('1000px')));assert.ok(autofill.every(row=>row.clip==='text'));report.autofill.push({width,mode,rows:autofill});await scope.locator('[data-autofill-form]').screenshot({path:`${output}/autofill-${mode}-${width}.png`});await cdp.detach();
  }
  // Text preferences grow every field box; glyph/action widths stay optically pinned.
  await page.getByLabel('Larger text',{exact:true}).check();
  for(const size of ['sm','default','lg']){await page.getByLabel('Field size',{exact:true}).selectOption(size);await settle(page);const rows=await page.locator('[data-field-state], [data-group-state]').evaluateAll((els,src)=>els.map(el=>(0,eval)('('+src+')')(el)),measure.toString());for(const item of rows)assert.equal(item.height,{sm:44,default:48,lg:56}[size],`${width} enlarged ${size} ${item.slot}`);report.checks.push({width,textScale:2,size,heights:[...new Set(rows.map(x=>x.height))]});}
  await page.getByLabel('Field size',{exact:true}).selectOption('default');await settle(page);
  await page.locator('[data-field-mode=dark] [data-card-gallery]').screenshot({path:`${output}/cards-large-${width}.png`});
  const overflow=await page.evaluate(()=>({document:document.documentElement.scrollWidth,viewport:innerWidth,scrollX,culprits:[...document.querySelectorAll('body *')].filter(el=>el.getBoundingClientRect().width && el.getBoundingClientRect().right+scrollX>innerWidth+1).map(el=>({tag:el.tagName,slot:el.dataset.slot,text:el.textContent.slice(0,80),width:el.getBoundingClientRect().width,right:el.getBoundingClientRect().right+scrollX})),cards:[...document.querySelectorAll('[data-card-proof]')].map(el=>({width:el.clientWidth,scroll:el.scrollWidth}))}));assert.ok(overflow.document<=width,JSON.stringify(overflow));for(const card of overflow.cards)assert.ok(card.scroll<=card.width+1,JSON.stringify(card));
  const nested=await page.locator('[data-field-nested] input').evaluateAll(els=>els.map(el=>({font:getComputedStyle(el).fontSize,height:el.getBoundingClientRect().height,fill:getComputedStyle(el).backgroundColor})));assert.ok(nested.every(x=>x.font==='14px'&&x.height===32));assert.deepEqual(nested.map(x=>x.fill),['rgb(24, 23, 21)','rgb(248, 247, 243)']);report.checks.push({width,nested});
  await page.getByLabel('Reduced motion',{exact:true}).check();const motion=await page.locator('[data-field-state=filled]').first().evaluate(el=>getComputedStyle(el).transitionDuration);assert.equal(motion,'0s');
  assert.deepEqual(await page.evaluate(()=>window.phase3Mutations),[]);assert.deepEqual(errors,[]);report.checks.push({width,overflow,errors,htmlUntouched:true,reducedMotion:motion});await page.close();
 }
 report.passed=true;await writeFile(`${output}/browser-results.json`,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({passed:true,cases:report.matrices.reduce((n,x)=>n+x.rows.length,0),checks:report.checks.length,autofill:report.autofill.length}));
}catch(error){await writeFile(`${output}/browser-failure-${Date.now()}.json`,JSON.stringify({...report,error:error.stack},null,2)+'\n');throw error;}finally{await browser.close();}
