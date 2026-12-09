## MODIFIED Requirements

### Requirement: Anchos de página en escritorio
Las portadas del sitio (Inicio y catálogo) DEBEN (MUST) alinear la cabecera, el hero, las tarjetas y el contenido de debajo: mismo margen lateral (32 px desde 768 px) y 1376 px como máximo, con el texto del hero de hasta 720 px desde 1280 px. El texto de la documentación DEBE (MUST) ir en una columna de hasta 800 px con el índice a la derecha, y las páginas sin índice DEBEN (MUST) ocupar esa misma caja.

#### Scenario: Inicio en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre `/es/`
- **THEN** el hero y las tarjetas miden 1376 px, empiezan en el mismo punto que la cabecera y la frase del hero mide hasta 720 px

#### Scenario: Catálogo de aplicaciones
- **WHEN** el visitante abre `/es/apps/` en cualquier ancho desde 768 px
- **THEN** la cabecera, el hero, las tarjetas, la sección «Aplicaciones» y «Sobre este sitio» empiezan y terminan en el mismo punto

#### Scenario: Publicación en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre una publicación o una guía de uso
- **THEN** la columna de texto mide 800 px como máximo y el índice «En esta página» se ve a su derecha

#### Scenario: Listado de publicaciones
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre `/es/posts/`
- **THEN** el listado empieza en el mismo punto que el texto de una publicación y termina donde su índice

#### Scenario: Móvil
- **WHEN** el visitante abre cualquier página en una pantalla de 390 px
- **THEN** los anchos y márgenes son los de VitePress
