# Diseño

## H-47: todas las secciones alineadas con la cabecera
- **VPHomeContent:** VitePress envuelve el Markdown de `layout: home` en `.vp-doc.container` (máximo
  1280 px con 64 px de margen: 1152 px útiles), distinto del hero y las tarjetas. Con el margen de 32 px,
  su máximo pasa a `--app-wide-max-width + 64px`.
- **Márgenes:** la cabecera usa 32 px desde 768 px; el hero, las tarjetas y VPHomeContent usaban 48 px
  (640–959) y 64 px (≥ 960). Se igualan a 32 px desde 768 px. En móvil, todo sigue con 24 px.
- **Páginas sin índice** (`aside: false`, el listado de publicaciones): `.content` mide lo mismo que el
  texto y el índice de una publicación (800 + 64 + 256 px) y no lleva margen derecho, igual que la
  columna de texto de una publicación, que llega hasta el índice.
- **Páginas con la barra lateral del catálogo** (presentación, instalación y guía de cada app): siguen el
  diseño de VitePress con barra lateral; su columna de texto llega a 767 px a 1728 px.
