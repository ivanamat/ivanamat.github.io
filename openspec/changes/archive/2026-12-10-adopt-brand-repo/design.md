## Context

El repo `ivanamat/brand` es privado y este es público: el sitio y GitHub Pages no pueden leerlo.

## Decisions

### H-54: Marca desde ivanamat/brand
- **Copias versionadas:** los recursos de marca son copias de una versión de `brand` (B-06),
  declaradas en `brand.json` y guardadas en Git, para que el sitio compile sin acceso al repo
  privado. `brand.lock` registra su SHA-256 y el job Comprobar ejecuta `.brand/check.py`, que falla
  si una copia se edita aquí. Solo llegan los archivos que declara `brand.json`: ni originales ni
  fuentes de trabajo.
- **Tokens:** `amat-tokens.css` define las variables `--amat-*` (claro en `:root`, oscuro en `.dark`)
  y `custom.css` las asigna a las de VitePress. Comprobado al migrar: los valores resueltos de todas
  las variables de `custom.css` son idénticos en los dos modos.
- **Guía:** la guía general (antes H-24) vive en `brand`. `openspec/site-guide.md` conserva lo propio
  del sitio: implementación en VitePress, anchos de página (H-46 a H-50), base técnica y normas del
  dominio (§8 de la guía anterior). Las decisiones H-NN que cita siguen siendo válidas.
- **Generador:** `generate-brand.swift` pasa a `brand` como `scripts/generate-logo.swift`, sin cambios
  en lo que genera (los 17 archivos salen idénticos).
