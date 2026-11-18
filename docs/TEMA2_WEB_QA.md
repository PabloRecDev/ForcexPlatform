# Tema 2 — QA web y experiencia de alumno

Fecha: 2026-09-29
Estado: QA técnico y visual del build CERRADO · verificación directa de producción Hostinger PENDIENTE por falta de acceso instrumental

## Alcance

Este documento registra el control del punto 2 del roadmap del Tema 2:
- renderizado real de la aplicación compilada;
- escritorio;
- móvil;
- navegación;
- acceso Tema 2 → tests;
- selector Tema 2;
- ocho bloques;
- respuesta y retroalimentación;
- retorno al artículo exacto;
- overflow horizontal;
- revisión visual de capturas;
- build de producción.

No incluye ampliación del banco de preguntas, autenticación, Supabase ni seguridad de alumnos.

## Build

Commit final revisado:
- `f084af7a4bf7d77b15a9505424786e481d9dff98`

GitHub Actions:
- run: `36588434077`
- resultado: SUCCESS.

El workflow ejecutó:
1. instalación de dependencias;
2. `npm run build`;
3. instalación de Chromium;
4. Playwright;
5. capturas de QA.

## Pruebas de interfaz

Resultado final:
- 7 pruebas superadas;
- 1 prueba omitida de forma intencionada en escritorio porque es exclusiva del proyecto móvil;
- 0 fallos.

Cobertura comprobada:
- [x] Tema 2 renderiza.
- [x] Encabezado LO 3/2007 visible.
- [x] 63 artículos declarados en interfaz.
- [x] Artículo 3 visible.
- [x] Artículo 78 visible.
- [x] cifras críticas visibles.
- [x] no existe overflow horizontal.
- [x] “Ir a tests” abre `/app/tests?tema=2`.
- [x] Tema 2 queda seleccionado.
- [x] generador de tests funcional.
- [x] respuesta funcional.
- [x] retroalimentación visible.
- [x] deep link usa `/app/temario/tema-2#art-N`.
- [x] el enlace vuelve al artículo correcto.
- [x] los ocho bloques 2.1–2.8 aparecen.
- [x] comprobación en escritorio Chromium.
- [x] comprobación móvil Chromium.

## Revisión visual

Se revisaron capturas completas generadas por el navegador real del CI.

### Escritorio

Resultado:
- jerarquía visual coherente con ForceX;
- sidebar estable;
- hero de Tema 2 integrado;
- código de colores consistente;
- artículos legibles;
- callouts y etiquetas coherentes;
- anchura de lectura controlada;
- sin desbordamientos laterales.

### Móvil

La primera revisión detectó una experiencia mejorable:
- el índice de secciones ocupaba demasiado alto antes de comenzar el temario;
- la densidad tipográfica podía mejorarse.

Corrección aplicada:
- navegación de secciones convertida en carrusel horizontal compacto;
- pie del índice oculto en móvil;
- tipografía del cuerpo aumentada;
- títulos y etiquetas ajustados;
- callouts y chips adaptados;
- padding inferior reforzado;
- control automático de altura del navegador móvil;
- control de overflow.

Commit visual:
- `3d5fa8941d32198a888a57f622608665a7c66481`

Commit de prueba final:
- `f084af7a4bf7d77b15a9505424786e481d9dff98`

Resultado posterior:
- navegación móvil compacta validada;
- lectura de artículos validada;
- selector de bloques validado;
- flujo de tests validado;
- 7 pass + 1 skip esperado.

## Evidencia visual

Artifact GitHub Actions:
- nombre: `tema2-ui-review`
- artifact ID: `11042338960`
- run: `36588434077`

Incluye seis capturas:
- teoría escritorio;
- teoría móvil;
- flujo test→teoría escritorio;
- flujo test→teoría móvil;
- selector de bloques escritorio;
- selector de bloques móvil.

## Producción Hostinger

El repositorio sigue preparado para autodespliegue desde `main`.

No se marca como comprobada la visualización directa del entorno Hostinger porque en esta sesión:
- no hay acciones de Hostinger Hosting expuestas;
- la búsqueda de plugins solo ofrece “Hostinger Mail”, que no sirve para despliegues;
- el navegador disponible no puede abrir el dominio temporal `hostingersite.com`.

Por tanto:

- [x] código final en `main`;
- [x] build de producción correcto;
- [x] render real mediante navegador Chromium;
- [x] QA escritorio;
- [x] QA móvil;
- [x] navegación y tests;
- [x] evidencia visual;
- [ ] comprobación ocular directa del servidor Hostinger tras el autodespliegue.

Esta última casilla no debe marcarse hasta observar directamente el entorno servido por Hostinger.

### Verificación externa adicional · 30/09/2026

Se añadió temporalmente un smoke test externo en GitHub Actions para intentar validar desde un runner independiente:
- `/app/temario/tema-2`;
- `/app/tests?tema=2`;
- presencia de “Ley Orgánica 3/2007”;
- presencia de “63 artículos del perímetro oficial”;
- presencia del artículo 78;
- generador de tests y selector del Tema 2.

Resultado:
- build: SUCCESS;
- Playwright local sobre el build: SUCCESS;
- smoke de producción: no pudo confirmar el servidor temporal de Hostinger tras 30 intentos.

El fallo no se produjo en compilación, renderizado local ni pruebas funcionales. La comprobación externa quedó bloqueada por la accesibilidad/resolución del dominio temporal `darkturquoise-walrus-710885.hostingersite.com` desde runners externos. Por ese motivo, el smoke de infraestructura no se mantiene como requisito bloqueante del workflow principal.

Estado honesto:
- [x] código y navegación Tema 2 validados;
- [x] tests E2E validados;
- [x] responsive validado mediante Chromium;
- [x] `main` contiene el cierre del Tema 2;
- [ ] verificación ocular del dominio servido por Hostinger pendiente de acceso externo funcional al dominio o al panel de Hosting.

## Conclusión

El Tema 2 queda técnicamente y visualmente validado sobre el build actual.

No continuar con el punto 3 hasta verificar, cuando exista acceso instrumental, que Hostinger está sirviendo este mismo commit sin diferencias de entorno.
