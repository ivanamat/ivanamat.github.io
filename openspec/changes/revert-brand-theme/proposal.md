## Why

Iván Amat revisó el 2026-12-15 el hub con la marca v2 y el cristal (H-56, H-59) y pidió volver al
aspecto de antes de la migración, conservando los logotipos nuevos y la disposición de las tarjetas de
Publicaciones (H-58), sin sus efectos. El estilo nuevo se valorará más adelante.

## What Changes

- El sitio deja de importar el tema de la marca (`amat-vitepress.css`, `amat-spotlight.js`) y las
  fuentes: vuelven `amat-tokens.css` y `custom.css` de antes de la migración (H-60).
- `AppCatalog`, `DownloadButton` y `ConsentBanner` vuelven a su versión anterior; `PostList` conserva
  la disposición de H-58 con la tarjeta de antes.
- `brand.json` sin los paquetes `components-vitepress` y `fonts`; siguen el logotipo, el favicon, la
  imagen social y los iconos de las aplicaciones de la marca v2.

## Capabilities

### New Capabilities

### Modified Capabilities

- `catalog-site`: «Recursos de marca desde ivanamat/brand» sin el tema; fuera «Acabado de cristal de la
  marca».

## Impact

`brand.json`, `brand.lock`, `src/.vitepress/theme/` (`index.ts`, `custom.css`, `amat-tokens.css`,
componentes), sin `theme/brand/` ni `fonts.css`.
