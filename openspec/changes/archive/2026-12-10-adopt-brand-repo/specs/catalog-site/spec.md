## MODIFIED Requirements

### Requirement: Recursos gráficos del autor
El sitio DEBE (MUST) usar como logotipo, favicon, iconos de app y capturas exclusivamente los
recursos de `src/assets/` (`src/assets/brand/` y `src/assets/apps/<slug>/`, con los nombres de
`src/assets/README.md`). Si falta un recurso de app, usa un sustituto neutro sin inventar logotipos.

#### Scenario: Logotipo de marca
- **GIVEN** `brand.json` declara los logotipos de `src/assets/brand/png/`
- **WHEN** se compila el sitio
- **THEN** la cabecera de todas las páginas muestra ese logotipo, y el favicon y la imagen social son los de `src/assets/brand/favicon/` y `src/assets/brand/social/`

#### Scenario: Icono de app ausente
- **GIVEN** una app sin `src/assets/apps/<slug>/icon/icon-1024.png`
- **WHEN** se compila el sitio
- **THEN** su tarjeta muestra un marcador neutro con la inicial del nombre y la compilación no falla

### Requirement: Guía de estilo de referencia
El aspecto del sitio DEBE (MUST) seguir la guía general de AMAT del repo `ivanamat/brand`
(`guidelines/style-guide.md`: colores y tokens, tipografía, componentes, capturas e iconos, tono). Lo
propio del sitio (implementación en VitePress, anchos de página, base técnica y normas del dominio)
DEBE (MUST) estar documentado en `openspec/site-guide.md`.

Todo cambio visual actualiza la guía que corresponda: la general en `brand` o la del sitio aquí.

#### Scenario: Nuevo componente
- **WHEN** un cambio añade un componente visual al tema
- **THEN** el mismo cambio lo documenta en `openspec/site-guide.md` o, si es de uso general, en la guía de `brand`

## ADDED Requirements

### Requirement: Recursos de marca desde ivanamat/brand
Los logotipos, favicons, la imagen social, los iconos web de las apps y los tokens de color DEBEN (MUST) ser copias sin editar de una versión de `ivanamat/brand`, declaradas en `brand.json` y comprobadas en el CI con `.brand/check.py` (H-54).

#### Scenario: Logotipo editado en el hub
- **WHEN** se modifica `src/assets/brand/png/logo-tile-32.png` sin pasar por `brand`
- **THEN** el CI falla y nombra el archivo
