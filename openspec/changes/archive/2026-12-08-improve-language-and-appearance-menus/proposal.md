# Menús de idioma y apariencia con marca, y acceso al catálogo

## Por qué
El usuario pide (8 de diciembre de 2026):
- **Menú de idioma:** que muestre con una ✓ el idioma en uso. Hoy el idioma actual aparece como un
  título aparte y la lista solo tiene los otros cinco.
- **Portada de las aplicaciones:** que el botón principal lleve al catálogo completo. Hoy dice «Ver las
  aplicaciones» y solo baja al listado de la misma página.
- **Modo automático:** el interruptor de VitePress solo tiene claro y oscuro. Cuando un visitante lo
  pulsa, ya no puede volver a seguir el sistema.

## Qué cambia
- **Menú de idioma (H-41):** los seis idiomas, siempre en el mismo orden, con una ✓ a la izquierda del
  actual. Se aplica en la barra, en el menú «…» de pantallas medianas y en el menú del móvil.
- **Menú de apariencia (H-41):** sustituye al interruptor. Tiene tres opciones, «Automático», «Claro» y
  «Oscuro», con una ✓ en la elegida. El icono de la barra indica la opción.
  - «Automático» sigue la apariencia del sistema y cambia en el momento si el sistema cambia. En
    macOS e iOS, si el sistema está en automático, cambia al atardecer.
  - Es el valor por defecto.
  - Se guarda con la clave de siempre (`vitepress-theme-appearance`: `auto`, `light` o `dark`), así
    que se conservan las elecciones ya hechas y se comparten en todo el dominio.
- **Botón de la portada de las aplicaciones:** dice «Ver todas las aplicaciones», en cada idioma, y lleva
  a `/<idioma>/apps/all`.

- **Fecha «Actualizado»:** se muestra en el idioma de la página (`forceLocale`), no en el del navegador.
- **Título de Inicio:** «Iván Amat · GitHub» en los seis idiomas y en `/`.

## Impacto
- **Specs:** `site-localization` (selector de idioma), `domain-integration` (apariencia) y
  `catalog-site` (botón de la portada).
- **Código:**
  - componentes propios que sustituyen a los de VitePress (`VPNavBarTranslations`,
    `VPNavScreenTranslations`, `VPNavBarAppearance`, `VPNavScreenAppearance` y `VPNavBarExtra`) mediante
    alias de Vite;
  - textos nuevos en `strings.ts`;
  - `@vueuse/core` como dependencia directa, con la misma versión que ya trae VitePress.
- **Documentación:** guía de estilo §4 (componentes de referencia) y README.
