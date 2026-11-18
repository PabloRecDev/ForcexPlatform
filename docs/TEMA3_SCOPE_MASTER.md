# Tema 3 — Perímetro oficial y plan maestro de producción

Fecha de apertura: 2026-10-02  
Estado: CERRADO EN REPOSITORIO Y QA · paridad académica-web restaurada 2026-10-03

## Regla de producción

Este Tema 3 se produce conforme a `docs/FORCEX_PROMPT_MAESTRO.md`.

Jerarquía obligatoria:
1. programa oficial vigente de ingreso en la Escala de Cabos y Guardias;
2. normativa oficial vigente y consolidada;
3. material privado A como benchmark interno de foco test;
4. material privado B como benchmark interno de cobertura;
5. redacción, estructura, tablas, explicaciones, preguntas y diseño originales ForceX.

Las referencias privadas no aparecen en el contenido visible al alumno.

## Perímetro oficial confirmado

### A. Ley 31/1995, de 8 de noviembre
Perímetro ordinario del Tema 3:
- Capítulo I: arts. 1–4.
- Capítulo II: arts. 5–13.
- Capítulo III: arts. 14–29.
- Capítulo VI: art. 41.
- Capítulo VII: arts. 42–54.

Fuera del perímetro ordinario:
- Capítulo IV: arts. 30–32 bis.
- Capítulo V: arts. 33–40.
- disposiciones de la Ley, salvo remisión imprescindible para comprender un artículo incluido o evitar una confusión de examen.

Control de vigencia:
- texto consolidado revisado: última actualización publicada 09/04/2026;
- art. 3.4 suprimido;
- art. 42.2 derogado;
- art. 45 depurado conforme a su contenido vigente;
- arts. 46–52 representados expresamente como DEROGADOS;
- arts. 53–54 tratados como vigentes.

### B. Real Decreto 67/2010, de 29 de enero
Norma completa:
- arts. 1–11;
- DA 1.ª–11.ª;
- DT 1.ª–3.ª;
- DD única;
- DF 1.ª–3.ª;
- anexos I y II.

Texto consolidado revisado: última actualización publicada 24/12/2014.

### C. Real Decreto 179/2005, de 18 de febrero
Norma completa:
- arts. 1–16;
- art. 3 bis;
- DA 1.ª–7.ª;
- DD única;
- DF 1.ª–2.ª.

Texto consolidado revisado: última actualización publicada 06/02/2026.

### Reforma 2026
El Real Decreto 67/2026, de 4 de febrero:
- añade el art. 3 bis del RD 179/2005;
- modifica el art. 6.

La versión web integra directamente la normativa vigente y no enseña primero la versión antigua.

## Benchmarks privados

Se utilizaron únicamente para:
- detectar profundidad esperable;
- identificar literalidades, cifras, plazos, excepciones y zonas de examen;
- verificar cobertura.

No se copian explicaciones, preguntas, tablas, diseño ni estructura editorial de terceros y no se muestran referencias comerciales al alumno.

## Arquitectura ForceX definitiva

El programa oficial denomina al Tema 3 bloque único, pero la web lo divide pedagógicamente en 8 subbloques internos sin alterar el perímetro:

1. **3.1 — Ley 31/1995 · Conceptos y ámbito** — arts. 1–4.
2. **3.2 — Ley 31/1995 · Política preventiva** — arts. 5–13.
3. **3.3 — Ley 31/1995 · Derechos y obligaciones** — arts. 14–29.
4. **3.4 — Ley 31/1995 · Fabricantes, responsabilidades y sanciones** — art. 41 + arts. 42–54.
5. **3.5 — RD 67/2010 · AGE** — arts. 1–11.
6. **3.6 — RD 67/2010 · Disposiciones y anexos**.
7. **3.7 — RD 179/2005 · Prevención en Guardia Civil** — arts. 1–12 + art. 3 bis.
8. **3.8 — RD 179/2005 · Órganos, control y disposiciones** — arts. 13–16 + disposiciones.

## Arquitectura web definitiva

Para mantener coherencia con el patrón de Tema 1 y evitar una página monolítica artificial:
- `/app/temario/tema-3` → bloque 3.1;
- `/app/temario/tema-3/3-2` → bloque 3.2;
- `/app/temario/tema-3/3-3` → bloque 3.3;
- `/app/temario/tema-3/3-4` → bloque 3.4;
- `/app/temario/tema-3/3-5` → bloque 3.5;
- `/app/temario/tema-3/3-6` → bloque 3.6;
- `/app/temario/tema-3/3-7` → bloque 3.7;
- `/app/temario/tema-3/3-8` → bloque 3.8.

Todos los bloques utilizan `components/ForcexThemeBlockPage.tsx` como lector editorial compartido y `lib/tema3/content.ts` como fuente sustantiva común.

Cada bloque web contiene de forma homogénea:
- hero e índice de los ocho bloques;
- norma y rango;
- navegación lateral;
- desarrollo artículo/disposición por artículo;
- código de colores ForceX;
- DATO DE EXAMEN cuando procede;
- TRAMPA DE TEST cuando procede;
- NO CONFUNDAS cuando procede;
- VOCABULARIO QUE PUEDE CAER;
- comparativas cuando aportan valor;
- MATRIZ DE NÚMEROS;
- REPASO DE EXAMEN;
- PREGUNTAS DE COMPROBACIÓN;
- navegación anterior/siguiente.

## Literalidades sensibles corregidas

- INSST: se enseña la denominación jurídica actual y se advierte de la literalidad histórica conservada en la Ley 31/1995 para que el alumno reconozca ambas.
- Art. 54 LPRL: se conserva la existencia de la remisión histórica del texto consolidado y se explica su lectura conforme a la legislación actual de contratación pública, sin sustituir silenciosamente la literalidad.
- Art. 3 bis RD 179/2005: se diferencia expresamente de los 9 principios del art. 15 LPRL.
- Art. 6 RD 179/2005: se usa la redacción 2026.

## Compatibilidad de enlaces

Se mantiene compatibilidad con enlaces profundos antiguos de Tema 3 mediante `components/Tema3LegacyHashRedirect.tsx`, que redirige cada hash al bloque correcto sin romper referencias previamente creadas.

## Orden de producción y cierre

- [x] 1. Fijar programa oficial y perímetro.
- [x] 2. Verificar normativa consolidada y reformas.
- [x] 3. Localizar y revisar benchmarks privados.
- [x] 4. Diseñar arquitectura académica del Tema 3.
- [x] 5. Redactar y auditar 3.1.
- [x] 6. Redactar y auditar 3.2.
- [x] 7. Redactar y auditar 3.3.
- [x] 8. Redactar y auditar 3.4.
- [x] 9. Redactar y auditar 3.5.
- [x] 10. Redactar y auditar 3.6.
- [x] 11. Redactar y auditar 3.7.
- [x] 12. Redactar y auditar 3.8.
- [x] 13. Auditoría normativa integral.
- [x] 14. Banco inicial de preguntas.
- [x] 15. Integración web técnica.
- [x] 16. QA responsive, navegación, tests y regresión técnica.
- [x] 17. Homogeneizar los 8 bloques con las secciones obligatorias del Prompt Maestro.
- [x] 18. Restablecer paridad sustantiva entre contenido académico y web.
- [x] 19. Insertar comprobaciones de estudio y repasos por bloque en la teoría web.
- [x] 20. Reauditoría normativa/editorial y nuevo CI de cierre.
- [ ] 21. Observación directa del deployment Hostinger desde verificador externo: no certificable mientras el endpoint público no sea accesible desde el verificador.

## QA final de la reconstrucción 2026-10-03

Commit de QA: `8bddce006e5b1860f44432508115bb821b0ff2c8`.
Workflow: `37111224018`.

Resultado:
- `npm run build`: **SUCCESS**;
- generación de las 8 rutas Tema 3: **SUCCESS**;
- regresión Tema 2: **SUCCESS**;
- Playwright Tema 3 escritorio: **SUCCESS**;
- Playwright Tema 3 móvil: **SUCCESS**;
- navegación de 8 bloques: **SUCCESS**;
- ausencia de overflow horizontal: **SUCCESS**;
- comprobación de artículos derogados y reforma 2026: **SUCCESS**;
- capturas visuales del CI revisadas: **CORRECTAS**.

## Estado definitivo

**TEMA 3 CERRADO EN CONTENIDO, ARQUITECTURA WEB Y QA.**

La única salvedad externa es que no se afirma haber observado directamente el deployment público servido por Hostinger, porque el endpoint conocido no resulta accesible desde el verificador externo. Esto no afecta al cierre del contenido ni a la validación del build del repositorio.
