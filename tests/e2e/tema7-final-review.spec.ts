import {test,expect} from '@playwright/test';

test('Civil final review links from the closing block and checks cross-topic reasoning',async({page})=>{
 await page.goto('/app/temario/tema-7/7-25');
 await page.locator('article .readerActions').last().getByRole('link',{name:'Bloque siguiente'}).click();
 await expect(page).toHaveURL(/tema-7\/repaso$/);
 await expect(page.getByText('7.R',{exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Repaso final de Derecho Civil: reglas que se cruzan en test'})).toBeVisible();
 await expect(page.locator('.examDrill li')).toHaveCount(20);
 await expect(page.locator('article')).toContainText('letrado de la Administración de Justicia');
 await expect(page.locator('.tableWrap tbody tr')).toHaveCount(10);
 await expect(page.locator('#repaso-familia')).toContainText('ciento ochenta días');
 await expect(page.locator('#repaso-alimentos')).toContainText('desde la interposición de la demanda');
 await expect(page.locator('#repaso-adopcion')).toContainText('seis semanas');
 await expect(page.locator('#repaso-ausencia')).toContainText('setenta y cinco');
 const question=page.locator('.examDrill li').first();
 await expect(question).not.toContainText('Respuesta correcta:');
 await question.getByRole('radio',{name:/Reiteración de la doctrina/}).check();
 await question.getByRole('button',{name:/Comprobar/}).click();
 await expect(question).toContainText('Correcto');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});
