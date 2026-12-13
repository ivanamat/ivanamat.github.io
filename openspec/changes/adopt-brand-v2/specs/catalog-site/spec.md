## MODIFIED Requirements

### Requirement: Recursos de marca desde ivanamat/brand
Los logotipos, favicons, la imagen social, los iconos web de las apps, las fuentes y el tema de la marca DEBEN (MUST) ser copias sin editar de una versión de `ivanamat/brand`, declaradas por paquetes en `brand.json` (`brand-sync` v2, solo con los archivos que usa el sitio) y comprobadas en el CI con `.brand/brand-sync check` (H-54, H-55). Los colores y el acabado de los componentes del sitio DEBEN (MUST) salir del tema de la marca y de sus clases `.amat-*`, sin recetas propias (H-56).

#### Scenario: Logotipo editado en el hub
- **WHEN** se modifica `src/assets/brand/logo/png/amat-tech-square-128.png` sin pasar por `brand`
- **THEN** el CI falla y nombra el archivo

#### Scenario: Tarjeta del catálogo
- **WHEN** se muestra una aplicación en el catálogo
- **THEN** su tarjeta lleva la clase `amat-card` del tema de la marca y su componente no define colores propios
