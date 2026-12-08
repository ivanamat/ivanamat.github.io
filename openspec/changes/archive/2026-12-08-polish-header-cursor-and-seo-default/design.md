# Diseño

## H-42: cabecera y cursor iguales en todo el sitio
- **Línea de la cabecera:** VitePress la pinta siempre en las páginas con barra lateral o sin `layout: home`,
  y en las portadas solo al hacer scroll. `custom.css` la oculta mientras `.VPNavBar` tiene la clase `top`
  (scroll 0), salvo con el menú del móvil abierto. Para la barra «En esta página» se usa
  `.VPNav:has(.VPNavBar.top) ~ .VPLocalNav`. La línea de `.VPNavBarTitle` encima de la barra lateral no se toca.
- **Cursor:** `html { cursor: default }`. Como `cursor` se hereda, el texto muestra la flecha. Los enlaces
  (`auto` sobre un enlace) y los botones de VitePress (`pointer`) muestran la mano. `input`, `textarea` y
  `[contenteditable]` recuperan `cursor: text`.
- **`x-default`:** `seo.mts` usa el inglés como idioma por defecto para los buscadores, y `domain.mts` el
  español para la redirección de la raíz. Son dos decisiones distintas, y por eso hay dos constantes.
