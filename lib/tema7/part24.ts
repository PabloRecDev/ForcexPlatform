import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part23';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block724:FxBlock={
 id:'7.24',short:'Defensor judicial',title:'Defensor judicial de la persona con discapacidad',
 norm:'Código Civil · Libro I · Título XI · Capítulo V',range:'Artículos 295 a 298',
 intro:'El defensor judicial cubre una necesidad de apoyo concreta: una imposibilidad, un conflicto de intereses, una situación pendiente de resolución o un apoyo ocasional. Que una necesidad se repita no la convierte necesariamente en continuada. El nombramiento y las posibles dispensas no eliminan la obligación de rendir cuentas.',
 nav:[{id:'cc-art-295',label:'Art. 295 · Supuestos y nombramiento'},{id:'cc-art-296',label:'Art. 296 · Pluralidad de apoyos'},{id:'cc-art-297',label:'Art. 297 · Régimen del defensor'},{id:'cc-art-298',label:'Art. 298 · Dispensas y cuentas'}],
 articles:[
  {id:'cc-art-295',label:'ARTÍCULO 295',title:'Cinco supuestos y audiencia de la persona',source:'Código Civil · BOE',sourceHref:BOE+'#art295',paragraphs:[
   'Se nombrará un defensor judicial de las personas con discapacidad en los cinco casos siguientes. Tras oír a la persona con discapacidad, la autoridad judicial nombrará a quien sea más idóneo para respetar, comprender e interpretar su voluntad, deseos y preferencias.'
  ],points:[
   '1.º Cuando, por cualquier causa, quien deba prestar apoyo no pueda hacerlo: hasta que cese la causa determinante o se designe a otra persona.',
   '2.º Cuando exista conflicto de intereses entre la persona con discapacidad y quien deba prestarle apoyo.',
   '3.º Durante la tramitación de la excusa alegada por el curador, cuando la autoridad judicial considere necesario el nombramiento.',
   '4.º Cuando se haya promovido la provisión de medidas judiciales de apoyo y la autoridad judicial considere necesario atender la administración de los bienes hasta que recaiga resolución judicial.',
   '5.º Cuando la persona con discapacidad necesite medidas de apoyo de carácter ocasional, aunque esa necesidad sea recurrente.'
  ],trap:'Ocasional no significa irrepetible. El supuesto 5.º admite expresamente el apoyo ocasional aunque sea recurrente.',note:'Los casos 3.º y 4.º incorporan una valoración de necesidad por la autoridad judicial; no basta la mera presentación de una excusa o de una solicitud de medidas de apoyo.',keys:[{kind:'number',text:'5 supuestos'},{kind:'actor',text:'autoridad judicial'},{kind:'term',text:'ocasional, aunque sea recurrente'}]},
  {id:'cc-art-296',label:'ARTÍCULO 296',title:'Si otra persona puede prestar el apoyo',source:'Código Civil · BOE',sourceHref:BOE+'#art296',paragraphs:[
   'No se nombrará defensor judicial si el apoyo se ha encomendado a más de una persona. La regla tiene dos excepciones: que ninguna pueda actuar o que la autoridad judicial considere necesario el nombramiento y lo motive.'
  ],note:'La mera existencia de varios apoyos no prohíbe siempre nombrar defensor. Hay que comprobar si alguno puede actuar y si existe una decisión judicial motivada.',keys:[{kind:'trap',text:'salvo que ninguna pueda actuar'},{kind:'trap',text:'necesidad motivada por la autoridad judicial'}]},
  {id:'cc-art-297',label:'ARTÍCULO 297',title:'Inhabilidad, excusa, remoción y respeto a la voluntad',source:'Código Civil · BOE',sourceHref:BOE+'#art297',paragraphs:[
   'Al defensor judicial se le aplican las causas de inhabilidad, excusa y remoción del curador. También se le aplican las obligaciones atribuidas al curador de conocer y respetar la voluntad, deseos y preferencias de la persona a la que se presta apoyo.'
  ],trap:'La remisión no afirma que todas las reglas de la curatela se apliquen sin distinción: identifica las causas y obligaciones que se trasladan.',keys:[{kind:'term',text:'inhabilidad, excusa y remoción'},{kind:'term',text:'voluntad, deseos y preferencias'}]},
  {id:'cc-art-298',label:'ARTÍCULO 298',title:'Dispensas en el nombramiento y rendición de cuentas',source:'Código Civil · BOE',sourceHref:BOE+'#art298',paragraphs:[
   'En el nombramiento se podrá dispensar al defensor judicial de la venta en subasta pública, fijando un precio mínimo, y de la aprobación judicial posterior de los actos.',
   'Una vez realizada su gestión, el defensor judicial deberá rendir cuentas de ella.'
  ],trap:'La dispensa de aprobación judicial posterior no equivale a una dispensa de rendición de cuentas. Esta última obligación subsiste.',note:'El artículo 298 no fija un plazo numérico para rendir cuentas: utiliza como referencia la gestión realizada. No debe importarse automáticamente el plazo de tres meses de la cuenta final del curador del artículo 292.',keys:[{kind:'term',text:'precio mínimo'},{kind:'trap',text:'podrá dispensar'},{kind:'term',text:'deberá rendir cuentas'}]}
 ],
 vocabulary:[
  {term:'Apoyo ocasional recurrente',meaning:'Necesidad de apoyo para ocasiones concretas que pueden repetirse; cabe defensor judicial.',ref:'Art. 295.5.º'},
  {term:'Conflicto de intereses',meaning:'Contraposición entre el interés de la persona y el de quien debe prestarle apoyo.',ref:'Art. 295.2.º'},
  {term:'Dispensa',meaning:'Exención que puede acordarse en el nombramiento para los controles expresamente previstos, sin eliminar la obligación de dar cuenta de la gestión.',ref:'Art. 298'}
 ],
 comparison:{headers:['Situación','Regla'],rows:[
  ['Apoyo ocasional, aunque recurrente','Defensor judicial: art. 295.5.º'],
  ['Apoyo de modo continuado','Curatela: art. 250'],
  ['Varios apoyos y alguno puede actuar','Regla: no nombrar defensor; cabe necesidad judicial motivada'],
  ['Dispensa de subasta','Puede acordarse al nombrar, fijando precio mínimo'],
  ['Dispensa de aprobación posterior','Puede acordarse al nombrar; subsiste rendición de cuentas']
 ]},
 numbers:[{value:'5 supuestos',meaning:'Casos de nombramiento del artículo 295'},{value:'Sin plazo numérico',meaning:'El artículo 298 exige rendir cuentas una vez realizada la gestión; no establece un número de días o meses'}],
 review:[
  'Imposibilidad de prestar apoyo: defensor hasta el cese de la causa o la designación de otra persona.',
  'Conflicto de intereses: supuesto autónomo de nombramiento.',
  'Excusa del curador en trámite y administración provisional de bienes: valoración judicial de necesidad.',
  'El apoyo ocasional puede ser recurrente.',
  'Audiencia de la persona con discapacidad antes del nombramiento; idoneidad para respetar, comprender e interpretar su voluntad.',
  'Pluralidad de apoyos: no se nombra defensor, salvo que ninguno pueda actuar o exista necesidad motivada.',
  'Se trasladan las causas de inhabilidad, excusa y remoción del curador y las obligaciones del artículo 297.',
  'La dispensa de subasta requiere fijar un precio mínimo; la aprobación posterior también puede dispensarse.',
  'Realizada la gestión, el defensor debe rendir cuentas.'
 ],
 questions:[
  q('Una persona necesita apoyo para un acto que se repite cada cierto tiempo. Si la necesidad es ocasional, el artículo 295:',['Excluye siempre al defensor judicial por la repetición.','Exige necesariamente curatela representativa.','Permite el defensor judicial aunque el apoyo sea recurrente.','Solo admite medidas voluntarias.'],2,'El apartado 5.º admite el apoyo ocasional aunque sea recurrente; no lo equipara al apoyo continuado.','Art. 295.5.º'),
  q('Quien debe prestar apoyo no puede hacerlo temporalmente. ¿Hasta cuándo cubre el defensor esta necesidad según el primer supuesto?',['Hasta que cese la causa o se designe a otra persona.','Hasta la siguiente revisión trienal de la curatela.','Siempre hasta la extinción de todas las medidas de apoyo.','Solo hasta la inscripción del nombramiento.'],0,'El apartado 1.º ofrece dos términos alternativos: cese de la causa o designación de otra persona.','Art. 295.1.º'),
  q('Durante la tramitación de una excusa del curador, el defensor judicial se nombra:',['A petición del curador sin valoración de necesidad.','Automáticamente al presentar la excusa.','Solo cuando la excusa haya sido admitida.','Cuando la autoridad judicial lo considere necesario.'],3,'La presentación de la excusa no produce un nombramiento automático: el apartado 3.º exige valoración judicial.','Art. 295.3.º'),
  q('Antes de nombrar al defensor conforme al artículo 295, debe oírse a:',['La entidad bancaria que administra los bienes.','La persona con discapacidad.','Los herederos forzosos en todo caso.','El notario que autorizó el último poder, exclusivamente.'],1,'El párrafo final exige oír a la persona y elegir a quien mejor pueda respetar, comprender e interpretar su voluntad, deseos y preferencias.','Art. 295'),
  q('¿Qué criterio preside la elección del defensor judicial?',['La mayor edad entre los familiares.','El mayor patrimonio del candidato.','La idoneidad para respetar, comprender e interpretar la voluntad, deseos y preferencias de la persona.','El orden de llamamientos de la sucesión intestada.'],2,'No se establece aquí un orden familiar rígido: el artículo utiliza un criterio de idoneidad vinculado a la voluntad de la persona.','Art. 295'),
  q('El apoyo está encomendado a varias personas. El artículo 296 permite nombrar defensor si:',['Ninguna puede actuar o la autoridad judicial lo considera necesario motivadamente.','Una de ellas lo solicita, sin más requisitos.','Hay bienes inmuebles, aunque todos puedan actuar.','Ha transcurrido un año desde el nombramiento de los apoyos.'],0,'Son las dos excepciones expresas a la regla de no nombrar defensor cuando hay pluralidad de apoyos.','Art. 296'),
  q('Señale la afirmación incorrecta sobre la pluralidad de apoyos:',['Como regla, no se nombra defensor judicial.','Puede nombrarse si ninguno puede actuar.','Cabe nombrarlo por necesidad judicial motivada.','Impide el nombramiento de defensor en cualquier circunstancia.'],3,'La prohibición absoluta omite las dos excepciones que contiene el artículo 296.','Art. 296'),
  q('¿Qué causas del régimen del curador se aplican expresamente al defensor?',['Solo las de excusa.','Las de inhabilidad, excusa y remoción.','Solo las de remoción.','Las de adquisición de vecindad civil.'],1,'El artículo 297 remite a esas tres categorías, además de las obligaciones relativas a voluntad, deseos y preferencias.','Art. 297'),
  q('La obligación de conocer y respetar la voluntad, deseos y preferencias de la persona:',['Solo vincula al curador representativo.','Puede excluirse libremente en el nombramiento.','También se aplica al defensor judicial.','Solo se aplica cuando hay parentesco.'],2,'El artículo 297 traslada expresamente estas obligaciones al defensor judicial.','Art. 297'),
  q('Para dispensar al defensor de vender en subasta pública, en el nombramiento:',['Se fijará un precio mínimo.','Basta que el defensor elija después cualquier precio.','Debe declararse extinguida la curatela.','Se exige un plazo mínimo de seis años.'],0,'El artículo 298 vincula la dispensa de subasta a la fijación de un precio mínimo.','Art. 298'),
  q('¿Puede dispensarse la aprobación judicial posterior de los actos del defensor?',['Nunca, aunque lo acuerde el nombramiento.','Solo por decisión unilateral del defensor.','Solo si lo acepta el Ministerio Fiscal sin resolución.','Sí, en el nombramiento.'],3,'Es una de las dispensas que el artículo 298 permite acordar al nombrar al defensor.','Art. 298'),
  q('Un defensor ha sido dispensado de aprobación judicial posterior. Al terminar su gestión:',['Queda exento de todo control de cuentas.','Debe rendir cuentas de su gestión.','Solo informa si lo pide un heredero.','Dispone siempre de cinco años para presentar cuentas.'],1,'La obligación final del artículo 298 subsiste aunque se haya dispensado la aprobación posterior de los actos.','Art. 298'),
  q('¿Qué plazo numérico fija el artículo 298 para la rendición de cuentas?',['Quince días desde el nombramiento.','Tres meses desde la aprobación.','Ninguno: exige rendir cuentas una vez realizada la gestión.','Cinco años desde el cese.'],2,'No debe trasladarse a este artículo el plazo de la cuenta general del curador del artículo 292.','Art. 298'),
  q('Promovidas medidas judiciales de apoyo, ¿qué necesidad provisional contempla el artículo 295.4.º?',['Atender la administración de los bienes hasta que recaiga resolución judicial.','Declarar automáticamente la incapacidad de la persona.','Aprobar definitivamente la cuenta del anterior curador.','Modificar por sí solo el testamento de la persona.'],0,'La autoridad judicial debe considerar necesario proveer a esa administración durante la tramitación.','Art. 295.4.º'),
  q('El conflicto de intereses que justifica el defensor del artículo 295.2.º se produce entre:',['Dos herederos que no prestan apoyo.','La persona y cualquier acreedor sin más relación.','Dos órganos del Registro Civil.','La persona con discapacidad y quien deba prestarle apoyo.'],3,'El supuesto conecta el conflicto con la persona que debe prestar el apoyo.','Art. 295.2.º'),
  q('Compare el artículo 298 con el 292:',['Ambos fijan cinco años para presentar la cuenta final.','El 292 fija tres meses para la cuenta del curador; el 298 exige cuenta tras la gestión sin fijar plazo numérico.','El 298 excluye siempre la rendición de cuentas.','El 292 solo se aplica a la venta en subasta del defensor.'],1,'Son obligaciones de sujetos y preceptos distintos; los cinco años del 292 son prescripción de la acción para exigir rendición.','Arts. 292 y 298')
 ],
 previous:'/app/temario/tema-7/7-23',next:'/app/temario/tema-7/7-25'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-24':b.next})),block724];
