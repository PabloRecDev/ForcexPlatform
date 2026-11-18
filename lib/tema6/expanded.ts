import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';
import {tema6Ordered as baseOrdered} from './content';

const q=(question:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q:question,a:options[correctIndex],options,correctIndex,explanation,ref});

type Extra={
 history?:string[]; scope?:string[]; structure?:string[]; functions?:string[];
 vocabulary?:Array<{term:string;meaning:string;ref?:string}>;
 numbers?:Array<{value:string;meaning:string}>;
 review?:string[]; questions?:FxQuestion[];
};

const EXTRAS:Record<string,Extra>={
 '6.1':{
  history:[
   'El antecedente inmediato fue la Sociedad de Naciones, nacida tras la Primera Guerra Mundial. La Carta de las Naciones Unidas culminó la Conferencia de San Francisco de 1945: participaron 50 países y Polonia firmó posteriormente, por lo que se consideran 51 miembros fundadores.',
   'España ingresó en las Naciones Unidas el 14 de diciembre de 1955. La denominación «Naciones Unidas» había sido utilizada durante la Segunda Guerra Mundial y fue impulsada por Franklin D. Roosevelt.'
  ],
  scope:[
   'Además de la sede principal de Nueva York, la ONU mantiene grandes oficinas en Ginebra, Viena y Nairobi. Su actuación se apoya también en cinco comisiones económicas regionales: África; Europa; América Latina y el Caribe; Asia y el Pacífico; y Asia Occidental.',
   'Los seis idiomas oficiales de las Naciones Unidas son árabe, chino, español, francés, inglés y ruso. La admisión de nuevos miembros corresponde a la Asamblea General a recomendación del Consejo de Seguridad.'
  ],
  structure:[
   'Asamblea General: participan los 193 Estados miembros, cada uno con un voto. Las cuestiones importantes —entre ellas paz y seguridad, admisión de miembros y cuestiones presupuestarias— requieren mayoría de dos tercios de los miembros presentes y votantes; las demás se deciden, como regla general, por mayoría simple.',
   'Consejo de Seguridad: 15 miembros, cinco permanentes y diez no permanentes elegidos por dos años. Su presidencia rota mensualmente. Tiene la responsabilidad primordial del mantenimiento de la paz y la seguridad internacionales.',
   'Consejo Económico y Social (ECOSOC): 54 miembros elegidos por la Asamblea General para mandatos de tres años; coordina la labor económica, social y de desarrollo del sistema de Naciones Unidas.',
   'Consejo de Administración Fiduciaria: fue creado para supervisar territorios en fideicomiso y suspendió sus operaciones en 1994, una vez alcanzada la libre determinación del último territorio bajo su supervisión.',
   'Corte Internacional de Justicia: órgano judicial principal de la ONU, con sede en La Haya. Resuelve controversias entre Estados y emite opiniones consultivas cuando están legitimados para solicitarlas órganos y organismos del sistema.',
   'Secretaría: dirigida por el Secretario General, que es el más alto funcionario administrativo. El Secretario General es nombrado por la Asamblea General a recomendación del Consejo de Seguridad por un mandato de cinco años.'
  ],
  functions:[
   'El sistema de Naciones Unidas incluye organismos especializados y entidades vinculadas. Para examen interesa distinguir la ONU de organismos especializados como FAO, OMS y FMI, y de fondos o programas como UNICEF o ACNUR.',
   'Los Objetivos de Desarrollo Sostenible forman parte de la Agenda 2030: son 17 objetivos interrelacionados. No constituyen órganos de la ONU ni sustituyen a los propósitos de la Carta.'
  ],
  vocabulary:[
   {term:'Miembro fundador',meaning:'Estado que participó en el proceso constituyente de 1945; se consideran 51 miembros fundadores.',ref:'Historia'},
   {term:'Veto',meaning:'Efecto del voto negativo de un miembro permanente del Consejo de Seguridad en las decisiones sustantivas.',ref:'Estructura'},
   {term:'Opinión consultiva',meaning:'Pronunciamiento jurídico de la CIJ solicitado por órganos u organismos autorizados; se diferencia de una sentencia contenciosa entre Estados.',ref:'Estructura'}
  ],
  numbers:[
   {value:'51',meaning:'Miembros fundadores'},
   {value:'14-12-1955',meaning:'Ingreso de España en la ONU'},
   {value:'6',meaning:'Idiomas oficiales'},
   {value:'2/3',meaning:'Mayoría en la Asamblea General para cuestiones importantes'},
   {value:'1994',meaning:'Suspensión de operaciones del Consejo de Administración Fiduciaria'}
  ],
  review:[
   'Asamblea General: 193 Estados, un voto por Estado; dos tercios para cuestiones importantes.',
   'Consejo de Seguridad: 15 = 5 permanentes + 10 no permanentes; presidencia mensual.',
   'ECOSOC: 54 miembros por tres años; Consejo de Administración Fiduciaria: operaciones suspendidas desde 1994.',
   'Seis idiomas oficiales: árabe, chino, español, francés, inglés y ruso.'
  ],
  questions:[
   q('¿Cuántos Estados se consideran miembros fundadores de la ONU?',['50.','51.','54.','55.'],1,'Participaron 50 países en San Francisco y Polonia firmó después; se consideran 51 fundadores.','Historia'),
   q('¿Quién decide la admisión de un nuevo miembro de la ONU?',['El Consejo de Seguridad por sí solo.','La Asamblea General a recomendación del Consejo de Seguridad.','El Secretario General.','La Corte Internacional de Justicia.'],1,'La decisión corresponde a la Asamblea General previa recomendación del Consejo de Seguridad.','Ámbito'),
   q('¿Qué mayoría exige la Asamblea General para cuestiones importantes?',['Mayoría simple.','Tres quintos.','Dos tercios.','Unanimidad.'],2,'Las cuestiones importantes requieren mayoría de dos tercios de los miembros presentes y votantes.','Estructura'),
   q('¿Qué órgano principal suspendió sus operaciones en 1994?',['ECOSOC.','Consejo de Administración Fiduciaria.','Consejo de Seguridad.','Secretaría.'],1,'El Consejo de Administración Fiduciaria suspendió sus operaciones en 1994.','Estructura')
  ]
 },
 '6.2':{
  history:[
   'El Consejo de Europa nació con el Estatuto de Londres, firmado el 5 de mayo de 1949 por diez Estados fundadores. El Convenio Europeo de Derechos Humanos fue abierto a la firma en Roma el 4 de noviembre de 1950 y entró en vigor el 3 de septiembre de 1953.',
   'España ingresó en el Consejo de Europa el 24 de noviembre de 1977, como 19.º miembro. Rusia dejó de ser miembro en 2022; la organización cuenta actualmente con 46 Estados miembros.'
  ],
  scope:[
   'Sus dos idiomas oficiales son inglés y francés. Su sede está en Estrasburgo. No forma parte de la Unión Europea y su ámbito de actuación es paneuropeo.',
   'La finalidad estatutaria es lograr una unión más estrecha entre sus miembros para salvaguardar y promover los ideales y principios comunes, con especial atención a derechos humanos, democracia y Estado de Derecho.'
  ],
  structure:[
   'Comité de Ministros: órgano decisorio intergubernamental integrado por los ministros de Asuntos Exteriores o sus representantes permanentes. La presidencia rota cada seis meses; en la práctica cotidiana actúan los Delegados de los Ministros.',
   'Asamblea Parlamentaria (APCE): órgano deliberante formado por delegaciones de los parlamentos nacionales. Cuenta con 306 representantes y otros tantos suplentes. Elige, entre otros, al Secretario General y a los jueces del TEDH.',
   'Secretario General: responsable de la dirección estratégica y de la gestión de la organización. El actual Secretario General es Alain Berset, elegido en 2024 para un mandato de cinco años.',
   'Tribunal Europeo de Derechos Humanos: un juez por cada Alta Parte Contratante; mandato de nueve años no renovable. Actúa mediante juez único, comités de tres jueces, salas de siete y Gran Sala de diecisiete.',
   'Congreso de Poderes Locales y Regionales: representa a las autoridades territoriales y se articula en Cámara de Poderes Locales y Cámara de Regiones. Evalúa la democracia local y regional y la aplicación de la Carta Europea de Autonomía Local.',
   'Comisario de Derechos Humanos: institución no judicial e independiente, elegida por la Asamblea Parlamentaria para un mandato único de seis años.'
  ],
  functions:[
   'El TEDH conoce de demandas una vez agotadas las vías internas y, con carácter general, dentro del plazo de cuatro meses desde la resolución interna definitiva.',
   'No confundas los tres «Consejos»: Consejo de Europa = organización internacional; Consejo Europeo = institución de la UE que fija orientaciones políticas; Consejo de la Unión Europea = institución legislativa en la que se reúnen ministros nacionales.'
  ],
  vocabulary:[
   {term:'APCE',meaning:'Asamblea Parlamentaria del Consejo de Europa.',ref:'Estructura'},
   {term:'Alta Parte Contratante',meaning:'Estado vinculado por el Convenio Europeo de Derechos Humanos.',ref:'Estructura'},
   {term:'Gran Sala',meaning:'Formación de 17 jueces del TEDH.',ref:'Estructura'}
  ],
  numbers:[
   {value:'10',meaning:'Estados fundadores del Consejo de Europa'},
   {value:'24-11-1977',meaning:'Ingreso de España'},
   {value:'306 + 306',meaning:'Representantes y suplentes de la APCE'},
   {value:'9 años',meaning:'Mandato de los jueces del TEDH, no renovable'},
   {value:'4 meses',meaning:'Plazo general para acudir al TEDH tras la resolución interna definitiva'},
   {value:'1 / 3 / 7 / 17',meaning:'Juez único / comité / sala / Gran Sala'},
   {value:'6 años',meaning:'Mandato no renovable del Comisario de Derechos Humanos'}
  ],
  review:[
   'Consejo de Europa: 46 Estados; sede Estrasburgo; idiomas oficiales inglés y francés.',
   'España ingresó el 24 de noviembre de 1977 como 19.º miembro.',
   'TEDH: 46 jueces; mandato de nueve años no renovable; plazo general de demanda de cuatro meses.',
   'Comité de Ministros decide; APCE delibera y elige cargos; Congreso representa a poderes locales y regionales.'
  ],
  questions:[
   q('¿Cuándo ingresó España en el Consejo de Europa?',['1975.','24 de noviembre de 1977.','1 de enero de 1986.','1992.'],1,'España ingresó el 24 de noviembre de 1977.','Historia'),
   q('¿Cuánto dura el mandato de un juez del TEDH?',['Cinco años renovables.','Seis años no renovables.','Nueve años no renovables.','Nueve años renovables una vez.'],2,'Los jueces del TEDH son elegidos por nueve años y no son reelegibles.','Estructura'),
   q('¿Cuántos jueces componen la Gran Sala del TEDH?',['7.','9.','15.','17.'],3,'La Gran Sala está integrada por 17 jueces.','Estructura'),
   q('¿Cuál es el plazo general para presentar una demanda ante el TEDH tras la resolución interna definitiva?',['Un mes.','Tres meses.','Cuatro meses.','Seis meses.'],2,'Tras el Protocolo 15, el plazo general es de cuatro meses.','Funciones')
  ]
 },
 '6.3':{
  history:[
   'La integración europea se articula sobre una secuencia de tratados: CECA (París, 1951), Tratados de Roma (CEE y Euratom, 1957), Acta Única Europea (1986), Maastricht (1992; en vigor en 1993), Ámsterdam, Niza y Lisboa (en vigor desde 2009).',
   'España se incorporó a las Comunidades Europeas el 1 de enero de 1986. El Reino Unido dejó de ser Estado miembro en 2020. La Unión mantiene actualmente 27 Estados miembros.'
  ],
  scope:[
   'La UE tiene 24 lenguas oficiales. Desde el 1 de enero de 2026, tras la adopción del euro por Bulgaria, la zona del euro está integrada por 21 de los 27 Estados miembros.',
   'El espacio Schengen no coincide exactamente con la UE: integra 29 países. Irlanda no participa en la supresión general de controles interiores y Chipre aún no forma parte plenamente del espacio sin controles fronterizos interiores.'
  ],
  structure:[
   'Parlamento Europeo: 720 diputados en la legislatura 2024-2029. Ejerce funciones legislativas, presupuestarias y de control político junto con las demás instituciones; el mandato parlamentario es de cinco años.',
   'Consejo Europeo: reúne a los jefes de Estado o de Gobierno, su Presidente y la Presidenta o Presidente de la Comisión. Fija las orientaciones y prioridades políticas generales y no ejerce función legislativa ordinaria. Su Presidente tiene mandato de dos años y medio, renovable una vez.',
   'Consejo de la Unión Europea: reúne a ministros nacionales por materias. La presidencia, salvo Asuntos Exteriores, rota entre los Estados cada seis meses. La mayoría cualificada ordinaria exige el 55 % de los Estados —al menos 15 de 27— que representen al menos el 65 % de la población; una minoría de bloqueo requiere al menos cuatro Estados.',
   'Comisión Europea: colegio de 27 comisarios, uno por Estado miembro. Promueve el interés general, posee con carácter general la iniciativa legislativa, ejecuta políticas y presupuesto y vela por la aplicación del Derecho de la Unión.',
   'Tribunal de Justicia de la Unión Europea: comprende el Tribunal de Justicia y el Tribunal General. El Tribunal de Justicia cuenta con un juez por Estado miembro; el Tribunal General, con dos jueces por Estado. Su sede está en Luxemburgo.',
   'Banco Central Europeo: con sede en Fráncfort, dirige la política monetaria del euro y tiene como objetivo primordial mantener la estabilidad de precios. Sus órganos decisorios fundamentales son el Consejo de Gobierno, el Comité Ejecutivo y el Consejo General.',
   'Tribunal de Cuentas Europeo: un miembro por Estado miembro, nombrado por seis años renovables. Fiscaliza los ingresos y gastos de la Unión y actúa como auditor externo independiente.',
   'Entre otros órganos y entidades de relevancia estructural figuran el Servicio Europeo de Acción Exterior, el Comité Económico y Social Europeo, el Comité Europeo de las Regiones, el Banco Europeo de Inversiones y el Defensor del Pueblo Europeo.',
   'Fiscalía Europea (EPPO): órgano independiente de la UE con sede en Luxemburgo, operativo desde 2021, competente para investigar y ejercer la acción penal respecto de delitos que perjudiquen los intereses financieros de la Unión en los Estados participantes.'
  ],
  functions:[
   'La adhesión exige, entre otros requisitos, los criterios de Copenhague: instituciones estables que garanticen democracia, Estado de Derecho, derechos humanos y minorías; economía de mercado funcional; y capacidad para asumir el acervo y las obligaciones de la membresía.',
   'Los objetivos de la Unión incluyen paz, bienestar, mercado interior, espacio de libertad, seguridad y justicia, desarrollo sostenible, cohesión y una unión económica y monetaria. Sus valores fundacionales incluyen dignidad humana, libertad, democracia, igualdad, Estado de Derecho y derechos humanos.'
  ],
  vocabulary:[
   {term:'Acervo de la Unión',meaning:'Conjunto de derechos, obligaciones, normas y políticas que un Estado candidato debe asumir.',ref:'Funciones'},
   {term:'Mayoría cualificada',meaning:'Regla ordinaria de votación del Consejo basada en doble mayoría de Estados y población.',ref:'Estructura'},
   {term:'EPPO',meaning:'Fiscalía Europea; órgano independiente para delitos contra los intereses financieros de la Unión.',ref:'Estructura'}
  ],
  numbers:[
   {value:'24',meaning:'Lenguas oficiales de la UE'},
   {value:'21',meaning:'Estados de la zona euro desde 1-1-2026'},
   {value:'29',meaning:'Países del espacio Schengen'},
   {value:'720',meaning:'Eurodiputados en la legislatura 2024-2029'},
   {value:'2,5 años × 2',meaning:'Mandato del Presidente del Consejo Europeo, renovable una vez'},
   {value:'55 % + 65 %',meaning:'Doble mayoría cualificada ordinaria en el Consejo'},
   {value:'4',meaning:'Mínimo de Estados para una minoría de bloqueo'}
  ],
  review:[
   'UE: 27 Estados, 24 lenguas oficiales y 21 Estados en la zona euro desde 2026.',
   'Consejo Europeo orienta; Consejo de la UE legisla con el Parlamento; Comisión propone y ejecuta.',
   'Mayoría cualificada ordinaria del Consejo: 55 % de Estados y 65 % de población; bloqueo: al menos cuatro Estados.',
   'Criterios de Copenhague = democracia/Estado de Derecho, economía de mercado y capacidad para asumir el acervo.'
  ],
  questions:[
   q('¿Cuántos Estados de la UE utilizan el euro desde el 1 de enero de 2026?',['19.','20.','21.','27.'],2,'Bulgaria adoptó el euro el 1 de enero de 2026 y pasó a ser el 21.º miembro de la zona euro.','Ámbito'),
   q('¿Cuál es la regla ordinaria de mayoría cualificada en el Consejo de la UE?',['50 % de Estados y 50 % de población.','55 % de Estados y 65 % de población.','Dos tercios de Estados sin criterio poblacional.','Unanimidad.'],1,'La doble mayoría ordinaria es 55 % de Estados —al menos 15— y 65 % de población.','Estructura'),
   q('¿Cuántos Estados se requieren como mínimo para formar una minoría de bloqueo en el Consejo?',['2.','3.','4.','5.'],2,'La minoría de bloqueo debe comprender al menos cuatro Estados.','Estructura'),
   q('¿Qué órgano de la UE investiga y ejerce la acción penal en delitos que perjudican sus intereses financieros, dentro de su competencia?',['Eurojust.','Europol.','Fiscalía Europea.','Tribunal de Cuentas.'],2,'La Fiscalía Europea (EPPO) ejerce esa competencia en los Estados participantes.','Funciones')
  ]
 },
 '6.4':{
  history:[
   'El Tratado del Atlántico Norte fue firmado en Washington el 4 de abril de 1949 por doce Estados fundadores. España ingresó en la OTAN en 1982. Suecia se incorporó en 2024, elevando a 32 el número de aliados.',
   'El artículo 5, fundamento de la defensa colectiva, solo ha sido invocado una vez: tras los atentados del 11 de septiembre de 2001 contra Estados Unidos.'
  ],
  scope:[
   'La sede política de la OTAN está en Bruselas. La Alianza vincula a Europa y Norteamérica y desarrolla cooperación política y militar, además de asociaciones con Estados no miembros.',
   'El Concepto Estratégico de 2022 identifica tres tareas esenciales: disuasión y defensa; prevención y gestión de crisis; y seguridad cooperativa.'
  ],
  structure:[
   'Consejo del Atlántico Norte (CAN): principal órgano político y máximo foro de decisión. Puede reunirse a nivel de embajadores, ministros o jefes de Estado y de Gobierno. Las decisiones se adoptan por consenso, no mediante votación por mayoría.',
   'Secretario General: principal autoridad civil internacional de la Alianza, preside el Consejo del Atlántico Norte y otros comités principales, facilita el consenso y actúa como portavoz. El actual Secretario General es Mark Rutte.',
   'Grupo de Planificación Nuclear: foro superior de consulta sobre política nuclear. Participan los aliados salvo Francia.',
   'Comité Militar: máxima autoridad militar de la OTAN y principal asesor militar del Consejo y del Grupo de Planificación Nuclear. Está integrado por los jefes de Defensa; Islandia, al carecer de fuerzas armadas permanentes, está representada de forma civil.',
   'La estructura de mando militar se articula en dos mandos estratégicos: Mando Aliado de Operaciones (ACO), cuyo comandante supremo es SACEUR y cuyo cuartel general SHAPE está en Mons; y Mando Aliado de Transformación (ACT), con sede en Norfolk, Virginia.',
   'La Asamblea Parlamentaria de la OTAN es un foro interparlamentario asociado, pero jurídicamente independiente: no forma parte de la estructura de la Organización del Tratado del Atlántico Norte.'
  ],
  functions:[
   'El artículo 4 permite consultas cuando un aliado considere amenazada su integridad territorial, independencia política o seguridad. El artículo 5 regula la defensa colectiva: ataque armado contra uno o varios aliados se considera ataque contra todos.',
   'La OTAN combina medios políticos y militares y, cuando la vía diplomática resulta insuficiente, puede desarrollar operaciones y misiones de gestión de crisis conforme a las decisiones de los aliados y al Derecho internacional.'
  ],
  vocabulary:[
   {term:'CAN / NAC',meaning:'Consejo del Atlántico Norte, principal órgano político de decisión.',ref:'Estructura'},
   {term:'SACEUR',meaning:'Comandante Supremo Aliado en Europa; dirige el Mando Aliado de Operaciones.',ref:'Estructura'},
   {term:'SHAPE',meaning:'Cuartel General Supremo de las Potencias Aliadas en Europa, situado en Mons.',ref:'Estructura'},
   {term:'ACT',meaning:'Mando Aliado de Transformación, con sede en Norfolk.',ref:'Estructura'}
  ],
  numbers:[
   {value:'12',meaning:'Estados fundadores'},
   {value:'1982',meaning:'Ingreso de España'},
   {value:'2024',meaning:'Ingreso de Suecia como 32.º aliado'},
   {value:'Art. 4',meaning:'Consultas'},
   {value:'Art. 5',meaning:'Defensa colectiva'},
   {value:'3',meaning:'Tareas esenciales del Concepto Estratégico 2022'}
  ],
  review:[
   'OTAN: 32 aliados; España desde 1982; sede política en Bruselas.',
   'CAN = principal órgano político; decisiones por consenso.',
   'Art. 4 = consultas; art. 5 = defensa colectiva; este último solo se ha invocado una vez.',
   'ACO ejecuta operaciones; ACT impulsa transformación, doctrina, formación e interoperabilidad.'
  ],
  questions:[
   q('¿Cuántos Estados fundaron la OTAN en 1949?',['10.','12.','15.','16.'],1,'Doce Estados firmaron inicialmente el Tratado de Washington.','Historia'),
   q('¿En qué año ingresó España en la OTAN?',['1977.','1982.','1986.','1992.'],1,'España se incorporó a la Alianza en 1982.','Historia'),
   q('¿Cómo adopta sus decisiones el Consejo del Atlántico Norte?',['Por mayoría simple.','Por mayoría cualificada.','Por consenso.','Por unanimidad formal mediante voto nominal obligatorio.'],2,'La regla política es el consenso, sin votación por mayoría.','Estructura'),
   q('¿Qué mando estratégico de la OTAN tiene su sede en Norfolk?',['ACO.','ACT.','SHAPE.','CAN.'],1,'El Mando Aliado de Transformación (ACT) tiene su sede en Norfolk, Virginia.','Estructura')
  ]
 },
 '6.5':{
  history:[
   'El primer Congreso Internacional de Policía Criminal se celebró en Mónaco en 1914. En Viena, en 1923, se creó la Comisión Internacional de Policía Criminal; en 1956 se adoptó una nueva Constitución y se consolidó la denominación OIPC-INTERPOL.',
   'España se incorporó a INTERPOL en 1951. Palaos se convirtió en 2023 en el 196.º país miembro.'
  ],
  scope:[
   'INTERPOL opera con alcance mundial mediante la Secretaría General y una Oficina Central Nacional en cada país miembro. La OCN conecta a los servicios nacionales con la red global y con las demás OCN.',
   'El artículo 3 de la Constitución prohíbe rigurosamente a la Organización toda actividad o intervención en cuestiones de carácter político, militar, religioso o racial.'
  ],
  structure:[
   'Asamblea General: órgano supremo; se reúne ordinariamente una vez al año. Cada país dispone de un voto. Las decisiones son normalmente por mayoría simple, salvo cuando la Constitución exige dos tercios.',
   'Comité Ejecutivo: 13 miembros —Presidente, tres Vicepresidentes y nueve vocales/delegados— procedentes de países diferentes y con distribución geográfica equilibrada. Supervisa la ejecución de las decisiones de la Asamblea General y el trabajo de la Secretaría General.',
   'El Presidente del Comité Ejecutivo es elegido por cuatro años; los Vicepresidentes y vocales, por tres años, sin reelección inmediata para el mismo cargo.',
   'Secretaría General: servicio permanente con sede central en Lyon. El Secretario General es el máximo funcionario internacional y dirige la actividad cotidiana. Desde noviembre de 2024 el Secretario General es Valdecy Urquiza.',
   'Oficinas Centrales Nacionales: cada país designa una OCN para enlazar servicios nacionales, otras OCN y Secretaría General. Utilizan la red segura de comunicaciones policiales I-24/7.',
   'Comisión de Control de los Ficheros (CCF): órgano independiente que controla el tratamiento de datos. Se articula en Cámara de Supervisión y Asesoramiento y Cámara de Solicitudes.',
   'Centro de Mando y Coordinación: funciona de forma permanente y coordina apoyo urgente. INTERPOL puede desplegar equipos de respuesta ante incidentes y equipos de apoyo para grandes acontecimientos.'
  ],
  functions:[
   'INTERPOL administra bases de datos policiales y servicios sobre personas buscadas, documentos de viaje, vehículos, huellas, ADN, armas, obras de arte y otras categorías, además de prestar apoyo analítico, forense y operativo.',
   'Las notificaciones se diferencian por finalidad: roja —localización y detención provisional con vistas a extradición o acción similar, sin ser por sí misma una orden internacional de detención—; amarilla —personas desaparecidas—; azul —información adicional sobre una persona—; verde —advertencia sobre actividades delictivas—; negra —cadáveres sin identificar—; naranja —peligro grave e inminente—; morada —modus operandi, objetos y métodos de ocultación—; y especiales INTERPOL-Consejo de Seguridad de la ONU —sanciones—.'
  ],
  vocabulary:[
   {term:'I-24/7',meaning:'Red mundial segura de comunicación policial de INTERPOL.',ref:'Estructura'},
   {term:'CCF',meaning:'Comisión de Control de los Ficheros de INTERPOL.',ref:'Estructura'},
   {term:'Notificación roja',meaning:'Solicitud internacional de localización y detención provisional; no equivale por sí sola a una orden internacional de detención.',ref:'Funciones'},
   {term:'OCN / NCB',meaning:'Oficina Central Nacional, punto de enlace de cada país con INTERPOL.',ref:'Estructura'}
  ],
  numbers:[
   {value:'1914',meaning:'Primer Congreso Internacional de Policía Criminal'},
   {value:'1923',meaning:'Creación de la Comisión Internacional de Policía Criminal'},
   {value:'1951',meaning:'Ingreso de España'},
   {value:'13 = 1 + 3 + 9',meaning:'Comité Ejecutivo'},
   {value:'4 años',meaning:'Mandato del Presidente del Comité Ejecutivo'},
   {value:'3 años',meaning:'Mandato de Vicepresidentes y vocales'}
  ],
  review:[
   'INTERPOL: 196 países; Secretaría General en Lyon; una OCN por país.',
   'Artículo 3: prohibición de actividades de carácter político, militar, religioso o racial.',
   'Comité Ejecutivo: 13 = Presidente + 3 Vicepresidentes + 9 vocales.',
   'Notificación roja ≠ orden internacional de detención; memoriza la función de cada color.'
  ],
  questions:[
   q('¿Cuántos miembros tiene el Comité Ejecutivo de INTERPOL?',['11.','13.','15.','17.'],1,'Está formado por Presidente, tres Vicepresidentes y nueve vocales: 13 en total.','Estructura'),
   q('¿Qué sistema conecta a las OCN con la red mundial de INTERPOL?',['SIS II.','I-24/7.','EUROSUR.','SIENA.'],1,'I-24/7 es la red segura de comunicaciones policiales de INTERPOL.','Estructura'),
   q('¿Qué color de notificación se utiliza para personas desaparecidas?',['Negra.','Amarilla.','Verde.','Morada.'],1,'La notificación amarilla se utiliza para localizar personas desaparecidas o ayudar a identificar a personas incapaces de identificarse.','Funciones'),
   q('Una notificación roja de INTERPOL es...',['Una sentencia internacional.','Una orden de detención universal emitida por INTERPOL.','Una solicitud internacional de localización y detención provisional sujeta al Derecho nacional.','Una alerta sobre objetos peligrosos.'],2,'INTERPOL no emite una orden internacional de detención con fuerza automática; la notificación roja se ejecuta conforme al Derecho de cada país.','Funciones')
  ]
 },
 '6.6':{
  history:[
   'Europol evolucionó desde la cooperación iniciada en los años noventa y la antigua Oficina Europea de Policía. Desde 2010 funciona como agencia de la UE y desde 2017 opera bajo el Reglamento (UE) 2016/794 como Agencia de la Unión Europea para la Cooperación Policial.'
  ],
  scope:[
   'Su sede está en La Haya y funciona como centro europeo de información y análisis criminal, con capacidad operativa continua. Apoya especialmente la lucha contra delincuencia grave y organizada, terrorismo y ciberdelincuencia con dimensión transfronteriza.',
   'El objetivo legal exige, entre otros supuestos, delincuencia grave que afecte a dos o más Estados miembros, terrorismo o formas de delincuencia que afecten a un interés común protegido por una política de la Unión.'
  ],
  structure:[
   'Unidad Nacional Europol: cada Estado miembro crea o designa una; actúa como enlace principal con las autoridades competentes. Cada unidad designa al menos un funcionario de enlace ante Europol.',
   'Consejo de Administración: un representante de cada Estado miembro y uno de la Comisión, con suplentes. Sus miembros tienen mandato de cuatro años prorrogable. Adopta por mayoría de dos tercios determinadas decisiones de programación y presupuesto.',
   'El Consejo de Administración elige Presidente y Vicepresidente por mayoría de dos tercios para un periodo vinculado al programa de dieciocho meses del trío de Presidencias del Consejo. Se reúne al menos dos veces al año.',
   'Director Ejecutivo: representante legal y responsable de la gestión cotidiana. Es nombrado por el Consejo por cuatro años y puede obtener una única prórroga de hasta cuatro años.',
   'Protección de datos: Europol dispone de responsable de protección de datos y está sometida a la supervisión del Supervisor Europeo de Protección de Datos en los ámbitos previstos por su régimen jurídico.',
   'Desde el 2 de mayo de 2026, mientras concluye el procedimiento de selección del nuevo titular, Jürgen Ebner ejerce como Director Ejecutivo en funciones.'
  ],
  functions:[
   'Europol puede recoger, almacenar, tratar, analizar e intercambiar información; elaborar análisis estratégicos y operativos; apoyar investigaciones; facilitar coordinación y prestar apoyo técnico o forense.',
   'Europol no aplica por sí misma medidas coercitivas ni sustituye a las autoridades nacionales. Su personal puede apoyar operaciones e investigaciones a petición de las autoridades competentes, pero las medidas coercitivas corresponden a estas.'
  ],
  vocabulary:[
   {term:'Unidad Nacional Europol',meaning:'Punto nacional principal de enlace entre Europol y las autoridades competentes.',ref:'Estructura'},
   {term:'Funcionario de enlace',meaning:'Personal designado por la unidad nacional para facilitar intercambio de información con Europol.',ref:'Estructura'},
   {term:'Medida coercitiva',meaning:'Actuación de fuerza o compulsión reservada a las autoridades nacionales competentes; Europol carece de potestad general autónoma para ejecutarla.',ref:'Funciones'}
  ],
  numbers:[
   {value:'2010',meaning:'Europol pasa a ser agencia de la UE'},
   {value:'2017',meaning:'Aplicación del marco de la Agencia bajo el Reglamento 2016/794'},
   {value:'4 + 4 años',meaning:'Mandato del Director Ejecutivo y posible única prórroga'},
   {value:'2',meaning:'Reuniones ordinarias mínimas anuales del Consejo de Administración'},
   {value:'2/3',meaning:'Mayoría reforzada en decisiones clave del Consejo de Administración'}
  ],
  review:[
   'Europol = cooperación policial; sede La Haya; Reglamento (UE) 2016/794.',
   'Una Unidad Nacional por Estado y al menos un funcionario de enlace ante Europol.',
   'Consejo de Administración: Estados + Comisión; Director Ejecutivo: cuatro años, prorrogable una vez hasta cuatro años.',
   'Europol apoya, analiza y coordina; no ejecuta autónomamente medidas coercitivas.'
  ],
  questions:[
   q('¿Qué unidad constituye el enlace principal entre Europol y las autoridades competentes de cada Estado?',['La Oficina Central Nacional de INTERPOL.','La Unidad Nacional Europol.','El Colegio de Eurojust.','La Unidad Nacional CEPOL.'],1,'Cada Estado crea o designa una Unidad Nacional Europol.','Estructura'),
   q('¿Cuál es la duración ordinaria del mandato del Director Ejecutivo de Europol?',['3 años.','4 años.','5 años.','6 años.'],1,'El Director Ejecutivo es nombrado por cuatro años y puede ser prorrogado una vez hasta cuatro años.','Estructura'),
   q('¿Puede Europol ejecutar por sí misma medidas coercitivas?',['Sí, en cualquier Estado miembro.','Sí, solo en delitos de terrorismo.','No.','Solo con autorización de INTERPOL.'],2,'El personal de Europol presta apoyo, pero la coerción corresponde a las autoridades nacionales competentes.','Funciones'),
   q('¿Qué mayoría utiliza el Consejo de Administración de Europol para determinadas decisiones clave de programación y presupuesto?',['Simple.','Tres quintos.','Dos tercios.','Unanimidad.'],2,'El Reglamento exige mayoría de dos tercios para varias decisiones estructurales.','Estructura')
  ]
 },
 '6.7':{
  history:[
   'La idea de una unidad europea de cooperación judicial tomó forma en el Consejo Europeo de Tampere de 1999. En 2000 funcionó Pro-Eurojust y en 2002 se creó Eurojust; el Reglamento (UE) 2018/1727 la transformó y consolidó como Agencia de la Unión Europea para la Cooperación Judicial Penal.'
  ],
  scope:[
   'Eurojust tiene sede en La Haya. Actúa cuando la delincuencia grave afecta a dos o más Estados miembros o cuando las actuaciones deben coordinarse conforme a criterios comunes, y coopera con Europol, Fiscalía Europea, OLAF, Red Judicial Europea y otros socios.'
  ],
  structure:[
   'Miembros Nacionales: uno por cada Estado miembro participante, con lugar habitual de trabajo en Eurojust, asistido por adjunto y asistente. Miembro y adjunto deben ser fiscales, jueces o autoridades judiciales con competencias equivalentes. Su mandato es de cinco años y puede renovarse una vez.',
   'Colegio: formado por todos los Miembros Nacionales y, para funciones de gestión, un representante de la Comisión. Elige Presidente y dos Vicepresidentes por cuatro años, reelegibles una vez; determinadas elecciones y decisiones exigen mayoría de dos tercios.',
   'Consejo Ejecutivo: asiste al Colegio en gestión administrativa. Lo integran el Presidente y Vicepresidentes de Eurojust, un representante de la Comisión y otros dos miembros del Colegio según rotación.',
   'Director Administrativo: representante legal y gestor administrativo; mandato de cuatro años, prorrogable una vez hasta cuatro años adicionales.',
   'Célula de Coordinación de Emergencias: garantiza recepción y tramitación permanente de solicitudes urgentes, las 24 horas del día y todos los días del año.',
   'Cada Estado miembro dispone de corresponsales nacionales y de un Sistema de Coordinación Nacional de Eurojust; existe además un corresponsal nacional específico en materia de terrorismo.'
  ],
  functions:[
   'Eurojust coordina investigaciones y procesos penales transfronterizos, ayuda a resolver conflictos de jurisdicción, facilita instrumentos de cooperación y reconocimiento mutuo y apoya equipos conjuntos de investigación.',
   'No confundas Eurojust con la Fiscalía Europea: Eurojust coordina y apoya autoridades nacionales; la Fiscalía Europea investiga y ejerce directamente la acción penal dentro de sus competencias sobre intereses financieros de la Unión.'
  ],
  vocabulary:[
   {term:'CCE',meaning:'Célula de Coordinación de Emergencias de Eurojust, disponible permanentemente.',ref:'Estructura'},
   {term:'Miembro Nacional',meaning:'Representante judicial nacional destinado en Eurojust.',ref:'Estructura'},
   {term:'Conflicto de jurisdicción',meaning:'Situación en que varios Estados pueden ser competentes para investigar o perseguir los mismos hechos.',ref:'Funciones'}
  ],
  numbers:[
   {value:'1999',meaning:'Tampere: impulso político a la cooperación judicial reforzada'},
   {value:'2002',meaning:'Creación de Eurojust'},
   {value:'5 + 5 años',meaning:'Mandato de Miembro Nacional y posible renovación'},
   {value:'4 + 4 años',meaning:'Mandato del Director Administrativo y posible prórroga'},
   {value:'1 + 2',meaning:'Presidente y Vicepresidentes del Colegio'},
   {value:'24/7',meaning:'Disponibilidad de la Célula de Coordinación de Emergencias'}
  ],
  review:[
   'Eurojust = cooperación judicial penal; sede La Haya; Reglamento (UE) 2018/1727.',
   'Un Miembro Nacional por Estado participante; mandato de cinco años, renovable una vez.',
   'Colegio + Consejo Ejecutivo + Director Administrativo.',
   'CCE disponible 24/7; Eurojust apoya ECI, cooperación judicial, reconocimiento mutuo y resolución de conflictos de jurisdicción.'
  ],
  questions:[
   q('¿Cuánto dura el mandato de un Miembro Nacional de Eurojust?',['3 años, no renovable.','4 años, renovable una vez.','5 años, renovable una vez.','6 años.'],2,'Miembros Nacionales y adjuntos son nombrados por cinco años, renovables una sola vez.','Estructura'),
   q('¿Quiénes integran el Consejo Ejecutivo de Eurojust, además del representante de la Comisión y otros dos miembros rotatorios?',['El Director Administrativo y el Director de Europol.','El Presidente y los Vicepresidentes de Eurojust.','Todos los Miembros Nacionales.','Los fiscales europeos delegados.'],1,'El Presidente y los Vicepresidentes de Eurojust forman parte del Consejo Ejecutivo.','Estructura'),
   q('¿Qué unidad de Eurojust está disponible de forma permanente para asuntos urgentes?',['La Célula de Coordinación de Emergencias.','La CCF.','El Centro de Mando y Coordinación.','EUROSUR.'],0,'La CCE puede recibir y tramitar solicitudes 24 horas al día todos los días del año.','Estructura'),
   q('¿Cuál es la diferencia esencial entre Eurojust y la Fiscalía Europea?',['No existe diferencia.','Eurojust coordina cooperación judicial; la Fiscalía Europea investiga y acusa dentro de sus competencias.','Eurojust es policial y la Fiscalía Europea fronteriza.','Eurojust pertenece a INTERPOL.'],1,'Eurojust coordina y apoya; la Fiscalía Europea ejerce acción penal propia en su ámbito competencial.','Funciones')
  ]
 },
 '6.8':{
  history:[
   'Frontex nació en 2004 como agencia de coordinación operativa en fronteras exteriores. Tras la crisis migratoria de 2015, el modelo se reforzó en 2016 y posteriormente mediante el Reglamento (UE) 2019/1896 sobre la Guardia Europea de Fronteras y Costas.'
  ],
  scope:[
   'La Agencia tiene sede en Varsovia. Apoya a los Estados miembros de la UE y a los países asociados a Schengen. El espacio Schengen cuenta actualmente con 29 países.',
   'La Guardia Europea de Fronteras y Costas está formada por Frontex y las autoridades nacionales responsables de la gestión de fronteras y del retorno; los Estados conservan la responsabilidad primaria sobre sus secciones de frontera exterior.'
  ],
  structure:[
   'Cuerpo permanente: capacidad operativa prevista de hasta 10.000 efectivos, estructurada en categorías de personal estatutario de la Agencia y personal aportado o adscrito por los Estados miembros.',
   'Consejo de Administración: un representante por Estado miembro y dos de la Comisión. Nombra al Director Ejecutivo y a los Directores Ejecutivos Adjuntos por mayoría de dos tercios para mandatos de cinco años, prorrogables una vez hasta cinco años.',
   'El Consejo de Administración elige Presidente y Vicepresidente por cuatro años, renovables una vez, y se reúne al menos dos veces al año. Las decisiones ordinarias se adoptan por mayoría absoluta salvo reglas especiales.',
   'Director Ejecutivo: representa legalmente a la Agencia, ejecuta las decisiones estratégicas y dirige las actividades operativas. Está asistido por tres Directores Ejecutivos Adjuntos.',
   'Agente de Derechos Fundamentales: independiente en el ejercicio de sus funciones, informa directamente al Consejo de Administración y coopera con el Foro Consultivo.',
   'EUROSUR: marco integrado de intercambio de información y cooperación operativa para vigilancia de fronteras, lucha contra inmigración irregular y delincuencia transfronteriza y protección de vidas.',
   'Funcionarios de enlace: la Agencia puede asignar un funcionario a hasta cuatro Estados miembros geográficamente próximos; cada Estado dispone asimismo de punto de contacto nacional.'
  ],
  functions:[
   'Frontex realiza análisis de riesgos, coordina operaciones conjuntas e intervenciones rápidas, presta apoyo en retorno, vigilancia y guardacostas, y coopera con otras agencias europeas.',
   'Cada dos años prepara un análisis estratégico de riesgos para la gestión europea integrada de las fronteras y lo presenta al Parlamento Europeo, al Consejo y a la Comisión.'
  ],
  vocabulary:[
   {term:'EUROSUR',meaning:'Marco europeo integrado para intercambio de información y cooperación operativa en fronteras.',ref:'Estructura'},
   {term:'Cuerpo permanente',meaning:'Capacidad operativa de la Guardia Europea de Fronteras y Costas, prevista hasta 10.000 efectivos.',ref:'Estructura'},
   {term:'Agente de Derechos Fundamentales',meaning:'Figura independiente de supervisión y promoción de derechos fundamentales dentro de Frontex.',ref:'Estructura'}
  ],
  numbers:[
   {value:'29',meaning:'Países del espacio Schengen'},
   {value:'10.000',meaning:'Capacidad prevista del cuerpo permanente'},
   {value:'5 + 5 años',meaning:'Mandato del Director Ejecutivo y posible prórroga'},
   {value:'2/3',meaning:'Mayoría para nombramientos clave del Consejo de Administración'},
   {value:'4',meaning:'Máximo de Estados próximos a cargo de un mismo funcionario de enlace'},
   {value:'2 años',meaning:'Periodicidad del análisis estratégico de riesgos'}
  ],
  review:[
   'Frontex: Varsovia; Reglamento (UE) 2019/1896; gestión integrada de fronteras exteriores.',
   'Schengen: 29 países; UE y Schengen no son conjuntos idénticos.',
   'Cuerpo permanente: hasta 10.000; Estados mantienen responsabilidad primaria de sus fronteras.',
   'EUROSUR + análisis de riesgos + operaciones conjuntas + retorno + derechos fundamentales.'
  ],
  questions:[
   q('¿Cuántos países integran actualmente el espacio Schengen?',['25.','27.','29.','32.'],2,'El espacio Schengen comprende actualmente 29 países.','Ámbito'),
   q('¿Cuál es la capacidad prevista del cuerpo permanente de la Guardia Europea de Fronteras y Costas?',['5.000.','8.000.','10.000.','12.000.'],2,'El Reglamento prevé una capacidad de hasta 10.000 efectivos.','Estructura'),
   q('¿Qué es EUROSUR?',['Una unidad de Europol.','Un marco integrado de intercambio de información y cooperación operativa en fronteras.','Una base de datos de INTERPOL.','El órgano ejecutivo de CEPOL.'],1,'EUROSUR apoya la vigilancia y cooperación operativa de fronteras.','Estructura'),
   q('¿Quién mantiene la responsabilidad primaria sobre las secciones de frontera exterior?',['Frontex.','Europol.','Los Estados.','La Comisión Europea.'],2,'Frontex apoya y coordina, pero la responsabilidad primaria sigue correspondiendo a los Estados.','Funciones')
  ]
 },
 '6.9':{
  history:[
   'El Consejo Europeo de Tampere de 1999 impulsó una red europea de centros nacionales de formación policial. CEPOL se consolidó posteriormente como agencia y desde 2016 actúa bajo el Reglamento (UE) 2015/2219 como Agencia de la Unión Europea para la Formación Policial.'
  ],
  scope:[
   'CEPOL tiene su sede en Budapest y apoya la cooperación policial europea e internacional mediante formación, aprendizaje, intercambio de buenas prácticas y redes profesionales.',
   'Su mandato alcanza a funcionarios encargados de hacer cumplir la ley, incluidos, según el marco aplicable, policías, aduanas y otros servicios competentes relacionados con delincuencia grave, terrorismo, gestión de crisis y orden público.'
  ],
  structure:[
   'Unidad Nacional CEPOL: cada Estado miembro crea o designa una unidad de enlace. Sus representantes se reúnen periódicamente a petición del Consejo de Administración, del Director Ejecutivo o por iniciativa propia.',
   'Consejo de Administración: un representante de cada Estado miembro y uno de la Comisión, cada cual con suplente. Mandato de cuatro años prorrogable. Se reúne al menos dos veces al año.',
   'El Consejo de Administración adopta por mayoría de dos tercios la programación plurianual y anual y el presupuesto, y elige Presidente y Vicepresidente para el periodo de dieciocho meses vinculado al trío de Presidencias del Consejo.',
   'Director Ejecutivo: responsable de la gestión, representante legal, administración cotidiana, ejecución de decisiones y presupuesto. Desde mayo de 2026 el Director Ejecutivo es Jan Pecháček.',
   'El Consejo de Administración puede crear un Comité Científico de Formación independiente y otros órganos consultivos cuando resulte necesario.',
   'La Comisión evalúa periódicamente el impacto, eficacia y eficiencia de CEPOL; el marco prevé evaluaciones cada cinco años.'
  ],
  functions:[
   'CEPOL diseña, coordina y ejecuta formación presencial, aprendizaje electrónico, intercambios, programas comunes y actividades de investigación y ciencia aplicadas a la formación policial.',
   'No confundas: CEPOL forma; Europol apoya cooperación policial operativa e inteligencia; Eurojust coordina cooperación judicial penal; Frontex apoya gestión de fronteras exteriores.'
  ],
  vocabulary:[
   {term:'Unidad Nacional CEPOL',meaning:'Punto de enlace nacional entre la Agencia y el sistema de formación policial del Estado.',ref:'Estructura'},
   {term:'Comité Científico de Formación',meaning:'Órgano consultivo independiente que puede crear el Consejo de Administración.',ref:'Estructura'},
   {term:'Formación policial',meaning:'Núcleo del mandato de CEPOL: aprendizaje, intercambio y desarrollo de capacidades para autoridades de aplicación de la ley.',ref:'Funciones'}
  ],
  numbers:[
   {value:'1999',meaning:'Tampere: impulso a una red europea de formación policial'},
   {value:'2015/2219',meaning:'Reglamento vigente de CEPOL'},
   {value:'4 años',meaning:'Mandato de miembros del Consejo de Administración'},
   {value:'2',meaning:'Reuniones ordinarias mínimas anuales del Consejo de Administración'},
   {value:'18 meses',meaning:'Periodo de Presidente y Vicepresidente ligado al trío de Presidencias'},
   {value:'5 años',meaning:'Ciclo de evaluación de la Agencia por la Comisión'}
  ],
  review:[
   'CEPOL = formación policial; sede Budapest; Reglamento (UE) 2015/2219.',
   'Unidad Nacional CEPOL en cada Estado miembro.',
   'Consejo de Administración: Estados + Comisión; dos reuniones ordinarias mínimas al año.',
   'CEPOL forma; Europol coopera policialmente; Eurojust coopera judicialmente; Frontex gestiona fronteras.'
  ],
  questions:[
   q('¿Qué antecedente político impulsó la red europea de centros de formación policial?',['Consejo Europeo de Tampere de 1999.','Tratado de Washington.','Bretton Woods.','Conferencia de San Francisco.'],0,'Tampere 1999 impulsó la cooperación estructurada en formación policial.','Historia'),
   q('¿Qué órgano puede crear un Comité Científico de Formación en CEPOL?',['La Asamblea General de la ONU.','El Consejo de Administración.','Europol.','El Parlamento Europeo por sí solo.'],1,'El Consejo de Administración puede establecer dicho comité consultivo.','Estructura'),
   q('¿Con qué periodicidad mínima se reúne ordinariamente el Consejo de Administración de CEPOL?',['Una vez al año.','Dos veces al año.','Cada mes.','Cada cinco años.'],1,'Se reúne como mínimo dos veces al año en sesión ordinaria.','Estructura'),
   q('¿Cuál de las siguientes asociaciones es correcta?',['CEPOL—cooperación judicial penal.','Europol—formación policial.','CEPOL—formación policial.','Frontex—política monetaria.'],2,'La función distintiva de CEPOL es la formación de autoridades de aplicación de la ley.','Funciones')
  ]
 },
 '6.10':{
  history:[
   'La FAO se constituyó el 16 de octubre de 1945 en Quebec. Su sede temporal estuvo inicialmente en Washington y en 1951 se trasladó a Roma. España es miembro desde 1951.',
   'El 16 de octubre se conmemora el Día Mundial de la Alimentación. El lema tradicional de la FAO es «Fiat panis» —hágase el pan—.'
  ],
  scope:[
   'La fuente institucional vigente de FAO contabiliza 193 Estados miembros, una Organización Miembro —la Unión Europea— y dos Miembros Asociados. Esta cifra debe prevalecer frente a manuales anteriores que todavía reflejan 194 Estados.',
   'La FAO trabaja globalmente en alimentación, agricultura, pesca, bosques, nutrición y sistemas agroalimentarios, con una red de oficinas regionales, subregionales y nacionales.'
  ],
  structure:[
   'Conferencia: órgano supremo de gobierno. Se reúne ordinariamente cada dos años. Cada Estado miembro tiene un voto; los Miembros Asociados participan sin derecho de voto.',
   'La admisión como miembro requiere mayoría de dos tercios de los votos emitidos y presencia de la mayoría de los Estados miembros. La convocatoria ordinaria se comunica con al menos noventa días de antelación y la extraordinaria con al menos treinta.',
   'Consejo: órgano ejecutivo entre periodos de sesiones de la Conferencia, integrado por 49 Estados miembros elegidos por tres años. La Conferencia designa un Presidente Independiente por dos años, renovable una vez.',
   'Director General: dirige las actividades de la Organización bajo la supervisión general de la Conferencia y del Consejo. Es elegido por cuatro años y puede ser reelegido una vez.',
   'El Consejo recibe apoyo de comités del Programa, Finanzas y Asuntos Constitucionales y Jurídicos, además de comités técnicos sobre productos básicos, pesca, bosques y agricultura.',
   'Las Conferencias Regionales se celebran una vez por bienio en los años en que no se reúne la Conferencia general ordinaria.'
  ],
  functions:[
   'La FAO recopila y difunde información, formula estándares, asesora a Estados, apoya políticas públicas y presta asistencia técnica para combatir hambre e inseguridad alimentaria y mejorar agricultura, pesca y silvicultura.',
   'Su Marco Estratégico 2022-2031 se orienta a transformar los sistemas agroalimentarios hacia mejor producción, mejor nutrición, mejor medio ambiente y una vida mejor, en conexión con la Agenda 2030.'
  ],
  vocabulary:[
   {term:'Fiat panis',meaning:'Lema latino tradicional de la FAO: «hágase el pan».',ref:'Historia'},
   {term:'Organización Miembro',meaning:'Categoría de miembro de FAO que ostenta la Unión Europea.',ref:'Ámbito'},
   {term:'Presidente Independiente del Consejo',meaning:'Preside el Consejo de FAO y ejerce funciones intersesionales de facilitación y consenso.',ref:'Estructura'}
  ],
  numbers:[
   {value:'193 + 1 + 2',meaning:'Estados miembros + Organización Miembro + Miembros Asociados'},
   {value:'49',meaning:'Estados miembros del Consejo'},
   {value:'3 años',meaning:'Mandato de los miembros del Consejo'},
   {value:'2 años + 2',meaning:'Presidente Independiente del Consejo, renovable una vez'},
   {value:'4 + 4 años',meaning:'Director General: mandato y posible reelección'},
   {value:'90 / 30 días',meaning:'Antelación de convocatoria ordinaria / extraordinaria de la Conferencia'}
  ],
  review:[
   'FAO: fundada en 1945; sede Roma desde 1951; España miembro desde 1951.',
   'Composición vigente: 193 Estados + UE como Organización Miembro + 2 Asociados.',
   'Conferencia = órgano supremo; Consejo = 49 Estados por tres años; Director General = cuatro años, reelegible una vez.',
   'Objeto central: seguridad alimentaria, agricultura, pesca, bosques y nutrición.'
  ],
  questions:[
   q('¿Cuál es la composición vigente de la membresía de FAO según su información institucional?',['194 Estados y ningún miembro institucional.','193 Estados, una Organización Miembro y dos Miembros Asociados.','191 Estados y dos asociados.','193 Estados y una sola categoría de asociados.'],1,'FAO registra 193 Estados miembros, la UE como Organización Miembro y dos Miembros Asociados.','Ámbito'),
   q('¿Cuántos Estados integran el Consejo de FAO?',['34.','46.','49.','54.'],2,'El Consejo está integrado por 49 Estados miembros.','Estructura'),
   q('¿Con qué frecuencia se reúne ordinariamente la Conferencia de FAO?',['Cada año.','Cada dos años.','Cada tres años.','Cada cinco años.'],1,'La Conferencia celebra sesión ordinaria una vez cada dos años.','Estructura'),
   q('¿Cuánto dura el mandato del Director General de FAO?',['3 años no renovables.','4 años, reelegible una vez.','5 años renovables sin límite.','6 años no renovables.'],1,'El Director General es nombrado por cuatro años y puede ser reelegido una vez.','Estructura')
  ]
 },
 '6.11':{
  history:[
   'El FMI fue concebido en la Conferencia de Bretton Woods de julio de 1944, en la que participaron 44 países. Su Convenio Constitutivo entró en vigor el 27 de diciembre de 1945 y el Fondo comenzó sus operaciones financieras en 1947. España ingresó en 1958.',
   'Liechtenstein se incorporó en 2024 y elevó a 191 el número de países miembros.'
  ],
  scope:[
   'El poder de voto no responde a la regla «un país, un voto»: está ponderado y depende en gran medida de la cuota de cada miembro. Las cuotas también influyen en financiación y asignación de Derechos Especiales de Giro.',
   'Los recursos del Fondo proceden principalmente de cuotas de los miembros, acuerdos de crédito y acuerdos bilaterales de préstamo.'
  ],
  structure:[
   'Junta de Gobernadores: órgano máximo, con un Gobernador y un suplente por cada país miembro. Se reúne normalmente una vez al año en las Reuniones Anuales del FMI y Banco Mundial.',
   'Directorio Ejecutivo: responsable de la actividad cotidiana; desde la reforma de representación efectiva en 2024-2025 está integrado por 25 Directores Ejecutivos, elegidos por los países o grupos de países. El Director Gerente lo preside.',
   'Director Gerente: jefe del personal del Fondo y presidente del Directorio Ejecutivo. Es seleccionado por el propio Directorio y dirige los asuntos ordinarios.',
   'Comité Monetario y Financiero Internacional: órgano asesor ministerial de la Junta de Gobernadores sobre el sistema monetario y financiero internacional; funciona fundamentalmente por consenso.',
   'Comité de Desarrollo: comité ministerial conjunto con el Banco Mundial que asesora sobre desarrollo y transferencia de recursos a países en desarrollo.',
   'El FMI administra el Departamento General y el Departamento de Derechos Especiales de Giro, por el que se canalizan las operaciones y transacciones en DEG.'
  ],
  functions:[
   'Tres líneas operativas esenciales: supervisión de economías y sistema monetario; financiación a miembros con necesidades externas, especialmente problemas de balanza de pagos; y desarrollo de capacidades mediante asistencia técnica y formación.',
   'Los Derechos Especiales de Giro son un activo de reserva internacional creado por el FMI; no son una moneda de curso legal ni un préstamo en sí mismos.'
  ],
  vocabulary:[
   {term:'Derechos Especiales de Giro (DEG)',meaning:'Activo de reserva internacional creado por el FMI para complementar reservas oficiales.',ref:'Funciones'},
   {term:'Cuota',meaning:'Posición financiera del miembro que influye en aportación, acceso a financiación y poder de voto.',ref:'Ámbito'},
   {term:'Supervisión',meaning:'Seguimiento y análisis de las economías y del sistema monetario internacional.',ref:'Funciones'}
  ],
  numbers:[
   {value:'44',meaning:'Países presentes en Bretton Woods'},
   {value:'27-12-1945',meaning:'Entrada en vigor del Convenio Constitutivo'},
   {value:'1958',meaning:'Ingreso de España'},
   {value:'25',meaning:'Directores Ejecutivos en el Directorio'},
   {value:'1 + 1',meaning:'Gobernador y suplente por país en la Junta de Gobernadores'}
  ],
  review:[
   'FMI: Bretton Woods 1944; vigente desde 1945; sede Washington; 191 miembros.',
   'Junta de Gobernadores = máxima autoridad; Directorio Ejecutivo = actividad cotidiana; 25 Directores Ejecutivos.',
   'Sistema de voto ponderado por cuotas, no «un país, un voto».',
   'Supervisión + financiación + desarrollo de capacidades; DEG = activo de reserva internacional.'
  ],
  questions:[
   q('¿Cuántos países participaron en la conferencia de Bretton Woods que dio origen al FMI?',['32.','44.','51.','54.'],1,'En Bretton Woods participaron representantes de 44 países.','Historia'),
   q('¿Cuántos Directores Ejecutivos componen actualmente el Directorio Ejecutivo del FMI?',['24.','25.','27.','34.'],1,'La composición vigente del Directorio es de 25 Directores Ejecutivos.','Estructura'),
   q('¿Cómo se determina el poder de voto en el FMI?',['Un país, un voto.','Solo por población.','Mediante un sistema ponderado estrechamente relacionado con las cuotas.','Por rotación anual.'],2,'El FMI utiliza voto ponderado; la cuota es un factor central.','Ámbito'),
   q('¿Qué son los Derechos Especiales de Giro?',['Una moneda de curso legal mundial.','Un activo de reserva internacional creado por el FMI.','Un impuesto a los miembros.','Una agencia del Banco Mundial.'],1,'Los DEG complementan los activos de reserva oficiales y no son una moneda de curso legal.','Funciones')
  ]
 },
 '6.12':{
  history:[
   'La Constitución de la OMS fue adoptada en 1946 y entró en vigor el 7 de abril de 1948. Esa fecha se conmemora como Día Mundial de la Salud. La organización parte de una concepción amplia de la salud como bienestar físico, mental y social.'
  ],
  scope:[
   'La OMS es una organización de 194 Estados miembros. Los Estados miembros de Naciones Unidas pueden incorporarse aceptando su Constitución; otros Estados pueden ser admitidos mediante decisión de la Asamblea Mundial de la Salud.',
   'La organización se estructura territorialmente en seis regiones: África, Américas, Mediterráneo Oriental, Europa, Asia Sudoriental y Pacífico Occidental.'
  ],
  structure:[
   'Asamblea Mundial de la Salud: órgano decisorio supremo. Se reúne ordinariamente una vez al año. Cada Estado puede acreditar hasta tres delegados, además de suplentes y asesores.',
   'Las convenciones y acuerdos requieren aprobación por dos tercios de la Asamblea. Los asuntos importantes también se deciden por mayoría de dos tercios de los miembros presentes y votantes; los demás, por mayoría de los presentes y votantes.',
   'Consejo Ejecutivo: 34 miembros técnicamente cualificados, elegidos para mandatos de tres años. Se reúne al menos dos veces al año y da efecto a las decisiones y políticas de la Asamblea.',
   'Director General: funcionario técnico y administrativo principal; nombrado por la Asamblea a propuesta del Consejo Ejecutivo por cinco años, con posibilidad de una reelección.',
   'Secretaría: Director General y personal técnico y administrativo. El Director General actúa como secretario ex officio de la Asamblea, el Consejo y los órganos que corresponda.',
   'Cada organización regional comprende un Comité Regional y una Oficina Regional; el Director Regional es nombrado por el Consejo de acuerdo con el Comité Regional.'
  ],
  functions:[
   'La OMS dirige y coordina la acción sanitaria internacional, establece normas y estándares, produce evidencia, presta asistencia técnica, apoya sistemas sanitarios y coordina respuestas frente a emergencias.',
   'Las reformas de la Constitución deben comunicarse a los miembros con al menos seis meses de antelación y entran en vigor para todos tras aprobación por dos tercios de la Asamblea y aceptación por dos tercios de los miembros.'
  ],
  vocabulary:[
   {term:'Asamblea Mundial de la Salud',meaning:'Órgano decisorio supremo de la OMS.',ref:'Estructura'},
   {term:'Ex officio',meaning:'Por razón del cargo; el Director General actúa como secretario ex officio de diversos órganos.',ref:'Estructura'},
   {term:'Organización Regional',meaning:'Estructura territorial de la OMS formada por Comité Regional y Oficina Regional.',ref:'Estructura'}
  ],
  numbers:[
   {value:'7-04-1948',meaning:'Entrada en vigor de la Constitución y Día Mundial de la Salud'},
   {value:'6',meaning:'Regiones de la OMS'},
   {value:'3',meaning:'Máximo ordinario de delegados por Estado en la Asamblea'},
   {value:'2/3',meaning:'Mayoría para convenciones, acuerdos y otros asuntos importantes'},
   {value:'5 + 5 años',meaning:'Director General: mandato y posible reelección'},
   {value:'6 meses',meaning:'Antelación mínima de comunicación de propuestas de reforma constitucional'}
  ],
  review:[
   'OMS: 194 Estados; sede Ginebra; Constitución vigente desde 7 de abril de 1948.',
   'Asamblea Mundial de la Salud = órgano supremo; Consejo Ejecutivo = 34 miembros por tres años.',
   'Director General: cinco años, reelegible una vez; seis regiones mundiales.',
   'Dos tercios para convenciones/acuerdos y asuntos importantes; reformas constitucionales: 2/3 + aceptación de 2/3 de miembros.'
  ],
  questions:[
   q('¿Cuántas regiones tiene la OMS?',['5.','6.','7.','8.'],1,'La OMS se articula en seis regiones.','Ámbito'),
   q('¿Cuántos delegados puede acreditar como máximo ordinario cada Estado ante la Asamblea Mundial de la Salud?',['1.','2.','3.','5.'],2,'Cada Estado puede estar representado por no más de tres delegados.','Estructura'),
   q('¿Qué mayoría exige la Asamblea para adoptar convenciones o acuerdos?',['Mayoría simple.','Tres quintos.','Dos tercios.','Unanimidad.'],2,'La Constitución exige dos tercios para convenciones y acuerdos.','Estructura'),
   q('¿Cuánto dura el mandato del Director General de la OMS?',['3 años.','4 años.','5 años, reelegible una vez.','6 años no renovables.'],2,'El Director General es nombrado por cinco años y puede ser reelegido una vez.','Estructura')
  ]
 }
};

function correctedBase(block:FxBlock):FxBlock{
 if(block.id!=='6.10') return block;
 const map=(s:string)=>s.replace(/194 naciones miembros/gi,'193 Estados miembros').replace(/194 naciones/gi,'193 Estados miembros');
 return {
  ...block,
  articles:block.articles.map(a=>({...a,paragraphs:a.paragraphs?.map(map),points:a.points?.map(map),exam:a.exam?map(a.exam):a.exam,trap:a.trap?map(a.trap):a.trap,note:a.note?map(a.note):a.note})),
  numbers:block.numbers.map(n=>n.meaning==='Naciones miembros'?{...n,value:'193',meaning:'Estados miembros'}:n),
  review:block.review.map(map)
 };
}

function enrichBlock(input:FxBlock):FxBlock{
 const block=correctedBase(input);
 const extra=EXTRAS[block.id]||{};
 const additions=[extra.history||[],extra.scope||[],extra.structure||[],extra.functions||[]];
 const articles=block.articles.map((article,index)=>({
  ...article,
  paragraphs:article.paragraphs?[...article.paragraphs,...additions[index]]:article.paragraphs,
  points:article.points?[...article.points,...additions[index]]:article.points
 }));
 return {
  ...block,
  intro:block.intro+' Desarrollo ampliado con cobertura de órganos, composición, mandatos, mayorías, excepciones y datos comparativos de examen, contrastado con fuentes institucionales vigentes.',
  articles,
  vocabulary:[...block.vocabulary,...(extra.vocabulary||[])],
  numbers:[...block.numbers,...(extra.numbers||[])],
  review:[...block.review,...(extra.review||[])],
  questions:[...block.questions,...(extra.questions||[])]
 };
}

export const tema6Ordered=baseOrdered.map(enrichBlock);
export const tema6Content:Record<string,FxBlock>=Object.fromEntries(tema6Ordered.map(b=>[b.id,b]));
export const tema6Blocks=tema6Ordered.map(b=>({id:b.id,title:b.short,meta:b.range,href:b.id==='6.1'?'/app/temario/tema-6':'/app/temario/tema-6/'+b.id.replace('.','-')}));
export const tema6QuestionBlocks=tema6Ordered.map(b=>[b.id,b.short] as [string,string]);
