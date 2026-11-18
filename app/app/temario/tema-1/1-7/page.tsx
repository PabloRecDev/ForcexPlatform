import Link from 'next/link';
import {ArrowLeft,ArrowRight,ListChecks,ShieldCheck,AlertTriangle,Target,Scale,BookOpenCheck} from 'lucide-react';

function Point({n,title,children}:{n:string,title:string,children:React.ReactNode}) {
 return <section id={"art-"+n.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className="fxArticle examArticle fullArticle"><div className="fxArticleLabel">PÁRRAFO {n} · {title}</div><div>{children}</div></section>
}
function P({children}:{children:React.ReactNode}) { return <p className="articlePoint">{children}</p> }
function Trap({children}:{children:React.ReactNode}) { return <div className="fxCallout trapBox"><div><AlertTriangle size={16}/><strong>TRAMPA DE TEST</strong></div><p>{children}</p></div> }
function Exam({children}:{children:React.ReactNode}) { return <div className="fxCallout exam"><div><Target size={16}/><strong>DATO DE EXAMEN</strong></div><p>{children}</p></div> }
function NoConfundas({children}:{children:React.ReactNode}) { return <div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p>{children}</p></div> }

export default function Page(){
 return <div className="temaMaster">
  <div className="temaMasterTop"><Link href="/app/temario/tema-1/1-6" className="backToLibrary"><ArrowLeft size={14}/> 1.6 · PIDCP</Link></div>

  <section className="temaHero compact">
   <div>
    <div className="eyebrow">TEMA 1 · BLOQUE 1.7</div>
    <h1>Consejo de Derechos Humanos de las Naciones Unidas</h1>
    <p>Resolución 60/251 de la Asamblea General: creación, funciones, Examen Periódico Universal, composición, elección, suspensión y funcionamiento.</p>
    <div className="temaMeta"><span><BookOpenCheck size={14}/> Resolución A/RES/60/251</span><span><ShieldCheck size={14}/> 16 párrafos operativos</span></div>
   </div>
   <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.7</strong><small>de 13 bloques del Tema 1</small></div>
  </section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.7 · Consejo DDHH</strong></div>
    <nav>
      <a href="#mapa" className="active">Mapa</a>
      <a href="#p1">Párrafos 1–6</a>
      <a href="#p7">Párrafos 7–10</a>
      <a href="#p11">Párrafos 11–16</a>
      <a href="#repaso">Repaso ForceX</a>
    </nav>
    <div className="readerNavFoot"><span>Bloque 1.7</span><b>Estudio integral</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.7</div>
      <h1>Consejo de Derechos Humanos</h1>
      <p>Este bloque no tiene artículos: la fuente de examen es una resolución de la Asamblea General. Por eso se estudia por <b>párrafos operativos</b>.</p>
      <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>
    </header>

    <section className="readerSection" id="mapa">
      <div className="readerSectionTitle"><span>00</span><div><small>FICHA</small><h2>Las cifras que estructuran el bloque</h2></div></div>
      <div className="sourceStatus">
        <div><span>NATURALEZA</span><strong>Órgano subsidiario de la Asamblea General</strong></div>
        <div><span>SEDE</span><strong>Ginebra</strong></div>
        <div><span>MIEMBROS</span><strong>47 Estados</strong></div>
        <div><span>MANDATO</span><strong>3 años</strong></div>
      </div>
      <div className="fxMetricRow">
        <div><strong>13</strong><span>África</span></div>
        <div><strong>13</strong><span>Asia</span></div>
        <div><strong>8</strong><span>América Latina y Caribe</span></div>
        <div><strong>7</strong><span>Europa occidental y otros</span></div>
        <div><strong>6</strong><span>Europa oriental</span></div>
      </div>
      <Exam>Reparto geográfico: <b>13 + 13 + 8 + 7 + 6 = 47</b>.</Exam>
    </section>

    <section className="readerSection" id="p1">
      <div className="readerSectionTitle"><span>01</span><div><small>PÁRRAFOS 1–6</small><h2>Creación, misión, principios y funciones</h2></div></div>

      <Point n="1" title="Creación">
        <P>La Asamblea General establece el Consejo de Derechos Humanos con sede en <mark className="actor">Ginebra</mark>, en sustitución de la Comisión de Derechos Humanos.</P>
        <P>Su naturaleza es la de <mark className="term">órgano subsidiario de la Asamblea General</mark>.</P>
        <P>La Asamblea debía revisar la situación institucional del Consejo a los cinco años de su creación.</P>
      </Point>

      <Point n="2" title="Responsabilidad general">
        <P>El Consejo debe promover el respeto universal por la protección de todos los derechos humanos y libertades fundamentales de todas las personas, <mark className="trap">sin distinción de ningún tipo</mark> y de forma justa y equitativa.</P>
      </Point>

      <Point n="3" title="Violaciones y coordinación">
        <P>Debe ocuparse de situaciones en que se violen derechos humanos, incluidas las violaciones <mark className="term">graves y sistemáticas</mark>, y formular recomendaciones.</P>
        <P>También debe promover coordinación eficaz e incorporación de los derechos humanos a la actividad general del sistema de Naciones Unidas.</P>
      </Point>

      <Point n="4" title="Principios rectores">
        <P>La labor se guía por <mark className="term">universalidad, imparcialidad, objetividad y no selectividad</mark>, además de diálogo internacional constructivo y cooperación.</P>
        <P>La referencia comprende derechos civiles, políticos, económicos, sociales y culturales, incluido el derecho al desarrollo.</P>
      </Point>

      <Point n="5" title="Funciones">
        <P><b>a.</b> Promover educación y aprendizaje en derechos humanos, asesoramiento, asistencia técnica y fomento de capacidad, en consulta con los Estados interesados y con su consentimiento.</P>
        <P><b>b.</b> Servir de foro de diálogo sobre cuestiones temáticas.</P>
        <P><b>c.</b> Formular recomendaciones a la Asamblea General para seguir desarrollando el Derecho internacional de los derechos humanos.</P>
        <P><b>d.</b> Promover cumplimiento de obligaciones estatales y seguimiento de objetivos y compromisos de conferencias y cumbres ONU.</P>
        <P><b>e.</b> Realizar el <mark className="term">Examen Periódico Universal</mark> sobre el cumplimiento por cada Estado de sus obligaciones y compromisos, basado en información objetiva y fidedigna, garantizando universalidad e igualdad de trato.</P>
        <P>El EPU es un mecanismo cooperativo basado en diálogo interactivo, con participación plena del país examinado y atención a sus necesidades de capacidad. <mark className="trap">Complementa y no duplica</mark> la labor de los órganos creados por tratados.</P>
        <P><b>f.</b> Contribuir a prevenir violaciones mediante diálogo y cooperación y responder con prontitud a situaciones de emergencia.</P>
        <P><b>g.</b> Asumir las funciones y atribuciones de la antigua Comisión respecto de la Oficina del Alto Comisionado para los Derechos Humanos.</P>
        <P><b>h.</b> Cooperar estrechamente con gobiernos, organizaciones regionales, instituciones nacionales de derechos humanos y sociedad civil.</P>
        <P><b>i.</b> Formular recomendaciones sobre promoción y protección de derechos humanos.</P>
        <P><b>j.</b> Presentar <mark className="number">un informe anual</mark> a la Asamblea General.</P>
      </Point>

      <Point n="6" title="Mandatos y mecanismos heredados">
        <P>El Consejo debía asumir, examinar y, cuando fuera necesario, perfeccionar y racionalizar los mandatos, mecanismos, funciones y responsabilidades de la antigua Comisión.</P>
        <P>El objetivo era mantener un sistema de procedimientos especiales, asesoramiento especializado y un procedimiento de denuncia. Ese examen debía terminar dentro de <mark className="number">1 año</mark> desde la primera sesión.</P>
      </Point>
    </section>

    <section className="readerSection" id="p7">
      <div className="readerSectionTitle"><span>02</span><div><small>PÁRRAFOS 7–10</small><h2>Composición, elección, suspensión y sesiones</h2></div></div>

      <Point n="7" title="Composición y elección">
        <P>El Consejo está integrado por <mark className="number">47 Estados miembros</mark>.</P>
        <P>Son elegidos de forma directa e individual, mediante <mark className="term">votación secreta</mark>, por la mayoría de los miembros de la Asamblea General.</P>
        <P>Distribución geográfica: África 13; Asia 13; Europa oriental 6; América Latina y Caribe 8; Europa occidental y otros 7.</P>
        <P>Mandato: <mark className="number">3 años</mark>. No pueden optar a reelección inmediata después de <mark className="number">2 mandatos consecutivos</mark>.</P>
      </Point>
      <Trap>No significa “máximo dos mandatos en total”. La regla es que <b>no cabe reelección inmediata después de dos periodos consecutivos</b>.</Trap>

      <Point n="8" title="Candidaturas y suspensión">
        <P>La participación está abierta a todos los Estados miembros de Naciones Unidas.</P>
        <P>Al elegirlos, deben valorarse su contribución a promoción/protección de derechos humanos y las promesas y compromisos voluntarios asumidos.</P>
        <P>La Asamblea General puede suspender los derechos inherentes a formar parte del Consejo de un miembro que cometa violaciones graves y sistemáticas, por mayoría de <mark className="number">2/3 de los miembros presentes y votantes</mark>.</P>
      </Point>

      <Point n="9" title="Obligaciones de los miembros">
        <P>Los miembros deben aplicar las normas más estrictas en promoción y protección de derechos humanos, cooperar plenamente con el Consejo y quedar sometidos al EPU durante su mandato.</P>
      </Point>

      <Point n="10" title="Sesiones ordinarias y extraordinarias">
        <P>El Consejo se reúne periódicamente durante el año y celebra como mínimo <mark className="number">3 periodos de sesiones al año</mark>, incluido un periodo principal.</P>
        <P>La duración total de esos periodos no puede ser inferior a <mark className="number">10 semanas</mark>.</P>
        <P>Puede celebrar sesiones extraordinarias cuando sea necesario, a solicitud de <mark className="actor">1 miembro</mark> con apoyo de <mark className="number">1/3 de los miembros</mark>.</P>
      </Point>
    </section>

    <section className="readerSection" id="p11">
      <div className="readerSectionTitle"><span>03</span><div><small>PÁRRAFOS 11–16</small><h2>Reglamento, métodos de trabajo y transición</h2></div></div>

      <Point n="11" title="Reglamento y observadores">
        <P>El Consejo aplica, según proceda, el reglamento de las comisiones de la Asamblea General, salvo decisión posterior distinta de la Asamblea o del propio Consejo.</P>
        <P>La participación y consulta de observadores puede incluir Estados no miembros del Consejo, organismos especializados, otras organizaciones intergubernamentales, instituciones nacionales de derechos humanos y ONG, conforme a las normas y prácticas aplicables.</P>
      </Point>

      <Point n="12" title="Métodos de trabajo">
        <P>Deben ser <mark className="term">transparentes, justos e imparciales</mark>, posibilitar diálogo genuino, orientarse a resultados, permitir seguimiento de recomendaciones y cumplimiento, y facilitar interacción sustantiva con procedimientos y mecanismos especiales.</P>
      </Point>

      <Point n="13" title="Fin de la antigua Comisión">
        <P>Se recomendó al ECOSOC que pidiera a la Comisión de Derechos Humanos concluir sus trabajos en su 62.º periodo de sesiones y disolverla el <mark className="number">16 de junio de 2006</mark>.</P>
      </Point>

      <Point n="14" title="Primeros mandatos">
        <P>Los mandatos iniciales se escalonaron y la decisión de la primera elección se adoptó mediante sorteo, teniendo en cuenta la distribución geográfica equitativa.</P>
      </Point>

      <Point n="15" title="Fechas fundacionales">
        <P>Primera elección: <mark className="number">9 de mayo de 2006</mark>.</P>
        <P>Primera sesión: <mark className="number">19 de junio de 2006</mark>.</P>
      </Point>

      <Point n="16" title="Revisión quinquenal">
        <P>El Consejo debía revisar su trabajo y funcionamiento <mark className="number">5 años</mark> después de su establecimiento e informar a la Asamblea General.</P>
      </Point>
    </section>

    <section className="examVocabulary" id="repaso">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
      <h2>Expresiones que debes reconocer</h2>
      <div className="vocabGrid">
        <div><strong>no selectividad</strong><span>Principio rector.</span></div>
        <div><strong>diálogo internacional constructivo</strong><span>Párrafo 4.</span></div>
        <div><strong>objetiva y fidedigna</strong><span>Información del EPU.</span></div>
        <div><strong>diálogo interactivo</strong><span>Funcionamiento del EPU.</span></div>
        <div><strong>graves y sistemáticas</strong><span>Violaciones / suspensión.</span></div>
        <div><strong>distribución geográfica equitativa</strong><span>Composición.</span></div>
      </div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MATRIZ DE NÚMEROS</div>
      <h2>Cifras esenciales</h2>
      <div className="examMatrixGrid">
        <div><span>Miembros</span><b>47</b></div>
        <div><span>Mandato</span><b>3 años</b></div>
        <div><span>Reelección</span><b>2 consecutivos</b><small>luego no inmediata</small></div>
        <div><span>Suspensión</span><b>2/3</b><small>presentes y votantes</small></div>
        <div><span>Sesiones ordinarias</span><b>mín. 3/año</b></div>
        <div><span>Duración anual</span><b>mín. 10 semanas</b></div>
        <div><span>Sesión extraordinaria</span><b>1/3</b><small>apoyo</small></div>
        <div><span>Revisión inicial</span><b>5 años</b></div>
      </div>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">CIERRE DEL BLOQUE 1.7</div>
      <h2>Qué debe quedar fijado</h2>
      <div className="summaryGrid">
        <div><span>Naturaleza</span><strong>subsidiario de AG</strong></div>
        <div><span>Sede</span><strong>Ginebra</strong></div>
        <div><span>Miembros</span><strong>47</strong></div>
        <div><span>Mandato</span><strong>3 años</strong></div>
        <div><span>Suspensión</span><strong>2/3 presentes y votantes</strong></div>
        <div><span>Sesiones</span><strong>3 / 10 semanas</strong></div>
      </div>
    </section>

    <div className="readerNext split">
      <Link href="/app/temario/tema-1/1-6"><ArrowLeft size={16}/> 1.6 · PIDCP</Link>
      <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.8 · Convención contra la Tortura</h3></div>
      <Link href="/app/temario/tema-1/1-8">Continuar <ArrowRight size={16}/></Link>
    </div>
   </article>
  </div>
 </div>
}