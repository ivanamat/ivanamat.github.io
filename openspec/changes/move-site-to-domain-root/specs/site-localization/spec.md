## MODIFIED Requirements

### Requirement: Redirección inicial por idioma
La raíz del sitio DEBE (MUST) redirigir al idioma guardado por el usuario o, si no hay, al del navegador si es uno de los seis (`pt*` → `/pt/`, `zh*` → `/zh/`), y a `/es/` en cualquier otro caso, conservando la consulta y el ancla. Sin JavaScript, muestra enlaces a los seis idiomas.

#### Scenario: Navegador en español
- **GIVEN** un navegador con el idioma preferido `es-ES`
- **WHEN** abre `https://ivanamat.github.io/`
- **THEN** llega a `https://ivanamat.github.io/es/`

#### Scenario: Navegador en francés
- **GIVEN** un navegador con el idioma preferido `fr-FR`
- **WHEN** abre `https://ivanamat.github.io/`
- **THEN** llega a `https://ivanamat.github.io/fr/`

#### Scenario: Portugués de Portugal
- **GIVEN** un navegador con el idioma preferido `pt-PT`
- **WHEN** abre la raíz del sitio
- **THEN** llega a `/pt/`

#### Scenario: Otro idioma
- **GIVEN** un navegador con el idioma preferido `it-IT`
- **WHEN** abre la raíz del sitio
- **THEN** llega a `/es/`

#### Scenario: Raíz antigua del hub
- **GIVEN** un navegador con el idioma preferido `de-DE`
- **WHEN** abre `https://ivanamat.github.io/macos/`
- **THEN** llega a `https://ivanamat.github.io/de/`
