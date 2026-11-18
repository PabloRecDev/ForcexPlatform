import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Bookmark, Clock3, FileText, Highlighter, ListChecks,
  ShieldCheck, AlertTriangle, Brain, Target, Scale, BookOpenCheck
} from 'lucide-react';

const sections=[
  ['00','Ficha normativa','Vigencia y estructura'],
  ['01','Libre determinación','Art. 1'],
  ['02','Obligaciones generales','Arts. 2–5'],
  ['03','Trabajo y derechos laborales','Arts. 6–8'],
  ['04','Seguridad social y familia','Arts. 9–10'],
  ['05','Nivel de vida, salud y educación','Arts. 11–14'],
  ['06','Cultura y ciencia','Art. 15'],
  ['07','Sistema de informes','Arts. 16–25'],
  ['08','Firma, entrada en vigor y enmiendas','Arts. 26–31'],
  ['09','Repaso ForceX','Números · trampas · test'],
];

function Article({n,title,children}:{n:string,title:string,children:React.ReactNode}) {
 return <section id={"art-"+n.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className="fxArticle examArticle fullArticle"><div className="fxArticleLabel">ARTÍCULO {n} · {title}</div><div>{children}</div></section>
}
function P({children}:{children:React.ReactNode}) { return <p className="articlePoint">{children}</p> }
function Trap({children}:{children:React.ReactNode}) { return <div className="fxCallout trapBox"><div><AlertTriangle size={16}/><strong>TRAMPA DE TEST</strong></div><p>{children}</p></div> }
function Exam({children}:{children:React.ReactNode}) { return <div className="fxCallout exam"><div><Target size={16}/><strong>DATO DE EXAMEN</strong></div><p>{children}</p></div> }
function NoConfundas({children}:{children:React.ReactNode}) { return <div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p>{children}</p></div> }

export default function Page(){
 return <div className="temaMaster">
  <div className="temaMasterTop">
   <Link href="/app/temario/tema-1/1-4" className="backToLibrary"><ArrowLeft size={14}/> Bloque 1.4</Link></div>

  <section className="temaHero compact">
   <div>
    <div className="eyebrow">TEMA 1 · BLOQUE 1.5</div>
    <h1>Pacto Internacional de Derechos Económicos, Sociales y Culturales</h1>
    <p>PIDESC completo: 31 artículos, derechos materiales, obligaciones de los Estados, sistema de informes, reglas de entrada en vigor y enmiendas.</p>
    <div className="temaMeta">
      <span><FileText size={14}/> 5 Partes · 31 artículos</span>
      <span><BookOpenCheck size={14}/> Fuente oficial BOE + ONU</span>
      
    </div>
   </div>
   <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.5</strong><small>de 13 bloques del Tema 1</small></div></section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.5 · PIDESC</strong></div>
    <nav>{sections.map((s,i)=><a key={s[0]} href={'#s'+s[0]} className={i===0?'active':''}>{s[1]} · {s[2]}</a>)}</nav>
    <div className="readerNavFoot"><span>Fuente maestra</span><b>BOE · PIDESC</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.5 · VERSIÓN INTEGRAL · FORCEX</div>
      <h1>PIDESC</h1>
      <p>En este bloque el examen puede moverse entre <b>derechos materiales</b> y <b>mecanismos de aplicación</b>. Hay que clavar artículos, verbos, listas, plazos, mayorías y órganos.</p>
      <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>

      <section className="colorCode">
        <div className="colorCodeHead"><div><span className="eyebrow">CÓDIGO DE COLORES FORCEX</span><h3>Lee buscando quién, cuánto y con qué límite</h3></div><small>Mismo significado en todo el temario</small></div>
        <div className="colorCodeGrid">
          <div className="colorItem actor"><span className="swatch"/><div><strong>VERDE · SUJETO / ÓRGANO</strong><p>Estados Partes, ECOSOC, Asamblea General, Secretario General.</p></div></div>
          <div className="colorItem number"><span className="swatch"/><div><strong>DORADO · CIFRA / PLAZO / MAYORÍA</strong><p>2 años · 1 año · 35 instrumentos · 3 meses · 1/3 · 2/3.</p></div></div>
          <div className="colorItem trap"><span className="swatch"/><div><strong>ROJO · NEGACIÓN / LÍMITE</strong><p>Únicamente · no podrá · sin discriminación · ningún caso.</p></div></div>
          <div className="colorItem term"><span className="swatch"/><div><strong>AZUL · LITERALIDAD</strong><p>Libre determinación · beneficio recíproco · ocupación plena y productiva.</p></div></div>
        </div>
      </section>
    </header>

    <section className="readerSection" id="s00">
      <div className="readerSectionTitle"><span>00</span><div><small>FICHA NORMATIVA</small><h2>Qué norma estás estudiando</h2></div></div>
      <div className="sourceStatus">
        <div><span>ADOPCIÓN</span><strong>16 diciembre 1966</strong></div>
        <div><span>ENTRADA EN VIGOR INTERNACIONAL</span><strong>3 enero 1976</strong></div>
        <div><span>RATIFICACIÓN ESPAÑA</span><strong>13 abril 1977</strong></div>
        <div><span>ENTRADA EN VIGOR ESPAÑA</span><strong>27 julio 1977</strong></div>
      </div>
      <p>El Pacto fue adoptado por la Asamblea General mediante la Resolución <mark className="term">2200 A (XXI)</mark> de 16 de diciembre de 1966. El texto consta de <mark className="number">31 artículos</mark> distribuidos en <mark className="number">5 Partes</mark>.</p>
      <div className="fxCallout key"><div><BookOpenCheck size={16}/><strong>QUÉ HAY QUE ESTUDIAR</strong></div><p>El núcleo del bloque es el <b>texto del Pacto</b>: 31 artículos distribuidos en 5 Partes. El objetivo no es memorizar contexto histórico innecesario, sino dominar derechos, obligaciones, órganos, plazos, mayorías y cláusulas finales.</p></div>
      <NoConfundas>El <b>PIDESC</b> no debe mezclarse con el PIDCP: comparten fecha de adopción y varias fórmulas, pero regulan derechos distintos y tienen una estructura de control diferente.</NoConfundas>
    </section>

    <section className="readerSection">
      <div className="readerSectionTitle"><span>★</span><div><small>MAPA DEL BLOQUE</small><h2>Cómo se organiza el PIDESC</h2></div></div>
      <div className="studyBand">
        <div><span>PARTE I</span><strong>Art. 1</strong><p>Libre determinación de los pueblos.</p></div>
        <div><span>PARTE II</span><strong>Arts. 2–5</strong><p>Obligaciones generales, igualdad, límites y salvaguardias.</p></div>
        <div><span>PARTE III</span><strong>Arts. 6–15</strong><p>Derechos económicos, sociales y culturales.</p></div>
        <div><span>PARTES IV–V</span><strong>Arts. 16–31</strong><p>Informes, cooperación, firma, entrada en vigor y enmiendas.</p></div>
      </div>
      <Exam>La estructura se memoriza mejor como <b>1 / 4 / 10 / 10 / 6 artículos</b> por Partes I–V.</Exam>
    </section>

    <section className="readerSection" id="s01">
      <div className="readerSectionTitle"><span>01</span><div><small>PARTE I · ART. 1</small><h2>Libre determinación de los pueblos</h2></div></div>
      <Article n="1" title="Derecho de libre determinación">
        <P><b>1.</b> <mark className="actor">Todos los pueblos</mark> tienen derecho de <mark className="term">libre determinación</mark>: establecen libremente su condición política y proveen a su desarrollo económico, social y cultural.</P>
        <P><b>2.</b> Pueden disponer libremente de sus riquezas y recursos naturales, sin perjuicio de obligaciones derivadas de cooperación económica internacional basada en el <mark className="term">principio de beneficio recíproco</mark> y del Derecho internacional.</P>
        <P><mark className="trap">En ningún caso podrá privarse a un pueblo de sus propios medios de subsistencia.</mark></P>
        <P><b>3.</b> Los Estados Partes, incluidos quienes administren territorios no autónomos y territorios en fideicomiso, promoverán y respetarán este derecho conforme a la Carta de la ONU.</P>
      </Article>
      <Trap>El titular del art. 1 es <b>“todos los pueblos”</b>, no “toda persona”.</Trap>
    </section>

    <section className="readerSection" id="s02">
      <div className="readerSectionTitle"><span>02</span><div><small>PARTE II · ARTS. 2–5</small><h2>Obligaciones generales y límites</h2></div></div>
      <Article n="2" title="Obligación de adoptar medidas">
        <P><b>1.</b> Los Estados Partes deben adoptar medidas, individualmente y mediante asistencia/cooperación internacional, especialmente económica y técnica, <mark className="term">hasta el máximo de los recursos de que dispongan</mark>, para lograr <mark className="term">progresivamente</mark> la plena efectividad de los derechos, por todos los medios apropiados, incluida especialmente la legislación.</P>
        <P><b>2.</b> Garantía de ejercicio <mark className="trap">sin discriminación alguna</mark> por raza, color, sexo, idioma, religión, opinión política u otra, origen nacional/social, posición económica, nacimiento u otra condición social.</P>
        <P><b>3.</b> Los países en desarrollo pueden determinar en qué medida garantizarán los derechos económicos a personas que no sean nacionales, teniendo en cuenta derechos humanos y economía nacional.</P>
      </Article>
      <Exam>Art. 2.1: tres expresiones muy testables juntas: <b>máximo de recursos disponibles + progresivamente + todos los medios apropiados</b>.</Exam>

      <Article n="3" title="Igualdad entre hombres y mujeres">
        <P>Los Estados Partes se comprometen a asegurar a hombres y mujeres <mark className="term">igual título</mark> a gozar de todos los derechos económicos, sociales y culturales del Pacto.</P>
      </Article>

      <Article n="4" title="Limitaciones">
        <P>Los derechos solo pueden someterse a limitaciones <mark className="trap">determinadas por ley</mark>, compatibles con su naturaleza y con el <mark className="trap">exclusivo objeto</mark> de promover el bienestar general en una sociedad democrática.</P>
      </Article>

      <Article n="5" title="Cláusula de salvaguardia">
        <P><b>1.</b> Nada puede interpretarse como reconocimiento de derecho a Estado, grupo o individuo para destruir derechos o limitarlos más de lo previsto.</P>
        <P><b>2.</b> No puede restringirse o menoscabarse un derecho fundamental reconocido por leyes, convenciones, reglamentos o costumbres alegando que el Pacto no lo reconoce o lo reconoce en menor grado.</P>
      </Article>
      <NoConfundas><b>Art. 4</b> permite ciertas limitaciones bajo condiciones. <b>Art. 5</b> impide utilizar el Pacto como excusa para destruir o reducir derechos.</NoConfundas>
    </section>

    <section className="readerSection" id="s03">
      <div className="readerSectionTitle"><span>03</span><div><small>PARTE III · ARTS. 6–8</small><h2>Trabajo, condiciones laborales y derechos sindicales</h2></div></div>

      <Article n="6" title="Derecho a trabajar">
        <P><b>1.</b> Derecho a tener oportunidad de ganarse la vida mediante trabajo <mark className="term">libremente escogido o aceptado</mark>.</P>
        <P><b>2.</b> Medidas: orientación y formación técnico-profesional; programas, normas y técnicas para desarrollo económico, social y cultural constante; <mark className="term">ocupación plena y productiva</mark>; respeto a libertades políticas y económicas fundamentales.</P>
      </Article>

      <Article n="7" title="Condiciones de trabajo equitativas y satisfactorias">
        <P><b>a.i.</b> Salario equitativo e <mark className="term">igual por trabajo de igual valor</mark>, sin distinciones; mujeres con condiciones no inferiores y salario igual por trabajo igual.</P>
        <P><b>a.ii.</b> Condiciones de existencia dignas para trabajadores y familias.</P>
        <P><b>b.</b> Seguridad e higiene en el trabajo.</P>
        <P><b>c.</b> Igual oportunidad de promoción, atendiendo únicamente a <mark className="term">tiempo de servicio y capacidad</mark>.</P>
        <P><b>d.</b> Descanso, tiempo libre, limitación razonable de jornada, vacaciones periódicas pagadas y remuneración de días festivos.</P>
      </Article>

      <Article n="8" title="Derechos sindicales y huelga">
        <P><b>1.a.</b> Derecho a fundar sindicatos y afiliarse al de elección, sujeto a estatutos; restricciones solo legales y necesarias en sociedad democrática por seguridad nacional, orden público o derechos/libertades ajenos.</P>
        <P><b>1.b.</b> Sindicatos: federaciones/confederaciones nacionales y organizaciones internacionales.</P>
        <P><b>1.c.</b> Funcionamiento sindical sin obstáculos salvo límites legales necesarios.</P>
        <P><b>1.d.</b> <mark className="term">Derecho de huelga</mark>, ejercido conforme a las leyes de cada país.</P>
        <P><b>2.</b> Se permiten restricciones legales para miembros de <mark className="actor">fuerzas armadas, policía o administración del Estado</mark>.</P>
        <P><b>3.</b> El Pacto no permite menoscabar las garantías del Convenio OIT de 1948 sobre libertad sindical.</P>
      </Article>
      <Trap>El art. 8 menciona expresamente <b>fuerzas armadas, policía y administración del Estado</b>. No añade más categorías.</Trap>
    </section>

    <section className="readerSection" id="s04">
      <div className="readerSectionTitle"><span>04</span><div><small>PARTE III · ARTS. 9–10</small><h2>Seguridad social, familia, maternidad y menores</h2></div></div>

      <Article n="9" title="Derecho a la seguridad social">
        <P>Derecho de toda persona a la seguridad social, <mark className="term">incluso al seguro social</mark>.</P>
      </Article>

      <Article n="10" title="Protección de la familia, madres y menores">
        <P><b>1.</b> La familia, <mark className="term">elemento natural y fundamental de la sociedad</mark>, debe recibir la más amplia protección y asistencia posibles. Matrimonio con libre consentimiento de futuros cónyuges.</P>
        <P><b>2.</b> Protección especial de madres durante periodo razonable antes y después del parto; madres trabajadoras con licencia remunerada o prestaciones adecuadas de seguridad social.</P>
        <P><b>3.</b> Protección especial de niños y adolescentes, sin discriminación por filiación u otra condición; protección contra explotación económica/social; trabajos nocivos sancionados por ley; establecimiento de límites de edad para trabajo asalariado infantil.</P>
      </Article>
      <NoConfundas>PIDESC art. 10 habla de un <b>“periodo de tiempo razonable”</b> para maternidad; no fija aquí una cifra concreta de semanas como hacía la Carta Social Europea revisada.</NoConfundas>
    </section>

    <section className="readerSection" id="s05">
      <div className="readerSectionTitle"><span>05</span><div><small>PARTE III · ARTS. 11–14</small><h2>Nivel de vida, salud y educación</h2></div></div>

      <Article n="11" title="Nivel de vida adecuado y protección contra el hambre">
        <P><b>1.</b> Nivel de vida adecuado para persona y familia: <mark className="term">alimentación, vestido y vivienda adecuados</mark> y mejora continua de condiciones de existencia.</P>
        <P><b>2.</b> Derecho fundamental a estar protegido contra el hambre. Medidas para mejorar producción, conservación y distribución de alimentos y asegurar distribución equitativa mundial atendiendo a países importadores y exportadores.</P>
      </Article>

      <Article n="12" title="Derecho a la salud">
        <P><b>1.</b> Derecho al <mark className="term">más alto nivel posible de salud física y mental</mark>.</P>
        <P><b>2.a.</b> Reducir mortinatalidad y mortalidad infantil y favorecer sano desarrollo infantil.</P>
        <P><b>2.b.</b> Mejorar higiene del trabajo y del medio ambiente.</P>
        <P><b>2.c.</b> Prevenir, tratar y combatir enfermedades epidémicas, endémicas, profesionales y de otra índole.</P>
        <P><b>2.d.</b> Crear condiciones que aseguren asistencia y servicios médicos a todos en caso de enfermedad.</P>
      </Article>

      <Article n="13" title="Derecho a la educación">
        <P><b>1.</b> Educación orientada al pleno desarrollo de personalidad y dignidad, respeto a derechos humanos, participación en sociedad libre, comprensión, tolerancia, amistad y actividades de ONU en favor de la paz.</P>
        <P><b>2.a.</b> Enseñanza primaria: <mark className="trap">obligatoria y gratuita para todos</mark>.</P>
        <P><b>2.b.</b> Secundaria: generalizada y accesible; implantación progresiva de gratuidad.</P>
        <P><b>2.c.</b> Superior: igualmente accesible para todos según <mark className="term">capacidad de cada uno</mark>; implantación progresiva de gratuidad.</P>
        <P><b>2.d.</b> Fomentar educación fundamental para quienes no recibieron o completaron primaria.</P>
        <P><b>2.e.</b> Desarrollo activo del sistema escolar, becas y mejora de condiciones materiales del cuerpo docente.</P>
        <P><b>3.</b> Libertad de padres/tutores para elegir escuelas distintas de públicas y educación religiosa/moral conforme a convicciones, respetando normas mínimas.</P>
        <P><b>4.</b> Libertad de particulares y entidades para establecer y dirigir instituciones de enseñanza respetando los principios y normas mínimas.</P>
      </Article>
      <div className="fxCompare">
        <div><span>PRIMARIA</span><strong>Obligatoria + gratuita</strong><p>Art. 13.2.a</p></div>
        <div><span>SECUNDARIA</span><strong>Generalizada + accesible</strong><p>Gratuidad progresiva</p></div>
      </div>
      <div className="fxCompare">
        <div><span>SUPERIOR</span><strong>Accesible según capacidad</strong><p>Gratuidad progresiva</p></div>
        <div><span>EDUCACIÓN FUNDAMENTAL</span><strong>Fomentar/intensificar</strong><p>Para quien no completó primaria</p></div>
      </div>

      <Article n="14" title="Plan de acción para enseñanza primaria">
        <P>El Estado que al hacerse Parte aún no haya instituido obligatoriedad y gratuidad de primaria debe elaborar y adoptar, dentro de <mark className="number">2 años</mark>, un plan detallado para aplicación progresiva dentro de un número razonable de años fijado en el propio plan.</P>
      </Article>
      <Trap><b>2 años</b> no es el plazo para implantar completamente la gratuidad: es el plazo para <b>elaborar y adoptar el plan detallado</b>.</Trap>
    </section>

    <section className="readerSection" id="s06">
      <div className="readerSectionTitle"><span>06</span><div><small>PARTE III · ART. 15</small><h2>Cultura, ciencia y creación</h2></div></div>

      <Article n="15" title="Derechos culturales y científicos">
        <P><b>1.a.</b> Participar en la vida cultural.</P>
        <P><b>1.b.</b> Gozar de beneficios del progreso científico y sus aplicaciones.</P>
        <P><b>1.c.</b> Protección de intereses morales y materiales derivados de producciones científicas, literarias o artísticas de las que se sea autor.</P>
        <P><b>2.</b> Medidas para conservación, desarrollo y difusión de ciencia y cultura.</P>
        <P><b>3.</b> Respeto a la <mark className="term">indispensable libertad</mark> para investigación científica y actividad creadora.</P>
        <P><b>4.</b> Beneficios de cooperación y relaciones internacionales científicas y culturales.</P>
      </Article>
    </section>

    <section className="readerSection" id="s07">
      <div className="readerSectionTitle"><span>07</span><div><small>PARTE IV · ARTS. 16–25</small><h2>Sistema de informes y cooperación internacional</h2></div></div>

      <Article n="16" title="Presentación de informes">
        <P>Los Estados Partes deben presentar informes sobre medidas adoptadas y progresos realizados.</P>
        <P>Se presentan al <mark className="actor">Secretario General de la ONU</mark>, que transmite copias al <mark className="actor">Consejo Económico y Social</mark>.</P>
        <P>También puede transmitir partes pertinentes a organismos especializados cuando se refieran a materias de su competencia.</P>
      </Article>

      <Article n="17" title="Informes por etapas">
        <P><b>1.</b> Se presentan por etapas conforme al programa que establecerá el <mark className="actor">ECOSOC</mark> dentro de <mark className="number">1 año</mark> desde la entrada en vigor del Pacto, previa consulta.</P>
        <P><b>2.</b> Pueden señalar circunstancias y dificultades que afecten al cumplimiento.</P>
        <P><b>3.</b> Si la información ya fue facilitada a ONU u organismo especializado, basta una referencia concreta: <mark className="trap">no es necesario repetirla</mark>.</P>
      </Article>

      <Article n="18" title="Informes de organismos especializados">
        <P>El ECOSOC puede concluir acuerdos con organismos especializados sobre informes relativos a disposiciones del Pacto dentro de su campo de actividad.</P>
      </Article>

      <Article n="19" title="Transmisión a la Comisión de Derechos Humanos">
        <P>El ECOSOC puede transmitir informes a la <mark className="actor">Comisión de Derechos Humanos</mark> para estudio, recomendación general o información, según proceda.</P>
      </Article>

      <Article n="20" title="Observaciones">
        <P>Estados Partes y organismos especializados pueden presentar al ECOSOC observaciones sobre recomendaciones generales del art. 19 o referencias a ellas.</P>
      </Article>

      <Article n="21" title="Informes del ECOSOC a la Asamblea General">
        <P>El ECOSOC puede presentar de vez en cuando a la <mark className="actor">Asamblea General</mark> informes con recomendaciones generales y resumen de información recibida.</P>
      </Article>
      <div className="examBadgeLine"><span>ALTO VALOR DE EXAMEN</span><p>Artículo especialmente sensible a órganos, competencias o literalidad.</p></div>

      <Article n="22" title="Asistencia técnica">
        <P>El ECOSOC puede llamar la atención de órganos ONU, órganos subsidiarios y organismos especializados sobre cuestiones de los informes que puedan orientar medidas internacionales para aplicación efectiva y progresiva del Pacto.</P>
      </Article>

      <Article n="23" title="Medidas de orden internacional">
        <P>Incluyen <mark className="term">conclusión de convenciones, aprobación de recomendaciones, asistencia técnica y reuniones regionales y técnicas</mark> para consultas y estudios.</P>
      </Article>

      <Article n="24" title="Salvaguardia de atribuciones ONU">
        <P>Nada del Pacto menoscaba disposiciones de Carta ONU o constituciones de organismos especializados sobre atribuciones de órganos competentes.</P>
      </Article>

      <Article n="25" title="Riquezas y recursos naturales">
        <P>Nada del Pacto menoscaba el derecho inherente de los pueblos a disfrutar y utilizar <mark className="term">plena y libremente</mark> sus riquezas y recursos naturales.</P>
      </Article>

      <NoConfundas>El texto del Pacto de 1966 habla de la <b>Comisión de Derechos Humanos</b> en el art. 19. No debes sustituir automáticamente esa literalidad por “Consejo de Derechos Humanos” cuando respondas una pregunta sobre el texto del artículo.</NoConfundas>
    </section>

    <section className="readerSection" id="s08">
      <div className="readerSectionTitle"><span>08</span><div><small>PARTE V · ARTS. 26–31</small><h2>Firma, entrada en vigor, Estados federales y enmiendas</h2></div></div>

      <Article n="26" title="Firma, ratificación y adhesión">
        <P>Abierto a Estados miembros ONU, miembros de organismos especializados, Estados Parte en Estatuto CIJ y otros Estados invitados por Asamblea General.</P>
        <P>Ratificación y adhesión se instrumentan mediante depósito ante el <mark className="actor">Secretario General de Naciones Unidas</mark>.</P>
      </Article>

      <Article n="27" title="Entrada en vigor">
        <P><b>1.</b> Entrada en vigor internacional: <mark className="number">3 meses</mark> tras depósito del <mark className="number">35.º instrumento</mark> de ratificación o adhesión.</P>
        <P><b>2.</b> Para cada Estado que se incorpore después: <mark className="number">3 meses</mark> desde el depósito de su instrumento.</P>
      </Article>
      <Exam>España depositó su instrumento el <b>27/04/1977</b> y el Pacto entró en vigor para España el <b>27/07/1977</b>: exactamente tres meses después.</Exam>

      <Article n="28" title="Estados federales">
        <P>Aplicación a todas las partes componentes de Estados federales <mark className="trap">sin limitación ni excepción alguna</mark>.</P>
      </Article>

      <Article n="29" title="Enmiendas">
        <P><b>1.</b> Cualquier Estado Parte puede proponer enmiendas. Si al menos <mark className="number">1/3 de los Estados</mark> quiere conferencia, el Secretario General la convoca. La enmienda adoptada por mayoría de Estados presentes y votantes se somete a aprobación de Asamblea General.</P>
        <P><b>2.</b> Entra en vigor cuando Asamblea General la aprueba y la acepta una mayoría de <mark className="number">2/3 de los Estados Partes</mark>, conforme a sus procedimientos constitucionales.</P>
        <P><b>3.</b> Obliga a Estados que la hayan aceptado; los demás continúan vinculados por el Pacto y enmiendas anteriores aceptadas.</P>
      </Article>
      <Trap>No confundas las dos mayorías: <b>1/3</b> para provocar la convocatoria de conferencia; <b>2/3</b> para aceptación de la enmienda tras aprobación por Asamblea General.</Trap>

      <Article n="30" title="Notificaciones">
        <P>El Secretario General comunica firmas, ratificaciones, adhesiones, entrada en vigor del Pacto y entrada en vigor de enmiendas.</P>
      </Article>

      <Article n="31" title="Textos auténticos y depósito">
        <P>Textos en <mark className="term">chino, español, francés, inglés y ruso</mark> son igualmente auténticos.</P>
        <P>El Pacto se deposita en archivos ONU y el Secretario General envía copias certificadas a los Estados previstos en el art. 26.</P>
      </Article>
    </section>

    <section className="examVocabulary" id="s09">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
      <h2>Literalidad que conviene reconocer al instante</h2>
      <div className="vocabGrid">
        <div><strong>libre determinación</strong><span>Art. 1 · todos los pueblos.</span></div>
        <div><strong>beneficio recíproco</strong><span>Art. 1 · cooperación económica.</span></div>
        <div><strong>máximo de los recursos</strong><span>Art. 2 · obligación estatal.</span></div>
        <div><strong>igual título</strong><span>Art. 3 · hombres y mujeres.</span></div>
        <div><strong>ocupación plena y productiva</strong><span>Art. 6.</span></div>
        <div><strong>tiempo de servicio y capacidad</strong><span>Art. 7 · promoción.</span></div>
        <div><strong>incluso al seguro social</strong><span>Art. 9.</span></div>
        <div><strong>mortinatalidad</strong><span>Art. 12.</span></div>
        <div><strong>capacidad de cada uno</strong><span>Art. 13 · enseñanza superior.</span></div>
        <div><strong>indispensable libertad</strong><span>Art. 15 · investigación y creación.</span></div>
        <div><strong>presentes y votantes</strong><span>Art. 29 · adopción de enmiendas en conferencia.</span></div>
        <div><strong>sin limitación ni excepción alguna</strong><span>Art. 28 · Estados federales.</span></div>
      </div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MATRIZ DE NÚMEROS</div>
      <h2>Las cifras que no puedes fallar</h2>
      <div className="examMatrixGrid">
        <div><span>Artículos</span><b>31</b><small>5 Partes</small></div>
        <div><span>Plan educación primaria</span><b>2 años</b><small>art. 14</small></div>
        <div><span>Programa informes ECOSOC</span><b>1 año</b><small>art. 17</small></div>
        <div><span>Entrada vigor</span><b>35.º</b><small>instrumento</small></div>
        <div><span>Entrada vigor</span><b>3 meses</b><small>art. 27</small></div>
        <div><span>Conferencia enmiendas</span><b>1/3</b><small>Estados</small></div>
        <div><span>Aceptación enmienda</span><b>2/3</b><small>Estados Partes</small></div>
        <div><span>Textos auténticos</span><b>5</b><small>idiomas</small></div>
      </div>
    </section>

    <section className="examDrill">
      <div className="examDrillHead"><Brain size={18}/><div><span className="eyebrow">REPASO DE EXAMEN</span><h2>24 preguntas-trampa del bloque 1.5</h2></div></div>
      <ol>
        <li><b>¿Quién es titular del derecho de libre determinación?</b><span>Todos los pueblos.</span></li>
        <li><b>¿Puede privarse a un pueblo de sus medios de subsistencia?</b><span>No, en ningún caso.</span></li>
        <li><b>¿Hasta qué límite de recursos deben actuar los Estados?</b><span>Hasta el máximo de los recursos de que dispongan.</span></li>
        <li><b>¿La efectividad de derechos se exige progresivamente o instantáneamente?</b><span>Progresivamente, por todos los medios apropiados.</span></li>
        <li><b>¿Qué garantiza el art. 3?</b><span>Igual título de hombres y mujeres para gozar de los derechos del Pacto.</span></li>
        <li><b>¿Qué finalidad exclusiva permite limitaciones del art. 4?</b><span>Promover el bienestar general en una sociedad democrática.</span></li>
        <li><b>¿Trabajo “escogido” únicamente?</b><span>No: libremente escogido o aceptado.</span></li>
        <li><b>¿Qué dos factores pueden considerarse para promoción del art. 7?</b><span>Tiempo de servicio y capacidad.</span></li>
        <li><b>¿El derecho de huelga aparece?</b><span>Sí, art. 8.1.d, conforme a las leyes de cada país.</span></li>
        <li><b>¿Qué colectivos pueden tener restricciones legales del art. 8?</b><span>Fuerzas armadas, policía y administración del Estado.</span></li>
        <li><b>¿Qué incluye el art. 9?</b><span>Seguridad social, incluso seguro social.</span></li>
        <li><b>¿El art. 10 fija semanas concretas de maternidad?</b><span>No; habla de un periodo de tiempo razonable.</span></li>
        <li><b>¿Qué tres elementos enumera el art. 11.1?</b><span>Alimentación, vestido y vivienda adecuados.</span></li>
        <li><b>¿Qué salud reconoce el art. 12?</b><span>El más alto nivel posible de salud física y mental.</span></li>
        <li><b>¿La primaria es obligatoria y gratuita?</b><span>Sí.</span></li>
        <li><b>¿La secundaria es inmediatamente gratuita?</b><span>No; se prevé implantación progresiva de gratuidad.</span></li>
        <li><b>¿Plazo del art. 14 para adoptar el plan?</b><span>2 años.</span></li>
        <li><b>¿Quién recibe los informes del art. 16?</b><span>Secretario General ONU, que transmite al ECOSOC.</span></li>
        <li><b>¿Plazo para que ECOSOC establezca programa de informes?</b><span>1 año desde entrada en vigor.</span></li>
        <li><b>¿Qué órgano aparece literalmente en art. 19?</b><span>Comisión de Derechos Humanos.</span></li>
        <li><b>¿Cuándo entra en vigor el Pacto internacionalmente?</b><span>3 meses después del 35.º instrumento.</span></li>
        <li><b>¿Estados federales tienen excepciones territoriales?</b><span>No, sin limitación ni excepción alguna.</span></li>
        <li><b>¿Qué fracción puede provocar conferencia de enmienda?</b><span>Un tercio.</span></li>
        <li><b>¿Qué mayoría de Estados Partes debe aceptar una enmienda?</b><span>Dos tercios.</span></li>
      </ol>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">CIERRE DEL BLOQUE 1.5</div>
      <h2>Lo que debe quedar fijado</h2>
      <div className="summaryGrid">
        <div><span>Estructura</span><strong>5 Partes · 31 arts.</strong></div>
        <div><span>Art. 2</span><strong>máximo recursos · progresividad</strong></div>
        <div><span>Art. 14</span><strong>2 años</strong></div>
        <div><span>Art. 17</span><strong>1 año</strong></div>
        <div><span>Art. 27</span><strong>35.º · 3 meses</strong></div>
        <div><span>Art. 29</span><strong>1/3 · 2/3</strong></div>
      </div>
    </section>

    <div className="readerNext split">
      <Link href="/app/temario/tema-1/1-4"><ArrowLeft size={16}/> 1.4 · Carta Social Europea</Link>
      <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.6 · PIDCP</h3><p>Pacto Internacional de Derechos Civiles y Políticos.</p></div>
      <Link href="/app/temario/tema-1/1-6">Continuar <ArrowRight size={16}/></Link>
    </div>
   </article>
  </div>
 </div>
}