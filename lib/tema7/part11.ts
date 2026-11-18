import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './part10';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block711:FxBlock={
 id:'7.11',short:'Protección de menores y adopción',title:'Guarda, acogimiento y adopción',norm:'Código Civil · Libro I · Título VII · Capítulo V',range:'Artículos 172 a 180',
 intro:'Este capítulo reúne dos materias próximas, pero no equivalentes: la protección administrativa del menor y la adopción. Conviene estudiar por separado desamparo, guarda y acogimiento; después, requisitos, procedimiento y efectos de la adopción. Las cifras aparecen asociadas a supuestos muy concretos y no deben memorizarse fuera de contexto.',
 nav:[
  {id:'cc-art-172',label:'Arts. 172-172 ter · Desamparo y guarda'},
  {id:'cc-art-173',label:'Arts. 173-173 bis · Acogimiento familiar'},
  {id:'cc-art-174',label:'Art. 174 · Vigilancia del Ministerio Fiscal'},
  {id:'cc-art-175',label:'Art. 175 · Requisitos para adoptar'},
  {id:'cc-art-176',label:'Arts. 176-176 bis · Constitución y guarda preadoptiva'},
  {id:'cc-art-177',label:'Art. 177 · Consentimiento, asentimiento y audiencia'},
  {id:'cc-art-178',label:'Arts. 178-180 · Efectos y extinción'}
 ],
 articles:[
  {id:'cc-art-172',label:'ARTÍCULOS 172, 172 BIS Y 172 TER',title:'Desamparo, guarda administrativa y forma de ejercicio',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Comprobada una situación de desamparo, la Entidad Pública competente asume por ministerio de la ley la tutela del menor. Debe adoptar las medidas de protección necesarias, comunicarlo al Ministerio Fiscal y, cuando proceda, al Juez que hubiera acordado la tutela ordinaria.',
   'La guarda puede asumirse también a solicitud de los progenitores o tutores cuando concurran circunstancias graves y transitorias que les impidan cuidar al menor. Esta guarda voluntaria no puede sobrepasar dos años, salvo prórroga excepcional aconsejada por el interés superior del menor. Agotado el plazo, el menor debe regresar con sus progenitores o tutores o ser declarado en desamparo si no existen condiciones adecuadas para el retorno.',
   'La Entidad Pública asume igualmente la guarda cuando así lo acuerde el Juez en los casos legalmente previstos.',
   'La guarda se ejerce preferentemente mediante acogimiento familiar. El acogimiento residencial queda para los casos en que el familiar no sea posible o conveniente. La situación del menor respecto de su familia de origen, incluida la guarda y el régimen de visitas o comunicaciones, debe revisarse al menos cada seis meses.',
   'Cuando se acuerden estancias, salidas de fin de semana o vacaciones con otras familias o instituciones, el menor será oído si tiene suficiente madurez y, en todo caso, si es mayor de doce años.'
  ],keys:[
   {kind:'actor',text:'Entidad Pública'},{kind:'term',text:'situación de desamparo'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'number',text:'máximo 2 años en guarda voluntaria'},{kind:'trap',text:'prórroga excepcional por interés superior del menor'},{kind:'term',text:'acogimiento familiar preferente'},{kind:'term',text:'acogimiento residencial subsidiario'},{kind:'number',text:'revisión al menos cada 6 meses'},{kind:'number',text:'mayor de 12 años: audiencia en todo caso'}
  ],note:'Desamparo y guarda voluntaria no parten del mismo presupuesto: en el desamparo la tutela nace por ministerio de la ley; en la guarda voluntaria existe una imposibilidad grave y transitoria de cuidado solicitada por progenitores o tutores.'},

  {id:'cc-art-173',label:'ARTÍCULOS 173 Y 173 BIS',title:'Acogimiento familiar: contenido, cese y modalidades',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'El acogimiento familiar integra al menor en la vida de familia. Quien lo recibe debe velar por él, tenerlo en su compañía, alimentarlo, educarlo y procurarle formación integral en un entorno afectivo; si existe discapacidad, deben mantenerse o adecuarse los apoyos especializados.',
   'Se requiere el consentimiento de los acogedores y del menor cuando tenga suficiente madurez y, siempre, si es mayor de doce años.',
   'Puede cesar por resolución judicial; por resolución de la Entidad Pública cuando resulte necesario para salvaguardar el interés del menor; por muerte o declaración de fallecimiento del acogedor o acogedores; o por mayoría de edad del menor.',
   'El acogimiento puede desarrollarse en familia extensa o en familia ajena. Este último puede ser especializado.',
   'Por su duración y finalidad hay tres modalidades: de urgencia, temporal y permanente. El de urgencia está pensado principalmente para menores de seis años y no puede durar más de seis meses. El temporal tiene una duración máxima de dos años, salvo las prórrogas justificadas legalmente. El permanente puede constituirse al agotarse ese período sin reintegración familiar o directamente cuando las necesidades del menor y su familia lo aconsejen.'
  ],keys:[
   {kind:'number',text:'3 modalidades'},{kind:'number',text:'urgencia: principalmente menores de 6 años'},{kind:'number',text:'urgencia: máximo 6 meses'},{kind:'number',text:'temporal: máximo 2 años'},{kind:'term',text:'acogimiento permanente'},{kind:'number',text:'mayor de 12 años: consentimiento'}
  ],exam:'Las cifras de 6 meses y 2 años pertenecen a modalidades distintas: urgencia y temporal, respectivamente.'},

  {id:'cc-art-174',label:'ARTÍCULO 174',title:'Control del Ministerio Fiscal',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Corresponde al Ministerio Fiscal la superior vigilancia de la tutela, acogimiento o guarda de estos menores. La Entidad Pública debe comunicarle inmediatamente los nuevos ingresos, las resoluciones de constitución, variación y cese y cualquier novedad relevante.',
   'El Ministerio Fiscal comprobará la situación del menor al menos semestralmente y promoverá ante la Entidad Pública o el Juez las medidas de protección que estime necesarias.',
   'Esta vigilancia no desplaza la responsabilidad de la Entidad Pública. Cuando sea necesario, el Ministerio Fiscal puede recabar informes de los servicios de las Administraciones Públicas competentes.'
  ],keys:[
   {kind:'actor',text:'Ministerio Fiscal'},{kind:'term',text:'superior vigilancia'},{kind:'actor',text:'Entidad Pública'},{kind:'number',text:'comprobación al menos semestral'},{kind:'actor',text:'Juez'}
  ]},

  {id:'cc-art-175',label:'ARTÍCULO 175',title:'Quién puede adoptar y quién puede ser adoptado',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'El adoptante debe ser mayor de veinticinco años. Si adoptan dos personas, basta con que una haya alcanzado esa edad.',
   'La diferencia entre adoptante y adoptando será, como regla, de al menos dieciséis años y no superior a cuarenta y cinco. Si hay dos adoptantes, basta con que uno respete el límite máximo. Para grupos de hermanos o menores con necesidades especiales, la diferencia máxima puede ser superior.',
   'No puede adoptar quien no pueda ser tutor conforme al Código.',
   'Sólo pueden ser adoptados, como regla general, los menores no emancipados. La adopción de un mayor de edad o de un menor emancipado es excepcional y exige que, inmediatamente antes de la emancipación, hubiera existido acogimiento o convivencia estable con los futuros adoptantes durante al menos un año.',
   'No puede adoptarse a un descendiente, a un pariente de segundo grado de la línea colateral por consanguinidad o afinidad, ni a un pupilo por su tutor antes de la aprobación definitiva de la cuenta general de la tutela.',
   'Nadie puede ser adoptado por más de una persona salvo adopción conjunta o sucesiva por ambos cónyuges o por una pareja unida por relación análoga a la conyugal. En determinadas rupturas previas a la propuesta, la adopción conjunta puede seguir adelante si se acredita convivencia efectiva del adoptando con ambos durante al menos dos años.'
  ],keys:[
   {kind:'number',text:'25 años'},{kind:'number',text:'diferencia mínima 16 años'},{kind:'number',text:'diferencia máxima 45 años'},{kind:'number',text:'convivencia previa mínima 1 año en adopción excepcional'},{kind:'number',text:'segundo grado colateral'},{kind:'number',text:'2 años de convivencia en supuesto de ruptura'},{kind:'trap',text:'menores no emancipados como regla general'}
  ],note:'No mezcles la edad mínima del adoptante (25) con la diferencia mínima adoptante-adoptando (16) ni con la diferencia máxima ordinaria (45).'},

  {id:'cc-art-176',label:'ARTÍCULOS 176 Y 176 BIS',title:'Constitución judicial, idoneidad y guarda con fines de adopción',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La adopción se constituye por resolución judicial. Deben ponderarse el interés del adoptando y la idoneidad de quien adopta para el ejercicio de la patria potestad.',
   'Como regla, el expediente necesita propuesta previa de la Entidad Pública a favor de quienes hayan sido declarados idóneos. No se exige propuesta previa si el adoptando es huérfano y pariente del adoptante en tercer grado; hijo del cónyuge o pareja del adoptante; lleva más de un año en guarda con fines de adopción o bajo tutela del adoptante; o es mayor de edad o menor emancipado.',
   'La idoneidad comprende capacidad, aptitud y motivación para ejercer la responsabilidad parental. La Entidad Pública realiza una valoración psicosocial y formaliza la declaración mediante resolución. No pueden ser declarados idóneos quienes estén privados de la patria potestad, tengan suspendido su ejercicio o tengan confiada la guarda de su hijo a la Entidad Pública.',
   'Antes de la propuesta de adopción puede delegarse la guarda con fines de adopción en personas preparadas, declaradas idóneas y asignadas para ese menor. La resolución debe estar motivada y, si el menor tiene suficiente madurez —y siempre si es mayor de doce años—, debe ser oído.',
   'La propuesta de adopción al Juez debe formularse lo antes posible y, en todo caso, antes de tres meses desde la delegación de guarda. Si es necesario un período de adaptación, ese plazo puede prorrogarse hasta un máximo de un año.'
  ],keys:[
   {kind:'actor',text:'Juez'},{kind:'actor',text:'Entidad Pública'},{kind:'number',text:'4 supuestos sin propuesta previa'},{kind:'number',text:'tercer grado'},{kind:'number',text:'más de 1 año en guarda o tutela'},{kind:'number',text:'mayor de 12 años: audiencia en todo caso'},{kind:'number',text:'3 meses'},{kind:'number',text:'prórroga máxima hasta 1 año'}
  ],trap:'La declaración de idoneidad no sustituye a la resolución judicial constitutiva de la adopción.'},

  {id:'cc-art-177',label:'ARTÍCULO 177',title:'Consentir, asentir y ser oído no significan lo mismo',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Deben consentir la adopción ante el Juez el adoptante o adoptantes y el adoptando mayor de doce años.',
   'Han de prestar asentimiento, con las excepciones legales, el cónyuge o pareja del adoptante cuando la adopción no sea conjunta y los progenitores del adoptando no emancipado que no estén privados de la patria potestad ni incursos en causa legal para su privación.',
   'El asentimiento de la madre no puede prestarse hasta que hayan transcurrido seis semanas desde el parto.',
   'Además de quienes consienten o asienten, determinadas personas deben ser oídas. El propio adoptando menor de doce años será oído de acuerdo con su edad y madurez.'
  ],keys:[
   {kind:'number',text:'adoptando mayor de 12 años: consentimiento'},{kind:'term',text:'asentimiento'},{kind:'number',text:'6 semanas desde el parto'},{kind:'term',text:'audiencia según edad y madurez'}
  ],exam:'En adopción, “consentimiento”, “asentimiento” y “audiencia” tienen sujetos y efectos distintos. El vocabulario importa.'},

  {id:'cc-art-178',label:'ARTÍCULOS 178-180',title:'Efectos de la adopción, exclusión del adoptante y extinción',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La adopción extingue los vínculos jurídicos entre el adoptado y su familia de origen. Subsisten, por excepción, los vínculos con la familia de uno de los progenitores en los casos previstos por el art. 178; entre ellos, la adopción del hijo del cónyuge o pareja.',
   'Si el interés del menor lo aconseja, puede mantenerse alguna relación o contacto con miembros de la familia de origen. Al constituir la adopción, el Juez puede fijar periodicidad, duración y condiciones a propuesta de la Entidad Pública o del Ministerio Fiscal y con los consentimientos exigidos por la ley.',
   'El Juez puede excluir de funciones tuitivas y de determinados derechos legales al adoptante que incurra en causa de privación de patria potestad. Una vez alcanzada la plena capacidad, la exclusión sólo puede pedirla el adoptado durante los dos años siguientes.',
   'La adopción es irrevocable. Aun así, el Juez puede acordar su extinción a petición de un progenitor que, sin culpa suya, no hubiera intervenido en el expediente, siempre que la demanda se presente dentro de los dos años siguientes a la adopción y que la extinción no perjudique gravemente al menor. Si el adoptado es mayor de edad, hace falta su consentimiento expreso.',
   'La extinción no hace perder nacionalidad ni vecindad civil adquiridas y no deshace los efectos patrimoniales ya producidos. La filiación por naturaleza que se determine después tampoco afecta a la adopción.',
   'Las Entidades Públicas deben conservar la información disponible sobre los orígenes del menor, incluida la identidad de los progenitores y la historia médica del menor y de su familia, durante al menos cincuenta años desde que la adopción se haga definitiva.'
  ],keys:[
   {kind:'trap',text:'extinción de vínculos con familia de origen como regla'},{kind:'trap',text:'excepciones del art. 178'},{kind:'actor',text:'Juez'},{kind:'actor',text:'Ministerio Fiscal'},{kind:'number',text:'2 años para pedir exclusión tras plena capacidad'},{kind:'term',text:'adopción irrevocable'},{kind:'number',text:'2 años para demanda de extinción'},{kind:'number',text:'conservación de información: al menos 50 años'}
  ],note:'Irrevocabilidad no significa inexistencia absoluta de extinción. El art. 180 admite un supuesto judicial excepcional y sujeto a requisitos estrictos.'}
 ],
 vocabulary:[
  {term:'Desamparo',meaning:'Situación que determina la tutela por ministerio de la ley a cargo de la Entidad Pública competente.',ref:'Art. 172'},
  {term:'Guarda',meaning:'Medida de protección que puede asumir la Entidad Pública en los supuestos legalmente previstos.',ref:'Arts. 172 bis y 172 ter'},
  {term:'Acogimiento familiar',meaning:'Forma de guarda que integra al menor en la vida de una familia sin constituir adopción.',ref:'Arts. 173 y 173 bis'},
  {term:'Idoneidad',meaning:'Capacidad, aptitud y motivación adecuadas para ejercer la responsabilidad parental en una adopción.',ref:'Art. 176'},
  {term:'Guarda con fines de adopción',meaning:'Delegación de guarda previa a la resolución judicial de adopción.',ref:'Art. 176 bis'},
  {term:'Asentimiento',meaning:'Manifestación exigida a determinados sujetos distintos de quienes prestan el consentimiento constitutivo.',ref:'Art. 177'},
  {term:'Irrevocabilidad',meaning:'Regla general según la cual la adopción no puede revocarse libremente.',ref:'Art. 180'}
 ],
 comparison:{headers:['Figura','Quién decide / interviene','Dato que conviene fijar'],rows:[
  ['Guarda voluntaria','Entidad Pública a solicitud de progenitores o tutores','Máximo 2 años, salvo prórroga excepcional'],
  ['Acogimiento de urgencia','Entidad Pública','Principalmente menores de 6 años; máximo 6 meses'],
  ['Acogimiento temporal','Entidad Pública','Máximo 2 años, salvo prórroga legal'],
  ['Adopción','Juez','Se constituye por resolución judicial'],
  ['Guarda con fines de adopción','Entidad Pública antes de la propuesta','Propuesta al Juez antes de 3 meses; posible extensión hasta 1 año']
 ]},
 numbers:[
  {value:'2 años',meaning:'Máximo ordinario de guarda voluntaria solicitada por progenitores/tutores.'},
  {value:'6 meses',meaning:'Revisión mínima de guarda respecto de familia de origen / duración máxima del acogimiento de urgencia, según el precepto correspondiente.'},
  {value:'12 años',meaning:'Umbral que obliga en varios preceptos a audiencia o consentimiento del menor.'},
  {value:'25 años',meaning:'Edad mínima del adoptante.'},
  {value:'16 años',meaning:'Diferencia mínima ordinaria adoptante-adoptando.'},
  {value:'45 años',meaning:'Diferencia máxima ordinaria adoptante-adoptando.'},
  {value:'1 año',meaning:'Convivencia/acogimiento previo en determinados supuestos de adopción; también posible extensión del plazo del art. 176 bis.'},
  {value:'3 meses',meaning:'Plazo ordinario máximo para elevar propuesta de adopción tras delegación de guarda con fines de adopción.'},
  {value:'6 semanas',meaning:'Tiempo mínimo desde el parto para que la madre preste asentimiento.'},
  {value:'50 años',meaning:'Conservación mínima de información sobre los orígenes tras adopción definitiva.'}
 ],
 review:[
  'Desamparo: tutela automática de la Entidad Pública por ministerio de la ley.',
  'Guarda voluntaria por circunstancias graves y transitorias: máximo ordinario de dos años.',
  'Acogimiento familiar antes que residencial cuando sea compatible con el interés del menor.',
  'Urgencia, temporal y permanente son modalidades distintas; no intercambies sus duraciones.',
  'Ministerio Fiscal: superior vigilancia y comprobación al menos semestral.',
  'Adoptante: 25 años; diferencia ordinaria mínima 16 y máxima 45.',
  'La adopción se constituye judicialmente; la Entidad Pública propone y declara idoneidad en la regla general.',
  'Art. 177: distingue consentimiento, asentimiento y audiencia.',
  'La adopción es irrevocable, con el supuesto excepcional de extinción judicial del art. 180.',
  'Información sobre orígenes: conservación mínima de cincuenta años.'
 ],
 questions:[
  q('¿Qué ocurre cuando la Entidad Pública constata una situación de desamparo?',['Asume la tutela por ministerio de la ley.','Debe esperar siempre resolución judicial.','Sólo asume la guarda durante seis meses.','La tutela pasa automáticamente al Ministerio Fiscal.'],0,'El art. 172 atribuye la tutela a la Entidad Pública por ministerio de la ley.','Art. 172'),
  q('La guarda voluntaria solicitada por progenitores o tutores por circunstancias graves y transitorias tiene, con carácter ordinario, una duración máxima de:',['Seis meses.','Un año.','Dos años.','Tres años.'],2,'El art. 172 bis fija dos años, sin perjuicio de la prórroga excepcional prevista.','Art. 172 bis'),
  q('¿Qué forma de guarda se prioriza frente al acogimiento residencial?',['La tutela ordinaria.','El acogimiento familiar.','La adopción inmediata.','La guarda judicial.'],1,'El art. 172 ter da prioridad al acogimiento familiar cuando sea posible y conveniente.','Art. 172 ter'),
  q('En acogimiento familiar, el consentimiento del menor es obligatorio en todo caso cuando sea:',['Mayor de 10 años.','Mayor de 12 años.','Mayor de 14 años.','Mayor de 16 años.'],1,'El art. 173 exige consentimiento si tiene suficiente madurez y siempre si es mayor de doce años.','Art. 173'),
  q('¿Cuál es la duración máxima del acogimiento familiar de urgencia?',['Tres meses.','Seis meses.','Un año.','Dos años.'],1,'El acogimiento de urgencia no puede superar seis meses.','Art. 173 bis'),
  q('¿Y la duración máxima ordinaria del acogimiento familiar temporal?',['Seis meses.','Un año.','Dos años.','Cinco años.'],2,'El art. 173 bis fija dos años, con las salvedades legalmente previstas.','Art. 173 bis'),
  q('La superior vigilancia de tutela, acogimiento o guarda corresponde a:',['La Entidad Pública exclusivamente.','El Ministerio Fiscal.','El Juez de Primera Instancia en todo caso.','El Defensor del Pueblo.'],1,'Así lo atribuye expresamente el art. 174 al Ministerio Fiscal.','Art. 174'),
  q('¿Con qué periodicidad mínima debe el Ministerio Fiscal comprobar la situación del menor?',['Mensualmente.','Trimestralmente.','Semestralmente.','Anualmente.'],2,'El art. 174 establece una comprobación al menos semestral.','Art. 174'),
  q('La edad mínima ordinaria del adoptante es:',['21 años.','23 años.','25 años.','30 años.'],2,'El art. 175 exige que el adoptante sea mayor de veinticinco años.','Art. 175'),
  q('La diferencia mínima de edad entre adoptante y adoptando es, como regla:',['12 años.','14 años.','16 años.','18 años.'],2,'La diferencia mínima ordinaria es de dieciséis años.','Art. 175'),
  q('¿Cuál es la diferencia máxima ordinaria de edad entre adoptante y adoptando?',['35 años.','40 años.','45 años.','50 años.'],2,'El art. 175 fija cuarenta y cinco años, con excepciones.','Art. 175'),
  q('Como regla general, ¿quiénes pueden ser adoptados?',['Cualquier persona menor de 25 años.','Los menores no emancipados.','Sólo menores de 12 años.','Únicamente menores en desamparo.'],1,'La regla general del art. 175 son los menores no emancipados.','Art. 175'),
  q('¿Qué órgano constituye la adopción?',['La Entidad Pública mediante resolución administrativa.','El Ministerio Fiscal.','El Juez mediante resolución judicial.','El Registro Civil.'],2,'La adopción se constituye por resolución judicial.','Art. 176'),
  q('¿Cuál de estos casos permite iniciar la adopción sin propuesta previa de la Entidad Pública?',['Adoptando huérfano y pariente en tercer grado del adoptante.','Cualquier menor mayor de 12 años.','Cualquier menor acogido durante seis meses.','Todo menor con discapacidad.'],0,'Es uno de los cuatro supuestos del art. 176.2.','Art. 176'),
  q('Tras la delegación de guarda con fines de adopción, la propuesta debe remitirse al Juez, con carácter ordinario, antes de:',['Un mes.','Tres meses.','Seis meses.','Un año.'],1,'El art. 176 bis fija tres meses; puede ampliarse hasta un año si se necesita adaptación.','Art. 176 bis'),
  q('¿Quién debe consentir la adopción ante el Juez además del adoptante o adoptantes?',['Todo menor, cualquiera que sea su edad.','El adoptando mayor de 12 años.','Sólo el adoptando mayor de 16 años.','Los abuelos del adoptando.'],1,'El adoptando mayor de doce años presta consentimiento.','Art. 177'),
  q('El asentimiento de la madre a la adopción no puede prestarse hasta transcurridas:',['Dos semanas desde el parto.','Cuatro semanas.','Seis semanas.','Ocho semanas.'],2,'El art. 177 exige seis semanas desde el parto.','Art. 177'),
  q('Como regla, la adopción produce respecto de la familia de origen:',['La suspensión temporal de vínculos.','La extinción de los vínculos jurídicos.','Sólo la pérdida de derechos sucesorios.','Ningún efecto jurídico.'],1,'La extinción de los vínculos jurídicos es la regla del art. 178, con excepciones.','Art. 178'),
  q('¿Es revocable la adopción por voluntad de adoptante y adoptado?',['Sí, por acuerdo privado.','Sí, ante notario.','No; la adopción es irrevocable.','Sí, dentro del primer año.'],2,'El art. 180 proclama la irrevocabilidad, sin perjuicio del supuesto judicial excepcional de extinción.','Art. 180'),
  q('¿Durante cuánto tiempo mínimo deben conservarse los datos disponibles sobre los orígenes del menor tras hacerse definitiva la adopción?',['10 años.','20 años.','30 años.','50 años.'],3,'El art. 180 establece al menos cincuenta años.','Art. 180')
 ],
 previous:'/app/temario/tema-7/7-10',next:'/app/temario/tema-7/7-12'
};

export const tema7Ordered:FxBlock[]=[...previousOrdered.map((b,i,a)=>({...b,next:i===a.length-1?'/app/temario/tema-7/7-11':b.next})),block711];
export const tema7Content=Object.fromEntries(tema7Ordered.map(b=>[b.id,b])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(b=>({id:b.id,title:b.title,meta:b.range,href:b.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${b.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(b=>[b.id,b.short] as [string,string]);
