# Separadores en la barra de publicaciones y privacidad centrada

## Por qué
Peticiones del usuario del 9 de diciembre de 2026, tras H-49:
- En la barra lateral de publicaciones, los títulos largos ocupan varias líneas y apenas se distingue
  dónde acaba uno y empieza el siguiente.
- La página de privacidad, sin barra lateral, conservaba el hueco de H-48 entre el texto y el índice.

## Qué cambia
- **Barra de publicaciones (H-50):** una línea horizontal separa cada publicación de la siguiente. Solo en
  la barra de publicaciones; el catálogo de aplicaciones no cambia.
- **Privacidad:** texto (hasta 800 px) e índice juntos y centrados, como antes de H-48.
- **Listado de publicaciones:** sin cambios, alineado con la cabecera.

## Impacto
- **Specs:** `domain-integration` («Publicaciones en la barra lateral» y «Anchos de página en escritorio»).
- **Código:** `src/.vitepress/theme/custom.css`.
- **Guía de estilo:** §3 y §4.
