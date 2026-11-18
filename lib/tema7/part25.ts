import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part24';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block725:FxBlock={
 id:'7.25',short:'Responsabilidad y Registro Civil',title:'Daños a terceros, inscripción de apoyos y preceptos derogados',
 norm:'Código Civil · Libro I · Título XI, capítulo VI, y Título XII',range:'Artículos 299 a 332, incluido 299 bis',
 intro:'El cierre del Libro I diferencia la responsabilidad de la persona con discapacidad por daños a terceros de la responsabilidad de quien le presta apoyo. Después establece qué resoluciones y documentos deben inscribirse en el Registro Civil. Los artículos derogados se identifican como tales, sin reconstruir reglas históricas como si siguieran vigentes.',
 nav:[{id:'cc-art-299',label:'Art. 299 · Daños causados a otros'},{id:'cc-art-299-bis',label:'Art. 299 bis · Derogado'},{id:'cc-art-300',label:'Art. 300 · Inscripción registral'},{id:'cc-art-301',label:'Arts. 301–324 · Derogados'},{id:'cc-art-325',label:'Arts. 325–332 · Derogados'}],
 articles:[
  {id:'cc-art-299',label:'ARTÍCULO 299',title:'Responsabilidad por daños causados a otros',source:'Código Civil · BOE',sourceHref:BOE+'#art299',paragraphs:[
   'La persona con discapacidad responde por los daños causados a otros conforme al capítulo II del título XVI del Libro Cuarto del Código Civil. La remisión no excluye lo establecido sobre responsabilidad extracontractual respecto de otros posibles responsables.'
  ],note:'El artículo 294 trata de daños causados por el curador a la persona apoyada; el 299, de daños causados por esta persona a otros. No son la misma relación de responsabilidad.',trap:'La discapacidad no equivale a una exención general de responsabilidad civil. Tampoco permite afirmar, a partir de este artículo, que el curador responda automáticamente de cualquier daño.',keys:[{kind:'actor',text:'persona con discapacidad'},{kind:'term',text:'responsabilidad extracontractual'},{kind:'trap',text:'sin perjuicio de otros posibles responsables'}]},
  {id:'cc-art-299-bis',label:'ARTÍCULO 299 BIS',title:'Precepto derogado',source:'Código Civil · BOE',sourceHref:BOE+'#art299bis',paragraphs:['El artículo 299 bis está derogado. No contiene una regla vigente que deba memorizarse como parte del sistema actual de apoyos.'],keys:[{kind:'trap',text:'derogado'}]},
  {id:'cc-art-300',label:'ARTÍCULO 300',title:'Inscripción de resoluciones y documentos notariales',source:'Código Civil · BOE',sourceHref:BOE+'#art300',paragraphs:[
   'Las resoluciones judiciales y los documentos públicos notariales sobre los cargos tutelares y las medidas de apoyo a personas con discapacidad habrán de inscribirse en el Registro Civil.'
  ],trap:'El artículo no se limita a las resoluciones judiciales: incluye también los documentos públicos notariales. El registro indicado es el Civil, no el de la Propiedad.',keys:[{kind:'actor',text:'Registro Civil'},{kind:'term',text:'resoluciones judiciales'},{kind:'term',text:'documentos públicos notariales'},{kind:'term',text:'cargos tutelares y medidas de apoyo'}]},
  {id:'cc-art-301',label:'ARTÍCULOS 301–324',title:'Tramo derogado del Título XII',source:'Código Civil · BOE',sourceHref:BOE+'#art301a324',paragraphs:['Los artículos 301 a 324 están derogados. Su numeración no autoriza a estudiar como vigentes los contenidos que tuvieron en redacciones anteriores.'],keys:[{kind:'trap',text:'artículos 301 a 324: derogados'}]},
  {id:'cc-art-325',label:'ARTÍCULOS 325–332',title:'Cierre derogado del Libro I',source:'Código Civil · BOE',sourceHref:BOE+'#art325',paragraphs:['Los artículos 325 a 332 están derogados. La obligación de inscripción del artículo 300 no permite atribuir vigencia a este tramo.'],keys:[{kind:'trap',text:'artículos 325 a 332: derogados'}]}
 ],
 vocabulary:[
  {term:'Responsabilidad extracontractual',meaning:'Responsabilidad por daños al margen de una relación contractual, objeto de la remisión del artículo 299.',ref:'Art. 299'},
  {term:'Documentos públicos notariales',meaning:'Documentos que el artículo 300 incluye, junto con las resoluciones judiciales, cuando versan sobre cargos tutelares o medidas de apoyo.',ref:'Art. 300'},
  {term:'Derogación',meaning:'Situación de los preceptos sin contenido vigente identificados en este bloque; no equivale a que todo el Título XII esté derogado.',ref:'Arts. 299 bis y 301–332'}
 ],
 comparison:{headers:['Precepto','Materia / estado'],rows:[
  ['294','Daños del curador a la persona apoyada por culpa o negligencia'],
  ['299','Daños causados por la persona con discapacidad a terceros; remisión y otros posibles responsables'],
  ['299 bis','Derogado'],
  ['300','Inscripción en Registro Civil de resoluciones y documentos públicos notariales'],
  ['301–324 y 325–332','Derogados; no se estudia contenido histórico como vigente']
 ]},
 numbers:[{value:'Libro IV · XVI · II',meaning:'Remisión del artículo 299: Libro Cuarto, título XVI, capítulo II'},{value:'300',meaning:'Precepto con contenido del Título XII sobre inscripción registral; número de localización, no plazo'},{value:'301–332',meaning:'Tramo derogado al final del Libro I; numeración de artículos, no cifra de examen autónoma'}],
 review:[
  'La persona con discapacidad responde por daños a terceros conforme a la remisión del artículo 299.',
  'Esa remisión deja a salvo la responsabilidad extracontractual de otros posibles responsables.',
  'No confundir daños del curador a la persona apoyada (294) con daños de esta persona a terceros (299).',
  'El artículo 299 bis está derogado.',
  'Resoluciones judiciales y documentos públicos notariales sobre cargos tutelares y apoyos: inscripción en Registro Civil.',
  'El Título XII conserva el artículo 300; los artículos 301–332 están derogados.',
  'Repaso de apoyos: medidas voluntarias, guarda de hecho, curatela y defensor judicial; no equiparar apoyo con sustitución general de la voluntad.',
  'Contrasta en el repaso final las edades de emancipación, los plazos de nacionalidad, ausencia y cuentas, y las excepciones a cada regla en sus bloques correspondientes.'
 ],
 questions:[
  q('El artículo 299 remite para los daños causados por la persona con discapacidad a:',['Las normas de nacionalidad exclusivamente.','El capítulo II del título XVI del Libro Cuarto.','La regulación de alimentos entre parientes.','El procedimiento de inscripción matrimonial.'],1,'La remisión del artículo 299 se dirige expresamente a ese capítulo del Libro Cuarto.','Art. 299'),
  q('La remisión del artículo 299:',['Excluye cualquier otro responsable.','Hace responsable al curador en todos los casos.','Elimina la responsabilidad de la persona apoyada.','Deja a salvo lo establecido para otros posibles responsables en materia extracontractual.'],3,'La cláusula «sin perjuicio» impide convertir el artículo en una regla de responsabilidad exclusiva.','Art. 299'),
  q('¿Qué relación de daños corresponde al artículo 294 y no al 299?',['Los daños del curador a la persona apoyada por culpa o negligencia.','Los daños causados por la persona apoyada a un tercero.','Toda responsabilidad por incumplimiento contractual de un tercero.','La responsabilidad del Registro Civil por una inscripción.'],0,'El artículo 294 regula la responsabilidad del curador frente a la persona apoyada; el 299 tiene otro sujeto causante y destinatario del daño.','Arts. 294 y 299'),
  q('El estado del artículo 299 bis en la redacción contrastada es:',['Vigente, con una regla de tutela de adultos.','Suspendido temporalmente.','Derogado.','Pendiente de desarrollo reglamentario.'],2,'No debe reconstruirse como vigente su contenido histórico: figura derogado.','Art. 299 bis'),
  q('¿En qué registro deben inscribirse los actos del artículo 300?',['Registro de la Propiedad.','Registro Civil.','Registro Mercantil.','Registro de Entidades Religiosas.'],1,'El precepto identifica el Registro Civil para resoluciones y documentos sobre cargos tutelares y apoyos.','Art. 300'),
  q('El artículo 300 incluye:',['Solo sentencias penales.','Únicamente documentos privados.','Solo resoluciones judiciales, excluyendo documentos notariales.','Resoluciones judiciales y documentos públicos notariales sobre cargos tutelares y medidas de apoyo.'],3,'Las dos clases de instrumentos están expresamente incluidas.','Art. 300'),
  q('¿Qué afirmación sobre el Título XII es correcta?',['El artículo 300 conserva contenido y los artículos 301–332 están derogados.','Todos sus artículos están derogados, incluido el 300.','Solo están derogados los artículos 325–332.','El artículo 299 bis forma parte de su contenido vigente.'],0,'El artículo 300 contiene la regla de inscripción; los dos tramos siguientes figuran derogados.','Art. 300 y arts. 301–332'),
  q('Un manual antiguo atribuye contenido vigente a los artículos 301–324. Para estudiar la redacción contrastada:',['Debe memorizarse por conservar su numeración.','Debe aplicarse solo a menores.','Se identificará el tramo como derogado.','Se sustituirá su registro por el de la Propiedad.'],2,'La permanencia de la numeración en una consolidación no mantiene vigente su regulación histórica.','Arts. 301–324'),
  q('¿Cuál de estos tramos aparece derogado al final del Libro I?',['Arts. 295–298.','Arts. 325–332.','Arts. 282–286.','Arts. 291–294.'],1,'El último tramo del Libro I carece de contenido vigente en la redacción contrastada.','Arts. 325–332'),
  q('De la discapacidad, por sí sola, el artículo 299 permite deducir:',['Una exención general de responsabilidad.','Responsabilidad exclusiva de la entidad pública.','Responsabilidad automática del curador.','Ninguna de esas reglas: remite a la regulación de daños y deja a salvo otros responsables.'],3,'El artículo no establece esas exenciones o sustituciones automáticas.','Art. 299'),
  q('Una resolución judicial sobre una medida de apoyo, según el artículo 300:',['Habrá de inscribirse en el Registro Civil.','Se inscribe solo si existe un inmueble.','Se inscribe exclusivamente en el Registro Mercantil.','Queda fuera del Registro Civil por ser judicial.'],0,'El carácter judicial no excluye la inscripción: es uno de los instrumentos previstos expresamente.','Art. 300'),
  q('La obligación de inscripción del artículo 300:',['Reactiva los artículos 301–332.','Se refiere exclusivamente a la tutela de menores, nunca a apoyos.','Comprende los instrumentos previstos sobre cargos tutelares y medidas de apoyo, sin reactivar preceptos derogados.','Dispensa al defensor judicial de rendir cuentas.'],2,'La obligación registral tiene su ámbito propio y no altera el estado de derogación ni las obligaciones de otros preceptos.','Art. 300')
 ],
 previous:'/app/temario/tema-7/7-24',next:'/app/temario/tema-7/repaso'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered,block725];
