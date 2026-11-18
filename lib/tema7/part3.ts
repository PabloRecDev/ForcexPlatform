import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema7Ordered as previousOrdered} from './expanded';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block73:FxBlock={
 id:'7.3',short:'Nacionalidad',title:'Españoles y extranjeros: adquisición, opción, pérdida y recuperación de la nacionalidad',norm:'Código Civil · Libro I · Título I',range:'Artículos 17 a 28',
 intro:'El Título I del Libro I regula la nacionalidad española y cierra con dos reglas sobre derechos civiles de los extranjeros y nacionalidad de determinadas personas jurídicas. Es uno de los bloques con mayor densidad de cifras del Tema 7: edades, plazos de opción, residencia, caducidad, pérdida, conservación y nulidad. La prioridad de estudio debe ser distinguir cada vía de adquisición y no mezclar sus requisitos.',
 nav:[
  {id:'cc-art-17',label:'Art. 17 · Españoles de origen'},
  {id:'cc-art-18',label:'Art. 18 · Consolidación'},
  {id:'cc-art-19',label:'Art. 19 · Adopción'},
  {id:'cc-art-20',label:'Art. 20 · Opción'},
  {id:'cc-art-21',label:'Art. 21 · Carta de naturaleza y residencia'},
  {id:'cc-art-22',label:'Art. 22 · Plazos de residencia'},
  {id:'cc-art-23',label:'Art. 23 · Requisitos comunes'},
  {id:'cc-art-24',label:'Art. 24 · Pérdida'},
  {id:'cc-art-25',label:'Art. 25 · Pérdida de no originarios y nulidad'},
  {id:'cc-art-26',label:'Art. 26 · Recuperación'},
  {id:'cc-art-27',label:'Art. 27 · Extranjeros'},
  {id:'cc-art-28',label:'Art. 28 · Personas jurídicas'}
 ],
 articles:[
  {id:'cc-art-17',label:'ARTÍCULO 17',title:'Españoles de origen',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Son españoles de origen los nacidos de padre o madre españoles.',
   'También lo son los nacidos en España de padres extranjeros cuando al menos uno de ellos hubiera nacido también en España, con la excepción de los hijos de funcionario diplomático o consular acreditado en España.',
   'Son españoles de origen los nacidos en España de padres extranjeros si ambos carecen de nacionalidad o si la legislación de ninguno atribuye al hijo una nacionalidad.',
   'También los nacidos en España cuya filiación no resulte determinada. A estos efectos, se presumen nacidos en territorio español los menores de edad cuyo primer lugar conocido de estancia sea España.',
   'Si la filiación o el nacimiento en España se determina después de los dieciocho años, ese hecho no produce por sí solo la nacionalidad española. El interesado puede optar por la nacionalidad española de origen dentro de los dos años siguientes a la determinación.'
  ],keys:[{kind:'number',text:'18 años'},{kind:'number',text:'2 años'},{kind:'trap',text:'excepción diplomático o consular'},{kind:'term',text:'nacionalidad española de origen'}],exam:'El artículo 17.1 contiene cuatro grupos de españoles de origen. El artículo 17.2 cambia el efecto si la filiación o nacimiento se determina después de los 18 años: ya no hay adquisición automática, sino derecho de opción durante 2 años.',trap:'No confundas “nacer en España” con adquirir siempre la nacionalidad española: el Código exige uno de los supuestos concretos del artículo 17.'},
  {id:'cc-art-18',label:'ARTÍCULO 18',title:'Consolidación de la nacionalidad por posesión de estado',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['La posesión y utilización continuada de la nacionalidad española durante diez años, con buena fe y basada en un título inscrito en el Registro Civil, consolida la nacionalidad aunque después se anule el título que la originó.'],keys:[{kind:'number',text:'10 años'},{kind:'term',text:'buena fe'},{kind:'actor',text:'Registro Civil'}],exam:'Son acumulativos: 10 años + posesión y utilización continuada + buena fe + título inscrito en el Registro Civil.',trap:'No basta el simple transcurso de diez años si falta buena fe o el título inscrito.'},
  {id:'cc-art-19',label:'ARTÍCULO 19',title:'Nacionalidad por adopción',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'El extranjero menor de dieciocho años adoptado por un español adquiere, desde la adopción, la nacionalidad española de origen.',
   'Si el adoptado es mayor de dieciocho años, puede optar por la nacionalidad española de origen dentro de los dos años siguientes a la constitución de la adopción.',
   'Si el sistema jurídico del país de origen permite que el menor adoptado mantenga su nacionalidad, esa nacionalidad también será reconocida en España.'
  ],keys:[{kind:'number',text:'menor de 18 años'},{kind:'number',text:'2 años'},{kind:'trap',text:'mayor de 18: opción, no adquisición automática'}],exam:'La edad en el momento de la adopción cambia el mecanismo: menor de 18 adquiere desde la adopción; mayor de 18 tiene derecho de opción por 2 años.',note:'El artículo 19 permite reconocer también la nacionalidad de origen del menor adoptado cuando así resulte del sistema jurídico de su país de origen.'},
  {id:'cc-art-20',label:'ARTÍCULO 20',title:'Derecho de opción',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Pueden optar quienes estén o hayan estado sujetos a la patria potestad de un español; quienes tengan padre o madre originariamente español y nacido en España; y quienes estén comprendidos en los artículos 17.2 y 19.2.',
   'Si el optante es menor de catorce años, formula la declaración su representante legal. Si existe discrepancia entre representantes, se tramita el correspondiente expediente de jurisdicción voluntaria.',
   'El mayor de catorce años formula la opción por sí, asistido por su representante legal.',
   'El emancipado o mayor de dieciocho años formula por sí la opción. Como regla, caduca a los veinte años; si al cumplir dieciocho no estaba emancipado conforme a su ley personal, el plazo se prolonga hasta dos años después de la emancipación.',
   'La persona con discapacidad formula la declaración con los apoyos y ajustes de procedimiento que precise. También puede formularla por sí dentro de los dos años siguientes a la extinción de las medidas de apoyo que anteriormente se lo hubieran impedido.',
   'La opción de quien tenga padre o madre originariamente español y nacido en España no está sujeta a límite de edad.'
  ],keys:[{kind:'number',text:'14 años'},{kind:'number',text:'18 años'},{kind:'number',text:'20 años'},{kind:'number',text:'2 años'},{kind:'trap',text:'art. 20.1.b sin límite de edad'}],exam:'La combinación 14–18–20 años es clásica de test. Añade la excepción del artículo 20.3: la opción por padre o madre originariamente español y nacido en España no tiene límite de edad.',trap:'No afirmes que toda opción caduca a los 20 años: el supuesto del artículo 20.1.b está expresamente exceptuado.'},
  {id:'cc-art-21',label:'ARTÍCULO 21',title:'Carta de naturaleza y adquisición por residencia',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'La carta de naturaleza se otorga discrecionalmente mediante Real Decreto cuando concurren circunstancias excepcionales.',
   'La nacionalidad por residencia se concede por el Ministro de Justicia, en las condiciones del artículo 22. Puede denegarse por motivos razonados de orden público o interés nacional.',
   'La solicitud puede formularla el emancipado o mayor de dieciocho años; el mayor de catorce asistido por representante legal; el representante legal del menor de catorce en los términos legales; o el interesado con discapacidad con los apoyos y ajustes que precise.',
   'Las concesiones por carta de naturaleza o residencia caducan a los ciento ochenta días desde la notificación si el interesado no comparece ante funcionario competente para cumplir los requisitos del artículo 23.'
  ],keys:[{kind:'actor',text:'Real Decreto'},{kind:'actor',text:'Ministro de Justicia'},{kind:'number',text:'180 días'},{kind:'trap',text:'orden público o interés nacional'}],exam:'Carta de naturaleza = Real Decreto + circunstancias excepcionales. Residencia = concesión del Ministro de Justicia. Ambas concesiones caducan a los 180 días si no se completan los requisitos del art. 23.',trap:'No intercambies el órgano: la carta de naturaleza no la concede el Ministro de Justicia mediante orden, sino mediante Real Decreto.'},
  {id:'cc-art-22',label:'ARTÍCULO 22',title:'Plazos y requisitos de la nacionalidad por residencia',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Regla general: diez años de residencia. Para quien haya obtenido la condición de refugiado bastan cinco años.',
   'Bastan dos años para nacionales de origen de países iberoamericanos, Andorra, Filipinas, Guinea Ecuatorial o Portugal, y para sefardíes.',
   'Basta un año para quien haya nacido en territorio español; quien no ejercitó oportunamente la facultad de optar; quien haya estado legalmente dos años consecutivos bajo tutela, curatela con facultades de representación plena, guarda o acogimiento de ciudadano o institución españoles; quien lleve un año casado con español o española y no esté separado legalmente o de hecho; el viudo o viuda de español si al fallecimiento no existía separación; y el nacido fuera de España de padre o madre, abuelo o abuela, originariamente españoles.',
   'En todos los casos la residencia debe ser legal, continuada e inmediatamente anterior a la petición.',
   'El interesado debe justificar buena conducta cívica y suficiente grado de integración en la sociedad española. La concesión o denegación deja a salvo la vía judicial contencioso-administrativa.'
  ],keys:[{kind:'number',text:'10 años'},{kind:'number',text:'5 años'},{kind:'number',text:'2 años'},{kind:'number',text:'1 año'},{kind:'term',text:'legal, continuada e inmediatamente anterior'}],exam:'Matriz esencial: 10 general / 5 refugiado / 2 países iberoamericanos + Andorra + Filipinas + Guinea Ecuatorial + Portugal + sefardíes / 1 supuestos tasados del apartado 2.',trap:'Tailandia, por ejemplo, no figura entre los países del plazo reducido de 2 años; salvo que concurra otro supuesto especial, se aplica el plazo general de 10 años. Filipinas sí está expresamente incluida.',note:'No confundas el “año de residencia” del apartado 2 con requisitos internos del supuesto: por ejemplo, tutela/curatela/guarda/acogimiento debe haberse mantenido durante dos años consecutivos.'},
  {id:'cc-art-23',label:'ARTÍCULO 23',title:'Requisitos comunes para opción, carta de naturaleza y residencia',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'El mayor de catorce años capaz para prestar declaración por sí debe jurar o prometer fidelidad al Rey y obediencia a la Constitución y a las leyes.',
   'La misma persona debe declarar que renuncia a su anterior nacionalidad, salvo los naturales de los países a los que remite el artículo 24.1 y los sefardíes originarios de España.',
   'La adquisición debe inscribirse en el Registro Civil español.'
  ],keys:[{kind:'number',text:'mayor de 14 años'},{kind:'actor',text:'Rey'},{kind:'actor',text:'Registro Civil español'},{kind:'trap',text:'excepciones a renuncia'}],exam:'Los tres requisitos comunes son juramento/promesa cuando proceda, renuncia con excepciones e inscripción en Registro Civil.',trap:'La renuncia a la nacionalidad anterior no es universal: existen excepciones expresas.'},
  {id:'cc-art-24',label:'ARTÍCULO 24',title:'Pérdida de la nacionalidad española',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Los emancipados que residan habitualmente en el extranjero y adquieran voluntariamente otra nacionalidad, o utilicen exclusivamente la nacionalidad extranjera que tenían antes de emanciparse, pierden la española transcurridos tres años desde la adquisición o desde la emancipación, respectivamente. Pueden evitarlo declarando dentro de ese plazo su voluntad de conservarla ante el encargado del Registro Civil.',
   'La adquisición de nacionalidad de países iberoamericanos, Andorra, Filipinas, Guinea Ecuatorial o Portugal no basta, por sí sola y conforme a este apartado, para perder la nacionalidad española de origen.',
   'Pierden en todo caso la nacionalidad los españoles emancipados que renuncian expresamente a ella si tienen otra nacionalidad y residen habitualmente en el extranjero.',
   'Quienes nazcan y residan en el extranjero y sean españoles por ser hijos de padre o madre españoles también nacidos en el extranjero, cuando el país de residencia les atribuya su nacionalidad, pierden la española si no declaran conservarla dentro de los tres años desde mayoría de edad o emancipación.',
   'No se pierde la nacionalidad española en virtud de este artículo si España se hallare en guerra.'
  ],keys:[{kind:'number',text:'3 años'},{kind:'actor',text:'encargado del Registro Civil'},{kind:'trap',text:'España en guerra'},{kind:'trap',text:'países iberoamericanos, Andorra, Filipinas, Guinea Ecuatorial o Portugal'}],exam:'El plazo de conservación de los apartados 1 y 3 es de 3 años, aunque el punto inicial cambia.',trap:'La adquisición de nacionalidad de los países enumerados no basta por sí misma para perder la nacionalidad española de origen según el art. 24.1.'},
  {id:'cc-art-25',label:'ARTÍCULO 25',title:'Pérdida de españoles no originarios y nulidad de adquisición',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Los españoles que no sean de origen pierden la nacionalidad si durante tres años utilizan exclusivamente la nacionalidad a la que declararon renunciar al adquirir la española.',
   'También la pierden si entran voluntariamente al servicio de las armas o ejercen cargo político en un Estado extranjero contra prohibición expresa del Gobierno.',
   'La sentencia firme que declare falsedad, ocultación o fraude en la adquisición produce la nulidad de ésta, sin efectos perjudiciales para terceros de buena fe. La acción de nulidad corresponde al Ministerio Fiscal, de oficio o por denuncia, y debe ejercitarse dentro de quince años.'
  ],keys:[{kind:'number',text:'3 años'},{kind:'number',text:'15 años'},{kind:'actor',text:'Gobierno'},{kind:'actor',text:'Ministerio Fiscal'}],exam:'Art. 25 distingue pérdida de nacionalidad de no originarios y nulidad por falsedad, ocultación o fraude. Para esta última: sentencia firme + acción del Ministerio Fiscal + 15 años.',trap:'No confundas el plazo de 3 años de determinados supuestos de pérdida con los 15 años de la acción de nulidad.'},
  {id:'cc-art-26',label:'ARTÍCULO 26',title:'Recuperación de la nacionalidad española',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:[
   'Quien haya perdido la nacionalidad puede recuperarla si es residente legal en España, declara ante el encargado del Registro Civil su voluntad de recuperarla e inscribe la recuperación en el Registro Civil.',
   'La residencia legal en España no se exige a emigrantes ni a hijos de emigrantes. En otros casos puede dispensarla el Ministro de Justicia cuando concurran circunstancias excepcionales.',
   'Quienes estén incursos en alguno de los supuestos del artículo 25 no pueden recuperar o adquirir la nacionalidad sin previa habilitación concedida discrecionalmente por el Gobierno.'
  ],keys:[{kind:'actor',text:'Ministro de Justicia'},{kind:'actor',text:'Gobierno'},{kind:'actor',text:'Registro Civil'},{kind:'trap',text:'emigrantes e hijos de emigrantes'}],exam:'Recuperación ordinaria: residencia legal + declaración de voluntad + inscripción. Art. 25 añade habilitación previa del Gobierno.',note:'No confundas la dispensa del requisito de residencia, que puede corresponder al Ministro de Justicia, con la habilitación previa para los supuestos del artículo 25, que corresponde al Gobierno.'},
  {id:'cc-art-27',label:'ARTÍCULO 27',title:'Derechos civiles de los extranjeros',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Los extranjeros gozan en España de los mismos derechos civiles que los españoles, salvo lo dispuesto en las leyes especiales y en los tratados.'],keys:[{kind:'trap',text:'salvo leyes especiales y tratados'}],exam:'La regla es igualdad en derechos civiles; la salvedad está en leyes especiales y tratados.'},
  {id:'cc-art-28',label:'ARTÍCULO 28',title:'Nacionalidad de corporaciones, fundaciones y asociaciones',source:'Código Civil consolidado · BOE',sourceHref:BOE,paragraphs:['Las corporaciones, fundaciones y asociaciones reconocidas por la ley y domiciliadas en España gozan de nacionalidad española siempre que tengan concepto de personas jurídicas conforme al Código Civil.','Las asociaciones domiciliadas en el extranjero tienen en España la consideración y los derechos que determinen los tratados o las leyes especiales.'],keys:[{kind:'term',text:'personas jurídicas'},{kind:'trap',text:'reconocidas por la ley y domiciliadas en España'}],exam:'Para las entidades del primer párrafo no basta el domicilio: deben estar reconocidas por la ley y tener concepto de persona jurídica conforme al Código.'}
 ],
 vocabulary:[
  {term:'Español de origen',meaning:'Persona a la que el Código atribuye nacionalidad española originaria en los supuestos del art. 17 y otros legalmente previstos.',ref:'Art. 17'},
  {term:'Consolidación de nacionalidad',meaning:'Mantenimiento de la nacionalidad por posesión y utilización continuada durante 10 años, con buena fe y título inscrito.',ref:'Art. 18'},
  {term:'Opción',meaning:'Derecho a adquirir nacionalidad española mediante declaración en los supuestos tasados.',ref:'Art. 20'},
  {term:'Carta de naturaleza',meaning:'Adquisición discrecional por Real Decreto cuando concurren circunstancias excepcionales.',ref:'Art. 21.1'},
  {term:'Residencia legal, continuada e inmediatamente anterior',meaning:'Triple cualidad exigida a la residencia computable para la nacionalidad del art. 22.',ref:'Art. 22.3'},
  {term:'Sefardí',meaning:'A efectos del artículo 22, uno de los grupos para los que bastan 2 años de residencia; el art. 23 prevé además una excepción de renuncia para sefardíes originarios de España.',ref:'Arts. 22-23'},
  {term:'Conservación',meaning:'Declaración ante Registro Civil que evita determinados supuestos de pérdida previstos en el art. 24.',ref:'Art. 24'},
  {term:'Recuperación',meaning:'Readquisición de una nacionalidad española previamente perdida mediante los requisitos del art. 26.',ref:'Art. 26'}
 ],
 comparison:{headers:['Figura','Regla esencial','Cifra/órgano clave'],rows:[
  ['Origen · art. 17','Supuestos tasados de nacimiento/filiación','Determinación después de 18 → opción 2 años'],
  ['Adopción · art. 19','Menor de 18 adquiere desde adopción; mayor opta','2 años para mayor de 18'],
  ['Opción · art. 20','Supuestos tasados y reglas por edad','14 · 18 · 20 años; excepción art. 20.1.b'],
  ['Carta de naturaleza','Discrecional por circunstancias excepcionales','Real Decreto'],
  ['Residencia','Plazos 10/5/2/1 + requisitos','Ministro de Justicia'],
  ['Pérdida art. 24','Emancipados/residencia exterior y conservación','3 años'],
  ['No originarios art. 25','Uso exclusivo / armas o cargo político; nulidad por fraude','3 años / 15 años'],
  ['Recuperación','Residencia + declaración + inscripción','Ministro puede dispensar; Gobierno habilita art. 25']
 ]},
 numbers:[
  {value:'18 años',meaning:'Umbral relevante en arts. 17 y 19 para adquisición automática u opción'},
  {value:'2 años',meaning:'Opción tras determinación tardía de filiación/nacimiento o adopción de mayor de 18'},
  {value:'10 años',meaning:'Consolidación art. 18 y residencia general art. 22'},
  {value:'14 años',meaning:'Edad desde la que el interesado formula determinadas declaraciones asistido'},
  {value:'20 años',meaning:'Caducidad general de la opción del art. 20.2.c'},
  {value:'180 días',meaning:'Caducidad de concesión por carta de naturaleza o residencia si no se cumplen requisitos art. 23'},
  {value:'5 años',meaning:'Residencia para refugiados'},
  {value:'2 años',meaning:'Residencia para grupos del art. 22.1'},
  {value:'1 año',meaning:'Residencia en los supuestos tasados del art. 22.2'},
  {value:'3 años',meaning:'Plazo central de pérdida/conservación del art. 24 y uso exclusivo del art. 25.1.a'},
  {value:'15 años',meaning:'Plazo para ejercitar acción de nulidad del art. 25.2'}
 ],
 review:[
  'Art. 17: cuatro grupos de españoles de origen; determinación tras 18 años → opción durante 2 años.',
  'Art. 18: consolidación = 10 años + continuidad + buena fe + título inscrito.',
  'Art. 19: adoptado menor de 18 adquiere; mayor de 18 opta durante 2 años.',
  'Art. 20: memoriza supuestos de opción y edades 14/18/20; art. 20.1.b no tiene límite de edad.',
  'Art. 21: carta de naturaleza por Real Decreto; residencia por Ministro de Justicia; caducidad 180 días.',
  'Art. 22: 10 general / 5 refugiados / 2 grupos privilegiados / 1 supuestos tasados; residencia legal, continuada e inmediatamente anterior.',
  'Art. 23: juramento/promesa, renuncia con excepciones, inscripción.',
  'Art. 24: pérdida y conservación; 3 años; excepción de guerra.',
  'Art. 25: no originarios; 3 años; armas/cargo político; nulidad por fraude con acción del Fiscal en 15 años.',
  'Art. 26: recuperación = residencia + declaración + inscripción; distingue dispensa del Ministro y habilitación del Gobierno.',
  'Arts. 27-28: igualdad civil de extranjeros y reglas de nacionalidad de personas jurídicas.'
 ],
 questions:[
  q('¿Cuál de los siguientes es español de origen según el artículo 17?',['Todo nacido en España sin excepción.','El nacido de padre o madre españoles.','Todo residente durante dos años.','Todo adoptado mayor de 18 automáticamente.'],1,'El art. 17.1.a atribuye nacionalidad española de origen a los nacidos de padre o madre españoles.','Art. 17.1'),
  q('Si la filiación que conecta con España se determina después de los 18 años…',['Se adquiere automáticamente la nacionalidad.','No produce por sí sola la adquisición; existe derecho de opción durante 2 años.','Sólo permite residencia de 5 años.','No produce efecto alguno.'],1,'Es la regla del art. 17.2.','Art. 17.2'),
  q('La consolidación del artículo 18 exige posesión y utilización continuada durante…',['2 años.','5 años.','10 años.','15 años.'],2,'El plazo es de diez años.','Art. 18'),
  q('Un extranjero menor de 18 años adoptado por un español…',['Puede optar durante 10 años.','Adquiere desde la adopción la nacionalidad española de origen.','Sólo adquiere nacionalidad si renuncia antes.','No puede adquirirla hasta emanciparse.'],1,'Art. 19.1.','Art. 19.1'),
  q('El adoptado mayor de 18 años dispone para optar por la nacionalidad española de origen de…',['6 meses.','1 año.','2 años.','5 años.'],2,'Art. 19.2.','Art. 19.2'),
  q('¿Qué supuesto de opción del art. 20 no queda sujeto a límite de edad?',['Haber estado bajo patria potestad de español.','Tener padre o madre originariamente español y nacido en España.','Adopción siendo mayor de 18.','Determinación tardía del nacimiento en España.'],1,'La excepción está en el art. 20.3 respecto del 20.1.b.','Art. 20.3'),
  q('La carta de naturaleza se otorga…',['Por el Ministro de Justicia mediante orden.','Discrecionalmente mediante Real Decreto cuando concurren circunstancias excepcionales.','Por el Registro Civil automáticamente.','Por el Congreso mediante ley orgánica.'],1,'Art. 21.1.','Art. 21.1'),
  q('¿Quién concede la nacionalidad española por residencia en el régimen del art. 21?',['El Gobierno mediante Real Decreto.','El Ministro de Justicia.','El Encargado del Registro Civil.','El Tribunal Supremo.'],1,'La concesión corresponde al Ministro de Justicia.','Art. 21.2'),
  q('Las concesiones por carta de naturaleza o residencia caducan, si no se cumplen los requisitos posteriores, a los…',['90 días.','120 días.','180 días.','365 días.'],2,'Art. 21.4: 180 días desde la notificación.','Art. 21.4'),
  q('El plazo general de residencia para obtener nacionalidad española es de…',['1 año.','2 años.','5 años.','10 años.'],3,'Art. 22.1.','Art. 22.1'),
  q('Para quien haya obtenido la condición de refugiado, el plazo de residencia es de…',['1 año.','2 años.','5 años.','10 años.'],2,'El art. 22.1 reduce el plazo a cinco años.','Art. 22.1'),
  q('¿Cuál de estas nacionalidades de origen permite el plazo de 2 años del artículo 22.1?',['Tailandesa.','Filipina.','Canadiense.','Alemana.'],1,'Filipinas está expresamente incluida; Tailandia no.','Art. 22.1'),
  q('La residencia computable para nacionalidad debe ser…',['Únicamente habitual.','Legal, continuada e inmediatamente anterior a la petición.','Legal pero puede ser discontinua.','Anterior en cualquier momento de la vida.'],1,'Es la triple exigencia del art. 22.3.','Art. 22.3'),
  q('¿Cuál de estos requisitos es común a opción, carta de naturaleza y residencia?',['Residencia de 10 años.','Inscripción de la adquisición en el Registro Civil español.','Real Decreto.','Condición de refugiado.'],1,'La inscripción figura en el art. 23.c.','Art. 23'),
  q('El plazo central para evitar determinados supuestos de pérdida mediante declaración de conservación es de…',['1 año.','2 años.','3 años.','5 años.'],2,'Art. 24: tres años.','Art. 24'),
  q('Según el art. 24, la adquisición de nacionalidad filipina por un español de origen residente en el extranjero…',['Siempre provoca por sí sola la pérdida inmediata.','No es bastante, por sí sola, para producir la pérdida conforme al apartado 1.','Sólo conserva la española durante 6 meses.','Requiere autorización del Gobierno.'],1,'Filipinas está en la excepción del art. 24.1.','Art. 24.1'),
  q('La acción de nulidad por falsedad, ocultación o fraude en la adquisición debe ejercitarse dentro de…',['3 años.','5 años.','10 años.','15 años.'],3,'Art. 25.2: quince años.','Art. 25.2'),
  q('¿Quién ejercita la acción de nulidad prevista en el artículo 25.2?',['El Ministro de Justicia.','El Ministerio Fiscal, de oficio o por denuncia.','El Encargado del Registro Civil exclusivamente.','Cualquier ciudadano sin legitimación especial.'],1,'La norma atribuye la acción al Ministerio Fiscal.','Art. 25.2'),
  q('¿Qué requisito de recuperación no se exige a emigrantes ni a hijos de emigrantes?',['Inscripción en Registro Civil.','Declaración de voluntad de recuperar.','Residencia legal en España.','Habilitación del Gobierno en todos los casos.'],2,'Art. 26.1.a exceptúa a emigrantes e hijos de emigrantes de la residencia legal.','Art. 26.1'),
  q('Los extranjeros gozan en España de los mismos derechos civiles que los españoles…',['Sin excepción alguna.','Salvo lo dispuesto en leyes especiales y tratados.','Sólo si son ciudadanos de la UE.','Únicamente si tienen residencia permanente.'],1,'Es la regla y salvedad del art. 27.','Art. 27'),
  q('Para que una corporación, fundación o asociación del art. 28 goce de nacionalidad española debe, entre otros requisitos…',['Estar domiciliada en España y tener concepto de persona jurídica conforme al Código.','Tener al menos 10 años de actividad.','Ser de capital público.','Estar inscrita en un registro europeo.'],0,'El artículo 28 exige reconocimiento legal, domicilio en España y condición de persona jurídica conforme al Código.','Art. 28')
 ],
 previous:'/app/temario/tema-7/7-2',next:'/app/temario/tema-7/7-4'
};

const previous=previousOrdered.map((block,index)=>index===previousOrdered.length-1?{...block,next:'/app/temario/tema-7/7-3'}:block);
export const tema7Ordered:FxBlock[]=[...previous,block73];
export const tema7Content=Object.fromEntries(tema7Ordered.map(block=>[block.id,block])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(block=>({id:block.id,title:block.title,meta:block.range,href:block.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${block.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(block=>[block.id,block.title] as [string,string]);
