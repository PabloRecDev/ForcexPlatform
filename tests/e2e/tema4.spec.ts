import {test,expect} from '@playwright/test';
import {theme4Blocks,theme4Questions} from '../../lib/questions/theme4';

async function noOverflow(page:any){const d=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(d).toBeLessThanOrEqual(1)}

const routes=[
 ['/app/temario/tema-4','4.1'],
 ['/app/temario/tema-4/4-2','4.2'],
 ['/app/temario/tema-4/4-3','4.3'],
 ['/app/temario/tema-4/4-4','4.4'],
 ['/app/temario/tema-4/4-5','4.5'],
 ['/app/temario/tema-4/4-6','4.6'],
 ['/app/temario/tema-4/4-7','4.7'],
 ['/app/temario/tema-4/4-8','4.8'],
 ['/app/temario/tema-4/4-9','4.9'],
 ['/app/temario/tema-4/4-10','4.10'],
 ['/app/temario/tema-4/4-11','4.11'],
 ['/app/temario/tema-4/4-12','4.12'],
 ['/app/temario/tema-4/4-13','4.13'],
 ['/app/temario/tema-4/4-14','4.14'],
] as const;

test.describe('Tema 4 ForceX reader',()=>{
 test('question bank has 86 unique audited-format questions across all fourteen blocks',()=>{
  expect(theme4Questions).toHaveLength(86);
  expect(new Set(theme4Questions.map(q=>q.id)).size).toBe(86);
  expect(theme4Blocks).toHaveLength(14);
  for(const [block] of theme4Blocks){
   const questions=theme4Questions.filter(q=>q.source.bloque===block);
   expect(questions.length,`${block} bank size`).toBeGreaterThanOrEqual(6);
  }
  for(const q of theme4Questions){
   expect(q.source.tema).toBe(4);
   expect(q.options).toHaveLength(4);
   expect(new Set(q.options.map(o=>o.id)).size).toBe(4);
   expect(q.options.some(o=>o.id===q.correctOption)).toBeTruthy();
   expect(q.source.articulo.trim().length).toBeGreaterThan(0);
   expect(q.source.sourceLabel.trim().length).toBeGreaterThan(5);
   expect(q.source.sourceLabel).toMatch(/Constitución Española|LO 3\/1981|LO 1\/1982/i);
   expect(q.explanation.trim().length).toBeGreaterThan(10);
  }
  const electionTiming=theme4Questions.find(q=>q.id==='T4-464');
  expect(electionTiming?.options.find(o=>o.id===electionTiming.correctOption)?.text).toBe('10 días');
  expect(electionTiming?.explanation).toMatch(/veinte días.*Senado/i);
 });

 test('all fourteen blocks render in the shared study system',async({page})=>{
  for(const [route,id] of routes){
   await page.goto(route);
   await expect(page.locator('[data-forcex-study-system="v1"][data-theme-number="4"]')).toBeVisible();
   await expect(page.getByText(id,{exact:true}).first()).toBeVisible();
   await expect(page.getByText('VOCABULARIO QUE PUEDE CAER',{exact:true})).toBeVisible();
   await expect(page.getByText('MATRIZ DE NÚMEROS',{exact:true})).toBeVisible();
   await expect(page.getByText('REPASO DE EXAMEN',{exact:true})).toBeVisible();
   await expect(page.getByText('PREGUNTAS DE COMPROBACIÓN',{exact:true})).toBeVisible();
   await expect(page.getByRole('link',{name:/Ir a tests/}).first()).toHaveAttribute('href','/app/tests?tema=4');
   await noOverflow(page);
  }
 });

 test('critical 2026 constitutional and current-law corrections remain visible',async({page})=>{
  await page.goto('/app/temario/tema-4/4-5');
  await expect(page.getByText(/Ibiza/).first()).toBeVisible();
  await expect(page.getByText(/Formentera/).first()).toBeVisible();
  await page.goto('/app/temario/tema-4/4-3');
  await expect(page.getByText(/personas con discapacidad/).first()).toBeVisible();
  await page.goto('/app/temario/tema-4/4-7');
  await expect(page.getByText(/prioridad absoluta/).first()).toBeVisible();
  await page.goto('/app/temario/tema-4/4-14');
  await expect(page.getByText(/ocho supuestos/i).first()).toBeVisible();
  await expect(page.getByText(/80 años/).first()).toBeVisible();
  await expect(page.getByText(/DEROGADA/).first()).toBeVisible();
  await expect(page.getByText(/4 años/).first()).toBeVisible();
 });

 test('Defensor del Pueblo high-risk figures remain visible',async({page})=>{
  await page.goto('/app/temario/tema-4/4-11');
  await expect(page.getByText(/3\/5 Congreso/).first()).toBeVisible();
  await expect(page.getByText(/20 días/).first()).toBeVisible();
  await expect(page.getByText(/10 días/).first()).toBeVisible();
  await page.goto('/app/temario/tema-4/4-12');
  await expect(page.locator('#comprobacion')).toBeVisible();
  await page.goto('/app/temario/tema-4/4-13');
  await expect(page.getByText(/1 mes/).first()).toBeVisible();
  await expect(page.getByText(/Mecanismo Nacional de Prevención/).first()).toBeVisible();
 });

 test('every checkpoint question has visible answer and normative reference',async({page})=>{
  for(const [route,id] of routes){
   await page.goto(route);
   const drill=page.locator('#comprobacion');
   await drill.scrollIntoViewIfNeeded();
   await expect(drill).toBeVisible();
   const rows=drill.locator('li');
   expect(await rows.count(),`${id} checkpoint count`).toBeGreaterThanOrEqual(4);
   const texts=await rows.allTextContents();
   for(const text of texts) expect(text,`${id} missing normative reference`).toMatch(/Arts?\.|DA|DT|DF|Disposición|Preámbulo|CE|Título/i);
  }
 });

 test('Tema 4 is fully available in the test builder with fourteen blocks',async({page},testInfo)=>{
  await page.goto('/app/tests?tema=4');
  await expect(page.getByRole('heading',{name:/Tema 4 · Derecho Constitucional/})).toBeVisible();
  await expect(page.getByText('86',{exact:true}).first()).toBeVisible();
  await page.getByRole('button',{name:'Elegir bloques'}).click();
  for(const id of ['4.1','4.2','4.3','4.4','4.5','4.6','4.7','4.8','4.9','4.10','4.11','4.12','4.13','4.14']) await expect(page.getByText(id,{exact:true}).first()).toBeVisible();
  await noOverflow(page);
  if(testInfo.project.name==='mobile-chromium') await page.locator('.premiumTestBuilder').screenshot({path:test.info().outputPath('tema4-mobile-test-builder.png')});
 });

 test('Tema 4 test feedback deep-links back to its normative block',async({page})=>{
  await page.goto('/app/tests?tema=4');
  await page.getByRole('button',{name:'Elegir bloques'}).click();
  await page.getByRole('button',{name:/4\.14/}).click();
  await page.getByRole('button',{name:'Crear test'}).click();
  await page.locator('.answer').first().click();
  const link=page.getByRole('link',{name:/Ir exactamente al punto del temario/});
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href',/\/app\/temario\/tema-4\/4-14#/);
 });

 test('block navigation reaches the final block',async({page})=>{
  await page.goto('/app/temario/tema-4');
  await page.getByRole('link',{name:/4\.14/}).first().click();
  await expect(page).toHaveURL(/\/app\/temario\/tema-4\/4-14/);
  await expect(page.getByText('4.14',{exact:true}).first()).toBeVisible();
 });

 test('mobile checkpoints remain inside viewport in all fourteen blocks',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='mobile-chromium','Mobile-only layout assertion');
  for(const [route,id] of routes){
   await page.goto(route);
   await noOverflow(page);
   const drill=page.locator('#comprobacion');
   await drill.scrollIntoViewIfNeeded();
   const rect=await drill.boundingBox();
   const vw=await page.evaluate(()=>document.documentElement.clientWidth);
   expect(rect,`${id} checkpoint`).not.toBeNull();
   expect(rect?.x??-2).toBeGreaterThanOrEqual(-1);
   expect((rect?.x??9999)+(rect?.width??9999)).toBeLessThanOrEqual(vw+1);
   await drill.screenshot({path:test.info().outputPath(`tema4-mobile-checkpoint-${id.replace('.','-')}.png`)});
  }
 });
});
