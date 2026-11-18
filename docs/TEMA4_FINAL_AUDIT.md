# TEMA 4 · AUDITORÍA FINAL NORMATIVA, EDITORIAL Y DE PRODUCTO

Fecha de cierre: 2026-10-04
Estado: **FINAL EN CÓDIGO FUENTE · PENDIENTE ÚNICAMENTE DE CONFIRMACIÓN DE DESPLIEGUE HOSTINGER**

## 1. Perímetro auditado

El Tema 4 se ha cerrado en 14 bloques ForceX y cubre el perímetro oficial completo:

- Constitución Española de 1978 completa: Preámbulo, arts. 1–169, 4 disposiciones adicionales, 9 transitorias, derogatoria y final.
- LO 3/1981 del Defensor del Pueblo: Títulos I–III, arts. 1–33, y Disposición Final Única del Mecanismo Nacional de Prevención de la Tortura.
- LO 1/1982 de protección civil del honor, intimidad personal/familiar y propia imagen: arts. 1–9, disposición derogatoria y disposiciones transitorias.

Total de artículos expresamente trabajados: **211** (169 CE + 33 LO 3/1981 + 9 LO 1/1982), además de las disposiciones incluidas en programa.

## 2. Fuentes normativas de verdad

### Constitución Española
- BOE-A-1978-31229.
- Texto consolidado utilizado: última actualización publicada el 20/05/2026.
- Reformas integradas en el lugar material correspondiente:
  - 1992: art. 13.2.
  - 2011: art. 135.
  - 2024: art. 49.
  - 2026: art. 69.3.

### LO 3/1981
- BOE-A-1981-10325.
- Texto consolidado utilizado: última actualización publicada el 04/11/2009.

### LO 1/1982
- BOE-A-1982-11196.
- Texto consolidado utilizado: última actualización publicada el 23/06/2010.

## 3. Controles de vigencia especialmente sensibles

### Constitución
- Art. 13.2: redacción reformada en 1992.
- Art. 49: redacción reformada en 2024.
- Art. 69.3: reforma de 2026, con Ibiza y Formentera como circunscripciones insulares diferenciadas y su régimen de eficacia temporal.
- Art. 135: redacción reformada en 2011.
- Reglas de reforma ordinaria (art. 167) y agravada (art. 168) separadas y comparadas.

### Defensor del Pueblo
- Mandato: 5 años.
- Primera propuesta: 3/5 Congreso + 3/5 Senado.
- Propuestas sucesivas: 3/5 Congreso + mayoría absoluta Senado.
- Se separan correctamente el mínimo de **10 días** para convocatoria del Pleno del Congreso, el máximo de **20 días** para ratificación del Senado y el plazo de **un mes** para nuevas propuestas.
- Se distingue inviolabilidad funcional de flagrante delito y fuero ante la Sala de lo Penal del Tribunal Supremo.
- Procedimiento e investigación se estudian hasta el art. 27, sin convertir el Título IV fuera de programa en materia autónoma.
- Título III y MNP se integran en 4.13.

### LO 1/1982
- Art. 1: compatibilidad de tutela judicial civil con el carácter delictivo de la intromisión y aplicación de los criterios de la Ley a la responsabilidad civil derivada de delito.
- Art. 2.2: el antiguo inciso relativo a Diputados/Senadores declarado inconstitucional por STC 9/1990 se identifica como no vigente.
- Art. 3: consentimiento de menores/incapaces y plazo de 8 días del Ministerio Fiscal.
- Art. 4.4: legitimación especial de víctimas de delito añadida por LO 5/2010 y legitimación del Ministerio Fiscal.
- Art. 7: **8 supuestos vigentes**, incluido el apartado 8 añadido en 2010.
- Art. 8: excepciones de propia imagen y exclusión respecto de funciones que requieren anonimato.
- Art. 9: redacción vigente de 2010, con declaración/cese/reposición, prevención, indemnización, apropiación del lucro, daño moral y caducidad de 4 años.
- DT 1.ª: **DEROGADA** por LO 5/1992.
- DT 2.ª: régimen procesal transitorio histórico diferenciado.

## 4. Control editorial ForceX

Cada bloque contiene texto explicativo original, sujetos y verbos jurídicos relevantes, cifras/plazos/mayorías/composiciones, trampas, `NO CONFUNDAS`, vocabulario de examen, comparativas, matriz de números, repaso final y preguntas de comprobación con referencia normativa.

Los materiales privados se utilizan únicamente como benchmark de cobertura y foco de examen. La vigencia jurídica se resuelve contra fuentes oficiales.

## 5. Arquitectura y web

- 14 bloques navegables en `/app/temario/tema-4` y rutas `/4-2` a `/4-14`.
- Todos usan el sistema compartido `ForcexThemeFrame` / `ForcexThemeBlockPage`.
- No existe CSS visual específico de Tema 4 que altere la línea de Temas 1–3.
- Tema 4 está incluido en `theory-uniformity.spec.ts`.
- `tema4.spec.ts` controla estructura, puntos jurídicos críticos, referencias de checkpoint, contención móvil, disponibilidad del banco de test y retorno desde test al punto normativo.
- Todos los bloques del Tema 4 enlazan directamente a `/app/tests?tema=4`.

## 6. Banco de test del Tema 4

Archivo canónico: `lib/questions/theme4.ts`.

- **86 preguntas ForceX originales**.
- 14 bloques seleccionables, del 4.1 al 4.14.
- Mínimo de 6 preguntas por bloque; 4.14 contiene 8.
- Cuatro alternativas por pregunta.
- Niveles fácil, medio y difícil.
- Distractores orientados a cifras, mayorías, excepciones, órganos, competencias y literalidad.
- Explicación tras respuesta y referencia normativa visible.
- Integración con bolsa de fallos y favoritos del generador común.
- Deep-link desde la corrección al bloque/punto normativo del temario.
- Control automático de 86 IDs únicos, cuatro opciones, respuesta correcta válida, referencia, explicación y cobertura de los 14 bloques.
- La trazabilidad normativa se valida en los metadatos canónicos de cada pregunta (`norma`, `articulo`, `sourceLabel`), sin obligar a duplicar la referencia dentro de la explicación editorial.
- Control expreso de la pregunta de elección del Defensor del Pueblo: **10 días** para convocatoria del Pleno del Congreso; no confundir con los **20 días** del Senado.

Las preguntas oficiales de exámenes reales no se etiquetan como tales salvo carga y verificación documental independiente.

## 7. Criterios de cierre técnico

- [x] Contenido de los 14 bloques integrado.
- [x] Vigencia normativa revisada en las tres fuentes oficiales.
- [x] Correcciones críticas 2026/2010 integradas.
- [x] Ruta web para los 14 bloques.
- [x] QA de uniformidad común configurado.
- [x] QA específico de Tema 4 configurado.
- [x] Banco de test Tema 4 integrado en el generador común.
- [x] Selección por 14 bloques, dificultad, fallos y favoritos.
- [x] Deep-links test → teoría configurados.
- [x] `next build` validado en verde.
- [x] Playwright de Tema 4 validado en desktop y móvil.
- [x] Capturas de los 14 checkpoints móviles revisadas visualmente sin desbordamiento.
- [x] Generador Tema 4 revisado en móvil con los 14 bloques y el banco de 86 preguntas.
- [x] Validación final del banco y del producto superada en el workflow `37216252903`, sobre el commit `ff979c48d5b4c2b2808785375cc404786ebc9b77`.

## 8. Publicación en Hostinger

El Tema 4 está finalizado en **código y lógica de producto**. Eso no equivale a afirmar que Hostinger esté sirviendo el mismo commit.

El workflow de GitHub actualmente valida build y regresión, pero no contiene un paso de despliegue a Hostinger. La publicación efectiva requiere que Hostinger esté conectado a `main` o que se ejecute allí el mecanismo de despliegue correspondiente. Los criterios de aceptación están documentados en `docs/HOSTINGER_DEPLOY_TRIGGER.md`.

No se considerará “publicado en producción” hasta verificar directamente la versión servida por Hostinger.
