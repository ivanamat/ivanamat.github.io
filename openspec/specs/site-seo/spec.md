# site-seo Specification

## Purpose

Que buscadores y redes sociales indexen y presenten bien cada página del hub, en el idioma correcto.

## Requirements

### Requirement: Metadatos propios por página
Cada página indexable DEBE (MUST) tener:
- un título único;
- una descripción de 70 a 160 caracteres en su idioma;
- una URL `canonical` absoluta;
- Open Graph (`og:title`, `og:description`, `og:url`, `og:image`, `og:locale` y `og:locale:alternate`) y Twitter Card `summary_large_image`.

#### Scenario: Instalación en inglés
- **WHEN** se compila `en/apps/<slug>/install`
- **THEN** su HTML contiene un `<title>` y una `meta description` en inglés distintos de los de cualquier otra página, `canonical` hacia su URL absoluta y `og:locale` `en_US` con `og:locale:alternate` `es_ES`

### Requirement: Alternativas de idioma
Cada página DEBE (MUST) declarar con `<link rel="alternate" hreflang>` su versión en cada uno de los seis idiomas (`es`, `en`, `fr`, `de`, `pt-BR`, `zh-Hans`) y `x-default`, y su `og:locale` con las demás como `og:locale:alternate`. La `x-default` de las páginas interiores es su versión en inglés; la de la portada es la raíz del sitio, que redirige por idioma.

#### Scenario: Página con traducción
- **WHEN** se compila `es/apps/<slug>/user_guide`
- **THEN** contiene `hreflang="es"` hacia sí misma, `hreflang="pt-BR"` hacia `pt/apps/<slug>/user_guide`, `hreflang="zh-Hans"` hacia `zh/apps/<slug>/user_guide`, las demás y `hreflang="x-default"`

#### Scenario: Buscador en un idioma no disponible
- **WHEN** se compila `fr/apps/all`
- **THEN** su `hreflang="x-default"` apunta a `https://ivanamat.github.io/en/apps/all`

### Requirement: Datos estructurados
El sitio DEBE (MUST) incluir JSON-LD válido:
- `WebSite` y `ProfilePage` en las portadas, con la `Person` del autor como `mainEntity`, su puesto (`jobTitle`) y sus especialidades (`knowsAbout`);
- `SoftwareApplication` en la ficha y la instalación de cada app, con sistema operativo, categoría, versión vigente, precio 0 y URL de descarga;
- `BreadcrumbList` en las páginas de apps.

#### Scenario: Ficha de app
- **GIVEN** la versión estable vigente es 0.1.1
- **WHEN** se compila la ficha de la app
- **THEN** su JSON-LD `SoftwareApplication` tiene `softwareVersion` `0.1.1`, `operatingSystem` `macOS 15.0 o posterior` y `offers.price` `0`

#### Scenario: Portada
- **WHEN** se compila `/es/`
- **THEN** su JSON-LD incluye `WebSite` y una `ProfilePage` cuyo `mainEntity` es la `Person` «Iván Amat» con `jobTitle` «DevSecOps / AI Engineering»

### Requirement: Sitemap e indexación
El sitio DEBE (MUST) publicar `sitemap.xml` con todas las páginas indexables, su `lastmod` y sus
alternativas de idioma. Las páginas de redirección (`download`) y la de error no aparecen en él y
llevan `noindex`.

#### Scenario: Sitemap tras compilar
- **WHEN** se compila el sitio
- **THEN** `sitemap.xml` lista las páginas de los seis idiomas con `xhtml:link` `hreflang` y no contiene ninguna URL `download`

### Requirement: Imágenes accesibles
Toda imagen de contenido DEBE (MUST) tener un texto alternativo descriptivo en el idioma de la
página. La compilación falla si alguna no lo tiene.

#### Scenario: Imagen sin alt
- **WHEN** una página incluye una imagen sin `alt`
- **THEN** la comprobación de la CI falla y señala el archivo

### Requirement: Formato del sitemap
El `sitemap.xml` publicado DEBE (MUST) tener el formato de Sitemap Generator para macOS: una etiqueta por línea, solo los espacios de nombres usados, URL ordenadas por profundidad, `lastmod` W3C sin milisegundos, `changefreq`, `priority` automática, alternativas de idioma e imágenes de cada página. Se genera en cada compilación.

#### Scenario: Sitemap publicado
- **WHEN** se compila el sitio
- **THEN** `dist/sitemap.xml` empieza por `https://ivanamat.github.io/` con `priority` 1.0, no declara los espacios de nombres `news` ni `video` y cada `<url>` lleva `lastmod`, `changefreq`, `priority`, sus `xhtml:link` y sus `image:image`

#### Scenario: Página nueva
- **GIVEN** una publicación nueva en `src/docs/es/posts/`
- **WHEN** se publica el sitio
- **THEN** su URL aparece en el sitemap sin regenerarlo a mano
