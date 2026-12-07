# Diseño

## H-35: un solo menú principal para todo el dominio
`domain.mts` exporta `NAV`, que es la lista ordenada del menú principal. Cada elemento tiene su
texto en los seis idiomas y su ruta en el dominio:

| Orden | Texto (es) | Destino |
|---|---|---|
| 1 | Inicio | `https://ivanamat.github.io/<idioma>/` |
| 2 | Publicaciones | `https://ivanamat.github.io/<idioma>/posts/` |
| 3 | Apps para macOS | `https://ivanamat.github.io/macos/<idioma>/` |

Cada web convierte `NAV` en su cabecera con una función compartida:
- usa enlaces relativos a su propia `base` cuando el destino es suyo;
- usa enlaces absolutos, con `target="_self"`, cuando el destino es de otra web;
- marca como activo el elemento que corresponde a la web y la ruta actuales.

Ninguna web añade elementos propios al menú principal. Lo propio de cada web va en su barra lateral.

**Por qué:**
- el usuario pide el mismo menú en todas las secciones;
- con una sola lista en el archivo compartido, la cabecera no puede divergir sin que falle el test de
  cada repo.

**Descartado:** mantener en el hub su enlace propio «Apps». El usuario quiere menús idénticos.

## «Apps» en la barra lateral
- El primer elemento de la barra lateral del hub es «Apps», un enlace directo al catálogo y no un
  grupo con un submenú «Lista». Un submenú de un solo elemento añade un clic sin aportar nada.
- Debajo siguen los grupos de cada app: «Presentación», «Instalación» y «Guía de uso».
- El texto «Apps» es el que ya existe en `ui` (`apps`), traducido en los seis idiomas.
