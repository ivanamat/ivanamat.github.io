# Tareas

## 1. Datos compartidos
- [x] 1.1 `domain.mts`: añadir `posts` a `NAV_TEXT` en los seis idiomas; copiar el archivo idéntico en
      la portada y que su cabecera use `NAV_TEXT.posts`.

## 2. Cabecera del hub
- [x] 2.1 `locales.mts`: «Publicaciones» entre «Iván Amat» y «Apps para macOS», con enlace absoluto a
      `https://ivanamat.github.io/<idioma>/posts/` y `target="_self"`.

## 3. Documentación
- [x] 3.1 Guía de estilo §8: la cabecera común incluye «Publicaciones».

## 4. Verificación
- [x] 4.1 Hub: `npm test`, `check:i18n`, `check:naming`, `check:seo` y `docs:build`; portada:
      `npm run check`, `npm test` y `npm run docs:build`.
- [x] 4.2 Captura de la cabecera del hub en dos idiomas, sin flecha de enlace externo.
- [x] 4.3 `openspec validate --all --strict`.
