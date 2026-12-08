## ADDED Requirements

### Requirement: Alta de una app en los formularios de incidencias
Dar de alta una app con `src/scripts/new-app.sh` DEBE (MUST) añadir su nombre visible al desplegable de los dos formularios de `.github/ISSUE_TEMPLATE/`, antes de «Portal web / General».

#### Scenario: App nueva
- **WHEN** se ejecuta `new-app.sh macos-x "X"`
- **THEN** `bug_report.yml` y `feature_request.yml` ofrecen «X» justo antes de «Portal web / General»
