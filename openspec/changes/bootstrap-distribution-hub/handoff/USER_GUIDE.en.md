# File Transfer user guide

> Living document. It must be updated every time a feature is added or changed (see
> `openspec/AGENTS.md` §3). It reflects the version in the repository's `VERSION` file.

File Transfer is a native macOS client for working with **FTP**, **SFTP**, **WebDAV** and
**WebDAVS** servers, and for opening a full **SSH terminal**. It saves all your connections with a
name, opens them with one click and, if you like, shows them in Finder as if they were a disk.

> [!NOTE]
> The app's interface is currently available in **Spanish** only; a version that lets you choose
> English will be released soon. In this guide, the app's buttons and menus are written as they
> appear on screen, in Spanish, followed by their meaning in English: **Mostrar en Finder** (*Show
> in Finder*).

## Contents

1. [Requirements and installation](#1-requirements-and-installation)
2. [The main window](#2-the-main-window)
3. [Saved connections](#3-saved-connections)
4. [File browser](#4-file-browser-ftp-sftp-webdav-webdavs)
5. [Transfers: parallelism, progress and lists](#5-transfers-parallelism-progress-and-lists)
6. [SSH terminal](#6-ssh-terminal)
7. [Security: passwords, keys and servers](#7-security-passwords-keys-and-servers)
8. [Finder integration](#8-finder-integration)
9. [Settings](#9-settings)
10. [Menus and keyboard shortcuts](#10-menus-and-keyboard-shortcuts)
11. [Using it from Terminal](#11-using-it-from-terminal)
12. [Use cases](#12-use-cases)
13. [Where your data is stored](#13-where-your-data-is-stored)
14. [Migrating from MacFileClient](#14-migrating-from-macfileclient)
15. [Troubleshooting](#15-troubleshooting)

---

## 1. Requirements and installation

- macOS 15 Sequoia or later, on a Mac with Apple Silicon or Intel.
- To install a published release or build it from source, follow the [README](../../README.md):
  - [Install a published release](../../README.md#instalar-una-versión-publicada)
  - [Install an unsigned release](../../README.md#instalar-una-versión-sin-firmar)
  - [Build from source](../../README.md#compilar-e-instalar-desde-el-código)

The app file is named `AMATFileTransfer.app`, without spaces, so that Terminal paths need no
quotes. Finder, the Dock, Launchpad, Spotlight and the menu bar show it as **File Transfer**. You
will only see the file name in Terminal, in "Get Info" or if "Show all filename extensions" is turned
on in Finder settings. Do not rename the app: if you do, macOS will show the new name instead of
"File Transfer".

## 2. The main window

```
┌──────────────────────────┬──────────────────────────────────────────────┐
│ Conexiones               │  ‹ ›  ↑   /  home  user            [+][⇪][⇩]… │
│  ● Production (SFTP)     │ ┌──────────────────────────────────────────┐ │
│    Backups (FTP)         │ │ Nombre          Fecha de modif.  Tamaño   │ │
│    Cloud (WebDAVS)       │ │ 📁 docs                                   │ │
│    Router (SSH)          │ │ 📄 report.pdf    2.1 MB                   │ │
│                          │ └──────────────────────────────────────────┘ │
│──────────────────────────│ 3 de 10 archivos · 12 MB de 40 MB · 2:05 …   │
│ ⏻ Mostrar en Finder      │                                              │
└──────────────────────────┴──────────────────────────────────────────────┘
```

- **"Conexiones" sidebar** (*Connections*): your saved connections, in alphabetical order. Each one
  shows the protocol, the server and "Finder" if it is visible in Finder. The mark on the right shows
  its state: a green ● when connected, ◌ while connecting and a red ⚠︎ if there was an error.
- **"+" button** (**Nueva conexión**, *New connection*): at the right end of the toolbar.
- **Title:** with no connection open, the window shows no title. With a connection open, it shows its
  name.
- **Detail:** the file browser (FTP, SFTP, WebDAV and WebDAVS) or the terminal (SSH) of the selected
  connection. While connecting, or if it fails, it shows the state and the connection details.
- **"Mostrar en Finder" switch** (*Show in Finder*): at the bottom of the sidebar (see
  [§8](#8-finder-integration)).

The interface uses the system colors: it adapts automatically to light or dark mode and to the
accent color you choose in System Settings.

## 3. Saved connections

### Create a connection

1. Click **+** in the toolbar (or **Nueva conexión…**, *New connection…*, if you have none yet).
2. Fill in the fields:

| Field | Description |
|---|---|
| **Nombre** (*Name*) | Identifies the machine. It must be unique: case and accents are ignored, so "Producción" and "produccion" are considered the same. |
| **Protocolo** (*Protocol*) | FTP, SFTP, WebDAV, WebDAVS or SSH. |
| **Servidor** (*Server*) | Host name or IP, without protocol or path (`example.com`, `192.168.1.10`). |
| **Puerto** (*Port*) | Optional. If empty, the protocol's default is used: FTP 21, SFTP/SSH 22, WebDAV 80 and WebDAVS 443. |
| **Carpeta inicial** (*Initial folder*) | Optional, and not used for SSH. If empty, your home folder on the server opens. |
| **Usuario** (*User*) | Your remote user. In FTP, empty means anonymous access. |
| **Autenticación** (*Authentication*) | In SFTP and SSH, **Contraseña** (*Password*) or **Clave privada** (*Private key*) (see [§7](#7-security-passwords-keys-and-servers)). |
| **Contraseña / Frase de la clave** (*Password / Key passphrase*) | Optional. It is stored in the macOS keychain. |
| **Mostrar en Finder** (*Show in Finder*) | FTP, SFTP, WebDAV and WebDAVS only. Checked by default. |

3. Click **Añadir** (*Add*).

There is no limit on the number of connections.

### Open, edit and delete

- **Open:** click the connection in the sidebar, or use **Conectar** (*Connect*) in its context menu
  (secondary click). If it is already open, it is just shown.
- **Disconnect:** the ⏏︎ button in the toolbar.
- **Edit:** context menu → **Editar…** (*Edit…*). If you leave the password empty, the saved one is
  kept. To delete it, turn on **Olvidar la contraseña guardada** (*Forget the saved password*).
- **Delete:** context menu → **Eliminar…** (*Delete…*). Its password is also removed from the
  keychain.
- **Show in Finder:** context menu. It appears when the integration is on and the connection is
  visible in Finder.
- **If the connection fails:** the reason is shown, with a **Conectar** (*Connect*) button to retry.

## 4. File browser (FTP, SFTP, WebDAV, WebDAVS)

### Navigate

- **Double-click** a folder, or press **⌘↓** / **⌘O**, to open it.
- **⌘↑** or the ↑ button to go to the parent folder. **‹ ›** to go back and forward.
- The **path bar** at the top lets you jump to any previous folder.
- **⌘R** or ⟳ to refresh.

### Operations

| Action | How |
|---|---|
| New folder | ⇧⌘N, the 📁+ button or the context menu |
| Rename | ↩︎ on the item, or context menu → **Renombrar…** (*Rename…*) |
| Delete | ⌘⌫ or ⌦, the 🗑 button or the context menu. It asks for confirmation and cannot be undone. |
| Upload | Drag files or folders from Finder, use the **Subir…** (*Upload…*) button or the context menu → **Subir archivos…** (*Upload files…*), or ⌘C in Finder and ⌘V in the app |
| Download | Drag to Finder or to the Desktop, use the **Descargar…** (*Download…*) button or the context menu → **Descargar en…** (*Download to…*) |
| Move | Drag within the browser to another folder of the same connection |
| Copy and paste | ⌘C and ⌘V within a connection or **between two open connections** |
| Open a file | Double-click. A temporary copy is downloaded and opened with its default app. |

**Important rules:**
- **Nothing is ever overwritten silently.** If an item with the same name already exists at the
  destination, the new one is saved with a free name ("report 2.pdf"), like "Keep Both" in Finder.
  Renaming to a name that already exists gives an error.
- **Changes to a file opened with a double-click are not uploaded automatically:** it is a local
  copy. To upload it, drag it back into the browser.
- **You cannot paste in Finder what you copied in the app,** because Finder does not accept remote
  files from the clipboard. Use drag and drop or **Descargar en…** (*Download to…*).
- **WebDAV** copies directly on the server (`COPY`). With the other protocols, a copy goes through a
  temporary folder on the Mac.

### Protocol details

- **FTP:** passive mode, NAT friendly. **No encryption:** the password is sent in clear text. Only use
  it on trusted networks; if the server supports it, SFTP is better.
- **SFTP:** encrypted over SSH, with password or key authentication.
- **WebDAV / WebDAVS:** WebDAVS uses HTTPS with the system's certificate validation, so self-signed
  certificates are rejected unless they are installed and marked as trusted in the keychain.

## 5. Transfers: parallelism, progress and lists

This applies to what you do **inside the app**. What you do from Finder is handled by Finder.

### Parallel transfers

- When you upload, download or copy several files (or folders), **several files are transferred at
  the same time**. Folders are created first, and then the files are distributed.
- The maximum is set in **Ajustes** (*Settings*, ⌘,), separately for FTP, SFTP and WebDAV/WebDAVS
  (see [§9](#9-settings)).
- **An error in one file does not stop the others.**
- Creating folders, renaming, moving and deleting run in order, outside that limit.

### Status bar: progress and times

While there are transfers, the browser's bottom bar shows:

- the overall **progress bar**;
- **files finished out of the total** and how many are in progress;
- **bytes transferred out of the total** and the **speed**;
- the **elapsed time** and the **estimated remaining time** ("Calculando…", *Calculating…*, during
  the first seconds).

Hover over it to see the full detail. The ⓧ button cancels what is in progress and waiting.

### "Transferencias" panel (*Transfers*)

Open it with **⌥⌘L**, with the ⇅ button in the toolbar or from the status bar. The app remembers
whether you left it open.

- **Pendientes** (*Pending*): first the files in progress, with their progress, and then those
  waiting their turn.
- **Transferidos** (*Transferred*): from newest to oldest, with ✓ **success** or ⚠︎ **error**.
  Errors show the reason, and cancelled ones appear as the error "Cancelado" (*Cancelled*).
- Each row shows whether it is an upload, a download or a copy, and its destination. Context menu:
  **Mostrar en Finder** (*Show in Finder*, downloads), **Copiar ruta de destino** (*Copy destination
  path*) and **Copiar motivo del error** (*Copy error reason*).
- **Limpiar** (*Clear*) empties the transferred list. The list lasts while the connection is open and
  keeps at most the 1000 most recent items.

## 6. SSH terminal

- Opening an **SSH** connection shows a full terminal (xterm, 256 colors). You can run **any command
  or program** your remote user's permissions allow: `top`, `vim`, `sudo`, `tmux`, Ctrl-C…
- The app does not filter or block anything.
- The window can be resized: the server receives the new size.
- The **Option** key works as *Meta*.
- A remote program can **copy** text to your clipboard (OSC 52), but **not read it**: this is a
  privacy protection.
- When you switch connections in the sidebar, the content and history are kept while the session
  stays open.
- When the shell exits (for example, with `exit`), the exit code is shown with the **Reconectar**
  (*Reconnect*) and **Cerrar** (*Close*) buttons.

## 7. Security: passwords, keys and servers

- **Passwords and passphrases:** they are stored in the **macOS keychain**. They are never written to
  files or logs.
- **Private keys (SFTP and SSH):** choose the key file, **not the `.pub`** (`~/.ssh` opens by
  default).
  - OpenSSH **ed25519** (recommended) and **RSA** keys are supported.
  - RSA keys are signed with `ssh-rsa` (SHA-1), which OpenSSH 8.8 or later rejects by default on the
    server. If an RSA key fails, use ed25519.
  - ECDSA keys, `ssh-agent`, `~/.ssh/config` and second factors (`keyboard-interactive`) are not
    supported.
- **Server keys:**
  - The first time you connect to an SFTP or SSH server, its key is recorded (*trust on first use*).
  - If it changes later, the connection **is refused** with a warning about possible impersonation.
  - If you know the server has been reinstalled, click **Confiar en la nueva clave…** (*Trust the
    new key…*) and confirm.

## 8. Finder integration

It shows your connections in the Finder sidebar, under **Locations**, in a single location called
**File Transfer** that contains **one folder per connection**. Finder treats them like a network
disk: you can open, copy, create, rename, move and delete files with Finder, and Finder shows the
progress.

### Turn it on

1. Turn on **Mostrar en Finder** (*Show in Finder*) at the bottom of the app's sidebar.
2. **The first time only**, macOS asks you to allow the extension. Go to **System Settings → General →
   Login Items & Extensions**, find **File Providers** and turn on **File Transfer**. The app offers
   to open that panel for you.
3. Open Finder: **File Transfer** appears under **Locations**. To keep a connection always at hand,
   drag its folder to **Favorites**.
4. **The first time you open each connection in Finder**, macOS asks whether
   "AmatFileTransferFileProvider" may use the confidential information stored in the keychain ("File
   Transfer – integración con Finder"). Click **Always Allow** (it may ask for your Mac's password).
   It will not ask again for that connection.
   - It asks again if you delete the connection and create it again, or if you turn the integration
     off and on again (turning it off deletes those secrets).
   - It also asks after installing a new version of the app that is not signed with a Developer ID.
   - Changing a connection's password does **not** make it ask again.

### Which connections appear

- Only **FTP, SFTP, WebDAV and WebDAVS** connections with **Mostrar en Finder** (*Show in Finder*)
  checked in their settings. SSH connections, never.
- If a name contains a `/`, Finder shows it as `-`.
- New, deleted and renamed connections and visibility changes are reflected immediately. If you
  change a connection's server, user, password or initial folder, the location is regenerated.

### Turn it off

Turn off **Mostrar en Finder** (*Show in Finder*). The location disappears, and the local cache and
the secrets shared with the extension are deleted.

### Signing requirement

Finder integration only works if the app is **signed with an Apple certificate** (Apple Development
or Developer ID). In releases published without that signature, the switch appears disabled and its
help text explains why; the rest of the app works normally. To get it, build the app with your own
certificate (see the README).

## 9. Settings

Open **File Transfer → Ajustes…** (*Settings…*, ⌘,).

| Setting | Values | Default |
|---|---|---|
| Simultaneous files per connection: **FTP** | 0–32 (0 = Automatic) | 3 |
| Simultaneous files per connection: **SFTP** | 0–32 (0 = Automatic) | 3 |
| Simultaneous files per connection: **WebDAV / WebDAVS** | 0–32 (0 = Automatic) | 3 |

**Automático** (*Automatic*) transfers as many files as the server allows, up to 32 per connection.
How parallelism is achieved depends on the protocol:
- **FTP:** each simultaneous file opens an **additional connection** with its own login. The main
  connection stays free so you can keep browsing, and the additional ones close when they finish.
  Many servers limit connections per IP: if no more are allowed, files wait their turn instead of
  failing.
- **SFTP:** spreads the files over the same SSH connection.
- **WebDAV:** uses several HTTP connections.

Changes apply immediately to what is waiting. If you lower the limit, what is in progress finishes
normally. The limit is per connection: two open FTP connections can each use their own.

## 10. Menus and keyboard shortcuts

In addition to the standard macOS menus:
- **Visualización → Mostrar/Ocultar barra lateral** (*View → Show/Hide Sidebar*).
- **Ayuda → Acerca de File Transfer** (*Help → About File Transfer*): the installed version and the
  icon. It is in the Help menu, not in the app menu.

| Shortcut | Action |
|---|---|
| ⌘, | Settings |
| ⌘↑ | Parent folder |
| ⌘↓ / ⌘O | Open the selected folder or file |
| ↩︎ | Rename |
| ⇧⌘N | New folder |
| ⌘⌫ / ⌦ | Delete |
| ⌘C / ⌘V | Copy / paste (also between connections and from Finder) |
| ⌘R | Refresh |
| ⌥⌘L | Show or hide the "Transferencias" (*Transfers*) panel |

## 11. Using it from Terminal

To turn the Finder integration on or off without opening the window (useful in scripts):

```sh
"/Applications/AMATFileTransfer.app/Contents/MacOS/AmatFileTransfer" --finder-integration on   # or off
```

The command applies the state, prints `finder-integration=on|off` and exits.

## 12. Use cases

- **Publish a website over SFTP:** create the connection "Web production" with your ed25519 key, open
  the `public_html` folder and drag the `dist` folder from Finder. With the SFTP limit at 6, six files
  are uploaded at a time. Check in the "Transferencias" (*Transfers*) panel that they all have ✓.
- **Copy between two servers:** open "Old server" (FTP) and "New server" (SFTP), select folders in the
  first one, press ⌘C, switch to the second one and press ⌘V. Each file is downloaded and uploaded
  within each connection's limits.
- **Work from Finder with your WebDAV cloud:** turn on "Mostrar en Finder" (*Show in Finder*), drag the
  connection's folder to Favorites and use Finder, Quick Look or any app with the remote files.
- **Manage a server:** open the SSH connection "Router" and work with `sudo`, `vim` or `htop` as in
  Terminal. If the server is reinstalled, the app will warn you about the key change.
- **Download large backups over FTP:** raise the FTP limit to 4. If the server only accepts 2
  connections, the app uses 2 and the rest wait, without errors.

## 13. Where your data is stored

| Data | Location |
|---|---|
| Connections (without passwords) | `~/Library/Application Support/AmatFileTransfer/connections.json` |
| Known server keys | `~/Library/Application Support/AmatFileTransfer/known_hosts.json` |
| Passwords and passphrases | macOS keychain (Keychain Access), items "File Transfer – conexión" (those created with version 0.1.0 are named "AMAT File Transfer – conexión") |
| Preferences | `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist` |
| Files opened with a double-click | `~/Library/Caches/AmatFileTransfer/Abiertos` |

To uninstall completely:
1. Turn off **Mostrar en Finder** (*Show in Finder*).
2. Delete the app and the folders above.
3. Optionally, delete the "File Transfer" items in Keychain Access and, if there are any, those of
   version 0.1.0, "AMAT File Transfer".

## 14. Migrating from MacFileClient

If you used the development version **MacFileClient** (`MFC.app`), the first time you open File
Transfer the following are copied automatically:
- your connections and the known server keys;
- your keychain passwords. macOS may ask you once for each one whether to allow access: click
  **Always Allow**;
- your preferences: transfer limits, transfers panel and Finder integration.

The original data **is not deleted**, and the migration only happens once.

If you had the Finder integration turned on in `MFC.app`, turn it off there (or delete `MFC.app`).
Otherwise, Finder will show two locations: **MFC** and **File Transfer**. The new extension needs the
first-time authorization (see [§8](#8-finder-integration)).

## 15. Troubleshooting

| Problem | Solution |
|---|---|
| "Cannot be opened because Apple cannot check it for malicious software" when opening the app | The release is not signed with an Apple Developer certificate. See [Install an unsigned release](../../README.md#instalar-una-versión-sin-firmar). |
| The "Mostrar en Finder" (*Show in Finder*) switch is disabled | The app is not signed with an Apple certificate (or it runs with `swift run`). Hover over it to see why. |
| Finder asks for permission to use the keychain | This is normal the first time for each connection: click **Always Allow**. If you clicked **Deny**, Finder will show an error when opening the folder; open it again and choose **Always Allow**. |
| I turned on Finder but the location does not appear | Allow the extension in System Settings → General → Login Items & Extensions → File Providers. |
| Finder stays on "Loading…" when opening a connection | Check that the connection has its password saved (edit it in the app) and that you accepted the keychain prompt with **Always Allow**. |
| The app appears as "AMATFileTransfer" instead of "File Transfer" | The `.app` has been renamed, or Finder shows all extensions. Rename it back to `AMATFileTransfer.app`. |
| "Ya existe una conexión llamada…" (*A connection named… already exists*) | Names must be unique, ignoring case and accents. |
| SFTP/SSH: server key changed warning | If the server has been reinstalled, click **Confiar en la nueva clave…** (*Trust the new key…*). If you did not expect it, do not continue. |
| The RSA key does not work | The server rejects `ssh-rsa` (SHA-1). Generate an ed25519 key: `ssh-keygen -t ed25519`. |
| WebDAVS: certificate error | The server uses an untrusted certificate. Install it and mark it as trusted in Keychain Access. |
| FTP: parallel transfers run one at a time | The server limits connections per IP. This is normal: the app uses as many as it allows. |
| Changes to a file opened with a double-click do not reach the server | It is a local copy. Upload it again by dragging it into the browser. |
