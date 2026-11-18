import {test,expect} from '@playwright/test';

async function expectNoHorizontalOverflow(page:any){const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(overflow).toBeLessThanOrEqual(1);}

test.describe('Tema 2 unified ForceX experience',()=>{
 test('renders complete academic structure inside the shared study system',async({page})=>{
  await page.goto('/app/temario/tema-2');
  await expect(page.locator('[data-forcex-study-system="v1"][data-theme-number="2"]')).toBeVisible();
  await expect(page.getByRole('heading',{name:'Igualdad efectiva de mujeres y hombres',exact:true}).first()).toBeVisible();
  await expect(page.getByText('8 bloques. Un único sistema de estudio.')).toBeVisible();
  await expect(page.getByText('ARTÍCULO 3 · El principio de igualdad de trato entre mujeres y hombres')).toBeVisible();
  await expect(page.getByText('ARTÍCULO 78 · Consejo de Participación de la Mujer')).toBeVisible();
  await expect(page.getByText('50+').first()).toBeVisible();
  await expect(page.getByText('40 %',{exact:true}).first()).toBeVisible();
  await expect.poll(async()=>page.locator('.fxStudyHighlight').count()).toBeGreaterThan(10);
  await expectNoHorizontalOverflow(page);
  await page.screenshot({path:test.info().outputPath('tema2-unified-theory.png'),fullPage:true});
 });

 test('opens its tests and returns to the exact article',async({page})=>{
  await page.goto('/app/temario/tema-2');
  await page.getByRole('link',{name:'Ir a tests'}).first().click();
  await expect(page).toHaveURL(/\/app\/tests\?tema=2/);
  await expect(page.getByRole('button',{name:'Tema 2',exact:true})).toHaveClass(/active/);
  await expect(page.getByText('36').first()).toBeVisible();
  await page.getByRole('button',{name:'Crear test'}).click();
  await expect(page.getByText(/Pregunta 1/)).toBeVisible();
  await page.locator('.answer').first().click();
  await expect(page.getByText('RETROALIMENTACIÓN')).toBeVisible();
  const theory=page.getByRole('link',{name:/Ir exactamente al punto del temario/});
  expect(await theory.getAttribute('href')).toMatch(/^\/app\/temario\/tema-2#art-\d+$/);
  await theory.click();await expect(page).toHaveURL(/\/app\/temario\/tema-2#art-\d+/);await expectNoHorizontalOverflow(page);
 });

 test('mobile reader remains aligned and compact',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='mobile-chromium','Mobile-only layout assertion');
  await page.goto('/app/temario/tema-2');const nav=page.locator('.readerNav');await expect(nav).toBeVisible();const box=await nav.boundingBox();expect(box?.height??999).toBeLessThan(320);await expectNoHorizontalOverflow(page);
 });

 test('test block picker exposes all eight study blocks',async({page})=>{
  await page.goto('/app/tests?tema=2');await expect(page.getByRole('button',{name:'Tema 2',exact:true})).toHaveClass(/active/);await page.getByRole('button',{name:'Elegir bloques'}).click();for(const id of ['2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8'])await expect(page.getByText(id,{exact:true}).first()).toBeVisible();await expectNoHorizontalOverflow(page);
 });
});
