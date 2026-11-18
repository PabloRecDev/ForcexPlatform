import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part11';

const BOE='https://www.boe.es/eli/es/rd/1889/07/24/(1)/con/20250103';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block712:FxBlock={
 id:'7.12',
 short:'Ausencia y fallecimiento',
 title:'Ausencia legal y declaración de fallecimiento',
 norm:'Código Civil · Libro I · Título VIII',
 range:'Artículos 181 a 198',
 intro:'La ausencia civil se estudia mejor siguiendo su secuencia real: desaparición, defensa provisional, declaración de ausencia, representación y, en su caso, declaración de fallecimiento. En este título los plazos cambian según el supuesto; por eso interesa asociar cada cifra a su hecho desencadenante.',
 nav:[
  {id:'cc-art-181',label:'Arts. 181-183 · Desaparición y ausencia legal'},
  {id:'cc-art-184',label:'Arts. 184-188 · Representación y patrimonio'},
  {id:'cc-art-189',label:'Arts. 189-192 · Efectos sobre derechos y sucesiones'},
  {id:'cc-art-193',label:'Arts. 193-194 · Declaración de fallecimiento'},
  {id:'cc-art-195',label:'Arts. 195-197 · Efectos patrimoniales y retorno'},
  {id:'cc-art-198',label:'Art. 198 · Registro Civil'}
 ],
 articles:[
  {
   id:'cc-art-181',label:'ARTÍCULOS 181-183',title:'Defensa del desaparecido y cuándo existe ausencia legal',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Desaparecida una persona de su domicilio o de su última residencia sin noticias, puede nombrarse un defensor para los asuntos judiciales o negocios que no admitan demora sin perjuicio grave. El Código atribuye esta actuación al Secretario judicial —denominación que hoy debe entenderse referida al Letrado de la Administración de Justicia—, a instancia de parte interesada o del Ministerio Fiscal.',
    'El cónyuge presente mayor de edad y no separado legalmente es el defensor nato; a falta de éste, el pariente más próximo hasta el cuarto grado. Si faltan parientes, no están presentes o existe urgencia notoria, se designará una persona solvente y de buenos antecedentes, previa audiencia del Ministerio Fiscal.',
    'Deben promover la declaración de ausencia, sin orden de preferencia, el cónyuge no separado legalmente, los parientes consanguíneos hasta el cuarto grado y el Ministerio Fiscal. También puede solicitarla quien estime racionalmente tener sobre los bienes del desaparecido un derecho ejercitable en vida o dependiente de su muerte.',
    'Existe ausencia legal pasado un año desde las últimas noticias —o desde la desaparición— si no se dejó apoderado con facultades de administración de todos los bienes. Si existía ese apoderamiento general, el plazo es de tres años. Si el mandato termina por muerte, renuncia justificada o caducidad, vuelve a operar la referencia de un año cuando se ignore el paradero del desaparecido.',
    'Inscrita la declaración de ausencia en el Registro Civil, se extinguen de derecho los mandatos generales o especiales otorgados por el ausente.'
   ],
   keys:[
    {kind:'actor',text:'Letrado de la Administración de Justicia'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'number',text:'parientes hasta 4.º grado'},{kind:'number',text:'1 año sin apoderado general'},{kind:'number',text:'3 años con apoderado general'},{kind:'term',text:'defensor nato'},{kind:'trap',text:'extinción de mandatos tras inscripción de ausencia'}
   ],
   note:'Desaparición y ausencia legal no son equivalentes. El art. 181 permite protección inmediata del desaparecido; la ausencia legal exige los plazos del art. 183.'
  },
  {
   id:'cc-art-184',label:'ARTÍCULOS 184-188',title:'Representante del ausente, obligaciones y patrimonio',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Salvo motivo grave, la representación del declarado ausente corresponde, por este orden, al cónyuge presente mayor de edad no separado legalmente o de hecho; al hijo mayor de edad —con preferencia de quienes convivían con el ausente y, entre éstos, del mayor—; al ascendiente más próximo de menos edad; y a los hermanos mayores de edad que hubieran convivido familiarmente con el ausente, con preferencia del mayor. A falta de todos ellos se designa representante dativo.',
    'El representante debe inventariar los bienes muebles y describir los inmuebles, conservar y defender el patrimonio y obtener sus rendimientos normales. La garantía puede exigirse en los términos del art. 185; los tres primeros grupos de representantes legítimos quedan exceptuados de esa obligación.',
    'Los representantes legítimos tienen la posesión temporal del patrimonio y participan en los productos líquidos según las reglas del art. 186. En el caso de los hermanos del número 4 del art. 184, nunca pueden retener más de dos tercios de los productos líquidos; el tercio restante queda reservado al ausente o a sus herederos o causahabientes.',
    'Los bienes del ausente no pueden venderse, gravarse, hipotecarse o darse en prenda salvo necesidad o utilidad evidente reconocida por la autoridad judicial competente. La autorización fijará también el destino del importe obtenido.',
    'Si durante la representación aparece alguien con mejor derecho a la posesión, desplaza al representante actual, pero sólo hace suyos los productos desde la presentación de la demanda. Si reaparece el ausente, recupera su patrimonio en el estado en que se encuentre; los productos ya percibidos sólo se restituyen cuando haya mediado mala fe en los términos del art. 187.',
    'Probada la muerte del ausente, se abre la sucesión a favor de quienes fueran sus sucesores en el momento del fallecimiento. Si un tercero acredita por documento fehaciente haber adquirido bienes del ausente, cesa la representación respecto de esos bienes.'
   ],
   keys:[
    {kind:'number',text:'4 órdenes de preferencia'},{kind:'term',text:'representante legítimo / dativo'},{kind:'number',text:'máximo 2/3 de productos líquidos para hermanos del art. 184.4'},{kind:'trap',text:'enajenación sólo por necesidad o utilidad evidente'},{kind:'term',text:'documento fehaciente'},{kind:'trap',text:'mala fe: restitución ampliada'}
   ],
   exam:'La secuencia del art. 184 y el límite de dos tercios del art. 186 son de los puntos más fáciles de convertir en distractores.'
  },
  {
   id:'cc-art-189',label:'ARTÍCULOS 189-192',title:'Efectos de la ausencia sobre matrimonio, derechos y sucesiones',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'El cónyuge del ausente tiene derecho a la separación de bienes.',
    'Para reclamar un derecho en nombre del ausente debe probarse que existía en el momento en que su existencia era necesaria para adquirirlo.',
    'Si se abre una sucesión a la que estaba llamado el ausente y no existe persona con derecho propio para reclamar su parte, ésta acrece a los coherederos. Debe practicarse inventario con intervención del Ministerio Fiscal y los bienes quedan reservados hasta la declaración de fallecimiento.',
    'Las acciones de petición de herencia u otros derechos del ausente, sus representantes o causahabientes no se extinguen por la ausencia en sí, sino por el transcurso del plazo de prescripción correspondiente.'
   ],
   keys:[
    {kind:'actor',text:'cónyuge del ausente'},{kind:'term',text:'separación de bienes'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'term',text:'acrecimiento a coherederos'},{kind:'trap',text:'prescripción, no extinción automática por ausencia'}
   ]
  },
  {
   id:'cc-art-193',label:'ARTÍCULOS 193-194',title:'Cuándo procede la declaración de fallecimiento',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'En el régimen general procede la declaración de fallecimiento transcurridos diez años desde las últimas noticias o, a falta de ellas, desde la desaparición. El plazo se reduce a cinco años cuando, al terminar ese período, el ausente hubiera cumplido setenta y cinco años. Estos dos plazos se computan desde la expiración del año natural en que se tuvieron las últimas noticias o se produjo la desaparición.',
    'Si la desaparición se produjo en un riesgo inminente de muerte por violencia contra la vida, basta un año contado de fecha a fecha. Si se trata de un siniestro, el plazo es de tres meses. En el supuesto de subversión de orden político o social, la ley establece además la presunción de violencia una vez transcurrido el tiempo legal y seis meses desde la cesación de la subversión.',
    'Para quienes desaparecen en operaciones de campaña, el art. 194 exige dos años desde el tratado de paz o, si no lo hubo, desde la declaración oficial del fin de la guerra.',
    'En determinados naufragios o siniestros aéreos acreditados con evidencias racionales de ausencia de supervivientes, la declaración puede proceder sin esperar los plazos generales. Cuando no hay noticias de quienes estaban a bordo tras un naufragio o siniestro comprobado —o aparecen restos humanos no identificados—, el plazo específico es de ocho días.',
    'Si la nave se presume naufragada o desaparecida porque no llega a destino, o una aeronave se presume siniestrada en las condiciones previstas por el Código, el plazo es de un mes desde las últimas noticias o desde la salida/inicio del viaje en los términos del artículo.'
   ],
   keys:[
    {kind:'number',text:'10 años'},{kind:'number',text:'5 años si al final tiene 75 años'},{kind:'number',text:'1 año: violencia contra la vida'},{kind:'number',text:'3 meses: siniestro'},{kind:'number',text:'6 meses desde cese de subversión'},{kind:'number',text:'2 años: operaciones de campaña'},{kind:'number',text:'8 días: determinados naufragios/siniestros comprobados'},{kind:'number',text:'1 mes: nave/aeronave presumida desaparecida o siniestrada'}
   ],
   note:'No memorices “desaparición = 10 años”. El Título VIII contiene varios regímenes especiales y algunos permiten declarar el fallecimiento en días o meses.'
  },
  {
   id:'cc-art-195',label:'ARTÍCULOS 195-197',title:'Efectos de la declaración y reaparición',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'La declaración de fallecimiento pone fin a la situación de ausencia legal. Mientras no exista esa declaración, se presume que el ausente ha vivido hasta el momento en que deba reputársele fallecido, salvo prueba en contrario. La resolución debe fijar la fecha desde la que se entiende producida la muerte.',
    'Firme la declaración, se abre la sucesión. Durante los cinco años siguientes los herederos no pueden disponer gratuitamente de los bienes recibidos. En ese mismo período no se entregan los legados ni pueden exigirlos los legatarios, salvo las mandas piadosas y los legados a instituciones de beneficencia.',
    'Los sucesores deben formar inventario notarial detallado de bienes muebles y descripción de inmuebles en los términos legales.',
    'Si reaparece el declarado fallecido o se prueba su existencia, recupera sus bienes en el estado en que se encuentren y el precio de los vendidos o los bienes adquiridos con ese precio. No puede reclamar frutos, rentas o productos obtenidos desde la declaración de fallecimiento hasta su reaparición.'
   ],
   keys:[
    {kind:'number',text:'5 años sin disposición gratuita'},{kind:'trap',text:'sucesión se abre al ser firme la declaración'},{kind:'term',text:'inventario notarial'},{kind:'trap',text:'reaparición: recupera bienes, no frutos/rentas del período'}
   ],
   exam:'El plazo de cinco años del art. 196 no es un plazo para declarar el fallecimiento: limita determinados efectos sucesorios después de la declaración.'
  },
  {
   id:'cc-art-198',label:'ARTÍCULO 198',title:'Constancia registral',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Las declaraciones de desaparición, ausencia legal y fallecimiento, así como las representaciones legítimas y dativas acordadas y su extinción, deben hacerse constar en el Registro Civil en la forma prevista por la legislación registral.'
   ],
   keys:[{kind:'term',text:'Registro Civil'},{kind:'term',text:'desaparición / ausencia / fallecimiento'},{kind:'term',text:'representación legítima y dativa'}]
  }
 ],
 vocabulary:[
  {term:'Ausencia legal',meaning:'Situación declarada tras los plazos del art. 183 cuando se desconoce el paradero del desaparecido.',ref:'Art. 183'},
  {term:'Defensor del desaparecido',meaning:'Representante designado para asuntos urgentes antes de la declaración de ausencia.',ref:'Art. 181'},
  {term:'Representante dativo',meaning:'Persona solvente y de buenos antecedentes designada cuando faltan los representantes legítimos.',ref:'Arts. 184-185'},
  {term:'Posesión temporal',meaning:'Régimen patrimonial de determinados representantes del declarado ausente.',ref:'Art. 186'},
  {term:'Documento fehaciente',meaning:'Documento apto para acreditar de forma suficiente el derecho adquirido por un tercero sobre bienes del ausente.',ref:'Art. 188'},
  {term:'Declaración de fallecimiento',meaning:'Resolución que permite reputar fallecida a una persona desaparecida al concurrir los supuestos y plazos legales.',ref:'Arts. 193-195'},
  {term:'Acrecimiento',meaning:'Incremento de la participación de coherederos cuando el ausente llamado a la sucesión no puede reclamar y no existe otra persona con derecho propio.',ref:'Art. 191'}
 ],
 comparison:{
  headers:['Situación','Dato temporal principal','Efecto'],
  rows:[
   ['Ausencia sin apoderado general','1 año','Puede declararse ausencia legal'],
   ['Ausencia con apoderado general','3 años','Puede declararse ausencia legal'],
   ['Fallecimiento · régimen general','10 años','Declaración de fallecimiento'],
   ['Fallecimiento · ausente de 75 años','5 años','Declaración de fallecimiento'],
   ['Violencia contra la vida','1 año','Declaración de fallecimiento'],
   ['Siniestro','3 meses','Declaración de fallecimiento'],
   ['Naufragio/siniestro comprobado en supuestos del art. 194','8 días','Declaración de fallecimiento'],
   ['Nave/aeronave presumida desaparecida o siniestrada','1 mes','Declaración de fallecimiento']
  ]
 },
 numbers:[
  {value:'4.º grado',meaning:'Parentesco máximo citado para defensor/promoción de ausencia'},
  {value:'1 año',meaning:'Ausencia legal si no existe apoderado general'},
  {value:'3 años',meaning:'Ausencia legal si existe apoderado general'},
  {value:'2/3',meaning:'Máximo de productos líquidos que puede retener el representante del art. 184.4'},
  {value:'10 años',meaning:'Fallecimiento: régimen general'},
  {value:'5 años + 75 años',meaning:'Fallecimiento: supuesto de edad avanzada'},
  {value:'1 año',meaning:'Riesgo inminente por violencia contra la vida'},
  {value:'3 meses',meaning:'Siniestro del art. 193'},
  {value:'6 meses',meaning:'Tiempo desde el cese de subversión para la presunción legal de violencia'},
  {value:'2 años',meaning:'Operaciones de campaña'},
  {value:'8 días',meaning:'Determinados naufragios/siniestros comprobados del art. 194'},
  {value:'1 mes',meaning:'Nave o aeronave presumida desaparecida/siniestrada'},
  {value:'5 años',meaning:'Prohibición de disposición gratuita tras declaración firme de fallecimiento'}
 ],
 review:[
  'Primero puede existir desaparición con defensor; después, si se cumplen los plazos, ausencia legal.',
  'Art. 183: 1 año sin apoderado general; 3 años con apoderado general.',
  'Representación del ausente: cónyuge → hijo → ascendiente → hermanos; después, representante dativo.',
  'Los hermanos representantes del art. 184.4 no pueden retener más de dos tercios de los productos líquidos.',
  'Declaración de fallecimiento: 10 años como regla general, 5 años si se alcanza la edad legal, y plazos mucho más cortos en riesgos, siniestros, naufragios y accidentes aéreos.',
  'No confundir 5 años para declarar fallecimiento en el supuesto de 75 años con los 5 años de limitación sucesoria posteriores a la declaración.',
  'Si el declarado fallecido reaparece, recupera su patrimonio o su equivalente, pero no los frutos y rentas del período legal.'
 ],
 questions:[
  q('Si el desaparecido no dejó apoderado con facultades de administración de todos sus bienes, ¿cuándo puede considerarse en ausencia legal?',['A los 6 meses.','Al año.','A los 2 años.','A los 3 años.'],1,'El art. 183 fija un año desde las últimas noticias o la desaparición.','Art. 183'),
  q('Si el desaparecido dejó apoderado con facultades de administración de todos sus bienes, el plazo general de ausencia legal es de:',['1 año.','2 años.','3 años.','5 años.'],2,'Con apoderamiento general de administración, el art. 183 eleva el plazo a tres años.','Art. 183'),
  q('¿Quién tiene obligación de promover la declaración de ausencia, sin orden de preferencia, además del Ministerio Fiscal?',['Sólo el cónyuge.','Cónyuge no separado y parientes consanguíneos hasta cuarto grado.','Cualquier vecino.','Sólo descendientes y ascendientes.'],1,'El art. 182 incluye cónyuge no separado, parientes consanguíneos hasta cuarto grado y Ministerio Fiscal.','Art. 182'),
  q('En el orden ordinario de representación del declarado ausente, ¿quién ocupa el primer lugar?',['El hijo mayor.','El ascendiente más próximo.','El cónyuge presente mayor de edad no separado.','El hermano mayor.'],2,'El art. 184 coloca primero al cónyuge presente mayor de edad no separado legalmente o de hecho.','Art. 184'),
  q('Los hermanos representantes del art. 184.4 pueden retener como máximo de los productos líquidos:',['Un tercio.','La mitad.','Dos tercios.','La totalidad.'],2,'El art. 186 fija el máximo de dos tercios.','Art. 186'),
  q('La venta o gravamen de bienes del ausente durante la posesión temporal:',['Es libre si la decide el representante.','Sólo cabe por necesidad o utilidad evidente reconocida judicialmente.','Está absolutamente prohibida.','Requiere únicamente informe del Ministerio Fiscal.'],1,'El art. 186 exige necesidad o utilidad evidente y autorización judicial.','Art. 186'),
  q('¿Qué plazo general exige el art. 193 para declarar el fallecimiento desde las últimas noticias?',['5 años.','8 años.','10 años.','15 años.'],2,'La regla general es de diez años.','Art. 193.1'),
  q('Si al terminar el plazo el ausente hubiera cumplido 75 años, la declaración de fallecimiento puede proceder transcurridos:',['2 años.','3 años.','5 años.','10 años.'],2,'El art. 193 reduce el plazo a cinco años en ese supuesto.','Art. 193.2'),
  q('Tras un riesgo inminente de muerte por violencia contra la vida, sin noticias posteriores, el plazo es de:',['3 meses.','6 meses.','1 año.','2 años.'],2,'El art. 193.3 fija un año contado de fecha a fecha.','Art. 193.3'),
  q('En caso de siniestro del art. 193.3, el plazo es de:',['8 días.','1 mes.','3 meses.','1 año.'],2,'La norma reduce el plazo a tres meses cuando se trata de siniestro.','Art. 193.3'),
  q('En determinados supuestos de naufragio o siniestro aéreo comprobado sin noticias de las personas a bordo, el art. 194 utiliza un plazo de:',['48 horas.','8 días.','1 mes.','3 meses.'],1,'El art. 194.3 establece ocho días.','Art. 194.3'),
  q('Cuando una nave se presume naufragada por no llegar a destino y concurren los requisitos legales, el plazo es de:',['8 días.','15 días.','1 mes.','3 meses.'],2,'El art. 194.4 fija un mes.','Art. 194.4'),
  q('La declaración firme de fallecimiento produce:',['La apertura de la sucesión.','La nulidad de todos los actos del ausente.','La pérdida automática de nacionalidad.','La extinción inmediata de todos los legados sin excepción.'],0,'El art. 196 dispone la apertura de la sucesión.','Art. 196'),
  q('Durante cuánto tiempo, tras la declaración de fallecimiento, no pueden los herederos disponer a título gratuito de los bienes recibidos?',['1 año.','2 años.','3 años.','5 años.'],3,'El art. 196 fija cinco años.','Art. 196'),
  q('Si reaparece la persona declarada fallecida:',['No recupera nada.','Recupera sus bienes en el estado en que estén y el precio o bienes subrogados, pero no los frutos o rentas del período.','Recupera también todos los frutos y rentas sin excepción.','Sólo puede pedir una indemnización.'],1,'El art. 197 distingue entre el patrimonio recuperable y los frutos/rentas no reclamables del período.','Art. 197')
 ],
 previous:'/app/temario/tema-7/7-11',next:'/app/temario/tema-7/7-13'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-12':b.next})),block712];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
