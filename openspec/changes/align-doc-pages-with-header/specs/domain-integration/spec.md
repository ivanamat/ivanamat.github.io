## MODIFIED Requirements

### Requirement: Anchos de página en escritorio
Las portadas (Inicio y catálogo) DEBEN (MUST) alinear la cabecera, el hero, las tarjetas y el contenido: mismo margen lateral (32 px desde 768 px) y 1376 px como máximo, con el texto del hero de hasta 720 px desde 1280 px. Las páginas sin barra lateral (publicaciones, su listado y privacidad) DEBEN (MUST) usar esa misma caja: texto de hasta 800 px desde el borde izquierdo e índice en el derecho.

#### Scenario: Inicio en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre `/es/`
- **THEN** el hero y las tarjetas miden 1376 px, empiezan en el mismo punto que la cabecera y la frase del hero mide hasta 720 px

#### Scenario: Catálogo de aplicaciones
- **WHEN** el visitante abre `/es/apps/` en cualquier ancho desde 768 px
- **THEN** la cabecera, el hero, las tarjetas, la sección «Aplicaciones» y «Sobre este sitio» empiezan y terminan en el mismo punto

#### Scenario: Publicación en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre una publicación
- **THEN** el texto mide 800 px como máximo y empieza donde la cabecera, y el índice «En esta página» termina donde ella

#### Scenario: Listado de publicaciones
- **WHEN** el visitante abre `/es/posts/` en cualquier ancho desde 768 px
- **THEN** el listado empieza y termina en el mismo punto que la cabecera

#### Scenario: Guía de uso de una aplicación
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre una guía de uso, con la barra lateral del catálogo
- **THEN** la columna de texto mide hasta 800 px y el índice se ve a su derecha

#### Scenario: Móvil
- **WHEN** el visitante abre cualquier página en una pantalla de 390 px
- **THEN** los anchos y márgenes son los de VitePress
