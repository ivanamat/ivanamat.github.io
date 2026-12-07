## ADDED Requirements

### Requirement: Apariencia automática
Todas las páginas DEBEN (MUST) ofrecer un menú de apariencia con «Automático», «Claro» y «Oscuro» (en el idioma de la página), con una ✓ en la opción elegida. «Automático» es el valor por defecto y sigue la apariencia del sistema, también si cambia con la página abierta. La elección se guarda en `vitepress-theme-appearance` (`auto`, `light` o `dark`).

#### Scenario: Visitante nuevo con el sistema en oscuro
- **GIVEN** un visitante sin preferencia guardada y con el sistema en modo oscuro
- **WHEN** abre cualquier página
- **THEN** la ve en oscuro, y el menú marca «Automático»

#### Scenario: El sistema cambia al atardecer
- **GIVEN** la opción «Automático» y macOS en apariencia automática
- **WHEN** macOS pasa a oscuro con la página abierta
- **THEN** la página pasa a oscuro sin recargar

#### Scenario: Elección fija
- **GIVEN** el visitante elige «Claro» con el sistema en oscuro
- **WHEN** abre otra página o vuelve otro día
- **THEN** la ve en claro, y el menú marca «Claro»
