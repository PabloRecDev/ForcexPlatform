# Tema 5 — auditoría de contenido y lector

Fecha: 04/10/2026. Referencia inicial: main `3bc800cfe8f7126ed4776278cae2463c0cf17ebd`.

## Alcance y fuentes

Los 14 bloques cubren los 252 artículos del perímetro de `TEMA5_SCOPE_MASTER.md`: TUE 1–55 y los tramos seleccionados del TFUE. Cada artículo conserva todos sus párrafos normativos; las notas, claves de examen y trampas aparecen separadas. Se comprobó la igualdad del texto de cada artículo con la extracción oficial, normalizando espacios y excluyendo encabezados estructurales y firmas. No se incorporan capítulos del TFUE excluidos del programa.

Programa: [temario oficial actualizado](https://web.guardiacivil.es/export/sites/guardiaCivil/documentos/pdfs/2024/TEMARIO_INGRESO_GC_ACTUALIZADO_2024.pdf).

Texto de artículos y protocolos: [BOE, versiones consolidadas del TUE y TFUE, DOUE-Z-2016-70015](https://www.boe.es/buscar/doc.php?id=DOUE-Z-2016-70015). La transcripción procede de esta fuente; no se presenta como una descarga íntegra de la consolidación EUR-Lex de 2025.

Se consultaron los dos benchmarks privados identificados en el scope master para contrastar cobertura y puntos de examen. No se incorpora redacción editorial privada. La literalidad oficial prevalece ante discrepancias, incluida la situación de San Bartolomé frente a Mayotte.

## Distribución verificada

| Bloque | Artículos | Ejercicios | Opción múltiple |
|---|---:|---:|---:|
| 5.1 | 12 | 11 | 4 |
| 5.2 | 8 | 10 | 4 |
| 5.3 | 21 | 10 | 4 |
| 5.4 | 5 | 8 | 4 |
| 5.5 | 9 | 10 | 4 |
| 5.6 | 17 | 10 | 4 |
| 5.7 | 20 | 8 | 4 |
| 5.8 | 22 | 8 | 4 |
| 5.9 | 23 | 10 | 4 |
| 5.10 | 11 | 8 | 4 |
| 5.11 | 8 | 8 | 4 |
| 5.12 | 59 | 10 | 4 |
| 5.13 | 13 | 10 | 10 |
| 5.14 | 24 | 10 | 10 |
| **Total** | **252** | **131** | **68** |

## Correcciones y distinciones

- Comisión: la regla de dos tercios del art. 17 TUE se distingue de la decisión de mantener un miembro por Estado.
- Art. 252 TFUE: ocho abogados generales en la literalidad; once desde la aplicación de la Decisión 2013/336/UE.
- Tribunal General: composición efectiva de dos jueces por Estado y transferencia de determinadas cuestiones prejudiciales desde octubre de 2024. Contraste: [ficha oficial del TJUE](https://european-union.europa.eu/institutions-law-budget/institutions-and-bodies/search-all-eu-institutions-and-bodies/court-justice-european-union-cjeu_es) y [actividad judicial de 2024](https://curia.europa.eu/panorama/2024/es/judicial-activity.html).
- Art. 45.4 TFUE: se diferencia su tenor literal de la interpretación restrictiva de la excepción para empleos en la Administración pública.
- Protocolos 1 y 2: votos parlamentarios, plazo de ocho semanas y umbrales de revisión de subsidiariedad. Protocolo 10: criterios de capacidades, despliegue y evaluación de la cooperación estructurada permanente.
- Art. 354 TFUE: se explicitan las mayorías y la exclusión del Estado afectado.
- Reino Unido en la literalidad histórica no se presenta como Estado miembro actual.

## Implementación y control

Contenido canónico en `lib/tema5`, sin reescrituras de auditoría en runtime. Los ejercicios del lector y el banco del generador comparten `lib/tema5/questions.ts`; no existen dos versiones de la misma pregunta. Las 68 preguntas tienen cuatro opciones distintas, respuesta correcta, explicación y referencia. La puntuación administrativa de calidad queda pendiente de rúbrica: no se inventan métricas.

Subrayado ampliado para el vocabulario de UE en artículos, notas, matrices y repasos. Verde: sujeto; dorado: cifra, plazo y mayoría; rojo: condición, excepción y negación; azul: término jurídico. El reconocimiento de frases respeta límites de palabra para evitar marcar fragmentos ajenos.

Pruebas: compilación de producción; cobertura canónica de todos los tramos; navegación 5.1–5.14; comprobación y reintento de respuestas; banco y retorno al artículo; legibilidad de opciones de al menos 14 px; ausencia de desbordamiento y contención de tarjetas en móvil; regresión de Temas 2–4 y contrato visual común. Capturas de artículos en escritorio/móvil y de los 14 checkpoints móviles inspeccionadas.

## Publicación

El resultado local y el estado del workflow de este commit son comprobaciones separadas del despliegue. La acción de GitHub valida el proyecto y no contiene un paso de Hostinger. La comprobación de la ruta pública de Hostinger devolvió HTTP 504 en este entorno. No se certifica que Hostinger sirva esta versión hasta que se despliegue y se compruebe allí.
