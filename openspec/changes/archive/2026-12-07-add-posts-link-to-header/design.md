# Diseño

## H-34: «Publicaciones» en la cabecera común
La cabecera común del dominio pasa a tener tres enlaces compartidos, en este orden: la portada, las
publicaciones y el hub de apps. Cada web puede añadir después los suyos propios (en el hub, «Apps»,
el catálogo).

- **Por qué este orden:** las dos primeras entradas son de la portada y la tercera es la otra web.
  Además, es el orden que ya tiene la portada, así que no cambia nada para quien la conoce.
- **Dónde está el texto:** en `NAV_TEXT` de `domain.mts`, la copia literal compartida (H-33). Así
  ninguna de las dos webs mantiene su propia traducción del enlace.
- **Descartado:** enlazar desde el hub al artículo de cada app. Lo dejamos para cuando haya más
  publicaciones y tenga sentido relacionarlas con las fichas de las apps.
