# Diseño

## H-41: menús con marca para el idioma y la apariencia
- **Un mismo patrón para los dos menús:** botón con icono en la barra (idiomas, o sol / luna / auto) y
  una lista de opciones. La opción en uso lleva a la izquierda una ✓ (SVG en forma de «v», con el color
  de marca). Las demás dejan el mismo hueco, para que el texto quede alineado. La opción en uso no es un
  enlace y lleva `aria-current` (idioma) o `aria-checked` (apariencia, con `role="menuitemradio"`).
- **Idioma:**
  - Cada opción lleva a la misma página en ese idioma, conservando el ancla, como hacía VitePress.
  - El orden es el de `LANGUAGES` en `domain.mts`.
- **Apariencia:**
  - **Opción A, elegida por el usuario:** «Automático» sigue a `prefers-color-scheme`.
  - **Descartado:** calcular el atardecer con la ubicación. La del navegador exige pedir permiso en
    cada visita. La de la IP exige un servicio externo y enviarle la IP. La aproximación por la zona
    horaria falla en una hora o más y no respeta lo que el usuario eligió en su sistema.
  - **Estado:** se guarda con `useStorage` de `@vueuse/core` sobre `vitepress-theme-appearance`. Es la
    misma clave y la misma biblioteca que usa VitePress. Su aviso de cambio dentro de la misma
    ventana hace que el `useDark` de VitePress se actualice y aplique la clase `dark`. El script que
    VitePress pone en `<head>` ya entiende `auto`, `light` y `dark`, así que la página carga sin
    parpadeo.
  - Antes, elegir en el interruptor la misma apariencia que el sistema guardaba `auto`. Ahora cada
    opción se guarda tal cual.
- **Sustitución de componentes:** con `vite.resolve.alias` sobre los archivos de VitePress, el método que
  documenta VitePress para cambiar componentes internos. Si se actualiza VitePress, los tests de
  compilación detectan si cambian esos nombres.
