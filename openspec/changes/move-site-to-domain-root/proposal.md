# Un solo sitio en la raíz del dominio

## Por qué
Hoy hay dos webs y dos repos para un mismo dominio: la portada (`ivanamat/ivanamat.github.io`, en
`https://ivanamat.github.io/`) y el hub de apps (`ivanamat/macos`, en `/macos/`). Comparten tema,
menú, idiomas, analítica y privacidad, así que mantenerlas por separado no aporta nada. Además,
obliga a sincronizar a mano `domain.mts` entre los dos repos.

El usuario quiere todo en `https://ivanamat.github.io/`, con el título «Iván Amat», conservando las
versiones publicadas, la documentación y los idiomas.

## Qué cambia
- **Un solo repo para el dominio (H-36):** el repo del hub se renombra de `ivanamat/macos` a
  `ivanamat/ivanamat.github.io`.
  - Se conservan las releases, las etiquetas del publicador, la instalación de la GitHub App y todo
    el historial.
  - Antes, el contenido del repo actual de la portada (inicio, publicaciones y RSS) se incorpora al
    hub. Ese repo se renombra a `ivanamat.github.io-old` y se archiva; no se borra.
- **URL en la raíz (H-37):**
  - `base` pasa a ser `/`;
  - las apps quedan en `/<idioma>/apps/…`;
  - el inicio está en `/<idioma>/`, las publicaciones en `/<idioma>/posts/`, y hay una sola
    privacidad.
- **Redirecciones permanentes:** cada URL antigua de `/macos/…` redirige a la nueva. Las necesitan las
  copias instaladas de File Transfer, que llevan `https://ivanamat.github.io/macos` dentro, además de
  los enlaces externos y lo que Google ya tiene indexado.
- **Título del sitio:** «Iván Amat» en todas las páginas. El menú sigue igual: «Inicio»,
  «Publicaciones» y «Apps para macOS», que ahora lleva a `/<idioma>/apps/`.
- **Portada de las apps:** `/<idioma>/apps/` reúne la presentación de la portada actual del hub y el
  catálogo.
- **Sitemap:** uno solo, `/sitemap.xml`. Desaparecen el índice y `/macos/sitemap.xml`, y `robots.txt`
  apunta a él.
- **Publicador v2 (H-38):** `publisher-v2.0.0`, con alias `publisher-v2`, se publica desde el repo
  renombrado. Los repos de las apps pasan a usarlo. Las releases ya publicadas no cambian.
- **Analítica (H-39):** el mismo contenedor, la misma etiqueta y las mismas dimensiones. `site` pasa a
  indicar la sección (la primera parte de la ruta tras el idioma: `home`, `posts`, `apps`,
  `privacy`…). En GA4, la dimensión «Web» se renombra a «Sección».
- **Search Console:** la misma propiedad y las mismas etiquetas de verificación. Se envía el sitemap
  único.

## Impacto
- **Specs:**
  - `catalog-site`, `app-release-mirroring`, `domain-integration`, `site-localization`, `site-seo` y
    `site-analytics`;
  - nueva capacidad `home-and-posts`.
- **Hub:**
  - `src/.vitepress/` (config, locales, seo, domain, tema);
  - `src/docs/` (inicio, publicaciones, apps y redirecciones);
  - `src/scripts/` y sus tests;
  - plantillas de app;
  - `.github/workflows/`;
  - README, AGENTS, `openspec/project.md` y la guía de estilo.
- **Repos de las apps:** `distribute.yml` y `release.yml`, README, CHANGELOG, guías y `changelog.py`.
  En File Transfer, también la URL de `UserManualView.swift`, que se publicará en su próxima versión.
- **Fuera de los repos:** el `CLAUDE.md` común, la memoria del asistente y el remoto git local.
- **Acciones en GitHub que necesitan la confirmación expresa del usuario** en su momento:
  - los dos cambios de nombre de repo;
  - el archivado del repo antiguo;
  - las etiquetas del publicador;
  - los commits en los repos de las apps.
