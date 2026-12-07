# Proposal

## Why

El usuario ha migrado **Sitemap Generator** (`ivanamat/macos-sitemap-generator`, repo privado) al
mismo estándar que File Transfer: SwiftPM, OpenSpec, CI/CD encadenado e identidad AMAT. Quiere que
la app esté en el hub desde su primera versión, la 0.1.0, y que cada release estable llegue al hub
automáticamente (regla obligatoria H-19).

## What Changes

- **Alta de la app** con `src/scripts/new-app.sh macos-sitemap-generator "Sitemap Generator"`:
  - `src/apps/macos-sitemap-generator/app.json`: nombre visible «Sitemap Generator», archivo
    `AMATSitemapGenerator.app`, macOS 15, Apple Silicon e Intel, español, sin firma de Apple.
  - Páginas es/en de presentación, instalación (con Gatekeeper, verificación, actualización y
    desinstalación) y descarga. La guía de uso se importa con la primera versión.
  - Iconos claros y oscuros de 16 a 1024 px y captura de la ventana principal.
- **Integración del repo de la app** (en ese repo, no aquí): `distribute.yml` con el publicador
  `publish-app.yml@publisher-v1`, llamado por el job Hub de su `release.yml`, más la variable
  `HUB_APP_CLIENT_ID` y el secreto `HUB_APP_PRIVATE_KEY`. La GitHub App sigue instalada solo en el
  hub: el publicador lee la release con el `GITHUB_TOKEN` del repo de la app.
- **Primera versión:** la 0.1.0 se publica en el hub como `macos-sitemap-generator-v0.1.0`.

Fuera de alcance: cambios en el sitio, en los workflows del hub o en la plantilla.

## Impact

- El catálogo pasa a mostrar dos apps.
- Sin cambios de código en el sitio: solo contenido, `app.json` y recursos gráficos. No se copia
  código fuente del repo privado (solo documentación de usuario e imágenes).
