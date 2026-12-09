# repository-conventions Specification

## Purpose

Garantizar que todo commit del hub cumple Conventional Commits y que toda etiqueta es SemVer e inmutable, comprobándolo con commitlint (hook y CI) y con rulesets de GitHub (H-52).

## Requirements

### Requirement: Conventional Commits comprobados
Todo commit DEBE (MUST) cumplir Conventional Commits 1.0.0 según `@commitlint/config-conventional`, con la cabecera de 72 caracteres como máximo. El hook `commit-msg` y el CI DEBEN (MUST) rechazar los que no cumplan.

#### Scenario: Mensaje sin tipo
- **WHEN** se intenta hacer commit con el mensaje «Update files»
- **THEN** el hook lo rechaza y, si llega a GitHub, el job «Conventional Commits» falla

#### Scenario: Mensaje válido
- **WHEN** el mensaje es «docs(posts): add the file transfer 0.3.0 post»
- **THEN** el hook y el CI lo aceptan

### Requirement: Etiquetas SemVer inmutables
GitHub DEBE (MUST) rechazar la creación de etiquetas que no tengan la forma `macos-*-vX.Y.Z[-pre]`, `publisher-vX.Y.Z` o `publisher-vN`, y DEBE (MUST) impedir que se muevan o borren, salvo los alias `publisher-vN`.

#### Scenario: Etiqueta no válida
- **WHEN** alguien intenta crear la etiqueta `test-tag`
- **THEN** GitHub la rechaza por el ruleset «Tags: SemVer only»

#### Scenario: Mover una versión publicada
- **WHEN** alguien intenta mover `macos-file-transfer-client-v0.2.1` a otro commit
- **THEN** GitHub lo rechaza por el ruleset «Tags: immutable»

#### Scenario: Alias del publicador
- **WHEN** se publica `publisher-v2.1.0`
- **THEN** el alias `publisher-v2` se puede mover a ella

### Requirement: Rama principal protegida
La rama `main` NO DEBE (MUST NOT) aceptar push forzado ni borrado.

#### Scenario: Push forzado
- **WHEN** alguien hace `git push --force` a `main`
- **THEN** GitHub lo rechaza
