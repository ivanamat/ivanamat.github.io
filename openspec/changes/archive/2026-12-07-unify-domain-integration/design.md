# Diseño

## H-32: una sola propiedad para todo el dominio
GitHub Pages no permite propiedades de tipo Dominio en Search Console, porque el DNS de `github.io` no es nuestro.

- **Search Console:** la propiedad de prefijo de URL `https://ivanamat.github.io/` incluye todas las rutas. Se verifica con la etiqueta HTML de la portada.
- **Sitemaps:** se envía un único sitemap, el índice de la portada. Cada web nueva añade su sitemap a ese índice (`SITEMAPS` en el repo de la portada).
- **Analítica:** GA4 recibe todas las webs a través del mismo contenedor `GTM-PD2KCFR2`. Se distinguen por `page_path` y por el parámetro `site`.
- **Descartado:** un contenedor o una propiedad por web, porque fragmentaría los datos y las decisiones de consentimiento.

## H-33: coherencia entre webs del mismo origen
Todas las webs comparten origen, así que también comparten `localStorage`:
- `hub-lang`: idioma, que ya usan las raíces de las dos webs al redirigir;
- `hub-consent`: decisión sobre las cookies;
- `vitepress-theme-appearance`: apariencia, la clave por defecto de VitePress que usan las dos webs.

Para mantener el comportamiento sincronizado, `domain.mts` se copia literalmente en cada web, en lugar de compartirse como paquete. Así se evita una dependencia entre repos para un archivo de 40 líneas.

Los enlaces entre webs son absolutos (`https://ivanamat.github.io/...`) con `target="_self"`, por dos motivos:
- que el router de una web no intente resolver rutas de la otra;
- que no se abra una pestaña nueva.

Por eso se oculta la flecha de enlace externo que VitePress añade a esos enlaces.
