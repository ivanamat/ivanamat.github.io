## Why

La marca `0.8.0` (con su corrección `0.8.1`) trae al tema de VitePress el acabado de cristal blanco con `:hover` y un foco que
sigue al cursor (B-56), insignias planas (B-57) y el nombre de la portada en rojo sangre en los dos
modos (B-58). Iván Amat lo aprobó el 2026-12-14 sobre una demo del hub y pidió publicarlo ya.

## What Changes

- `brand.json` con la marca `0.8.0` (con su corrección `0.8.1`); el paquete `components-vitepress` trae también `amat-spotlight.js`.
- `index.ts` importa `brand/amat-spotlight.js` después de la hoja de la marca.
- Sin la regla propia del borde rojo al pasar por una publicación: el canto de cristal lo sustituye.
- Insignias del catálogo con 3 px de relleno vertical, como las de la marca.

## Capabilities

### New Capabilities

### Modified Capabilities

- `catalog-site`: requisito nuevo «Acabado de cristal de la marca».

## Impact

`brand.json`, `brand.lock`, `src/.vitepress/theme/brand/`, `theme/index.ts`, `PostList.vue`,
`AppCatalog.vue`.
