# Proposal

## Why

La primera publicación del hub (4 de diciembre de 2026) funciona, pero la revisión del usuario
detectó cinco problemas:

1. **Versión desactualizada.** El sitio ofrece File Transfer 0.1.0, y la última release del repo
   `ivanamat/macos-file-transfer-client` es la **0.1.1** (4 de diciembre de 2026). El hub tiene que
   reflejar siempre la última versión publicada; es una obligación, no una mejora.
2. **Nombres incoherentes.** El hub importó la documentación de la 0.1.0, cuando la app se mostraba
   como «AMAT File Transfer». En la 0.1.1 el nombre visible pasó a ser «File Transfer», y el archivo
   sigue siendo `AMATFileTransfer.app`. Hoy conviven en el sitio «AMAT File Transfer»,
   «AMATFileTransfer.app» y «AMAT-File-Transfer-X.Y.Z.dmg» sin explicar cuál es cuál.
3. **Portada en móvil.** En anchos de móvil, el icono del hero se superpone al título «Apps para
   macOS» (reproducido con un iPhone 13 en Playwright: el icono acaba en y=356 y el título empieza en
   y=308).
4. **SEO básico.** Falta lo siguiente:
   - descripciones por página;
   - `hreflang` entre idiomas;
   - datos estructurados;
   - Open Graph por página;
   - un sitemap con alternativas de idioma.
5. **Sin analítica.** El usuario ha dado de alta Google Tag Manager (`GTM-PD2KCFR2`, con la
   etiqueta de GA4 `G-BHR8VBQD0J` ya publicada en el contenedor) y quiere medir el tráfico.

Además, el usuario quiere que el estilo visual del hub sea la referencia de todos sus desarrollos
futuros.

## What Changes

- **Versión vigente obligatoria:**
  - el hub publica la 0.1.1, con su `.dmg`, `SHA256SUMS.txt` y sus guías;
  - se añade como regla obligatoria que cada release estable de una app debe acabar publicada en el
    hub;
  - se añade un control de desfase en la CI.
- **Nomenclatura única por app:**
  - `app.json` registra el nombre visible, el nombre del archivo `.app` y el patrón del instalador;
  - las páginas usan el nombre visible y solo muestran el nombre del archivo cuando el usuario lo
    necesita (Terminal, desinstalación, verificación), siempre explicando qué es;
  - la guía en inglés se actualiza a la 0.1.1.
- **Portada en móvil:** el hero se adapta sin solapamientos de 320 px en adelante.
- **SEO:**
  - título y descripción propios en cada página, `canonical` y `hreflang` (es, en y `x-default`);
  - Open Graph y Twitter por página e idioma;
  - JSON-LD: `WebSite`, `Person`, `SoftwareApplication` y `BreadcrumbList`;
  - sitemap con `lastmod` y alternativas de idioma;
  - `noindex` en las páginas de redirección;
  - textos alternativos en todas las imágenes.
- **Analítica con consentimiento:**
  - se carga Google Tag Manager `GTM-PD2KCFR2` con el Modo de consentimiento v2, denegado por
    defecto (RGPD y LSSI);
  - aviso de cookies bilingüe con «Aceptar» y «Rechazar», y la opción de cambiar de idea desde el
    pie de página;
  - página de privacidad y cookies en los dos idiomas;
  - vistas de página en la navegación interna del sitio (SPA).
- **Guía de estilo de referencia:** `openspec/style-guide.md` documenta los tokens, componentes y
  tono del sitio. Se enlaza desde las reglas del proyecto y desde la configuración global del agente
  (`~/.claude/CLAUDE.md`) para aplicarla en cualquier desarrollo futuro del usuario.

## Capabilities

### New Capabilities
- `site-seo`: indexación, metadatos, `hreflang`, datos estructurados y sitemap.
- `site-analytics`: medición con Google Tag Manager sujeta al consentimiento del visitante, y página
  de privacidad.
- `app-naming`: nombre visible, nombre de archivo e instalador de cada app, y cómo los usan las
  páginas.

### Modified Capabilities
- `catalog-site`: diseño adaptable del hero en móvil y guía de estilo de referencia. Definida en
  `bootstrap-distribution-hub`, pendiente de archivar; aquí solo se añaden requisitos.
- `app-release-mirroring`: la versión vigente del hub debe coincidir con la última release estable
  del repo de la app, con un control de desfase. También se añaden requisitos sin modificar los
  existentes.

## Impact

- **Hub:**
  - `src/.vitepress/` (configuración, tema, nuevos componentes de consentimiento y SEO);
  - `src/apps/macos-file-transfer-client/app.json`;
  - páginas `src/docs/{es,en}/` y página nueva `privacy.md` en cada idioma;
  - `src/scripts/` (control de desfase y tests);
  - `.github/workflows/ci.yml`;
  - `openspec/` (reglas y guía de estilo).
- **Fuera del repo:** `~/.claude/CLAUDE.md` del usuario (puntero a la guía de estilo).
- **GitHub (con confirmación ya dada para la 0.1.1):** release `macos-file-transfer-client-v0.1.1`
  en el hub y aviso `app-released`.
- **Repo privado:** no se toca. Lo que necesita (cambio `publish-to-public-hub`, nombre del `.dmg`)
  se documenta en `handoff/` para pedirlo en su propio contexto.
- **Privacidad:** el hub empieza a usar cookies de analítica, solo con consentimiento. No se
  envían datos personales a Google sin él.
- **Riesgo:** el sitio está en `ivanamat.github.io/macos/`, un subdirectorio. Sus `robots.txt` y
  `sitemap.xml` no se descubren solos en la raíz del dominio; se resuelve registrándolo en Search
  Console. Un dominio propio daría más control (ver `design.md`).
