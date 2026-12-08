## ADDED Requirements

### Requirement: Formato del sitemap
El `sitemap.xml` publicado DEBE (MUST) tener el formato de Sitemap Generator para macOS: una etiqueta por línea, solo los espacios de nombres usados, URL ordenadas por profundidad, `lastmod` W3C sin milisegundos, `changefreq`, `priority` automática, alternativas de idioma e imágenes de cada página. Se genera en cada compilación.

#### Scenario: Sitemap publicado
- **WHEN** se compila el sitio
- **THEN** `dist/sitemap.xml` empieza por `https://ivanamat.github.io/` con `priority` 1.0, no declara los espacios de nombres `news` ni `video` y cada `<url>` lleva `lastmod`, `changefreq`, `priority`, sus `xhtml:link` y sus `image:image`

#### Scenario: Página nueva
- **GIVEN** una publicación nueva en `src/docs/es/posts/`
- **WHEN** se publica el sitio
- **THEN** su URL aparece en el sitemap sin regenerarlo a mano
