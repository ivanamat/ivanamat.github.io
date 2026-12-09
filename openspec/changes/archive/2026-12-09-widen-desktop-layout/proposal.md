# Contenido más ancho en pantallas de escritorio

## Por qué
El usuario lo pidió el 9 de diciembre de 2026: en un portátil de 16″ (1728 px de ancho) el contenido
se queda en poco más de media pantalla. Con los anchos por defecto de VitePress:
- **Inicio y catálogo:** contenedor de 1152 px (67 %), más estrecho que la cabecera (1376 px). La
  frase del hero va en una columna de 576 px.
- **Publicaciones y guías:** la columna de texto es de 688 px (40 %).

## Qué cambia
- **Contenedor de las portadas (H-46):** Inicio y el catálogo usan el ancho de la cabecera, 1376 px,
  y quedan alineados con ella.
- **Hero:** la columna del texto pasa de 592 a 720 px.
- **Texto de publicaciones, guías e instalación:** columna de hasta 800 px, con el índice «En esta
  página» a la derecha. No se ensancha más para no pasar de unas 90 letras por línea.
- **Tabletas y móviles:** sin cambios.

## Impacto
- **Specs:** `domain-integration` (requisito nuevo «Anchos de página en escritorio»).
- **Código:** `src/.vitepress/theme/custom.css`.
- **Guía de estilo:** §3, que es la referencia de cualquier web del usuario.
