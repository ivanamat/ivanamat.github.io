# Tasks

## 1. Marca v2

- [ ] 1.1 `brand.json` v2 con la marca `0.7.0` y los paquetes y filtros de H-55; traer
  `.brand/brand-sync` y sincronizar en el Mac; borrar `brand.lock` v1, `.brand/check.py` y las copias
  v1 sin uso.
- [ ] 1.2 CI: `python3 .brand/brand-sync check` en lugar de `.brand/check.py`.

## 2. Tema y componentes

- [ ] 2.1 `index.ts` con `fonts.css` y `brand/amat-vitepress.css`; `custom.css` sin colores ni radios
  y con el bloque comentado de la fuente del sistema (H-56, H-57).
- [ ] 2.2 Clases `.amat-*` en `AppCatalog`, `AppIcon`, `DownloadButton`, `PostList`, `PostMeta`,
  `ConsentBanner` y `DocFooterLinks`; sus estilos, solo maquetación.
- [ ] 2.3 Rutas nuevas del logotipo, el favicon y la imagen social en `config.mts`, `seo.mts`,
  `site.webmanifest`, `sync-assets.mjs` y las portadas de los seis idiomas; tests al día.

## 3. Revisión

- [ ] 3.1 `npm test`, `check:i18n`, `check:naming`, `check:seo`, `check:issue-forms` y `docs:build` en
  `src/`.
- [ ] 3.2 Capturas antes y después (portada, catálogo, aplicación, descarga, publicaciones y aviso de
  cookies) en claro y oscuro, escritorio y móvil, con Archivo y con la fuente del sistema.
- [ ] 3.3 Elección de la tipografía y aprobación de Iván Amat; actualizar `openspec/site-guide.md` §1.

## Workflow follow-up

- Pull request con la confirmación de Iván Amat, CI en verde, integración y despliegue de Pages.
- Archivar el cambio.
