---
title: "Guía de uso de File Transfer"
description: "Guía de uso de File Transfer: Cliente nativo de FTP, SFTP, WebDAV, WebDAVS y S3, con terminal SSH, móviles Android e integración con Finder."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la app; los cambios se hacen en su repo.
---

# Guía de uso de File Transfer

File Transfer es un cliente nativo de macOS para trabajar con servidores **FTP**, **SFTP**,
**WebDAV** y **WebDAVS**, con almacenamiento **S3** (Amazon S3, MinIO y compatibles), con **móviles
Android** conectados por USB y para abrir un **terminal SSH** completo. Guarda todas tus conexiones con
un nombre, las abre con un clic y, si quieres, las muestra en Finder como si fueran un disco.

## Índice

1. [Requisitos e instalación](#_1-requisitos-e-instalacion)
2. [La ventana principal](#_2-la-ventana-principal)
3. [Conexiones guardadas](#_3-conexiones-guardadas)
4. [Explorador de archivos](#_4-explorador-de-archivos-ftp-sftp-webdav-webdavs-s3-android)
5. [Transferencias: paralelismo, progreso y listas](#_5-transferencias-paralelismo-progreso-y-listas)
6. [Terminal SSH](#_6-terminal-ssh)
7. [Seguridad: contraseñas, claves y servidores](#_7-seguridad-contrasenas-claves-y-servidores)
8. [Integración con Finder](#_8-integracion-con-finder)
9. [Ajustes](#_9-ajustes)
10. [Menús y atajos de teclado](#_10-menus-y-atajos-de-teclado)
11. [Uso desde el Terminal](#_11-uso-desde-el-terminal)
12. [Casos de uso](#_12-casos-de-uso)
13. [Dónde se guardan tus datos](#_13-donde-se-guardan-tus-datos)
14. [Migración desde MacFileClient](#_14-migracion-desde-macfileclient)
15. [Problemas frecuentes](#_15-problemas-frecuentes)

---

## 1. Requisitos e instalación

- macOS 15 Sequoia o posterior, en un Mac con Apple Silicon o Intel.
- Para instalar desde una release o compilar desde el código, sigue el [README](./install):
  - [Instalar una versión publicada](./install)
  - [Instalar una versión sin firmar](./install#gatekeeper)

El archivo de la aplicación se llama `AMATFileTransfer.app`, sin espacios, para que las rutas del Terminal
no necesiten comillas. Finder, el Dock, Launchpad, Spotlight y la barra de menús la muestran como
**File Transfer**. Solo verás el nombre del archivo en el Terminal, en «Obtener información» o
si tienes activado «Mostrar todas las extensiones de archivo» en los ajustes de Finder. No
renombres la aplicación: si lo haces, macOS mostrará el nombre nuevo en lugar de «File Transfer».

### Idioma

File Transfer está disponible en **alemán** (Deutsch), **chino simplificado** (简体中文), **español**,
**francés** (Français), **inglés** (English) y **portugués de Brasil** (Português (Brasil)).

- **Al abrir la aplicación por primera vez** se usa el idioma de macOS (el primero de la lista de Ajustes
  del Sistema → General → Idioma y región), sin preguntar nada. Mientras no elijas otro en los
  ajustes de la aplicación, File Transfer sigue a macOS: si cambias el idioma del sistema, la aplicación lo usa la
  próxima vez que la abras.
- **Si macOS está en un idioma que la aplicación no tiene** (por ejemplo, catalán, italiano o chino
  tradicional), aparece una ventana para elegirlo. Los idiomas se ordenan alfabéticamente, cada uno
  escrito en su propio idioma, y el español aparece ya seleccionado, resaltado y con una ✓. Elige
  uno y pulsa **Continuar**; si no es el español, la aplicación se reinicia sola para aplicarlo.
- Para cambiarlo cuando quieras: **Ajustes → Idioma** (ver [§9](#_9-ajustes)). Un idioma
  elegido ahí se guarda y ya no sigue al de macOS.
- El idioma se aplica a toda la aplicación: menús, ventanas, mensajes de error, el manual de usuario y los
  mensajes de la integración con Finder.

## 2. La ventana principal

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="Ventana principal de File Transfer con conexiones guardadas en la barra lateral" width="903" />

- **Barra lateral «Conexiones»:** tus conexiones guardadas, por orden alfabético. Cada una muestra
  el protocolo, el servidor y «Finder» si está visible en Finder. La marca de la derecha indica el
  estado: ● verde si está conectada, ◌ si está conectando y ⚠︎ rojo si hubo un error.
- **Botón «+» (Nueva conexión):** en el extremo derecho de la barra de herramientas.
- **Título:** sin conexión abierta, la ventana no muestra título. Con una conexión abierta, muestra
  su nombre.
- **Sección «Dispositivos Android»:** debajo de las conexiones, separada por una línea, aparece
  mientras haya algún móvil Android conectado por USB (ver [§3](#moviles-android-usb)).
- **Detalle:** el explorador de archivos (FTP, SFTP, WebDAV, WebDAVS, S3 y Android) o el terminal
  (SSH) de la conexión seleccionada. Mientras conecta o si falla, muestra el estado y los datos de la conexión.
- **Interruptor «Mostrar en Finder»:** al pie de la barra lateral (ver [§8](#_8-integracion-con-finder)).

La interfaz usa los colores del sistema: se adapta sola al modo claro u oscuro y al color de acento
que elijas en Ajustes del Sistema.

## 3. Conexiones guardadas

### Crear una conexión

1. Pulsa **+** en la barra de herramientas (o **Nueva conexión…** si aún no tienes ninguna).
2. Rellena los campos:

| Campo | Descripción |
|---|---|
| **Nombre** | Identifica la máquina. Debe ser único: no se distinguen mayúsculas ni acentos, así que «Producción» y «produccion» se consideran iguales. |
| **Protocolo** | FTP, SFTP, WebDAV, WebDAVS, S3 o SSH. |
| **Servidor** | Nombre o IP, sin protocolo ni ruta (`ejemplo.com`, `192.168.1.10`). |
| **Puerto** | Opcional. Si lo dejas vacío, se usa el del protocolo: FTP 21, SFTP/SSH 22, WebDAV 80, WebDAVS 443 y S3 443 (80 con HTTP). |
| **Carpeta inicial** | Opcional, y no aplica a SSH. Si la dejas vacía, se abre tu carpeta de inicio en el servidor. |
| **Usuario** | Tu usuario remoto. En FTP, vacío significa acceso anónimo. En S3 se llama **ID de clave de acceso**. |
| **Autenticación** | En SFTP y SSH, **Contraseña** o **Clave privada** (ver [§7](#_7-seguridad-contrasenas-claves-y-servidores)). |
| **Contraseña / Frase de la clave** | Opcional. Se guarda en el llavero de macOS. En S3 se llama **Clave secreta** y es obligatoria. |
| **Mostrar en Finder** | Solo en FTP, SFTP, WebDAV, WebDAVS y S3. Viene marcado por defecto. |

3. Pulsa **Añadir**.

### Conexiones S3 (Amazon S3, MinIO y compatibles)

Una conexión S3 tiene además estos campos:

| Campo | Descripción |
|---|---|
| **Servidor** | El endpoint, sin `https://`. En AWS, el de la región del bucket (`s3.eu-west-1.amazonaws.com`); en MinIO, el de tu servidor (`s3.ejemplo.com`). |
| **Región** | La de la firma. Por defecto `us-east-1`, que es la que usa MinIO si no se ha configurado otra. En AWS, la región del bucket (`eu-west-1`…). |
| **Bucket** | Opcional. Si lo indicas, la conexión se abre dentro de él y no sale de él. Si lo dejas vacío, la raíz muestra **todos tus buckets** como carpetas. |
| **Carpeta inicial** | Opcional: una carpeta dentro del bucket (o `/bucket/carpeta` si no indicas bucket). |
| **ID de clave de acceso** y **Clave secreta** | Las credenciales de S3. La clave secreta se guarda en el llavero y nunca se envía: cada petición lleva solo una firma (Signature V4). |
| **Usar HTTP sin cifrar** | Desactivado por defecto (HTTPS). Actívalo solo para un MinIO en una red de confianza: los archivos viajan sin cifrar. |
| **Direcciones** | **Automático** (recomendado): `bucket.servidor` en AWS y `servidor/bucket` en MinIO y el resto. Puedes forzar uno u otro si tu proveedor lo necesita. |

Con la clave de acceso basta con los permisos sobre los buckets que uses. Sin bucket en la conexión,
además necesita permiso para listar los buckets (`s3:ListAllMyBuckets`).

No hay límite en el número de conexiones.

### Abrir, editar y eliminar

- **Abrir:** haz clic sobre la conexión en la barra lateral, o usa **Conectar** en su menú contextual
  (clic secundario). Si ya está abierta, solo se muestra.
- **Desconectar:** botón ⏏︎ de la barra de herramientas.
- **Editar:** menú contextual → **Editar…**. Si dejas la contraseña vacía, se conserva la guardada.
  Para borrarla, activa **Olvidar la contraseña guardada**.
- **Eliminar:** menú contextual → **Eliminar…**. También se borra su contraseña del llavero.
- **Mostrar en Finder:** menú contextual. Aparece si la integración está activa y la conexión está
  visible en Finder.
- **Si la conexión falla:** se muestra el motivo y el botón **Conectar** para reintentar.

### Móviles Android (USB)

macOS no sabe abrir por sí solo los archivos de un móvil Android. File Transfer sí, por USB y sin
configurar nada:

1. Conecta el móvil al Mac con un cable USB y desbloquéalo.
2. En el aviso de USB del móvil, elige **Transferencia de archivos** (o «Transferir archivos»). Si
   no ves el aviso, desliza hacia abajo desde arriba y toca la notificación del USB.
3. En la barra lateral, debajo de tus conexiones, aparece una línea y la sección **Dispositivos
   Android** con el móvil: su nombre (el que tiene en sus ajustes) y su modelo.
4. Haz clic en él para abrirlo.

- La sección solo aparece mientras haya algún móvil conectado. Al desconectar el cable, el móvil
  desaparece y su sesión se cierra.
- Los móviles **no se guardan** como conexiones ni aparecen en Finder (en esta versión).
- La raíz muestra cada almacenamiento como una carpeta: **Almacenamiento interno** y, si el móvil
  tiene, la **tarjeta SD**.

## 4. Explorador de archivos (FTP, SFTP, WebDAV, WebDAVS, S3, Android)

### Navegar

- **Doble clic** en una carpeta, o **⌘↓** / **⌘O**, para entrar.
- **⌘↑** o el botón ↑ para ir a la carpeta superior. **‹ ›** para ir atrás y adelante.
- La **barra de ruta** superior permite saltar a cualquier carpeta anterior.
- **⌘R** o ⟳ para actualizar.

### Operaciones

| Acción | Cómo |
|---|---|
| Nueva carpeta | ⇧⌘N, el botón 📁+ o el menú contextual |
| Renombrar | ↩︎ sobre el elemento, o menú contextual → **Renombrar…** |
| Eliminar | ⌘⌫ o ⌦, el botón 🗑 o el menú contextual. Pide confirmación y no se puede deshacer. |
| Subir | Arrastra archivos o carpetas desde Finder, usa el botón **Subir…** o el menú contextual → **Subir archivos…**, o ⌘C en Finder y ⌘V en la aplicación |
| Descargar | Arrastra a Finder o al Escritorio, usa el botón **Descargar…** o el menú contextual → **Descargar en…** |
| Mover | Arrastra dentro del explorador a otra carpeta de la misma conexión |
| Copiar y pegar | ⌘C y ⌘V dentro de una conexión o **entre dos conexiones abiertas** |
| Abrir un archivo | Doble clic. Se descarga una copia temporal y se abre con su aplicación predeterminada. |

**Reglas importantes:**
- **Nunca se sobrescribe nada en silencio.** Si en el destino ya existe un elemento con el mismo
  nombre, el nuevo se guarda con un nombre libre («informe 2.pdf»), como «Conservar ambos» en
  Finder. Renombrar a un nombre que ya existe da error.
- **Los cambios en un archivo abierto con doble clic no se suben solos:** es una copia local. Para
  subirla, arrástrala de nuevo al explorador.
- **No se puede pegar en Finder lo copiado en la aplicación,** porque Finder no acepta archivos remotos
  desde el portapapeles. Usa arrastrar y soltar o **Descargar en…**.
- **WebDAV** y **S3** copian directamente en el servidor. En el resto de protocolos, una copia pasa
  por una carpeta temporal del Mac.

### Detalles por protocolo

- **FTP:** modo pasivo, compatible con NAT. **Sin cifrado:** la contraseña viaja en claro. Úsalo
  solo en redes de confianza; si el servidor lo permite, mejor SFTP.
- **SFTP:** cifrado por SSH, con autenticación por contraseña o clave.
- **WebDAV / WebDAVS:** WebDAVS usa HTTPS con la validación de certificados del sistema, así que se
  rechazan los certificados autofirmados que no estén instalados y marcados como de confianza en el
  llavero.
- **S3:**
  - **Carpetas.** S3 no tiene carpetas de verdad: son prefijos de los nombres (`fotos/2026/playa.jpg`).
    La aplicación las muestra como carpetas normales. Al crear una carpeta vacía, guarda un objeto
    marcador (`fotos/2026/`) para que se vea aunque no tenga nada.
  - **Renombrar o mover una carpeta** copia cada objeto con su nombre nuevo y después borra los
    originales. Con muchos objetos puede tardar.
  - **Eliminar una carpeta** borra todos los objetos que empiezan por su prefijo.
  - **Archivos grandes.** A partir de 64 MB se suben por partes, con progreso continuo. Si la subida
    falla o la cancelas, se descartan las partes subidas.
  - **Límites:**
    - no se pueden crear, renombrar ni borrar buckets desde la aplicación;
    - en la raíz de los buckets no se pueden subir archivos;
    - los objetos de más de 5 GB no se pueden renombrar, mover ni copiar dentro del servidor (sí
      descargar y volver a subir).
- **Copias entre dos conexiones:** pasan por el Mac y se hacen a la vez tantas como marque el
  límite del **destino** en Ajustes. Si el origen es FTP o un Android, cada copia necesita además su
  propia conexión con el origen, así que no van más rápido que lo que este permita.
- **Android:**
  - Los archivos se transfieren **de uno en uno**: el protocolo del móvil (MTP) no admite varios a la
    vez. Mientras tanto puedes seguir navegando.
  - **Mover** a otra carpeta: muchos móviles (Samsung, por ejemplo) no saben mover por sí solos, así
    que la aplicación copia y después borra el original. Con carpetas grandes puede tardar.
  - No se pueden subir archivos de **4 GB o más**.
  - No se pueden crear archivos ni carpetas en la raíz, fuera de un almacenamiento.

## 5. Transferencias: paralelismo, progreso y listas

Esto se aplica a lo que haces **dentro de la aplicación**. Lo que hagas desde Finder lo gestiona Finder.

### Transferencias en paralelo

- Al subir, descargar o copiar varios archivos (o carpetas), se transfieren **varios archivos a la
  vez**. Primero se crean las carpetas y después se reparten los archivos.
- El número máximo se configura en **Ajustes (⌘,)**, por separado para FTP, SFTP, WebDAV/WebDAVS y
  S3 (ver [§9](#_9-ajustes)).
- **Un error en un archivo no detiene los demás.**
- Crear carpetas, renombrar, mover y eliminar se hacen en orden, fuera de ese límite.

### Barra de estado: progreso y tiempos

Mientras hay transferencias, la barra inferior del explorador muestra:

- la **barra de progreso** conjunta;
- **archivos terminados del total** y cuántos hay en curso;
- **bytes transferidos del total** y la **velocidad**;
- el **tiempo transcurrido** y el **tiempo restante estimado** («Calculando…» durante los primeros
  segundos).

Pasa el ratón por encima para ver el detalle completo. El botón **Cancelar** (ⓧ) cancela todo lo
que está en curso y en espera. Lo ya transferido se queda en el destino.

### Panel «Transferencias»

Ábrelo con **⌥⌘L**, con el botón ⇅ de la barra de herramientas o desde la barra de estado. La aplicación
recuerda si lo dejaste abierto.

- **Pendientes:** primero los archivos en curso, con su progreso, y después los que esperan turno.
  - **Cancelar todo**, a la derecha del título, cancela todos los pendientes. Si quedan 10 archivos o
    más, pide confirmación antes.
  - Para cancelar **un solo archivo**, pasa el ratón por su fila y pulsa ⓧ, o usa **Cancelar** en su
    menú contextual. Si estaba esperando, sale de la cola al momento; si se estaba transfiriendo, se
    corta y empieza el siguiente.
- **Transferidos:** del más reciente al más antiguo, con ✓ **correcto** o ⚠︎ **error**. Los errores
  muestran el motivo, y los cancelados aparecen como error «Cancelado».
- Cada fila indica si es una subida, una descarga o una copia, y su destino. Menú contextual:
  **Mostrar en Finder** (descargas), **Copiar ruta de destino** y **Copiar motivo del error**.
- **Limpiar** vacía la lista de transferidos. La lista dura mientras la conexión esté abierta y
  guarda como máximo los 1000 más recientes.

## 6. Terminal SSH

- Al abrir una conexión **SSH** aparece un terminal completo (xterm, 256 colores). Puedes ejecutar
  **cualquier comando o programa** que permitan los permisos de tu usuario remoto: `top`, `vim`,
  `sudo`, `tmux`, Ctrl‑C…
- La aplicación no filtra ni bloquea nada.
- La ventana se puede redimensionar: el servidor recibe el nuevo tamaño.
- La tecla **Option** funciona como *Meta*.
- Un programa remoto puede **copiar** texto a tu portapapeles (OSC 52), pero **no leerlo**: es una
  protección de privacidad.
- Al cambiar de conexión en la barra lateral, el contenido y el historial se conservan mientras la
  sesión siga abierta.
- Cuando el shell termina (por ejemplo, con `exit`), se muestra el código de salida y los botones
  **Reconectar** y **Cerrar**.

## 7. Seguridad: contraseñas, claves y servidores

- **Contraseñas y frases:** se guardan en el **llavero de macOS**. Nunca se escriben en archivos ni
  en registros.
- **Claves privadas (SFTP y SSH):** elige el archivo de la clave, **no el `.pub`** (por defecto se
  abre `~/.ssh`).
  - Se admiten claves OpenSSH **ed25519** (recomendadas) y **RSA**.
  - Las RSA se firman con `ssh-rsa` (SHA‑1), que OpenSSH 8.8 o posterior rechaza por defecto en el
    servidor. Si te falla una clave RSA, usa ed25519.
  - No se admiten claves ECDSA, `ssh-agent`, `~/.ssh/config` ni el segundo factor
    (`keyboard-interactive`).
- **Claves de servidor:**
  - La primera vez que te conectas a un servidor SFTP o SSH, su clave se registra (*trust on first
    use*).
  - Si más adelante cambia, la conexión **se rechaza** con un aviso de posible suplantación.
  - Si sabes que el servidor se ha reinstalado, pulsa **Confiar en la nueva clave…** y confirma.

## 8. Integración con Finder

Muestra tus conexiones en la barra lateral de Finder, dentro de **Ubicaciones**, en una única
ubicación llamada **File Transfer** que contiene **una carpeta por conexión**. Finder las
trata como un disco en red: puedes abrir, copiar, crear, renombrar, mover y borrar archivos con
Finder, y es Finder quien muestra el progreso.

### Activarla

1. Activa **Mostrar en Finder** al pie de la barra lateral de la aplicación.
2. **Solo la primera vez**, macOS pide autorizar la extensión. Ve a **Ajustes del Sistema → General →
   Ítems de inicio y extensiones**, busca **Proveedores de archivos** y activa **File Transfer**. La aplicación te ofrece abrir ese panel directamente.
3. Abre Finder: en **Ubicaciones** aparece **File Transfer**. Para tener una conexión siempre a
   mano, arrastra su carpeta a **Favoritos**.
4. **La primera vez que abras cada conexión en Finder**, macOS pregunta si
   «AmatFileTransferFileProvider» puede usar la información confidencial guardada en el llavero
   («File Transfer – integración con Finder»). Pulsa **Permitir siempre** (puede pedirte la
   contraseña de tu Mac). Así no vuelve a preguntar por esa conexión.
   - Vuelve a preguntar si eliminas la conexión y la creas de nuevo, o si desactivas y reactivas la
     integración (al desactivarla se borran esos secretos).
   - También pregunta tras instalar una versión nueva de la aplicación que no esté firmada con Developer ID.
   - Cambiar la contraseña de una conexión **no** hace que vuelva a preguntar.

### Qué conexiones aparecen

- Solo las **FTP, SFTP, WebDAV, WebDAVS y S3** que tengan marcado **Mostrar en Finder** en su
  configuración. Las SSH, nunca.
- Si un nombre contiene una `/`, en Finder se muestra como `-`.
- Las altas, bajas, renombres y cambios de visibilidad se reflejan al momento. Si cambias el
  servidor, el usuario, la contraseña o la carpeta inicial de una conexión, la ubicación se regenera.

### Desactivarla

Desactiva **Mostrar en Finder**. La ubicación desaparece y se borran la caché local y los secretos
compartidos con la extensión.

### Requisito de firma

La integración con Finder solo funciona si la aplicación está **firmada con un certificado de Apple**
(Apple Development o Developer ID). En las versiones publicadas sin firma, el interruptor aparece
desactivado y su ayuda lo explica; el resto de la aplicación funciona con normalidad. Para tenerla, compila
la aplicación con tu propio certificado (ver el README).

## 9. Ajustes

Ábrelos con **File Transfer → Ajustes…** en la barra de menús o con **⌘,**. Es una sola ventana:
arriba, el **idioma**; debajo de una línea separadora, los **archivos simultáneos por conexión**. Los
cambios se guardan solos; no hay botón de aceptar. Cierra la ventana con el botón rojo o con **⌘W**.

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/es/settings.png" alt="Ventana de Ajustes de File Transfer: el idioma arriba y, tras una línea, los archivos simultáneos por conexión" />

### Idioma

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/es/settings-language.png" alt="Menú Idioma abierto, con los seis idiomas y Español marcado con una ✓" />

**Idioma** es un menú desplegable con los seis idiomas, por orden alfabético y cada uno escrito en
su propio idioma. El que está en uso lleva una ✓.

Para cambiar el idioma:
1. Haz clic en el menú **Idioma** y elige el nuevo.
2. La aplicación pregunta **«¿Reiniciar la aplicación ahora?»**:
   - **Reiniciar ahora:** File Transfer se cierra y se vuelve a abrir en el idioma nuevo, con tus
     conexiones. Las transferencias en curso se cancelan, así que espera a que terminen si no
     quieres cortarlas.
   - **Más tarde:** sigues trabajando en el idioma actual. Debajo del idioma aparece el aviso «El nuevo
     idioma se aplicará al reiniciar la aplicación» con un botón **Reiniciar ahora**. Si cierras la aplicación y la
     vuelves a abrir, ya sale en el idioma nuevo.
3. Si vuelves a elegir el idioma en uso antes de reiniciar, el aviso desaparece y no hace falta
   reiniciar.

La extensión de Finder toma el idioma nuevo cuando vuelve a arrancar (ver
[§15](#_15-problemas-frecuentes)).

### Archivos simultáneos por conexión

Indica cuántos archivos se transfieren **a la vez en cada conexión** al subir, descargar o copiar
desde la aplicación. Hay una fila por protocolo:

| Ajuste | Valores | Por defecto |
|---|---|---|
| **FTP** | 0–32 (0 = Automático) | 3 |
| **SFTP** | 0–32 (0 = Automático) | 3 |
| **WebDAV y WebDAVS** | 0–32 (0 = Automático) | 3 |
| **S3** | 0–32 (0 = Automático) | 3 |

Para cambiar un límite, pulsa las flechas **▲** (más) y **▼** (menos) a la derecha de su fila. El
número actual se ve a la izquierda de las flechas. Al bajar de 1 se llega a **Automático** (0).

**Automático** transfiere tantos archivos como admita el servidor, hasta 32 por conexión. Cómo se
consigue el paralelismo depende del protocolo:
- **FTP:** cada archivo simultáneo abre una **conexión adicional** con su propio inicio de sesión. La
  conexión principal queda libre para seguir navegando, y las adicionales se cierran al terminar.
  Muchos servidores limitan las conexiones por IP: si no admiten más, los archivos esperan su turno
  en lugar de fallar.
- **SFTP:** reparte los archivos sobre la misma conexión SSH.
- **WebDAV y S3:** usan varias conexiones HTTP. S3 suele admitir bien límites altos (8–16).

Además:
- Los cambios se aplican **al momento** a lo que está en espera, sin reiniciar. Si bajas el límite,
  lo que está en curso termina con normalidad.
- El límite es **por conexión**: dos conexiones FTP abiertas pueden usar cada una el suyo.
- En las **copias entre dos conexiones** manda el límite del **destino** (ver [§4](#detalles-por-protocolo)).
- Los móviles **Android** no tienen ajuste: siempre transfieren de uno en uno, porque su protocolo no
  admite más.
- Estos límites **no afectan a Finder**, que gestiona sus propias copias.

**¿Qué valor elegir?**
- Muchos archivos pequeños (una web, fotos): sube el límite (6–8; 8–16 en S3).
- Pocos archivos grandes: con 2–4 basta; más no suele ir más rápido.
- Un servidor FTP que corta conexiones o da errores de «demasiadas conexiones»: bájalo a 1–2.

### Otros ajustes que se guardan solos

Fuera de esta ventana, la aplicación recuerda:
- si el panel **Transferencias** estaba abierto (⌥⌘L);
- si la **integración con Finder** está activa (interruptor al pie de la barra lateral);
- el tamaño y la posición de las ventanas.

## 10. Menús y atajos de teclado

Además de los menús estándar de macOS:
- **Visualización → Mostrar/Ocultar barra lateral.**
- **Archivo → Nueva pestaña (⌘T):** abre otra pestaña en la misma ventana, como en Finder o en el
  navegador, para tener varias conexiones a la vez. La barra de pestañas aparece sola; ⌘W cierra la
  pestaña y ⌃⇥ pasa a la siguiente. Puedes arrastrar una pestaña fuera para convertirla en ventana.
- **Ayuda → Manual de usuario (⌘?):** abre esta guía dentro de la aplicación, en el idioma que hayas
  elegido. El índice lleva a cada sección y los enlaces externos se abren en el navegador.
- **Ayuda → Acerca de File Transfer:** la versión instalada y el logotipo AMAT. Está en el menú Ayuda,
  después del manual, no en el menú de la aplicación.

| Atajo | Acción |
|---|---|
| ⌘, | Ajustes |
| ⌘T | Nueva pestaña |
| ⌘? | Manual de usuario |
| ⌘↑ | Carpeta superior |
| ⌘↓ / ⌘O | Abrir la carpeta o el archivo seleccionado |
| ↩︎ | Renombrar |
| ⇧⌘N | Nueva carpeta |
| ⌘⌫ / ⌦ | Eliminar |
| ⌘C / ⌘V | Copiar / pegar (también entre conexiones y desde Finder) |
| ⌘R | Actualizar |
| ⌥⌘L | Mostrar u ocultar el panel «Transferencias» |

## 11. Uso desde el Terminal

Para activar o desactivar la integración con Finder sin abrir la ventana (útil en scripts):

```sh
"/Applications/AMATFileTransfer.app/Contents/MacOS/AmatFileTransfer" --finder-integration on   # o off
```

El comando aplica el estado, escribe `finder-integration=on|off` y termina.

## 12. Casos de uso

- **Publicar una web por SFTP:** crea la conexión «Web producción» con tu clave ed25519, abre la
  carpeta `public_html` y arrastra la carpeta `dist` desde Finder. Con el límite SFTP en 6, se
  suben seis archivos a la vez. Revisa en el panel «Transferencias» que todos tienen ✓.
- **Copiar entre dos servidores:** abre «Servidor antiguo» (FTP) y «Servidor nuevo» (SFTP), selecciona
  carpetas en el primero, pulsa ⌘C, cambia al segundo y pulsa ⌘V. Cada archivo se descarga y se sube,
  tantos a la vez como marque el límite del servidor nuevo, que es el destino.
- **Copias de seguridad en S3 o MinIO:** crea una conexión S3 con el bucket de copias, sube carpetas
  enteras arrastrándolas y sube el límite de S3 en Ajustes a 8–16 para que vaya más rápido.
- **Trabajar desde Finder con tu nube WebDAV:** activa «Mostrar en Finder», arrastra la carpeta de
  la conexión a Favoritos y usa Finder, Vista Rápida o cualquier aplicación con los archivos remotos.
- **Administrar un servidor:** abre la conexión SSH «Router» y trabaja con `sudo`, `vim` o `htop`
  como en Terminal. Si el servidor se reinstala, la aplicación te avisará del cambio de clave.
- **Descargar copias de seguridad grandes por FTP:** sube el límite FTP a 4. Si el servidor solo
  acepta 2 conexiones, la aplicación usa 2 y el resto espera, sin errores.

## 13. Dónde se guardan tus datos

| Dato | Ubicación |
|---|---|
| Conexiones (sin contraseñas) | `~/Library/Application Support/AmatFileTransfer/connections.json` |
| Claves de servidor conocidas | `~/Library/Application Support/AmatFileTransfer/known_hosts.json` |
| Contraseñas y frases | Llavero de macOS (Acceso a Llaveros), elementos «File Transfer – conexión» (los creados con la versión 0.1.0 se llaman «AMAT File Transfer – conexión») |
| Preferencias | `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist` |
| Archivos abiertos con doble clic | `~/Library/Caches/AmatFileTransfer/Abiertos` |

Para desinstalar por completo:
1. Desactiva **Mostrar en Finder**.
2. Borra la aplicación y las carpetas anteriores.
3. Opcionalmente, borra en Acceso a Llaveros los elementos «File Transfer» y, si los hay, los de la
   versión 0.1.0, «AMAT File Transfer».

## 14. Migración desde MacFileClient

Si usabas la versión de desarrollo **MacFileClient** (`MFC.app`), la primera vez que abras File Transfer
se copian automáticamente:
- tus conexiones y las claves de servidor conocidas;
- tus contraseñas del llavero. macOS puede preguntarte una vez por cada una si permites el acceso:
  pulsa **Permitir siempre**;
- tus preferencias: límites de transferencia, panel de transferencias e integración con Finder.

Los datos originales **no se borran**, y la migración solo se hace una vez.

Si tenías activa la integración con Finder en `MFC.app`, desactívala allí (o borra `MFC.app`). Si no,
Finder mostrará dos ubicaciones: **MFC** y **File Transfer**. La extensión nueva necesita la
autorización de la primera vez (ver [§8](#_8-integracion-con-finder)).

## 15. Problemas frecuentes

| Problema | Solución |
|---|---|
| «No se puede abrir porque Apple no puede verificar…» al abrir la aplicación | La versión no está firmada con un certificado de Apple Developer. Ver [Instalar una versión sin firmar](./install#gatekeeper). |
| El interruptor «Mostrar en Finder» está desactivado | La aplicación no está firmada con un certificado de Apple (o se ejecuta con `swift run`). Pasa el ratón por encima para ver el motivo. |
| Finder pide permiso para usar el llavero | Es normal la primera vez por cada conexión: pulsa **Permitir siempre**. Si pulsaste **Denegar**, Finder mostrará un error al abrir la carpeta; vuelve a abrirla y elige **Permitir siempre**. |
| Activé Finder pero no aparece la ubicación | Autoriza la extensión en Ajustes del Sistema → General → Ítems de inicio y extensiones → Proveedores de archivos. |
| Finder se queda en «Cargando…» al abrir una conexión | Comprueba que la conexión tiene guardada la contraseña (edítala en la aplicación) y que aceptaste el aviso del llavero con **Permitir siempre**. |
| La aplicación aparece como «AMATFileTransfer» y no como «File Transfer» | Se ha renombrado el `.app`, o Finder muestra todas las extensiones. Devuélvele el nombre `AMATFileTransfer.app`. |
| «Ya existe una conexión llamada…» | Los nombres deben ser únicos, sin distinguir mayúsculas ni acentos. |
| SFTP/SSH: aviso de clave de servidor cambiada | Si el servidor se ha reinstalado, pulsa **Confiar en la nueva clave…**. Si no lo esperabas, no continúes. |
| La clave RSA no funciona | El servidor rechaza `ssh-rsa` (SHA‑1). Genera una clave ed25519: `ssh-keygen -t ed25519`. |
| WebDAVS: error de certificado | El servidor usa un certificado no confiable. Instálalo y márcalo como de confianza en Acceso a Llaveros. |
| S3: «Usuario o contraseña incorrectos» | El ID de la clave de acceso o la clave secreta no son correctos, o la clave está desactivada en el servidor. |
| S3: «La región de la conexión no es la del bucket» | Escribe en **Región** la que indica el mensaje (en AWS, la del bucket). |
| S3: «El bucket está en otra región o servidor» | En AWS, usa como servidor el endpoint de la región del bucket (`s3.<región>.amazonaws.com`). |
| S3: permiso denegado al abrir la conexión sin bucket | La clave no puede listar los buckets. Indica el bucket en la conexión. |
| S3: «La hora de este Mac difiere demasiado…» | La firma caduca a los 15 minutos. Activa la hora automática en Ajustes del Sistema → General → Fecha y hora. |
| S3: no se puede renombrar un archivo enorme | S3 no copia objetos de más de 5 GB de una vez. Descárgalo y súbelo con el nombre nuevo. |
| Android: el móvil no aparece en la barra lateral | Desbloquéalo y elige **Transferencia de archivos** en el aviso de USB. Prueba otro cable: algunos solo cargan. |
| Android: «El móvil está en uso por otro programa del Mac» | Cierra Captura de Imagen, Fotos, Android File Transfer, OpenMTP o MacDroid, y desconecta y vuelve a conectar el móvil. |
| Android: tienes Samsung Smart Switch | Sus extensiones se quedan con el móvil aunque borres la aplicación. Desactívalas en Ajustes del Sistema → General → Ítems de inicio y extensiones → Extensiones → Extensiones de controladores (las de Samsung, de DevGuru). |
| Android: «El móvil no muestra sus archivos» | El móvil está bloqueado o en modo de solo carga. Desbloquéalo, elige **Transferencia de archivos** y pulsa Actualizar (⌘R). |
| Finder sigue en el idioma anterior | La extensión de Finder toma el idioma nuevo al volver a arrancar: desactiva y activa «Mostrar en Finder» o reinicia el Mac. |
| FTP: las transferencias en paralelo van de una en una | El servidor limita las conexiones por IP. Es normal: la aplicación usa las que permite. |
| Los cambios en un archivo abierto con doble clic no llegan al servidor | Es una copia local. Súbela de nuevo arrastrándola al explorador. |
