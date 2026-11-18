import type {FxBlock,FxQuestion} from '../../components/ForcexThemeBlockPage';

type Institution={
 id:string; short:string; name:string; acronym:string; range:string; source:string; sourceHref:string;
 history:string[]; scope:string[]; structure:string[]; functions:string[];
 keys:Array<{kind:'actor'|'number'|'trap'|'term';text:string}>;
 exam:string; trap:string; note?:string;
 vocabulary:Array<{term:string;meaning:string;ref?:string}>;
 numbers:Array<{value:string;meaning:string}>;
 comparison?:{headers:string[];rows:string[][]};
 review:string[]; questions:FxQuestion[];
};

const q=(q:string,options:string[],correctIndex:number,explanation:string,ref:string):FxQuestion=>({q,a:options[correctIndex],options,correctIndex,explanation,ref});

const institutions:Institution[]=[
{
 id:'6.1',short:'ONU',name:'Organización de las Naciones Unidas',acronym:'ONU',range:'Historia · ámbito · estructura · funciones',source:'Naciones Unidas · Carta y portal institucional',sourceHref:'https://www.un.org/es/about-us/main-bodies',
 history:['La Organización de las Naciones Unidas nació tras la Segunda Guerra Mundial. La Carta de las Naciones Unidas fue firmada en San Francisco el 26 de junio de 1945 y entró en vigor el 24 de octubre de 1945.','La ONU sucedió a la Sociedad de Naciones como principal organización internacional de vocación universal para preservar la paz y la seguridad internacionales y promover la cooperación entre Estados.'],
 scope:['La ONU tiene vocación universal y cuenta con 193 Estados miembros. Su sede principal está en Nueva York.','Cinco de sus seis órganos principales tienen su sede en Nueva York; la Corte Internacional de Justicia tiene su sede en La Haya.'],
 structure:['Los seis órganos principales son: Asamblea General, Consejo de Seguridad, Consejo Económico y Social, Consejo de Administración Fiduciaria, Corte Internacional de Justicia y Secretaría.','La Asamblea General integra a los 193 Estados miembros. El Consejo de Seguridad tiene 15 miembros: 5 permanentes y 10 no permanentes elegidos por la Asamblea General por periodos de 2 años.','El ECOSOC tiene 54 miembros elegidos por la Asamblea General por periodos de 3 años. La Corte Internacional de Justicia está integrada por 15 magistrados con mandatos de 9 años.','El Secretario General es el más alto funcionario administrativo de la Organización y es nombrado por la Asamblea General a recomendación del Consejo de Seguridad por un mandato de 5 años renovable.'],
 functions:['Mantener la paz y la seguridad internacionales.','Fomentar relaciones de amistad entre las naciones.','Realizar cooperación internacional en problemas económicos, sociales, culturales y humanitarios, y promover el respeto de los derechos humanos.','Servir de centro que armonice los esfuerzos de las naciones para alcanzar esos fines comunes.'],
 keys:[{kind:'number',text:'193 Estados miembros'},{kind:'number',text:'6 órganos principales'},{kind:'actor',text:'Consejo de Seguridad'},{kind:'term',text:'Corte Internacional de Justicia'}],
 exam:'La ONU tiene seis órganos principales. No confundas la Corte Internacional de Justicia, órgano principal de la ONU, con la Corte Penal Internacional, que no es un órgano de Naciones Unidas.',
 trap:'El Consejo de Seguridad no tiene 193 miembros: tiene 15, de los cuales 5 son permanentes.',
 vocabulary:[{term:'Asamblea General',meaning:'Órgano deliberativo, normativo y representativo con representación de todos los Estados miembros.',ref:'Estructura'},{term:'Consejo de Seguridad',meaning:'Órgano con responsabilidad primordial en el mantenimiento de la paz y la seguridad internacionales.',ref:'Estructura'},{term:'ECOSOC',meaning:'Consejo Económico y Social.',ref:'Estructura'},{term:'Secretaría',meaning:'Estructura administrativa encabezada por el Secretario General.',ref:'Estructura'}],
 numbers:[{value:'1945',meaning:'Entrada en vigor de la Carta y nacimiento de la ONU'},{value:'193',meaning:'Estados miembros'},{value:'6',meaning:'Órganos principales'},{value:'15',meaning:'Miembros del Consejo de Seguridad'},{value:'5 + 10',meaning:'Permanentes + no permanentes del Consejo de Seguridad'},{value:'54',meaning:'Miembros del ECOSOC'},{value:'15',meaning:'Magistrados de la CIJ'},{value:'9 años',meaning:'Mandato de los magistrados de la CIJ'}],
 comparison:{headers:['Concepto','ONU','No confundir con'],rows:[['Tribunal principal','Corte Internacional de Justicia','Corte Penal Internacional'],['Órgano universal','Asamblea General','Consejo de Seguridad'],['Sede principal','Nueva York','CIJ: La Haya']]},
 review:['Carta firmada el 26 de junio de 1945; entrada en vigor el 24 de octubre de 1945.','193 Estados miembros.','Seis órganos principales.','Consejo de Seguridad: 15 miembros = 5 permanentes + 10 no permanentes.','CIJ: 15 magistrados, mandato de 9 años.'],
 questions:[
 q('¿Cuántos órganos principales tiene la ONU?',['Cinco.','Seis.','Siete.','Ocho.'],1,'La Carta establece seis órganos principales.','Estructura'),
 q('¿Dónde tiene su sede la Corte Internacional de Justicia?',['Nueva York.','Ginebra.','La Haya.','Estrasburgo.'],2,'La CIJ tiene su sede en La Haya; los otros cinco órganos principales se sitúan en Nueva York.','Ámbito'),
 q('¿Cuántos miembros tiene el Consejo de Seguridad?',['15.','27.','46.','54.'],0,'Son 15: cinco permanentes y diez no permanentes.','Estructura'),
 q('¿Cuál es una función esencial de la ONU?',['Gestionar las fronteras exteriores de la UE.','Mantener la paz y la seguridad internacionales.','Formar exclusivamente a policías europeos.','Dirigir la política monetaria mundial.'],1,'El mantenimiento de la paz y la seguridad internacionales figura entre sus fines centrales.','Funciones')]
},
{
 id:'6.2',short:'Consejo de Europa',name:'Consejo de Europa',acronym:'CdE',range:'Historia · ámbito · estructura · funciones',source:'Consejo de Europa · portal institucional',sourceHref:'https://www.coe.int/es/web/about-us/our-member-states',
 history:['El Consejo de Europa fue creado en 1949 mediante el Estatuto de Londres. Es anterior a las actuales Comunidades Europeas y a la Unión Europea.','Su desarrollo está estrechamente ligado al Convenio Europeo de Derechos Humanos de 1950 y al sistema europeo de protección de derechos fundamentales.'],
 scope:['Es una organización internacional paneuropea con 46 Estados miembros y sede en Estrasburgo, Francia.','Todos los Estados miembros de la Unión Europea pertenecen al Consejo de Europa, pero ambas organizaciones son distintas.'],
 structure:['El Comité de Ministros es el principal órgano de decisión y está compuesto por representantes de los Estados miembros.','La Asamblea Parlamentaria reúne parlamentarios nacionales y funciona como foro de debate y control político.','El Congreso de Poderes Locales y Regionales representa a autoridades territoriales.','El Secretario General dirige la organización. El Tribunal Europeo de Derechos Humanos, con sede en Estrasburgo, controla el cumplimiento del Convenio Europeo de Derechos Humanos.'],
 functions:['Proteger y promover los derechos humanos.','Defender la democracia y el Estado de Derecho.','Elaborar estándares y convenios paneuropeos y supervisar su cumplimiento.','Favorecer la cooperación jurídica, social y cultural entre los Estados miembros.'],
 keys:[{kind:'number',text:'46 Estados miembros'},{kind:'actor',text:'Comité de Ministros'},{kind:'actor',text:'Asamblea Parlamentaria'},{kind:'term',text:'Tribunal Europeo de Derechos Humanos'}],
 exam:'Consejo de Europa y Unión Europea son organizaciones distintas. El Tribunal Europeo de Derechos Humanos pertenece al sistema del Consejo de Europa, no a la Unión Europea.',
 trap:'No confundas Consejo de Europa con Consejo Europeo ni con Consejo de la Unión Europea.',
 vocabulary:[{term:'Comité de Ministros',meaning:'Principal órgano decisorio intergubernamental del Consejo de Europa.',ref:'Estructura'},{term:'Asamblea Parlamentaria',meaning:'Órgano deliberativo integrado por parlamentarios nacionales.',ref:'Estructura'},{term:'TEDH',meaning:'Tribunal Europeo de Derechos Humanos.',ref:'Estructura'}],
 numbers:[{value:'1949',meaning:'Creación del Consejo de Europa'},{value:'46',meaning:'Estados miembros'},{value:'1950',meaning:'Apertura a firma del Convenio Europeo de Derechos Humanos'}],
 comparison:{headers:['Institución','Consejo de Europa','Unión Europea'],rows:[['Naturaleza','Organización paneuropea de derechos humanos, democracia y Estado de Derecho','Unión política y jurídica supranacional'],['Sede institucional clave','Estrasburgo','Bruselas / Luxemburgo / Estrasburgo'],['Tribunal','TEDH','TJUE']]},
 review:['Creado en 1949.','46 Estados miembros.','Sede en Estrasburgo.','Ejes: derechos humanos, democracia y Estado de Derecho.','TEDH ≠ TJUE.'],
 questions:[
 q('¿Dónde tiene su sede el Consejo de Europa?',['Bruselas.','Estrasburgo.','La Haya.','Viena.'],1,'La sede del Consejo de Europa está en Estrasburgo.','Ámbito'),
 q('¿Cuántos Estados miembros tiene actualmente el Consejo de Europa?',['27.','32.','46.','193.'],2,'El Consejo de Europa cuenta con 46 Estados miembros.','Ámbito'),
 q('¿Cuál es el principal órgano de decisión del Consejo de Europa?',['Consejo Europeo.','Comité de Ministros.','Comisión Europea.','Consejo de Seguridad.'],1,'El Comité de Ministros es el principal órgano decisorio.','Estructura'),
 q('¿Qué tribunal está vinculado al Convenio Europeo de Derechos Humanos?',['TJUE.','CIJ.','TEDH.','CPI.'],2,'El TEDH controla el cumplimiento del Convenio Europeo de Derechos Humanos.','Funciones')]
},
{
 id:'6.3',short:'Unión Europea',name:'Unión Europea',acronym:'UE',range:'Historia · ámbito · estructura · funciones',source:'Unión Europea · tratados y portal institucional',sourceHref:'https://european-union.europa.eu/principles-countries-history_en',
 history:['La integración europea comenzó con las Comunidades Europeas de la posguerra. La actual Unión Europea nace jurídicamente con el Tratado de Maastricht, en vigor desde 1993.','El Tratado de Lisboa, en vigor desde 2009, reformó profundamente la arquitectura institucional y otorgó personalidad jurídica única a la Unión.'],
 scope:['La Unión Europea está integrada por 27 Estados miembros. Su ámbito es europeo, con instituciones distribuidas principalmente entre Bruselas, Luxemburgo y Estrasburgo.','La UE es una organización de integración con competencias atribuidas por sus Estados miembros mediante los Tratados.'],
 structure:['Las siete instituciones enumeradas por el TUE son Parlamento Europeo, Consejo Europeo, Consejo, Comisión Europea, Tribunal de Justicia de la Unión Europea, Banco Central Europeo y Tribunal de Cuentas.','El Parlamento Europeo representa a los ciudadanos; el Consejo Europeo da los impulsos y orientaciones políticas generales; el Consejo representa a los gobiernos; la Comisión promueve el interés general y ejerce funciones ejecutivas y de iniciativa; el TJUE garantiza el respeto del Derecho de la Unión.'],
 functions:['Promover la paz, sus valores y el bienestar de sus pueblos.','Crear un espacio de libertad, seguridad y justicia sin fronteras interiores.','Mantener el mercado interior y las políticas comunes previstas en los Tratados.','Ejercer las competencias atribuidas por los Estados miembros conforme a los principios de atribución, subsidiariedad y proporcionalidad.'],
 keys:[{kind:'number',text:'27 Estados miembros'},{kind:'number',text:'7 instituciones'},{kind:'term',text:'Tratado de Maastricht'},{kind:'trap',text:'Consejo Europeo ≠ Consejo de Europa'}],
 exam:'En Tema 6 interesa la fotografía institucional. El desarrollo jurídico exhaustivo de TUE y TFUE corresponde al Tema 5.',
 trap:'Consejo Europeo es una institución de la UE; Consejo de Europa es una organización internacional distinta.',
 vocabulary:[{term:'Consejo Europeo',meaning:'Institución de la UE que fija orientaciones y prioridades políticas generales.',ref:'Estructura'},{term:'Consejo',meaning:'Institución en la que están representados los gobiernos de los Estados miembros.',ref:'Estructura'},{term:'Comisión Europea',meaning:'Institución que promueve el interés general de la Unión y ejerce funciones ejecutivas y de iniciativa.',ref:'Estructura'}],
 numbers:[{value:'1993',meaning:'Entrada en vigor del Tratado de Maastricht y nacimiento de la UE'},{value:'2009',meaning:'Entrada en vigor del Tratado de Lisboa'},{value:'27',meaning:'Estados miembros'},{value:'7',meaning:'Instituciones enumeradas en el art. 13 TUE'}],
 comparison:{headers:['No confundas','Es','No es'],rows:[['Consejo Europeo','Institución de la UE','Consejo de Europa'],['TJUE','Tribunal de la UE','TEDH'],['Comisión Europea','Institución de la UE','Secretaría de una organización internacional']]},
 review:['UE actual: 27 Estados miembros.','Maastricht: UE desde 1993.','Lisboa: reforma institucional desde 2009.','Siete instituciones del art. 13 TUE.','Consejo Europeo ≠ Consejo de Europa.'],
 questions:[
 q('¿Con qué tratado nace jurídicamente la Unión Europea?',['Tratado de Roma de 1957.','Tratado de Maastricht.','Tratado de Washington.','Estatuto de Londres.'],1,'La Unión Europea nace con el Tratado de Maastricht, en vigor desde 1993.','Historia'),
 q('¿Cuántos Estados miembros integran actualmente la UE?',['27.','32.','46.','193.'],0,'La Unión Europea cuenta con 27 Estados miembros.','Ámbito'),
 q('¿Cuál de los siguientes NO es una institución de la UE?',['Comisión Europea.','Consejo Europeo.','Consejo de Europa.','Tribunal de Cuentas.'],2,'El Consejo de Europa es una organización internacional distinta de la UE.','Estructura'),
 q('¿Qué institución representa a los ciudadanos de la Unión?',['Parlamento Europeo.','Consejo Europeo.','Consejo de Seguridad.','Comité de Ministros.'],0,'El Parlamento Europeo representa a los ciudadanos de la Unión.','Funciones')]
},
{
 id:'6.4',short:'OTAN / NATO',name:'Organización del Tratado del Atlántico Norte',acronym:'OTAN / NATO',range:'Historia · ámbito · estructura · funciones',source:'OTAN · portal institucional',sourceHref:'https://www.nato.int/en/what-is-nato',
 history:['La OTAN fue creada por el Tratado del Atlántico Norte, firmado en Washington el 4 de abril de 1949.','Nació como alianza político-militar de defensa colectiva en el contexto de la posguerra y de la Guerra Fría, y posteriormente amplió su cooperación, partenariados y gestión de crisis.'],
 scope:['La OTAN reúne actualmente a 32 países de Europa y Norteamérica. Su sede política y administrativa está en Bruselas, Bélgica.','Las decisiones políticas se adoptan por consenso entre los aliados.'],
 structure:['El Consejo del Atlántico Norte es el principal órgano político de decisión.','El Secretario General preside y facilita consultas y decisiones.','El Comité Militar es la principal autoridad militar de la Alianza y está apoyado por el Estado Mayor Militar Internacional.','La estructura militar integrada incluye el Mando Aliado de Operaciones y el Mando Aliado de Transformación.'],
 functions:['Defensa colectiva de los aliados, cuyo núcleo se expresa en el artículo 5 del Tratado.','Consulta política y de seguridad entre aliados, incluida la prevista en el artículo 4.','Disuasión y defensa, prevención y gestión de crisis y seguridad cooperativa.','Cooperación con países y organizaciones asociadas.'],
 keys:[{kind:'number',text:'32 aliados'},{kind:'actor',text:'Consejo del Atlántico Norte'},{kind:'term',text:'artículo 5 · defensa colectiva'},{kind:'term',text:'consenso'}],
 exam:'La regla política de decisión en la OTAN es el consenso. El artículo 5 se refiere a defensa colectiva; el artículo 4, a consultas.',
 trap:'La OTAN no es una institución de la UE y el Consejo del Atlántico Norte no debe confundirse con el Consejo Europeo.',
 vocabulary:[{term:'Consejo del Atlántico Norte',meaning:'Principal órgano político de decisión de la OTAN.',ref:'Estructura'},{term:'Artículo 5',meaning:'Cláusula de defensa colectiva.',ref:'Funciones'},{term:'Consenso',meaning:'Método ordinario de decisión política de la Alianza.',ref:'Ámbito'}],
 numbers:[{value:'1949',meaning:'Firma del Tratado del Atlántico Norte'},{value:'32',meaning:'Países miembros'},{value:'Art. 5',meaning:'Defensa colectiva'},{value:'Art. 4',meaning:'Consultas entre aliados'}],
 comparison:{headers:['Clave','OTAN','UE'],rows:[['Naturaleza','Alianza político-militar','Unión política y jurídica'],['Decisión política','Consenso','Según Tratados y procedimiento'],['Sede política principal','Bruselas','Bruselas entre otras sedes']]},
 review:['Tratado de Washington: 4 de abril de 1949.','32 aliados.','Sede: Bruselas.','Consejo del Atlántico Norte = principal órgano político.','Art. 5 defensa colectiva; art. 4 consultas.'],
 questions:[
 q('¿En qué año se firmó el Tratado del Atlántico Norte?',['1945.','1949.','1957.','1993.'],1,'El Tratado del Atlántico Norte se firmó en Washington el 4 de abril de 1949.','Historia'),
 q('¿Cuántos países integran actualmente la OTAN?',['27.','32.','46.','196.'],1,'La OTAN cuenta con 32 aliados.','Ámbito'),
 q('¿Cuál es el principal órgano político de decisión de la OTAN?',['Comité Militar.','Consejo del Atlántico Norte.','Asamblea General.','Comisión Europea.'],1,'El Consejo del Atlántico Norte es el principal órgano político de decisión.','Estructura'),
 q('¿Qué artículo del Tratado del Atlántico Norte expresa la defensa colectiva?',['Artículo 2.','Artículo 4.','Artículo 5.','Artículo 10.'],2,'El artículo 5 es la cláusula de defensa colectiva.','Funciones')]
},
{
 id:'6.5',short:'INTERPOL',name:'Organización Internacional de Policía Criminal',acronym:'INTERPOL',range:'Historia · ámbito · estructura · funciones',source:'INTERPOL · portal institucional',sourceHref:'https://www.interpol.int/Who-we-are/Member-countries',
 history:['La cooperación policial que dio lugar a INTERPOL se institucionalizó en 1923 con la Comisión Internacional de Policía Criminal, creada en Viena.','En 1956 se adoptó una nueva Constitución y se consolidó el nombre International Criminal Police Organization-INTERPOL.'],
 scope:['INTERPOL reúne actualmente a 196 países miembros, lo que la convierte en la organización policial internacional de mayor alcance. La Secretaría General tiene su sede en Lyon, Francia.','Cada país miembro mantiene una Oficina Central Nacional (OCN/NCB), que enlaza a sus autoridades policiales con la red mundial de INTERPOL.'],
 structure:['La Asamblea General es el órgano supremo y se reúne anualmente.','El Comité Ejecutivo orienta y supervisa la ejecución de las decisiones de la Asamblea General.','La Secretaría General coordina la actividad diaria y la infraestructura policial mundial.','Las Oficinas Centrales Nacionales conectan las policías nacionales con INTERPOL. La Comisión de Control de los Ficheros supervisa el tratamiento de datos conforme al marco jurídico de la organización.'],
 functions:['Facilitar el intercambio internacional seguro de información policial.','Gestionar bases de datos y sistemas de comunicación policial.','Emitir y difundir notificaciones y alertas internacionales conforme a sus reglas.','Apoyar operaciones y cooperación contra delincuencia transnacional, fugitivos, terrorismo, ciberdelincuencia y otras amenazas.'],
 keys:[{kind:'number',text:'196 países miembros'},{kind:'actor',text:'Asamblea General'},{kind:'actor',text:'Oficina Central Nacional'},{kind:'trap',text:'no es una policía supranacional'}],
 exam:'Cada país miembro dispone de una Oficina Central Nacional. INTERPOL facilita cooperación e información; no sustituye a las policías nacionales ni ejerce una potestad general de detención.',
 trap:'Una notificación roja no equivale automáticamente a una orden internacional de detención emitida por INTERPOL.',
 vocabulary:[{term:'OCN / NCB',meaning:'Oficina Central Nacional que conecta a cada país con INTERPOL.',ref:'Estructura'},{term:'Notificación',meaning:'Mecanismo internacional de cooperación y difusión de información sujeto a las reglas de INTERPOL.',ref:'Funciones'},{term:'Neutralidad',meaning:'La Constitución limita la intervención de la organización en asuntos de carácter político, militar, religioso o racial.',ref:'Funciones'}],
 numbers:[{value:'1923',meaning:'Creación de la Comisión Internacional de Policía Criminal'},{value:'1956',meaning:'Nueva Constitución y consolidación del nombre INTERPOL'},{value:'196',meaning:'Países miembros'}],
 comparison:{headers:['Organismo','INTERPOL','EUROPOL'],rows:[['Ámbito','Mundial','Unión Europea'],['Red nacional','OCN en cada país miembro','Unidades nacionales / autoridades competentes'],['Naturaleza','Organización internacional policial','Agencia de la UE']]},
 review:['Origen institucional: 1923.','196 países miembros.','Sede de la Secretaría General: Lyon.','Asamblea General = órgano supremo.','Una OCN conecta cada país con la organización.'],
 questions:[
 q('¿Cuántos países miembros tiene actualmente INTERPOL?',['193.','195.','196.','27.'],2,'INTERPOL cuenta actualmente con 196 países miembros.','Ámbito'),
 q('¿Dónde se encuentra la sede de la Secretaría General de INTERPOL?',['La Haya.','Lyon.','Budapest.','Varsovia.'],1,'La Secretaría General de INTERPOL tiene su sede en Lyon.','Ámbito'),
 q('¿Cuál es el órgano supremo de INTERPOL?',['Asamblea General.','Comité Militar.','Consejo Europeo.','Colegio.'],0,'La Asamblea General es el órgano supremo de la organización.','Estructura'),
 q('¿Qué conecta a cada país miembro con la red de INTERPOL?',['Una Oficina Central Nacional.','Una delegación de la Comisión Europea.','Un fiscal europeo.','Un destacamento de Frontex.'],0,'Cada país miembro mantiene una OCN/NCB.','Funciones')]
},
{
 id:'6.6',short:'EUROPOL',name:'Agencia de la Unión Europea para la Cooperación Policial',acronym:'EUROPOL',range:'Historia · ámbito · estructura · funciones',source:'Europol · portal institucional y Reglamento (UE) 2016/794',sourceHref:'https://www.europol.europa.eu/about-europol',
 history:['La cooperación Europol se desarrolló durante la década de 1990. El Convenio Europol precedió a su transformación en agencia de la Unión.','Desde 2010 opera como agencia de la UE y su marco básico actual se recoge en el Reglamento (UE) 2016/794, posteriormente modificado.'],
 scope:['Europol es la Agencia de la Unión Europea para la Cooperación Policial y tiene su sede en La Haya, Países Bajos.','Su actividad se centra en apoyar a los Estados miembros frente a formas graves de delincuencia que afectan a dos o más Estados, terrorismo y otras formas de criminalidad de interés común.'],
 structure:['El Consejo de Administración (Management Board) ejerce funciones de gobernanza y cuenta con representación de los Estados miembros y de la Comisión Europea conforme al Reglamento.','El Director Ejecutivo dirige la administración y la gestión cotidiana de la Agencia.','Las unidades nacionales Europol actúan como enlace principal entre Europol y las autoridades competentes de los Estados miembros, sin perjuicio de los contactos directos permitidos.'],
 functions:['Recoger, almacenar, tratar, analizar e intercambiar información e inteligencia criminal.','Apoyar y reforzar las actuaciones de las autoridades competentes de los Estados miembros y su cooperación mutua.','Elaborar análisis operativos y estratégicos y prestar apoyo técnico y especializado a investigaciones y operaciones.','Facilitar coordinación y cooperación; Europol no sustituye a las autoridades nacionales ni dispone de una potestad general autónoma de detención.'],
 keys:[{kind:'term',text:'cooperación policial'},{kind:'actor',text:'Director Ejecutivo'},{kind:'actor',text:'Consejo de Administración'},{kind:'trap',text:'sin potestad general autónoma de detención'}],
 exam:'EUROPOL = cooperación policial. EUROJUST = cooperación judicial penal. CEPOL = formación policial.',
 trap:'Europol no es INTERPOL y su ámbito institucional es la Unión Europea, no una organización policial mundial.',
 vocabulary:[{term:'Unidad nacional Europol',meaning:'Punto nacional de enlace con la Agencia.',ref:'Estructura'},{term:'Análisis operativo',meaning:'Apoyo analítico a investigaciones y operaciones concretas.',ref:'Funciones'},{term:'Cooperación policial',meaning:'Núcleo funcional de Europol.',ref:'Funciones'}],
 numbers:[{value:'La Haya',meaning:'Sede de Europol'},{value:'2016/794',meaning:'Reglamento básico de Europol'}],
 comparison:{headers:['Agencia','Función principal','Sede'],rows:[['Europol','Cooperación policial','La Haya'],['Eurojust','Cooperación judicial penal','La Haya'],['CEPOL','Formación policial','Budapest']]},
 review:['Agencia de la UE para cooperación policial.','Sede: La Haya.','Marco básico: Reglamento (UE) 2016/794.','Apoya, analiza y coordina; no sustituye a las policías nacionales.','Europol ≠ Interpol ≠ Eurojust.'],
 questions:[
 q('¿Cuál es la función central de Europol?',['Cooperación judicial penal.','Cooperación policial.','Defensa colectiva.','Política monetaria.'],1,'Europol es la Agencia de la UE para la Cooperación Policial.','Funciones'),
 q('¿Dónde tiene su sede Europol?',['Lyon.','La Haya.','Varsovia.','Budapest.'],1,'Europol tiene su sede en La Haya.','Ámbito'),
 q('¿Qué figura dirige la gestión cotidiana de Europol?',['Director Ejecutivo.','Secretario General de la ONU.','Presidente del TEDH.','Director Gerente del FMI.'],0,'La gestión cotidiana corresponde al Director Ejecutivo.','Estructura'),
 q('¿Dispone Europol de una potestad general autónoma para detener personas?',['Sí, en toda la UE.','Sí, solo en Schengen.','No.','Solo con autorización de INTERPOL.'],2,'Europol apoya y coordina; las medidas coercitivas corresponden a autoridades nacionales competentes.','Funciones')]
},
{
 id:'6.7',short:'EUROJUST',name:'Agencia de la Unión Europea para la Cooperación Judicial Penal',acronym:'EUROJUST',range:'Historia · ámbito · estructura · funciones',source:'Eurojust · portal institucional y Reglamento (UE) 2018/1727',sourceHref:'https://www.eurojust.europa.eu/about-us/who-we-are',
 history:['Eurojust se creó a comienzos de la década de 2000 para reforzar la coordinación entre autoridades judiciales nacionales frente a delincuencia transfronteriza grave.','Su marco actual es el Reglamento (UE) 2018/1727, que la configura como Agencia de la Unión Europea para la Cooperación Judicial Penal.'],
 scope:['Eurojust tiene su sede en La Haya, Países Bajos, y actúa como centro de coordinación judicial para investigaciones y procesos penales transnacionales.','Trabaja con autoridades de los Estados miembros y coopera con terceros Estados y otras agencias y organismos.'],
 structure:['Cada Estado miembro participante envía un Miembro Nacional a Eurojust.','Los Miembros Nacionales forman el Colegio de Eurojust, responsable del trabajo operativo.','El Colegio dispone de Presidente y Vicepresidentes y, en funciones de gestión, participa también la Comisión conforme al Reglamento.','La Administración, encabezada por un Director Administrativo, apoya el funcionamiento de la Agencia.'],
 functions:['Coordinar investigaciones y actuaciones judiciales penales transfronterizas.','Facilitar solicitudes de cooperación judicial y reconocimiento mutuo.','Apoyar la creación y funcionamiento de equipos conjuntos de investigación.','Organizar reuniones de coordinación y centros de coordinación para acciones simultáneas.'],
 keys:[{kind:'term',text:'cooperación judicial penal'},{kind:'actor',text:'Miembro Nacional'},{kind:'actor',text:'Colegio de Eurojust'},{kind:'term',text:'equipos conjuntos de investigación'}],
 exam:'Eurojust trabaja con jueces, fiscales y autoridades judiciales. Europol lo hace en cooperación policial.',
 trap:'No atribuyas a Eurojust la gestión de fronteras exteriores ni la formación policial: corresponden respectivamente a Frontex y CEPOL.',
 vocabulary:[{term:'Miembro Nacional',meaning:'Representante judicial nacional destinado en Eurojust.',ref:'Estructura'},{term:'Colegio',meaning:'Órgano formado por los Miembros Nacionales y responsable del trabajo operativo.',ref:'Estructura'},{term:'ECI / JIT',meaning:'Equipo conjunto de investigación.',ref:'Funciones'}],
 numbers:[{value:'La Haya',meaning:'Sede de Eurojust'},{value:'2018/1727',meaning:'Reglamento básico de Eurojust'}],
 comparison:{headers:['Organismo','Ámbito funcional','Clave'],rows:[['Eurojust','Judicial penal','Jueces y fiscales'],['Europol','Policial','Información e inteligencia criminal'],['Frontex','Fronteras exteriores','Gestión integrada de fronteras']]},
 review:['Agencia de cooperación judicial penal.','Sede: La Haya.','Marco: Reglamento (UE) 2018/1727.','Miembros Nacionales → Colegio.','Apoya ECI, coordinación y cooperación judicial.'],
 questions:[
 q('¿Qué tipo de cooperación constituye el núcleo de Eurojust?',['Policial.','Judicial penal.','Militar.','Monetaria.'],1,'Eurojust es la Agencia de la UE para la Cooperación Judicial Penal.','Funciones'),
 q('¿Dónde se encuentra la sede de Eurojust?',['La Haya.','Lyon.','Roma.','Ginebra.'],0,'Eurojust tiene su sede en La Haya.','Ámbito'),
 q('¿Quiénes forman el Colegio de Eurojust en su dimensión operativa?',['Los Miembros Nacionales.','Los jefes de Estado de la UE.','Los 34 miembros de la OMS.','Los ministros de Defensa de la OTAN.'],0,'Los Miembros Nacionales forman el Colegio de Eurojust.','Estructura'),
 q('¿Qué instrumento puede apoyar Eurojust?',['Equipos conjuntos de investigación.','Misiones militares de defensa colectiva.','Cuotas monetarias del FMI.','Asambleas sanitarias mundiales.'],0,'Eurojust apoya la creación y funcionamiento de equipos conjuntos de investigación.','Funciones')]
},
{
 id:'6.8',short:'FRONTEX',name:'Agencia Europea de la Guardia de Fronteras y Costas',acronym:'FRONTEX',range:'Historia · ámbito · estructura · funciones',source:'Frontex · portal institucional y Reglamento (UE) 2019/1896',sourceHref:'https://www.frontex.europa.eu/',
 history:['Frontex fue creada en 2004 para coordinar la cooperación operativa en las fronteras exteriores.','El marco vigente de la Guardia Europea de Fronteras y Costas se reforzó con el Reglamento (UE) 2019/1896.'],
 scope:['Frontex es la Agencia Europea de la Guardia de Fronteras y Costas. Tiene su sede en Varsovia, Polonia.','Apoya a los Estados miembros de la UE y a los países asociados a Schengen en la gestión de las fronteras exteriores.'],
 structure:['El Consejo de Administración reúne representantes de autoridades nacionales competentes y representantes de la Comisión conforme al Reglamento.','El Director Ejecutivo dirige la Agencia y ejecuta las decisiones del Consejo de Administración.','El cuerpo permanente de la Guardia Europea de Fronteras y Costas constituye una capacidad operativa europea integrada por distintas categorías de personal.'],
 functions:['Apoyar el control y vigilancia de las fronteras exteriores.','Coordinar y ejecutar operaciones conjuntas e intervenciones fronterizas rápidas.','Realizar análisis de riesgos y evaluaciones de vulnerabilidad.','Apoyar operaciones de retorno y luchar contra delincuencia transfronteriza en el marco de sus competencias.'],
 keys:[{kind:'actor',text:'Consejo de Administración'},{kind:'actor',text:'Director Ejecutivo'},{kind:'term',text:'cuerpo permanente'},{kind:'term',text:'fronteras exteriores'}],
 exam:'Frontex apoya la gestión integrada de las fronteras exteriores; la responsabilidad primaria del control de sus secciones fronterizas sigue correspondiendo a los Estados.',
 trap:'Frontex no es una policía judicial europea ni una agencia de cooperación judicial penal.',
 vocabulary:[{term:'Cuerpo permanente',meaning:'Capacidad operativa de la Guardia Europea de Fronteras y Costas.',ref:'Estructura'},{term:'Análisis de riesgos',meaning:'Herramienta central para orientar operaciones y recursos.',ref:'Funciones'},{term:'Intervención fronteriza rápida',meaning:'Mecanismo de apoyo reforzado ante presión urgente en frontera exterior.',ref:'Funciones'}],
 numbers:[{value:'2004',meaning:'Creación de Frontex'},{value:'2019/1896',meaning:'Reglamento vigente de la Guardia Europea de Fronteras y Costas'},{value:'Varsovia',meaning:'Sede de Frontex'}],
 comparison:{headers:['Agencia','Núcleo','Sede'],rows:[['Frontex','Fronteras exteriores','Varsovia'],['Europol','Cooperación policial','La Haya'],['Eurojust','Cooperación judicial penal','La Haya']]},
 review:['Creada en 2004.','Sede: Varsovia.','Marco actual: Reglamento (UE) 2019/1896.','Apoyo a fronteras exteriores y retornos.','Cuerpo permanente de la Guardia Europea de Fronteras y Costas.'],
 questions:[
 q('¿Dónde tiene su sede Frontex?',['Varsovia.','Budapest.','Lyon.','Estrasburgo.'],0,'Frontex tiene su sede en Varsovia.','Ámbito'),
 q('¿Cuál es el ámbito principal de Frontex?',['Política monetaria.','Fronteras exteriores.','Cooperación judicial penal.','Defensa colectiva.'],1,'Frontex apoya la gestión de las fronteras exteriores.','Funciones'),
 q('¿Qué norma constituye su marco reforzado vigente?',['Reglamento (UE) 2019/1896.','Reglamento (UE) 2016/794.','Reglamento (UE) 2018/1727.','Tratado de Washington.'],0,'El Reglamento (UE) 2019/1896 regula la Guardia Europea de Fronteras y Costas.','Historia'),
 q('¿Quién conserva la responsabilidad primaria sobre sus secciones de frontera exterior?',['Los Estados.','INTERPOL.','La OMS.','El FMI.'],0,'Frontex apoya y coordina, pero los Estados conservan la responsabilidad primaria.','Funciones')]
},
{
 id:'6.9',short:'CEPOL',name:'Agencia de la Unión Europea para la Formación Policial',acronym:'CEPOL',range:'Historia · ámbito · estructura · funciones',source:'CEPOL · portal institucional y Reglamento (UE) 2015/2219',sourceHref:'https://www.cepol.europa.eu/about/the-agency/management',
 history:['CEPOL comenzó como red de centros nacionales de formación policial y posteriormente se consolidó como agencia de la Unión.','Desde 2016, conforme al Reglamento (UE) 2015/2219, es la Agencia de la Unión Europea para la Formación Policial, manteniendo el acrónimo CEPOL.'],
 scope:['CEPOL tiene su sede en Budapest, Hungría.','Su ámbito se centra en la formación de funcionarios encargados de hacer cumplir la ley de los Estados miembros y, en determinados programas, de países socios.'],
 structure:['El Consejo de Administración está compuesto por representantes de los Estados miembros y de la Comisión Europea conforme al Reglamento.','El Director Ejecutivo dirige la Agencia y responde ante el Consejo de Administración.','Las Unidades Nacionales CEPOL enlazan la Agencia con los sistemas nacionales de formación policial.'],
 functions:['Desarrollar, aplicar y coordinar actividades de formación para autoridades policiales y otros servicios de aplicación de la ley.','Favorecer una cultura europea común de aplicación de la ley y el intercambio de conocimientos.','Evaluar necesidades estratégicas de formación y apoyar cooperación con terceros países cuando proceda.','Promover investigación y buenas prácticas relevantes para la formación policial.'],
 keys:[{kind:'term',text:'formación policial'},{kind:'actor',text:'Consejo de Administración'},{kind:'actor',text:'Director Ejecutivo'},{kind:'number',text:'sede en Budapest'}],
 exam:'CEPOL = formación. EUROPOL = cooperación policial operativa e inteligencia. EUROJUST = cooperación judicial penal.',
 trap:'No confundas CEPOL con Europol: sus acrónimos se parecen, pero su función principal es distinta.',
 vocabulary:[{term:'CEPOL National Unit',meaning:'Unidad Nacional CEPOL de enlace con la Agencia.',ref:'Estructura'},{term:'EU-STNA',meaning:'Evaluación estratégica de necesidades de formación de la UE.',ref:'Funciones'},{term:'Formación policial',meaning:'Núcleo del mandato de CEPOL.',ref:'Funciones'}],
 numbers:[{value:'2015/2219',meaning:'Reglamento de CEPOL'},{value:'2016',meaning:'Aplicación del nuevo marco como Agencia de la UE para la Formación Policial'},{value:'Budapest',meaning:'Sede de CEPOL'}],
 comparison:{headers:['Agencia','Qué hace','Sede'],rows:[['CEPOL','Formación policial','Budapest'],['Europol','Cooperación policial','La Haya'],['Eurojust','Cooperación judicial penal','La Haya']]},
 review:['Agencia de formación policial de la UE.','Sede: Budapest.','Marco: Reglamento (UE) 2015/2219.','Consejo de Administración + Director Ejecutivo.','No confundir con Europol.'],
 questions:[
 q('¿Cuál es la misión principal de CEPOL?',['Gestionar fronteras.','Formar a funcionarios de aplicación de la ley.','Coordinar jueces y fiscales.','Dirigir la defensa colectiva.'],1,'CEPOL está dedicada a desarrollar, implementar y coordinar formación para autoridades de aplicación de la ley.','Funciones'),
 q('¿Dónde tiene su sede CEPOL?',['Bruselas.','La Haya.','Budapest.','Roma.'],2,'La sede de CEPOL está en Budapest.','Ámbito'),
 q('¿Qué órgano ejerce la gobernanza de CEPOL?',['Consejo de Administración.','Consejo de Seguridad.','Asamblea Mundial de la Salud.','Corte Internacional de Justicia.'],0,'CEPOL dispone de un Consejo de Administración.','Estructura'),
 q('¿Cuál de estas asociaciones es correcta?',['CEPOL—formación policial.','CEPOL—política monetaria.','CEPOL—defensa colectiva.','CEPOL—fronteras exteriores.'],0,'La función distintiva de CEPOL es la formación policial.','Funciones')]
},
{
 id:'6.10',short:'FAO',name:'Organización de las Naciones Unidas para la Alimentación y la Agricultura',acronym:'FAO',range:'Historia · ámbito · estructura · funciones',source:'FAO · Constitución y portal institucional',sourceHref:'https://www.fao.org/about/about-fao/en/',
 history:['La FAO fue fundada el 16 de octubre de 1945 en Quebec.','Su sede se trasladó a Roma en 1951 y la organización quedó integrada en el sistema de Naciones Unidas como organismo especializado.'],
 scope:['La FAO tiene sede en Roma, Italia, y alcance mundial.','La organización cuenta con 194 naciones miembros, una organización miembro —la Unión Europea— y dos miembros asociados según la clasificación oficial de la FAO.'],
 structure:['La Conferencia reúne a los miembros y constituye el órgano supremo de gobierno; se reúne ordinariamente cada dos años.','El Consejo actúa como órgano ejecutivo entre periodos de sesiones de la Conferencia.','El Director General dirige la Secretaría y la administración de la organización.','La estructura se completa con comités, oficinas regionales, subregionales y nacionales.'],
 functions:['Elevar los niveles de nutrición y de vida.','Mejorar la productividad agrícola y las condiciones de la población rural.','Contribuir a la seguridad alimentaria y a la lucha contra el hambre.','Recopilar información, elaborar estándares y prestar asistencia técnica en alimentación, agricultura, pesca y bosques.'],
 keys:[{kind:'number',text:'194 naciones miembros'},{kind:'actor',text:'Conferencia'},{kind:'actor',text:'Consejo'},{kind:'term',text:'seguridad alimentaria'}],
 exam:'La Unión Europea es organización miembro de la FAO. No sumes sin matiz las categorías: FAO distingue naciones miembros, organización miembro y miembros asociados.',
 trap:'FAO no es el Programa Mundial de Alimentos ni el Fondo Internacional de Desarrollo Agrícola.',
 vocabulary:[{term:'Conferencia',meaning:'Órgano supremo de gobierno de la FAO.',ref:'Estructura'},{term:'Consejo',meaning:'Órgano ejecutivo entre sesiones de la Conferencia.',ref:'Estructura'},{term:'Seguridad alimentaria',meaning:'Acceso suficiente y estable a alimentos seguros y nutritivos.',ref:'Funciones'}],
 numbers:[{value:'16-10-1945',meaning:'Fundación de la FAO'},{value:'1951',meaning:'Traslado de la sede a Roma'},{value:'194',meaning:'Naciones miembros'},{value:'1',meaning:'Organización miembro: Unión Europea'},{value:'2',meaning:'Miembros asociados'}],
 comparison:{headers:['Organismo','Materia','Sede'],rows:[['FAO','Alimentación y agricultura','Roma'],['OMS','Salud','Ginebra'],['FMI','Estabilidad monetaria y financiera','Washington D. C.']]},
 review:['Fundada el 16 de octubre de 1945.','Sede: Roma desde 1951.','194 naciones miembros + UE como organización miembro + 2 asociados.','Conferencia = órgano supremo.','Objetivo central: alimentación, agricultura y seguridad alimentaria.'],
 questions:[
 q('¿Dónde tiene su sede la FAO?',['Roma.','Ginebra.','Nueva York.','Washington D. C.'],0,'La FAO tiene su sede en Roma.','Ámbito'),
 q('¿Cuál es el órgano supremo de gobierno de la FAO?',['Consejo.','Conferencia.','Directorio Ejecutivo.','Comité de Ministros.'],1,'La Conferencia es el órgano supremo de gobierno.','Estructura'),
 q('¿Qué entidad es organización miembro de la FAO?',['OTAN.','Unión Europea.','INTERPOL.','Consejo de Europa.'],1,'La Unión Europea es organización miembro de la FAO.','Ámbito'),
 q('¿Cuál es un objetivo propio de la FAO?',['Defensa colectiva.','Seguridad alimentaria.','Cooperación judicial penal.','Control de fronteras exteriores.'],1,'La FAO trabaja contra el hambre y por la seguridad alimentaria.','Funciones')]
},
{
 id:'6.11',short:'FMI',name:'Fondo Monetario Internacional',acronym:'FMI',range:'Historia · ámbito · estructura · funciones',source:'FMI · Convenio Constitutivo y portal institucional',sourceHref:'https://www.imf.org/en/about',
 history:['El FMI fue concebido en julio de 1944 en la Conferencia Monetaria y Financiera de Bretton Woods, con participación de 44 países.','Su Convenio Constitutivo entró en vigor en diciembre de 1945 y comenzó sus operaciones financieras en 1947.'],
 scope:['El FMI es una institución financiera internacional de alcance mundial, con sede en Washington D. C., Estados Unidos.','Cuenta actualmente con 191 países miembros. La participación y el poder de voto están relacionados con las cuotas de los miembros.'],
 structure:['La Junta de Gobernadores es el órgano máximo y está formada por un gobernador y un gobernador suplente por cada país miembro.','El Directorio Ejecutivo supervisa el trabajo cotidiano y actualmente está compuesto por 25 Directores Ejecutivos que representan al conjunto de miembros.','El Director Gerente es jefe del personal del FMI y preside el Directorio Ejecutivo.'],
 functions:['Promover la cooperación monetaria internacional y la estabilidad cambiaria.','Facilitar la expansión equilibrada del comercio internacional y contribuir a la estabilidad económica.','Realizar supervisión de las economías y del sistema monetario internacional.','Proporcionar financiación temporal a países con problemas de balanza de pagos y asistencia técnica/desarrollo de capacidades.'],
 keys:[{kind:'number',text:'191 miembros'},{kind:'number',text:'25 Directores Ejecutivos'},{kind:'actor',text:'Junta de Gobernadores'},{kind:'term',text:'cuotas'}],
 exam:'Junta de Gobernadores = órgano máximo. Directorio Ejecutivo = trabajo cotidiano. Director Gerente = jefe del personal y presidente del Directorio.',
 trap:'El FMI no es un banco central mundial y sus votos no siguen estrictamente la regla un Estado = un voto: las cuotas influyen en el poder de voto.',
 vocabulary:[{term:'Cuota',meaning:'Aportación y posición financiera del miembro, relevante para financiación y poder de voto.',ref:'Ámbito'},{term:'Balanza de pagos',meaning:'Registro de transacciones económicas de un país con el exterior; los desequilibrios pueden motivar financiación del FMI.',ref:'Funciones'},{term:'Directorio Ejecutivo',meaning:'Órgano que supervisa el trabajo cotidiano.',ref:'Estructura'}],
 numbers:[{value:'1944',meaning:'Conferencia de Bretton Woods'},{value:'1945',meaning:'Entrada en vigor del Convenio Constitutivo'},{value:'191',meaning:'Países miembros'},{value:'25',meaning:'Directores Ejecutivos'}],
 comparison:{headers:['Organismo','Función','Sede'],rows:[['FMI','Cooperación monetaria, supervisión y financiación','Washington D. C.'],['FAO','Alimentación y agricultura','Roma'],['OMS','Salud','Ginebra']]},
 review:['Bretton Woods: 1944.','191 miembros.','Sede: Washington D. C.','Junta de Gobernadores = órgano máximo.','Directorio Ejecutivo = 25 directores; Director Gerente lo preside.'],
 questions:[
 q('¿Dónde fue concebido el FMI?',['Conferencia de Bretton Woods.','Congreso de Viena.','Tratado de Washington.','Conferencia de San Francisco.'],0,'El FMI fue concebido en Bretton Woods en julio de 1944.','Historia'),
 q('¿Cuántos países miembros tiene actualmente el FMI?',['193.','194.','191.','196.'],2,'El FMI cuenta actualmente con 191 miembros.','Ámbito'),
 q('¿Cuál es el órgano máximo del FMI?',['Directorio Ejecutivo.','Junta de Gobernadores.','Consejo de Seguridad.','Comité de Ministros.'],1,'La Junta de Gobernadores es el órgano máximo.','Estructura'),
 q('¿Quién preside el Directorio Ejecutivo del FMI?',['El Secretario General de la ONU.','El Director Gerente.','El Presidente del Banco Central Europeo.','El Director General de la OMS.'],1,'El Director Gerente es jefe del personal y presidente del Directorio Ejecutivo.','Estructura')]
},
{
 id:'6.12',short:'OMS',name:'Organización Mundial de la Salud',acronym:'OMS',range:'Historia · ámbito · estructura · funciones',source:'OMS · Constitución y portal institucional',sourceHref:'https://www.who.int/about/governance',
 history:['La Constitución de la OMS fue adoptada por la Conferencia Sanitaria Internacional celebrada en Nueva York en 1946.','Entró en vigor el 7 de abril de 1948, fecha que se conmemora como Día Mundial de la Salud. La OMS es el organismo especializado de las Naciones Unidas para la salud.'],
 scope:['La OMS tiene 194 Estados miembros y sede en Ginebra, Suiza.','Su estructura mundial se articula a través de la sede, seis regiones y una amplia red de oficinas nacionales y territoriales.'],
 structure:['La Asamblea Mundial de la Salud es el órgano supremo de decisión y reúne delegaciones de todos los Estados miembros.','El Consejo Ejecutivo está compuesto por 34 miembros técnicamente cualificados elegidos por periodos de 3 años.','El Director General es nombrado por la Asamblea Mundial de la Salud a propuesta del Consejo Ejecutivo y dirige la Secretaría.','La Secretaría ejecuta las políticas y programas de la Organización.'],
 functions:['Actuar como autoridad directiva y coordinadora en asuntos de sanidad internacional dentro del sistema de Naciones Unidas.','Promover el nivel de salud más alto posible para todas las personas.','Establecer normas y estándares, producir evidencia y recomendaciones sanitarias.','Coordinar respuestas a emergencias sanitarias y apoyar a los Estados en sistemas de salud, prevención y control de enfermedades.'],
 keys:[{kind:'number',text:'194 Estados miembros'},{kind:'number',text:'34 miembros del Consejo Ejecutivo'},{kind:'actor',text:'Asamblea Mundial de la Salud'},{kind:'actor',text:'Director General'}],
 exam:'La Asamblea Mundial de la Salud es el órgano supremo de decisión. El Consejo Ejecutivo tiene 34 miembros técnicamente cualificados elegidos por 3 años.',
 trap:'No confundas OMS con la Asamblea Mundial de la Salud: la Asamblea es un órgano de la OMS, no una organización distinta.',
 vocabulary:[{term:'Asamblea Mundial de la Salud',meaning:'Órgano supremo de decisión de la OMS.',ref:'Estructura'},{term:'Consejo Ejecutivo',meaning:'Órgano de 34 miembros que da efecto a decisiones y políticas de la Asamblea y facilita su trabajo.',ref:'Estructura'},{term:'Secretaría',meaning:'Estructura dirigida por el Director General que ejecuta el trabajo técnico y administrativo.',ref:'Estructura'}],
 numbers:[{value:'1946',meaning:'Adopción de la Constitución de la OMS'},{value:'07-04-1948',meaning:'Entrada en vigor de la Constitución'},{value:'194',meaning:'Estados miembros'},{value:'34',meaning:'Miembros del Consejo Ejecutivo'},{value:'3 años',meaning:'Mandato de miembros del Consejo Ejecutivo'},{value:'6',meaning:'Regiones de la OMS'}],
 comparison:{headers:['Organismo','Materia','Sede'],rows:[['OMS','Salud','Ginebra'],['FAO','Alimentación y agricultura','Roma'],['FMI','Monetaria y financiera','Washington D. C.']]},
 review:['Constitución adoptada en 1946; vigente desde 7 de abril de 1948.','194 Estados miembros.','Sede: Ginebra.','Asamblea Mundial de la Salud = órgano supremo.','Consejo Ejecutivo: 34 miembros, mandatos de 3 años.'],
 questions:[
 q('¿Cuándo entró en vigor la Constitución de la OMS?',['24 de octubre de 1945.','7 de abril de 1948.','4 de abril de 1949.','1 de noviembre de 1993.'],1,'Entró en vigor el 7 de abril de 1948.','Historia'),
 q('¿Cuántos Estados miembros tiene la OMS?',['191.','193.','194.','196.'],2,'La OMS cuenta con 194 Estados miembros.','Ámbito'),
 q('¿Cuál es el órgano supremo de decisión de la OMS?',['Consejo Ejecutivo.','Asamblea Mundial de la Salud.','Secretaría.','ECOSOC.'],1,'La Asamblea Mundial de la Salud es el órgano supremo de decisión.','Estructura'),
 q('¿Cuántos miembros componen el Consejo Ejecutivo de la OMS?',['25.','34.','46.','54.'],1,'El Consejo Ejecutivo está compuesto por 34 miembros técnicamente cualificados.','Estructura')]
}
];

function buildBlock(inst:Institution,index:number):FxBlock{
 const slug=inst.id.replace('.','-');
 const next=index<institutions.length-1?`/app/temario/tema-6/${institutions[index+1].id.replace('.','-')}`:undefined;
 const previous=index===0?undefined:index===1?'/app/temario/tema-6':`/app/temario/tema-6/${institutions[index-1].id.replace('.','-')}`;
 return {
  id:inst.id,short:`${inst.short} · Instituciones internacionales`,title:`${inst.acronym} · ${inst.name}`,norm:'TEMA 6 · INSTITUCIONES INTERNACIONALES',range:inst.range,
  intro:`Bloque ForceX dedicado a ${inst.name}. Se estudia exactamente con las cuatro dimensiones exigidas por el programa oficial de Guardia Civil: evolución histórica, ámbito geográfico, estructura y funciones.`,
  nav:[{id:`${slug}-historia`,label:'Evolución histórica'},{id:`${slug}-ambito`,label:'Ámbito geográfico'},{id:`${slug}-estructura`,label:'Estructura'},{id:`${slug}-funciones`,label:'Funciones'}],
  articles:[
   {id:`${slug}-historia`,label:'EVOLUCIÓN HISTÓRICA',title:`Origen y evolución de ${inst.acronym}`,paragraphs:inst.history,keys:inst.keys,source:inst.source,sourceHref:inst.sourceHref},
   {id:`${slug}-ambito`,label:'ÁMBITO GEOGRÁFICO',title:'Membresía, alcance y sede',paragraphs:inst.scope,exam:inst.exam,source:inst.source,sourceHref:inst.sourceHref},
   {id:`${slug}-estructura`,label:'ESTRUCTURA',title:'Órganos y organización interna',points:inst.structure,note:inst.note,source:inst.source,sourceHref:inst.sourceHref},
   {id:`${slug}-funciones`,label:'FUNCIONES',title:'Qué hace y qué no hace',points:inst.functions,trap:inst.trap,source:inst.source,sourceHref:inst.sourceHref}
  ],
  vocabulary:inst.vocabulary,comparison:inst.comparison,numbers:inst.numbers,review:inst.review,questions:inst.questions,previous,next
 };
}

export const tema6Ordered=institutions.map(buildBlock);
export const tema6Content:Record<string,FxBlock>=Object.fromEntries(tema6Ordered.map(b=>[b.id,b]));
export const tema6Blocks=tema6Ordered.map(b=>({id:b.id,title:b.short,meta:b.range,href:b.id==='6.1'?'/app/temario/tema-6':'/app/temario/tema-6/'+b.id.replace('.','-')}));
export const tema6QuestionBlocks=tema6Ordered.map(b=>[b.id,b.short] as [string,string]);
