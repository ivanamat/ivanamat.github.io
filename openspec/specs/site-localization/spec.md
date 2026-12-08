# site-localization Specification

## Purpose

Hace que todo el contenido del hub esté disponible en todos los idiomas soportados (inicialmente
español e inglés), organizado por carpetas con los mismos nombres de archivo, para poder ampliarlo a
más idiomas y reutilizarlo en otros sitios.

## Requirements

### Requirement: Idiomas soportados y estructura por carpetas
El sitio DEBE (MUST) soportar los idiomas `es`, `en`, `fr`, `de`, `pt` (portugués de Brasil) y `zh` (chino simplificado). Cada idioma tiene su carpeta `src/docs/<idioma>/`, que se publica bajo `/<idioma>/`, con exactamente los mismos nombres y rutas de archivo que las demás. La lista de idiomas está en un único lugar de la configuración.

#### Scenario: Misma ruta en cada idioma
- **WHEN** existe `src/docs/es/apps/<slug>/install.md`
- **THEN** existe la misma página en `src/docs/{en,fr,de,pt,zh}/apps/<slug>/install.md` y se publica en `/<idioma>/apps/<slug>/install`

#### Scenario: Añadir un idioma
- **GIVEN** se crea `src/docs/it/` con todas las páginas y se registra `it` en la configuración
- **WHEN** se compila el sitio
- **THEN** el sitio se publica también en italiano, sin tocar los workflows

### Requirement: Paridad obligatoria entre idiomas
La CI DEBE (MUST) fallar si una página para el usuario existe en un idioma y falta en otro, o si
`app.json` no tiene los textos (nombre corto, descripción) de todos los idiomas soportados.

#### Scenario: Traducción ausente
- **GIVEN** existe `src/docs/es/apps/<slug>/user_guide.md` pero no `src/docs/en/apps/<slug>/user_guide.md`
- **WHEN** se ejecuta la CI
- **THEN** falla e indica la ruta que falta

### Requirement: Selector de idioma
Todas las páginas DEBEN (MUST) mostrar un selector de idioma con los seis idiomas, siempre en el mismo orden y cada uno con su nombre en su propio idioma. El idioma en uso lleva una ✓ a su izquierda y no es un enlace. Los demás llevan a la misma página en ese idioma.

#### Scenario: Cambio de idioma
- **WHEN** el usuario está en `/es/apps/<slug>/install` y elige «Deutsch»
- **THEN** llega a `/de/apps/<slug>/install`

#### Scenario: Idioma marcado
- **GIVEN** una página en francés
- **WHEN** el visitante abre el selector de idioma, en la barra o en el menú del móvil
- **THEN** ve los seis idiomas en el orden de siempre, con la ✓ junto a «Français»

### Requirement: Redirección inicial por idioma
La raíz del sitio DEBE (MUST) redirigir al idioma guardado por el usuario o, si no hay, al del navegador si es uno de los seis (`pt*` → `/pt/`, `zh*` → `/zh/`), y a `/en/` en cualquier otro caso. Sin JavaScript, muestra enlaces a los seis idiomas.

#### Scenario: Navegador en español
- **GIVEN** un navegador con el idioma preferido `es-ES`
- **WHEN** abre `https://ivanamat.github.io/macos/`
- **THEN** llega a `https://ivanamat.github.io/macos/es/`

#### Scenario: Navegador en francés
- **GIVEN** un navegador con el idioma preferido `fr-FR`
- **WHEN** abre `https://ivanamat.github.io/macos/`
- **THEN** llega a `https://ivanamat.github.io/macos/fr/`

#### Scenario: Portugués de Portugal
- **GIVEN** un navegador con el idioma preferido `pt-PT`
- **WHEN** abre la raíz del sitio
- **THEN** llega a `/pt/`

#### Scenario: Otro idioma
- **GIVEN** un navegador con el idioma preferido `it-IT`
- **WHEN** abre la raíz del sitio
- **THEN** llega a `/en/`

### Requirement: Fechas en el idioma de la página
La fecha de última actualización de cada página DEBE (MUST) mostrarse con el formato del idioma de la página, no con el del navegador.

#### Scenario: Página en francés con el navegador en español
- **WHEN** el visitante abre `/fr/apps/all` con el navegador en español
- **THEN** ve «Mis à jour: 8 déc. 2026», no «8 dic 2026»
