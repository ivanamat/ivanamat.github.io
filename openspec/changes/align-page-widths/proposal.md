# Anchos alineados en todas las secciones

## Por qué
El usuario lo pidió el 9 de diciembre de 2026, tras H-46: en «Aplicaciones para macOS» la parte de
arriba (hero y tarjetas) ya medía 1376 px, pero el contenido de debajo («Aplicaciones», «Sobre este
sitio») seguía en 1152 px. Además, entre 768 y 1440 px las portadas empezaban 32 px más a la derecha
que la cabecera, y el listado de Publicaciones no empezaba donde el texto de una publicación.

## Qué cambia
- **Contenido de las portadas (H-47):** el Markdown bajo el hero usa el mismo ancho que el hero.
- **Márgenes de las portadas:** 32 px desde 768 px, los mismos que la cabecera, en lugar de 48–64 px.
- **Listado de publicaciones:** ocupa la caja del texto y el índice de una publicación (1088 px a 1728 px)
  y empieza en el mismo punto.
- **Texto de la portada:** «DevSecOps / AI Engineering» (se quita «Team Lead»), en los seis idiomas.

## Impacto
- **Specs:** `domain-integration` («Anchos de página en escritorio»).
- **Código:** `src/.vitepress/theme/custom.css` y `src/docs/*/index.md`.
- **Guía de estilo:** §3.
