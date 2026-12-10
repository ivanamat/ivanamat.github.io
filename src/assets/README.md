# Recursos gráficos

Todo lo que el sitio usa como logotipo, favicon, icono o captura sale de esta carpeta. No se
inventan logotipos ni se usan imágenes de fuera de aquí.

## Marca (`brand/`)

Los archivos de `png/`, `favicon/` y `social/` son **copias** del repo privado `ivanamat/brand`
(H-54), declaradas en `/brand.json` y fijadas por SHA-256 en `/brand.lock`. No se editan aquí: el CI
falla si alguno no coincide (`python3 .brand/check.py`). Los originales (Icon Composer, logotipos
planos), el generador y la guía de uso del logotipo están en `brand`.

| Archivo | Qué es | Origen en `brand` |
|---|---|---|
| `png/logo-<px>.png` | Icono completo, con su margen: 64, 128, 256, 512 y 1024 px. Para la portada y el README. | `logo/png/` |
| `png/logo-tile-<px>.png` | Solo el cuerpo del icono, sin margen: 16, 32, 48, 64 y 128 px (cabecera del sitio). | `logo/png/` |
| `png/logo-circle-<px>.png` | Versión circular: 64 a 1024 px (avatar). | `logo/png/` |
| `favicon/favicon.ico` (16/32/48), `favicon-32.png` | Favicon del sitio. | `favicon/` |
| `favicon/apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | iOS y manifiesto web; los de iOS y maskable llevan fondo rojo porque esas plataformas no admiten transparencia. | `favicon/` |
| `social/og-image.png` (1200×630) | Vista previa al compartir enlaces (Open Graph y Twitter). | `social/og/ivanamat-github-io.png` |

Para cambiar un logotipo: se cambia en `brand`, se publica una versión y aquí se ejecuta
`brand-sync . --version X.Y.Z`.

## Apps (`apps/<slug>/`)

| Archivo | Qué es |
|---|---|
| `icon/icon-<px>.png` | Icono de la app (render «Default» de macOS), en 16, 32, 64, 128, 256, 512 y 1024 px. Copia de `brand` (`apps/<slug>/png/`). |
| `icon/icon-dark-<px>.png` | Variante para el modo oscuro, en los mismos tamaños. Copia de `brand`. |
| `screenshots/<idioma>/<pantalla>.png` | Capturas por idioma de la interfaz. Nombres en inglés y kebab-case (`main-window.png`, `transfers.png`, …). |

Los iconos de una aplicación nueva se generan en `brand` (`scripts/build.py`) y se añaden a
`/brand.json`. Las capturas no son de marca: se guardan aquí.
