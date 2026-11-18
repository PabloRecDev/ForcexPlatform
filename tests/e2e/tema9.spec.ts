import {test,expect} from '@playwright/test';
import {tema9Blocks,tema9Ordered} from '../../lib/tema9';
import {theme8Questions} from '../../lib/questions/theme8';
test('Procesal preserves complete official texts and adds no academic questions',()=>{
 expect(tema9Blocks.length).toBeLessThanOrEqual(12);
 expect(theme8Questions).toHaveLength(239);
 for(const b of tema9Ordered){
  expect(b.questions).toHaveLength(0);
  expect(b.articles.length).toBeGreaterThan(0);
  for(const a of b.articles){expect(a.sourceHref).toMatch(/^https:\/\/www.boe.es\//);expect(a.legalText?.[0].paragraphs.length).toBeGreaterThan(0);}
 }
});
test('Procesal opens from the library and retains competence, personation and non-waivable rights',async({page})=>{
 await page.goto('/app/temario');
 await page.locator('.syllabusRow').filter({hasText:'Derecho Procesal Penal'}).getByRole('link',{name:'Abrir tema'}).click();
 await expect(page.locator('#lecrim-a14')).toContainText('Tribunales de Instancia');
 await expect(page.locator('#lecrim-a14')).toContainText('la competencia le corresponderá en todo caso a la segunda');
 await expect(page.locator('#lecrim-a109bis')).toContainText('hasta el inicio del juicio oral');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page).toHaveURL(/9-2$/);
 await expect(page.locator('#lecrim-as126')).toContainText('letras a) y c)');
 await page.locator('#lecrim-as126 summary').click();
 await expect(page.locator('#lecrim-as126')).toContainText('Nunca pueden renunciarse');
 await expect(page.getByRole('link',{name:'Ir a tests'})).toHaveCount(0);
 await expect(page.locator('#comprobacion')).toHaveCount(0);
});
test('Procesal uses Tema 1 geometry with contained content on all published units',async({page})=>{
 test.setTimeout(90_000);
 const geometry=()=>page.locator('.readerPaper').evaluate(el=>{const s=getComputedStyle(el);return [s.fontFamily,s.fontSize,s.borderRadius,s.padding];});
 await page.goto('/app/temario/tema-1/1-2');const reference=await geometry();
 for(const b of tema9Blocks){await page.goto(b.href);expect(await geometry()).toEqual(reference);await expect(page.locator('[aria-label="Código visual ForceX"]')).toHaveCount(1);expect(await page.locator('.fxStudyHighlight').count()).toBeGreaterThan(0);await expect(page.locator('#comprobacion')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);}
});
test('Procesal groups reporting, police investigation and evidence without omitting special guarantees',async({page})=>{
 await page.goto('/app/temario/tema-9/9-3');
 await expect(page.locator('#lecrim-a263bis')).toContainText('darán cuenta inmediata al Ministerio Fiscal');
 await expect(page.locator('#lecrim-a266')).toContainText('No se podrán denunciar por vía telemática');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#lecrim-a282bis')).toContainText('Ningún funcionario');
 await expect(page.locator('#lecrim-a324')).toContainText('doce meses');
 await page.goto('/app/temario/tema-9/9-5');
 await expect(page.locator('#lecrim-a384bis')).toContainText('Firme un auto de procesamiento');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#lecrim-a416')).toContainText('haya aceptado declarar');
 await expect(page.locator('#lecrim-a4-2')).toContainText('en todo caso, deberá estar presente');
 await expect(page.locator('#lecrim-a4-3')).toContainText('menor de catorce años');
});
test('Procesal completes twelve broad units, including custody, habeas corpus, current courts and victims',async({page})=>{
 expect(tema9Blocks).toHaveLength(12);
 await page.goto('/app/temario/tema-9/9-7');
 await expect(page.locator('#lecrim-a520')).toContainText('tres horas');
 await expect(page.locator('#lecrim-a527')).toContainText('dos reconocimientos cada veinticuatro horas');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#lecrim-a579')).toContainText('dieciocho meses');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#habeas-atercero')).toContainText('El abogado defensor');
 await expect(page.locator('#habeas-aseptimo')).toContainText('desde que sea dictado el auto de incoación');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#lopj-anoventaydos')).toContainText('Vigilancia Penitenciaria');
 await expect(page.locator('#lopj-acientouno')).toContainText('cuatro años');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#police-a11')).toContainText('puedan contradecir');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page.locator('#victim-a13')).toContainText('quince días desde dicha notificación');
 await expect(page.locator('#victim-dfprimera')).toBeVisible();
 await expect(page.locator('#comprobacion')).toHaveCount(0);
});
test('Procesal closes with a theory-only cross-topic review outside the twelve-unit count',async({page})=>{
 await page.goto('/app/temario/tema-9/9-12');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page).toHaveURL(/tema-9\/repaso$/);
 await expect(page.getByText('9.R',{exact:true})).toBeVisible();
 await expect(page.locator('#libertad')).toContainText('no decide por sí mismo su admisión');
 await expect(page.locator('#comprobacion')).toHaveCount(0);
 expect(tema9Blocks).toHaveLength(12);
});
test('Unannotated legal provisions do not expose empty explanation controls',async({page})=>{
 await page.goto('/app/temario/tema-9');
 await expect(page.locator('#lecrim-a9')).toBeVisible();
 await expect(page.locator('#lecrim-a9 .fxStudyExplanation')).toHaveCount(0);
 await expect(page.locator('#lecrim-a14 .fxStudyExplanation')).toHaveCount(1);
});
