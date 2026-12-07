## MODIFIED Requirements

### Requirement: Portada con propósito y catálogo
El sitio DEBE (MUST) tener en `/<idioma>/apps/`, destino de «Aplicaciones para macOS» en el menú principal, la portada de las apps por idioma que explique para qué sirve (descargar y aprender a usar las apps de macOS del autor) y muestre el catálogo de todas las apps registradas en `src/apps/*/app.json` (excepto `_template`), con nombre, icono, descripción corta, versión vigente y accesos a la instalación y a la guía.

#### Scenario: Catálogo generado desde los datos
- **GIVEN** dos carpetas de app con su `app.json` válido
- **WHEN** se compila el sitio
- **THEN** `/<idioma>/apps/` muestra en cada idioma dos tarjetas, cada una con su nombre, icono, descripción en ese idioma, versión y enlaces a «Instalar» y «Guía de uso»

#### Scenario: App sin versión publicada
- **GIVEN** una app cuyo `app.json` no tiene versión publicada
- **WHEN** se compila el sitio
- **THEN** su tarjeta aparece marcada como «Próximamente» / «Coming soon» y sin enlace de descarga

### Requirement: Instalación con la última versión
La página `install.md` DEBE (MUST) mostrar los requisitos del sistema, el botón de descarga del `.dmg` de la última versión estable (con número de versión, fecha y SHA-256), los pasos de instalación, cómo abrir la app si Gatekeeper la bloquea, cómo verificar la suma y un enlace al historial de versiones de esa app.

#### Scenario: Descarga de la última versión
- **GIVEN** `app.json` indica la versión estable 1.2.0 con el asset `App-1.2.0.dmg`
- **WHEN** el usuario pulsa el botón de descarga
- **THEN** descarga `https://github.com/ivanamat/ivanamat.github.io/releases/download/<slug>-v1.2.0/App-1.2.0.dmg`

#### Scenario: Legible en GitHub
- **WHEN** alguien lee `install.md` directamente en github.com, sin el sitio
- **THEN** el bloque delimitado por `<!-- download:start -->` y `<!-- download:end -->` contiene en Markdown la versión, el enlace directo al `.dmg` y la suma SHA-256 vigentes

#### Scenario: Versión de prueba
- **GIVEN** existe una prerelease más reciente que la versión estable
- **WHEN** se muestra la instalación
- **THEN** la versión estable sigue siendo la descarga principal y la prerelease aparece aparte, marcada como versión de prueba

### Requirement: URL de descarga estable
El sitio DEBE (MUST) ofrecer en cada idioma la URL `/<idioma>/apps/<slug>/download`, que redirige al `.dmg` de la última versión estable. Así se puede enlazar desde fuera sin actualizar el enlace en cada versión.

#### Scenario: Redirección a la versión vigente
- **GIVEN** la versión estable vigente es 1.2.0
- **WHEN** se abre `https://ivanamat.github.io/es/apps/<slug>/download`
- **THEN** el navegador empieza a descargar el `.dmg` de la 1.2.0 y la página muestra un enlace manual por si la redirección no funciona

### Requirement: Despliegue en GitHub Pages
El sitio DEBE (MUST) desplegarse en GitHub Pages en la raíz del dominio (`https://ivanamat.github.io/`), desde el repo `ivanamat/ivanamat.github.io`, con GitHub Actions, cada vez que cambie el contenido en `main`, tras cada actualización automática de una release y a petición manual. Una compilación con enlaces internos rotos falla y no despliega.

#### Scenario: Cambio de contenido
- **WHEN** se hace push a `main` con cambios en `src/docs/`, `src/apps/`, `src/assets/` o `src/.vitepress/`
- **THEN** el workflow compila y publica el sitio, y la nueva versión es visible en `https://ivanamat.github.io/`

#### Scenario: Enlace roto
- **GIVEN** una página enlaza a otra página que no existe
- **WHEN** se compila el sitio
- **THEN** la compilación falla y no se despliega nada

### Requirement: Catálogo en la barra lateral
La barra lateral de las páginas de apps DEBE (MUST) mostrar «Todas las aplicaciones» (traducido en cada idioma; «All apps» en inglés) como primer elemento, encima de las apps. Enlaza al catálogo del idioma actual, `/<idioma>/apps/all`, una página con la barra lateral, el título del mismo nombre, una frase y las tarjetas de las apps. El menú principal no incluye este enlace.

#### Scenario: Volver al catálogo desde una guía
- **GIVEN** la guía de uso de una app en `/es/apps/`
- **WHEN** el visitante pulsa «Todas las aplicaciones» en la parte superior de la barra lateral
- **THEN** llega a `/es/apps/all`, el catálogo con todas las apps, sin perder la barra lateral

## ADDED Requirements

### Requirement: Redirecciones permanentes desde /macos/
Cada URL publicada antes en `https://ivanamat.github.io/macos/` DEBE (MUST) seguir respondiendo con una página que redirige al instante a su URL nueva, conservando la consulta y el ancla, con `canonical` a la URL nueva, fuera del sitemap y con un enlace visible. Las imágenes de `/macos/assets/` siguen disponibles en su ruta antigua. Estas rutas no se retiran nunca.

#### Scenario: Copia instalada de File Transfer
- **GIVEN** File Transfer 0.2.0, que abre `https://ivanamat.github.io/macos`
- **WHEN** el usuario abre la ayuda desde la app
- **THEN** llega a la raíz del sitio, que le lleva a su idioma

#### Scenario: Guía enlazada desde fuera
- **WHEN** alguien abre `https://ivanamat.github.io/macos/fr/apps/macos-file-transfer-client/user_guide#s3`
- **THEN** llega a `https://ivanamat.github.io/fr/apps/macos-file-transfer-client/user_guide#s3`

#### Scenario: Portada antigua del hub
- **WHEN** alguien abre `https://ivanamat.github.io/macos/de/`
- **THEN** llega a `https://ivanamat.github.io/de/apps/`

#### Scenario: Catálogo antiguo
- **WHEN** alguien abre `https://ivanamat.github.io/macos/es/apps/`
- **THEN** llega a `https://ivanamat.github.io/es/apps/all`

#### Scenario: Redirección que falta
- **GIVEN** una URL del sitemap publicado antes de la migración sin su redirección
- **WHEN** se ejecutan los tests
- **THEN** fallan e indican la URL
