## Decisions

### H-60: Aspecto anterior con los recursos de la marca v2

- Se restauran tal cual del commit `0502eb6` `custom.css`, `amat-tokens.css` (los tokens de la marca
  anterior, congelados hasta decidir el estilo nuevo), `index.ts`, `AppCatalog`, `DownloadButton` y
  `ConsentBanner`.
- `PostList` mantiene la disposición de H-58 (escenario con la captura, aplicación, recortes) con la
  tarjeta de antes: fondo suave, borde y sombra al pasar el puntero.
- Los recursos siguen saliendo de la marca v2 por `brand-sync` (H-55): logotipo, favicon, imagen
  social e iconos.
- H-56, H-57 y H-59 quedan sin efecto; la marca conserva sus versiones `0.8.x`, que el sitio no usa.
