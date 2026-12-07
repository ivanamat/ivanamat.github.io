# Diseño

## H-36: el repo del hub pasa a ser el repo del dominio
GitHub Pages solo publica en `https://ivanamat.github.io/` desde un repo llamado
`ivanamat.github.io`. Hay dos formas de conseguirlo:

| Opción | Releases y publicador | Automatización | Repos resultantes |
|---|---|---|---|
| **A. Renombrar el hub** (elegida) | Se quedan donde están | Sin cambios de destino | Uno |
| B. Mover el hub al repo de la portada | Siguen en `ivanamat/macos`, que no se puede borrar | Cruzada entre dos repos (App, avisos, desfase) | Dos |

- **Al renombrar un repo, GitHub conserva:**
  - releases y etiquetas;
  - incidencias;
  - la instalación de la GitHub App, ligada al identificador del repo;
  - el historial.
- **GitHub redirige las URL del repo antiguo:** las de la web, las de git y las de descarga de las
  releases.
- **El nombre `macos` no se reutiliza nunca**, para no romper esas redirecciones.

**Se descarta borrar `ivanamat/macos`:** eliminaría las tres releases publicadas, rompería el
publicador de las dos apps y perdería todo el historial, y no tiene vuelta atrás.

**El repo actual de la portada** se renombra a `ivanamat.github.io-old` para liberar el nombre, y se
archiva (solo lectura) como copia. Su contenido se copia al hub. Su historial de git queda en el
repo archivado.

## H-37: mapa de URL y redirecciones permanentes
| Antes | Después |
|---|---|
| `/macos/` | `/` (redirige al idioma) |
| `/macos/<idioma>/` | `/<idioma>/apps/` |
| `/macos/<idioma>/apps/` (catálogo) | `/<idioma>/apps/all` («Todas las aplicaciones») |
| `/macos/<idioma>/apps/<ruta>` | `/<idioma>/apps/<ruta>` |
| `/macos/<idioma>/privacy` | `/<idioma>/privacy` |
| `/macos/assets/<ruta>` | `/assets/<ruta>` |
| `/macos/sitemap.xml` | Se retira: un sitemap no se puede redirigir y ya no se envía a Search Console |

**Las redirecciones** se generan en la compilación. Para cada página publicada hoy en `/macos/`, se
crea `docs/public/macos/<ruta>/index.html` (o `<ruta>.html`). Esa página:
- lleva `<meta http-equiv="refresh" content="0; url=…">`;
- lleva `<link rel="canonical">` a la URL nueva;
- hace un `location.replace` que conserva la consulta y el ancla;
- muestra un enlace visible por si nada de lo anterior funciona.

Google trata una actualización inmediata como una redirección permanente. Estas páginas no van en
el sitemap y no se borran nunca.

**Las imágenes de `/macos/assets/`** no se pueden redirigir con HTML. Se copian también en su ruta
antigua, porque las guías publicadas en otras webs o en las notas de versión podrían enlazarlas.

## H-38: publicador v2
El publicador crea la release en el repo del hub y le envía el aviso `app-released`. Su ruta
(`uses: ivanamat/macos/...`) y el repo de destino cambian, y los repos de las apps tienen que
actualizar su llamada. Por eso es un cambio incompatible: `publisher-v2.0.0`, con alias
`publisher-v2`.

Las etiquetas `publisher-v1*` se conservan tal cual. No se ha comprobado si GitHub sigue
resolviendo `uses:` con el nombre antiguo después del cambio. Por eso los repos de las apps se
actualizan antes de su próxima versión, sin depender de esa redirección.

## H-39: `site` indica la sección
Con un solo sitio, el valor fijo de `site` dejaría de aportar información. A partir de ahora vale
la primera parte de la ruta tras el idioma:
- `home` en el inicio;
- `posts`, `apps`, `privacy`… en el resto.

Una sección nueva se mide sola, sin tocar el código ni Google. El nombre del parámetro no cambia, así
que Tag Manager y la dimensión de GA4 siguen igual; solo se renombra la dimensión visible, de «Web»
a «Sección». Los datos anteriores conservan `home` y `macos`.

## H-40: «Aplicaciones» en vez de «Apps»
Por decisión del usuario (8 de diciembre de 2026):
- El menú principal dice «Aplicaciones para macOS» y lleva a la portada de las apps (`/<idioma>/apps/`),
  la antigua portada del hub.
- La barra lateral empieza por «Todas las aplicaciones», que lleva al catálogo (`/<idioma>/apps/all`),
  la antigua página `/macos/<idioma>/apps/`.
- En español, el plural «apps» pasa a «aplicaciones» en los textos del sitio; en francés,
  «applications»; en alemán, «Anwendungen»; en portugués, «aplicativos». El inglés y el chino no
  cambian. Después, también el singular «app» («aplicación», «application», «Anwendung», «aplicativo»), salvo nombres propios como App Sandbox. No se tocan las guías de uso, que vienen de los repos de las apps.

## Corte
1. Todo se prepara en una rama y se comprueba en local, incluidas todas las redirecciones.
2. En un momento tranquilo, y sin publicar versiones de apps:
   1. se renombra el repo de la portada;
   2. se renombra el hub;
   3. se fusiona la rama y se despliega.
3. La raíz queda sin servicio unos 2 o 3 minutos.
4. Se verifica todo en la web publicada.
