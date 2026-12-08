# app-onboarding Specification

## Purpose

Permite dar de alta una app nueva en el hub de forma repetible, con una plantilla y un script, sin
modificar los workflows ni la configuración del sitio.

## Requirements

### Requirement: Plantilla de app
El hub DEBE (MUST) incluir una plantilla con:
- `src/apps/_template/app.json`;
- las páginas `index.md`, `install.md`, `user_guide.md` y `download.md` de cada idioma.

La plantilla no aparece en el sitio publicado.

#### Scenario: Plantilla oculta
- **WHEN** se compila el sitio
- **THEN** ninguna página ni tarjeta del catálogo corresponde a `_template`

### Requirement: Alta con un único comando
El script `src/scripts/new-app.sh <slug>` DEBE (MUST) crear `src/apps/<slug>/app.json` y las páginas de la
app en todos los idiomas a partir de la plantilla, con el slug ya sustituido. Rechaza slugs que no
sean kebab-case o que ya existan.

#### Scenario: Alta correcta
- **WHEN** se ejecuta `src/scripts/new-app.sh macos-otra-app`
- **THEN** existen `src/apps/macos-otra-app/app.json`, `src/docs/es/apps/macos-otra-app/*.md` y `src/docs/en/apps/macos-otra-app/*.md`, y el sitio compila con la app como «Próximamente»

#### Scenario: Slug duplicado o no válido
- **WHEN** se ejecuta el script con un slug existente o con `Otra App`
- **THEN** termina con error sin crear ni modificar archivos

### Requirement: Integración del repo privado documentada
El hub DEBE (MUST) documentar en `README.md` lo que necesita el repo privado de una app nueva:
- el workflow que llama al publicador reutilizable, con un ejemplo;
- los secretos de la GitHub App;
- la estructura `docs/<idioma>/USER_GUIDE.md`;
- el nombre del `.dmg`.

Seguir esa documentación basta para publicar la primera versión.

#### Scenario: Primera publicación de una app nueva
- **GIVEN** una app dada de alta con el script y su repo privado configurado según `README.md`
- **WHEN** publica su primera release
- **THEN** su tarjeta del catálogo pasa de «Próximamente» a mostrar la versión y el enlace de descarga

### Requirement: Alta de una app en los formularios de incidencias
Dar de alta una app con `src/scripts/new-app.sh` DEBE (MUST) añadir su nombre visible al desplegable de los dos formularios de `.github/ISSUE_TEMPLATE/`, antes de «Portal web / General».

#### Scenario: App nueva
- **WHEN** se ejecuta `new-app.sh macos-x "X"`
- **THEN** `bug_report.yml` y `feature_request.yml` ofrecen «X» justo antes de «Portal web / General»
