## MODIFIED Requirements

### Requirement: Credenciales de mínimo privilegio
La escritura en el hub desde los repos privados DEBE (MUST) hacerse con tokens de corta duración de una GitHub App instalada solo en el repo del sitio, `ivanamat/ivanamat.github.io` (antes `ivanamat/macos`), con permisos de lectura y escritura en Contents y de lectura en Metadata. El hub no guarda secretos y sus workflows usan solo `GITHUB_TOKEN`.

#### Scenario: Alcance del token
- **WHEN** el workflow de publicación obtiene el token de la GitHub App
- **THEN** ese token no puede leer ni escribir en ningún repo distinto de `ivanamat/ivanamat.github.io`

#### Scenario: PR desde un fork
- **WHEN** alguien abre un pull request en el hub desde un fork
- **THEN** la CI se ejecuta sin acceso a secretos ni permisos de escritura

## ADDED Requirements

### Requirement: Releases conservadas tras el cambio de nombre del repo
Las releases publicadas antes del cambio de nombre DEBEN (MUST) seguir disponibles con sus assets, sumas y notas, y descargables tanto por la URL del repo nuevo como por la antigua de `ivanamat/macos`. El nombre `ivanamat/macos` no se reutiliza nunca.

#### Scenario: Descarga de File Transfer 0.1.1 por la URL antigua
- **WHEN** alguien descarga el `.dmg` de `macos-file-transfer-client-v0.1.1` desde `https://github.com/ivanamat/macos/releases/download/…`
- **THEN** GitHub lo redirige al repo nuevo y el archivo coincide con su `SHA256SUMS.txt`

#### Scenario: Publicador tras el cambio de nombre
- **WHEN** una app publica una versión nueva
- **THEN** su `distribute.yml` usa `ivanamat/ivanamat.github.io/.github/workflows/publish-app.yml@publisher-v2.0.0` y la release se crea en `ivanamat/ivanamat.github.io`
