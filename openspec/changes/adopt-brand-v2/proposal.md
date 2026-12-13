# Proposal

## Why

La marca AMAT se ha rehecho desde `v0.1.0` (rojo sangre `#C8102E`, glossy crystal, Archivo y
JetBrains Mono, líneas Tech y Audiovisual) y ya distribuye paquetes firmados con `brand-sync` v2. El
hub sigue con la marca anterior: `brand.json` v1 (`v1.0.0`), `amat-tokens.css` con el rojo antiguo,
la fuente del sistema y estilos propios en `custom.css` y en cada componente. Es el primer proyecto
de la fase 5 de la marca: migrar los cuatro proyectos a la v2.

## What Changes

- **Marca v2 (H-55):** `brand.json` v2 con `"version": "0.7.0"` y los paquetes `components-vitepress`,
  `fonts`, `favicon`, `logo`, `social` y `app-icon-<slug>`, cada uno con solo los archivos que usa el
  sitio (filtro de `brand.json` de la marca, B-55). Se retiran `brand.lock` v1, `.brand/check.py` y
  las copias que ya no se usan; el CI pasa a `python3 .brand/brand-sync check`.
- **Tema (H-56):** `amat-vitepress.css` sustituye a `amat-tokens.css` y a la asignación de colores de
  `custom.css`, que se queda con la maquetación propia del sitio (anchos, cabecera, cursor, barra
  lateral de publicaciones). Línea Tech en todo el sitio.
- **Componentes propios (H-56):** `AppCatalog`, `DownloadButton`, `PostList`, `ConsentBanner` y los
  demás usan las clases `.amat-*` del tema (tarjetas, botones e insignias) en lugar de sus estilos de
  acabado; se quedan con su maquetación.
- **Tipografía (H-57):** Archivo y JetBrains Mono de la marca, servidas por el sitio. Iván Amat quiere
  poder volver a la fuente del sistema si no le convence: la fuente está en un único punto del tema y
  se revisa con capturas de las dos antes de cerrar el cambio.
- **Recursos con nombres v2:** logotipo cuadrado de Tech en la barra y la portada, favicon e imagen
  social nuevos, iconos de las aplicaciones; las páginas de los seis idiomas y `seo.mts` apuntan a las
  rutas nuevas.
- `openspec/site-guide.md` §1 y el requisito de marca de `catalog-site` se actualizan.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `catalog-site`: «Recursos de marca desde ivanamat/brand» pasa a `brand-sync` v2 con paquetes, el
  tema de la marca y su comprobación en el CI.

## Fuera de alcance

- Contenido, textos e idiomas: no cambia ninguna página salvo las rutas de los recursos.
- La línea Audiovisual: el hub es todo Tech.
- Las aplicaciones (File Transfer y Sitemap Generator), que migran con sus propios cambios.

## Impact

- `brand.json`, `brand.lock`, `.brand/`, `.github/workflows/ci.yml` (paso de la marca).
- `src/.vitepress/theme/` (`index.ts`, `custom.css`, `brand/`, componentes), `src/.vitepress/config.mts`,
  `src/.vitepress/seo.mts`, `src/assets/brand/`, `src/assets/apps/*/icon/`, `src/docs/*/index.md` y
  `src/docs/*/apps/index.md`, `src/docs/public/site.webmanifest`, `src/scripts/sync-assets.mjs` y sus
  tests.
- Depende de que la marca publique `v0.7.0` (`add-package-file-filters`).
