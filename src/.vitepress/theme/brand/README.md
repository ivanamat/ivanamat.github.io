# Tema de VitePress

Tema de la marca para el tema por defecto de VitePress 1.6.x, solo con CSS (B-42). Se compila a
`dist/components/vitepress/amat-vitepress.css`. `coverage.json` lista cada componente del tema por
defecto con el parcial que lo viste y su ancla en el catálogo.

Este archivo viaja en el paquete `components-vitepress` de cada versión.

## Uso

1. Declara los paquetes en `brand.json` y sincronízalos con `brand-sync sync`:

   ```json
   {"version": "X.Y.Z", "packages": {
     "components-vitepress": ".vitepress/theme/brand/",
     "fonts": ".vitepress/theme/brand/fonts/"
   }}
   ```

2. En `.vitepress/theme/index.ts`, el tema por defecto sin sus fuentes, las fuentes de la marca
   (`@font-face` de Archivo y JetBrains Mono que apunten a `brand/fonts/`) y la hoja del tema:

   ```ts
   import DefaultTheme from 'vitepress/theme-without-fonts'
   import './fonts.css'
   import './brand/amat-vitepress.css'
   import './brand/amat-spotlight.js'

   export default DefaultTheme
   ```

3. La línea Tech es la de por defecto. Para la Audiovisual, `data-amat-line="visual"` en `<html>`
   (con `head` en la configuración o un script del tema) o en un antepasado de la zona.

Las tarjetas (`.amat-card` y las de la portada) son de cristal translúcido (B-56). Con `:hover`,
tarjetas y botones muestran un canto blanco iluminado y un foco blanco suave que sigue al cursor; las
tarjetas suben 2 px con un halo y, en claro, se oscurecen un poco. `amat-spotlight.js` pasa la
posición del cursor (`--amat-spot-x`, `--amat-spot-y`); sin él, el foco queda arriba a la izquierda.
Las insignias son planas (B-57) y el nombre de la portada va en rojo sangre en los dos modos (B-58).
Bootstrap y SwiftUI mantienen el glossy suave, con la intensidad de `--amat-card-gloss`.

La hoja ya incluye los tokens y los modos claro y oscuro (`html.dark`), que siguen al interruptor de
VitePress. Solo cubre los componentes del tema por defecto de la versión indicada arriba: con otra
versión menor de VitePress, comprueba antes el catálogo.

## Clases para los componentes propios

Para los componentes Vue de un sitio (catálogo de aplicaciones, lista de publicaciones, caja de
descarga…), el tema ofrece clases con el acabado de la marca (B-49). Solo dan el acabado (fondo,
borde, sombra, color del texto, radio y respuesta al puntero): el tamaño, el relleno y la
disposición los pone el sitio. Siguen los modos, las dos líneas, el foco visible y las preferencias
de accesibilidad, y dentro del contenido (`.vp-doc`) no llevan subrayado ni el icono de enlace
externo.

| Clase | Acabado | Elementos |
|---|---|---|
| `.amat-card` | Tarjeta con el glossy suave, con la intensidad de `--amat-card-gloss`; en `<a>`, borde del acento al pasar el puntero | `<div>`, `<a>` |
| `.amat-card-featured` | Tarjeta destacada con el glossy de la línea, suavizado con `--amat-card-gloss` | `<div>`, `<a>` |
| `.amat-button` | Botón glossy de la línea, en cápsula | `<a>`, `<button>` |
| `.amat-button-secondary` | Botón secundario: grafito en Tech y plata en Audiovisual | `<a>`, `<button>` |
| `.amat-badge` | Insignia con el glossy de la línea | `<span>`, `<a>` |
| `.amat-badge-neutral` | Insignia con el glossy del secundario | `<span>`, `<a>` |

```vue
<a class="amat-card app-card" :href="app.link">
  <h3>{{ app.name }}</h3>
  <span class="amat-badge-neutral app-badge">macOS 15</span>
</a>
<a class="amat-button download" :href="dmg">Descargar</a>
```

Ejemplos de todas en la página [`clases.md`](../catalog/vitepress/clases.md) del catálogo.

