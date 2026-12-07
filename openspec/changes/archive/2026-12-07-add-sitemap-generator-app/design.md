# Design

**H-25 · Sitemap Generator en el hub.**
- Slug `macos-sitemap-generator`, igual que el repo. Etiquetas del hub
  `macos-sitemap-generator-vX.Y.Z`.
- Nomenclatura (H-20): nombre visible «Sitemap Generator»; archivo `AMATSitemapGenerator.app`;
  instalador `AMAT-Sitemap-Generator-X.Y.Z.dmg`. Sin `legacy_names`: la app nunca se publicó con otro
  nombre.
- Iconos: `icon-*.png` sale de `assets/branding/AppIcon-1024.png` del repo de la app (rojo AMAT con
  el árbol de sitemap en blanco); `icon-dark-*.png`, de la variante oscura renderizada con `ictool`.
  Los tamaños menores se generan con `sips`.
- Captura: ventana principal tras rastrear este mismo hub (13 URLs en el sitemap), en español, a
  2× como la de File Transfer.
- La app no guarda datos entre sesiones: la desinstalación solo menciona su contenedor del sandbox
  (`~/Library/Containers/es.ivanamat.AmatSitemapGenerator/`).
- La guía de uso de la plantilla se mantiene hasta la primera publicación, que la sustituye por
  `docs/{es,en}/USER_GUIDE.md` del repo de la app.
