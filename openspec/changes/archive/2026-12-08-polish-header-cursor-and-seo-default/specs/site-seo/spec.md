## MODIFIED Requirements

### Requirement: Alternativas de idioma
Cada página DEBE (MUST) declarar con `<link rel="alternate" hreflang>` su versión en cada uno de los seis idiomas (`es`, `en`, `fr`, `de`, `pt-BR`, `zh-Hans`) y `x-default`, y su `og:locale` con las demás como `og:locale:alternate`. La `x-default` de las páginas interiores es su versión en inglés; la de la portada es la raíz del sitio, que redirige por idioma.

#### Scenario: Página con traducción
- **WHEN** se compila `es/apps/<slug>/user_guide`
- **THEN** contiene `hreflang="es"` hacia sí misma, `hreflang="pt-BR"` hacia `pt/apps/<slug>/user_guide`, `hreflang="zh-Hans"` hacia `zh/apps/<slug>/user_guide`, las demás y `hreflang="x-default"`

#### Scenario: Buscador en un idioma no disponible
- **WHEN** se compila `fr/apps/all`
- **THEN** su `hreflang="x-default"` apunta a `https://ivanamat.github.io/en/apps/all`
