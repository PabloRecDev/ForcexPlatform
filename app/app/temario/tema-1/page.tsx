import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Bookmark, CheckCircle2, ChevronRight, Clock3,
  FileText, Flag, Highlighter, Info, ListChecks, Scale, Search, ShieldCheck,
  AlertTriangle, Brain, Target, BookMarked
} from 'lucide-react';

const blocks = [
  ['1.1','Carta de las Naciones Unidas. Órganos','Órganos principales','Arts. 7–22 · 23–32 · 61–72 · 86–101','/app/temario/tema-1'],
  ['1.2','Declaración Universal de Derechos Humanos','DUDH','30 artículos','/app/temario/tema-1/1-2'],
  ['1.3','Convenio Europeo de Derechos Humanos · TEDH','TEDH','Arts. 19–51','/app/temario/tema-1/1-3'],
  ['1.4','Carta Social Europea (revisada)','Carta Social Europea','31 artículos + Anexo','/app/temario/tema-1/1-4'],
  ['1.5','PIDESC','Pacto ONU','31 artículos','/app/temario/tema-1/1-5'],
  ['1.6','PIDCP','Pacto ONU','53 artículos','/app/temario/tema-1/1-6'],
  ['1.7','Consejo de Derechos Humanos de la ONU','Resolución 60/251','16 párrafos operativos','/app/temario/tema-1/1-7'],
  ['1.8','Convención contra la Tortura','CAT','33 artículos','/app/temario/tema-1/1-8'],
  ['1.9','Protocolo Facultativo contra la Tortura','OPCAT','37 artículos','/app/temario/tema-1/1-9'],
  ['1.10','Carta de Derechos Fundamentales de la UE','Carta UE','54 artículos','/app/temario/tema-1/1-10'],
  ['1.11','Estatuto de Roma de la CPI','CPI','Arts. 1–128 + 8 bis · 15 bis · 15 ter','/app/temario/tema-1/1-11'],
  ['1.12','LO 18/2003 de cooperación con la CPI','Cooperación España–CPI','25 artículos + disposiciones','/app/temario/tema-1/1-12'],
  ['1.13','Defensor del Pueblo · Consejo Asesor del MNP','MNP','Arts. 19–22','/app/temario/tema-1/1-13'],
];

function Article({n,children}:{n:string,children:React.ReactNode}) {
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
    <Link href="/app/temario" className="backToLibrary"><ArrowLeft size={14}/> Volver al temario</Link></div>

  <section className="temaHero">
    <div>
      <div className="eyebrow">TEMA 1 · DERECHOS HUMANOS</div>
      <h1>Derechos Humanos</h1>
      <p>Teoría orientada a test: literalidad, cifras, órganos, excepciones, palabras poco habituales y trampas de redacción.</p>
      <div className="temaMeta">
        <span><FileText size={14}/> 13 bloques</span>
        <span><Clock3 size={14}/> Tema extenso</span>
        
      </div>
    </div>
    <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.1</strong><small>de 13 bloques del Tema 1</small></div></section>

  <section className="temaIndex">
    <div className="temaIndexHead">
      <div><span className="eyebrow">Estructura</span><h2>13 bloques. Un único tema.</h2></div>
      <p>El alumno entra en cada bloque y estudia el contenido completo, no un resumen superficial.</p>
    </div>
    <div className="temaBlockGrid">
      {blocks.map((b,i)=><Link key={b[0]} href={(b[4] as string)||'#'} className={i===0?'temaBlock active':'temaBlock'}>
        <div className="temaBlockNo">{b[0]}</div>
        <div><strong>{b[1]}</strong><span>{b[2]} · {b[3]}</span></div>
        <ChevronRight size={16}/>
      </Link>)}
    </div>
  </section>

  <div className="temaReaderLayout">
    <aside className="readerNav">
      <div className="readerNavTitle"><span>Bloque actual</span><strong>1.1 · Carta ONU</strong></div>
      <nav>
        <a href="#organos" className="active">Órganos · arts. 7–8</a>
        <a href="#asamblea">Asamblea General · arts. 9–22</a>
        <a href="#seguridad">Consejo de Seguridad · arts. 23–32</a>
        <a href="#ecosoc">ECOSOC · arts. 61–72</a>
        <a href="#fiduciaria">Administración Fiduciaria · arts. 86–91</a>
        <a href="#cij">CIJ · arts. 92–96</a>
        <a href="#secretaria">Secretaría · arts. 97–101</a>
        <a href="#repaso">Repaso de examen</a>
      </nav>
      <div className="readerNavFoot"><span>Bloque 1.1</span><b>Estudio integral</b></div>
    </aside>

    <article className="readerPaper" id="bloque-11">
      <header className="readerHeader">
        <div className="eyebrow">BLOQUE 1.1</div>
        <h1>Carta de las Naciones Unidas. Órganos</h1>
        <p>Este bloque concentra una gran cantidad de preguntas mecánicas: quién hace qué, cuántos miembros hay, qué mayoría se exige, quién nombra, quién recomienda, cuándo existe excepción y qué expresión literal utiliza la norma.</p>
        <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>
        <section className="colorCode">
          <div className="colorCodeHead">
            <div>
              <span className="eyebrow">CÓDIGO DE COLORES FORCEX</span>
              <h3>Lee el tema como si ya estuvieras haciendo el test</h3>
            </div>
            <small>Se mantiene igual en todo el temario</small>
          </div>
          <div className="colorCodeGrid">
            <div className="colorItem actor"><span className="swatch"/> <div><strong>VERDE · ÓRGANO / SUJETO</strong><p>Quién actúa, quién nombra, quién decide, quién recibe.</p><em>Ej.: Asamblea General · Consejo de Seguridad</em></div></div>
            <div className="colorItem number"><span className="swatch"/> <div><strong>DORADO · CIFRA / PLAZO / MAYORÍA</strong><p>Números que pueden cambiar una respuesta correcta por una falsa.</p><em>Ej.: 15 miembros · 2 años · 2/3 · 9 votos</em></div></div>
            <div className="colorItem trap"><span className="swatch"/> <div><strong>ROJO · NEGACIÓN / EXCEPCIÓN / TRAMPA</strong><p>Palabras que suelen girar completamente el sentido del artículo.</p><em>Ej.: no hará recomendación · no reelegible · sin derecho a voto</em></div></div>
            <div className="colorItem term"><span className="swatch"/> <div><strong>AZUL · LITERALIDAD RARA</strong><p>Expresiones poco habituales que conviene reconocer casi de memoria.</p><em>Ej.: ipso facto · subsiguiente · fideicometido · presentes y votantes</em></div></div>
          </div>
        </section>
      </header>

      <section className="readerSection" id="organos">
        <div className="readerSectionTitle"><span>01</span><div><small>CAPÍTULO III</small><h2>Órganos</h2></div></div>

        <Article n="7">
          <p><b>1.</b> Se establecen como <mark className="actor">órganos principales</mark> de Naciones Unidas: <mark className="actor">Asamblea General</mark>, <mark className="actor">Consejo de Seguridad</mark>, <mark className="actor">Consejo Económico y Social</mark>, <mark className="actor">Consejo de Administración Fiduciaria</mark>, <mark className="actor">Corte Internacional de Justicia</mark> y <mark className="actor">Secretaría</mark>.</p>
          <p><b>2.</b> Se podrán establecer <mark className="trap">los órganos subsidiarios que se estimen necesarios</mark>.</p>
        </Article>

        <div className="fxSixGrid">
          {['Asamblea General','Consejo de Seguridad','Consejo Económico y Social','Consejo de Administración Fiduciaria','Corte Internacional de Justicia','Secretaría'].map((x,i)=><div key={x}><span>0{i+1}</span><strong>{x}</strong></div>)}
        </div>

        <Exam>Memoriza la lista completa. Una pregunta típica cambia uno de los seis por un órgano que <b>no</b> es principal.</Exam>
        <div className="microRule"><span className="miniColor actor">VERDE</span><p>En este artículo, todo lo verde son <b>órganos principales</b>. Si una opción introduce otro órgano, sospecha.</p></div>

        <Article n="8"><p>La Organización <mark className="trap">no establecerá restricciones</mark> en cuanto a la elegibilidad de hombres y mujeres para participar <mark className="term">en condiciones de igualdad y en cualquier carácter</mark> en las funciones de sus órganos principales y subsidiarios.</p></Article>
        <Trap>La expresión que conviene reconocer es <b>“en cualquier carácter”</b>. Es una formulación poco natural y por eso resulta muy preguntable.</Trap>
      </section>

      <section className="readerSection" id="asamblea">
        <div className="readerSectionTitle"><span>02</span><div><small>CAPÍTULO IV</small><h2>Asamblea General</h2></div></div>

        <h3>Composición</h3>
        <Article n="9">
          <p><b>1.</b> La Asamblea General estará integrada por <mark className="actor">todos los Miembros de Naciones Unidas</mark>.</p>
          <p><b>2.</b> Ningún miembro podrá tener <mark className="number">más de cinco representantes</mark>.</p>
        </Article>
        <Trap><b>5 representantes no significa 5 votos.</b> La regla del voto aparece después: cada miembro tiene un solo voto.</Trap>
        <div className="microRule"><span className="miniColor number">DORADO</span><p>Las cifras deben memorizarse con su contexto: <b>5 representantes</b>, pero <b>1 voto</b>.</p></div>

        <h3>Funciones y poderes</h3>
        <Article n="10"><p>Puede discutir <mark className="term">cualesquier asuntos o cuestiones</mark> dentro de los límites de la Carta o relativos a los poderes y funciones de cualquiera de sus órganos y, salvo lo previsto en el artículo 12, formular recomendaciones.</p></Article>
        <Article n="11">
          <p><b>1.</b> Puede considerar principios generales de cooperación para el mantenimiento de la paz y la seguridad internacionales, incluidos <mark className="term">desarme</mark> y <mark className="term">regulación de armamentos</mark>.</p>
          <p><b>2.</b> Puede discutir cuestiones de paz y seguridad que le presenten un miembro, el Consejo de Seguridad o, en los términos previstos, un Estado no miembro. Cuando se requiera <mark className="trap">acción</mark>, la cuestión será referida al Consejo de Seguridad.</p>
          <p><b>3.</b> Puede llamar la atención del Consejo de Seguridad sobre situaciones susceptibles de poner en peligro la paz y la seguridad internacionales.</p>
        </Article>
        <Article n="12">
          <p><b>1.</b> Mientras el Consejo de Seguridad esté desempeñando las funciones que le asigna la Carta respecto de una controversia o situación, la Asamblea General <mark className="trap">no hará recomendación alguna</mark> sobre ella, <mark className="trap">a no ser que lo solicite el Consejo de Seguridad</mark>.</p>
          <p><b>2.</b> El Secretario General, con el consentimiento del Consejo de Seguridad, informará a la Asamblea General en cada periodo de sesiones sobre los asuntos relativos al mantenimiento de la paz y seguridad que esté tratando el Consejo; cuando el Consejo deje de tratarlos, informará también a la Asamblea o, si ésta no está reunida, a los Miembros de Naciones Unidas.</p>
        </Article>
        <Trap>La palabra decisiva es <b>recomendación</b>. El artículo 12 no dice que la Asamblea no pueda hablar del asunto en absoluto.</Trap>
        <div className="microRule"><span className="miniColor trap">ROJO</span><p>Lee siempre el rojo antes de responder: suele contener el <b>no</b>, la excepción o la condición que convierte la opción en falsa.</p></div>

        <Article n="13">
          <p><b>1.a.</b> Promueve estudios y recomendaciones para fomentar la cooperación internacional en el campo político y el <mark className="term">desarrollo progresivo del Derecho internacional y su codificación</mark>.</p>
          <p><b>1.b.</b> También promueve la cooperación internacional en materias económica, social, cultural, educativa y sanitaria, y la efectividad de los derechos humanos y libertades fundamentales <mark className="trap">sin hacer distinción por motivos de raza, sexo, idioma o religión</mark>.</p>
          <p><b>2.</b> Las responsabilidades, funciones y poderes de la Asamblea en estas materias se desarrollan también en los Capítulos IX y X de la Carta.</p>
        </Article>

        <Article n="14">
          <p>Salvo lo dispuesto en el art. 12, la Asamblea puede recomendar medidas para el <mark className="term">arreglo pacífico</mark> de cualquier situación, <mark className="term">sea cual fuere su origen</mark>, que pueda perjudicar el bienestar general o las relaciones amistosas entre naciones.</p>
          <p>Esto incluye situaciones resultantes de una violación de las disposiciones de la Carta que enuncian los Propósitos y Principios de Naciones Unidas.</p>
        </Article>
        <Article n="15">
          <p><b>1.</b> Recibe y considera informes <mark className="term">anuales y especiales</mark> del Consejo de Seguridad. Deben incluir una relación de las medidas que éste haya decidido aplicar o haya aplicado para mantener la paz y seguridad internacionales.</p>
          <p><b>2.</b> También recibe y considera informes de los demás órganos de Naciones Unidas.</p>
        </Article>
        <Article n="16">
          <p>Desempeña, respecto del régimen internacional de administración fiduciaria, las funciones atribuidas por los Capítulos XII y XIII, incluida la aprobación de los acuerdos de administración fiduciaria de <mark className="term">zonas no designadas como estratégicas</mark>.</p>
        </Article>
        <Article n="17">
          <p><b>1.</b> Examina y aprueba el presupuesto de la Organización.</p>
          <p><b>2.</b> Los miembros sufragan los gastos en la proporción que determine la Asamblea.</p>
          <p><b>3.</b> Considera y aprueba los arreglos financieros y presupuestarios con organismos especializados del art. 57 y examina sus presupuestos administrativos para formular recomendaciones.</p>
        </Article>

        <h3>Votación</h3>
        <Article n="18">
          <p><b>1.</b> Cada miembro tiene <mark className="number">un voto</mark>.</p>
          <p><b>2.</b> Las cuestiones importantes requieren <mark className="number">mayoría de dos tercios</mark> de los <mark className="term">miembros presentes y votantes</mark>.</p>
          <p><b>3.</b> Las demás cuestiones se deciden por <mark className="number">mayoría</mark> de los miembros presentes y votantes.</p>
        </Article>

        <div className="fxCompare">
          <div><span>CUESTIONES IMPORTANTES</span><strong>2/3</strong><p>Paz y seguridad, elección de no permanentes del Consejo de Seguridad, ECOSOC y determinados miembros del Consejo de Administración Fiduciaria; admisión, suspensión, expulsión, régimen fiduciario y presupuesto.</p></div>
          <div><span>OTRAS CUESTIONES</span><strong>Mayoría</strong><p>También la decisión de añadir nuevas categorías que deban resolverse por dos tercios.</p></div>
        </div>
        <Exam>La fórmula completa es <b>“dos tercios de los miembros presentes y votantes”</b>. En test suelen eliminar “presentes”, “votantes” o ambos.</Exam>

        <Article n="19"><p>El miembro en <mark className="term">mora</mark> en el pago de cuotas <mark className="trap">no tendrá voto</mark> cuando la suma adeudada sea <mark className="number">igual o superior al total de las cuotas de los dos años anteriores completos</mark>. La Asamblea puede permitirle votar si la mora se debe a <mark className="term">circunstancias ajenas a su voluntad</mark>.</p></Article>

        <h3>Procedimiento</h3>
        <Article n="20">
          <p>La Asamblea se reúne <mark className="number">anualmente</mark> en sesiones ordinarias y, cuando las circunstancias lo exijan, en sesiones extraordinarias.</p>
          <p>El Secretario General convoca las extraordinarias a solicitud del Consejo de Seguridad o de la <mark className="number">mayoría de los Miembros</mark> de Naciones Unidas.</p>
        </Article>
        <Article n="21"><p>Dicta su propio reglamento y elige a su Presidente <mark className="term">para cada periodo de sesiones</mark>.</p></Article>
        <Article n="22"><p>Puede establecer los órganos subsidiarios que estime necesarios para el desempeño de sus funciones.</p></Article>
      </section>

      <section className="readerSection" id="seguridad">
        <div className="readerSectionTitle"><span>03</span><div><small>CAPÍTULO V</small><h2>Consejo de Seguridad</h2></div></div>

        <Article n="23">
          <p><b>1.</b> Se compone de <mark className="number">15 miembros</mark>. El texto de la Carta enumera como permanentes a la República de China, Francia, la Unión de las Repúblicas Socialistas Soviéticas, el Reino Unido de Gran Bretaña e Irlanda del Norte y los Estados Unidos de América; los otros <mark className="number">10</mark> son elegidos como no permanentes.</p>
          <p>En la elección de no permanentes se presta especial atención, en primer término, a la contribución de los miembros al mantenimiento de la paz y la seguridad y a los demás Propósitos de la Organización, así como a una <mark className="term">distribución geográfica equitativa</mark>.</p>
          <p><b>2.</b> Los no permanentes son elegidos por <mark className="number">2 años</mark>. La Carta conserva además una regla transitoria sobre la primera elección posterior a la ampliación de 11 a 15 miembros: dos de los cuatro nuevos miembros fueron elegidos por un año. Los salientes <mark className="trap">no serán reelegibles para el periodo subsiguiente</mark>.</p>
          <p><b>3.</b> Cada miembro tendrá <mark className="number">un representante</mark>.</p>
        </Article>
        <div className="fxMetricRow"><div><strong>15</strong><span>miembros</span></div><div><strong>5</strong><span>permanentes</span></div><div><strong>10</strong><span>no permanentes</span></div><div><strong>2</strong><span>años</span></div></div>
        <Trap>“No reelegibles para el periodo subsiguiente” no significa “nunca reelegibles”. La trampa está en <b>subsiguiente</b>.</Trap>

        <Article n="24">
          <p><b>1.</b> Los miembros confieren al Consejo la <mark className="term">responsabilidad primordial</mark> de mantener la paz y la seguridad internacionales y reconocen que actúa <mark className="term">a nombre de ellos</mark>.</p>
          <p><b>2.</b> En el desempeño de esas funciones procederá de acuerdo con los Propósitos y Principios de la ONU; sus poderes se desarrollan en los capítulos correspondientes de la Carta.</p>
          <p><b>3.</b> Presentará a la Asamblea General <mark className="term">informes anuales</mark> y, cuando sea necesario, informes especiales.</p>
        </Article>
        <Article n="25"><p>Los miembros convienen en <mark className="term">aceptar y cumplir</mark> las decisiones del Consejo de Seguridad.</p></Article>
        <Article n="26"><p>A fin de promover el establecimiento y mantenimiento de la paz y seguridad internacionales con la <mark className="term">menor desviación posible de los recursos humanos y económicos del mundo hacia los armamentos</mark>, el Consejo, con ayuda del <mark className="actor">Comité de Estado Mayor</mark>, elaborará planes para un sistema de regulación de armamentos y los someterá a los miembros.</p></Article>

        <h3>Votación</h3>
        <Article n="27">
          <p><b>1.</b> Cada miembro tiene <mark className="number">un voto</mark>.</p>
          <p><b>2.</b> Las cuestiones de procedimiento requieren <mark className="number">9 votos afirmativos</mark>.</p>
          <p><b>3.</b> Las demás cuestiones requieren también <mark className="number">9 votos afirmativos</mark>, incluidos los votos afirmativos de los miembros permanentes; en los supuestos previstos, la parte en una controversia <mark className="trap">se abstendrá de votar</mark>.</p>
        </Article>
        <Exam>En ambos tipos de cuestión aparece el número <b>9</b>. La diferencia está en el requisito adicional relativo a los permanentes y en la abstención de la parte en una controversia.</Exam>

        <h3>Procedimiento</h3>
        <Article n="28">
          <p><b>1.</b> Se organizará de modo que pueda <mark className="term">funcionar continuamente</mark>; cada miembro tendrá en todo momento representante en la sede de la Organización.</p>
          <p><b>2.</b> Celebrará reuniones periódicas en las que cada miembro puede, si lo desea, estar representado por un miembro de su Gobierno u otro representante especialmente designado.</p>
          <p><b>3.</b> Puede celebrar reuniones fuera de la sede de la Organización en los lugares que considere más apropiados para facilitar sus labores.</p>
        </Article>
        <Article n="29"><p>Puede establecer los órganos subsidiarios que estime necesarios para desempeñar sus funciones.</p></Article>
        <Article n="30"><p>Dicta su propio reglamento, que establecerá el método de elegir a su Presidente.</p></Article>
        <Article n="31"><p>Cualquier Miembro de Naciones Unidas que no sea miembro del Consejo puede participar <mark className="trap">sin derecho a voto</mark> en la discusión de una cuestión cuando el Consejo considere que sus intereses están afectados de manera especial.</p></Article>
        <Article n="32"><p>Un Miembro sin asiento en el Consejo o un Estado no miembro, si es parte en una controversia examinada por el Consejo, será invitado a participar <mark className="trap">sin derecho a voto</mark>. El Consejo fijará las condiciones que estime justas para Estados no miembros de la ONU.</p></Article>
      </section>

      <section className="readerSection" id="ecosoc">
        <div className="readerSectionTitle"><span>04</span><div><small>CAPÍTULO X</small><h2>Consejo Económico y Social</h2></div></div>

        <Article n="61">
          <p><b>1.</b> Está integrado por <mark className="number">54 miembros</mark> elegidos por la Asamblea General. <mark className="number">18 miembros</mark> son elegidos cada año por <mark className="number">3 años</mark>. Los salientes <mark className="term">son reelegibles</mark> para el periodo subsiguiente.</p>
          <p><b>2.</b> La Carta conserva una regla transitoria correspondiente a la ampliación histórica de 27 a 54 miembros: se eligieron 27 adicionales, con escalonamiento de mandatos de 1, 2 y 3 años conforme a las disposiciones de la Asamblea.</p>
          <p><b>3.</b> Cada miembro tiene <mark className="number">un representante</mark>.</p>
        </Article>
        <div className="fxMetricRow"><div><strong>54</strong><span>miembros</span></div><div><strong>18</strong><span>cada año</span></div><div><strong>3</strong><span>años</span></div><div><strong>Sí</strong><span>reelegibles</span></div></div>
        <Trap>Consejo de Seguridad: no reelegibles para el periodo subsiguiente. ECOSOC: <b>sí son reelegibles</b>. Comparación clásica.</Trap>

        <Article n="62">
          <p><b>1.</b> Puede hacer o iniciar estudios e informes sobre asuntos internacionales económicos, sociales, culturales, educativos, sanitarios y conexos, y formular recomendaciones a Asamblea, Miembros y organismos especializados.</p>
          <p><b>2.</b> Puede formular recomendaciones para promover respeto y efectividad de derechos humanos y libertades fundamentales.</p>
          <p><b>3.</b> Puede convocar conferencias internacionales sobre materias de su competencia conforme a las reglas de la Organización.</p>
        </Article>
        <Article n="63">
          <p><b>1.</b> Puede concertar acuerdos con organismos especializados del art. 57 para determinar condiciones de vinculación con la Organización; requieren aprobación de la Asamblea General.</p>
          <p><b>2.</b> Puede coordinar sus actividades mediante consultas y recomendaciones a organismos, Asamblea y Miembros.</p>
        </Article>
        <Article n="64">
          <p><b>1.</b> Puede adoptar medidas para obtener <mark className="term">informes periódicos</mark> de organismos especializados y hacer arreglos con Miembros y organismos para obtener informes sobre medidas tomadas para hacer efectivas sus recomendaciones y las de la Asamblea.</p>
          <p><b>2.</b> Puede comunicar a la Asamblea General sus observaciones sobre esos informes.</p>
        </Article>
        <Article n="65"><p>Puede suministrar información al Consejo de Seguridad y <mark className="trap">deberá darle la ayuda que éste le solicite</mark>.</p></Article>
        <Article n="66">
          <p><b>1.</b> Desempeña funciones de su competencia relacionadas con el cumplimiento de recomendaciones de la Asamblea General.</p>
          <p><b>2.</b> Puede prestar, con aprobación de la Asamblea, los servicios que soliciten Miembros y organismos especializados.</p>
          <p><b>3.</b> Desempeña las demás funciones prescritas en la Carta o que le asigne la Asamblea.</p>
        </Article>
        <Article n="67"><p><b>1.</b> Cada miembro tiene un voto. <b>2.</b> Las decisiones se adoptan por mayoría de los <mark className="term">miembros presentes y votantes</mark>.</p></Article>
        <Article n="68"><p>Establece comisiones de orden económico y social, comisiones para la promoción de derechos humanos y las demás necesarias para sus funciones.</p></Article>
        <Article n="69"><p>Invitará a cualquier Miembro de la ONU a participar <mark className="trap">sin derecho a voto</mark> en deliberaciones sobre asuntos de particular interés para ese Miembro.</p></Article>
        <Article n="70"><p>Puede hacer arreglos para que representantes de organismos especializados participen <mark className="trap">sin derecho a voto</mark> en sus deliberaciones y comisiones, y para que representantes propios participen en las de aquellos organismos.</p></Article>
        <Article n="71"><p>Puede celebrar consultas con <mark className="term">organizaciones no gubernamentales</mark> internacionales y, cuando proceda, nacionales; en este último caso, previa consulta con el respectivo Miembro de Naciones Unidas.</p></Article>
        <Article n="72"><p><b>1.</b> Dicta su reglamento, incluido el método de elegir Presidente. <b>2.</b> Se reúne cuando sea necesario y el reglamento debe prever convocatoria a solicitud de la <mark className="number">mayoría de sus miembros</mark>.</p></Article>
      </section>

      <section className="readerSection" id="fiduciaria">
        <div className="readerSectionTitle"><span>05</span><div><small>CAPÍTULO XIII</small><h2>Consejo de Administración Fiduciaria</h2></div></div>

        <Article n="86">
          <p>Su composición combina: miembros que administren <mark className="term">territorios fideicometidos</mark>; determinados miembros del artículo 23 que no administren esos territorios; y otros miembros elegidos por la Asamblea General por <mark className="number">3 años</mark> para asegurar equilibrio entre administradores y no administradores.</p>
          <p>Cada miembro designará a una persona <mark className="term">especialmente calificada</mark> para representarlo.</p>
        </Article>
        <Trap><b>Fideicometido</b> es de esas palabras que conviene reconocer visualmente. No la sustituyas mentalmente por “territorio administrado” en un test literal.</Trap>

        <Article n="87">
          <p>La Asamblea General y, bajo su autoridad, el Consejo pueden: <b>a.</b> considerar informes de la autoridad administradora; <b>b.</b> aceptar y examinar peticiones en consulta con ella; <b>c.</b> disponer visitas periódicas en fechas convenidas; y <b>d.</b> adoptar otras medidas conforme a los acuerdos de administración fiduciaria.</p>
        </Article>
        <Article n="88"><p>Formula un <mark className="term">cuestionario</mark> sobre adelanto político, económico, social y educativo de habitantes de cada territorio fideicometido; la autoridad administradora rinde a la Asamblea General un <mark className="number">informe anual</mark> basado en ese cuestionario.</p></Article>
        <Article n="89"><p><b>1.</b> Cada miembro tiene un voto. <b>2.</b> Las decisiones se adoptan por mayoría de los <mark className="term">miembros presentes y votantes</mark>.</p></Article>
        <Article n="90"><p><b>1.</b> Dicta su reglamento, incluido el método de elegir Presidente. <b>2.</b> Se reúne cuando sea necesario y el reglamento prevé convocación a solicitud de la mayoría de sus miembros.</p></Article>
        <Article n="91"><p>Cuando lo estime conveniente, se valdrá de la ayuda del ECOSOC y de los organismos especializados respecto de asuntos de la competencia de éstos.</p></Article>
      </section>

      <section className="readerSection" id="cij">
        <div className="readerSectionTitle"><span>06</span><div><small>CAPÍTULO XIV</small><h2>Corte Internacional de Justicia</h2></div></div>

        <Article n="92"><p>La Corte Internacional de Justicia es el <mark className="term">órgano judicial principal</mark> de Naciones Unidas y funciona conforme al Estatuto anexo, que forma parte integrante de la Carta.</p></Article>
        <Article n="93"><p>Todos los miembros de Naciones Unidas son <mark className="term" title="Por el propio hecho">ipso facto</mark> partes en el Estatuto de la Corte. Un Estado no miembro puede llegar a ser parte en las condiciones que determine la Asamblea General a recomendación del Consejo de Seguridad.</p></Article>
        <Article n="94"><p>Cada miembro se compromete a cumplir las decisiones de la Corte en todo litigio en que sea parte. Si una parte deja de cumplir las obligaciones que le imponga un fallo, la otra puede recurrir al <mark className="actor">Consejo de Seguridad</mark>, que podrá, si lo cree necesario, <mark className="term">hacer recomendaciones o dictar medidas</mark> para que se lleve a efecto la ejecución del fallo.</p></Article>
        <Article n="95"><p>La Carta no impide encomendar diferencias a otros tribunales en virtud de acuerdos existentes o futuros.</p></Article>
        <Article n="96"><p>La <mark className="actor">Asamblea General</mark> o el <mark className="actor">Consejo de Seguridad</mark> pueden solicitar una opinión consultiva sobre <mark className="term">cualquier cuestión jurídica</mark>. Otros órganos u organismos especializados necesitan autorización de la Asamblea General y solo respecto de cuestiones jurídicas dentro de su esfera de actividad.</p></Article>

        <div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p><b>CIJ</b>: órgano judicial principal de la ONU. <b>CPI</b>: tribunal penal internacional del Estatuto de Roma.</p></div>
        <div className="microRule"><span className="miniColor term">AZUL</span><p>Las expresiones azules son literalidades que el test puede reproducir casi palabra por palabra. <b>Ipso facto</b> es un ejemplo perfecto.</p></div>
      </section>

      <section className="readerSection" id="secretaria">
        <div className="readerSectionTitle"><span>07</span><div><small>CAPÍTULO XV</small><h2>Secretaría</h2></div></div>

        <Article n="97"><p>La Secretaría se compone de un Secretario General y del personal necesario. El Secretario General es nombrado por la <mark className="actor">Asamblea General</mark> a recomendación del <mark className="actor">Consejo de Seguridad</mark> y es el <mark className="term">más alto funcionario administrativo</mark> de la Organización.</p></Article>
        <Article n="98"><p>Actúa como Secretario General en las sesiones de Asamblea General, Consejo de Seguridad, ECOSOC y Consejo de Administración Fiduciaria; desempeña las demás funciones que esos órganos le encomienden y rinde a la Asamblea General un <mark className="number">informe anual</mark> sobre las actividades de la Organización.</p></Article>
        <Article n="99"><p>Puede llamar la atención del Consejo de Seguridad hacia cualquier asunto que, en su opinión, pueda poner en peligro el mantenimiento de la paz y la seguridad internacionales.</p></Article>
        <Article n="100">
          <p><b>1.</b> Secretario General y personal <mark className="trap">no solicitarán ni recibirán instrucciones</mark> de ningún gobierno ni autoridad ajena a la Organización y se abstendrán de actuar de modo incompatible con su condición de funcionarios internacionales responsables únicamente ante la Organización.</p>
          <p><b>2.</b> Cada miembro se compromete a respetar el carácter exclusivamente internacional de sus funciones y a <mark className="trap">no tratar de influir sobre ellos</mark>.</p>
        </Article>
        <Article n="101">
          <p><b>1.</b> El personal será nombrado por el Secretario General conforme a reglas establecidas por la Asamblea General.</p>
          <p><b>2.</b> Se asignará permanentemente personal adecuado al ECOSOC y al Consejo de Administración Fiduciaria y, según sea necesario, a otros órganos; ese personal formará parte de la Secretaría.</p>
          <p><b>3.</b> La consideración primordial será asegurar el <mark className="term">más alto grado de eficiencia, competencia e integridad</mark>, teniendo también en cuenta la <mark className="term">más amplia representación geográfica posible</mark>.</p>
        </Article>
      </section>

      <section className="examVocabulary" id="repaso">
        <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
        <h2>Palabras que tienes que reconocer sin dudar</h2>
        <div className="vocabGrid">
          <div><strong>cualesquier</strong><span>Art. 10 · forma literal poco habitual.</span></div>
          <div><strong>mora</strong><span>Art. 19 · retraso en pago de cuotas.</span></div>
          <div><strong>subsiguiente</strong><span>Art. 23 · periodo inmediatamente posterior.</span></div>
          <div><strong>presentes y votantes</strong><span>Arts. 18, 67 y 89 · fórmula de mayoría.</span></div>
          <div><strong>fideicometido</strong><span>Arts. 86–88 · territorio sometido a administración fiduciaria.</span></div>
          <div><strong>ipso facto</strong><span>Art. 93 · por el propio hecho.</span></div>
          <div><strong>primordial</strong><span>Arts. 24 y 101 · palabra literal relevante.</span></div>
          <div><strong>especialmente calificada</strong><span>Art. 86 · representante en el Consejo Fiduciario.</span></div>
        </div>
      </section>

      <section className="examMatrix">
        <div className="eyebrow">MATRIZ DE MEMORIA</div>
        <h2>Los números que debes clavar</h2>
        <div className="examMatrixGrid">
          <div><span>Asamblea General</span><b>5</b><small>máx. representantes por miembro</small></div>
          <div><span>Asamblea General</span><b>2/3</b><small>cuestiones importantes</small></div>
          <div><span>Mora</span><b>2 años</b><small>cuotas anteriores completas</small></div>
          <div><span>Consejo Seguridad</span><b>15</b><small>5 permanentes + 10 no permanentes</small></div>
          <div><span>No permanentes</span><b>2 años</b><small>mandato</small></div>
          <div><span>Consejo Seguridad</span><b>9</b><small>votos afirmativos</small></div>
          <div><span>ECOSOC</span><b>54</b><small>miembros</small></div>
          <div><span>ECOSOC</span><b>18 / 3</b><small>elegidos cada año / mandato</small></div>
        </div>
      </section>

      <section className="examDrill">
        <div className="examDrillHead"><Brain size={18}/><div><span className="eyebrow">MINITEST DE CIERRE</span><h2>10 trampas del bloque 1.1</h2></div></div>
        <ol>
          <li><b>¿Cuántos representantes puede tener como máximo un miembro en la Asamblea General?</b><span>5.</span></li>
          <li><b>¿Cada representante dispone de un voto?</b><span>No. Cada miembro tiene un voto.</span></li>
          <li><b>¿Qué mayoría se exige para cuestiones importantes?</b><span>Dos tercios de los presentes y votantes.</span></li>
          <li><b>¿Qué periodo de cuotas impagadas puede hacer perder el voto?</b><span>Los dos años anteriores completos.</span></li>
          <li><b>¿Cuántos miembros tiene el Consejo de Seguridad?</b><span>15: 5 permanentes y 10 no permanentes.</span></li>
          <li><b>¿Los no permanentes son reelegibles inmediatamente?</b><span>No, no para el periodo subsiguiente.</span></li>
          <li><b>¿Cuántos votos afirmativos exigen las decisiones del Consejo de Seguridad?</b><span>9.</span></li>
          <li><b>¿Cuántos miembros tiene el ECOSOC?</b><span>54.</span></li>
          <li><b>¿Los miembros salientes del ECOSOC son reelegibles?</b><span>Sí.</span></li>
          <li><b>¿Quién nombra al Secretario General?</b><span>La Asamblea General, a recomendación del Consejo de Seguridad.</span></li>
        </ol>
      </section>

      <section className="readerSummary">
        <div className="eyebrow">RESUMEN DEL BLOQUE 1.1</div>
        <h2>Si fallas esto, vuelve arriba</h2>
        <div className="summaryGrid">
          <div><span>Órganos principales</span><strong>6</strong></div>
          <div><span>Asamblea General</span><strong>5 representantes / 1 voto</strong></div>
          <div><span>Mayoría importante</span><strong>2/3 presentes y votantes</strong></div>
          <div><span>Consejo Seguridad</span><strong>15 = 5 + 10</strong></div>
          <div><span>ECOSOC</span><strong>54 · 18/año · 3 años</strong></div>
          <div><span>Secretario General</span><strong>AG ← recomendación CS</strong></div>
        </div>
      </section>

      <div className="readerNext">
        <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.2 · Declaración Universal de Derechos Humanos</h3><p>Artículos 1–30 · literalidad, palabras trampa y derechos.</p></div>
        <Link href="/app/temario/tema-1/1-2">Continuar <ArrowRight size={16}/></Link>
      </div>
    </article>
  </div>
 </div>
}