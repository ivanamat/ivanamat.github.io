# Sitemap con el formato de Sitemap Generator

## Por qué
Search Console sigue mostrando «No se ha podido leer el sitemap» con el `sitemap.xml` de VitePress,
aunque es válido. El usuario ha comprobado que los sitemaps de Sitemap Generator para macOS, la app del
autor, Google los lee enseguida. Elige (8 de diciembre de 2026) que el sitemap siga generándose solo en cada
publicación, pero con el mismo formato que el de la app.

## Qué cambia
- **Formato (H-43):** después de `vitepress build`, `src/scripts/sitemap-format.mjs` reescribe
  `dist/sitemap.xml` como lo escribe Sitemap Generator:
  - una etiqueta por línea y solo los espacios de nombres usados (`xhtml` e `image`);
  - las URL ordenadas por profundidad y alfabéticamente;
  - `lastmod` W3C sin milisegundos, `changefreq` `weekly` y `priority` automática;
  - las imágenes de cada página.
- **Contenido:** el mismo de antes. Las URL, la fecha de cada página (git) y las alternativas de idioma
  siguen saliendo de VitePress.

## Impacto
- **Spec:** `site-seo` (requisito nuevo «Formato del sitemap»).
- **Código:** `src/scripts/sitemap-format.mjs` con sus tests, y `docs:build` en `src/package.json`.
- **Repos privados:** no se copia código de la app. El formato se reproduce en JavaScript a partir de
  su salida.
