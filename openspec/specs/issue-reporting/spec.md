# issue-reporting Specification

## Purpose

Canal único para informar de errores y proponer mejoras de las aplicaciones y del sitio: formularios de
GitHub en este repositorio público, con la aplicación siempre identificada y enlazados desde el sitio
(H-44).

## Requirements

### Requirement: Formularios de incidencias y sugerencias
El repositorio DEBE (MUST) ofrecer en GitHub solo dos formularios, sin issues en blanco: «Incidencia / Bug report» (etiquetas `bug` y `triage`) y «Sugerencia / Feature request» (etiqueta `enhancement`). Los dos piden la aplicación en un desplegable obligatorio. La incidencia pide además versión de la app, macOS, arquitectura, pasos, comportamiento esperado y actual, y registros.

#### Scenario: Abrir una incidencia
- **WHEN** el visitante abre `https://github.com/ivanamat/ivanamat.github.io/issues/new/choose`
- **THEN** ve los dos formularios y los enlaces al sitio, pero no la opción de issue en blanco

#### Scenario: Aplicación obligatoria
- **WHEN** envía una incidencia sin elegir aplicación
- **THEN** GitHub no la acepta hasta que elige una

### Requirement: Desplegable sincronizado con las apps
El desplegable de aplicaciones de los dos formularios DEBE (MUST) contener el nombre visible (`name`) de cada app de `src/apps/*/app.json` (sin `_template`), sin repetir ni sobrar ninguno, y al final «Portal web / General». La CI falla si no coinciden.

#### Scenario: App registrada sin opción
- **GIVEN** una app nueva en `src/apps/` que no aparece en `bug_report.yml`
- **WHEN** se ejecuta `npm run check:issue-forms`
- **THEN** falla e indica el formulario y la app que falta

### Requirement: Enlaces a los formularios desde el sitio
Los enlaces del sitio y del README para informar de errores o hacer sugerencias DEBEN (MUST) llevar a `https://github.com/ivanamat/ivanamat.github.io/issues/new/choose`, o a un formulario concreto con `?template=`, y los enlaces externos se abren en otra pestaña con `rel="noopener noreferrer"`.

#### Scenario: Informar de un error desde la portada de las aplicaciones
- **WHEN** el visitante pulsa «incidencia» en `/es/apps/`
- **THEN** se abre en otra pestaña el selector de formularios de GitHub
