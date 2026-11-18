import type {FxBlock} from '../../components/ForcexThemeBlockPage';

export const tema4Blocks=[
 {id:'4.1',title:'Constitución · Estructura y Título Preliminar',meta:'Preámbulo + arts. 1–9',href:'/app/temario/tema-4'},
] as const;

const K={
 actor:(text:string)=>({kind:'actor' as const,text}),
 number:(text:string)=>({kind:'number' as const,text}),
 trap:(text:string)=>({kind:'trap' as const,text}),
 term:(text:string)=>({kind:'term' as const,text}),
};

export const tema4Content:Record<string,FxBlock>={
 '4.1':{
  id:'4.1',short:'Estructura y Título Preliminar',title:'Constitución Española · Estructura, Preámbulo y Título Preliminar',norm:'CONSTITUCIÓN ESPAÑOLA',range:'Preámbulo + arts. 1–9',
  intro:'Bloque base de todo Derecho Constitucional. Debes asociar número de artículo, materia, literalidad y estructura. La Constitución vigente incorpora cuatro reformas: 1992, 2011, 2024 y 2026.',
  nav:[
   {id:'ce-estructura',label:'Estructura constitucional'},{id:'ce-preambulo',label:'Preámbulo'},
   ...[1,2,3,4,5,6,7,8,9].map(n=>({id:'ce-art-'+n,label:'Art. '+n}))
  ],
  articles:[
   {id:'ce-estructura',label:'ESTRUCTURA',title:'Mapa constitucional',paragraphs:['La Constitución contiene Preámbulo, Título Preliminar, diez Títulos numerados I–X, 169 artículos, cuatro disposiciones adicionales, nueve transitorias, una derogatoria y una final.'],points:['Título Preliminar: arts. 1–9.','Título I: arts. 10–55.','Título II: arts. 56–65.','Título III: arts. 66–96.','Título IV: arts. 97–107.','Título V: arts. 108–116.','Título VI: arts. 117–127.','Título VII: arts. 128–136.','Título VIII: arts. 137–158.','Título IX: arts. 159–165.','Título X: arts. 166–169.'],keys:[K.number('169 artículos'),K.number('10 Títulos numerados'),K.number('4 DA · 9 DT · 1 DD · 1 DF')],exam:'El Título Preliminar comprende los arts. 1–9 y no se numera como Título I.',trap:'Tras mayo de 2026 la Constitución ha sido reformada cuatro veces, no tres.'},
   {id:'ce-preambulo',label:'PREÁMBULO',title:'Finalidades constitucionales',paragraphs:['La Nación española proclama su voluntad de garantizar la convivencia democrática, consolidar un Estado de Derecho, proteger derechos humanos, culturas, tradiciones, lenguas e instituciones, promover cultura y economía, establecer una sociedad democrática avanzada y colaborar en relaciones pacíficas y de cooperación entre los pueblos.'],keys:[K.term('imperio de la ley'),K.term('sociedad democrática avanzada')],note:'El Preámbulo forma parte del texto constitucional, pero la parte articulada comienza en el Título Preliminar.'},
   {id:'ce-art-1',label:'ARTÍCULO 1',title:'Estado, soberanía y forma política',paragraphs:['España se constituye en un Estado social y democrático de Derecho. Los valores superiores del ordenamiento jurídico son libertad, justicia, igualdad y pluralismo político.','La soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado. La forma política del Estado español es la Monarquía parlamentaria.'],keys:[K.number('4 valores superiores'),K.actor('pueblo español'),K.term('Monarquía parlamentaria')],exam:'Art. 1 = 4 valores superiores: libertad, justicia, igualdad y pluralismo político.',trap:'La Constitución dice Monarquía parlamentaria, no simplemente monarquía constitucional.',note:'No confundas forma del Estado, titular de la soberanía y forma política.'},
   {id:'ce-art-2',label:'ARTÍCULO 2',title:'Unidad, autonomía y solidaridad',paragraphs:['La Constitución se fundamenta en la indisoluble unidad de la Nación española, patria común e indivisible de todos los españoles, y reconoce y garantiza el derecho a la autonomía de las nacionalidades y regiones que la integran y la solidaridad entre todas ellas.'],keys:[K.term('indisoluble unidad'),K.term('derecho a la autonomía'),K.term('solidaridad')],trap:'Autonomía no equivale a soberanía.'},
   {id:'ce-art-3',label:'ARTÍCULO 3',title:'Lenguas',paragraphs:['El castellano es la lengua española oficial del Estado. Todos los españoles tienen el deber de conocerla y el derecho a usarla.','Las demás lenguas españolas serán también oficiales en las respectivas Comunidades Autónomas de acuerdo con sus Estatutos. La riqueza de las distintas modalidades lingüísticas constituye patrimonio cultural objeto de especial respeto y protección.'],keys:[K.trap('deber de conocer · derecho a usar'),K.term('especial respeto y protección')],note:'Castellano: oficial del Estado. Otras lenguas: cooficiales en sus CCAA conforme a Estatuto.'},
   {id:'ce-art-4',label:'ARTÍCULO 4',title:'Bandera de España',paragraphs:['La bandera de España está formada por tres franjas horizontales: roja, amarilla y roja. La amarilla tiene doble anchura que cada una de las rojas.','Los Estatutos podrán reconocer banderas y enseñas propias de las Comunidades Autónomas, que se utilizarán junto a la bandera de España en edificios públicos y actos oficiales.'],keys:[K.number('3 franjas'),K.number('amarilla = doble anchura'),K.trap('junto a la bandera de España')],exam:'La franja amarilla mide el doble que cada franja roja.'},
   {id:'ce-art-5',label:'ARTÍCULO 5',title:'Capital del Estado',paragraphs:['La capital del Estado es la villa de Madrid.'],keys:[K.term('villa de Madrid')],exam:'Memoriza la literalidad exacta: villa de Madrid.'},
   {id:'ce-art-6',label:'ARTÍCULO 6',title:'Partidos políticos',paragraphs:['Los partidos políticos expresan el pluralismo político, concurren a la formación y manifestación de la voluntad popular y son instrumento fundamental para la participación política.','Su creación y actividad son libres dentro del respeto a la Constitución y a la ley. Su estructura interna y funcionamiento deberán ser democráticos.'],keys:[K.actor('partidos políticos'),K.term('voluntad popular'),K.trap('deberán ser democráticos')]},
   {id:'ce-art-7',label:'ARTÍCULO 7',title:'Sindicatos y asociaciones empresariales',paragraphs:['Los sindicatos de trabajadores y las asociaciones empresariales contribuyen a la defensa y promoción de los intereses económicos y sociales que les son propios.','Su creación y actividad son libres dentro del respeto a la Constitución y a la ley. Su estructura interna y funcionamiento deberán ser democráticos.'],keys:[K.actor('sindicatos · asociaciones empresariales'),K.term('intereses económicos y sociales')],note:'Art. 6 = participación política. Art. 7 = defensa y promoción de intereses económicos y sociales propios.'},
   {id:'ce-art-8',label:'ARTÍCULO 8',title:'Fuerzas Armadas',paragraphs:['Las Fuerzas Armadas están constituidas por el Ejército de Tierra, la Armada y el Ejército del Aire.','Tienen como misión garantizar la soberanía e independencia de España, defender su integridad territorial y el ordenamiento constitucional. Una ley orgánica regulará las bases de la organización militar conforme a los principios constitucionales.'],keys:[K.number('3 componentes'),K.number('3 misiones'),K.term('Ejército del Aire')],exam:'La literalidad constitucional sigue diciendo Ejército del Aire.',trap:'No sustituyas la literalidad del art. 8 por denominaciones organizativas posteriores.'},
   {id:'ce-art-9',label:'ARTÍCULO 9',title:'Sujeción, igualdad real y garantías jurídicas',paragraphs:['Los ciudadanos y los poderes públicos están sujetos a la Constitución y al resto del ordenamiento jurídico.','Corresponde a los poderes públicos promover las condiciones para que libertad e igualdad sean reales y efectivas, remover obstáculos y facilitar la participación de todos los ciudadanos en la vida política, económica, cultural y social.'],points:['Legalidad.','Jerarquía normativa.','Publicidad de las normas.','Irretroactividad de las disposiciones sancionadoras no favorables o restrictivas de derechos individuales.','Seguridad jurídica.','Responsabilidad.','Interdicción de la arbitrariedad de los poderes públicos.'],keys:[K.number('7 garantías del art. 9.3'),K.term('interdicción de la arbitrariedad')],exam:'El art. 9.3 enumera siete garantías/principios.',trap:'No existe una proclamación de irretroactividad absoluta de todas las normas.'}
  ],
  vocabulary:[
   {term:'Estado social y democrático de Derecho',meaning:'Definición constitucional del Estado.',ref:'Art. 1.1'},
   {term:'Soberanía nacional',meaning:'Reside en el pueblo español.',ref:'Art. 1.2'},
   {term:'Indisoluble unidad',meaning:'Literalidad nuclear del art. 2.',ref:'Art. 2'},
   {term:'Villa de Madrid',meaning:'Literalidad de la capital del Estado.',ref:'Art. 5'},
   {term:'Interdicción',meaning:'Prohibición; en art. 9.3, de la arbitrariedad de los poderes públicos.',ref:'Art. 9.3'},
   {term:'Imperio de la ley',meaning:'Expresión del Preámbulo.',ref:'Preámbulo'}
  ],
  comparison:{headers:['Precepto','Sujeto','Idea clave'],rows:[['Art. 6','Partidos políticos','Pluralismo, voluntad popular y participación política'],['Art. 7','Sindicatos y asociaciones empresariales','Intereses económicos y sociales propios'],['Art. 8','Fuerzas Armadas','Soberanía, independencia, integridad territorial y orden constitucional']]},
  numbers:[
   {value:'169',meaning:'artículos de la Constitución'},{value:'10',meaning:'Títulos numerados I–X'},{value:'4',meaning:'disposiciones adicionales'},{value:'9',meaning:'disposiciones transitorias'},{value:'4',meaning:'reformas constitucionales hasta 2026'},{value:'9',meaning:'artículos del Título Preliminar'},{value:'4',meaning:'valores superiores del art. 1.1'},{value:'3',meaning:'componentes constitucionales de las FFAA'},{value:'7',meaning:'garantías del art. 9.3'}
  ],
  review:['Art. 1: Estado social y democrático de Derecho; cuatro valores; soberanía nacional en el pueblo español; Monarquía parlamentaria.','Art. 2: unidad + autonomía + solidaridad.','Art. 3: castellano = deber de conocer y derecho a usar.','Art. 4: roja-amarilla-roja; amarilla doble.','Art. 5: villa de Madrid.','Arts. 6–7: distingue partidos de sindicatos/asociaciones empresariales.','Art. 8: Tierra + Armada + Aire y tres misiones constitucionales.','Art. 9.3: memoriza las siete garantías.','La Constitución ha tenido cuatro reformas hasta 2026.'],
  questions:[
   {q:'¿Cuáles son los cuatro valores superiores del ordenamiento jurídico?',a:'Libertad, justicia, igualdad y pluralismo político.',ref:'Art. 1.1'},
   {q:'¿Dónde reside la soberanía nacional?',a:'En el pueblo español.',ref:'Art. 1.2'},
   {q:'¿Cuál es la forma política del Estado español?',a:'La Monarquía parlamentaria.',ref:'Art. 1.3'},
   {q:'¿Qué tres ideas combina el artículo 2?',a:'Unidad de la Nación española, autonomía de nacionalidades y regiones y solidaridad.',ref:'Art. 2'},
   {q:'Respecto del castellano, qué es deber y qué es derecho?',a:'Deber de conocerlo y derecho a usarlo.',ref:'Art. 3.1'},
   {q:'¿Qué anchura tiene la franja amarilla?',a:'El doble que cada una de las rojas.',ref:'Art. 4.1'},
   {q:'¿Qué exige la Constitución sobre estructura y funcionamiento de partidos, sindicatos y asociaciones empresariales?',a:'Que sean democráticos.',ref:'Arts. 6–7'},
   {q:'¿Qué instituciones integran las Fuerzas Armadas según la literalidad constitucional?',a:'Ejército de Tierra, Armada y Ejército del Aire.',ref:'Art. 8.1'},
   {q:'¿Cuántas garantías enumera el art. 9.3?',a:'Siete.',ref:'Art. 9.3'},
   {q:'¿Cuántas reformas ha tenido la Constitución de 1978 hasta 2026?',a:'Cuatro: 1992, 2011, 2024 y 2026.',ref:'CE · reformas de 1992, 2011, 2024 y 2026'}
  ]
 }
};
