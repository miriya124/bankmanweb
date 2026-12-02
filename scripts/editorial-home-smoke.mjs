import {spawn} from 'node:child_process';
import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
const server=spawn(process.execPath,['backend/server.js'],{env:{...process.env,PORT:'3011'},stdio:'ignore'});
let browser;
try {
 for(let n=0;n<50;n++){try{if((await fetch('http://127.0.0.1:3011/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,200));}
 browser=await chromium.launch({channel:'chrome',headless:true});
 const context=await browser.newContext({viewport:{width:1440,height:1000}});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:3011/');await page.getByRole('heading',{level:1}).filter({hasText:'Investing starts'}).waitFor();
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:'C:/Users/Youreen/Documents/Codex/2026-11-14/und/outputs/quants-device-home-desktop.png'});
 for(const w of [360,768,1024,1440]){await page.setViewportSize({width:w,height:950});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`overflow ${w}`);}
 await page.getByRole('button',{name:'ETFs',exact:true}).click();await page.getByRole('heading',{name:'One ticker. A broader view.'}).waitFor();await page.getByRole('button',{name:'Malaysia stocks',exact:true}).click();
 await page.getByRole('button',{name:'United States · USD',exact:true}).click();assert.match(await page.locator('.home-fee-rates').innerText(),/0.10/);
 await page.locator('summary').first().click();assert.ok(await page.locator('details').first().getAttribute('open')!==null);
 await page.evaluate(async()=>{for(const img of document.images){img.loading='eager';}await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
 assert.deepEqual(await page.locator('img').evaluateAll(imgs=>imgs.filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src)),[]);
 let axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();console.log('AXE dark',JSON.stringify(axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))));assert.deepEqual(axe.violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>v.id),[]);
 await page.getByRole('button',{name:'Switch to light mode'}).click();await page.screenshot({path:'C:/Users/Youreen/Documents/Codex/2026-11-14/und/outputs/quants-device-home-light.png'});
 axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();console.log('AXE light',JSON.stringify(axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))));assert.deepEqual(axe.violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>v.id),[]);
 await page.setViewportSize({width:360,height:950});await page.screenshot({path:'C:/Users/Youreen/Documents/Codex/2026-11-14/und/outputs/quants-device-home-mobile.png'});
 for(const route of ['/markets/','/pricing/','/learn/','/safety/','/stocks/','/why-us/','/help/','/login/','/register/']) {
 await page.goto('http://127.0.0.1:3011'+route);
 for(const width of [360,768,1440]){await page.setViewportSize({width,height:950});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`overflow ${route} ${width}`);}
 if(['/markets/','/pricing/','/learn/','/safety/'].includes(route)){await page.screenshot({path:'C:/Users/Youreen/Documents/Codex/2026-11-14/und/outputs/quants-device-'+route.replaceAll('/','')+'.png'});const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();assert.deepEqual(audit.violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],route);}
 }
 await page.goto('http://127.0.0.1:3011/');
 const hrefs=await page.locator('main a[href^="/"]').evaluateAll(as=>[...new Set(as.map(a=>a.getAttribute('href').split(/[?#]/)[0]))]);for(const href of hrefs){const res=await page.request.get('http://127.0.0.1:3011'+href);assert.ok(res.ok(),href);}
 assert.deepEqual(errors,[]);console.log('PASS responsive widths, images, product/fee controls, FAQ, both themes, accessibility and internal CTA routes');
} finally{await browser?.close();server.kill();}



