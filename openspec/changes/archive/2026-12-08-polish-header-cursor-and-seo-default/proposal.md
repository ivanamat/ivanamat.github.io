# Cabecera, cursor y x-default

## Por qué
Ajustes pedidos por el usuario el 8 de diciembre de 2026 y ya publicados:
- **Línea bajo la cabecera:** en todas las páginas, salvo Inicio y la portada de las aplicaciones, se veía
  aunque no se hubiera hecho scroll. Debe verse igual en todas.
- **Línea bajo «Iván Amat», encima de la barra lateral:** se mantiene siempre.
- **Cursor:** sobre el texto debe verse la flecha, no el cursor de texto.
- **`x-default`:** el usuario decide que, para los buscadores, siga siendo la versión en inglés. La raíz
  del sitio sigue redirigiendo al español cuando el navegador no está en uno de los seis idiomas.

## Qué cambia
- **Cabecera (H-42):**
  - Sin línea de separación con la página arriba del todo, en todas las páginas, y con línea al hacer scroll.
  - Lo mismo para la barra «En esta página» de pantallas medianas.
  - La línea bajo el título del sitio, encima de la barra lateral, se mantiene siempre.
- **Cursor (H-42):** flecha sobre el texto. Los enlaces y botones mantienen la mano, y los campos
  editables, el cursor de texto. Seleccionar y copiar sigue funcionando.
- **`x-default`:** en las páginas interiores apunta a la versión en inglés; en la portada, a la raíz.

## Impacto
- **Specs:** `domain-integration` (cabecera y cursor) y `site-seo` (alternativas de idioma).
- **Código ya publicado:** `custom.css` y `seo.mts` (commits `f3b6467`, `1b154c7` y `9ee9690`).
- **Guía de estilo:** §4.
