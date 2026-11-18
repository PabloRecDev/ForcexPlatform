import {test,expect} from '@playwright/test';
import {tema7Content,tema7Ordered} from '../../lib/tema7';
import {theme7Questions,theme7Blocks} from '../../lib/questions/theme7';
import {civilSourceMetadata} from '../../lib/tema7/legal-text';

test('Civil 282–286: articles and original checkpoints are integrated',()=>{
 const block=tema7Content['7.21'];
 expect(block.range).toBe('Artículos 282 a 286');
 expect(block.articles.map(a=>a.id)).toEqual([282,283,284,285,286].map(n=>'cc-art-'+n));
 expect(block.questions).toHaveLength(18);
 expect(new Set(block.questions.map(q=>q.q)).size).toBe(18);
 for(const q of block.questions){
  expect(q.options).toHaveLength(4);
  expect(new Set(q.options).size).toBe(4);
  expect(q.options![q.correctIndex!]).toBe(q.a);
  expect(q.explanation).toBeTruthy();
  expect(q.ref).toBeTruthy();
 }
 const index=tema7Ordered.findIndex(b=>b.id==='7.21');
 expect(tema7Ordered[index-1].next).toBe('/app/temario/tema-7/7-21');
 expect(block.previous).toBe('/app/temario/tema-7/7-20');
});

test('Civil reader: navigation, highlighting and answer feedback',async({page})=>{
 await page.goto('/app/temario/tema-7/7-20');
 await page.getByRole('link',{name:/Bloque siguiente/}).click();
 await expect(page).toHaveURL(/\/tema-7\/7-21$/);
 await expect(page.locator('.readerPaper h1')).toContainText('Ejercicio de la curatela');
 for(const n of [282,283,284,285,286]) await expect(page.locator('#cc-art-'+n)).toBeVisible();
 for(const kind of ['actor','number','trap','term']){
  expect(await page.locator('.fxArticle .articlePoint .fxStudyHighlight.'+kind).count()).toBeGreaterThan(0);
 }
 await expect(page.getByRole('link',{name:'Ir a tests',exact:true}).first()).toHaveAttribute('href','/app/tests?tema=7');
 const question=page.locator('#comprobacion fieldset').first();
 await question.getByRole('radio').nth(2).check();
 await page.getByRole('button',{name:'Comprobar respuesta',exact:true}).first().click();
 await expect(page.getByRole('status').first()).toContainText('Correcto');
 await page.getByRole('button',{name:'Reintentar',exact:true}).first().click();
 await expect(question.getByRole('radio').nth(2)).not.toBeChecked();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
 await page.locator('#cc-art-285').screenshot({path:test.info().outputPath('tema7-inventario.png')});
});

test('Civil closing blocks preserve legal cases, repeals and the shared bank',()=>{
 expect(tema7Ordered).toHaveLength(25);
 expect(tema7Content['7.23'].next).toBe('/app/temario/tema-7/7-24');
 expect(tema7Content['7.24'].articles[0].points).toHaveLength(5);
 expect(tema7Content['7.24'].next).toBe('/app/temario/tema-7/7-25');
 expect(tema7Content['7.25'].next).toBe('/app/temario/tema-7/repaso');
 expect(tema7Content['7.20'].articles.find(a=>a.id==='cc-art-281')?.paragraphs?.join(' ')).toContain('No concurrirá causa de excusa');
 expect(tema7Content['7.25'].articles.map(a=>a.id)).toEqual(['cc-art-299','cc-art-299-bis','cc-art-300','cc-art-301','cc-art-325']);
 expect(theme7Blocks).toHaveLength(25);
 expect(theme7Questions.length).toBe(tema7Ordered.reduce((n,b)=>n+b.questions.length,0));
 expect(theme7Questions.length).toBeGreaterThanOrEqual(180);
 expect(new Set(theme7Questions.map(q=>q.id)).size).toBe(theme7Questions.length);
 for(const q of theme7Questions){
  expect(q.options).toHaveLength(4);
  expect(new Set(q.options.map(o=>o.text)).size).toBe(4);
  const original=tema7Content[q.source.bloque].questions[Number(q.id.split('-').at(-1))-1];
  expect(q.options.find(o=>o.id===q.correctOption)?.text).toBe(original.a);
  expect(q.explanation).toBeTruthy();
  expect(q.source.articulo).toBeTruthy();
  expect(tema7Content[q.source.bloque].articles.some(a=>a.id===q.source.apartado||a.legalText?.some(u=>u.id===q.source.apartado)),q.id).toBe(true);
 }
});

test('Civil final navigation, checkpoints and repeals work on desktop and mobile',async({page})=>{
 await page.goto('/app/temario/tema-7/7-23');
 await page.getByRole('link',{name:/Bloque siguiente/}).click();
 await expect(page).toHaveURL(/\/7-24$/);
 await page.locator('#cc-art-295 .fxStudyExplanation > summary').click();
 await expect(page.locator('#cc-art-295 .forcexArticleList > li')).toHaveCount(5);
 await expect(page.locator('#cc-art-298')).toContainText('deberá rendir cuentas');
 const first=page.locator('#comprobacion fieldset').first();
 await first.getByRole('radio').nth(2).check();
 await page.getByRole('button',{name:'Comprobar respuesta',exact:true}).first().click();
 await expect(page.getByRole('status').first()).toContainText('Correcto');
 await page.getByRole('button',{name:'Reintentar',exact:true}).first().click();
 await expect(first.getByRole('radio').nth(2)).not.toBeChecked();
 await page.locator('#cc-art-295').screenshot({path:test.info().outputPath('tema7-defensor.png')});
 await page.getByRole('link',{name:/Bloque siguiente/}).click();
 await expect(page).toHaveURL(/\/7-25$/);
 await expect(page.locator('#cc-art-299-bis')).toContainText('derogado');
 await expect(page.locator('#cc-art-300')).toContainText('Registro Civil');
 await expect(page.locator('#cc-art-301')).toContainText('derogados');
 await expect(page.locator('#cc-art-325')).toContainText('derogados');
 await expect(page.getByRole('link',{name:/Bloque siguiente/})).toHaveAttribute('href','/app/temario/tema-7/repaso');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
});

test('Civil test generator selects the final block and returns to a real legal anchor',async({page})=>{
 await page.goto('/app/tests?tema=7');
 await expect(page.getByRole('button',{name:'Tema 7',exact:true})).toHaveClass(/active/);
 await expect(page.locator('.bankCounter strong')).toHaveText(String(theme7Questions.length));
 await page.getByRole('button',{name:'Elegir bloques',exact:true}).click();
 await expect(page.locator('.blockChoice')).toHaveCount(25);
 await page.locator('.blockChoice').filter({has:page.getByText('7.25',{exact:true})}).click();
 await page.getByRole('button',{name:'Crear test',exact:true}).click();
 await expect(page.getByText(/Pregunta 1/)).toBeVisible();
 await page.locator('.answer').first().click();
 await expect(page.getByText('RETROALIMENTACIÓN')).toBeVisible();
 const link=page.getByRole('link',{name:/Ir exactamente al punto del temario/});
 expect(await link.getAttribute('href')).toMatch(/^\/app\/temario\/tema-7\/7-25#cc-art-/);
 await link.click();
 await expect(page).toHaveURL(/\/tema-7\/7-25#cc-art-/);
 const hash=new URL(page.url()).hash;
 await expect(page.locator(hash)).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
});

test('Civil authorization: nine cases and exceptions are preserved',()=>{
 const block=tema7Content['7.22'];
 expect(block.articles[0].points).toHaveLength(9);
 expect(block.questions).toHaveLength(20);
 for(const q of block.questions){
  expect(new Set(q.options).size).toBe(4);
  expect(q.options![q.correctIndex!]).toBe(q.a);
  expect(q.explanation).toBeTruthy();
 }
 expect(tema7Content['7.21'].next).toBe('/app/temario/tema-7/7-22');
});

test('Civil areas reduce the visible index and retain navigation',async({page})=>{
 await page.goto('/app/temario/tema-7/7-21');
 const index=page.locator('[aria-label="Áreas de estudio de Derecho Civil"]');
 await expect(index.locator('details')).toHaveCount(8);
 const open=index.locator('details[open]');
 await expect(open).toHaveCount(1);
 await expect(open.locator('summary')).toContainText('Apoyos');
 const first=index.locator('details').first();
 await first.locator('summary').click();
 await expect(first.locator('a').first()).toBeVisible();
 await page.getByRole('link',{name:/Bloque siguiente/}).click();
 await expect(page).toHaveURL(/\/tema-7\/7-22$/);
 await expect(page.locator('#cc-art-287 .forcexArticleList > li')).toHaveCount(9);
 await expect(page.locator('#cc-art-289')).toContainText('aprobación judicial');
 for(const kind of ['actor','number','trap','term']) expect(await page.locator('.fxArticle .fxStudyHighlight.'+kind).count()).toBeGreaterThan(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
 await page.locator('[data-forcex-study-system="v1"]').screenshot({path:test.info().outputPath('tema7-areas-authorization.png')});
});

test('Civil source represents every article position explicitly and distinguishes its verification date',()=>{
 const units=tema7Ordered.flatMap(b=>b.articles.flatMap(a=>a.legalText||[]));
 const expected=[...Array.from({length:332},(_,i)=>'cc-art-'+(i+1)),...['94-bis','172-bis','172-ter','173-bis','176-bis','299-bis'].map(n=>'cc-art-'+n)];
 expect(units.map(u=>u.id).sort()).toEqual(expected.sort());
 for(const unit of units){
  expect(unit.paragraphs.length,unit.id).toBeGreaterThan(0);
  expect(unit.paragraphs.join(' ')).not.toMatch(/�|NORMATIVA PARA INGRESO|§ 16|\$\{|– \d+ –/);
 }
 expect(units.find(u=>u.id==='cc-art-177')?.paragraphs).toHaveLength(13);
 expect(units.find(u=>u.id==='cc-art-156')?.paragraphs.join(' ')).toContain('terceros de buena fe');
 expect(units.find(u=>u.id==='cc-art-281')?.paragraphs.join(' ')).toContain('No concurrirá causa de excusa');
 for(const n of [127,128,129,130,135,299,...Array.from({length:32},(_,i)=>301+i)]){
  const id=n===299?'cc-art-299-bis':'cc-art-'+n;
  expect(units.find(u=>u.id===id)?.paragraphs).toEqual(['(Derogado)']);
 }
 expect(civilSourceMetadata.compilationEdition).toBe('2026-05-20');
 expect(civilSourceMetadata.currentConsolidationVerified).toBe(false);
});

test('Civil grouped articles expose exact anchors and preserve the original explanation',async({page})=>{
 await page.goto('/app/temario/tema-7/7-11#cc-art-177');
 await expect(page.locator('#cc-art-177')).toContainText('libremente');
 await expect(page.locator('#cc-art-177')).toContainText('por escrito');
 await page.goto('/app/temario/tema-7/7-10#cc-art-156');
 await expect(page.locator('[data-forcex-legal-article="cc-art-156"]')).toContainText('terceros de buena fe');
 await expect(page.locator('#cc-art-157')).toBeVisible();
 const explanation=page.locator('#cc-art-156 .fxStudyExplanation');
 await explanation.locator('summary').click();
 await expect(explanation).toContainText('progenitor ejerce la patria potestad');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
});
