# Diseño

## H-46: anchos de página en escritorio
- **Referencia:** la cabecera de VitePress mide `--vp-layout-max-width − 64 px` = 1376 px. Las portadas
  (`layout: home`) usan ese mismo ancho, con un token propio, `--app-wide-max-width`, para que la
  cabecera y el contenido queden alineados en cualquier pantalla de más de 1440 px.
- **Hero:** VitePress limita el texto a 592 px (576 px la frase) para dejar sitio al icono. Con 1376 px
  sobra espacio, así que la columna pasa a 720 px; el icono sigue a la derecha, a 320 px (H-21).
- **Texto largo:** la columna de las páginas de documentación pasa de 688 a 800 px. Con 15–16 px de
  letra son unas 85–90 letras por línea, el máximo cómodo de lectura; por eso no se iguala a la
  cabecera. El índice lateral mantiene sus 256 px.
- **Solo escritorio:** el contenedor de las portadas se ensancha siempre (es un máximo); la columna del hero y
  el texto de la documentación, desde 1280 px. Entre 960 y 1279 px una columna de 720 px no dejaba sitio al
  logotipo de 320 px, así que ahí se mantienen los anchos de VitePress. En tabletas y móviles nada cambia.
- **Prioridad:** las reglas de VitePress llevan el atributo del componente (`[data-v-…]`). Las de la
  documentación empiezan por `.VPContent` para ganarles.
- **Páginas con barra lateral** (guías de las apps): la columna llega hasta 800 px si cabe; con la barra del
  catálogo, a 1728 px queda en unos 770 px.
- **Sin tocar VitePress:** todo se hace en `custom.css` sobre sus clases (`.VPHero`, `.VPFeatures`,
  `.VPDoc`), igual que en H-21 y H-42.
