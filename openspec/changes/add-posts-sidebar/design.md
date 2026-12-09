# Diseño

## H-49: barra lateral de publicaciones
- **Origen de los datos:** `postsSidebar()` en `locales.mts` usa `loadPosts()` (`posts.mts`), el mismo
  orden que el listado y el RSS (fecha descendente). Una publicación nueva aparece sola, sin tocar la
  configuración.
- **Estructura:** un grupo «Publicaciones» (texto de `NAV_TEXT`, enlazado al listado) con el título de cada
  publicación. Se usa el título completo: es el que el visitante ve en el listado y en buscadores.
- **Listado sin barra:** `sidebar: false` en `posts/index.md` de los seis idiomas; ya muestra todas las
  publicaciones en tarjetas y mantiene el ancho de la cabecera (H-48).
- **Anchos:** las publicaciones pasan a la rejilla de VitePress con barra lateral, como las guías: texto de
  hasta 800 px desde 1280 px (H-46) y el índice a su derecha. La regla de H-48 queda para las páginas sin
  barra (el listado y privacidad).
