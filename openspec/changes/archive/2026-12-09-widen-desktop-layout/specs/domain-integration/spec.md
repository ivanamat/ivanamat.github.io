## ADDED Requirements

### Requirement: Anchos de página en escritorio
En pantallas de escritorio, las portadas del sitio (Inicio y catálogo) DEBEN (MUST) tener el mismo ancho que la cabecera, 1376 px como máximo, con el texto del hero en una columna de hasta 720 px desde 1280 px. El texto de las páginas de documentación (publicaciones, guías e instalación) DEBE (MUST) ir en una columna de hasta 800 px, con el índice a la derecha. Tabletas y móviles conservan los anchos de VitePress.

#### Scenario: Inicio en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre `/es/`
- **THEN** el hero y las tarjetas miden 1376 px, empiezan en el mismo punto que la cabecera y la frase del hero mide hasta 720 px

#### Scenario: Publicación en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre una publicación o una guía de uso
- **THEN** la columna de texto mide 800 px y el índice «En esta página» se ve a su derecha

#### Scenario: Móvil
- **WHEN** el visitante abre cualquier página en una pantalla de 390 px
- **THEN** los anchos son los mismos que antes del cambio
