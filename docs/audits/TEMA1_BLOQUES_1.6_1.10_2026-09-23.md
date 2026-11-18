# Auditoría normativa — Tema 1, bloques 1.6 a 1.10

Fecha de control: 2026-09-23.

## Criterio aplicado

Se aplica `docs/FORCEX_PROMPT_MAESTRO.md`: fuente de verdad normativa oficial, cobertura artículo/apartado, precisión de verbos jurídicos, cifras, plazos, mayorías, excepciones, negaciones y remisiones. Las referencias comerciales privadas, si existen en el entorno de trabajo, son únicamente benchmark interno y no son fuente editorial ni deben aparecer en producto.

Fuentes institucionales contrastadas en esta pasada:

- PIDCP: texto oficial OHCHR / Naciones Unidas, 53 artículos.
- Consejo de Derechos Humanos: Resolución A/RES/60/251 de la Asamblea General, 16 párrafos operativos.
- Convención contra la Tortura: texto oficial OHCHR / Naciones Unidas, 33 artículos.
- OPCAT: texto oficial OHCHR / Naciones Unidas, 37 artículos.
- Carta de los Derechos Fundamentales de la UE: EUR-Lex, 2012/C 326/02, 54 artículos, estado jurídico vigente.

## 1.6 — PIDCP

Estado: cobertura estructural alta. La página recorre las seis Partes y los 53 artículos, incluida la arquitectura del Comité y los procedimientos interestatales.

Controles de examen verificados:

- Art. 4.2: lista no suspendible = arts. 6, 7, 8.1, 8.2, 11, 15, 16 y 18; el art. 8.3 no forma parte de esa lista.
- Comité: 18 miembros; mandato ordinario de 4 años.
- Art. 39: quórum de 12 miembros y decisiones por mayoría de presentes.
- Art. 41: mecanismo condicionado a declaraciones de reconocimiento de competencia; debe conservarse la secuencia de plazos y comunicaciones sin simplificarla.
- Art. 42: Comisión ad hoc de conciliación de 5 personas; si no hay acuerdo sobre composición en 3 meses, elección por voto secreto y mayoría de dos tercios del Comité respecto de los miembros no acordados; informe en el máximo previsto por el Pacto.
- Art. 49: entrada en vigor vinculada al depósito del 35.º instrumento y plazo de 3 meses.

Criterio editorial: mantener completos los apartados de los arts. 41 y 42; son zona de alto riesgo de test por acumulación de sujetos, plazos y mayorías.

## 1.7 — Consejo de Derechos Humanos

Estado: buena cobertura de los 16 párrafos operativos de A/RES/60/251. Debe estudiarse por párrafo operativo, no como si fueran artículos.

Controles verificados:

- Párrafo 1: sede en Ginebra; órgano subsidiario de la Asamblea General; sustitución de la Comisión; revisión del estatuto a los 5 años.
- Párrafo 5: conservar separadas las funciones a–j. EPU basado en información objetiva y fidedigna; universalidad e igualdad de trato; mecanismo cooperativo; diálogo interactivo; participación plena del país examinado; complementa y no duplica órganos de tratados.
- Párrafo 6: revisión de mandatos/mecanismos dentro de 1 año desde la primera sesión.
- Párrafo 7: 47 Estados; elección directa e individual por votación secreta por mayoría de los miembros de la Asamblea General; reparto 13 África, 13 Asia, 6 Europa oriental, 8 América Latina y Caribe, 7 Europa occidental y otros; mandato 3 años; no reelección inmediata tras 2 mandatos consecutivos.
- Párrafo 8: suspensión por dos tercios de miembros presentes y votantes ante violaciones graves y sistemáticas.
- Párrafo 10: mínimo 3 periodos ordinarios/año, uno principal; total mínimo 10 semanas; extraordinaria a solicitud de un miembro con apoyo de un tercio.
- Párrafos 13–16: mantener fechas y reglas transitorias separadas de las reglas permanentes.

Corrección técnica detectada: el componente `Point` usa actualmente anclas `art-*`, mientras el enlace profundo desde los tests trata este bloque como párrafos (`par-*`). Esto debe unificarse para que la retro de test aterrice exactamente en el párrafo operativo correspondiente. No es un problema normativo, pero sí funcional y debe corregirse en la siguiente edición de la página.

Corrección editorial detectada: en el párrafo 4 debe evitarse atribuir al propio párrafo una enumeración de categorías de derechos que no forma parte de su mandato operativo literal. La regla central del párrafo 4 son universalidad, imparcialidad, objetividad, no selectividad, diálogo internacional constructivo y cooperación.

## 1.8 — Convención contra la Tortura

Estado: cobertura estructural alta de las tres Partes y 33 artículos.

Controles verificados:

- Art. 1: definición exige intencionalidad, dolor/sufrimiento grave, finalidad y vínculo con funcionario/persona en funciones públicas por acción, instigación, consentimiento o aquiescencia; exclusión de sufrimientos derivados únicamente de sanciones legítimas o inherentes/incidentales a ellas.
- Art. 2: prohibición absoluta; ninguna circunstancia excepcional y ninguna orden superior justifican tortura.
- Art. 3: prohibición de expulsar, devolver o extraditar ante razones fundadas de riesgo de tortura.
- Arts. 5–9: distinguir jurisdicción, aseguramiento de presencia, obligación de someter a autoridades si no se extradita, extradición y auxilio judicial.
- Art. 15: regla de exclusión probatoria y única excepción para probar que la declaración fue formulada contra persona acusada de tortura.
- Art. 16: remisión específica a obligaciones de arts. 10, 11, 12 y 13 para otros malos tratos.
- Comité: 10 expertos; mandato 4 años; quórum 6.
- Art. 27: entrada en vigor el trigésimo día tras el 20.º instrumento; para ratificaciones/adhesiones posteriores, trigésimo día desde su propio depósito.
- Art. 28: declaración de no reconocimiento de la competencia del art. 20 y posibilidad de retirada.

Prioridad editorial: los arts. 20–22 deben permanecer desglosados por procedimiento, requisitos de competencia, confidencialidad y comunicaciones; no convertirlos en un resumen narrativo.

## 1.9 — OPCAT

Estado: cobertura estructural alta de las siete Partes y 37 artículos.

Controles verificados:

- Art. 4: concepto amplio de lugar de privación de libertad; incluye institución pública o privada cuando no se puede salir libremente por orden de autoridad judicial, administrativa u otra autoridad pública.
- Art. 5: 10 miembros inicialmente y 25 después de la 50.ª ratificación o adhesión; no dos miembros de la misma nacionalidad.
- Art. 6: hasta 2 candidatos; invitación al menos 5 meses antes y plazo de 3 meses para candidaturas.
- Art. 7: reuniones bienales; quórum de dos tercios de Estados Partes; voto secreto; mayor número de votos y mayoría absoluta de representantes presentes y votantes.
- Art. 8: regla de vacante y plazo de 6 semanas para objeciones.
- Art. 9: mandato 4 años y una reelección si vuelve a presentarse candidatura.
- Art. 10: Mesa 2 años, reelegible; quórum mitad más uno; decisiones por mayoría de presentes; sesiones privadas.
- Art. 13: visitas por al menos 2 miembros; expertos de lista; hasta 5 expertos nacionales propuestos por cada Estado Parte.
- Art. 14.2: oposición a visita concreta solo por motivos urgentes y apremiantes de defensa nacional, seguridad pública, catástrofe natural o disturbios graves que impidan temporalmente la visita; un estado de excepción declarado, por sí solo, no basta.
- Art. 17: establecimiento/designación/mantenimiento de uno o varios MNP como máximo un año después de entrada en vigor o ratificación/adhesión, según corresponda.
- Art. 30: no se admiten reservas.

Prioridad editorial: mantener íntegra la diferencia entre mandato del Subcomité (arts. 11–16) y mandato/garantías de los mecanismos nacionales (arts. 17–23).

## 1.10 — Carta de los Derechos Fundamentales de la UE

Estado: cobertura estructural alta de los siete Títulos y 54 artículos. EUR-Lex mantiene el texto 2012/C 326/02 como vigente.

Controles verificados:

- Títulos: I Dignidad (1–5), II Libertades (6–19), III Igualdad (20–26), IV Solidaridad (27–38), V Ciudadanía (39–46), VI Justicia (47–50), VII disposiciones generales (51–54).
- Art. 8: tratamiento leal, fines concretos, consentimiento u otro fundamento legítimo, acceso/rectificación y control por autoridad independiente.
- Art. 19: expulsiones colectivas prohibidas; no devolución/expulsión/extradición ante grave riesgo de pena de muerte, tortura o penas/tratos inhumanos o degradantes.
- Art. 41: buena administración: imparcialidad, equidad y plazo razonable; audiencia, acceso al expediente respetando intereses legítimos de confidencialidad y secreto profesional/comercial, motivación, reparación y régimen lingüístico.
- Art. 51: instituciones, órganos y organismos de la Unión respetando subsidiariedad; Estados miembros únicamente cuando apliquen Derecho de la Unión; la Carta no amplía competencias de la Unión.
- Art. 52: toda limitación debe estar establecida por ley, respetar contenido esencial y proporcionalidad; reglas específicas para derechos correspondientes al CEDH, derechos derivados de Tratados, principios y tradiciones constitucionales comunes.
- Art. 53: nivel de protección.
- Art. 54: prohibición del abuso de derecho.

Prioridad editorial: arts. 51–54 son zona crítica y no deben quedar reducidos a una frase por artículo.

## Incidencias transversales y siguiente control

1. No se ha validado despliegue en Hostinger en esta auditoría; por tanto no se afirma que estos cambios estén desplegados.
2. Las páginas 1.6–1.10 ya presentan una cobertura sustantiva muy superior a un resumen, pero la siguiente pasada de edición debe corregir en 1.7 el ancla `art-*`/`par-*` y depurar la frase añadida al párrafo operativo 4.
3. Debe mantenerse una comprobación separada del perímetro exacto del programa oficial de la convocatoria de Cabos y Guardias vigente en 2026 antes de cerrar editorialmente el Tema 1 completo; esta pasada ha verificado principalmente el contenido contra las normas oficiales de cada bloque.
4. No se han introducido nombres de academias ni referencias comerciales en contenido de alumno.
