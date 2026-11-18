import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part13';

const BOE='https://www.boe.es/eli/es/rd/1889/07/24/(1)/con/20250103';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block714:FxBlock={
 id:'7.14',
 short:'Mayor edad y emancipación',
 title:'Mayor edad y emancipación',
 norm:'Código Civil · Libro I · Título X',
 range:'Artículos 239 a 248',
 intro:'Título breve, pero con bastante literalidad útil para test. Lo esencial es separar cómo se produce la emancipación, cuándo puede concederse y qué límites conserva el emancipado hasta cumplir dieciocho años.',
 nav:[
  {id:'cc-art-239',label:'Arts. 239-240 · Causas y mayoría de edad'},
  {id:'cc-art-241',label:'Arts. 241-243 · Emancipación por concesión'},
  {id:'cc-art-244',label:'Arts. 244-245 · Concesión judicial'},
  {id:'cc-art-246',label:'Arts. 246-248 · Capacidad y límites'}
 ],
 articles:[
  {
   id:'cc-art-239',label:'ARTÍCULOS 239-240',title:'Cómo tiene lugar la emancipación y cuándo empieza la mayoría de edad',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'La emancipación tiene lugar por tres vías: por la mayor edad, por concesión de quienes ejercen la patria potestad y por concesión judicial.',
    'La mayoría de edad comienza a los dieciocho años cumplidos. Para calcularla se cuenta completo el día del nacimiento.'
   ],
   keys:[
    {kind:'number',text:'3 vías de emancipación'},{kind:'number',text:'18 años'},{kind:'trap',text:'se incluye completo el día del nacimiento'}
   ]
  },
  {
   id:'cc-art-241',label:'ARTÍCULOS 241-243',title:'Concesión por los progenitores e independencia consentida',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'La emancipación concedida por quienes ejercen la patria potestad exige que el menor haya cumplido dieciséis años y que la consienta. Puede otorgarse en escritura pública o por comparecencia ante el Encargado del Registro Civil.',
    'Debe inscribirse en el Registro Civil. Mientras no se inscriba, no produce efectos frente a terceros. Una vez concedida, no puede revocarse.',
    'También se considera emancipado, a todos los efectos, el hijo mayor de dieciséis años que viva independientemente con consentimiento de sus progenitores. Aquí hay una diferencia importante: ese consentimiento sí puede ser revocado.'
   ],
   keys:[
    {kind:'number',text:'16 años'},{kind:'term',text:'escritura pública'},{kind:'actor',text:'Encargado del Registro Civil'},{kind:'trap',text:'sin inscripción no produce efectos frente a terceros'},{kind:'trap',text:'emancipación concedida: irrevocable'},{kind:'trap',text:'vida independiente: consentimiento revocable'}
   ],
   note:'Art. 242 y art. 243 no dicen lo mismo: la emancipación concedida no se revoca; el consentimiento para vivir independientemente sí.'
  },
  {
   id:'cc-art-244',label:'ARTÍCULOS 244-245',title:'Emancipación judicial y beneficio de la mayor edad',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'La autoridad judicial puede conceder la emancipación al hijo mayor de dieciséis años si éste la pide y después de oír a los progenitores. El Código contempla tres supuestos: que quien ejerce la patria potestad contraiga matrimonio o conviva maritalmente con persona distinta del otro progenitor; que los progenitores vivan separados; o que exista cualquier causa que entorpezca gravemente el ejercicio de la patria potestad.',
    'Al menor sujeto a tutela, también mayor de dieciséis años, la autoridad judicial puede concederle el beneficio de la mayor edad si lo solicita. En este caso se exige informe previo del Ministerio Fiscal.'
   ],
   keys:[
    {kind:'actor',text:'autoridad judicial'},{kind:'number',text:'mayor de 16 años'},{kind:'number',text:'3 supuestos del art. 244'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'term',text:'beneficio de la mayor edad'}
   ]
  },
  {
   id:'cc-art-246',label:'ARTÍCULOS 246-248',title:'Capacidad del mayor y límites del emancipado',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'El mayor de edad puede realizar todos los actos de la vida civil, salvo las excepciones especiales previstas por el propio Código.',
    'La emancipación permite al menor regir su persona y sus bienes como si fuera mayor, pero hasta cumplir dieciocho años necesita consentimiento de sus progenitores —y, a falta de ambos, de su defensor judicial— para tomar dinero a préstamo y para gravar o enajenar bienes inmuebles, establecimientos mercantiles o industriales u objetos de extraordinario valor.',
    'El emancipado puede comparecer por sí solo en juicio. Las mismas reglas del art. 247 se aplican al menor que haya obtenido judicialmente el beneficio de la mayor edad.',
    'Si el casado menor de edad quiere enajenar o gravar bienes inmuebles, establecimientos mercantiles u objetos de extraordinario valor que sean comunes, basta el consentimiento de ambos cónyuges cuando el otro sea mayor. Si los dos son menores, hace falta además el consentimiento de los progenitores o defensor judicial de uno y otro.'
   ],
   keys:[
    {kind:'trap',text:'emancipación no equivale a plena capacidad patrimonial'},{kind:'term',text:'tomar dinero a préstamo'},{kind:'term',text:'bienes inmuebles'},{kind:'term',text:'establecimientos mercantiles o industriales'},{kind:'term',text:'objetos de extraordinario valor'},{kind:'actor',text:'defensor judicial'},{kind:'trap',text:'puede comparecer solo en juicio'}
   ],
   exam:'El art. 247 concentra la limitación patrimonial: préstamo, inmuebles, establecimientos y objetos de extraordinario valor.'
  }
 ],
 vocabulary:[
  {term:'Emancipación',meaning:'Situación que amplía la capacidad de actuación del menor en los términos del Título X.',ref:'Arts. 239-248'},
  {term:'Beneficio de la mayor edad',meaning:'Situación concedida judicialmente al menor sujeto a tutela mayor de dieciséis años.',ref:'Art. 245'},
  {term:'Vida independiente',meaning:'Supuesto del art. 243 en el que el mayor de dieciséis años vive separado con consentimiento de sus progenitores y se reputa emancipado.',ref:'Art. 243'},
  {term:'Extraordinario valor',meaning:'Categoría de bienes para cuya disposición el emancipado necesita asistencia en los términos del art. 247.',ref:'Art. 247'}
 ],
 comparison:{
  headers:['Supuesto','Requisito principal','¿Puede revocarse?'],
  rows:[
   ['Emancipación por concesión de progenitores','16 años + consentimiento del menor + forma legal','No'],
   ['Vida independiente consentida','Mayor de 16 años + consentimiento de progenitores','Sí, puede revocarse el consentimiento'],
   ['Emancipación judicial','Mayor de 16 años + petición del menor + causa legal','No funciona como simple consentimiento revocable'],
   ['Beneficio de la mayor edad','Mayor de 16 años sujeto a tutela + solicitud + informe del Ministerio Fiscal','Concesión judicial']
  ]
 },
 numbers:[
  {value:'18 años',meaning:'Comienzo de la mayoría de edad.'},
  {value:'16 años',meaning:'Edad mínima reiterada para emancipación por concesión, vida independiente y concesión judicial.'},
  {value:'3',meaning:'Vías de emancipación del art. 239 y supuestos de emancipación judicial del art. 244.'}
 ],
 review:[
  'Art. 239: mayor edad, concesión de quienes ejercen patria potestad o concesión judicial.',
  'Mayoría de edad: 18 años; se cuenta completo el día del nacimiento.',
  'Concesión por progenitores: 16 años, consentimiento del menor y escritura pública o comparecencia registral.',
  'Inscripción en Registro Civil: necesaria para efectos frente a terceros.',
  'Emancipación concedida: irrevocable. Consentimiento para vida independiente: revocable.',
  'Art. 244: tres supuestos de concesión judicial al mayor de 16 años.',
  'Art. 245: sujeto a tutela mayor de 16 años + informe previo del Ministerio Fiscal.',
  'Art. 247: préstamo y determinados actos de disposición siguen necesitando consentimiento.',
  'El emancipado puede comparecer por sí solo en juicio.'
 ],
 questions:[
  q('La emancipación puede tener lugar:',['Sólo por mayoría de edad.','Por mayoría de edad, concesión de quienes ejercen patria potestad o concesión judicial.','Sólo por concesión judicial.','Por matrimonio y mayoría de edad exclusivamente.'],1,'El art. 239 enumera esas tres vías.','Art. 239'),
  q('¿A qué edad comienza la mayoría de edad?',['16 años.','17 años.','18 años.','21 años.'],2,'El art. 240 fija los dieciocho años cumplidos.','Art. 240'),
  q('Para emancipar por concesión de quienes ejercen la patria potestad se exige que el menor tenga:',['14 años.','15 años.','16 años.','18 años.'],2,'Debe haber cumplido dieciséis años y consentir la emancipación.','Art. 241'),
  q('¿Cuál de estas formas sirve para otorgar la emancipación del art. 241?',['Documento privado.','Escritura pública o comparecencia ante el Encargado del Registro Civil.','Sólo sentencia judicial.','Acta ante el Ministerio Fiscal.'],1,'El Código admite escritura pública o comparecencia ante el Encargado del Registro Civil.','Art. 241'),
  q('Concedida la emancipación e inscrita, ¿puede revocarse?',['Sí, libremente por los progenitores.','Sí, durante un año.','No.','Sólo con autorización del Ministerio Fiscal.'],2,'El art. 242 declara que, concedida la emancipación, no podrá ser revocada.','Art. 242'),
  q('El consentimiento para que el mayor de 16 años viva independientemente:',['Es irrevocable.','Puede ser revocado por los progenitores.','Sólo puede revocarlo el Juez.','Se extingue al año.'],1,'El art. 243 permite a los progenitores revocar ese consentimiento.','Art. 243'),
  q('¿Cuál NO es un supuesto del art. 244 para la emancipación judicial?',['Progenitores separados.','Convivencia marital de quien ejerce patria potestad con persona distinta del otro progenitor.','Causa que entorpezca gravemente la patria potestad.','Simple voluntad unilateral de los progenitores sin petición del menor.'],3,'La concesión judicial exige petición del mayor de 16 años y uno de los supuestos legales.','Art. 244'),
  q('El beneficio de la mayor edad del sujeto a tutela requiere informe previo de:',['El Registro Civil.','El Ministerio Fiscal.','Los progenitores.','La Entidad Pública en todo caso.'],1,'El art. 245 exige informe previo del Ministerio Fiscal.','Art. 245'),
  q('¿Puede el emancipado comparecer por sí solo en juicio?',['No.','Sí.','Sólo con defensor judicial.','Sólo en asuntos patrimoniales.'],1,'El art. 247 lo permite expresamente.','Art. 247'),
  q('Hasta la mayoría de edad, el emancipado necesita consentimiento para:',['Comprar bienes muebles ordinarios.','Tomar dinero a préstamo.','Trabajar por cuenta ajena en todo caso.','Abrir cualquier cuenta bancaria.'],1,'Tomar dinero a préstamo es una de las limitaciones expresas del art. 247.','Art. 247'),
  q('Si ambos cónyuges son menores y quieren gravar un inmueble común:',['Basta el consentimiento de uno.','Basta el consentimiento de ambos cónyuges.','Hace falta además el consentimiento de progenitores o defensor judicial de uno y otro.','Es imposible hasta los 18 años.'],2,'El art. 248 exige esa asistencia adicional cuando ambos son menores.','Art. 248')
 ],
 previous:'/app/temario/tema-7/7-13',
 next:'/app/temario/tema-7/7-15'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-14':b.next})),block714];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
