# Guía del sitio ivanamat.github.io

**La marca AMAT** (Manual de Marca, Guía de Estilos y Sistema de Diseño) vive en el repo privado
`ivanamat/brand`, en `docs/`. Llega a este sitio por paquetes con `brand-sync` v2 (H-55): el tema de
VitePress `src/.vitepress/theme/brand/amat-vitepress.css`, que da colores, acabado glossy, modos claro
y oscuro y las clases `.amat-*` de los componentes propios (H-56), y los logotipos, el favicon, la
imagen social y los iconos de las aplicaciones en `src/assets/`.

Esta guía recoge lo **propio del sitio**: cómo se aplica la guía general con VitePress y las normas
del dominio. Implementación: `src/.vitepress/theme/custom.css` y `components/`; textos en
`src/.vitepress/theme/strings.ts` y `src/.vitepress/locales.mts`.

## 1. Implementación en VitePress

- Tema por defecto ampliado, sin fuentes web (`vitepress/theme-without-fonts`), con el tema de la marca
  encima, línea Tech. `custom.css` no asigna colores: solo la maquetación del sitio y la fuente.
- Fuente del sistema (SF Pro en el Mac), excepción a Archivo elegida por Iván Amat (H-57); Archivo
  está preparada en `fonts.css`, sin importar.
- Acabado de los componentes propios con las clases de la marca: tarjetas `.amat-card`, botones
  `.amat-button` y `.amat-button-secondary`, insignias `.amat-badge` y `.amat-badge-neutral` (H-56).
- Componentes del tema: `AppCatalog`, `AppIcon`, `DownloadButton` (caja de descarga: icono, botón,
  metadatos y SHA-256), `ConsentBanner` (aviso flotante), `PostList`, `PostMeta`, `DocFooterLinks` y los
  menús de idioma y apariencia de `components/menus/` (H-41).
- Cabecera sin línea de separación con scroll 0 y con ella al bajar, igual en todas las páginas; la
  línea bajo el título, encima de la barra lateral, siempre (H-42). Cursor: flecha sobre el texto,
  mano en enlaces y botones (H-42).
- Barra lateral de publicaciones: títulos completos, una línea `--vp-c-divider` de 1 px entre
  publicación y publicación, la abierta en `--vp-c-brand-1` (H-49, H-50).
- Avisos de contenido: `::: info`, `::: tip`, `::: warning` de VitePress, con título corto.
- Imágenes: los originales PNG están en `src/assets/`; las páginas usan el WebP que se genera al
  compilar (H-45).

## 2. Anchos de página (H-46)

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

## 3. Base técnica

- VitePress (tema por defecto ampliado), `cleanUrls`, búsqueda local, sitemap y los seis idiomas.
- SEO: canonical, `hreflang` + `x-default`, Open Graph, Twitter y JSON-LD (`src/.vitepress/seo.mts`).
- Analítica solo con consentimiento (Modo de consentimiento v2, `src/.vitepress/analytics.mts`).

## 4. Normas comunes del dominio ivanamat.github.io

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
