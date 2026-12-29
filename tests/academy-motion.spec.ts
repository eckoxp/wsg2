import {expect,test} from '@playwright/test';
import {createRequire} from 'node:module';
const source=createRequire(import.meta.url)('../content/site.json') as {services:{slug:string}[];news:{slug:string}[]};

test.use({reducedMotion:'no-preference'});
const routes=['','/about','/services','/news','/contact','/privacy',...source.services.map(s=>'/services/'+s.slug),...source.news.map(n=>'/news/'+n.slug)];
for(const locale of ['ar','en']){
 for(const width of [390,800,1440]){
  test(locale+' '+width+'px: all public routes, native scroll, motion and layout',async({page})=>{
    test.setTimeout(120000);
    const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
    await page.setViewportSize({width,height:900});
    for(const suffix of routes){
      const r=await page.goto('/'+locale+suffix,{waitUntil:'domcontentloaded'});
      expect(r?.status(),suffix).toBe(200);
      await expect(page.locator('.academy-site')).toHaveAttribute('data-wsg-motion','ready',{timeout:10000});
      await expect(page.locator('main h1').first()).toBeVisible();
      await expect(page.locator('main .fy-pill, main .academy-hero-pill')).toHaveCount(0);
      expect(await page.locator('html').getAttribute('dir')).toBe(locale==='ar'?'rtl':'ltr');
      await page.evaluate(()=>window.scrollTo({top:document.body.scrollHeight,behavior:'instant'}));
      await expect(page.locator('.academy-footer')).toBeVisible();
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),suffix).toBeLessThanOrEqual(width+1);
    }
    expect(errors).toEqual([]);
  });
 }
}
test('homepage reveal triggers, single-pass entrance and native video',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/ar');
 await expect(page.locator('.academy-site')).toHaveAttribute('data-wsg-motion','ready');
 const card=page.locator('#services .academy-service-card').first();
 await expect(card).not.toHaveAttribute('data-wsg-seen','true');
 await page.evaluate(()=>{const el=document.querySelector('#services .academy-service-card');window.scrollTo({top:el!.getBoundingClientRect().top+scrollY-innerHeight*.74,behavior:'instant'});});
 await expect(card).toHaveAttribute('data-wsg-seen','true');
 await expect.poll(()=>card.evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
 await expect.poll(()=>card.evaluate(el=>['none','0px','0px 0px'].includes(getComputedStyle(el).translate))).toBe(true);
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
 await page.evaluate(()=>{const el=document.querySelector('#services .academy-service-card');window.scrollTo({top:el!.getBoundingClientRect().top+scrollY-innerHeight*.70,behavior:'instant'});});
 await expect(card).toHaveAttribute('data-wsg-seen','true');expect(await card.evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
 const video=page.locator('.academy-hero video');await expect(video).toHaveAttribute('autoplay','');await expect(video).not.toHaveAttribute('controls','');
 expect(await video.evaluate((el:HTMLVideoElement)=>({loop:el.loop,muted:el.muted}))).toEqual({loop:true,muted:true});
});
test('desktop card anchors, equal height, hover, keyboard focus, and links',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/ar');
 await expect(page.locator('#services .academy-service-card')).toHaveCount(3);
 const cards=page.locator('#services .academy-service-card');
 const first=cards.first();
 await expect(first).toHaveAttribute('href','/ar/services/facility-guarding');
 await first.scrollIntoViewIfNeeded();await expect.poll(()=>first.evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
 const dimensions=await cards.evaluateAll(els=>els.map(e=>({height:e.getBoundingClientRect().height,background:getComputedStyle(e).backgroundColor,padding:getComputedStyle(e).paddingTop,radius:getComputedStyle(e).borderRadius})));
 expect(new Set(dimensions.map(d=>Math.round(d.height))).size).toBe(1);
 expect(dimensions.every(d=>d.background==='rgb(250, 248, 243)'&&d.padding==='32px'&&d.radius==='12px')).toBeTruthy();
 await expect(page.locator('#services .academy-read')).toHaveCount(0);
 await expect(page.locator('#services .academy-service-arrow')).toHaveCount(3);
 expect(await cards.evaluateAll(els=>els.every(e=>e.tagName==='A'&&!e.querySelector('a,button')))).toBeTruthy();
 await first.hover();
 await expect.poll(()=>first.evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgb(246, 239, 226)');
 await expect.poll(()=>first.evaluate(el=>getComputedStyle(el).transform)).toBe('matrix(1, 0, 0, 1, 0, -5)');
 await first.focus();await expect(first).toBeFocused();await first.press('Enter');await expect(page).toHaveURL(/\/ar\/services\/facility-guarding$/);
});
test('mobile swipe does not navigate and language/header links work',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/ar');
 const first=page.locator('#services .academy-service-card');
 await expect(first).toHaveCount(1);await first.scrollIntoViewIfNeeded();
 await expect.poll(()=>first.evaluate(el=>getComputedStyle(el).opacity)).toBe('1');
 const box=await first.boundingBox();expect(box).not.toBeNull();const x=box!.x+box!.width*.25,y=box!.y+box!.height*.45;
 await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+90,y,{steps:7});await page.mouse.up();
 await expect(first).toHaveAttribute('href','/ar/services/digital-security');await expect(page).toHaveURL(/\/ar\/?$/);
 await page.locator('.academy-language').click();await expect(page).toHaveURL(/\/en$/);
 const menu=page.locator('.academy-menu');await menu.click();
 await page.locator('.academy-navlinks').getByRole('link',{name:'About us',exact:true}).click();
 await expect(page).toHaveURL(/\/en\/about$/);
 await expect(page.locator('main h1')).toBeVisible();
});
test('reduced motion and JavaScript-disabled content are accessible',async({browser,page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/ar');
 await expect(page.locator('.academy-site')).toHaveAttribute('data-wsg-motion','reduced');
 expect(await page.locator('[data-wsg-seen]').count()).toBe(0);
 await expect(page.locator('#support-services .academy-stat').first()).toBeVisible();
 await page.emulateMedia({reducedMotion:'no-preference'});await expect(page.locator('.academy-site')).toHaveAttribute('data-wsg-motion','ready');
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:1440,height:900}});
 const staticPage=await context.newPage();await staticPage.goto('http://127.0.0.1:3283/en');
 await expect(staticPage.locator('h1')).toBeVisible();await expect(staticPage.locator('#services .academy-service-card')).toHaveCount(3);
 await expect(staticPage.locator('#support-services .academy-stat')).toHaveCount(4);
 await expect(staticPage.locator('.academy-footer')).toBeVisible();await context.close();
});
