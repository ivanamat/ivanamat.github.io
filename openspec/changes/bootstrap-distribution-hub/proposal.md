# Proposal

## Why

Las apps de macOS de Iván Amat tienen el código en repos privados, así que sus instaladores y su
documentación no pueden ofrecerse al público desde ellos. Hace falta un punto único, público y
bilingüe (es/en) donde cualquiera pueda descubrir las apps, descargar la última versión e instalarla
y aprender a usarla. Ese punto debe actualizarse solo en cada release y nunca exponer código. La
documentación debe quedar lista para reutilizarse en el futuro sitio personal `tech.ivanamat.es`.

## What Changes

- Sitio estático **VitePress** en GitHub Pages (`https://ivanamat.github.io/macos/`):
  - Portada con el propósito del hub y el catálogo de apps.
  - Por cada app: ficha, `install.md` (requisitos, descarga de la última versión, Gatekeeper y
    verificación SHA-256), `user_guide.md` y una URL estable `download` que redirige al `.dmg`
    vigente.
- **Bilingüe desde el inicio:**
  - Una carpeta por idioma (`src/docs/es/`, `src/docs/en/`) con los mismos nombres de archivo.
  - Selector de idioma en todas las páginas y redirección inicial según el idioma del navegador.
  - Para añadir otro idioma, se crea su carpeta y se registra.
- **Datos por app** en `src/apps/<slug>/app.json`. Es la única fuente de verdad de la versión publicada
  y lo leen la portada, la ficha y la instalación.
- **Recursos gráficos del autor** en `src/assets/` (logotipo de marca, favicon e iconos y capturas por
  app), publicados con el sitio.
- **Contrato de distribución entre repos:**
  - Las releases del hub usan la etiqueta `<slug>-vX.Y.Z`.
  - Los assets permitidos son `.dmg`, `SHA256SUMS.txt` y `USER_GUIDE.<idioma>.md`.
  - El aviso es un evento `repository_dispatch` `app-released` con un payload validado.
- **Workflow reutilizable de publicación** (`publish-app.yml`, `workflow_call`), alojado en el hub y
  llamado desde cada repo privado. Descarga el `.dmg` de su release, crea la release en el hub con
  una GitHub App y envía el aviso. Así, para añadir una app basta con unas pocas líneas en su repo.
- **Workflow `app-released`** en el hub:
  - valida el aviso contra la release real;
  - actualiza `app.json`, el bloque de descarga de `install.md` y las guías de uso de cada idioma;
  - hace commit y despliega Pages.
- Workflows `ci.yml` (validación de OpenSpec, build, paridad de idiomas y tests de scripts) y
  `deploy-pages.yml`.
- **Primera app:** `macos-file-transfer-client` (File Transfer), con la versión `0.1.0` y la guía de
  uso en español y su traducción al inglés.
- Plantilla `src/apps/_template/` y `src/scripts/new-app.sh` para dar de alta apps.
- `README.md` y licencia: todos los derechos reservados.

## Capabilities

### New Capabilities

- `catalog-site`: portada, catálogo de apps, páginas por app (ficha, instalación, guía, descarga
  estable), recursos gráficos y despliegue en GitHub Pages.
- `site-localization`: idiomas soportados, estructura por carpetas con los mismos nombres de
  archivo, paridad obligatoria, selector de idioma y redirección inicial.
- `app-release-mirroring`: contrato de etiquetas, assets y payload; workflow reutilizable de
  publicación; recepción, validación y actualización automática en el hub; sincronización de guías
  y seguridad del flujo.
- `app-onboarding`: plantilla y procedimiento para dar de alta una app nueva sin tocar los
  workflows.

### Modified Capabilities

Ninguna. Es el primer cambio del repo.

## Impact

- **Repo nuevo y público:** `ivanamat/macos`, con GitHub Pages activado (fuente: GitHub Actions).
- **GitHub App nueva** `ivanamat-macos-publisher` (Contents: lectura y escritura, Metadata: lectura),
  instalada solo en `ivanamat/macos`.
- **Repo privado `ivanamat/macos-file-transfer-client`:** queda fuera de este cambio y tendrá su
  propio cambio OpenSpec (`publish-to-public-hub`), que hará falta aprobar aparte. Incluirá:
  - mover `docs/USER_GUIDE.md` a `docs/es/USER_GUIDE.md` y añadir `docs/en/USER_GUIDE.md`;
  - llamar a `publish-app.yml` desde `release.yml` y desde un `distribute.yml` con
    `release: published` y `workflow_dispatch`;
  - añadir la variable `HUB_APP_CLIENT_ID` y el secreto `HUB_APP_PRIVATE_KEY`;
  - actualizar la spec `release-distribution`, sus reglas de documentación viva y las referencias
    a `docs/USER_GUIDE.md`.
- **Dependencias:** Node LTS, VitePress, `gh` CLI en los runners. No hay dependencias de Ruby ni de
  Python.
- **Riesgos principales:** fugas de contenido privado, tokens con más alcance del necesario e
  inyección en workflows. Se tratan en `design.md`.
