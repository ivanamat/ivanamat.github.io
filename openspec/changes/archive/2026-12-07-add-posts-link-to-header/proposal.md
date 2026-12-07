# Enlace a «Publicaciones» en la cabecera del hub

## Por qué
La portada https://ivanamat.github.io/ tiene una sección «Publicaciones» (`/<idioma>/posts/`) en los
seis idiomas, y su cabecera es «Iván Amat», «Publicaciones», «Apps para macOS». El hub todavía no tiene
ese enlace, así que las dos webs muestran cabeceras distintas, cuando la norma del dominio
(H-33, guía de estilo §8) es que sean la misma.

## Qué cambia
- **Cabecera del hub:** se añade «Publicaciones», traducido igual que en la portada (Posts,
  Publications, Beiträge, Publicações, 文章). Enlaza a `https://ivanamat.github.io/<idioma>/posts/` en
  el mismo idioma y en la misma pestaña, sin flecha de enlace externo. El orden queda: «Iván Amat»,
  «Publicaciones», «Apps para macOS» y «Apps» (el catálogo, propio del hub).
- **`domain.mts`:** el texto de «Publicaciones» pasa a `NAV_TEXT` (hoy solo está en la portada), en
  las dos copias. Así las dos webs leen los mismos textos de la cabecera.
- **Guía de estilo §8:** la cabecera común incluye «Publicaciones».

## Impacto
- Spec: `domain-integration` (requisito «Cabecera común del dominio»).
- Código del hub: `src/.vitepress/domain.mts` y `src/.vitepress/locales.mts`.
- Portada (repo `ivanamat/ivanamat.github.io`): la misma `domain.mts`, cuya cabecera usa
  `NAV_TEXT.posts` en lugar de su copia local. Sin cambios visibles en la portada.
- Sin cambios de URL, de analítica ni de SEO en el hub.
