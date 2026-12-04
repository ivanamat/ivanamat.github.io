<p align="center">
  <img src="src/assets/brand/png/logo-256.png" width="128" height="128" alt="AMAT">
</p>

<h1 align="center">macOS apps · Iván Amat</h1>

<p align="center">
  <a href="https://ivanamat.github.io/macos/"><b>ivanamat.github.io/macos</b></a> ·
  <a href="https://github.com/ivanamat/macos/releases">Releases</a> ·
  <a href="#español">Español</a>
</p>

## English

Official distribution and documentation hub for my macOS apps. The apps' source code is private; this
repository only contains the installers (in [Releases](https://github.com/ivanamat/macos/releases)),
the bilingual website (English and Spanish) and the automation that keeps everything up to date.

| App | Install | User guide |
|---|---|---|
| **File Transfer**: FTP, SFTP, WebDAV and WebDAVS client with an SSH terminal | [Install](https://ivanamat.github.io/macos/en/apps/macos-file-transfer-client/install) | [Guide](https://ivanamat.github.io/macos/en/apps/macos-file-transfer-client/user_guide) |

Each release is tagged `<app>-vX.Y.Z` (for example, `macos-file-transfer-client-v0.1.0`) and ships the
`.dmg` with its `SHA256SUMS.txt`. Found a bug? [Open an issue](https://github.com/ivanamat/macos/issues).

The technical documentation of the repository (structure, development, adding apps and the release
flow) is written in Spanish below.

## Español

Hub oficial de distribución y documentación de mis apps para macOS. El código de las apps es privado.
Este repositorio solo contiene:
- los instaladores, en [Releases](https://github.com/ivanamat/macos/releases);
- el sitio web bilingüe (español e inglés);
- la automatización que lo mantiene al día.

| App | Instalación | Guía de uso |
|---|---|---|
| **File Transfer**: cliente FTP, SFTP, WebDAV y WebDAVS con terminal SSH | [Instalar](https://ivanamat.github.io/macos/es/apps/macos-file-transfer-client/install) | [Guía](https://ivanamat.github.io/macos/es/apps/macos-file-transfer-client/user_guide) |

### Estructura

```
openspec/                      Todo lo de OpenSpec: especificaciones, cambios y reglas
src/                           Todo el código y el contenido del sitio (proyecto npm)
  apps/<slug>/app.json         Datos de cada app: versión publicada, requisitos, textos por idioma (fuente de verdad)
  apps/_template/              Plantilla para dar de alta una app (app.json y páginas por idioma)
  docs/<idioma>/               Páginas del sitio: es/ y en/, con los mismos nombres de archivo
  docs/index.md                Raíz: redirige al idioma del navegador (o al último elegido)
  assets/                      Logotipos, favicons, iconos y capturas (ver src/assets/README.md)
  .vitepress/                  Configuración (idiomas en locales.mts) y tema del sitio
  scripts/                     Automatización (Node sin dependencias) y sus tests
.github/                       Workflows (ci, deploy-pages, app-released, publish-app) y Dependabot
```

`.github/` se queda en la raíz porque GitHub solo lee los workflows de ahí.

### Desarrollo local

Requiere Node LTS (`src/.nvmrc`). Los comandos de npm se ejecutan en `src/`:

```sh
cd src
npm ci
npm run docs:dev        # sitio en http://localhost:5173/macos/
npm test                # tests de los scripts
npm run check:i18n      # mismas páginas en todos los idiomas
npm run docs:build      # compilación de producción (falla con enlaces rotos)
```

- **Logotipos y favicons:** se regeneran con `swift scripts/brand/generate-brand.swift`. Solo funciona
  en macOS.
- **Cambios:** se proponen y validan con OpenSpec (`openspec validate --all --strict`). Ver
  [`AGENTS.md`](AGENTS.md).

### Cómo se publica una versión

```
repo privado de la app                                      hub (este repo)
──────────────────────                                      ───────────────
release vX.Y.Z (.dmg + SHA256SUMS.txt)
  └─ publish-app.yml (reutilizable, de este repo)
       ├─ verifica el SHA-256 del .dmg
       ├─ toma docs/<idioma>/USER_GUIDE.md de la etiqueta
       ├─ crea la release <slug>-vX.Y.Z  ───────────────▶  .dmg, SHA256SUMS.txt, USER_GUIDE.<idioma>.md
       └─ repository_dispatch app-released ─────────────▶  app-released.yml
                                                             ├─ valida el aviso contra la release
                                                             ├─ actualiza app.json, install.md y las guías
                                                             ├─ commit en main
                                                             └─ deploy-pages.yml → GitHub Pages
```

La escritura en el hub se hace con la GitHub App **ivanamat-macos-publisher**:
- está instalada solo en este repo;
- tiene permisos de Contents (lectura y escritura) y Metadata (lectura);
- sus tokens duran una hora.

El hub no guarda ningún secreto.

### Dar de alta una app

1. **En el hub:**

   ```sh
   src/scripts/new-app.sh macos-otra-app "Otra App"
   ```

   - Completa `src/apps/macos-otra-app/app.json` (resumen en cada idioma, requisitos, idiomas de la app).
   - Completa las páginas de `src/docs/es/apps/macos-otra-app/` y `src/docs/en/apps/macos-otra-app/`.
   - Añade el icono en `src/assets/apps/macos-otra-app/icon/` (`icon-1024.png` y los demás tamaños; ver
     [`src/assets/README.md`](src/assets/README.md)).

   Hasta su primera versión, la app aparece en el catálogo como «Próximamente».
2. **En el repo privado** `ivanamat/macos-otra-app`:
   - Guías de uso en `docs/es/USER_GUIDE.md` y `docs/en/USER_GUIDE.md`.
   - La release `vX.Y.Z` debe tener **un único `.dmg`** y su `SHA256SUMS.txt`.
   - Instala la GitHub App en el hub (ya lo está) y configura en el repo privado:

     ```sh
     gh variable set HUB_APP_CLIENT_ID --repo ivanamat/macos-otra-app --body "<Client ID de la App>"
     gh secret set HUB_APP_PRIVATE_KEY --repo ivanamat/macos-otra-app < ivanamat-macos-publisher.pem
     ```

   - Añade `.github/workflows/distribute.yml`:

     ```yaml
     name: Distribute
     on:
       release:
         types: [published]          # releases creadas a mano o con un token distinto de GITHUB_TOKEN
       workflow_dispatch:             # reintentos y versiones anteriores
         inputs:
           tag:
             description: Etiqueta vX.Y.Z
             required: true
       workflow_call:                 # desde release.yml
         inputs:
           tag:
             type: string
             required: true
     permissions:
       contents: read
     jobs:
       publish:
         uses: ivanamat/macos/.github/workflows/publish-app.yml@publisher-v1
         with:
           tag: ${{ inputs.tag || github.event.release.tag_name }}
           app-name: Otra App
           hub-app-client-id: ${{ vars.HUB_APP_CLIENT_ID }}
         secrets:
           hub-app-private-key: ${{ secrets.HUB_APP_PRIVATE_KEY }}
     ```

   - Si la release la crea un workflow con `GITHUB_TOKEN` (no dispara `release: published`), añade al
     final de ese workflow:

     ```yaml
       publish:
         needs: release
         uses: ./.github/workflows/distribute.yml
         with:
           tag: ${{ github.ref_name }}
         secrets: inherit
     ```

Para volver a publicar una versión (por ejemplo, tras un fallo), usa **Actions → Distribute → Run
workflow** con su etiqueta. El proceso es idempotente.

### Licencia

© 2026 Iván Amat. Todos los derechos reservados. Ver [`LICENSE`](LICENSE).
