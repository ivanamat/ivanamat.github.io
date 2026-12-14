---
title: "Cómo crear el sitemap.xml de tu web: Sitemap Generator 0.2.1 para Mac"
description: "Genera gratis el sitemap.xml de cualquier web desde tu Mac: rastrea el sitio, respeta robots.txt y noindex, y exporta XML, TXT, HTML, CSV o JSON."
date: "2026-12-09"
image: /assets/posts/sitemap-generator-0-2-1/og.png
cover: /assets/posts/sitemap-generator-0-2-1/main-window.png
app: macos-sitemap-generator
---

# Cómo crear el sitemap.xml de tu web con Sitemap Generator 0.2.1

<PostMeta />

Un **sitemap** (mapa del sitio) es el archivo `sitemap.xml` que le dice a Google, Bing y al resto de
buscadores qué páginas tiene tu web y cuáles deben indexar. **Sitemap Generator** es mi generador de
sitemaps para macOS: escribes la dirección de tu web, la aplicación la rastrea como lo haría un
buscador y en unos segundos tienes un `sitemap.xml` listo para subir a tu servidor y enviar a Google
Search Console. Es gratuita, nativa y funciona con cualquier web pública, esté hecha con WordPress,
Shopify, Wix, PrestaShop, Joomla, un generador estático o a mano.

La versión 0.2.1 llega en **seis idiomas**, con una **ventana de Ajustes**, **pestañas** para rastrear
varios sitios a la vez y **cinco formatos de exportación**: XML, TXT, HTML, CSV y JSON.

![Sitemap Generator tras rastrear un sitio web: 73 URLs en el sitemap, la lista de páginas con su estado HTTP y los ajustes del rastreo en la barra lateral](/assets/posts/sitemap-generator-0-2-1/main-window.png){.screenshot}

## ¿Qué es un sitemap.xml y por qué lo necesita tu web?

El sitemap es una lista en XML con las URLs de tu sitio y, opcionalmente, la fecha de su última
modificación, sus imágenes y sus versiones en otros idiomas. No sustituye a los enlaces, pero ayuda
a los buscadores a:

- **descubrir páginas nuevas** o que están mal enlazadas;
- **saber cuándo ha cambiado** una página, gracias a `lastmod`;
- **entender las versiones en otros idiomas** de cada página, con `hreflang`;
- **encontrar tus imágenes** para Google Imágenes.

Es especialmente útil en webs nuevas, en tiendas online con muchas fichas de producto, en sitios
multilingües y después de una migración o un rediseño.

## Cómo generar un sitemap en tres pasos

1. **Escribe la URL** de tu web, por ejemplo `https://tusitio.com`, y pulsa **Rastrear** (⌘R).
2. **Revisa el resultado:** verás cuántas páginas ha rastreado, cuáles van al sitemap, cuáles se han
   excluido y por qué, y los errores (enlaces rotos, páginas que no responden…).
3. **Exporta** (⌘S) el `sitemap.xml`, súbelo a la raíz de tu servidor y añade esta línea a tu
   `robots.txt`:

   ```text
   Sitemap: https://tusitio.com/sitemap.xml
   ```

   Después envíalo en **Google Search Console** y en **Bing Webmaster Tools** para que lo lean
   cuanto antes.

## Un sitemap limpio: solo las páginas que deben indexarse

Un sitemap con páginas redirigidas, duplicadas o bloqueadas confunde a los buscadores. Por eso
Sitemap Generator se comporta como un rastreador respetuoso y deja fuera lo que no debe estar:

- **robots.txt:** no visita las URLs prohibidas y respeta el `Crawl-delay`.
- **noindex:** excluye las páginas marcadas con `noindex`, en la etiqueta meta robots o en la cabecera
  `X-Robots-Tag`.
- **URL canónica:** si una página apunta a otra como canónica, incluye solo la canónica.
- **nofollow:** no sigue los enlaces marcados como `nofollow`.
- **Redirecciones y errores:** quedan registrados, pero no entran en el sitemap.
- **Parámetros de seguimiento:** quita `utm_*`, `gclid`, `fbclid` y similares para no duplicar URLs.
- **Sitemaps existentes:** los usa como punto de partida para encontrar páginas sin enlaces.

Todo esto viene activado y puedes desactivarlo en Ajustes si lo necesitas. También puedes excluir
secciones enteras con patrones como `*/etiqueta/*` o con expresiones regulares.

## Imágenes, idiomas y sitios grandes

El sitemap sigue el protocolo de sitemaps.org que usan Google y Bing, con todas las extensiones
habituales:

- **`lastmod`**, **`changefreq`** y **`priority`**, con prioridad automática según la profundidad de
  cada página.
- **Imágenes** (`image:image`) de cada página.
- **Idiomas alternativos** (`xhtml:link` con `hreflang`) para webs multilingües.
- **Webs de más de 50.000 URLs:** divide el sitemap en varios archivos y crea el índice de sitemaps.

Estas opciones se cambian al terminar el rastreo y el XML se regenera al instante, sin volver a
rastrear.

## Novedades de la versión 0.2.1

### Exporta en cinco formatos, o todos en un ZIP

![Hoja Exportar de Sitemap Generator con la selección de URLs y los formatos sitemap.xml, urls.txt, sitemap.html, sitemap.csv, sitemap.json y todos en un archivo ZIP](/assets/posts/sitemap-generator-0-2-1/export.png){.screenshot}

- **`sitemap.xml`** para los buscadores.
- **`urls.txt`**, una URL por línea, para otras herramientas. Google y Bing también lo aceptan como
  sitemap.
- **`sitemap.html`**, una página de mapa del sitio para tus visitantes, autónoma y agrupada por
  secciones.
- **`sitemap.csv`**, un informe completo para Numbers o Excel: estado HTTP, título, canónica,
  imágenes, `hreflang`, tiempo de respuesta…
- **`sitemap.json`**, los mismos datos para desarrolladores y scripts.
- **Todos en un archivo ZIP**, para entregar el trabajo completo a un cliente.

Además eliges **qué URLs exportar**: todas, las del sitemap, las excluidas, las que dan error, las
que quedaron en cola o la lista de imágenes del sitio.

### Pestañas para rastrear varios sitios a la vez

**Archivo › Nueva pestaña** (⌘T) abre otra pestaña en la misma ventana, como en Finder o en Safari.
Cada pestaña es un rastreo independiente, con sus resultados y su exportación, y se titula con el
dominio que rastrea.

### En seis idiomas

La aplicación completa está en **español, inglés, francés, alemán, portugués de Brasil y chino
simplificado**. Arranca en el idioma de macOS si es uno de ellos, se cambia en Ajustes y el manual
de usuario está dentro de la aplicación, en **Ayuda › Manual de usuario** (⌘?).

### Y además

- **Ventana de Ajustes** (⌘, o la tuerca de la barra de herramientas) con el rendimiento (peticiones
  simultáneas, pausa, tiempo de espera), las reglas de rastreo y el User-Agent.
- **Barra lateral más clara**, solo con lo que cambia de un sitio a otro: límites, alcance, contenido
  del sitemap y exclusiones.
- **Todo se recuerda** al volver a abrir la aplicación: ajustes, idioma y última exportación.

## Más que un generador de sitemaps

El mismo rastreo sirve para una **auditoría SEO rápida** de cualquier web:

- **Encontrar enlaces rotos:** filtra por **Errores** para ver las páginas 404 y las que no
  responden, y expórtalas a CSV.
- **Revisar canónicas y noindex:** el filtro **Excluidas** muestra cada página que queda fuera y el
  motivo.
- **Preparar una migración:** exporta la lista de URLs de la web antigua para crear las
  redirecciones.
- **Rastrear solo una sección**, como el blog, limitando el rastreo a su ruta.

## Preguntas frecuentes

**¿Es gratis?** Sí. Se descarga gratis, sin cuentas, sin límites de uso y sin publicidad.

**¿Cuántas páginas puede rastrear?** Hasta 500.000 por rastreo. Por defecto se detiene en 2.000;
lo subes en la barra lateral.

**¿Funciona con WordPress, Shopify o Wix?** Sí: lee las páginas como un buscador, así que funciona
con cualquier web que muestre sus enlaces en HTML. Si una web dibuja sus enlaces solo con
JavaScript, la aplicación no los ve.

**¿Necesito instalar algo en el servidor?** No. Todo ocurre en tu Mac: solo subes el `sitemap.xml`
resultante.

**¿Qué pasa con mis datos?** La aplicación funciona en el App Sandbox de macOS, solo visita el sitio
que indicas y no guarda historial: los resultados se descartan al cerrarla.

## Descárgala

Sitemap Generator necesita macOS 15 Sequoia o posterior, en un Mac con Apple Silicon o Intel.

- [Instalar Sitemap Generator](/es/apps/macos-sitemap-generator/install): descarga, comprobación
  del SHA-256 y cómo abrirla la primera vez.
- [Guía de uso](/es/apps/macos-sitemap-generator/user_guide), con todas las funciones explicadas
  paso a paso.

Si encuentras un error o echas algo en falta, puedes
[abrir una incidencia en GitHub](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
