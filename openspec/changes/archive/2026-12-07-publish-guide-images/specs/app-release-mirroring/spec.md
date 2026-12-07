# Spec Delta

## ADDED Requirements

### Requirement: Capturas de las guías de uso
El sistema DEBE (MUST) publicar en el hub las capturas de las guías (`docs/images/<idioma>/<nombre>.png`) de los idiomas del hub, adjuntas a la release como `guide-image.<idioma>.<nombre>.png`, copiarlas a `src/assets/apps/<slug>/guide/<idioma>/` y mostrarlas en la guía importada. Solo se admiten PNG con nombres en minúsculas, cifras y guiones (H-26).

#### Scenario: Guía con capturas
- **GIVEN** la guía española de una versión enlaza `../images/es/settings.png` y la etiqueta contiene esa imagen
- **WHEN** se publica la versión y el hub aplica el aviso
- **THEN** la release del hub incluye `guide-image.es.settings.png` y la guía del hub la muestra desde `/assets/apps/<slug>/guide/es/settings.png`

#### Scenario: Imagen no admitida
- **GIVEN** la etiqueta contiene `docs/images/es/Mi captura.png`
- **WHEN** se publica la versión
- **THEN** esa imagen no se adjunta y la guía no la muestra
