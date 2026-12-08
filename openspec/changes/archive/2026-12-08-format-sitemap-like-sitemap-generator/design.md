# Diseño

## H-43: formato de Sitemap Generator sobre el sitemap de VitePress
- **Por qué no un archivo fijo generado con la app:** habría que regenerarlo a mano en cada publicación,
  aplicación o versión. El usuario prefiere que se genere solo.
- **Paso posterior a la compilación:** VitePress (paquete `sitemap`) escribe el XML en una sola línea y con
  espacios de nombres que no usa (`news`, `video`). El paso posterior lo lee, toma las imágenes del HTML
  compilado de cada página y lo vuelve a escribir.
- **Prioridad:** 1.0 − 0.2 por nivel, con un mínimo de 0.1, como la app. El nivel se calcula por la ruta
  (`/` 0, `/es/` 1, `/es/apps/` 2…). La app usa los clics desde la portada, y como el menú y la barra
  lateral enlazan casi todo, casi todo le sale con 0.8. Google no usa `priority`.
- **Comparación:** rastreando https://ivanamat.github.io/ con el núcleo de la app salen las mismas 73 URL,
  alternativas e imágenes. Solo cambia `priority`.
