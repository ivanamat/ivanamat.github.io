# Tasks

## 1. Implementación

- [x] 1.1 `import-guide.mjs`: resolver las capturas de la guía a su copia del hub (H-26). Verificar con test.
- [x] 1.2 `update-app-release.mjs`: copiar `guide-image.<idioma>.<nombre>.png` a `assets/apps/<slug>/guide/<idioma>/`. Verificar con test.
- [x] 1.3 `publish-app.yml`: adjuntar las capturas filtradas; `app-released.yml`: descargarlas y añadirlas al commit.

## 2. Publicación

- [x] 2.1 Etiquetas `publisher-v1.1.0` y alias `publisher-v1`.
- [x] 2.2 Verificar con la release 0.2.0 de File Transfer que las capturas se ven en las guías es/en del hub.

> 2.1: `publisher-v1.1.0` publicada (y después `publisher-v1.2.0`). El alias `publisher-v1` no se ha
> movido (mover etiquetas requiere confirmación expresa); las apps fijan la versión exacta en `uses` y
> `publisher-ref`, y el README lo indica. 2.2: verificado el 7 de diciembre de 2026 en las guías es/en
> de File Transfer 0.2.0 (capturas con respuesta 200).
