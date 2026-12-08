# Diseño

## H-44: formularios de GitHub como único canal de incidencias y sugerencias
- **Repositorio:** `ivanamat/ivanamat.github.io`. Es público, tiene las issues activadas y es el que
  enlaza el sitio. Los repos de las apps son privados.
- **Una sola fuente para el desplegable:** los nombres salen de `app.json` (`name`, H-22). Los formularios
  son YAML estático, porque GitHub no los genera. Por eso:
  - `check-issue-forms.mjs` compara las opciones de los dos formularios con las apps registradas (sin
    `_template`), más «Portal web / General»;
  - `new-app.sh` inserta la opción nueva antes de «Portal web / General».
- **Bilingüe:** GitHub muestra el mismo formulario a todo el mundo. Cada texto va en español e inglés
  («Pasos para reproducirlo / Steps to reproduce»), que cubre al autor y a la mayoría de visitantes.
- **Privacidad:** el formulario de incidencias avisa de que no se peguen contraseñas, claves, hosts ni
  datos personales en los registros, porque las issues son públicas.
- **Enlaces:** el selector `issues/new/choose` deja elegir entre incidencia y sugerencia. Los textos que ya
  hablan solo de errores siguen llevando al selector.
- **`rel`:** `markdown.externalLinks: { target: '_blank', rel: 'noopener noreferrer' }` para el contenido, y
  lo mismo en «Todas las versiones» de `DownloadButton.vue`. Los botones de VitePress (portadas, tarjetas,
  icono de GitHub) ya abren otra pestaña con `noreferrer`, que según el estándar HTML implica `noopener`;
  no se sustituyen esos componentes solo por eso. Los botones de descarga (`download`) se quedan en la
  misma pestaña, porque descargan el archivo.
