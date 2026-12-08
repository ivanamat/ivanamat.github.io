# Español como idioma por defecto

## Por qué
El usuario pide (8 de diciembre de 2026) que, por defecto, el sitio se vea en español y con el tema en
«Automático». Elige mantener el idioma del navegador cuando es uno de los seis y usar el español solo
como reserva, en lugar del inglés.

## Qué cambia
- **Redirección inicial:** idioma guardado > idioma del navegador (si es uno de los seis) > **español**
  (antes, inglés). Se aplica en la raíz `/` y en el script común de `domain.mts`.
- **`x-default`:** las páginas interiores apuntan a su versión en español, que pasa a ser el idioma por
  defecto. La portada sigue apuntando a la raíz.
- **Tema:** «Automático» ya es el valor por defecto (H-41); no cambia.

## Impacto
- **Spec:** `site-localization`, requisito de la redirección inicial. Además se corrigen sus ejemplos,
  que aún usaban `/macos/`.
- **Código:** `domain.mts` (`DEFAULT_LANG`), `docs/index.md`, `seo.mts`, `legacy-redirects.mjs` y tests.
