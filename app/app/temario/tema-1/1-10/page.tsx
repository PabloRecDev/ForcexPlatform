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
  <div className="temaMasterTop"><Link href="/app/temario/tema-1/1-9" className="backToLibrary"><ArrowLeft size={14}/> 1.9 · Protocolo Facultativo</Link></div>

  <section className="temaHero compact">
   <div>
    <div className="eyebrow">TEMA 1 · BLOQUE 1.10</div>
    <h1>Carta de los Derechos Fundamentales de la Unión Europea</h1>
    <p>Los 54 artículos organizados en siete Títulos: Dignidad, Libertades, Igualdad, Solidaridad, Ciudadanía, Justicia y disposiciones generales.</p>
    <div className="temaMeta"><span><BookOpenCheck size={14}/> 7 Títulos · 54 artículos</span><span><ShieldCheck size={14}/> Fuente oficial EUR-Lex</span></div>
   </div>
   <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.10</strong><small>de 13 bloques del Tema 1</small></div>
  </section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.10 · Carta UE</strong></div>
    <nav>
      <a href="#mapa" className="active">Mapa</a>
      <a href="#t1">Título I · arts. 1–5</a>
      <a href="#t2">Título II · arts. 6–19</a>
      <a href="#t3">Título III · arts. 20–26</a>
      <a href="#t4">Título IV · arts. 27–38</a>
      <a href="#t5">Título V · arts. 39–46</a>
      <a href="#t6">Título VI · arts. 47–50</a>
      <a href="#t7">Título VII · arts. 51–54</a>
      <a href="#repaso">Repaso ForceX</a>
    </nav>
    <div className="readerNavFoot"><span>Bloque 1.10</span><b>Estudio integral</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.10</div>
      <h1>Carta de Derechos Fundamentales de la UE</h1>
      <p>El examen puede mezclar el contenido material de los derechos con el <b>ámbito de aplicación del art. 51</b> y las reglas de interpretación del art. 52.</p>
      <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>
    </header>

    <section className="readerSection" id="mapa">
      <div className="readerSectionTitle"><span>00</span><div><small>MAPA</small><h2>7 Títulos · 54 artículos</h2></div></div>
      <div className="studyBand">
        <div><span>I</span><strong>Dignidad · 1–5</strong></div>
        <div><span>II</span><strong>Libertades · 6–19</strong></div>
        <div><span>III–IV</span><strong>Igualdad y Solidaridad · 20–38</strong></div>
        <div><span>V–VII</span><strong>Ciudadanía, Justicia y aplicación · 39–54</strong></div>
      </div>
      <Exam>El Título VII no contiene “nuevos derechos”: fija cómo se aplica e interpreta toda la Carta. Arts. <b>51–54</b>.</Exam>
    </section>

    <section className="readerSection" id="t1">
      <div className="readerSectionTitle"><span>01</span><div><small>TÍTULO I · DIGNIDAD</small><h2>Arts. 1–5</h2></div></div>
      <Article n="1" title="Dignidad humana"><P>La dignidad humana es <mark className="term">inviolable</mark>. Debe ser respetada y protegida.</P></Article>
      <Article n="2" title="Derecho a la vida"><P><b>1.</b> Toda persona tiene derecho a la vida.</P><P><b>2.</b> Nadie puede ser condenado a pena de muerte ni ejecutado.</P></Article>
      <Article n="3" title="Derecho a la integridad de la persona">
        <P><b>1.</b> Derecho a integridad física y psíquica.</P>
        <P><b>2.a.</b> Consentimiento libre e informado en medicina y biología.</P>
        <P><b>2.b.</b> Prohibición de prácticas eugenésicas, especialmente las dirigidas a selección de personas.</P>
        <P><b>2.c.</b> Prohibición de convertir el cuerpo humano o sus partes, como tales, en objeto de lucro.</P>
        <P><b>2.d.</b> Prohibición de clonación reproductora de seres humanos.</P>
      </Article>
      <Article n="4" title="Prohibición de la tortura"><P>Nadie puede ser sometido a tortura ni a penas o tratos inhumanos o degradantes.</P></Article>
      <Article n="5" title="Esclavitud y trabajo forzado"><P><b>1.</b> Prohibición de esclavitud y servidumbre.</P><P><b>2.</b> Prohibición de trabajo forzado u obligatorio.</P><P><b>3.</b> Prohibición de trata de seres humanos.</P></Article>
    </section>

    <section className="readerSection" id="t2">
      <div className="readerSectionTitle"><span>02</span><div><small>TÍTULO II · LIBERTADES</small><h2>Arts. 6–19</h2></div></div>
      <Article n="6" title="Libertad y seguridad"><P>Toda persona tiene derecho a libertad y seguridad.</P></Article>
      <Article n="7" title="Vida privada y familiar"><P>Derecho al respeto de vida privada y familiar, domicilio y comunicaciones.</P></Article>
      <Article n="8" title="Protección de datos personales">
        <P><b>1.</b> Derecho a protección de datos personales.</P>
        <P><b>2.</b> Tratamiento leal, para fines concretos y basado en consentimiento u otro fundamento legítimo previsto por ley. Derecho de acceso y rectificación.</P>
        <P><b>3.</b> El respeto de estas reglas queda sujeto al control de una <mark className="actor">autoridad independiente</mark>.</P>
      </Article>
      <Article n="9" title="Matrimonio y familia"><P>Se garantizan el derecho a contraer matrimonio y a fundar familia según las leyes nacionales que regulen su ejercicio.</P></Article>
      <Article n="10" title="Pensamiento, conciencia y religión">
        <P><b>1.</b> Incluye cambiar de religión o convicciones y manifestarlas individual o colectivamente, pública o privadamente, mediante culto, enseñanza, prácticas y ritos.</P>
        <P><b>2.</b> Se reconoce la objeción de conciencia conforme a las leyes nacionales.</P>
      </Article>
      <Article n="11" title="Expresión e información"><P><b>1.</b> Libertad de opinión y de recibir/comunicar informaciones o ideas sin injerencia pública y sin fronteras.</P><P><b>2.</b> Se respetan libertad y pluralismo de los medios de comunicación.</P></Article>
      <Article n="12" title="Reunión y asociación">
        <P><b>1.</b> Libertad de reunión pacífica y asociación en todos los niveles, especialmente político, sindical y cívico; incluye fundar sindicatos y afiliarse.</P>
        <P><b>2.</b> Los partidos políticos a escala de la Unión contribuyen a expresar la voluntad política de los ciudadanos de la Unión.</P>
      </Article>
      <Article n="13" title="Artes y ciencias"><P>Las artes y la investigación científica son libres. Se respeta la libertad de cátedra.</P></Article>
      <Article n="14" title="Educación">
        <P><b>1.</b> Derecho a educación y acceso a formación profesional y permanente.</P>
        <P><b>2.</b> Incluye la facultad de recibir gratuitamente la enseñanza obligatoria.</P>
        <P><b>3.</b> Respeto, conforme a leyes nacionales, de libertad de creación de centros docentes dentro de principios democráticos y del derecho de padres a garantizar educación y enseñanza conforme a convicciones religiosas, filosóficas y pedagógicas.</P>
      </Article>
      <Article n="15" title="Libertad profesional y derecho a trabajar">
        <P><b>1.</b> Toda persona tiene derecho a trabajar y ejercer profesión libremente elegida o aceptada.</P>
        <P><b>2.</b> Ciudadanos UE pueden buscar empleo, trabajar, establecerse o prestar servicios en cualquier Estado miembro.</P>
        <P><b>3.</b> Nacionales de terceros países autorizados a trabajar tienen derecho a condiciones laborales equivalentes a las de ciudadanos UE.</P>
      </Article>
      <Article n="16" title="Libertad de empresa"><P>Se reconoce conforme al Derecho de la Unión y a las legislaciones y prácticas nacionales.</P></Article>
      <Article n="17" title="Propiedad">
        <P><b>1.</b> Derecho a disfrutar, usar, disponer y legar bienes adquiridos legalmente. Privación solo por utilidad pública, en casos y condiciones legales y con justa indemnización en tiempo razonable. Uso de bienes puede regularse por interés general.</P>
        <P><b>2.</b> Se protege la propiedad intelectual.</P>
      </Article>
      <Article n="18" title="Asilo"><P>Se garantiza respetando la Convención de Ginebra de 1951, su Protocolo de 1967 y los Tratados de la Unión.</P></Article>
      <Article n="19" title="Devolución, expulsión y extradición">
        <P><b>1.</b> Se prohíben las expulsiones colectivas.</P>
        <P><b>2.</b> Nadie puede ser devuelto, expulsado o extraditado a un Estado donde corra grave riesgo de pena de muerte, tortura o penas/tratos inhumanos o degradantes.</P>
      </Article>
      <NoConfundas>Art. 18 = <b>asilo</b>. Art. 19 = <b>protección frente a devolución, expulsión y extradición</b>.</NoConfundas>
    </section>

    <section className="readerSection" id="t3">
      <div className="readerSectionTitle"><span>03</span><div><small>TÍTULO III · IGUALDAD</small><h2>Arts. 20–26</h2></div></div>
      <Article n="20" title="Igualdad ante la ley"><P>Todas las personas son iguales ante la ley.</P></Article>
      <Article n="21" title="No discriminación">
        <P><b>1.</b> Prohíbe discriminación, en particular por sexo, raza, color, origen étnico o social, características genéticas, lengua, religión o convicciones, opiniones políticas o de otro tipo, pertenencia a minoría nacional, patrimonio, nacimiento, discapacidad, edad u orientación sexual.</P>
        <P><b>2.</b> Prohibición de discriminación por nacionalidad dentro del ámbito de aplicación de los Tratados y sin perjuicio de sus disposiciones particulares.</P>
      </Article>
      <Article n="22" title="Diversidad cultural, religiosa y lingüística"><P>La Unión respeta esa diversidad.</P></Article>
      <Article n="23" title="Igualdad entre mujeres y hombres">
        <P>Debe garantizarse en todos los ámbitos, incluido empleo, trabajo y retribución.</P>
        <P>El principio de igualdad no impide medidas que ofrezcan ventajas concretas al sexo menos representado.</P>
      </Article>
      <Article n="24" title="Derechos del niño">
        <P><b>1.</b> Protección y cuidados necesarios; derecho a expresar opinión libremente, tenida en cuenta según edad y madurez.</P>
        <P><b>2.</b> En todos los actos relativos a menores realizados por autoridades públicas o instituciones privadas, el <mark className="term">interés superior del niño</mark> es una consideración primordial.</P>
        <P><b>3.</b> Derecho a relaciones personales y contacto directo regular con padre y madre, salvo que sea contrario a sus intereses.</P>
      </Article>
      <Article n="25" title="Personas mayores"><P>Derecho a vida digna e independiente y a participar en vida social y cultural.</P></Article>
      <Article n="26" title="Personas con discapacidad"><P>Derecho a medidas que garanticen autonomía, integración social y profesional y participación en la comunidad.</P></Article>
    </section>

    <section className="readerSection" id="t4">
      <div className="readerSectionTitle"><span>04</span><div><small>TÍTULO IV · SOLIDARIDAD</small><h2>Arts. 27–38</h2></div></div>
      <Article n="27" title="Información y consulta de trabajadores"><P>Debe garantizarse a trabajadores o representantes información y consulta con suficiente antelación, en condiciones del Derecho UE y legislaciones/prácticas nacionales.</P></Article>
      <Article n="28" title="Negociación y acción colectiva"><P>Trabajadores y empresarios, o sus organizaciones, tienen derecho a negociar y celebrar convenios y, en conflicto de intereses, emprender acciones colectivas, incluida la huelga.</P></Article>
      <Article n="29" title="Acceso a servicios de colocación"><P>Toda persona tiene derecho a acceder a un servicio <mark className="trap">gratuito</mark> de colocación.</P></Article>
      <Article n="30" title="Protección ante despido injustificado"><P>Todo trabajador tiene derecho a protección frente a despido injustificado conforme al Derecho UE y legislaciones/prácticas nacionales.</P></Article>
      <Article n="31" title="Condiciones de trabajo justas y equitativas">
        <P><b>1.</b> Condiciones que respeten salud, seguridad y dignidad.</P>
        <P><b>2.</b> Limitación de duración máxima del trabajo, descansos diarios y semanales y vacaciones anuales retribuidas.</P>
      </Article>
      <Article n="32" title="Trabajo infantil y protección de jóvenes">
        <P>Se prohíbe trabajo infantil. La edad mínima no puede ser inferior a la edad en que termina la escolaridad obligatoria, salvo disposiciones más favorables y excepciones limitadas.</P>
        <P>Los jóvenes admitidos a trabajar deben tener condiciones adaptadas a edad y protección frente a explotación y trabajos perjudiciales para seguridad, salud, desarrollo o educación.</P>
      </Article>
      <Article n="33" title="Vida familiar y profesional">
        <P><b>1.</b> Protección jurídica, económica y social de la familia.</P>
        <P><b>2.</b> Protección frente a despido relacionado con maternidad y derechos a permiso pagado de maternidad y permiso parental por nacimiento o adopción.</P>
      </Article>
      <Article n="34" title="Seguridad social y ayuda social">
        <P><b>1.</b> Derecho de acceso a prestaciones y servicios sociales para maternidad, enfermedad, accidentes laborales, dependencia, vejez y pérdida de empleo, conforme a Derecho UE y nacional.</P>
        <P><b>2.</b> Quien resida y se desplace legalmente en la Unión tiene derecho a prestaciones y ventajas sociales conforme a las normas aplicables.</P>
        <P><b>3.</b> Para combatir exclusión y pobreza, derecho a ayuda social y de vivienda que garantice existencia digna a quienes carecen de recursos.</P>
      </Article>
      <Article n="35" title="Protección de la salud"><P>Derecho a prevención sanitaria y atención sanitaria conforme a legislaciones/prácticas nacionales. En todas las políticas UE debe garantizarse alto nivel de protección de salud humana.</P></Article>
      <Article n="36" title="Servicios de interés económico general"><P>La Unión reconoce y respeta el acceso conforme a legislaciones/prácticas nacionales y Tratados para promover cohesión social y territorial.</P></Article>
      <Article n="37" title="Medio ambiente"><P>Las políticas de la Unión deben integrar un nivel elevado de protección del medio ambiente y mejora de su calidad conforme al desarrollo sostenible.</P></Article>
      <Article n="38" title="Protección de consumidores"><P>Las políticas de la Unión garantizarán nivel elevado de protección de consumidores.</P></Article>
    </section>

    <section className="readerSection" id="t5">
      <div className="readerSectionTitle"><span>05</span><div><small>TÍTULO V · CIUDADANÍA</small><h2>Arts. 39–46</h2></div></div>
      <Article n="39" title="Elecciones al Parlamento Europeo">
        <P><b>1.</b> Todo ciudadano UE tiene sufragio activo y pasivo en el Estado miembro de residencia en mismas condiciones que los nacionales.</P>
        <P><b>2.</b> Diputados elegidos por sufragio universal, libre, directo y secreto.</P>
      </Article>
      <Article n="40" title="Elecciones municipales"><P>Ciudadano UE: sufragio activo y pasivo municipal en Estado de residencia en mismas condiciones que nacionales.</P></Article>
      <Article n="41" title="Buena administración">
        <P><b>1.</b> Instituciones, órganos y organismos UE deben tratar asuntos imparcial y equitativamente y dentro de plazo razonable.</P>
        <P><b>2.a.</b> Derecho a ser oído antes de medida individual desfavorable.</P>
        <P><b>2.b.</b> Derecho de acceso al expediente, respetando confidencialidad y secreto profesional/comercial.</P>
        <P><b>2.c.</b> Obligación de motivar decisiones.</P>
        <P><b>3.</b> Derecho a reparación por daños causados por instituciones o agentes UE conforme a principios comunes de Estados miembros.</P>
        <P><b>4.</b> Derecho a dirigirse a instituciones UE en una lengua de los Tratados y recibir respuesta en la misma.</P>
      </Article>
      <Article n="42" title="Acceso a documentos"><P>Ciudadanos UE y personas físicas o jurídicas residentes o domiciliadas socialmente en un Estado miembro tienen derecho de acceso a documentos de instituciones, órganos y organismos, cualquiera que sea soporte.</P></Article>
      <Article n="43" title="Defensor del Pueblo Europeo"><P>Derecho a someter casos de mala administración en instituciones, órganos u organismos UE, con exclusión del TJUE en ejercicio de funciones jurisdiccionales.</P></Article>
      <Article n="44" title="Petición"><P>Ciudadanos UE y personas físicas o jurídicas residentes/domiciliadas en Estado miembro tienen derecho de petición ante Parlamento Europeo.</P></Article>
      <Article n="45" title="Circulación y residencia">
        <P><b>1.</b> Ciudadano UE: circular y residir libremente en territorio de Estados miembros.</P>
        <P><b>2.</b> Puede concederse a nacionales de terceros países residentes legalmente conforme a los Tratados.</P>
      </Article>
      <Article n="46" title="Protección diplomática y consular"><P>Ciudadano UE, en tercer país donde no esté representado su Estado de nacionalidad, puede acogerse a protección de autoridades diplomáticas/consulares de cualquier otro Estado miembro en mismas condiciones que sus nacionales.</P></Article>
    </section>

    <section className="readerSection" id="t6">
      <div className="readerSectionTitle"><span>06</span><div><small>TÍTULO VI · JUSTICIA</small><h2>Arts. 47–50</h2></div></div>
      <Article n="47" title="Tutela judicial efectiva y juez imparcial">
        <P>Quien vea vulnerados derechos garantizados por Derecho UE tiene derecho a tutela judicial efectiva.</P>
        <P>Derecho a causa oída equitativa y públicamente, dentro de plazo razonable, por juez independiente e imparcial establecido previamente por ley.</P>
        <P>Derecho a aconsejarse, defenderse y ser representado. Asistencia jurídica gratuita para quienes carezcan de recursos cuando sea necesaria para acceso efectivo a la justicia.</P>
      </Article>
      <Article n="48" title="Presunción de inocencia y defensa"><P><b>1.</b> Todo acusado se presume inocente mientras culpabilidad no haya sido declarada legalmente.</P><P><b>2.</b> Se garantiza respeto de derechos de defensa.</P></Article>
      <Article n="49" title="Legalidad y proporcionalidad penal">
        <P><b>1.</b> No condena por hechos no delictivos al cometerse; no pena más grave; aplicación de ley posterior más leve.</P>
        <P><b>2.</b> No impide juzgar actos que fueran delictivos según principios generales reconocidos por el conjunto de naciones.</P>
        <P><b>3.</b> La intensidad de las penas no debe ser desproporcionada respecto de la infracción.</P>
      </Article>
      <Article n="50" title="No ser juzgado o condenado dos veces"><P>Nadie puede ser juzgado o condenado penalmente en la Unión por infracción por la que ya haya sido absuelto o condenado mediante sentencia penal firme conforme a ley.</P></Article>
    </section>

    <section className="readerSection" id="t7">
      <div className="readerSectionTitle"><span>07</span><div><small>TÍTULO VII · APLICACIÓN E INTERPRETACIÓN</small><h2>Arts. 51–54</h2></div></div>
      <Article n="51" title="Ámbito de aplicación">
        <P><b>1.</b> Se dirige a instituciones, órganos y organismos de la Unión, respetando subsidiariedad, y a Estados miembros <mark className="trap">únicamente cuando apliquen el Derecho de la Unión</mark>.</P>
        <P>Todos deben respetar derechos, observar principios y promover su aplicación dentro de sus competencias y de las competencias atribuidas a la Unión.</P>
        <P><b>2.</b> La Carta no amplía el ámbito del Derecho UE, no crea nuevas competencias o misiones y no modifica las definidas en los Tratados.</P>
      </Article>

      <Article n="52" title="Alcance e interpretación">
        <P><b>1.</b> Cualquier limitación debe estar establecida por ley, respetar el <mark className="term">contenido esencial</mark> y, conforme a proporcionalidad, ser necesaria y responder a objetivos de interés general reconocidos por la Unión o protección de derechos/libertades ajenos.</P>
        <P><b>2.</b> Derechos que constituyen disposiciones de Tratados se ejercen en condiciones y límites definidos por éstos.</P>
        <P><b>3.</b> Cuando un derecho corresponda a uno garantizado por el CEDH, tendrá el mismo sentido y alcance, sin impedir protección más extensa por Derecho UE.</P>
        <P><b>4.</b> Derechos procedentes de tradiciones constitucionales comunes se interpretan en armonía con ellas.</P>
        <P><b>5.</b> Los principios de la Carta pueden aplicarse mediante actos legislativos/ejecutivos y solo pueden alegarse judicialmente respecto de interpretación y control de legalidad de esos actos.</P>
        <P><b>6.</b> Se tendrán plenamente en cuenta legislaciones y prácticas nacionales cuando la Carta así lo especifique.</P>
        <P><b>7.</b> Las explicaciones elaboradas para guiar la interpretación de la Carta deben ser debidamente tenidas en cuenta por órganos jurisdiccionales UE y nacionales.</P>
      </Article>

      <Article n="53" title="Nivel de protección"><P>Ninguna disposición puede interpretarse para limitar o perjudicar derechos reconocidos, en su ámbito, por Derecho UE, Derecho internacional, convenios internacionales aplicables —especialmente CEDH— o constituciones de Estados miembros.</P></Article>
      <Article n="54" title="Prohibición del abuso de derecho"><P>Ninguna disposición confiere derecho a realizar actividades o actos dirigidos a destruir derechos o libertades de la Carta o a someterlos a limitaciones mayores que las previstas.</P></Article>

      <Trap>El artículo 51 es fundamental: la Carta no convierte cualquier actuación de un Estado miembro en “Derecho de la Unión”. Para que le vincule como Carta UE, el Estado debe estar <b>aplicando Derecho de la Unión</b>.</Trap>
    </section>

    <section className="examVocabulary" id="repaso">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div>
      <h2>Literalidad sensible</h2>
      <div className="vocabGrid">
        <div><strong>inviolable</strong><span>Art. 1 · dignidad.</span></div>
        <div><strong>contenido esencial</strong><span>Art. 52.</span></div>
        <div><strong>subsidiariedad</strong><span>Art. 51.</span></div>
        <div><strong>consideración primordial</strong><span>Art. 24.</span></div>
        <div><strong>mala administración</strong><span>Art. 43.</span></div>
        <div><strong>plazo razonable</strong><span>Arts. 41 y 47.</span></div>
      </div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MAPA DE ARTÍCULOS</div>
      <h2>Títulos</h2>
      <div className="examMatrixGrid">
        <div><span>Dignidad</span><b>1–5</b></div>
        <div><span>Libertades</span><b>6–19</b></div>
        <div><span>Igualdad</span><b>20–26</b></div>
        <div><span>Solidaridad</span><b>27–38</b></div>
        <div><span>Ciudadanía</span><b>39–46</b></div>
        <div><span>Justicia</span><b>47–50</b></div>
        <div><span>Aplicación</span><b>51–54</b></div>
      </div>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">CIERRE DEL BLOQUE 1.10</div>
      <h2>Qué debe quedar fijado</h2>
      <div className="summaryGrid">
        <div><span>Títulos</span><strong>7</strong></div>
        <div><span>Artículos</span><strong>54</strong></div>
        <div><span>Ámbito</span><strong>art. 51</strong></div>
        <div><span>Limitaciones</span><strong>art. 52.1</strong></div>
        <div><span>Nivel de protección</span><strong>art. 53</strong></div>
        <div><span>Abuso de derecho</span><strong>art. 54</strong></div>
      </div>
    </section>

    <div className="readerNext split">
      <Link href="/app/temario/tema-1/1-9"><ArrowLeft size={16}/> 1.9 · Protocolo Facultativo</Link>
      <div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.11 · Estatuto de Roma</h3></div>
      <Link href="/app/temario/tema-1/1-11">Continuar <ArrowRight size={16}/></Link>
    </div>
   </article>
  </div>
 </div>
}