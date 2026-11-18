import {test,expect} from '@playwright/test';
import {tema5Content} from '../../lib/tema5';
import {tema5Checkpoints} from '../../lib/tema5/questions';

async function noOverflow(page:any){const d=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(d).toBeLessThanOrEqual(1)}

const routes=Array.from({length:14},(_,i)=>[i===0?'/app/temario/tema-5':`/app/temario/tema-5/5-${i+1}`,`5.${i+1}`]);

test.describe('Tema 5 ForceX reader',()=>{
 test('published Tema 5 blocks render in the shared study system',async({page})=>{
  for(const [route,id] of routes){
   await page.goto(route);
   await expect(page.locator('[data-forcex-study-system="v1"][data-theme-number="5"]')).toBeVisible();
   await expect(page.getByText(id,{exact:true}).first()).toBeVisible();
   await expect(page.getByText('VOCABULARIO QUE PUEDE CAER',{exact:true})).toBeVisible();
   await expect(page.getByText('MATRIZ DE NÚMEROS',{exact:true})).toBeVisible();
   await expect(page.getByText('REPASO DE EXAMEN',{exact:true})).toBeVisible();
   await expect(page.getByText('PREGUNTAS DE COMPROBACIÓN',{exact:true})).toBeVisible();
   await noOverflow(page);
   for(const kind of ['actor','number','trap','term']) expect(await page.locator('.fxArticle .fxStudyHighlight.'+kind).count(),id+' '+kind).toBeGreaterThan(0);
   await page.locator('.fxArticle').first().screenshot({path:test.info().outputPath('tema5-article-'+id.replace('.','-')+'.png')});
  }
 });

 test('5.1 high-risk TUE rules remain visible',async({page})=>{
  await page.goto('/app/temario/tema-5');
  await expect(page.getByText(/mismo valor jurídico/).first()).toBeVisible();
  await expect(page.getByText(/cuatro quintos/).first()).toBeVisible();
  await expect(page.getByText(/unanimidad/).first()).toBeVisible();
  await expect(page.getByText(/un millón/).first()).toBeVisible();
  await expect(page.getByText(/se añade a la ciudadanía nacional/).first()).toBeVisible();
 });

 test('5.2 institutional figures remain visible',async({page})=>{
  await page.goto('/app/temario/tema-5/5-2');
  await expect(page.getByText(/750 \+ Presidente/).first()).toBeVisible();
  await expect(page.getByText(/2,5 años/).first()).toBeVisible();
  await expect(page.getByText(/55 %.*65 %/).first()).toBeVisible();
  await expect(page.getByText(/minoría de bloqueo/).first()).toBeVisible();
  await expect(page.getByText(/mínimo nueve Estados/i).first()).toBeVisible();
  await expect(page.getByText(/Consejo Europeo ≠ Consejo/).first()).toBeVisible();
 });

 test('5.3 PESC decision rules remain visible',async({page})=>{
  await page.goto('/app/temario/tema-5/5-3');
  await expect(page.getByText(/NO actos legislativos/i).first()).toBeVisible();
  await expect(page.getByText(/48 horas/).first()).toBeVisible();
  await expect(page.getByText(/1\/3 Estados \+ 1\/3 población/).first()).toBeVisible();
  await expect(page.getByText(/2 veces\/año/).first()).toBeVisible();
  await expect(page.getByText(/Comité Político y de Seguridad/).first()).toBeVisible();
 });

 test('5.4 PCSD high-risk rules remain visible',async({page})=>{
  await page.goto('/app/temario/tema-5/5-4');
  await expect(page.getByText(/defensa común/).first()).toBeVisible();
  await expect(page.getByText(/3 meses/).first()).toBeVisible();
  await expect(page.getByText(/Agencia Europea de Defensa/).first()).toBeVisible();
  await expect(page.getByText(/agresión armada/).first()).toBeVisible();
  await expect(page.getByText(/cooperación estructurada permanente/i).first()).toBeVisible();
 });

 test('5.5 revision accession and withdrawal figures remain visible',async({page})=>{
  await page.goto('/app/temario/tema-5/5-5');
  await expect(page.getByText(/2 años \+ 4\/5/).first()).toBeVisible();
  await expect(page.getByText(/6 meses/).first()).toBeVisible();
  await expect(page.getByText(/Tiempo ilimitado/).first()).toBeVisible();
  await expect(page.getByText(/Gobierno de la República Italiana/).first()).toBeVisible();
  await expect(page.getByText(/literalidad 2016 ≠ membresía actual/).first()).toBeVisible();
 });

 test('every published Tema 5 checkpoint has answer and normative reference',async({page})=>{
  for(const [route,id] of routes){
   await page.goto(route);
   const drill=page.locator('#comprobacion');
   await drill.scrollIntoViewIfNeeded();
   const rows=drill.locator('li');
   expect(await rows.count(),`${id} checkpoint count`).toBeGreaterThanOrEqual(8);
   const texts=await rows.allTextContents();
   for(const text of texts) expect(text,`${id} missing reference`).toMatch(/Arts?\.\s*\d+/i);
  }
 });

 test('Tema 5 navigation reaches all 14 blocks',async({page})=>{
  await page.goto('/app/temario/tema-5');
  for(const id of Array.from({length:13},(_,i)=>`5.${i+2}`)){
   await page.getByRole('link',{name:/Bloque siguiente/}).click();
   await expect(page.getByText(id,{exact:true}).first()).toBeVisible();
  }
  await expect(page).toHaveURL(/\/app\/temario\/tema-5\/5-14/);
 });

 test('mobile checkpoints remain inside viewport',async({page},testInfo)=>{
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
   await drill.screenshot({path:test.info().outputPath(`tema5-mobile-checkpoint-${id.replace('.','-')}.png`)});
  }
 });
});


test('Tema 5 checkpoints hide correction until checked and support retry',async({page})=>{
 for(const [id,questions] of Object.entries(tema5Checkpoints)){
  await page.goto(id==='5.1'?'/app/temario/tema-5':`/app/temario/tema-5/${id.replace('.','-')}`);
  const row=page.locator('#comprobacion li').first();
  await expect(row.getByRole('radio')).toHaveCount(4);
  await expect(row.getByRole('status')).toHaveCount(0);
  await expect(row.getByRole('button',{name:'Comprobar respuesta'})).toBeDisabled();
  await row.getByRole('radio').nth(questions[0].correctIndex!).check();
  await row.getByRole('button',{name:'Comprobar respuesta'}).click();
  await expect(row.getByRole('status')).toContainText('Correcto');
  await row.getByRole('button',{name:'Reintentar'}).click();
  await expect(row.getByRole('status')).toHaveCount(0);
  await row.getByRole('radio').nth((questions[0].correctIndex!+1)%4).check();
  await row.getByRole('button',{name:'Comprobar respuesta'}).click();
  await expect(row.getByRole('status')).toContainText('Repasa esta regla');
  expect(await row.locator('label span').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(14);
 }
});
test('Tema 5 bank filters all 14 blocks and links correction to actual article',async({page})=>{
 await page.goto('/app/tests?tema=5');
 await expect(page.getByRole('heading',{name:'Tema 5 · Derecho de la Unión Europea'})).toBeVisible();
 await page.getByRole('button',{name:'Elegir bloques',exact:true}).click();
 await expect(page.locator('.blockChoice')).toHaveCount(14);
 await page.locator('.blockChoice').last().click();
 await page.getByRole('button',{name:'Crear test',exact:true}).click();
 await page.locator('.answer').first().click();
 const href=await page.locator('a[href*="/app/temario/tema-5/"]').first().getAttribute('href');
 expect(href).toMatch(/5-14#tfue-art-\d+/);
 await page.goto(href!);
 const anchor=href!.split('#')[1];
 await expect(page.locator('#'+anchor)).toBeVisible();
});

test('Tema 5 canonical coverage includes every programme article without duplicates',async()=>{
 const spans=[[1,12],[13,20],[21,41],[42,46],[47,55],[1,17],[18,37],[45,66],[67,89],[[191,193],[196,196],[198,204]],[[208,214],[222,222]],[223,281],[[288,292],[300,307]],[335,358]];
 const ids:string[]=[];
 for(let i=0;i<14;i++){
  const block=tema5Content[`5.${i+1}`];
  const span=spans[i];const pairs=typeof span[0]==='number'?[span as number[]]:span as number[][];
  const expected=pairs.flatMap(([first,last])=>Array.from({length:last-first+1},(_,n)=>(i<5?'tue':'tfue')+'-art-'+(first+n)));
  expect(block.articles.map(a=>a.id)).toEqual(expected);
  for(const article of block.articles){expect(article.paragraphs?.length).toBeGreaterThan(0);expect(article.sourceHref).toMatch(/^https:\/\/www.boe.es\//);ids.push(article.id);}
  const mcqs=block.questions.filter(q=>q.options);
  expect(mcqs.length).toBeGreaterThanOrEqual(4);
  for(const q of mcqs){expect(q.options).toHaveLength(4);expect(new Set(q.options).size).toBe(4);expect(q.options![q.correctIndex!]).toBe(q.a);expect(q.explanation).toBeTruthy();}
 }
 expect(ids).toHaveLength(252);expect(new Set(ids).size).toBe(252);
});
