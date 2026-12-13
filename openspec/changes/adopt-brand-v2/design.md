# Design

## Context

El hub recibe la marca anterior con `brand-sync` v1 (H-54): copias sueltas declaradas en
`brand.json`, `amat-tokens.css` con las variables `--amat-*` antiguas, que `custom.css` asigna a las de
VitePress, y componentes con su propio acabado. La marca v2 ofrece el tema `amat-vitepress.css` (B-42),
clases `.amat-*` para los componentes propios (B-49) y paquetes firmados con filtro de archivos
(B-55). Ver proposal.md · Why.

## Goals / Non-Goals

**Goals:**

- Que el hub tenga la marca v2 entera desde sus paquetes, sin ninguna receta de marca propia.
- Que no cambie la maquetación, el contenido, los idiomas ni el rendimiento del sitio.
- Poder volver a la fuente del sistema con un cambio de una línea.

**Non-Goals:**

- Rediseñar páginas o componentes: solo cambian colores, acabado, tipografía y recursos.

## Decisions

### H-55: Marca v2 con `brand-sync` v2

`brand.json` v2, `"version": "0.7.0"`:

| Paquete | Carpeta | Archivos |
|---|---|---|
| `components-vitepress` | `src/.vitepress/theme/brand/` | todos (`amat-vitepress.css`, `README.md`) |
| `fonts` | `src/.vitepress/theme/brand/fonts/` | `*.woff2` y `*/ofl.txt` (sin los `.ttf`) |
| `favicon` | `src/assets/brand/favicon/` | `*.png`, `favicon.ico` y `favicon.svg` (el `site.webmanifest` es del sitio) |
| `logo` | `src/assets/brand/logo/` | `png/amat-tech-square-*.png` |
| `social` | `src/assets/brand/social/` | `og/ivanamat-github-io.png` |
| `app-icon-<slug>` | `src/assets/apps/<slug>/icon/` | `icon-*.png` (sin el `.icns` ni el documento de Icon Composer) |

- Se borran `brand.lock` v1, `.brand/check.py` y las copias v1 que nadie usa (`logo-circle-*`,
  `logo-*`, `logo-tile-*`, `og-image.png`).
- El CI ejecuta `python3 .brand/brand-sync check`, sin red ni acceso a la marca. Sincronizar solo se
  hace en el Mac (`.brand/brand-sync sync`), que tiene acceso al repositorio privado.
- *Alternativa descartada:* paquetes enteros. Unos 20 MB y más de 150 archivos sin uso en el
  repositorio público y en la web.

### H-56: Tema y componentes de la marca

- `index.ts` importa el tema por defecto sin fuentes, `fonts.css` (los `@font-face` de la marca) y
  `brand/amat-vitepress.css`, y después `custom.css`.
- `custom.css` pierde la asignación de colores, `--brand-red` y los radios: los da el tema. Se queda
  con lo propio del sitio (anchos H-46, H-48 y H-50, cabecera H-42, cursor, barra lateral de
  publicaciones, capturas con aspecto de ventana e icono del hero H-21).
- Componentes: cada tarjeta, botón e insignia lleva su clase `.amat-*`: tarjetas del catálogo y de
  publicaciones `.amat-card`, botón de descarga `.amat-button`, botones del aviso de cookies
  `.amat-button` y `.amat-button-secondary`, insignias de versión y «Próximamente» `.amat-badge` y
  `.amat-badge-neutral`. Sus `<style>` conservan solo la maquetación; cualquier color que quede sale
  de las variables del tema (`--vp-c-*` o `--amat-*`).
- *Alternativa descartada:* mantener los estilos de los componentes con los colores nuevos. Sería
  receta de marca en un proyecto.

### H-57: Tipografía de la marca, reversible

- `fonts.css` declara Archivo (400, 500, 600, 700 y 800) y JetBrains Mono (400 y 500) desde
  `brand/fonts/`, con `font-display: swap`; el tema de la marca ya asigna `--vp-font-family-base` y
  `--vp-font-family-mono`.
- Para volver a la fuente del sistema basta con un bloque al final de `custom.css`, que se deja
  escrito y comentado:

  ```css
  html:root { --vp-font-family-base: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif; }
  ```

  y quitar la importación de `fonts.css`. Las capturas del cambio muestran las dos para que Iván Amat
  elija antes de archivarlo; si elige la del sistema, se queda así y se anota aquí.
- Rendimiento: solo se precargan Archivo 400 y 700 (los pesos del texto y los títulos); se comprueba
  con las pruebas de `site-performance`.

## Risks / Trade-offs

- [Archivo ocupa más que SF Pro y algún texto cambia de línea] → Revisión de las capturas en los seis
  idiomas, en móvil y escritorio.
- [Rutas de recursos nuevas] → Las comprueban `docs:build` (enlaces rotos) y los tests de
  `sync-assets`; el `site.webmanifest` y `seo.mts` se actualizan a la vez.
- [El hub es público y la marca privada] → Solo llegan copias de los archivos que se publican en la
  web, como hasta ahora.

## Migration Plan

1. Requiere la marca `v0.7.0`.
2. En `feat/adopt-brand-v2`: `brand.json` v2 y `sync`, tema, componentes, rutas y CI; capturas antes y
   después en claro y oscuro, con Archivo y con la fuente del sistema.
3. Revisión de Iván Amat, pull request con su confirmación y despliegue de Pages.
4. Para volver atrás: revertir el merge; `brand.json` v1 y `.brand/check.py` vuelven con él.
