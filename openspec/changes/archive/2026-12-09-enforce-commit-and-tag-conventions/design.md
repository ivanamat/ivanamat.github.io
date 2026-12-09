# Diseño

## H-52: Conventional Commits y etiquetas SemVer comprobados
- **Commits:** commitlint con `@commitlint/config-conventional`, el tipo `security` añadido y la
  cabecera limitada a 72 caracteres, como dice `openspec/project.md` §5. Se instala en `src/` (el
  proyecto npm del hub) y Husky configura el hook del repo entero con `cd .. && husky src/.husky`.
  El CI comprueba todos los commits del push o de la PR.
- **Etiquetas:** los rulesets usan patrones fnmatch, que no expresan SemVer exactamente
  (`v[0-9]*.[0-9]*.[0-9]*` también admitiría `v1.2.3x`). Bloquean cualquier otro formato; la
  validación exacta la siguen haciendo los workflows y scripts de publicación.
- **Alias del publicador:** `publisher-vN` se mueve a la última `publisher-vN.y.z` (spec
  `app-release-mirroring`), así que se excluye de «Tags: immutable».
- **Sin excepciones:** los rulesets no tienen *bypass*: también se aplican al bot del hub, que solo
  crea etiquetas válidas y nunca mueve ni borra ninguna.
- **Comprobado:** con una etiqueta temporal en `ivanamat/ivanamat` (mismos rulesets) se verificó que
  se rechazan `not-semver` y `v1.0`, se acepta `v0.0.1` y no se puede mover una etiqueta.
