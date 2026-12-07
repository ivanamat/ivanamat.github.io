# Integración del hub en el dominio ivanamat.github.io

## Por qué
La portada https://ivanamat.github.io/ ya existe (repo `ivanamat/ivanamat.github.io`, VitePress con el
mismo tema). Está en los seis idiomas, usa el mismo Tag Manager y verifica la propiedad de Search
Console de prefijo de URL `https://ivanamat.github.io/`, que cubre `/macos/` y cualquier ruta
futura. Su `sitemap.xml` es un índice que incluye `/macos/sitemap.xml`.

El usuario quiere que todas las páginas del dominio sean coherentes y que todo se mida en una sola
propiedad. El hub tiene que integrarse en ese esquema.

## Qué cambia
- **Cabecera común:**
  - Se añade «Iván Amat», que lleva a la portada en el mismo idioma (`/<idioma>/`).
  - «Inicio» pasa a llamarse «Apps para macOS» (en cada idioma), con el mismo texto que en la portada.
  - «Apps» se mantiene para el catálogo.
  - Los enlaces entre webs del dominio no muestran la flecha de «enlace externo».
- **Datos del dominio:**
  - `src/.vitepress/domain.mts` es una copia del de la portada: idiomas, textos de la cabecera y claves de `localStorage`.
  - El idioma (`hub-lang`), el consentimiento (`hub-consent`) y la apariencia (`vitepress-theme-appearance`) se comparten en todo el dominio.
- **Analítica:**
  - El evento `hub_page_view` añade el parámetro `site` (`macos`; la portada envía `home`), para distinguir las webs dentro de la misma propiedad de GA4.
  - El contenedor y la propiedad no cambian.
- **Search Console:**
  - Se añade también la etiqueta de la propiedad del dominio (la verificación vale en la portada; aquí es solo coherencia).
  - La etiqueta antigua se mantiene.
  - El README documenta que se envía solo el índice `https://ivanamat.github.io/sitemap.xml`.
- **Privacidad:** el alcance pasa a ser todo el dominio, en los seis idiomas, y la decisión sobre las cookies vale para todas las webs.
- **Guía de estilo:** nueva sección «Normas comunes del dominio», obligatoria para cualquier web nueva bajo ivanamat.github.io.

## Impacto
- Specs: nueva capacidad `domain-integration`.
- Código:
  - `src/.vitepress/` (`domain.mts`, `locales.mts`, `config.mts`, `theme/index.ts`, `custom.css`);
  - `src/docs/*/privacy.md`;
  - `README.md`;
  - `openspec/style-guide.md`.
- Sin cambios en las URL del hub, en el publicador ni en las apps.
