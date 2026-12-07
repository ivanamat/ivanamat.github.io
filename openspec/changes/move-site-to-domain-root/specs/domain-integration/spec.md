## MODIFIED Requirements

### Requirement: Cabecera común del dominio
El menú principal de todas las páginas del sitio DEBE (MUST) ser:
- «Inicio» (`/<idioma>/`);
- «Publicaciones» (`/<idioma>/posts/`);
- «Aplicaciones para macOS» (`/<idioma>/apps/`).

Los elementos van en ese orden, con los textos de `NAV` en el idioma de la página. Si en el futuro se publica otra web en el dominio, su menú DEBE (MUST) ser idéntico, y un elemento nuevo se añade en todas a la vez.

#### Scenario: Textos del menú en cada idioma
- **WHEN** el visitante abre una página en francés, alemán, portugués, chino o inglés
- **THEN** el tercer elemento dice «Applications pour macOS», «Anwendungen für macOS», «Aplicativos para macOS», «macOS 应用» o «macOS apps»

#### Scenario: Ir a la portada desde el hub en francés
- **GIVEN** una página de `/fr/apps/`
- **WHEN** el visitante pulsa «Accueil» en la cabecera
- **THEN** llega a `/fr/` en la misma pestaña

#### Scenario: Ir a las publicaciones desde el hub en alemán
- **GIVEN** una página de `/de/apps/`
- **WHEN** el visitante pulsa «Beiträge» en la cabecera
- **THEN** llega a `/de/posts/` en la misma pestaña, sin icono de enlace externo

#### Scenario: Mismo menú en la portada y en el hub
- **WHEN** el visitante compara la cabecera de `/es/`, `/es/posts/` y `/es/apps/`
- **THEN** las tres muestran exactamente «Inicio», «Publicaciones» y «Aplicaciones para macOS», en ese orden

### Requirement: Preferencias compartidas en el dominio
El sitio DEBE (MUST) guardar el idioma, el consentimiento de cookies y la apariencia con las claves de `localStorage` `hub-lang`, `hub-consent` y `vitepress-theme-appearance`, las mismas de antes de la migración, de modo que las elecciones ya hechas se conserven y valgan en todas las secciones.

#### Scenario: Modo oscuro elegido en la portada
- **GIVEN** el visitante ha elegido el modo oscuro en `/es/`
- **WHEN** abre `/es/apps/`
- **THEN** la página se muestra en modo oscuro sin pedírselo de nuevo

#### Scenario: Cookies rechazadas en el hub
- **GIVEN** el visitante rechazó las cookies en `/macos/es/` antes de la migración
- **WHEN** abre `/es/apps/`
- **THEN** no ve el aviso de cookies y Analytics sigue con el consentimiento denegado

### Requirement: Medición única del dominio
El sitio DEBE (MUST) enviar sus vistas de página al contenedor `GTM-PD2KCFR2` con el evento `hub_page_view`, `page_location`, `page_title`, `language` y el parámetro `site` con la sección de la página: la primera parte de la ruta tras el idioma, o `home` en el inicio (H-39). Tag Manager envía `language` a GA4 como `page_language`.

#### Scenario: Vista de página en el hub
- **WHEN** el visitante abre `/en/apps/macos-file-transfer-client/user_guide`
- **THEN** la capa de datos recibe `hub_page_view` con `site: 'apps'` y `language: 'en'`

#### Scenario: Vista del inicio
- **WHEN** el visitante abre `/zh/`
- **THEN** la capa de datos recibe `hub_page_view` con `site: 'home'` y `language: 'zh'`

#### Scenario: Sección nueva
- **GIVEN** una sección nueva `/es/proyectos/`
- **WHEN** el visitante la abre
- **THEN** la capa de datos recibe `site: 'proyectos'` sin cambios en el código de medición ni en Tag Manager

### Requirement: Search Console del dominio
La propiedad de Search Console DEBE (MUST) ser la de prefijo de URL `https://ivanamat.github.io/`, con el sitemap único `https://ivanamat.github.io/sitemap.xml` enviado. El sitio DEBE (MUST) mantener sus etiquetas de verificación.

#### Scenario: Sitemap del hub en el índice
- **WHEN** Search Console lee `https://ivanamat.github.io/sitemap.xml`
- **THEN** encuentra el inicio, las publicaciones, las apps y la privacidad de los seis idiomas, y ninguna URL de `/macos/`

### Requirement: Privacidad de todo el dominio
El sitio DEBE (MUST) tener una sola página de privacidad por idioma, en `/<idioma>/privacy`, que indique que cubre todo el dominio ivanamat.github.io y que la decisión sobre las cookies vale para todas sus secciones.

#### Scenario: Leer la privacidad en alemán
- **WHEN** el visitante abre `/de/privacy`
- **THEN** la página indica que cubre todo el dominio ivanamat.github.io

#### Scenario: Privacidad antigua del hub
- **WHEN** el visitante abre `/macos/de/privacy`
- **THEN** llega a `/de/privacy`
