# Spec Delta

## Purpose

Hace que todo el contenido del hub esté disponible en todos los idiomas soportados (inicialmente
español e inglés), organizado por carpetas con los mismos nombres de archivo, para poder ampliarlo a
más idiomas y reutilizarlo en otros sitios.

## ADDED Requirements

### Requirement: Idiomas soportados y estructura por carpetas
El sitio DEBE (MUST) soportar los idiomas `es` y `en`. Cada idioma tiene su carpeta `src/docs/<idioma>/`,
que se publica bajo `/<idioma>/`, con exactamente los mismos nombres y rutas de archivo que las
demás. La lista de idiomas está en un único lugar de la configuración.

#### Scenario: Misma ruta en cada idioma
- **WHEN** existe `src/docs/es/apps/<slug>/install.md`
- **THEN** existe `src/docs/en/apps/<slug>/install.md` y se publican en `/es/apps/<slug>/install` y `/en/apps/<slug>/install`

#### Scenario: Añadir un idioma
- **GIVEN** se crea `src/docs/fr/` con todas las páginas y se registra `fr` en la configuración
- **WHEN** se compila el sitio
- **THEN** el sitio se publica también en francés, sin tocar los workflows

### Requirement: Paridad obligatoria entre idiomas
La CI DEBE (MUST) fallar si una página para el usuario existe en un idioma y falta en otro, o si
`app.json` no tiene los textos (nombre corto, descripción) de todos los idiomas soportados.

#### Scenario: Traducción ausente
- **GIVEN** existe `src/docs/es/apps/<slug>/user_guide.md` pero no `src/docs/en/apps/<slug>/user_guide.md`
- **WHEN** se ejecuta la CI
- **THEN** falla e indica la ruta que falta

### Requirement: Selector de idioma
Todas las páginas DEBEN (MUST) mostrar un selector de idioma que lleve a la misma página en el otro
idioma.

#### Scenario: Cambio de idioma
- **WHEN** el usuario está en `/es/apps/<slug>/install` y elige «English»
- **THEN** llega a `/en/apps/<slug>/install`

### Requirement: Redirección inicial por idioma
La raíz del sitio DEBE (MUST) redirigir a `/es/` si el idioma preferido del navegador empieza por
`es`, y a `/en/` en cualquier otro caso. Sin JavaScript, muestra enlaces a los dos idiomas.

#### Scenario: Navegador en español
- **GIVEN** un navegador con el idioma preferido `es-ES`
- **WHEN** abre `https://ivanamat.github.io/macos/`
- **THEN** llega a `https://ivanamat.github.io/macos/es/`

#### Scenario: Otro idioma
- **GIVEN** un navegador con el idioma preferido `de-DE`
- **WHEN** abre la raíz del sitio
- **THEN** llega a `/en/`
