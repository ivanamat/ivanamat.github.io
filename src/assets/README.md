# Recursos gráficos

Todo lo que el sitio usa como logotipo, favicon, icono o captura sale de esta carpeta. No se
inventan logotipos ni se usan imágenes de fuera de aquí.

## Marca (`brand/`)

Los archivos de `logo/`, `favicon/` y `social/` son **copias** del repo privado `ivanamat/brand`
(H-55), declaradas por paquetes en `/brand.json` y fijadas por SHA-256 en `/brand.lock`. No se editan
aquí: el CI falla si alguno no coincide (`python3 .brand/brand-sync check`). Los maestros y la guía
de uso del logotipo están en `brand`.

| Archivo | Qué es | Paquete |
|---|---|---|
| `logo/png/amat-tech-square-<px>.png` | Logotipo cuadrado de la línea Tech, glossy: 128, 256, 512 y 1024 px. 128 en la cabecera y 512 en las portadas. | `logo` |
| `favicon/favicon.ico` (16/32/48), `favicon-32.png`, `favicon.svg` | Favicon del sitio. | `favicon` |
| `favicon/apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | iOS y manifiesto web. | `favicon` |
| `social/og/ivanamat-github-io.png` (1200×630) | Vista previa al compartir enlaces (Open Graph y Twitter). | `social` |

Para cambiar un logotipo: se cambia en `brand`, se publica una versión y aquí se sube `version` en
`brand.json` y se ejecuta `.brand/brand-sync sync`.

## Apps (`apps/<slug>/`)

| Archivo | Qué es |
|---|---|
| `icon/icon-<px>.png` | Icono de la app (render «Default» de macOS), en 16, 32, 64, 128, 256, 512 y 1024 px. Copia de `brand` (paquete `app-icon-<slug>`). |
| `icon/icon-dark-<px>.png` | Variante para el modo oscuro, en los mismos tamaños. Copia de `brand`. |
| `screenshots/<idioma>/<pantalla>.png` | Capturas por idioma de la interfaz. Nombres en inglés y kebab-case (`main-window.png`, `transfers.png`, …). |

Los iconos de una aplicación nueva se generan en `brand` (`scripts/build.py`) y se añaden a
`/brand.json`. Las capturas no son de marca: se guardan aquí.
