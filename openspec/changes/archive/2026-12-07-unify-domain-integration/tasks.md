# Tareas

## 1. Datos y cabecera
- [x] 1.1 Copiar `domain.mts` de la portada a `src/.vitepress/domain.mts`.
- [x] 1.2 Cabecera: «Iván Amat» (portada en el mismo idioma), «Apps para macOS» (inicio del hub) y «Apps» (catálogo), en los seis idiomas.
- [x] 1.3 Ocultar la flecha de enlace externo en los enlaces a `https://ivanamat.github.io/`.

## 2. Analítica y Search Console
- [x] 2.1 `hub_page_view` con `site: 'macos'`.
- [x] 2.2 Etiqueta de verificación de la propiedad del dominio, junto a la anterior.

## 3. Contenido y documentación
- [x] 3.1 Privacidad de los seis idiomas con alcance de todo el dominio.
- [x] 3.2 README: Search Console (propiedad del dominio, índice de sitemaps) y el parámetro `site`.
- [x] 3.3 Guía de estilo: «Normas comunes del dominio».

## 4. Verificación
- [x] 4.1 `npm test`, `check:i18n`, `check:naming`, `check:seo` y `docs:build` en `src/`.
- [x] 4.2 Comprobar en local la cabecera en los seis idiomas y que la apariencia y el idioma se conservan al ir de la portada al hub y volver.
- [x] 4.3 `openspec validate --all --strict`.
