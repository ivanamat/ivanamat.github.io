## MODIFIED Requirements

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
