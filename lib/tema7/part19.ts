import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part18';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block719:FxBlock={
 id:'7.19',
 short:'Autocuratela y nombramiento del curador',
 title:'Autocuratela y nombramiento del curador',
 norm:'Código Civil · Libro I · Título XI · Capítulo IV · Sección 2.ª',
 range:'Artículos 271 a 277',
 intro:'Aquí la autonomía de la persona tiene un peso decisivo. Primero puede anticipar quién quiere —o quién no quiere— como curador y cómo desea que funcione la curatela. Si no existe una propuesta eficaz, entra en juego el orden legal de nombramiento, que tampoco es rígido: la autoridad judicial puede alterarlo atendiendo a la voluntad, deseos y preferencias de la persona.',
 nav:[
  {id:'cc-art-271',label:'Art. 271 · Autocuratela'},
  {id:'cc-art-272',label:'Art. 272 · Efecto vinculante'},
  {id:'cc-art-273',label:'Arts. 273-274 · Sustitutos y delegación'},
  {id:'cc-art-275',label:'Art. 275 · Quién puede ser curador'},
  {id:'cc-art-276',label:'Art. 276 · Orden de nombramiento'},
  {id:'cc-art-277',label:'Art. 277 · Varios curadores'}
 ],
 articles:[
  {id:'cc-art-271',label:'ARTÍCULO 271',title:'La persona puede diseñar anticipadamente su futura curatela',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Cualquier persona mayor de edad o menor emancipada puede proponer en escritura pública el nombramiento o la exclusión de una o varias personas determinadas para ejercer como curador si en el futuro concurren circunstancias que dificulten el ejercicio de su capacidad jurídica en igualdad de condiciones.',
   'La misma escritura puede regular el funcionamiento y contenido de la curatela: cuidado de la persona, administración y disposición de bienes, retribución, inventario o dispensa de inventario, medidas de vigilancia y control y personas encargadas de llevarlas a cabo.'
  ],keys:[{kind:'term',text:'escritura pública'},{kind:'actor',text:'mayor de edad o menor emancipada'},{kind:'term',text:'nombramiento o exclusión'},{kind:'term',text:'vigilancia y control'}]},
  {id:'cc-art-272',label:'ARTÍCULO 272',title:'Las disposiciones voluntarias vinculan, pero no de forma absoluta',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La propuesta de nombramiento y las demás disposiciones voluntarias de autocuratela vinculan a la autoridad judicial cuando constituya la curatela.',
   'La autoridad judicial puede apartarse total o parcialmente de ellas, de oficio o a instancia de las personas llamadas por ley a ejercer la curatela o del Ministerio Fiscal, pero necesita resolución motivada y una causa legal suficiente: circunstancias graves desconocidas por quien las estableció o alteración de las causas que expresó o presumiblemente tuvo en cuenta.'
  ],keys:[{kind:'trap',text:'regla: vinculan a la autoridad judicial'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'term',text:'resolución motivada'},{kind:'trap',text:'excepción: circunstancias graves o alteración de causas'}],note:'No es correcto decir que la voluntad previa del interesado pueda ignorarse libremente. Apartarse de ella exige motivación y causa.'},
  {id:'cc-art-273',label:'ARTÍCULOS 273-274',title:'Sustitutos y delegación de la elección',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Si se han propuesto sustitutos y no se indicó el orden, prevalece el propuesto en el documento posterior. Si varios aparecen en el mismo documento, tiene preferencia el citado en primer lugar.',
   'La persona interesada puede delegar en su cónyuge o en otra persona la elección del curador, siempre entre las personas relacionadas por ella en escritura pública.'
  ],keys:[{kind:'trap',text:'documento posterior → preferencia'},{kind:'trap',text:'mismo documento → primero de la lista'},{kind:'term',text:'delegación al cónyuge u otra persona'}]},
  {id:'cc-art-275',label:'ARTÍCULO 275',title:'Aptitud, exclusiones e incompatibilidades para ser curador',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Pueden ser curadores las personas mayores de edad que la autoridad judicial considere aptas. También pueden serlo fundaciones y otras personas jurídicas sin ánimo de lucro, públicas o privadas, cuyos fines incluyan la promoción de la autonomía y asistencia a personas con discapacidad.',
   'No pueden ser curadores quienes hayan sido excluidos por la propia persona que precisa apoyo, quienes estén privados o suspendidos judicialmente de la patria potestad o de derechos de guarda y protección y quienes hayan sido legalmente removidos de una tutela, curatela o guarda anterior.',
   'Además existen supuestos en los que la autoridad judicial no debe nombrar, salvo circunstancias excepcionales debidamente motivadas: condena por delito que haga dudar fundadamente del correcto desempeño, conflicto de intereses, determinadas situaciones concursales del administrador y declaración culpable de concurso, con la excepción legal prevista para la curatela exclusivamente personal.'
  ],keys:[{kind:'actor',text:'persona mayor de edad apta'},{kind:'actor',text:'persona jurídica sin ánimo de lucro'},{kind:'number',text:'3 exclusiones absolutas'},{kind:'number',text:'4 supuestos salvo excepción motivada'}],exam:'El art. 275 distingue entre quienes no pueden ser curadores y quienes, en principio, no deben ser nombrados salvo circunstancias excepcionales motivadas.'},
  {id:'cc-art-276',label:'ARTÍCULO 276',title:'Primero la propuesta de la persona; en su defecto, orden legal',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La primera opción es la persona propuesta por quien precisa apoyo o por aquella en quien hubiera delegado, salvo las excepciones legales de los artículos 272 y 275.',
   'Si no existe propuesta eficaz, el Código establece un orden: cónyuge o pareja conviviente; hijo o descendiente —con preferencia del conviviente si son varios—; progenitor o ascendiente —también con preferencia del conviviente—; persona designada por cónyuge, pareja o progenitores en testamento o documento público; guardador de hecho; hermano, pariente o allegado conviviente; y, finalmente, persona jurídica que reúna los requisitos legales.',
   'La autoridad judicial puede alterar este orden después de oír a la persona que precisa apoyo. Si su voluntad no resulta clara, puede nombrar a quien considere más idóneo para comprender e interpretar su voluntad, deseos y preferencias.'
  ],keys:[{kind:'trap',text:'primacía de la propuesta de la propia persona'},{kind:'number',text:'7 posiciones en el orden legal'},{kind:'trap',text:'el orden legal puede alterarse'},{kind:'term',text:'voluntad, deseos y preferencias'}]},
  {id:'cc-art-277',label:'ARTÍCULO 277',title:'Puede haber más de un curador',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Puede proponerse más de un curador cuando lo justifiquen la voluntad y las necesidades de la persona. En particular, puede separarse el cargo de curador de la persona del de curador de los bienes.',
   'Cuando la curatela corresponda a varias personas, la autoridad judicial establece su modo de funcionamiento respetando la voluntad de la persona que precisa apoyo.'
  ],keys:[{kind:'trap',text:'puede haber varios curadores'},{kind:'term',text:'curador de la persona / curador de los bienes'},{kind:'actor',text:'autoridad judicial fija funcionamiento'}]}
 ],
 vocabulary:[
  {term:'Autocuratela',meaning:'Previsión voluntaria y anticipada sobre quién debe ejercer la curatela y cómo debe organizarse.',ref:'Arts. 271-274'},
  {term:'Exclusión',meaning:'Facultad de la persona de señalar a quien no quiere como futuro curador.',ref:'Art. 271'},
  {term:'Orden legal de nombramiento',meaning:'Secuencia subsidiaria que opera cuando no existe una propuesta eficaz de la persona.',ref:'Art. 276'},
  {term:'Curador de los bienes',meaning:'Curador diferenciado del curador de la persona cuando la distribución de funciones esté justificada.',ref:'Art. 277'}
 ],
 comparison:{headers:['Situación','Regla'],rows:[
  ['Existe propuesta de autocuratela','Vincula a la autoridad judicial, salvo excepción legal motivada'],
  ['Sustitutos sin orden en documentos distintos','Prefiere el documento posterior'],
  ['Varios sustitutos en el mismo documento','Prefiere el primero'],
  ['No existe propuesta eficaz','Opera el orden del art. 276'],
  ['Orden del art. 276','Puede alterarse tras oír a la persona'],
  ['Necesidades diferenciadas','Pueden nombrarse varios curadores']
 ]},
 numbers:[
  {value:'3',meaning:'Supuestos del art. 275.2 en los que una persona no puede ser curador.'},
  {value:'4',meaning:'Supuestos del art. 275.3 en los que, salvo circunstancias excepcionales motivadas, no debe nombrarse curador.'},
  {value:'7',meaning:'Posiciones del orden subsidiario de nombramiento del art. 276.'}
 ],
 review:[
  'Art. 271: autocuratela en escritura pública; cabe nombrar o excluir personas.',
  'También pueden fijarse reglas de administración, retribución, inventario, vigilancia y control.',
  'Art. 272: las disposiciones voluntarias vinculan a la autoridad judicial.',
  'Apartarse de ellas exige resolución motivada y causa legal.',
  'Art. 273: documento posterior prevalece; dentro del mismo documento, el primero.',
  'Art. 274: cabe delegar la elección en cónyuge u otra persona entre los relacionados en escritura pública.',
  'Art. 275: distinguir exclusiones absolutas de supuestos excepcionables mediante motivación.',
  'Art. 276: primero la propuesta de la persona; sólo en defecto de ésta opera el orden legal.',
  'El orden legal puede alterarse tras oír a la persona que precisa apoyo.',
  'Art. 277: puede haber varios curadores y separarse persona y bienes.'
 ],
 questions:[
  q('La autocuratela del artículo 271 debe formalizarse en:',['Documento privado.','Escritura pública.','Resolución administrativa.','Acta del Ministerio Fiscal.'],1,'El artículo 271 exige escritura pública.','Art. 271'),
  q('Las disposiciones voluntarias de autocuratela:',['No vinculan nunca al juez.','Vinculan a la autoridad judicial, salvo las excepciones legales motivadas.','Sólo vinculan al Ministerio Fiscal.','Caducan al año.'],1,'El artículo 272 establece su carácter vinculante con excepciones tasadas.','Art. 272'),
  q('Si se propusieron sustitutos en documentos distintos sin fijar orden, se prefiere:',['El de mayor edad.','El del documento posterior.','El del documento anterior.','El elegido por el Ministerio Fiscal.'],1,'El artículo 273 da preferencia al propuesto en el documento posterior.','Art. 273'),
  q('¿Puede delegarse la elección del curador?',['No, nunca.','Sí, en el cónyuge u otra persona, entre los relacionados en escritura pública.','Sólo en el Ministerio Fiscal.','Sólo en un descendiente.'],1,'Así lo permite el artículo 274.','Art. 274'),
  q('¿Cuál de los siguientes NO puede ser curador?',['Una fundación sin ánimo de lucro con fines de asistencia.','Una persona excluida expresamente por quien precisa apoyo.','Una persona mayor de edad considerada apta.','Una persona jurídica pública sin ánimo de lucro con fines adecuados.'],1,'La exclusión por la propia persona es una prohibición expresa del art. 275.','Art. 275'),
  q('En defecto de propuesta de la propia persona, el primer lugar del orden legal corresponde a:',['El guardador de hecho.','El hijo conviviente.','El cónyuge o pareja conviviente.','Una fundación.'],2,'El art. 276 sitúa primero al cónyuge o situación de hecho asimilable que conviva.','Art. 276'),
  q('La autoridad judicial respecto del orden legal del artículo 276:',['Nunca puede alterarlo.','Puede alterarlo después de oír a la persona que precisa apoyo.','Sólo puede alterarlo a petición del curador.','Debe seguirlo siempre literalmente.'],1,'El artículo 276 permite alterar el orden tras oír a la persona.','Art. 276'),
  q('Si hay varios hijos o descendientes, tiene preferencia:',['El de mayor edad.','El que conviva con la persona que precisa apoyo.','El que tenga más patrimonio.','El designado por el Registro Civil.'],1,'El art. 276 prioriza al descendiente conviviente cuando hay varios.','Art. 276'),
  q('¿Puede nombrarse más de un curador?',['No.','Sí, si lo justifican la voluntad y necesidades de la persona.','Sólo si todos son familiares.','Sólo para bienes.'],1,'El artículo 277 lo permite expresamente.','Art. 277'),
  q('¿Puede separarse el cargo de curador de la persona y curador de los bienes?',['No.','Sí.','Sólo por testamento.','Sólo en menores.'],1,'El artículo 277 contempla expresamente esa separación.','Art. 277')
 ],
 previous:'/app/temario/tema-7/7-18',next:'/app/temario/tema-7/7-20'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-19':b.next})),block719];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
