## MODIFIED Requirements

### Requirement: Datos estructurados
El sitio DEBE (MUST) incluir JSON-LD válido:
- `WebSite` y `ProfilePage` en las portadas, con la `Person` del autor como `mainEntity`, su puesto (`jobTitle`) y sus especialidades (`knowsAbout`);
- `SoftwareApplication` en la ficha y la instalación de cada app, con sistema operativo, categoría, versión vigente, precio 0 y URL de descarga;
- `BreadcrumbList` en las páginas de apps.

#### Scenario: Ficha de app
- **GIVEN** la versión estable vigente es 0.1.1
- **WHEN** se compila la ficha de la app
- **THEN** su JSON-LD `SoftwareApplication` tiene `softwareVersion` `0.1.1`, `operatingSystem` `macOS 15.0 o posterior` y `offers.price` `0`

#### Scenario: Portada
- **WHEN** se compila `/es/`
- **THEN** su JSON-LD incluye `WebSite` y una `ProfilePage` cuyo `mainEntity` es la `Person` «Iván Amat» con `jobTitle` «DevSecOps / AI Engineering»
