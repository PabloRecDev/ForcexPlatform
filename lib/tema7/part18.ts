import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part17';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block718:FxBlock={
 id:'7.18',
 short:'Curatela: disposiciones generales',
 title:'Curatela: disposiciones generales',
 norm:'Código Civil · Libro I · Título XI · Capítulo IV · Sección 1.ª',
 range:'Artículos 268 a 270',
 intro:'La curatela aparece cuando no existe otra medida suficiente. Estos tres artículos fijan su armazón: proporcionalidad y autonomía, revisión periódica, delimitación precisa de los actos para los que hace falta apoyo y control judicial de la actuación del curador. Hay dos cifras especialmente claras para test: tres años como regla general de revisión y seis años como máximo excepcional.',
 nav:[
  {id:'cc-art-268',label:'Art. 268 · Proporcionalidad y revisión'},
  {id:'cc-art-269',label:'Art. 269 · Constitución y alcance'},
  {id:'cc-art-270',label:'Art. 270 · Control de la curatela'}
 ],
 articles:[
  {id:'cc-art-268',label:'ARTÍCULO 268',title:'Medidas proporcionadas, máxima autonomía y revisión periódica',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Las medidas judiciales de apoyo deben ser proporcionadas a las necesidades de la persona, respetar al máximo su autonomía en el ejercicio de la capacidad jurídica y atender siempre a su voluntad, deseos y preferencias.',
   'Como regla general, las medidas judiciales se revisan periódicamente en un plazo máximo de tres años. Excepcionalmente, mediante decisión motivada, puede fijarse un plazo superior, pero nunca por encima de seis años.',
   'Además de esas revisiones periódicas, cualquier cambio en la situación de la persona que pueda exigir una modificación obliga a revisar las medidas.'
  ],keys:[{kind:'term',text:'proporcionalidad'},{kind:'term',text:'máxima autonomía'},{kind:'term',text:'voluntad, deseos y preferencias'},{kind:'number',text:'3 años · regla general'},{kind:'number',text:'6 años · máximo excepcional'},{kind:'trap',text:'cambio de situación → revisión en todo caso'}],exam:'Tres años es el plazo máximo ordinario; seis años, el máximo excepcional y motivado.'},
  {id:'cc-art-269',label:'ARTÍCULO 269',title:'Cuándo se constituye la curatela y qué debe concretar la resolución',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La autoridad judicial constituye la curatela mediante resolución motivada cuando no exista otra medida de apoyo suficiente para la persona con discapacidad.',
   'La resolución debe concretar los actos para los que la persona necesita asistencia del curador. Sólo de forma excepcional, cuando resulte imprescindible por las circunstancias de la persona, puede atribuir al curador funciones representativas, y también entonces deben fijarse de manera concreta.',
   'Los actos de apoyo y, en su caso, de representación han de quedar determinados con precisión. El curador actúa conforme a los criterios del artículo 249.',
   'La resolución judicial no puede contener una mera privación de derechos.'
  ],keys:[{kind:'actor',text:'autoridad judicial'},{kind:'term',text:'resolución motivada'},{kind:'trap',text:'curatela sólo si no hay otra medida suficiente'},{kind:'trap',text:'representación: excepcional e imprescindible'},{kind:'trap',text:'prohibida la mera privación de derechos'}],note:'La resolución no puede formular una incapacidad genérica. Debe identificar actos concretos y el apoyo necesario en cada uno.'},
  {id:'cc-art-270',label:'ARTÍCULO 270',title:'Controles, información y vigilancia del Ministerio Fiscal',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La autoridad judicial puede establecer en la resolución constitutiva de la curatela, o en otra posterior, las medidas de control que considere oportunas para proteger derechos, voluntad y preferencias y prevenir abusos, conflictos de intereses e influencia indebida.',
   'También puede exigir al curador en cualquier momento información sobre la situación personal o patrimonial de la persona apoyada, dentro del ámbito de sus funciones.',
   'Sin perjuicio de las revisiones periódicas, el Ministerio Fiscal puede recabar en cualquier momento la información que considere necesaria para garantizar el buen funcionamiento de la curatela.'
  ],keys:[{kind:'actor',text:'autoridad judicial'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'trap',text:'en cualquier momento'},{kind:'term',text:'abusos · conflictos de intereses · influencia indebida'}]}
 ],
 vocabulary:[
  {term:'Curatela',meaning:'Medida formal de apoyo constituida judicialmente cuando no existe otra medida suficiente.',ref:'Art. 269'},
  {term:'Funciones representativas',meaning:'Funciones excepcionales del curador para actos concretos cuando resulten imprescindibles.',ref:'Art. 269'},
  {term:'Revisión periódica',meaning:'Control temporal obligatorio de las medidas judiciales de apoyo.',ref:'Art. 268'},
  {term:'Influencia indebida',meaning:'Interferencia que las medidas de control deben prevenir junto con abusos y conflictos de intereses.',ref:'Art. 270'}
 ],
 comparison:{headers:['Cuestión','Regla'],rows:[
  ['Revisión ordinaria','Máximo 3 años'],
  ['Revisión excepcional motivada','Máximo 6 años'],
  ['Cambio relevante de situación','Revisión en todo caso'],
  ['Representación por curador','Sólo excepcional e imprescindible'],
  ['Privación genérica de derechos','No puede incluirse']
 ]},
 numbers:[
  {value:'3 años',meaning:'Plazo máximo ordinario de revisión de las medidas judiciales de apoyo.'},
  {value:'6 años',meaning:'Plazo máximo excepcional de revisión, siempre mediante decisión motivada.'}
 ],
 review:[
  'Art. 268: proporcionalidad, máxima autonomía y respeto a voluntad, deseos y preferencias.',
  'Revisión ordinaria: máximo tres años.',
  'Revisión excepcional y motivada: máximo seis años.',
  'Cualquier cambio relevante de situación obliga a revisar las medidas.',
  'Art. 269: curatela sólo si no existe otra medida de apoyo suficiente.',
  'La resolución debe concretar los actos para los que hace falta asistencia.',
  'La representación del curador es excepcional y debe recaer sobre actos concretos.',
  'Nunca cabe una mera privación de derechos.',
  'Art. 270: la autoridad judicial puede imponer controles y pedir información en cualquier momento.',
  'El Ministerio Fiscal puede recabar información en cualquier momento.'
 ],
 questions:[
  q('Las medidas judiciales de apoyo deben ser:',['Idénticas para todas las personas.','Proporcionadas a las necesidades de la persona.','Siempre representativas.','Exclusivamente patrimoniales.'],1,'El artículo 268 exige proporcionalidad y atención a las necesidades concretas.','Art. 268'),
  q('Como regla general, el plazo máximo de revisión periódica de las medidas judiciales es de:',['1 año.','2 años.','3 años.','5 años.'],2,'El artículo 268 fija un máximo ordinario de tres años.','Art. 268'),
  q('Excepcionalmente y de forma motivada, el plazo de revisión puede llegar como máximo a:',['4 años.','5 años.','6 años.','10 años.'],2,'El máximo excepcional es de seis años.','Art. 268'),
  q('Si cambia la situación de la persona y puede ser necesario modificar las medidas:',['Se espera siempre a la revisión trienal.','Las medidas se revisan en todo caso.','Sólo revisa el Ministerio Fiscal.','La curatela se extingue automáticamente.'],1,'El último inciso del art. 268 impone revisión ante cualquier cambio relevante.','Art. 268'),
  q('La autoridad judicial constituirá la curatela cuando:',['Exista cualquier discapacidad.','No exista otra medida de apoyo suficiente.','Lo solicite cualquier familiar sin más requisitos.','Siempre que exista guarda de hecho.'],1,'El artículo 269 configura la curatela como medida subsidiaria.','Art. 269'),
  q('Las funciones representativas del curador:',['Son la regla general.','Sólo proceden excepcionalmente cuando resulten imprescindibles.','Están prohibidas en todo caso.','No necesitan concretarse en la resolución.'],1,'El artículo 269 reserva la representación a casos excepcionales.','Art. 269'),
  q('La resolución constitutiva de la curatela debe:',['Privar genéricamente de derechos.','Precisar los actos para los que se requiere apoyo.','Limitarse a nombrar curador.','Delegar toda decisión en el Ministerio Fiscal.'],1,'La resolución debe fijar con precisión los actos de asistencia y, en su caso, de representación.','Art. 269'),
  q('¿Puede una resolución judicial de curatela contener una mera privación de derechos?',['Sí, siempre.','Sólo si lo pide el curador.','No.','Sí, durante seis años.'],2,'El último párrafo del artículo 269 lo prohíbe expresamente.','Art. 269'),
  q('La autoridad judicial puede exigir al curador información sobre la situación personal o patrimonial:',['Sólo anualmente.','En cualquier momento.','Sólo al extinguirse la curatela.','Sólo a petición del Notario.'],1,'El artículo 270 permite exigir esa información en cualquier momento.','Art. 270'),
  q('El Ministerio Fiscal puede recabar información para garantizar el buen funcionamiento de la curatela:',['Sólo cada tres años.','En cualquier momento.','Sólo si lo autoriza el curador.','Únicamente tras denuncia.'],1,'El artículo 270 reconoce esa facultad en cualquier momento.','Art. 270')
 ],
 previous:'/app/temario/tema-7/7-17',next:'/app/temario/tema-7/7-19'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-18':b.next})),block718];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
