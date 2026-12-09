# Diseño

## H-48: páginas de documentación sin barra lateral alineadas con la cabecera
- **Caja:** `.VPDoc:not(.has-sidebar) .container` mide `--app-wide-max-width` desde 768 px. VPDoc ya tiene
  32 px de margen lateral desde 768 px, el mismo que la cabecera, así que empieza y acaba donde ella.
- **Reparto:** el contenedor reparte con `justify-content: space-between`; `.content` pierde sus 32 px de
  margen y la columna de texto (`.content-container`) se pega a la izquierda (`margin-left: 0`) con su
  máximo de 800 px (H-46). El índice, de 256 px, queda al final, en el borde derecho de la cabecera.
- **Sin índice:** `.content-container` sin máximo: el listado ocupa todo el ancho.
- **Hueco entre texto e índice:** a 1728 px quedan unos 320 px entre ambos. Se acepta: alinear los bordes
  con la cabecera manda, y ensanchar el texto pasaría de unas 90 letras por línea (H-46).
- **Páginas con barra lateral** (las de cada app): sin cambios; siguen la rejilla de VitePress con barra.
- Sustituye la regla de H-47 que daba al listado la caja de una publicación centrada.
