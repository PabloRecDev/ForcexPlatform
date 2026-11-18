import Link from 'next/link';
import {ArrowLeft,ArrowRight,ListChecks,ShieldCheck,AlertTriangle,Target,Scale,BookOpenCheck} from 'lucide-react';

function Article({n,title,children}:{n:string,title:string,children:React.ReactNode}) {
 return <section id={"art-"+n.toLowerCase().replace(/[^a-z0-9]+/g,"-")} className="fxArticle examArticle fullArticle"><div className="fxArticleLabel">ARTÍCULO {n} · {title}</div><div>{children}</div></section>
}
function P({children}:{children:React.ReactNode}) { return <p className="articlePoint">{children}</p> }
function Trap({children}:{children:React.ReactNode}) { return <div className="fxCallout trapBox"><div><AlertTriangle size={16}/><strong>TRAMPA DE TEST</strong></div><p>{children}</p></div> }
function Exam({children}:{children:React.ReactNode}) { return <div className="fxCallout exam"><div><Target size={16}/><strong>DATO DE EXAMEN</strong></div><p>{children}</p></div> }
function NoConfundas({children}:{children:React.ReactNode}) { return <div className="fxCallout warn"><div><Scale size={16}/><strong>NO CONFUNDAS</strong></div><p>{children}</p></div> }

const part1=[
['1','La Corte','Institución permanente, con competencia sobre personas por los crímenes más graves de trascendencia internacional y carácter complementario de las jurisdicciones penales nacionales.'],
['2','Relación con las Naciones Unidas','La vinculación con la ONU se articula mediante acuerdo aprobado por la Asamblea de los Estados Partes y concluido por el Presidente de la Corte.'],
['3','Sede','Sede en La Haya. Acuerdo de sede con el Estado anfitrión. La Corte puede celebrar sesiones en otro lugar cuando lo estime conveniente.'],
['4','Condición jurídica y atribuciones','Personalidad jurídica internacional y capacidad jurídica necesaria. Puede ejercer funciones en territorio de cualquier Estado Parte y, mediante acuerdo especial, en territorio de otros Estados.']
];

const part2=[
['9','Elementos de los crímenes','Ayudan a interpretar y aplicar los arts. 6, 7, 8 y 8 bis. Se aprueban por 2/3 de los miembros de la Asamblea. Pueden proponer enmiendas un Estado Parte, los magistrados por mayoría absoluta o el Fiscal; se aprueban también por 2/3.'],
['10','Regla interpretativa','Nada de la Parte II limita o menoscaba normas existentes o en desarrollo del Derecho internacional para fines distintos del Estatuto.'],
['11','Competencia temporal','La Corte solo conoce crímenes cometidos después de la entrada en vigor del Estatuto. Para un Estado que se haga Parte posteriormente, la competencia comienza con la entrada en vigor respecto de ese Estado, salvo aceptación conforme al art. 12.3.'],
['12','Condiciones previas para el ejercicio de la competencia','El Estado Parte acepta la competencia sobre los crímenes del art. 5. En remisiones estatales o investigación de oficio, basta que sea Parte o acepte competencia el Estado del territorio —incluidos buque/aeronave matriculados— o el Estado de nacionalidad del acusado. Un Estado no Parte puede aceptar competencia para un crimen concreto mediante declaración depositada ante el Secretario y debe cooperar sin demora ni excepción.'],
['13','Ejercicio de la competencia','Tres vías: remisión de una situación por Estado Parte; remisión del Consejo de Seguridad actuando bajo el Capítulo VII de la Carta ONU; o investigación iniciada por el Fiscal conforme al art. 15.'],
['14','Remisión de una situación por un Estado Parte','El Estado puede remitir una situación en la que parezcan haberse cometido crímenes y pedir al Fiscal que investigue si procede acusar a una o varias personas. Debe aportar, en la medida de lo posible, circunstancias pertinentes y documentación justificativa.'],
['16','Suspensión de la investigación o enjuiciamiento','El Consejo de Seguridad puede pedir a la Corte, mediante resolución del Capítulo VII, que no inicie o suspenda investigación/enjuiciamiento durante 12 meses. La petición puede renovarse en las mismas condiciones.'],
['17','Admisibilidad','Un asunto es inadmisible cuando un Estado con jurisdicción lo investiga o juzga, salvo falta de voluntad o incapacidad real; cuando ya investigó y decidió no actuar salvo esas mismas causas; cuando existe cosa juzgada incompatible con art. 20.3; o cuando carece de gravedad suficiente. El artículo detalla indicadores de falta de voluntad y de incapacidad por colapso sustancial del sistema nacional.'],
['18','Decisiones preliminares de admisibilidad','El Fiscal notifica a Estados Partes y a Estados que normalmente ejercerían jurisdicción. Dentro de 1 mes un Estado puede informar que investiga y pedir inhibición. El Fiscal puede revisar la inhibición a los 6 meses o ante cambio significativo. Se permiten apelación e indagaciones excepcionales para preservar pruebas.'],
['19','Impugnación de competencia o admisibilidad','La Corte debe cerciorarse de su competencia y puede examinar de oficio la admisibilidad. Pueden impugnar el acusado o persona con orden del art. 58, un Estado con jurisdicción que investigue/juzgue o lo haya hecho, y un Estado cuya aceptación sea necesaria conforme al art. 12. Regula momento, número de impugnaciones y efectos.'],
['20','Cosa juzgada','Nadie será juzgado por la Corte por conductas que ya hayan dado lugar a condena o absolución por la Corte. Tampoco por otro tribunal por crímenes de competencia, salvo que el proceso nacional buscara sustraer a la persona de responsabilidad o no fuera independiente/imparcial de forma incompatible con someterla a justicia.'],
['21','Derecho aplicable','Orden: Estatuto, Elementos de los Crímenes y Reglas de Procedimiento y Prueba; en segundo lugar, tratados y principios/reglas de Derecho internacional aplicables; subsidiariamente, principios generales derivados de leyes nacionales compatibles. La interpretación debe ser compatible con derechos humanos internacionalmente reconocidos y sin discriminación adversa.']
];

const part3=[
['22','Nullum crimen sine lege','Nadie responde penalmente salvo que la conducta constituya, al realizarse, un crimen de competencia. La definición se interpreta estrictamente y no se extiende por analogía; la ambigüedad se interpreta a favor de investigado, acusado o condenado.'],
['23','Nulla poena sine lege','La persona declarada culpable solo puede ser penada conforme al Estatuto.'],
['24','Irretroactividad ratione personae','Nadie responde por conducta anterior a la entrada en vigor del Estatuto. Si el Derecho aplicable cambia antes de sentencia definitiva, se aplica la disposición más favorable.'],
['25','Responsabilidad penal individual','Competencia sobre personas naturales. Incluye comisión individual, conjunta o por medio de otro; ordenar, proponer o inducir; facilitar como cómplice/encubridor; contribuir intencionalmente a crimen de grupo con finalidad común; instigación directa y pública al genocidio; y tentativa con paso importante, salvo desistimiento íntegro y voluntario. Para agresión se exige posición de control o dirección efectiva de la acción política o militar del Estado.'],
['26','Exclusión de menores de 18 años','La Corte no es competente respecto de quien fuera menor de 18 años en el momento de la presunta comisión.'],
['27','Improcedencia del cargo oficial','El Estatuto se aplica por igual cualquiera que sea el cargo. Ser Jefe de Estado/Gobierno, miembro de gobierno/parlamento, representante o funcionario no exime ni reduce pena. Inmunidades o procedimientos especiales tampoco impiden competencia.'],
['28','Responsabilidad de jefes y superiores','Jefes militares responden por crímenes de fuerzas bajo mando/control efectivo cuando sabían o debían saber y no adoptaron medidas necesarias y razonables. Para superiores civiles, el estándar incluye conocimiento o hacer caso omiso deliberado de información clara, relación con actividades bajo responsabilidad/control efectivo y omisión de prevención, represión o denuncia.'],
['29','Imprescriptibilidad','Los crímenes de competencia de la Corte no prescriben.'],
['30','Elemento de intencionalidad','Salvo disposición en contrario se exige intención y conocimiento. Intención: proponerse conducta o consecuencia, o ser consciente de que ésta ocurrirá en el curso normal. Conocimiento: conciencia de una circunstancia o de que una consecuencia se producirá normalmente.'],
['31','Circunstancias eximentes','Incluye enfermedad o deficiencia mental, intoxicación en condiciones estrictas, defensa propia/de tercero —y determinados bienes en crímenes de guerra— y coacción por amenaza inminente o continuada bajo requisitos de necesidad, razonabilidad y proporcionalidad. La Corte puede considerar otras eximentes derivadas del Derecho aplicable.'],
['32','Error de hecho o de derecho','El error de hecho exime solo si elimina el elemento de intencionalidad. El error de Derecho sobre criminalidad no exime por regla general, salvo si elimina ese elemento o encaja en art. 33.'],
['33','Órdenes superiores y disposiciones legales','Cumplir una orden no exime salvo concurrencia de tres condiciones: obligación legal de obedecer, desconocimiento de su ilicitud y que no fuera manifiestamente ilícita. Las órdenes de genocidio o lesa humanidad son manifiestamente ilícitas.']
];

const part4=[
['34','Órganos de la Corte','Presidencia; Sección de Apelaciones, Sección de Primera Instancia y Sección de Cuestiones Preliminares; Fiscalía; Secretaría.'],
['35','Desempeño del cargo de magistrado','Todos los magistrados son elegidos en régimen de dedicación exclusiva y están disponibles desde el inicio. Presidencia trabaja a tiempo completo; la Presidencia decide, según carga de trabajo y tras consulta, cuándo los demás deben hacerlo.'],
['37','Vacantes','Una vacante se cubre mediante elección conforme al art. 36. El nuevo magistrado completa el mandato; si el periodo restante es de 3 años o menos puede ser reelegido para mandato completo.'],
['38','Presidencia','Presidente, Vicepresidente primero y segundo elegidos por mayoría absoluta de magistrados. Mandato de 3 años o hasta fin del mandato como magistrado si es anterior; una reelección. Regula sustituciones y administración de la Corte, salvo Fiscalía.'],
['39','Salas','Sección de Apelaciones: Presidente + 4 magistrados. Primera Instancia: no menos de 6. Cuestiones Preliminares: no menos de 6. Sala de Apelaciones actúa con todos sus miembros; Sala de Primera Instancia con 3; Sala Preliminar con 3 o un solo magistrado cuando proceda. Los magistrados de Primera Instancia/Preliminares se asignan por 3 años y los de Apelaciones por todo su mandato.'],
['40','Independencia de magistrados','Son independientes y no pueden realizar actividades incompatibles o que menoscaben confianza en su independencia. Quienes trabajan a dedicación exclusiva no pueden desempeñar otra ocupación profesional. Las cuestiones se resuelven por mayoría absoluta sin participación del afectado.'],
['41','Dispensa y recusación','La Presidencia puede dispensar funciones a petición del magistrado. Debe apartarse si puede dudarse razonablemente de su imparcialidad. Fiscal o persona investigada/acusada pueden pedir recusación; decide mayoría absoluta de magistrados, sin voto del afectado.'],
['42','Fiscalía','Órgano separado e independiente. Fiscal dirige y administra; puede haber uno o más Fiscales Adjuntos, de nacionalidades diferentes. Fiscal elegido por votación secreta y mayoría absoluta de la Asamblea; adjuntos de lista de 3 por puesto propuesta por Fiscal. Mandato ordinario de 9 años sin reelección. Recusaciones las decide Sala de Apelaciones.'],
['43','Secretaría','Gestiona aspectos no judiciales. Secretario es principal funcionario administrativo y actúa bajo autoridad del Presidente. Lo eligen magistrados por votación secreta y mayoría absoluta teniendo en cuenta recomendaciones de Asamblea. Mandato de 5 años, una reelección; Secretario Adjunto hasta 5 años. Incluye Dependencia de Víctimas y Testigos.'],
['44','Personal','Fiscal y Secretario nombran personal necesario. Deben priorizar eficiencia, competencia e integridad y aplicar, con las adaptaciones necesarias, criterios de representación del art. 36. Se prevé reglamento de personal y, excepcionalmente, personal gratuito de Estados u organizaciones.'],
['45','Promesa solemne','Magistrados, Fiscal, adjuntos, Secretario y adjunto declaran solemnemente y en sesión pública que actuarán con imparcialidad y conciencia.'],
['46','Separación del cargo','Por falta grave/incumplimiento grave o imposibilidad de ejercer. Magistrado: decisión Asamblea por 2/3 previa recomendación de 2/3 de los demás magistrados. Fiscal: mayoría absoluta de Estados Partes. Fiscal Adjunto: mayoría absoluta previa recomendación del Fiscal. Secretario/Adjunto: mayoría absoluta de magistrados.'],
['47','Medidas disciplinarias','Las faltas menos graves que las del art. 46 se sancionan conforme a las Reglas de Procedimiento y Prueba.'],
['48','Privilegios e inmunidades','La Corte tiene los necesarios para sus funciones. Magistrados, Fiscal, adjuntos y Secretario gozan, en funciones, de los equivalentes a jefes de misión diplomática y conservan inmunidad judicial por actos oficiales. Regula también personal, abogados, peritos/testigos y quién puede renunciar a inmunidad.'],
['49','Sueldos, estipendios y dietas','Los fija la Asamblea de los Estados Partes y no se reducen durante el mandato.'],
['50','Idiomas oficiales y de trabajo','Oficiales: árabe, chino, español, francés, inglés y ruso. De trabajo: francés e inglés, sin perjuicio de otros idiomas oficiales en casos previstos. Sentencias y decisiones fundamentales se publican en idiomas oficiales.'],
['51','Reglas de Procedimiento y Prueba','Entran en vigor tras aprobación por 2/3 de Asamblea. Pueden proponer enmiendas Estado Parte, magistrados por mayoría absoluta o Fiscal. En casos urgentes, magistrados pueden aprobar reglas provisionales por 2/3 hasta siguiente sesión. No retroactividad perjudicial. En conflicto, prevalece el Estatuto.'],
['52','Reglamento de la Corte','Magistrados lo aprueban por mayoría absoluta. Se consulta a Fiscal y Secretario. Entra en vigor al aprobarse salvo decisión distinta; se distribuye a Estados y sigue vigente si en 6 meses no hay objeciones de una mayoría de Estados Partes.']
];

const part5=[
['53','Inicio de una investigación','Fiscal evalúa fundamento razonable, competencia, admisibilidad y si existen razones sustanciales para creer que investigación no serviría al interés de justicia. Si no procede por interés de justicia debe informar a Sala Preliminar; determinadas decisiones negativas quedan sujetas a revisión.'],
['54','Funciones y atribuciones del Fiscal','Debe establecer la verdad, ampliar investigación a hechos incriminatorios y exoneratorios, respetar intereses de víctimas/testigos y derechos de personas, reunir prueba, interrogar y adoptar medidas necesarias; puede acordar confidencialidad en ciertos términos.'],
['55','Derechos durante la investigación','No autoincriminación, no coacción, intimidación ni tortura, intérprete/traducción cuando proceda. Cuando existan motivos para creer que cometió crimen: información previa, silencio sin consecuencias, asistencia letrada y declaración voluntaria en presencia de abogado.'],
['56','Oportunidad única de proceder a una investigación','Cuando una oportunidad para obtener prueba pueda no repetirse, Fiscal informa a Sala Preliminar; ésta puede adoptar medidas para preservar eficacia/integridad y derechos de defensa, incluso de oficio en supuestos tasados.'],
['57','Funciones de la Sala de Cuestiones Preliminares','Ejecuta funciones previstas; puede dictar órdenes/autorizaciones, proteger víctimas/testigos, preservar prueba y bienes, recabar cooperación y adoptar medidas sobre información de seguridad nacional.'],
['58','Orden de detención u orden de comparecencia','Sala dicta orden si hay motivos razonables para creer que la persona cometió crimen y detención resulta necesaria para asegurar comparecencia, impedir obstrucción/peligro o evitar continuación. Si basta comparecencia, puede emitir orden de comparecencia con o sin condiciones conforme al Derecho nacional.'],
['59','Procedimiento de detención en Estado de custodia','Estado ejecuta orden y verifica identidad, regularidad de la detención y respeto de derechos. Autoridad nacional no puede revisar si la orden fue debidamente emitida por la Corte. Regula libertad provisional y consulta con Sala Preliminar.'],
['60','Primeras diligencias ante la Corte','Tras entrega o comparecencia, Sala verifica que la persona conoce crímenes imputados y derechos, incluida petición de libertad provisional. Revisa periódicamente detención y debe evitar duración excesiva por demora inexcusable del Fiscal.'],
['61','Confirmación de cargos antes del juicio','Audiencia dentro de plazo razonable tras entrega/comparecencia. Fiscal debe presentar, por cada cargo, prueba suficiente para establecer motivos fundados de creer que el imputado cometió el crimen. El imputado puede impugnar cargos/pruebas y presentar prueba. Sala confirma, no confirma o aplaza/pide más investigación.']
];

const part6=[
['62','Lugar del juicio','Salvo decisión en contrario, el juicio se celebra en la sede de la Corte.'],
['63','Presencia del acusado','El acusado estará presente. Si perturba continuamente puede ser retirado de forma excepcional y por el tiempo estrictamente necesario, manteniendo comunicación con su defensor.'],
['64','Funciones y atribuciones de la Sala de Primera Instancia','Debe asegurar juicio justo y expedito con respeto pleno de derechos y protección de víctimas/testigos. Organiza procedimiento, idioma, revelación de información, comparecencia/prueba, confidencialidad, orden en sala y expediente. El juicio es público salvo diligencias cerradas en supuestos excepcionales.'],
['65','Declaración de culpabilidad','La Sala verifica comprensión, voluntariedad tras consulta con defensor y respaldo fáctico suficiente. Si se cumplen requisitos puede condenar; si no, tiene por no formulada la declaración y continúa juicio ordinario. Los acuerdos Fiscal-defensa no vinculan a la Corte.'],
['66','Presunción de inocencia','Toda persona se presume inocente hasta que se pruebe culpabilidad. El Fiscal soporta la carga. Condena solo si la Corte está convencida más allá de toda duda razonable.'],
['67','Derechos del acusado','Audiencia pública, justa e imparcial; información detallada en idioma que comprenda; tiempo/medios de defensa; juicio sin dilación; presencia/defensa; testigos; intérprete/traducción; no autoincriminación; silencio sin inferencia; declarar sin juramento; no inversión de carga; revelación de prueba exculpatoria o atenuante.'],
['68','Protección de víctimas y testigos','Medidas para seguridad, bienestar, dignidad y privacidad considerando edad, género, salud y naturaleza del crimen. Puede haber sesión cerrada o medios especiales. Víctimas pueden presentar opiniones cuando sus intereses personales resulten afectados sin perjudicar derechos del acusado.'],
['69','Práctica de las pruebas','Testigo se compromete a decir verdad; testimonio normalmente en persona, con excepciones. Partes presentan prueba y Corte puede pedirla. Decide pertinencia/admisibilidad. Hechos notorios no requieren prueba. Se excluyen pruebas obtenidas vulnerando Estatuto/derechos humanos si afecta seriamente fiabilidad o integridad del juicio.'],
['70','Delitos contra la administración de justicia','Falso testimonio, prueba falsa, corrupción/intimidación/represalias a testigos, obstrucción o corrupción de funcionarios y soborno. Pena de reclusión hasta 5 años, multa o ambas. Estados deben extender legislación penal interna en los supuestos del artículo.'],
['71','Sanciones por faltas de conducta','La Corte puede imponer sanciones administrativas no privativas de libertad, como expulsión de sala, multa u otras medidas, a quien perturbe audiencias o desobedezca deliberadamente.'],
['72','Protección de información de seguridad nacional','Procedimiento específico para información cuya divulgación afectaría a seguridad nacional. Exige cooperación para buscar alternativas; regula negativa, consultas, posibles remisiones por incumplimiento e inferencias.'],
['73','Información o documentos de terceros','Si un Estado recibió confidencialmente información de un Estado u organización, debe obtener consentimiento del originador antes de divulgar. Si originador es Estado Parte debe consentir o cooperar para resolver; si no Parte y no consiente, se comunica imposibilidad.'],
['74','Requisitos para el fallo','Todos los magistrados de la Sala presentes en todas las fases/deliberaciones, con posibles suplentes. Fallo solo sobre hechos/circunstancias de cargos y prueba presentada/examinada. Se procura unanimidad; si no, mayoría. Deliberaciones secretas, fallo escrito y motivado, con opiniones de mayoría/minoría si procede, lectura pública.'],
['75','Reparación a las víctimas','Principios de reparación: restitución, indemnización y rehabilitación. La Corte puede dictar orden contra condenado y canalizar reparaciones por Fondo Fiduciario. Puede pedir observaciones a condenado, víctimas, interesados y Estados.'],
['76','Fallo condenatorio','Tras condena, Sala fija pena según prueba y conclusiones; puede convocar audiencia adicional y debe hacerlo si lo solicitan Fiscal o acusado en los casos previstos. Pena en audiencia pública y, si es posible, en presencia del acusado.']
];

const part7=[
['77','Penas aplicables','Reclusión por número de años no superior a 30 o reclusión perpetua cuando lo justifiquen extrema gravedad y circunstancias personales. Además puede imponer multa y decomiso de producto, bienes y haberes, respetando terceros de buena fe.'],
['78','Imposición de la pena','Considera gravedad y circunstancias personales. Abona tiempo detenido por orden de la Corte y puede abonar otro tiempo relacionado. Para múltiples crímenes impone penas individuales y una común que no puede ser inferior a la más alta ni superar 30 años o perpetua.'],
['79','Fondo Fiduciario','La Asamblea establece fondo en beneficio de víctimas y familias. La Corte puede transferir al Fondo sumas/bienes recibidos por multa/decomiso. Administración según criterios de la Asamblea.'],
['80','Estatuto y legislación nacional','Nada de esta Parte perjudica la aplicación por Estados de penas de su Derecho nacional ni las leyes de Estados que no contemplen las penas del Estatuto.']
];

const part8=[
['81','Apelación del fallo o la pena','Fiscal puede apelar por vicio de procedimiento, error de hecho o error de Derecho. Condenado —o Fiscal en su nombre— además por cualquier otro motivo que afecte justicia o regularidad. Fiscal o condenado pueden apelar pena por desproporción. Regula mantenimiento de custodia y efecto de absolución.'],
['82','Apelación de otras decisiones','Cabe apelación de decisiones sobre competencia/admisibilidad, concesión/denegación de libertad, ciertas decisiones de Sala Preliminar y otras que afecten significativamente a conducción justa/expedita o resultado, cuando Sala autoriza recurso inmediato.'],
['83','Procedimiento de apelación','Sala de Apelaciones tiene atribuciones de Sala de Primera Instancia. Puede revocar/modificar fallo o pena, u ordenar nuevo juicio ante otra Sala. Si solo apela condenado, no puede modificar en su perjuicio.'],
['84','Revisión del fallo o la pena','Puede solicitarla condenado o, después de su muerte, determinadas personas, y el Fiscal en su nombre, por nueva prueba decisiva, falsedad de prueba o falta grave/incumplimiento de magistrados. Sala de Apelaciones decide si solicitud es fundada y puede reunir Sala original, nueva Sala o mantener competencia.'],
['85','Indemnización al detenido o condenado','Quien haya sido víctima de arresto o detención ilegal tiene derecho a reparación. En condena firme revocada por hecho nuevo que demuestra error judicial, se indemniza salvo no revelación imputable. En circunstancias excepcionales puede haber indemnización por error judicial grave y manifiesto.']
];

const part9=[
['86','Obligación general de cooperar','Estados Partes deben cooperar plenamente con la Corte en investigación y enjuiciamiento de crímenes de su competencia.'],
['87','Solicitudes de cooperación','Regula vías diplomáticas u otros canales designados, solicitudes por INTERPOL/organización regional en urgencia, forma escrita y confirmación, confidencialidad, consultas, protección de información y consecuencias de incumplimiento: la Corte puede hacer constatación y remitir a Asamblea o Consejo de Seguridad cuando proceda.'],
['88','Procedimientos aplicables en Derecho interno','Los Estados deben asegurar que su Derecho interno dispone de procedimientos aplicables a todas las formas de cooperación de la Parte IX.'],
['89','Entrega de personas a la Corte','La Corte puede transmitir solicitud de detención y entrega a Estado donde se encuentre persona; Estados deben cumplir conforme Estatuto y procedimiento nacional. Regula alegación de ne bis in idem, tránsito y otros extremos.'],
['90','Solicitudes concurrentes','Reglas para resolver concurrencia entre solicitud de entrega de la Corte y extradición de otro Estado, distinguiendo si el Estado requirente es Parte y si Corte determinó admisibilidad, además de otros factores cuando proceda.'],
['91','Contenido de solicitud de detención y entrega','Debe incluir identificación suficiente, copia de orden y documentos necesarios para procedimiento interno; requisitos varían según persona buscada para juicio o ya condenada. Deben evitarse exigencias nacionales más gravosas que para extradición.'],
['92','Detención provisional','En caso urgente la Corte puede pedir detención provisional antes de solicitud formal de entrega. Incluye identificación, resumen de crímenes, declaración sobre orden y futura solicitud. Puede haber libertad si documentación no llega en plazo de Reglas, sin impedir nueva detención/entrega posterior.'],
['93','Otras formas de cooperación','Lista extensa: identificación/localización; prueba, declaraciones e interrogatorio; notificación; facilitar comparecencia; traslado temporal; inspección/exhumación; registros/incautaciones; antecedentes; protección; preservación de pruebas; identificación/rastreo/congelación de bienes; y otras asistencias no prohibidas destinadas a facilitar investigación/enjuiciamiento. Regula también conflictos con principios jurídicos fundamentales y asistencia de la Corte a Estados.'],
['94','Aplazamiento por investigación o enjuiciamiento nacional','Si ejecución inmediata interfiere en investigación/proceso distinto, Estado puede aplazar por tiempo acordado con Corte y no más de lo necesario; antes debe considerar asistencia inmediata condicionada. Fiscal puede pedir preservación de prueba.'],
['95','Aplazamiento por impugnación de admisibilidad','Mientras Corte examina impugnación de arts. 18/19, Estado puede aplazar solicitud salvo que Corte autorice al Fiscal a seguir recogiendo pruebas.'],
['96','Contenido de otras solicitudes de asistencia','Solicitud por escrito, salvo urgencia con constancia y confirmación. Debe indicar propósito, asistencia, identificación/localización, hechos, procedimiento/requisitos, información nacional necesaria y demás datos pertinentes.'],
['97','Consultas con la Corte','Estado debe consultar sin demora si detecta problemas que puedan obstaculizar cumplimiento: información insuficiente, persona no localizada/identidad errónea o conflicto con obligación previa de tratado, entre otros.'],
['98','Renuncia a inmunidad y consentimiento a entrega','La Corte no cursará solicitud que obligue al Estado requerido a incumplir obligaciones internacionales sobre inmunidad de tercer Estado, salvo cooperación previa para renuncia. Igual criterio para acuerdos que exijan consentimiento del Estado que envía.'],
['99','Cumplimiento de solicitudes','Se ejecutan conforme a Derecho interno y, salvo prohibición, de la forma solicitada. Respuestas en idioma/forma original. Fiscal puede ejecutar directamente ciertas solicitudes no coercitivas en territorio estatal bajo condiciones y consultas.'],
['100','Gastos','Gastos ordinarios corresponden al Estado requerido. Corren a cargo de Corte, entre otros, viaje/seguridad de testigos/peritos, traslado de detenidos, traducción/interpretación/transcripción, viajes/dietas de funcionarios de Corte, peritajes solicitados, transporte de entregado y gastos extraordinarios acordados.'],
['101','Principio de especialidad','Persona entregada no será procesada, castigada o detenida por conducta anterior distinta de la que fundamentó entrega, salvo dispensa del Estado que la entregó.'],
['102','Términos empleados','Entrega: de un Estado a la Corte. Extradición: de un Estado a otro Estado conforme a tratado, convención o Derecho interno.']
];

const part10=[
['103','Estados de ejecución','Pena se cumple en Estado designado por Corte de una lista de Estados dispuestos. Puede aceptar con condiciones compatibles. Estado debe avisar circunstancias materiales con al menos 45 días de antelación. Corte considera reparto equitativo, normas sobre reclusos, opinión/nacionalidad del condenado y otras circunstancias. Sin Estado designado, se cumple en establecimiento del Estado anfitrión y gastos corren a cargo de Corte.'],
['104','Cambio del Estado de ejecución','La Corte puede trasladar en cualquier momento al condenado a otro Estado. El condenado puede solicitar traslado.'],
['105','Ejecución de la pena','La pena es obligatoria y los Estados no pueden modificarla. Apelación o revisión compete exclusivamente a la Corte.'],
['106','Supervisión de ejecución y reclusión','Ejecución sujeta a supervisión de la Corte y normas internacionales generalmente aceptadas. Condiciones se rigen por Derecho del Estado y no pueden ser ni más ni menos favorables que para reclusos por delitos similares. Comunicación condenado-Corte es irrestricta y confidencial.'],
['107','Traslado una vez cumplida la pena','No nacional puede ser trasladado al Estado obligado a aceptarlo u otro dispuesto, atendiendo a preferencias, salvo permanencia autorizada. Gastos a cargo de Corte si ningún Estado los sufraga. Puede haber extradición/entrega posterior conforme art. 108.'],
['108','Limitaciones por otros delitos','No enjuiciamiento, sanción o extradición a tercer Estado por conducta anterior a entrega al Estado de ejecución sin aprobación de Corte. Excepción si permanece voluntariamente más de 30 días tras cumplir pena o regresa después de salir.'],
['109','Multas y decomiso','Estados ejecutan multas y decomisos conforme a Derecho interno y respetando terceros de buena fe. Si decomiso específico no es posible, adoptan medidas para cobrar valor. Bienes/producto se transfieren a Corte.'],
['110','Examen de reducción de pena','El Estado no libera antes de cumplimiento. Solo la Corte reduce. Primer examen tras cumplir 2/3 de pena o 25 años si perpetua; no antes. Factores: cooperación temprana/continua, ayuda espontánea en ejecución de decisiones y otros cambios importantes previstos en Reglas.'],
['111','Evasión','Si condenado se evade, Estado de ejecución puede pedir extradición al Estado donde esté o solicitar a Corte que pida entrega. Corte puede enviarlo al Estado anterior u otro que designe.']
];

const part11=[
['112','Asamblea de los Estados Partes','Cada Estado Parte: 1 representante y 1 voto. Observadores: otros signatarios/Acta Final. Funciones: recomendaciones preparatorias, supervisión administrativa, presupuesto, número de magistrados, falta de cooperación y demás. Mesa: Presidente + 2 Vicepresidentes + 18 miembros por 3 años; al menos 1 reunión anual. Asamblea se reúne una vez al año; extraordinaria por Mesa de oficio o petición de 1/3. Fondo: 2/3 de presentes y votantes con quórum de mayoría absoluta; procedimiento: mayoría simple. Mora equivalente o superior a 2 años anteriores completos puede hacer perder voto, salvo circunstancias ajenas.']
];

const part12=[
['113','Reglamento financiero','Cuestiones financieras se rigen por Estatuto y Reglamento Financiero/Reglamentación Financiera Detallada aprobados por Asamblea.'],
['114','Pago de gastos','Gastos de Corte y Asamblea, Mesa y órganos subsidiarios se sufragan con fondos de Corte.'],
['115','Fondos','Presupuesto se sufraga con cuotas de Estados Partes y fondos de ONU sujetos a aprobación de Asamblea General, especialmente para cuestiones remitidas por Consejo de Seguridad.'],
['116','Contribuciones voluntarias','Corte puede recibir/utilizar fondos voluntarios de gobiernos, organizaciones internacionales, particulares, sociedades y otras entidades conforme a criterios de Asamblea.'],
['117','Prorrateo de cuotas','Escala convenida basada en escala ONU para presupuesto ordinario y ajustada conforme a sus principios.'],
['118','Comprobación anual de cuentas','Registros, libros, cuentas y estados financieros anuales son verificados anualmente por auditor independiente.']
];

const part13=[
['119','Solución de controversias','Las relativas a funciones judiciales las resuelve la Corte. Otras entre Estados sobre interpretación/aplicación, si no se resuelven por negociación en 3 meses, pasan a Asamblea, que puede resolver o recomendar medios, incluida remisión a CIJ conforme a su Estatuto.'],
['120','Reservas','No se admiten reservas al Estatuto.'],
['121','Enmiendas','Tras 7 años desde entrada en vigor, Estado Parte puede proponer. Tras al menos 3 meses desde notificación, Asamblea decide si examina por mayoría de presentes/votantes. Sin consenso, aprobación requiere 2/3 de Estados Partes. Regla general: entra en vigor 1 año después de depósito por 7/8. Enmiendas a arts. 5–8: solo para Estados que acepten, 1 año tras su instrumento; la Corte no ejerce competencia por el crimen enmendado respecto de nacionales/territorio de Estado Parte no aceptante.'],
['122','Enmiendas institucionales','Procedimiento especial para disposiciones exclusivamente institucionales enumeradas en el artículo. Si no hay consenso, 2/3 de Estados Partes. Entran en vigor para todos 6 meses después de aprobación.'],
['123','Revisión del Estatuto','Siete años después de entrada en vigor, Secretario General convoca Conferencia de Revisión. Puede examinar lista de crímenes y otras enmiendas. Posteriormente puede convocarse a petición de Estado Parte con aprobación de mayoría de Estados Partes.'],
['124','Disposición de transición','Régimen transitorio histórico que permitía a un Estado, al hacerse Parte, no aceptar durante 7 años la competencia sobre crímenes de guerra del art. 8 cometidos por sus nacionales o en su territorio, mediante declaración.'],
['125','Firma, ratificación, aceptación, aprobación o adhesión','Firma inicial en Roma el 17/07/1998, después en Roma hasta 17/10/1998 y en Nueva York hasta 31/12/2000. Ratificación/aceptación/aprobación y adhesión mediante depósito ante Secretario General ONU.'],
['126','Entrada en vigor','Entrada general: primer día del mes siguiente al 60.º día desde depósito del 60.º instrumento. Para cada Estado posterior, primer día del mes siguiente al 60.º día desde su propio depósito.'],
['127','Denuncia','Notificación escrita al Secretario General. Efecto 1 año después salvo fecha posterior. No libera de obligaciones nacidas mientras era Parte, incluidas financieras, ni impide cooperación/procedimientos ya iniciados.'],
['128','Textos auténticos','Árabe, chino, español, francés, inglés y ruso son igualmente auténticos. Original depositado ante Secretario General, que envía copias certificadas.']
];

function Cards({items}:{items:string[][]}) {
 return <>{items.map(([n,t,d])=><Article key={n} n={n} title={t}><P>{d}</P></Article>)}</>
}

export default function Page(){
 return <div className="temaMaster">
  <div className="temaMasterTop"><Link href="/app/temario/tema-1/1-10" className="backToLibrary"><ArrowLeft size={14}/> 1.10 · Carta UE</Link></div>

  <section className="temaHero compact">
   <div><div className="eyebrow">TEMA 1 · BLOQUE 1.11</div><h1>Estatuto de Roma de la Corte Penal Internacional</h1><p>Estudio artículo por artículo de sus 13 Partes: establecimiento, competencia, crímenes, principios penales, organización, proceso, penas, cooperación, ejecución y cláusulas finales.</p><div className="temaMeta"><span><BookOpenCheck size={14}/> 13 Partes · arts. 1–128 + 8 bis · 15 bis · 15 ter</span><span><ShieldCheck size={14}/> Fuente normativa oficial</span></div></div>
   <div className="temaProgressCard"><span>BLOQUE ACTUAL</span><strong>1.11</strong><small>de 13 bloques del Tema 1</small></div>
  </section>

  <div className="temaReaderLayout">
   <aside className="readerNav">
    <div className="readerNavTitle"><span>Bloque actual</span><strong>1.11 · Estatuto de Roma</strong></div>
    <nav><a href="#mapa" className="active">Mapa</a><a href="#p1">Parte I</a><a href="#p2">Parte II</a><a href="#p3">Parte III</a><a href="#p4">Parte IV</a><a href="#p5">Partes V–VIII</a><a href="#p9">Partes IX–X</a><a href="#p11">Partes XI–XII</a><a href="#p13">Parte XIII</a><a href="#repaso">Repaso</a></nav>
    <div className="readerNavFoot"><span>Bloque 1.11</span><b>Estudio integral</b></div>
   </aside>

   <article className="readerPaper">
    <header className="readerHeader"><div className="eyebrow">BLOQUE 1.11</div><h1>Estatuto de Roma</h1><p>El objetivo es que ningún artículo quede “escondido” dentro de un resumen genérico. Los artículos especialmente densos se desarrollan además con sus listas y cifras más preguntables.</p><div className="readerActions"><Link href="/app/tests"><ListChecks size={14}/> Ir a tests</Link></div></header>

    <section className="readerSection" id="mapa">
      <div className="readerSectionTitle"><span>00</span><div><small>MAPA</small><h2>13 Partes</h2></div></div>
      <div className="studyBand"><div><span>I–II</span><strong>1–21</strong><p>Institución, competencia y admisibilidad.</p></div><div><span>III–IV</span><strong>22–52</strong><p>Principios y organización.</p></div><div><span>V–VIII</span><strong>53–85</strong><p>Investigación, juicio, penas y recursos.</p></div><div><span>IX–XIII</span><strong>86–128</strong><p>Cooperación, ejecución, Asamblea, financiación y final.</p></div></div>
      <Exam>Los cuatro crímenes del art. 5: <b>genocidio · lesa humanidad · guerra · agresión</b>.</Exam>
    </section>

    <section className="readerSection" id="p1"><div className="readerSectionTitle"><span>01</span><div><small>PARTE I · ARTS. 1–4</small><h2>Establecimiento de la Corte</h2></div></div><Cards items={part1}/></section>

    <section className="readerSection" id="p2">
      <div className="readerSectionTitle"><span>02</span><div><small>PARTE II · ARTS. 5–21</small><h2>Competencia, admisibilidad y Derecho aplicable</h2></div></div>

      <Article n="5" title="Crímenes de competencia"><P>La competencia se limita a los crímenes más graves de trascendencia para la comunidad internacional: <mark className="actor">genocidio, lesa humanidad, guerra y agresión</mark>.</P></Article>

      <Article n="6" title="Genocidio">
        <P>Requiere intención específica de destruir total o parcialmente a un grupo <mark className="term">nacional, étnico, racial o religioso</mark> como tal.</P>
        <P><b>a.</b> Matanza de miembros del grupo.</P><P><b>b.</b> Lesión grave a integridad física o mental.</P><P><b>c.</b> Sometimiento intencional a condiciones de existencia dirigidas a destrucción física total o parcial.</P><P><b>d.</b> Medidas para impedir nacimientos.</P><P><b>e.</b> Traslado forzoso de niños del grupo a otro grupo.</P>
      </Article>

      <Article n="7" title="Crímenes de lesa humanidad">
        <P>Exigen que los actos formen parte de un <mark className="term">ataque generalizado o sistemático contra una población civil</mark> y que el autor conozca dicho ataque.</P>
        <P>Lista: asesinato; exterminio; esclavitud; deportación o traslado forzoso; encarcelación u otra privación grave contraria al Derecho internacional; tortura; violación, esclavitud sexual, prostitución forzada, embarazo forzado, esterilización forzada u otra violencia sexual comparable; persecución; desaparición forzada; apartheid; y otros actos inhumanos de gravedad similar.</P>
        <P>El apartado 2 define expresamente ataque contra población civil, exterminio, esclavitud, deportación/traslado, tortura, embarazo forzado, persecución, apartheid y desaparición forzada.</P>
        <P><b>Género.</b> El apartado 3 contiene una definición específica a efectos del Estatuto.</P>
      </Article>

      <Article n="8" title="Crímenes de guerra">
        <P><b>1.</b> La Corte tiene competencia especialmente cuando los crímenes formen parte de un <mark className="term">plan o política</mark> o de una comisión a gran escala.</P>
        <P><b>2.a.</b> Infracciones graves de los Convenios de Ginebra: homicidio intencional; tortura/tratos inhumanos; grandes sufrimientos; destrucción/apropiación no justificadas; forzar a servir al enemigo; privación de juicio legítimo; deportación/traslado/confinamiento ilegales; toma de rehenes.</P>
        <P><b>2.b.</b> Otras violaciones graves en conflicto internacional: ataques contra civiles/bienes civiles; misiones ONU protegidas; ataques desproporcionados; ciudades no defendidas; combatiente rendido; uso indebido de banderas/emblemas; traslado de población ocupante; ataques a edificios protegidos; experimentos; traición; no dar cuartel; destrucción injustificada; abolición de derechos del enemigo; forzar a combatir contra su país; saqueo; determinadas armas; atentados a dignidad; violencia sexual; escudos humanos; ataques sanitarios; hambre de civiles; reclutamiento/uso de menores de <mark className="number">15 años</mark>.</P>
        <P><b>2.c.</b> En conflicto no internacional: violaciones graves del artículo 3 común —violencia contra vida/integridad, ultrajes a dignidad, rehenes y condenas/ejecuciones sin tribunal regularmente constituido y garantías indispensables—.</P>
        <P><b>2.d.</b> El apartado c no se aplica a tensiones internas, disturbios, motines o actos aislados/esporádicos.</P>
        <P><b>2.e.</b> Otras violaciones graves en conflicto no internacional: ataques contra civiles, sanidad, misiones ONU, bienes protegidos; saqueo; violencia sexual; reclutamiento/uso de menores de 15; desplazamiento ilícito; traición; no dar cuartel; mutilaciones/experimentos; destrucción injustificada y armas enumeradas en el texto vigente aplicable.</P>
        <P><b>2.f.</b> El apartado e exige conflicto armado prolongado entre autoridades y grupos armados organizados o entre tales grupos y excluye tensiones/disturbios internos.</P>
      </Article>

      <Article n="8 bis" title="Crimen de agresión">
        <P>La persona debe estar en condiciones de <mark className="actor">controlar o dirigir efectivamente</mark> la acción política o militar de un Estado.</P>
        <P>Consiste en planificar, preparar, iniciar o realizar un acto de agresión que, por sus características, gravedad y escala, constituya <mark className="trap">violación manifiesta</mark> de la Carta ONU.</P>
        <P>El artículo define acto de agresión y enumera supuestos: invasión/ataque/ocupación/anexión; bombardeo/armas; bloqueo; ataque a fuerzas; uso contrario a acuerdo de fuerzas desplegadas; permitir uso del territorio para agresión; y envío o participación sustancial en bandas, grupos irregulares o mercenarios con fuerza armada equiparable.</P>
      </Article>

      <Cards items={part2.slice(0,6)}/>

      <Article n="15" title="Fiscal: investigación de oficio">
        <P><b>1–2.</b> El Fiscal puede iniciar de oficio a partir de información y debe analizar su seriedad; puede pedir más información y recibir testimonios.</P>
        <P><b>3.</b> Si existe fundamento suficiente pide autorización a Sala de Cuestiones Preliminares, con documentación. Las víctimas pueden formular observaciones.</P>
        <P><b>4.</b> La Sala autoriza si hay fundamento suficiente y el asunto parece dentro de competencia, sin prejuzgar decisiones posteriores.</P>
        <P><b>5.</b> Una negativa no impide nueva solicitud basada en nuevos hechos o pruebas.</P>
        <P><b>6.</b> Si no existe fundamento suficiente, Fiscal informa a quienes aportaron información; puede reexaminar ante hechos/pruebas nuevos.</P>
      </Article>

      <Article n="15 bis" title="Agresión: remisión de Estado o investigación de oficio">
        <P>La competencia se somete a condiciones especiales. Entre ellas: un año tras ratificación/aceptación por 30 Estados y decisión de activación requerida por el Estatuto.</P>
        <P>Un Estado Parte puede haber declarado que no acepta esa competencia; respecto de Estado no Parte la Corte no la ejerce por agresión cometida por sus nacionales o en su territorio.</P>
        <P>Fiscal debe comprobar si Consejo de Seguridad determinó un acto de agresión. Si no lo hace en <mark className="number">6 meses</mark> desde notificación, puede avanzar solo con autorización de la Sección de Cuestiones Preliminares y si Consejo no suspendió conforme art. 16.</P>
      </Article>

      <Article n="15 ter" title="Agresión: remisión del Consejo de Seguridad">
        <P>Regula el ejercicio de competencia cuando la situación es remitida por el Consejo de Seguridad conforme al art. 13.b, con las condiciones temporales y de activación específicas del régimen de agresión.</P>
        <P>La determinación de otro órgano sobre existencia de agresión no prejuzga las conclusiones propias de la Corte.</P>
      </Article>

      <Cards items={part2.slice(6)}/>
      <NoConfundas><b>Complementariedad</b> no significa que la CPI sea una instancia de apelación de los tribunales nacionales. Los arts. 17–20 fijan cuándo un asunto puede ser admisible pese a actuaciones nacionales.</NoConfundas>
    </section>

    <section className="readerSection" id="p3"><div className="readerSectionTitle"><span>03</span><div><small>PARTE III · ARTS. 22–33</small><h2>Principios generales de Derecho penal</h2></div></div><Cards items={part3}/><Trap>Art. 26: la Corte <b>no es competente respecto de quien fuera menor de 18 años</b> en el momento del crimen.</Trap></section>

    <section className="readerSection" id="p4">
      <div className="readerSectionTitle"><span>04</span><div><small>PARTE IV · ARTS. 34–52</small><h2>Composición y administración</h2></div></div>
      <Cards items={part4.slice(0,2)}/>
      <Article n="36" title="Magistrados: número, requisitos, candidaturas y elección">
        <P><b>1.</b> Regla general: <mark className="number">18 magistrados</mark>.</P>
        <P><b>2.</b> La Presidencia puede proponer aumento. La Asamblea decide por <mark className="number">2/3 de los Estados Partes</mark>. También puede reducir posteriormente, nunca por debajo de 18.</P>
        <P><b>3.</b> Alta consideración moral, imparcialidad, integridad y cualificación para altas funciones judiciales. Dos perfiles: experiencia penal/procesal o Derecho internacional relevante. Deben dominar al menos un idioma de trabajo.</P>
        <P><b>4–5.</b> Estados Partes proponen candidatos. Se forman Lista A y Lista B según perfil. En la primera elección al menos 9 debían proceder de A y 5 de B.</P>
        <P><b>6.</b> Votación secreta. Se eligen 18 candidatos con mayor número de votos y mayoría de <mark className="number">2/3 de Estados Partes presentes y votantes</mark>.</P>
        <P><b>7.</b> No puede haber dos magistrados nacionales del mismo Estado.</P>
        <P><b>8.</b> Debe atenderse a principales sistemas jurídicos, distribución geográfica equitativa, equilibrio mujeres/hombres y especialistas en materias como violencia contra mujeres y niños.</P>
        <P><b>9.</b> Mandato ordinario de <mark className="number">9 años</mark> y, como regla, no reelegible. En la primera elección hubo mandatos de 3, 6 y 9 años por sorteo; quien obtuvo 3 podía ser reelegido por mandato completo.</P>
        <P><b>10.</b> Quien esté asignado a una Sala puede permanecer para terminar juicio o apelación iniciado.</P>
      </Article>
      <Cards items={part4.slice(2)}/>
      <Exam>Organización muy preguntable: <b>18 magistrados · 9 años · Presidencia 3 años · Secretario 5 años · Fiscal 9 años</b>.</Exam>
    </section>

    <section className="readerSection" id="p5">
      <div className="readerSectionTitle"><span>05</span><div><small>PARTES V–VIII · ARTS. 53–85</small><h2>Investigación, juicio, penas y recursos</h2></div></div>
      <Cards items={part5}/>
      <Cards items={part6}/>
      <Cards items={part7}/>
      <Cards items={part8}/>
      <Exam>Art. 77: reclusión hasta <b>30 años</b> o perpetua si extrema gravedad y circunstancias personales. Art. 110: primera revisión de reducción tras <b>2/3</b> de pena o <b>25 años</b> en perpetua.</Exam>
    </section>

    <section className="readerSection" id="p9">
      <div className="readerSectionTitle"><span>06</span><div><small>PARTES IX–X · ARTS. 86–111</small><h2>Cooperación y ejecución</h2></div></div>
      <Cards items={part9}/>
      <Cards items={part10}/>
      <NoConfundas><b>Entrega</b> = un Estado pone una persona a disposición de la CPI. <b>Extradición</b> = un Estado entrega una persona a otro Estado. Art. 102.</NoConfundas>
    </section>

    <section className="readerSection" id="p11">
      <div className="readerSectionTitle"><span>07</span><div><small>PARTES XI–XII · ARTS. 112–118</small><h2>Asamblea y financiación</h2></div></div>
      <Cards items={part11}/>
      <Cards items={part12}/>
    </section>

    <section className="readerSection" id="p13">
      <div className="readerSectionTitle"><span>08</span><div><small>PARTE XIII · ARTS. 119–128</small><h2>Cláusulas finales</h2></div></div>
      <Cards items={part13}/>
      <Trap>Art. 120: <b>no se admiten reservas</b>. Art. 121 no debe reducirse a “2/3”: distingue adopción de enmienda, regla general de entrada con <b>7/8</b> y régimen especial de los arts. 5–8.</Trap>
    </section>

    <section className="examVocabulary" id="repaso">
      <div className="eyebrow">VOCABULARIO QUE PUEDE CAER</div><h2>Literalidad sensible</h2>
      <div className="vocabGrid"><div><strong>complementario</strong><span>Art. 1.</span></div><div><strong>ataque generalizado o sistemático</strong><span>Art. 7.</span></div><div><strong>violación manifiesta</strong><span>Art. 8 bis.</span></div><div><strong>de oficio</strong><span>Art. 15 · iniciativa del Fiscal.</span></div><div><strong>sin analogía</strong><span>Art. 22.</span></div><div><strong>especialidad</strong><span>Art. 101.</span></div></div>
    </section>

    <section className="examMatrix">
      <div className="eyebrow">MATRIZ DE NÚMEROS</div><h2>Cifras esenciales</h2>
      <div className="examMatrixGrid"><div><span>Crímenes</span><b>4</b></div><div><span>Magistrados</span><b>18</b></div><div><span>Mandato magistrado</span><b>9 años</b></div><div><span>Presidencia</span><b>3 años</b></div><div><span>Secretario</span><b>5 años</b></div><div><span>Fiscal</span><b>9 años</b></div><div><span>Suspensión CS</span><b>12 meses</b></div><div><span>Prisión</span><b>30 años / perpetua</b></div><div><span>Revisión perpetua</span><b>25 años</b></div><div><span>Mesa Asamblea</span><b>1 + 2 + 18</b></div><div><span>Enmienda general</span><b>7/8</b></div><div><span>Entrada vigor</span><b>60.º + 60 días</b></div></div>
    </section>

    <section className="readerSummary"><div className="eyebrow">CIERRE DEL BLOQUE 1.11</div><h2>Qué debe quedar fijado</h2><div className="summaryGrid"><div><span>Partes</span><strong>13</strong></div><div><span>Competencia</span><strong>4 crímenes</strong></div><div><span>Principio</span><strong>complementariedad</strong></div><div><span>Magistrados</span><strong>18 · 9 años</strong></div><div><span>Cooperación</span><strong>Parte IX</strong></div><div><span>Reservas</span><strong>no</strong></div></div></section>

    <div className="readerNext split"><Link href="/app/temario/tema-1/1-10"><ArrowLeft size={16}/> 1.10 · Carta UE</Link><div><span className="eyebrow">SIGUIENTE BLOQUE</span><h3>1.12 · LO 18/2003</h3></div><Link href="/app/temario/tema-1/1-12">Continuar <ArrowRight size={16}/></Link></div>
   </article>
  </div>
 </div>
}