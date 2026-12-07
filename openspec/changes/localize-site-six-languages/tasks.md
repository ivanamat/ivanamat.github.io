# Tareas

## 1. Sitio
- [x] 1.1 `locales.mts`: `fr`, `de`, `pt`, `zh` con todos los textos de la interfaz y la búsqueda
- [x] 1.2 `theme/strings.ts`: textos de los componentes (descarga, instalación, cookies) en los seis idiomas
- [x] 1.3 `seo.mts`: `LOCALES` y textos de datos estructurados (H-27)
- [x] 1.4 Raíz `docs/index.md`: redirección a los seis idiomas y enlaces sin JavaScript (H-30)
- [x] 1.5 `docs/{fr,de,pt,zh}/`: portada, catálogo, privacidad y páginas de las dos apps (ficha, instalación, descarga)
- [x] 1.6 Guías: File Transfer desde sus guías de la 0.2.0; Sitemap Generator con la guía inglesa y el aviso (H-29)
- [x] 1.7 `apps/*/app.json` y `apps/_template/` (app.json y páginas) en los seis idiomas; `release-block.mjs` traducido

## 2. Publicación
- [x] 2.1 `publish-app.yml`: guías y capturas de los seis idiomas, con `pt-BR`/`zh-Hans` → `pt`/`zh` (H-28)
- [x] 2.2 `import-guide.mjs` y `update-app-release.mjs`: rutas de imágenes con código regional, respaldo inglés con aviso (H-29), descripción y notas en seis idiomas
- [x] 2.3 Tests nuevos y actualizados; `check-i18n`, `check-naming` y `check-seo` con los seis idiomas

## 3. Verificación y publicación
- [x] 3.1 `npm test`, `check:i18n`, `check:naming`, `check:seo`, `docs:build` y `openspec validate --all --strict`
- [x] 3.2 Revisión visual en local de las páginas en los seis idiomas (captura)
- [ ] 3.3 Push, etiqueta `publisher-v1.2.0`; File Transfer a `publisher-v1.2.0` y Distribute sobre `v0.2.0`
- [ ] 3.4 Comprobación en la web: selector, redirección, `hreflang`, sitemap y guías con capturas en los seis idiomas
- [x] 3.5 `README.md` y `AGENTS.md` del hub: seis idiomas
