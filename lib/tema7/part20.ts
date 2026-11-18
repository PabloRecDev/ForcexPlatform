import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part19';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block720:FxBlock={
 id:'7.20',
 short:'Remoción, excusa y retribución del curador',
 title:'Remoción, excusa y retribución del curador',
 norm:'Código Civil · Libro I · Título XI · Capítulo IV · Sección 2.ª',
 range:'Artículos 278 a 281',
 intro:'Este tramo es muy de examen porque combina causas, legitimación, un plazo concreto y consecuencias económicas. La idea práctica es distinguir tres situaciones: al curador se le aparta por mal desempeño o inhabilidad; el curador pide excusarse por una carga excesiva o dificultad grave; y, si desempeña el cargo, puede tener derecho a retribución, gastos e indemnización en los términos legales.',
 nav:[
  {id:'cc-art-278',label:'Art. 278 · Remoción'},
  {id:'cc-art-279',label:'Art. 279 · Excusa'},
  {id:'cc-art-280',label:'Art. 280 · Disposición testamentaria'},
  {id:'cc-art-281',label:'Art. 281 · Retribución y protección'}
 ],
 articles:[
  {id:'cc-art-278',label:'ARTÍCULO 278',title:'Cuándo puede ser removido el curador',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La remoción procede cuando, después del nombramiento, el curador incurre en una causa legal de inhabilidad o se conduce mal en el desempeño: incumplimiento de los deberes del cargo, notoria ineptitud o, cuando corresponda, problemas de convivencia graves y continuados con la persona a la que presta apoyo.',
   'La autoridad judicial puede decretar la remoción de oficio o a solicitud de la persona a cuyo favor se estableció el apoyo o del Ministerio Fiscal. El cauce es un expediente de jurisdicción voluntaria.',
   'Durante la tramitación, la autoridad judicial puede suspender al curador y, si lo considera necesario, nombrar un defensor judicial. Una vez declarada la remoción, se nombra nuevo curador salvo que resulte más adecuada otra medida de apoyo.'
  ],keys:[{kind:'term',text:'causa legal de inhabilidad'},{kind:'term',text:'incumplimiento · ineptitud · convivencia grave'},{kind:'actor',text:'persona apoyada · Ministerio Fiscal · autoridad judicial'},{kind:'term',text:'jurisdicción voluntaria'},{kind:'actor',text:'defensor judicial'}]},
  {id:'cc-art-279',label:'ARTÍCULO 279',title:'La excusa no libera inmediatamente del cargo',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'El desempeño de la curatela es excusable cuando resulte excesivamente gravoso o entrañe grave dificultad para la persona nombrada. También puede alegarse una causa de excusa que aparezca durante el ejercicio del cargo.',
   'Las personas jurídicas privadas pueden excusarse si carecen de medios suficientes para desempeñar adecuadamente la curatela o si las condiciones del ejercicio no son acordes con sus fines estatutarios.',
   'La causa de excusa debe alegarse dentro de los quince días desde que se conoce el nombramiento. Si la causa es sobrevenida, puede alegarse en cualquier momento.',
   'Mientras la autoridad judicial resuelve, el nombrado sigue obligado a ejercer. Si deja de hacerlo y hace falta una actuación de apoyo, puede nombrarse defensor judicial; si la excusa termina siendo rechazada, el sustituido responde de los gastos ocasionados. Admitida la excusa, se nombra nuevo curador.'
  ],keys:[{kind:'number',text:'15 días'},{kind:'trap',text:'causa sobrevenida → cualquier momento'},{kind:'trap',text:'mientras se resuelve, sigue obligado a ejercer'},{kind:'actor',text:'defensor judicial'}],exam:'El plazo de 15 días sólo se refiere a la causa conocida al tiempo del nombramiento. La causa sobrevenida puede alegarse en cualquier momento.'},
  {id:'cc-art-280',label:'ARTÍCULO 280',title:'Excusarse puede tener una consecuencia testamentaria',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Si alguien fue nombrado curador en atención a una disposición testamentaria y se excusa de la curatela por cualquier causa, pierde lo que el testador le hubiera dejado precisamente en consideración a ese nombramiento.'
  ],keys:[{kind:'term',text:'disposición testamentaria'},{kind:'trap',text:'excusa → pérdida de lo dejado por razón del nombramiento'}]},
  {id:'cc-art-281',label:'ARTÍCULO 281',title:'Retribución, gastos, daños y prohibición de desprotección',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'El curador tiene derecho a retribución siempre que el patrimonio de la persona con discapacidad lo permita. También tiene derecho al reembolso de gastos justificados y a la indemnización de los daños sufridos sin culpa por su parte durante el ejercicio de la función, todo ello con cargo a dicho patrimonio.',
   'La autoridad judicial fija el importe y la forma de percepción teniendo en cuenta el trabajo que debe realizarse y el valor y rentabilidad de los bienes.',
   'Ni la admisión de una excusa ni la remoción de la persona física o jurídica designada para prestar apoyo pueden dejar a la persona que precisa apoyos en situación de desprotección o indefensión. La autoridad judicial debe actuar de oficio con la colaboración necesaria de los llamados a prestar apoyo; si no puede contar con ellos, es inexcusable la colaboración de los organismos o entidades públicas competentes y del Ministerio Fiscal.',
   'No concurrirá causa de excusa cuando el desempeño de los apoyos haya sido encomendado a entidad pública.'
  ],keys:[{kind:'trap',text:'retribución sólo si el patrimonio lo permite'},{kind:'term',text:'gastos justificados'},{kind:'term',text:'daños sin culpa'},{kind:'actor',text:'autoridad judicial fija importe y modo'},{kind:'trap',text:'nunca desprotección o indefensión'}]}
 ],
 vocabulary:[
  {term:'Remoción',meaning:'Separación judicial del curador por inhabilidad o desempeño inadecuado.',ref:'Art. 278'},
  {term:'Excusa',meaning:'Causa que puede justificar que una persona no asuma o deje de ejercer la curatela.',ref:'Art. 279'},
  {term:'Causa sobrevenida',meaning:'Motivo de excusa aparecido durante el desempeño; puede alegarse en cualquier momento.',ref:'Art. 279'},
  {term:'Retribución',meaning:'Compensación económica del curador condicionada a que el patrimonio de la persona apoyada lo permita.',ref:'Art. 281'}
 ],
 comparison:{headers:['Figura','Quién / cuándo','Efecto principal'],rows:[
  ['Remoción','Inhabilidad o mal desempeño','Separación del curador'],
  ['Excusa inicial','Carga excesiva o grave dificultad','Debe alegarse en 15 días desde conocimiento del nombramiento'],
  ['Excusa sobrevenida','La causa aparece durante el ejercicio','Puede alegarse en cualquier momento'],
  ['Retribución','Si el patrimonio lo permite','La fija la autoridad judicial'],
  ['Excusa o remoción','En ningún caso','Puede generar desprotección o indefensión']
 ]},
 numbers:[
  {value:'15 días',meaning:'Plazo para alegar la causa de excusa conocida desde el nombramiento.'}
 ],
 review:[
  'Art. 278: remoción por inhabilidad, incumplimiento, ineptitud o problemas graves y continuados de convivencia.',
  'La autoridad judicial puede actuar de oficio o a solicitud de la persona apoyada o del Ministerio Fiscal.',
  'Durante el expediente puede suspender al curador y nombrar defensor judicial.',
  'Art. 279: la curatela puede excusarse si resulta excesivamente gravosa o entraña grave dificultad.',
  'Plazo ordinario de excusa: quince días desde el conocimiento del nombramiento.',
  'Causa sobrevenida: puede alegarse en cualquier momento.',
  'Mientras se resuelve la excusa, el nombrado sigue obligado a ejercer.',
  'Art. 280: quien se excusa pierde lo dejado por testamento en consideración al nombramiento.',
  'Art. 281: retribución condicionada al patrimonio; también gastos justificados e indemnización de daños sin culpa.',
  'Excusa y remoción nunca pueden producir desprotección o indefensión.',
  'Si los apoyos se han encomendado a entidad pública, no concurre causa de excusa.'
 ],
 questions:[
  q('¿Cuál puede ser causa de remoción del curador?',['Una mera discrepancia puntual.','Notoria ineptitud en el ejercicio.','Solicitar información al juez.','No convivir con la persona apoyada.'],1,'El artículo 278 menciona expresamente la notoria ineptitud.','Art. 278'),
  q('La remoción del curador puede ser promovida por:',['Sólo el Ministerio Fiscal.','La autoridad judicial de oficio, la persona apoyada o el Ministerio Fiscal.','Sólo familiares.','Sólo el curador sustituto.'],1,'El art. 278 contempla esas vías.','Art. 278'),
  q('Durante un expediente de remoción, la autoridad judicial:',['Nunca puede suspender al curador.','Puede suspenderlo y, si procede, nombrar defensor judicial.','Debe extinguir toda medida de apoyo.','Sólo puede imponer una multa.'],1,'El artículo 278 permite ambas medidas provisionales.','Art. 278'),
  q('El plazo para alegar una causa de excusa conocida desde el nombramiento es de:',['5 días.','10 días.','15 días.','30 días.'],2,'El artículo 279 fija quince días.','Art. 279'),
  q('Si la causa de excusa es sobrevenida:',['Debe alegarse en 48 horas.','Puede alegarse en cualquier momento.','Ya no puede alegarse.','Sólo puede alegarla una persona jurídica.'],1,'El artículo 279 permite alegarla en cualquier momento.','Art. 279'),
  q('Mientras se resuelve la excusa, el nombrado:',['Queda liberado automáticamente.','Sigue obligado a ejercer su función.','Pierde toda responsabilidad.','Debe delegar en el Ministerio Fiscal.'],1,'La obligación continúa hasta que se resuelva la excusa.','Art. 279'),
  q('Si un curador nombrado en atención a una disposición testamentaria se excusa:',['Conserva siempre lo dejado por el testador.','Pierde lo que se le hubiera dejado en consideración al nombramiento.','Debe devolver toda su herencia.','Sólo pierde la retribución judicial.'],1,'Esa es la consecuencia específica del artículo 280.','Art. 280'),
  q('El derecho del curador a retribución existe:',['Siempre y con cargo al Estado.','Si el patrimonio de la persona con discapacidad lo permite.','Sólo si es familiar.','Sólo en curatela representativa.'],1,'El artículo 281 condiciona la retribución a la suficiencia del patrimonio.','Art. 281'),
  q('¿Quién fija el importe y forma de percibir la retribución?',['El propio curador.','La autoridad judicial.','El Notario.','El Ministerio Fiscal en exclusiva.'],1,'Corresponde a la autoridad judicial.','Art. 281'),
  q('La excusa o remoción del curador:',['Puede dejar temporalmente sin apoyo a la persona.','No puede generar desprotección o indefensión.','Extingue necesariamente la curatela.','Impide nombrar defensor judicial.'],1,'El artículo 281 exige evitar en todo caso la desprotección o indefensión.','Art. 281'),
  q('Los apoyos han sido encomendados a una entidad pública. Según el artículo 281:',['Puede excusarse por falta de medios como una entidad privada.','Puede excusarse siempre que lo solicite.','No concurre causa de excusa.','La excusa se admite al transcurrir quince días.'],2,'El último párrafo del artículo 281 excluye la causa de excusa cuando los apoyos se encomiendan a entidad pública; no debe trasladarse el régimen de las personas jurídicas privadas.','Art. 281')
 ],
 previous:'/app/temario/tema-7/7-19'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-20':b.next})),block720];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
