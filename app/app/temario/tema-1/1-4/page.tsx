import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Bookmark, Clock3, FileText, Highlighter, ListChecks,
  ShieldCheck, AlertTriangle, Brain, Target, Scale, BookOpenCheck
} from 'lucide-react';

const sections = [
  ['00','Ficha normativa','Qué entra y qué está vigente'],
  ['01','Parte I','31 derechos y principios'],
  ['02','Parte II · I','Arts. 1–6'],
  ['03','Parte II · II','Arts. 7–10'],
  ['04','Parte II · III','Arts. 11–19'],
  ['05','Parte II · IV','Arts. 20–31'],
  ['06','Partes III y IV','Arts. A–D'],
  ['07','Parte V','Arts. E–J'],
  ['08','Parte VI','Arts. K–O'],
  ['09','Anexo','Reglas interpretativas'],
  ['10','Repaso ForceX','Números · trampas · test'],
];

function Article({n,title,children}:{n:string,title:string,children:React.ReactNode}) {
  return <section id={"art-"+n.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className="fxArticle examArticle fullArticle">
    <div className="fxArticleLabel">ARTÍCULO {n} · {title}</div>
    <div>{children}</div>
  </section>
}
function P({children}:{children:React.ReactNode}) {
  return <p className="articlePoint">{children}</p>
}
function Trap({children}:{children:React.ReactNode}) {
  return <div className="fxCallout trapBox"><div><AlertTriangle size={16}/><strong>TRAMPA DE TEST</strong></div><p>{children}</p></div>
}
function Exam({children}:{children:React.ReactNode}) {
  return <div className="fxCallout exam"><div><Target size={16}/><strong>DATO DE EXAMEN</strong></div><p>{children}</p></div>
}
function NoConfundas({children}:{children:React.ReactNode}) {
  return <div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p>{children}</p></div>
}

export default function Page(){
 return <div className="temaMaster">
  <div className="temaMasterTop">
    <Link href="/app/temario/tema-1/1-3" className="backToLibrary"><ArrowLeft size={14}/> Bloque 1.3</Link></div>

  <section className="temaHero compact">
    <div>
      <div className="eyebrow">TEMA 1 · BLOQUE 1.4</div>
      <h1>Carta Social Europea (revisada)</h1>
      <p>Desarrollo integral para Guardia Civil: texto material, obligaciones, supervisión, cláusulas finales y Anexo interpretativo. Preparado para estudiar literalidad y resolver preguntas tipo test.</p>
      <div className="temaMeta">
        <span><FileText size={14}/> 6 Partes + Anexo</span>
        <span><BookOpenCheck size={14}/> Arts. 1–31 + A–O</span>
        <span><ShieldCheck size={14}/> Vigencia comprobada · 22/09/2026</span>
      </div>
    </div>
    <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.4</strong><small>de 13 bloques del Tema 1</small></div></section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.4 · Carta Social Europea</strong></div>
    <nav>{sections.map((s,i)=><a key={s[0]} href={'#s'+s[0]} className={i===0?'active':''}>{s[1]} · {s[2]}</a>)}</nav>
    <div className="readerNavFoot"><span>Fuente maestra</span><b>BOE · Carta revisada</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.4 · VERSIÓN INTEGRAL</div>
      <h1>Carta Social Europea (revisada)</h1>
      <p>Este bloque no se estudia como una lista de derechos. El examen puede preguntar <b>el número del artículo, el sujeto protegido, el verbo jurídico, una cifra, una excepción o una regla del Anexo</b>.</p>
      <div className="readerActions">
        
        
        <Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link>
      </div>

      <section className="colorCode">
        <div className="colorCodeHead">
          <div><span className="eyebrow">CÓDIGO DE COLORES FORCEX</span><h3>Qué debes mirar antes de contestar</h3></div>
          <small>Regla permanente en todo el temario</small>
        </div>
        <div className="colorCodeGrid">
          <div className="colorItem actor"><span className="swatch"/><div><strong>VERDE · SUJETO / ÓRGANO</strong><p>Quién tiene el derecho, decide o recibe una notificación.</p><em>Partes · trabajadores · Secretario General</em></div></div>
          <div className="colorItem number"><span className="swatch"/><div><strong>DORADO · CIFRA / PLAZO</strong><p>Edades, semanas, meses, años, artículos y párrafos.</p><em>15 · 18 · 14 semanas · 6/9 · 16/63</em></div></div>
          <div className="colorItem trap"><span className="swatch"/><div><strong>ROJO · NEGACIÓN / EXCEPCIÓN</strong><p>Lo que cambia por completo una respuesta.</p><em>salvo · no inferior · excepto · únicamente</em></div></div>
          <div className="colorItem term"><span className="swatch"/><div><strong>AZUL · LITERALIDAD</strong><p>Expresiones que merece la pena reconocer palabra por palabra.</p><em>nivel de vida decoroso · trato no menos favorable</em></div></div>
        </div>
      </section>
    </header>

    <section className="readerSection" id="s00">
      <div className="readerSectionTitle"><span>00</span><div><small>FICHA NORMATIVA</small><h2>Qué norma estás estudiando</h2></div></div>

      <div className="sourceStatus">
        <div><span>ORIGEN</span><strong>Estrasburgo · 3 mayo 1996</strong></div>
        <div><span>FIRMA DE ESPAÑA</span><strong>23 octubre 2000</strong></div>
        <div><span>INSTRUMENTO ESPAÑOL</span><strong>29 abril 2021</strong></div>
        <div><span>DEPÓSITO / RATIFICACIÓN</span><strong>17 mayo 2021</strong></div><div><span>ENTRADA EN VIGOR ESPAÑA</span><strong>1 julio 2021</strong></div>
      </div>

      <p>La Carta Social Europea original fue abierta a la firma en <mark className="number">Turín, 18 de octubre de 1961</mark>. La versión que forma parte actualmente del material normativo oficial de ingreso es la <mark className="term">Carta Social Europea (revisada)</mark>, hecha en Estrasburgo en 1996.</p>

      <p>El instrumento español contiene el <b>Preámbulo, seis Partes y un Anexo</b>. El Anexo forma parte integrante de la Carta y contiene reglas interpretativas que pueden alterar la respuesta correcta de varios artículos.</p>

      <Exam>La revisión de 1996 no es “la Carta de Turín de 1961” sin más. Para estudiar el bloque actual hay que trabajar sobre la <b>Carta revisada</b> y su <b>Anexo</b>.</Exam>

      <div className="fxCallout key"><div><ShieldCheck size={16}/><strong>SITUACIÓN NORMATIVA</strong></div><p>El texto de estudio es la Carta Social Europea revisada y su Anexo. España está vinculada por la Carta revisada y aceptó también el procedimiento de reclamaciones colectivas mediante declaración ligada al artículo D.2.</p></div>

      <NoConfundas><b>Carta Social Europea original</b>: Turín, 1961. <b>Carta Social Europea revisada</b>: Estrasburgo, 1996. España firmó la revisada en 2000 y ésta entró en vigor para España en 2021.</NoConfundas>
    </section>

    <section className="readerSection" id="s01">
      <div className="readerSectionTitle"><span>01</span><div><small>PARTE I</small><h2>31 derechos y principios</h2></div></div>
      <p>La Parte I establece los objetivos de política que las Partes tratarán de alcanzar por medios nacionales e internacionales. La clave de examen es asociar <b>número ↔ derecho</b>.</p>

      <div className="studyBand">
        <div><span>1–6</span><strong>Núcleo laboral</strong><p>Trabajo, condiciones, seguridad, remuneración, sindicación y negociación.</p></div>
        <div><span>7–10</span><strong>Protección y formación</strong><p>Menores, maternidad, orientación y formación profesional.</p></div>
        <div><span>11–19</span><strong>Protección social</strong><p>Salud, seguridad social, asistencia, familia, discapacidad y migrantes.</p></div>
        <div><span>20–31</span><strong>Empresa e inclusión</strong><p>Igualdad, consulta, despido, dignidad, pobreza y vivienda.</p></div>
      </div>

      <div className="rightsGrid">
        {[
          ['1','Trabajo libremente elegido'],['2','Condiciones de trabajo equitativas'],['3','Seguridad e higiene'],['4','Remuneración suficiente'],
          ['5','Sindicación'],['6','Negociación colectiva'],['7','Protección de niños y jóvenes'],['8','Maternidad'],
          ['9','Orientación profesional'],['10','Formación profesional'],['11','Protección de la salud'],['12','Seguridad social'],
          ['13','Asistencia social y médica'],['14','Servicios de bienestar social'],['15','Discapacidad: autonomía e integración'],['16','Protección de la familia'],
          ['17','Protección social, jurídica y económica de menores'],['18','Actividad lucrativa en otras Partes'],['19','Trabajadores migrantes y familias'],['20','Igualdad en empleo sin discriminación por sexo'],
          ['21','Información y consulta'],['22','Participación en condiciones y entorno de trabajo'],['23','Edad avanzada'],['24','Protección ante despido'],
          ['25','Créditos ante insolvencia'],['26','Dignidad en el trabajo'],['27','Responsabilidades familiares'],['28','Representantes de trabajadores'],
          ['29','Despido colectivo: información y consulta'],['30','Pobreza y exclusión social'],['31','Vivienda']
        ].map(([n,t])=><div key={n}><span>{n}</span><strong>{t}</strong></div>)}
      </div>

      <NoConfundas><b>Art. 7</b> = protección laboral de niños y jóvenes. <b>Art. 17</b> = protección social, jurídica y económica de niños y jóvenes.</NoConfundas>
      <NoConfundas><b>Art. 21</b> = información y consulta. <b>Art. 22</b> = participación en determinación y mejora de condiciones y entorno. <b>Art. 29</b> = información y consulta específicamente ante despidos colectivos.</NoConfundas>
    </section>

    <section className="readerSection" id="s02">
      <div className="readerSectionTitle"><span>02</span><div><small>PARTE II · ARTS. 1–6</small><h2>Trabajo, condiciones, remuneración y derechos colectivos</h2></div></div>

      <Article n="1" title="Derecho al trabajo">
        <P><b>1.</b> Objetivo: nivel de empleo <mark className="term">lo más elevado y estable posible</mark>, con el fin de lograr el pleno empleo.</P>
        <P><b>2.</b> Protección eficaz del derecho a ganarse la vida mediante trabajo <mark className="term">libremente elegido</mark>.</P>
        <P><b>3.</b> Establecer o mantener <mark className="trap">servicios gratuitos de empleo</mark> para todos los trabajadores.</P>
        <P><b>4.</b> Proporcionar o promover orientación, formación y readaptación profesionales adecuadas.</P>
      </Article>

      <Article n="2" title="Derecho a unas condiciones de trabajo equitativas">
        <P><b>1.</b> Duración razonable del horario diario y semanal; reducción progresiva de la semana laboral cuando lo permitan productividad y otros factores.</P>
        <P><b>2.</b> Días festivos pagados.</P>
        <P><b>3.</b> Vacaciones anuales pagadas de <mark className="number">4 semanas como mínimo</mark>.</P>
        <P><b>4.</b> En ocupaciones peligrosas o insalubres: eliminar o reducir riesgos; si no es suficiente, reducción de horas o descansos pagados suplementarios.</P>
        <P><b>5.</b> Reposo semanal coincidente, en lo posible, con el día tradicional de descanso del país o región.</P>
        <P><b>6.</b> Información escrita sobre elementos esenciales del contrato lo antes posible y <mark className="trap">nunca después de 2 meses</mark> desde el inicio.</P>
        <P><b>7.</b> Medidas que tengan en cuenta la naturaleza especial del trabajo nocturno.</P>
      </Article>
      <div className="examBadgeLine"><span>ALTO VALOR DE EXAMEN</span><p>Artículo especialmente sensible a cifras, excepciones o literalidad.</p></div>
      <Trap>El Anexo permite excepciones al art. 2.6 para determinadas relaciones laborales de hasta <b>1 mes</b> y/o hasta <b>8 horas semanales</b>, o de carácter ocasional/específico con causa objetiva.</Trap>

      <Article n="3" title="Derecho a la seguridad e higiene en el trabajo">
        <P>Previa consulta con organizaciones de empleadores y trabajadores:</P>
        <P><b>1.</b> Política nacional coherente de seguridad, higiene y entorno laboral, revisada periódicamente.</P>
        <P><b>2.</b> Reglamentos de seguridad e higiene.</P>
        <P><b>3.</b> Medidas para garantizar su aplicación.</P>
        <P><b>4.</b> Servicios de higiene en el trabajo para todos, con funciones esencialmente <mark className="term">preventivas y de asesoramiento</mark>.</P>
      </Article>

      <Article n="4" title="Derecho a una remuneración equitativa">
        <P><b>1.</b> Remuneración suficiente para un <mark className="term">nivel de vida decoroso</mark>.</P>
        <P><b>2.</b> Incremento de remuneración por horas extraordinarias, <mark className="trap">salvo determinados casos particulares</mark>.</P>
        <P><b>3.</b> Remuneración igual de trabajadores de ambos sexos por <mark className="term">trabajo de igual valor</mark>.</P>
        <P><b>4.</b> Plazo razonable de preaviso al terminar la relación laboral.</P>
        <P><b>5.</b> Retenciones salariales solo en condiciones y límites fijados por norma, convenio colectivo o laudo arbitral.</P>
      </Article>
      <Trap>El Anexo aclara que el art. 4.4 <b>no impide el despido inmediato en caso de infracción grave</b>.</Trap>

      <Article n="5" title="Derecho de sindicación">
        <P>Trabajadores y empleadores pueden constituir organizaciones locales, nacionales o internacionales y adherirse a ellas.</P>
        <P>La legislación nacional <mark className="trap">no debe menoscabar</mark> esta libertad.</P>
        <P>La aplicación a <mark className="actor">cuerpos policiales</mark> se determina por leyes y reglamentos nacionales.</P>
        <P>Respecto de <mark className="actor">fuerzas armadas</mark>, la legislación nacional determina tanto el principio como la medida de aplicación.</P>
      </Article>
      <Exam>Para Guardia Civil este artículo merece atención especial: la Carta trata de forma expresa la aplicación del derecho de sindicación a policía y fuerzas armadas.</Exam>

      <Article n="6" title="Derecho de negociación colectiva">
        <P><b>1.</b> Favorecer la <mark className="term">consulta paritaria</mark>.</P>
        <P><b>2.</b> Promover procedimientos de negociación voluntaria y convenios colectivos.</P>
        <P><b>3.</b> Fomentar conciliación y <mark className="term">arbitraje voluntarios</mark>.</P>
        <P><b>4.</b> Reconocer acciones colectivas, incluido el <mark className="term">derecho de huelga</mark>, sin perjuicio de las obligaciones nacidas de convenios colectivos vigentes.</P>
      </Article>
      <Trap>El Anexo permite que cada Parte regule por ley el ejercicio de la huelga, pero cualquier otra restricción debe poder justificarse conforme al <b>artículo G</b>.</Trap>
    </section>

    <section className="readerSection" id="s03">
      <div className="readerSectionTitle"><span>03</span><div><small>PARTE II · ARTS. 7–10</small><h2>Menores, maternidad, orientación y formación</h2></div></div>

      <Article n="7" title="Derecho de niños y jóvenes a protección">
        <P><b>1.</b> Edad mínima general de trabajo: <mark className="number">15 años</mark>, salvo ciertos <mark className="term">trabajos ligeros</mark> no perjudiciales.</P>
        <P><b>2.</b> Edad mínima de <mark className="number">18 años</mark> para determinadas ocupaciones peligrosas o insalubres.</P>
        <P><b>3.</b> Prohibición de trabajos que priven a menores en edad escolar obligatoria del pleno beneficio de su educación.</P>
        <P><b>4.</b> Limitar la jornada de menores de 18 conforme a su desarrollo y necesidades formativas.</P>
        <P><b>5.</b> Salario equitativo o retribución adecuada para jóvenes y aprendices.</P>
        <P><b>6.</b> La formación profesional dentro de jornada normal y con consentimiento del empleador cuenta como tiempo de trabajo.</P>
        <P><b>7.</b> Vacaciones anuales pagadas mínimas de <mark className="number">4 semanas</mark> para menores de 18.</P>
        <P><b>8.</b> Prohibición del trabajo nocturno de menores de 18, salvo determinados empleos fijados por ley o reglamento.</P>
        <P><b>9.</b> Control médico regular para menores de 18 en ciertos empleos.</P>
        <P><b>10.</b> Protección especial contra peligros físicos y morales.</P>
      </Article>
      <div className="fxMetricRow"><div><strong>15</strong><span>edad mínima general</span></div><div><strong>18</strong><span>ocupaciones peligrosas</span></div><div><strong>4</strong><span>semanas vacaciones</span></div></div>
      <Trap>El Anexo permite trabajos estrictamente necesarios para formación profesional por debajo de la edad del art. 7.2 si se cumplen condiciones de autoridad competente y protección de salud y seguridad.</Trap>

      <Article n="8" title="Derecho de las trabajadoras a la protección de la maternidad">
        <P><b>1.</b> Descanso total mínimo antes y después del parto: <mark className="number">14 semanas</mark>.</P>
        <P><b>2.</b> Protección frente al despido desde la comunicación del embarazo hasta el final del permiso de maternidad.</P>
        <P><b>3.</b> Tiempo libre suficiente para madres lactantes.</P>
        <P><b>4.</b> Regulación del trabajo nocturno de embarazadas, mujeres que hayan dado a luz recientemente o estén amamantando.</P>
        <P><b>5.</b> Prohibición de determinados trabajos subterráneos de minería y otros peligrosos, penosos o insalubres.</P>
      </Article>
      <Trap>El Anexo aclara que la protección del art. 8.2 <b>no es una prohibición absoluta de despedir</b>: prevé excepciones, por ejemplo falta grave, cese de la empresa o expiración del contrato.</Trap>

      <Article n="9" title="Derecho a la orientación profesional">
        <P>Servicio de orientación para todas las personas, incluidas personas con discapacidad, atendiendo a características individuales y posibilidades del mercado de empleo.</P>
        <P>La ayuda debe ser <mark className="trap">gratuita</mark> tanto para jóvenes —incluidos niños en edad escolar— como para adultos.</P>
      </Article>
      <div className="examBadgeLine"><span>ALTO VALOR DE EXAMEN</span><p>Artículo especialmente sensible a cifras, excepciones o literalidad.</p></div>

      <Article n="10" title="Derecho a la formación profesional">
        <P><b>1.</b> Formación técnica y profesional para todas las personas; acceso a enseñanza técnica superior y universitaria sobre la base únicamente de la <mark className="term">aptitud individual</mark>.</P>
        <P><b>2.</b> Sistemas de aprendizaje y formación de jóvenes de ambos sexos.</P>
        <P><b>3.</b> Formación de trabajadores adultos y servicios especiales de reconversión profesional.</P>
        <P><b>4.</b> Reciclaje y reinserción de parados de larga duración.</P>
        <P><b>5.</b> Facilitar el uso de servicios mediante reducción/supresión de tasas, asistencia financiera, inclusión de formación en horario normal en ciertos casos y control de eficacia de sistemas de aprendizaje.</P>
      </Article>
    </section>

    <section className="readerSection" id="s04">
      <div className="readerSectionTitle"><span>04</span><div><small>PARTE II · ARTS. 11–19</small><h2>Salud, protección social, familia y migración</h2></div></div>

      <Article n="11" title="Derecho a la protección de la salud">
        <P><b>1.</b> Eliminar, en lo posible, las causas de salud deficiente.</P>
        <P><b>2.</b> Servicios formativos y de consulta para mejorar la salud y fomentar responsabilidad individual.</P>
        <P><b>3.</b> Prevenir enfermedades epidémicas, endémicas y otras, así como accidentes.</P>
      </Article>

      <Article n="12" title="Derecho a la seguridad social">
        <P><b>1.</b> Establecer o mantener un régimen de seguridad social.</P>
        <P><b>2.</b> Mantener un nivel satisfactorio, al menos equivalente al exigido para ratificar el Código Europeo de Seguridad Social.</P>
        <P><b>3.</b> Esforzarse por elevar progresivamente ese nivel.</P>
        <P><b>4.</b> Igualdad de trato y conservación/restablecimiento de derechos mediante acuerdos y acumulación de periodos de seguro o empleo.</P>
      </Article>

      <Article n="13" title="Derecho a la asistencia social y médica">
        <P><b>1.</b> Asistencia adecuada a quien carezca de recursos suficientes y cuidados necesarios en caso de enfermedad.</P>
        <P><b>2.</b> Recibir asistencia <mark className="trap">no puede producir disminución de derechos políticos o sociales</mark>.</P>
        <P><b>3.</b> Servicios públicos o privados de asesoramiento y ayuda personal.</P>
        <P><b>4.</b> Igualdad con nacionales para nacionales de otras Partes legalmente presentes, en los términos previstos.</P>
      </Article>

      <Article n="14" title="Derecho a beneficiarse de los servicios sociales">
        <P><b>1.</b> Fomentar u organizar servicios de trabajo social para bienestar, desarrollo y adaptación al medio.</P>
        <P><b>2.</b> Estimular la participación de individuos y organizaciones en creación y mantenimiento de esos servicios.</P>
      </Article>

      <Article n="15" title="Personas discapacitadas: autonomía, integración y participación">
        <P><b>1.</b> Orientación, educación y formación profesional en régimen general siempre que sea posible; si no, instituciones especializadas.</P>
        <P><b>2.</b> Acceso al empleo, adaptación de condiciones y, cuando proceda, empleo protegido y servicios especializados.</P>
        <P><b>3.</b> Integración social mediante ayudas técnicas y eliminación de barreras de comunicación y movilidad, con acceso a transporte, vivienda, cultura y ocio.</P>
      </Article>

      <Article n="16" title="Derecho de la familia a protección social, jurídica y económica">
        <P>La familia es <mark className="term">célula fundamental de la sociedad</mark>. Su protección puede articularse mediante prestaciones, medidas fiscales, vivienda adaptada a familias, ayuda a recién casados u otras medidas adecuadas.</P>
      </Article>
      <Trap>El Anexo aclara que la protección del art. 16 incluye también a las <b>familias monoparentales</b>.</Trap>

      <Article n="17" title="Niños y jóvenes: protección social, jurídica y económica">
        <P><b>1.a.</b> Cuidados, asistencia, educación y formación; instituciones o servicios adecuados.</P>
        <P><b>1.b.</b> Protección frente a negligencia, violencia o explotación.</P>
        <P><b>1.c.</b> Protección y ayuda especial del Estado cuando falte temporal o definitivamente apoyo familiar.</P>
        <P><b>2.</b> Educación primaria y secundaria gratuita y fomento de asistencia regular a la escuela.</P>
      </Article>
      <Trap>El Anexo entiende que este artículo se refiere, como regla, a <b>todas las personas menores de 18 años</b>, salvo mayoría anterior conforme a la legislación aplicable.</Trap>

      <Article n="18" title="Derecho a ejercer actividad lucrativa en territorio de otras Partes">
        <P><b>1.</b> Aplicar normativa existente con <mark className="term">espíritu de liberalidad</mark>.</P>
        <P><b>2.</b> Simplificar formalidades y reducir o suprimir tasas y derechos.</P>
        <P><b>3.</b> Liberalizar normas sobre empleo de extranjeros.</P>
        <P><b>4.</b> Reconocer el derecho de los nacionales a salir del país para ejercer actividad lucrativa en otra Parte.</P>
      </Article>
      <Trap>El Anexo especifica que estas disposiciones <b>no se refieren al derecho de entrada</b> en el territorio de otras Partes.</Trap>

      <Article n="19" title="Trabajadores migrantes y sus familias">
        <P><b>1.</b> Servicios gratuitos adecuados e información exacta; medidas contra propaganda engañosa.</P>
        <P><b>2.</b> Facilitar salida, viaje y acogida, con servicios sanitarios y buenas condiciones de higiene.</P>
        <P><b>3.</b> Cooperación entre servicios sociales de países de emigración e inmigración.</P>
        <P><b>4.</b> <mark className="term">Trato no menos favorable</mark> que a nacionales en remuneración/condiciones, afiliación sindical/convenios y alojamiento.</P>
        <P><b>5.</b> Trato no menos favorable en impuestos, tasas y contribuciones relativos al trabajo.</P>
        <P><b>6.</b> Facilitar el reagrupamiento familiar.</P>
        <P><b>7.</b> Trato no menos favorable respecto de acciones judiciales sobre las materias del artículo.</P>
        <P><b>8.</b> No expulsar al residente legal salvo amenaza a seguridad del Estado, orden público o buenas costumbres.</P>
        <P><b>9.</b> Permitir transferencia de ganancias o ahorros dentro de límites legales.</P>
        <P><b>10.</b> Extender protección, cuando proceda, a trabajadores migrantes por cuenta propia.</P>
        <P><b>11.</b> Promover lengua del Estado de acogida.</P>
        <P><b>12.</b> Promover, en lo posible, enseñanza de la lengua materna a hijos del trabajador migrante.</P>
      </Article>
      <Trap>Para reagrupación familiar, el Anexo define “familia del trabajador extranjero” como cónyuge e hijos solteros considerados menores por la ley del Estado receptor y a cargo del trabajador.</Trap>
    </section>

    <section className="readerSection" id="s05">
      <div className="readerSectionTitle"><span>05</span><div><small>PARTE II · ARTS. 20–31</small><h2>Igualdad, empresa, despido, dignidad, pobreza y vivienda</h2></div></div>

      <Article n="20" title="Igualdad de oportunidades y trato sin discriminación por sexo">
        <P><b>a.</b> Acceso al empleo, protección contra despido y reinserción profesional.</P>
        <P><b>b.</b> Orientación, formación, reciclaje y readaptación profesional.</P>
        <P><b>c.</b> Condiciones de empleo y trabajo, incluida remuneración.</P>
        <P><b>d.</b> Desarrollo profesional, incluida promoción.</P>
      </Article>
      <Trap>El Anexo permite determinadas exclusiones y aclara que las medidas de protección de la mujer ligadas a embarazo, parto y periodo posnatal <b>no se consideran discriminatorias</b>.</Trap>

      <Article n="21" title="Derecho a la información y a la consulta">
        <P><b>a.</b> Información regular u oportuna y comprensible sobre situación económica y financiera de la empresa; puede denegarse información perjudicial o exigirse confidencialidad.</P>
        <P><b>b.</b> Consulta oportuna sobre decisiones que puedan afectar sustancialmente a intereses de trabajadores, especialmente empleo.</P>
      </Article>

      <Article n="22" title="Participación en condiciones y entorno de trabajo">
        <P><b>a.</b> Determinación y mejora de condiciones, organización y entorno laboral.</P>
        <P><b>b.</b> Seguridad e higiene.</P>
        <P><b>c.</b> Servicios y facilidades socioculturales.</P>
        <P><b>d.</b> Supervisión del cumplimiento de la reglamentación en estas materias.</P>
      </Article>
      <NoConfundas><b>21</b> = recibir información y ser consultado. <b>22</b> = participar activamente en la determinación y mejora de condiciones.</NoConfundas>

      <Article n="23" title="Personas de edad avanzada: protección social">
        <P>Recursos suficientes y participación activa en vida pública, social y cultural.</P>
        <P>Elegir libremente estilo de vida y mantener vida independiente en entorno habitual el mayor tiempo posible, mediante vivienda y asistencia adecuadas.</P>
        <P>En centros: asistencia apropiada, respeto a la vida privada y participación en decisiones sobre condiciones de vida.</P>
      </Article>

      <Article n="24" title="Protección en caso de despido">
        <P><b>a.</b> No ser despedido sin <mark className="term">razones válidas</mark> relacionadas con aptitud, conducta o necesidades de funcionamiento.</P>
        <P><b>b.</b> Indemnización adecuada u otra reparación apropiada si no existe razón válida.</P>
        <P>Derecho a recurrir ante un organismo imparcial.</P>
      </Article>
      <Trap>El Anexo enumera motivos que <b>no son válidos</b> para despedir: afiliación/actividad sindical, ser representante, reclamar contra el empleador, raza/sexo/estado civil/responsabilidades familiares/embarazo/religión/opinión/origen, permisos de maternidad/paternidad y ausencia temporal por enfermedad o lesión.</Trap>

      <Article n="25" title="Tutela de créditos ante insolvencia del empleador">
        <P>Los créditos derivados de contratos o relaciones laborales deben quedar garantizados por una institución de garantía u otro medio efectivo.</P>
      </Article>
      <Exam>El Anexo añade mínimos muy testables: salarios de al menos <b>3 meses</b> en sistema de créditos privilegiados o <b>8 semanas</b> en sistema de garantía, además de vacaciones devengadas y otros permisos remunerados en los términos previstos.</Exam>

      <Article n="26" title="Dignidad en el trabajo">
        <P><b>1.</b> Sensibilización, información, prevención y protección frente al acoso sexual en el trabajo.</P>
        <P><b>2.</b> Prevención y protección frente a actos censurables o explícitamente hostiles y ofensivos dirigidos reiteradamente contra un trabajador.</P>
      </Article>
      <Trap>El Anexo aclara que el art. 26 <b>no obliga necesariamente a promulgar legislación</b> y que el párrafo 2 no abarca el acoso sexual, porque éste está tratado en el párrafo 1.</Trap>

      <Article n="27" title="Trabajadores con responsabilidades familiares">
        <P><b>1.</b> Medidas para acceso, permanencia y retorno al empleo; condiciones de trabajo y seguridad social; servicios de cuidado infantil.</P>
        <P><b>2.</b> Posibilidad de permiso parental posterior al permiso de maternidad, con duración y condiciones fijadas internamente.</P>
        <P><b>3.</b> Las responsabilidades familiares <mark className="trap">no pueden constituir por sí mismas una razón válida para el despido</mark>.</P>
      </Article>

      <Article n="28" title="Representantes de trabajadores: protección y facilidades">
        <P><b>a.</b> Protección efectiva frente a actos perjudiciales, incluido despido, motivados por su condición o actividad representativa.</P>
        <P><b>b.</b> Facilidades apropiadas para desempeñar funciones rápida y eficazmente.</P>
      </Article>

      <Article n="29" title="Información y consulta en despidos colectivos">
        <P>Los empleadores deben informar y consultar oportunamente a representantes <mark className="term">antes</mark> de los despidos colectivos sobre posibilidades de evitarlos, limitar su número y mitigar sus consecuencias, incluida recolocación o reconversión.</P>
      </Article>

      <Article n="30" title="Protección contra pobreza y exclusión social">
        <P><b>a.</b> Medidas globales y coordinadas para acceso efectivo a empleo, vivienda, formación, enseñanza, cultura y asistencia social y médica.</P>
        <P><b>b.</b> Revisión y adaptación de las medidas cuando sea necesario.</P>
      </Article>

      <Article n="31" title="Derecho a la vivienda">
        <P><b>1.</b> Favorecer acceso a vivienda de calidad suficiente.</P>
        <P><b>2.</b> Prevenir y paliar la carencia de hogar con vistas a eliminarla progresivamente.</P>
        <P><b>3.</b> Hacer asequible el precio de la vivienda a quienes no dispongan de recursos suficientes.</P>
      </Article>
      <div className="examBadgeLine"><span>ALTO VALOR DE EXAMEN</span><p>Artículo especialmente sensible a cifras, excepciones o literalidad.</p></div>
    </section>

    <section className="readerSection" id="s06">
      <div className="readerSectionTitle"><span>06</span><div><small>PARTES III Y IV</small><h2>Obligaciones, vínculos, supervisión y reclamaciones colectivas</h2></div></div>

      <Article n="A" title="Obligaciones">
        <P><b>1.a.</b> Considerar la Parte I como declaración de objetivos.</P>
        <P><b>1.b.</b> Quedar obligada por al menos <mark className="number">6 de 9 artículos núcleo</mark>: <b>1, 5, 6, 7, 12, 13, 16, 19 y 20</b>.</P>
        <P><b>1.c.</b> El total aceptado no puede ser inferior a <mark className="number">16 artículos</mark> o <mark className="number">63 párrafos numerados</mark>.</P>
        <P><b>2.</b> Notificación al Secretario General al depositar el instrumento.</P>
        <P><b>3.</b> Pueden asumirse posteriormente artículos o párrafos adicionales; producen efectos el primer día del mes siguiente tras expirar <mark className="number">1 mes</mark> desde la notificación.</P>
        <P><b>4.</b> Cada Parte dispondrá de un sistema de inspección del trabajo adecuado.</P>
      </Article>
      <div className="fxMetricRow"><div><strong>6/9</strong><span>núcleo</span></div><div><strong>16</strong><span>artículos mínimo</span></div><div><strong>63</strong><span>párrafos mínimo</span></div><div><strong>1 mes</strong><span>efecto ulterior</span></div></div>

      <Article n="B" title="Vínculos con la Carta original y el Protocolo de 1988">
        <P>No puede ratificarse la revisada aceptando menos que las disposiciones correspondientes a las ya asumidas bajo la Carta original o el Protocolo.</P>
        <P>Al entrar en vigor una obligación de la revisada, deja de aplicarse la disposición correspondiente del instrumento anterior para esa Parte.</P>
      </Article>

      <Article n="C" title="Supervisión">
        <P>Las obligaciones jurídicas de la Carta revisada quedan sometidas a la <mark className="term">misma supervisión que la Carta Social Europea</mark>.</P>
      </Article>

      <Article n="D" title="Reclamaciones colectivas">
        <P><b>1.</b> El procedimiento del Protocolo Adicional de reclamaciones colectivas se aplica a los Estados que lo hayan ratificado.</P>
        <P><b>2.</b> Un Estado no vinculado por el Protocolo puede aceptar este mecanismo mediante notificación al Secretario General.</P>
      </Article>
      <Exam>España declaró expresamente al ratificar la Carta revisada que acepta la supervisión mediante el procedimiento de <b>reclamaciones colectivas</b>.</Exam>
    </section>

    <section className="readerSection" id="s07">
      <div className="readerSectionTitle"><span>07</span><div><small>PARTE V</small><h2>No discriminación, suspensión, restricciones, aplicación y enmiendas</h2></div></div>

      <Article n="E" title="No discriminación">
        <P>Disfrute de derechos <mark className="trap">sin discriminación alguna</mark>, en particular por raza, color, sexo, lengua, religión, opiniones, extracción u origen social, salud, minoría nacional, nacimiento u otra circunstancia.</P>
      </Article>
      <Trap>El Anexo aclara que una diferencia de trato basada en un <b>motivo objetivo y razonable</b> no se considera discriminatoria.</Trap>

      <Article n="F" title="Suspensión en guerra o peligro público">
        <P><b>1.</b> En guerra u otro peligro público que amenace la vida de la nación pueden suspenderse obligaciones si las medidas son <mark className="term">estrictamente proporcionales</mark> y compatibles con el Derecho internacional.</P>
        <P><b>2.</b> Debe informarse plenamente al Secretario General, en plazo razonable, de medidas, motivos y cese.</P>
      </Article>

      <Article n="G" title="Restricciones">
        <P><b>1.</b> Solo restricciones previstas en Partes I–II o establecidas por ley y necesarias en sociedad democrática para derechos de terceros, orden público, seguridad nacional, salud pública o buenas costumbres.</P>
        <P><b>2.</b> No pueden aplicarse para una finalidad distinta de aquella para la que fueron previstas.</P>
      </Article>

      <Article n="H" title="Relación con Derecho interno y acuerdos internacionales">
        <P>La Carta no afecta a normas internas o internacionales que concedan un <mark className="term">trato más favorable</mark> a las personas protegidas.</P>
      </Article>

      <Article n="I" title="Aplicación de los compromisos">
        <P><b>1.</b> Arts. 1–31 mediante: leyes/reglamentos; acuerdos entre empleadores y trabajadores; combinación; u otros medios apropiados.</P>
        <P><b>2.</b> Determinados compromisos se consideran cumplidos si se aplican a la <mark className="term">gran mayoría de los trabajadores interesados</mark>.</P>
      </Article>
      <Exam>El art. I.2 cita expresamente: art. 2.1–5 y 7; art. 7.4, 6 y 7; art. 10.1, 2, 3 y 5; y arts. 21 y 22.</Exam>

      <Article n="J" title="Enmiendas">
        <P><b>1–2.</b> Propuesta, examen por Comité Gubernamental, aprobación por Comité de Ministros previa consulta a Asamblea Parlamentaria y comunicación a las Partes.</P>
        <P><b>3.</b> Enmiendas a Partes I–II: entrada en vigor inicial tras aceptación de <mark className="number">3 Partes</mark>, con la regla del primer día del mes siguiente tras expirar un mes.</P>
        <P><b>4.</b> Enmiendas a Partes III–VI: requieren aceptación de <mark className="number">todas las Partes</mark>.</P>
      </Article>
    </section>

    <section className="readerSection" id="s08">
      <div className="readerSectionTitle"><span>08</span><div><small>PARTE VI</small><h2>Firma, territorio, denuncia, Anexo y notificaciones</h2></div></div>

      <Article n="K" title="Firma, ratificación y entrada en vigor">
        <P><b>1.</b> Abierta a firma de Estados miembros del Consejo de Europa. Ratificación, aceptación o aprobación; depósito ante Secretario General.</P>
        <P><b>2.</b> Entrada en vigor general tras consentimiento de <mark className="number">3 Estados miembros</mark>, el primer día del mes siguiente tras expirar un mes.</P>
        <P><b>3.</b> Para Estados que se incorporen después, misma regla temporal desde el depósito.</P>
      </Article>

      <Article n="L" title="Aplicación territorial">
        <P><b>1.</b> Aplicación al territorio metropolitano de cada Parte.</P>
        <P><b>2.</b> Puede extenderse total o parcialmente a territorios no metropolitanos mediante notificación al Secretario General, indicando artículos/párrafos aceptados.</P>
        <P><b>3.</b> Efectos: primer día del mes siguiente a la expiración de <mark className="number">1 mes</mark> desde recepción de la notificación.</P>
        <P><b>4.</b> Posible aceptación posterior de obligaciones adicionales para esos territorios, con la misma regla temporal.</P>
      </Article>

      <Article n="M" title="Denuncia">
        <P><b>1.</b> No puede denunciarse hasta transcurridos <mark className="number">5 años</mark> desde la entrada en vigor para esa Parte; después, periodos ulteriores de <mark className="number">2 años</mark>; preaviso de <mark className="number">6 meses</mark>.</P>
        <P><b>2.</b> Puede denunciarse un artículo/párrafo aceptado solo si se mantienen al menos <mark className="number">16 artículos</mark> o <mark className="number">63 párrafos</mark> y siguen incluidos los artículos núcleo del art. A.</P>
        <P><b>3.</b> También cabe denuncia respecto de territorios comprendidos en declaraciones del art. L.</P>
      </Article>
      <Trap>Secuencia de denuncia: <b>5 años → periodos ulteriores de 2 años → aviso 6 meses</b>.</Trap>

      <Article n="N" title="Anexo">
        <P>El Anexo a la Carta forma <mark className="term">parte integrante</mark> de la misma.</P>
      </Article>

      <Article n="O" title="Notificaciones">
        <P>El <mark className="actor">Secretario General del Consejo de Europa</mark> notifica a Estados miembros y al Director General de la Oficina Internacional del Trabajo: firmas, depósitos, entradas en vigor, declaraciones, enmiendas, denuncias y demás actos o comunicaciones.</P>
      </Article>
    </section>

    <section className="readerSection" id="s09">
      <div className="readerSectionTitle"><span>09</span><div><small>ANEXO · PARTE INTEGRANTE</small><h2>Reglas interpretativas que cambian respuestas</h2></div></div>

      <p>El Anexo no es material accesorio. El propio artículo N declara que forma parte integrante de la Carta. Para test, varias de sus reglas son especialmente útiles.</p>

      <div className="annexGrid">
        <div><b>Ámbito personal</b><span>Arts. 1–17 y 20–31: extranjeros nacionales de otras Partes que residan legalmente o trabajen habitualmente, con las reglas de los arts. 18 y 19.</span></div>
        <div><b>Refugiados</b><span>Trato más favorable posible y nunca inferior al debido por la Convención de Ginebra y otros acuerdos aplicables.</span></div>
        <div><b>Apátridas</b><span>Regla equivalente conforme a la Convención de Nueva York de 1954.</span></div>
        <div><b>Art. 2.6</b><span>Posibles exclusiones para relaciones de hasta 1 mes y/o hasta 8 horas semanales, o relaciones ocasionales/específicas justificadas.</span></div>
        <div><b>Art. 4.4</b><span>El preaviso no prohíbe despido inmediato por infracción grave.</span></div>
        <div><b>Art. 6.4</b><span>El derecho de huelga puede regularse por ley; restricciones adicionales deben superar el art. G.</span></div>
        <div><b>Art. 8.2</b><span>La protección frente al despido durante maternidad no es absoluta.</span></div>
        <div><b>Art. 16</b><span>Incluye familias monoparentales.</span></div>
        <div><b>Art. 17</b><span>Regla general: personas menores de 18 años.</span></div>
        <div><b>Art. 19.6</b><span>Familia: cónyuge e hijos solteros menores según la ley receptora y a cargo.</span></div>
        <div><b>Arts. 21–22</b><span>Define representantes, legislación/práctica nacionales y empresa; permite exclusiones en ciertos supuestos.</span></div>
        <div><b>Art. 24</b><span>Define despido y enumera motivos que no son razones válidas.</span></div>
        <div><b>Art. 25</b><span>Mínimos de créditos: 3 meses o 8 semanas según sistema, además de vacaciones y permisos retribuidos.</span></div>
        <div><b>Art. 26</b><span>No obliga necesariamente a legislar; el párrafo 2 no abarca acoso sexual.</span></div>
        <div><b>Art. E</b><span>Diferencia de trato por motivo objetivo y razonable no se considera discriminatoria.</span></div>
      </div>

      <Exam>En una preparación completa, el <b>Anexo debe estudiarse junto al artículo correspondiente</b>. Separarlo mentalmente del articulado provoca errores en preguntas de excepción.</Exam>
    </section>

    <section className="examVocabulary" id="s10">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
      <h2>Literalidad que debes reconocer sin dudar</h2>
      <div className="vocabGrid">
        <div><strong>nivel de vida decoroso</strong><span>Art. 4 · remuneración.</span></div>
        <div><strong>consulta paritaria</strong><span>Art. 6 · negociación colectiva.</span></div>
        <div><strong>trabajos ligeros</strong><span>Art. 7 · excepción a los 15 años.</span></div>
        <div><strong>aptitud individual</strong><span>Art. 10 · acceso a enseñanza técnica superior/universitaria.</span></div>
        <div><strong>célula fundamental de la sociedad</strong><span>Art. 16 · familia.</span></div>
        <div><strong>espíritu de liberalidad</strong><span>Art. 18 · actividad lucrativa.</span></div>
        <div><strong>trato no menos favorable</strong><span>Art. 19 · migrantes.</span></div>
        <div><strong>razones válidas</strong><span>Art. 24 · despido.</span></div>
        <div><strong>estrictamente proporcionales</strong><span>Art. F · suspensión.</span></div>
        <div><strong>trato más favorable</strong><span>Art. H · otras normas.</span></div>
        <div><strong>gran mayoría</strong><span>Art. I · aplicación.</span></div>
        <div><strong>parte integrante</strong><span>Art. N · Anexo.</span></div>
      </div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MATRIZ DE NÚMEROS</div>
      <h2>Las cifras que no puedes fallar</h2>
      <div className="examMatrixGrid">
        <div><span>Vacaciones generales</span><b>4 semanas</b><small>art. 2.3</small></div>
        <div><span>Información contrato</span><b>2 meses</b><small>art. 2.6</small></div>
        <div><span>Trabajo general</span><b>15 años</b><small>art. 7.1</small></div>
        <div><span>Trabajo peligroso</span><b>18 años</b><small>art. 7.2</small></div>
        <div><span>Vacaciones menores</span><b>4 semanas</b><small>art. 7.7</small></div>
        <div><span>Maternidad</span><b>14 semanas</b><small>art. 8.1</small></div>
        <div><span>Núcleo ratificación</span><b>6 de 9</b><small>art. A</small></div>
        <div><span>Mínimo total</span><b>16 / 63</b><small>artículos / párrafos</small></div>
        <div><span>Enmiendas I–II</span><b>3 Partes</b><small>art. J</small></div>
        <div><span>Denuncia</span><b>5 · 2 · 6</b><small>años · años · meses</small></div>
        <div><span>Anexo art. 2.6</span><b>1 mes / 8 h</b><small>posible exclusión</small></div>
        <div><span>Insolvencia</span><b>3 meses / 8 sem.</b><small>Anexo art. 25</small></div>
      </div>
    </section>

    <section className="examDrill">
      <div className="examDrillHead"><Brain size={18}/><div><span className="eyebrow">REPASO DE EXAMEN</span><h2>25 preguntas-trampa del bloque 1.4</h2></div></div>
      <ol>
        <li><b>¿Dónde y cuándo se hizo la Carta revisada?</b><span>Estrasburgo, 3 de mayo de 1996.</span></li>
        <li><b>¿Cuándo entró en vigor para España?</b><span>1 de julio de 2021.</span></li>
        <li><b>¿Cuántos derechos/principios enumera la Parte I?</b><span>31.</span></li>
        <li><b>¿Vacaciones anuales pagadas mínimas del art. 2?</b><span>4 semanas.</span></li>
        <li><b>¿Máximo para informar por escrito de aspectos esenciales del contrato?</b><span>2 meses desde el inicio.</span></li>
        <li><b>¿Qué expresión usa el art. 4 sobre suficiencia salarial?</b><span>Nivel de vida decoroso.</span></li>
        <li><b>¿La sindicación de cuerpos policiales queda automáticamente excluida?</b><span>No. Su aplicación se determina por leyes y reglamentos nacionales.</span></li>
        <li><b>¿Qué cuatro ideas encadena el art. 6?</b><span>Consulta, negociación, conciliación/arbitraje y acciones colectivas/huelga.</span></li>
        <li><b>¿Edad mínima general de trabajo?</b><span>15 años.</span></li>
        <li><b>¿Edad para ciertas ocupaciones peligrosas?</b><span>18 años.</span></li>
        <li><b>¿Vacaciones mínimas de menores de 18?</b><span>4 semanas.</span></li>
        <li><b>¿Descanso mínimo total de maternidad?</b><span>14 semanas.</span></li>
        <li><b>¿La orientación profesional del art. 9 es gratuita?</b><span>Sí, para jóvenes y adultos.</span></li>
        <li><b>¿Criterio de acceso a enseñanza técnica superior/universitaria en art. 10?</b><span>Aptitud individual.</span></li>
        <li><b>¿El art. 16 incluye familias monoparentales?</b><span>Sí, según el Anexo.</span></li>
        <li><b>¿El art. 18 reconoce por sí mismo derecho de entrada en otro Estado?</b><span>No; el Anexo lo excluye.</span></li>
        <li><b>¿Qué fórmula usa el art. 19 para migrantes?</b><span>Trato no menos favorable.</span></li>
        <li><b>¿Diferencia esencial entre arts. 21 y 22?</b><span>21 información/consulta; 22 participación en determinación y mejora.</span></li>
        <li><b>¿Qué artículo regula protección ante despido?</b><span>24.</span></li>
        <li><b>¿Qué artículo regula información/consulta en despido colectivo?</b><span>29.</span></li>
        <li><b>¿Compromiso núcleo mínimo del art. A?</b><span>6 de 9.</span></li>
        <li><b>¿Mínimo global?</b><span>16 artículos o 63 párrafos numerados.</span></li>
        <li><b>¿España acepta reclamaciones colectivas?</b><span>Sí, mediante declaración vinculada al art. D.2.</span></li>
        <li><b>¿Secuencia temporal de denuncia?</b><span>5 años; periodos posteriores de 2 años; preaviso de 6 meses.</span></li>
        <li><b>¿El Anexo forma parte de la Carta?</b><span>Sí. El art. N dice que forma parte integrante.</span></li>
      </ol>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">CIERRE DEL BLOQUE 1.4</div>
      <h2>Lo que debe quedar fijado</h2>
      <div className="summaryGrid">
        <div><span>Estructura</span><strong>6 Partes + Anexo</strong></div>
        <div><span>Parte I / II</span><strong>31 derechos / 31 artículos</strong></div>
        <div><span>Menores</span><strong>15 · 18 · 4 semanas</strong></div>
        <div><span>Maternidad</span><strong>14 semanas</strong></div>
        <div><span>Art. A</span><strong>6/9 · 16/63</strong></div>
        <div><span>Denuncia</span><strong>5 años · 2 años · 6 meses</strong></div>
      </div>
    </section>

    <div className="readerNext split">
      <Link href="/app/temario/tema-1/1-3"><ArrowLeft size={16}/> 1.3 · TEDH</Link>
      <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.5 · PIDESC</h3><p>Pacto Internacional de Derechos Económicos, Sociales y Culturales.</p></div>
      <Link href="/app/temario/tema-1/1-5">Continuar <ArrowRight size={16}/></Link>
    </div>
   </article>
  </div>
 </div>
}