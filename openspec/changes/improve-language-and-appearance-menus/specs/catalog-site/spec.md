## ADDED Requirements

### Requirement: Acceso al catálogo desde la portada de las aplicaciones
El botón principal de la portada de las aplicaciones (`/<idioma>/apps/`) DEBE (MUST) decir «Ver todas las aplicaciones», en el idioma de la página, y llevar al catálogo (`/<idioma>/apps/all`).

#### Scenario: Ver todas desde la portada
- **WHEN** el visitante está en `/es/apps/` y pulsa «Ver todas las aplicaciones»
- **THEN** llega a `/es/apps/all`
