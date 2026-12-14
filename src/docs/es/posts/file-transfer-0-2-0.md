---
title: "File Transfer 0.2.0: S3, móviles Android y seis idiomas"
description: "La nueva versión de File Transfer para macOS añade conexiones S3, acceso a móviles Android por USB y la aplicación completa en seis idiomas."
date: "2026-12-07"
image: /assets/posts/file-transfer-0-2-0/og.png
cover: /assets/posts/file-transfer-0-2-0/main-window.png
app: macos-file-transfer-client
---

# File Transfer 0.2.0: S3, móviles Android y seis idiomas

<PostMeta />

**File Transfer** es mi cliente de transferencia de archivos para macOS. Reúne en una sola aplicación nativa
FTP, SFTP, WebDAV y WebDAVS, un terminal SSH y la integración con Finder. La versión 0.2.0 es la más
grande hasta ahora: añade **conexiones S3**, abre **móviles Android por USB** y está disponible en
**seis idiomas**.

![Ventana principal de File Transfer con varias conexiones guardadas en la barra lateral y el contenido de un servidor](/assets/posts/file-transfer-0-2-0/main-window.png){.screenshot}

## Conexiones S3: Amazon S3, MinIO y compatibles

Ahora puedes guardar conexiones a almacenamiento S3 como cualquier otra:

- Servidor, región e ID de clave de acceso. La clave secreta se guarda en el llavero de macOS.
- Bucket opcional: sin él, la conexión muestra todos tus buckets como carpetas.
- HTTPS por defecto, con la opción de HTTP sin cifrar para servidores de tu red.

El explorador funciona igual que con el resto de protocolos: crear carpetas, renombrar, mover, copiar
dentro del servidor, eliminar carpetas con todo su contenido, arrastrar y soltar, y copiar y pegar
entre conexiones. Los archivos de más de 64 MB se suben por partes, con el progreso a la vista. Las
conexiones S3 también pueden aparecer en Finder y tienen su propio límite de transferencias
simultáneas en Ajustes.

## Móviles Android por USB

macOS no sabe abrir por sí solo los archivos de un móvil Android. File Transfer sí, y sin configurar
nada:

1. Conecta el móvil al Mac con un cable USB y desbloquéalo.
2. En el aviso de USB del móvil, elige **Transferencia de archivos**.
3. El móvil aparece en la barra lateral, en **Dispositivos Android**.

Verás el almacenamiento interno y, si la tiene, la tarjeta SD. Puedes navegar, crear carpetas,
renombrar, mover, eliminar, subir, descargar, arrastrar y soltar, y copiar y pegar entre el móvil y
cualquier otra conexión. En esta versión, los móviles no se guardan como conexiones ni aparecen en
Finder.

## En seis idiomas

La aplicación completa está en **español, inglés, francés, alemán, portugués de Brasil y chino
simplificado**: menús, ventanas, errores, avisos y los mensajes de la integración con Finder.

- Arranca en el idioma de macOS si es uno de los seis; si no, te pide elegirlo.
- Puedes cambiarlo cuando quieras en Ajustes.
- El manual de usuario está dentro de la aplicación, en **Ayuda › Manual de usuario** (⌘?), en el idioma que
  elijas. También está en la web.

## Y además

- **Pestañas con ⌘T**: **Archivo › Nueva pestaña** abre otra conexión en la misma ventana, como en
  Finder o en el navegador.
- **Cancelar transferencias es más fácil**: botón **Cancelar todo** en las pendientes y confirmación
  si quedan muchos archivos.
- **Las copias entre conexiones** respetan el límite de archivos simultáneos del destino.
- **Finder ya no se queda pensando** al abrir las conexiones si alguna usa un protocolo que esa
  versión no conoce.
- **Icono nuevo** y ajustes reunidos en una sola ventana.

## Todo lo que hace File Transfer

- **Protocolos:** FTP, SFTP, WebDAV, WebDAVS y S3, y móviles Android por USB.
- **Explorador de archivos** con todas las operaciones habituales, arrastrar y soltar, y copiar y
  pegar entre conexiones distintas.
- **Transferencias en paralelo**, con progreso, tiempos y una lista de pendientes.
- **Terminal SSH** completo, para ejecutar cualquier comando en tu servidor.
- **Seguridad:** contraseñas en el llavero de macOS, claves ed25519 y RSA, y aviso si cambia la clave
  de un servidor.
- **Integración con Finder:** tus conexiones en **Ubicaciones**, como si fueran un disco en red.

## Descárgala

File Transfer necesita macOS 15 Sequoia o posterior, en un Mac con Apple Silicon o Intel.

- [Instalar File Transfer](/es/apps/macos-file-transfer-client/install):
  descarga, comprobación del SHA-256 y cómo abrirla la primera vez.
- [Guía de uso](/es/apps/macos-file-transfer-client/user_guide),
  con todas las funciones explicadas paso a paso.

Si encuentras un error o echas algo en falta, puedes
[abrir una incidencia en GitHub](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
