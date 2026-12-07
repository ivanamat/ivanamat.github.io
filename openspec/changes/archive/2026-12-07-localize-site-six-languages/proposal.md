# Hub en los seis idiomas de las apps

## Por qué
File Transfer ya está en español, inglés, francés, alemán, portugués de Brasil y chino simplificado,
con su guía de uso en los seis idiomas, pero el hub solo publica español e inglés: las guías en los
otros cuatro idiomas se quedan fuera de la web (no se borran: siguen en el repo de la app y en el
manual de la app). El hub debe estar en todos los idiomas en los que existen las apps.

## Qué cambia
- **Cuatro idiomas nuevos** en el sitio: francés (`/fr/`), alemán (`/de/`), portugués de Brasil
  (`/pt/`) y chino simplificado (`/zh/`), con todas las páginas: portada, catálogo, ficha,
  instalación, descarga, guía de uso y privacidad; textos de la interfaz, de los componentes, del
  pie, de la búsqueda y de los avisos de cookies; y plantillas de app nuevas para los seis idiomas.
- **Redirección inicial** de la raíz por el idioma del navegador a uno de los seis (inglés si no es
  ninguno) y selector de idioma con los seis.
- **SEO:** `hreflang` (`pt-BR`, `zh-Hans`…), `og:locale` y datos estructurados en los seis idiomas;
  sitemap con todas las alternativas.
- **Publicador `publisher-v1.2.0`:** adjunta las guías y capturas de los seis idiomas; acepta las
  carpetas `pt-BR` y `zh-Hans` de las apps y las publica como `pt` y `zh`.
- **Guía sin traducir:** si una app no trae la guía de un idioma (Sitemap Generator solo la tiene en
  español e inglés), la página de ese idioma muestra la guía inglesa con un aviso en el idioma de la
  página.
- `app.json`: resumen (`summary`) en los seis idiomas; File Transfer declara sus seis idiomas.
- Notas de versión saneadas: enlaces a la instalación en los seis idiomas.

## Impacto
- Specs: `site-localization`, `app-release-mirroring`, `site-seo`.
- Código: `.vitepress/` (locales, seo, strings, config), `docs/{fr,de,pt,zh}/`, `docs/index.md`,
  `apps/*/app.json`, `apps/_template/`, `scripts/` (import-guide, update-app-release, release-block,
  checks, new-app.sh) y sus tests; `.github/workflows/publish-app.yml`.
- Repo de File Transfer: `distribute.yml` pasa a `publisher-v1.2.0` (sin release nueva: el hub
  importa las guías de la 0.2.0 ya publicada).
- `README.md` y `AGENTS.md` del hub: «bilingüe» pasa a «seis idiomas».
