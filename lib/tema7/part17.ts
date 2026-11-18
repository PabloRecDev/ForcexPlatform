import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part16';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block717:FxBlock={
 id:'7.17',
 short:'Guarda de hecho de personas con discapacidad',
 title:'Guarda de hecho de las personas con discapacidad',
 norm:'Código Civil · Libro I · Título XI · Capítulo III',
 range:'Artículos 263 a 267',
 intro:'La guarda de hecho funciona como apoyo informal y puede seguir siendo suficiente incluso cuando existan otras medidas que, en la práctica, no estén funcionando. El bloque gira sobre cuatro ideas: continuidad de la guarda útil, representación sólo excepcional, control judicial posible en cualquier momento y cuatro causas concretas de extinción.',
 nav:[
  {id:'cc-art-263',label:'Art. 263 · Continuidad de la guarda'},
  {id:'cc-art-264',label:'Art. 264 · Actuación representativa'},
  {id:'cc-art-265',label:'Art. 265 · Control y rendición de cuentas'},
  {id:'cc-art-266',label:'Art. 266 · Gastos e indemnización'},
  {id:'cc-art-267',label:'Art. 267 · Extinción'}
 ],
 articles:[
  {id:'cc-art-263',label:'ARTÍCULO 263',title:'La guarda de hecho puede continuar aunque existan otras medidas',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Quien ya venga ejerciendo adecuadamente la guarda de hecho de una persona con discapacidad continúa en esa función aunque existan medidas de apoyo voluntarias o judiciales, siempre que esas medidas no se estén aplicando eficazmente.'
  ],keys:[{kind:'term',text:'guarda de hecho · apoyo informal'},{kind:'trap',text:'puede coexistir con otras medidas ineficaces'}],note:'La mera existencia formal de una medida voluntaria o judicial no obliga a desplazar una guarda de hecho que esté funcionando correctamente.'},
  {id:'cc-art-264',label:'ARTÍCULO 264',title:'Representación excepcional y autorización judicial',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Si excepcionalmente el guardador necesita actuar en representación de la persona, debe obtener autorización mediante expediente de jurisdicción voluntaria. En ese expediente se oirá a la persona con discapacidad y la autorización sólo se concede tras comprobar su necesidad.',
   'La autorización puede comprender uno o varios actos necesarios y debe ejercerse conforme a la voluntad, deseos y preferencias de la persona. Para prestar consentimiento en los actos enumerados en el artículo 287, el guardador debe recabar autorización judicial.',
   'No hace falta autorización judicial para solicitar una prestación económica en favor de la persona cuando no implique un cambio significativo en su forma de vida, ni para actos jurídicos sobre bienes de escasa relevancia económica y sin especial significado personal o familiar.',
   'La autoridad judicial puede nombrar un defensor judicial para asuntos que, por su naturaleza, lo exijan.'
  ],keys:[{kind:'trap',text:'representación: excepcional'},{kind:'term',text:'jurisdicción voluntaria'},{kind:'actor',text:'autoridad judicial'},{kind:'term',text:'art. 287 · autorización judicial'},{kind:'trap',text:'prestación sin cambio significativo: sin autorización'},{kind:'trap',text:'acto de escasa relevancia económica: sin autorización'}],exam:'El art. 264 no convierte al guardador en representante general. La representación exige autorización y responde a actos concretos.'},
  {id:'cc-art-265',label:'ARTÍCULO 265',title:'Información, salvaguardias y rendición de cuentas',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La autoridad judicial puede requerir al guardador en cualquier momento para que informe de su actuación. Puede hacerlo de oficio, a solicitud del Ministerio Fiscal o a instancia de cualquier interesado.',
   'También puede establecer las salvaguardias que estime necesarias y exigir que el guardador rinda cuentas de su actuación en cualquier momento.'
  ],keys:[{kind:'actor',text:'autoridad judicial'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'term',text:'cualquier interesado'},{kind:'trap',text:'en cualquier momento'},{kind:'term',text:'rendición de cuentas'}]},
  {id:'cc-art-266',label:'ARTÍCULO 266',title:'Reembolso e indemnización del guardador',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'El guardador tiene derecho al reembolso de los gastos justificados y a ser indemnizado por los daños derivados de la guarda. Ambos conceptos se satisfacen con cargo a los bienes de la persona a la que presta apoyo.'
  ],keys:[{kind:'term',text:'gastos justificados'},{kind:'term',text:'indemnización por daños'},{kind:'trap',text:'a cargo de los bienes de la persona apoyada'}]},
  {id:'cc-art-267',label:'ARTÍCULO 267',title:'Cuatro formas de terminar la guarda de hecho',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La guarda termina si la propia persona apoyada pide organizar el apoyo de otra manera o si desaparecen las causas que justificaban la guarda.',
   'También termina cuando el guardador desiste. En ese caso debe comunicarlo previamente a la entidad pública que tenga atribuidas en el territorio las funciones de promoción de la autonomía y asistencia a las personas con discapacidad.',
   'La cuarta causa opera cuando, a solicitud del Ministerio Fiscal o de quien pretenda ejercer el apoyo de la persona bajo guarda, la autoridad judicial considere conveniente poner fin a esa situación.'
  ],keys:[{kind:'number',text:'4 causas de extinción'},{kind:'actor',text:'persona apoyada'},{kind:'actor',text:'entidad pública competente'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'actor',text:'autoridad judicial'}],note:'Si el guardador desiste no basta con abandonar la actuación: antes debe ponerlo en conocimiento de la entidad pública competente.'}
 ],
 vocabulary:[
  {term:'Guarda de hecho',meaning:'Medida informal de apoyo ejercida de hecho por quien asiste adecuadamente a la persona con discapacidad.',ref:'Arts. 263-267'},
  {term:'Actuación representativa',meaning:'Intervención del guardador en nombre de la persona apoyada, admitida sólo excepcionalmente y con autorización cuando proceda.',ref:'Art. 264'},
  {term:'Salvaguardias',meaning:'Medidas de control que puede establecer la autoridad judicial para proteger a la persona apoyada.',ref:'Art. 265'},
  {term:'Rendición de cuentas',meaning:'Obligación que la autoridad judicial puede exigir al guardador respecto de su actuación.',ref:'Art. 265'}
 ],
 comparison:{headers:['Situación','¿Autorización judicial?'],rows:[
  ['Representación excepcional del guardador','Sí, mediante jurisdicción voluntaria'],
  ['Actos del art. 287','Sí'],
  ['Solicitud de prestación económica sin cambio significativo en la forma de vida','No'],
  ['Acto sobre bienes de escasa relevancia económica y sin significado especial','No']
 ]},
 numbers:[{value:'4',meaning:'Causas de extinción de la guarda de hecho del artículo 267.'}],
 review:[
  'Art. 263: la guarda adecuada puede continuar si otras medidas existentes no se aplican eficazmente.',
  'Art. 264: la representación del guardador es excepcional.',
  'Para actuar representativamente se acude a expediente de jurisdicción voluntaria y se oye a la persona con discapacidad.',
  'Los actos del artículo 287 exigen autorización judicial.',
  'Prestaciones sin cambio significativo y actos de escasa relevancia económica pueden quedar fuera de autorización.',
  'Art. 265: información, salvaguardias y rendición de cuentas pueden exigirse en cualquier momento.',
  'Art. 266: gastos justificados e indemnización por daños se cargan a los bienes de la persona apoyada.',
  'Art. 267: cuatro causas de extinción.',
  'Si el guardador desiste, debe comunicarlo previamente a la entidad pública competente.'
 ],
 questions:[
  q('La existencia de medidas voluntarias o judiciales de apoyo:',['Impide siempre que continúe la guarda de hecho.','No impide que continúe si esas medidas no se aplican eficazmente.','Extingue automáticamente la guarda de hecho.','Obliga a nombrar defensor judicial.'],1,'El art. 263 permite que continúe la guarda adecuada cuando las demás medidas no funcionan eficazmente.','Art. 263'),
  q('La actuación representativa del guardador de hecho tiene carácter:',['General.','Automático.','Excepcional.','Administrativo.'],2,'El artículo 264 la contempla sólo excepcionalmente.','Art. 264'),
  q('Para autorizar una actuación representativa del guardador se tramita:',['Un procedimiento penal.','Un expediente de jurisdicción voluntaria.','Una inscripción registral.','Un expediente administrativo sancionador.'],1,'El art. 264 remite al correspondiente expediente de jurisdicción voluntaria.','Art. 264'),
  q('Para prestar consentimiento en los actos del artículo 287 el guardador:',['No necesita autorización.','Debe obtener autorización judicial.','Necesita sólo consentimiento del Ministerio Fiscal.','Puede actuar libremente si es familiar.'],1,'El propio art. 264 exige autorización judicial en estos actos.','Art. 264'),
  q('¿En cuál de estos casos puede no ser necesaria autorización judicial?',['Para cualquier compraventa inmobiliaria.','Para solicitar una prestación económica que no implique cambio significativo en la forma de vida.','Para todos los actos del art. 287.','Para renunciar gratuitamente a derechos.'],1,'Es una de las excepciones expresas del artículo 264.','Art. 264'),
  q('La autoridad judicial puede pedir al guardador que informe de su actuación:',['Sólo una vez al año.','En cualquier momento.','Únicamente al extinguirse la guarda.','Sólo a solicitud de la persona apoyada.'],1,'El artículo 265 permite el requerimiento en cualquier momento.','Art. 265'),
  q('¿Quién puede instar el requerimiento al guardador del artículo 265?',['Sólo el Ministerio Fiscal.','De oficio, el Ministerio Fiscal o cualquier interesado.','Sólo la entidad pública.','Sólo los familiares de primer grado.'],1,'El precepto contempla esas tres vías.','Art. 265'),
  q('El reembolso de gastos justificados del guardador se satisface:',['Con cargo al Estado.','Con cargo a los bienes de la persona apoyada.','Siempre por el Ministerio Fiscal.','Por mitad entre guardador y persona apoyada.'],1,'Así lo establece el artículo 266.','Art. 266'),
  q('¿Cuántas causas enumera el artículo 267 para extinguir la guarda de hecho?',['Dos.','Tres.','Cuatro.','Cinco.'],2,'El artículo 267 contiene cuatro apartados.','Art. 267'),
  q('Si el guardador desiste de su actuación:',['Puede abandonar inmediatamente sin comunicar nada.','Debe comunicarlo previamente a la entidad pública competente.','Debe comunicarlo al Registro Civil exclusivamente.','Necesita autorización del Notario.'],1,'El apartado 3.º del artículo 267 impone esa comunicación previa.','Art. 267'),
  q('La autoridad judicial puede acordar la extinción de la guarda a solicitud:',['Sólo de la persona apoyada.','Del Ministerio Fiscal o de quien se interese por ejercer el apoyo.','Sólo de la entidad pública.','Únicamente del guardador.'],1,'Es la cuarta causa del artículo 267.','Art. 267')
 ],
 previous:'/app/temario/tema-7/7-16',next:'/app/temario/tema-7/7-18'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-17':b.next})),block717];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
