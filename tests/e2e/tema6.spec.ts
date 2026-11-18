import {test,expect} from '@playwright/test';
import {tema6Content,tema6Ordered} from '../../lib/tema6';
import {theme6Questions} from '../../lib/questions/theme6';

async function noOverflow(page:any){
 const delta=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 expect(delta).toBeLessThanOrEqual(1);
}

const routes=Array.from({length:12},(_,i)=>[i===0?'/app/temario/tema-6':`/app/temario/tema-6/6-${i+1}`,`6.${i+1}`] as const);

test.describe('Tema 6 ForceX reader',()=>{
 test('all 12 institutions render with the four official dimensions',async({page})=>{
  for(const [route,id] of routes){
   await page.goto(route);
   await expect(page.locator('[data-forcex-study-system="v1"][data-theme-number="6"]')).toBeVisible();
   for(const label of ['EVOLUCIÓN HISTÓRICA','ÁMBITO GEOGRÁFICO','ESTRUCTURA','FUNCIONES']) await expect(page.locator('.fxArticleLabel').filter({hasText:label}).first()).toBeVisible();
   await expect(page.getByText('VOCABULARIO QUE PUEDE CAER',{exact:true})).toBeVisible();
   await expect(page.getByText('MATRIZ DE NÚMEROS',{exact:true})).toBeVisible();
   await expect(page.getByText('REPASO DE EXAMEN',{exact:true})).toBeVisible();
   await expect(page.getByText('PREGUNTAS DE COMPROBACIÓN',{exact:true})).toBeVisible();
   await noOverflow(page);
   for(const kind of ['actor','number','trap','term']) expect(await page.locator('.fxStudyHighlight.'+kind).count(),`${id} ${kind}`).toBeGreaterThan(0);
  }
 });

 test('high-risk current figures remain visible',async({page})=>{
  await page.goto('/app/temario/tema-6');
  await expect(page.getByText(/193 Estados miembros/).first()).toBeVisible();
  await page.goto('/app/temario/tema-6/6-2');
  await expect(page.getByText(/46 Estados miembros/).first()).toBeVisible();
  await expect(page.getByText(/4 meses/).first()).toBeVisible();
  await page.goto('/app/temario/tema-6/6-3');
  await expect(page.getByText(/21.*zona euro|zona euro.*21/i).first()).toBeVisible();
  await expect(page.getByText(/55 %.*65 %|55.*65/i).first()).toBeVisible();
  await page.goto('/app/temario/tema-6/6-4');
  await expect(page.getByText(/32 países|32 aliados/).first()).toBeVisible();
  await page.goto('/app/temario/tema-6/6-5');
  await expect(page.getByText(/196 países miembros/).first()).toBeVisible();
  await expect(page.getByText(/13.*Comité Ejecutivo|Comité Ejecutivo.*13/i).first()).toBeVisible();
  await page.goto('/app/temario/tema-6/6-8');
  await expect(page.getByText(/10\.000/).first()).toBeVisible();
  await page.goto('/app/temario/tema-6/6-10');
  await expect(page.getByText(/193 Estados miembros/).first()).toBeVisible();
  await page.goto('/app/temario/tema-6/6-11');
  await expect(page.getByText(/191 países miembros/).first()).toBeVisible();
  await expect(page.getByText(/25 Directores Ejecutivos/).first()).toBeVisible();
  await page.goto('/app/temario/tema-6/6-12');
  await expect(page.getByText(/194 Estados miembros/).first()).toBeVisible();
  await expect(page.getByText(/34 miembros/).first()).toBeVisible();
 });

 test('navigation reaches 6.12',async({page})=>{
  await page.goto('/app/temario/tema-6');
  for(let i=2;i<=12;i++){
   await page.getByRole('link',{name:/Bloque siguiente/}).click();
   await expect(page.getByText(`6.${i}`,{exact:true}).first()).toBeVisible();
  }
  await expect(page).toHaveURL(/\/app\/temario\/tema-6\/6-12/);
 });

 test('mobile checkpoints remain inside viewport',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='mobile-chromium','Mobile-only layout assertion');
  for(const [route,id] of [routes[0],routes[4],routes[7],routes[11]]){
   await page.goto(route);
   await noOverflow(page);
   const drill=page.locator('#comprobacion');
   await drill.scrollIntoViewIfNeeded();
   const rect=await drill.boundingBox();
   const vw=await page.evaluate(()=>document.documentElement.clientWidth);
   expect(rect).not.toBeNull();
   expect(rect!.x).toBeGreaterThanOrEqual(-1);
   expect(rect!.x+rect!.width).toBeLessThanOrEqual(vw+1);
   await drill.screenshot({path:test.info().outputPath(`tema6-mobile-checkpoint-${id.replace('.','-')}.png`)});
  }
 });
});

test('Tema 6 canonical content covers 12 institutions and 96 valid MCQs',async()=>{
 expect(tema6Ordered).toHaveLength(12);
 expect(Object.keys(tema6Content)).toHaveLength(12);
 expect(theme6Questions).toHaveLength(96);
 for(const block of tema6Ordered){
  expect(block.articles).toHaveLength(4);
  expect(block.questions).toHaveLength(8);
  expect(block.nav.map(x=>x.label)).toEqual(['Evolución histórica','Ámbito geográfico','Estructura','Funciones']);
  expect(block.vocabulary.length).toBeGreaterThanOrEqual(6);
  expect(block.numbers.length).toBeGreaterThanOrEqual(6);
  expect(block.review.length).toBeGreaterThanOrEqual(8);
  for(const question of block.questions){
   expect(question.options).toHaveLength(4);
   expect(new Set(question.options).size).toBe(4);
   expect(question.options![question.correctIndex!]).toBe(question.a);
   expect(question.explanation).toBeTruthy();
   expect(question.ref).toBeTruthy();
  }
 }
});

test('Tema 6 bank exposes 12 blocks and links correction to exact section',async({page})=>{
 await page.goto('/app/tests?tema=6');
 await expect(page.getByRole('heading',{name:'Tema 6 · Instituciones Internacionales'})).toBeVisible();
 await expect(page.locator('.bankCounter')).toContainText('96');
 await page.getByRole('button',{name:'Elegir bloques',exact:true}).click();
 await expect(page.locator('.blockChoice')).toHaveCount(12);
 await page.locator('.blockChoice').last().click();
 await page.getByRole('button',{name:'Crear test',exact:true}).click();
 await page.locator('.answer').first().click();
 const href=await page.locator('.theoryLink').getAttribute('href');
 expect(href).toMatch(/\/app\/temario\/tema-6\/6-12#6-12-(historia|ambito|estructura|funciones)/);
 await page.goto(href!);
 const anchor=href!.split('#')[1];
 await expect(page.locator(`[id="${anchor}"]`)).toBeVisible();
});
