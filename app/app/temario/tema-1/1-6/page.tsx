import Link from 'next/link';
import {ArrowLeft,ArrowRight,ListChecks,ShieldCheck,AlertTriangle,Target,Scale,BookOpenCheck} from 'lucide-react';

function Article({n,title,children}:{n:string,title:string,children:React.ReactNode}) {
  return <section id={"art-"+n.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className="fxArticle examArticle fullArticle">
    <div className="fxArticleLabel">ARTÍCULO {n} · {title}</div>
    <div>{children}</div>
  </section>
}
function P({children}:{children:React.ReactNode}) { return <p className="articlePoint">{children}</p> }
function Trap({children}:{children:React.ReactNode}) { return <div className="fxCallout trapBox"><div><AlertTriangle size={16}/><strong>TRAMPA DE TEST</strong></div><p>{children}</p></div> }
function Exam({children}:{children:React.ReactNode}) { return <div className="fxCallout exam"><div><Target size={16}/><strong>DATO DE EXAMEN</strong></div><p>{children}</p></div> }
function NoConfundas({children}:{children:React.ReactNode}) { return <div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p>{children}</p></div> }

export default function Page(){
 return <div className="temaMaster">
  <div className="temaMasterTop">
   <Link href="/app/temario/tema-1/1-5" className="backToLibrary"><ArrowLeft size={14}/> 1.5 · PIDESC</Link>
  </div>

  <section className="temaHero compact">
   <div>
    <div className="eyebrow">TEMA 1 · BLOQUE 1.6</div>
    <h1>Pacto Internacional de Derechos Civiles y Políticos</h1>
    <p>Texto completo de examen: derechos, garantías, suspensión, Comité de Derechos Humanos, comunicaciones entre Estados, conciliación y cláusulas finales.</p>
    <div className="temaMeta">
      <span><BookOpenCheck size={14}/> 6 Partes · 53 artículos</span>
      <span><ShieldCheck size={14}/> Fuente normativa oficial</span>
    </div>
   </div>
   <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.6</strong><small>de 13 bloques del Tema 1</small></div>
  </section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.6 · PIDCP</strong></div>
    <nav>
      <a href="#mapa" className="active">Mapa del Pacto</a>
      <a href="#parte1">Parte I · art. 1</a>
      <a href="#parte2">Parte II · arts. 2–5</a>
      <a href="#parte3a">Parte III · arts. 6–13</a>
      <a href="#parte3b">Parte III · arts. 14–27</a>
      <a href="#parte4">Parte IV · arts. 28–45</a>
      <a href="#parte5">Parte V · arts. 46–47</a>
      <a href="#parte6">Parte VI · arts. 48–53</a>
      <a href="#repaso">Repaso ForceX</a>
    </nav>
    <div className="readerNavFoot"><span>Bloque 1.6</span><b>Estudio integral</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.6</div>
      <h1>PIDCP</h1>
      <p>Aquí hay que dominar la literalidad de los derechos y, a partir del artículo 28, la arquitectura del Comité de Derechos Humanos: composición, elección, mandatos, quórum, informes y procedimientos.</p>
      <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>
    </header>

    <section className="readerSection" id="mapa">
      <div className="readerSectionTitle"><span>00</span><div><small>MAPA NORMATIVO</small><h2>6 Partes y 53 artículos</h2></div></div>
      <div className="studyBand">
        <div><span>PARTE I</span><strong>Art. 1</strong><p>Libre determinación.</p></div>
        <div><span>PARTE II</span><strong>Arts. 2–5</strong><p>Obligaciones, igualdad, suspensión y salvaguarda.</p></div>
        <div><span>PARTE III</span><strong>Arts. 6–27</strong><p>Derechos civiles y políticos.</p></div>
        <div><span>PARTES IV–VI</span><strong>Arts. 28–53</strong><p>Comité, procedimientos y cláusulas finales.</p></div>
      </div>
      <Exam>El Comité de Derechos Humanos tiene <b>18 miembros</b>. El mandato ordinario es de <b>4 años</b>, con posibilidad de reelección si se presenta de nuevo la candidatura.</Exam>
    </section>

    <section className="readerSection" id="parte1">
      <div className="readerSectionTitle"><span>01</span><div><small>PARTE I</small><h2>Libre determinación</h2></div></div>
      <Article n="1" title="Derecho de libre determinación">
        <P><b>1.</b> El titular es <mark className="actor">todos los pueblos</mark>. Pueden determinar libremente su condición política y procurar su desarrollo económico, social y cultural.</P>
        <P><b>2.</b> Pueden disponer libremente de sus riquezas y recursos naturales, respetando las obligaciones derivadas de la cooperación económica internacional basada en el <mark className="term">beneficio recíproco</mark> y del Derecho internacional.</P>
        <P><mark className="trap">En ningún caso</mark> puede privarse a un pueblo de sus propios medios de subsistencia.</P>
        <P><b>3.</b> Los Estados Partes, incluidos los responsables de territorios no autónomos y territorios en fideicomiso, deben promover y respetar ese derecho conforme a la Carta de las Naciones Unidas.</P>
      </Article>
      <NoConfundas>El artículo 1 del PIDCP y el artículo 1 del PIDESC parten de la misma idea de libre determinación. No confundas este titular colectivo, <b>los pueblos</b>, con los derechos individuales de la Parte III.</NoConfundas>
    </section>

    <section className="readerSection" id="parte2">
      <div className="readerSectionTitle"><span>02</span><div><small>PARTE II</small><h2>Obligaciones generales · arts. 2–5</h2></div></div>

      <Article n="2" title="Respeto, garantía y recurso efectivo">
        <P><b>1.</b> Cada Estado debe respetar y garantizar los derechos del Pacto a las personas que estén en su territorio y bajo su jurisdicción, <mark className="trap">sin distinción alguna</mark> por los motivos enumerados en el artículo.</P>
        <P><b>2.</b> Cuando los derechos no estén ya garantizados, debe adoptar las medidas legislativas o de otro carácter necesarias conforme a su orden constitucional.</P>
        <P><b>3.a.</b> Toda persona cuyos derechos hayan sido violados debe poder interponer un <mark className="term">recurso efectivo</mark>, incluso si la violación fue cometida por una persona que actuaba en funciones oficiales.</P>
        <P><b>3.b.</b> La autoridad competente debe resolver sobre el recurso y el Estado debe desarrollar las posibilidades de recurso judicial.</P>
        <P><b>3.c.</b> Las autoridades competentes deben cumplir las decisiones que estimen procedente el recurso.</P>
      </Article>

      <Article n="3" title="Igualdad entre hombres y mujeres">
        <P>Los Estados se comprometen a garantizar a hombres y mujeres la igualdad en el goce de todos los derechos civiles y políticos del Pacto.</P>
      </Article>

      <Article n="4" title="Suspensión de obligaciones">
        <P><b>1.</b> Solo cabe suspensión ante una situación excepcional que ponga en peligro la vida de la nación y cuya existencia haya sido <mark className="term">proclamada oficialmente</mark>.</P>
        <P>Las medidas deben estar estrictamente limitadas a las exigencias de la situación, ser compatibles con las restantes obligaciones internacionales y no implicar discriminación fundada únicamente en raza, color, sexo, idioma, religión u origen social.</P>
        <P><b>2.</b> No pueden suspenderse los artículos <mark className="number">6, 7, 8.1 y 8.2, 11, 15, 16 y 18</mark>.</P>
        <P><b>3.</b> El Estado que suspenda debe informar inmediatamente a los demás Estados Partes, por conducto del Secretario General de la ONU, indicando las disposiciones suspendidas y sus motivos; debe efectuar otra comunicación cuando termine la suspensión.</P>
      </Article>
      <Trap>Memoriza la lista de derechos no suspendibles: <b>6 · 7 · 8.1–2 · 11 · 15 · 16 · 18</b>. El apartado 8.3 no está incluido en esa lista.</Trap>

      <Article n="5" title="Cláusula de salvaguardia">
        <P><b>1.</b> Ningún Estado, grupo o individuo puede invocar el Pacto para destruir los derechos y libertades reconocidos o limitarlos en mayor medida que la permitida.</P>
        <P><b>2.</b> Tampoco puede restringirse un derecho fundamental reconocido en un Estado por leyes, convenios, reglamentos o costumbres alegando que el Pacto no lo reconoce o lo reconoce en menor grado.</P>
      </Article>
    </section>

    <section className="readerSection" id="parte3a">
      <div className="readerSectionTitle"><span>03</span><div><small>PARTE III · ARTS. 6–13</small><h2>Vida, integridad, libertad y circulación</h2></div></div>

      <Article n="6" title="Derecho a la vida">
        <P><b>1.</b> El derecho a la vida es inherente a la persona humana, debe ser protegido por ley y nadie puede ser privado de la vida arbitrariamente.</P>
        <P><b>2.</b> En Estados que no hayan abolido la pena de muerte, solo puede imponerse por los delitos más graves, conforme a ley vigente al cometerse el hecho, compatible con el Pacto y la Convención sobre Genocidio, y en ejecución de sentencia definitiva de tribunal competente.</P>
        <P><b>3.</b> Si la privación de vida constituye genocidio, el artículo no exime de las obligaciones de la Convención sobre Genocidio.</P>
        <P><b>4.</b> Toda persona condenada a muerte puede solicitar indulto o conmutación; amnistía, indulto o conmutación pueden concederse en todos los casos.</P>
        <P><b>5.</b> No se impondrá pena de muerte por delitos cometidos por menores de <mark className="number">18 años</mark> ni se aplicará a mujeres embarazadas.</P>
        <P><b>6.</b> El artículo no puede utilizarse para demorar o impedir la abolición de la pena capital.</P>
      </Article>

      <Article n="7" title="Tortura y experimentación">
        <P>Prohibición de torturas y de penas o tratos crueles, inhumanos o degradantes. Además, nadie puede ser sometido a experimentos médicos o científicos <mark className="trap">sin su libre consentimiento</mark>.</P>
      </Article>

      <Article n="8" title="Esclavitud, servidumbre y trabajo forzoso">
        <P><b>1.</b> Prohibición de esclavitud y trata de esclavos en todas sus formas.</P>
        <P><b>2.</b> Prohibición de servidumbre.</P>
        <P><b>3.a.</b> Prohibición de trabajo forzoso u obligatorio.</P>
        <P><b>3.b.</b> En Estados donde una pena de prisión pueda llevar aparejados trabajos forzados, el apartado anterior no impide el cumplimiento de esa pena impuesta por tribunal competente.</P>
        <P><b>3.c.</b> No se consideran trabajo forzoso: trabajos exigidos normalmente a presos o personas en libertad condicional; servicio militar y servicio sustitutorio por objeción de conciencia; servicios exigidos en peligro o calamidad; y obligaciones cívicas normales.</P>
      </Article>

      <Article n="9" title="Libertad y seguridad personales">
        <P><b>1.</b> Derecho a libertad y seguridad. Prohibición de detención o prisión arbitrarias. Privación de libertad solo por causas legales y con procedimiento establecido.</P>
        <P><b>2.</b> La persona detenida debe ser informada en el momento de la detención de las razones y notificada sin demora de la acusación.</P>
        <P><b>3.</b> La persona detenida por infracción penal será llevada sin demora ante juez u otro funcionario judicial y tendrá derecho a juicio en plazo razonable o libertad. La prisión preventiva <mark className="trap">no debe ser la regla general</mark>.</P>
        <P><b>4.</b> Derecho a recurrir ante tribunal para que decida rápidamente sobre la legalidad y ordene libertad si es ilegal.</P>
        <P><b>5.</b> Derecho efectivo a reparación por detención o prisión ilegal.</P>
      </Article>

      <Article n="10" title="Trato de personas privadas de libertad">
        <P><b>1.</b> Toda persona privada de libertad debe ser tratada humanamente y con respeto a la dignidad inherente al ser humano.</P>
        <P><b>2.a.</b> Los procesados se separarán de los condenados, salvo circunstancias excepcionales, y recibirán trato adecuado a su condición de no condenados.</P>
        <P><b>2.b.</b> Los menores procesados estarán separados de adultos y serán llevados ante tribunales con la mayor celeridad posible.</P>
        <P><b>3.</b> El régimen penitenciario tendrá como finalidad esencial la <mark className="term">reforma y readaptación social</mark>. Los menores delincuentes se separarán de adultos y recibirán tratamiento adecuado a su edad y condición jurídica.</P>
      </Article>

      <Article n="11" title="Incumplimiento contractual">
        <P>Nadie será encarcelado por el solo hecho de no poder cumplir una obligación contractual.</P>
      </Article>

      <Article n="12" title="Circulación y residencia">
        <P><b>1.</b> Quien se halle legalmente en un Estado tiene derecho a circular libremente y escoger residencia.</P>
        <P><b>2.</b> Toda persona puede salir libremente de cualquier país, incluso del propio.</P>
        <P><b>3.</b> Solo caben restricciones previstas por ley, necesarias para seguridad nacional, orden público, salud o moral públicas o derechos y libertades de terceros, y compatibles con los demás derechos del Pacto.</P>
        <P><b>4.</b> Nadie puede ser arbitrariamente privado del derecho a entrar en su propio país.</P>
      </Article>

      <Article n="13" title="Expulsión de extranjeros">
        <P>El extranjero que se halle legalmente en un Estado solo puede ser expulsado por decisión conforme a ley.</P>
        <P>Salvo razones imperiosas de seguridad nacional, debe poder exponer las razones contra su expulsión, someter su caso a revisión ante autoridad competente o personas designadas y hacerse representar con ese fin.</P>
      </Article>
    </section>

    <section className="readerSection" id="parte3b">
      <div className="readerSectionTitle"><span>04</span><div><small>PARTE III · ARTS. 14–27</small><h2>Justicia, libertades, familia, participación e igualdad</h2></div></div>

      <Article n="14" title="Garantías procesales">
        <P><b>1.</b> Igualdad ante tribunales. Derecho a audiencia pública y con garantías ante tribunal competente, independiente e imparcial establecido por ley, tanto en acusaciones penales como en derechos u obligaciones civiles.</P>
        <P>La prensa y el público pueden excluirse por moral, orden público, seguridad nacional, vida privada o interés de justicia en la medida estrictamente necesaria. Las sentencias serán públicas, con las excepciones del artículo relativas a menores y pleitos matrimoniales o tutela.</P>
        <P><b>2.</b> Presunción de inocencia.</P>
        <P><b>3.a–g.</b> Garantías mínimas: información detallada y en idioma comprensible; tiempo y medios de defensa; juicio sin dilaciones; presencia y defensa propia o letrado, incluido defensor de oficio gratuito cuando proceda; interrogatorio de testigos; intérprete gratuito; y prohibición de obligar a declarar contra sí mismo o confesarse culpable.</P>
        <P><b>4.</b> En procedimientos de menores debe atenderse a su edad y a la importancia de estimular su readaptación social.</P>
        <P><b>5.</b> Derecho a que condena y pena sean revisadas por tribunal superior.</P>
        <P><b>6.</b> Indemnización por error judicial cuando una condena firme sea revocada o exista indulto por hecho probatorio nuevo, salvo imputabilidad por no revelar oportunamente ese hecho.</P>
        <P><b>7.</b> Prohibición de volver a juzgar o sancionar por delito ya resuelto mediante sentencia firme conforme a ley y procedimiento penal.</P>
      </Article>

      <Article n="15" title="Legalidad penal">
        <P><b>1.</b> No puede haber condena por actos u omisiones que no fueran delictivos al cometerse. No cabe pena más grave que la aplicable entonces. Si una ley posterior establece pena más leve, el condenado se beneficia de ella.</P>
        <P><b>2.</b> Lo anterior no impide juzgar y condenar actos que ya fueran delictivos conforme a principios generales del Derecho reconocidos por la comunidad internacional.</P>
      </Article>

      <Article n="16" title="Personalidad jurídica">
        <P>Todo ser humano tiene derecho, en todas partes, al reconocimiento de su personalidad jurídica.</P>
      </Article>

      <Article n="17" title="Vida privada, familia, domicilio y correspondencia">
        <P><b>1.</b> Prohibición de injerencias arbitrarias o ilegales y ataques ilegales a honra y reputación.</P>
        <P><b>2.</b> Derecho a protección legal frente a esas injerencias o ataques.</P>
      </Article>

      <Article n="18" title="Pensamiento, conciencia y religión">
        <P><b>1.</b> Libertad de pensamiento, conciencia y religión, incluyendo tener o adoptar religión o creencia y manifestarla individual o colectivamente, en público o privado, por culto, ritos, prácticas y enseñanza.</P>
        <P><b>2.</b> Prohibición de medidas coercitivas que menoscaben la libertad de tener o adoptar religión o creencia.</P>
        <P><b>3.</b> La manifestación puede limitarse solo por ley y cuando sea necesaria para seguridad, orden, salud o moral públicos o derechos y libertades fundamentales ajenos.</P>
        <P><b>4.</b> Respeto a la libertad de padres y tutores para garantizar educación religiosa y moral conforme a sus convicciones.</P>
      </Article>

      <Article n="19" title="Opinión y expresión">
        <P><b>1.</b> Nadie puede ser molestado a causa de sus opiniones.</P>
        <P><b>2.</b> Libertad de expresión: buscar, recibir y difundir informaciones e ideas de toda índole, sin fronteras y por cualquier medio.</P>
        <P><b>3.</b> Puede someterse a restricciones expresamente fijadas por ley y necesarias para respetar derechos o reputación ajenos o proteger seguridad nacional, orden público, salud o moral públicas.</P>
      </Article>

      <Article n="20" title="Propaganda de guerra y apología del odio">
        <P><b>1.</b> Toda propaganda en favor de la guerra estará prohibida por ley.</P>
        <P><b>2.</b> Toda apología del odio nacional, racial o religioso que constituya incitación a discriminación, hostilidad o violencia estará prohibida por ley.</P>
      </Article>

      <Article n="21" title="Reunión pacífica">
        <P>Solo caben restricciones previstas por ley y necesarias en una sociedad democrática por seguridad nacional, seguridad pública, orden público, salud o moral públicas o derechos y libertades de terceros.</P>
      </Article>

      <Article n="22" title="Asociación y sindicatos">
        <P><b>1.</b> Derecho a asociarse libremente, incluido fundar sindicatos y afiliarse para protección de intereses.</P>
        <P><b>2.</b> Restricciones solo legales y necesarias en sociedad democrática por seguridad nacional, seguridad pública, orden público, salud o moral públicas o derechos/libertades ajenos. Se permiten restricciones legales al ejercicio por miembros de <mark className="actor">fuerzas armadas y policía</mark>.</P>
        <P><b>3.</b> El artículo no permite a Estados Partes en el Convenio OIT de 1948 sobre libertad sindical adoptar medidas legislativas o aplicar la ley de forma que menoscabe sus garantías.</P>
      </Article>

      <Article n="23" title="Familia y matrimonio">
        <P><b>1.</b> La familia es el elemento natural y fundamental de la sociedad y tiene derecho a protección de sociedad y Estado.</P>
        <P><b>2.</b> Derecho del hombre y la mujer con edad suficiente a casarse y fundar una familia.</P>
        <P><b>3.</b> Matrimonio solo con <mark className="trap">libre y pleno consentimiento</mark> de los contrayentes.</P>
        <P><b>4.</b> Igualdad de derechos y responsabilidades durante matrimonio y disolución; en la disolución deben adoptarse medidas de protección de los hijos.</P>
      </Article>

      <Article n="24" title="Protección del niño">
        <P><b>1.</b> Todo niño tiene derecho, sin discriminación, a las medidas de protección que su condición requiere por familia, sociedad y Estado.</P>
        <P><b>2.</b> Inscripción inmediatamente después del nacimiento y derecho a un nombre.</P>
        <P><b>3.</b> Derecho a adquirir una nacionalidad.</P>
      </Article>

      <Article n="25" title="Participación política">
        <P>Todos los ciudadanos, sin discriminaciones del art. 2 ni restricciones indebidas, tienen derecho y oportunidad de:</P>
        <P><b>a.</b> Participar en asuntos públicos directamente o mediante representantes libremente elegidos.</P>
        <P><b>b.</b> Votar y ser elegidos en elecciones periódicas auténticas, por sufragio universal e igual y voto secreto que garantice la libre expresión de la voluntad electoral.</P>
        <P><b>c.</b> Acceder, en condiciones generales de igualdad, a las funciones públicas de su país.</P>
      </Article>

      <Article n="26" title="Igualdad ante la ley y no discriminación">
        <P>Todas las personas son iguales ante la ley y tienen derecho a igual protección sin discriminación. La ley debe prohibir la discriminación y garantizar protección igual y efectiva frente a los motivos enumerados en el artículo.</P>
      </Article>

      <Article n="27" title="Minorías">
        <P>En Estados donde existan minorías étnicas, religiosas o lingüísticas, no puede negarse a sus miembros, en común con los demás miembros del grupo, el derecho a vida cultural propia, religión propia o empleo de su idioma.</P>
      </Article>
    </section>

    <section className="readerSection" id="parte4">
      <div className="readerSectionTitle"><span>05</span><div><small>PARTE IV · ARTS. 28–45</small><h2>Comité de Derechos Humanos</h2></div></div>

      <Article n="28" title="Composición">
        <P><b>1.</b> Se establece un Comité de Derechos Humanos de <mark className="number">18 miembros</mark>.</P>
        <P><b>2.</b> Deben ser nacionales de Estados Partes, de gran integridad moral y reconocida competencia en derechos humanos; se considera útil la participación de personas con experiencia jurídica.</P>
        <P><b>3.</b> Son elegidos y actúan <mark className="term">a título personal</mark>.</P>
      </Article>

      <Article n="29" title="Candidaturas">
        <P><b>1.</b> Elección por votación secreta de lista de candidatos que reúnan las condiciones del art. 28.</P>
        <P><b>2.</b> Cada Estado puede proponer hasta <mark className="number">2 personas</mark>, nacionales del Estado proponente.</P>
        <P><b>3.</b> Una misma persona puede ser propuesta más de una vez.</P>
      </Article>

      <Article n="30" title="Procedimiento electoral">
        <P><b>1.</b> La primera elección se celebró como máximo seis meses después de la entrada en vigor.</P>
        <P><b>2.</b> Al menos <mark className="number">4 meses</mark> antes de la elección, el Secretario General invita a presentar candidatos en un plazo de <mark className="number">3 meses</mark>, salvo elección para cubrir vacante conforme al art. 34.</P>
        <P><b>3.</b> El Secretario General prepara lista alfabética e informa de los Estados proponentes; se comunica como máximo <mark className="number">1 mes</mark> antes de la elección.</P>
        <P><b>4.</b> La elección se celebra en reunión de Estados Partes convocada por el Secretario General en la sede de la ONU. Quórum: <mark className="number">2/3 de los Estados Partes</mark>. Resultan elegidos quienes obtengan mayor número de votos y mayoría absoluta de representantes presentes y votantes.</P>
      </Article>

      <Article n="31" title="Límites y representación">
        <P><b>1.</b> No puede haber más de un nacional del mismo Estado.</P>
        <P><b>2.</b> Debe atenderse a distribución geográfica equitativa y representación de distintas formas de civilización y principales sistemas jurídicos.</P>
      </Article>

      <Article n="32" title="Mandato">
        <P><b>1.</b> Mandato de <mark className="number">4 años</mark>; reelegibles si vuelven a ser propuestos.</P>
        <P>Como regla transitoria, nueve de los miembros de la primera elección tuvieron mandato de dos años, determinados por sorteo.</P>
      </Article>

      <Article n="33" title="Vacante">
        <P><b>1.</b> Si los demás miembros deciden por unanimidad que un miembro dejó de desempeñar sus funciones por causa distinta de ausencia temporal, el Presidente lo notifica al Secretario General, que declara la vacante.</P>
        <P><b>2.</b> En caso de muerte o renuncia, el Presidente notifica inmediatamente y el Secretario General declara la vacante desde la fecha correspondiente.</P>
      </Article>

      <Article n="34" title="Sustitución de vacantes">
        <P><b>1.</b> Si al mandato restante le quedan más de <mark className="number">6 meses</mark>, el Secretario General notifica a los Estados, que pueden presentar candidatos en <mark className="number">2 meses</mark>.</P>
        <P><b>2.</b> Se prepara lista alfabética y se celebra elección conforme a la Parte IV.</P>
        <P><b>3.</b> El nuevo miembro ocupa el puesto por el resto del mandato.</P>
      </Article>

      <Article n="35" title="Emolumentos">
        <P>Los miembros perciben emolumentos de fondos de Naciones Unidas, previa aprobación y en condiciones determinadas por la Asamblea General.</P>
      </Article>

      <Article n="36" title="Personal y servicios">
        <P>El Secretario General proporciona el personal y los servicios necesarios para el desempeño eficaz de las funciones del Comité.</P>
      </Article>

      <Article n="37" title="Reuniones">
        <P><b>1.</b> Primera reunión convocada por Secretario General en la sede de Naciones Unidas.</P>
        <P><b>2.</b> Después, se reúne en las ocasiones previstas en su reglamento.</P>
        <P><b>3.</b> Normalmente se reúne en la sede de la ONU o en la Oficina de Naciones Unidas en Ginebra.</P>
      </Article>

      <Article n="38" title="Declaración solemne">
        <P>Antes de entrar en funciones, cada miembro declara solemnemente en sesión pública que desempeñará su cometido con <mark className="term">imparcialidad y conciencia</mark>.</P>
      </Article>

      <Article n="39" title="Mesa, reglamento y quórum">
        <P><b>1.</b> Mesa por <mark className="number">2 años</mark>; sus miembros pueden ser reelegidos.</P>
        <P><b>2.a.</b> Quórum: <mark className="number">12 miembros</mark>.</P>
        <P><b>2.b.</b> Decisiones por mayoría de votos de miembros presentes.</P>
      </Article>

      <Article n="40" title="Informes de los Estados">
        <P><b>1.a.</b> Informe inicial dentro de <mark className="number">1 año</mark> desde entrada en vigor para el Estado.</P>
        <P><b>1.b.</b> Informes posteriores cada vez que el Comité lo solicite.</P>
        <P><b>2.</b> Se presentan al Secretario General, que los transmite al Comité; pueden indicar factores y dificultades.</P>
        <P><b>3.</b> El Secretario General puede transmitir partes pertinentes a organismos especializados.</P>
        <P><b>4.</b> El Comité estudia los informes y transmite a Estados sus propios informes y comentarios generales; puede enviar al ECOSOC esos comentarios con copias de informes.</P>
        <P><b>5.</b> Los Estados pueden presentar observaciones sobre los comentarios del Comité.</P>
      </Article>

      <Article n="41" title="Comunicaciones entre Estados">
        <P><b>1.</b> Es un mecanismo facultativo: solo funciona entre Estados que hayan reconocido la competencia del Comité mediante declaración.</P>
        <P><b>a.</b> Comunicación escrita al otro Estado. El destinatario dispone de <mark className="number">3 meses</mark> para explicación o declaración escrita.</P>
        <P><b>b.</b> Si no se resuelve en <mark className="number">6 meses</mark>, cualquiera de los dos Estados puede llevarlo al Comité.</P>
        <P><b>c.</b> Deben haberse agotado los recursos internos, salvo prolongación injustificada.</P>
        <P><b>d.</b> Sesiones a puerta cerrada.</P>
        <P><b>e.</b> El Comité pone sus buenos oficios a disposición de los Estados para solución amistosa basada en respeto a derechos humanos.</P>
        <P><b>f–g.</b> Puede pedir información y los Estados pueden estar representados y formular exposiciones orales o escritas.</P>
        <P><b>h.</b> El Comité debe presentar informe dentro de <mark className="number">12 meses</mark> desde recepción de la notificación del apartado b.</P>
        <P><b>2.</b> El mecanismo entra en vigor cuando <mark className="number">10 Estados Partes</mark> hayan efectuado la declaración. La declaración puede retirarse; el retiro no paraliza asuntos ya transmitidos, pero impide nuevas comunicaciones salvo nueva declaración.</P>
      </Article>

      <Article n="42" title="Comisión Especial de Conciliación">
        <P><b>1.a.</b> Si el asunto del art. 41 no se resuelve, el Comité puede, con consentimiento previo de los Estados, designar una Comisión Especial de Conciliación.</P>
        <P><b>1.b.</b> La Comisión tiene <mark className="number">5 personas</mark> aceptables para los Estados. Si en <mark className="number">3 meses</mark> no acuerdan toda la composición, el Comité elige los restantes entre sus miembros, por votación secreta y mayoría de <mark className="number">2/3</mark>.</P>
        <P><b>2.</b> Sus miembros actúan a título personal y no pueden ser nacionales de los Estados interesados, de un Estado no Parte o de un Estado Parte que no haya reconocido el mecanismo del art. 41.</P>
        <P><b>3–4.</b> Elige Presidente y reglamento; se reúne normalmente en sede ONU o Ginebra, aunque puede hacerlo en otro lugar acordado.</P>
        <P><b>5–6.</b> Recibe servicios de la secretaría del art. 36 y puede obtener información pertinente.</P>
        <P><b>7.</b> Debe informar dentro de un máximo de <mark className="number">12 meses</mark> desde que conoce el asunto. Si formula conclusiones sin solución amistosa, los Estados indican en <mark className="number">3 meses</mark> si aceptan o no los términos.</P>
        <P><b>9–10.</b> Los Estados interesados comparten por igual los gastos; el Secretario General puede anticiparlos.</P>
      </Article>

      <Article n="43" title="Privilegios e inmunidades">
        <P>Los miembros del Comité y de las comisiones de conciliación tienen las facilidades, privilegios e inmunidades de los expertos en misión para Naciones Unidas.</P>
      </Article>

      <Article n="44" title="Compatibilidad con otros procedimientos">
        <P>La aplicación del Pacto no perjudica otros procedimientos en materia de derechos humanos previstos en instrumentos de Naciones Unidas u organismos especializados ni impide usar otros procedimientos internacionales conformes con convenios vigentes.</P>
      </Article>

      <Article n="45" title="Informe anual">
        <P>El Comité presenta a la Asamblea General, por conducto del <mark className="actor">Consejo Económico y Social</mark>, un informe anual sobre sus actividades.</P>
      </Article>
    </section>

    <section className="readerSection" id="parte5">
      <div className="readerSectionTitle"><span>06</span><div><small>PARTE V</small><h2>Salvaguardas institucionales · arts. 46–47</h2></div></div>
      <Article n="46" title="Carta ONU y organismos especializados"><P>El Pacto no debe interpretarse en menoscabo de las disposiciones de la Carta de Naciones Unidas o de las constituciones de organismos especializados que definen atribuciones sobre las materias del Pacto.</P></Article>
      <Article n="47" title="Riquezas y recursos naturales"><P>El Pacto no menoscaba el derecho inherente de todos los pueblos a disfrutar y utilizar plena y libremente sus riquezas y recursos naturales.</P></Article>
    </section>

    <section className="readerSection" id="parte6">
      <div className="readerSectionTitle"><span>07</span><div><small>PARTE VI</small><h2>Firma, entrada en vigor y enmiendas · arts. 48–53</h2></div></div>

      <Article n="48" title="Firma, ratificación y adhesión">
        <P><b>1.</b> Abierto a Estados miembros ONU, miembros de organismos especializados, Estados Parte en el Estatuto de la CIJ y otros invitados por Asamblea General.</P>
        <P><b>2–4.</b> Ratificación y adhesión mediante depósito del instrumento ante el Secretario General de la ONU.</P>
        <P><b>5.</b> El Secretario General informa de cada depósito a los Estados firmantes o adheridos.</P>
      </Article>

      <Article n="49" title="Entrada en vigor">
        <P><b>1.</b> Entrada en vigor internacional: transcurridos <mark className="number">3 meses</mark> desde depósito del <mark className="number">35.º instrumento</mark> de ratificación o adhesión.</P>
        <P><b>2.</b> Para cada Estado posterior: 3 meses desde su propio depósito.</P>
      </Article>

      <Article n="50" title="Estados federales">
        <P>El Pacto se aplica a todas las partes componentes de Estados federales <mark className="trap">sin limitación ni excepción alguna</mark>.</P>
      </Article>

      <Article n="51" title="Enmiendas">
        <P><b>1.</b> Cualquier Estado Parte puede proponer enmienda. Si al menos <mark className="number">1/3</mark> de Estados apoya una conferencia, el Secretario General la convoca. La enmienda se adopta por mayoría de Estados presentes y votantes y se somete a Asamblea General.</P>
        <P><b>2.</b> Entra en vigor cuando Asamblea General la aprueba y la aceptan <mark className="number">2/3 de los Estados Partes</mark> conforme a sus procedimientos constitucionales.</P>
        <P><b>3.</b> Solo obliga a Estados que la hayan aceptado; los demás siguen vinculados por el Pacto y las enmiendas que sí hayan aceptado.</P>
      </Article>

      <Article n="52" title="Notificaciones">
        <P>El Secretario General comunica firmas, ratificaciones, adhesiones, fecha de entrada en vigor del Pacto y fechas de entrada en vigor de enmiendas.</P>
      </Article>

      <Article n="53" title="Textos auténticos y depósito">
        <P>Los textos en <mark className="term">chino, español, francés, inglés y ruso</mark> son igualmente auténticos. El original se deposita en los archivos de Naciones Unidas y el Secretario General envía copias certificadas a los Estados del art. 48.</P>
      </Article>
    </section>

    <section className="examVocabulary" id="repaso">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
      <h2>Literalidad sensible</h2>
      <div className="vocabGrid">
        <div><strong>proclamada oficialmente</strong><span>Art. 4 · situación excepcional.</span></div>
        <div><strong>readaptación social</strong><span>Arts. 10 y 14.</span></div>
        <div><strong>gravidez</strong><span>Art. 6 · embarazo.</span></div>
        <div><strong>a título personal</strong><span>Arts. 28 y 42.</span></div>
        <div><strong>imparcialidad y conciencia</strong><span>Art. 38.</span></div>
        <div><strong>presentes y votantes</strong><span>Arts. 30 y 51.</span></div>
      </div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MATRIZ DE NÚMEROS</div>
      <h2>Cifras que debes clavar</h2>
      <div className="examMatrixGrid">
        <div><span>Comité</span><b>18</b><small>miembros</small></div>
        <div><span>Candidatos por Estado</span><b>2</b><small>art. 29</small></div>
        <div><span>Mandato</span><b>4 años</b><small>art. 32</small></div>
        <div><span>Mesa</span><b>2 años</b><small>art. 39</small></div>
        <div><span>Quórum Comité</span><b>12</b><small>art. 39</small></div>
        <div><span>Informe inicial</span><b>1 año</b><small>art. 40</small></div>
        <div><span>Respuesta interestatal</span><b>3 meses</b><small>art. 41</small></div>
        <div><span>Acceso al Comité</span><b>6 meses</b><small>art. 41</small></div>
        <div><span>Comisión conciliación</span><b>5</b><small>personas</small></div>
        <div><span>Entrada en vigor</span><b>35.º + 3 meses</b><small>art. 49</small></div>
        <div><span>Conferencia enmienda</span><b>1/3</b><small>art. 51</small></div>
        <div><span>Aceptación enmienda</span><b>2/3</b><small>art. 51</small></div>
      </div>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">CIERRE DEL BLOQUE 1.6</div>
      <h2>Qué debe quedar fijado</h2>
      <div className="summaryGrid">
        <div><span>Estructura</span><strong>6 Partes · 53 arts.</strong></div>
        <div><span>Inderogables art. 4</span><strong>6 · 7 · 8.1–2 · 11 · 15 · 16 · 18</strong></div>
        <div><span>Comité</span><strong>18 miembros</strong></div>
        <div><span>Mandato</span><strong>4 años</strong></div>
        <div><span>Quórum</span><strong>12</strong></div>
        <div><span>Entrada vigor</span><strong>35.º + 3 meses</strong></div>
      </div>
    </section>

    <div className="readerNext split">
      <Link href="/app/temario/tema-1/1-5"><ArrowLeft size={16}/> 1.5 · PIDESC</Link>
      <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.7 · Consejo de Derechos Humanos</h3></div>
      <Link href="/app/temario/tema-1/1-7">Continuar <ArrowRight size={16}/></Link>
    </div>
   </article>
  </div>
 </div>
}