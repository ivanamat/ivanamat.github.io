# Publicaciones alineadas con la cabecera

## Por qué
El usuario lo pidió el 9 de diciembre de 2026, tras H-47: en «Publicaciones» pasaba lo mismo que en el
catálogo. El listado, cada publicación y la página de privacidad iban centrados (a 1728 px empezaban en
328 px), mientras la cabecera empieza en 168 px.

## Qué cambia
- **Páginas sin barra lateral (H-48):** publicaciones, su listado y privacidad usan la caja de la cabecera
  (1376 px como máximo, mismo margen) desde 768 px.
- **Publicación:** el texto (hasta 800 px) empieza en el borde izquierdo de la cabecera y el índice «En
  esta página» acaba en el derecho.
- **Listado de publicaciones:** ocupa todo el ancho de la cabecera.
- **Móvil:** sin cambios.

## Impacto
- **Specs:** `domain-integration` («Anchos de página en escritorio»).
- **Código:** `src/.vitepress/theme/custom.css`.
- **Guía de estilo:** §3.
