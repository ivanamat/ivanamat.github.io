# Diseño

- **H-26 (capturas de las guías):**
  - Origen: `docs/images/<idioma>/<nombre>.png` en la etiqueta de la app, la misma carpeta `docs` que
    ya se lee para las guías.
  - Filtro del publicador: idioma de dos letras con guía publicada, nombre `^[a-z0-9][a-z0-9-]*\.png$`,
    archivo normal (no enlace) y firma PNG. Lo demás se descarta.
  - Transporte: adjuntos planos de la release del hub, `guide-image.<idioma>.<nombre>.png`, porque las
    releases no tienen carpetas.
  - Destino: `src/assets/apps/<slug>/guide/<idioma>/<nombre>.png`, junto a las demás imágenes de la
    app, servido en `/assets/…` como la captura de la ventana principal.
  - En la página: `<img class="screenshot">`, el mismo estilo que esa captura. Una imagen relativa
    sin copia en el hub se quita, como antes.
  - Versión del publicador: MINOR (`publisher-v1.1.0`), porque solo añade adjuntos; el alias
    `publisher-v1` pasa a apuntar a ella, como establece `openspec/project.md`.
