## ADDED Requirements

### Requirement: Catálogo en la barra lateral
La barra lateral de las páginas de apps DEBE (MUST) mostrar «Apps» como primer elemento, encima de las apps. Enlaza al catálogo del idioma actual (`/<idioma>/apps/`). El menú principal no incluye este enlace.

#### Scenario: Volver al catálogo desde una guía
- **GIVEN** la guía de uso de una app en `/macos/es/`
- **WHEN** el visitante pulsa «Apps» en la parte superior de la barra lateral
- **THEN** llega a `/macos/es/apps/`, el catálogo con todas las apps
