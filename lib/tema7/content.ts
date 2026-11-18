import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';

const BOE='https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763';
const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const block71:FxBlock={
 id:'7.1',
 short:'Título Preliminar I',
 title:'Fuentes del Derecho, aplicación y eficacia de las normas',
 norm:'Código Civil · Título Preliminar',
 range:'Artículos 1 a 7',
 intro:'Primer núcleo del Título Preliminar del Código Civil. Reúne el sistema de fuentes, entrada en vigor y derogación de las leyes, criterios de interpretación, analogía, cómputo civil de plazos, eficacia general de las normas, fraude de ley, buena fe y abuso del derecho. Es un bloque de elevada rentabilidad test porque concentra jerarquías, negaciones, condiciones y reglas que se confunden con facilidad.',
 nav:[
  {id:'cc-art-1',label:'Art. 1 · Fuentes del Derecho'},
  {id:'cc-art-2',label:'Art. 2 · Vigencia, derogación y retroactividad'},
  {id:'cc-art-3',label:'Art. 3 · Interpretación y equidad'},
  {id:'cc-art-4',label:'Art. 4 · Analogía y supletoriedad'},
  {id:'cc-art-5',label:'Art. 5 · Cómputo civil de plazos'},
  {id:'cc-art-6',label:'Art. 6 · Eficacia general y fraude de ley'},
  {id:'cc-art-7',label:'Art. 7 · Buena fe y abuso del derecho'}
 ],
 articles:[
  {
   id:'cc-art-1',label:'ARTÍCULO 1',title:'Fuentes del ordenamiento jurídico',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Las fuentes del ordenamiento jurídico español son la ley, la costumbre y los principios generales del derecho. El orden no es decorativo: la costumbre actúa en defecto de ley y los principios generales del derecho en defecto de ley o costumbre.',
    'Carecen de validez las disposiciones que contradigan otra de rango superior. Esta regla expresa el principio de jerarquía normativa.',
    'La costumbre sólo rige en defecto de ley aplicable, siempre que no sea contraria a la moral o al orden público y resulte probada. Los usos jurídicos que no sean meramente interpretativos de una declaración de voluntad tienen la consideración de costumbre.',
    'Los principios generales del derecho se aplican en defecto de ley o costumbre, sin perjuicio de su carácter informador del ordenamiento jurídico.',
    'Las normas contenidas en tratados internacionales no son de aplicación directa en España hasta que hayan pasado a formar parte del ordenamiento interno mediante su publicación íntegra en el Boletín Oficial del Estado.',
    'La jurisprudencia complementa el ordenamiento jurídico con la doctrina que, de modo reiterado, establezca el Tribunal Supremo al interpretar y aplicar la ley, la costumbre y los principios generales del derecho.',
    'Los Jueces y Tribunales tienen el deber inexcusable de resolver en todo caso los asuntos de que conozcan, ateniéndose al sistema de fuentes establecido.'
   ],
   keys:[{kind:'actor',text:'Tribunal Supremo'},{kind:'term',text:'de modo reiterado'},{kind:'trap',text:'costumbre: sólo en defecto de ley'},{kind:'trap',text:'tratados: publicación íntegra en BOE'}],
   exam:'Memoriza la secuencia ley → costumbre → principios generales. La jurisprudencia no aparece en el artículo 1.1 como fuente: el artículo 1.6 dice que complementa el ordenamiento jurídico.',
   trap:'Cambiar “de modo reiterado” por una sola sentencia, o presentar la jurisprudencia como una cuarta fuente del artículo 1.1, convierte la afirmación en falsa.',
   note:'Costumbre y usos jurídicos no son idénticos en cualquier supuesto: sólo los usos que no sean meramente interpretativos de una declaración de voluntad reciben consideración de costumbre.'
  },
  {
   id:'cc-art-2',label:'ARTÍCULO 2',title:'Entrada en vigor, derogación y retroactividad',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Las leyes entran en vigor a los veinte días de su completa publicación en el Boletín Oficial del Estado, si en ellas no se dispone otra cosa. Este periodo entre publicación y vigencia se conoce como vacatio legis.',
    'Las leyes sólo se derogan por otras posteriores. La derogación tiene el alcance expresamente dispuesto y se extiende a aquello que, sobre la misma materia, resulte incompatible con la ley nueva.',
    'La simple derogación de una ley no hace recobrar vigencia a las normas que aquella hubiera derogado.',
    'Las leyes no tienen efecto retroactivo si no disponen lo contrario.'
   ],
   keys:[{kind:'number',text:'20 días'},{kind:'term',text:'vacatio legis'},{kind:'trap',text:'no reviviscencia automática'},{kind:'trap',text:'no retroactividad salvo disposición contraria'}],
   exam:'Regla general de entrada en vigor: 20 días desde la completa publicación en el BOE. Es una regla supletoria: puede existir otra fecha si la propia ley lo dispone.',
   trap:'Derogar una ley no reactiva automáticamente la norma anterior que aquella hubiese derogado.',
   note:'No confundas publicación con entrada en vigor: una norma puede estar publicada y todavía encontrarse en vacatio legis.'
  },
  {
   id:'cc-art-3',label:'ARTÍCULO 3',title:'Interpretación de las normas y equidad',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Las normas se interpretan según el sentido propio de sus palabras, en relación con el contexto, los antecedentes históricos y legislativos y la realidad social del tiempo en que han de ser aplicadas, atendiendo fundamentalmente a su espíritu y finalidad.',
    'La equidad debe ponderarse en la aplicación de las normas. Sin embargo, las resoluciones de los Tribunales sólo pueden descansar de manera exclusiva en la equidad cuando la ley expresamente lo permita.'
   ],
   keys:[{kind:'term',text:'sentido propio de sus palabras'},{kind:'term',text:'realidad social'},{kind:'term',text:'espíritu y finalidad'},{kind:'trap',text:'equidad exclusiva sólo si la ley lo permite'}],
   exam:'El Código combina criterios literal, sistemático, histórico, sociológico y finalista. La finalidad recibe un énfasis especial: se atenderá fundamentalmente al espíritu y finalidad de la norma.',
   trap:'La equidad se pondera siempre que proceda, pero una resolución judicial no puede basarse exclusivamente en ella salvo habilitación legal expresa.'
  },
  {
   id:'cc-art-4',label:'ARTÍCULO 4',title:'Analogía, límites y supletoriedad del Código Civil',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Procede la aplicación analógica cuando una norma no contempla un supuesto específico, pero regula otro semejante entre los que se aprecia identidad de razón.',
    'Las leyes penales, las excepcionales y las de ámbito temporal no se aplican a supuestos ni en momentos distintos de los comprendidos expresamente en ellas.',
    'Las disposiciones del Código Civil se aplican como supletorias en las materias regidas por otras leyes.'
   ],
   keys:[{kind:'term',text:'identidad de razón'},{kind:'trap',text:'leyes penales'},{kind:'trap',text:'leyes excepcionales'},{kind:'trap',text:'leyes de ámbito temporal'},{kind:'term',text:'supletoriedad'}],
   exam:'Para la analogía hacen falta dos elementos: ausencia de regulación del supuesto específico y semejanza con otro supuesto regulado con identidad de razón.',
   trap:'El artículo 4.2 no dice que esas leyes carezcan de eficacia; impide extenderlas analógicamente a supuestos o momentos distintos de los expresamente comprendidos.',
   note:'Analogía no equivale a interpretación extensiva. En test suelen cruzarse ambos conceptos.'
  },
  {
   id:'cc-art-5',label:'ARTÍCULO 5',title:'Cómputo civil de los plazos',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Salvo que se establezca otra cosa, en los plazos señalados por días a contar desde uno determinado, el día inicial queda excluido del cómputo y éste comienza al día siguiente.',
    'Si el plazo está fijado por meses o años, se computa de fecha a fecha. Si en el mes del vencimiento no existe día equivalente al inicial, el plazo expira el último día del mes.',
    'En el cómputo civil de los plazos no se excluyen los días inhábiles.'
   ],
   keys:[{kind:'trap',text:'dies a quo excluido'},{kind:'term',text:'de fecha a fecha'},{kind:'trap',text:'no se excluyen días inhábiles'}],
   exam:'La regla civil es especialmente preguntable porque difiere de otros regímenes de cómputo: los días inhábiles sí cuentan.',
   trap:'No traslades automáticamente al Código Civil las reglas administrativas de días hábiles.',
   note:'En días: se excluye el inicial. En meses o años: de fecha a fecha. Si no existe fecha equivalente: último día del mes.'
  },
  {
   id:'cc-art-6',label:'ARTÍCULO 6',title:'Ignorancia de la ley, renuncia, nulidad y fraude de ley',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'La ignorancia de las leyes no excusa de su cumplimiento. El error de derecho produce únicamente los efectos que las leyes determinen.',
    'La exclusión voluntaria de la ley aplicable y la renuncia a los derechos reconocidos en ella sólo son válidas cuando no contradigan el interés o el orden público ni perjudiquen a terceros.',
    'Los actos contrarios a normas imperativas o prohibitivas son nulos de pleno derecho, salvo que la propia norma establezca un efecto distinto para el caso de contravención.',
    'Existe fraude de ley cuando se utiliza el texto de una norma para perseguir un resultado prohibido por el ordenamiento jurídico o contrario a él. El fraude no impide aplicar debidamente la norma que se trató de eludir.'
   ],
   keys:[{kind:'trap',text:'ignorancia no excusa'},{kind:'trap',text:'renuncia: límites'},{kind:'term',text:'nulos de pleno derecho'},{kind:'term',text:'fraude de ley'}],
   exam:'En fraude de ley la consecuencia típica no es “validar” el resultado perseguido, sino aplicar la norma que se pretendía eludir.',
   trap:'La nulidad por infracción de norma imperativa o prohibitiva admite una salvedad: que la propia norma establezca un efecto distinto para la contravención.',
   note:'Error de derecho e ignorancia de la ley no son formulaciones equivalentes: el primero sólo produce los efectos que las leyes determinen; la segunda no excusa del cumplimiento.'
  },
  {
   id:'cc-art-7',label:'ARTÍCULO 7',title:'Buena fe y abuso del derecho',source:'Código Civil consolidado · BOE',sourceHref:BOE,
   paragraphs:[
    'Los derechos deben ejercitarse conforme a las exigencias de la buena fe.',
    'La ley no ampara el abuso del derecho ni su ejercicio antisocial. Existe abuso cuando un acto u omisión, por la intención de su autor, por su objeto o por las circunstancias en que se realiza, sobrepasa manifiestamente los límites normales del ejercicio de un derecho y causa daño a tercero.',
    'La consecuencia prevista es la correspondiente indemnización y la adopción de las medidas judiciales o administrativas que impidan la persistencia del abuso.'
   ],
   keys:[{kind:'term',text:'buena fe'},{kind:'trap',text:'la Ley no ampara el abuso'},{kind:'term',text:'acto u omisión'},{kind:'actor',text:'medidas judiciales o administrativas'}],
   exam:'La norma contempla tanto actos como omisiones y exige que se sobrepasen manifiestamente los límites normales del ejercicio del derecho con daño para tercero.',
   trap:'El artículo 7 no se limita a una indemnización: también prevé medidas judiciales o administrativas para impedir la persistencia del abuso.'
  }
 ],
 vocabulary:[
  {term:'Fuentes del Derecho',meaning:'Modos de producción o manifestación normativa reconocidos por el ordenamiento. En el art. 1.1: ley, costumbre y principios generales del derecho.',ref:'Art. 1'},
  {term:'Costumbre',meaning:'Regla que rige en defecto de ley aplicable, siempre que no sea contraria a la moral o al orden público y resulte probada.',ref:'Art. 1.3'},
  {term:'Jurisprudencia',meaning:'Doctrina reiterada del Tribunal Supremo que complementa el ordenamiento jurídico.',ref:'Art. 1.6'},
  {term:'Vacatio legis',meaning:'Periodo entre la publicación de una norma y su entrada en vigor.',ref:'Art. 2.1'},
  {term:'Derogación',meaning:'Pérdida de vigencia de una norma por otra posterior.',ref:'Art. 2.2'},
  {term:'Equidad',meaning:'Criterio que se pondera al aplicar las normas; sólo puede ser fundamento exclusivo de una resolución cuando la ley lo permita expresamente.',ref:'Art. 3.2'},
  {term:'Analogía',meaning:'Aplicación de una norma a un supuesto no previsto cuando existe otro semejante y se aprecia identidad de razón.',ref:'Art. 4.1'},
  {term:'Supletoriedad',meaning:'Aplicación del Código Civil para cubrir materias regidas por otras leyes cuando proceda.',ref:'Art. 4.3'},
  {term:'Fraude de ley',meaning:'Uso formal de una norma para conseguir un resultado prohibido o contrario al ordenamiento.',ref:'Art. 6.4'},
  {term:'Buena fe',meaning:'Estándar exigible en el ejercicio de los derechos.',ref:'Art. 7.1'},
  {term:'Abuso del derecho',meaning:'Ejercicio que sobrepasa manifiestamente los límites normales de un derecho con daño para tercero.',ref:'Art. 7.2'}
 ],
 comparison:{headers:['Concepto','Regla correcta','Trampa frecuente'],rows:[
  ['Costumbre','Sólo en defecto de ley; no contraria a moral/orden público; debe probarse','Presentarla como aplicable aunque exista ley'],
  ['Jurisprudencia','Complementa el ordenamiento mediante doctrina reiterada del Tribunal Supremo','Tratarla como fuente enumerada en el art. 1.1'],
  ['Entrada en vigor','20 días desde completa publicación, salvo disposición distinta','20 días siempre, sin excepción'],
  ['Analogía','Supuesto no regulado + semejanza + identidad de razón','Extender leyes penales, excepcionales o temporales'],
  ['Plazos civiles','Días: se excluye el inicial; inhábiles cuentan','Aplicar el régimen administrativo de días hábiles'],
  ['Fraude de ley','Se aplica la norma que se pretendió eludir','El fraude consolida el resultado buscado'],
  ['Abuso del derecho','Puede generar indemnización + medidas para impedir persistencia','Reducirlo únicamente a indemnización']
 ]},
 numbers:[
  {value:'20 días',meaning:'Entrada en vigor supletoria tras la completa publicación en el BOE'},
  {value:'3',meaning:'Fuentes enumeradas en el art. 1.1: ley, costumbre y principios generales'},
  {value:'día siguiente',meaning:'Inicio del cómputo cuando un plazo por días se cuenta desde un día determinado'},
  {value:'fecha a fecha',meaning:'Cómputo de plazos fijados por meses o años'},
  {value:'último día del mes',meaning:'Vencimiento si no existe día equivalente al inicial'}
 ],
 review:[
  'Art. 1: ley → costumbre → principios generales; la jurisprudencia complementa mediante doctrina reiterada del Tribunal Supremo.',
  'Costumbre: defecto de ley + no contraria a moral/orden público + probada.',
  'Tratados: publicación íntegra en BOE para su aplicación directa interna.',
  'Art. 2: 20 días salvo otra previsión; derogación por ley posterior; sin reviviscencia automática; retroactividad sólo si se dispone.',
  'Art. 3: interpretación literal/contextual/histórica/social/finalista; equidad exclusiva sólo con habilitación legal.',
  'Art. 4: analogía exige identidad de razón; no se extiende a leyes penales, excepcionales o temporales; Código Civil supletorio.',
  'Art. 5: día inicial fuera; meses/años de fecha a fecha; inhábiles cuentan.',
  'Art. 6: ignorancia no excusa; renuncia limitada; nulidad de pleno derecho con salvedad; fraude de ley no impide aplicar la norma eludida.',
  'Art. 7: buena fe; abuso o ejercicio antisocial; acto u omisión + exceso manifiesto + daño a tercero; indemnización y medidas impeditivas.'
 ],
 questions:[
  q('¿Cuáles son las fuentes del ordenamiento jurídico español enumeradas en el artículo 1.1 del Código Civil?',['La ley, la jurisprudencia y la costumbre.','La ley, la costumbre y los principios generales del derecho.','La ley, los reglamentos y la jurisprudencia.','La Constitución, la ley y la costumbre.'],1,'El artículo 1.1 enumera ley, costumbre y principios generales del derecho.','Art. 1.1'),
  q('La costumbre, conforme al Código Civil…',['Rige con preferencia a la ley especial.','Rige en defecto de ley aplicable, si no es contraria a la moral o al orden público y resulta probada.','Nunca necesita prueba.','Sólo puede utilizarse para interpretar declaraciones de voluntad.'],1,'La triple condición aparece en el artículo 1.3.','Art. 1.3'),
  q('¿Qué función atribuye el Código Civil a la jurisprudencia?',['Es una fuente primaria del artículo 1.1.','Deroga las leyes incompatibles.','Complementa el ordenamiento jurídico mediante doctrina reiterada del Tribunal Supremo.','Sustituye a los principios generales.'],2,'El artículo 1.6 utiliza expresamente el verbo “complementará”.','Art. 1.6'),
  q('Como regla general, las leyes entran en vigor…',['El mismo día de su publicación.','A los diez días.','A los veinte días de su completa publicación en el BOE, si no disponen otra cosa.','A los treinta días sin excepción.'],2,'La regla supletoria del artículo 2.1 son veinte días.','Art. 2.1'),
  q('La simple derogación de una ley…',['Hace revivir siempre la norma que aquella derogó.','No hace recobrar vigencia a las normas que aquella hubiera derogado.','Sólo produce efectos si lo declara el Tribunal Supremo.','Carece de efectos sobre la ley anterior.'],1,'El artículo 2.2 niega la reviviscencia automática.','Art. 2.2'),
  q('Las leyes tendrán efecto retroactivo…',['Siempre.','Nunca.','Cuando así lo dispusieren.','Sólo si son reglamentos.'],2,'Artículo 2.3: no tendrán efecto retroactivo si no dispusieren lo contrario.','Art. 2.3'),
  q('¿Cuál de los siguientes NO aparece como criterio de interpretación del artículo 3.1?',['Antecedentes históricos y legislativos.','Realidad social del tiempo de aplicación.','Espíritu y finalidad.','Conveniencia económica del órgano aplicador.'],3,'El artículo 3.1 no incluye la conveniencia económica del aplicador.','Art. 3.1'),
  q('Una resolución judicial puede descansar exclusivamente en la equidad…',['Siempre que el juez lo considere justo.','Sólo cuando la ley expresamente lo permita.','Nunca.','Sólo en materia penal.'],1,'Es la condición expresa del artículo 3.2.','Art. 3.2'),
  q('Para aplicar analógicamente una norma debe existir…',['Una norma penal semejante.','Un supuesto no contemplado y otro semejante con identidad de razón.','Una costumbre contraria al orden público.','Una sentencia aislada del Tribunal Supremo.'],1,'Es la estructura del artículo 4.1.','Art. 4.1'),
  q('¿Cuál de estas categorías NO puede extenderse a supuestos o momentos distintos de los expresamente comprendidos?',['Leyes dispositivas.','Leyes penales, excepcionales y de ámbito temporal.','Principios generales.','Normas supletorias.'],1,'La prohibición del artículo 4.2 alcanza a esos tres grupos.','Art. 4.2'),
  q('Las disposiciones del Código Civil tienen carácter supletorio…',['En las materias regidas por otras leyes.','Sólo en materia penal.','Únicamente frente a reglamentos.','Nunca.'],0,'Así lo dispone el artículo 4.3.','Art. 4.3'),
  q('En un plazo civil señalado por días a contar desde un día determinado…',['Se incluye siempre el día inicial.','Se excluye el día inicial y comienza el cómputo al día siguiente.','Se excluyen también todos los inhábiles.','Se computa siempre de fecha a fecha.'],1,'Regla del artículo 5.1 para plazos por días.','Art. 5.1'),
  q('En el cómputo civil de los plazos…',['Se excluyen sábados y domingos.','Se excluyen los días inhábiles.','No se excluyen los días inhábiles.','Sólo cuentan días laborables.'],2,'El artículo 5.2 es terminante: no se excluyen los días inhábiles.','Art. 5.2'),
  q('La ignorancia de las leyes…',['Excusa si es invencible.','No excusa de su cumplimiento.','Sólo excusa a extranjeros.','Produce siempre nulidad.'],1,'Regla expresa del artículo 6.1.','Art. 6.1'),
  q('Los actos contrarios a normas imperativas o prohibitivas son…',['Siempre anulables.','Nulos de pleno derecho, salvo que la norma establezca un efecto distinto.','Válidos si existe buena fe.','Ineficaces sólo si hay daño a tercero.'],1,'El artículo 6.3 establece nulidad de pleno derecho con esa salvedad.','Art. 6.3'),
  q('¿Qué efecto produce el fraude de ley respecto de la norma que se trató de eludir?',['Impide su aplicación.','La deroga.','No impide su debida aplicación.','La convierte en dispositiva.'],2,'El artículo 6.4 preserva la aplicación de la norma eludida.','Art. 6.4'),
  q('El abuso del derecho del artículo 7 puede dar lugar…',['Sólo a una sanción penal.','Únicamente a indemnización.','A indemnización y a medidas judiciales o administrativas que impidan su persistencia.','Sólo a nulidad del derecho.'],2,'El artículo 7.2 contempla ambas consecuencias.','Art. 7.2'),
  q('El artículo 7 exige que los derechos se ejerciten conforme a…',['La costumbre local.','La equidad exclusivamente.','Las exigencias de la buena fe.','La decisión de la Administración.'],2,'Es la regla del artículo 7.1.','Art. 7.1')
 ],
 next:'/app/temario/tema-7/7-2'
};

export const tema7Ordered:FxBlock[]=[block71];
export const tema7Content=Object.fromEntries(tema7Ordered.map(block=>[block.id,block])) as Record<string,FxBlock>;
export const tema7Blocks=tema7Ordered.map(block=>({id:block.id,title:block.title,meta:block.range,href:block.id==='7.1'?'/app/temario/tema-7':`/app/temario/tema-7/${block.id.replace('.','-')}`}));
export const tema7QuestionBlocks=tema7Ordered.map(block=>[block.id,block.title] as [string,string]);
