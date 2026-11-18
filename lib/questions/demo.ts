import type {TestQuestion} from './types';

export const demoQuestions: TestQuestion[] = [
  {
    id:'fx-t1-16-004-01',
    origin:'FORCEX',
    difficulty:'facil',
    statement:'Según el Pacto Internacional de Derechos Civiles y Políticos, ¿qué requisito debe concurrir para que un Estado Parte pueda adoptar medidas de suspensión conforme al artículo 4?',
    options:[
      {id:'A',text:'Que exista una situación excepcional que ponga en peligro la vida de la nación y haya sido proclamada oficialmente.'},
      {id:'B',text:'Que exista cualquier alteración grave del orden público, aunque no haya sido proclamada oficialmente.'},
      {id:'C',text:'Que el Consejo de Seguridad haya autorizado previamente la suspensión.'},
      {id:'D',text:'Que la medida sea aprobada por mayoría absoluta del Parlamento nacional.'},
    ],
    correctOption:'A',
    explanation:'El artículo 4 exige una situación excepcional que ponga en peligro la vida de la nación y cuya existencia haya sido proclamada oficialmente.',
    source:{tema:1,bloque:'1.6',norma:'PIDCP',articulo:'4',apartado:'1',sourceKind:'official_norm',sourceLabel:'PIDCP · art. 4.1'},
    trapType:'literalidad',
    quality:{normative:100,wording:98,distractors:93,uniqueness:96,explanation:98,total:97,flags:[]},
    reviewStatus:'auto_aprobada'
  },
  {
    id:'fx-t1-18-017-03',
    origin:'FORCEX',
    difficulty:'media',
    statement:'En relación con el Comité contra la Tortura, señale la opción correcta:',
    options:[
      {id:'A',text:'Está compuesto por 18 expertos elegidos por cinco años.'},
      {id:'B',text:'Está compuesto por 10 expertos que actúan a título personal y son elegidos por cuatro años.'},
      {id:'C',text:'Está compuesto por 25 expertos elegidos por cuatro años y no reelegibles.'},
      {id:'D',text:'Está compuesto por 10 representantes gubernamentales elegidos por tres años.'},
    ],
    correctOption:'B',
    explanation:'El artículo 17 de la Convención establece un Comité de 10 expertos que actúan a título personal; su mandato es de cuatro años.',
    source:{tema:1,bloque:'1.8',norma:'Convención contra la Tortura',articulo:'17',sourceKind:'official_norm',sourceLabel:'CAT · art. 17'},
    trapType:'comparacion',
    quality:{normative:100,wording:96,distractors:97,uniqueness:94,explanation:96,total:97,flags:[]},
    reviewStatus:'auto_aprobada'
  },
  {
    id:'fx-t1-111-036-07',
    origin:'FORCEX',
    difficulty:'dificil',
    statement:'Respecto de la elección de magistrados de la Corte Penal Internacional, ¿cuál de las siguientes combinaciones reproduce correctamente las exigencias del Estatuto de Roma?',
    options:[
      {id:'A',text:'18 magistrados; elección por mayoría absoluta; mandato de seis años; reelección libre.'},
      {id:'B',text:'18 magistrados; elección por dos tercios de los Estados Partes presentes y votantes; mandato ordinario de nueve años; como regla, no reelegibles.'},
      {id:'C',text:'15 magistrados; elección por dos tercios; mandato de nueve años; una reelección.'},
      {id:'D',text:'18 magistrados; elección por tres quintos; mandato de nueve años; reelección inmediata una vez.'},
    ],
    correctOption:'B',
    explanation:'El artículo 36 establece 18 magistrados, elección con la mayoría exigida en el precepto y mandato ordinario de nueve años, con la regla general de no reelección.',
    source:{tema:1,bloque:'1.11',norma:'Estatuto de Roma',articulo:'36',sourceKind:'official_norm',sourceLabel:'Estatuto de Roma · art. 36'},
    trapType:'mayoria',
    quality:{normative:100,wording:95,distractors:98,uniqueness:97,explanation:95,total:97,flags:[]},
    reviewStatus:'auto_aprobada'
  },
  {
    id:'off-t1-2023-demo',
    origin:'OFICIAL',
    difficulty:'media',
    statement:'Ejemplo de registro reservado para una pregunta oficial una vez cargado el examen y verificada la plantilla de respuestas.',
    options:[
      {id:'A',text:'Opción A'},
      {id:'B',text:'Opción B'},
      {id:'C',text:'Opción C'},
      {id:'D',text:'Opción D'},
    ],
    correctOption:'A',
    explanation:'La pregunta oficial se conservará literal y se enlazará a su fuente documental.',
    source:{tema:1,bloque:'1.x',norma:'Examen oficial',articulo:'—',sourceKind:'official_exam',sourceLabel:'Pendiente de carga documental'},
    official:{year:2023,model:'1A',questionNumber:0,answerKeyVerified:false},
    trapType:'literalidad',
    quality:{normative:0,wording:0,distractors:0,uniqueness:0,explanation:0,total:0,flags:['format_error']},
    reviewStatus:'revision_manual'
  }
];
