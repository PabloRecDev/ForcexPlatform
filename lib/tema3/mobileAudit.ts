import type {FxArticle,FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';

type ArticlePatch=Partial<FxArticle>;

const articlePatches:Record<string,ArticlePatch>={
 'lprl-art-3':{
  paragraphs:[
   'La Ley 31/1995 y sus normas de desarrollo se aplican tanto a las relaciones laborales reguladas por el Estatuto de los Trabajadores como a las relaciones de carácter administrativo o estatutario del personal al servicio de las Administraciones públicas, con las peculiaridades previstas en la propia Ley o en sus normas de desarrollo.',
   'Su aplicación se entiende sin perjuicio de las obligaciones específicas de fabricantes, importadores y suministradores, de los derechos y obligaciones que puedan derivarse para los trabajadores autónomos y de su aplicación a las sociedades cooperativas en las que existan socios cuya actividad consista en la prestación de trabajo personal, con las peculiaridades de su normativa específica.',
   'A efectos de la Ley, las referencias a trabajadores y empresarios comprenden también, en los términos del artículo 3.1, al personal administrativo o estatutario y a la Administración pública correspondiente, así como a los socios trabajadores y a las sociedades cooperativas cuando proceda.',
   'La Ley no será de aplicación en aquellas actividades cuyas particularidades lo impidan en el ámbito de determinadas funciones públicas: policía, seguridad y resguardo aduanero; servicios operativos de protección civil y peritaje forense en casos de grave riesgo, catástrofe o calamidad pública; y Fuerzas Armadas y actividades militares de la Guardia Civil. No obstante, inspirará la normativa específica que se dicte para proteger a ese personal.',
   'En los centros y establecimientos militares se aplica con las particularidades previstas en su normativa específica. En los establecimientos penitenciarios se adaptarán a la Ley las actividades cuyas características justifiquen una regulación especial. El apartado 4 del artículo 3 está suprimido.'
  ]
 },
 'lprl-art-4':{
  points:[
   '1.º Prevención: conjunto de actividades o medidas adoptadas o previstas en todas las fases de actividad de la empresa con el fin de evitar o disminuir los riesgos derivados del trabajo.',
   '2.º Riesgo laboral: posibilidad de que un trabajador sufra un determinado daño derivado del trabajo. Para calificar un riesgo desde el punto de vista de su gravedad se valorarán conjuntamente la probabilidad de que se produzca el daño y la severidad del mismo.',
   '3.º Daños derivados del trabajo: enfermedades, patologías o lesiones sufridas con motivo u ocasión del trabajo.',
   '4.º Riesgo laboral grave e inminente: aquel que resulte probable racionalmente que se materialice en un futuro inmediato y pueda suponer un daño grave para la salud. En exposición a agentes susceptibles de causar daños graves, el daño puede manifestarse después.',
   '5.º Potencialmente peligroso: procesos, actividades, operaciones, equipos o productos que, en ausencia de medidas preventivas específicas, originen riesgos para la seguridad y la salud.',
   '6.º Equipo de trabajo: cualquier máquina, aparato, instrumento o instalación utilizada en el trabajo.',
   '7.º Condición de trabajo: cualquier característica del trabajo que pueda tener una influencia significativa en la generación de riesgos; comprende características de locales/equipos/productos, agentes físicos-químicos-biológicos y sus niveles, procedimientos de utilización y características de organización y ordenación del trabajo.',
   '8.º EPI: cualquier equipo destinado a ser llevado o sujetado por el trabajador para que le proteja de uno o varios riesgos que puedan amenazar su seguridad o salud, así como cualquier complemento o accesorio destinado a tal fin.'
  ]
 },
 'lprl-art-13':{
  paragraphs:[
   'La Comisión Nacional de Seguridad y Salud en el Trabajo es el órgano colegiado asesor de las Administraciones públicas en la formulación de las políticas de prevención y el órgano de participación institucional en materia de seguridad y salud en el trabajo.',
   'La integran un representante de cada Comunidad Autónoma, igual número de miembros de la Administración General del Estado y, paritariamente con todos los anteriores, representantes de las organizaciones empresariales y sindicales más representativas.',
   'Conoce las actuaciones de promoción, asesoramiento, vigilancia y control y puede informar y formular propuestas sobre criterios y programas generales, proyectos de disposiciones generales y coordinación entre Administraciones. Los acuerdos se adoptan por mayoría: cada representante de las Administraciones públicas tiene un voto y los representantes de las organizaciones empresariales y sindicales tienen dos votos cada uno.',
   'La Comisión cuenta con un Presidente y cuatro Vicepresidentes, uno por cada grupo. La Secretaría, como órgano de apoyo técnico y administrativo, recae en la Dirección del Instituto que hoy se denomina INSST. Funciona en Pleno, Comisión Permanente o Grupos de Trabajo.'
  ],
  note:'El texto consolidado de la Ley conserva denominaciones orgánicas históricas en los apartados 5 y 6. Para examen literal conviene reconocerlas, pero la denominación actual del organismo técnico es INSST.'
 },
 'lprl-art-16':{
  paragraphs:[
   'La prevención se integra en el sistema general de gestión de la empresa y en todos los niveles jerárquicos mediante la implantación y aplicación de un Plan de Prevención. El plan incluye estructura organizativa, responsabilidades, funciones, prácticas, procedimientos, procesos y recursos.',
   'Los instrumentos esenciales para la gestión y aplicación del Plan son la evaluación de riesgos y la planificación de la actividad preventiva. Si la evaluación pone de manifiesto riesgos, la planificación debe incluir para cada actividad preventiva el plazo, los responsables y los recursos humanos y materiales necesarios, y el empresario debe comprobar su ejecución efectiva mediante seguimiento continuo.',
   'Las empresas pueden realizar de forma simplificada el Plan, la evaluación y la planificación cuando lo permitan el número de trabajadores y la naturaleza y peligrosidad de la actividad, siempre que no se reduzca el nivel de protección y en los términos reglamentarios.',
   'Cuando se produzca un daño para la salud o aparezcan indicios, con ocasión de la vigilancia de la salud, de que las medidas preventivas son insuficientes, el empresario deberá investigar para detectar las causas.'
  ]
 },
 'lprl-art-18':{
  paragraphs:[
   'El empresario debe garantizar información sobre los riesgos para la seguridad y salud, tanto generales como específicos del puesto o función, sobre las medidas y actividades de protección y prevención y sobre las medidas de emergencia del artículo 20.',
   'Cuando existan representantes, la información general se facilitará a través de ellos, sin perjuicio de informar directamente a cada trabajador de los riesgos específicos de su puesto y de las medidas aplicables.',
   'El empresario debe consultar a los trabajadores y permitir su participación en todas las cuestiones que afecten a la seguridad y salud. Los trabajadores tienen derecho a formular propuestas al empresario y a los órganos de participación y representación para mejorar los niveles de protección.'
  ]
 },
 'lprl-art-21':{
  paragraphs:[
   'Ante un riesgo grave e inminente, el empresario debe informar lo antes posible a todos los trabajadores afectados y adoptar las medidas e instrucciones necesarias para que puedan interrumpir su actividad y, si fuera necesario, abandonar de inmediato el lugar de trabajo. Salvo excepción debidamente justificada por razones de seguridad y determinada reglamentariamente, no puede exigirse la reanudación mientras persista el peligro.',
   'El empresario debe disponer además lo necesario para que el trabajador que no pueda ponerse en contacto con su superior jerárquico pueda adoptar, atendiendo a sus conocimientos y medios disponibles, las medidas necesarias para evitar las consecuencias de un peligro grave e inminente para sí, otros trabajadores o terceros.',
   'El trabajador tiene derecho a interrumpir su actividad y abandonar el lugar de trabajo cuando considere que entraña un riesgo grave e inminente para su vida o salud.',
   'Si el empresario no adopta o no permite las medidas necesarias, los representantes legales de los trabajadores pueden acordar, por mayoría de sus miembros, la paralización de la actividad de los trabajadores afectados. El acuerdo se comunica inmediatamente a la empresa y a la autoridad laboral, que debe anularlo o ratificarlo en 24 horas. Si no puede reunirse con la urgencia requerida el órgano de representación, el acuerdo puede adoptarse por decisión mayoritaria de los Delegados de Prevención.',
   'Los trabajadores o sus representantes no pueden sufrir perjuicio por estas medidas salvo que hayan obrado de mala fe o cometido negligencia grave.'
  ],
  keys:[{kind:'number',text:'24 horas'},{kind:'trap',text:'mayoría de representantes / mayoría de Delegados si hay urgencia'}]
 },
 'lprl-art-24':{
  paragraphs:[
   'Cuando trabajadores de dos o más empresas desarrollen actividades en un mismo centro de trabajo, las empresas deben cooperar en la aplicación de la normativa preventiva y establecer los medios de coordinación necesarios, incluida la información a sus respectivos trabajadores.',
   'El empresario titular del centro debe proporcionar a los demás empresarios información e instrucciones adecuadas sobre los riesgos existentes, las medidas de protección y prevención y las medidas de emergencia, para su traslado a sus trabajadores.',
   'Las empresas que contraten o subcontraten obras o servicios de su propia actividad que se desarrollen en sus propios centros deben vigilar el cumplimiento preventivo de contratistas y subcontratistas. Determinadas obligaciones de información del artículo 41 también se aplican cuando los trabajadores de la contratista operen fuera del centro de la principal con maquinaria, equipos, productos, materias primas o útiles proporcionados por ésta.',
   'Los deberes de cooperación e información/instrucción se aplican también a los trabajadores autónomos que desarrollen actividades en esos centros. Las obligaciones del artículo 24 deben desarrollarse reglamentariamente.'
  ]
 },
 'lprl-art-26':{
  paragraphs:[
   'La evaluación debe determinar la naturaleza, el grado y la duración de la exposición de trabajadoras embarazadas o de parto reciente a agentes, procedimientos o condiciones que puedan influir negativamente en su salud o la del feto. Si existe riesgo o posible repercusión sobre embarazo o lactancia, se adaptarán las condiciones o el tiempo de trabajo, incluida cuando sea necesario la no realización de trabajo nocturno o a turnos.',
   'Si la adaptación no es posible o resulta insuficiente y existe la certificación prevista legalmente, la trabajadora deberá desempeñar un puesto o función diferente y compatible. El empresario, previa consulta con los representantes, debe determinar la relación de puestos exentos de riesgo.',
   'Si no existe puesto o función compatible, la trabajadora puede ser destinada a un puesto no correspondiente a su grupo o categoría equivalente, conservando el conjunto de retribuciones de su puesto de origen. Si el cambio tampoco resulta técnica u objetivamente posible o no puede razonablemente exigirse por motivos justificados, puede declararse la suspensión del contrato por riesgo durante el embarazo.',
   'Las reglas protectoras se extienden a la lactancia natural en los supuestos previstos, incluida la posible suspensión por riesgo durante la lactancia natural de hijos menores de nueve meses. Las trabajadoras embarazadas tienen derecho a ausentarse, con remuneración, para exámenes prenatales y técnicas de preparación al parto, con previo aviso y justificación.'
  ],
  keys:[{kind:'number',text:'menores de nueve meses'},{kind:'term',text:'naturaleza · grado · duración'}]
 },
 'lprl-art-28':{
  paragraphs:[
   'Los trabajadores temporales, de duración determinada y los contratados por empresas de trabajo temporal deben disfrutar del mismo nivel de protección que los restantes trabajadores de la empresa en la que prestan servicios; la modalidad o duración de la relación no justifica una diferencia de trato preventiva.',
   'Antes de iniciar su actividad deben recibir información sobre riesgos, cualificaciones o aptitudes necesarias, controles médicos especiales, riesgos específicos y medidas preventivas, y una formación suficiente y adecuada. También tienen derecho a vigilancia periódica de la salud en los términos del artículo 22.',
   'El empresario debe informar a los trabajadores designados para prevención o al servicio de prevención de la incorporación de estos trabajadores.',
   'En las ETT, la empresa usuaria responde de las condiciones de ejecución del trabajo y de las obligaciones de información previstas en los apartados 2 y 4. La ETT responde de las obligaciones de formación y vigilancia de la salud. La empresa usuaria debe informar a la ETT sobre las características del puesto y cualificaciones requeridas y también informar a sus representantes de los trabajadores de la adscripción de trabajadores puestos a disposición.'
  ]
 },
 'rd67-art-5':{
  paragraphs:[
   'Con carácter general, los Delegados de Prevención son designados por los representantes del personal y entre miembros de los órganos unitarios. Si no se completa el número legal, los restantes pueden ser elegidos por las centrales sindicales entre delegados sindicales del ámbito, proporcionalmente a su representatividad, previa negociación y comunicación a la Dirección General de la Función Pública. Puede acordarse otro sistema de designación conforme a la Ley.',
   'El número total se ajusta estrictamente a la escala del artículo 35.2 de la Ley 31/1995 y después se distribuye proporcionalmente entre personal funcionario/estatutario y personal laboral. La Administración acredita individualmente a los Delegados.',
   'El crédito horario es el que corresponda por la condición representativa previa: no existen créditos añadidos por la condición específica de Delegado de Prevención. Son tiempo de trabajo efectivo, sin imputación al crédito, las reuniones del Comité de Seguridad y Salud, otras convocatorias preventivas de la Administración y las visitas legalmente previstas.',
   'También es tiempo de trabajo efectivo, sin imputación al crédito horario, el dedicado a actuaciones derivadas de protocolos de acoso cuando estén previstas en dichos protocolos y se den las condiciones establecidas en el artículo 5.6. La formación preventiva necesaria también se considera tiempo de trabajo efectivo.'
  ],
  keys:[{kind:'trap',text:'sin crédito horario adicional específico'},{kind:'term',text:'protocolos de acoso = tiempo de trabajo efectivo en los supuestos legales'}]
 },
 'rd67-art-6':{
  paragraphs:[
   'El Comité de Seguridad y Salud es el órgano paritario y colegiado de participación destinado a la consulta regular y periódica de las actuaciones preventivas. Lo forman los Delegados de Prevención y representantes de la Administración en número no superior al de aquellos. La Administración debe facilitar a sus representantes formación preventiva específica adecuada a sus funciones.',
   'Con carácter general se constituye un único Comité en cada centro del Anexo I que cuente con 50 o más empleados públicos.',
   'También pueden constituirse Comités en otros ámbitos cuando la actividad y el tipo y frecuencia de los riesgos lo aconsejen. Entre los criterios legales figuran: determinados organismos o entidades con actividad claramente diferenciada y una plantilla mínima de 2.000 empleados públicos en el total de dependencias de la provincia donde radiquen sus servicios centrales; o un Comité único por ámbito territorial cuando al menos una dependencia realice actividades del Anexo I del Reglamento de los Servicios de Prevención que afecten a un mínimo de 50 empleados públicos.',
   'La constitución de esos Comités especiales debe ser expresamente autorizada por la Dirección General de la Función Pública, previa consulta a la Comisión Técnica de Prevención de Riesgos Laborales.',
   'Pueden participar con voz pero sin voto determinados delegados sindicales, asesores, responsables técnicos, personas especialmente cualificadas y técnicos externos en los términos del artículo. El Comité se reúne trimestralmente y siempre que lo solicite alguna de las representaciones, y adopta sus propias normas de funcionamiento. Puede acordarse un Comité Intercentros cuando existan varios centros dotados de Comité.'
  ],
  keys:[{kind:'number',text:'50 o más'},{kind:'number',text:'2.000 empleados públicos'},{kind:'number',text:'50 afectados por actividad Anexo I'},{kind:'number',text:'trimestral'}]
 },
 'rd67-art-7':{
  paragraphs:[
   'La organización preventiva puede hacerse mediante servicio propio, uno o varios empleados públicos designados, servicio ajeno o combinación de modalidades, potenciando los recursos propios. Con carácter general se da prioridad a los servicios propios y se contratan temporalmente las actividades difíciles de asumir por su complejidad técnica.',
   'Debe crearse servicio propio en servicios centrales con más de 500 empleados públicos, o con entre 250 y 500 cuando desarrollen actividades del Anexo I del RD 39/1997. En el ámbito provincial rigen umbrales equivalentes para servicios no integrados o delegaciones de organismos; también puede existir servicio propio para más de una provincia cuando se cumplan los umbrales conjuntos y se emita el informe previsto. Asimismo puede exigirse por peligrosidad, frecuencia/gravedad de siniestralidad o volumen de efectivos.',
   'El servicio propio debe contar como mínimo con dos especialidades o disciplinas preventivas. Los servicios mancomunados pueden constituirse entre Departamentos u Organismos que actúen simultáneamente en un mismo edificio o área geográfica limitada si se garantiza su operatividad y eficacia; deben contar al menos con tres especialidades o disciplinas y se fomentan especialmente en servicios periféricos.',
   'Cuando se designen empleados públicos deben concretarse ámbito de actuación, funciones, dedicación, medios y adscripción/coordinación. Pueden ser funcionarios o personal laboral. El recurso a servicios ajenos exige la consulta previa y la comunicación posterior previstas legalmente.'
  ]
 },
 'rd67-da-3':{
  paragraphs:[
   'Las modificaciones de las relaciones de puestos de trabajo y los gastos derivados de las medidas del Real Decreto se realizan con cargo al presupuesto de cada Departamento u organismo; las adaptaciones de RPT no pueden generar incremento de gastos de personal.',
   'La contratación de la vigilancia de la salud con servicios de prevención ajenos o entidades especializadas, cuando sea necesaria en los supuestos previstos, se realizará de forma centralizada, ajustándose a la normativa de contratación del sector público y a los criterios establecidos por el Ministerio competente.'
  ],
  keys:[{kind:'trap',text:'contratación de vigilancia de la salud: de forma centralizada'}]
 },
 'rd179-art-6':{
  paragraphs:[
   'La Dirección General de la Guardia Civil garantiza una vigilancia adecuada de la salud de su personal en función de los riesgos profesionales, respetando la dignidad, la confidencialidad y la prohibición de utilizar los datos con fines discriminatorios o en perjuicio de la persona afectada.',
   'La vigilancia tiene carácter periódico. Oídas las asociaciones profesionales representativas y de acuerdo con el cauce legal de participación, se determinará su obligatoriedad en los supuestos en que los reconocimientos médicos y psicológicos sean necesarios para verificar si el estado de salud puede constituir un peligro para la propia persona o para las demás personas relacionadas con la función que desempeña.',
   'Los reconocimientos los realiza la Sanidad de la Guardia Civil o, mediante contratación, un servicio de prevención ajeno. Los resultados se comunican por medios electrónicos a cada interesado. La información médica personal se limita al personal médico y a las autoridades que lleven a cabo la vigilancia de la salud y no puede facilitarse a otras personas sin consentimiento expreso.',
   'Quienes ostenten el mando de unidad nivel Comandancia o similar y sus órganos de prevención serán informados únicamente de las conclusiones relativas a la aptitud para el puesto o a la necesidad de introducir o mejorar medidas de protección y prevención, para poder ejercer correctamente sus funciones preventivas.'
  ]
 },
 'rd179-art-16':{
  paragraphs:[
   'Si la Inspección de Personal y Servicios de Seguridad de la Secretaría de Estado de Seguridad aprecia incumplimientos o irregularidades en materia de riesgos profesionales, emite una propuesta de requerimiento que recoge las irregularidades detectadas, las medidas para subsanarlas y el plazo que considera necesario para su ejecución.',
   'La propuesta se traslada al Director General de la Guardia Civil a través del Servicio de Prevención. El Director General puede formular alegaciones en el plazo de 30 días hábiles desde su notificación.',
   'Si no se formulan alegaciones, la propuesta de requerimiento adquiere automáticamente carácter definitivo. Tras la subsanación, el Servicio de Prevención da cuenta a la Inspección.',
   'Si existen discrepancias, la Inspección puede elevar una propuesta de requerimiento definitivo al Secretario de Estado de Seguridad, quien dicta la resolución procedente previos los informes que estime oportunos.'
  ],
  keys:[{kind:'number',text:'30 días hábiles'},{kind:'term',text:'propuesta de requerimiento'}]
 }
};

const auditedQuestions:Record<string,FxQuestion[]>={
 '3.1':[
  {q:'¿La normativa sobre prevención de riesgos laborales está formada únicamente por la Ley 31/1995?',a:'No. La integran la Ley, sus disposiciones de desarrollo o complementarias y otras normas legales o convencionales con prescripciones preventivas.',ref:'Art. 1'},
  {q:'¿Pueden los convenios colectivos mejorar y desarrollar las disposiciones laborales de la Ley 31/1995?',a:'Sí. Son Derecho necesario mínimo indisponible: pueden mejorarse y desarrollarse, pero no rebajarse.',ref:'Art. 2.2'},
  {q:'¿Queda toda la actividad de la Guardia Civil excluida de la Ley 31/1995?',a:'No. La exclusión no es total por pertenecer al Cuerpo; depende de las actividades expresamente previstas y de que sus particularidades impidan aplicar la Ley.',ref:'Art. 3.2'},
  {q:'¿Qué dos elementos se valoran conjuntamente para calificar la gravedad de un riesgo laboral?',a:'La probabilidad de que se produzca el daño y la severidad del mismo.',ref:'Art. 4.2.º'},
  {q:'En exposición a agentes susceptibles de causar daños graves, ¿puede existir riesgo grave e inminente aunque el daño no se manifieste inmediatamente?',a:'Sí. La ley admite expresamente que los daños graves no se manifiesten de forma inmediata.',ref:'Art. 4.4.º'}
 ],
 '3.2':[
  {q:'¿Quién dicta las normas reglamentarias previstas en el artículo 6 de la Ley 31/1995?',a:'El Gobierno, previa consulta a las organizaciones sindicales y empresariales más representativas.',ref:'Art. 6'},
  {q:'¿Qué órgano científico-técnico especializado de la AGE analiza las condiciones de seguridad y salud y promueve su mejora?',a:'El organismo actualmente denominado Instituto Nacional de Seguridad y Salud en el Trabajo (INSST).',ref:'Art. 8'},
  {q:'¿Qué órgano puede ordenar la paralización inmediata de trabajos cuando concurra riesgo grave e inminente en los términos legales?',a:'La Inspección de Trabajo y Seguridad Social.',ref:'Art. 9'},
  {q:'¿Qué tres ámbitos administrativos deben coordinarse conforme al artículo 11?',a:'Laboral, sanitario y de industria.',ref:'Art. 11'},
  {q:'¿Cuántos votos tiene cada representante de las organizaciones empresariales y sindicales en la Comisión Nacional?',a:'Dos votos; cada representante de las Administraciones públicas tiene uno.',ref:'Art. 13.4'},
  {q:'¿Cuántos Vicepresidentes tiene la Comisión Nacional de Seguridad y Salud en el Trabajo?',a:'Cuatro, uno por cada uno de los grupos que la integran.',ref:'Art. 13.5'}
 ],
 '3.3':[
  {q:'¿Puede recaer sobre los trabajadores el coste de las medidas relativas a la seguridad y salud en el trabajo?',a:'No. El coste no debe recaer en modo alguno sobre los trabajadores.',ref:'Art. 14.5'},
  {q:'¿Qué tipo de protección debe anteponerse según los principios de la acción preventiva?',a:'La protección colectiva a la individual.',ref:'Art. 15.1.h'},
  {q:'¿Cuáles son los instrumentos esenciales para gestionar y aplicar el Plan de Prevención?',a:'La evaluación de riesgos laborales y la planificación de la actividad preventiva.',ref:'Art. 16'},
  {q:'Cuando los representantes legales acuerdan paralizar la actividad por riesgo grave e inminente conforme al artículo 21.3, ¿en qué plazo debe la autoridad laboral anular o ratificar el acuerdo?',a:'En 24 horas desde su comunicación.',ref:'Art. 21.3'},
  {q:'¿Cuál es la regla general para realizar la vigilancia periódica de la salud?',a:'Requiere el consentimiento del trabajador, salvo las excepciones tasadas del artículo 22.1 y previo informe de los representantes cuando corresponda.',ref:'Art. 22.1'},
  {q:'En una relación a través de ETT, ¿quién responde de las obligaciones de formación y vigilancia de la salud?',a:'La empresa de trabajo temporal; la empresa usuaria responde de las condiciones de ejecución del trabajo y de las obligaciones informativas que le atribuye la Ley.',ref:'Art. 28.5'}
 ],
 '3.4':[
  {q:'¿Qué debe contener el requerimiento de la Inspección de Trabajo del artículo 43?',a:'Las anomalías o deficiencias apreciadas y el plazo para su subsanación, sin perjuicio de la propuesta de sanción que proceda.',ref:'Art. 43'},
  {q:'¿Qué plazo tiene la empresa para impugnar una orden de paralización del artículo 44?',a:'Tres días hábiles.',ref:'Art. 44'},
  {q:'¿En qué plazo máximo debe resolverse la impugnación de la paralización?',a:'En 24 horas.',ref:'Art. 44'},
  {q:'¿Cuál es el estado vigente de los artículos 46 a 52 de la Ley 31/1995?',a:'Están derogados; no debe memorizarse su contenido histórico como derecho vigente.',ref:'Arts. 46–52'},
  {q:'¿Cuándo puede acordarse el cierre de un centro conforme al artículo 53?',a:'En caso extremo, ante circunstancias de excepcional gravedad.',ref:'Art. 53'}
 ],
 '3.5':[
  {q:'Con carácter general, ¿cuándo se constituye un Comité de Seguridad y Salud en cada centro del Anexo I?',a:'Cuando el centro cuenta con 50 o más empleados públicos.',ref:'Art. 6.2'},
  {q:'¿Con qué periodicidad ordinaria se reúne el Comité de Seguridad y Salud?',a:'Trimestralmente, y también cuando lo solicite alguna de sus representaciones.',ref:'Art. 6.5'},
  {q:'¿Con cuántas especialidades o disciplinas preventivas debe contar como mínimo un servicio de prevención propio?',a:'Con dos.',ref:'Art. 7.3'},
  {q:'¿Con cuántas especialidades o disciplinas preventivas debe contar como mínimo un servicio de prevención mancomunado?',a:'Con tres.',ref:'Art. 7.4'},
  {q:'¿Qué organismo realiza el control periódico externo de los sistemas de prevención de la AGE?',a:'El INSST, sin perjuicio de los regímenes específicos y de las competencias que correspondan a otros órganos.',ref:'Art. 10'},
  {q:'¿Qué órgano realiza la coordinación, seguimiento, promoción e impulso general de la prevención en la AGE?',a:'La Dirección General de la Función Pública.',ref:'Art. 11'}
 ],
 '3.6':[
  {q:'¿La declaración oficial de accidentes de trabajo y enfermedades profesionales de los empleados públicos depende del régimen de Seguridad Social al que estén afiliados?',a:'No. Deben declararse sea cual sea su régimen de Seguridad Social.',ref:'DA 4.ª'},
  {q:'¿Con qué periodicidad se elabora el informe específico de seguimiento del Plan de Prevención?',a:'Anualmente.',ref:'DA 6.ª'},
  {q:'¿Qué órgano dirige y coordina el Plan Integral de Formación en prevención de riesgos laborales?',a:'La Dirección General de la Función Pública, con la colaboración del INAP y del instituto técnico estatal de prevención.',ref:'DA 11.ª'},
  {q:'¿Qué plazo histórico fijó la disposición transitoria segunda para reajustar el número de Delegados de Prevención?',a:'Tres meses desde la entrada en vigor del Real Decreto.',ref:'DT 2.ª'},
  {q:'¿Qué Real Decreto quedó expresamente derogado por la disposición derogatoria única del RD 67/2010?',a:'El Real Decreto 1488/1998, de 10 de julio.',ref:'DD única'},
  {q:'Según el Anexo II, ¿cuál es el ámbito territorial de Instituciones Penitenciarias y cuántos Comités corresponden?',a:'Ámbito provincial y un Comité de Seguridad y Salud por provincia.',ref:'Anexo II'}
 ],
 '3.7':[
  {q:'¿Cuántos principios generales contiene el artículo 3 bis del RD 179/2005?',a:'Diez.',ref:'Art. 3 bis'},
  {q:'¿Por qué normas se rigen las misiones de carácter militar encomendadas a la Guardia Civil?',a:'Por sus normas específicas.',ref:'Art. 2'},
  {q:'¿Dónde se incorporan los planes de emergencia de edificios e instalaciones?',a:'Como anexo a los correspondientes planes de seguridad de los centros y organismos de la Dirección General de la Guardia Civil.',ref:'Art. 5'},
  {q:'¿La vigilancia de la salud del artículo 6 es siempre obligatoria?',a:'No. Tiene carácter periódico y su obligatoriedad se determina, oídas las asociaciones profesionales representativas, en los supuestos previstos legalmente.',ref:'Art. 6'},
  {q:'¿Qué información reciben los mandos de unidad nivel Comandancia o similar y sus órganos de prevención tras los reconocimientos?',a:'Las conclusiones sobre aptitud para el puesto o sobre la necesidad de introducir o mejorar medidas preventivas; no reciben la información médica personal completa.',ref:'Art. 6'},
  {q:'¿Cómo debe comunicarse una situación que, por motivos razonables, pueda suponer un riesgo para la seguridad y la salud?',a:'De inmediato y por conducto regular al personal designado para actividades de protección y prevención.',ref:'Art. 12.c'}
 ],
 '3.8':[
  {q:'¿Quién sigue siendo responsable de aplicar las medidas preventivas respecto de sus subordinados aunque existan órganos de prevención?',a:'El jefe de cada unidad, centro u organismo de la Guardia Civil.',ref:'Art. 13'},
  {q:'¿Qué órgano analiza y valora las propuestas formuladas conforme al principio de participación?',a:'El Consejo de la Guardia Civil.',ref:'Art. 14'},
  {q:'¿Qué órgano realiza la inspección y el control externo de las actividades de los órganos de prevención?',a:'La Inspección de Personal y Servicios de Seguridad de la Secretaría de Estado de Seguridad.',ref:'Art. 15'},
  {q:'¿Qué plazo tiene el Director General de la Guardia Civil para formular alegaciones a la propuesta de requerimiento?',a:'Treinta días hábiles desde su notificación.',ref:'Art. 16'},
  {q:'En la disposición adicional séptima, ¿desde qué momento se cuenta el plazo de un año para adaptar manuales e instrucciones?',a:'Desde la constitución de los órganos de prevención.',ref:'DA 7.ª'},
  {q:'¿Quién está facultado para dictar las disposiciones complementarias necesarias para desarrollar el RD 179/2005?',a:'El Ministro del Interior.',ref:'DF 1.ª'}
 ]
};

export function applyTema3MobileAudit(block:FxBlock):FxBlock{
 if(!block.id.startsWith('3.')) return block;
 const articles=block.articles.map(article=>articlePatches[article.id]?{...article,...articlePatches[article.id]}:article);
 return {...block,articles,questions:auditedQuestions[block.id]??block.questions};
}
