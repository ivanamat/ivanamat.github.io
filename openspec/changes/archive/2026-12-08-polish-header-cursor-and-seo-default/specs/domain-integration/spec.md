## ADDED Requirements

### Requirement: Cabecera igual al hacer scroll
Todas las páginas DEBEN (MUST) mostrar la cabecera igual: sin línea de separación con el contenido mientras la página está arriba del todo, y con ella en cuanto se hace scroll. La línea bajo el título del sitio, encima de la barra lateral, se ve siempre.

#### Scenario: Página con barra lateral sin scroll
- **WHEN** el visitante abre `/es/apps/all` y no ha hecho scroll
- **THEN** no hay línea entre la cabecera y el contenido, como en `/es/`, y sí bajo «Iván Amat», encima de la barra lateral

#### Scenario: Después de hacer scroll
- **WHEN** el visitante baja en `/es/posts/` o en `/es/`
- **THEN** la cabecera muestra la línea de separación en las dos

### Requirement: Cursor de flecha sobre el texto
El sitio DEBE (MUST) mostrar la flecha del sistema sobre el texto, la mano sobre enlaces y botones, y el cursor de texto solo en los campos editables, como el buscador. El texto se puede seguir seleccionando y copiando.

#### Scenario: Pasar sobre un párrafo
- **WHEN** el visitante pasa el puntero sobre un párrafo o un título
- **THEN** ve la flecha, no el cursor de texto

#### Scenario: Escribir en el buscador
- **WHEN** el visitante pasa el puntero sobre el campo del buscador
- **THEN** ve el cursor de texto
