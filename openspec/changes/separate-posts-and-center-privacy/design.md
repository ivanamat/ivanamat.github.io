# Diseño

## H-50: separadores y privacidad centrada
- **Separador:** `border-top: 1px solid var(--vp-c-divider)` en cada elemento de nivel 1 que sigue a una
  publicación, con 6 px de aire arriba y abajo. Se distingue la barra de publicaciones por el enlace
  (`a[href*="/posts/"]`) con `:has()`, sin tocar la configuración de VitePress ni el catálogo de apps.
- **Privacidad:** las reglas de H-48 se limitan a las páginas sin barra lateral **y sin índice** (el
  listado). Las que tienen índice y no tienen barra (privacidad) usan desde 1280 px la caja de la
  cabecera con el texto de 800 px y el índice juntos y centrados.
