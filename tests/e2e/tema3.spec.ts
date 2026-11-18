import {test,expect} from '@playwright/test';

async function expectNoHorizontalOverflow(page:any){const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);expect(overflow).toBeLessThanOrEqual(1);}

const blockRoutes=[
 ['/app/temario/tema-3','3.1','ARTÍCULO 4 · Definiciones'],
 ['/app/temario/tema-3/3-2','3.2','ARTÍCULO 13 · Comisión Nacional de Seguridad y Salud en el Trabajo'],
 ['/app/temario/tema-3/3-3','3.3','ARTÍCULO 29 · Obligaciones de los trabajadores'],
 ['/app/temario/tema-3/3-4','3.4','ARTÍCULO 46 · DEROGADO'],
 ['/app/temario/tema-3/3-5','3.5','ARTÍCULO 7 · Servicios de Prevención'],
 ['/app/temario/tema-3/3-6','3.6','ANEXO II · Organización periférica'],
 ['/app/temario/tema-3/3-7','3.7','ARTÍCULO 3 BIS · Principios de la acción preventiva'],
 ['/app/temario/tema-3/3-8','3.8','ARTÍCULO 16 · Medidas correctoras'],
] as const;

const auditedCheckpointQuestions=[
 ['/app/temario/tema-3','¿Qué dos elementos se valoran conjuntamente para calificar la gravedad de un riesgo laboral?','La probabilidad de que se produzca el daño y la severidad del mismo.'],
 ['/app/temario/tema-3/3-2','¿Cuántos votos tiene cada representante de las organizaciones empresariales y sindicales en la Comisión Nacional?','Dos votos; cada representante de las Administraciones públicas tiene uno.'],
 ['/app/temario/tema-3/3-3','Cuando los representantes legales acuerdan paralizar la actividad por riesgo grave e inminente conforme al artículo 21.3, ¿en qué plazo debe la autoridad laboral anular o ratificar el acuerdo?','En 24 horas desde su comunicación.'],
 ['/app/temario/tema-3/3-4','¿Cuál es el estado vigente de los artículos 46 a 52 de la Ley 31/1995?','Están derogados; no debe memorizarse su contenido histórico como derecho vigente.'],
 ['/app/temario/tema-3/3-5','¿Con cuántas especialidades o disciplinas preventivas debe contar como mínimo un servicio de prevención mancomunado?','Con tres.'],
 ['/app/temario/tema-3/3-6','¿Qué órgano dirige y coordina el Plan Integral de Formación en prevención de riesgos laborales?','La Dirección General de la Función Pública, con la colaboración del INAP y del instituto técnico estatal de prevención.'],
 ['/app/temario/tema-3/3-7','¿Qué información reciben los mandos de unidad nivel Comandancia o similar y sus órganos de prevención tras los reconocimientos?','Las conclusiones sobre aptitud para el puesto o sobre la necesidad de introducir o mejorar medidas preventivas; no reciben la información médica personal completa.'],
 ['/app/temario/tema-3/3-8','¿Qué plazo tiene el Director General de la Guardia Civil para formular alegaciones a la propuesta de requerimiento?','Treinta días hábiles desde su notificación.'],
] as const;

test.describe('Tema 3 universal ForceX reader',()=>{
 test('root uses the shared study system',async({page})=>{
  await page.goto('/app/temario/tema-3');
  await expect(page.locator('[data-forcex-study-system="v1"][data-theme-number="3"]')).toBeVisible();
  await expect(page.getByRole('heading',{name:'Prevención de Riesgos Laborales',exact:true}).first()).toBeVisible();
  await expect(page.getByText('8 bloques. Un único sistema de estudio.')).toBeVisible();
  await expect(page.getByText('VOCABULARIO QUE PUEDE CAER',{exact:true})).toBeVisible();
  await expect(page.getByText('MATRIZ DE NÚMEROS',{exact:true})).toBeVisible();
  await expect(page.getByText('REPASO DE EXAMEN',{exact:true})).toBeVisible();
  await expect(page.getByText('PREGUNTAS DE COMPROBACIÓN',{exact:true})).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.screenshot({path:test.info().outputPath('tema3-unified-3-1.png'),fullPage:true});
 });

 test('all eight blocks render complete sections with the same system',async({page})=>{
  for(const [route,id,expected] of blockRoutes){
   await page.goto(route);await expect(page.locator('[data-forcex-study-system="v1"]')).toBeVisible();await expect(page.getByText('BLOQUE ACTUAL',{exact:true}).first()).toBeVisible();await expect(page.getByText(id,{exact:true}).first()).toBeVisible();await expect(page.getByText(expected,{exact:true})).toBeVisible();await expect(page.getByText('VOCABULARIO QUE PUEDE CAER',{exact:true})).toBeVisible();await expect(page.getByText('MATRIZ DE NÚMEROS',{exact:true})).toBeVisible();await expect(page.getByText('REPASO DE EXAMEN',{exact:true})).toBeVisible();await expect(page.getByText('PREGUNTAS DE COMPROBACIÓN',{exact:true})).toBeVisible();await expectNoHorizontalOverflow(page);
  }
 });

 test('all eight blocks keep editorial highlighting and true study boxes',async({page})=>{
  for(const [route,id] of blockRoutes){
   await page.goto(route);await expect.poll(async()=>page.locator('.fxStudyHighlight, mark.actor, mark.number, mark.trap, mark.term').count()).toBeGreaterThan(7);
   const article=page.locator('.fxArticle').first();const style=await article.evaluate(el=>({border:getComputedStyle(el).borderTopWidth,radius:getComputedStyle(el).borderRadius,padding:getComputedStyle(el).paddingTop}));expect(parseFloat(style.border),`${id} border`).toBeGreaterThanOrEqual(1);expect(parseFloat(style.radius),`${id} radius`).toBeGreaterThanOrEqual(12);expect(parseFloat(style.padding),`${id} padding`).toBeGreaterThanOrEqual(14);
  }
 });

 test('highlight semantics are visible in the rendered text',async({page})=>{
  await page.goto('/app/temario/tema-3/3-7');const marks=page.locator('.fxStudyHighlight');await expect.poll(async()=>marks.count()).toBeGreaterThan(12);
  const painted=await marks.evaluateAll(els=>els.filter(el=>getComputedStyle(el).backgroundImage!=='none').length);expect(painted).toBeGreaterThanOrEqual(10);
 });

 test('critical normative traps and restored details remain visible',async({page})=>{
  await page.goto('/app/temario/tema-3/3-2');await expect(page.getByText(/personas trabajadoras autónomas/).first()).toBeVisible();await expect(page.getByText(/minas, canteras y túneles/).first()).toBeVisible();
  await page.goto('/app/temario/tema-3/3-3');await expect(page.getByText(/por mayoría de sus miembros/).first()).toBeVisible();await expect(page.getByText(/decisión mayoritaria de los Delegados de Prevención/).first()).toBeVisible();await expect(page.getByText(/debe investigar para detectar las causas/).first()).toBeVisible();await expect(page.getByText(/operaciones de seguro/).first()).toBeVisible();
  await page.goto('/app/temario/tema-3/3-4');for(const n of [46,47,48,49,50,51,52])await expect(page.getByText(`ARTÍCULO ${n} · DEROGADO`,{exact:true})).toBeVisible();await expect(page.getByText('3 días hábiles',{exact:true}).first()).toBeVisible();await expect(page.getByText('24 h',{exact:true}).first()).toBeVisible();await expect(page.getByText(/funcionarios públicos/).first()).toBeVisible();
  await page.goto('/app/temario/tema-3/3-5');await expect(page.getByText(/2.000 empleados públicos/).first()).toBeVisible();await expect(page.getByText(/protocolos de acoso/).first()).toBeVisible();await expect(page.getByText(/Medicina del Trabajo/).first()).toBeVisible();await expect(page.getByText(/acuerdo expreso por escrito/).first()).toBeVisible();
  await page.goto('/app/temario/tema-3/3-7');await expect(page.getByText('10 principios',{exact:true}).first()).toBeVisible();await expect(page.getByText(/La redacción vigente es la introducida en 2026/).first()).toBeVisible();await expect(page.getByText(/periódica ≠ siempre obligatoria/).first()).toBeVisible();await expect(page.getByText(/mando de unidad nivel Comandancia o similar/).first()).toBeVisible();
 });

 test('every checkpoint question uses the audited wording and answer',async({page})=>{
  for(const [route,q,a] of auditedCheckpointQuestions){await page.goto(route);const drill=page.locator('#comprobacion');await drill.scrollIntoViewIfNeeded();await expect(drill.getByText(q,{exact:true})).toBeVisible();await expect(drill.getByText(a,{exact:false})).toBeVisible();}
 });

 test('block index and previous-next navigation work',async({page})=>{
  await page.goto('/app/temario/tema-3');await page.getByRole('link',{name:/3.2/}).first().click();await expect(page).toHaveURL(/\/app\/temario\/tema-3\/3-2/);await page.getByRole('link',{name:/Bloque siguiente/}).click();await expect(page).toHaveURL(/\/app\/temario\/tema-3\/3-3/);await page.getByRole('link',{name:/Bloque anterior/}).click();await expect(page).toHaveURL(/\/app\/temario\/tema-3\/3-2/);
 });

 test('Tema 3 remains available in the test builder',async({page})=>{
  await page.goto('/app/tests?tema=3');await expect(page.getByRole('button',{name:'Tema 3',exact:true})).toHaveClass(/active/);await expect(page.getByText('48').first()).toBeVisible();await page.getByRole('button',{name:'Elegir bloques'}).click();for(const id of ['3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8'])await expect(page.getByText(id,{exact:true}).first()).toBeVisible();
 });

 test('mobile reader remains compact, aligned and checkpoint-safe in all eight blocks',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='mobile-chromium','Mobile-only layout assertion');
  for(const [route,id] of blockRoutes){
   await page.goto(route);const nav=page.locator('.readerNav');await expect(nav).toBeVisible();const box=await nav.boundingBox();expect(box?.height??999,`${id} nav height`).toBeLessThan(320);await expectNoHorizontalOverflow(page);
   const drill=page.locator('#comprobacion');await drill.scrollIntoViewIfNeeded();await expect(drill).toBeVisible();const rect=await drill.boundingBox();const vw=await page.evaluate(()=>document.documentElement.clientWidth);expect(rect,`${id} checkpoint bounding box`).not.toBeNull();expect((rect?.x??-99),`${id} drill left`).toBeGreaterThanOrEqual(-1);expect(((rect?.x??9999)+(rect?.width??9999)),`${id} drill right`).toBeLessThanOrEqual(vw+1);
   await drill.screenshot({path:test.info().outputPath(`tema3-mobile-checkpoint-${id.replace('.','-')}.png`)});
  }
 });
});