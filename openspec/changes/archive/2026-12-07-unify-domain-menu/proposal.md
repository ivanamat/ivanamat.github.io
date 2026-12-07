# Mismo menú principal en todo el dominio

## Por qué
El menú principal no es igual en las dos webs del dominio:
- portada: «Iván Amat», «Publicaciones», «Apps para macOS»;
- hub: «Iván Amat», «Publicaciones», «Apps para macOS» y «Apps».

El usuario quiere el mismo menú en todas las secciones de ivanamat.github.io, y que «Inicio» sustituya a
«Iván Amat».

## Qué cambia
- **Menú principal idéntico en todas las webs del dominio:** «Inicio», «Publicaciones», «Apps para
  macOS», en este orden. En los demás idiomas, «Inicio» es Home, Accueil, Startseite, Início y 首页.
- **«Apps» sale del menú principal del hub** y pasa a ser el **primer elemento de la barra lateral
  izquierda**, encima de la primera app. Lleva al catálogo (`/macos/<idioma>/apps/`), igual que ahora.
- **Elemento activo:** en el hub, «Apps para macOS» queda marcado en todas sus páginas. En la portada,
  «Inicio» o «Publicaciones», según la página.
- **Norma del dominio (H-35):** todas las webs bajo ivanamat.github.io tienen el mismo menú principal.
  Un elemento nuevo se añade, en la misma posición, en todos los repos del dominio.
  - El menú sale solo de `NAV` en `domain.mts`, la copia literal compartida.
  - Un test en cada repo falla si la cabecera no coincide con `NAV`.
- **Documentación:** guía de estilo §8, README y AGENTS de la portada, y README del hub.

## Impacto
- Specs:
  - `domain-integration`: requisito «Cabecera común del dominio»;
  - `catalog-site`: nuevo requisito «Catálogo en la barra lateral».
- Hub: `src/.vitepress/domain.mts`, `locales.mts` y un test nuevo.
- Portada (`ivanamat/ivanamat.github.io`): `domain.mts`, `locales.mts`, un test, README y AGENTS.
- Sin cambios de URL, de analítica ni de SEO.
