# Diseño

## Decisiones

- **H-27 (códigos de idioma del sitio):** las carpetas y URL usan códigos de dos letras: `es`, `en`,
  `fr`, `de`, `pt` y `zh`. Así siguen valiendo las reglas actuales (`[a-z]{2}`) de SEO, importación y
  publicador. El idioma real se declara aparte: `lang`/`hreflang` `pt-BR` y `zh-Hans`, y `og:locale`
  `pt_BR` y `zh_CN`. El orden del selector es el del registro: español, inglés y después francés,
  alemán, portugués y chino.
- **H-28 (guías de las apps con código regional):** las apps guardan las guías en
  `docs/<idioma>/` con códigos de macOS (`pt-BR`, `zh-Hans`). El publicador las normaliza al código
  del sitio (`pt-BR` → `pt`, `zh-Hans` → `zh`) al adjuntarlas (`USER_GUIDE.pt.md`,
  `guide-image.zh.<nombre>.png`); las rutas `../images/pt-BR/…` de la guía se resuelven igual. Los
  demás códigos con región se ignoran.
- **H-29 (guía en inglés como respaldo):** si una versión estable no trae la guía de un idioma del
  sitio, ese idioma importa la guía inglesa con un aviso al principio, en el idioma de la página
  («Esta guía todavía no está traducida…»), en lugar de conservar una guía antigua. Las capturas son
  las de la guía inglesa. Si tampoco hay guía inglesa, se conserva la vigente con un aviso, como hasta
  ahora.
- **H-30 (raíz):** la redirección por idioma compara el idioma preferido del navegador con los seis
  (`pt*` → `pt`, `zh*` → `zh`; `zh-Hant`, `zh-TW`, `zh-HK` también van a `zh`, que es lo más cercano
  disponible); sin coincidencia, inglés. Sin JavaScript, la raíz muestra los seis enlaces.
- **H-31 (traducciones):** las páginas propias del hub se traducen en este cambio, con el tono de la
  guía de estilo (segunda persona, frases cortas). La privacidad se traduce fielmente, sin cambiar lo
  que dice. Los nombres visibles de las apps no se traducen.
- **Publicación:** `publisher-v1.2.0` es una etiqueta nueva; el alias `publisher-v1` no se mueve en
  este cambio (requiere sobrescribir una etiqueta y confirmación expresa). File Transfer fija
  `publisher-v1.2.0` en `distribute.yml`. Las guías y capturas de la 0.2.0 en los cuatro idiomas
  nuevos se importan con `Actions → Distribute → Run workflow` (idempotente) sobre `v0.2.0`.
