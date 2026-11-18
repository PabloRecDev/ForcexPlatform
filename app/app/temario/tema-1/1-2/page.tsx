import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Bookmark, CheckCircle2, Clock3, FileText, Highlighter,
  ListChecks, ShieldCheck, AlertTriangle, Brain, Target
} from 'lucide-react';

const sections=[
  ['01','Dignidad, igualdad y personalidad','Arts. 1–7'],
  ['02','Garantías judiciales y vida privada','Arts. 8–12'],
  ['03','Circulación, asilo, nacionalidad, familia y propiedad','Arts. 13–17'],
  ['04','Libertades ideológicas y participación','Arts. 18–21'],
  ['05','Derechos económicos, sociales y culturales','Arts. 22–27'],
  ['06','Orden internacional, deberes y cláusula de cierre','Arts. 28–30'],
  ['07','Repaso de examen','Trampas · vocabulario · mini test'],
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
    <Link href="/app/temario/tema-1" className="backToLibrary"><ArrowLeft size={14}/> Bloque 1.1</Link></div>

  <section className="temaHero compact">
    <div>
      <div className="eyebrow">TEMA 1 · BLOQUE 1.2</div>
      <h1>Declaración Universal de Derechos Humanos</h1>
      <p>Los 30 artículos convertidos en material de estudio orientado a test: literalidad, vocabulario raro, negaciones, fórmulas exactas y relaciones que suelen confundirse.</p>
      <div className="temaMeta">
        <span><FileText size={14}/> Arts. 1–30</span>
        
        
      </div>
    </div>
    <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.2</strong><small>de 13 bloques del Tema 1</small></div></section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.2 · DUDH</strong></div>
    <nav>{sections.map((s,i)=><a key={s[0]} href={'#s'+s[0]} className={i===0?'active':''}>{s[1]} · {s[2]}</a>)}</nav>
    <div className="readerNavFoot"><span>Bloque 1.2</span><b>30 artículos</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.2</div>
      <h1>Declaración Universal de Derechos Humanos</h1>
      <p>Este bloque exige reconocer expresiones muy literales. Muchas preguntas se resuelven por una sola palabra: “arbitrariamente”, “fraternalmente”, “edad núbil”, “preferente”, “periódicamente”, “gratuita” u “obligatoria”.</p>
      <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>

      <section className="colorCode">
        <div className="colorCodeHead">
          <div><span className="eyebrow">CÓDIGO DE COLORES FORCEX</span><h3>Lee buscando la trampa antes de responder</h3></div>
          <small>Mismo significado en todos los temas</small>
        </div>
        <div className="colorCodeGrid">
          <div className="colorItem actor"><span className="swatch"/><div><strong>VERDE · SUJETO / AUTORIDAD</strong><p>Quién tiene el derecho, quién decide o quién protege.</p><em>Ej.: toda persona · tribunales nacionales competentes</em></div></div>
          <div className="colorItem number"><span className="swatch"/><div><strong>DORADO · CIFRA / ESTRUCTURA</strong><p>Números o relaciones cuantificables.</p><em>Ej.: artículos 1–30 · dos apartados · tres apartados</em></div></div>
          <div className="colorItem trap"><span className="swatch"/><div><strong>ROJO · NEGACIÓN / EXCEPCIÓN / LÍMITE</strong><p>Palabras que cambian la validez de una respuesta.</p><em>Ej.: nadie · no podrá · arbitrariamente · sólo</em></div></div>
          <div className="colorItem term"><span className="swatch"/><div><strong>AZUL · LITERALIDAD RARA</strong><p>Expresiones poco frecuentes que pueden aparecer casi textuales.</p><em>Ej.: fraternalmente · edad núbil · injerencias arbitrarias</em></div></div>
        </div>
      </section>
    </header>

    <section className="readerSection" id="s01">
      <div className="readerSectionTitle"><span>01</span><div><small>ARTS. 1–7</small><h2>Dignidad, igualdad y personalidad</h2></div></div>

      <Article n="1"><p><mark className="actor">Todos los seres humanos</mark> nacen <mark className="term">libres e iguales en dignidad y derechos</mark> y, dotados como están de <mark className="term">razón y conciencia</mark>, deben comportarse <mark className="term">fraternalmente</mark> los unos con los otros.</p></Article>
      <Exam>“Fraternalmente” es una palabra perfecta para un distractor. Memorízala exactamente.</Exam>

      <Article n="2"><p><mark className="actor">Toda persona</mark> tiene todos los derechos y libertades proclamados en la Declaración, <mark className="trap">sin distinción alguna</mark> de raza, color, sexo, idioma, religión, opinión política o de cualquier otra índole, origen nacional o social, posición económica, nacimiento o cualquier otra condición.</p><p>Además, <mark className="trap">no se hará distinción alguna</mark> fundada en la condición política, jurídica o internacional del país o territorio de cuya jurisdicción dependa una persona.</p></Article>
      <Trap>El artículo 2 acumula dos fórmulas distintas: <b>“sin distinción alguna”</b> y <b>“no se hará distinción alguna”</b>. En un test pueden mezclar ambas partes.</Trap>

      <Article n="3"><p><mark className="actor">Todo individuo</mark> tiene derecho a la <mark className="term">vida, libertad y seguridad</mark> de su persona.</p></Article>
      <Article n="4"><p><mark className="trap">Nadie</mark> estará sometido a <mark className="term">esclavitud ni servidumbre</mark>; la esclavitud y la trata de esclavos están prohibidas en todas sus formas.</p></Article>
      <Article n="5"><p><mark className="trap">Nadie</mark> será sometido a torturas ni a penas o tratos <mark className="term">crueles, inhumanos o degradantes</mark>.</p></Article>
      <Article n="6"><p><mark className="actor">Todo ser humano</mark> tiene derecho, <mark className="term">en todas partes</mark>, al reconocimiento de su personalidad jurídica.</p></Article>
      <Article n="7"><p><mark className="actor">Todos</mark> son iguales ante la ley y tienen, sin distinción, derecho a igual protección de la ley. Todos tienen derecho a igual protección contra toda discriminación que infrinja la Declaración y contra <mark className="term">toda provocación a tal discriminación</mark>.</p></Article>

      <div className="microRule"><span className="miniColor term">AZUL</span><p>Aprende la secuencia: <b>fraternalmente → sin distinción → vida/libertad/seguridad → esclavitud/servidumbre → crueles/inhumanos/degradantes → personalidad jurídica → igualdad ante la ley.</b></p></div>
    </section>

    <section className="readerSection" id="s02">
      <div className="readerSectionTitle"><span>02</span><div><small>ARTS. 8–12</small><h2>Garantías judiciales y vida privada</h2></div></div>

      <Article n="8"><p><mark className="actor">Toda persona</mark> tiene derecho a un <mark className="term">recurso efectivo</mark> ante los <mark className="actor">tribunales nacionales competentes</mark>, que la ampare contra actos que violen sus derechos fundamentales reconocidos por la Constitución o la ley.</p></Article>
      <Article n="9"><p><mark className="trap">Nadie podrá ser arbitrariamente</mark> <mark className="term">detenido, preso ni desterrado</mark>.</p></Article>
      <Trap>El término exacto es <b>desterrado</b>, no “expulsado”.</Trap>

      <Article n="10"><p><mark className="actor">Toda persona</mark> tiene derecho, en condiciones de <mark className="term">plena igualdad</mark>, a ser oída <mark className="term">públicamente y con justicia</mark> por un tribunal <mark className="actor">independiente e imparcial</mark>, tanto para la determinación de sus derechos y obligaciones como para el examen de cualquier acusación contra ella en materia penal.</p></Article>

      <Article n="11"><p><b>1.</b> Toda persona acusada tiene derecho a que se <mark className="term">presuma su inocencia</mark> mientras <mark className="trap">no se pruebe su culpabilidad</mark>, conforme a la ley y en juicio público con las garantías necesarias para su defensa.</p><p><b>2.</b> <mark className="trap">Nadie será condenado</mark> por actos u omisiones que en el momento de cometerse no fueran delictivos según el Derecho nacional o internacional. Tampoco se impondrá una pena más grave que la aplicable entonces.</p></Article>
      <Exam>Artículo 11 = presunción de inocencia + principio de legalidad penal + prohibición de pena más grave retroactiva.</Exam>

      <Article n="12"><p><mark className="trap">Nadie</mark> será objeto de <mark className="term">injerencias arbitrarias</mark> en su vida privada, familia, domicilio o correspondencia, ni de ataques a su honra o reputación. Toda persona tiene derecho a la <mark className="term">protección de la ley</mark> contra esas injerencias o ataques.</p></Article>
    </section>

    <section className="readerSection" id="s03">
      <div className="readerSectionTitle"><span>03</span><div><small>ARTS. 13–17</small><h2>Circulación, asilo, nacionalidad, familia y propiedad</h2></div></div>

      <Article n="13"><p><b>1.</b> Toda persona tiene derecho a circular libremente y elegir residencia <mark className="term">en el territorio de un Estado</mark>.</p><p><b>2.</b> Toda persona tiene derecho a <mark className="term">salir de cualquier país, incluso del propio, y a regresar a su país</mark>.</p></Article>
      <Trap>No confundas <b>salir de cualquier país</b> con “entrar en cualquier país”. El texto no dice eso.</Trap>

      <Article n="14"><p><b>1.</b> En caso de persecución, toda persona tiene derecho a <mark className="term">buscar asilo y disfrutar de él</mark> en cualquier país.</p><p><b>2.</b> Este derecho <mark className="trap">no podrá ser invocado</mark> contra una acción judicial realmente originada por delitos comunes o actos opuestos a los propósitos y principios de Naciones Unidas.</p></Article>

      <Article n="15"><p><b>1.</b> Toda persona tiene derecho a una nacionalidad.</p><p><b>2.</b> A nadie se privará <mark className="trap">arbitrariamente</mark> de su nacionalidad ni del derecho a cambiar de nacionalidad.</p></Article>

      <Article n="16"><p><b>1.</b> Hombres y mujeres, a partir de la <mark className="term">edad núbil</mark>, tienen derecho, <mark className="trap">sin restricción alguna por motivos de raza, nacionalidad o religión</mark>, a casarse y fundar una familia.</p><p><b>2.</b> <mark className="trap">Sólo mediante libre y pleno consentimiento</mark> de los futuros esposos podrá contraerse matrimonio.</p><p><b>3.</b> La familia es el <mark className="term">elemento natural y fundamental de la sociedad</mark> y tiene derecho a la protección de la sociedad y del Estado.</p></Article>
      <Exam>“Edad núbil”, “libre y pleno consentimiento” y “elemento natural y fundamental” son tres expresiones muy preguntables.</Exam>

      <Article n="17"><p><b>1.</b> Toda persona tiene derecho a la propiedad, <mark className="term">individual y colectivamente</mark>.</p><p><b>2.</b> <mark className="trap">Nadie será privado arbitrariamente</mark> de su propiedad.</p></Article>
    </section>

    <section className="readerSection" id="s04">
      <div className="readerSectionTitle"><span>04</span><div><small>ARTS. 18–21</small><h2>Libertades ideológicas y participación</h2></div></div>

      <Article n="18"><p>Toda persona tiene derecho a la libertad de <mark className="term">pensamiento, conciencia y religión</mark>; incluye la libertad de cambiar de religión o creencia y manifestarla, individual o colectivamente, en público o en privado, por la enseñanza, práctica, culto y observancia.</p></Article>

      <Article n="19"><p>Todo individuo tiene derecho a la libertad de opinión y expresión; incluye <mark className="trap">no ser molestado a causa de sus opiniones</mark>, investigar y recibir informaciones y opiniones y difundirlas <mark className="term">sin limitación de fronteras</mark>, por cualquier medio de expresión.</p></Article>

      <Article n="20"><p><b>1.</b> Toda persona tiene derecho a la libertad de reunión y asociación <mark className="term">pacíficas</mark>.</p><p><b>2.</b> <mark className="trap">Nadie podrá ser obligado</mark> a pertenecer a una asociación.</p></Article>

      <Article n="21"><p><b>1.</b> Toda persona tiene derecho a participar en el gobierno de su país, directamente o por representantes <mark className="term">libremente escogidos</mark>.</p><p><b>2.</b> Toda persona tiene derecho de acceso, <mark className="term">en condiciones de igualdad</mark>, a las funciones públicas de su país.</p><p><b>3.</b> La voluntad del pueblo es la base de la autoridad del poder público y se expresará mediante elecciones <mark className="term">auténticas</mark> que habrán de celebrarse <mark className="term">periódicamente</mark>, por sufragio universal e igual y voto secreto u otro procedimiento equivalente que garantice la libertad del voto.</p></Article>
    </section>

    <section className="readerSection" id="s05">
      <div className="readerSectionTitle"><span>05</span><div><small>ARTS. 22–27</small><h2>Derechos económicos, sociales y culturales</h2></div></div>

      <Article n="22"><p>Toda persona, como miembro de la sociedad, tiene derecho a la seguridad social y a obtener, mediante el esfuerzo nacional y la cooperación internacional, <mark className="term">habida cuenta de la organización y los recursos de cada Estado</mark>, la satisfacción de los derechos económicos, sociales y culturales indispensables a su dignidad y al libre desarrollo de su personalidad.</p></Article>

      <Article n="23"><p><b>1.</b> Derecho al trabajo, libre elección, condiciones <mark className="term">equitativas y satisfactorias</mark> y protección contra el desempleo.</p><p><b>2.</b> Derecho, <mark className="trap">sin discriminación alguna</mark>, a <mark className="term">igual salario por trabajo igual</mark>.</p><p><b>3.</b> Toda persona que trabaja tiene derecho a una remuneración equitativa y satisfactoria que asegure una existencia conforme a la dignidad humana.</p><p><b>4.</b> Derecho a fundar sindicatos y sindicarse para la defensa de sus intereses.</p></Article>

      <Article n="24"><p>Derecho al descanso, disfrute del tiempo libre, limitación razonable de la duración del trabajo y <mark className="term">vacaciones periódicas pagadas</mark>.</p></Article>

      <Article n="25"><p><b>1.</b> Derecho a un nivel de vida adecuado que asegure salud y bienestar, especialmente alimentación, vestido, vivienda, asistencia médica y servicios sociales necesarios; también seguros en determinados supuestos de pérdida de medios de subsistencia.</p><p><b>2.</b> La <mark className="term">maternidad y la infancia</mark> tienen derecho a cuidados y asistencia especiales. Todos los niños tienen derecho a igual protección social.</p></Article>

      <Article n="26"><p><b>1.</b> Toda persona tiene derecho a la educación. La educación debe ser <mark className="trap">gratuita, al menos en lo concerniente a la instrucción elemental y fundamental</mark>. La <mark className="trap">instrucción elemental será obligatoria</mark>. La técnica y profesional habrá de ser generalizada y el acceso a estudios superiores será igual para todos, en función de los méritos.</p><p><b>2.</b> La educación tendrá por objeto el pleno desarrollo de la personalidad humana y el fortalecimiento del respeto a derechos humanos y libertades fundamentales.</p><p><b>3.</b> Los padres tienen <mark className="term">derecho preferente</mark> a escoger el tipo de educación que habrá de darse a sus hijos.</p></Article>
      <Trap>La DUDH no dice que toda la educación sea gratuita. Dice <b>gratuita, al menos, la instrucción elemental y fundamental</b>, y que la <b>elemental será obligatoria</b>.</Trap>

      <Article n="27"><p><b>1.</b> Derecho a participar libremente en la vida cultural, gozar de las artes y participar en el progreso científico y sus beneficios.</p><p><b>2.</b> Derecho a la protección de los intereses <mark className="term">morales y materiales</mark> derivados de producciones científicas, literarias o artísticas de las que una persona sea autora.</p></Article>
    </section>

    <section className="readerSection" id="s06">
      <div className="readerSectionTitle"><span>06</span><div><small>ARTS. 28–30</small><h2>Orden internacional, deberes y cláusula de cierre</h2></div></div>

      <Article n="28"><p>Toda persona tiene derecho a que se establezca un <mark className="term">orden social e internacional</mark> en el que los derechos y libertades proclamados se hagan plenamente efectivos.</p></Article>

      <Article n="29"><p><b>1.</b> Toda persona tiene <mark className="term">deberes respecto a la comunidad</mark>, puesto que sólo en ella puede desarrollar libre y plenamente su personalidad.</p><p><b>2.</b> En el ejercicio de derechos y libertades, toda persona estará <mark className="trap">solamente sujeta a las limitaciones establecidas por la ley</mark> con el único fin de asegurar el reconocimiento y respeto de derechos ajenos y satisfacer las justas exigencias de la <mark className="term">moral, orden público y bienestar general</mark> en una sociedad democrática.</p><p><b>3.</b> Estos derechos y libertades <mark className="trap">no podrán, en ningún caso</mark>, ejercerse en oposición a los propósitos y principios de Naciones Unidas.</p></Article>

      <Article n="30"><p><mark className="trap">Nada</mark> en la Declaración podrá interpretarse en el sentido de conferir derecho alguno al Estado, grupo o persona para emprender actividades o actos tendentes a la supresión de cualquiera de los derechos y libertades proclamados.</p></Article>

      <Exam>Los artículos 29 y 30 son de cierre. En test suelen aparecer como “límites”, “deberes” y prohibición de usar la propia Declaración para suprimir derechos.</Exam>
    </section>

    <section className="examVocabulary" id="s07">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
      <h2>Literalidad que conviene reconocer al instante</h2>
      <div className="vocabGrid">
        <div><strong>fraternalmente</strong><span>Art. 1 · comportamiento entre seres humanos.</span></div>
        <div><strong>desterrado</strong><span>Art. 9 · junto a detenido y preso arbitrariamente.</span></div>
        <div><strong>injerencias arbitrarias</strong><span>Art. 12 · vida privada, familia, domicilio y correspondencia.</span></div>
        <div><strong>edad núbil</strong><span>Art. 16 · matrimonio y familia.</span></div>
        <div><strong>libre y pleno consentimiento</strong><span>Art. 16 · requisito del matrimonio.</span></div>
        <div><strong>sin limitación de fronteras</strong><span>Art. 19 · libertad de expresión.</span></div>
        <div><strong>auténticas / periódicamente</strong><span>Art. 21 · elecciones.</span></div>
        <div><strong>igual salario por trabajo igual</strong><span>Art. 23 · fórmula literal.</span></div>
        <div><strong>vacaciones periódicas pagadas</strong><span>Art. 24.</span></div>
        <div><strong>derecho preferente</strong><span>Art. 26 · elección de educación por los padres.</span></div>
        <div><strong>morales y materiales</strong><span>Art. 27 · intereses del autor.</span></div>
        <div><strong>orden social e internacional</strong><span>Art. 28.</span></div>
      </div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MAPA DE MEMORIA</div>
      <h2>Artículos que tienes que ubicar rápido</h2>
      <div className="examMatrixGrid">
        <div><span>Art. 3</span><b>Vida</b><small>vida · libertad · seguridad</small></div>
        <div><span>Art. 9</span><b>Detención</b><small>detenido · preso · desterrado</small></div>
        <div><span>Art. 11</span><b>Inocencia</b><small>legalidad y pena</small></div>
        <div><span>Art. 12</span><b>Privacidad</b><small>injerencias arbitrarias</small></div>
        <div><span>Art. 14</span><b>Asilo</b><small>buscar y disfrutar</small></div>
        <div><span>Art. 16</span><b>Familia</b><small>edad núbil · consentimiento</small></div>
        <div><span>Art. 21</span><b>Gobierno</b><small>elecciones auténticas y periódicas</small></div>
        <div><span>Art. 26</span><b>Educación</b><small>gratuita / elemental obligatoria</small></div>
      </div>
    </section>

    <section className="examDrill">
      <div className="examDrillHead"><Brain size={18}/><div><span className="eyebrow">MINITEST DE CIERRE</span><h2>12 trampas del bloque 1.2</h2></div></div>
      <ol>
        <li><b>¿Cómo deben comportarse los seres humanos unos con otros según el art. 1?</b><span>Fraternalmente.</span></li>
        <li><b>¿Qué tres situaciones enumera el art. 9?</b><span>Detenido, preso o desterrado arbitrariamente.</span></li>
        <li><b>¿Qué tipo de tribunal exige el art. 10?</b><span>Independiente e imparcial.</span></li>
        <li><b>¿Qué protege el art. 12 frente a injerencias arbitrarias?</b><span>Vida privada, familia, domicilio y correspondencia.</span></li>
        <li><b>¿El art. 13 reconoce derecho a entrar en cualquier país?</b><span>No. Reconoce salir de cualquier país, incluso del propio, y regresar al propio.</span></li>
        <li><b>¿Puede invocarse siempre el derecho de asilo?</b><span>No. Hay límites en el art. 14.2.</span></li>
        <li><b>¿Qué expresión usa el art. 16 para la edad matrimonial?</b><span>Edad núbil.</span></li>
        <li><b>¿Puede obligarse a alguien a pertenecer a una asociación?</b><span>No.</span></li>
        <li><b>¿Cómo deben ser las elecciones del art. 21?</b><span>Auténticas y periódicas, por sufragio universal e igual y voto secreto o equivalente.</span></li>
        <li><b>¿Qué relación salarial protege el art. 23?</b><span>Igual salario por trabajo igual.</span></li>
        <li><b>¿Toda la educación debe ser gratuita según el art. 26?</b><span>No. Al menos la instrucción elemental y fundamental; la elemental será obligatoria.</span></li>
        <li><b>¿Qué intereses protege el art. 27 respecto de las obras del autor?</b><span>Morales y materiales.</span></li>
      </ol>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">RESUMEN DEL BLOQUE 1.2</div>
      <h2>Si fallas esto, vuelve arriba</h2>
      <div className="summaryGrid">
        <div><span>Art. 1</span><strong>fraternalmente</strong></div>
        <div><span>Art. 9</span><strong>detenido · preso · desterrado</strong></div>
        <div><span>Art. 12</span><strong>injerencias arbitrarias</strong></div>
        <div><span>Art. 16</span><strong>edad núbil · consentimiento</strong></div>
        <div><span>Art. 21</span><strong>elecciones auténticas y periódicas</strong></div>
        <div><span>Art. 26</span><strong>gratuita / elemental obligatoria</strong></div>
      </div>
    </section>

    <div className="readerNext split">
      <Link href="/app/temario/tema-1"><ArrowLeft size={16}/> 1.1 · Carta ONU</Link>
      <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.3 · Convenio Europeo de Derechos Humanos</h3><p>TEDH · composición, jueces, admisibilidad, plazos y sentencias.</p></div>
      <Link href="/app/temario/tema-1/1-3">Continuar <ArrowRight size={16}/></Link>
    </div>
   </article>
  </div>
 </div>
}