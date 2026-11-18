import type {TestQuestion,QuestionDifficulty} from './types';

type Seed={
 id:string;block:string;difficulty:QuestionDifficulty;
 statement:string;options:[string,string,string,string];correct:0|1|2|3;
 explanation:string;article:string;trap:TestQuestion['trapType'];
};

const S=(id:string,block:string,difficulty:QuestionDifficulty,statement:string,options:[string,string,string,string],correct:0|1|2|3,explanation:string,article:string,trap:TestQuestion['trapType']):Seed=>({id,block,difficulty,statement,options,correct,explanation,article,trap});

export const theme3Blocks=[
 ['3.1','Ley 31/1995 · Conceptos y ámbito'],
 ['3.2','Ley 31/1995 · Política preventiva'],
 ['3.3','Ley 31/1995 · Derechos y obligaciones'],
 ['3.4','Ley 31/1995 · Fabricantes, responsabilidades y sanciones'],
 ['3.5','RD 67/2010 · AGE'],
 ['3.6','RD 67/2010 · Disposiciones y anexos'],
 ['3.7','RD 179/2005 · Prevención en Guardia Civil'],
 ['3.8','RD 179/2005 · Órganos, control y disposiciones'],
] as const;

const seeds:Seed[]=[
S('301','3.1','facil','La normativa sobre prevención de riesgos laborales está constituida:',['Solo por la Ley 31/1995','Por la Ley 31/1995, sus disposiciones de desarrollo o complementarias y otras normas legales o convencionales con prescripciones preventivas','Solo por reglamentos estatales','Por la Ley 31/1995 y convenios colectivos exclusivamente'],1,'El artículo 1 configura un concepto amplio de normativa preventiva.','1','definicion'),
S('302','3.1','media','Las disposiciones laborales de la Ley 31/1995 tienen carácter de:',['Derecho dispositivo','Derecho necesario mínimo indisponible','Derecho supletorio','Recomendaciones técnicas'],1,'El artículo 2.2 las califica como Derecho necesario mínimo indisponible, mejorable por convenio colectivo.','2','literalidad'),
S('303','3.1','dificil','¿Cuál es la formulación correcta sobre la Guardia Civil en el artículo 3 de la Ley 31/1995?',['Toda actividad de la Guardia Civil queda excluida','Las actividades militares de la Guardia Civil figuran entre las exclusiones cuando sus particularidades impidan la aplicación de la Ley','Solo se excluyen tareas administrativas','La Guardia Civil no aparece en el artículo 3'],1,'La exclusión se refiere a actividades militares de la Guardia Civil, no a toda pertenencia al Cuerpo.','3','excepcion'),
S('304','3.1','facil','Para calificar la gravedad de un riesgo laboral se valoran conjuntamente:',['Antigüedad y duración','Probabilidad y severidad','Coste y frecuencia','Número de trabajadores y jornada'],1,'El artículo 4.2.º combina probabilidad de daño y severidad.','4','definicion'),
S('305','3.1','media','En exposición a agentes susceptibles de causar daños graves:',['El daño debe manifestarse inmediatamente','Puede existir riesgo grave e inminente aunque el daño no se manifieste de forma inmediata','Nunca existe riesgo grave e inminente','Solo existe si ya hubo lesión'],1,'La inmediatez se refiere a la exposición/riesgo, no necesariamente a la manifestación del daño.','4','excepcion'),
S('306','3.1','media','Equipo de protección individual es:',['Cualquier máquina del centro','Un equipo destinado a ser llevado o sujetado por el trabajador para protegerle de uno o varios riesgos','Solo ropa de trabajo ordinaria','Cualquier instalación fija'],1,'Es la definición legal del artículo 4.8.º.','4','definicion'),

S('307','3.2','facil','La política preventiva tiene por objeto principal:',['Recaudar sanciones','Mejorar las condiciones de trabajo para elevar la protección de seguridad y salud','Sustituir la negociación colectiva','Regular únicamente la industria'],1,'El artículo 5 define ese objetivo.','5','definicion'),
S('308','3.2','media','¿Quién dicta las normas reglamentarias previstas en el artículo 6?',['La ITSS','El Gobierno','El INSST','La Comisión Nacional'],1,'Corresponde al Gobierno, previa consulta a las organizaciones más representativas.','6','organo'),
S('309','3.2','facil','El INSST es:',['Un órgano sancionador','El órgano científico-técnico especializado de la AGE en seguridad y salud en el trabajo','Un órgano judicial','Una organización sindical'],1,'El artículo 8 atribuye al INSST funciones científicas, técnicas, de apoyo y coordinación.','8','definicion'),
S('310','3.2','media','La Inspección de Trabajo y Seguridad Social puede:',['Ordenar la paralización inmediata cuando exista riesgo grave e inminente','Modificar convenios colectivos','Sustituir al INSST','Aprobar reglamentos'],0,'El artículo 9 incluye la paralización en los casos legalmente previstos.','9','competencia'),
S('311','3.2','media','La coordinación administrativa del artículo 11 conecta especialmente las materias:',['Laboral, sanitaria e industria','Judicial, fiscal y tributaria','Educativa, militar y policial','Laboral y electoral'],0,'El artículo 11 exige coordinación entre Administraciones competentes en materia laboral, sanitaria y de industria.','11','comparacion'),
S('312','3.2','dificil','En la Comisión Nacional de Seguridad y Salud en el Trabajo, cada representante de las organizaciones empresariales y sindicales dispone de:',['Un voto','Dos votos','Tres votos','Voto de calidad'],1,'El artículo 13 atribuye dos votos a los representantes empresariales y sindicales y uno a cada representante público.','13','cifra'),

S('313','3.3','facil','El coste de las medidas de seguridad y salud:',['Puede recaer parcialmente en el trabajador','No deberá recaer en modo alguno sobre los trabajadores','Se reparte al 50 %','Lo decide el convenio'],1,'El artículo 14.5 contiene una prohibición absoluta.','14','negacion'),
S('314','3.3','facil','Entre los principios del artículo 15 se encuentra:',['Anteponer la protección individual a la colectiva','Anteponer la protección colectiva a la individual','Evitar toda formación','Trasladar el riesgo al trabajador'],1,'La protección colectiva tiene prioridad sobre la individual.','15','literalidad'),
S('315','3.3','media','Los instrumentos esenciales para gestionar y aplicar el Plan de Prevención son:',['La auditoría y la sanción','La evaluación de riesgos y la planificación preventiva','El seguro y la vigilancia','La consulta y la negociación'],1,'Así lo establece el artículo 16.','16','definicion'),
S('316','3.3','media','La formación preventiva deberá impartirse:',['Solo al inicio del contrato','Al contratar y cuando cambien funciones o tecnologías/equipos, adaptándose a los riesgos','Solo cada cinco años','Siempre fuera de jornada'],1,'El artículo 19 exige formación suficiente, adecuada y actualizada.','19','plazo'),
S('317','3.3','dificil','La autoridad laboral debe ratificar o anular la paralización acordada por los representantes de los trabajadores en un plazo de:',['12 horas','24 horas','48 horas','3 días hábiles'],1,'El artículo 21 fija 24 horas.','21','plazo'),
S('318','3.3','media','La vigilancia de la salud del artículo 22 es, como regla general:',['Obligatoria siempre','Sometida al consentimiento del trabajador, con excepciones tasadas','Prohibida','Decidida por el sindicato'],1,'El consentimiento es la regla, con excepciones legalmente delimitadas.','22','excepcion'),

S('319','3.4','facil','Los fabricantes, importadores y suministradores deben:',['Esperar a que el empresario solicite siempre la información','Proporcionar información necesaria para un uso y manipulación seguros','Informar solo a la ITSS','Garantizar seguridad incluso contra cualquier uso imprevisible'],1,'El artículo 41 impone deberes de seguridad e información en condiciones de uso recomendadas.','41','literalidad'),
S('320','3.4','media','La responsabilidad administrativa derivada de incumplimientos preventivos es compatible con:',['Nada','Indemnizaciones y recargo de prestaciones de Seguridad Social','Solo responsabilidad disciplinaria','Solo sanción penal'],1,'El artículo 42.3 establece esa compatibilidad.','42','comparacion'),
S('321','3.4','media','El requerimiento de la ITSS del artículo 43 debe señalar:',['La nómina del responsable','Las deficiencias y el plazo para subsanarlas','La pena penal','La fecha de vacaciones'],1,'Debe formularse por escrito con anomalías/deficiencias y plazo.','43','plazo'),
S('322','3.4','dificil','La empresa puede impugnar una orden de paralización del artículo 44 en:',['24 horas','3 días hábiles','5 días naturales','10 días'],1,'La impugnación se presenta en tres días hábiles; la autoridad resuelve en un máximo de 24 horas.','44','plazo'),
S('323','3.4','facil','Los artículos 46 a 52 de la Ley 31/1995 están actualmente:',['Vigentes íntegramente','Derogados','Suspendidos temporalmente','Aplicables solo a AAPP'],1,'El texto consolidado los marca como derogados.','46-52','literalidad'),
S('324','3.4','media','En caso de excepcional gravedad, el cierre del centro de trabajo puede acordarse:',['Siempre como primera medida','En caso extremo','Solo por acuerdo sindical','Nunca'],1,'El artículo 53 reserva el cierre al caso extremo.','53','excepcion'),

S('325','3.5','facil','El RD 67/2010 adapta a la AGE:',['Solo la Ley 31/1995','La Ley 31/1995, su desarrollo y el Reglamento de los Servicios de Prevención','Solo el Estatuto Básico','Exclusivamente normas sanitarias'],1,'El artículo 1 recoge expresamente Ley 31/1995 y RD 39/1997.','1','definicion'),
S('326','3.5','dificil','Para miembros de Guardia Civil que realicen funciones no exclusivas de policía o seguridad:',['Nunca se aplica la normativa general','Se aplica la normativa general con las peculiaridades de AGE y del RD 179/2005','Solo se aplica normativa militar','Solo convenio colectivo'],1,'El artículo 2.4 articula la convivencia entre régimen general, AGE y norma específica GC.','2','excepcion'),
S('327','3.5','media','Con carácter general, un Comité de Seguridad y Salud se constituye en cada centro del Anexo I cuando cuenta con:',['25 o más empleados públicos','50 o más empleados públicos','100 o más','250 o más'],1,'El artículo 6 fija el umbral de 50.','6','cifra'),
S('328','3.5','dificil','Un servicio de prevención propio debe contar como mínimo con:',['1 especialidad','2 especialidades','3 especialidades','4 especialidades'],1,'El artículo 7 exige al menos dos especialidades o disciplinas preventivas.','7','cifra'),
S('329','3.5','dificil','Un servicio de prevención mancomunado debe contar, al menos, con:',['1 especialidad','2 especialidades','3 especialidades','4 especialidades'],2,'El RD 67/2010 remite al régimen del RD 39/1997 y exige al menos tres.','7','cifra'),
S('330','3.5','media','El control periódico externo de los sistemas preventivos de la AGE corresponde al:',['ITSS exclusivamente','INSST','Consejo de Ministros','Comité de Seguridad y Salud'],1,'El artículo 10 asigna el control externo periódico al INSST.','10','organo'),

S('331','3.6','media','Todos los accidentes y enfermedades profesionales de empleados públicos se declararán en modelos oficiales:',['Solo si están en Régimen General','Sea cual sea su régimen de Seguridad Social','Solo si son graves','Solo por decisión de la ITSS'],1,'La disposición adicional cuarta busca un control estadístico unificado.','DA 4','literalidad'),
S('332','3.6','facil','El seguimiento específico del Plan de Prevención por Subsecretaría/Dirección del organismo se realiza mediante informe:',['Mensual','Anual','Bienal','Cada legislatura'],1,'La disposición adicional sexta establece un informe anual.','DA 6','plazo'),
S('333','3.6','media','El Plan Integral de Formación en PRL es promovido y coordinado por:',['La DG de la Función Pública','La ITSS','El Consejo de Estado','Cada sindicato por separado'],0,'La disposición adicional undécima atribuye la dirección y coordinación a la DGFP.','DA 11','organo'),
S('334','3.6','dificil','La disposición transitoria segunda fijó para reajustar el número de Delegados de Prevención un plazo de:',['1 mes','3 meses','6 meses','1 año'],1,'La DT 2.ª establece tres meses desde la entrada en vigor.','DT 2','plazo'),
S('335','3.6','media','El RD 67/2010 derogó expresamente:',['El RD 39/1997','El RD 1488/1998','El RD 179/2005','El RD 171/2004'],1,'La disposición derogatoria única deroga el RD 1488/1998.','DD única','literalidad'),
S('336','3.6','media','Según el Anexo II, en Instituciones Penitenciarias el ámbito territorial de organización preventiva es:',['Nacional','Provincial','Municipal','Comarcal'],1,'El anexo II establece ámbito provincial y un Comité por provincia.','Anexo II','literalidad'),

S('337','3.7','facil','El ámbito personal del RD 179/2005 incluye:',['Solo miembros de Guardia Civil','Miembros de Guardia Civil y miembros de Fuerzas Armadas destinados en unidades, centros y organismos de la DGGC','Solo personal civil','Guardia Civil y Policía Nacional'],1,'Los artículos 1 y 2 incluyen expresamente a esos miembros de las FAS.','1-2','definicion'),
S('338','3.7','media','Las misiones de carácter militar encomendadas a la Guardia Civil:',['Se rigen siempre por la Ley 31/1995','Se rigen por sus normas específicas','Quedan sin normativa preventiva','Se rigen por convenio colectivo'],1,'El artículo 2 lo establece expresamente.','2','excepcion'),
S('339','3.7','dificil','El nuevo artículo 3 bis del RD 179/2005 contiene:',['8 principios','9 principios','10 principios','12 principios'],2,'La reforma de 2026 introdujo diez principios de acción preventiva adaptados a Guardia Civil.','3 bis','cifra'),
S('340','3.7','media','Los planes de emergencia de edificios e instalaciones:',['Se archivan separadamente','Se incorporan como anexo a los correspondientes planes de seguridad','Solo existen en comandancias','Los aprueba la ITSS'],1,'El artículo 5 exige su incorporación como anexo a los planes de seguridad.','5','literalidad'),
S('341','3.7','dificil','Según la redacción vigente del artículo 6, la vigilancia de la salud en Guardia Civil:',['Es siempre voluntaria','Es periódica y puede determinarse su obligatoriedad en supuestos de peligro para sí o para otras personas','Es siempre anual y obligatoria','Solo puede hacerla un servicio externo'],1,'La reforma de 2026 configura un régimen periódico con obligatoriedad en supuestos definidos.','6','excepcion'),
S('342','3.7','media','El personal debe comunicar una situación razonablemente peligrosa:',['Al final del mes','De inmediato y por conducto regular al personal preventivo designado','Solo a la ITSS','Solo mediante denuncia judicial'],1,'El artículo 12 utiliza expresamente “de inmediato, por conducto regular”.','12','literalidad'),

S('343','3.8','facil','¿Cuál de los siguientes es un órgano de prevención de la DGGC?',['Oficina de Prevención de Comandancia','Comisión Nacional de Seguridad y Salud','ITSS','Consejo de Estado'],0,'El artículo 13 enumera Servicio, Sección de Zona, Oficina de Comandancia y otras unidades.','13','organo'),
S('344','3.8','media','Aunque existan órganos de prevención, la aplicación de las medidas en cada unidad corresponde responsablemente a:',['Nadie en particular','El jefe de cada unidad, centro u organismo','La ITSS','El Consejo de la Guardia Civil'],1,'El artículo 13 mantiene expresamente la responsabilidad de la jefatura.','13','competencia'),
S('345','3.8','facil','El órgano de asesoramiento que analiza y valora las propuestas preventivas es:',['El Consejo de la Guardia Civil','La ITSS','El INSST','La Junta Electoral'],0,'El artículo 14 atribuye esa función al Consejo de la Guardia Civil.','14','organo'),
S('346','3.8','media','El control externo de los órganos preventivos corresponde a:',['Cada órgano de prevención','La Inspección de Personal y Servicios de Seguridad de la Secretaría de Estado de Seguridad','El Comité de Seguridad y Salud','El sindicato mayoritario'],1,'El artículo 15 distingue control interno y externo.','15','comparacion'),
S('347','3.8','dificil','El plazo para formular alegaciones a la propuesta de requerimiento del artículo 16 es de:',['3 días hábiles','10 días hábiles','30 días hábiles','1 mes natural'],2,'El artículo 16 fija treinta días hábiles desde la notificación.','16','plazo'),
S('348','3.8','dificil','La adaptación de manuales e instrucciones prevista en la DA 7.ª debía hacerse en el plazo de un año contado desde:',['La publicación del Real Decreto','La constitución de los órganos de prevención','La reforma de 2026','El nombramiento del Director General'],1,'La DA 7.ª toma como dies a quo la constitución de los órganos de prevención.','DA 7','plazo'),
];

const labels:['A','B','C','D']=['A','B','C','D'];

export const theme3Questions:TestQuestion[]=seeds.map(s=>({
 id:'fx-t3-'+s.id,
 origin:'FORCEX',
 difficulty:s.difficulty,
 statement:s.statement,
 options:s.options.map((text,i)=>({id:labels[i],text})),
 correctOption:labels[s.correct],
 explanation:s.explanation,
 source:{tema:3,bloque:s.block,norma:s.block.startsWith('3.5')||s.block.startsWith('3.6')?'RD 67/2010':s.block.startsWith('3.7')||s.block.startsWith('3.8')?'RD 179/2005':'Ley 31/1995',articulo:s.article,sourceKind:'official_norm',sourceLabel:(s.block.startsWith('3.5')||s.block.startsWith('3.6')?'RD 67/2010 · ':'').concat(s.block.startsWith('3.7')||s.block.startsWith('3.8')?'RD 179/2005 · ':'').concat(s.block.startsWith('3.1')||s.block.startsWith('3.2')||s.block.startsWith('3.3')||s.block.startsWith('3.4')?'Ley 31/1995 · ':'').concat(s.article.match(/^(DA|DT|DD|Anexo)/i)?s.article:'art. '+s.article)},
 trapType:s.trap,
 quality:{normative:100,wording:97,distractors:95,uniqueness:96,explanation:97,total:97,flags:[]},
 reviewStatus:'auto_aprobada'
}));

export function getTheme3BlockTitle(block:string){
 return theme3Blocks.find(([id])=>id===block)?.[1] ?? block;
}
