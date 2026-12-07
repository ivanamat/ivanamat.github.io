# Design

## Context

- El hub está publicado desde el 4 de diciembre de 2026 (`82d6be5`, etiquetas `publisher-v1.0.0` y
  `publisher-v1`).
- La GitHub App «Iván Amat - macOS» (`ivan-amat-macos`) está creada y sus credenciales ya están en
  el repo privado:
  - `HUB_APP_CLIENT_ID` como variable;
  - `HUB_APP_PRIVATE_KEY` como secreto.
- Está instalada en `ivanamat/macos` y también, por error, en `ivanamat/macos-file-transfer-client`.
  El usuario debe quitar ese repo de la instalación, porque la API no lo permite con su token.
- El repo privado aún no tiene `distribute.yml` (cambio `publish-to-public-hub`, pendiente).
- Versión 0.1.1 en el repo privado:
  - assets: `AMAT-File-Transfer-0.1.1.dmg`, `.zip` y `SHA256SUMS.txt`;
  - guía de uso: solo en español, en `docs/USER_GUIDE.md`;
  - nombre visible de la app: «File Transfer».
- Tag Manager: el contenedor `GTM-PD2KCFR2` está publicado y contiene la etiqueta de GA4
  `G-BHR8VBQD0J`.

## Decisions

**H-18 · Publicación inmediata de la 0.1.1, sin esperar al repo privado.**
- Se hace a mano lo mismo que hará el publicador, siguiendo su contrato:
  1. descargar el `.dmg` y `SHA256SUMS.txt` de `v0.1.1` y verificar la suma;
  2. crear la release `macos-file-transfer-client-v0.1.1` en el hub con el `.dmg`, su línea de
     sumas, la guía en español de la etiqueta, la guía en inglés actualizada y las notas saneadas
     con `import-guide.mjs notes`;
  3. lanzar `app-released` con `workflow_dispatch`.
- El hub no crea la release de la 0.1.0. Su enlace de descarga desaparece del sitio, y el historial
  solo muestra versiones publicadas en el hub.
- Cuando exista `distribute.yml` en el repo privado, la 0.1.2 y las siguientes se publicarán solas.

**H-19 · Obligatoriedad y control de desfase.**
- La obligación se registra en `openspec/project.md`, en `openspec/AGENTS.md` §0 y en la spec
  `app-release-mirroring`.
- La garantía real está en el repo de la app: su `release.yml` llamará al publicador en el mismo
  workflow (job `publish`). Si el publicador falla, la release queda marcada en rojo.
- El hub no puede leer los repos privados, porque no guarda secretos (H-06). Lo que sí comprueba un
  workflow diario (`release-drift.yml`, `schedule` y `workflow_dispatch`) es que cada release
  `<slug>-vX.Y.Z` del hub esté aplicada en `app.json`.
- La comparación la hace `src/scripts/check-release-drift.mjs` (testeado), sobre la lista de
  releases que devuelve `gh release list --json`.

**H-20 · Nomenclatura (`app.json`).**
- Se añaden dos campos:
  - `bundle`: `"AMATFileTransfer.app"`;
  - `legacy_names`: `[{ "name": "AMAT File Transfer", "until": "0.1.0" }]`.
- `name` sigue siendo «File Transfer».
- `src/scripts/check-naming.mjs` busca los nombres antiguos en las páginas de cada app. Solo los
  admite en líneas con la marca de nota histórica: la versión, como «0.1.0», en la misma línea.
- Las páginas usan siempre «File Transfer». El archivo se explica una sola vez en la instalación:
  «El archivo se llama `AMATFileTransfer.app`; en Finder, el Dock y Launchpad verás File Transfer».
- El nombre del `.dmg` lo decide el repo privado (`package.sh`). Se recomienda allí
  `AMATFileTransfer-X.Y.Z.dmg`, que coincide con el archivo `.app`, y se deja anotado en `handoff/`.
  El hub lo toma del aviso y no lo cambia.

**H-21 · Hero en móvil.**
- Causa: VitePress fija el contenedor de la imagen del hero (320 px y 392 px según el ancho) y la
  coloca con `position: absolute`. Mi `max-width: 320px` agrandaba la imagen dentro de un contenedor
  más pequeño, y el contenedor tiene un margen negativo sobre el título.
- Solución:
  - por debajo de 960 px, la imagen mide como máximo 200 px (160 px por debajo de 640 px), con
    `position: static` y separación con el título;
  - en escritorio sigue igual.
- Se verifica con Playwright en 320, 390, 768 y 1280 px.

**H-22 · SEO en VitePress.**
- `transformHead` genera, por página:
  - descripción (de `description` en el front matter, que es obligatorio en las páginas de
    contenido; la CI lo comprueba);
  - `canonical`, `hreflang` y `x-default`;
  - Open Graph, Twitter y JSON-LD.
- JSON-LD:
  - `SoftwareApplication` se construye con los datos de `app.json` (versión, requisitos, URL de
    `download`, `applicationCategory: UtilitiesApplication`);
  - `BreadcrumbList` se construye a partir de la ruta.
- Sitemap: `sitemap.transformItems` añade `links` con las alternativas de idioma y excluye
  `download` y `404`.
- `robots.txt` y la verificación de Search Console:
  - en `ivanamat.github.io/macos/`, un `robots.txt` no tendría efecto, porque los buscadores solo lo
    leen en la raíz del dominio;
  - el sitemap se registra en Search Console como propiedad de prefijo de URL
    (`https://ivanamat.github.io/macos/`), verificada con el método «Etiqueta HTML»
    (`google-site-verification` en el `head` de todas las páginas). El método «Google Tag Manager»
    falla porque exige el `<noscript>` de GTM, que el sitio no incluye (H-23).
- Recomendación, no incluida en este cambio: un dominio propio (por ejemplo,
  `macos.ivanamat.es`):
  - daría control de `robots.txt` y de la autoridad del dominio;
  - facilitaría la futura migración a `tech.ivanamat.es`.
- La herramienta de sitemap del usuario no hace falta aquí: VitePress lo genera en cada despliegue,
  siempre sincronizado con las páginas reales. Un sitemap externo se desfasaría.

**H-23 · Analítica y consentimiento.**
- El código que facilitó el usuario mezcla Tag Manager (`gtm.js`) con la función `gtag` de GA4, y
  no envía el evento `gtm.js`, que el contenedor necesita para disparar sus etiquetas.
- Se usa el fragmento oficial de Tag Manager en `head`, con
  `dataLayer.push({'gtm.start': …, event: 'gtm.js'})`, y se conserva `gtag()` para las órdenes de
  consentimiento.
- **No se incluye el `<noscript>` con el `iframe`** (cambio respecto al plan inicial): sin JavaScript
  no se puede mostrar el aviso ni pedir consentimiento, así que tampoco se mide.
- Orden en `head`:
  1. `gtag('consent', 'default', { …: 'denied', wait_for_update: 500 })`;
  2. si hay una decisión guardada (`localStorage['hub-consent']`), `gtag('consent', 'update', …)`;
  3. Tag Manager.
- El componente `ConsentBanner.vue` es bilingüe y sigue el estilo del sitio:
  - «Aceptar» y «Rechazar» tienen el mismo peso visual;
  - incluye un enlace a `privacy`;
  - el pie de página tiene «Privacidad y cookies» y «Preferencias de cookies».
- VitePress oculta el pie del sitio en las páginas con barra lateral (fichas, instalación y guías).
  Por eso `DocFooterLinks.vue` repite el pie al final de esas páginas, en la ranura `doc-after`.
- Vistas de página en la SPA: en `router.onAfterRouteChange` se envía
  `dataLayer.push({ event: 'hub_page_view', page_location, page_path, page_title, language })`. En el contenedor,
  la etiqueta de GA4 debe dispararse con ese evento, o con «Historial» si se activa la medición
  mejorada. Se documenta en el README.
- El dominio de las releases (`github.com`) queda fuera de la medición. Las descargas se miden como
  clic saliente (`file_download` de la medición mejorada de GA4).

**H-24 · Guía de estilo como referencia global.**
- `openspec/style-guide.md` recoge:
  - los tokens de `custom.css`;
  - los componentes y su uso;
  - el tratamiento de iconos y capturas;
  - el tono bilingüe.
- La memoria del agente ya apunta a ella.
- Con la aprobación de este cambio se crea `~/.claude/CLAUDE.md` con una sección «Estilo visual» que
  manda aplicar esa guía en cualquier proyecto web del usuario.
- Más adelante, si se reutiliza a menudo, el tema puede extraerse a un paquete (fuera de alcance).

## Risks / Trade-offs

- [El visitante rechaza las cookies y se pierden datos] → Es lo que exige la ley. El Modo de
  consentimiento v2 permite a GA4 modelar parte de ese tráfico sin cookies.
- [La regla de nombres bloquea textos legítimos] → Se admite la marca de nota histórica, y la
  comprobación muestra el archivo y la línea.
- [La 0.1.1 publicada a mano diverge del contrato] → Se usan los mismos scripts del publicador y se
  verifican el SHA y los assets antes del aviso.
- [Sin dominio propio, el SEO tiene un techo] → Se documenta la recomendación. El cambio de dominio
  sería otro cambio de OpenSpec.
