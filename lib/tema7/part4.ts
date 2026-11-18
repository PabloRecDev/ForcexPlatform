import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part3';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block74:FxBlock={
 id:'7.4',short:'Personalidad y domicilio',title:'Nacimiento y extinción de la personalidad, personas jurídicas y domicilio',norm:'Código Civil · Libro I · Títulos II y III',range:'Artículos 29 a 41',
 intro:'Este bloque reúne tres piezas distintas pero conectadas: comienzo y fin de la personalidad civil, régimen básico de las personas jurídicas y domicilio. Su dificultad no está en la extensión, sino en respetar literalmente condiciones, presunciones y criterios de determinación. Especial atención a los artículos 29, 30, 33, 35, 37, 39, 40 y 41.',
 nav:[
  {id:'cc-art-29',label:'Art. 29 · Concebido y personalidad'},
  {id:'cc-art-30',label:'Art. 30 · Adquisición de personalidad'},
  {id:'cc-art-31',label:'Art. 31 · Partos dobles'},
  {id:'cc-art-32',label:'Art. 32 · Extinción'},
  {id:'cc-art-33',label:'Art. 33 · Conmoriencia'},
  {id:'cc-art-34',label:'Art. 34 · Ausencia'},
  {id:'cc-art-35',label:'Art. 35 · Personas jurídicas'},
  {id:'cc-art-36',label:'Art. 36 · Asociaciones particulares'},
  {id:'cc-art-37',label:'Art. 37 · Capacidad civil'},
  {id:'cc-art-38',label:'Art. 38 · Facultades'},
  {id:'cc-art-39',label:'Art. 39 · Extinción y bienes'},
  {id:'cc-art-40',label:'Art. 40 · Domicilio natural'},
  {id:'cc-art-41',label:'Art. 41 · Domicilio jurídico'}
 ],
 articles:[
  {id:'cc-art-29',label:'ARTÍCULO 29',title:'Nacimiento y protección del concebido',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['El nacimiento determina la personalidad. Sin embargo, el concebido se tiene por nacido para todos los efectos que le sean favorables, siempre que llegue a nacer con las condiciones del artículo 30.'],keys:[{kind:'term',text:'concebido'},{kind:'trap',text:'efectos que le sean favorables'},{kind:'trap',text:'condicionado al art. 30'}],exam:'El concebido no adquiere personalidad plena por la concepción: se le tiene por nacido para efectos favorables bajo la condición de que nazca conforme al art. 30.',trap:'No conviertas la ficción favorable del concebido en una adquisición anticipada e incondicionada de personalidad.'},
  {id:'cc-art-30',label:'ARTÍCULO 30',title:'Momento de adquisición de la personalidad',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['La personalidad se adquiere en el momento del nacimiento con vida, una vez producido el entero desprendimiento del seno materno.'],keys:[{kind:'term',text:'nacimiento con vida'},{kind:'term',text:'entero desprendimiento del seno materno'}],exam:'La redacción vigente ya no exige antiguas condiciones históricas de viabilidad o supervivencia durante un tiempo: nacimiento con vida + entero desprendimiento.',trap:'Desconfía de temarios antiguos que mencionen 24 horas de vida o figura humana: no forman parte del artículo 30 vigente.'},
  {id:'cc-art-31',label:'ARTÍCULO 31',title:'Prioridad en partos dobles',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['En los partos dobles, la prioridad del nacimiento atribuye al primer nacido los derechos que la ley reconozca al primogénito.'],keys:[{kind:'trap',text:'primer nacido'},{kind:'term',text:'primogénito'}],exam:'La regla se formula por prioridad del nacimiento: primer nacido.'},
  {id:'cc-art-32',label:'ARTÍCULO 32',title:'Extinción de la personalidad civil',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['La personalidad civil se extingue por la muerte de las personas.'],keys:[{kind:'term',text:'muerte'}],exam:'Es una regla directa y literal: muerte = extinción de personalidad civil.'},
  {id:'cc-art-33',label:'ARTÍCULO 33',title:'Duda sobre el orden de las muertes',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Si se duda, entre dos o más personas llamadas a sucederse, cuál murió primero, quien sostenga la muerte anterior de una u otra debe probarla.','A falta de prueba se presume que murieron al mismo tiempo y no se produce transmisión de derechos de una a otra.'],keys:[{kind:'actor',text:'quien sostenga la muerte anterior'},{kind:'trap',text:'debe probarla'},{kind:'term',text:'presunción de muerte simultánea'}],exam:'La carga de probar la premoriencia recae en quien la afirma. Sin prueba: muerte simultánea y sin transmisión sucesoria entre ellos.',trap:'No existe una presunción general de que falleció antes la persona de mayor o menor edad.'},
  {id:'cc-art-34',label:'ARTÍCULO 34',title:'Presunción de muerte del ausente',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Para la presunción de muerte del ausente y sus efectos, el Código remite al Título VIII del Libro I.'],keys:[{kind:'term',text:'Título VIII · ausencia'}],exam:'El artículo 34 es una norma de remisión. El desarrollo se estudia en el bloque de ausencia.'},
  {id:'cc-art-35',label:'ARTÍCULO 35',title:'Clases de personas jurídicas',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Son personas jurídicas las corporaciones, asociaciones y fundaciones de interés público reconocidas por la ley. Su personalidad comienza desde el instante en que, conforme a Derecho, quedan válidamente constituidas.','También son personas jurídicas las asociaciones de interés particular —civiles, mercantiles o industriales— a las que la ley conceda personalidad propia independiente de la de cada asociado.'],keys:[{kind:'term',text:'corporaciones, asociaciones y fundaciones'},{kind:'term',text:'válidamente constituidas'},{kind:'trap',text:'personalidad independiente'}],exam:'Art. 35 distingue interés público reconocido por ley e interés particular con personalidad propia concedida por ley.',trap:'No toda agrupación de personas es persona jurídica: debe concurrir el reconocimiento o atribución de personalidad que exige el artículo.'},
  {id:'cc-art-36',label:'ARTÍCULO 36',title:'Régimen de asociaciones de interés particular',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Las asociaciones del artículo 35.2 se rigen por las disposiciones relativas al contrato de sociedad, según la naturaleza de éste.'],keys:[{kind:'term',text:'contrato de sociedad'}],exam:'La remisión del art. 36 afecta a las asociaciones de interés particular del art. 35.2.'},
  {id:'cc-art-37',label:'ARTÍCULO 37',title:'Normas que determinan la capacidad civil',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['La capacidad civil de las corporaciones se regula por las leyes que las hayan creado o reconocido.','La capacidad de las asociaciones se regula por sus estatutos.','La capacidad de las fundaciones se regula por las reglas de su institución, debidamente aprobadas por disposición administrativa cuando ese requisito sea necesario.'],keys:[{kind:'actor',text:'corporaciones → leyes'},{kind:'actor',text:'asociaciones → estatutos'},{kind:'actor',text:'fundaciones → reglas de institución'}],exam:'Tríada de memoria: corporación/leyes; asociación/estatutos; fundación/reglas de institución.',trap:'Intercambiar estatutos y leyes de creación es un distractor típico.'},
  {id:'cc-art-38',label:'ARTÍCULO 38',title:'Capacidad de actuación de las personas jurídicas',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Las personas jurídicas pueden adquirir y poseer bienes de todas clases, contraer obligaciones y ejercitar acciones civiles o criminales, conforme a las leyes y reglas de su constitución.','La Iglesia se rige en este punto por lo concordado entre ambas potestades; los establecimientos de instrucción y beneficencia, por las leyes especiales.'],keys:[{kind:'term',text:'acciones civiles o criminales'},{kind:'trap',text:'conforme a leyes y reglas de constitución'}],exam:'El artículo 38 reconoce expresamente capacidad patrimonial, obligacional y procesal, incluso para ejercitar acciones criminales.'},
  {id:'cc-art-39',label:'ARTÍCULO 39',title:'Destino de bienes tras dejar de funcionar',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Si una corporación, asociación o fundación deja de funcionar por expirar su plazo, realizarse el fin para el que se constituyó o resultar imposible aplicar a ese fin su actividad y medios, los bienes reciben el destino previsto por las leyes, estatutos o cláusulas fundacionales.','Si nada se estableció previamente, los bienes se aplican a fines análogos en interés de la región, provincia o municipio que principalmente debieran recoger los beneficios de la institución extinguida.'],keys:[{kind:'trap',text:'leyes, estatutos o cláusulas fundacionales'},{kind:'term',text:'fines análogos'},{kind:'actor',text:'región, provincia o municipio'}],exam:'Primero manda el destino previamente previsto. Sólo a falta de previsión se aplica la regla subsidiaria de fines análogos.',trap:'No afirmes que los bienes pasan automáticamente al Estado o al municipio.'},
  {id:'cc-art-40',label:'ARTÍCULO 40',title:'Domicilio de las personas naturales',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Para ejercer derechos y cumplir obligaciones civiles, el domicilio de las personas naturales es el lugar de su residencia habitual y, en su caso, el que determine la Ley de Enjuiciamiento Civil.','El domicilio de los diplomáticos que residan en el extranjero por razón de su cargo y gocen de extraterritorialidad es el último que hubieran tenido en territorio español.'],keys:[{kind:'term',text:'residencia habitual'},{kind:'actor',text:'diplomáticos'},{kind:'trap',text:'último domicilio en territorio español'}],exam:'Persona natural = residencia habitual. Diplomático con extraterritorialidad en extranjero = último domicilio que tuvo en España.',note:'Domicilio civil y mera presencia física no son equivalentes.'},
  {id:'cc-art-41',label:'ARTÍCULO 41',title:'Domicilio de las personas jurídicas',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Si ni la ley de creación o reconocimiento, ni los estatutos ni las reglas de fundación fijan domicilio, la persona jurídica se entiende domiciliada donde esté establecida su representación legal o donde ejerza las principales funciones de su instituto.'],keys:[{kind:'trap',text:'regla subsidiaria'},{kind:'actor',text:'representación legal'},{kind:'term',text:'principales funciones'}],exam:'Art. 41 sólo entra en juego cuando las fuentes propias de la persona jurídica no han fijado domicilio.',trap:'No uses directamente representación legal/principales funciones si la ley, estatutos o reglas de fundación ya fijan domicilio.'}
 ],
 vocabulary:[
  {term:'Concebido',meaning:'Ser humano concebido al que el art. 29 tiene por nacido para efectos favorables si finalmente nace conforme al art. 30.',ref:'Art. 29'},
  {term:'Personalidad civil',meaning:'Aptitud básica para ser sujeto de relaciones jurídicas; se adquiere en los términos del art. 30 y se extingue por muerte.',ref:'Arts. 30 y 32'},
  {term:'Conmoriencia',meaning:'Denominación doctrinal de la situación en que no puede probarse cuál de varias personas llamadas a sucederse murió primero.',ref:'Art. 33'},
  {term:'Persona jurídica',meaning:'Sujeto distinto de las personas físicas que lo integran, reconocido por el ordenamiento en los supuestos legales.',ref:'Art. 35'},
  {term:'Residencia habitual',meaning:'Criterio principal con el que el art. 40 fija el domicilio civil de la persona natural.',ref:'Art. 40'},
  {term:'Representación legal',meaning:'Uno de los criterios subsidiarios del art. 41 para ubicar el domicilio de una persona jurídica.',ref:'Art. 41'}
 ],
 comparison:{headers:['Concepto','Regla','No confundas'],rows:[
  ['Concebido','Se tiene por nacido para efectos favorables si nace conforme art. 30','No personalidad plena desde concepción'],
  ['Nacimiento','Con vida + entero desprendimiento','No antiguas 24 horas'],
  ['Duda de premoriencia','Quien afirma debe probar; sin prueba, simultaneidad','No presunción por edad'],
  ['Capacidad corporación','Leyes de creación/reconocimiento','No estatutos como regla del art. 37'],
  ['Capacidad asociación','Estatutos','No reglas de fundación'],
  ['Capacidad fundación','Reglas de institución','No ley de creación como regla literal'],
  ['Domicilio persona natural','Residencia habitual','No mera estancia'],
  ['Domicilio persona jurídica','Primero fuente propia; subsidiariamente representación/principales funciones','No regla subsidiaria automática']
 ]},
 numbers:[{value:'Art. 29',meaning:'Protección del concebido para efectos favorables'},{value:'Art. 30',meaning:'Nacimiento con vida + entero desprendimiento'},{value:'2 grupos',meaning:'Personas jurídicas enumeradas en el art. 35'},{value:'3 fuentes',meaning:'Ley / estatutos / reglas de institución según entidad en art. 37'},{value:'2 criterios subsidiarios',meaning:'Representación legal o principales funciones para domicilio jurídico'}],
 review:[
  'Art. 29 protege al concebido para efectos favorables condicionado al nacimiento del art. 30.',
  'Art. 30 vigente: nacimiento con vida + entero desprendimiento; evita reglas históricas derogadas.',
  'Art. 31: primer nacido en parto doble recibe derechos de primogenitura que reconozca la ley.',
  'Art. 32: muerte extingue personalidad civil.',
  'Art. 33: carga de prueba de premoriencia; sin prueba, muerte simultánea y sin transmisión entre ellos.',
  'Art. 35: dos grupos de personas jurídicas y comienzo de personalidad del primer grupo al constituirse válidamente.',
  'Art. 37: corporación/leyes, asociación/estatutos, fundación/reglas de institución.',
  'Art. 39: destino previsto primero; subsidiariamente fines análogos de interés territorial.',
  'Art. 40: domicilio natural = residencia habitual; regla especial diplomáticos.',
  'Art. 41: domicilio jurídico subsidiario = representación legal o principales funciones.'
 ],
 questions:[
  q('Según el artículo 29, el concebido se tiene por nacido…',['Para todos los efectos sin condición.','Para los efectos que le sean favorables, si nace conforme al artículo 30.','Sólo para obligaciones.','Únicamente desde las 24 horas posteriores al parto.'],1,'El art. 29 establece una ficción condicionada para efectos favorables.','Art. 29'),
  q('La personalidad se adquiere…',['A las 24 horas del nacimiento.','Con la concepción.','Al nacer con vida una vez producido el entero desprendimiento del seno materno.','Con la inscripción registral.'],2,'Es la redacción vigente del art. 30.','Art. 30'),
  q('En un parto doble, los derechos que la ley reconozca al primogénito corresponden…',['Al de mayor peso.','Al primer nacido.','Al segundo nacido.','A ambos por igual necesariamente.'],1,'Art. 31: prioridad del nacimiento.','Art. 31'),
  q('La personalidad civil se extingue por…',['La ausencia.','La incapacitación.','La muerte.','La pérdida de nacionalidad.'],2,'Art. 32.','Art. 32'),
  q('Si no puede probarse cuál de dos personas llamadas a sucederse murió primero…',['Se presume que murió primero la mayor.','Se presume muerte simultánea y no hay transmisión de derechos entre ellas.','Se presume que murió primero la menor.','El juez decide por equidad.'],1,'Regla del art. 33.','Art. 33'),
  q('¿Quién debe probar la muerte anterior en el supuesto del artículo 33?',['Siempre el heredero de mayor edad.','Quien sostenga la muerte anterior de una u otra persona.','El Ministerio Fiscal en todo caso.','El Registro Civil.'],1,'La carga de la prueba corresponde a quien afirma la premoriencia.','Art. 33'),
  q('¿Cuál es persona jurídica conforme al artículo 35.1?',['Toda agrupación informal.','Una fundación de interés público reconocida por la ley.','Cualquier comunidad de vecinos por ese solo hecho.','Todo patrimonio separado.'],1,'El art. 35.1 incluye corporaciones, asociaciones y fundaciones de interés público reconocidas por la ley.','Art. 35'),
  q('La capacidad civil de las asociaciones se regula por…',['Las leyes que las crearon.','Sus estatutos.','Las reglas de su institución.','El Código Penal.'],1,'Art. 37.','Art. 37'),
  q('La capacidad civil de las corporaciones se regula por…',['Sus estatutos exclusivamente.','Las leyes que las hayan creado o reconocido.','Las reglas de fundación.','La residencia habitual.'],1,'Art. 37.','Art. 37'),
  q('Las personas jurídicas pueden, conforme al artículo 38…',['Adquirir bienes pero no contraer obligaciones.','Ejercitar acciones civiles pero nunca criminales.','Adquirir bienes, contraer obligaciones y ejercitar acciones civiles o criminales.','Sólo actuar mediante autorización judicial.'],2,'El art. 38 enumera esas facultades.','Art. 38'),
  q('Si al extinguirse una fundación no se hubiera previsto destino para sus bienes…',['Pasan siempre al Estado.','Se aplican a fines análogos en interés del territorio beneficiario correspondiente.','Se reparten necesariamente entre fundadores.','Quedan sin titular.'],1,'Es la regla subsidiaria del art. 39.','Art. 39'),
  q('Como regla civil, el domicilio de una persona natural es…',['Su lugar de nacimiento.','El lugar de su residencia habitual.','El municipio de empadronamiento necesariamente.','El lugar de trabajo.'],1,'Art. 40.','Art. 40'),
  q('El domicilio del diplomático residente en el extranjero por razón de su cargo y con extraterritorialidad será…',['La capital del Estado de destino.','El último que hubiera tenido en territorio español.','El Ministerio de Asuntos Exteriores.','Su lugar de nacimiento.'],1,'Regla especial del art. 40.','Art. 40'),
  q('Si la ley, estatutos o reglas de fundación no fijan domicilio de una persona jurídica…',['Se considera siempre Madrid.','Se atiende a su representación legal o al lugar de sus principales funciones.','Se atiende al domicilio del fundador más antiguo.','Carece de domicilio.'],1,'Art. 41 establece esos dos criterios subsidiarios.','Art. 41')
 ],
 previous:'/app/temario/tema-7/7-3',next:'/app/temario/tema-7/7-5'
};

const previous=previousOrdered.map((block,index)=>index===previousOrdered.length-1?{...block,next:'/app/temario/tema-7/7-4'}:block);
export const tema7Ordered:FxBlock[]=[...previous,block74];
export const tema7Content=Object.fromEntries(tema7Ordered.map(block=>[block.id,block])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(block=>({id:block.id,title:block.title,meta:block.range,href:block.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${block.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(block=>[block.id,block.title] as [string,string]);
