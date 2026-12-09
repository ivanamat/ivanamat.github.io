# Barra lateral de publicaciones

## Por qué
El usuario lo pidió el 9 de diciembre de 2026, tras H-48: al alinear las publicaciones con la cabecera, el
texto (800 px) y el índice «En esta página» quedaban separados por un hueco de unos 320 px en un
portátil de 16″. Propone una columna a la izquierda con las publicaciones, de la más nueva a la más
antigua.

## Qué cambia
- **Publicaciones (H-49):** cada publicación muestra a la izquierda una barra lateral «Publicaciones» con
  todas las del idioma, de la más reciente a la más antigua, y la abierta marcada. Mismo diseño que las
  páginas de cada aplicación con el catálogo: barra, texto e índice, sin hueco.
- **Listado** (`/<idioma>/posts/`): sin barra lateral; sigue alineado con la cabecera (H-48).
- **Anterior y siguiente:** al pie de cada publicación, enlaces a la publicación anterior y la siguiente.

## Impacto
- **Specs:** `domain-integration` (requisito nuevo «Publicaciones en la barra lateral» y anchos).
- **Código:** `src/.vitepress/locales.mts` y `src/docs/*/posts/index.md` (`sidebar: false`).
- **Guía de estilo:** §3.
