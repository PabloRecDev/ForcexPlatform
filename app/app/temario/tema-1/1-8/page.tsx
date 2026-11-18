import Link from 'next/link';
import {ArrowLeft,ArrowRight,ListChecks,ShieldCheck,AlertTriangle,Target,Scale,BookOpenCheck} from 'lucide-react';

function Article({n,title,children}:{n:string,title:string,children:React.ReactNode}) {
 return <section id={"art-"+n.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className="fxArticle examArticle fullArticle"><div className="fxArticleLabel">ARTÍCULO {n} · {title}</div><div>{children}</div></section>
}
function P({children}:{children:React.ReactNode}) { return <p className="articlePoint">{children}</p> }
function Trap({children}:{children:React.ReactNode}) { return <div className="fxCallout trapBox"><div><AlertTriangle size={16}/><strong>TRAMPA DE TEST</strong></div><p>{children}</p></div> }
function Exam({children}:{children:React.ReactNode}) { return <div className="fxCallout exam"><div><Target size={16}/><strong>DATO DE EXAMEN</strong></div><p>{children}</p></div> }
function NoConfundas({children}:{children:React.ReactNode}) { return <div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p>{children}</p></div> }

export default function Page(){
 return <div className="temaMaster">
  <div className="temaMasterTop"><Link href="/app/temario/tema-1/1-7" className="backToLibrary"><ArrowLeft size={14}/> 1.7 · Consejo de Derechos Humanos</Link></div>

  <section className="temaHero compact">
   <div>
    <div className="eyebrow">TEMA 1 · BLOQUE 1.8</div>
    <h1>Convención contra la Tortura y otros Tratos o Penas Crueles, Inhumanos o Degradantes</h1>
    <p>Definición de tortura, prohibición absoluta, no devolución, jurisdicción, extradición, investigación, reparación y Comité contra la Tortura.</p>
    <div className="temaMeta"><span><BookOpenCheck size={14}/> 3 Partes · 33 artículos</span><span><ShieldCheck size={14}/> Fuente normativa oficial</span></div>
   </div>
   <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.8</strong><small>de 13 bloques del Tema 1</small></div>
  </section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.8 · Convención contra la Tortura</strong></div>
    <nav>
      <a href="#mapa" className="active">Mapa</a>
      <a href="#parte1a">Parte I · arts. 1–9</a>
      <a href="#parte1b">Parte I · arts. 10–16</a>
      <a href="#parte2">Parte II · arts. 17–24</a>
      <a href="#parte3">Parte III · arts. 25–33</a>
      <a href="#repaso">Repaso ForceX</a>
    </nav>
    <div className="readerNavFoot"><span>Bloque 1.8</span><b>Estudio integral</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.8</div>
      <h1>Convención contra la Tortura</h1>
      <p>En este bloque los errores suelen venir de confundir <b>tortura</b> con otros malos tratos, olvidar la <b>no devolución</b>, mezclar jurisdicción con extradición o fallar cifras del Comité.</p>
      <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>
    </header>

    <section className="readerSection" id="mapa">
      <div className="readerSectionTitle"><span>00</span><div><small>MAPA</small><h2>33 artículos en 3 Partes</h2></div></div>
      <div className="studyBand">
        <div><span>PARTE I</span><strong>Arts. 1–16</strong><p>Definición, prevención, jurisdicción y garantías.</p></div>
        <div><span>PARTE II</span><strong>Arts. 17–24</strong><p>Comité contra la Tortura y mecanismos de control.</p></div>
        <div><span>PARTE III</span><strong>Arts. 25–33</strong><p>Firma, entrada en vigor, reservas, enmiendas y denuncia.</p></div>
      </div>
      <Exam>El Comité contra la Tortura está formado por <b>10 expertos</b>. Mandato: <b>4 años</b>. Quórum del Comité: <b>6 miembros</b>.</Exam>
    </section>

    <section className="readerSection" id="parte1a">
      <div className="readerSectionTitle"><span>01</span><div><small>PARTE I · ARTS. 1–9</small><h2>Definición, prevención, jurisdicción y extradición</h2></div></div>

      <Article n="1" title="Definición de tortura">
        <P><b>1.</b> Tortura es todo acto por el que se inflijan <mark className="term">intencionadamente</mark> dolores o sufrimientos graves, físicos o mentales, con una finalidad concreta: obtener información o confesión, castigar, intimidar o coaccionar, o por cualquier motivo basado en discriminación.</P>
        <P>Además, debe existir intervención pública: funcionario u otra persona que actúe en funciones públicas, ya sea directamente, por instigación, consentimiento o <mark className="term">aquiescencia</mark>.</P>
        <P>No se consideran tortura los dolores o sufrimientos que deriven únicamente de sanciones legítimas, sean inherentes o incidentales a ellas.</P>
        <P><b>2.</b> La definición no impide que otro instrumento internacional o ley nacional contenga una protección más amplia.</P>
      </Article>
      <Trap>Para que encaje en la definición del art. 1 no basta con que haya sufrimiento grave: hay que mirar <b>intencionalidad + finalidad + vínculo con función pública</b>.</Trap>

      <Article n="2" title="Prohibición absoluta">
        <P><b>1.</b> Todo Estado debe adoptar medidas legislativas, administrativas, judiciales o de otro tipo eficaces para impedir la tortura en cualquier territorio bajo su jurisdicción.</P>
        <P><b>2.</b> <mark className="trap">Ninguna circunstancia excepcional</mark> —guerra, amenaza de guerra, inestabilidad política interna u otra emergencia pública— puede invocarse como justificación.</P>
        <P><b>3.</b> Tampoco puede invocarse una orden de un superior o autoridad para justificar la tortura.</P>
      </Article>

      <Article n="3" title="No devolución">
        <P><b>1.</b> Ningún Estado puede expulsar, devolver o extraditar a una persona a otro Estado cuando existan razones fundadas para creer que estaría en peligro de sufrir tortura.</P>
        <P><b>2.</b> Para valorar ese riesgo deben considerarse todas las circunstancias pertinentes, incluida, cuando proceda, la existencia de un cuadro persistente de violaciones manifiestas, patentes o masivas de derechos humanos.</P>
      </Article>

      <Article n="4" title="Tipificación penal">
        <P><b>1.</b> Deben ser delitos: los actos de tortura, la tentativa y cualquier acto que constituya complicidad o participación.</P>
        <P><b>2.</b> Las penas deben ser adecuadas y tener en cuenta la gravedad de esos delitos.</P>
      </Article>

      <Article n="5" title="Jurisdicción">
        <P><b>1.a.</b> El Estado debe establecer jurisdicción cuando el delito se cometa en territorio bajo su jurisdicción o a bordo de buque o aeronave matriculados en él.</P>
        <P><b>1.b.</b> También cuando el presunto autor sea nacional del Estado.</P>
        <P><b>1.c.</b> Puede hacerlo cuando la víctima sea nacional, si lo considera apropiado.</P>
        <P><b>2.</b> Debe establecer jurisdicción cuando el presunto autor se halle en territorio bajo su jurisdicción y no sea extraditado a alguno de los Estados del apartado 1.</P>
        <P><b>3.</b> La Convención no excluye otras jurisdicciones penales previstas por la legislación nacional.</P>
      </Article>

      <Article n="6" title="Detención e investigación preliminar">
        <P><b>1.</b> Si la persona presuntamente responsable está en su territorio y las circunstancias lo justifican, el Estado debe detenerla o adoptar otras medidas para asegurar su presencia. Solo pueden mantenerse el tiempo necesario para iniciar procedimiento penal o extradición.</P>
        <P><b>2.</b> Debe realizar inmediatamente una investigación preliminar.</P>
        <P><b>3.</b> La persona detenida debe poder comunicarse inmediatamente con el representante más próximo del Estado de su nacionalidad o, si es apátrida, con el del Estado donde resida habitualmente.</P>
        <P><b>4.</b> El Estado debe notificar inmediatamente la detención y sus circunstancias a los Estados previstos en el art. 5.1 y comunicar sin demora el resultado de la investigación preliminar y si pretende ejercer jurisdicción.</P>
      </Article>

      <Article n="7" title="Enjuiciar si no se extradita">
        <P><b>1.</b> Si el Estado no extradita a la persona hallada en su territorio, debe someter el caso a sus autoridades competentes para enjuiciamiento.</P>
        <P><b>2.</b> Las autoridades deben decidir en las mismas condiciones que para cualquier delito grave. En los supuestos del art. 5.2, el nivel probatorio no puede ser menos estricto que en los del art. 5.1.</P>
        <P><b>3.</b> Toda persona encausada debe recibir garantías de trato justo en todas las fases.</P>
      </Article>

      <Article n="8" title="Extradición">
        <P><b>1.</b> Los delitos del art. 4 se consideran incluidos entre los delitos extraditables en los tratados entre Estados Partes y deben incluirse en futuros tratados.</P>
        <P><b>2.</b> Si un Estado exige tratado para extraditar y recibe solicitud de un Estado Parte con el que no tiene tratado, puede considerar la Convención como base jurídica suficiente.</P>
        <P><b>3.</b> Los Estados que no condicionan la extradición a tratado reconocerán esos delitos como extraditables, sujetos a sus condiciones internas.</P>
        <P><b>4.</b> A efectos de extradición, se consideran cometidos tanto en el lugar real como en los territorios de los Estados obligados a establecer jurisdicción conforme al art. 5.1.</P>
      </Article>

      <Article n="9" title="Auxilio judicial mutuo">
        <P><b>1.</b> Los Estados deben prestarse todo el auxilio posible en procedimientos penales relativos a los delitos del art. 4, incluido suministro de pruebas.</P>
        <P><b>2.</b> Lo harán conforme a los tratados de asistencia judicial mutua existentes entre ellos.</P>
      </Article>
    </section>

    <section className="readerSection" id="parte1b">
      <div className="readerSectionTitle"><span>02</span><div><small>PARTE I · ARTS. 10–16</small><h2>Formación, investigación, queja, reparación y prueba</h2></div></div>

      <Article n="10" title="Formación">
        <P><b>1.</b> La prohibición de tortura debe formar parte de la educación e información profesional de personal de aplicación de la ley civil o militar, personal médico, funcionarios y cualquier otra persona que pueda intervenir en custodia, interrogatorio o tratamiento de personas detenidas.</P>
        <P><b>2.</b> La prohibición debe incluirse también en normas e instrucciones relativas a sus deberes y funciones.</P>
      </Article>

      <Article n="11" title="Revisión sistemática">
        <P>El Estado debe revisar sistemáticamente normas, instrucciones, métodos y prácticas de interrogatorio y disposiciones de custodia y tratamiento de personas detenidas o presas para prevenir la tortura.</P>
      </Article>

      <Article n="12" title="Investigación pronta e imparcial">
        <P>Cuando haya motivos razonables para creer que se ha cometido tortura en territorio bajo jurisdicción estatal, las autoridades deben realizar una investigación <mark className="term">pronta e imparcial</mark>.</P>
      </Article>

      <Article n="13" title="Derecho a presentar queja">
        <P>Quien alegue haber sido sometido a tortura tiene derecho a presentar queja y a que su caso sea examinado pronta e imparcialmente.</P>
        <P>El Estado debe proteger al denunciante y a los testigos contra malos tratos o intimidación derivados de la denuncia o testimonio.</P>
      </Article>

      <Article n="14" title="Reparación e indemnización">
        <P><b>1.</b> La legislación debe garantizar reparación y una indemnización justa y adecuada, incluidos medios para una rehabilitación lo más completa posible.</P>
        <P>Si la víctima muere como resultado de tortura, las personas a su cargo tienen derecho a indemnización.</P>
        <P><b>2.</b> El artículo no perjudica otros derechos a indemnización que puedan existir conforme al Derecho nacional.</P>
      </Article>

      <Article n="15" title="Declaraciones obtenidas mediante tortura">
        <P>El Estado debe impedir que una declaración obtenida por tortura sea invocada como prueba en un procedimiento.</P>
        <P>Única excepción: puede utilizarse contra una persona acusada de tortura para demostrar que <mark className="trap">la declaración fue formulada</mark>.</P>
      </Article>

      <Article n="16" title="Otros tratos o penas crueles, inhumanos o degradantes">
        <P><b>1.</b> Los Estados deben impedir también otros actos que no lleguen a constituir tortura, cuando sean cometidos por funcionario o persona en funciones públicas, por instigación, consentimiento o aquiescencia.</P>
        <P>Se aplican especialmente las obligaciones de los arts. <mark className="number">10, 11, 12 y 13</mark>, sustituyendo la referencia a tortura por esos otros tratos o penas.</P>
        <P><b>2.</b> La Convención no perjudica otras normas internacionales o nacionales más protectoras ni las relativas a extradición o expulsión.</P>
      </Article>
      <NoConfundas>La Convención distingue entre <b>tortura</b> del art. 1 y <b>otros tratos o penas</b> del art. 16. El segundo no exige que se cumplan todos los elementos definitorios del primero.</NoConfundas>
    </section>

    <section className="readerSection" id="parte2">
      <div className="readerSectionTitle"><span>03</span><div><small>PARTE II · ARTS. 17–24</small><h2>Comité contra la Tortura</h2></div></div>

      <Article n="17" title="Composición y elección">
        <P><b>1.</b> El Comité está compuesto por <mark className="number">10 expertos</mark> de gran integridad moral y reconocida competencia en derechos humanos, que actúan a título personal. Debe atenderse a distribución geográfica equitativa y utilidad de experiencia jurídica.</P>
        <P><b>2.</b> Elección por votación secreta. Cada Estado Parte puede proponer <mark className="number">1 persona</mark> entre sus nacionales.</P>
        <P><b>3.</b> Elecciones en reuniones <mark className="number">bienales</mark> de Estados Partes convocadas por Secretario General. Quórum de la reunión: <mark className="number">2/3 de los Estados Partes</mark>. Resultan elegidos quienes obtengan mayor número de votos y mayoría absoluta de presentes y votantes.</P>
        <P><b>4.</b> Para cada elección, el Secretario General invita candidaturas con al menos <mark className="number">4 meses</mark> de antelación y los Estados disponen de <mark className="number">3 meses</mark> para presentarlas.</P>
        <P><b>5.</b> Mandato de <mark className="number">4 años</mark>, reelegible si vuelve a presentarse candidatura. En la primera elección, cinco miembros tuvieron mandato de 2 años por sorteo.</P>
        <P><b>6.</b> Si hay vacante, el Estado que propuso al miembro designa otro experto nacional para el resto del mandato, sujeto a aprobación. Se entiende aprobada salvo que la mitad o más de los Estados respondan negativamente dentro de <mark className="number">6 semanas</mark>.</P>
        <P><b>7.</b> Los Estados Partes sufragan los gastos de los miembros mientras ejercen sus funciones.</P>
      </Article>

      <Article n="18" title="Mesa, reglamento y funcionamiento">
        <P><b>1.</b> Mesa por <mark className="number">2 años</mark>; reelegible.</P>
        <P><b>2.a.</b> Quórum del Comité: <mark className="number">6 miembros</mark>.</P>
        <P><b>2.b.</b> Decisiones por mayoría de votos de miembros presentes.</P>
        <P><b>3.</b> Secretario General proporciona personal y servicios.</P>
        <P><b>4.</b> Secretario General convoca primera reunión; después, según reglamento.</P>
        <P><b>5.</b> Los Estados Partes son responsables de gastos relacionados con reuniones de Estados Partes y del Comité, incluido reembolso a ONU de determinados costes.</P>
      </Article>

      <Article n="19" title="Informes de los Estados">
        <P><b>1.</b> Informe inicial dentro de <mark className="number">1 año</mark> desde entrada en vigor para el Estado. Después, informes suplementarios cada <mark className="number">4 años</mark> y otros cuando los solicite el Comité.</P>
        <P><b>2.</b> Secretario General transmite informes a todos los Estados Partes.</P>
        <P><b>3.</b> El Comité examina y puede formular comentarios generales; el Estado puede responder con observaciones.</P>
        <P><b>4.</b> El Comité puede incorporar comentarios y observaciones al informe anual y, si el Estado lo pide, una copia de su informe.</P>
      </Article>

      <Article n="20" title="Investigación confidencial por práctica sistemática">
        <P><b>1.</b> Si recibe información fiable que parezca indicar de forma fundamentada práctica sistemática de tortura, el Comité invita al Estado a cooperar y formular observaciones.</P>
        <P><b>2.</b> Puede designar uno o varios miembros para investigación confidencial y urgente.</P>
        <P><b>3.</b> La investigación puede incluir visita al territorio con acuerdo del Estado.</P>
        <P><b>4.</b> Conclusiones y observaciones se transmiten al Estado.</P>
        <P><b>5.</b> Todo el procedimiento es confidencial. Tras concluir, el Comité puede, después de consultar al Estado, incluir un resumen de resultados en su informe anual.</P>
      </Article>

      <Article n="21" title="Comunicaciones entre Estados">
        <P><b>1.</b> Mecanismo facultativo: solo para Estados que hayan reconocido la competencia del Comité mediante declaración.</P>
        <P><b>a.</b> Comunicación escrita; el Estado destinatario tiene <mark className="number">3 meses</mark> para explicar el asunto.</P>
        <P><b>b.</b> Si no se resuelve en <mark className="number">6 meses</mark>, cualquiera puede someterlo al Comité.</P>
        <P><b>c.</b> Deben agotarse recursos internos, salvo prolongación injustificada o falta de probabilidad de mejorar realmente la situación de la víctima.</P>
        <P><b>d–g.</b> Sesiones a puerta cerrada; buenos oficios; posible comisión especial de conciliación; información pertinente; representación de los Estados.</P>
        <P><b>h.</b> El Comité debe informar dentro de <mark className="number">12 meses</mark> desde la notificación del apartado b.</P>
        <P><b>2.</b> El mecanismo entra en vigor cuando <mark className="number">5 Estados Partes</mark> hayan hecho la declaración. Puede retirarse, sin afectar asuntos ya transmitidos.</P>
      </Article>

      <Article n="22" title="Comunicaciones individuales">
        <P><b>1.</b> También es facultativo: requiere declaración del Estado reconociendo competencia para recibir comunicaciones de personas bajo su jurisdicción, o en su nombre, que aleguen ser víctimas.</P>
        <P><b>2.</b> Son inadmisibles las comunicaciones anónimas, abusivas o incompatibles con la Convención.</P>
        <P><b>3.</b> El Estado dispone de <mark className="number">6 meses</mark> para presentar explicaciones o declaraciones escritas y, si procede, medidas correctivas.</P>
        <P><b>4.</b> El Comité examina toda la información proporcionada por persona y Estado.</P>
        <P><b>5.a.</b> La misma cuestión no puede haber sido ni estar siendo examinada en otro procedimiento internacional.</P>
        <P><b>5.b.</b> Deben agotarse recursos internos, salvo prolongación injustificada o falta de probabilidad de mejora real.</P>
        <P><b>6.</b> Sesiones a puerta cerrada.</P>
        <P><b>7.</b> El Comité comunica su parecer al Estado y a la persona.</P>
        <P><b>8.</b> El mecanismo entra en vigor cuando <mark className="number">5 Estados Partes</mark> hayan realizado la declaración.</P>
      </Article>

      <Article n="23" title="Privilegios e inmunidades">
        <P>Los miembros del Comité y de comisiones especiales de conciliación disfrutan de facilidades, privilegios e inmunidades de los expertos en misión para Naciones Unidas.</P>
      </Article>

      <Article n="24" title="Informe anual">
        <P>El Comité presenta un informe anual sobre sus actividades a los Estados Partes y a la Asamblea General de Naciones Unidas.</P>
      </Article>
    </section>

    <section className="readerSection" id="parte3">
      <div className="readerSectionTitle"><span>04</span><div><small>PARTE III · ARTS. 25–33</small><h2>Firma, entrada en vigor, reservas, enmiendas y denuncia</h2></div></div>

      <Article n="25" title="Firma y ratificación">
        <P>Abierta a la firma de todos los Estados y sujeta a ratificación. Los instrumentos se depositan ante el Secretario General de Naciones Unidas.</P>
      </Article>

      <Article n="26" title="Adhesión">
        <P>Abierta a la adhesión de todos los Estados mediante depósito del instrumento ante el Secretario General.</P>
      </Article>

      <Article n="27" title="Entrada en vigor">
        <P><b>1.</b> Entrada en vigor general: <mark className="number">30.º día</mark> después del depósito del <mark className="number">20.º instrumento</mark>.</P>
        <P><b>2.</b> Para cada Estado posterior: 30.º día desde su depósito.</P>
      </Article>

      <Article n="28" title="Reserva al artículo 20">
        <P><b>1.</b> Al firmar o ratificar, un Estado puede declarar que <mark className="trap">no reconoce la competencia del Comité prevista en el art. 20</mark>.</P>
        <P><b>2.</b> Puede retirar esa reserva en cualquier momento mediante notificación al Secretario General.</P>
      </Article>

      <Article n="29" title="Enmiendas">
        <P><b>1.</b> Cualquier Estado puede proponer. Si al menos <mark className="number">1/3</mark> de Estados apoya conferencia, se convoca. Las enmiendas se adoptan por mayoría de presentes y votantes.</P>
        <P><b>2.</b> Entran en vigor cuando sean aceptadas por <mark className="number">2/3 de los Estados Partes</mark>, conforme a sus procedimientos constitucionales.</P>
        <P><b>3.</b> Obligan solo a los Estados que las hayan aceptado.</P>
      </Article>

      <Article n="30" title="Controversias">
        <P><b>1.</b> Controversias entre dos o más Estados sobre interpretación o aplicación que no se resuelvan por negociación se someten a arbitraje a petición de uno.</P>
        <P>Si dentro de <mark className="number">6 meses</mark> no acuerdan la organización del arbitraje, cualquiera puede someter el asunto a la Corte Internacional de Justicia.</P>
        <P><b>2–3.</b> El Estado puede formular reserva a este procedimiento al firmar, ratificar o adherirse y retirarla después.</P>
      </Article>

      <Article n="31" title="Denuncia">
        <P><b>1.</b> Cualquier Estado puede denunciar mediante notificación escrita al Secretario General. Efecto: <mark className="number">1 año</mark> después de recepción.</P>
        <P><b>2.</b> La denuncia no libera de obligaciones respecto de actos anteriores ni impide continuar el examen de asuntos ya iniciados antes de surtir efecto.</P>
      </Article>

      <Article n="32" title="Notificaciones">
        <P>El Secretario General comunica firmas, ratificaciones, adhesiones, entrada en vigor, enmiendas y denuncias a los Estados correspondientes.</P>
      </Article>

      <Article n="33" title="Textos auténticos">
        <P>Textos en <mark className="term">árabe, chino, español, francés, inglés y ruso</mark> igualmente auténticos; depósito en archivos ONU y envío de copias certificadas.</P>
      </Article>
    </section>

    <section className="examVocabulary" id="repaso">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
      <h2>Literalidad sensible</h2>
      <div className="vocabGrid">
        <div><strong>aquiescencia</strong><span>Arts. 1 y 16.</span></div>
        <div><strong>pronta e imparcial</strong><span>Arts. 12 y 13.</span></div>
        <div><strong>cuadro persistente</strong><span>Art. 3.</span></div>
        <div><strong>manifiestas, patentes o masivas</strong><span>Art. 3.</span></div>
        <div><strong>a título personal</strong><span>Art. 17.</span></div>
        <div><strong>sesiones a puerta cerrada</strong><span>Arts. 21 y 22.</span></div>
      </div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MATRIZ DE NÚMEROS</div>
      <h2>Cifras esenciales</h2>
      <div className="examMatrixGrid">
        <div><span>Comité</span><b>10</b><small>expertos</small></div>
        <div><span>Mandato</span><b>4 años</b></div>
        <div><span>Mesa</span><b>2 años</b></div>
        <div><span>Quórum Comité</span><b>6</b></div>
        <div><span>Informe inicial</span><b>1 año</b></div>
        <div><span>Informes posteriores</span><b>4 años</b></div>
        <div><span>Inter-Estados</span><b>3 / 6 / 12 meses</b></div>
        <div><span>Com. individuales</span><b>6 meses</b><small>respuesta Estado</small></div>
        <div><span>Entrada vigor</span><b>20.º + 30 días</b></div>
        <div><span>Arbitraje</span><b>6 meses</b></div>
        <div><span>Denuncia</span><b>1 año</b></div>
        <div><span>Enmiendas</span><b>1/3 · 2/3</b></div>
      </div>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">CIERRE DEL BLOQUE 1.8</div>
      <h2>Qué debe quedar fijado</h2>
      <div className="summaryGrid">
        <div><span>Definición</span><strong>art. 1</strong></div>
        <div><span>Prohibición absoluta</span><strong>art. 2</strong></div>
        <div><span>No devolución</span><strong>art. 3</strong></div>
        <div><span>Comité</span><strong>10 expertos</strong></div>
        <div><span>Quórum</span><strong>6</strong></div>
        <div><span>Entrada vigor</span><strong>20.º + 30 días</strong></div>
      </div>
    </section>

    <div className="readerNext split">
      <Link href="/app/temario/tema-1/1-7"><ArrowLeft size={16}/> 1.7 · Consejo DDHH</Link>
      <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.9 · Protocolo Facultativo contra la Tortura</h3></div>
      <Link href="/app/temario/tema-1/1-9">Continuar <ArrowRight size={16}/></Link>
    </div>
   </article>
  </div>
 </div>
}