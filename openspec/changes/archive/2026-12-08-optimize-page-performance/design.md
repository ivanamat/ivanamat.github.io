# Diseño

## H-45: imágenes WebP generadas, tamaños explícitos y analítica diferida
- **Generación:** `sync-assets` copia `src/assets/` a `docs/public/assets/`, como hasta ahora, y crea un
  `.webp` junto a cada `.png` con `sharp`:
  - con pérdida (calidad 90) en `brand/` y en `apps/*/icon/`;
  - sin pérdida en el resto.

  Medido con las imágenes reales: logotipo 106 → 9 KB (PSNR 43,9 dB), icono 38 → 5 KB, captura
  392 → 80 KB (idéntica).
- **Por qué sin `<picture>`:** todos los navegadores actuales admiten WebP (Safari desde macOS 11), y el
  público mínimo de las apps es macOS 15.
- **Dónde se cambia la ruta:** en lo que se compila, no en el HTML final. En la navegación interna VitePress
  pinta el contenido desde JavaScript, así que reescribir el HTML ya generado dejaría PNG al navegar.
  - **Markdown:** un plugin de markdown-it cambia `src="/assets/….png"` por `.webp` en las imágenes de
    Markdown y en las etiquetas `<img>`. Añade `width` y `height` a partir del PNG original (si hay `width`,
    el alto se calcula en proporción), `loading="lazy"` y `decoding="async"`.
  - **Portadas:** `transformPageData` cambia `hero.image` a WebP, con `width`, `height` y
    `fetchpriority="high"`, y añade `<link rel="preload" as="image">`.
  - **Componentes:** el logotipo de la cabecera, `AppIcon.vue` y `PostList.vue` usan las rutas WebP.
- **Tamaño de un PNG:** se lee de la cabecera IHDR, sin dependencias.
- **Tag Manager:** el fragmento oficial se ejecuta en `window.load` y, si el navegador lo admite, en
  `requestIdleCallback` con un plazo de 2 s. Si la página ya ha cargado, se ejecuta al momento. El
  consentimiento por defecto se declara antes. Las vistas de página (`hub_page_view`) quedan en
  `dataLayer` hasta que llega el contenedor.
