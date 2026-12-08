# site-performance Specification

## Purpose

Páginas ligeras y estables al cargar: imágenes WebP generadas a partir de los PNG originales, con tamaño
explícito, imagen principal con prioridad y nada de terceros por delante del contenido (H-45).

## Requirements

### Requirement: Imágenes WebP con tamaño explícito
Las imágenes de las páginas DEBEN (MUST) servirse en WebP, generadas en cada compilación a partir de los PNG de `src/assets/`, con `width` y `height`. Las del contenido llevan además `loading="lazy"` y `decoding="async"`. Logotipos e iconos con calidad 90; el resto, sin pérdida. Favicon, manifiesto y `og:image` siguen en PNG.

#### Scenario: Captura en una guía
- **WHEN** se compila `es/apps/macos-file-transfer-client/user_guide`
- **THEN** sus capturas apuntan a `.webp`, que existe en `dist`, con `width`, `height`, `loading="lazy"` y `decoding="async"`

#### Scenario: Original intacto
- **WHEN** se compila el sitio
- **THEN** los PNG de `src/assets/` no cambian y `og:image` sigue siendo PNG

### Requirement: Imagen principal con prioridad
La imagen principal de las portadas (`hero.image`) DEBE (MUST) cargarse con `fetchpriority="high"`, con `width` y `height`, y precargarse en `<head>`.

#### Scenario: Portada
- **WHEN** se compila `es/index`
- **THEN** su `<head>` precarga `logo-512.webp` y la imagen lleva `fetchpriority="high"`, `width="512"` y `height="512"`
