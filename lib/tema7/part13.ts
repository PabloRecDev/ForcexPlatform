import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part12';

const BOE='https://www.boe.es/eli/es/rd/1889/07/24/(1)/con/20250103';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block713:FxBlock={
 id:'7.13',
 short:'Tutela y guarda de menores',
 title:'Tutela, defensor judicial y guarda de hecho del menor',
 norm:'Código Civil · Libro I · Título IX',
 range:'Artículos 199 a 238',
 intro:'El Título IX distingue tres figuras: tutela, defensor judicial y guarda de hecho del menor. La parte más densa es la tutela: constitución, nombramiento, prohibiciones, ejercicio y rendición de cuentas. Conviene seguir el orden del Código y asociar cada plazo a su trámite concreto.',
 nav:[
  {id:'cc-art-199',label:'Arts. 199-210 · Constitución y control'},
  {id:'cc-art-211',label:'Arts. 211-223 · Nombramiento y pluralidad de tutores'},
  {id:'cc-art-224',label:'Arts. 224-230 · Ejercicio de la tutela'},
  {id:'cc-art-231',label:'Arts. 231-234 · Extinción y cuentas'},
  {id:'cc-art-235',label:'Arts. 235-236 · Defensor judicial'},
  {id:'cc-art-237',label:'Arts. 237-238 · Guarda de hecho'}
 ],
 articles:[
  {
   id:'cc-art-199',label:'ARTÍCULOS 199-205',title:'Quién queda sujeto a tutela y reglas fijadas por los progenitores',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Quedan sujetos a tutela los menores no emancipados que estén en situación de desamparo y los menores no emancipados que no se encuentren sujetos a patria potestad.',
    'La tutela es un deber: se ejerce en beneficio del menor y bajo la salvaguarda de la autoridad judicial. Las medidas de protección del artículo 158 pueden acordarse también en estos supuestos.',
    'Los progenitores pueden designar tutor en testamento o documento público notarial, establecer órganos de fiscalización y ordenar disposiciones sobre la persona o los bienes de sus hijos menores. Estas previsiones vinculan a la autoridad judicial salvo que el interés superior del menor aconseje otra cosa; si se aparta de ellas, debe motivarlo.',
    'Si existen disposiciones de ambos progenitores, se aplican conjuntamente en lo compatible. Si son incompatibles, decide la autoridad judicial atendiendo al interés superior del menor.',
    'Las disposiciones tutelares hechas por quien, al adoptarlas, estuviera privado de la patria potestad son ineficaces. Quien atribuya gratuitamente bienes a un menor puede, además, fijar reglas para su administración y designar administrador; lo no atribuido a éste corresponde al tutor.'
   ],
   keys:[
    {kind:'number',text:'2 grupos sujetos a tutela'},{kind:'actor',text:'autoridad judicial'},{kind:'actor',text:'progenitores'},{kind:'term',text:'testamento o documento público notarial'},{kind:'trap',text:'vinculan salvo interés superior del menor'},{kind:'trap',text:'ineficacia si el disponente estaba privado de patria potestad'}
   ],
   note:'La tutela del menor no se limita al desamparo: el art. 199 incluye también al menor no emancipado que, sencillamente, no está sujeto a patria potestad.'
  },
  {
   id:'cc-art-206',label:'ARTÍCULOS 206-210',title:'Promoción, constitución y vigilancia de la tutela',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Deben promover la constitución de la tutela los parientes llamados a ella y la persona física o jurídica bajo cuya guarda se encuentre el menor, desde que conozcan el hecho que la motive. Si omiten ese deber, responden solidariamente de los daños y perjuicios causados.',
    'Cualquier persona puede comunicar al Ministerio Fiscal o a la autoridad judicial el hecho determinante de la tutela.',
    'La tutela se constituye por la autoridad judicial mediante expediente de jurisdicción voluntaria.',
    'El Ministerio Fiscal vigila el ejercicio de la tutela. Puede actuar de oficio o a instancia del menor o de cualquier interesado y exigir al tutor información sobre la situación del menor y sobre la administración.',
    'La autoridad judicial puede fijar medidas de vigilancia y control al constituir la tutela o posteriormente, y también requerir información al tutor en cualquier momento.'
   ],
   keys:[
    {kind:'actor',text:'parientes llamados a la tutela'},{kind:'actor',text:'persona física o jurídica guardadora'},{kind:'trap',text:'responsabilidad solidaria por no promoverla'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'actor',text:'autoridad judicial'},{kind:'term',text:'jurisdicción voluntaria'},{kind:'trap',text:'control en cualquier momento'}
   ]
  },
  {
   id:'cc-art-211',label:'ARTÍCULOS 211-217',title:'Capacidad para ser tutor, preferencia e inhabilidades',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Puede ser tutor una persona física que, a juicio de la autoridad judicial, reúna aptitud suficiente y no incurra en causa de inhabilidad. También pueden serlo fundaciones y otras personas jurídicas sin ánimo de lucro, públicas o privadas, si entre sus fines está la protección y asistencia de menores.',
    'Para el nombramiento se prefiere primero a la persona o personas designadas por los progenitores en testamento o documento público notarial y, después, al ascendiente o hermano que designe la autoridad judicial. Este orden puede alterarse o incluso dejarse de lado mediante resolución motivada cuando lo exija el interés superior del menor.',
    'Si faltan las personas anteriores, se nombra a quien, por sus relaciones con el tutelado y atendiendo al interés de éste, resulte más idóneo. Si hay varios hermanos necesitados de tutor, se procurará que recaiga el nombramiento en una misma persona.',
    'No pueden ser tutores quienes estén privados o suspendidos en el ejercicio de la patria potestad o de derechos de guarda y protección, ni quienes hayan sido legalmente removidos de una tutela, curatela o guarda anterior.',
    'La autoridad judicial tampoco puede nombrar a quien hubiera sido excluido por los progenitores, a quien tenga una condena firme incompatible con un correcto desempeño, a determinados administradores afectados por un procedimiento concursal, a quien resulte responsable de un concurso culpable salvo tutela sólo de la persona, ni a quien tenga conflicto de intereses con el menor.'
   ],
   keys:[
    {kind:'actor',text:'personas físicas'},{kind:'actor',text:'personas jurídicas sin ánimo de lucro'},{kind:'number',text:'2 niveles de preferencia del art. 213'},{kind:'trap',text:'el orden puede alterarse por interés superior del menor'},{kind:'trap',text:'privación/suspensión de patria potestad'},{kind:'trap',text:'conflicto de intereses'}
   ],
   exam:'En el art. 213 no existe una lista larga de familiares: la preferencia legal vigente se concentra en la designación hecha por los progenitores y, después, en el ascendiente o hermano que escoja la autoridad judicial.'
  },
  {
   id:'cc-art-218',label:'ARTÍCULOS 218-223',title:'Uno o varios tutores, tutela pública y remoción',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'La regla es un solo tutor. Puede haber varios cuando convenga separar tutor de la persona y tutor de los bienes, cuando se considere conveniente que actúe también el cónyuge o pareja del tutor designado para los hijos de un hermano, o cuando los progenitores hayan nombrado más de un tutor para actuar conjuntamente.',
    'Si los progenitores lo previeron expresamente, los varios tutores pueden ejercer solidariamente. En otro caso actúan conjuntamente y es válido lo acordado por la mayoría. Si no hay acuerdo, resuelve la autoridad judicial después de oírlos y de oír al tutelado si tiene suficiente madurez; la resolución no admite ulterior recurso. Los desacuerdos reiterados pueden llevar a reorganizar la tutela o a nombrar nuevo tutor.',
    'Cuando existe oposición de intereses de uno de los tutores en un acto concreto, puede actuar el otro o los restantes. Si cesa uno de varios tutores, los demás continúan salvo que el nombramiento hubiera dispuesto otra cosa.',
    'La tutela del menor en situación de desamparo corresponde por ministerio de la ley a la Entidad Pública de protección de menores. Aun así, puede nombrarse tutor ordinario si existe una persona física adecuada para asumirla en interés del menor.',
    'Las causas y procedimientos de remoción y excusa se remiten a la regulación de la curatela. El menor con suficiente madurez puede pedir la remoción; su opinión debe ser tenida en cuenta y, si es mayor de doce años, ha de ser oído.'
   ],
   keys:[
    {kind:'trap',text:'regla general: un solo tutor'},{kind:'number',text:'3 excepciones a la regla de un solo tutor'},{kind:'term',text:'ejercicio solidario'},{kind:'term',text:'ejercicio conjunto'},{kind:'actor',text:'Entidad Pública'},{kind:'actor',text:'autoridad judicial'},{kind:'number',text:'mayor de 12 años: audiencia en todo caso'}
   ],
   note:'“Solidario” y “conjunto” no son sinónimos. La solidaridad exige que los progenitores la hayan previsto expresamente; de lo contrario, rige el ejercicio conjunto.'
  },
  {
   id:'cc-art-224',label:'ARTÍCULOS 224-230',title:'Ejercicio del cargo: representación, deberes, prohibiciones y retribución',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Las normas de la curatela se aplican supletoriamente a la tutela. El tutor representa al menor, salvo en los actos que éste pueda realizar por sí solo o para los que únicamente necesite asistencia.',
    'El tutor no puede recibir liberalidades del tutelado o de sus causahabientes mientras no se apruebe definitivamente su gestión; tampoco puede representarlo en un acto en el que exista conflicto de intereses ni comprarle bienes a título oneroso o transmitirle bienes por ese mismo título.',
    'El cargo se ejerce en interés del menor, respetando su personalidad y sus derechos. El tutor puede pedir auxilio de la autoridad cuando lo necesite.',
    'Entre sus obligaciones están velar por el menor y procurarle alimentos, educarlo y darle formación integral, promover su inserción social, administrar el patrimonio con diligencia, informar anualmente a la autoridad judicial y rendir cuenta anual de la administración, además de oír al menor antes de las decisiones que le afecten.',
    'El tutor tiene derecho a retribución cuando el patrimonio del menor lo permita y al reembolso de gastos justificados. La autoridad judicial fija, en principio, cuantía y forma de percepción atendiendo al trabajo y al valor y rentabilidad de los bienes, sin perjuicio de las previsiones de los progenitores.',
    'Quien sufra daños en el ejercicio de una función tutelar, sin culpa por su parte y sin poder obtener resarcimiento por otro medio, puede ser indemnizado con cargo a los bienes del tutelado.'
   ],
   keys:[
    {kind:'term',text:'aplicación supletoria de la curatela'},{kind:'actor',text:'tutor'},{kind:'number',text:'3 prohibiciones del art. 226'},{kind:'trap',text:'conflicto de intereses'},{kind:'number',text:'información y cuenta anual'},{kind:'actor',text:'autoridad judicial'},{kind:'trap',text:'retribución sólo si el patrimonio del menor lo permite'}
   ]
  },
  {
   id:'cc-art-231',label:'ARTÍCULOS 231-234',title:'Extinción de la tutela y rendición final de cuentas',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'La tutela termina por mayoría de edad, emancipación o beneficio de la mayoría de edad; por adopción; por muerte o declaración de fallecimiento del menor; y cuando se recupera la patria potestad o desaparece la causa que impedía ejercerla.',
    'Al cesar, el tutor debe rendir ante la autoridad judicial la cuenta general justificada de su administración en tres meses. El plazo puede prorrogarse por el tiempo necesario si existe justa causa.',
    'La acción para exigir esa rendición prescribe a los cinco años, contados desde que termina el plazo para presentar la cuenta. La aprobación judicial no impide otras acciones recíprocas derivadas de la tutela.',
    'Los gastos de la rendición son a cargo del patrimonio de quien estuvo sujeto a tutela. El saldo de la cuenta devenga interés legal: si es favorable al tutor, desde el requerimiento de pago y previa restitución de bienes; si es contrario al tutor, después de transcurrir tres meses desde la aprobación de la cuenta.',
    'El tutor responde por los daños causados al menor por culpa o negligencia. La acción de responsabilidad prescribe a los tres años desde la rendición final de cuentas.'
   ],
   keys:[
    {kind:'number',text:'4 causas de extinción'},{kind:'number',text:'3 meses para cuenta general'},{kind:'number',text:'5 años para exigir la rendición'},{kind:'number',text:'3 meses para interés del saldo contra tutor'},{kind:'number',text:'3 años para responsabilidad'},{kind:'term',text:'cuenta general justificada'}
   ],
   note:'Hay dos plazos de prescripción distintos: cinco años para exigir la rendición de la cuenta y tres años para reclamar responsabilidad por daños tras la rendición final.'
  },
  {
   id:'cc-art-235',label:'ARTÍCULOS 235-236',title:'Defensor judicial del menor',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Se nombra defensor judicial cuando exista conflicto de intereses entre el menor y sus representantes legales y la ley no ofrezca otra solución; cuando el tutor no pueda desempeñar temporalmente sus funciones; y cuando el menor emancipado necesite el complemento de capacidad de los artículos 247 y 248 y quien deba prestarlo no pueda hacerlo o tenga conflicto de intereses.',
    'Al defensor judicial del menor se le aplican las normas del defensor judicial de las personas con discapacidad. Debe actuar en interés del menor, de acuerdo con su personalidad y respetando sus derechos.'
   ],
   keys:[
    {kind:'number',text:'3 supuestos de nombramiento'},{kind:'term',text:'conflicto de intereses'},{kind:'term',text:'complemento de capacidad'},{kind:'trap',text:'aplicación de las normas del defensor judicial de personas con discapacidad'}
   ]
  },
  {
   id:'cc-art-237',label:'ARTÍCULOS 237-238',title:'Guarda de hecho del menor',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Si la autoridad judicial conoce la existencia de un guardador de hecho, puede exigirle información sobre la persona, los bienes del menor y su actuación, y establecer medidas de control y vigilancia.',
    'Mientras subsista la guarda de hecho y hasta que se constituya, si procede, una medida de protección adecuada, pueden atribuirse judicialmente facultades tutelares al guardador. También puede constituirse acogimiento temporal, siendo acogedores los propios guardadores.',
    'La mera existencia de guarda de hecho no equivale por sí sola a desamparo. Para declararlo deben concurrir además los presupuestos objetivos de falta de asistencia del artículo 172.',
    'Fuera del desamparo, el guardador de hecho puede promover la privación o suspensión de la patria potestad, la remoción de la tutela o el nombramiento de tutor. A esta guarda se aplican supletoriamente las normas de la guarda de hecho de las personas con discapacidad.'
   ],
   keys:[
    {kind:'actor',text:'autoridad judicial'},{kind:'term',text:'guardador de hecho'},{kind:'term',text:'facultades tutelares cautelares'},{kind:'term',text:'acogimiento temporal'},{kind:'trap',text:'guarda de hecho no equivale automáticamente a desamparo'},{kind:'term',text:'aplicación supletoria'}
   ]
  }
 ],
 vocabulary:[
  {term:'Delación de la tutela',meaning:'Determinación de la persona llamada a ejercer el cargo de tutor.',ref:'Arts. 211-223'},
  {term:'Tutor dativo',meaning:'Tutor designado por la autoridad judicial al margen de una designación parental previa, según las reglas legales.',ref:'Arts. 213-214'},
  {term:'Ejercicio solidario',meaning:'Régimen excepcional en el que varios tutores pueden actuar con las facultades previstas de forma no necesariamente conjunta, cuando así se haya dispuesto expresamente.',ref:'Art. 219'},
  {term:'Rendición de cuentas',meaning:'Obligación del tutor de justificar la administración, anualmente y al cesar en el cargo.',ref:'Arts. 228 y 232'},
  {term:'Defensor judicial',meaning:'Figura temporal para resolver conflictos de intereses o suplir determinadas imposibilidades de representación.',ref:'Arts. 235-236'},
  {term:'Guarda de hecho',meaning:'Situación de cuidado efectivo del menor al margen de una tutela formalmente constituida.',ref:'Arts. 237-238'}
 ],
 comparison:{
  headers:['Figura','Cuándo aparece','Rasgo principal'],
  rows:[
   ['Tutela','Menor no emancipado en los supuestos del art. 199','Representación y protección estable bajo control judicial'],
   ['Defensor judicial','Conflicto o imposibilidad puntual','Intervención concreta o transitoria'],
   ['Guarda de hecho','Cuidado efectivo sin tutela formal','Puede dar lugar a control judicial y medidas cautelares']
  ]
 },
 numbers:[
  {value:'2',meaning:'Supuestos generales de menores sujetos a tutela (art. 199).'},
  {value:'3',meaning:'Excepciones a la regla de tutor único (art. 218).'},
  {value:'12 años',meaning:'Audiencia obligatoria en la remoción del tutor cuando el menor supera esa edad (art. 223).'},
  {value:'Anual',meaning:'Información sobre situación y cuenta de administración del tutor (art. 228).'},
  {value:'3 meses',meaning:'Plazo ordinario para rendir la cuenta general al cesar (art. 232).'},
  {value:'5 años',meaning:'Prescripción para exigir la rendición de la cuenta general (art. 232).'},
  {value:'3 años',meaning:'Prescripción de la responsabilidad del tutor por daños tras la rendición final (art. 234).'},
  {value:'3',meaning:'Supuestos de defensor judicial del menor (art. 235).'}
 ],
 review:[
  'La tutela alcanza a menores no emancipados en desamparo y a menores no emancipados no sujetos a patria potestad.',
  'Las designaciones parentales vinculan, pero el interés superior del menor puede justificar apartarse de ellas mediante resolución motivada.',
  'La tutela se constituye judicialmente y queda bajo vigilancia del Ministerio Fiscal y de la autoridad judicial.',
  'Regla de nombramiento: designado por progenitores; después, ascendiente o hermano elegido judicialmente.',
  'Regla de ejercicio: un tutor. Las excepciones del art. 218 deben conocerse.',
  'El art. 226 contiene tres prohibiciones claras del tutor.',
  'El tutor informa y rinde cuenta de su administración cada año.',
  'Al terminar: cuenta general en 3 meses; acción para exigirla, 5 años; responsabilidad por daños, 3 años desde la rendición final.',
  'Defensor judicial y guarda de hecho no son modalidades de tutela.'
 ],
 questions:[
  q('¿Quién queda sujeto a tutela conforme al art. 199?',['Todo menor de edad.','Los menores no emancipados en desamparo y los menores no emancipados no sujetos a patria potestad.','Sólo los menores huérfanos.','Los menores emancipados sin progenitores.'],1,'El art. 199 contiene esos dos supuestos.','Art. 199'),
  q('Las funciones tutelares son:',['Un derecho renunciable del tutor.','Un deber ejercido en beneficio del tutelado y bajo salvaguarda judicial.','Una función exclusivamente administrativa.','Una facultad del Ministerio Fiscal.'],1,'Así las define el art. 200.','Art. 200'),
  q('Los progenitores pueden designar tutor:',['Sólo por testamento.','Sólo ante el Registro Civil.','En testamento o documento público notarial.','Únicamente por resolución judicial.'],2,'El art. 201 admite testamento y documento público notarial.','Art. 201'),
  q('¿Puede la autoridad judicial apartarse del tutor designado por los progenitores?',['Nunca.','Sí, si el interés superior del menor exige otra cosa y lo motiva.','Sólo con autorización del Ministerio Fiscal.','Sólo si el tutor renuncia.'],1,'El art. 202 permite apartarse por interés superior del menor mediante resolución motivada.','Art. 202'),
  q('¿Quién está obligado a promover la tutela al conocer el hecho que la motiva?',['Sólo el Ministerio Fiscal.','Los parientes llamados a ella y quien tenga al menor bajo su guarda.','Cualquier vecino del menor.','Sólo la Entidad Pública.'],1,'Es la obligación del art. 206.','Art. 206'),
  q('La tutela se constituye:',['Por resolución administrativa.','Por la autoridad judicial mediante jurisdicción voluntaria.','Por acuerdo del Ministerio Fiscal.','Automáticamente en todos los casos.'],1,'El art. 208 remite al expediente de jurisdicción voluntaria.','Art. 208'),
  q('La tutela se ejerce bajo vigilancia de:',['La Entidad Pública exclusivamente.','El Ministerio Fiscal.','El Registro Civil.','Los progenitores del menor.'],1,'Lo establece el art. 209.','Art. 209'),
  q('En el orden del art. 213, ¿quién ocupa el primer lugar?',['El ascendiente de más edad.','El hermano mayor.','La persona o personas designadas por los progenitores.','La Entidad Pública.'],2,'La designación parental ocupa el primer lugar.','Art. 213'),
  q('¿Puede alterarse el orden de preferencia para nombrar tutor?',['No.','Sí, de forma motivada, si lo exige el interés superior del menor.','Sólo a petición del tutor.','Sólo si hay dos hermanos.'],1,'El propio art. 213 permite la alteración excepcional y motivada.','Art. 213'),
  q('Como regla general, la tutela se ejerce por:',['Dos tutores.','Un solo tutor.','Tres tutores.','La Entidad Pública y un tutor conjuntamente.'],1,'El art. 218 parte de un solo tutor.','Art. 218'),
  q('Si varios tutores deben actuar conjuntamente y no hay previsión de solidaridad, será válido:',['Sólo lo acordado por unanimidad.','Lo acordado por el mayor número.','Lo decidido por el tutor más antiguo.','Lo decidido por el Ministerio Fiscal.'],1,'El art. 219 valida el acuerdo del mayor número.','Art. 219'),
  q('La tutela de un menor en desamparo corresponde, por ministerio de la ley:',['Al Ministerio Fiscal.','A la Entidad Pública de protección de menores.','Al pariente más próximo en todo caso.','Al alcalde.'],1,'Es la regla del art. 222.','Art. 222'),
  q('Un menor mayor de doce años cuya remoción de tutor se tramite:',['No tiene que ser oído.','Será oído en todo caso.','Sólo será oído si lo pide el Ministerio Fiscal.','Sólo puede declarar por escrito.'],1,'El art. 223 exige audiencia si es mayor de doce años.','Art. 223'),
  q('El tutor representa al menor:',['En todos los actos sin excepción.','Salvo los actos que el menor pueda realizar solo o para los que sólo precise asistencia.','Sólo en asuntos patrimoniales.','Únicamente con autorización judicial previa.'],1,'Es la regla del art. 225.','Art. 225'),
  q('¿Cuál NO es una prohibición del art. 226?',['Recibir determinadas liberalidades antes de aprobarse su gestión.','Representar al menor existiendo conflicto de intereses.','Comprar bienes del tutelado a título oneroso.','Cobrar una retribución judicialmente fijada cuando el patrimonio lo permita.'],3,'La retribución está admitida por el art. 229; las otras tres conductas pertenecen al art. 226.','Arts. 226 y 229'),
  q('¿Con qué periodicidad debe el tutor informar sobre la situación del menor y rendir cuenta de la administración?',['Mensualmente.','Semestralmente.','Anualmente.','Sólo al cesar.'],2,'El art. 228 establece información y cuenta anual.','Art. 228'),
  q('Al cesar el tutor, la cuenta general debe rendirse ordinariamente en:',['1 mes.','3 meses.','6 meses.','1 año.'],1,'El art. 232 fija tres meses, prorrogables por justa causa.','Art. 232'),
  q('La acción para exigir la rendición de la cuenta general prescribe a los:',['2 años.','3 años.','5 años.','10 años.'],2,'El art. 232 establece cinco años.','Art. 232'),
  q('La acción de responsabilidad contra el tutor por daños prescribe:',['A los 3 años desde la rendición final de cuentas.','A los 5 años desde el nombramiento.','Al año desde la mayoría de edad.','No prescribe.'],0,'El art. 234 fija tres años desde la rendición final de cuentas.','Art. 234'),
  q('¿Cuándo procede nombrar defensor judicial del menor?',['Sólo si fallece el tutor.','En los tres supuestos del art. 235: conflicto, inactividad del tutor y determinados complementos de capacidad del emancipado.','Siempre que exista guarda de hecho.','Sólo por conflicto con el Ministerio Fiscal.'],1,'El art. 235 contiene tres supuestos.','Art. 235'),
  q('La existencia de un guardador de hecho:',['Produce automáticamente la declaración de desamparo.','No equivale por sí sola a desamparo; deben concurrir además los presupuestos del art. 172.','Extingue siempre la patria potestad.','Impide nombrar tutor.'],1,'El art. 237 exige además los presupuestos objetivos de falta de asistencia.','Art. 237'),
  q('A la guarda de hecho del menor se aplican supletoriamente:',['Las normas de adopción.','Las normas de guarda de hecho de las personas con discapacidad.','Las normas de ausencia.','Las normas de emancipación.'],1,'Así lo dispone el art. 238.','Art. 238')
 ],
 previous:'/app/temario/tema-7/7-12',next:'/app/temario/tema-7/7-14'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-13':b.next})),block713];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
