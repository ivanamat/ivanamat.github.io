---
title: "Guía de uso de Sitemap Generator"
description: "Guía de uso de Sitemap Generator: Rastrea tu sitio web y genera su sitemap.xml respetando robots.txt, noindex, canónicas y nofollow."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la aplicación; los cambios se hacen en su repo.
---

# Guía de uso de Sitemap Generator

Sitemap Generator recorre tu sitio web desde una URL, como lo haría un buscador, y genera el
`sitemap.xml` que puedes subir a tu servidor y enviar a Google Search Console o Bing Webmaster
Tools.

## Índice

1. [Requisitos e instalación](#_1-requisitos-e-instalacion)
2. [La ventana principal](#_2-la-ventana-principal)
3. [Rastrear un sitio](#_3-rastrear-un-sitio)
4. [Ajustes del rastreo](#_4-ajustes-del-rastreo)
5. [Contenido del sitemap](#_5-contenido-del-sitemap)
6. [Revisar los resultados](#_6-revisar-los-resultados)
7. [Exportar](#_7-exportar)
8. [Menús y atajos de teclado](#_8-menus-y-atajos-de-teclado)
9. [Casos de uso](#_9-casos-de-uso)
10. [Privacidad y datos](#_10-privacidad-y-datos)
11. [Problemas frecuentes](#_11-problemas-frecuentes)

---

## 1. Requisitos e instalación

- macOS 15 Sequoia o posterior, en un Mac con Apple Silicon o Intel.
- Descarga la última versión e instálala siguiendo la
  [página de instalación](https://ivanamat.github.io/macos/es/apps/macos-sitemap-generator/install),
  que también explica cómo abrirla la primera vez si macOS la bloquea.

El archivo de la aplicación se llama `AMATSitemapGenerator.app`, sin espacios, para que las rutas del
Terminal no necesiten comillas. Finder, el Dock, Launchpad, Spotlight y la barra de menús la
muestran como **Sitemap Generator**.

## 2. La ventana principal

| Zona | Qué contiene |
|---|---|
| **Barra lateral** | Los ajustes: Límites, Reglas de rastreo, Contenido del sitemap, Excluir URLs e Identificación. Se oculta y se muestra desde Visualización → «Ocultar/Mostrar barra lateral». |
| **Barra de URL** | El campo de la URL del sitio y el botón **Rastrear** (o **Detener** mientras rastrea). |
| **Métricas** | Rastreadas, En cola, En el sitemap, Excluidas, Errores e Imágenes, en tiempo real. |
| **Pestañas** | **Páginas** (tabla de URLs), **sitemap.xml** (el XML generado) y **Registro** (lo que va pasando). |
| **Barra de estado** | Peticiones activas y en cola, o «Listo · N URLs en el sitemap», y el tiempo transcurrido. |
| **Barra de herramientas** | Copiar XML, Exportar informe CSV y Guardar sitemap.xml. |

La aplicación usa los colores del sistema: sigue el modo claro u oscuro y tu color de acento. Solo las
métricas, las insignias de estado y los niveles del registro llevan colores propios (verde, naranja,
rojo…) para distinguirlos de un vistazo.

## 3. Rastrear un sitio

1. Escribe la URL del sitio en la barra de URL. Puedes omitir `https://`: `tusitio.com` se convierte
   en `https://tusitio.com/`.
2. Pulsa **Rastrear**, ⌘R o Intro.
3. Las páginas aparecen en la tabla a medida que se descubren. Puedes detener el rastreo en cualquier
   momento con **Detener** o ⌘.; el sitemap se genera con lo rastreado hasta entonces.

Qué hace la aplicación en cada rastreo:
- Lee `/robots.txt` (si está activado «Respetar robots.txt» o «Usar sitemaps existentes»).
- Empieza por la URL inicial (profundidad 0) y, si está activado, por las URLs de los sitemaps que ya
  tenga el sitio (profundidad 1).
- De cada página sigue los enlaces del mismo sitio, sin pasar de la profundidad máxima.
- **Normaliza** cada URL antes de rastrearla, para no repetir la misma página con variaciones:
  minúsculas en el dominio, sin `#fragmento`, sin el puerto por defecto y, si lo pides, sin
  parámetros de seguimiento (`utm_*`, `gclid`, `fbclid`…).
- **No rastrea** imágenes, hojas de estilo, scripts, fuentes, vídeos, archivos comprimidos ni
  documentos de oficina: no son páginas para un sitemap.

Cada URL termina en uno de estos estados:

| Estado | Significado | ¿En el sitemap? |
|---|---|---|
| **OK 200** | Página HTML o PDF correcta. | Sí |
| **Redirección 301/302…** | Redirige a otra URL; la aplicación rastrea el destino. | No |
| **Excluida** | `noindex`, canónica distinta o contenido que no es HTML. La nota dice el motivo. | No |
| **Bloqueada** | robots.txt la prohíbe; no se llega a solicitar. | No |
| **Error 404/500…** | Error del cliente, del servidor o de red. | No |

## 4. Ajustes del rastreo

Los ajustes de Límites, Reglas, Exclusiones e Identificación se bloquean mientras se rastrea. No se
guardan entre sesiones.

### Límites

| Ajuste | Por defecto | Rango | Para qué |
|---|---|---|---|
| Máx. páginas | 2.000 | 1–500.000 | Número máximo de URLs que se solicitan. Si se alcanza, el registro avisa de las que quedaron en cola. |
| Profundidad máx. | 10 | 0–100 | Clics desde la portada. 0 = solo la URL inicial. |
| Peticiones simultáneas | 6 | 1–32 | Más es más rápido, pero carga más el servidor. |
| Pausa entre peticiones | 0 s | 0–5 s | Espera de cada trabajador entre una petición y la siguiente. |
| Tiempo de espera | 20 s | 5–120 s | Cuánto se espera a que responda una página. |

### Reglas de rastreo

| Ajuste | Por defecto | Qué hace |
|---|---|---|
| Respetar robots.txt | Sí | No solicita las URLs prohibidas (aparecen como «Bloqueada») y aplica `Crawl-delay` (como máximo 30 s) si es mayor que tu pausa. |
| Usar sitemaps existentes como semilla | Sí | Lee los sitemaps de robots.txt (o `/sitemap.xml`) para descubrir páginas sin enlaces. Cada URL se verifica igualmente. |
| Respetar noindex | Sí | Excluye las páginas con `noindex` (meta robots o cabecera `X-Robots-Tag`). |
| Respetar URL canónica | Sí | Excluye las páginas cuya canónica apunta a otra URL y rastrea la canónica. |
| Respetar nofollow | Sí | No sigue los enlaces `rel="nofollow"` ni los de páginas marcadas como `nofollow`. |
| Incluir subdominios | No | Rastrea también `blog.tusitio.com`, `tienda.tusitio.com`… |
| Limitar a la ruta inicial | No | Con `https://tusitio.com/blog/`, solo rastrea lo que hay bajo `/blog/`. |
| Incluir PDFs | Sí | Añade los PDF enlazados al sitemap (se comprueban con una petición HEAD). |
| Quitar parámetros de seguimiento | Sí | Elimina `utm_*`, `gclid`, `fbclid`, `msclkid` y similares. |
| Ignorar todos los parámetros de consulta | No | Trata `/p?page=2` como `/p`. Útil en sitios con filtros infinitos. |

### Excluir URLs

Un patrón por línea, sin distinguir mayúsculas:
- Con `*` como comodín: `*/etiqueta/*`, `*?page=*`, `*/wp-admin/*`.
- Con `regex:` al principio, una expresión regular: `regex:/\d{4}/\d{2}/$`.
- Las líneas que empiezan por `#` son comentarios.

Las URLs excluidas así no se rastrean ni aparecen en los resultados.

### Identificación

El **User-Agent** con el que se presenta el rastreador. Por defecto termina en
`SitemapGenerator/1.0`. robots.txt puede dar reglas específicas al agente `SitemapGenerator`.

## 5. Contenido del sitemap

Estos ajustes se pueden cambiar en cualquier momento, también al terminar: el XML se regenera al
instante, sin volver a rastrear.

| Ajuste | Por defecto | Resultado en el XML |
|---|---|---|
| Imágenes | Sí | `<image:image>` por cada imagen de la página (hasta 1.000). |
| Idiomas alternativos | Sí | `<xhtml:link rel="alternate" hreflang="…">` por cada idioma. |
| Fecha de modificación | Sí | `<lastmod>` si el servidor o la página indican la fecha. |
| Frecuencia de cambio | Sí, semanal | `<changefreq>` con la frecuencia elegida. |
| Prioridad | Sí | `<priority>`: automática (1.0 la portada y 0.2 menos por nivel, hasta 0.1) o fija en 0.5. |

Las URLs se ordenan por profundidad y después alfabéticamente. Con **más de 50.000 URLs** (el límite
del protocolo) el sitemap se divide en `sitemap-1.xml`, `sitemap-2.xml`… y `sitemap.xml` pasa a ser
un índice que apunta a ellos en la raíz de tu sitio.

## 6. Revisar los resultados

### Pestaña Páginas

Columnas: casilla de inclusión, Estado, URL, Profundidad, Prioridad, Título, Imágenes, Tiempo de
respuesta y Notas (el motivo de una exclusión o un error).

- **Filtro:** Todas, En el sitemap, Excluidas o Errores.
- **Búsqueda:** por URL o título.
- **Incluir o excluir a mano:** marca o desmarca la casilla de una fila. Para varias, selecciónalas y
  usa el menú contextual → «Incluir en el sitemap» o «Excluir del sitemap».
- **Menú contextual:** «Abrir en el navegador» (hasta 10 URLs) y «Copiar URL». El doble clic abre
  la URL.

### Pestaña sitemap.xml

El XML generado, de solo lectura y seleccionable, con su tamaño. Si está dividido, un selector
permite ver cada archivo con su número de URLs.

### Pestaña Registro

Los mensajes del rastreo: robots.txt, sitemaps leídos, errores de cada URL, límites alcanzados y
archivos guardados. Guarda las últimas 5.000 entradas.

## 7. Exportar

| Acción | Dónde | Resultado |
|---|---|---|
| **Guardar sitemap.xml** | Barra de herramientas o ⌘S | Con un archivo, te pide dónde guardar `sitemap.xml`. Con varios, te pide una carpeta y guarda todos. Al terminar, Finder lo muestra. |
| **Copiar XML** | Barra de herramientas | Copia `sitemap.xml` al portapapeles. |
| **Exportar informe CSV** | Barra de herramientas | `informe-rastreo.csv` con una fila por URL: `url, estado, codigo_http, profundidad, en_sitemap, prioridad, titulo, imagenes, hreflang, enlaces, tiempo_ms, lastmod, canonica, notas`. |

Guardar y exportar están desactivados mientras se rastrea.

## 8. Menús y atajos de teclado

| Atajo | Acción |
|---|---|
| ⌘R o Intro (en el campo de URL) | Rastrear |
| ⌘. | Detener el rastreo |
| ⌘S | Guardar sitemap.xml |
| Visualización → Ocultar/Mostrar barra lateral | Mostrar u ocultar los ajustes |
| Ayuda → Acerca de Sitemap Generator | Panel con el logotipo AMAT y la versión |

## 9. Casos de uso

- **Primer sitemap de una web nueva:** escribe la URL, pulsa ⌘R y, al terminar, ⌘S. Sube
  `sitemap.xml` a la raíz del servidor y añade `Sitemap: https://tusitio.com/sitemap.xml` a tu
  robots.txt.
- **Auditar un sitio:** filtra por **Errores** para encontrar enlaces rotos (404) y por
  **Excluidas** para revisar canónicas y `noindex`. Exporta el CSV para compartirlo.
- **Tienda con filtros infinitos:** activa «Ignorar todos los parámetros de consulta» o excluye
  `*?*` para no rastrear miles de combinaciones de filtros.
- **Solo el blog:** usa `https://tusitio.com/blog/` como URL inicial y activa «Limitar a la ruta
  inicial».
- **Servidor delicado:** baja las peticiones simultáneas a 1–2 y sube la pausa entre peticiones.

## 10. Privacidad y datos

- La aplicación funciona en **App Sandbox**: solo puede conectarse a Internet y escribir en los archivos que
  tú eliges al guardar.
- No guarda ajustes, historial ni resultados: al cerrarla, todo se descarta.
- El rastreador solo visita el sitio que indicas (y sus subdominios, si lo activas).

## 11. Problemas frecuentes

| Problema | Causa y solución |
|---|---|
| «Introduce una URL válida…» | El dominio debe tener un punto (`tusitio.com`) o ser `localhost`. |
| Solo aparece la portada | La profundidad máxima es 0, robots.txt bloquea el resto o la portada no tiene enlaces HTML (por ejemplo, un sitio que se dibuja solo con JavaScript). Revisa el registro. |
| Muchas páginas «Bloqueada» | Las prohíbe robots.txt. Si es tu sitio y quieres incluirlas, desactiva «Respetar robots.txt» o corrige el archivo. |
| Muchas «Excluida» con «La canónica apunta a…» | Son variantes de otra URL; la canónica sí se incluye. Es lo correcto para un sitemap. |
| El rastreo va lento | Hay un `Crawl-delay` en robots.txt (lo indica el registro) o el servidor responde despacio. Sube las peticiones simultáneas si el servidor lo aguanta. |
| «Se alcanzó el límite de N páginas» | Sube «Máx. páginas» y vuelve a rastrear. |
| Errores de tiempo de espera | Sube «Tiempo de espera» o baja las peticiones simultáneas. |
| macOS no deja abrir la aplicación | Es una versión sin firma de Apple: ve a **Ajustes del Sistema → Privacidad y seguridad** y pulsa **Abrir igualmente**, o sigue la [página de instalación](https://ivanamat.github.io/macos/es/apps/macos-sitemap-generator/install). |
| Los sitemaps `.gz` del sitio no se leen | Los sitemaps comprimidos no se admiten como semilla; las páginas se descubren igualmente siguiendo enlaces. |
