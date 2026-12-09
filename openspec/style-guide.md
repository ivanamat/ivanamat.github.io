# Guía de estilo visual (referencia para cualquier desarrollo)

Estilo del sitio [ivanamat.github.io](https://ivanamat.github.io/). Es la referencia
obligatoria para **cualquier** sitio, documentación, página o interfaz web de Iván Amat (decisión
H-24 del cambio `improve-site-seo-analytics-and-release-sync`). Si el proyecto usa otra tecnología,
se reproducen los mismos tokens y componentes.

Implementación de referencia:
- `src/.vitepress/theme/custom.css` (tokens);
- `src/.vitepress/theme/components/` (componentes);
- `src/.vitepress/theme/strings.ts` y `src/.vitepress/locales.mts` (textos en los seis idiomas).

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

### Anchos de página (H-46)

| Zona | Ancho máximo | Desde |
|---|---|---|
| Cabecera y portadas (hero, tarjetas y contenido de debajo), alineadas, con 32 px de margen lateral | `--app-wide-max-width`: 1376 px (`--vp-layout-max-width` − 64 px) | Siempre (margen de 32 px desde 768 px, H-47) |
| Texto del hero | `--app-hero-text-max-width`: 720 px | 1280 px (por debajo, los 592 px de VitePress, para dejar sitio al logotipo) |
| Columna de texto de la documentación | `--app-doc-text-max-width`: 800 px (unas 90 letras por línea), con el índice de 256 px a la derecha | 1280 px |
| Listado de publicaciones (sin barra ni índice) | La caja de la cabecera, a todo su ancho (H-48) | 768 px |
| Páginas sin barra lateral con índice (privacidad) | Texto de hasta 800 px e índice, juntos y centrados (H-50) | 1280 px |
| Páginas con barra lateral (cada publicación, con la lista de publicaciones; páginas de cada app, con el catálogo) | Rejilla de VitePress: barra, texto de hasta 800 px e índice, juntos (H-49) | 1280 px |

En tabletas y móviles se usan los anchos de VitePress. No se ensancha más el texto largo: pasadas unas
90 letras por línea se lee peor.

## 4. Componentes

| Componente | Forma | Notas |
|---|---|---|
| Botón principal | Píldora (`border-radius: 999px`), `--brand-red`, texto blanco 600, `10px 20px` | Uno por vista: la acción principal (descargar) |
| Botón secundario | Píldora con borde `--vp-c-divider`, fondo `--vp-c-default-soft` al pasar | Instalar, guía, rechazar/aceptar |
| Tarjeta | `--app-card-radius`, fondo `--vp-c-bg-soft`, borde 1 px, `padding: 22px` | Catálogo de apps |
| Caja de descarga | Como la tarjeta, `padding: 24px`, icono + botón + metadatos + SHA-256 | `DownloadButton.vue` |
| Insignia | Píldora 12 px, `--vp-c-brand-soft` / `--vp-c-brand-1` | Versión, «Próximamente» en neutro |
| Barra lateral de publicaciones | Títulos completos, una línea `--vp-c-divider` de 1 px entre publicación y publicación, la abierta en `--vp-c-brand-1` | Publicaciones (H-49, H-50) |
| Aviso flotante | `--vp-c-bg-elv`, radio 14 px, sombra `0 12px 40px rgba(0,0,0,.18)` | `ConsentBanner.vue`; opciones con el mismo peso |
| Avisos de contenido | `::: info`, `::: tip`, `::: warning` de VitePress | Con título corto |
| Menú con selección | Lista del menú de VitePress; la opción en uso lleva a la izquierda una ✓ (`--vp-c-brand-1`) y va en negrita; las demás dejan el mismo hueco | Idioma y apariencia (Automático / Claro / Oscuro), `components/menus/` (H-41) |
| Cabecera | Sin línea de separación con scroll 0 y con ella al bajar, igual en todas las páginas; la línea bajo el título, encima de la barra lateral, siempre | `custom.css` (H-42) |
| Cursor | Flecha sobre el texto; mano en enlaces y botones; cursor de texto solo en campos editables | `custom.css` (H-42) |

## 5. Iconos, imágenes y capturas

- Icono de cada app: el PNG exportado de **Icon Composer** (`AppIcon-1024.png`), sin redibujar ni
  vectorizar. Ya trae forma, brillo y sombra de macOS.
- Hero: icono a 192/256 px en móvil y tableta, 320 px en escritorio, sin tapar el título.
- Capturas: ventana real de la app con datos de ejemplo (nunca datos reales), clase `screenshot`
  (radio 10 px, sombra suave), en el idioma de la página.
- Imagen social: 1200 × 630, fondo `#1D1D1F`, icono a la izquierda y texto claro.
- Todas las imágenes con `alt` descriptivo.

**Formato servido (H-45):** los originales son PNG en `src/assets/`; las páginas usan el WebP que se genera al
compilar (calidad 90 en logotipos e iconos, sin pérdida en capturas), siempre con `width` y `height`. Favicon,
manifiesto y `og:image` siguen en PNG.

## 6. Tono y textos

- Español de España claro y profesional; inglés natural, no traducción literal.
- Frases cortas, en segunda persona («descarga», «abre»), sin jerga innecesaria.
- Nombres visibles de las apps tal como aparecen en macOS; los nombres de archivo, solo en rutas y
  comandos.
- Cada página con título y descripción propios (70–160 caracteres).

## 7. Base técnica recomendada

- VitePress (tema por defecto ampliado), `cleanUrls`, búsqueda local, sitemap y los seis idiomas.
- SEO: canonical, `hreflang` + `x-default`, Open Graph, Twitter y JSON-LD (`src/.vitepress/seo.mts`).
- Analítica solo con consentimiento (Modo de consentimiento v2, `src/.vitepress/analytics.mts`).

## 8. Normas comunes del dominio ivanamat.github.io

Desde H-36 todo el dominio es un solo sitio, el de este repo (`ivanamat/ivanamat.github.io`). Si algún
día se publica otra web bajo el dominio, cumple estas normas (H-32, H-33, H-35):

- **Seis idiomas** (`es`, `en`, `fr`, `de`, `pt`, `zh`) con las mismas páginas en cada uno, y una raíz que
  redirige al idioma guardado o al del navegador (inglés si no es ninguno).
- **`domain.mts`** copiado literalmente: idiomas, textos de la cabecera y claves de `localStorage`.
- **Mismo menú principal (H-35):** «Inicio», «Publicaciones» y «Aplicaciones para macOS», en ese orden y en el
  idioma de la página. Sale solo de `NAV` en `domain.mts`; ninguna sección añade elementos propios a la
  cabecera (lo propio va en su barra lateral, como «Todas las aplicaciones» en las apps). Un elemento nuevo se añade a
  `NAV` (y a todas las webs del dominio a la vez, si hubiera más de una); el test del menú falla si la
  cabecera no coincide.
- **Preferencias compartidas:** idioma (`hub-lang`), cookies (`hub-consent`) y apariencia
  (`vitepress-theme-appearance`).
- **Analítica:** Tag Manager `GTM-PD2KCFR2` con consentimiento denegado por defecto, el mismo aviso de
  cookies y el evento `hub_page_view` con `site` = sección de la página (H-39).
- **Search Console:** la propiedad de prefijo `https://ivanamat.github.io/` y un solo `/sitemap.xml`.
- **Título junto al logotipo:** «Iván Amat».
- **Privacidad:** una sola política para todo el dominio, enlazada desde el pie de cada web.
