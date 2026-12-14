# catalog-site Specification

## Purpose

Sitio público del hub, en GitHub Pages: presenta el propósito del repositorio, el catálogo de apps de
macOS y, por cada app, su ficha, la instalación con la descarga de la última versión, la guía de uso
y una URL de descarga estable.

## Requirements

### Requirement: Portada con propósito y catálogo
El sitio DEBE (MUST) tener una portada por idioma que explique para qué sirve el hub (descargar y
aprender a usar las apps de macOS del autor) y muestre el catálogo de todas las apps registradas en
`src/apps/*/app.json` (excepto `_template`), con nombre, icono, descripción corta, versión vigente y
accesos a la instalación y a la guía.

#### Scenario: Catálogo generado desde los datos
- **GIVEN** dos carpetas de app con su `app.json` válido
- **WHEN** se compila el sitio
- **THEN** la portada de cada idioma muestra dos tarjetas, cada una con su nombre, icono, descripción en ese idioma, versión y enlaces a «Instalar» y «Guía de uso»

#### Scenario: App sin versión publicada
- **GIVEN** una app cuyo `app.json` no tiene versión publicada
- **WHEN** se compila el sitio
- **THEN** su tarjeta aparece marcada como «Próximamente» / «Coming soon» y sin enlace de descarga

### Requirement: Páginas por app
El sitio DEBE (MUST) publicar, por cada app y en cada idioma, cuatro páginas bajo
`src/docs/<idioma>/apps/<slug>/`: `index.md` (ficha), `install.md` (instalación), `user_guide.md` (guía de
uso) y `download.md` (descarga estable). Todas las páginas de la app aparecen agrupadas en la
navegación lateral.

#### Scenario: Navegación de una app
- **WHEN** un usuario abre la ficha de una app
- **THEN** la barra lateral muestra la ficha, la instalación y la guía de uso de esa app en el idioma actual

### Requirement: Instalación con la última versión
La página `install.md` DEBE (MUST) mostrar los requisitos del sistema, el botón de descarga del
`.dmg` de la última versión estable (con número de versión, fecha y SHA-256), los pasos de
instalación, cómo abrir la app si Gatekeeper la bloquea, cómo verificar la suma y un enlace al
historial de versiones de esa app.

#### Scenario: Descarga de la última versión
- **GIVEN** `app.json` indica la versión estable 1.2.0 con el asset `App-1.2.0.dmg`
- **WHEN** el usuario pulsa el botón de descarga
- **THEN** descarga `https://github.com/ivanamat/macos/releases/download/<slug>-v1.2.0/App-1.2.0.dmg`

#### Scenario: Legible en GitHub
- **WHEN** alguien lee `install.md` directamente en github.com, sin el sitio
- **THEN** el bloque delimitado por `<!-- download:start -->` y `<!-- download:end -->` contiene en Markdown la versión, el enlace directo al `.dmg` y la suma SHA-256 vigentes

#### Scenario: Versión de prueba
- **GIVEN** existe una prerelease más reciente que la versión estable
- **WHEN** se muestra la instalación
- **THEN** la versión estable sigue siendo la descarga principal y la prerelease aparece aparte, marcada como versión de prueba

### Requirement: URL de descarga estable
El sitio DEBE (MUST) ofrecer en cada idioma la URL `/<idioma>/apps/<slug>/download`, que redirige al
`.dmg` de la última versión estable. Así se puede enlazar desde fuera sin actualizar el enlace en
cada versión.

#### Scenario: Redirección a la versión vigente
- **GIVEN** la versión estable vigente es 1.2.0
- **WHEN** se abre `https://ivanamat.github.io/macos/es/apps/<slug>/download`
- **THEN** el navegador empieza a descargar el `.dmg` de la 1.2.0 y la página muestra un enlace manual por si la redirección no funciona

### Requirement: Recursos gráficos del autor
El sitio DEBE (MUST) usar como logotipo, favicon, iconos de app y capturas exclusivamente los
recursos de `src/assets/` (`src/assets/brand/` y `src/assets/apps/<slug>/`, con los nombres de
`src/assets/README.md`). Si falta un recurso de app, usa un sustituto neutro sin inventar logotipos.

#### Scenario: Logotipo de marca
- **GIVEN** `brand.json` declara los logotipos de `src/assets/brand/png/`
- **WHEN** se compila el sitio
- **THEN** la cabecera de todas las páginas muestra ese logotipo, y el favicon y la imagen social son los de `src/assets/brand/favicon/` y `src/assets/brand/social/`

#### Scenario: Icono de app ausente
- **GIVEN** una app sin `src/assets/apps/<slug>/icon/icon-1024.png`
- **WHEN** se compila el sitio
- **THEN** su tarjeta muestra un marcador neutro con la inicial del nombre y la compilación no falla

### Requirement: Despliegue en GitHub Pages
El sitio DEBE (MUST) desplegarse en GitHub Pages (`https://ivanamat.github.io/macos/`) con GitHub
Actions, cada vez que cambie el contenido en `main`, tras cada actualización automática de una
release y a petición manual. Una compilación con enlaces internos rotos falla y no despliega.

#### Scenario: Cambio de contenido
- **WHEN** se hace push a `main` con cambios en `src/docs/`, `src/apps/`, `src/assets/` o `src/.vitepress/`
- **THEN** el workflow compila y publica el sitio, y la nueva versión es visible en la URL pública

#### Scenario: Enlace roto
- **GIVEN** una página enlaza a otra página que no existe
- **WHEN** se compila el sitio
- **THEN** la compilación falla y no se despliega nada

### Requirement: Licencia y autoría
El sitio y el repositorio DEBEN (MUST) indicar que todo el contenido es propiedad de Iván Amat, con
todos los derechos reservados: archivo `LICENSE` en la raíz y aviso en el pie de todas las páginas.

#### Scenario: Pie de página
- **WHEN** se abre cualquier página del sitio
- **THEN** el pie muestra «© <año> Iván Amat. Todos los derechos reservados.» o su traducción

### Requirement: Portada adaptable en móvil
El hero de la portada DEBE (MUST) mostrarse sin solapamientos entre el icono, el título, el texto
y los botones en cualquier ancho desde 320 px, en modo claro y oscuro.

#### Scenario: iPhone
- **WHEN** se abre la portada con un viewport de 390 × 844 px
- **THEN** el borde inferior del icono queda por encima del borde superior del título

### Requirement: Guía de estilo de referencia
El aspecto del sitio DEBE (MUST) seguir la guía general de AMAT del repo `ivanamat/brand`
(`guidelines/style-guide.md`: colores y tokens, tipografía, componentes, capturas e iconos, tono). Lo
propio del sitio (implementación en VitePress, anchos de página, base técnica y normas del dominio)
DEBE (MUST) estar documentado en `openspec/site-guide.md`.

Todo cambio visual actualiza la guía que corresponda: la general en `brand` o la del sitio aquí.

#### Scenario: Nuevo componente
- **WHEN** un cambio añade un componente visual al tema
- **THEN** el mismo cambio lo documenta en `openspec/site-guide.md` o, si es de uso general, en la guía de `brand`

### Requirement: Sitemap Generator en el catálogo
El catálogo DEBE (MUST) incluir Sitemap Generator (`macos-sitemap-generator`) con su `app.json`, sus páginas de presentación, instalación, descarga y guía en los seis idiomas (H-27), sus iconos claros y oscuros y una captura, usando el nombre visible «Sitemap Generator» y el archivo `AMATSitemapGenerator.app` (H-25).

#### Scenario: Antes de la primera versión
- **GIVEN** que no existe ninguna etiqueta `macos-sitemap-generator-v*`
- **WHEN** se compila el sitio
- **THEN** la app aparece en el catálogo como «Próximamente» y su instalación dice que todavía no hay versiones

#### Scenario: Primera versión publicada
- **WHEN** el repo de la app publica la 0.1.0
- **THEN** existe la release `macos-sitemap-generator-v0.1.0` en el hub y la página de instalación ofrece `AMAT-Sitemap-Generator-0.1.0.dmg` con su SHA-256

### Requirement: Catálogo en la barra lateral
La barra lateral de las páginas de apps DEBE (MUST) mostrar «Apps» como primer elemento, encima de las apps. Enlaza al catálogo del idioma actual (`/<idioma>/apps/`). El menú principal no incluye este enlace.

#### Scenario: Volver al catálogo desde una guía
- **GIVEN** la guía de uso de una app en `/macos/es/`
- **WHEN** el visitante pulsa «Apps» en la parte superior de la barra lateral
- **THEN** llega a `/macos/es/apps/`, el catálogo con todas las apps

### Requirement: Acceso al catálogo desde la portada de las aplicaciones
El botón principal de la portada de las aplicaciones (`/<idioma>/apps/`) DEBE (MUST) decir «Ver todas las aplicaciones», en el idioma de la página, y llevar al catálogo (`/<idioma>/apps/all`).

#### Scenario: Ver todas desde la portada
- **WHEN** el visitante está en `/es/apps/` y pulsa «Ver todas las aplicaciones»
- **THEN** llega a `/es/apps/all`

### Requirement: Recursos de marca desde ivanamat/brand
Los logotipos, favicons, la imagen social, los iconos web de las apps, las fuentes y el tema de la marca DEBEN (MUST) ser copias sin editar de una versión de `ivanamat/brand`, declaradas por paquetes en `brand.json` (`brand-sync` v2, solo con los archivos que usa el sitio) y comprobadas en el CI con `.brand/brand-sync check` (H-54, H-55). Los colores y el acabado de los componentes del sitio DEBEN (MUST) salir del tema de la marca y de sus clases `.amat-*`, sin recetas propias (H-56).

#### Scenario: Logotipo editado en el hub
- **WHEN** se modifica `src/assets/brand/logo/png/amat-tech-square-128.png` sin pasar por `brand`
- **THEN** el CI falla y nombra el archivo

#### Scenario: Tarjeta del catálogo
- **WHEN** se muestra una aplicación en el catálogo
- **THEN** su tarjeta lleva la clase `amat-card` del tema de la marca y su componente no define colores propios

### Requirement: Acabado de cristal de la marca
El sitio MUST usar el acabado de cristal del tema de la marca en tarjetas y botones, con el foco que
sigue al cursor (`amat-spotlight.js`), sin reglas propias que cambien el borde, el fondo o la sombra
de las tarjetas con `:hover`.

#### Scenario: Cursor sobre una publicación
- **WHEN** el visitante pasa el cursor por una tarjeta de `/es/posts/`
- **THEN** la tarjeta muestra el canto blanco y el foco de la marca, sin borde rojo
