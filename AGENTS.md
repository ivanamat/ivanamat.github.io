# Guía para agentes de IA (Copilot, Gemini, Claude, Codex y otros)

Este repositorio sigue **OpenSpec**. Las instrucciones completas y obligatorias están en
[`openspec/AGENTS.md`](openspec/AGENTS.md). Léelas antes de proponer o implementar cualquier cambio.

Lo imprescindible:

- **Obligatorio:** habla con el usuario en **español de España**. Los commits van en **inglés**
  con **Conventional Commits**, y las etiquetas y releases siguen **SemVer** (ver
  `openspec/AGENTS.md` §0).

- **Repo público:** aquí nunca entra código fuente de las apps. Solo instaladores, sumas,
  documentación para el usuario final y recursos gráficos.
- **Fuentes de verdad:** `openspec/project.md`, `openspec/config.yaml`, `openspec/specs/` y
  `src/apps/<slug>/app.json`.
- **Estilo visual:** la guía general de AMAT está en el repo privado `ivanamat/brand`
  (`~/Proyectos/brand/guidelines/style-guide.md`); `openspec/site-guide.md` recoge lo propio de este
  sitio. Los recursos de marca son copias de `brand` (`brand.json`, H-54): nunca se editan aquí.
- **Seis idiomas:** cada página existe en `src/docs/{es,en,fr,de,pt,zh}/` con el mismo nombre de archivo (H-27).
- **Antes de implementar:** debe existir un cambio validado en `openspec/changes/<cambio>/`.
- **Acciones en GitHub** (repos, releases, secretos, Pages): solo con confirmación del usuario.
