# TEMA 3 — QA VISUAL DE ESTUDIO

Fecha: 2026-10-03
Estado: CERRADO

## Motivo de la revisión

Tras la homogeneización académica-web se detectó que el Tema 3, aunque correcto en contenido y estructura, seguía resultando visualmente demasiado plano en dos aspectos:
1. determinadas llamadas editoriales parecían bandas de color y no cajas de estudio inequívocas;
2. el subrayado aparecía sobre todo como etiquetas auxiliares y no dentro del propio texto normativo/editorial.

## Benchmark utilizado

Se han revisado internamente los materiales privados de Tema 3 aportados al proyecto, incluidos los materiales de referencia de ProAlumno/Aspirantes, únicamente para calibrar:
- densidad de marcado;
- zonas de recuperación visual;
- atención a cifras, plazos, sujetos, excepciones y literalidades;
- utilidad durante vueltas rápidas de estudio.

No se ha copiado redacción, diseño, tablas, selección exacta de subrayados, preguntas ni estructura editorial de terceros.

## Cambios aplicados

### 1. Subrayado editorial dentro del texto

Se ha incorporado un sistema semántico que marca directamente dentro de párrafos, listas, comparativas, vocabulario, repasos y respuestas de comprobación:
- verde: órgano/sujeto/autoridad;
- dorado: cifra/plazo/composición;
- rojo: negación/excepción/limitación/derogación;
- azul: literalidad/concepto jurídico de examen.

El marcado utiliza efecto de rotulador/subrayado y no sustituye el texto.

### 2. Cajas visibles

Los artículos y llamadas editoriales se han reforzado con:
- borde completo;
- radio consistente;
- fondo diferenciado;
- sombra discreta;
- franja lateral de categoría en NO CONFUNDAS, DATO DE EXAMEN y TRAMPA DE TEST;
- cabecera separada del contenido.

También se han reforzado visualmente:
- código de colores;
- tarjetas de vocabulario;
- tablas comparativas;
- matriz de números;
- preguntas de comprobación.

### 3. Regla de diseño reutilizable

La implementación se concentra en:
- `components/ForcexThemeBlockPage.tsx`;
- `components/ForcexThemeBlockPage.module.css`.

El objetivo es que los ocho bloques mantengan el mismo acabado y que el criterio pueda reutilizarse en futuros temas sin crear un diseño diferente cada vez.

## QA automatizado

Commit de control: `c554d045202f7a11363fe9bf17d87fa77bfbe1ed`.
Workflow: `37112286144`.
Resultado: SUCCESS.

Las pruebas verifican para los ocho bloques:
- contenido completo;
- ausencia de overflow horizontal;
- mínimo de subrayados editoriales reales dentro del texto;
- mínimo de cajas de estudio visibles;
- borde físico de los artículos;
- densidad reforzada de marcado en 3.7;
- mantenimiento del código semántico de color;
- regresión de Tema 2.

## QA visual

Se han revisado las capturas generadas por el mismo CI:
- 3.1 en escritorio;
- 3.7 en móvil.

Resultado:
- el subrayado es visible durante lectura normal;
- los artículos se distinguen claramente como unidades de estudio;
- las cajas editoriales son inequívocas;
- las listas densas siguen siendo legibles;
- las cuatro categorías visuales se conservan;
- la versión móvil mantiene el marcado y no presenta desbordamiento horizontal.

## Regla incorporada al proyecto

Se crea `docs/FORCEX_VISUAL_STUDY_STANDARD.md` como estándar obligatorio para los temas siguientes.

A partir de ahora un tema ForceX no se considerará terminado si es normativamente correcto pero visualmente plano.
