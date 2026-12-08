# Tareas

## 1. Contenido de la portada en el hub (rama)
- [x] 1.1 Copiar el inicio (`docs/<idioma>/index.md`), las publicaciones (`posts/`), las imágenes de las publicaciones, `PostList`, `PostMeta`, `posts.data.mts` y `posts.mts`.
- [x] 1.2 Copiar el RSS (`scripts/feeds.mjs`) y las comprobaciones de publicaciones, con sus tests.
- [x] 1.3 `/<idioma>/apps/` con la presentación de la portada actual del hub y el catálogo; quitar `docs/<idioma>/index.md` del hub en favor del inicio.

## 2. Raíz del dominio
- [x] 2.1 `base: '/'`, título «Iván Amat» y enlaces internos sin `/macos/`.
- [x] 2.2 `domain.mts`: un solo sitio y «Apps para macOS» a `/<idioma>/apps/`.
- [x] 2.3 SEO: canonical, `hreflang`, datos estructurados y sitemap único, sin índice; `robots.txt` en la raíz.
- [x] 2.4 Redirecciones `/macos/…` generadas en la compilación, más copia de `/macos/assets/`; test que comprueba que cada URL del sitemap actual tiene su redirección.
- [x] 2.5 Analítica: `site` = sección (H-39), con su test.

## 3. Repo y publicador
- [x] 3.1 Sustituir `ivanamat/macos` por `ivanamat/ivanamat.github.io` en `config.mts`, `release-block`, `check-release-drift`, `publish-app.yml`, las plantillas y la documentación.
- [x] 3.2 Publicador preparado para `publisher-v2.0.0`.

## 4. Documentación
- [x] 4.1 README, AGENTS, `openspec/project.md` y guía de estilo §7–§8.
- [x] 4.2 Publicaciones: enlaces a `/<idioma>/apps/…`.

## 5. Verificación local
- [x] 5.1 `npm test`, `check:i18n`, `check:naming`, `check:seo`, comprobaciones de publicaciones y `docs:build`.
- [x] 5.2 Vista previa: inicio, publicaciones, apps, guías, privacidad, 404 y una muestra de redirecciones en claro y oscuro.
- [x] 5.3 `openspec validate --all --strict`.

## 6. Corte (con confirmación del usuario)
- [x] 6.1 Renombrar `ivanamat/ivanamat.github.io` a `ivanamat.github.io-old`.
- [x] 6.2 Renombrar `ivanamat/macos` a `ivanamat/ivanamat.github.io`, comprobar Pages (origen GitHub Actions) y el entorno `github-pages`.
- [x] 6.3 Fusionar la rama en `main` y desplegar.

## 7. Verificación publicada
- [x] 7.1 Todas las URL nuevas (200) y todas las antiguas de `/macos/` (redirección a la nueva).
- [x] 7.2 Descargas por la URL nueva y la antigua del repo, con su SHA-256.
- [x] 7.3 Etiqueta de Search Console, `sitemap.xml`, `robots.txt` y RSS.
- [x] 7.4 GA4: un `page_view` por página con `site` = sección y `page_language`.
- [x] 7.5 `release-drift` en verde.

## 8. Publicador y apps (con confirmación del usuario)
- [x] 8.1 Etiquetas `publisher-v2.0.0` y `publisher-v2`.
- [x] 8.2 File Transfer y Sitemap Generator: `distribute.yml` con `publisher-v2.0.0`, URL nuevas en README, CHANGELOG, guías, `changelog.py` y `release.yml`; en File Transfer, la URL de `UserManualView.swift`.
- [x] 8.3 Prueba de principio a fin: **Distribute** con la versión vigente de cada app (idempotente).

## 8b. Aplicaciones (H-40)
- [x] 8b.1 Catálogo recuperado en `/<idioma>/apps/all` («Todas las aplicaciones», primero en la barra lateral); la portada de las apps sigue en `/<idioma>/apps/`.
- [x] 8b.2 «Aplicaciones para macOS» en el menú y «app»/«apps» traducido en es, fr, de y pt; redirección de `/macos/<idioma>/apps/` al catálogo.

## 9. Cierre
- [x] 9.1 Archivar `ivanamat.github.io-old`.
- [x] 9.2 `CLAUDE.md` común, memoria y remoto git local.
- [ ] 9.3 Usuario: renombrar en GA4 la dimensión «Web» a «Sección», reenviar el sitemap en Search Console y, si quiere, borrar la propiedad `/macos/`.

Nota (8 dic 2026): el idioma de reserva de la raíz pasó a ser el español con el cambio archivado
`2026-12-08-default-to-spanish`; el delta de `site-localization` de este cambio ya lo refleja.
