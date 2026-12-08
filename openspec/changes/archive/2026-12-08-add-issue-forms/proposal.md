# Formularios de incidencias y sugerencias

## Por qué
El usuario pide (8 de diciembre de 2026) un sistema de reporte de incidencias (bugs) y sugerencias para las
aplicaciones del sitio, centralizado en este repositorio. Hoy los enlaces llevan a la lista de issues, y
GitHub abre una issue en blanco sin datos de la app, la versión ni el Mac.

## Qué cambia
- **Formularios de GitHub (H-44)**, en `.github/ISSUE_TEMPLATE/`:
  - **`bug_report.yml`:**
    - aplicación (desplegable obligatorio);
    - versión de la app, versión de macOS y arquitectura (Apple Silicon / Intel);
    - pasos para reproducirlo, comportamiento esperado y comportamiento actual;
    - registros y capturas.
    - Etiquetas `bug` y `triage`.
  - **`feature_request.yml`:**
    - aplicación (desplegable obligatorio);
    - propuesta, problema que resuelve y encaje con macOS.
    - Etiqueta `enhancement`.
  - **`config.yml`:** sin issues en blanco, con enlaces al catálogo, a las guías y a la privacidad.
- **Desplegable de aplicaciones:**
  - el nombre visible de cada `src/apps/<slug>/app.json` (hoy «File Transfer» y «Sitemap Generator»),
    más «Portal web / General»;
  - una comprobación en la CI (`npm run check:issue-forms`) falla si no coincide con las apps registradas;
  - `new-app.sh` añade la app nueva a los dos formularios.
- **Idioma de los formularios:** español e inglés en cada texto, por ejemplo «Aplicación / App». El sitio
  tiene seis idiomas y GitHub solo admite un texto por campo.
- **Enlaces de la web:**
  - los 18 enlaces a `…/issues` (portada de las aplicaciones, privacidad y la publicación de File Transfer
    0.2.0, en los seis idiomas) y el del README pasan a `…/issues/new/choose`;
  - todos los enlaces externos del sitio se abren en otra pestaña con `rel="noopener noreferrer"`
    (`markdown.externalLinks` de VitePress; hoy solo llevan `noreferrer`).
- **Etiqueta `triage`:** hay que crearla en el repositorio. `bug` y `enhancement` ya existen.

## Impacto
- **Specs:** nueva `issue-reporting`; `app-onboarding` (dar de alta una app la añade a los formularios).
- **Código:** `.github/ISSUE_TEMPLATE/`, `src/scripts/check-issue-forms.mjs` con sus tests, `new-app.sh`,
  `config.mts`, `ci.yml`, páginas de los seis idiomas y README.
- **GitHub:** crear la etiqueta `triage`. Requiere confirmación (regla de seguridad §4).
