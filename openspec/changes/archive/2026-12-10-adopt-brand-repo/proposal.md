## Why

Desde el 10 de diciembre de 2026 la marca AMAT vive en un solo repo privado, `ivanamat/brand`
(cambio `bootstrap-brand`). El hub guardaba los originales del logotipo, su generador y la guía de
estilo de todos los desarrollos, y repetía a mano los colores en `custom.css`; las aplicaciones y
tech.ivanamat.es tenían copias propias de los mismos archivos.

## What Changes

- Logotipos, favicons, imagen social, iconos web de las aplicaciones y tokens de color pasan a ser
  copias de `brand` 1.0.0 declaradas en `brand.json`, fijadas por SHA-256 en `brand.lock` y
  comprobadas en el CI con `.brand/check.py`. Los archivos no cambian: son idénticos byte a byte.
- `custom.css` toma los valores de `amat-tokens.css` (copia de `dist/tokens.css`); los colores
  resultantes son los mismos en claro y en oscuro.
- Se quitan `src/assets/brand/source/` (originales de Icon Composer y logotipos planos) y
  `src/scripts/brand/generate-brand.swift`: están en `brand`.
- `openspec/style-guide.md` pasa a `openspec/site-guide.md` con lo propio del sitio; la guía general
  está en `brand` (`guidelines/style-guide.md`).

## Capabilities

### New Capabilities
<!-- Ninguna. -->

### Modified Capabilities
- `catalog-site`: origen de los recursos gráficos y ubicación de la guía de estilo.

## Impact

- `brand.json`, `brand.lock`, `.brand/check.py`, `src/.vitepress/theme/{amat-tokens.css,custom.css,index.ts}`,
  `src/assets/`, `openspec/site-guide.md`, `ci.yml` y la documentación que citaba la guía.
- Sin cambios visibles en el sitio.
