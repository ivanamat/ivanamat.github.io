## MODIFIED Requirements

### Requirement: Recursos de marca desde ivanamat/brand
Los logotipos, favicons, la imagen social y los iconos web de las apps DEBEN (MUST) ser copias sin editar de una versión de `ivanamat/brand`, declaradas por paquetes en `brand.json` (`brand-sync` v2, solo con los archivos que usa el sitio) y comprobadas en el CI con `.brand/brand-sync check` (H-54, H-55). El aspecto del sitio DEBE (MUST) seguir siendo el de antes de la marca v2 (`amat-tokens.css` y `custom.css`) hasta que se decida el estilo nuevo (H-60).

#### Scenario: Logotipo editado en el hub
- **WHEN** se modifica `src/assets/brand/logo/png/amat-tech-square-128.png` sin pasar por `brand`
- **THEN** el CI falla y nombra el archivo

#### Scenario: Tarjeta del catálogo
- **WHEN** se muestra una aplicación en el catálogo
- **THEN** su tarjeta usa el estilo del sitio de antes de la marca v2, sin las clases `.amat-*`

## REMOVED Requirements

### Requirement: Acabado de cristal de la marca
**Reason**: Iván Amat pidió volver al aspecto anterior (H-60).
**Migration**: Ninguna; el sitio vuelve a `custom.css`.
