# Tasks

## 1. Base del proyecto

- [x] 1.1 Crear `src/package.json` (scripts `docs:dev`, `docs:build`, `docs:preview`, `test`, `check:i18n`) con `vitepress` como única dependencia, `src/package-lock.json` y `src/.nvmrc` (LTS). Verificar que `npm ci` termina sin errores.
- [x] 1.2 Crear `LICENSE` («All rights reserved / Todos los derechos reservados», Iván Amat) y verificar que existe en la raíz.
- [x] 1.3 Crear `src/.vitepress/config.mts` y `src/.vitepress/locales.mts` (H-02, H-15): `base: '/macos/'`, `srcDir: 'docs'`, `cleanUrls`, locales `es` y `en` con nav, pie de copyright, textos de búsqueda y selector de idioma. Verificar que `npm run docs:build` compila una página mínima por idioma.

## 2. Recursos gráficos y tema

- [x] 2.0 Copiar el icono de Icon Composer de File Transfer como logotipo y generar la marca con `src/scripts/brand/generate-brand.swift` (escala y recorta, sin redibujar); copiar el icono (claro y oscuro, todos los tamaños) y la captura de File Transfer; documentar en `src/assets/README.md`. Verificado: comparación píxel a píxel con los originales (IA: 0 px, AMAT: 9 px de 1.048.576 con más del 50 % de diferencia) y revisión visual en fondo claro y oscuro.
- [x] 2.1 Implementar `src/scripts/sync-assets.mjs` (H-13) con su test en `src/scripts/test/`. Copia solo formatos web de `src/assets/brand` (sin `source/`) y de `src/assets/apps` a `src/docs/public/assets/`, ignorado por git. Verificar con `npm test`.
- [x] 2.2 Crear el tema (`src/.vitepress/theme/`) con `custom.css` de estética macOS (fuente del sistema, acentos y modo claro/oscuro). Logotipo `png/logo-tile-64.png`, favicons, `apple-touch-icon`, manifiesto web y `og:image` de `src/assets/brand/`, con el rojo de marca `#C63F55` como acento. Verificar en `npm run docs:preview` que se ven el logotipo, el favicon y las metaetiquetas.

## 3. Datos de apps, catálogo y páginas por app

- [x] 3.1 Definir `src/apps/_template/app.json` y `src/apps/macos-file-transfer-client/app.json` (H-04) con los datos reales de la `v0.1.0` (asset y SHA-256 obtenidos con `gh release download` del repo privado, solo lectura). Verificar que el SHA coincide con `SHA256SUMS.txt`.
- [x] 3.2 Crear el *data loader* de apps y los componentes `AppCatalog.vue` y `DownloadButton.vue`, con los estados «Próximamente», icono neutro y prerelease aparte. Verificar con `npm run docs:build` y en la vista previa los escenarios de catálogo, app sin versión e icono ausente (con un `app.json` temporal de prueba).
- [x] 3.3 Escribir en `src/docs/es/` y `src/docs/en/` la portada (`index.md`, layout home + catálogo) y, para `macos-file-transfer-client`, `index.md` (ficha), `install.md` (requisitos macOS 15+, Apple Silicon/Intel, bloque de descarga, pasos, Gatekeeper sin firma, `shasum -a 256`, historial) y `download.md` (redirección estable). Verificar en la vista previa la navegación lateral y la redirección de `download`.
- [x] 3.4 Crear las páginas plantilla de cada idioma y `src/scripts/new-app.sh` (validación kebab-case y duplicados), y excluir `_template` del sitio. Verificar con una prueba que da de alta y luego borra `macos-prueba`, y que un slug no válido o duplicado falla sin crear archivos.

## 4. Localización

- [x] 4.1 Crear `src/docs/index.md` con la redirección por idioma (H-03: `es*` → `/es/`, resto → `/en/`, preferencia en `localStorage`) y enlaces sin JavaScript. Verificar en la vista previa con el idioma del navegador cambiado.
- [x] 4.2 Implementar `src/scripts/check-i18n.mjs` (paridad de árboles en `src/docs/<idioma>/` y claves de idioma en cada `app.json`) con su test. Verificar que falla al borrar una página de un idioma y que pasa con el repo completo.

## 5. Guías de uso

- [x] 5.1 Implementar `src/scripts/import-guide.mjs` (H-09, H-12): front matter, quitar el aviso interno, reescribir enlaces de instalación, convertir en texto los enlaces al repo privado y el modo notas. Incluir tests con fragmentos reales de `docs/USER_GUIDE.md` y comprobar las anclas con tildes. Verificar con `npm test`.
- [x] 5.2 Generar `src/docs/es/apps/macos-file-transfer-client/user_guide.md` importando `docs/USER_GUIDE.md` del repo privado en `v0.1.0` (solo lectura). Verificar que compila sin enlaces rotos.
- [x] 5.3 Traducir la guía al inglés en `src/docs/en/apps/macos-file-transfer-client/user_guide.md`, con la misma estructura y las mismas secciones. Guardar también la traducción completa en `openspec/changes/bootstrap-distribution-hub/handoff/USER_GUIDE.en.md` para el cambio del repo privado. Verificar con `check:i18n` y con la compilación.

## 6. Actualización automática en el hub

- [x] 6.1 Implementar `src/scripts/update-app-release.mjs` (H-10): validación del payload, comparación SemVer, actualización de `app.json`, regeneración de los bloques de descarga y salida «changed/unchanged». Incluir tests de los escenarios de la spec: nueva estable, repetido, antigua, prerelease, app desconocida e inyección. Verificar con `npm test`.

## 7. Workflows

- [x] 7.1 `.github/workflows/ci.yml` (PR y push): `openspec validate --all --strict`, `npm test`, `check:i18n` y `docs:build`, con `permissions: contents: read`. Verificar con `actionlint`.
- [x] 7.2 `.github/workflows/deploy-pages.yml` (push con filtros de rutas, `workflow_dispatch` y `workflow_call`, con concurrencia `pages`). Verificar con `actionlint`.
- [x] 7.3 `.github/workflows/app-released.yml` (`repository_dispatch: app-released` + `workflow_dispatch` con las mismas entradas). Payload por `env:`, validación, comprobación de la release real, importación de guías, commit con reintento y llamada a `deploy-pages`; concurrencia `hub-main`. Verificar con `actionlint` y revisar que no hay `${{ github.event.* }}` dentro de `run:`.
- [x] 7.4 `.github/workflows/publish-app.yml` reutilizable (H-05, H-12): entradas `slug`, `tag`, `app-name`, `hub-app-client-id` (más `notes-language` y `publisher-ref`); secreto `hub-app-private-key`. Hace la descarga, la verificación SHA, el *sparse checkout* de `src/docs/`, el token de la App limitado a `macos`, la release idempotente con `--latest=false` y prerelease, las notas saneadas y el dispatch. Verificar con `actionlint`.
- [x] 7.5 Fijar por SHA todas las actions de terceros y añadir `.github/dependabot.yml` (`github-actions` y `npm`). Verificar con un `grep` que no queda ningún `uses:` sin SHA.

## 8. Documentación del repo

- [x] 8.1 Escribir `README.md` (en inglés y español): propósito, enlace al sitio, estructura, desarrollo local, alta de apps (`new-app.sh`), integración del repo privado (ejemplo de `distribute.yml` y job en `release.yml`, `HUB_APP_CLIENT_ID`/`HUB_APP_PRIVATE_KEY`, `docs/<idioma>/USER_GUIDE.md`) y nombres de los assets gráficos. Verificar que los comandos documentados funcionan tal como están escritos.
- [x] 8.2 Verificación local completa (en `src/`): `npm ci && npm test && npm run check:i18n && npm run docs:build && openspec validate --all --strict`, todo en verde.

- [x] 8.3 Reorganizar el repo (H-17): `openspec/` y `src/` (proyecto npm completo), con los workflows, Dependabot, `.gitignore`, README y documentación de OpenSpec adaptados. Verificar con la verificación completa de 8.2 desde `src/` y con actionlint.

## 9. Publicación en GitHub (requiere confirmación del usuario antes de cada paso)

- [x] 9.1 Primer commit (`feat: bootstrap macOS apps distribution hub`, Conventional Commits en inglés), `gh repo create ivanamat/macos --public` y push de `main`. Verificar con `gh repo view`.
- [x] 9.2 Activar Pages con la fuente «GitHub Actions» (`gh api`) y lanzar `deploy-pages`. Verificar que `https://ivanamat.github.io/macos/` responde y redirige por idioma.
- [x] 9.3 Crear y subir la etiqueta inmutable `publisher-v1.0.0` y el alias `publisher-v1` en el mismo commit (H-16). Verificar con `git ls-remote --tags` que los dos apuntan al mismo commit.

## 10. GitHub App (requiere un clic del usuario)

- [x] 10.1 Crear la App «Iván Amat - macOS» (nombre elegido por el usuario) con el *manifest flow* (Contents: lectura y escritura, Metadata: lectura, sin webhook) e instalarla solo en `ivanamat/macos`. Verificar con `gh api /repos/ivanamat/macos/installation`.
- [x] 10.2 Guardar `HUB_APP_CLIENT_ID` (variable) y `HUB_APP_PRIVATE_KEY` (secreto) en `ivanamat/macos-file-transfer-client` y borrar la clave local. Verificar con `gh variable list` y `gh secret list`.

## Workflow follow-up

- Cambio OpenSpec `publish-to-public-hub` en `ivanamat/macos-file-transfer-client`, que el usuario aprueba aparte: `docs/es` y `docs/en` (con la traducción de `handoff/`), `distribute.yml`, job `publish` en `release.yml`, spec `release-distribution`, `config.yaml`, `AGENTS.md`, README y CHANGELOG.
- Prueba de extremo a extremo: `workflow_dispatch` de `distribute.yml` con `v0.1.0` y comprobación de la release del hub, del commit del bot, del despliegue y de la descarga (200 y SHA correcto).
- Archivar `bootstrap-distribution-hub` después de la prueba de extremo a extremo y validar con `--strict`.

> 10.1, verificado el 7 de diciembre de 2026: la App está instalada solo en `ivanamat/macos` y las
> releases de File Transfer (0.1.1, 0.2.0) y Sitemap Generator (0.1.0) llegaron al hub con su token
> (`App released` en verde). `GET /repos/ivanamat/macos/installation` exige autenticarse como la App,
> no con el token de usuario de `gh`.
