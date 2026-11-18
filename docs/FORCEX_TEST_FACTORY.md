# ForceX Test Factory

## Objetivo

Construir un banco de preguntas que pueda crecer a miles de ítems sin convertir la revisión humana en un cuello de botella. La prioridad no es el volumen: es la trazabilidad normativa, la calidad de los distractores, la originalidad y la utilidad real para aprobar.

## Dos sistemas separados

### 1. Question Factory
Genera preguntas ForceX originales a partir de unidades normativas testables.

La unidad mínima no es “un artículo”, sino un **hecho examinable**:

- sujeto u órgano competente;
- verbo jurídico;
- definición;
- cifra;
- plazo;
- mayoría;
- composición;
- excepción;
- negación;
- condición;
- remisión;
- comparación con otro artículo o norma;
- término literal poco habitual.

Cada hecho genera una o varias preguntas, con límite de variantes para evitar duplicados.

### 2. Sentinel QA
Revisa automáticamente cada pregunta antes de que llegue a un humano.

Controles obligatorios:

1. **Normativo**: la respuesta correcta debe estar soportada por la fuente oficial asociada.
2. **Unicidad**: una sola respuesta correcta.
3. **Distractores**: plausibles, homogéneos y jurídicamente cercanos; nunca absurdos.
4. **Redacción**: sin dobles negaciones innecesarias, pistas gramaticales ni longitud que delate la correcta.
5. **Literalidad**: conserva términos jurídicos cuando sean testables.
6. **Originalidad**: evita preguntas demasiado similares entre sí.
7. **Cobertura**: controla que no se generen 80 preguntas de un artículo fácil y 2 de uno importante.
8. **Distribución de respuestas**: evita patrones A-A-A-A o sesgos sostenidos.
9. **Vigencia**: cualquier cambio normativo manda las preguntas afectadas a revisión.
10. **Riesgo editorial**: una incidencia crítica implica rechazo automático.

## Dificultad

### Fácil · verde
Reconocimiento directo de una regla, definición, cifra o sujeto sin cruce entre normas.

### Media · naranja
Obliga a distinguir conceptos próximos, combinar dos datos del mismo artículo o detectar un distractor tomado de otro artículo relacionado.

### Difícil · roja
Cruza artículos, excepciones, mayorías, sujetos o plazos muy próximos; usa literalidad fina; exige discriminar entre normas del mismo tema. Nunca se hace difícil por redacción confusa.

La dificultad inicial es editorial. Cuando haya suficientes alumnos, se recalibra con datos reales: porcentaje de acierto, tiempo de respuesta y calidad de los distractores.

## Triage automático

- 94–100 y sin incidencias: **autoaprobada**.
- 90–93 y como máximo una incidencia menor: **autoaprobada**.
- 78–89: **revisión humana**.
- menos de 78: **rechazada**.
- incidencia crítica normativa o de vigencia: **rechazada**.

Meta operativa: que solo llegue a revisión humana el 5–12 % del banco.

## Preguntas oficiales

Nunca se reescriben.

Metadatos mínimos:
- año;
- convocatoria;
- modelo;
- número;
- texto literal;
- cuatro opciones;
- respuesta de plantilla oficial;
- fuente documental;
- bloque/artículo relacionado;
- estado de verificación.

Etiqueta visible propuesta:

**OFICIAL · 2023 · 1A · P. 37**

Solo se muestra cuando el examen y la plantilla están verificados.

## Sello en el temario

Un artículo puede mostrar un distintivo discreto cuando exista una pregunta oficial vinculada.

Ejemplo:
**OFICIAL 2023 · 1A**

En web, el sello enlaza a “Ver preguntas oficiales de este artículo”.
En Word/PDF, funciona como referencia editorial, sin interrumpir el estudio.

## Flujo de 1.500 preguntas

1. Extraer matriz de hechos examinables del Tema 1.
2. Asignar cobertura objetivo por bloque y por dificultad.
3. Generar lotes pequeños.
4. Ejecutar Sentinel QA.
5. Descartar duplicados y preguntas con riesgo.
6. Pasar únicamente la cola de baja confianza a revisión humana.
7. Publicar solo ítems aprobados.
8. Recalibrar dificultad con datos reales de alumnos.

No se generan 1.500 preguntas en una sola llamada. Se producen por lotes, con controles entre etapas.

## Métricas de calidad del banco

- cobertura por artículo;
- porcentaje fácil/media/difícil;
- porcentaje autoaprobado;
- porcentaje rechazado;
- duplicidad semántica;
- antigüedad de la revisión normativa;
- dispersión de respuesta correcta A/B/C/D;
- tasa de acierto por pregunta;
- poder discriminativo;
- tiempo mediano de respuesta;
- distractores nunca elegidos;
- artículos sin preguntas oficiales;
- artículos con alta frecuencia histórica.

## Objetivo de producto

El alumno no debe percibir “preguntas generadas”. Debe percibir un banco editorial coherente, exigente y trazable.

El administrador no debe revisar 1.500 preguntas. Debe revisar únicamente las que el sistema no pueda aprobar con suficiente confianza.
