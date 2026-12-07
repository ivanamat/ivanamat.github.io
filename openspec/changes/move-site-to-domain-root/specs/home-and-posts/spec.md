## ADDED Requirements

### Requirement: Inicio del sitio
El sitio DEBE (MUST) tener en `/<idioma>/` una página de inicio por idioma que presente al autor y enlace a las publicaciones y a las apps para macOS. El título junto al logotipo es «Iván Amat» en todas las páginas del sitio.

#### Scenario: Inicio en portugués
- **WHEN** el visitante abre `https://ivanamat.github.io/pt/`
- **THEN** ve el inicio en portugués, con «Iván Amat» junto al logotipo y enlaces a las publicaciones y a las apps

### Requirement: Publicaciones
El sitio DEBE (MUST) publicar en `/<idioma>/posts/` el listado de publicaciones del idioma, de la más reciente a la más antigua, y cada publicación con su fecha, su imagen y los datos estructurados `BlogPosting` y `BreadcrumbList`. Toda publicación existe en los seis idiomas.

#### Scenario: Publicación nueva
- **GIVEN** una publicación nueva en los seis idiomas
- **WHEN** se compila el sitio
- **THEN** aparece la primera en el listado de cada idioma y en el sitemap con sus alternativas de idioma

#### Scenario: Falta un idioma
- **GIVEN** una publicación que no existe en chino
- **WHEN** se ejecutan las comprobaciones
- **THEN** fallan e indican el idioma que falta

### Requirement: RSS por idioma
El sitio DEBE (MUST) generar un canal RSS 2.0 por idioma con sus publicaciones, enlazado desde las páginas de ese idioma, con la imagen de cada publicación como `enclosure` y su tamaño real.

#### Scenario: Canal en inglés
- **WHEN** se compila el sitio
- **THEN** existe el canal RSS en inglés con todas las publicaciones en inglés y cada `enclosure` con un `length` mayor que cero
