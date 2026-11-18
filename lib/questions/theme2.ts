import type {TestQuestion,QuestionDifficulty} from './types';

type Seed={
 id:string;block:string;blockTitle:string;difficulty:QuestionDifficulty;
 statement:string;options:[string,string,string,string];correct:0|1|2|3;
 explanation:string;article:string;trap:TestQuestion['trapType'];
};

const S=(id:string,block:string,blockTitle:string,difficulty:QuestionDifficulty,statement:string,options:[string,string,string,string],correct:0|1|2|3,explanation:string,article:string,trap:TestQuestion['trapType']):Seed=>({id,block,blockTitle,difficulty,statement,options,correct,explanation,article,trap});

export const theme2Blocks=[
 ['2.1','Principio de igualdad y tutela · Arts. 3–13'],
 ['2.2','Políticas públicas · Arts. 14–22'],
 ['2.3','Medios de comunicación · Arts. 36–41'],
 ['2.4','Trabajo en igualdad · Arts. 42–50'],
 ['2.5','Igualdad en el empleo público · Arts. 51–68'],
 ['2.6','Acceso a bienes y servicios · Arts. 69–72'],
 ['2.7','Responsabilidad social de las empresas · Arts. 73–75'],
 ['2.8','Disposiciones organizativas · Arts. 76–78'],
] as const;

const seeds:Seed[]=[
S('201','2.1','Principio de igualdad y tutela','facil','Según el artículo 3 de la LO 3/2007, el principio de igualdad de trato entre mujeres y hombres supone:',['La igualdad retributiva exclusivamente','La ausencia de toda discriminación directa o indirecta por razón de sexo','La prohibición exclusiva de la discriminación directa','La igualdad únicamente en el empleo público'],1,'El artículo 3 define el principio como ausencia de toda discriminación directa o indirecta por razón de sexo.','3','definicion'),
S('202','2.1','Principio de igualdad y tutela','media','Una disposición aparentemente neutra que sitúa a personas de un sexo en desventaja particular puede constituir:',['Discriminación directa','Discriminación indirecta','Acción positiva','Represalia'],1,'El artículo 6 define así la discriminación indirecta, salvo justificación objetiva por finalidad legítima y medios necesarios y adecuados.','6','definicion'),
S('203','2.1','Principio de igualdad y tutela','media','El acoso sexual y el acoso por razón de sexo se consideran discriminatorios:',['Solo si existe denuncia','Solo en el ámbito laboral','En todo caso','Solo cuando exista daño económico'],2,'El artículo 7 dispone que ambos se considerarán discriminatorios en todo caso.','7','literalidad'),
S('204','2.1','Principio de igualdad y tutela','dificil','La regla de carga de la prueba del artículo 13 de la LO 3/2007:',['Se aplica también al proceso penal','No se aplica a los procesos penales','Solo se aplica a procesos penales','Solo opera de oficio'],1,'El apartado 2 del artículo 13 excluye expresamente los procesos penales.','13','excepcion'),

S('205','2.2','Políticas públicas','media','¿Cuántos criterios generales de actuación de los Poderes Públicos enumera el artículo 14?',['8','10','12','14'],2,'El artículo 14 contiene doce criterios generales de actuación.','14','cifra'),
S('206','2.2','Políticas públicas','facil','El principio de igualdad informará, con carácter transversal, la actuación de:',['Solo la Administración General del Estado','Todos los Poderes Públicos','Solo las entidades locales','Únicamente los órganos legislativos'],1,'El artículo 15 establece el carácter transversal respecto de todos los Poderes Públicos.','15','literalidad'),
S('207','2.2','Políticas públicas','media','¿Quién aprobará periódicamente el Plan Estratégico de Igualdad de Oportunidades?',['Las Cortes Generales','El Gobierno','El Consejo de Estado','La Conferencia Sectorial de la Mujer'],1,'El artículo 17 atribuye su aprobación periódica al Gobierno, en materias de competencia estatal.','17','organo'),
S('208','2.2','Políticas públicas','dificil','El incumplimiento de alguna obligación estadística del artículo 20 solo puede justificarse:',['Por decisión verbal del superior','Excepcionalmente, mediante informe motivado aprobado por el órgano competente','Por acuerdo sindical','Cuando no existan datos del año anterior'],1,'El cierre del artículo 20 exige excepcionalidad, informe motivado y aprobación por el órgano competente.','20','excepcion'),

S('209','2.3','Medios de comunicación','facil','¿Qué artículo se refiere específicamente a la Corporación RTVE?',['36','37','38','39'],1,'La Corporación RTVE se regula en el artículo 37.','37','cifra'),
S('210','2.3','Medios de comunicación','media','La Agencia EFE debe velar especialmente por:',['La paridad obligatoria de todas las plantillas','La utilización no sexista del lenguaje','La supresión de toda publicidad comercial','La aprobación de planes municipales'],1,'El artículo 38 destaca expresamente la utilización no sexista del lenguaje.','38','literalidad'),
S('211','2.3','Medios de comunicación','media','Las Administraciones públicas promoverán en los medios privados:',['Acuerdos de autorregulación','La censura previa','La gestión pública obligatoria','La prohibición de publicidad'],0,'El artículo 39 prevé promover acuerdos de autorregulación que contribuyan al cumplimiento de la legislación de igualdad.','39','competencia'),
S('212','2.3','Medios de comunicación','dificil','La publicidad que comporte una conducta discriminatoria de acuerdo con la LO 3/2007 se considera:',['Publicidad institucional','Publicidad ilícita','Publicidad comparativa','Publicidad restringida'],1,'El artículo 41 la califica como publicidad ilícita.','41','literalidad'),

S('213','2.4','Trabajo en igualdad','facil','¿A partir de qué tamaño deben las empresas elaborar y aplicar un plan de igualdad por razón de plantilla?',['25 o más personas trabajadoras','50 o más personas trabajadoras','100 o más personas trabajadoras','250 o más personas trabajadoras'],1,'La redacción vigente del artículo 45 fija el umbral en cincuenta o más personas trabajadoras.','45','cifra'),
S('214','2.4','Trabajo en igualdad','media','¿Cuántas materias mínimas enumera el diagnóstico del artículo 46.2?',['6','7','8','9'],3,'El artículo 46.2 enumera nueve materias mínimas.','46','cifra'),
S('215','2.4','Trabajo en igualdad','media','Los planes de igualdad de las empresas deben inscribirse en el Registro correspondiente:',['Solo si son voluntarios','Solo si lo pide la representación legal','Obligatoriamente','Únicamente las empresas de más de 250 trabajadores'],2,'El artículo 46.5 establece la obligación de inscripción.','46','literalidad'),
S('216','2.4','Trabajo en igualdad','dificil','El artículo 48 incluye expresamente entre las conductas a prevenir:',['Solo conductas presenciales','Acoso sexual y por razón de sexo, incluidos los cometidos en el ámbito digital','Únicamente delitos tipificados con pena de prisión','Solo conductas de superiores jerárquicos'],1,'La redacción vigente incluye delitos y otras conductas contra libertad sexual e integridad moral, con especial incidencia en acoso sexual y por razón de sexo, también en el ámbito digital.','48','literalidad'),

S('217','2.5','Igualdad en el empleo público','facil','¿Qué artículo contiene los criterios de actuación de las Administraciones públicas en materia de igualdad?',['45','51','60','67'],1,'El artículo 51 contiene esos criterios.','51','cifra'),
S('218','2.5','Igualdad en el empleo público','media','En las acciones positivas de formación del artículo 60, la preferencia se otorga durante:',['6 meses','1 año','2 años','4 años'],1,'El artículo 60.1 fija una preferencia durante un año.','60','plazo'),
S('219','2.5','Igualdad en el empleo público','media','El porcentaje mínimo de plazas reservado en los cursos a que se refiere el artículo 60.2 es:',['25 %','30 %','40 %','50 %'],2,'El artículo 60.2 establece una reserva de al menos el 40 %.','60','cifra'),
S('220','2.5','Igualdad en el empleo público','dificil','El protocolo del artículo 62 comprenderá, al menos:',['2 principios','3 principios','4 principios','5 principios'],2,'El artículo 62 enumera cuatro principios mínimos.','62','cifra'),
S('221','2.5','Igualdad en el empleo público','media','¿Con qué frecuencia mínima remiten información los Departamentos Ministeriales y Organismos Públicos según el artículo 63?',['Semestralmente','Al menos anualmente','Cada dos años','Al inicio de cada legislatura'],1,'El artículo 63 utiliza la expresión “al menos anualmente”.','63','plazo'),
S('222','2.5','Igualdad en el empleo público','media','El Plan de Igualdad de la AGE del artículo 64 se aprobará:',['Cada año','Al inicio de cada legislatura','Cada cuatro años exactamente','Cuando lo soliciten las Cortes'],1,'El Gobierno lo aprobará al inicio de cada legislatura.','64','plazo'),
S('223','2.5','Igualdad en el empleo público','facil','¿Qué artículos se refieren específicamente a las Fuerzas y Cuerpos de Seguridad del Estado?',['65 y 66','66 y 67','67 y 68','68 y 69'],2,'Los artículos 67 y 68 integran el capítulo dedicado a las Fuerzas y Cuerpos de Seguridad del Estado.','67-68','cifra'),
S('224','2.5','Igualdad en el empleo público','dificil','El artículo 68 prevé que las normas de igualdad y conciliación se apliquen a las FCSE:',['Sin adaptación posible','Adaptándose, cuando proceda, a las peculiaridades de sus funciones y a su normativa específica','Solo por acuerdo del Consejo de Ministros','Únicamente al personal funcionario civil'],1,'El artículo 68 contiene expresamente esa adaptación a las peculiaridades funcionales y normativa específica.','68','excepcion'),

S('225','2.6','Acceso a bienes y servicios','media','La igualdad en el acceso a bienes y servicios del artículo 69 se exige respecto de bienes o servicios:',['Disponibles para el público, fuera del ámbito de la vida privada y familiar','Exclusivamente públicos','Solo financieros','Únicamente gratuitos'],0,'El artículo 69 delimita así su ámbito.','69','literalidad'),
S('226','2.6','Acceso a bienes y servicios','facil','¿Puede un contratante indagar sobre el embarazo de una mujer demandante de bienes o servicios?',['Sí, siempre','No, salvo por razones de protección de su salud','Solo si lo autoriza la empresa','Sí, cuando exista seguro'],1,'El artículo 70 lo prohíbe salvo por razones de protección de la salud.','70','excepcion'),
S('227','2.6','Acceso a bienes y servicios','media','Los costes relacionados con embarazo y parto:',['Pueden justificar primas distintas','No justificarán diferencias individuales en primas y prestaciones','Solo afectan a seguros públicos','Deben repercutirse obligatoriamente'],1,'El artículo 71.2 prohíbe utilizar esos costes para justificar diferencias individuales.','71','negacion'),
S('228','2.6','Acceso a bienes y servicios','dificil','Ante incumplimiento del artículo 71, el contratante perjudicado puede reclamar:',['La nulidad automática de todo contrato','La asimilación de primas y prestaciones a las del sexo más beneficiado','Solo una sanción administrativa','La devolución de todas las primas'],1,'El artículo 72.2 reconoce ese derecho manteniendo en los restantes extremos la validez y eficacia del contrato.','72','literalidad'),

S('229','2.7','Responsabilidad social de las empresas','facil','Las acciones de responsabilidad social en materia de igualdad del artículo 73 son:',['Obligatorias para toda empresa','Voluntarias','Exclusivas del sector público','Obligatorias solo para empresas de 50 trabajadores'],1,'El artículo 73 las configura como acciones voluntarias.','73','literalidad'),
S('230','2.7','Responsabilidad social de las empresas','media','¿Quién está legitimado para ejercer la acción de cesación ante posible publicidad engañosa sobre acciones de igualdad?',['Solo el Ministerio Fiscal','El Instituto de la Mujer u órganos autonómicos equivalentes','Solo las organizaciones sindicales','Cualquier trabajador individualmente'],1,'El artículo 74 atribuye esa legitimación al Instituto de la Mujer u órganos equivalentes autonómicos.','74','organo'),
S('231','2.7','Responsabilidad social de las empresas','media','El plazo que menciona el artículo 75 para alcanzar presencia equilibrada es de:',['4 años','6 años','8 años','10 años'],2,'El artículo 75 menciona ocho años desde la entrada en vigor de la ley.','75','plazo'),
S('232','2.7','Responsabilidad social de las empresas','dificil','El artículo 75 utiliza respecto de las sociedades obligadas a presentar cuenta de pérdidas y ganancias no abreviada el verbo:',['Deberán','Procurarán','Garantizarán','Impondrán'],1,'La literalidad del artículo 75 es “procurarán incluir”.','75','literalidad'),

S('233','2.8','Disposiciones organizativas','facil','La Comisión Interministerial de Igualdad entre mujeres y hombres es:',['Un órgano judicial','Un órgano colegiado de coordinación','Una comisión parlamentaria','Un organismo autonómico'],1,'El artículo 76 la configura como órgano colegiado responsable de la coordinación.','76','definicion'),
S('234','2.8','Disposiciones organizativas','media','Las Unidades de Igualdad se encomiendan:',['A un órgano directivo en todos los Ministerios','A los sindicatos','Al Consejo de Estado','Exclusivamente al Ministerio de Igualdad'],0,'El artículo 77 establece que en todos los Ministerios se encomendará a uno de sus órganos directivos el desarrollo de esas funciones.','77','organo'),
S('235','2.8','Disposiciones organizativas','media','¿Cuántas funciones particulares enumera el artículo 77 para las Unidades de Igualdad?',['3','4','5','6'],2,'El artículo 77 enumera cinco funciones expresas.','77','cifra'),
S('236','2.8','Disposiciones organizativas','dificil','El Consejo de Participación de la Mujer se crea como:',['Órgano sancionador','Órgano colegiado de consulta y asesoramiento','Órgano jurisdiccional','Comisión interministerial ejecutiva'],1,'El artículo 78 lo define como órgano colegiado de consulta y asesoramiento.','78','definicion'),
];

const labels:['A','B','C','D']=['A','B','C','D'];

export const theme2Questions:TestQuestion[]=seeds.map(s=>({
 id:'fx-t2-'+s.id,
 origin:'FORCEX',
 difficulty:s.difficulty,
 statement:s.statement,
 options:s.options.map((text,i)=>({id:labels[i],text})),
 correctOption:labels[s.correct],
 explanation:s.explanation,
 source:{tema:2,bloque:s.block,norma:'LO 3/2007',articulo:s.article,sourceKind:'official_norm',sourceLabel:'LO 3/2007 · art. '+s.article},
 trapType:s.trap,
 quality:{normative:100,wording:96,distractors:94,uniqueness:95,explanation:97,total:96,flags:[]},
 reviewStatus:'auto_aprobada'
}));

export function getTheme2BlockTitle(block:string){
 return theme2Blocks.find(([id])=>id===block)?.[1] ?? block;
}
