## MODIFIED Requirements

### Requirement: Sincronización de las guías de uso
La guía de cada idioma DEBE (MUST) proceder de `docs/<idioma>/USER_GUIDE.md` del repo privado en la etiqueta publicada, con `pt-BR` y `zh-Hans` normalizados a `pt` y `zh` (H-28). En el hub:
- los enlaces relativos al repo privado se convierten en texto plano, salvo los de instalación, que llevan a la página de instalación del hub;
- si falta un idioma, se importa la guía inglesa con un aviso en el idioma de la página (H-29); si tampoco hay guía inglesa, se conserva la vigente con un aviso.

#### Scenario: Guías en los seis idiomas
- **GIVEN** la etiqueta contiene `docs/{es,en,fr,de,pt-BR,zh-Hans}/USER_GUIDE.md`
- **WHEN** se publica la versión
- **THEN** `src/docs/{es,en,fr,de,pt,zh}/apps/<slug>/user_guide.md` del hub reflejan esas guías

#### Scenario: Guías en los dos idiomas
- **GIVEN** la etiqueta solo contiene `docs/es/USER_GUIDE.md` y `docs/en/USER_GUIDE.md`
- **WHEN** se publica la versión
- **THEN** las guías es y en del hub reflejan esas guías, y la francesa (como la de los demás idiomas sin guía) es la inglesa con un aviso en francés de que aún no está traducida

#### Scenario: Estructura antigua del repo de la app
- **GIVEN** la etiqueta solo contiene `docs/USER_GUIDE.md` (sin carpetas por idioma)
- **WHEN** se publica la versión
- **THEN** se usa como guía en español y las guías de los demás idiomas del hub se conservan, con un aviso en el resumen del workflow

### Requirement: Capturas de las guías de uso
El sistema DEBE (MUST) publicar en el hub las capturas de las guías (`docs/images/<idioma>/<nombre>.png`) de los idiomas del hub, con `pt-BR` y `zh-Hans` normalizados a `pt` y `zh`, adjuntas a la release como `guide-image.<idioma>.<nombre>.png`, copiarlas a `src/assets/apps/<slug>/guide/<idioma>/` y mostrarlas en la guía importada. Solo se admiten PNG con nombres en minúsculas, cifras y guiones (H-26).

#### Scenario: Guía con capturas
- **GIVEN** la guía china de una versión enlaza `../images/zh-Hans/settings.png` y la etiqueta contiene esa imagen
- **WHEN** se publica la versión y el hub aplica el aviso
- **THEN** la release del hub incluye `guide-image.zh.settings.png` y la guía del hub la muestra desde `/assets/apps/<slug>/guide/zh/settings.png`

#### Scenario: Imagen no admitida
- **GIVEN** la etiqueta contiene `docs/images/es/Mi captura.png`
- **WHEN** se publica la versión
- **THEN** esa imagen no se adjunta y la guía no la muestra
