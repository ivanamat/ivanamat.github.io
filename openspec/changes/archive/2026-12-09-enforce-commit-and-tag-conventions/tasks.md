# Tareas
- [x] 1.1 commitlint y Husky en `src/` con el hook `commit-msg` y la configuración de H-52.
- [x] 1.2 Job «Conventional Commits» en `ci.yml`.
- [x] 1.3 Rulesets «Tags: SemVer only», «Tags: immutable» y «main: no force push or deletion» activos en GitHub.
- [x] 1.4 `openspec/project.md` §5 actualizado.
- [x] 1.5 Verificación (el hook rechaza «Update files» y acepta un mensaje válido; CI en verde): el hook rechaza un mensaje inválido, el CI pasa, `npm test`, `docs:build` y `openspec validate --all --strict`.
