## MODIFIED Requirements

### Requirement: Alternativas de idioma
Cada página DEBE (MUST) declarar con `<link rel="alternate" hreflang>` su versión en cada uno de los seis idiomas (`es`, `en`, `fr`, `de`, `pt-BR`, `zh-Hans`) y `x-default`, y su `og:locale` con las demás como `og:locale:alternate`. La raíz del sitio es la `x-default` de la portada y redirige por idioma.

#### Scenario: Página con traducción
- **WHEN** se compila `es/apps/<slug>/user_guide`
- **THEN** contiene `hreflang="es"` hacia sí misma, `hreflang="pt-BR"` hacia `pt/apps/<slug>/user_guide`, `hreflang="zh-Hans"` hacia `zh/apps/<slug>/user_guide`, las demás y `hreflang="x-default"`
