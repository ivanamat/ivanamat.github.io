# Guía de estilo visual (referencia para cualquier desarrollo)

Estilo del hub [ivanamat.github.io/macos](https://ivanamat.github.io/macos/). Es la referencia
obligatoria para **cualquier** sitio, documentación, página o interfaz web de Iván Amat (decisión
H-24 del cambio `improve-site-seo-analytics-and-release-sync`). Si el proyecto usa otra tecnología,
se reproducen los mismos tokens y componentes.

Implementación de referencia:
- `src/.vitepress/theme/custom.css` (tokens);
- `src/.vitepress/theme/components/` (componentes);
- `src/.vitepress/theme/strings.ts` y `src/.vitepress/locales.mts` (textos bilingües).

## 1. Principios

- **Aspecto nativo de macOS:** sobrio, con mucho aire, sin adornos. El contenido manda.
- **Un solo acento:** el rojo de marca. Todo lo demás es neutro y sigue el modo claro u oscuro del
  sistema.
- **Bilingüe desde el primer día:** español de España y inglés, con la misma estructura de páginas.
- **Accesible:** contraste AA, foco visible, texto alternativo en todas las imágenes, nada que solo
  se entienda por el color.

## 2. Tokens

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--brand-red` | `#C63F55` | `#C63F55` | Botón principal, nombre del hero |
| `--vp-c-brand-1` | `#B23149` | `#F07B8E` | Enlaces y texto de acento |
| `--vp-c-brand-2` | `#C63F55` | `#E2607A` | Acento secundario |
| `--vp-c-brand-soft` | `rgba(198,63,85,.12)` | `rgba(226,96,122,.16)` | Fondos de insignias |
| `--vp-button-brand-hover-bg` | `#B23149` | `#B23149` | Botón principal al pasar el ratón |
| `--vp-button-brand-active-bg` | `#9E2B40` | `#9E2B40` | Botón principal pulsado |
| `--app-card-radius` | `14px` | | Tarjetas, cajas de descarga, avisos |
| `--app-icon-radius` | `22.5%` | | Iconos sin máscara propia |

Superficies, texto y divisores: los neutros de VitePress (`--vp-c-bg`, `--vp-c-bg-soft`,
`--vp-c-bg-elv`, `--vp-c-text-1`, `--vp-c-text-2`, `--vp-c-divider`, `--vp-c-default-soft`).

## 3. Tipografía

- Base: `-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif`.
- Monoespaciada: `ui-monospace, 'SF Mono', SFMono-Regular, Menlo, monospace`.
- **Sin fuentes web descargadas** (`vitepress/theme-without-fonts`): rapidez y aspecto nativo.
- Titulares del hero con `letter-spacing: -0.02em`.
- Escala: títulos de tarjeta 20 px/600; texto 15 px con interlineado 1,55; metadatos 13–14 px en
  `--vp-c-text-2`; insignias 12 px/600.

## 4. Componentes

| Componente | Forma | Notas |
|---|---|---|
| Botón principal | Píldora (`border-radius: 999px`), `--brand-red`, texto blanco 600, `10px 20px` | Uno por vista: la acción principal (descargar) |
| Botón secundario | Píldora con borde `--vp-c-divider`, fondo `--vp-c-default-soft` al pasar | Instalar, guía, rechazar/aceptar |
| Tarjeta | `--app-card-radius`, fondo `--vp-c-bg-soft`, borde 1 px, `padding: 22px` | Catálogo de apps |
| Caja de descarga | Como la tarjeta, `padding: 24px`, icono + botón + metadatos + SHA-256 | `DownloadButton.vue` |
| Insignia | Píldora 12 px, `--vp-c-brand-soft` / `--vp-c-brand-1` | Versión, «Próximamente» en neutro |
| Aviso flotante | `--vp-c-bg-elv`, radio 14 px, sombra `0 12px 40px rgba(0,0,0,.18)` | `ConsentBanner.vue`; opciones con el mismo peso |
| Avisos de contenido | `::: info`, `::: tip`, `::: warning` de VitePress | Con título corto |

## 5. Iconos, imágenes y capturas

- Icono de cada app: el PNG exportado de **Icon Composer** (`AppIcon-1024.png`), sin redibujar ni
  vectorizar. Ya trae forma, brillo y sombra de macOS.
- Hero: icono a 192/256 px en móvil y tableta, 320 px en escritorio, sin tapar el título.
- Capturas: ventana real de la app con datos de ejemplo (nunca datos reales), clase `screenshot`
  (radio 10 px, sombra suave), en el idioma de la página.
- Imagen social: 1200 × 630, fondo `#1D1D1F`, icono a la izquierda y texto claro.
- Todas las imágenes con `alt` descriptivo.

## 6. Tono y textos

- Español de España claro y profesional; inglés natural, no traducción literal.
- Frases cortas, en segunda persona («descarga», «abre»), sin jerga innecesaria.
- Nombres visibles de las apps tal como aparecen en macOS; los nombres de archivo, solo en rutas y
  comandos.
- Cada página con título y descripción propios (70–160 caracteres).

## 7. Base técnica recomendada

- VitePress (tema por defecto ampliado), `cleanUrls`, búsqueda local, sitemap, locales es/en.
- SEO: canonical, `hreflang` + `x-default`, Open Graph, Twitter y JSON-LD (`src/.vitepress/seo.mts`).
- Analítica solo con consentimiento (Modo de consentimiento v2, `src/.vitepress/analytics.mts`).
