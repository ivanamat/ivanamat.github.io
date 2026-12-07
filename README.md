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
the website in six languages and the automation that keeps everything up to date.

| App | Install | User guide |
|---|---|---|
| **File Transfer**: FTP, SFTP, WebDAV, WebDAVS and S3 client with an SSH terminal and Android phones | [Install](https://ivanamat.github.io/macos/en/apps/macos-file-transfer-client/install) | [Guide](https://ivanamat.github.io/macos/en/apps/macos-file-transfer-client/user_guide) |
| **Sitemap Generator**: crawls your website and builds its sitemap.xml | [Install](https://ivanamat.github.io/macos/en/apps/macos-sitemap-generator/install) | [Guide](https://ivanamat.github.io/macos/en/apps/macos-sitemap-generator/user_guide) |

Each release is tagged `<app>-vX.Y.Z` (for example, `macos-file-transfer-client-v0.1.1`) and ships the
`.dmg` with its `SHA256SUMS.txt`. Found a bug? [Open an issue](https://github.com/ivanamat/macos/issues).

The technical documentation of the repository (structure, development, adding apps and the release
flow) is written in Spanish below.

## Español

Hub oficial de distribución y documentación de mis apps para macOS. El código de las apps es privado.
Este repositorio solo contiene:
- los instaladores, en [Releases](https://github.com/ivanamat/macos/releases);
- el sitio web en seis idiomas (español, inglés, francés, alemán, portugués de Brasil y chino simplificado);
- la automatización que lo mantiene al día.

| App | Instalación | Guía de uso |
|---|---|---|
| **File Transfer**: cliente FTP, SFTP, WebDAV, WebDAVS y S3 con terminal SSH y móviles Android | [Instalar](https://ivanamat.github.io/macos/es/apps/macos-file-transfer-client/install) | [Guía](https://ivanamat.github.io/macos/es/apps/macos-file-transfer-client/user_guide) |
| **Sitemap Generator**: rastrea tu sitio web y genera su sitemap.xml | [Instalar](https://ivanamat.github.io/macos/es/apps/macos-sitemap-generator/install) | [Guía](https://ivanamat.github.io/macos/es/apps/macos-sitemap-generator/user_guide) |

### Estructura

```
openspec/                      Todo lo de OpenSpec: especificaciones, cambios y reglas
src/                           Todo el código y el contenido del sitio (proyecto npm)
  apps/<slug>/app.json         Datos de cada app: versión publicada, requisitos, textos por idioma (fuente de verdad)
  apps/_template/              Plantilla para dar de alta una app (app.json y páginas por idioma)
  docs/<idioma>/               Páginas del sitio: es/, en/, fr/, de/, pt/ y zh/, con los mismos nombres
  docs/index.md                Raíz: redirige al idioma del navegador (o al último elegido)
  assets/                      Logotipos, favicons, iconos y capturas (ver src/assets/README.md)
  .vitepress/                  Configuración (idiomas en locales.mts) y tema del sitio
  scripts/                     Automatización (Node sin dependencias) y sus tests
.github/                       Workflows (ci, deploy-pages, app-released, publish-app, release-drift) y Dependabot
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
npm run check:naming    # nombres de las apps (sin nombres antiguos)
npm run check:seo       # título, descripción (70–160) y alt de imágenes
npm run docs:build      # compilación de producción (falla con enlaces rotos)
```

- **Logotipos y favicons:** se regeneran con `swift scripts/brand/generate-brand.swift`. Solo funciona
  en macOS.
- **Estilo visual:** [`openspec/style-guide.md`](openspec/style-guide.md) es la referencia para
  cualquier cambio visual.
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

La escritura en el hub se hace con la GitHub App **Iván Amat - macOS**:
- está instalada solo en este repo;
- tiene permisos de Contents (lectura y escritura) y Metadata (lectura);
- sus tokens duran una hora.

El hub no guarda ningún secreto.

**Obligatorio:** cada release estable de una app se publica en el hub en la misma ejecución que la
crea, y el sitio ofrece siempre la última versión. El workflow diario **release-drift.yml** compara
las releases del hub con `app.json` y falla en rojo si alguna no está aplicada. Para corregirlo,
lanza **Actions → App released → Run workflow** con el slug y la versión.

### SEO

- Cada página tiene título y descripción propios (`npm run check:seo` en la CI).
- `src/.vitepress/seo.mts` añade canonical, `hreflang` (es, en y `x-default`), Open Graph, Twitter y
  JSON-LD (`WebSite`, `SoftwareApplication` con la versión vigente y `BreadcrumbList`).
- El sitemap (`/macos/sitemap.xml`) incluye las alternativas de idioma y excluye las redirecciones de
  descarga y la 404.
- **Search Console (H-32):** una sola propiedad de prefijo de URL para todo el dominio,
  `https://ivanamat.github.io/`. Se verifica con la etiqueta HTML de la portada (repo
  `ivanamat/ivanamat.github.io`) y cubre `/macos/` y cualquier ruta futura. El hub mantiene sus dos
  etiquetas `google-site-verification` en `src/.vitepress/config.mts` (la del dominio y la de la
  antigua propiedad `/macos/`), que no se deben quitar.
- **Sitemap enviado:** solo el índice `https://ivanamat.github.io/sitemap.xml`, que genera la
  portada e incluye `/macos/sitemap.xml`. El `robots.txt` del dominio también es el de la portada;
  uno en `/macos/` no tendría efecto.

### Analítica y cookies

- Todo el dominio (portada, `/macos/` y futuras webs) se mide en una sola propiedad de GA4 (H-32).
- **Menú principal:** el mismo en todas las webs del dominio (H-35), definido en `NAV` de
  `src/.vitepress/domain.mts`; el catálogo («Apps») está arriba de la barra lateral.
  El idioma (`hub-lang`), el consentimiento (`hub-consent`) y la apariencia
  (`vitepress-theme-appearance`) se comparten entre webs (H-33; `src/.vitepress/domain.mts`, copia
  literal del de la portada).
- Google Tag Manager `GTM-PD2KCFR2`, con la etiqueta de GA4 `G-BHR8VBQD0J`, se carga con el **Modo
  de consentimiento v2** denegado por defecto (`src/.vitepress/analytics.mts`). GA4 no guarda cookies
  hasta que el visitante acepta en el aviso (`ConsentBanner.vue`).
- La decisión se guarda en `localStorage` (`hub-consent`) y se puede cambiar desde «Preferencias de
  cookies», en el pie de cada página. Detalles en la página de privacidad (`docs/<idioma>/privacy.md`).
- **Configuración en Tag Manager** (publicada el 7 de diciembre de 2026):
  1. Variables de capa de datos `DLV - page_location`, `DLV - page_title`, `DLV - language` y `DLV - site`.
  2. Activador **Evento personalizado** `CE - hub_page_view` (evento `hub_page_view`).
  3. Etiqueta de Google `G-BHR8VBQD0J` con `send_page_view` en `false`.
  4. Etiqueta **Evento de GA4** `GA4 - page_view` (evento `page_view`) con ese activador y los parámetros
     `page_location`, `page_title`, `page_language` (valor `{{DLV - language}}`) y `site` (`macos` en el
     hub, `home` en la portada). **No** se usa el nombre `language`: GA4 lo reserva y lo convierte en el
     idioma del navegador (`ul`), que dejaría de ser el del visitante.
  5. En **Consentimiento**, las etiquetas de Google usan la comprobación integrada.
- **Configuración en GA4:**
  - en **Medición mejorada › Vistas de página**, desactivado «Cambios de página basados en eventos del
    historial del navegador» (la navegación interna ya la mide `hub_page_view`);
  - recogida de datos proporcionados por los usuarios desactivada;
  - dimensiones personalizadas de evento «Web» (`site`) e «Idioma de la página» (`page_language`).

### Dar de alta una app

1. **En el hub:**

   ```sh
   src/scripts/new-app.sh macos-otra-app "Otra App"
   ```

   - Completa `src/apps/macos-otra-app/app.json` (resumen en cada idioma, requisitos, idiomas de la app).
   - Completa las páginas de `src/docs/<idioma>/apps/macos-otra-app/` en los seis idiomas (`es`, `en`,
     `fr`, `de`, `pt` y `zh`).
   - Añade el icono en `src/assets/apps/macos-otra-app/icon/` (`icon-1024.png` y los demás tamaños; ver
     [`src/assets/README.md`](src/assets/README.md)).

   Hasta su primera versión, la app aparece en el catálogo como «Próximamente».
2. **En el repo privado** `ivanamat/macos-otra-app`:
   - Guías de uso en `docs/<idioma>/USER_GUIDE.md`: como mínimo `es` y `en`; también `fr`, `de`,
     `pt-BR` y `zh-Hans`. Los idiomas sin guía muestran la inglesa con un aviso (H-29).
   - La release `vX.Y.Z` debe tener **un único `.dmg`** y su `SHA256SUMS.txt`.
   - Instala la GitHub App en el hub (ya lo está) y configura en el repo privado:

     ```sh
     gh variable set HUB_APP_CLIENT_ID --repo ivanamat/macos-otra-app --body "<Client ID de la App>"
     gh secret set HUB_APP_PRIVATE_KEY --repo ivanamat/macos-otra-app < iván-amat-macos.private-key.pem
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
         # Versión exacta del publicador, en `uses` y en `publisher-ref` (las dos iguales). El alias
         # publisher-v1 sigue en la 1.0.0, sin seis idiomas ni capturas en las guías.
         uses: ivanamat/macos/.github/workflows/publish-app.yml@publisher-v1.2.0
         with:
           tag: ${{ inputs.tag || github.event.release.tag_name }}
           publisher-ref: publisher-v1.2.0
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
