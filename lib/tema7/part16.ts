import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part15';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block716:FxBlock={
 id:'7.16',
 short:'Medidas voluntarias y poderes preventivos',
 title:'Medidas voluntarias de apoyo. Poderes y mandatos preventivos',
 norm:'Código Civil · Libro I · Título XI · Capítulo II',
 range:'Artículos 254 a 262',
 intro:'Este bloque mezcla previsión anticipada y autonomía de la voluntad. Hay que separar bien tres planos: las medidas que pueden prepararse antes de la mayoría de edad, las medidas voluntarias otorgadas por una persona mayor de edad o emancipada y los poderes preventivos. Varias preguntas de test salen de los requisitos formales y de las causas de subsistencia o extinción.',
 nav:[
  {id:'cc-art-254',label:'Art. 254 · Previsión antes de la mayoría de edad'},
  {id:'cc-art-255',label:'Art. 255 · Medidas voluntarias'},
  {id:'cc-art-256',label:'Arts. 256-257 · Poder preventivo'},
  {id:'cc-art-258',label:'Arts. 258-259 · Vigencia y curatela'},
  {id:'cc-art-260',label:'Arts. 260-262 · Forma y mandato'}
 ],
 articles:[
  {id:'cc-art-254',label:'ARTÍCULO 254',title:'Preparar apoyos antes de alcanzar la mayoría de edad',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Si en los dos años anteriores a la mayoría de edad se prevé razonablemente que un menor sujeto a patria potestad o tutela podrá necesitar apoyo después de cumplir dieciocho años, la autoridad judicial puede acordar la medida que corresponda para cuando termine la minoría de edad.',
   'La iniciativa puede partir del menor, de los progenitores, del tutor o del Ministerio Fiscal. El artículo 254 condiciona la adopción de estas medidas a que el mayor de dieciséis años no haya hecho sus propias previsiones para cuando alcance la mayoría de edad. En otro caso se dará participación al menor en el proceso, atendiendo a su voluntad, deseos y preferencias.'
  ],keys:[{kind:'number',text:'2 años anteriores a la mayoría de edad'},{kind:'number',text:'mayor de 16 años'},{kind:'actor',text:'menor · progenitores · tutor · Ministerio Fiscal'},{kind:'actor',text:'autoridad judicial'}]},
  {id:'cc-art-255',label:'ARTÍCULO 255',title:'La persona diseña sus propias medidas de apoyo',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Cualquier persona mayor de edad o menor emancipada puede prever o acordar en escritura pública medidas de apoyo relativas a su persona o a sus bienes cuando anticipe o aprecie circunstancias que puedan dificultar el ejercicio de su capacidad jurídica en igualdad de condiciones.',
   'Puede fijar quién prestará el apoyo, el alcance de sus facultades, el modo de actuación, salvaguardas, controles y mecanismos de revisión. El Notario debe comunicar de oficio y sin dilación el documento público al Registro Civil.',
   'La intervención judicial queda en segundo plano: sólo si estas medidas voluntarias faltan o son insuficientes y tampoco existe una guarda de hecho que proporcione apoyo suficiente podrán acordarse medidas judiciales supletorias o complementarias.'
  ],keys:[{kind:'term',text:'escritura pública'},{kind:'actor',text:'Notario'},{kind:'actor',text:'Registro Civil'},{kind:'trap',text:'judicial: sólo en defecto o insuficiencia'}],note:'Primero se mira lo que la persona haya previsto voluntariamente; la respuesta judicial es subsidiaria.'},
  {id:'cc-art-256',label:'ARTÍCULOS 256-257',title:'Dos fórmulas de poder preventivo',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'El poderdante puede otorgar un poder ordinario e incluir una cláusula para que subsista si en el futuro precisa apoyo en el ejercicio de su capacidad.',
   'También puede otorgar un poder pensado exclusivamente para el supuesto futuro de necesidad de apoyo. En ese caso se estará a lo que él mismo haya previsto para acreditar que dicha situación ha llegado a producirse.',
   'Cuando sea preciso acreditar esa necesidad mediante acta notarial, ésta incorporará, además del juicio del Notario, un informe pericial en el mismo sentido.'
  ],keys:[{kind:'term',text:'cláusula de subsistencia'},{kind:'term',text:'poder sólo para necesidad futura'},{kind:'actor',text:'Notario'},{kind:'term',text:'informe pericial'}]},
  {id:'cc-art-258',label:'ARTÍCULOS 258-259',title:'Vigencia, extinción y aplicación de reglas de la curatela',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Los poderes preventivos mantienen su vigencia aunque después se constituyan otras medidas de apoyo, sean judiciales o previstas por el propio interesado.',
   'Si el poder se otorgó al cónyuge o pareja de hecho, el cese de la convivencia extingue automáticamente el poder, salvo voluntad contraria del otorgante o cuando el cese se deba al internamiento de éste.',
   'El poderdante puede fijar controles, instrucciones, salvaguardas y causas propias de extinción. También cabe solicitar judicialmente la extinción si en el apoderado concurre una causa de remoción del curador, salvo que el poderdante hubiera dispuesto otra cosa.',
   'Cuando el poder preventivo abarque todos los negocios del otorgante, al sobrevenir la necesidad de apoyo el apoderado queda sujeto a las reglas de la curatela en lo no previsto por el poder, salvo decisión distinta del poderdante.'
  ],keys:[{kind:'trap',text:'otras medidas de apoyo no extinguen por sí solas el poder'},{kind:'trap',text:'cese de convivencia: extinción automática salvo excepciones'},{kind:'term',text:'causas de remoción del curador'},{kind:'term',text:'reglas de la curatela'}]},
  {id:'cc-art-260',label:'ARTÍCULOS 260-262',title:'Escritura pública, comunicación registral y carácter personal',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Los poderes preventivos deben otorgarse en escritura pública. El Notario los comunica de oficio y sin dilación al Registro Civil para que consten en el registro individual del poderdante.',
   'Las facultades representativas se ejercen personalmente. Pueden encomendarse uno o varios actos concretos a terceras personas, pero las facultades destinadas a la protección de la persona no son delegables.',
   'Todo este capítulo se aplica también al mandato sin poder.'
  ],keys:[{kind:'term',text:'escritura pública'},{kind:'actor',text:'Notario → Registro Civil'},{kind:'trap',text:'protección de la persona: no delegable'},{kind:'term',text:'mandato sin poder'}],exam:'La forma es escritura pública y la comunicación al Registro Civil corresponde de oficio al Notario.'}
 ],
 vocabulary:[
  {term:'Poder preventivo',meaning:'Poder preparado para conservar eficacia o comenzar a operar cuando el poderdante precise apoyo.',ref:'Arts. 256-260'},
  {term:'Cláusula de subsistencia',meaning:'Previsión para que un poder continúe vigente si en el futuro el poderdante necesita apoyo.',ref:'Art. 256'},
  {term:'Salvaguardas',meaning:'Mecanismos destinados a evitar abusos, conflictos de intereses o influencia indebida.',ref:'Arts. 255 y 258'},
  {term:'Mandato sin poder',meaning:'Mandato al que también se aplican las reglas de este capítulo.',ref:'Art. 262'}
 ],
 comparison:{headers:['Figura','Regla clave'],rows:[
  ['Art. 254','Previsión judicial en los 2 años anteriores a la mayoría de edad'],
  ['Art. 255','Medidas voluntarias en escritura pública'],
  ['Art. 256','Poder que subsiste si aparece necesidad de apoyo'],
  ['Art. 257','Poder que sólo opera si aparece esa necesidad'],
  ['Art. 258','Puede seguir vigente pese a otras medidas de apoyo'],
  ['Art. 260','Poder preventivo: escritura pública'],
  ['Art. 261','Protección de la persona: facultad no delegable']
 ]},
 numbers:[{value:'2 años',meaning:'Periodo previo a la mayoría de edad contemplado en el art. 254.'},{value:'16 años',meaning:'Edad a partir de la cual se atiende especialmente a las previsiones propias del menor en el art. 254.'}],
 review:[
  'Art. 254: previsión de apoyos durante los dos años anteriores a la mayoría de edad.','La petición puede proceder del menor, progenitores, tutor o Ministerio Fiscal.','Art. 255: las medidas voluntarias se formalizan en escritura pública.','El Notario comunica de oficio y sin dilación al Registro Civil.','Art. 256: cabe cláusula de subsistencia del poder.','Art. 257: el poder puede otorgarse sólo para la futura necesidad de apoyo.','Art. 258: otras medidas de apoyo no extinguen automáticamente el poder preventivo.','Cese de convivencia con cónyuge o pareja apoderada: extinción automática salvo excepciones.','Art. 260: poder preventivo siempre en escritura pública.','Art. 261: las facultades de protección de la persona no son delegables.','Art. 262: las reglas del capítulo alcanzan también al mandato sin poder.'
 ],
 questions:[
  q('¿En qué periodo previo a la mayoría de edad contempla el art. 254 la posible adopción anticipada de apoyos?',['En los seis meses anteriores.','En el año anterior.','En los dos años anteriores.','En los cinco años anteriores.'],2,'El artículo 254 fija los dos años anteriores a la mayoría de edad.','Art. 254'),
  q('¿Quién puede pedir la medida prevista en el artículo 254?',['Sólo el Ministerio Fiscal.','El menor, progenitores, tutor o Ministerio Fiscal.','Sólo los progenitores.','Sólo el tutor.'],1,'El precepto enumera esos cuatro posibles impulsores.','Art. 254'),
  q('Las medidas voluntarias del artículo 255 se establecen en:',['Documento privado.','Escritura pública.','Resolución administrativa.','Sentencia necesariamente.'],1,'El artículo 255 exige escritura pública.','Art. 255'),
  q('¿Quién comunica al Registro Civil el documento público de medidas voluntarias?',['El Ministerio Fiscal.','La persona apoyada.','El Notario autorizante, de oficio y sin dilación.','El curador.'],2,'La comunicación corresponde de oficio al Notario.','Art. 255'),
  q('Un poder preventivo puede configurarse para que:',['Se extinga siempre cuando aparezca necesidad de apoyo.','Subsista cuando el poderdante precise apoyo.','Sólo opere mientras no exista ninguna medida de apoyo.','No pueda contener controles.'],1,'El artículo 256 permite expresamente una cláusula de subsistencia.','Art. 256'),
  q('En el poder previsto exclusivamente para una futura necesidad de apoyo, la acreditación de esa necesidad se hará:',['Siempre por sentencia firme.','Según las previsiones del poderdante.','Sólo por informe médico.','Por decisión del apoderado.'],1,'El artículo 257 remite a las previsiones del poderdante.','Art. 257'),
  q('La constitución posterior de otras medidas de apoyo:',['Extingue siempre el poder preventivo.','No impide por sí sola que el poder preventivo mantenga su vigencia.','Sólo permite mantenerlo con autorización fiscal.','Lo convierte automáticamente en curatela.'],1,'El artículo 258 mantiene la vigencia pese a otras medidas de apoyo.','Art. 258'),
  q('Si el poder preventivo se otorgó al cónyuge y cesa la convivencia:',['Nunca se extingue.','Se extingue automáticamente, salvo las excepciones legales.','Se suspende seis meses.','Debe extinguirlo el Registro Civil.'],1,'El artículo 258 establece esa regla de extinción automática con excepciones.','Art. 258'),
  q('Los poderes preventivos deben otorgarse:',['Verbalmente ante dos testigos.','En escritura pública.','En documento privado legitimado.','Por comparecencia ante el Ministerio Fiscal.'],1,'El artículo 260 exige escritura pública.','Art. 260'),
  q('Las facultades representativas destinadas a la protección de la persona:',['Son siempre delegables.','No son delegables.','Sólo pueden delegarse al Notario.','Se extinguen al año.'],1,'El artículo 261 impide delegar las facultades dirigidas a la protección de la persona.','Art. 261'),
  q('Las reglas del capítulo sobre medidas voluntarias y poderes preventivos se aplican también:',['A cualquier contrato mercantil.','Al mandato sin poder.','Sólo a la tutela de menores.','A la patria potestad prorrogada.'],1,'Así lo establece expresamente el artículo 262.','Art. 262')
 ],
 previous:'/app/temario/tema-7/7-15',next:'/app/temario/tema-7/7-17'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-16':b.next})),block716];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
