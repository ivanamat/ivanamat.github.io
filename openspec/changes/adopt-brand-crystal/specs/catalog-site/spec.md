## ADDED Requirements

### Requirement: Acabado de cristal de la marca
El sitio MUST usar el acabado de cristal del tema de la marca en tarjetas y botones, con el foco que
sigue al cursor (`amat-spotlight.js`), sin reglas propias que cambien el borde, el fondo o la sombra
de las tarjetas con `:hover`.

#### Scenario: Cursor sobre una publicación
- **WHEN** el visitante pasa el cursor por una tarjeta de `/es/posts/`
- **THEN** la tarjeta muestra el canto blanco y el foco de la marca, sin borde rojo
