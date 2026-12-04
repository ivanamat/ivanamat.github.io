---
title: "Guía de uso de File Transfer"
description: "Guía de uso de File Transfer: Cliente nativo de FTP, SFTP, WebDAV y WebDAVS con terminal SSH e integración con Finder."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la app; los cambios se hacen en su repo.
---

# Guía de uso de File Transfer

File Transfer es un cliente nativo de macOS para trabajar con servidores **FTP**, **SFTP**,
**WebDAV** y **WebDAVS**, y para abrir un **terminal SSH** completo. Guarda todas tus conexiones con
un nombre, las abre con un clic y, si quieres, las muestra en Finder como si fueran un disco.

## Índice

1. [Requisitos e instalación](#_1-requisitos-e-instalacion)
2. [La ventana principal](#_2-la-ventana-principal)
3. [Conexiones guardadas](#_3-conexiones-guardadas)
4. [Explorador de archivos](#_4-explorador-de-archivos-ftp-sftp-webdav-webdavs)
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

El archivo de la app se llama `AMATFileTransfer.app`, sin espacios, para que las rutas del Terminal
no necesiten comillas. Finder, el Dock, Launchpad, Spotlight y la barra de menús la muestran como
**File Transfer**. Solo verás el nombre del archivo en el Terminal, en «Obtener información» o
si tienes activado «Mostrar todas las extensiones de archivo» en los ajustes de Finder. No
renombres la app: si lo haces, macOS mostrará el nombre nuevo en lugar de «File Transfer».

## 2. La ventana principal

```
┌──────────────────────────┬──────────────────────────────────────────────┐
│ Conexiones               │  ‹ ›  ↑   /  home  usuario         [+][⇪][⇩]… │
│  ● Producción (SFTP)     │ ┌──────────────────────────────────────────┐ │
│    Copias (FTP)          │ │ Nombre          Fecha de modif.  Tamaño   │ │
│    Nube (WebDAVS)        │ │ 📁 docs                                   │ │
│    Router (SSH)          │ │ 📄 informe.pdf   2,1 MB                   │ │
│                          │ └──────────────────────────────────────────┘ │
│──────────────────────────│ 3 de 10 archivos · 12 MB de 40 MB · 2:05 …   │
│ ⏻ Mostrar en Finder      │                                              │
└──────────────────────────┴──────────────────────────────────────────────┘
```

- **Barra lateral «Conexiones»:** tus conexiones guardadas, por orden alfabético. Cada una muestra
  el protocolo, el servidor y «Finder» si está visible en Finder. La marca de la derecha indica el
  estado: ● verde si está conectada, ◌ si está conectando y ⚠︎ rojo si hubo un error.
- **Botón «+» (Nueva conexión):** en el extremo derecho de la barra de herramientas.
- **Título:** sin conexión abierta, la ventana no muestra título. Con una conexión abierta, muestra
  su nombre.
- **Detalle:** el explorador de archivos (FTP, SFTP, WebDAV y WebDAVS) o el terminal (SSH) de la
  conexión seleccionada. Mientras conecta o si falla, muestra el estado y los datos de la conexión.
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
| **Protocolo** | FTP, SFTP, WebDAV, WebDAVS o SSH. |
| **Servidor** | Nombre o IP, sin protocolo ni ruta (`ejemplo.com`, `192.168.1.10`). |
| **Puerto** | Opcional. Si lo dejas vacío, se usa el del protocolo: FTP 21, SFTP/SSH 22, WebDAV 80 y WebDAVS 443. |
| **Carpeta inicial** | Opcional, y no aplica a SSH. Si la dejas vacía, se abre tu carpeta de inicio en el servidor. |
| **Usuario** | Tu usuario remoto. En FTP, vacío significa acceso anónimo. |
| **Autenticación** | En SFTP y SSH, **Contraseña** o **Clave privada** (ver [§7](#_7-seguridad-contrasenas-claves-y-servidores)). |
| **Contraseña / Frase de la clave** | Opcional. Se guarda en el llavero de macOS. |
| **Mostrar en Finder** | Solo en FTP, SFTP, WebDAV y WebDAVS. Viene marcado por defecto. |

3. Pulsa **Añadir**.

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

## 4. Explorador de archivos (FTP, SFTP, WebDAV, WebDAVS)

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
| Subir | Arrastra archivos o carpetas desde Finder, usa el botón **Subir…** o el menú contextual → **Subir archivos…**, o ⌘C en Finder y ⌘V en la app |
| Descargar | Arrastra a Finder o al Escritorio, usa el botón **Descargar…** o el menú contextual → **Descargar en…** |
| Mover | Arrastra dentro del explorador a otra carpeta de la misma conexión |
| Copiar y pegar | ⌘C y ⌘V dentro de una conexión o **entre dos conexiones abiertas** |
| Abrir un archivo | Doble clic. Se descarga una copia temporal y se abre con su app predeterminada. |

**Reglas importantes:**
- **Nunca se sobrescribe nada en silencio.** Si en el destino ya existe un elemento con el mismo
  nombre, el nuevo se guarda con un nombre libre («informe 2.pdf»), como «Conservar ambos» en
  Finder. Renombrar a un nombre que ya existe da error.
- **Los cambios en un archivo abierto con doble clic no se suben solos:** es una copia local. Para
  subirla, arrástrala de nuevo al explorador.
- **No se puede pegar en Finder lo copiado en la app,** porque Finder no acepta archivos remotos
  desde el portapapeles. Usa arrastrar y soltar o **Descargar en…**.
- **WebDAV** copia directamente en el servidor (`COPY`). En el resto de protocolos, una copia pasa
  por una carpeta temporal del Mac.

### Detalles por protocolo

- **FTP:** modo pasivo, compatible con NAT. **Sin cifrado:** la contraseña viaja en claro. Úsalo
  solo en redes de confianza; si el servidor lo permite, mejor SFTP.
- **SFTP:** cifrado por SSH, con autenticación por contraseña o clave.
- **WebDAV / WebDAVS:** WebDAVS usa HTTPS con la validación de certificados del sistema, así que se
  rechazan los certificados autofirmados que no estén instalados y marcados como de confianza en el
  llavero.

## 5. Transferencias: paralelismo, progreso y listas

Esto se aplica a lo que haces **dentro de la app**. Lo que hagas desde Finder lo gestiona Finder.

### Transferencias en paralelo

- Al subir, descargar o copiar varios archivos (o carpetas), se transfieren **varios archivos a la
  vez**. Primero se crean las carpetas y después se reparten los archivos.
- El número máximo se configura en **Ajustes (⌘,)**, por separado para FTP, SFTP y WebDAV/WebDAVS
  (ver [§9](#_9-ajustes)).
- **Un error en un archivo no detiene los demás.**
- Crear carpetas, renombrar, mover y eliminar se hacen en orden, fuera de ese límite.

### Barra de estado: progreso y tiempos

Mientras hay transferencias, la barra inferior del explorador muestra:

- la **barra de progreso** conjunta;
- **archivos terminados del total** y cuántos hay en curso;
- **bytes transferidos del total** y la **velocidad**;
- el **tiempo transcurrido** y el **tiempo restante estimado** («Calculando…» durante los primeros
  segundos).

Pasa el ratón por encima para ver el detalle completo. El botón ⓧ cancela lo que está en curso y en
espera.

### Panel «Transferencias»

Ábrelo con **⌥⌘L**, con el botón ⇅ de la barra de herramientas o desde la barra de estado. La app
recuerda si lo dejaste abierto.

- **Pendientes:** primero los archivos en curso, con su progreso, y después los que esperan turno.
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
- La app no filtra ni bloquea nada.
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

1. Activa **Mostrar en Finder** al pie de la barra lateral de la app.
2. **Solo la primera vez**, macOS pide autorizar la extensión. Ve a **Ajustes del Sistema → General →
   Ítems de inicio y extensiones**, busca **Proveedores de archivos** y activa **File Transfer**. La app te ofrece abrir ese panel directamente.
3. Abre Finder: en **Ubicaciones** aparece **File Transfer**. Para tener una conexión siempre a
   mano, arrastra su carpeta a **Favoritos**.
4. **La primera vez que abras cada conexión en Finder**, macOS pregunta si
   «AmatFileTransferFileProvider» puede usar la información confidencial guardada en el llavero
   («File Transfer – integración con Finder»). Pulsa **Permitir siempre** (puede pedirte la
   contraseña de tu Mac). Así no vuelve a preguntar por esa conexión.
   - Vuelve a preguntar si eliminas la conexión y la creas de nuevo, o si desactivas y reactivas la
     integración (al desactivarla se borran esos secretos).
   - También pregunta tras instalar una versión nueva de la app que no esté firmada con Developer ID.
   - Cambiar la contraseña de una conexión **no** hace que vuelva a preguntar.

### Qué conexiones aparecen

- Solo las **FTP, SFTP, WebDAV y WebDAVS** que tengan marcado **Mostrar en Finder** en su
  configuración. Las SSH, nunca.
- Si un nombre contiene una `/`, en Finder se muestra como `-`.
- Las altas, bajas, renombres y cambios de visibilidad se reflejan al momento. Si cambias el
  servidor, el usuario, la contraseña o la carpeta inicial de una conexión, la ubicación se regenera.

### Desactivarla

Desactiva **Mostrar en Finder**. La ubicación desaparece y se borran la caché local y los secretos
compartidos con la extensión.

### Requisito de firma

La integración con Finder solo funciona si la app está **firmada con un certificado de Apple**
(Apple Development o Developer ID). En las versiones publicadas sin firma, el interruptor aparece
desactivado y su ayuda lo explica; el resto de la app funciona con normalidad. Para tenerla, compila
la app con tu propio certificado (ver el README).

## 9. Ajustes

Abre **File Transfer → Ajustes…** (⌘,).

| Ajuste | Valores | Por defecto |
|---|---|---|
| Archivos simultáneos por conexión: **FTP** | 0–32 (0 = Automático) | 3 |
| Archivos simultáneos por conexión: **SFTP** | 0–32 (0 = Automático) | 3 |
| Archivos simultáneos por conexión: **WebDAV / WebDAVS** | 0–32 (0 = Automático) | 3 |

**Automático** transfiere tantos archivos como admita el servidor, hasta 32 por conexión. Cómo se
consigue el paralelismo depende del protocolo:
- **FTP:** cada archivo simultáneo abre una **conexión adicional** con su propio inicio de sesión. La
  conexión principal queda libre para seguir navegando, y las adicionales se cierran al terminar.
  Muchos servidores limitan las conexiones por IP: si no admiten más, los archivos esperan su turno
  en lugar de fallar.
- **SFTP:** reparte los archivos sobre la misma conexión SSH.
- **WebDAV:** usa varias conexiones HTTP.

Los cambios se aplican al momento a lo que está en espera. Si bajas el límite, lo que está en curso
termina con normalidad. El límite es por conexión: dos conexiones FTP abiertas pueden usar cada una
el suyo.

## 10. Menús y atajos de teclado

Además de los menús estándar de macOS:
- **Visualización → Mostrar/Ocultar barra lateral.**
- **Ayuda → Acerca de File Transfer:** la versión instalada y el icono. Está en el menú Ayuda, no
  en el menú de la app.

| Atajo | Acción |
|---|---|
| ⌘, | Ajustes |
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
  carpetas en el primero, pulsa ⌘C, cambia al segundo y pulsa ⌘V. Cada archivo se descarga y se sube
  respetando los límites de cada conexión.
- **Trabajar desde Finder con tu nube WebDAV:** activa «Mostrar en Finder», arrastra la carpeta de
  la conexión a Favoritos y usa Finder, Vista Rápida o cualquier app con los archivos remotos.
- **Administrar un servidor:** abre la conexión SSH «Router» y trabaja con `sudo`, `vim` o `htop`
  como en Terminal. Si el servidor se reinstala, la app te avisará del cambio de clave.
- **Descargar copias de seguridad grandes por FTP:** sube el límite FTP a 4. Si el servidor solo
  acepta 2 conexiones, la app usa 2 y el resto espera, sin errores.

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
2. Borra la app y las carpetas anteriores.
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
| «No se puede abrir porque Apple no puede verificar…» al abrir la app | La versión no está firmada con un certificado de Apple Developer. Ver [Instalar una versión sin firmar](./install#gatekeeper). |
| El interruptor «Mostrar en Finder» está desactivado | La app no está firmada con un certificado de Apple (o se ejecuta con `swift run`). Pasa el ratón por encima para ver el motivo. |
| Finder pide permiso para usar el llavero | Es normal la primera vez por cada conexión: pulsa **Permitir siempre**. Si pulsaste **Denegar**, Finder mostrará un error al abrir la carpeta; vuelve a abrirla y elige **Permitir siempre**. |
| Activé Finder pero no aparece la ubicación | Autoriza la extensión en Ajustes del Sistema → General → Ítems de inicio y extensiones → Proveedores de archivos. |
| Finder se queda en «Cargando…» al abrir una conexión | Comprueba que la conexión tiene guardada la contraseña (edítala en la app) y que aceptaste el aviso del llavero con **Permitir siempre**. |
| La app aparece como «AMATFileTransfer» y no como «File Transfer» | Se ha renombrado el `.app`, o Finder muestra todas las extensiones. Devuélvele el nombre `AMATFileTransfer.app`. |
| «Ya existe una conexión llamada…» | Los nombres deben ser únicos, sin distinguir mayúsculas ni acentos. |
| SFTP/SSH: aviso de clave de servidor cambiada | Si el servidor se ha reinstalado, pulsa **Confiar en la nueva clave…**. Si no lo esperabas, no continúes. |
| La clave RSA no funciona | El servidor rechaza `ssh-rsa` (SHA‑1). Genera una clave ed25519: `ssh-keygen -t ed25519`. |
| WebDAVS: error de certificado | El servidor usa un certificado no confiable. Instálalo y márcalo como de confianza en Acceso a Llaveros. |
| FTP: las transferencias en paralelo van de una en una | El servidor limita las conexiones por IP. Es normal: la app usa las que permite. |
| Los cambios en un archivo abierto con doble clic no llegan al servidor | Es una copia local. Súbela de nuevo arrastrándola al explorador. |
