## MODIFIED Requirements

### Requirement: Selector de idioma
Todas las páginas DEBEN (MUST) mostrar un selector de idioma con los seis idiomas, siempre en el mismo orden y cada uno con su nombre en su propio idioma. El idioma en uso lleva una ✓ a su izquierda y no es un enlace. Los demás llevan a la misma página en ese idioma.

#### Scenario: Cambio de idioma
- **WHEN** el usuario está en `/es/apps/<slug>/install` y elige «Deutsch»
- **THEN** llega a `/de/apps/<slug>/install`

#### Scenario: Idioma marcado
- **GIVEN** una página en francés
- **WHEN** el visitante abre el selector de idioma, en la barra o en el menú del móvil
- **THEN** ve los seis idiomas en el orden de siempre, con la ✓ junto a «Français»

## ADDED Requirements

### Requirement: Fechas en el idioma de la página
La fecha de última actualización de cada página DEBE (MUST) mostrarse con el formato del idioma de la página, no con el del navegador.

#### Scenario: Página en francés con el navegador en español
- **WHEN** el visitante abre `/fr/apps/all` con el navegador en español
- **THEN** ve «Mis à jour: 8 déc. 2026», no «8 dic 2026»
