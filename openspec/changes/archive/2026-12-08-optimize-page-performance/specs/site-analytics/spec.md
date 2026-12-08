## MODIFIED Requirements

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
