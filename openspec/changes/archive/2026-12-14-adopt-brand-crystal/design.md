## Context

El tema del sitio es la hoja de la marca (H-56); los componentes propios usan las clases `.amat-*`.

## Decisions

### H-59: Cristal de la marca con su foco

- El sitio adopta la marca `0.8.0` sin estilos propios de acabado: el cristal, el canto y el foco
  vienen de `amat-vitepress.css`, y `amat-spotlight.js` mueve el foco con el cursor.
- Se quita `.post-card:hover { border-color }`, que tapaba el canto blanco con el rojo del acento.
- El relleno vertical de las insignias del catálogo pasa a 3 px, el de la marca (B-57); el horizontal
  sigue siendo del sitio.

## Risks / Trade-offs

- `backdrop-filter` en todas las tarjetas → el sitio tiene pocas por página.
