# Recursos gráficos

Todo lo que el sitio usa como logotipo, favicon, icono o captura sale de esta carpeta. No se
inventan logotipos ni se usan imágenes de fuera de aquí.

## Marca (`brand/`)

El logotipo es el icono «AMAT» creado con **Icon Composer** (`source/AppIcon.icon`). Los archivos de
`png/`, `favicon/` y `social/` se **generan** a partir de `source/app-icon-1024.png` con
`swift scripts/brand/generate-brand.swift` (desde `src/`). No se editan a mano. El script solo escala, recorta y
compone: nunca redibuja el icono.

| Archivo | Qué es |
|---|---|
| `source/app-icon-1024.png` | Icono exportado de Icon Composer (1024², con el margen y la sombra de macOS). **Original del logotipo.** |
| `source/AppIcon.icon/` | Documento de Icon Composer (capas, cristal y degradado) con `Assets/amat.svg`. |
| `source/ia-monogram-original.png`, `amat-logo-original.png` | Logos planos originales de Photoshop. Se conservan como referencia; el sitio no los usa. |
| `png/logo-<px>.png` | Icono completo, con su margen: 64, 128, 256, 512 y 1024 px. Para la portada y el README. |
| `png/logo-tile-<px>.png` | Solo el cuerpo del icono, sin margen: 16, 32, 48, 64 y 128 px. Se lee mejor en pequeño (cabecera del sitio). |
| `favicon/favicon.ico` (16/32/48), `favicon-32.png` | Favicon del sitio. |
| `favicon/apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | iOS y manifiesto web. Los de iOS y maskable llevan fondo rojo porque esas plataformas no admiten transparencia; el maskable deja un 10 % de margen de seguridad. |
| `social/og-image.png` (1200×630) | Vista previa al compartir enlaces (Open Graph y Twitter). |

### Colores

| Uso | Color |
|---|---|
| Rojo de marca (degradado de Icon Composer, decisión A-29 de File Transfer) | `#C63F55` |
| Fondo de la imagen social | `#1D1D1F` |

## Apps (`apps/<slug>/`)

| Archivo | Qué es |
|---|---|
| `icon/icon-<px>.png` | Icono de la app (render «Default» de macOS), en 16, 32, 64, 128, 256, 512 y 1024 px. |
| `icon/icon-dark-<px>.png` | Variante para el modo oscuro, en los mismos tamaños. |
| `screenshots/<idioma>/<pantalla>.png` | Capturas por idioma de la interfaz. Nombres en inglés y kebab-case (`main-window.png`, `transfers.png`, …). |

Una app nueva necesita como mínimo `icon/icon-1024.png`. Los demás tamaños se generan con
`sips -z <px> <px>`.
