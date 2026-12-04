# Design

## Context

El repo está vacío salvo por OpenSpec (ver `proposal.md`). La primera app,
`ivanamat/macos-file-transfer-client` (privada), ya publica sus releases así:

- `scripts/release.sh` crea la etiqueta `vX.Y.Z`.
- `release.yml` compila y crea la GitHub Release con `gh release create` y el **`GITHUB_TOKEN`**.
- Los assets son `AMAT-File-Transfer-X.Y.Z.{dmg,zip}` y `SHA256SUMS.txt`. Ya existe la `v0.1.0`.
- Su guía de uso, en español, está en `docs/USER_GUIDE.md` (376 líneas, sin imágenes). Contiene
  enlaces relativos a `../README.md`.

**Restricciones de GitHub que condicionan el diseño:**
- Un evento generado con `GITHUB_TOKEN` (release, push) no dispara otros workflows.
- `/releases/latest` es único por repo.
- `client_payload` admite un máximo de 10 propiedades de primer nivel.

## Goals / Non-Goals

**Goals:**
- El sitio y los datos se actualizan solos en cada release, sin pasos manuales.
- Para añadir una app o un idioma no hay que tocar workflows.
- El hub no guarda secretos. El único token entre repos es de corta duración y sirve solo para el
  hub.
- El contenido de `src/docs/<idioma>/` es Markdown portable, reutilizable en `tech.ivanamat.es`.

**Non-Goals:**
- Dominio propio (se usa `ivanamat.github.io/macos`; ver Open Questions).
- Actualizaciones dentro de la app (Sparkle o similar).
- Firma o notarización (las hace el repo de cada app).
- Modificar el repo privado: tendrá su propio cambio (`publish-to-public-hub`).

## Decisions

**H-01 · VitePress como generador del sitio.**
- Ofrece portada tipo catálogo (`layout: home`), i18n nativo, búsqueda local, modo claro/oscuro y
  detección de enlaces rotos en la compilación. Corre en Node, que ya se usa para OpenSpec.
- Alternativas descartadas:
  - Jekyll + Just the Docs: Ruby, plantillas Liquid limitadas e i18n incómodo.
  - MkDocs Material: Python, y el ecosistema está en transición.
  - Astro Starlight: más piezas de las necesarias.
  - HTML a mano: no escala.

**H-02 · i18n por carpetas, sin idioma raíz.**
- `src/docs/es/` y `src/docs/en/` son locales de VitePress (`/es/`, `/en/`) con los mismos nombres de
  archivo. `src/docs/index.md` solo redirige.
- Así ningún idioma es privilegiado, se puede añadir uno más copiando una carpeta, y la estructura
  coincide con `docs/<idioma>/USER_GUIDE.md` de los repos de las apps.
- La configuración de idiomas vive en `src/.vitepress/locales.mts` (textos de la interfaz, nav y pie).
- `src/scripts/check-i18n.mjs` compara los árboles de archivos y las claves de `app.json`.
- Alternativa descartada: español en la raíz e inglés en `/en/`. Rompe la simetría y complica
  añadir idiomas.

**H-03 · Idioma por defecto de la redirección: inglés.**
- Si el navegador no prefiere `es*`, se redirige a `/en/`, porque el objetivo es llegar a más gente.
- La elección manual del usuario se recuerda en `localStorage` y tiene prioridad.

**H-04 · `src/apps/<slug>/app.json` como única fuente de verdad, más un bloque delimitado en `install.md`.**
- Los componentes Vue (`AppCatalog`, `DownloadButton`) leen el JSON en la compilación mediante un
  *data loader* de VitePress.
- El bloque `<!-- download:start/end -->` se regenera desde el JSON con
  `src/scripts/update-app-release.mjs`, para que el enlace sea correcto también en github.com.
- Forma del JSON:

```json
{
  "slug": "macos-file-transfer-client",
  "name": "File Transfer",
  "vendor": "AMAT",
  "summary": { "es": "Cliente FTP, SFTP, WebDAV y terminal SSH nativo para macOS.",
               "en": "Native FTP, SFTP, WebDAV client and SSH terminal for macOS." },
  "requirements": { "macos": "15.0", "arch": ["arm64", "x86_64"] },
  "languages": ["es"],
  "signed": false,
  "stable":     { "version": "0.1.0", "tag": "macos-file-transfer-client-v0.1.0",
                  "asset": "AMAT-File-Transfer-0.1.0.dmg", "sha256": "…", "published_at": "…" },
  "prerelease": null
}
```

- `signed` controla si se muestran las instrucciones de Gatekeeper para apps sin notarizar.
- `languages` son los idiomas de la interfaz de la app (no los del sitio). File Transfer solo está en
  español; sus páginas avisan de que pronto se podrá elegir el inglés.
- La URL del asset se deriva siempre de `tag` + `asset`.

**H-05 · Publicador reutilizable alojado en el hub (`.github/workflows/publish-app.yml`, `workflow_call`).**
- Cada repo privado lo llama con
  `uses: ivanamat/macos/.github/workflows/publish-app.yml@publisher-v1`.
- La lógica vive en un solo sitio y una app nueva solo necesita unas 15 líneas.
- Recibe los secretos **de forma explícita** (`HUB_APP_PRIVATE_KEY`), nunca con `secrets: inherit`.
- Versionado SemVer (H-16): cada versión tiene una etiqueta inmutable `publisher-vX.Y.Z`, y los
  repos de las apps usan el alias de versión mayor `publisher-v1`, que se mueve a la última
  `publisher-v1.y.z`. Un cambio incompatible en las entradas o en el contrato del aviso crea
  `publisher-v2.0.0` y el alias `publisher-v2`.
- Pasos:
  1. `gh release download` del `.dmg` y `SHA256SUMS.txt` con el `GITHUB_TOKEN` del llamador
     (`contents: read`).
  2. `shasum -a 256 -c`.
  3. `actions/checkout` del repo privado en la etiqueta, con *sparse-checkout* solo de `docs/`.
  4. Token de la App con `actions/create-github-app-token` (`client-id`, porque `app-id` está obsoleto en v3), limitado a `repositories: macos` y a `permission-contents: write`.
  5. `gh release create|upload --clobber` en el hub.
  6. `POST /repos/ivanamat/macos/dispatches`.
- Alternativa descartada: copiar el workflow en cada repo privado. Duplica la lógica y es fácil que
  las copias diverjan.

**H-06 · Disparo en el repo privado: `workflow_call` desde `release.yml` y `release: published`.**
- Como la release privada la crea `GITHUB_TOKEN`, `release: published` no llegaría a dispararse. Por
  eso `release.yml` añade un job `publish` (`needs: release`) que llama a `distribute.yml`.
- `distribute.yml` además escucha `release: published` (para releases creadas a mano) y
  `workflow_dispatch` con la etiqueta como entrada (para reintentos y para la `v0.1.0` ya
  publicada).
- No hay duplicados: la vía de `GITHUB_TOKEN` no dispara `release: published`. Aunque los hubiera,
  el publicador es idempotente.
- Alternativa descartada: `workflow_run`. Su contexto de rama y etiqueta es menos fiable.

**H-07 · GitHub App en lugar de un PAT.**
- `ivanamat-macos-publisher`: Contents: lectura y escritura (releases y `repository_dispatch`),
  Metadata: lectura. Sin webhook. Instalada solo en `ivanamat/macos`.
- Se crea con el *manifest flow* de GitHub: un clic del usuario en el navegador y luego
  `POST /app-manifests/{code}/conversions` devuelve el ID y la clave.
- La clave privada va solo al secreto del repo privado y nunca se escribe en el disco de forma
  persistente.
- Alternativas descartadas:
  - PAT fine-grained: hay que rotarlo y está ligado a la cuenta personal.
  - PAT clásico: daría acceso a todos los repos.

**H-08 · Las guías viajan como assets de la release del hub (`USER_GUIDE.es.md`, `USER_GUIDE.en.md`).**
- El usuario pidió «solo `.dmg` + `SHA256SUMS.txt`», refiriéndose a no copiar el `.zip`. Las guías se
  añaden porque:
  - son el único transporte que no da al hub acceso al repo privado ni depende del tamaño del
    payload;
  - el hub es el único que escribe en `main`;
  - son documentación pública y versionada (la guía exacta de cada versión).
- Alternativas descartadas:
  - Que el repo privado haga commit en el hub: habría dos escritores y carreras.
  - Que el hub lea el repo privado: metería en el hub un secreto con acceso al código.
  - Payload en base64: frágil.

**H-09 · Transformación de las guías (`src/scripts/import-guide.mjs`).**
- Añade un *front matter* (`title`, `outline: [2,3]`, `editLink: false`).
- Quita el aviso interno de «documento vivo» del principio.
- Enlaces relativos a `README.md#…instal…` → `./install`.
- Cualquier otro enlace relativo al repo privado (o absoluto a `github.com/ivanamat/<slug>`) se
  convierte en su texto.
- Las anclas internas (`#…`) se conservan. VitePress genera los mismos ids para los encabezados en
  español con tildes; lo comprueban los tests.

**H-10 · Validación y actualización en el hub (`app-released.yml` + `src/scripts/update-app-release.mjs`).**
- Los datos del payload entran por `env:` y se validan con expresiones regulares:
  - `slug`: `^[a-z0-9]+(-[a-z0-9]+)*$`, y debe existir `src/apps/<slug>/app.json`;
  - `version`: SemVer 2.0;
  - `tag`: igual a `<app>-v<version>`;
  - `asset`: `^[A-Za-z0-9._-]+\.dmg$`;
  - `sha256`: `^[0-9a-f]{64}$`.
- Después se comprueba la release real con `gh release view` y `gh release download` de
  `SHA256SUMS.txt`.
- Comparación SemVer sin dependencias:
  - Una estable mayor que la vigente actualiza `stable` y limpia `prerelease` si es menor o igual.
  - Una prerelease mayor que `stable` actualiza `prerelease`.
  - Lo demás no cambia nada.
- Las guías solo se importan con versiones estables.
- El commit lo firma `github-actions[bot]`, con `git pull --rebase` y hasta 3 reintentos.

**H-11 · Despliegue encadenado y serializado.**
- `deploy-pages.yml` admite `push` (rutas de contenido), `workflow_dispatch` y `workflow_call`.
- `app-released.yml` lo llama tras el commit, porque su push con `GITHUB_TOKEN` no dispara
  `on: push`.
- `concurrency: hub-main` (sin cancelar) en `app-released`, y `pages` en `deploy-pages`.

**H-12 · Notas saneadas.**
- El publicador toma el `body` de la release privada y le antepone el enlace a
  `/en/apps/<slug>/install` y `/es/…`.
- Elimina el destino de los enlaces a `github.com/ivanamat/<slug>` y de los relativos.
- Pasa también las notas por `src/scripts/import-guide.mjs` (modo notas), que se descarga del hub en la
  misma etiqueta `publisher-v1`.

**H-13 · Recursos gráficos estandarizados y generados.**
- `src/assets/` es la fuente (ver `src/assets/README.md`).
- El logotipo del sitio es el icono «AMAT» creado con Icon Composer en el repo de File Transfer
  (`AppIcon-1024.png` y su documento `AppIcon.icon`), copiado tal cual a `src/assets/brand/source/`.
  Decisión del usuario: se descartó la vectorización propia de los logos «IA» y «AMAT» (H-13
  inicial) porque perdía el acabado de cristal del icono.
- `src/scripts/brand/generate-brand.swift` (solo macOS) no redibuja nada: escala, recorta el cuerpo del
  icono (824 px de la cuadrícula de macOS) para los tamaños pequeños y compone la imagen social.
  Produce `png/logo-<px>.png` (icono completo), `png/logo-tile-<px>.png` (solo el cuerpo),
  `favicon.ico`, iconos PWA e imagen social.
- Rojo de marca: `#C63F55`.
- Por app, en `src/assets/apps/<slug>/`: `icon/icon[-dark]-<px>.png` y
  `screenshots/<idioma>/<pantalla>.png`.
- Un paso previo a la compilación (`src/scripts/sync-assets.mjs`) copia solo los formatos web (`svg`,
  `png`, `jpg`, `webp` e `ico`, excluyendo `source/`) a `src/docs/public/assets/`, que git ignora.
- Si falta un icono de app, se muestra un marcador neutro.

**H-14 · Scripts en Node sin dependencias y probados con `node --test`.**
- La única dependencia de npm es `vitepress`, más `vue`, que la acompaña.
- Las actions de terceros se fijan por SHA. Dependabot (`github-actions` y `npm`) las actualiza.

**H-15 · Configuración del sitio.**
- `base: '/macos/'`, `cleanUrls: true`, `srcDir: 'docs'`, `lastUpdated: true`.
- Búsqueda local con textos traducidos.
- `download.md` usa `<meta http-equiv="refresh">` generado en la compilación desde `app.json`, más
  un enlace visible.

**H-16 · Convenciones obligatorias de commits, versiones e idioma.**
- Decisión del usuario:
  - commits en inglés con Conventional Commits;
  - etiquetas y releases con SemVer;
  - comunicación con el usuario en español de España.
- Se registran en `openspec/config.yaml` (contexto y pautas de `apply`), `openspec/project.md` §5 y
  `openspec/AGENTS.md` §0. La parte verificable (formato de etiquetas) está en la spec
  `app-release-mirroring`.
- El commit automático del hub sigue la convención: `chore(release): <slug> <versión>`.

**H-17 · Estructura del repositorio: `openspec/` y `src/`.**
- Decisión del usuario: separar lo de OpenSpec del código.
  - `openspec/`: specs, cambios, reglas y contexto.
  - `src/`: proyecto npm completo (`package.json`, `.nvmrc`, `.vitepress/`, `docs/`, `apps/`,
    `assets/`, `scripts/`).
  - Raíz: `README.md`, `LICENSE`, `AGENTS.md`, `CLAUDE.md`, `.gitignore` y `.github/`.
- `.github/workflows/` no puede moverse: GitHub solo ejecuta workflows desde esa ruta, y los repos de
  las apps llaman a `ivanamat/macos/.github/workflows/publish-app.yml`. Los workflows usan
  `working-directory: src` y rutas `src/…`.
- Las URL del sitio no cambian (`srcDir` sigue siendo `docs`, relativo a `src/`).

## Risks / Trade-offs

- [Una guía del repo privado enlaza imágenes o archivos que solo existen allí] → La importación
  convierte esos enlaces en texto y avisa. Las imágenes de las guías deben estar en
  `src/assets/apps/<slug>/` del hub.
- [Las releases del hub crecen con un `.dmg` por versión] → GitHub no limita el número de releases;
  cada asset puede pesar hasta 2 GB. Se aceptan.
- [Se mueve la etiqueta `publisher-v1` con un error y rompe la publicación de todas las apps] → Solo
  se mueve después de pasar la CI. `workflow_dispatch` permite reintentar cualquier versión.
- [Clave de la App expuesta] → Se guarda solo como secreto en los repos privados. Es fácil revocarla
  y regenerarla en la configuración de la App, que solo da acceso al hub.
- [Un tercero envía `repository_dispatch`] → Para eso hace falta un token con escritura en el hub. Aun
  así, el hub valida el aviso contra sus propias releases.
- [Traducción automática de la guía al inglés con matices] → Se revisa antes de archivar el cambio
  del repo privado. A partir de entonces, el autor la mantiene allí como documento vivo.
- [Reglas de protección de rama en `main`] → No se activan ahora. Si se activan, el workflow cambiará
  el commit directo por un PR con auto-merge, y eso requerirá su propio cambio.

## Migration Plan

1. **Local:** implementar este cambio y verificarlo con `npm run docs:build`, `npm test`,
   `src/scripts/check-i18n.mjs` y `openspec validate --all --strict`. El contenido inicial de
   `macos-file-transfer-client` se siembra con la `v0.1.0`:
   - `app.json` con su SHA-256 real;
   - la guía en español adaptada de `docs/USER_GUIDE.md`;
   - su traducción al inglés.
2. **GitHub** (con confirmación del usuario):
   - crear `ivanamat/macos` público y hacer push;
   - activar Pages (fuente: Actions);
   - crear la etiqueta `publisher-v1`;
   - comprobar el primer despliegue.
3. **GitHub App** (manifest flow + un clic del usuario): instalarla en `ivanamat/macos` y guardar
   `HUB_APP_CLIENT_ID` y `HUB_APP_PRIVATE_KEY` en el repo privado.
4. **Repo privado** (cambio `publish-to-public-hub`, aprobado aparte):
   - `docs/es` y `docs/en`;
   - `distribute.yml`;
   - job `publish` en `release.yml`;
   - actualizar la spec y las reglas.
5. **Prueba de extremo a extremo:** `workflow_dispatch` de `distribute.yml` con `v0.1.0`. Comprobar
   que se crean la release `macos-file-transfer-client-v0.1.0` y el commit del bot (sin cambios si
   ya estaba sembrada), que el sitio se despliega y que la descarga devuelve 200 con el SHA correcto.
6. **Archivar** este cambio.

**Rollback:**
- Retirar la instalación de la App, o borrar el secreto, corta la publicación.
- Las releases y los commits del hub se pueden revertir con `git revert` y `gh release delete`.

## Open Questions

- Dominio propio (`macos.ivanamat.es` o integración en `tech.ivanamat.es`). Se puede añadir más
  adelante con un `CNAME` y cambiando `base`, sin afectar a las specs.
