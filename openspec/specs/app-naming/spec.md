# app-naming Specification

## Purpose

Que el usuario final reconozca siempre la app por un único nombre y entienda cuándo y por qué ve
otro (archivo o instalador).

## Requirements

### Requirement: Nombres registrados por app
`src/apps/<slug>/app.json` DEBE (MUST) registrar:
- `name`: el nombre visible en macOS (Finder, Dock, Launchpad, menús);
- `bundle`: el nombre del archivo `.app`;
- el nombre del `.dmg` de cada versión publicada.

Las páginas toman estos valores de `app.json`.

#### Scenario: File Transfer
- **WHEN** se lee `src/apps/macos-file-transfer-client/app.json`
- **THEN** `name` es `File Transfer` y `bundle` es `AMATFileTransfer.app`

### Requirement: Uso del nombre en las páginas
Las páginas DEBEN (MUST) llamar a la app por su nombre visible. El nombre del archivo `.app` solo
aparece:
- en órdenes de Terminal y rutas;
- en la desinstalación;
- en una nota que explica la diferencia una sola vez por página.

El nombre del `.dmg` solo aparece en la descarga y la verificación. Los nombres antiguos solo
aparecen como nota histórica, con la versión.

#### Scenario: Comprobación automática
- **WHEN** una página de una app usa un nombre antiguo (por ejemplo, «AMAT File Transfer») fuera de una nota histórica
- **THEN** la comprobación de la CI falla e indica el archivo y la línea

#### Scenario: Aviso de Gatekeeper
- **WHEN** la página de instalación describe el aviso de seguridad de macOS
- **THEN** reproduce el texto con el nombre visible que macOS muestra para la versión vigente («File Transfer»)
