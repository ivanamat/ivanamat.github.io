# Rendimiento de las páginas

## Por qué
PageSpeed Insights (8 de diciembre de 2026) avisa de:
- entrega de imágenes mejorable (100 KiB);
- imágenes sin `width` ni `height`;
- solicitud de LCP descubierta tarde;
- JavaScript sin usar (75 KiB) y una tarea larga;
- caché corta (192 KiB);
- CSS que bloquea el renderizado.

El usuario aprueba optimizar todo lo que se pueda, incluida la carga diferida de Tag Manager.

## Qué cambia (H-45)
- **Imágenes en WebP:**
  - Se generan en cada compilación a partir de los PNG de `src/assets/`, que siguen siendo los originales.
  - Logotipos e iconos con calidad 90 (unas 10 veces menos peso, sin diferencia visible). Capturas y
    demás imágenes sin pérdida (unas 5 veces menos).
  - Las páginas usan los WebP. Los iconos del sistema (favicon, manifiesto) y las imágenes para redes
    sociales (`og:image`) siguen en PNG.
- **Tamaños y carga diferida:**
  - `width` y `height` en todas las imágenes.
  - `loading="lazy"` y `decoding="async"` en las imágenes del contenido.
- **Imagen principal de las portadas:** `fetchpriority="high"` y precarga en `<head>`.
- **Tag Manager diferido:**
  - el consentimiento denegado por defecto y la decisión guardada se siguen declarando al principio;
  - el contenedor se descarga cuando la página ya ha cargado;
  - los eventos anteriores esperan en `dataLayer`.
- **Sin cambios:** la caché (GitHub Pages fija `max-age=600` y no se puede cambiar) y el CSS de VitePress.

## Impacto
- **Specs:** nueva `site-performance`; `site-analytics` (carga de Tag Manager).
- **Código:**
  - `sharp` como dependencia de desarrollo;
  - `scripts/lib/images.mjs`, `scripts/sync-assets.mjs` y `.vitepress/config.mts` (Markdown, portadas y
    logotipo);
  - `AppIcon.vue`, `PostList.vue` y `analytics.mts`;
  - tests.
