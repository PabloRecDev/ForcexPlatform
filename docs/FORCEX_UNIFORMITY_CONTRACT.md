# CONTRATO DE UNIFORMIDAD FORCEX

Estado: OBLIGATORIO
Fecha: 2026-10-03

## Regla absoluta

Todos los temas de teoría ForceX deben utilizar un único sistema visual y de interacción.

No se permite crear una estética nueva por tema ni mantener estilos específicos heredados si alteran:
- ancho de lectura;
- alineación;
- tipografía;
- jerarquía de títulos;
- espaciado;
- bordes y radios;
- cajas editoriales;
- código de colores;
- subrayado;
- tablas;
- matrices;
- navegación;
- comportamiento responsive.

La arquitectura de contenido puede variar cuando la extensión lo exija —una página o varias rutas—, pero la experiencia visual debe ser la misma.

## Fuente técnica única

La teoría visible se gobierna desde:
- `components/ForcexThemeFrame.tsx`;
- `components/ForcexThemeFrame.module.css`;
- `components/ForcexThemePolish.module.css`;
- `components/ForcexStudyText.tsx`;
- `components/ForcexStudyEnhancer.tsx`.

Los temas no deben introducir CSS propio para alterar el lenguaje visual general.

## Código de estudio único

- VERDE: órgano / sujeto / autoridad.
- DORADO: cifra / plazo / porcentaje / composición.
- ROJO: negación / excepción / limitación / derogación / condición.
- AZUL: literalidad jurídica / concepto de examen.

La leyenda se renderiza una sola vez desde el marco común. Se ocultan las leyendas históricas incluidas dentro de páginas antiguas para evitar duplicidad o divergencia.

## Subrayado

El mismo motor semántico se aplica a teoría nueva y antigua. Los temas históricos con marcas editoriales manuales conservan sus marcas, pero su representación visual está gobernada por el sistema común.

## Cajas

Artículos, DATO DE EXAMEN, TRAMPA DE TEST, NO CONFUNDAS, tablas, matrices y preguntas de comprobación deben compartir geometría, borde, radio, padding y jerarquía.

## QA obligatorio

`tests/e2e/theory-uniformity.spec.ts` compara Tema 1, Tema 2 y Tema 3 en navegador real.

El CI debe fallar si divergen los valores calculados de:
- `readerPaper`;
- `fxArticle`;
- `fxCallout`;
- subrayado semántico;
- leyenda común;
- alineación móvil.

Además se recorre cada bloque del Tema 1 para impedir que una página histórica quede fuera del sistema.

## Prohibición de regresión

Antes de publicar Tema 4 o cualquier tema posterior:
1. usar `ForcexThemeFrame`;
2. no crear un CSS visual específico del tema;
3. ejecutar el QA de uniformidad;
4. revisar al menos una captura desktop y una móvil;
5. no considerar terminado el tema si su presentación difiere del estándar común.

**La uniformidad de producto forma parte de la calidad académica de ForceX y no es opcional.**
