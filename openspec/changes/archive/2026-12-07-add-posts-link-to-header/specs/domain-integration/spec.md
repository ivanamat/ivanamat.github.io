## MODIFIED Requirements

### Requirement: Cabecera común del dominio
La cabecera de todas las páginas del hub DEBE (MUST) incluir, en este orden, «Iván Amat» (la portada, `https://ivanamat.github.io/<idioma>/`), «Publicaciones» (`https://ivanamat.github.io/<idioma>/posts/`) y «Apps para macOS», con los textos de `NAV_TEXT` en el idioma de la página, como en la portada. Los enlaces a la portada se abren en la misma pestaña y sin icono de enlace externo.

#### Scenario: Ir a la portada desde el hub en francés
- **GIVEN** una página de `/macos/fr/`
- **WHEN** el visitante pulsa «Iván Amat» en la cabecera
- **THEN** llega a `https://ivanamat.github.io/fr/` en la misma pestaña

#### Scenario: Ir a las publicaciones desde el hub en alemán
- **GIVEN** una página de `/macos/de/`
- **WHEN** el visitante pulsa «Beiträge» en la cabecera
- **THEN** llega a `https://ivanamat.github.io/de/posts/` en la misma pestaña, sin icono de enlace externo en la cabecera
