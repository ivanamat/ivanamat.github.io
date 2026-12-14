# domain-integration Specification

## Purpose

Integración del hub en el dominio ivanamat.github.io: cabecera común con la portada, preferencias
compartidas (idioma, cookies y apariencia), una sola medición en GA4 y una sola propiedad de Search
Console para todas las webs del dominio (H-32, H-33).

## Requirements

### Requirement: Cabecera común del dominio
El menú principal de todas las páginas del hub DEBE (MUST) ser idéntico al del resto de webs del dominio:
- «Inicio» (`https://ivanamat.github.io/<idioma>/`);
- «Publicaciones» (`https://ivanamat.github.io/<idioma>/posts/`);
- «Apps para macOS» (`/macos/<idioma>/`).

Los elementos van en ese orden, con los textos de `NAV` en el idioma de la página y sin elementos propios. Los enlaces a otras webs se abren en la misma pestaña y sin icono de enlace externo.

#### Scenario: Ir a la portada desde el hub en francés
- **GIVEN** una página de `/macos/fr/`
- **WHEN** el visitante pulsa «Accueil» en la cabecera
- **THEN** llega a `https://ivanamat.github.io/fr/` en la misma pestaña

#### Scenario: Ir a las publicaciones desde el hub en alemán
- **GIVEN** una página de `/macos/de/`
- **WHEN** el visitante pulsa «Beiträge» en la cabecera
- **THEN** llega a `https://ivanamat.github.io/de/posts/` en la misma pestaña, sin icono de enlace externo en la cabecera

#### Scenario: Mismo menú en la portada y en el hub
- **WHEN** el visitante compara la cabecera de `https://ivanamat.github.io/es/` con la de `/macos/es/apps/`
- **THEN** las dos muestran exactamente «Inicio», «Publicaciones» y «Apps para macOS», en ese orden

### Requirement: Preferencias compartidas en el dominio
El hub DEBE (MUST) guardar el idioma, el consentimiento de cookies y la apariencia con las mismas claves de `localStorage` que el resto de webs del dominio (`hub-lang`, `hub-consent` y `vitepress-theme-appearance`), de modo que una elección hecha en cualquier web se aplique en todas.

#### Scenario: Modo oscuro elegido en la portada
- **GIVEN** el visitante ha elegido el modo oscuro en `https://ivanamat.github.io/es/`
- **WHEN** abre `/macos/es/`
- **THEN** el hub se muestra en modo oscuro sin pedírselo de nuevo

#### Scenario: Cookies rechazadas en el hub
- **GIVEN** el visitante ha rechazado las cookies en el hub
- **WHEN** abre la portada
- **THEN** no ve el aviso de cookies y Analytics sigue con el consentimiento denegado

### Requirement: Medición única del dominio
El hub DEBE (MUST) enviar sus vistas de página al contenedor `GTM-PD2KCFR2`, el mismo que usa la portada, con el evento `hub_page_view` y el parámetro `site` con el valor `macos`, de modo que todas las webs del dominio se analicen en una única propiedad de GA4.

#### Scenario: Vista de página en el hub
- **WHEN** el visitante abre una página del hub
- **THEN** la capa de datos recibe `hub_page_view` con `site: 'macos'`, `page_path` e idioma

### Requirement: Search Console del dominio
La propiedad de Search Console del hub DEBE (MUST) ser la de prefijo de URL `https://ivanamat.github.io/`, y su sitemap enviado el índice `https://ivanamat.github.io/sitemap.xml`, que incluye `/macos/sitemap.xml`. El hub DEBE (MUST) mantener sus etiquetas de verificación.

#### Scenario: Sitemap del hub en el índice
- **WHEN** Search Console lee `https://ivanamat.github.io/sitemap.xml`
- **THEN** encuentra `https://ivanamat.github.io/macos/sitemap.xml` y rastrea las páginas del hub

### Requirement: Privacidad de todo el dominio
La página de privacidad DEBE (MUST) indicar, en los seis idiomas, que cubre todo el dominio ivanamat.github.io y que la decisión sobre las cookies vale para todas sus webs.

#### Scenario: Leer la privacidad en alemán
- **WHEN** el visitante abre `/macos/de/privacy`
- **THEN** la página indica que cubre la portada, `/macos/` y las demás webs del dominio

### Requirement: Apariencia automática
Todas las páginas DEBEN (MUST) ofrecer un menú de apariencia con «Automático», «Claro» y «Oscuro» (en el idioma de la página), con una ✓ en la opción elegida. «Automático» es el valor por defecto y sigue la apariencia del sistema, también si cambia con la página abierta. La elección se guarda en `vitepress-theme-appearance` (`auto`, `light` o `dark`).

#### Scenario: Visitante nuevo con el sistema en oscuro
- **GIVEN** un visitante sin preferencia guardada y con el sistema en modo oscuro
- **WHEN** abre cualquier página
- **THEN** la ve en oscuro, y el menú marca «Automático»

#### Scenario: El sistema cambia al atardecer
- **GIVEN** la opción «Automático» y macOS en apariencia automática
- **WHEN** macOS pasa a oscuro con la página abierta
- **THEN** la página pasa a oscuro sin recargar

#### Scenario: Elección fija
- **GIVEN** el visitante elige «Claro» con el sistema en oscuro
- **WHEN** abre otra página o vuelve otro día
- **THEN** la ve en claro, y el menú marca «Claro»

### Requirement: Cabecera igual al hacer scroll
Todas las páginas DEBEN (MUST) mostrar la cabecera igual: sin línea de separación con el contenido mientras la página está arriba del todo, y con ella en cuanto se hace scroll. La línea bajo el título del sitio, encima de la barra lateral, se ve siempre.

#### Scenario: Página con barra lateral sin scroll
- **WHEN** el visitante abre `/es/apps/all` y no ha hecho scroll
- **THEN** no hay línea entre la cabecera y el contenido, como en `/es/`, y sí bajo «Iván Amat», encima de la barra lateral

#### Scenario: Después de hacer scroll
- **WHEN** el visitante baja en `/es/posts/` o en `/es/`
- **THEN** la cabecera muestra la línea de separación en las dos

### Requirement: Cursor de flecha sobre el texto
El sitio DEBE (MUST) mostrar la flecha del sistema sobre el texto, la mano sobre enlaces y botones, y el cursor de texto solo en los campos editables, como el buscador. El texto se puede seguir seleccionando y copiando.

#### Scenario: Pasar sobre un párrafo
- **WHEN** el visitante pasa el puntero sobre un párrafo o un título
- **THEN** ve la flecha, no el cursor de texto

#### Scenario: Escribir en el buscador
- **WHEN** el visitante pasa el puntero sobre el campo del buscador
- **THEN** ve el cursor de texto

### Requirement: Anchos de página en escritorio
Las portadas (Inicio y catálogo) DEBEN (MUST) alinear la cabecera, el hero, las tarjetas y el contenido: mismo margen lateral (32 px desde 768 px) y 1376 px como máximo, con el texto del hero de hasta 720 px desde 1280 px. El listado de publicaciones DEBE (MUST) usar esa misma caja, y la página de privacidad, el texto y el índice juntos y centrados. El texto de las páginas con barra lateral (publicaciones y páginas de cada app) DEBE (MUST) medir hasta 800 px, con el índice a su derecha.

#### Scenario: Inicio en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre `/es/`
- **THEN** el hero y las tarjetas miden 1376 px, empiezan en el mismo punto que la cabecera y la frase del hero mide hasta 720 px

#### Scenario: Catálogo de aplicaciones
- **WHEN** el visitante abre `/es/apps/` en cualquier ancho desde 768 px
- **THEN** la cabecera, el hero, las tarjetas, la sección «Aplicaciones» y «Sobre este sitio» empiezan y terminan en el mismo punto

#### Scenario: Listado de publicaciones
- **WHEN** el visitante abre `/es/posts/` en cualquier ancho desde 768 px
- **THEN** el listado empieza y termina en el mismo punto que la cabecera

#### Scenario: Publicación en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre una publicación
- **THEN** ve la barra lateral de publicaciones, el texto con hasta 800 px y el índice «En esta página» a su derecha, sin hueco entre ellos

#### Scenario: Guía de uso de una aplicación
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre una guía de uso, con la barra lateral del catálogo
- **THEN** la columna de texto mide hasta 800 px y el índice se ve a su derecha

#### Scenario: Móvil
- **WHEN** el visitante abre cualquier página en una pantalla de 390 px
- **THEN** los anchos y márgenes son los de VitePress

#### Scenario: Privacidad en un portátil de 16″
- **GIVEN** una ventana de 1728 px de ancho
- **WHEN** el visitante abre `/es/privacy`
- **THEN** el texto (800 px) y el índice «En esta página» se ven juntos y centrados, sin hueco entre ellos

### Requirement: Publicaciones en la barra lateral
Cada publicación DEBE (MUST) mostrar una barra lateral «Publicaciones», enlazada al listado, con todas las publicaciones de su idioma de la más reciente a la más antigua y la abierta marcada, con una línea entre cada publicación y la siguiente. El listado de publicaciones NO DEBE (MUST NOT) mostrarla.

#### Scenario: Leer una publicación
- **WHEN** el visitante abre `/es/posts/sitemap-generator-0-2-1` en escritorio
- **THEN** ve a la izquierda todas las publicaciones en español, la más reciente arriba, con esa marcada, y a la derecha el índice «En esta página» junto al texto

#### Scenario: Publicación nueva
- **GIVEN** una publicación nueva en `src/docs/es/posts/`
- **WHEN** se compila el sitio
- **THEN** aparece la primera en la barra lateral sin cambiar la configuración

#### Scenario: Títulos largos
- **WHEN** la barra lateral muestra varias publicaciones con títulos de varias líneas
- **THEN** una línea horizontal separa cada publicación de la siguiente

### Requirement: Tarjetas del listado de publicaciones
Cada publicación del listado DEBE (MUST) mostrarse en una tarjeta del mismo tamaño que las demás: arriba,
un escenario de proporción fija con la captura entera de `cover` (o, sin ella, la imagen `image`);
debajo, el icono y el nombre de la aplicación de `app` si lo hay, la fecha, el título hasta dos líneas,
la descripción hasta tres y «Leer» al pie. `check:seo` DEBE (MUST) rechazar una `cover` que no exista o
una `app` que no esté en `src/apps/`.

#### Scenario: Textos de distinta longitud
- **GIVEN** dos publicaciones con títulos y descripciones de longitudes distintas
- **WHEN** el visitante abre `/es/posts/`
- **THEN** las dos tarjetas tienen la misma altura y «Leer» a la misma altura

#### Scenario: Publicación sin captura propia
- **GIVEN** una publicación con `image` y sin `cover`
- **WHEN** se compila el sitio
- **THEN** su tarjeta muestra la imagen `image` dentro del escenario

#### Scenario: Aplicación inexistente
- **GIVEN** una publicación con `app: macos-nada`
- **WHEN** se ejecuta `npm run check:seo`
- **THEN** falla indicando que la aplicación no existe
