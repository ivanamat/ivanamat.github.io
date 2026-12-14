## ADDED Requirements

### Requirement: Tarjetas del listado de publicaciones
Cada publicación del listado DEBE (MUST) mostrarse en una tarjeta del mismo tamaño que las demás: arriba,
un escenario de proporción fija con la captura entera de `cover` (o, sin ella, la imagen `image`);
debajo, el icono y el nombre de la aplicación de `app` si lo hay, la fecha, el título hasta dos líneas,
la descripción hasta tres y «Leer» al pie. `check:seo` DEBE (MUST) rechazar una `cover` que no exista o
una `app` que no esté en `src/apps/`.

#### Scenario: Textos de distinta longitud
- **GIVEN** dos publicaciones con títulos y descripciones de longitudes distintas
- **WHEN** el visitante abre `/es/posts/`
- **THEN** las dos tarjetas tienen la misma altura y «Leer» a la misma altura

#### Scenario: Publicación sin captura propia
- **GIVEN** una publicación con `image` y sin `cover`
- **WHEN** se compila el sitio
- **THEN** su tarjeta muestra la imagen `image` dentro del escenario

#### Scenario: Aplicación inexistente
- **GIVEN** una publicación con `app: macos-nada`
- **WHEN** se ejecuta `npm run check:seo`
- **THEN** falla indicando que la aplicación no existe
