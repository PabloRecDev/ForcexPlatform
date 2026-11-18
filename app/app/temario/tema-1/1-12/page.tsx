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
  <div className="temaMasterTop"><Link href="/app/temario/tema-1/1-11" className="backToLibrary"><ArrowLeft size={14}/> 1.11 · Estatuto de Roma</Link></div>

  <section className="temaHero compact">
   <div>
    <div className="eyebrow">TEMA 1 · BLOQUE 1.12</div>
    <h1>Ley Orgánica 18/2003, de cooperación con la Corte Penal Internacional</h1>
    <p>Relaciones de cooperación entre España y la CPI: autoridades competentes, inhibición, detención, entrega, recursos, otras formas de cooperación y ejecución de penas.</p>
    <div className="temaMeta"><span><BookOpenCheck size={14}/> 25 artículos + disposiciones</span><span><ShieldCheck size={14}/> BOE · texto consolidado</span></div>
   </div>
   <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.12</strong><small>de 13 bloques del Tema 1</small></div>
  </section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.12 · LO 18/2003</strong></div>
    <nav>
      <a href="#mapa" className="active">Mapa</a>
      <a href="#a1">Arts. 1–7</a>
      <a href="#a8">Arts. 8–10</a>
      <a href="#a11">Arts. 11–17</a>
      <a href="#a18">Arts. 18–25</a>
      <a href="#disp">Disposiciones</a>
      <a href="#repaso">Repaso ForceX</a>
    </nav>
    <div className="readerNavFoot"><span>Bloque 1.12</span><b>Estudio integral</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader">
      <div className="eyebrow">BLOQUE 1.12</div>
      <h1>Cooperación de España con la CPI</h1>
      <p>Es un bloque procedimental. Las preguntas pueden cambiar solo una palabra: <b>Gobierno / Ministerio de Justicia / Ministerio de Exteriores / Juez Central de Instrucción / Sala de lo Penal</b>.</p>
      <div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div>
    </header>

    <section className="readerSection" id="mapa">
      <div className="readerSectionTitle"><span>00</span><div><small>MAPA</small><h2>Quién hace qué</h2></div></div>
      <div className="studyBand">
        <div><span>GOBIERNO</span><strong>Consejo de Ministros</strong><p>Decisiones políticas y competenciales expresamente atribuidas.</p></div>
        <div><span>JUSTICIA</span><strong>Órgano central de relación</strong><p>Canal con la Corte y transmisión de solicitudes.</p></div>
        <div><span>AUDIENCIA NACIONAL</span><strong>JCI / Sala Penal</strong><p>Detención, entrega y recursos.</p></div>
        <div><span>OTROS</span><strong>Exteriores · Interior · Defensa · Fiscal</strong><p>Intervienen según materia.</p></div>
      </div>
      <Exam>La ley tiene <b>25 artículos</b>. Fue publicada el 11/12/2003 y entró en vigor el <b>12/12/2003</b>.</Exam>
    </section>

    <section className="readerSection" id="a1">
      <div className="readerSectionTitle"><span>01</span><div><small>ARTS. 1–7</small><h2>Objeto, autoridades y activación</h2></div></div>

      <Article n="1" title="Objeto y fuentes jurídicas">
        <P>Regula las relaciones de cooperación entre el Estado español y la CPI en el ejercicio de la jurisdicción y funciones atribuidas por el Estatuto de Roma y su normativa complementaria.</P>
        <P>Lo hace atribuyendo competencias a órganos estatales y fijando procedimientos internos aplicables en lo no previsto por el Estatuto, sus normas complementarias —en particular las Reglas de Procedimiento y Prueba— y los acuerdos específicos que España celebre con la Corte.</P>
        <P>Con carácter supletorio se aplican las normas orgánicas y procesales de aplicación general.</P>
      </Article>

      <Article n="2" title="Cooperación pasiva">
        <P>España prestará <mark className="term">plena cooperación</mark> a la CPI de conformidad con el Estatuto, con referencia especial a su art. 86.</P>
      </Article>

      <Article n="3" title="Cooperación activa">
        <P>Órganos judiciales y Ministerio Fiscal pueden dirigir a la Corte solicitudes de cooperación que sean necesarias en un proceso seguido en España.</P>
        <P>La solicitud se cursa <mark className="actor">por conducto del Ministerio de Justicia</mark> y dentro de los casos y condiciones del art. 93.10 del Estatuto.</P>
      </Article>

      <Article n="4" title="Autoridades competentes">
        <P><b>a.</b> Gobierno.</P>
        <P><b>b.</b> Ministerio de Justicia.</P>
        <P><b>c.</b> Ministerio de Asuntos Exteriores cuando la ley lo prevea y, siempre, cuando intervengan factores de política exterior.</P>
        <P><b>d.</b> Ministerios de Defensa e Interior cuando el acto afecte a sus competencias.</P>
        <P><b>e.</b> Órganos judiciales de jurisdicción ordinaria y, en particular, <mark className="actor">Audiencia Nacional</mark>.</P>
        <P><b>f.</b> Órganos judiciales militares y, en particular, <mark className="actor">Tribunal Militar Central</mark>.</P>
        <P><b>g.</b> Ministerio Fiscal.</P>
      </Article>
      <Exam>Art. 4: lista de <b>7 grupos de autoridades</b>. Muy fácil que el distractor sustituya Audiencia Nacional por otro órgano.</Exam>

      <Article n="5" title="Representación y defensa procesal">
        <P><b>1.</b> La representación y defensa de España ante los órganos de la Corte corresponde a los <mark className="actor">Abogados del Estado</mark> integrados en la Abogacía General del Estado.</P>
        <P>Actúan conforme a instrucciones impartidas conjuntamente, en cada caso, por los Ministerios de Justicia y Exteriores. Si el procedimiento afecta a otro departamento ministerial, debe oírsele antes.</P>
        <P><b>2.</b> Excepcionalmente, el Gobierno, oído el Abogado General del Estado, puede designar a una persona como agente de España para un procedimiento concreto; asume las funciones de Abogado del Estado.</P>
      </Article>

      <Article n="6" title="Órganos de relación y consulta con la Corte">
        <P><b>1.</b> El <mark className="actor">Ministerio de Justicia</mark> es el <mark className="trap">único órgano de relación</mark> entre la Corte y los órganos judiciales / Ministerio Fiscal, sin perjuicio de competencias de Exteriores.</P>
        <P><b>2.</b> Justicia es también órgano de consulta con la Corte y debe informar previamente a Exteriores de cada consulta.</P>
        <P>Si afecta a competencias de Interior o Defensa, recaba su informe. Si, a juicio de Exteriores, la consulta incluye aspectos de política exterior, la competencia pasa a <mark className="actor">Exteriores</mark>, coordinado con Justicia y, en su caso, otros ministerios.</P>
      </Article>

      <Article n="7" title="Solicitud para iniciar una investigación por el Fiscal de la Corte">
        <P><b>1.</b> Corresponde <mark className="trap">exclusivamente al Gobierno</mark>, mediante Acuerdo del Consejo de Ministros y a propuesta conjunta de Exteriores y Justicia, decidir la denuncia de una situación al Fiscal y, en su caso, instar reconsideración de una decisión de no iniciar actuaciones.</P>
        <P><b>2.</b> Si ante órgano judicial, Fiscalía o departamento ministerial se presenta denuncia/querella/solicitud por hechos ocurridos en otros Estados, con presuntos autores no españoles y posible competencia de la CPI, esos órganos deben abstenerse del procedimiento y limitarse a informar de la posibilidad de acudir directamente al Fiscal de la Corte, sin perjuicio de primeras diligencias urgentes para las que sean competentes.</P>
        <P>En esas mismas circunstancias, órganos judiciales y Fiscalía deben abstenerse de proceder de oficio.</P>
        <P><b>3.</b> Si el Fiscal de la Corte no abre investigación o la Corte declara inadmisible el asunto, la denuncia, querella o solicitud puede volver a presentarse ante los órganos correspondientes.</P>
      </Article>
    </section>

    <section className="readerSection" id="a8">
      <div className="readerSectionTitle"><span>02</span><div><small>ARTS. 8–10</small><h2>Inhibición y competencia</h2></div></div>

      <Article n="8" title="Requerimiento de inhibición al Fiscal de la Corte">
        <P><b>1.</b> Si Justicia recibe notificación de inicio de investigación y los hechos podrían corresponder a jurisdicción española por territorio o nacionalidad de presuntos responsables, solicita al Fiscal General del Estado información urgente sobre actuaciones y competencia española.</P>
        <P><b>2.</b> Si España ha ejercido, está ejerciendo o inicia investigación, los Ministros de Justicia y Exteriores, dentro de un plazo máximo de <mark className="number">20 días</mark> desde la notificación del Fiscal de la Corte, elevan propuesta conjunta al Consejo de Ministros para sostener competencia española y, en su caso, pedir inhibición.</P>
        <P><b>3.</b> Aprobado el Acuerdo, el Ministerio de Justicia formula la petición de inhibición y realiza las actuaciones necesarias.</P>
        <P><b>4.</b> Justicia responde urgentemente a peticiones del Fiscal sobre estado de procedimientos españoles, obteniendo información del Fiscal General o directamente del órgano judicial; respeta límites de uso fijados por éste.</P>
        <P><b>5.</b> Si no se ha ejercido, no se está ejerciendo ni se inicia investigación en España, Justicia lo comunica urgentemente al Fiscal de la Corte.</P>
      </Article>

      <Article n="9" title="Impugnación de competencia o admisibilidad">
        <P><b>1.</b> Corresponde exclusivamente al Gobierno, mediante Consejo de Ministros y propuesta conjunta de Justicia y Exteriores, acordar la impugnación cuando tribunales españoles hayan conocido del asunto y haya sentencia, sobreseimiento libre o estén conociendo.</P>
        <P>El acuerdo habilita, en su caso, al Ministerio de Justicia para formalizar la impugnación.</P>
        <P><b>2.</b> Debe formalizarse a la mayor brevedad, antes del juicio ante la Corte y, excepcionalmente, al inicio o después; en este último caso solo por haberse producido ya <mark className="term">cosa juzgada en España</mark>.</P>
      </Article>

      <Article n="10" title="Inhibición de la jurisdicción española a favor de la Corte">
        <P>Si, pese a la petición de inhibición del art. 8 o a la impugnación del art. 9, la Sala competente de la CPI autoriza al Fiscal a investigar o mantiene su competencia, el órgano jurisdiccional español debe inhibirse a favor de la Corte y, si ésta lo solicita, remitir lo actuado.</P>
      </Article>
    </section>

    <section className="readerSection" id="a11">
      <div className="readerSectionTitle"><span>03</span><div><small>ARTS. 11–17</small><h2>Detención, libertad, comparecencia, entrega y recursos</h2></div></div>

      <Article n="11" title="Detención">
        <P><b>1.</b> La autoridad que practique detención provisional o detención y entrega lo comunica inmediatamente a Justicia y al <mark className="actor">Juez Central de Instrucción de la Audiencia Nacional</mark>.</P>
        <P>La persona será puesta a disposición judicial sin demora y, en todo caso, dentro de <mark className="number">72 horas</mark> desde la detención.</P>
        <P><b>2.</b> El Juez Central oye a la persona —con letrado y, en su caso, intérprete— y al Fiscal dentro de las <mark className="number">72 horas</mark> siguientes a la puesta a disposición. Verifica identidad, contenido de la orden y circunstancias del art. 59.2 del Estatuto; informa del contenido y del derecho a pedir libertad provisional.</P>
        <P><b>3.</b> Si la orden afecta a quien cumple condena en España o trasladado desde tercer Estado, la autoridad penitenciaria informa con antelación suficiente de la fecha de excarcelación al Juez Central y a Justicia, que informa a la Corte.</P>
      </Article>
      <NoConfundas>Art. 11 tiene dos referencias de <b>72 horas</b>: puesta a disposición desde detención y audiencia desde puesta a disposición.</NoConfundas>

      <Article n="12" title="Libertad provisional">
        <P><b>1.</b> Si se solicita en la comparecencia, el Juez Central la remite a la Corte por Justicia. El plazo para recibir recomendaciones no puede ser inferior a <mark className="number">20 días</mark>. Mientras, acuerda prisión provisional por el tiempo estrictamente necesario.</P>
        <P><b>2.</b> Recibidas las recomendaciones o vencido el plazo, el juez puede acordar libertad provisional si existen circunstancias urgentes y excepcionales, adoptando salvaguardias para garantizar entrega, en especial las recomendadas por la Corte.</P>
        <P><b>3.</b> Si la Corte no remite documentación de entrega dentro del plazo de las Reglas, el juez puede acordar libertad provisional y medidas cautelares por un máximo de <mark className="number">180 días</mark>, sin impedir nueva prisión cuando llegue la documentación.</P>
        <P><b>4.</b> Si se concede libertad provisional, se informa a la Sala de Cuestiones Preliminares y posteriormente cuando ésta lo solicite.</P>
      </Article>

      <Article n="13" title="Entrega simplificada">
        <P><b>1.</b> En la comparecencia se pregunta si consiente la entrega. Si consiente, el Juez Central dicta auto acordándola sin más trámites y sin necesidad de documentación del art. 91 del Estatuto.</P>
        <P>Puede consentir también respecto de otros hechos; si no lo hace, la entrega se limita a los hechos de la solicitud. Fuera de ese supuesto, no cabe consentimiento parcial.</P>
        <P><b>2.</b> Auto se remite urgentemente a Justicia, que informa a Corte y solicita instrucciones de traslado; luego las transmite al Juzgado y a Interior.</P>
        <P><b>3.</b> Incluso si inicialmente se opuso, puede consentir dentro de <mark className="number">15 días</mark> siguientes.</P>
        <P><b>4.</b> Se le informa de que el consentimiento, una vez prestado, es <mark className="trap">irrevocable</mark>.</P>
      </Article>

      <Article n="14" title="Orden de comparecencia">
        <P>Si la Corte dicta orden de comparecencia en vez de detención, Justicia la remite al juez de instrucción del domicilio o residencia.</P>
        <P>El juez cita personalmente e informa de fecha/circunstancias. Puede adoptar medidas para asegurar comparecencia, <mark className="trap">excepto medidas privativas de libertad</mark>. Remite diligencias a Justicia para transmisión a Corte.</P>
      </Article>

      <Article n="15" title="Entrega a la Corte">
        <P><b>1.</b> Si no hay entrega simplificada, recibida la documentación se convoca audiencia en plazo máximo de <mark className="number">10 días</mark>, con persona reclamada, defensor, intérprete si procede y Fiscalía; puede intervenir delegado del Fiscal de la Corte.</P>
        <P>Las alegaciones/pruebas quedan limitadas a requisitos de los apartados 2 o 3 del art. 91 del Estatuto, sin perjuicio de cosa juzgada.</P>
        <P><b>2.</b> Si se alega cosa juzgada, se comunica a Justicia y se aplaza la decisión mientras se realizan consultas con la Corte. Si la causa es declarada admisible, se alza suspensión.</P>
        <P><b>3.</b> Concluida la vista, el Juez Central resuelve mediante auto en <mark className="number">3 días</mark>.</P>
        <P><b>4–6.</b> Si deniega, puede mantenerse prisión hasta firmeza; si estima y queda firme, Justicia coordina traslado; si deniega definitivamente, puesta en libertad urgente y comunicación a Justicia/Corte.</P>
      </Article>

      <Article n="16" title="Solicitudes concurrentes">
        <P><b>1.</b> Si concurren solicitud de entrega de CPI y extradición de un Estado o una orden europea de detención y entrega, se informa a Corte y Estado requirente y se tramitan conjuntamente ante el Juzgado Central que conoce de la entrega.</P>
        <P><b>2.</b> El Juez Central se abstiene de decidir y eleva ambos procesos a la <mark className="actor">Sala de lo Penal de la Audiencia Nacional</mark>, que resuelve conforme al Estatuto y, en su caso, tratado aplicable. Cuando no existe tratado, se da preferencia a la solicitud de la Corte.</P>
        <P><b>3.</b> Justicia informa a Corte si, tras inadmisibilidad declarada por ésta, también se deniega la extradición al Estado requirente.</P>
      </Article>

      <Article n="17" title="Recursos">
        <P><b>1.</b> Contra resoluciones del Juez Central sobre situación personal cabe apelación ante Sala Penal AN, conforme al art. 766 LECrim; se resuelve por auto dentro de <mark className="number">5 días</mark>.</P>
        <P><b>2.</b> Contra auto sobre entrega cabe apelación ante Sala Penal AN conforme al art. 790 LECrim, con motivos tasados: quebrantamiento de normas/garantías procesales y requisitos de arts. 89.2 y 91.2/3 del Estatuto.</P>
        <P><b>3.</b> Los autos de la Sala de lo Penal resolviendo esos recursos <mark className="trap">no son susceptibles de recurso alguno</mark>.</P>
      </Article>
    </section>

    <section className="readerSection" id="a18">
      <div className="readerSectionTitle"><span>04</span><div><small>ARTS. 18–25</small><h2>Cooperación posterior, ejecución y reparación</h2></div></div>

      <Article n="18" title="Entrega temporal a la Corte">
        <P>Si la entrega está acordada y la persona cumple condena en España o está sometida a proceso por hechos distintos, Justicia, si no se opone el tribunal sentenciador/instructor, consulta con Corte y puede decidir entrega temporal mediante resolución motivada.</P>
        <P>Debe fijar modalidades de restitución a España y computar el periodo a disposición de la Corte. Justicia transmite información necesaria a órganos judiciales e Interior para desplazamiento y retorno.</P>
      </Article>

      <Article n="19" title="Actuaciones posteriores a la entrega">
        <P><b>1.</b> Si CPI pide autorización para proceder por conducta anterior a entrega, la petición se traslada al Juzgado Central o Sala Penal en supuesto del art. 16; si falta acta con observaciones de la persona entregada, Justicia la pide.</P>
        <P><b>2.</b> Si la Corte libera por razón distinta del cumplimiento y pretende trasladar a otro Estado, se informa al Juzgado Central; Justicia puede consentir o pedir devolución a España en el supuesto previsto.</P>
      </Article>

      <Article n="20" title="Otras formas de cooperación">
        <P><b>1.</b> Órganos judiciales y autoridades cumplen solicitudes del art. 93 del Estatuto que no estén prohibidas en la legislación española y faciliten proceso ante la Corte. Justicia acusa recibo e informa del órgano interno al que remite.</P>
        <P><b>2.</b> Si afecta a defensa/seguridad nacional o a información confidencial de Estado u organización, Exteriores, coordinado con Justicia, Interior, Defensa u otros, realiza consultas con el origen de la información y se informa a Corte.</P>
        <P><b>3–4.</b> Otras dificultades se consultan por Justicia con Corte para exponer impedimento, buscar alternativa, condiciones, modificación/retirada y protección de información.</P>
        <P><b>5.</b> En concurrencia de solicitudes de asistencia de Corte y Estado, Justicia consulta con ambos para postergar/condicionar una y comunica a Corte si bienes/información/personas están bajo control de tercero.</P>
      </Article>

      <Article n="21" title="Personas sujetas a jurisdicción de la Corte">
        <P><b>1.</b> Peritos/testigos citados ante tribunales españoles por comisión rogatoria CPI tienen obligaciones y responsabilidades equivalentes a una causa española. Comparecer en sede CPI es voluntario, salvo el supuesto específico de condenado por CPI cumpliendo en España. Justicia informa sobre inmunidades/plazo y anticipa gastos.</P>
        <P><b>2.</b> Para persona detenida en España, Justicia pide al órgano judicial que pregunte si consiente traslado; si consiente y juez no se opone, Justicia autoriza y coordina con Interior/Corte.</P>
        <P><b>3.</b> Personas en tránsito por España para comparecer ante Corte gozan de inmunidad.</P>
        <P><b>4–5.</b> Justicia puede pedir protección para agentes/funcionarios españoles y acordar acogida temporal de víctimas traumatizadas o testigos en riesgo.</P>
      </Article>

      <Article n="22" title="Ejecución de penas en España">
        <P><b>1.</b> Justicia comunica a Corte condiciones en las que España acepta traslado de condenado o razones que lo impidan. Interior recibe información para traslado. Autoridad penitenciaria comunica llegada al juez de vigilancia en <mark className="number">24 horas</mark>.</P>
        <P><b>2–3.</b> Justicia formula observaciones si CPI quiere cambiar Estado de ejecución. Jueces de vigilancia e Interior prestan máximo apoyo a magistrados/funcionarios CPI que supervisen ejecución.</P>
        <P><b>4.</b> Para proceder en España por hechos anteriores contra condenado CPI que cumple aquí, se solicita decisión de Corte y se suspende actuación hasta ella; igual para extradición.</P>
        <P><b>5.</b> Justicia decide conveniencia/términos de intervención en vista sobre reducción de pena.</P>
        <P><b>6.</b> En evasión, Justicia informa urgentemente al Secretario de la Corte y consulta si España pide extradición o CPI pide entrega.</P>
        <P><b>7.</b> Si la petición es multa/decomiso, Justicia remite documentación al Fiscal General para instar ejecución judicial; bienes/sumas se ponen a disposición de Justicia para transferencia a Corte.</P>
      </Article>

      <Article n="23" title="Medidas de reparación">
        <P><b>1.</b> Justicia remite observaciones dentro del plazo indicado por Corte o lo antes posible y puede pedir información a organismos competentes.</P>
        <P><b>2.</b> Si afecta a atribución de reparación a organización intergubernamental/internacional, consulta con Exteriores.</P>
        <P><b>3.</b> Si deben adoptarse medidas de ejecución, se sigue, en lo pertinente, el procedimiento del art. 22.7.</P>
      </Article>

      <Article n="24" title="Intervención de España como amicus curiae">
        <P>Si la Corte invita a España a participar como <mark className="term">amicus curiae</mark>, Justicia consulta con Exteriores para decidir conveniencia/oportunidad y, si procede, términos de participación.</P>
      </Article>

      <Article n="25" title="Juicio y otras actuaciones procesales en España">
        <P>Si la Corte propone celebrar juicio u otras actuaciones en España, Justicia, previa consulta con Exteriores, Interior y demás autoridades competentes, comunica la decisión.</P>
        <P>Los aspectos no jurisdiccionales se someten, cuando proceda, al acuerdo específico que se celebre con la Corte.</P>
      </Article>
    </section>

    <section className="readerSection" id="disp">
      <div className="readerSectionTitle"><span>05</span><div><small>DISPOSICIONES</small><h2>Adicionales y finales</h2></div></div>
      <Article n="DA 1" title="Reglas de Procedimiento y Prueba"><P>Las Reglas de Procedimiento y Prueba de la Corte y sus enmiendas deben publicarse en el BOE.</P></Article>
      <Article n="DA 2" title="Delitos contra la Administración de Justicia de la Corte"><P>Regula la cooperación para perseguir en España los delitos contra la administración de justicia de la Corte: intervención de Justicia, solicitud de la Corte y remisión al órgano/Fiscal competente según los supuestos.</P></Article>
      <Article n="DA 3" title="Órganos jurisdiccionales militares"><P>Establece las equivalencias de órganos militares para los supuestos en que la jurisdicción militar sea competente y preserva sus reglas propias.</P></Article>
      <Article n="DF 1" title="Carácter de la ley"><P>Determina qué preceptos tienen carácter orgánico y cuáles carácter ordinario, dentro de los títulos competenciales constitucionales indicados.</P></Article>
      <Article n="DF 2" title="Entrada en vigor"><P>La ley entra en vigor <mark className="number">al día siguiente de su publicación en el BOE</mark>.</P></Article>
    </section>

    <section className="examVocabulary" id="repaso">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div><h2>Expresiones sensibles</h2>
      <div className="vocabGrid"><div><strong>cooperación pasiva</strong><span>Art. 2.</span></div><div><strong>cooperación activa</strong><span>Art. 3.</span></div><div><strong>inhibición</strong><span>Arts. 8 y 10.</span></div><div><strong>entrega simplificada</strong><span>Art. 13.</span></div><div><strong>cosa juzgada</strong><span>Arts. 9 y 15.</span></div><div><strong>amicus curiae</strong><span>Art. 24.</span></div></div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MATRIZ DE PLAZOS</div><h2>Los números que no puedes fallar</h2>
      <div className="examMatrixGrid"><div><span>Art. 8</span><b>20 días</b><small>propuesta al Consejo</small></div><div><span>Art. 11</span><b>72 h + 72 h</b></div><div><span>Art. 12</span><b>mínimo 20 días</b><small>recomendaciones</small></div><div><span>Art. 12</span><b>180 días</b><small>máximo cautelar</small></div><div><span>Art. 13</span><b>15 días</b><small>consentimiento posterior</small></div><div><span>Art. 15</span><b>10 días</b><small>audiencia</small></div><div><span>Art. 15</span><b>3 días</b><small>auto</small></div><div><span>Art. 17</span><b>5 días</b><small>resolución</small></div><div><span>Art. 22</span><b>24 h</b><small>llegada recluso</small></div></div>
    </section>

    <section className="readerSummary">
      <div className="eyebrow">CIERRE DEL BLOQUE 1.12</div><h2>Qué debe quedar fijado</h2>
      <div className="summaryGrid"><div><span>Canal central</span><strong>Ministerio de Justicia</strong></div><div><span>Decisiones exclusivas</span><strong>Gobierno / Consejo Ministros</strong></div><div><span>Detención/entrega</span><strong>Juez Central AN</strong></div><div><span>Recursos</span><strong>Sala Penal AN</strong></div><div><span>Artículos</span><strong>25</strong></div><div><span>Entrada vigor</span><strong>día siguiente BOE</strong></div></div>
    </section>

    <div className="readerNext split"><Link href="/app/temario/tema-1/1-11"><ArrowLeft size={16}/> 1.11 · Estatuto de Roma</Link><div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.13 · Consejo Asesor del MNP</h3></div><Link href="/app/temario/tema-1/1-13">Continuar <ArrowRight size={16}/></Link></div>
   </article>
  </div>
 </div>
}