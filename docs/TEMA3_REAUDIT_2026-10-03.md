# Tema 3 — Reauditoría integral 2026-10-03

Estado: REABIERTO PARA CORRECCIÓN DE PARIDAD ACADÉMICA-WEB

## Motivo
Se ha reauditorado el Tema 3 completo contra `docs/FORCEX_PROMPT_MAESTRO.md`, la estructura académica de los bloques, la integración web, el banco de preguntas, las pruebas E2E, el estado de `main` y las fuentes oficiales vigentes.

La conclusión es que el perímetro, la vigencia normativa, la arquitectura técnica y el CI están correctamente encaminados, pero la versión publicada en `app/app/temario/tema-3/page.tsx` no conserva todo el contenido sustantivo de los bloques académicos. Por tanto, no cumple todavía de forma íntegra la regla del prompt maestro de fuente maestra única ni el estándar de profundidad.

## 1. Perímetro oficial
VERIFICADO.

El Tema 3 mantiene:
- Ley 31/1995: capítulos I, II, III, VI y VII.
- Real Decreto 67/2010 completo.
- Real Decreto 179/2005 completo.

## 2. Vigencia normativa
VERIFICADO.

- Ley 31/1995: texto consolidado con última actualización publicada el 09/04/2026.
- RD 67/2010: texto consolidado con última actualización publicada el 24/12/2014.
- RD 179/2005: texto consolidado con última actualización publicada el 06/02/2026.
- Reforma 2026 del RD 179/2005 integrada: nuevo art. 3 bis y nueva redacción del art. 6.

## 3. Prompt maestro — requisitos que sí se cumplen
- programa oficial fijado;
- normativa consolidada identificada;
- benchmarks privados usados como control interno y no visibles al alumno;
- división pedagógica en 8 subbloques;
- identificación de artículos derogados;
- código visual ForceX presente en la página;
- banco inicial de preguntas con cuatro opciones, explicación y referencia;
- enlaces profundos diferenciados por norma;
- build y Playwright correctos en el último cierre técnico.

## 4. Prompt maestro — incumplimientos detectados

### 4.1 Paridad entre fuente académica y web
El prompt exige que Word/PDF/Web procedan de una fuente maestra única y que las diferencias sean de presentación, no de contenido sustantivo.

No se cumple actualmente.

Ejemplo:
- `docs/TEMA3_BLOCK_3_1.md` desarrolla las ocho definiciones del art. 4 una por una, con literalidades, trampas y comparativa.
- `app/app/temario/tema-3/page.tsx` reduce el art. 4 a una enumeración de las ocho definiciones y unas pocas ideas de cierre.

El mismo patrón de compresión aparece en los restantes bloques.

### 4.2 Profundidad artículo por artículo
El prompt prohíbe resumir artificialmente y exige mantener listas, apartados, excepciones, condiciones, sujetos, verbos jurídicos y remisiones cuando puedan generar pregunta.

La página web actual funciona más como resumen de estudio que como temario definitivo autosuficiente.

### 4.3 Estructura obligatoria por bloque
El prompt exige para cada bloque:
- mapa interno;
- vocabulario que puede caer;
- datos de examen;
- trampas;
- no confundas;
- comparativas;
- preguntas de comprobación;
- matriz de números;
- repaso final del bloque.

La página web no reproduce de forma sistemática esas secciones en cada uno de los 8 subbloques.

### 4.4 Inconsistencia dentro de los propios documentos académicos
No todos los archivos `TEMA3_BLOCK_3_X.md` contienen exactamente todas las secciones obligatorias del prompt.

Ejemplos comprobados:
- 3.2 sí contiene `VOCABULARIO QUE PUEDE CAER`, matriz y `REPASO DE EXAMEN`.
- 3.3 contiene comparativas, matriz y banco, pero no una sección explícita de vocabulario ni un `REPASO DE EXAMEN` con la estructura completa exigida.
- 3.4 y 3.8 presentan la misma falta de uniformidad editorial.

### 4.5 Preguntas durante el estudio
Existe banco de preguntas en Tests, pero la página teórica del Tema 3 no incorpora de forma sistemática las preguntas de comprobación dentro del estudio de cada bloque, pese a que el prompt lo exige.

### 4.6 Literalidad y denominaciones
Debe reforzarse el tratamiento de literalidad cuando el texto consolidado conserva denominaciones históricas pero otra norma ordena entenderlas con la denominación actual.

Caso relevante:
- la Ley 31/1995 conserva en su literalidad `Instituto Nacional de Seguridad e Higiene en el Trabajo`;
- las referencias del ordenamiento se entienden realizadas al actual `Instituto Nacional de Seguridad y Salud en el Trabajo, O.A., M.P.` por RD 787/2020.

ForceX debe enseñar las dos capas: literalidad que puede aparecer en test + denominación jurídica actual.

### 4.7 Artículo 54 LPRL
La web ha generalizado la remisión del art. 54 a la legislación de contratación pública aplicable. Para un producto orientado a literalidad de examen conviene conservar también la redacción formal del texto consolidado y explicar que su remisión histórica se refiere a una ley sustituida, en vez de sustituir la literalidad por una formulación editorial moderna.

## 5. Banco de preguntas
Estado funcional: CORRECTO COMO BANCO INICIAL.

- 48 preguntas.
- 8 bloques.
- 6 preguntas por bloque.
- cuatro opciones;
- dificultad;
- explicación;
- fuente;
- deep-link.

Pendiente para estándar definitivo:
- ampliar cobertura para que las zonas densas del temario no queden representadas por una sola pregunta;
- revisar distribución de artículos/disposiciones y asegurar cobertura proporcional al riesgo de examen;
- incorporar preguntas de comprobación en la propia teoría, no solo en el generador externo.

## 6. Integración técnica
VERIFICADA.

- Tema 3 figura como disponible en `/app/temario`.
- Ruta `/app/temario/tema-3` existe.
- Tema 3 figura en `/app/tests`.
- TestRunner admite Tema 3.
- selector de 8 bloques operativo.
- deep-links distinguen `lprl-`, `rd67-` y `rd179-`.
- Playwright comprueba escritorio y móvil, navegación y ausencia de overflow horizontal.

## 7. CI
VERIFICADO.

Último `main` auditado antes de esta reauditoría: `721fa7bd5c700a0b99e61d954a739db1742f262a`.
El workflow de cierre asociado terminó en `success`, incluyendo build y smoke tests de Tema 2 y Tema 3.

## 8. Producción / Hostinger
NO CERTIFICADA DESDE ESTA REAUDITORÍA.

La integración en código y las capturas generadas por Playwright están verificadas. Sin embargo, las URL públicas conocidas de ForceX/Hostinger no son accesibles desde los verificadores externos usados en esta auditoría. Por tanto, no debe afirmarse que el deployment público actual ha sido observado directamente.

## 9. Estado real

El Tema 3 NO debe considerarse todavía `perfecto` ni `cerrado definitivo` según el Prompt Maestro.

Está:
- normativamente bien delimitado;
- actualizado en las reformas críticas;
- técnicamente integrado;
- funcional en build y pruebas;
- pero pendiente de una pasada de **paridad académica-web + homogeneización editorial de los 8 bloques**.

## 10. Criterio para volver a cerrarlo

Solo volver a marcar TEMA 3 como CERRADO cuando:
1. los 8 documentos académicos cumplan todas las secciones obligatorias del Prompt Maestro;
2. la web conserve el contenido sustantivo de esos documentos, no un resumen;
3. se incorporen comprobaciones de estudio dentro de los bloques;
4. se refuercen literalidades/remisiones sensibles;
5. se repita auditoría normativa;
6. build y E2E vuelvan a quedar verdes;
7. si es técnicamente posible, se observe también el deployment servido por Hostinger.