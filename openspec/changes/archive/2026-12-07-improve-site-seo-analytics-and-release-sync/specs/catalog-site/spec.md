# Spec Delta

## ADDED Requirements

### Requirement: Portada adaptable en móvil
El hero de la portada DEBE (MUST) mostrarse sin solapamientos entre el icono, el título, el texto
y los botones en cualquier ancho desde 320 px, en modo claro y oscuro.

#### Scenario: iPhone
- **WHEN** se abre la portada con un viewport de 390 × 844 px
- **THEN** el borde inferior del icono queda por encima del borde superior del título

### Requirement: Guía de estilo de referencia
El aspecto del sitio DEBE (MUST) estar documentado en `openspec/style-guide.md`:
- colores y tokens;
- tipografía;
- componentes;
- capturas e iconos;
- tono de los textos.

Todo cambio visual actualiza esa guía.

#### Scenario: Nuevo componente
- **WHEN** un cambio añade un componente visual al tema
- **THEN** el mismo cambio lo documenta en la guía de estilo
