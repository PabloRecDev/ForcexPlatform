import {test,expect} from '@playwright/test';
import {tema10Ordered} from '../../lib/tema10';
import {theme8Questions} from '../../lib/questions/theme8';
test('Administrativo preserves all twelve initial articles and adds no academic questions',()=>{
 expect(theme8Questions).toHaveLength(239);
 for(let n=1;n<=12;n++)expect(tema10Ordered.flatMap(b=>b.articles.map(a=>a.id))).toContain(`lpac-a${n}`);
 for(const b of tema10Ordered){expect(b.questions).toHaveLength(0);for(const a of b.articles){expect(a.legalText?.[0].paragraphs.length).toBeGreaterThan(0);expect(a.sourceHref).toContain('BOE-A-2015-10565');}}
});
test('Administrativo continues from Procesal and distinguishes representation from signature',async({page})=>{
 await page.goto('/app/temario/tema-9/repaso');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page).toHaveURL(/tema-10$/);
 await expect(page.locator('#lpac-a5')).toContainText('diez días');
 await expect(page.locator('#lpac-a6')).toContainText('cinco años');
 await expect(page.locator('#lpac-a11')).toContainText('Renunciar a derechos');
 await expect(page.locator('#lpac-a12')).toContainText('consentimiento expreso');
 await expect(page.locator('#comprobacion')).toHaveCount(0);
 await expect(page.getByRole('link',{name:'Ir a tests'})).toHaveCount(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
 await expect(page.locator('[aria-label="Código visual ForceX"]')).toHaveCount(1);
});
test('Administrativo groups activity, silence and time limits without duplicating the opening unit',async({page})=>{
 expect(tema10Ordered[0].articles).toHaveLength(12);
 for(let n=13;n<=33;n++)expect(tema10Ordered[1].articles.map(a=>a.id)).toContain(`lpac-a${n}`);
 await page.goto('/app/temario/tema-10');
 await page.getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page).toHaveURL(/10-2$/);
 await expect(page.locator('#lpac-a21')).toContainText('tres meses');
 await expect(page.locator('#lpac-a24')).toContainText('sólo podrá dictarse de ser confirmatoria');
 await expect(page.locator('#lpac-a31')).toContainText('sin que resulte de aplicación');
 await expect(page.locator('#lpac-a33')).toContainText('salvo los relativos a la presentación de solicitudes y recursos');
 await expect(page.locator('#comprobacion')).toHaveCount(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});
