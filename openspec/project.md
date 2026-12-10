# Proyecto: sitio de Iván Amat y hub de apps para macOS (`ivanamat/ivanamat.github.io`)

> Contexto del proyecto para OpenSpec. El comportamiento vigente está en `openspec/specs/`; los
> cambios en curso, en `openspec/changes/`.

## 1. Propósito y alcance

Repositorio **público** del sitio https://ivanamat.github.io/ (inicio, publicaciones y apps), que actúa
también como hub de **distribución** y **documentación** de las apps de macOS de Iván Amat. Hasta el 7
de diciembre de 2026 se llamaba `ivanamat/macos` y el sitio estaba en `/macos/` (H-36, H-37):

- **GitHub Releases** alojan los instaladores (`.dmg`) y sus sumas `SHA256SUMS.txt`.
- **GitHub Pages** publica un sitio estático en seis idiomas con el catálogo de apps y, por cada app, la
  ficha, la instalación (con el enlace a la última versión) y la guía de uso.

**Fuera de alcance:** el código fuente de las apps. Cada app vive en un repo privado
`ivanamat/<slug>` y nunca se copia nada de su código aquí.

Autor: Iván Amat. Licencia: todos los derechos reservados.

## 2. Principios

1. **Nada de código privado.** Al hub solo llegan instaladores, sumas, notas de versión saneadas,
   documentación para el usuario final y recursos gráficos.
2. **Una fuente de verdad por dato.**
   - La versión publicada de cada app está en `src/apps/<slug>/app.json`.
   - La guía de uso vive en el repo de la app (`docs/<idioma>/USER_GUIDE.md`) y se sincroniza en
     cada release.
3. **Bilingüe desde el inicio.** Cada página para el usuario existe en todos los idiomas soportados
   (`es`, `en`), en `src/docs/<idioma>/` con el mismo nombre de archivo. Para añadir un idioma, se crea
   su carpeta y se registra en la configuración del sitio.
4. **Escalable por apps.** Dar de alta una app es copiar `src/apps/_template/` y las páginas plantilla de
   cada idioma; no hay que tocar los workflows.
5. **Mínimo privilegio.** El hub no guarda secretos. Los repos de las apps escriben en él con una
   GitHub App limitada a este repo.
6. **Automatización verificable.** Los workflows validan todo lo que reciben y son idempotentes.

## 3. Stack técnico

| Área | Elección |
|---|---|
| Sitio | VitePress (Node LTS), i18n con carpetas por idioma |
| Despliegue | GitHub Pages con `actions/deploy-pages` (fuente: GitHub Actions) |
| Automatización | GitHub Actions + `gh` CLI + scripts Node (`src/scripts/`) |
| Credencial entre repos | GitHub App «Iván Amat - macOS», instalada solo en `ivanamat/ivanamat.github.io` |
| Especificaciones | OpenSpec (`schema: spec-driven`) |
| Estilo visual | Guía general en `ivanamat/brand` (`guidelines/style-guide.md`), obligatoria para cualquier desarrollo; `openspec/site-guide.md`, lo propio de este sitio |
| SEO | `src/.vitepress/seo.mts` (canonical, hreflang, Open Graph, JSON-LD) y `npm run check:seo` |
| Analítica | Google Tag Manager `GTM-PD2KCFR2` (GA4) con Modo de consentimiento v2 (`src/.vitepress/analytics.mts`) |

## 4. Estructura del repositorio

```
openspec/                  Todo lo de OpenSpec: specs vivas, cambios, reglas y contexto
src/                       Todo el código y el contenido del sitio (proyecto npm)
  package.json, .nvmrc     Dependencias y versión de Node
  .vitepress/              Configuración y tema del sitio
  docs/                    Páginas del sitio, una carpeta por idioma (es/, en/) con los mismos nombres
  apps/<slug>/app.json     Datos neutros de cada app (versión publicada, requisitos, textos cortos por idioma)
  apps/_template/          Plantilla para dar de alta una app
  assets/                  Recursos gráficos del autor (logotipos, iconos, capturas)
  scripts/                 Automatización (Node sin dependencias) y sus tests
.github/                   Workflows y Dependabot: GitHub solo los lee en la raíz (no pueden ir en src/)
README.md, LICENSE, AGENTS.md, CLAUDE.md, .gitignore
```

Los comandos de npm se ejecutan dentro de `src/`; los de OpenSpec, en la raíz.

## 5. Convenciones

- **Idioma:**
  - Comunicación con el usuario: siempre en **español de España** (obligatorio).
  - Español para los artefactos de OpenSpec y los comentarios.
  - Contenido del sitio en todos los idiomas soportados.
- **Commits (obligatorio):** en **inglés** y con [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):
  - formato `<tipo>(<ámbito opcional>): <descripción en imperativo y minúscula>`, sin punto final y
    con 72 caracteres como máximo;
  - tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` y
    `revert`;
  - los cambios incompatibles llevan `!` tras el tipo o el pie `BREAKING CHANGE:`;
  - ámbitos habituales: `site`, `i18n`, `apps`, `assets`, `scripts`, `workflows`, `openspec` o el
    slug de una app;
  - ejemplos: `feat(site): add download redirect page`,
    `chore(release): macos-file-transfer-client 1.2.0`.
  - se comprueban con commitlint en el hook `commit-msg` (`src/.husky/`, se instala con `npm ci` en
    `src/`) y en el job «Conventional Commits» del CI (H-52).
- **Versionado de etiquetas y releases (obligatorio):** [SemVer 2.0.0](https://semver.org/lang/es/).
  Nunca se reutiliza ni se mueve una etiqueta versionada.
  - Releases de apps: `<slug>-vX.Y.Z` (y prereleases `-alpha.N`, `-beta.N`, `-rc.N`). La versión es la
    de la app, sin cambios.
  - Publicador reutilizable: etiquetas inmutables `publisher-vX.Y.Z` y el alias de versión mayor
    `publisher-vX`, que se mueve a la última `publisher-vX.y.z` (como `actions/checkout@v5`). MAJOR si
    cambian sus entradas o el contrato del aviso de forma incompatible, MINOR si se añaden funciones
    compatibles y PATCH si solo hay correcciones.
  - GitHub lo hace cumplir con rulesets (H-52): «Tags: SemVer only» solo deja crear etiquetas
    `macos-*-vX.Y.Z…`, `publisher-vX.Y.Z` y los alias `publisher-vN`; «Tags: immutable» impide mover
    o borrar cualquier etiqueta salvo los alias; «main: no force push or deletion» protege `main`.
- **Versión vigente (obligatorio):** cada release estable de una app se publica en el hub en la
  misma ejecución que la crea (job `publish` del `release.yml` de su repo). El sitio ofrece siempre
  la última versión estable; `release-drift.yml` lo comprueba a diario.
- **Nombres de las apps:** `app.json` registra el nombre visible (`name`, p. ej. «File Transfer»),
  el archivo (`bundle`, p. ej. `AMATFileTransfer.app`) y los nombres anteriores (`legacy_names`).
  Ver la spec `app-naming`.
- **Slug de app:** el nombre del repo privado (`macos-file-transfer-client`). Es también el nombre de
  la carpeta en `src/apps/` y en `src/docs/<idioma>/apps/`.
- **Etiquetas de release del hub:** `<slug>-vX.Y.Z` (SemVer, con prerelease opcional, por ejemplo
  `-beta.1`). Las releases se publican con `--latest=false`: la «Latest» de GitHub no se usa porque hay
  varias apps.
- **Assets de una release del hub:** el `.dmg`, `SHA256SUMS.txt` y las guías de uso de esa versión
  (`USER_GUIDE.<idioma>.md`). Nunca el `.zip` ni nada más.
- **Evento entre repos:** `repository_dispatch` con `event_type: app-released`. El contrato del
  payload está en la spec `app-release-mirroring`.
- **Decisiones:** `H-NN` en el `design.md` de cada cambio.

## 6. Restricciones externas

- Un push hecho con `GITHUB_TOKEN` no dispara otros workflows. Por eso el despliegue se encadena
  explícitamente después del commit automático.
- Una Release creada con `GITHUB_TOKEN` tampoco dispara `release: published` en su propio repo (esto
  afecta a los repos de las apps).
- Sin Developer ID ni notarización, Gatekeeper bloquea la primera apertura. Las páginas de
  instalación lo explican.
