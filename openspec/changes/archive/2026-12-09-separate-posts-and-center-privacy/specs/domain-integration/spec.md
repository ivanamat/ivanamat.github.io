## MODIFIED Requirements

### Requirement: Publicaciones en la barra lateral
Cada publicación DEBE (MUST) mostrar una barra lateral «Publicaciones», enlazada al listado, con todas las publicaciones de su idioma de la más reciente a la más antigua y la abierta marcada, con una línea entre cada publicación y la siguiente. El listado de publicaciones NO DEBE (MUST NOT) mostrarla.

#### Scenario: Leer una publicación
- **WHEN** el visitante abre `/es/posts/sitemap-generator-0-2-1` en escritorio
- **THEN** ve a la izquierda todas las publicaciones en español, la más reciente arriba, con esa marcada, y a la derecha el índice «En esta página» junto al texto

#### Scenario: Publicación nueva
- **GIVEN** una publicación nueva en `src/docs/es/posts/`
- **WHEN** se compila el sitio
- **THEN** aparece la primera en la barra lateral sin cambiar la configuración

#### Scenario: Títulos largos
- **WHEN** la barra lateral muestra varias publicaciones con títulos de varias líneas
- **THEN** una línea horizontal separa cada publicación de la siguiente

### Requirement: Anchos de página en escritorio
Las portadas (Inicio y catálogo) DEBEN (MUST) alinear la cabecera, el hero, las tarjetas y el contenido: mismo margen lateral (32 px desde 768 px) y 1376 px como máximo, con el texto del hero de hasta 720 px desde 1280 px. El listado de publicaciones DEBE (MUST) usar esa misma caja, y la página de privacidad, el texto y el índice juntos y centrados. El texto de las páginas con barra lateral (publicaciones y páginas de cada app) DEBE (MUST) medir hasta 800 px, con el índice a su derecha.

#### Scenario: Inicio en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre `/es/`
- **THEN** el hero y las tarjetas miden 1376 px, empiezan en el mismo punto que la cabecera y la frase del hero mide hasta 720 px

#### Scenario: Catálogo de aplicaciones
- **WHEN** el visitante abre `/es/apps/` en cualquier ancho desde 768 px
- **THEN** la cabecera, el hero, las tarjetas, la sección «Aplicaciones» y «Sobre este sitio» empiezan y terminan en el mismo punto

#### Scenario: Listado de publicaciones
- **WHEN** el visitante abre `/es/posts/` en cualquier ancho desde 768 px
- **THEN** el listado empieza y termina en el mismo punto que la cabecera

#### Scenario: Publicación en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre una publicación
- **THEN** ve la barra lateral de publicaciones, el texto con hasta 800 px y el índice «En esta página» a su derecha, sin hueco entre ellos

#### Scenario: Guía de uso de una aplicación
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre una guía de uso, con la barra lateral del catálogo
- **THEN** la columna de texto mide hasta 800 px y el índice se ve a su derecha

#### Scenario: Móvil
- **WHEN** el visitante abre cualquier página en una pantalla de 390 px
- **THEN** los anchos y márgenes son los de VitePress

#### Scenario: Privacidad en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre `/es/privacy`
- **THEN** el texto (800 px) y el índice «En esta página» se ven juntos y centrados, sin hueco entre ellos
