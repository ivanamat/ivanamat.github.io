## MODIFIED Requirements

### Requirement: Sitemap e indexación
El sitio DEBE (MUST) publicar un único `/sitemap.xml` con todas las páginas indexables, su `lastmod` y sus alternativas de idioma, y `robots.txt` en la raíz apuntando a él. Las páginas de redirección (`download` y las de `/macos/`) y la de error no aparecen en él y llevan `noindex` o `canonical` a su destino.

#### Scenario: Sitemap tras compilar
- **WHEN** se compila el sitio
- **THEN** `sitemap.xml` lista las páginas de los seis idiomas con `xhtml:link` `hreflang` y no contiene ninguna URL `download` ni de `/macos/`

#### Scenario: robots.txt
- **WHEN** un buscador lee `https://ivanamat.github.io/robots.txt`
- **THEN** encuentra `Sitemap: https://ivanamat.github.io/sitemap.xml`
