# Tareas

## 1. Menú compartido
- [x] 1.1 `domain.mts`: `NAV` (Inicio, Publicaciones, Apps para macOS) y `navItems(code, base)`; «Inicio» en los seis idiomas; copia idéntica en la portada.
- [x] 1.2 Hub: cabecera desde `navItems`, sin «Apps».
- [x] 1.3 Portada: cabecera desde `navItems`.

## 2. Barra lateral del hub
- [x] 2.1 «Apps» como primer elemento, enlazado a `/<idioma>/apps/`, encima de las apps.

## 3. Pruebas y documentación
- [x] 3.1 Test en cada repo: la cabecera de cada idioma coincide con `NAV`, en el mismo orden.
- [x] 3.2 Guía de estilo §8 (H-35), README del hub, y README y AGENTS de la portada.

## 4. Verificación
- [x] 4.1 Hub: `npm test`, `check:i18n`, `check:naming`, `check:seo` y `docs:build`. Portada: `npm run check`, `npm test` y `npm run docs:build`.
- [x] 4.2 Capturas: cabecera de la portada y del hub, y barra lateral del hub con «Apps» arriba.
- [x] 4.3 `openspec validate --all --strict`.
