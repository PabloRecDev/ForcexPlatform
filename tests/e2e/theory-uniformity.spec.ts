import {test,expect} from '@playwright/test';

type Snapshot={paper:string[];article:string[];callout:string[];highlight:string[];legend:number};
const tema1Routes=['/app/temario/tema-1','/app/temario/tema-1/1-2','/app/temario/tema-1/1-3','/app/temario/tema-1/1-4','/app/temario/tema-1/1-5','/app/temario/tema-1/1-6','/app/temario/tema-1/1-7','/app/temario/tema-1/1-8','/app/temario/tema-1/1-9','/app/temario/tema-1/1-10','/app/temario/tema-1/1-11','/app/temario/tema-1/1-12','/app/temario/tema-1/1-13'];
const tema4Routes=['/app/temario/tema-4','/app/temario/tema-4/4-2','/app/temario/tema-4/4-3','/app/temario/tema-4/4-4','/app/temario/tema-4/4-5','/app/temario/tema-4/4-6','/app/temario/tema-4/4-7','/app/temario/tema-4/4-8','/app/temario/tema-4/4-9','/app/temario/tema-4/4-10','/app/temario/tema-4/4-11','/app/temario/tema-4/4-12','/app/temario/tema-4/4-13','/app/temario/tema-4/4-14'];
const tema5Routes=Array.from({length:14},(_,i)=>i===0?'/app/temario/tema-5':`/app/temario/tema-5/5-${i+1}`);
const tema6Routes=Array.from({length:12},(_,i)=>i===0?'/app/temario/tema-6':`/app/temario/tema-6/6-${i+1}`);
const tema7Routes=Array.from({length:25},(_,i)=>i===0?'/app/temario/tema-7':`/app/temario/tema-7/7-${i+1}`);
const strictMobileRoutes=['/app/temario/tema-2','/app/temario/tema-3','/app/temario/tema-3/3-2','/app/temario/tema-3/3-3','/app/temario/tema-3/3-4','/app/temario/tema-3/3-5','/app/temario/tema-3/3-6','/app/temario/tema-3/3-7','/app/temario/tema-3/3-8',...tema4Routes,...tema5Routes,...tema6Routes,...tema7Routes];
const containmentSelector='.microRule,.summaryGrid,.summaryGrid>div,.examMatrix,.examMatrixGrid,.examMatrixGrid>div,.examDrill,.fxCallout,.tableWrap,.readerSummary,.fxSixGrid,.fxSixGrid>div';

async function snapshot(page:any,route:string):Promise<Snapshot>{
 await page.goto(route);await expect(page.locator('[data-forcex-study-system="v1"]')).toBeVisible();await expect.poll(async()=>page.locator('.fxStudyHighlight,mark.actor,mark.number,mark.trap,mark.term').count()).toBeGreaterThan(3);
 const paper=await page.locator('.readerPaper').first().evaluate((el:any)=>{const s=getComputedStyle(el);return[s.borderRadius,s.borderTopWidth,s.paddingTop,s.backgroundColor]});
 const article=await page.locator('.fxArticle').first().evaluate((el:any)=>{const s=getComputedStyle(el);return[s.borderRadius,s.borderTopWidth,s.paddingTop,s.backgroundColor]});
 const callout=await page.locator('.fxCallout').first().evaluate((el:any)=>{const s=getComputedStyle(el);return[s.borderRadius,s.borderTopWidth,s.borderLeftWidth,s.paddingTop]});
 const mark=page.locator('.fxArticle .fxStudyHighlight.actor,.fxArticle mark.actor').first();await expect(mark).toBeVisible();const highlight=await mark.evaluate((el:any)=>{const s=getComputedStyle(el);return[s.backgroundImage,s.fontWeight,s.paddingLeft]});
 const legend=await page.getByLabel('Código visual ForceX').locator('> div').count();return{paper,article,callout,highlight,legend};
}
async function noOverflow(page:any){const d=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(d).toBeLessThanOrEqual(1)}
async function strictContainment(page:any,route:string){
 const failures=await page.locator(containmentSelector).evaluateAll((els:any[])=>{const vw=document.documentElement.clientWidth;return els.map((el:any)=>{const r=el.getBoundingClientRect();return{cls:el.className,left:r.left,right:r.right,width:r.width,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth}}).filter((x:any)=>x.left<-1||x.right>vw+1||x.width>vw+1)});
 expect(failures,`${route} contiene cuadros que salen del viewport: ${JSON.stringify(failures.slice(0,5))}`).toEqual([]);
}

test.describe('ForceX theory design system',()=>{
 test('Tema 1 through Tema 7 share one visual contract',async({page})=>{
  const t1=await snapshot(page,'/app/temario/tema-1/1-2');const t2=await snapshot(page,'/app/temario/tema-2');const t3=await snapshot(page,'/app/temario/tema-3/3-7');const t4=await snapshot(page,'/app/temario/tema-4/4-14');const t5=await snapshot(page,'/app/temario/tema-5');const t6=await snapshot(page,'/app/temario/tema-6');
  const t7=await snapshot(page,'/app/temario/tema-7/7-24');
  for(const t of [t2,t3,t4,t5,t6,t7]){expect(t.paper).toEqual(t1.paper);expect(t.article).toEqual(t1.article);expect(t.callout).toEqual(t1.callout);expect(t.highlight).toEqual(t1.highlight);expect(t.legend).toBe(4);}expect(t1.legend).toBe(4);
 });

 test('every Tema 1 block obeys the shared frame and article geometry',async({page},testInfo)=>{
  test.skip(testInfo.project.name==='mobile-chromium','Full Tema 1 sweep runs on desktop; mobile is covered separately');let baseline:string[]|null=null;
  for(const route of tema1Routes){await page.goto(route);await expect(page.locator('[data-forcex-study-system="v1"][data-theme-number="1"]')).toBeVisible();await expect(page.getByLabel('Código visual ForceX')).toBeVisible();await expect(page.locator('.readerPaper')).toBeVisible();await expect(page.locator('.readerNav')).toBeVisible();await expect(page.locator('.fxArticle').first()).toBeVisible();expect(await page.locator('.readerHeader .colorCode:visible').count()).toBe(0);await expect.poll(async()=>page.locator('.fxStudyHighlight,mark.actor,mark.number,mark.trap,mark.term').count()).toBeGreaterThan(2);await noOverflow(page);const article=await page.locator('.fxArticle').first().evaluate((el:any)=>{const s=getComputedStyle(el);return[s.borderRadius,s.borderTopWidth,s.paddingTop,s.backgroundColor]});if(!baseline)baseline=article;else expect(article,route).toEqual(baseline);}
 });

 test('Tema 4 blocks obey the shared ForceX frame',async({page},testInfo)=>{
  test.skip(testInfo.project.name==='mobile-chromium','Desktop structural sweep; mobile has strict containment sweep');
  for(const route of tema4Routes){await page.goto(route);await expect(page.locator('[data-forcex-study-system="v1"][data-theme-number="4"]')).toBeVisible();await expect(page.getByLabel('Código visual ForceX')).toBeVisible();await expect(page.locator('.readerPaper')).toBeVisible();await expect(page.locator('.readerNav')).toBeVisible();await expect(page.locator('.fxArticle').first()).toBeVisible();expect(await page.locator('.readerHeader .colorCode:visible').count()).toBe(0);await expect.poll(async()=>page.locator('.fxStudyHighlight,mark.actor,mark.number,mark.trap,mark.term').count()).toBeGreaterThan(3);await noOverflow(page);}
 });

 test('all six themes use identical shared frame and no duplicate per-theme legend',async({page})=>{
  for(const [route,theme] of [['/app/temario/tema-1/1-2','1'],['/app/temario/tema-2','2'],['/app/temario/tema-3/3-7','3'],['/app/temario/tema-4/4-14','4'],['/app/temario/tema-5','5'],['/app/temario/tema-6','6']] as const){await page.goto(route);await expect(page.locator(`[data-forcex-study-system="v1"][data-theme-number="${theme}"]`)).toBeVisible();await expect(page.getByLabel('Código visual ForceX')).toBeVisible();expect(await page.locator('.readerHeader .colorCode:visible').count()).toBe(0);await noOverflow(page);}
 });

 test('Tema 2 block index follows exact anchor navigation without changing design system',async({page})=>{
  await page.goto('/app/temario/tema-2');await page.locator('a[href="/app/temario/tema-2#s05"]').first().click();await expect(page).toHaveURL(/tema-2#s05$/);await expect(page.locator('[data-forcex-study-system="v1"]')).toBeVisible();await expect(page.locator('#s05')).toBeVisible();await noOverflow(page);
 });

 test('representative pages keep unified alignment on mobile',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='mobile-chromium','Mobile-only comparison');const widths:number[]=[];for(const route of ['/app/temario/tema-1/1-2','/app/temario/tema-2','/app/temario/tema-3/3-7','/app/temario/tema-4/4-14','/app/temario/tema-5','/app/temario/tema-6']){await page.goto(route);const paper=page.locator('.readerPaper').first();await expect(paper).toBeVisible();const box=await paper.boundingBox();widths.push(Math.round(box?.width||0));await noOverflow(page);}expect(Math.max(...widths)-Math.min(...widths)).toBeLessThanOrEqual(2);
 });

 test('Tema 2 through Tema 7 keep every study card inside the mobile viewport',async({page},testInfo)=>{
  test.setTimeout(60_000);
  test.skip(testInfo.project.name!=='mobile-chromium','Strict mobile-only containment sweep');
  for(const route of strictMobileRoutes){await page.goto(route);await expect(page.locator('.readerPaper')).toBeVisible();await noOverflow(page);await strictContainment(page,route);}
 });
});
