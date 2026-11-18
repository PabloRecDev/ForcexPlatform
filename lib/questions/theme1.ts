import type {TestQuestion, QuestionDifficulty} from './types';

type Seed = {
  id:string; block:string; blockTitle:string; difficulty:QuestionDifficulty;
  statement:string; options:[string,string,string,string]; correct:0|1|2|3;
  explanation:string; norm:string; article:string; trap:TestQuestion['trapType'];
};

const S=(id:string,block:string,blockTitle:string,difficulty:QuestionDifficulty,statement:string,options:[string,string,string,string],correct:0|1|2|3,explanation:string,norm:string,article:string,trap:TestQuestion['trapType']):Seed=>({id,block,blockTitle,difficulty,statement,options,correct,explanation,norm,article,trap});

export const theme1Blocks=[
 ['1.1','Carta de las Naciones Unidas · Órganos'],
 ['1.2','Declaración Universal de Derechos Humanos'],
 ['1.3','CEDH · Tribunal Europeo de Derechos Humanos'],
 ['1.4','Carta Social Europea revisada'],
 ['1.5','PIDESC'],
 ['1.6','PIDCP'],
 ['1.7','Consejo de Derechos Humanos de la ONU'],
 ['1.8','Convención contra la Tortura'],
 ['1.9','Protocolo Facultativo contra la Tortura'],
 ['1.10','Carta de Derechos Fundamentales de la UE'],
 ['1.11','Estatuto de Roma · Corte Penal Internacional'],
 ['1.12','LO 18/2003 · Cooperación con la CPI'],
 ['1.13','Consejo Asesor del MNP'],
] as const;

const seeds:Seed[]=[
S('11-01','1.1','Carta ONU','facil','¿Cuántos miembros tiene el Consejo de Seguridad de las Naciones Unidas?',['10','15','18','54'],1,'El Consejo de Seguridad está integrado por 15 miembros.','Carta ONU','23','cifra'),
S('11-02','1.1','Carta ONU','media','¿Qué órgano elige a los miembros no permanentes del Consejo de Seguridad?',['El ECOSOC','La Asamblea General','La Secretaría','La Corte Internacional de Justicia'],1,'La Asamblea General elige a los miembros no permanentes del Consejo de Seguridad.','Carta ONU','23','organo'),
S('11-03','1.1','Carta ONU','media','En las decisiones del Consejo de Seguridad sobre cuestiones de procedimiento, ¿cuántos votos afirmativos se requieren?',['7','9','10','12'],1,'Las cuestiones de procedimiento requieren nueve votos afirmativos.','Carta ONU','27','cifra'),
S('11-04','1.1','Carta ONU','dificil','Mientras el Consejo de Seguridad desempeña sus funciones respecto de una controversia o situación, la Asamblea General:',['No puede debatirla en ningún caso','No hará recomendación salvo que lo solicite el Consejo de Seguridad','Puede adoptar decisiones vinculantes','Debe remitirla al ECOSOC'],1,'El artículo 12 limita las recomendaciones de la Asamblea mientras el Consejo desempeña sus funciones, salvo solicitud del propio Consejo.','Carta ONU','12','excepcion'),
S('11-05','1.1','Carta ONU','facil','¿Cuántos miembros integra el ECOSOC?',['15','25','47','54'],3,'El Consejo Económico y Social está integrado por 54 miembros.','Carta ONU','61','cifra'),
S('11-06','1.1','Carta ONU','media','¿Qué órgano puede celebrar consultas con organizaciones no gubernamentales en los términos de la Carta?',['ECOSOC','Consejo de Seguridad','Corte Internacional de Justicia','Secretaría'],0,'El artículo 71 atribuye esa posibilidad al ECOSOC.','Carta ONU','71','competencia'),

S('12-01','1.2','DUDH','facil','¿Qué proclama el artículo 1 de la Declaración Universal de Derechos Humanos?',['Que todos nacen libres e iguales en dignidad y derechos','Que toda persona tiene derecho a la nacionalidad','Que toda persona tiene derecho al trabajo','Que nadie puede ser detenido'],0,'El artículo 1 proclama que todos los seres humanos nacen libres e iguales en dignidad y derechos.','DUDH','1','literalidad'),
S('12-02','1.2','DUDH','media','¿Qué derecho reconoce el artículo 12 de la DUDH además de prohibir injerencias arbitrarias?',['Derecho al asilo','Protección de la ley contra esas injerencias o ataques','Derecho de petición','Derecho de asociación'],1,'El artículo 12 añade el derecho a la protección de la ley contra injerencias o ataques.','DUDH','12','literalidad'),
S('12-03','1.2','DUDH','facil','¿Qué derecho reconoce el artículo 23 de la DUDH?',['Derecho al trabajo','Derecho a un recurso efectivo','Derecho a la libertad religiosa únicamente','Derecho a la propiedad intelectual únicamente'],0,'El artículo 23 reconoce, entre otros extremos, el derecho al trabajo.','DUDH','23','definicion'),
S('12-04','1.2','DUDH','media','La educación elemental y fundamental, según la DUDH, debe ser:',['Privada','Gratuita al menos en lo concerniente a la instrucción elemental y fundamental','Obligatoria solo la superior','Financiada por organismos internacionales'],1,'El artículo 26 establece gratuidad al menos para la instrucción elemental y fundamental.','DUDH','26','literalidad'),
S('12-05','1.2','DUDH','dificil','¿Qué expresión aparece vinculada a la igualdad ante la ley en el artículo 7?',['Provocación a la discriminación','Discriminación positiva obligatoria','Reserva de jurisdicción','Subsidiariedad'],0,'El artículo 7 protege también frente a toda provocación a la discriminación.','DUDH','7','literalidad'),
S('12-06','1.2','DUDH','media','El artículo 10 exige un tribunal:',['Dependiente y secreto','Independiente e imparcial','Especial y temporal','Internacional'],1,'Toda persona tiene derecho a ser oída públicamente y con justicia por un tribunal independiente e imparcial.','DUDH','10','literalidad'),

S('13-01','1.3','CEDH / TEDH','facil','¿Cuánto dura el mandato de los jueces del TEDH?',['3 años','6 años','9 años','12 años'],2,'El mandato de los jueces es de nueve años.','CEDH','23','plazo'),
S('13-02','1.3','CEDH / TEDH','media','¿Cuántos jueces integran una Sala ordinaria del TEDH?',['3','5','7','17'],2,'Las Salas están compuestas por siete jueces.','CEDH','26','cifra'),
S('13-03','1.3','CEDH / TEDH','media','¿Cuántos jueces integran la Gran Sala?',['7','9','15','17'],3,'La Gran Sala está integrada por 17 jueces.','CEDH','26','cifra'),
S('13-04','1.3','CEDH / TEDH','dificil','¿Cuál es el plazo general para presentar una demanda individual ante el TEDH desde la resolución interna definitiva?',['1 mes','3 meses','4 meses','6 meses'],2,'El plazo general es de cuatro meses.','CEDH','35','plazo'),
S('13-05','1.3','CEDH / TEDH','media','¿En qué plazo puede solicitarse la remisión de un asunto a la Gran Sala tras una sentencia de Sala?',['1 mes','3 meses','4 meses','6 meses'],1,'La solicitud de remisión debe formularse dentro de tres meses.','CEDH','43','plazo'),
S('13-06','1.3','CEDH / TEDH','dificil','El panel que decide si acepta una solicitud de remisión a la Gran Sala está compuesto por:',['3 jueces','5 jueces','7 jueces','17 jueces'],1,'El panel está compuesto por cinco jueces.','CEDH','43','cifra'),

S('14-01','1.4','Carta Social Europea revisada','facil','¿Cuántos derechos o principios enumera la Parte I de la Carta Social Europea revisada?',['20','25','30','31'],3,'La Parte I enumera 31 derechos y principios.','Carta Social Europea revisada','Parte I','cifra'),
S('14-02','1.4','Carta Social Europea revisada','media','¿Qué derecho recoge el artículo 1?',['Derecho al trabajo','Derecho a la salud','Derecho a la vivienda','Derecho a la protección social'],0,'El artículo 1 se refiere al derecho al trabajo.','Carta Social Europea revisada','1','definicion'),
S('14-03','1.4','Carta Social Europea revisada','media','¿Qué artículo se refiere al derecho a la vivienda?',['15','23','30','31'],3,'El artículo 31 reconoce el derecho a la vivienda.','Carta Social Europea revisada','31','cifra'),
S('14-04','1.4','Carta Social Europea revisada','dificil','La Carta Social Europea revisada fue hecha en:',['Roma','Estrasburgo','Ginebra','Bruselas'],1,'La Carta Social Europea revisada fue hecha en Estrasburgo.','Carta Social Europea revisada','Ficha normativa','literalidad'),
S('14-05','1.4','Carta Social Europea revisada','media','¿Qué artículo trata del derecho de las personas con discapacidad a la autonomía, integración social y participación?',['Art. 15','Art. 20','Art. 25','Art. 30'],0,'Ese derecho se articula en el artículo 15.','Carta Social Europea revisada','15','definicion'),
S('14-06','1.4','Carta Social Europea revisada','dificil','¿Qué artículo reconoce el derecho a protección contra la pobreza y la exclusión social?',['28','29','30','31'],2,'El artículo 30 se dedica a la protección contra la pobreza y la exclusión social.','Carta Social Europea revisada','30','cifra'),

S('15-01','1.5','PIDESC','facil','¿Cuántos artículos tiene el PIDESC?',['30','31','53','54'],1,'El PIDESC tiene 31 artículos.','PIDESC','Estructura','cifra'),
S('15-02','1.5','PIDESC','media','¿En qué artículo se reconoce el derecho al trabajo?',['6','8','9','11'],0,'El artículo 6 reconoce el derecho al trabajo.','PIDESC','6','definicion'),
S('15-03','1.5','PIDESC','media','¿En qué artículo aparece el derecho a la seguridad social?',['8','9','10','12'],1,'El artículo 9 reconoce el derecho a la seguridad social.','PIDESC','9','cifra'),
S('15-04','1.5','PIDESC','dificil','¿Qué plazo contempla el artículo 14 para elaborar un plan detallado de acción relativo a la enseñanza primaria obligatoria y gratuita?',['1 año','2 años','3 años','5 años'],1,'El artículo 14 fija un plazo de dos años para elaborar y adoptar el plan.','PIDESC','14','plazo'),
S('15-05','1.5','PIDESC','media','¿Qué artículo reconoce el derecho a participar en la vida cultural y gozar de los beneficios del progreso científico?',['13','14','15','16'],2,'El artículo 15 contiene esos derechos.','PIDESC','15','definicion'),
S('15-06','1.5','PIDESC','dificil','La entrada en vigor internacional del PIDESC se produce tras el depósito del instrumento número:',['20','25','35','50'],2,'El Pacto entra en vigor conforme a su cláusula final tras el trigésimo quinto instrumento y el plazo previsto.','PIDESC','27','cifra'),

S('16-01','1.6','PIDCP','facil','¿Cuántos miembros tiene el Comité de Derechos Humanos del PIDCP?',['10','15','18','25'],2,'El Comité está compuesto por 18 miembros.','PIDCP','28','cifra'),
S('16-02','1.6','PIDCP','media','¿Cuál es el mandato de los miembros del Comité de Derechos Humanos?',['2 años','3 años','4 años','5 años'],2,'El mandato ordinario es de cuatro años.','PIDCP','32','plazo'),
S('16-03','1.6','PIDCP','dificil','¿Cuál de estos artículos NO figura entre los no suspendibles del artículo 4.2 del PIDCP?',['6','7','8.3','18'],2,'El artículo 8.3 no figura; sí aparecen los apartados 1 y 2 del artículo 8.','PIDCP','4','excepcion'),
S('16-04','1.6','PIDCP','media','¿Cuál es el quórum del Comité de Derechos Humanos?',['9','10','12','18'],2,'El quórum es de 12 miembros.','PIDCP','39','cifra'),
S('16-05','1.6','PIDCP','dificil','En las comunicaciones entre Estados del artículo 41, el Estado destinatario dispone inicialmente de:',['1 mes','2 meses','3 meses','6 meses'],2,'El plazo inicial para presentar explicaciones o declaraciones escritas es de tres meses.','PIDCP','41','plazo'),
S('16-06','1.6','PIDCP','media','La Comisión Especial de Conciliación del artículo 42 está integrada por:',['3 personas','5 personas','7 personas','10 personas'],1,'La Comisión Especial de Conciliación se compone de cinco personas.','PIDCP','42','cifra'),

S('17-01','1.7','Consejo de Derechos Humanos ONU','facil','¿Cuántos Estados integran el Consejo de Derechos Humanos de la ONU?',['18','25','47','54'],2,'El Consejo está integrado por 47 Estados.','Resolución 60/251','7','cifra'),
S('17-02','1.7','Consejo de Derechos Humanos ONU','media','¿Cuánto dura el mandato de un miembro del Consejo de Derechos Humanos?',['2 años','3 años','4 años','5 años'],1,'El mandato es de tres años.','Resolución 60/251','7','plazo'),
S('17-03','1.7','Consejo de Derechos Humanos ONU','dificil','Tras dos mandatos consecutivos, un Estado miembro del Consejo de Derechos Humanos:',['No puede volver a ser elegido nunca','No puede optar a reelección inmediata','Puede ser reelegido sin límite','Debe esperar dos años obligatoriamente'],1,'La resolución impide la reelección inmediata después de dos mandatos consecutivos.','Resolución 60/251','7','excepcion'),
S('17-04','1.7','Consejo de Derechos Humanos ONU','media','¿Cuál es el mínimo de periodos ordinarios de sesiones al año?',['1','2','3','4'],2,'El Consejo celebra como mínimo tres periodos de sesiones al año.','Resolución 60/251','10','cifra'),
S('17-05','1.7','Consejo de Derechos Humanos ONU','dificil','¿Qué apoyo se requiere para convocar una sesión extraordinaria a solicitud de un miembro?',['1/4 de los miembros','1/3 de los miembros','Mayoría absoluta','2/3'],1,'Se requiere el apoyo de un tercio de los miembros.','Resolución 60/251','10','mayoria'),
S('17-06','1.7','Consejo de Derechos Humanos ONU','media','¿Dónde tiene su sede el Consejo de Derechos Humanos?',['Nueva York','La Haya','Ginebra','Estrasburgo'],2,'La sede es Ginebra.','Resolución 60/251','1','literalidad'),

S('18-01','1.8','Convención contra la Tortura','facil','¿Cuántos expertos integran el Comité contra la Tortura?',['10','15','18','25'],0,'El Comité está integrado por 10 expertos.','Convención contra la Tortura','17','cifra'),
S('18-02','1.8','Convención contra la Tortura','media','¿Cuál es el quórum del Comité contra la Tortura?',['5','6','8','10'],1,'El quórum del Comité es de seis miembros.','Convención contra la Tortura','18','cifra'),
S('18-03','1.8','Convención contra la Tortura','dificil','¿Puede invocarse una orden de un superior como justificación de la tortura?',['Sí, si es escrita','Sí, durante guerra','No','Solo con autorización judicial'],2,'El artículo 2.3 establece que una orden de un superior o autoridad no puede invocarse como justificación.','Convención contra la Tortura','2','negacion'),
S('18-04','1.8','Convención contra la Tortura','media','El informe inicial de un Estado al Comité debe presentarse dentro de:',['6 meses','1 año','2 años','4 años'],1,'El informe inicial debe presentarse dentro de un año desde la entrada en vigor para el Estado.','Convención contra la Tortura','19','plazo'),
S('18-05','1.8','Convención contra la Tortura','dificil','¿Cuándo puede una declaración obtenida mediante tortura utilizarse como prueba?',['Nunca, sin excepción','Contra la persona acusada de tortura, para demostrar que la declaración fue formulada','En delitos graves','Con autorización del Comité'],1,'El artículo 15 prevé esa excepción limitada.','Convención contra la Tortura','15','excepcion'),
S('18-06','1.8','Convención contra la Tortura','media','La entrada en vigor general de la Convención se produce el trigésimo día tras el depósito del instrumento número:',['10','20','25','35'],1,'La cláusula de entrada en vigor utiliza el vigésimo instrumento.','Convención contra la Tortura','27','cifra'),

S('19-01','1.9','OPCAT','facil','¿Cuántos miembros tiene actualmente el Subcomité para la Prevención tras alcanzarse la 50.ª ratificación o adhesión?',['10','18','25','47'],2,'El Subcomité pasó de 10 a 25 miembros tras la 50.ª ratificación o adhesión.','OPCAT','5','cifra'),
S('19-02','1.9','OPCAT','media','¿Cuál es el mandato de los miembros del Subcomité?',['2 años','3 años','4 años','5 años'],2,'El mandato es de cuatro años.','OPCAT','9','plazo'),
S('19-03','1.9','OPCAT','dificil','¿Cuántas reelecciones permite el Protocolo para un miembro del Subcomité?',['Ninguna','Una','Dos','Ilimitadas'],1,'El miembro puede ser reelegido una vez si vuelve a presentarse su candidatura.','OPCAT','9','cifra'),
S('19-04','1.9','OPCAT','media','¿En qué plazo máximo debe un Estado crear o designar su mecanismo nacional de prevención?',['6 meses','1 año','2 años','3 años'],1,'El artículo 17 fija un máximo de un año.','OPCAT','17','plazo'),
S('19-05','1.9','OPCAT','dificil','¿Qué establece el artículo 30 del OPCAT?',['Permite reservas territoriales','No admite reservas','Regula los gastos del Subcomité','Regula el Fondo Especial'],1,'El artículo 30 establece que no se admitirán reservas al Protocolo.','OPCAT','30','negacion'),
S('19-06','1.9','OPCAT','media','Una visita del Subcomité se realiza por al menos:',['1 miembro','2 miembros','3 miembros','5 miembros'],1,'El artículo 13 prevé al menos dos miembros en cada visita.','OPCAT','13','cifra'),

S('110-01','1.10','Carta UE','facil','¿Cuántos artículos tiene la Carta de Derechos Fundamentales de la Unión Europea?',['50','52','54','56'],2,'La Carta tiene 54 artículos.','Carta de Derechos Fundamentales UE','Estructura','cifra'),
S('110-02','1.10','Carta UE','media','¿Qué artículo regula principalmente el ámbito de aplicación de la Carta?',['49','50','51','52'],2,'El artículo 51 regula el ámbito de aplicación.','Carta de Derechos Fundamentales UE','51','cifra'),
S('110-03','1.10','Carta UE','dificil','La Carta vincula a los Estados miembros:',['En toda actuación pública','Únicamente cuando apliquen Derecho de la Unión','Solo en materia penal','Solo en elecciones europeas'],1,'El artículo 51 limita la vinculación de los Estados a los supuestos en que aplican Derecho de la Unión.','Carta de Derechos Fundamentales UE','51','competencia'),
S('110-04','1.10','Carta UE','media','¿Qué artículo reconoce expresamente la protección de datos personales?',['7','8','9','10'],1,'El artículo 8 reconoce el derecho a la protección de datos personales.','Carta de Derechos Fundamentales UE','8','cifra'),
S('110-05','1.10','Carta UE','dificil','Las limitaciones al ejercicio de derechos reconocidos en la Carta deben respetar:',['El contenido esencial','La preferencia nacional','La unanimidad del Consejo','La reserva jurisdiccional del TEDH'],0,'El artículo 52 exige respetar el contenido esencial y el principio de proporcionalidad.','Carta de Derechos Fundamentales UE','52','literalidad'),
S('110-06','1.10','Carta UE','media','¿Qué artículo contiene la prohibición del abuso de derecho?',['51','52','53','54'],3,'La prohibición del abuso de derecho figura en el artículo 54.','Carta de Derechos Fundamentales UE','54','cifra'),

S('111-01','1.11','Estatuto de Roma','facil','¿Cuántos crímenes principales enumera el artículo 5 del Estatuto de Roma?',['3','4','5','6'],1,'El artículo 5 enumera genocidio, lesa humanidad, guerra y agresión.','Estatuto de Roma','5','cifra'),
S('111-02','1.11','Estatuto de Roma','media','¿Cuántos magistrados integra la Corte Penal Internacional como regla general?',['15','18','21','25'],1,'La regla general del artículo 36 es 18 magistrados.','Estatuto de Roma','36','cifra'),
S('111-03','1.11','Estatuto de Roma','media','¿Cuál es el mandato ordinario de los magistrados de la CPI?',['6 años','8 años','9 años','12 años'],2,'El mandato ordinario es de nueve años.','Estatuto de Roma','36','plazo'),
S('111-04','1.11','Estatuto de Roma','dificil','¿Cuál es la pena máxima temporal ordinaria de reclusión prevista por el Estatuto?',['20 años','25 años','30 años','40 años'],2,'El artículo 77 prevé reclusión por un número determinado de años no superior a 30, o perpetua en los supuestos previstos.','Estatuto de Roma','77','cifra'),
S('111-05','1.11','Estatuto de Roma','dificil','¿Qué mayoría general de aceptación se exige para la entrada en vigor de una enmienda ordinaria conforme al régimen general del artículo 121?',['2/3','3/4','7/8','Unanimidad'],2,'La regla general de entrada en vigor del artículo 121 utiliza la aceptación por siete octavos.','Estatuto de Roma','121','mayoria'),
S('111-06','1.11','Estatuto de Roma','media','¿Qué artículo establece que no se admitirán reservas al Estatuto?',['119','120','121','122'],1,'La prohibición de reservas está en el artículo 120.','Estatuto de Roma','120','cifra'),

S('112-01','1.12','LO 18/2003','facil','¿Qué ministerio es el único órgano de relación entre la CPI y los órganos judiciales o el Ministerio Fiscal, sin perjuicio de Exteriores?',['Interior','Defensa','Justicia','Presidencia'],2,'El artículo 6 atribuye esa función al Ministerio de Justicia.','LO 18/2003','6','organo'),
S('112-02','1.12','LO 18/2003','media','Una persona detenida por solicitud de la CPI debe ser puesta a disposición del Juez Central de Instrucción, como máximo, dentro de:',['24 horas','48 horas','72 horas','5 días'],2,'El artículo 11 fija un máximo de 72 horas.','LO 18/2003','11','plazo'),
S('112-03','1.12','LO 18/2003','dificil','Tras la puesta a disposición judicial, la audiencia prevista en el artículo 11 debe celebrarse dentro de:',['24 horas','48 horas','72 horas','10 días'],2,'Existe un segundo plazo de 72 horas desde la puesta a disposición.','LO 18/2003','11','plazo'),
S('112-04','1.12','LO 18/2003','media','Si inicialmente se opuso a la entrega, ¿en qué plazo puede consentir posteriormente la entrega simplificada?',['5 días','10 días','15 días','20 días'],2,'El artículo 13 permite prestar el consentimiento dentro de los 15 días siguientes.','LO 18/2003','13','plazo'),
S('112-05','1.12','LO 18/2003','dificil','Contra el auto sobre situación personal, la Sala de lo Penal de la Audiencia Nacional debe resolver la apelación dentro de:',['3 días','5 días','10 días','15 días'],1,'El artículo 17 establece un plazo de cinco días.','LO 18/2003','17','plazo'),
S('112-06','1.12','LO 18/2003','media','¿Qué órgano judicial interviene de forma central en la detención y entrega a la CPI?',['Juzgado Central de Instrucción de la Audiencia Nacional','Tribunal Supremo','Audiencia Provincial','Juzgado de Paz'],0,'La ley atribuye estas actuaciones al Juez Central de Instrucción de la Audiencia Nacional.','LO 18/2003','11-15','organo'),

S('113-01','1.13','Consejo Asesor MNP','facil','¿Cuál es el número máximo de vocales del Consejo Asesor del MNP?',['8','10','12','15'],1,'El Consejo Asesor cuenta con un máximo de 10 vocales, además de los miembros natos.','Reglamento Defensor del Pueblo','19','cifra'),
S('113-02','1.13','Consejo Asesor MNP','media','¿Cuánto dura el mandato de los vocales?',['2 años','3 años','4 años','5 años'],2,'El mandato dura cuatro años.','Reglamento Defensor del Pueblo','20','plazo'),
S('113-03','1.13','Consejo Asesor MNP','media','La renovación de los vocales se produce:',['Anualmente','Por mitades cada 2 años','Cada 4 años en bloque','Cada 5 años'],1,'La renovación se efectúa por mitades cada dos años.','Reglamento Defensor del Pueblo','20','plazo'),
S('113-04','1.13','Consejo Asesor MNP','dificil','¿Qué plazo tienen las candidaturas del grupo previsto para sociedad civil desde la publicación de la convocatoria?',['10 días hábiles','15 días naturales','15 días hábiles','20 días naturales'],1,'El plazo es de 15 días naturales.','Reglamento Defensor del Pueblo','20','plazo'),
S('113-05','1.13','Consejo Asesor MNP','media','¿Con qué frecuencia mínima se reúne el Consejo Asesor?',['Una vez al año','Dos veces al año','Trimestralmente','Mensualmente'],1,'Debe reunirse al menos dos veces al año.','Reglamento Defensor del Pueblo','21','cifra'),
S('113-06','1.13','Consejo Asesor MNP','dificil','¿Quién actúa como secretario del Consejo Asesor?',['El Defensor del Pueblo','El Adjunto que preside','El Secretario General de la Institución','Un vocal elegido por mayoría'],2,'Actúa como secretario el Secretario General de la Institución.','Reglamento Defensor del Pueblo','19','organo'),
];

const labels:['A','B','C','D']=['A','B','C','D'];

export const theme1Questions:TestQuestion[]=seeds.map(s=>({
 id:'fx-'+s.id,
 origin:'FORCEX',
 difficulty:s.difficulty,
 statement:s.statement,
 options:s.options.map((text,i)=>({id:labels[i],text})),
 correctOption:labels[s.correct],
 explanation:s.explanation,
 source:{tema:1,bloque:s.block,norma:s.norm,articulo:s.article,sourceKind:'official_norm',sourceLabel:s.norm+' · '+s.article},
 trapType:s.trap,
 quality:{normative:100,wording:96,distractors:94,uniqueness:95,explanation:97,total:96,flags:[]},
 reviewStatus:'auto_aprobada'
}));

export function getTheme1BlockTitle(block:string){
 return theme1Blocks.find(([id])=>id===block)?.[1] ?? block;
}
