# Tema 7 · revisión de cobertura, integración y estado real

Fecha de trabajo: 23/10/2026 (Europe/Madrid).

Estado: **EN REVISIÓN ACADÉMICA; NO CERRADO NI DESPLEGADO**. Tener páginas hasta el artículo 332 no acredita por sí solo vigencia actual, cierre editorial o publicación.

## Punto de partida comprobado

- La cadena canónica terminaba en `part23`: 23 apartados, artículos 1–294 y 354 comprobaciones con opciones. La biblioteca todavía anunciaba 22 apartados y artículos 1–290.
- `lib/questions/theme7.ts` existía, pero `TestRunner` admitía solo temas 1–6 y el lector ocultaba el enlace del 7. Las preguntas no estaban disponibles en el generador.
- `ForcexThemeFrame` no implementaba las áreas que anunciaban documentación y pruebas. La prueba inicial del Tema 7 terminó con 6 casos correctos y 2 fallidos por esta ausencia, en escritorio y móvil.
- Numerosos artículos estaban agrupados bajo una explicación; no tenían texto normativo completo ni ancla individual. No equivalía a una revisión apartado por apartado.
- La omisión del último párrafo del artículo 281 estaba documentada y seguía presente.
- Se leyó íntegramente el Prompt Maestro y se aplicaron los addenda de voz y subrayado, contrato de uniformidad, estándar visual, Test Factory, alcance del 7, auditorías y estados de producción relacionados. No se ha modificado el diseño del Tema 1 ni se ha dado por cierta la documentación histórica frente al código.

## Fuentes y límites del contraste

1. Programa local: `docs/Conocmiento/TEMARIO_INGRESO_GC_ACTUALIZADO_2024 (1).pdf`. Para el Tema 7 establece Código Civil, Título Preliminar y Libro I, títulos I–XII. **No prueba que no exista una modificación posterior del programa.**
2. Fuente legislativa local: `docs/Conocmiento/BOE-599_Normativa_para_ingreso_Escala_de_Cabos_y_Guardias_del_Cuerpo_de_la_Guardia_Civil.pdf`, edición BOE de 20/05/2026. Su sección 16 identifica BOE-A-1889-4763 y última modificación del Código Civil de 03/01/2025.
3. SHA-256 de ese PDF: `81cefe1932f27546598da5d553f713bf33e4f3fe59655b3b8264c56ac4cbefc1`.
4. Se consultaron los extractos de las dos referencias extensas del 7 para el tramo final, además de esquemas/focos de examen. Se inspeccionaron muestras visuales de ambos PDF para calibrar legibilidad y subrayado. Esto **no sustituye una nueva auditoría completa de ambos manuales**. En el segundo extracto no aparece el 299 bis en su cierre: prevalece el estado derogado expresamente recogido en la fuente BOE.
5. Las explicaciones, comparativas y preguntas nuevas son originales; el texto legislativo procede exclusivamente del BOE local. No se incorpora redacción editorial privada, preguntas comerciales, marcas, gráficos ni selección de subrayado privada.

La consulta HTTPS a BOE y Guardia Civil devolvió 403; se confirmó también `CONNECT tunnel failed, response 403` del proxy. La concesión de acceso de red de esta ejecución no eliminó la denegación. Se guardaron en el borrador de red los dominios `www.boe.es`, `boe.es`, `www.guardiacivil.es`, `guardiacivil.es` y `web.guardiacivil.es`, conservando los presets de gestores de paquetes. El borrador no aplica ni publica esos cambios en la máquina. **Sigue pendiente consultar el programa vigente y las reformas posteriores a la fuente local.** No se atribuye la incidencia a falta de credenciales ni se solicitan secretos.

## Cambios académicos e integración

- **7.24, artículos 295–298:** cinco supuestos completos, audiencia, idoneidad, pluralidad de apoyos y sus dos excepciones, régimen del defensor, dispensas y obligación de cuentas. Vocabulario, comparativa, matriz, repaso y 16 preguntas propias. Se diferencia apoyo ocasional recurrente de apoyo continuado y dispensa de aprobación de rendición de cuentas.
- **7.25, artículos 299–332 y 299 bis:** responsabilidad por daños a terceros, remisión exacta al Libro Cuarto, título XVI, capítulo II, otros posibles responsables, inscripción de resoluciones/documentos notariales, 299 bis derogado y tramos 301–324/325–332 derogados. Incluye 12 preguntas propias y comparación 294/299.
- **281:** se incorpora la actuación de oficio y colaboración exigida para evitar desprotección, y la exclusión de excusa cuando se encomiendan apoyos a entidad pública. Una pregunta adicional al final del bloque conserva los identificadores de las diez anteriores.
- **133:** se precisa el ejercicio por herederos de la acción del hijo y sus plazos, distinguiéndolo de la mera continuación de la acción de los progenitores.
- **254:** se explicita la condición relativa a las previsiones propias del mayor de dieciséis años.
- **7.23:** se sustituyen las doce explicaciones genéricas repetidas por justificaciones concretas, con sus respectivos puntos iniciales y condiciones.
- **Texto legal completo:** fuente estructurada en `lib/tema7/civil-code.snapshot.json`; `scripts/extract-civil-source.py` reproduce la extracción desde el PDF oficial, valida su huella y perímetro, excluye encabezados/pies y expande únicamente las posiciones derogadas.
- **338 posiciones explícitas:** artículos 1–332 más 94 bis, 172 bis, 172 ter, 173 bis, 176 bis y 299 bis. Los derogados/suprimidos muestran su estado, no su contenido histórico. Son posiciones de cobertura, no 338 artículos vigentes.
- Cada posición tiene su ancla y texto normativo en orden; se conservan las explicaciones anteriores en un desplegable identificado. Comparativas, vocabulario, claves, llamadas, matrices y preguntas permanecen. El texto legal queda separado de la elaboración editorial.
- El diccionario civil refuerza sujetos, condiciones y terminología de los preceptos finales. La misma regla de colores rige en todo el producto; no se añade CSS propio de un tema.
- **25 apartados y ocho áreas:** las rutas históricas se conservan y la cadena 7.23 → 7.24 → 7.25 termina sin enlace a un apartado inexistente. Las áreas son una opción del marco común, no una segunda estética.
- **383 preguntas en un solo banco:** el generador consume las comprobaciones canónicas, permite seleccionar los 25 apartados y regresar al ancla existente de cada artículo. Las alternativas rotan sin alterar la respuesta. No se inventan puntuaciones ni aprobación jurídica automática. Las dificultades y tipos de trampa heredados siguen siendo estimaciones pendientes de revisión editorial individual.
- La biblioteca obtiene el número real de apartados de los datos y mantiene el tema **En revisión**. Se excluyen del control de versiones las dependencias, compilación y resultados generados.

El texto normativo completo recupera detalles antes ausentes en los resúmenes: cese de restricciones del 111; excepción y cómputos del 117; sucesión de acciones del 133; legitimaciones del 137; terceros de buena fe del 156; lista y cauces del 158; asentimientos, audiencias y forma escrita del 177; cómputos del 193 y casuística del 194; colaboración pública y ausencia de excusa del 281. La cobertura textual no equivale a haber revisado jurídicamente todas las preguntas antiguas o toda la voz editorial.

## Validación

Entorno verificado: Node 22.23.4, Next 15.5.10 y Chromium del sistema. Comandos desde `/workspace/forcex-platform`, activando `PATH=/workspace/.cloud-tools/node_modules/.bin:$PATH` y `NEXT_TELEMETRY_DISABLED=1`.

| Comprobación | Resultado observado |
| --- | --- |
| `npm run build` final | Correcto; tipos comprobados y 113 páginas generadas |
| Regresión completa `npx playwright test --config /workspace/.forcex-setup/playwright.config.cjs --retries=0` | 112 casos: 101 correctos, 9 omitidos por condiciones de proyecto y 2 fallidos por comparar el resaltado de una introducción de 15 px con el cuerpo de 14 px |
| Corrección del contrato visual | Se compara ahora el mismo contexto `.fxArticle` en todos los temas; se mantienen las igualdades de color, peso y padding, sin modificar el estilo para hacer pasar la prueba |
| Reejecución final `npx playwright test tests/e2e/tema7.spec.ts tests/e2e/theory-uniformity.spec.ts --config /workspace/.forcex-setup/playwright.config.cjs --retries=0` | **28 correctos, 4 omitidos, 0 fallidos**; incluye comparación con Tema 1 y barrido de contención móvil de todos los apartados del 7 |
| Extracción repetida `python scripts/extract-civil-source.py` | 338 posiciones; salida reproducida con SHA-256 `6334fc814f49a3165175d430106f2055175a2b7fd15b70023d85a55aeefd3b75` |
| Banco y navegación | 383 IDs únicos, cuatro alternativas distintas por pregunta, respuesta conservada y ancla existente; cadena anterior/siguiente de los 25 apartados sin incidencias |
| Arranque de producción y peticiones | HTTP 200 en `/app`, `/admin`, `/app/tests?tema=7` y `/app/temario/tema-7/7-25` |
| Revisión visual directa | Capturas de Tema 1 y 7 en escritorio/móvil; lectura, bordes, código semántico y navegación conservados; desbordamiento horizontal medido: 0 px |
| `git diff --check` | Correcto; se restaura `next-env.d.ts` tras la regeneración automática de Next |

La regresión de Temas 2–6 pasó en la ejecución completa (75 correctos y 5 omisiones previstas); las pruebas afectadas del Tema 7 y del contrato visual se reejecutaron después de sus correcciones. No se suman los casos repetidos como pruebas distintas ni se afirma una nueva ejecución completa de 112 casos. Los omitidos no se contabilizan como correctos.

La configuración local de Playwright reutiliza los tests y proyectos versionados, con dos workers y `/usr/bin/chromium`; en CI se conserva la configuración del repositorio y la instalación de Chromium del workflow. Capturas, trazas y logs locales quedan fuera de Git, en `/workspace/.forcex-setup/`. No se presume CI remoto a partir de esta ejecución local.

## Condiciones pendientes de cierre

1. Aplicar el acceso a las fuentes oficiales desde los ajustes del entorno y reintentar la consulta: programa vigente, resolución/anexos, consolidación y modificaciones posteriores. Si hay cambios, actualizar contenido y preguntas antes de publicar.
2. Nueva pasada editorial integral de los 25 apartados y las 383 preguntas frente a las fuentes vigentes y ambos benchmarks, incluyendo distractores, dificultad y voz de los bloques antiguos. No sustituirla por una cuota de preguntas ni por igualdad de texto con un PDF anterior.
3. Confirmar CI del commit y validar en Hostinger la versión efectivamente servida, solo cuando se autorice y ejecute su publicación. No se ha hecho push ni despliegue en esta ejecución.
4. Auth, roles y persistencia para alumnos reales siguen fuera de este lote, conforme al roadmap y a la arquitectura de seguridad existentes. Esta entrega no los implementa ni certifica producción comercial.

## Orden de continuación

El Tema 7 permanece abierto hasta resolver esos controles. **No se inicia contenido del Tema 8 saltando la prioridad solicitada.** Tras el cierre acreditado del 7: delimitar Tema 8 con programa oficial vigente, verificar Código Penal y reformas, cruzar los benchmarks y producir por bloques con el marco del Tema 1. Después, Temas 9, 10 y siguientes en ese mismo orden. El PDF de 2024 es una referencia local, no permiso para deducir sin verificación el programa vigente.
