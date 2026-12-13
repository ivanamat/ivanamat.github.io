<p align="center">
  <img src="src/assets/brand/logo/png/amat-tech-square-256.png" width="128" height="128" alt="AMAT">
</p>

<h1 align="center">Iván Amat · ivanamat.github.io</h1>

<p align="center">
  <a href="https://ivanamat.github.io/"><b>ivanamat.github.io</b></a> ·
  <a href="https://github.com/ivanamat/ivanamat.github.io/releases">Releases</a> ·
  <a href="#español">Español</a>
</p>

## English

My website (home page, posts and macOS apps) and the official distribution hub for my macOS apps. The
apps' source code is private; this repository only contains the installers (in [Releases](https://github.com/ivanamat/ivanamat.github.io/releases)),
the website in six languages and the automation that keeps everything up to date.

| App | Install | User guide |
|---|---|---|
| **File Transfer**: FTP, SFTP, WebDAV, WebDAVS and S3 client with an SSH terminal and Android phones | [Install](https://ivanamat.github.io/en/apps/macos-file-transfer-client/install) | [Guide](https://ivanamat.github.io/en/apps/macos-file-transfer-client/user_guide) |
| **Sitemap Generator**: crawls your website and builds its sitemap.xml | [Install](https://ivanamat.github.io/en/apps/macos-sitemap-generator/install) | [Guide](https://ivanamat.github.io/en/apps/macos-sitemap-generator/user_guide) |

Each release is tagged `<app>-vX.Y.Z` (for example, `macos-file-transfer-client-v0.1.1`) and ships the
`.dmg` with its `SHA256SUMS.txt`. Found a bug? [Open an issue](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).

The technical documentation of the repository (structure, development, adding apps and the release
flow) is written in Spanish below.

## Español

Mi sitio web, https://ivanamat.github.io/ (inicio, publicaciones y apps para macOS), y el hub oficial de
distribución y documentación de mis apps. Hasta el 7 de diciembre de 2026 era el repo `ivanamat/macos`,
publicado en `/macos/` (H-36); GitHub redirige las URL antiguas del repo y el sitio redirige las de
`/macos/` (H-37). El código de las apps es privado. Este repositorio solo contiene:
- los instaladores, en [Releases](https://github.com/ivanamat/ivanamat.github.io/releases);
- el sitio web en seis idiomas (español, inglés, francés, alemán, portugués de Brasil y chino simplificado);
- la automatización que lo mantiene al día.

| App | Instalación | Guía de uso |
|---|---|---|
| **File Transfer**: cliente FTP, SFTP, WebDAV, WebDAVS y S3 con terminal SSH y móviles Android | [Instalar](https://ivanamat.github.io/es/apps/macos-file-transfer-client/install) | [Guía](https://ivanamat.github.io/es/apps/macos-file-transfer-client/user_guide) |
| **Sitemap Generator**: rastrea tu sitio web y genera su sitemap.xml | [Instalar](https://ivanamat.github.io/es/apps/macos-sitemap-generator/install) | [Guía](https://ivanamat.github.io/es/apps/macos-sitemap-generator/user_guide) |

### Estructura

```
openspec/                      Todo lo de OpenSpec: especificaciones, cambios y reglas
src/                           Todo el código y el contenido del sitio (proyecto npm)
  apps/<slug>/app.json         Datos de cada app: versión publicada, requisitos, textos por idioma (fuente de verdad)
  apps/_template/              Plantilla para dar de alta una app (app.json y páginas por idioma)
  docs/<idioma>/               Páginas del sitio: es/, en/, fr/, de/, pt/ y zh/, con los mismos nombres:
                               inicio (index.md), publicaciones (posts/), apps (apps/) y privacidad
  docs/index.md                Raíz: redirige al idioma del navegador (o al último elegido)
  assets/                      Logotipos, favicons, iconos, capturas e imágenes de las publicaciones (posts/)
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
npm run docs:dev        # sitio en http://localhost:5173/
npm test                # tests de los scripts
npm run check:i18n      # mismas páginas en todos los idiomas
npm run check:naming    # nombres de las apps (sin nombres antiguos)
npm run check:seo       # título, descripción (70–160) y alt de imágenes
npm run docs:build      # compilación de producción (falla con enlaces rotos)
```

- **Marca:** los logotipos, favicons, la imagen social, los iconos web de las aplicaciones, las fuentes
  y el tema de VitePress (`src/.vitepress/theme/brand/`) son copias del repo privado `ivanamat/brand`,
  declaradas por paquetes en `brand.json` (H-55). No se editan aquí: se cambian en `brand`, se publica
  una versión, se sube `version` en `brand.json` y se ejecuta `.brand/brand-sync sync` (necesita acceso
  a `ivanamat/brand`). El CI las comprueba con `python3 .brand/brand-sync check`.
- **Estilo visual:** la marca está en `brand` (`docs/`: Manual de Marca, Guía de Estilos y Sistema de Diseño);
  [`openspec/site-guide.md`](openspec/site-guide.md) recoge lo propio de este sitio.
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
- `src/.vitepress/seo.mts` añade canonical, `hreflang` (los seis idiomas y `x-default`, que es la versión en
  inglés en las páginas interiores y la raíz en la portada), Open Graph, Twitter y
  JSON-LD (`WebSite`, `SoftwareApplication` con la versión vigente y `BreadcrumbList`).
- El sitemap único (`/sitemap.xml`) incluye las alternativas de idioma y excluye las redirecciones de
  descarga, las de `/macos/` y la 404. `robots.txt` (en `src/docs/public/`) apunta a él.
- **Formato del sitemap (H-43):** tras `vitepress build`, `scripts/sitemap-format.mjs` lo reescribe con el
  formato de Sitemap Generator para macOS (una etiqueta por línea, prioridad, frecuencia e imágenes).
- **Incidencias y sugerencias (H-44):** formularios bilingües en `.github/ISSUE_TEMPLATE/` (`bug_report.yml`,
  `feature_request.yml`, sin issues en blanco). El desplegable de apps debe coincidir con `src/apps/*/app.json`
  (`npm run check:issue-forms` en la CI); `new-app.sh` añade la app nueva. El sitio enlaza a
  `issues/new/choose`.
- **Rendimiento (H-45):** `npm run assets` genera un `.webp` junto a cada PNG (con `sharp`); Markdown,
  portadas, logotipo y componentes usan el WebP con `width` y `height` (`.vitepress/images.mts`). La imagen de
  las portadas se precarga con prioridad alta y Tag Manager se descarga tras el evento `load`. La caché de
  GitHub Pages (`max-age=600`) no se puede cambiar.
- **Search Console (H-32):** una sola propiedad de prefijo de URL, `https://ivanamat.github.io/`,
  verificada con las dos etiquetas `google-site-verification` de `src/.vitepress/config.mts` (la del
  dominio y la de la antigua propiedad `/macos/`), que no se deben quitar. Solo se envía `/sitemap.xml`.
- **Redirecciones de `/macos/` (H-37):** `scripts/legacy-redirects.mjs` escribe tras compilar una página
  por cada URL antigua que redirige a la nueva (con canonical y conservando consulta y ancla), y copia
  las imágenes a `/macos/assets/`. Las necesitan las copias instaladas de File Transfer 0.1.1 y 0.2.0.
  No se retiran nunca; el test comprueba las 55 URL del sitemap antiguo.

### Publicaciones

- `src/docs/<idioma>/posts/<slug>.md`, con el mismo `<slug>` en los seis idiomas y frontmatter `title`,
  `description`, `date` (`AAAA-MM-DD`) e `image` opcional (en `src/assets/posts/<slug>/`, publicada en
  `/assets/posts/<slug>/`). `<PostMeta />` bajo el título muestra la fecha.
- Se listan en `/<idioma>/posts/` y en un RSS por idioma (`/<idioma>/feed.xml`, `scripts/feeds.mjs`).
- `npm run check:seo` exige la fecha y que exista la imagen.

### Analítica y cookies

- Todo el sitio se mide en una sola propiedad de GA4 (H-32).
- **Menú principal (H-35):** «Inicio», «Publicaciones» y «Aplicaciones para macOS» (H-40), definido en `NAV` de
  `src/.vitepress/domain.mts`; el catálogo («Todas las aplicaciones», `/<idioma>/apps/all`) está arriba de la barra lateral de las apps. Si algún
  día hay otra web en el dominio, copia `domain.mts` tal cual para compartir menú, idiomas y preferencias.
- El idioma (`hub-lang`), el consentimiento (`hub-consent`) y la apariencia
  (`vitepress-theme-appearance`: `auto`, `light` o `dark`) se guardan en `localStorage` con las mismas claves de siempre (H-33).
- **Menús de idioma y apariencia (H-41):** `src/.vitepress/theme/components/menus/` sustituye por alias de Vite
  (`config.mts`) a los componentes de VitePress: los seis idiomas con ✓ en el actual, y «Automático / Claro /
  Oscuro» con ✓, donde «Automático» (por defecto) sigue la apariencia del sistema.
- **Idioma de la raíz:** idioma guardado > idioma del navegador si es uno de los seis > español
  (`DEFAULT_LANG` en `domain.mts`).
- **Cabecera y cursor (H-42):** sin línea de separación hasta hacer scroll, igual en todas las páginas, y flecha
  sobre el texto (`custom.css`).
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
     `page_location`, `page_title`, `page_language` (valor `{{DLV - language}}`) y `site`: la sección de la
     página (H-39), la primera parte de la ruta tras el idioma (`home`, `posts`, `apps`, `privacy`…; hasta
     el 7 de diciembre de 2026, `home` o `macos`). **No** se usa el nombre `language`: GA4 lo reserva y lo convierte en el
     idioma del navegador (`ul`), que dejaría de ser el del visitante.
  5. En **Consentimiento**, las etiquetas de Google usan la comprobación integrada.
- **Configuración en GA4:**
  - en **Medición mejorada › Vistas de página**, desactivado «Cambios de página basados en eventos del
    historial del navegador» (la navegación interna ya la mide `hub_page_view`);
  - recogida de datos proporcionados por los usuarios desactivada;
  - dimensiones personalizadas de evento «Sección» (`site`; antes «Web») e «Idioma de la página» (`page_language`).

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
   - El script añade «Otra App» a los formularios de incidencias y sugerencias
     (`.github/ISSUE_TEMPLATE/`); `npm run check:issue-forms` lo comprueba.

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
         # Versión exacta del publicador, en `uses` y en `publisher-ref` (las dos iguales). La v2 publica
         # en ivanamat/ivanamat.github.io (H-38); las v1 apuntaban a ivanamat/macos.
         uses: ivanamat/ivanamat.github.io/.github/workflows/publish-app.yml@publisher-v2.1.0
         with:
           tag: ${{ inputs.tag || github.event.release.tag_name }}
           publisher-ref: publisher-v2.1.0
           app-name: Otra App
           # Opcional (H-53): runners propios del repo de la app; por defecto, "ubuntu-latest".
           runs-on: '["self-hosted","amat"]'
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
