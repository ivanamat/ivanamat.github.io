# Instrucciones de OpenSpec para agentes de IA

Este proyecto se desarrolla con **OpenSpec**. Estas reglas son obligatorias para cualquier agente
(Claude, Copilot, Gemini, Codex…) y también para las personas.

## 0. Reglas obligatorias de trabajo

Se aplican siempre, a cualquier agente y en cualquier fase.

1. **Idioma con el usuario:** español de España, siempre (mensajes, preguntas, resúmenes y
   descripciones de PR).
2. **Commits:** en inglés y con [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):
   `<tipo>(<ámbito>): <descripción>`, en imperativo y sin punto final. Los cambios incompatibles
   llevan `!` o `BREAKING CHANGE:`. Ver los tipos y ámbitos en `openspec/project.md` §5.
3. **Etiquetas y releases:** [SemVer 2.0.0](https://semver.org/lang/es/), sin reutilizar ni mover
   etiquetas versionadas:
   - apps: `<slug>-vX.Y.Z[-prerelease]`;
   - publicador: `publisher-vX.Y.Z` más el alias de versión mayor `publisher-vX`.
4. **Versión vigente publicada:** cada release estable de una app **debe** acabar publicada en el
   hub, y el sitio debe ofrecer siempre la última. Es una obligación, no una mejora: si una release
   no llega al hub, se publica de inmediato (spec `app-release-mirroring`, H-18 y H-19). El control
   diario `release-drift.yml` falla si una release del hub no está aplicada en el sitio.
5. **Nombres de las apps:** las páginas usan el nombre visible de `app.json` (`name`). El nombre del
   archivo (`bundle`) solo aparece en el Terminal, las rutas y la desinstalación, y los nombres
   antiguos (`legacy_names`) solo en notas históricas con su versión (`npm run check:naming`).

## 1. Estructura y fuentes de verdad

- `openspec/`: todo lo de OpenSpec (specs, cambios, reglas y contexto).
- `src/`: todo el código y el contenido del sitio (proyecto npm, VitePress, datos de apps, recursos
  gráficos y scripts). Los comandos de npm se ejecutan dentro de `src/`.
- `.github/`: workflows y Dependabot. Se quedan en la raíz porque GitHub solo los lee de ahí.

| Qué | Dónde |
|---|---|
| Contexto, principios y convenciones | `openspec/project.md` |
| Esquema y reglas por artefacto | `openspec/config.yaml` |
| Comportamiento vigente, por capacidad | `openspec/specs/<capacidad>/spec.md` |
| Cambios en curso | `openspec/changes/<cambio>/` |
| Cambios terminados | `openspec/changes/archive/AAAA-MM-DD-<cambio>/` |
| Versión publicada de cada app | `src/apps/<slug>/app.json` |
| Estilo visual | General: `ivanamat/brand`, `guidelines/style-guide.md`; propio del sitio: `openspec/site-guide.md` |

## 2. Flujo de trabajo

1. **Proponer:** crea `openspec/changes/<verbo-objeto>/` con `proposal.md`, `design.md`, `tasks.md`
   y las deltas en `specs/`. Valida con `openspec validate <cambio> --strict`.
2. **Aprobar:** no se escribe código hasta que el usuario revise la propuesta.
3. **Aplicar:** implementa las tareas en orden y marca cada una `- [x]` solo después de verificarla.
4. **Archivar:** `openspec archive <cambio> --yes`, después de cumplir la sección 3.

Cada requisito:
- lleva `DEBE (MUST)`;
- se describe en menos de 500 caracteres;
- tiene al menos un `#### Scenario:` con `- **WHEN**` / `- **THEN**` (y `- **GIVEN**` si hace falta).

## 3. Obligatorio antes de archivar

1. **Idiomas:** cada página nueva o modificada existe en todos los idiomas de `src/docs/`, con el mismo
   nombre de archivo.
2. **Validación:** `openspec validate --all --strict` (en la raíz) y `npm run docs:build` (en `src/`) pasan.
3. **README.md:** refleja la estructura y el proceso de alta de apps si han cambiado.

## 4. Reglas de seguridad

- Nunca se copia código fuente de un repo privado. Solo documentación de usuario y recursos gráficos.
- Los workflows no interpolan datos externos (`${{ github.event.* }}`) dentro de `run:`. Los pasan
  por `env:` y los validan.
- Las actions de terceros se fijan por SHA.
- Crear repos, releases, secretos o cambiar la configuración de GitHub requiere confirmación
  explícita del usuario.

## 5. Dar de alta una app nueva

1. `src/scripts/new-app.sh <slug>`. Copia `src/apps/_template/` y las páginas plantilla de cada idioma.
2. Completa `src/apps/<slug>/app.json` y los recursos en `src/assets/apps/<slug>/`.
3. En el repo privado de la app, añade el workflow de distribución (ver la spec
   `app-release-mirroring`) y los secretos de la GitHub App.
