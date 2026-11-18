import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part9';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block710:FxBlock={
 id:'7.10',short:'Relaciones paterno-filiales',title:'Patria potestad, representación y bienes de los hijos',norm:'Código Civil · Libro I · Título VII · Capítulos I a IV',range:'Artículos 154 a 171',
 intro:'El Título VII regula el ejercicio de la patria potestad, la representación del menor, la administración de sus bienes y las causas de extinción o privación. Hay que distinguir bien quién decide, cuándo es necesaria autorización judicial, qué actos quedan fuera de la representación paterna y qué plazos aparecen en materia patrimonial.',
 nav:[
  {id:'cc-art-154',label:'Arts. 154-155 · Contenido y deberes'},
  {id:'cc-art-156',label:'Arts. 156-157 · Ejercicio de la patria potestad'},
  {id:'cc-art-158',label:'Arts. 158-161 · Protección y relaciones personales'},
  {id:'cc-art-162',label:'Arts. 162-163 · Representación legal'},
  {id:'cc-art-164',label:'Arts. 164-168 · Bienes y administración'},
  {id:'cc-art-169',label:'Arts. 169-171 · Extinción y privación'}
 ],
 articles:[
  {id:'cc-art-154',label:'ARTÍCULOS 154-155',title:'Contenido de la patria potestad y deberes de los hijos',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Los hijos e hijas no emancipados están bajo la patria potestad de los progenitores. Se ejerce como responsabilidad parental, siempre en interés de los hijos, de acuerdo con su personalidad y respetando sus derechos y su integridad física y mental.',
   'Comprende velar por ellos, tenerlos en compañía, alimentarlos, educarlos y procurarles formación integral; representarlos y administrar sus bienes; y decidir su residencia habitual. Esta última sólo puede modificarse con el consentimiento de ambos progenitores o, en su defecto, con autorización judicial.',
   'Cuando tengan suficiente madurez, los hijos deben ser oídos antes de adoptar decisiones que les afecten. Los progenitores pueden recabar el auxilio de la autoridad en el ejercicio de su función.',
   'Los hijos deben obedecer a sus padres mientras estén bajo su potestad y respetarlos siempre. Mientras convivan con la familia contribuirán equitativamente, según sus posibilidades, al levantamiento de las cargas familiares.'
  ],keys:[
   {kind:'actor',text:'progenitores'},{kind:'term',text:'responsabilidad parental'},{kind:'trap',text:'siempre en interés de los hijos'},{kind:'term',text:'residencia habitual'},{kind:'actor',text:'ambos progenitores'},{kind:'trap',text:'autorización judicial en defecto de consentimiento'},{kind:'term',text:'ser oídos si tienen suficiente madurez'},{kind:'trap',text:'respetarles siempre'}
  ],exam:'En el art. 154 la residencia habitual no puede modificarse unilateralmente: consentimiento de ambos progenitores o autorización judicial.'},

  {id:'cc-art-156',label:'ARTÍCULOS 156-157',title:'Ejercicio conjunto, desacuerdos y progenitor menor no emancipado',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La patria potestad se ejerce conjuntamente por ambos progenitores o por uno con consentimiento expreso o tácito del otro. Son válidos los actos de uno solo conforme al uso social y las circunstancias, y también los realizados en situaciones de urgente necesidad.',
   'Cuando existe sentencia condenatoria o procedimiento penal por determinados delitos contra los hijos comunes menores o contra el otro progenitor, puede bastar el consentimiento de este último para la atención y asistencia psicológica de los menores, con información previa al otro. La regla también alcanza determinados supuestos de violencia de género acreditados por servicio especializado. Si el hijo es mayor de dieciséis años, se requiere en todo caso su consentimiento expreso.',
   'Si hay desacuerdo, cualquiera de los progenitores puede acudir a la autoridad judicial. Tras oír a ambos y al hijo si tiene suficiente madurez y, en todo caso, si es mayor de doce años, se atribuirá a uno la facultad de decidir. Si los desacuerdos son reiterados o existe causa que entorpezca gravemente el ejercicio, pueden distribuirse funciones o atribuirse total o parcialmente la patria potestad a uno de ellos; la medida no puede exceder de dos años.',
   'En defecto, ausencia o imposibilidad de uno de los progenitores, ejerce exclusivamente el otro. Si viven separados, la regla parte del progenitor con quien conviva el hijo, sin perjuicio de que la autoridad judicial pueda acordar ejercicio conjunto o distribución de funciones.',
   'El menor no emancipado que sea progenitor ejerce la patria potestad sobre sus propios hijos con asistencia de sus padres; a falta de ambos, de su tutor; y, en caso de desacuerdo o imposibilidad, con asistencia del Juez.'
  ],keys:[
   {kind:'actor',text:'ambos progenitores'},{kind:'trap',text:'consentimiento expreso o tácito'},{kind:'trap',text:'urgente necesidad'},{kind:'number',text:'mayor de 16 años: consentimiento expreso'},{kind:'number',text:'mayor de 12 años: audiencia en todo caso'},{kind:'number',text:'máximo 2 años'},{kind:'actor',text:'autoridad judicial'},{kind:'actor',text:'tutor'},{kind:'actor',text:'Juez'}
  ],note:'No mezcles los dos umbrales: 12 años aparece en la audiencia judicial por desacuerdo; 16 años, en el consentimiento para asistencia psicológica en los supuestos del art. 156.',trap:'La atribución judicial por desacuerdos reiterados no puede fijarse indefinidamente: el art. 156 impone un máximo de dos años.'},

  {id:'cc-art-158',label:'ARTÍCULOS 158-161',title:'Medidas de protección, guarda y relaciones personales',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'El Juez, de oficio o a instancia del propio hijo, de cualquier pariente o del Ministerio Fiscal, puede adoptar medidas para asegurar alimentos, evitar perturbaciones dañosas y prevenir la sustracción de menores.',
   'Entre las medidas frente a la sustracción figuran la prohibición de salida del territorio nacional salvo autorización judicial, la prohibición de expedir o la retirada del pasaporte y la exigencia de autorización judicial previa para cambiar el domicilio del menor. También pueden imponerse prohibiciones de aproximación o comunicación y suspensiones cautelares de patria potestad, guarda, visitas o comunicaciones.',
   'Si los progenitores viven separados y no llegan a un acuerdo, el Juez decide con cuál quedarán los hijos menores, siempre en beneficio de éstos, oyendo a quienes tengan suficiente juicio y, en todo caso, a los mayores de doce años.',
   'Los hijos menores tienen derecho a relacionarse con sus progenitores aunque éstos no ejerzan la patria potestad, salvo resolución judicial o decisión de la Entidad Pública en los casos legales. Tampoco pueden impedirse sin justa causa las relaciones con hermanos, abuelos y otros parientes o allegados.',
   'Respecto de menores en situación de desamparo, la Entidad Pública regula visitas y comunicaciones de progenitores, abuelos, hermanos, parientes y allegados. Puede suspenderlas temporalmente, de forma motivada y en interés del menor, previa audiencia de los afectados y del menor cuando proceda, con inmediata notificación al Ministerio Fiscal.'
  ],keys:[
   {kind:'actor',text:'Juez'},{kind:'actor',text:'propio hijo, cualquier pariente o Ministerio Fiscal'},{kind:'trap',text:'prohibición de salida salvo autorización judicial'},{kind:'term',text:'retirada del pasaporte'},{kind:'trap',text:'autorización judicial previa para cambio de domicilio'},{kind:'number',text:'mayores de 12 años'},{kind:'trap',text:'sin justa causa'},{kind:'actor',text:'Entidad Pública'},{kind:'actor',text:'Ministerio Fiscal'}
  ],exam:'El art. 158 no limita la iniciativa al Ministerio Fiscal: también puede actuar el Juez de oficio y a instancia del propio hijo o de cualquier pariente.'},

  {id:'cc-art-162',label:'ARTÍCULOS 162-163',title:'Representación legal y conflicto de intereses',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Los padres que ostentan la patria potestad representan legalmente a sus hijos menores no emancipados. Quedan fuera de esa representación los actos relativos a derechos de la personalidad que el hijo pueda ejercitar por sí según su madurez, los actos en que exista conflicto de intereses y los relativos a bienes excluidos de la administración paterna.',
   'Para contratos que obliguen al hijo a prestaciones personales se necesita su consentimiento previo si tiene suficiente juicio.',
   'Cuando los progenitores tengan un interés opuesto al del hijo no emancipado se nombra un defensor que lo represente en juicio y fuera de él. También procede respecto del menor emancipado cuando los progenitores deban completar su capacidad. Si el conflicto sólo afecta a uno de los progenitores, el otro representa al menor por ministerio de la ley, sin nombramiento especial.'
  ],keys:[
   {kind:'actor',text:'padres que ostentan la patria potestad'},{kind:'number',text:'3 excepciones a la representación'},{kind:'term',text:'derechos de la personalidad'},{kind:'trap',text:'conflicto de intereses'},{kind:'term',text:'prestaciones personales'},{kind:'term',text:'defensor'},{kind:'trap',text:'sin necesidad de especial nombramiento si el conflicto afecta sólo a uno'}
  ],note:'Una cosa es que exista conflicto con ambos progenitores y se nombre defensor; otra, que el conflicto sea sólo con uno: entonces representa el otro directamente.'},

  {id:'cc-art-164',label:'ARTÍCULOS 164-168',title:'Administración de bienes, frutos, autorización judicial y rendición de cuentas',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Los padres administran los bienes de los hijos con la misma diligencia que los propios y con las obligaciones de todo administrador. Se excluyen tres grupos: bienes adquiridos gratuitamente cuando el disponente haya excluido expresamente la administración paterna; bienes adquiridos por sucesión cuando quien ejerce la patria potestad fue justamente desheredado o indigno para suceder; y bienes adquiridos con trabajo o industria por el hijo mayor de dieciséis años, cuya administración ordinaria corresponde al propio hijo.',
   'Los frutos de los bienes del hijo y lo que éste adquiera con su trabajo o industria pertenecen siempre al hijo. No obstante, los padres pueden destinar parte de los frutos del menor conviviente al levantamiento de las cargas familiares en los términos del art. 165.',
   'Los padres no pueden renunciar a derechos de los que sean titulares los hijos ni enajenar o gravar determinados bienes sin causa justificada de utilidad o necesidad y autorización previa del Juez del domicilio, con audiencia del Ministerio Fiscal. También necesitan autorización judicial para repudiar una herencia o legado deferidos al hijo.',
   'No se exige autorización judicial si el menor ha cumplido dieciséis años y consiente en documento público; tampoco para enajenar valores mobiliarios cuando su importe se reinvierta en bienes o valores seguros.',
   'Si la administración paterna pone en peligro el patrimonio del hijo, el Juez puede adoptar medidas de seguridad, exigir caución o fianza o nombrar administrador, a petición del propio hijo, del Ministerio Fiscal o de cualquier pariente del menor.',
   'Al terminar la patria potestad, los hijos pueden exigir rendición de cuentas. La acción prescribe a los tres años. Si hubo pérdida o deterioro por dolo o culpa grave, los padres responden de los daños y perjuicios.'
  ],keys:[
   {kind:'number',text:'3 grupos excluidos de administración paterna'},{kind:'number',text:'mayor de 16 años'},{kind:'actor',text:'Juez del domicilio'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'trap',text:'utilidad o necesidad + autorización judicial'},{kind:'trap',text:'consentimiento en documento público'},{kind:'term',text:'caución o fianza'},{kind:'number',text:'3 años para rendición de cuentas'},{kind:'trap',text:'dolo o culpa grave'}
  ],exam:'Dos cifras deben quedar separadas: 16 años para determinadas excepciones patrimoniales; 3 años para la acción de rendición de cuentas.',trap:'Que un bien sea del hijo no significa que siempre lo administre él. Propiedad, frutos y administración son planos distintos.'},

  {id:'cc-art-169',label:'ARTÍCULOS 169-171',title:'Extinción, privación y recuperación de la patria potestad',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La patria potestad se acaba por muerte o declaración de fallecimiento de los padres o del hijo, por emancipación y por adopción del hijo.',
   'Cualquiera de los progenitores puede ser privado total o parcialmente de la patria potestad por sentencia fundada en el incumplimiento de sus deberes o dictada en causa criminal o matrimonial. Los Tribunales pueden acordar su recuperación, en beneficio e interés del hijo, cuando haya cesado la causa de la privación.',
   'El artículo 171 está suprimido desde 2021. No debe estudiarse como norma vigente.'
  ],keys:[
   {kind:'number',text:'3 causas del art. 169'},{kind:'trap',text:'privación total o parcial'},{kind:'actor',text:'Tribunales'},{kind:'trap',text:'recuperación cuando cese la causa'},{kind:'trap',text:'art. 171 suprimido'}
  ],exam:'Extinción y privación no son lo mismo: el art. 169 enumera causas de terminación; el art. 170 regula una privación judicial que puede ser total o parcial y posteriormente recuperarse.'}
 ],
 vocabulary:[
  {term:'Patria potestad',meaning:'Responsabilidad parental sobre hijos no emancipados, ejercida en su interés y con respeto a sus derechos.',ref:'Art. 154'},
  {term:'Responsabilidad parental',meaning:'Expresión usada por el Código para definir la naturaleza funcional de la patria potestad.',ref:'Art. 154'},
  {term:'Defensor',meaning:'Persona nombrada para representar al menor cuando existe conflicto de intereses con sus progenitores en los términos del art. 163.',ref:'Art. 163'},
  {term:'Caución o fianza',meaning:'Garantía que puede exigir el Juez si la administración paterna pone en riesgo el patrimonio del hijo.',ref:'Art. 167'},
  {term:'Beneficio de inventario',meaning:'Forma de aceptación de herencia que limita la responsabilidad a los bienes hereditarios; aparece como consecuencia de la denegación judicial para repudiar en el art. 166.',ref:'Art. 166'},
  {term:'Desamparo',meaning:'Situación de protección pública a la que remiten los arts. 158 y 161 y que se desarrolla en el capítulo siguiente.',ref:'Arts. 158 y 161'}
 ],
 comparison:{headers:['Materia','Regla','Dato que no debes intercambiar'],rows:[
  ['Residencia habitual del menor','Ambos progenitores o autorización judicial','Art. 154'],
  ['Desacuerdo en patria potestad','Decide la autoridad judicial tras las audiencias legalmente previstas','12 años = audiencia en todo caso'],
  ['Asistencia psicológica en supuesto art. 156','Puede bastar consentimiento del otro progenitor','>16 años = consentimiento expreso del hijo'],
  ['Conflicto de intereses','Defensor si afecta a ambos; representa el otro si sólo afecta a uno','Art. 163'],
  ['Bienes del hijo mayor de 16 adquiridos por trabajo','Administración ordinaria por el hijo','16 años'],
  ['Rendición de cuentas','Acción al terminar la patria potestad','3 años'],
  ['Privación de patria potestad','Total o parcial, por sentencia','Puede recuperarse si cesa la causa']
 ]},
 numbers:[
  {value:'12 años',meaning:'Audiencia del hijo en todo caso en los supuestos previstos de desacuerdo/cuidado'},
  {value:'16 años',meaning:'Consentimiento expreso para asistencia psicológica en art. 156 y reglas patrimoniales de arts. 164/166'},
  {value:'2 años',meaning:'Máximo de la medida por desacuerdos reiterados del art. 156'},
  {value:'3 excepciones',meaning:'Representación legal del art. 162'},
  {value:'3 grupos',meaning:'Bienes excluidos de administración paterna en art. 164'},
  {value:'3 años',meaning:'Prescripción de la acción de rendición de cuentas del art. 168'},
  {value:'3 causas',meaning:'Extinción de patria potestad del art. 169'}
 ],
 review:[
  'Patria potestad: interés del hijo, respeto a derechos e integridad y ejercicio en los términos del art. 154.',
  'Cambio de residencia habitual: consentimiento de ambos progenitores o autorización judicial.',
  'Desacuerdos reiterados: la medida judicial del art. 156 nunca puede exceder de dos años.',
  'Art. 158: medidas de alimentos, anti-sustracción, aproximación, comunicación y suspensión cautelar.',
  'Art. 162: la representación paterna tiene tres grupos de excepciones.',
  'Art. 163: conflicto con ambos progenitores = defensor; conflicto con uno = representa el otro.',
  'Art. 164: tres categorías quedan fuera de la administración paterna.',
  'Art. 166: autorización judicial como regla para actos patrimoniales especialmente relevantes, con excepciones tasadas.',
  'Art. 168: rendición de cuentas; acción de tres años; responsabilidad por dolo o culpa grave.',
  'Art. 169: muerte/declaración de fallecimiento, emancipación o adopción.',
  'Art. 170: privación total o parcial por sentencia y posible recuperación.',
  'Art. 171: suprimido.'
 ],
 questions:[
  q('¿Quién puede modificar ordinariamente la residencia habitual de un menor sujeto a patria potestad?',['Uno cualquiera de los progenitores.','Ambos progenitores de común acuerdo; en defecto, la autoridad judicial.','Únicamente el Ministerio Fiscal.','El propio menor en todo caso.'],1,'El art. 154 exige consentimiento de ambos progenitores o, en su defecto, autorización judicial.','Art. 154'),
  q('El deber de los hijos de respetar a sus padres se mantiene:',['Sólo hasta los 16 años.','Sólo mientras convivan con ellos.','Siempre.','Hasta la emancipación exclusivamente.'],2,'El art. 155 distingue obedecer mientras estén bajo potestad y respetar siempre.','Art. 155'),
  q('En el ejercicio ordinario de la patria potestad, el consentimiento del otro progenitor puede ser:',['Sólo escrito.','Sólo expreso.','Expreso o tácito.','Siempre judicial.'],2,'El art. 156 admite consentimiento expreso o tácito.','Art. 156'),
  q('En los desacuerdos reiterados del art. 156, la medida judicial no puede exceder de:',['6 meses.','1 año.','2 años.','4 años.'],2,'El límite máximo es de dos años.','Art. 156'),
  q('Para asistencia psicológica en los supuestos especiales del art. 156, si el hijo es mayor de 16 años:',['Basta siempre el consentimiento del progenitor conviviente.','Se necesita en todo caso el consentimiento expreso del hijo.','Decide el Ministerio Fiscal.','No puede prestarse asistencia.'],1,'El propio artículo exige el consentimiento expreso del mayor de dieciséis años.','Art. 156'),
  q('El menor no emancipado que ejerce patria potestad sobre sus hijos lo hace, con carácter general:',['Sin asistencia alguna.','Con asistencia de sus padres.','Con asistencia exclusiva del Ministerio Fiscal.','Sólo después de autorización del Registro Civil.'],1,'El art. 157 parte de la asistencia de sus padres.','Art. 157'),
  q('¿Quién NO aparece expresamente entre quienes pueden instar medidas del art. 158?',['El propio hijo.','Cualquier pariente.','El Ministerio Fiscal.','Cualquier vecino.'],3,'El art. 158 menciona al propio hijo, cualquier pariente y Ministerio Fiscal, además de la actuación de oficio del Juez.','Art. 158'),
  q('Para prevenir la sustracción de un menor, el art. 158 permite:',['Prohibir su salida del territorio nacional salvo autorización judicial.','Retirar definitivamente la nacionalidad.','Suspender automáticamente la filiación.','Imponer siempre prisión al progenitor.'],0,'La prohibición de salida es una de las medidas expresamente previstas.','Art. 158'),
  q('Si los padres separados no acuerdan con quién quedarán los hijos menores:',['Decide el Ministerio Fiscal.','Decide el Juez en beneficio de los hijos.','Decide automáticamente el progenitor de mayor edad.','Decide el Registro Civil.'],1,'Así lo dispone el art. 159.','Art. 159'),
  q('Las relaciones del menor con hermanos, abuelos y otros parientes:',['Pueden impedirse libremente.','No pueden impedirse sin justa causa.','Exigen siempre sentencia previa.','Sólo existen si ambos progenitores consienten.'],1,'El art. 160 exige justa causa para impedirlas.','Art. 160'),
  q('En menores en desamparo, ¿quién regula las visitas y comunicaciones del art. 161?',['El Ayuntamiento.','La Entidad Pública competente en protección de menores.','El Registro Civil.','El centro escolar.'],1,'El art. 161 atribuye esta función a la Entidad Pública competente.','Art. 161'),
  q('¿Cuál de estos actos queda fuera de la representación legal paterna del art. 162?',['Actos relativos a derechos de la personalidad que el hijo pueda ejercer por sí según su madurez.','Cualquier compra ordinaria.','Toda actuación registral.','Todo contrato del menor sin excepción.'],0,'Es una de las excepciones expresas del art. 162.','Art. 162'),
  q('Si existe conflicto de intereses únicamente con uno de los progenitores:',['Siempre se nombra defensor.','Representa al menor el otro progenitor por ley.','El menor queda sin representación.','Representa necesariamente el Ministerio Fiscal.'],1,'El otro progenitor representa sin necesidad de nombramiento especial.','Art. 163'),
  q('Los bienes adquiridos con su trabajo por un hijo mayor de 16 años:',['Son siempre administrados por los padres.','Quedan fuera de la administración paterna ordinaria en los términos del art. 164.','Pasan a ser bienes familiares.','Exigen administrador judicial obligatorio.'],1,'El art. 164 atribuye al hijo los actos de administración ordinaria sobre esos bienes.','Art. 164'),
  q('Para repudiar una herencia deferida al hijo, los padres:',['Pueden hacerlo libremente.','Necesitan autorización judicial.','Necesitan sólo autorización del Ministerio Fiscal.','No pueden repudiarla en ningún caso.'],1,'El art. 166 exige autorización judicial.','Art. 166'),
  q('Una excepción a la autorización judicial del art. 166 existe cuando el menor:',['Ha cumplido 14 años y consiente verbalmente.','Ha cumplido 16 años y consiente en documento público.','Ha cumplido 15 años y firma con un testigo.','Está próximo a emanciparse.'],1,'La excepción exige 16 años y consentimiento en documento público.','Art. 166'),
  q('La acción para exigir rendición de cuentas de la administración paterna prescribe a los:',['1 año.','2 años.','3 años.','5 años.'],2,'El art. 168 fija tres años.','Art. 168'),
  q('¿Cuál NO es una causa de extinción del art. 169?',['La emancipación.','La adopción del hijo.','La muerte o declaración de fallecimiento.','La separación de hecho de los progenitores.'],3,'La separación de hecho no figura entre las tres causas del art. 169.','Art. 169'),
  q('La privación de patria potestad del art. 170 puede ser:',['Sólo total.','Sólo temporal.','Total o parcial.','Únicamente voluntaria.'],2,'La ley permite privación total o parcial por sentencia.','Art. 170'),
  q('El artículo 171 del Código Civil vigente está:',['En vigor sin cambios.','Suspendido temporalmente.','Suprimido.','Reservado sólo a adopción internacional.'],2,'Fue suprimido con efectos de septiembre de 2021.','Art. 171')
 ],
 previous:'/app/temario/tema-7/7-9',next:'/app/temario/tema-7/7-11'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-10':b.next})),block710];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
