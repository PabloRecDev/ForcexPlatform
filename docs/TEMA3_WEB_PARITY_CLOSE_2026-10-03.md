# Tema 3 — Cierre de paridad académica-web · 2026-10-03

Estado: RESUELTO

Este documento cierra los hallazgos de `docs/TEMA3_REAUDIT_2026-10-03.md`.

## Problema detectado

La primera integración web del Tema 3 comprimía de forma sustantiva los documentos académicos y no presentaba homogéneamente todas las secciones exigidas por `docs/FORCEX_PROMPT_MAESTRO.md`.

## Corrección aplicada

Se ha reconstruido la presentación web del Tema 3 con un patrón único ForceX orientado a bloques extensos, análogo al utilizado en Tema 1 y compatible visualmente con Tema 2.

### Fuente y renderizado
- `lib/tema3/content.ts`: fuente sustantiva web estandarizada de los ocho bloques.
- `components/ForcexThemeBlockPage.tsx`: lector editorial compartido de los ocho bloques.

### Rutas
- `/app/temario/tema-3` — 3.1.
- `/app/temario/tema-3/3-2` — 3.2.
- `/app/temario/tema-3/3-3` — 3.3.
- `/app/temario/tema-3/3-4` — 3.4.
- `/app/temario/tema-3/3-5` — 3.5.
- `/app/temario/tema-3/3-6` — 3.6.
- `/app/temario/tema-3/3-7` — 3.7.
- `/app/temario/tema-3/3-8` — 3.8.

## Estándar editorial restaurado

Todos los bloques muestran:
- índice general de ocho bloques;
- norma y rango;
- desarrollo en orden normativo;
- sujetos/órganos, cifras/plazos, excepciones y literalidad mediante el código de colores ForceX;
- `DATO DE EXAMEN` cuando procede;
- `TRAMPA DE TEST` cuando procede;
- `NO CONFUNDAS` cuando procede;
- `VOCABULARIO QUE PUEDE CAER`;
- comparativas útiles;
- `MATRIZ DE NÚMEROS`;
- `REPASO DE EXAMEN`;
- preguntas de comprobación dentro de la teoría;
- navegación bloque anterior/siguiente.

## Correcciones de literalidad

- Se distingue la denominación histórica que conserva la Ley 31/1995 para el antiguo Instituto de Seguridad e Higiene de la denominación jurídica actual INSST.
- El art. 54 LPRL conserva el dato de que existe una remisión histórica y se explica su lectura actual, evitando sustituir silenciosamente el tenor legal por una paráfrasis moderna.
- Se diferencia expresamente el art. 15 LPRL —9 principios— del art. 3 bis del RD 179/2005 —10 principios tras la reforma de 2026—.
- El art. 6 del RD 179/2005 se enseña en su redacción vigente de 2026.

## Compatibilidad

`components/Tema3LegacyHashRedirect.tsx` mantiene operativos los enlaces profundos antiguos y los dirige al nuevo bloque correspondiente.

## QA final

Commit principal auditado: `8bddce006e5b1860f44432508115bb821b0ff2c8`.
Workflow: `37111224018`.

Resultado:
- build Next.js: SUCCESS;
- 8 rutas de Tema 3 generadas: SUCCESS;
- Playwright Tema 2: SUCCESS;
- Playwright Tema 3 escritorio: SUCCESS;
- Playwright Tema 3 móvil: SUCCESS;
- navegación entre los ocho bloques: SUCCESS;
- artículos 46–52 como DEROGADOS: verificados;
- art. 3 bis y art. 6 reformado en 2026: verificados;
- overflow horizontal: no detectado;
- capturas de 3.1 escritorio y 3.7 móvil: revisadas visualmente y correctas.

## Producción Hostinger

No se afirma observación directa del deployment público de Hostinger. El endpoint público conocido no resulta accesible desde el verificador externo utilizado. La validación de este cierre corresponde al código de `main`, build de producción, E2E y capturas generadas por el propio CI.

## Resultado

Los hallazgos de paridad académica-web de la reauditoría quedan resueltos. Tema 3 queda cerrado en contenido, arquitectura web y QA y puede darse paso al Tema 4 sin dejar pendiente una tercera forma distinta de presentar el temario.
