# Comprobar Conventional Commits y etiquetas SemVer

## Por qué
El usuario pidió el 9 de diciembre de 2026 que todos los commits sean Conventional Commits y todas las
versiones SemVer, comprobado de forma automática. Hasta ahora era solo una convención escrita: una
auditoría encontró un commit del hub con una línea de cuerpo de más de 100 caracteres.

## Qué cambia
- **commitlint** (`@commitlint/config-conventional`, cabecera de 72 caracteres como máximo) en el hook
  `commit-msg` (`src/.husky/`) y en un job nuevo del CI.
- **Rulesets de GitHub** (el repo es público, así que GitHub Free los permite):
  - «Tags: SemVer only»: solo se crean etiquetas con el formato de versión de las apps y del
    publicador;
  - «Tags: immutable»: no se mueven ni se borran, salvo los alias `publisher-vN`;
  - «main: no force push or deletion».

## Fuera de alcance
GitHub solo comprueba el texto de los commits con rulesets en GitHub Enterprise: aquí lo hacen el
hook y el CI. Los commits ya publicados no se reescriben (cambiarían las etiquetas publicadas).

## Impacto
- **Spec nueva:** `repository-conventions`.
- **Archivos:** `src/package.json`, `src/commitlint.config.mjs`, `src/.husky/commit-msg`,
  `.github/workflows/ci.yml`, `openspec/project.md`.
- **Idiomas:** ninguno (no cambia el sitio).
