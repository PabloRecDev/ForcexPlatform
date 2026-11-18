import {test,expect} from '@playwright/test';
import {tema8Ordered,tema8Blocks} from '../../lib/tema8';
import {theme8Questions,theme8Blocks as questionBlocks} from '../../lib/questions/theme8';

test('Penal published articles and checkpoints preserve source, answer and return anchor',()=>{
 expect(tema8Ordered.length).toBeGreaterThanOrEqual(2);
 expect(theme8Questions.length).toBeGreaterThanOrEqual(32);
 expect(new Set(theme8Questions.map(q=>q.id)).size).toBe(theme8Questions.length);
 const articleIds=tema8Ordered.flatMap(b=>b.articles.map(a=>a.id));
 for(let n=1;n<=18;n++)expect(articleIds).toContain(`cp-art-${n}`);
 for(const b of tema8Ordered){
  for(const a of b.articles){expect(a.legalText?.[0].paragraphs.length).toBeGreaterThan(0);expect(a.sourceHref).toContain('boe.es');}
  for(const q of b.questions){expect(q.options).toHaveLength(4);expect(new Set(q.options).size).toBe(4);expect(q.options![q.correctIndex!]).toBe(q.a);expect(q.explanation).toBeTruthy();}
 }
 for(const question of theme8Questions){
  const block=tema8Ordered.find(b=>b.id===question.source.bloque)!;
  const index=Number(question.id.split('-').at(-1))-1;
  expect(question.options.find(o=>o.id===question.correctOption)?.text).toBe(block.questions[index].a);
  expect(block.articles.some(a=>a.id===question.source.apartado)).toBe(true);
 }
});

test('Penal reader preserves feedback and distinguishes error, omission and preparation',async({page})=>{
 await page.goto('/app/temario/tema-8');
 await expect(page.locator('[data-theme-number="8"]')).toBeVisible();
 await expect(page.locator('#cp-art-2')).toContainText('aunque al entrar en vigor hubiera recaído sentencia firme');
 await expect(page.locator('#cp-art-4')).toContainText('suspenderá');
 await expect(page.locator('#cp-art-8')).toContainText('En defecto de los criterios anteriores');
 const first=page.locator('#comprobacion fieldset').first();
 await first.getByRole('radio',{name:/Anterior a su perpetración/i}).check();
 await page.getByRole('button',{name:'Comprobar respuesta',exact:true}).first().click();
 await expect(page.getByRole('status').first()).toContainText('Correcto');
 await page.getByRole('button',{name:'Reintentar',exact:true}).first().click();
 await expect(first.getByRole('radio',{name:/Anterior a su perpetración/i})).not.toBeChecked();
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page).toHaveURL(/8-2$/);
 await expect(page.locator('#cp-art-13')).toContainText('como leve');
 await expect(page.locator('#cp-art-14')).toContainText('pena inferior en uno o dos grados');
 await expect(page.locator('#cp-art-16')).toContainText('seria, firme y decididamente');
 await expect(page.locator('#cp-art-18')).toContainText('se castigará como inducción');
});

test('Penal shares Tema 1 visual geometry and stays inside the mobile viewport',async({page})=>{
 const geometry=async()=>page.locator('.readerPaper').first().evaluate(el=>{const s=getComputedStyle(el);return {font:s.fontFamily,fontSize:s.fontSize,border:s.borderRadius,padding:s.padding};});
 await page.goto('/app/temario/tema-1/1-2');const reference=await geometry();
 for(const b of tema8Blocks){
  await page.goto(b.href);
  expect(await geometry()).toEqual(reference);
  await expect(page.locator('[aria-label="Código visual ForceX"]')).toHaveCount(1);
  expect(await page.locator('.fxArticle .fxStudyHighlight').count()).toBeGreaterThan(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 }
 await page.locator('.fxArticle').first().scrollIntoViewIfNeeded();
 await page.screenshot({path:test.info().outputPath('tema8-reading.png'),fullPage:false});
});

test('Penal generator filters blocks and returns to the exact published article',async({page})=>{
 await page.goto('/app/tests?tema=8');
 await expect(page.getByRole('button',{name:'Tema 8',exact:true})).toHaveClass(/active/);
 await expect(page.locator('.bankCounter strong')).toHaveText(String(theme8Questions.length));
 await page.getByRole('button',{name:'Elegir bloques',exact:true}).click();
 await expect(page.locator('.blockChoice')).toHaveCount(questionBlocks.length);
 await page.locator('.blockChoice').filter({has:page.getByText('8.2',{exact:true})}).click();
 await page.getByRole('button',{name:'Crear test',exact:true}).click();
 await page.locator('.answer').first().click();
 await page.getByRole('link',{name:/Ir exactamente al punto del temario/}).click();
 await expect(page).toHaveURL(/tema-8\/8-2#cp-art-/);
 await expect(page.locator(new URL(page.url()).hash)).toBeVisible();
});

test('Penal preserves current reincidence exception and every corporate prevention condition',async({page})=>{
 await page.goto('/app/temario/tema-8/8-3');
 await expect(page.locator('#cp-art-20')).toContainText('miedo insuperable');
 await expect(page.locator('#cp-art-21')).toContainText('con anterioridad a la celebración del acto del juicio oral');
 await expect(page.locator('#cp-art-22')).toContainText('salvo lo dispuesto para los tipos agravados por multirreincidencia de delitos leves');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-24')).toContainText('Fiscales de la Fiscalía Europea');
 await expect(page.locator('#cp-art-30')).toContainText('distinto de la extinción de la responsabilidad penal');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-31-bis')).toContainText('6.º Realizarán una verificación periódica');
 await expect(page.locator('#cp-art-31-ter')).toContainText('no haya sido individualizada');
 await expect(page.locator('#cp-art-31-quater')).toContainText('nuevas y decisivas');
 await expect(page.locator('#cp-art-31-quinquies')).toContainText('propósito de eludir');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});

test('Penal distinguishes penalty boundaries, custody conditions and four study colors',async({page})=>{
 await page.goto('/app/temario/tema-8/8-6');
 await expect(page.locator('#cp-art-33')).toContainText('tienen todas la consideración de graves');
 await expect(page.locator('#cp-art-34')).toContainText('No se reputarán penas');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-35')).toContainText('responsabilidad personal subsidiaria por impago de multa');
 await expect(page.locator('#cp-art-36')).toContainText('tres meses y máxima de veinte años');
 await expect(page.locator('#cp-art-37')).toContainText('hasta seis meses');
 await expect(page.locator('#cp-art-38')).toContainText('sentencia condenatoria haya quedado firme');
 for(const kind of ['actor','number','trap','term'])expect(await page.locator('.fxArticle .articlePoint .fxStudyHighlight.'+kind).count(),kind).toBeGreaterThan(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});

test('Penal completes the published penalty chapter without losing conditions or exact anchors',async({page})=>{
 for(let n=1;n<=60;n++)expect(tema8Ordered.some(b=>b.articles.some(a=>a.id===`cp-art-${n}`)),String(n)).toBe(true);
 await page.goto('/app/temario/tema-8/8-8');
 await expect(page.locator('#cp-art-47')).toContainText('superior a dos años');
 await expect(page.locator('#cp-art-49')).toContainText('no podrán imponerse sin el consentimiento');
 await expect(page.locator('#cp-art-49')).toContainText('no se le computará');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-50')).toContainText('los años de trescientos sesenta');
 await expect(page.locator('#cp-art-53')).toContainText('un día de privación de libertad por cada dos cuotas');
 await expect(page.locator('#cp-art-53')).toContainText('aunque mejore la situación económica');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-55')).toContainText('igual o superior a diez años');
 await expect(page.locator('#cp-art-57')).toContainText('de forma simultánea');
 await expect(page.locator('#cp-art-58')).toContainText('En ningún caso un mismo periodo');
 await expect(page.locator('#cp-art-60')).toContainText('si la pena no hubiere prescrito');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});

test('Penal security measures preserve review authority, medical refusal and supervised-release timing',async({page})=>{
 for(let n=95;n<=108;n++)expect(tema8Ordered.some(b=>b.articles.some(a=>a.id===`cp-art-${n}`)),String(n)).toBe(true);
 await page.goto('/app/temario/tema-8/8-11');
 await expect(page.locator('#cp-art-95')).toContainText('pronóstico de comportamiento futuro');
 await expect(page.locator('#cp-art-98')).toContainText('al menos anualmente');
 await expect(page.locator('#cp-art-100')).toContainText('no se considerará quebrantamiento');
 await expect(page.locator('#cp-art-103')).toContainText('cada curso o grado de enseñanza');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-106')).toContainText('al menos dos meses antes');
 await expect(page.locator('#cp-art-106')).toContainText('k) La obligación de seguir tratamiento médico externo');
 await expect(page.locator('#cp-art-108')).toContainText('contados desde la fecha de su expulsión');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});

test('Penal civil liability and extinction retain caps, limitation boundaries and cancellation rules',async({page})=>{
 for(const n of [...Array.from({length:14},(_,i)=>i+109),...Array.from({length:8},(_,i)=>i+130)])expect(tema8Ordered.some(b=>b.articles.some(a=>a.id===`cp-art-${n}`)),String(n)).toBe(true);
 await page.goto('/app/temario/tema-8/8-13');
 await expect(page.locator('#cp-art-111')).toContainText('irreivindicable');
 await expect(page.locator('#cp-art-113')).toContainText('familiares o a terceros');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-116')).toContainText('cada uno dentro de su respectiva clase');
 await expect(page.locator('#cp-art-118')).toContainText('culpa o negligencia');
 await expect(page.locator('#cp-art-122')).toContainText('hasta la cuantía de su participación');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-130')).toContainText('amnistía o el indulto');
 await expect(page.locator('#cp-art-131')).toContainText('quince o más años');
 await expect(page.locator('#cp-art-132')).toContainText('treinta y cinco años');
 await expect(page.locator('#cp-art-132')).toContainText('Fiscalía Europea');
 await expect(page.locator('#cp-art-136')).toContainText('cincuenta años');
 await expect(page.locator('#cp-art-137')).toContainText('una vez cumplida o prescrita');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});

test('Penal homicide preserves murder qualifications, mandatory verbs and road-traffic complaint exception',async({page})=>{
 await page.goto('/app/temario/tema-8/8-16');
 await expect(page.locator('#cp-art-138')).toContainText('diez a quince años');
 await expect(page.locator('#cp-art-139')).toContainText('mitad superior');
 await expect(page.locator('#cp-art-140')).toContainText('menor de dieciséis años');
 await expect(page.locator('#cp-art-140-bis')).toContainText('impondrá');
 await expect(page.locator('#cp-art-142')).toContainText('Salvo en los casos en que se produzca utilizando un vehículo a motor o un ciclomotor');
 await expect(page.locator('#cp-art-143')).toContainText('cumpliendo lo establecido en la ley orgánica reguladora de la eutanasia');
 await expect(page.locator('#cp-art-143-bis')).toContainText('específicamente destinados');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});

test('New lesions theory preserves the existing question bank without empty assessments',async({page})=>{
 expect(theme8Questions).toHaveLength(239);
 expect(questionBlocks).toHaveLength(16);
 for(const id of ['8.17','8.18']){
  expect(tema8Ordered.find(b=>b.id===id)?.questions).toHaveLength(0);
  await page.goto(`/app/temario/tema-8/${id.replace('.','-')}`);
  await expect(page.locator('#comprobacion')).toHaveCount(0);
  await expect(page.locator('a[href="#comprobacion"]')).toHaveCount(0);
 }
 await expect(page.locator('#cp-art-152')).toContainText('El delito previsto en este apartado solo será perseguible mediante denuncia');
 await expect(page.locator('#cp-art-153')).toContainText('treinta y uno a ochenta días');
 await page.goto('/app/temario/tema-8/8-17');
 await expect(page.locator('#cp-art-147')).toContainText('La simple vigilancia o seguimiento facultativo');
 await expect(page.locator('#cp-art-148')).toContainText('menor de catorce años');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page).toHaveURL(/8-18$/);
});

test('Organ trafficking and liberty theory retain complete source and protected-person distinctions',async({page})=>{
 expect(theme8Questions).toHaveLength(239);
 for(const n of [19,20,21,22]){
  const block=tema8Ordered.find(b=>b.id===`8.${n}`)!;
  expect(block.questions).toHaveLength(0);
  for(const a of block.articles)expect(a.legalText?.[0].paragraphs.length).toBeGreaterThan(0);
  await page.goto(`/app/temario/tema-8/8-${n}`);
  await expect(page.locator('#comprobacion')).toHaveCount(0);
 }
 await expect(page.locator('#cp-art-172-ter')).toContainText('altere el normal desarrollo de su vida cotidiana');
 await expect(page.locator('#cp-art-172-quater')).toContainText('no será necesaria la denuncia');
 await page.goto('/app/temario/tema-8/8-19');
 await expect(page.locator('#cp-art-156-bis')).toContainText('10. Las condenas');
 await expect(page.locator('#cp-art-156-bis')).toContainText('triple al quíntuple');
 await expect(page.locator('#cp-art-156')).toContainText('ni por sus representantes legales');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-163')).toContainText('más de quince días');
 await expect(page.locator('#cp-art-167')).toContainText('mediando o no causa por delito');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#cp-art-171')).toContainText('todo o parte');
});

test('Moral integrity and trafficking keep complete protections without new academic questions',async({page})=>{
 expect(theme8Questions).toHaveLength(239);
 expect(questionBlocks).toHaveLength(16);
 await page.goto('/app/temario/tema-8/8-23');
 await expect(page.locator('#cp-art-173')).toContainText('misma o diferentes víctimas');
 await expect(page.locator('#cp-art-173')).toContainText('persona jurídica');
 await expect(page.locator('#cp-art-174')).toContainText('inhabilitación absoluta de ocho a 12 años');
 await expect(page.locator('#cp-art-175')).toContainText('inhabilitación especial');
 await expect(page.locator('#comprobacion')).toHaveCount(0);
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page).toHaveURL(/8-24$/);
 const law=page.locator('#cp-art-177-bis [data-forcex-legal-article]');
 await expect(law).toContainText('11. Sin perjuicio');
 await expect(law).toContainText('conflicto armado o una catástrofe humanitaria');
 await expect(law).toContainText('Aun cuando no se recurra a ninguno de los medios');
 await expect(law).toContainText('adecuada proporcionalidad');
 await expect(page.locator('#comprobacion')).toHaveCount(0);
 expect(tema8Ordered.find(b=>b.id==='8.23')?.questions).toHaveLength(0);
 expect(tema8Ordered.find(b=>b.id==='8.24')?.questions).toHaveLength(0);
});
