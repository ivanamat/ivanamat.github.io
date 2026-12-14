## Context

El listado lo pinta `PostList.vue` con los datos de `posts.data.mts`; cada tarjeta es `.amat-card`
(H-56). Las publicaciones ya incluyen capturas de la aplicación en `assets/posts/<slug>/`.

## Goals / Non-Goals

**Goals:** tarjetas iguales, que enseñen la aplicación y se vean bien en claro y en oscuro.

**Non-Goals:** cambiar la imagen para compartir, el RSS o la página de cada publicación.

## Decisions

### H-58: Tarjetas de publicación con la captura en un escenario

- Escenario de 16:10 con fondo neutro (`--vp-c-bg-soft` a `--vp-c-bg-alt`) y una línea abajo; la
  captura dentro, entera (`object-fit: contain`), con esquinas de 8 px y sombra de ventana.
- `cover` en el frontmatter elige la captura; sin ella se usa `image`, así una publicación nueva sin
  captura sigue teniendo tarjeta.
- `app` (el `slug` de `src/apps/`) muestra el icono (claro u oscuro, con `AppIcon`) y el nombre de
  `app.json` encima de la fecha. Es opcional, para publicaciones que no sean de una aplicación.
- Título recortado a dos líneas y descripción a tres (`line-clamp`); el bloque de la descripción crece
  para dejar «Leer» al pie. El texto completo sigue en la página de la publicación y en `description`.
- Rejilla como hasta ahora (`auto-fill`, mínimo 300 px).

Alternativas: la A (imagen para compartir igualada) deja los textos diminutos; la B (franja de la
marca) no enseña la aplicación; la C y la D quedan para cuando haya más publicaciones.

## Risks / Trade-offs

- Capturas de proporciones distintas dejan márgenes distintos dentro del escenario → el escenario tiene
  siempre el mismo tamaño, que es lo que se ve como orden.
