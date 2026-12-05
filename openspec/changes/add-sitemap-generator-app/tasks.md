# Tasks

## 1. Alta

- [x] 1.1 `src/scripts/new-app.sh macos-sitemap-generator "Sitemap Generator"` y `app.json` completo (resumen es/en, requisitos, idioma, firma).
- [x] 1.2 Páginas es/en de presentación e instalación con la nomenclatura de H-25.
- [x] 1.3 Iconos claros y oscuros (16–1024) y captura `screenshots/es/main-window.png`.
- [ ] 1.4 `npm test`, `check:i18n`, `check:naming`, `check:seo` y `docs:build` en verde, con la app como «Próximamente».

## 2. Primera versión

- [ ] 2.1 En el repo de la app: `distribute.yml`, job Hub en `release.yml`, variable `HUB_APP_CLIENT_ID`, secreto `HUB_APP_PRIVATE_KEY` y acceso de la GitHub App del hub al repo.
- [ ] 2.2 Publicar la 0.1.0 con `scripts/release.sh 0.1.0` en el repo de la app. Verificar la release `macos-sitemap-generator-v0.1.0` con `.dmg` y `SHA256SUMS.txt`, el commit del bot (descarga y guías importadas) y el sitio desplegado.
