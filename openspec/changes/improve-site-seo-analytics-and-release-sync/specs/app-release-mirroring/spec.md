# Spec Delta

## ADDED Requirements

### Requirement: Versión vigente siempre publicada
La versión estable vigente de cada app en el hub DEBE (MUST) ser la última release estable
publicada en el repo de la app. Cada release estable de una app se publica en el hub como parte de
la propia release. Publicarla no es opcional.

#### Scenario: Nueva release en el repo de la app
- **WHEN** el repo de la app publica la release estable `v0.1.2`
- **THEN** en la misma ejecución se publica `<slug>-v0.1.2` en el hub y el sitio pasa a ofrecer la 0.1.2

### Requirement: Control de desfase
La CI del hub DEBE (MUST) comparar, en cada ejecución programada diaria, la versión vigente de cada
app con la última release estable publicada en el hub para esa app. Si el sitio no ofrece la más
reciente, la ejecución falla con un error que indica la app y las dos versiones.

#### Scenario: Release del hub no aplicada
- **GIVEN** existe la release `<slug>-v0.1.2` en el hub y `app.json` sigue en la 0.1.1
- **WHEN** se ejecuta el control diario
- **THEN** falla con «<slug>: el sitio ofrece 0.1.1 y la última release es 0.1.2»
