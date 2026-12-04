# Tasks

## 1. Versión 0.1.1 y nomenclatura

- [x] 1.1 Añadir `bundle` y `legacy_names` a `app.json` (plantilla y File Transfer), a los tipos de `src/.vitepress/apps.mts` y a `check-i18n` (H-20). Verificar con tests.
- [x] 1.2 `src/scripts/check-naming.mjs` con su test, y añadirlo a `npm run check` y a la CI. Verificar que falla con las páginas actuales y señala archivo y línea.
- [x] 1.3 Revisar todas las páginas de File Transfer (es/en): nombre visible «File Transfer», una explicación del archivo `AMATFileTransfer.app` en la instalación y textos de Gatekeeper con el nombre de la 0.1.1. Actualizar la traducción inglesa de la guía (`handoff/USER_GUIDE.en.md`) a la 0.1.1. Verificar con `check-naming` en verde.
- [x] 1.4 Publicar la 0.1.1 en el hub (H-18, versión PATCH de la app, etiqueta `macos-file-transfer-client-v0.1.1`): verificar el SHA del `.dmg`, crear la release con sus assets y notas saneadas, lanzar `app-released` y comprobar el commit del bot, el despliegue y que `download` sirve la 0.1.1 con el SHA correcto.

## 2. Portada en móvil

- [x] 2.1 Corregir el hero (H-21). Verificar con Playwright en 320, 390, 768 y 1280 px, en claro y oscuro, que el icono no se superpone al título.

## 3. SEO

- [x] 3.1 `description` en el front matter de todas las páginas de contenido (es/en, plantilla incluida) y comprobación en la CI.
- [x] 3.2 `transformHead`: `canonical`, `hreflang` + `x-default`, Open Graph y Twitter por idioma (H-22). Verificar en el HTML compilado.
- [x] 3.3 JSON-LD `WebSite`, `Person`, `SoftwareApplication` (desde `app.json`) y `BreadcrumbList`. Verificar con un validador de schema.org sobre el HTML compilado.
- [x] 3.4 Sitemap con alternativas de idioma, sin `download` ni `404`; `noindex` en esas páginas. Comprobación de `alt` en las imágenes. Verificar en `dist/`.

## 4. Analítica y privacidad

- [x] 4.1 Fragmento oficial de Tag Manager `GTM-PD2KCFR2` con el Modo de consentimiento v2 denegado por defecto y restauración de la decisión guardada (H-23).
- [x] 4.2 `ConsentBanner.vue` bilingüe y «Preferencias de cookies» en el pie. Verificar con Playwright que sin aceptar no hay cookies `_ga`, y que al aceptar se envía `consent update` y aparecen.
- [x] 4.3 Vistas de página en cada cambio de ruta. Verificar en `dataLayer` con Playwright.
- [x] 4.4 Página `privacy.md` en es y en. Verificar con `check:i18n` y enlaces desde el aviso y el pie.

## 5. Obligatoriedad y desfase

- [x] 5.1 Regla obligatoria «cada release estable de una app se publica en el hub» en `openspec/project.md`, `openspec/AGENTS.md` §0 y `openspec/config.yaml` (H-19).
- [x] 5.2 `src/scripts/check-release-drift.mjs` con su test, y el workflow `release-drift.yml` (diario y manual, solo lectura). Verificar con actionlint y una ejecución manual.
- [x] 5.3 `handoff/README.md`: añadir lo que necesita el repo privado (job `publish` en `release.yml` como obligatorio y nombre de `.dmg` recomendado) y el texto para pedirlo en su contexto.

## 6. Guía de estilo

- [x] 6.1 `openspec/style-guide.md` (H-24) y referencias desde `openspec/project.md`, `openspec/config.yaml` y `AGENTS.md`.
- [x] 6.2 Crear `~/.claude/CLAUDE.md` con la sección «Estilo visual» que apunta a la guía.

## 7. Cierre

- [x] 7.1 README: analítica (configuración de GA4 en Tag Manager), Search Console y control de desfase.
- [x] 7.2 Verificación completa: `npm ci && npm test && npm run check:i18n && npm run docs:build` en `src/`, `openspec validate --all --strict` y actionlint.
- [ ] 7.3 Commit (`feat(site): improve SEO, add consent-based analytics and sync release 0.1.1`), push, despliegue y comprobación del sitio publicado (móvil, metadatos, aviso de cookies y versión 0.1.1).
