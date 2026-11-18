# Tema 3 — Auditoría académica y técnica final

Fecha de auditoría: 2026-10-02
Estado final: CERRADO · contenido, integración y CI final validados

## Norma editorial aplicada
Se ha aplicado íntegramente `docs/FORCEX_PROMPT_MAESTRO.md`:
- programa oficial como perímetro;
- normativa consolidada como fuente de verdad;
- benchmarks privados únicamente para control interno de cobertura/foco;
- redacción, preguntas, tablas, comparativas y estructura originales ForceX;
- control artículo por artículo y disposición por disposición;
- no exposición de marcas o fuentes comerciales al alumno.

## Perímetro auditado

### Ley 31/1995
Perímetro del programa:
- arts. 1–4;
- arts. 5–13;
- arts. 14–29;
- art. 41;
- arts. 42–54.

Total: **43 posiciones de artículo** representadas.

Control de vigencia:
- art. 3.4: identificado expresamente como suprimido;
- art. 42.2: identificado como derogado dentro del artículo vigente;
- art. 45: tratado solo en su contenido vigente relevante;
- arts. 46–52: siete artículos representados expresamente como DEROGADOS, sin reconstruir contenido histórico;
- arts. 53–54: tratados como vigentes.

### Real Decreto 67/2010
Norma completa:
- 11 artículos;
- 11 disposiciones adicionales;
- 3 transitorias;
- 1 derogatoria;
- 3 finales;
- 2 anexos.

Total: **31 unidades normativas** representadas.

### Real Decreto 179/2005
Norma completa consolidada:
- arts. 1–16;
- art. 3 bis incorporado en 2026;
- 7 disposiciones adicionales;
- 1 derogatoria;
- 2 finales.

Total: **27 unidades normativas** representadas.

### Volumen normativo visible
43 + 31 + 27 = **101 unidades normativas** dentro del producto web.

## Reforma 2026 — control específico
Verificado:
- [x] existe art. 3 bis del RD 179/2005;
- [x] se desarrollan sus 10 principios;
- [x] no se confunden con los 9 principios del art. 15 LPRL;
- [x] art. 6 del RD 179/2005 usa la redacción vigente de 2026;
- [x] se explica vigilancia periódica y supuestos de obligatoriedad;
- [x] se protege la confidencialidad;
- [x] se distingue información clínica de conclusiones de aptitud/necesidad preventiva.

## Arquitectura de estudio
- [x] 3.1 Ley 31/1995 · conceptos y ámbito.
- [x] 3.2 Ley 31/1995 · política preventiva.
- [x] 3.3 Ley 31/1995 · derechos y obligaciones.
- [x] 3.4 Ley 31/1995 · fabricantes, responsabilidades y sanciones.
- [x] 3.5 RD 67/2010 · AGE.
- [x] 3.6 RD 67/2010 · disposiciones y anexos.
- [x] 3.7 RD 179/2005 · prevención en Guardia Civil.
- [x] 3.8 RD 179/2005 · órganos, control y disposiciones.

## Controles ForceX

### Sujetos y órganos
Diferenciados:
- Gobierno;
- Administraciones competentes;
- INSST;
- ITSS;
- Comisión Nacional de Seguridad y Salud;
- DG Función Pública;
- Delegados de Prevención;
- Comités de Seguridad y Salud;
- DGGC;
- Servicio/Secciones/Oficinas de Prevención;
- Consejo de la Guardia Civil;
- Inspección de Personal y Servicios de Seguridad;
- jefaturas de unidad.

### Cifras/plazos de alto riesgo de confusión
Incluidos y destacados:
- 8 definiciones art. 4 LPRL;
- 9 principios art. 15 LPRL;
- 24 horas art. 21 LPRL;
- incapacidad superior a 1 día art. 23;
- menores de 18 art. 27;
- 3 días hábiles + 24 horas art. 44;
- 50+ empleados para CSS general RD 67/2010;
- >500 y 250–500 en servicios propios;
- 2 especialidades servicio propio;
- 3 especialidades mancomunado;
- 3 niveles / 4 disciplinas superiores;
- 3 meses DT 2 RD 67/2010;
- 10 principios art. 3 bis RD 179/2005;
- 4 deberes específicos art. 12 RD 179/2005;
- 30 días hábiles art. 16 RD 179/2005;
- plazos históricos de 1 año con distinto dies a quo.

### Confusiones tratadas
- riesgo vs daño;
- equipo de trabajo vs EPI;
- protección colectiva vs individual;
- Plan vs evaluación vs planificación;
- información vs formación vs participación;
- emergencia vs riesgo grave e inminente;
- INSST vs ITSS;
- régimen general AGE vs régimen específico Guardia Civil;
- control interno vs control externo;
- pertenencia a Guardia Civil vs naturaleza funcional de la actividad;
- 9 principios LPRL vs 10 principios GC;
- artículos vigentes vs derogados.

## Banco de preguntas
Archivo: `lib/questions/theme3.ts`.

Estado:
- [x] 48 preguntas ForceX originales;
- [x] 6 por cada uno de los 8 bloques;
- [x] dificultades fácil/media/difícil;
- [x] cuatro opciones;
- [x] explicación;
- [x] referencia normativa;
- [x] tipos de trampa;
- [x] ningún etiquetado como examen oficial sin evidencia oficial;
- [x] deep-link a la norma y punto exactos.

## Integración web
- [x] ruta `/app/temario/tema-3`;
- [x] Tema 3 disponible desde biblioteca;
- [x] 8 bloques en navegación;
- [x] código visual ForceX;
- [x] indicación de reforma 2026;
- [x] artículos derogados visibles como DEROGADOS;
- [x] enlace a `/app/tests?tema=3`;
- [x] Tema 3 integrado en TestRunner;
- [x] selector de bloques;
- [x] bolsa de fallos compatible;
- [x] favoritos compatibles;
- [x] retorno desde pregunta a fuente exacta con prefijos independientes por norma.

## QA automatizado previsto
`tests/e2e/tema3.spec.ts` verifica:
- carga del Tema 3;
- presencia de las tres normas;
- art. 3 bis;
- art. 6 actualizado;
- artículos derogados;
- anexos;
- ausencia de overflow horizontal;
- navegación Tema 3 → Tests;
- selección automática del Tema 3;
- banco inicial;
- respuesta y retroalimentación;
- enlace de vuelta a norma exacta;
- ocho bloques;
- comportamiento móvil.

El workflow principal ejecuta regresión de Tema 2 + Tema 3.

## Regla de cierre final
## Resultado del CI final

Workflow final de cierre:
- build de producción: **SUCCESS**;
- Playwright Tema 2: **SUCCESS**;
- Playwright Tema 3: **SUCCESS**;
- regresión conjunta: **SUCCESS**.

## Estado definitivo

**TEMA 3 CERRADO ACADÉMICA Y TÉCNICAMENTE.**

No quedan tareas de contenido, integración, navegación, tests o QA dentro del alcance definido para este tema. Cualquier cambio posterior deberá tratarse como mejora o actualización normativa nueva, no como parte pendiente del cierre inicial.
