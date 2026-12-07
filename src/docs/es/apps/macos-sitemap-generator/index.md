---
title: Sitemap Generator
description: Aplicación nativa de macOS que rastrea tu sitio web y genera su sitemap.xml, respetando robots.txt, noindex, canónicas y nofollow.
---

<div class="app-header">
<AppIcon slug="macos-sitemap-generator" :size="96" />
<div>

# Sitemap Generator

<span class="app-vendor">AMAT</span>

</div>
</div>

Aplicación nativa de macOS que recorre tu sitio web desde la portada, como lo haría un buscador, y genera
un **`sitemap.xml`** listo para subir a tu servidor y enviar a Google Search Console o Bing Webmaster
Tools.

[Descargar e instalar](./install) · [Guía de uso](./user_guide)

<img class="screenshot" src="/assets/apps/macos-sitemap-generator/screenshots/es/main-window.png" alt="Ventana principal de Sitemap Generator con el resultado de un rastreo: 13 páginas en el sitemap" width="903" />

## Funciones

- **Rastreo rápido y configurable.** Máximo de páginas, profundidad, peticiones simultáneas, pausa
  entre peticiones y tiempo de espera. Puedes detenerlo en cualquier momento.
- **Respeta las reglas del sitio.** robots.txt (con `Crawl-delay`), `noindex`, URL canónica y
  `nofollow`, cada una desactivable. Puede partir de los sitemaps que ya tenga el sitio.
- **Sitemap completo.** Imágenes, idiomas alternativos (`hreflang`), `lastmod`, `changefreq` y
  `priority` opcionales. Con más de 50.000 URLs, lo divide en varios archivos con un índice.
- **Tú decides.** Cada URL aparece con su estado y el motivo si se ha excluido, y puedes incluirla o
  excluirla a mano. Los ajustes del contenido del sitemap se aplican al instante.
- **Exclusiones** por patrón (`*`) o expresión regular.
- **Exportación.** Guarda el sitemap, copia el XML o exporta un informe CSV del rastreo.
- **Privada.** Funciona en App Sandbox: solo se conecta al sitio que indicas y solo escribe los
  archivos que eliges al guardar.

::: info Idioma de la aplicación
La aplicación está disponible en **español**.
:::

## Requisitos

- macOS 15 Sequoia o posterior.
- Mac con Apple Silicon o Intel.

Consulta [cómo instalarla](./install), incluido qué hacer si macOS bloquea la primera apertura.
