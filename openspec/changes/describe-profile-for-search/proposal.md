# Portada orientada al perfil en buscadores

## Por qué
El usuario lo pidió el 9 de diciembre de 2026: la portada ya presenta a Iván Amat como «DevSecOps / AI
Engineering», con arquitectura cloud-native y desarrollo asistido por IA con Spec-Driven Development
(SDD), pero su título y su descripción para buscadores seguían hablando solo de aplicaciones para macOS.

## Qué cambia
- **Título de la portada (H-51):** «Iván Amat · DevSecOps / AI Engineering» en los seis idiomas y en la raíz.
- **Descripción:** el perfil, las especialidades y las aplicaciones para macOS, en cada idioma, entre 148 y
  154 caracteres para que Google la muestre entera.
- **Datos estructurados:** la portada declara una `ProfilePage` cuyo `mainEntity` es la `Person` con su
  puesto (`jobTitle`) y especialidades (`knowsAbout`), además de `WebSite`.

## Impacto
- **Specs:** `site-seo` («Datos estructurados»).
- **Código y contenido:** `src/.vitepress/seo.mts`, `src/docs/index.md` y `src/docs/*/index.md`.
