## Why

En el listado de publicaciones (`/<idioma>/posts/`) cada tarjeta mide distinto: el título ocupa dos o
tres líneas, la descripción cuatro o cinco y «Leer» queda a distinta altura. La imagen de arriba es la
de compartir (1200 × 630), con textos que en una tarjeta se ven diminutos. Iván Amat comparó cinco
propuestas el 2026-12-14 y eligió probar la E: la captura de la aplicación en un escenario.

## What Changes

- Tarjeta con un **escenario** de proporción fija (16:10) arriba: la captura de la aplicación entera,
  sin recortar, como una ventana de macOS sobre un fondo neutro.
- Debajo, el icono y el nombre de la aplicación, la fecha, el título (hasta dos líneas), la
  descripción (hasta tres) y «Leer» siempre al pie: todas las tarjetas miden lo mismo.
- Frontmatter nuevo y opcional de las publicaciones: `cover` (la captura del listado) y `app` (el
  `slug` de la aplicación). Sin `cover`, el escenario usa `image`. `image` sigue siendo la imagen para
  compartir y del RSS.
- `check:seo` comprueba que existan la captura y la aplicación.

## Capabilities

### New Capabilities

### Modified Capabilities

- `domain-integration`: requisito nuevo «Tarjetas del listado de publicaciones».

## Impact

- `src/.vitepress/theme/components/PostList.vue`, `theme/posts.data.mts`, `.vitepress/posts.mts`,
  `scripts/check-seo.mjs` y sus tests.
- Frontmatter de las dos publicaciones en los seis idiomas.
