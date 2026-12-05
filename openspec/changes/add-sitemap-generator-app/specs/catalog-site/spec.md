# Spec Delta

## ADDED Requirements

### Requirement: Sitemap Generator en el catálogo
El catálogo DEBE (MUST) incluir Sitemap Generator (`macos-sitemap-generator`) con su `app.json`, sus páginas es/en de presentación, instalación, descarga y guía, sus iconos claros y oscuros y una captura, usando el nombre visible «Sitemap Generator» y el archivo `AMATSitemapGenerator.app` (H-25).

#### Scenario: Antes de la primera versión
- **GIVEN** que no existe ninguna etiqueta `macos-sitemap-generator-v*`
- **WHEN** se compila el sitio
- **THEN** la app aparece en el catálogo como «Próximamente» y su instalación dice que todavía no hay versiones

#### Scenario: Primera versión publicada
- **WHEN** el repo de la app publica la 0.1.0
- **THEN** existe la release `macos-sitemap-generator-v0.1.0` en el hub y la página de instalación ofrece `AMAT-Sitemap-Generator-0.1.0.dmg` con su SHA-256
