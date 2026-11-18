import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Bookmark, Clock3, FileText, Highlighter, ListChecks,
  ShieldCheck, AlertTriangle, Brain, Target, Scale
} from 'lucide-react';

const sections=[
  ['01','Institución, jueces y mandato','Arts. 19–25'],
  ['02','Formaciones del Tribunal','Art. 26'],
  ['03','Juez único, Comités y Salas','Arts. 27–30'],
  ['04','Gran Sala y competencia','Arts. 31–32'],
  ['05','Demandas y admisibilidad','Arts. 33–35'],
  ['06','Intervención, cancelación y transacción','Arts. 36–40'],
  ['07','Sentencias y ejecución','Arts. 41–46'],
  ['08','Opiniones consultivas y cierre','Arts. 47–51'],
  ['09','Repaso de examen','Cifras · trampas · vocabulario'],
];

function Article({n,children}:{n:string,children:React.ReactNode}){
 return <section id={"art-"+n.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className="fxArticle examArticle"><div className="fxArticleLabel">ARTÍCULO {n}</div><div>{children}</div></section>
}
function Trap({children}:{children:React.ReactNode}) {
 return <div className="fxCallout trapBox"><div><AlertTriangle size={16}/><strong>TRAMPA DE TEST</strong></div><p>{children}</p></div>
}
function Exam({children}:{children:React.ReactNode}) {
 return <div className="fxCallout exam"><div><Target size={16}/><strong>DATO DE EXAMEN</strong></div><p>{children}</p></div>
}

export default function Page(){
 return <div className="temaMaster">
  <div className="temaMasterTop">
   <Link href="/app/temario/tema-1/1-2" className="backToLibrary"><ArrowLeft size={14}/> Bloque 1.2</Link></div>

  <section className="temaHero compact">
   <div>
    <div className="eyebrow">TEMA 1 · BLOQUE 1.3</div>
    <h1>Convenio Europeo de Derechos Humanos · TEDH</h1>
    <p>Organización del Tribunal, formaciones, admisibilidad, sentencias y ejecución. Es uno de los bloques más rentables del tema para preguntas de cifras, plazos, mayorías y competencias.</p>
    <div className="temaMeta">
      <span><FileText size={14}/> Arts. 19–51</span>
      
      
    </div>
   </div>
   <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.3</strong><small>de 13 bloques del Tema 1</small></div></section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.3 · CEDH / TEDH</strong></div>
    <nav>{sections.map((s,i)=><a key={s[0]} href={'#s'+s[0]} className={i===0?'active':''}>{s[1]} · {s[2]}</a>)}</nav>
    <div className="readerNavFoot"><span>Bloque 1.3</span><b>Arts. 19–51</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.3</div>
      <h1>Tribunal Europeo de Derechos Humanos</h1>
      <p>Aquí el test castiga especialmente confundir <b>quién decide</b>, <b>cuántos jueces</b>, <b>qué mayoría</b>, <b>qué plazo</b> y <b>qué resolución es definitiva</b>.</p>
      <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>

      <section className="colorCode">
       <div className="colorCodeHead"><div><span className="eyebrow">CÓDIGO DE COLORES FORCEX</span><h3>En este bloque, las cifras mandan</h3></div><small>Mismo sistema en todo ForceX</small></div>
       <div className="colorCodeGrid">
        <div className="colorItem actor"><span className="swatch"/><div><strong>VERDE · ÓRGANO / SUJETO</strong><p>Quién elige, decide, remite o supervisa.</p><em>Ej.: Asamblea Parlamentaria · Comité de Ministros · Gran Sala</em></div></div>
        <div className="colorItem number"><span className="swatch"/><div><strong>DORADO · CIFRA / PLAZO / MAYORÍA</strong><p>Composiciones, edad, mandato y plazos.</p><em>Ej.: 3 · 5 · 7 · 17 jueces · 4 meses · 3 meses · 2/3</em></div></div>
        <div className="colorItem trap"><span className="swatch"/><div><strong>ROJO · NEGACIÓN / EXCEPCIÓN</strong><p>Reglas que cambian por una sola palabra.</p><em>Ej.: no reelegibles · sin derecho a voto · salvo</em></div></div>
        <div className="colorItem term"><span className="swatch"/><div><strong>AZUL · LITERALIDAD RARA</strong><p>Expresiones que conviene reconocer literalmente.</p><em>Ej.: alta consideración moral · jurisprudencia bien establecida</em></div></div>
       </div>
      </section>
    </header>

    <section className="readerSection" id="s01">
      <div className="readerSectionTitle"><span>01</span><div><small>ARTS. 19–25</small><h2>Institución, jueces y mandato</h2></div></div>

      <Article n="19"><p>Para asegurar el respeto de los compromisos del Convenio y sus Protocolos se instituye un <mark className="actor">Tribunal Europeo de Derechos Humanos</mark>, que <mark className="term">funcionará de manera permanente</mark>.</p></Article>
      <Article n="20"><p>El Tribunal se compondrá de un número de jueces <mark className="number">igual al de las Altas Partes Contratantes</mark>.</p></Article>
      <Exam>La regla jurídica que debes memorizar es la equivalencia: <b>el número de jueces es igual al de las Altas Partes Contratantes</b>.</Exam>

      <Article n="21">
       <p><b>1.</b> Los jueces deberán gozar de la <mark className="term">más alta consideración moral</mark> y reunir las condiciones para altas funciones judiciales o ser <mark className="term">jurisconsultos de reconocida competencia</mark>.</p>
       <p><b>2.</b> Los candidatos deberán ser <mark className="number">menores de 65 años</mark> cuando la Asamblea Parlamentaria reciba la lista de tres candidatos.</p>
       <p><b>3.</b> Formarán parte del Tribunal <mark className="term">a título individual</mark>.</p>
       <p><b>4.</b> No podrán ejercer actividades incompatibles con la independencia, imparcialidad o disponibilidad exigidas para una actividad a tiempo completo.</p>
      </Article>
      <Trap><b>Menor de 65 años</b> se refiere al candidato en el momento en que la Asamblea Parlamentaria recibe la lista; no es la duración del mandato.</Trap>

      <Article n="22"><p>Los jueces son elegidos por la <mark className="actor">Asamblea Parlamentaria</mark>, por <mark className="number">mayoría absoluta</mark>, de una <mark className="number">lista de tres candidatos</mark> presentada por cada Alta Parte Contratante.</p></Article>

      <Article n="23">
       <p><b>1.</b> Los jueces son elegidos por <mark className="number">9 años</mark> y <mark className="trap">no son reelegibles</mark>.</p>
       <p><b>2.</b> Permanecen en funciones hasta su sustitución y continúan conociendo de los asuntos que ya tengan asignados.</p>
       <p><b>3.</b> Un juez solo podrá ser relevado si los demás jueces deciden, por <mark className="number">mayoría de dos tercios</mark>, que ha dejado de reunir las condiciones requeridas.</p>
      </Article>
      <Trap>Mandato de juez TEDH = <b>9 años, no reelegible</b>. No lo mezcles con los 3 años del Presidente y Vicepresidentes del Tribunal.</Trap>

      <Article n="24">
       <p><b>1.</b> El Tribunal tendrá una Secretaría cuyas funciones y organización se determinarán en el reglamento del Tribunal.</p>
       <p><b>2.</b> Cuando actúe en formación de juez único estará asistido de <mark className="actor">ponentes</mark>, que actuarán bajo la autoridad del Presidente y formarán parte de la Secretaría.</p>
      </Article>

      <Article n="25">
       <p>El Tribunal reunido en Pleno elegirá por <mark className="number">3 años</mark> a su Presidente y a uno o dos Vicepresidentes, <mark className="term">reelegibles</mark>; constituirá Salas por un periodo determinado; elegirá a los Presidentes de Sala, también reelegibles; aprobará su reglamento; elegirá al Secretario y a uno o varios Secretarios adjuntos; y formulará, cuando proceda, la solicitud prevista en el art. 26.2.</p>
      </Article>
    </section>

    <section className="readerSection" id="s02">
      <div className="readerSectionTitle"><span>02</span><div><small>ART. 26</small><h2>Formaciones del Tribunal</h2></div></div>

      <Article n="26">
       <p>El Tribunal actúa en formación de <mark className="number">juez único</mark>, <mark className="number">Comités de 3 jueces</mark>, <mark className="number">Salas de 7 jueces</mark> y <mark className="number">Gran Sala de 17 jueces</mark>.</p>
       <p>Cuando el Pleno lo solicite, el <mark className="actor">Comité de Ministros</mark> puede, por <mark className="number">decisión unánime</mark> y por un periodo determinado, reducir a <mark className="number">5</mark> el número de jueces de las Salas.</p>
       <p>El juez único <mark className="trap">no podrá examinar</mark> una demanda contra la Alta Parte Contratante por la que fue elegido.</p>
       <p>El juez elegido en representación de una Alta Parte Contratante en el litigio será miembro <mark className="term">de pleno derecho</mark> de la Sala y de la Gran Sala; si está ausente o no puede intervenir, actuará una persona designada por el Presidente a partir de una lista previamente presentada por esa Parte.</p>
       <p>En la Gran Sala participan también Presidente, Vicepresidentes, Presidentes de Sala y otros jueces designados reglamentariamente. Si el asunto llega por el art. 43, los jueces de la Sala que dictó sentencia no actuarán en la Gran Sala, salvo el Presidente de esa Sala y el juez que representó a la Parte interesada.</p>
      </Article>

      <div className="fxMetricRow"><div><strong>1</strong><span>juez único</span></div><div><strong>3</strong><span>Comité</span></div><div><strong>7</strong><span>Sala</span></div><div><strong>17</strong><span>Gran Sala</span></div></div>
      <Exam>Secuencia esencial: <b>1 → 3 → 7 → 17</b>. Excepción: las Salas pueden reducirse de 7 a <b>5</b> por decisión unánime del Comité de Ministros, previa solicitud del Pleno.</Exam>
    </section>

    <section className="readerSection" id="s03">
      <div className="readerSectionTitle"><span>03</span><div><small>ARTS. 27–30</small><h2>Juez único, Comités y Salas</h2></div></div>

      <Article n="27"><p>El juez único puede declarar una demanda individual <mark className="trap">inadmisible</mark> o eliminarla del registro cuando pueda decidirse sin examen complementario. La resolución es <mark className="term">definitiva</mark>. Si no lo hace, la remite a un Comité o a una Sala.</p></Article>

      <Article n="28">
       <p>Un Comité, <mark className="number">por unanimidad</mark>, puede declarar una demanda individual inadmisible o eliminarla del registro sin examen complementario.</p>
       <p>También puede declararla admisible y dictar sentencia sobre el fondo cuando la cuestión ya haya dado lugar a <mark className="term">jurisprudencia bien establecida</mark> del Tribunal.</p>
       <p>Sus resoluciones y sentencias son <mark className="term">definitivas</mark>.</p>
       <p>Si el juez elegido en representación de la Parte demandada no integra el Comité, éste puede invitarle, en cualquier fase, a ocupar el lugar de uno de sus miembros, valorando los factores pertinentes y, entre ellos, si esa Parte se opuso al procedimiento del apartado 1.b.</p>
      </Article>
      <Trap>Juez único: inadmisión o archivo. Comité: además puede resolver el fondo cuando exista <b>jurisprudencia bien establecida</b>.</Trap>

      <Article n="29">
       <p>Si no se ha resuelto conforme a los arts. 27 o 28, una Sala decide sobre admisibilidad y fondo de las demandas individuales; la decisión sobre admisibilidad <mark className="term">puede adoptarse por separado</mark>.</p>
       <p>En demandas interestatales, la Sala también se pronuncia sobre admisibilidad y fondo; salvo decisión excepcional en contrario, la admisibilidad se resuelve por separado.</p>
      </Article>

      <Article n="30"><p>Una Sala puede inhibirse en favor de la Gran Sala, antes de dictar sentencia, si el asunto plantea una <mark className="term">cuestión grave de interpretación</mark> o si la solución pudiera ser contradictoria con una sentencia anterior.</p></Article>
    </section>

    <section className="readerSection" id="s04">
      <div className="readerSectionTitle"><span>04</span><div><small>ARTS. 31–32</small><h2>Gran Sala y competencia</h2></div></div>

      <Article n="31"><p>La Gran Sala se pronuncia sobre asuntos elevados o remitidos conforme a los arts. 30 y 43, sobre cuestiones planteadas por el Comité de Ministros conforme al art. 46.4 y sobre solicitudes de opiniones consultivas del art. 47.</p></Article>
      <Article n="32"><p>La competencia del Tribunal se extiende a todos los asuntos relativos a la interpretación y aplicación del Convenio y Protocolos que se le sometan conforme a los arts. <mark className="number">33, 34, 46 y 47</mark>. Si se impugna su competencia, <mark className="actor">el propio Tribunal</mark> decide.</p></Article>
    </section>

    <section className="readerSection" id="s05">
      <div className="readerSectionTitle"><span>05</span><div><small>ARTS. 33–35</small><h2>Demandas y condiciones de admisibilidad</h2></div></div>

      <Article n="33"><p>Cualquier Alta Parte Contratante puede someter al Tribunal un incumplimiento del Convenio o Protocolos imputable a otra Alta Parte Contratante.</p></Article>

      <Article n="34"><p>Puede presentar demanda cualquier <mark className="actor">persona física, organización no gubernamental o grupo de particulares</mark> que se considere víctima de una violación. Las Altas Partes Contratantes se comprometen a <mark className="trap">no poner traba alguna</mark> al ejercicio eficaz de este derecho.</p></Article>

      <Article n="35">
       <p><b>1.</b> Solo puede acudirse al Tribunal tras <mark className="trap">agotar las vías de recursos internas</mark> y dentro del plazo de <mark className="number">4 meses</mark> desde la resolución interna definitiva.</p>
       <p><b>2.</b> No se admite una demanda individual si es <mark className="trap">anónima</mark> o esencialmente la misma que otra ya examinada o sometida a otra instancia internacional y no contiene hechos nuevos.</p>
       <p><b>3.</b> Será inadmisible si es incompatible con el Convenio, <mark className="term">manifiestamente mal fundada</mark> o abusiva, o si el demandante no ha sufrido un <mark className="term">perjuicio importante</mark>, salvo que el respeto de los derechos humanos exija examinar el fondo.</p>
       <p><b>4.</b> La inadmisibilidad puede declararse en <mark className="term">cualquier fase del procedimiento</mark>.</p>
      </Article>

      <div className="fxCompare">
       <div><span>ANTES DE ESTRASBURGO</span><strong>Agotar recursos internos</strong><p>La vía nacional debe haberse utilizado conforme a los principios aplicables.</p></div>
       <div><span>PLAZO</span><strong>4 meses</strong><p>Desde la resolución interna definitiva.</p></div>
      </div>
      <Exam>El plazo vigente es <b>4 meses</b>. Es una cifra muy fácil de convertir en distractor con 3 o 6 meses.</Exam>
    </section>

    <section className="readerSection" id="s06">
      <div className="readerSectionTitle"><span>06</span><div><small>ARTS. 36–40</small><h2>Intervención, cancelación, examen y transacción</h2></div></div>

      <Article n="36"><p>La Alta Parte Contratante cuyo nacional sea demandante puede presentar observaciones y participar en la vista. El Presidente puede invitar a otros Estados o personas interesadas. El <mark className="actor">Comisario de Derechos Humanos del Consejo de Europa</mark> también puede intervenir ante Sala o Gran Sala.</p></Article>

      <Article n="37"><p>El Tribunal puede cancelar una demanda si el demandante no desea mantenerla, el litigio ya está resuelto o ya no se justifica continuar. No obstante, <mark className="trap">proseguirá el examen</mark> si lo exige el respeto de los derechos humanos. Puede volver a inscribirla si las circunstancias lo justifican.</p></Article>

      <Article n="38"><p>El Tribunal examina el asunto con los representantes de las partes y, si procede, realiza una indagación; las Altas Partes Contratantes deben proporcionar las facilidades necesarias.</p></Article>

      <Article n="39">
       <p>En cualquier fase, el Tribunal puede ponerse a disposición de las partes para lograr una <mark className="term">transacción</mark> inspirada en el respeto de los derechos humanos.</p>
       <p>El procedimiento es <mark className="trap">confidencial</mark>. Si hay acuerdo, el asunto se elimina del registro mediante resolución y se transmite al <mark className="actor">Comité de Ministros</mark>, que supervisa su ejecución.</p>
      </Article>

      <Article n="40"><p>La vista es <mark className="term">pública</mark>, salvo circunstancias excepcionales. Los documentos depositados en Secretaría son accesibles al público, salvo decisión en contrario del <mark className="actor">Presidente del Tribunal</mark>.</p></Article>
      <Trap>En el art. 40 no confundas quién decide la excepción: para la <b>vista</b>, el Tribunal; para los <b>documentos</b>, el Presidente del Tribunal.</Trap>
    </section>

    <section className="readerSection" id="s07">
      <div className="readerSectionTitle"><span>07</span><div><small>ARTS. 41–46</small><h2>Sentencias, remisión y ejecución</h2></div></div>

      <Article n="41"><p>Si existe violación y el Derecho interno solo permite reparar imperfectamente sus consecuencias, el Tribunal puede conceder a la parte perjudicada una <mark className="term">satisfacción equitativa</mark>.</p></Article>

      <Article n="42"><p>Las sentencias de las Salas serán definitivas conforme a lo dispuesto en el art. 44.2.</p></Article>

      <Article n="43">
       <p>Dentro de <mark className="number">3 meses</mark> desde la sentencia de una Sala, cualquier parte puede pedir, en casos excepcionales, la remisión a la Gran Sala.</p>
       <p>Un colegio de <mark className="number">5 jueces</mark> la aceptará si el asunto plantea una cuestión grave relativa a la interpretación o aplicación del Convenio o sus Protocolos, o una cuestión grave de carácter general.</p>
       <p>Si el colegio acepta la solicitud, la Gran Sala resolverá el asunto mediante sentencia.</p>
      </Article>
      <Trap><b>4 meses</b> = admisibilidad tras resolución interna definitiva. <b>3 meses</b> = solicitud de remisión de una sentencia de Sala a Gran Sala.</Trap>

      <Article n="44"><p>La sentencia de la <mark className="actor">Gran Sala</mark> es definitiva. La de una Sala lo será si las partes renuncian a pedir remisión, si pasan <mark className="number">3 meses</mark> sin solicitarla o si el colegio de la Gran Sala rechaza la solicitud. La sentencia definitiva se hará pública.</p></Article>

      <Article n="45"><p>Las sentencias y resoluciones de admisibilidad o inadmisibilidad serán <mark className="term">motivadas</mark>. Si no hay unanimidad, cualquier juez puede unir una opinión separada.</p></Article>

      <Article n="46">
       <p>Las Altas Partes Contratantes se comprometen a acatar las sentencias definitivas en los litigios en que sean parte.</p>
       <p>La sentencia definitiva se transmite al <mark className="actor">Comité de Ministros</mark>, que <mark className="term">velará por su ejecución</mark>.</p>
       <p>Cuando exista un problema de interpretación que obstaculice la ejecución, el Comité puede remitir el asunto al Tribunal por <mark className="number">mayoría de 2/3</mark>.</p>
       <p>Si considera que un Estado se niega a acatar una sentencia, puede, tras notificación formal y también por <mark className="number">2/3</mark>, remitir al Tribunal la cuestión de incumplimiento.</p>
       <p>Si el Tribunal aprecia incumplimiento, devuelve el asunto al Comité de Ministros para que examine las medidas necesarias; si concluye que no hubo incumplimiento, lo devuelve al Comité, que pondrá fin a su examen.</p>
      </Article>

      <div className="microRule"><span className="miniColor actor">VERDE</span><p><b>Tribunal dicta sentencia. Comité de Ministros supervisa la ejecución.</b> Esa relación es esencial.</p></div>
    </section>

    <section className="readerSection" id="s08">
      <div className="readerSectionTitle"><span>08</span><div><small>ARTS. 47–51</small><h2>Opiniones consultivas y cierre</h2></div></div>

      <Article n="47"><p>El Tribunal puede emitir opiniones consultivas a solicitud del <mark className="actor">Comité de Ministros</mark> sobre cuestiones jurídicas de interpretación del Convenio y Protocolos. No pueden referirse al contenido o extensión de los derechos del Título I ni a cuestiones que pudieran surgir de un recurso. La solicitud se adopta por <mark className="number">voto mayoritario</mark> de los representantes con derecho a intervenir.</p></Article>

      <Article n="48"><p>El propio Tribunal decide si la solicitud de opinión consultiva entra dentro de su competencia.</p></Article>
      <Article n="49"><p>La opinión consultiva estará motivada; si no es unánime, cualquier juez puede formular opinión separada. Se comunica al Comité de Ministros.</p></Article>
      <Article n="50"><p>Los gastos de funcionamiento del Tribunal corren a cargo del <mark className="actor">Consejo de Europa</mark>.</p></Article>
      <Article n="51"><p>Los jueces gozan de los privilegios e inmunidades previstos en el Estatuto del Consejo de Europa y acuerdos correspondientes.</p></Article>

      <div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p><b>Consejo de Europa</b> paga los gastos del Tribunal. <b>Comité de Ministros</b> supervisa la ejecución de sentencias y puede solicitar opiniones consultivas.</p></div>
    </section>

    <section className="examVocabulary" id="s09">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
      <h2>Literalidades que debes reconocer</h2>
      <div className="vocabGrid">
       <div><strong>más alta consideración moral</strong><span>Art. 21 · condición del juez.</span></div>
       <div><strong>jurisconsultos</strong><span>Art. 21 · reconocida competencia.</span></div>
       <div><strong>a título individual</strong><span>Art. 21 · condición de los jueces.</span></div>
       <div><strong>periodo subsiguiente</strong><span>No aparece aquí para jueces TEDH: éstos no son reelegibles.</span></div>
       <div><strong>jurisprudencia bien establecida</strong><span>Art. 28 · permite al Comité resolver fondo.</span></div>
       <div><strong>manifiestamente mal fundada</strong><span>Art. 35 · inadmisibilidad.</span></div>
       <div><strong>perjuicio importante</strong><span>Art. 35 · criterio de admisibilidad.</span></div>
       <div><strong>satisfacción equitativa</strong><span>Art. 41.</span></div>
       <div><strong>opinión por separado</strong><span>Arts. 45 y 49.</span></div>
       <div><strong>velará por su ejecución</strong><span>Art. 46 · Comité de Ministros.</span></div>
      </div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MATRIZ DE NÚMEROS</div>
      <h2>El bloque en cifras</h2>
      <div className="examMatrixGrid">
       <div><span>Candidatos</span><b>&lt;65</b><small>al recibirse la lista</small></div>
       <div><span>Lista</span><b>3</b><small>candidatos por Parte</small></div>
       <div><span>Mandato juez</span><b>9 años</b><small>no reelegible</small></div>
       <div><span>Presidente</span><b>3 años</b><small>reelegible</small></div>
       <div><span>Formaciones</span><b>1·3·7·17</b><small>juez / Comité / Sala / Gran Sala</small></div>
       <div><span>Sala excepcional</span><b>5</b><small>decisión unánime CM</small></div>
       <div><span>Admisibilidad</span><b>4 meses</b><small>desde resolución definitiva</small></div>
       <div><span>Remisión GS</span><b>3 meses</b><small>colegio de 5 jueces</small></div>
       <div><span>Ejecución</span><b>2/3</b><small>remisión art. 46</small></div>
      </div>
    </section>

    <section className="examDrill">
      <div className="examDrillHead"><Brain size={18}/><div><span className="eyebrow">MINITEST DE CIERRE</span><h2>15 trampas del bloque 1.3</h2></div></div>
      <ol>
       <li><b>¿El TEDH funciona de forma temporal o permanente?</b><span>Permanente.</span></li>
       <li><b>¿Quién elige a los jueces?</b><span>La Asamblea Parlamentaria, por mayoría absoluta, de una lista de 3 candidatos.</span></li>
       <li><b>¿Duración del mandato?</b><span>9 años, no reelegible.</span></li>
       <li><b>¿Mayoría para relevar a un juez?</b><span>Dos tercios de los demás jueces.</span></li>
       <li><b>¿Formaciones?</b><span>1, 3, 7 y 17 jueces.</span></li>
       <li><b>¿Quién puede reducir una Sala de 7 a 5?</b><span>El Comité de Ministros, por decisión unánime, a solicitud del Pleno.</span></li>
       <li><b>¿Qué puede hacer un juez único?</b><span>Declarar inadmisible o eliminar del registro; si no, remite.</span></li>
       <li><b>¿Qué exige el Comité para decidir?</b><span>Unanimidad.</span></li>
       <li><b>¿Cuándo puede el Comité decidir el fondo?</b><span>Cuando exista jurisprudencia bien establecida.</span></li>
       <li><b>¿Plazo para acudir al TEDH?</b><span>4 meses desde la resolución interna definitiva, tras agotar recursos internos.</span></li>
       <li><b>¿Puede admitirse una demanda anónima?</b><span>No.</span></li>
       <li><b>¿Plazo para pedir remisión a Gran Sala?</b><span>3 meses.</span></li>
       <li><b>¿Cuántos jueces tiene el colegio que decide esa remisión?</b><span>5.</span></li>
       <li><b>¿Quién supervisa la ejecución de sentencias?</b><span>El Comité de Ministros.</span></li>
       <li><b>¿Quién paga los gastos del Tribunal?</b><span>El Consejo de Europa.</span></li>
      </ol>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">RESUMEN DEL BLOQUE 1.3</div>
      <h2>Si fallas esto, vuelve arriba</h2>
      <div className="summaryGrid">
       <div><span>Jueces</span><strong>igual a Altas Partes</strong></div>
       <div><span>Mandato</span><strong>9 años · no reelegibles</strong></div>
       <div><span>Formaciones</span><strong>1 · 3 · 7 · 17</strong></div>
       <div><span>Admisibilidad</span><strong>4 meses</strong></div>
       <div><span>Gran Sala</span><strong>3 meses · colegio de 5</strong></div>
       <div><span>Ejecución</span><strong>Comité de Ministros · 2/3</strong></div>
      </div>
    </section>

    <div className="readerNext split">
      <Link href="/app/temario/tema-1/1-2"><ArrowLeft size={16}/> 1.2 · DUDH</Link>
      <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.4 · Carta Social Europea (revisada)</h3><p>Derechos sociales, compromisos estatales, supervisión y reclamaciones.</p></div>
      <Link href="/app/temario/tema-1/1-4">Continuar <ArrowRight size={16}/></Link>
    </div>
   </article>
  </div>
 </div>
}