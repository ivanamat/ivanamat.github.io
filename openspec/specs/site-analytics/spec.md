# site-analytics Specification

## Purpose

Medir el uso del sitio con Google Tag Manager respetando el consentimiento del visitante (RGPD y
LSSI).

## Requirements

### Requirement: Carga de Tag Manager con consentimiento denegado por defecto
Todas las páginas DEBEN (MUST) cargar el contenedor `GTM-PD2KCFR2` y declarar, antes de cargarlo,
el Modo de consentimiento v2 con `analytics_storage`, `ad_storage`, `ad_user_data` y
`ad_personalization` denegados. Sin consentimiento no se guardan cookies de analítica. El consentimiento
se declara al principio; el contenedor se descarga cuando la página ya ha cargado (H-45).

#### Scenario: Primera visita
- **GIVEN** un visitante sin decisión previa
- **WHEN** abre cualquier página
- **THEN** el contenedor se carga con el consentimiento denegado y el navegador no guarda cookies `_ga`

#### Scenario: Carga diferida
- **WHEN** se abre cualquier página
- **THEN** `gtm.js` no se solicita hasta después del evento `load`, y la vista de página enviada antes llega a GA4 al cargarse el contenedor

### Requirement: Aviso de cookies
El sitio DEBE (MUST) mostrar en la primera visita un aviso en el idioma de la página con «Aceptar»,
«Rechazar» y un enlace a la página de privacidad. Ambas opciones tienen el mismo peso visual. La
decisión se recuerda en el navegador y se puede cambiar desde el pie de página.

#### Scenario: Aceptar
- **WHEN** el visitante pulsa «Aceptar»
- **THEN** se actualiza `analytics_storage` a `granted`, el aviso desaparece y no vuelve a mostrarse en otras páginas

#### Scenario: Rechazar y cambiar de idea
- **GIVEN** el visitante pulsó «Rechazar»
- **WHEN** abre «Preferencias de cookies» en el pie y acepta
- **THEN** el consentimiento pasa a `granted` desde ese momento

### Requirement: Vistas de página en la navegación interna
Cada cambio de ruta dentro del sitio DEBE (MUST) generar una vista de página con la URL, el título
y el idioma de la página nueva.

#### Scenario: Navegación sin recarga
- **GIVEN** el visitante ha aceptado las cookies
- **WHEN** pasa de la portada a la instalación de una app desde el menú
- **THEN** Tag Manager recibe una vista de página de la instalación con su título y `es` o `en`

### Requirement: Página de privacidad
El sitio DEBE (MUST) tener `privacy` en cada idioma. Explica:
- el responsable;
- qué se mide y con qué herramienta;
- las cookies y su duración;
- la base legal (consentimiento);
- cómo retirar el consentimiento;
- que las descargas se sirven desde GitHub.

#### Scenario: Enlace desde el aviso
- **WHEN** el visitante pulsa «Más información» en el aviso
- **THEN** llega a la página de privacidad de su idioma
