---
title: "File Transfer user guide"
description: "File Transfer user guide: Native FTP, SFTP, WebDAV, WebDAVS and S3 client with an SSH terminal, Android phones and Finder integration."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la app; los cambios se hacen en su repo.
---

# File Transfer user guide

File Transfer is a native macOS client for working with **FTP**, **SFTP**, **WebDAV** and
**WebDAVS** servers, with **S3** storage (Amazon S3, MinIO and compatible services), with **Android
phones** connected over USB, and for opening a full **SSH terminal**. It saves all your connections
with a name, opens them with one click and, if you want, shows them in Finder as if they were a disk.

## Contents

1. [Requirements and installation](#_1-requirements-and-installation)
2. [The main window](#_2-the-main-window)
3. [Saved connections](#_3-saved-connections)
4. [File browser](#_4-file-browser-ftp-sftp-webdav-webdavs-s3-android)
5. [Transfers: parallelism, progress and lists](#_5-transfers-parallelism-progress-and-lists)
6. [SSH terminal](#_6-ssh-terminal)
7. [Security: passwords, keys and servers](#_7-security-passwords-keys-and-servers)
8. [Finder integration](#_8-finder-integration)
9. [Settings](#_9-settings)
10. [Menus and keyboard shortcuts](#_10-menus-and-keyboard-shortcuts)
11. [Using it from Terminal](#_11-using-it-from-terminal)
12. [Use cases](#_12-use-cases)
13. [Where your data is stored](#_13-where-your-data-is-stored)
14. [Migrating from MacFileClient](#_14-migrating-from-macfileclient)
15. [Troubleshooting](#_15-troubleshooting)

---

## 1. Requirements and installation

- macOS 15 Sequoia or later, on a Mac with Apple silicon or Intel.
- To install a release or build from source, follow the [README](./install):
  - [Install a published version](./install)
  - [Install an unsigned version](./install#gatekeeper)

The app file is called `AMATFileTransfer.app`, without spaces, so Terminal paths don’t need quotes.
Finder, the Dock, Launchpad, Spotlight and the menu bar show it as **File Transfer**. You will only
see the file name in Terminal, in “Get Info” or if “Show all filename extensions” is turned on in
Finder settings. Don’t rename the app: if you do, macOS will show the new name instead of “File
Transfer”.

### Language

File Transfer is available in **Simplified Chinese** (简体中文), **English**, **French** (Français),
**German** (Deutsch), **Brazilian Portuguese** (Português (Brasil)) and **Spanish** (Español).

- **The first time you open the app** it uses the macOS language (the first one in System Settings →
  General → Language & Region), without asking anything. Until you choose another one in the app’s
  settings, File Transfer follows macOS: if you change the system language, the app uses it the next
  time you open it.
- **If macOS uses a language the app doesn’t have** (for example Catalan, Italian or Traditional
  Chinese), a window appears to choose one. The languages are sorted alphabetically, each written in
  its own language, and Spanish is already selected, highlighted and marked with ✓. Choose one and
  click **Continue**; if it isn’t Spanish, the app restarts by itself to apply it.
- To change it at any time: **Settings → Language** (see [§9](#_9-settings)). A language
  chosen there is saved and no longer follows macOS.
- The language applies to the whole app: menus, windows, error messages, the user manual and the
  messages of the Finder integration.

## 2. The main window

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="File Transfer main window with saved connections in the sidebar (Spanish interface)" width="903" />

- **“Connections” sidebar:** your saved connections, in alphabetical order. Each one shows the
  protocol, the server and “Finder” if it is visible in Finder. The mark on the right shows the
  status: green ● when connected, ◌ while connecting and red ⚠︎ if there was an error.
- **“+” button (New Connection):** at the far right of the toolbar.
- **Title:** with no connection open, the window shows no title. With a connection open, it shows
  its name.
- **“Android Devices” section:** below the connections, behind a divider line, it appears while an
  Android phone is connected over USB (see [§3](#android-phones-usb)).
- **Detail:** the file browser (FTP, SFTP, WebDAV, WebDAVS, S3 and Android) or the terminal (SSH) of
  the selected connection. While connecting, or if it fails, it shows the status and the connection
  details.
- **“Show in Finder” switch:** at the bottom of the sidebar (see [§8](#_8-finder-integration)).

The interface uses system colors: it adapts to light or dark mode and to the accent color you choose
in System Settings.

## 3. Saved connections

### Create a connection

1. Click **+** in the toolbar (or **New Connection…** if you don’t have any yet).
2. Fill in the fields:

| Field | Description |
|---|---|
| **Name** | Identifies the machine. It must be unique: case and accents are ignored, so “Production” and “production” count as the same. |
| **Protocol** | FTP, SFTP, WebDAV, WebDAVS, S3 or SSH. |
| **Server** | Name or IP, without protocol or path (`example.com`, `192.168.1.10`). |
| **Port** | Optional. If empty, the protocol default is used: FTP 21, SFTP/SSH 22, WebDAV 80, WebDAVS 443 and S3 443 (80 with HTTP). |
| **Initial folder** | Optional, and not used for SSH. If empty, your home folder on the server opens. |
| **User** | Your remote user. With FTP, empty means anonymous access. With S3 it is called **Access key ID**. |
| **Authentication** | With SFTP and SSH, **Password** or **Private key** (see [§7](#_7-security-passwords-keys-and-servers)). |
| **Password / Key passphrase** | Optional. Stored in the macOS Keychain. With S3 it is called **Secret key** and is required. |
| **Show in Finder** | Only for FTP, SFTP, WebDAV, WebDAVS and S3. On by default. |

3. Click **Add**.

### S3 connections (Amazon S3, MinIO and compatible services)

An S3 connection also has these fields:

| Field | Description |
|---|---|
| **Server** | The endpoint, without `https://`. On AWS, the one for the bucket’s region (`s3.eu-west-1.amazonaws.com`); on MinIO, your server’s (`s3.example.com`). |
| **Region** | The signing region. `us-east-1` by default, which is what MinIO uses unless configured otherwise. On AWS, the bucket’s region (`eu-west-1`…). |
| **Bucket** | Optional. If set, the connection opens inside it and never leaves it. If empty, the root shows **all your buckets** as folders. |
| **Initial folder** | Optional: a folder inside the bucket (or `/bucket/folder` if no bucket is set). |
| **Access key ID** and **Secret key** | The S3 credentials. The secret key is stored in the Keychain and never sent: each request only carries a signature (Signature V4). |
| **Use unencrypted HTTP** | Off by default (HTTPS). Turn it on only for a MinIO server on a trusted network: files travel unencrypted. |
| **Addressing** | **Automatic** (recommended): `bucket.server` on AWS and `server/bucket` on MinIO and the rest. You can force either one if your provider needs it. |

The access key only needs permissions on the buckets you use. With no bucket in the connection, it
also needs permission to list buckets (`s3:ListAllMyBuckets`).

There is no limit on the number of connections.

### Open, edit and delete

- **Open:** click the connection in the sidebar, or choose **Connect** from its shortcut menu
  (secondary click). If it is already open, it is just shown.
- **Disconnect:** the ⏏︎ button in the toolbar.
- **Edit:** shortcut menu → **Edit…**. If you leave the password empty, the saved one is kept. To
  delete it, turn on **Forget the saved password**.
- **Delete:** shortcut menu → **Delete…**. Its password is also removed from the Keychain.
- **Show in Finder:** shortcut menu. It appears if the integration is on and the connection is
  visible in Finder.
- **If the connection fails:** the reason is shown with a **Connect** button to try again.

### Android phones (USB)

macOS can’t open the files of an Android phone by itself. File Transfer can, over USB and without
any setup:

1. Connect the phone to the Mac with a USB cable and unlock it.
2. In the phone’s USB notification, choose **File transfer** (or “Transfer files”). If you don’t
   see the notification, swipe down from the top and tap the USB notification.
3. In the sidebar, below your connections, a divider line and the **Android Devices** section
   appear with the phone: its name (the one set in its settings) and its model.
4. Click it to open it.

- The section only appears while a phone is connected. When you unplug the cable, the phone
  disappears and its session closes.
- Phones are **not saved** as connections and don’t appear in Finder (in this version).
- The root shows each storage as a folder: **Internal storage** and, if the phone has one, the **SD
  card**.

## 4. File browser (FTP, SFTP, WebDAV, WebDAVS, S3, Android)

### Navigate

- **Double-click** a folder, or press **⌘↓** / **⌘O**, to open it.
- **⌘↑** or the ↑ button goes to the enclosing folder. **‹ ›** go back and forward.
- The **path bar** at the top lets you jump to any previous folder.
- **⌘R** or ⟳ refreshes.

### Operations

| Action | How |
|---|---|
| New folder | ⇧⌘N, the 📁+ button or the shortcut menu |
| Rename | ↩︎ on the item, or shortcut menu → **Rename…** |
| Delete | ⌘⌫ or ⌦, the 🗑 button or the shortcut menu. It asks for confirmation and can’t be undone. |
| Upload | Drag files or folders from Finder, use the **Upload…** button or shortcut menu → **Upload Files…**, or ⌘C in Finder and ⌘V in the app |
| Download | Drag to Finder or the desktop, use the **Download…** button or shortcut menu → **Download To…** |
| Move | Drag inside the browser to another folder of the same connection |
| Copy and paste | ⌘C and ⌘V within a connection or **between two open connections** |
| Open a file | Double-click. A temporary copy is downloaded and opened with its default app. |

**Important rules:**
- **Nothing is ever overwritten silently.** If an item with the same name already exists at the
  destination, the new one is saved with a free name (“report 2.pdf”), like “Keep Both” in Finder.
  Renaming to a name that already exists gives an error.
- **Changes to a file opened with a double-click aren’t uploaded automatically:** it’s a local copy.
  To upload it, drag it back into the browser.
- **You can’t paste in Finder what you copied in the app,** because Finder doesn’t accept remote
  files from the clipboard. Use drag and drop or **Download To…**.
- **WebDAV** and **S3** copy directly on the server. With the other protocols, a copy goes through a
  temporary folder on the Mac.

### Protocol details

- **FTP:** passive mode, NAT-friendly. **No encryption:** the password travels in clear text. Use it
  only on trusted networks; if the server allows it, SFTP is better.
- **SFTP:** encrypted over SSH, with password or key authentication.
- **WebDAV / WebDAVS:** WebDAVS uses HTTPS with the system’s certificate validation, so self-signed
  certificates are rejected unless they are installed and marked as trusted in the Keychain.
- **S3:**
  - **Folders.** S3 has no real folders: they are name prefixes (`photos/2026/beach.jpg`). The app
    shows them as normal folders. When you create an empty folder, it saves a marker object
    (`photos/2026/`) so it shows up even when empty.
  - **Renaming or moving a folder** copies each object with its new name and then deletes the
    originals. With many objects it can take a while.
  - **Deleting a folder** deletes every object that starts with its prefix.
  - **Large files.** From 64 MB they are uploaded in parts, with continuous progress. If the upload
    fails or you cancel it, the uploaded parts are discarded.
  - **Limits:**
    - buckets can’t be created, renamed or deleted from the app;
    - files can’t be uploaded to the root of the bucket list;
    - objects over 5 GB can’t be renamed, moved or copied on the server (you can download them and
      upload them again).
- **Copies between two connections:** they go through the Mac, and as many run at once as the limit
  of the **destination** in Settings allows. If the source is FTP or an Android phone, each copy also
  needs its own connection to the source, so they can’t go faster than the source allows.
- **Android:**
  - Files are transferred **one at a time**: the phone’s protocol (MTP) doesn’t allow several at
    once. You can keep browsing meanwhile.
  - **Moving** to another folder: many phones (Samsung, for example) can’t move by themselves, so the
    app copies and then deletes the original. With large folders it can take a while.
  - Files of **4 GB or more** can’t be uploaded.
  - Files and folders can’t be created at the root, outside a storage.

## 5. Transfers: parallelism, progress and lists

This applies to what you do **inside the app**. What you do from Finder is managed by Finder.

### Parallel transfers

- When you upload, download or copy several files (or folders), **several files are transferred at
  once**. Folders are created first and then the files are shared out.
- The maximum is set in **Settings (⌘,)**, separately for FTP, SFTP, WebDAV/WebDAVS and S3 (see
  [§9](#_9-settings)).
- **An error in one file doesn’t stop the others.**
- Creating folders, renaming, moving and deleting run in order, outside that limit.

### Status bar: progress and times

While there are transfers, the bottom bar of the browser shows:

- the overall **progress bar**;
- **finished files out of the total** and how many are in progress;
- **bytes transferred out of the total** and the **speed**;
- the **elapsed time** and the **estimated time remaining** (“Calculating…” during the first
  seconds).

Hover over it to see the full details. The **Cancel** button (ⓧ) cancels everything in progress and
waiting. Anything already transferred stays at the destination.

### “Transfers” panel

Open it with **⌥⌘L**, the ⇅ toolbar button or from the status bar. The app remembers whether you
left it open.

- **Pending:** first the files in progress, with their progress, and then the ones waiting their
  turn.
  - **Cancel All**, to the right of the title, cancels all pending files. If 10 or more files are
    left, it asks for confirmation first.
  - To cancel **a single file**, hover over its row and click ⓧ, or choose **Cancel** from its
    shortcut menu. If it was waiting, it leaves the queue at once; if it was transferring, it stops
    and the next one starts.
- **Transferred:** from newest to oldest, with ✓ **succeeded** or ⚠︎ **error**. Errors show the
  reason, and cancelled files appear as an error “Cancelled”.
- Each row shows whether it is an upload, a download or a copy, and its destination. Shortcut menu:
  **Show in Finder** (downloads), **Copy Destination Path** and **Copy Error Reason**.
- **Clear** empties the transferred list. The list lasts while the connection is open and keeps at
  most the 1000 most recent items.

## 6. SSH terminal

- Opening an **SSH** connection shows a full terminal (xterm, 256 colors). You can run **any command
  or program** your remote user’s permissions allow: `top`, `vim`, `sudo`, `tmux`, Control‑C…
- The app doesn’t filter or block anything.
- The window can be resized: the server receives the new size.
- The **Option** key works as *Meta*.
- A remote program can **copy** text to your clipboard (OSC 52) but **not read it**: it’s a privacy
  protection.
- When you switch connections in the sidebar, the content and scrollback are kept while the session
  stays open.
- When the shell ends (for example, with `exit`), the exit code is shown with **Reconnect** and
  **Close** buttons.

## 7. Security: passwords, keys and servers

- **Passwords and passphrases:** stored in the **macOS Keychain**. They are never written to files
  or logs.
- **Private keys (SFTP and SSH):** choose the key file, **not the `.pub`** (`~/.ssh` opens by
  default).
  - OpenSSH **ed25519** (recommended) and **RSA** keys are supported.
  - RSA keys are signed with `ssh-rsa` (SHA‑1), which OpenSSH 8.8 or later rejects by default on the
    server. If an RSA key fails, use ed25519.
  - ECDSA keys, `ssh-agent`, `~/.ssh/config` and second factors (`keyboard-interactive`) aren’t
    supported.
- **Server keys:**
  - The first time you connect to an SFTP or SSH server, its key is recorded (*trust on first use*).
  - If it changes later, the connection **is refused** with a possible impersonation warning.
  - If you know the server was reinstalled, click **Trust the New Key…** and confirm.

## 8. Finder integration

Shows your connections in the Finder sidebar, under **Locations**, in a single location called
**File Transfer** that contains **one folder per connection**. Finder treats them as a network disk:
you can open, copy, create, rename, move and delete files with Finder, and Finder shows the progress.

### Turn it on

1. Turn on **Show in Finder** at the bottom of the app’s sidebar.
2. **Only the first time**, macOS asks you to allow the extension. Go to **System Settings → General →
   Login Items & Extensions**, find **File Providers** and turn on **File Transfer**. The app offers
   to open that panel for you.
3. Open Finder: **File Transfer** appears under **Locations**. To keep a connection at hand, drag its
   folder to **Favorites**.
4. **The first time you open each connection in Finder**, macOS asks whether
   “AmatFileTransferFileProvider” may use the confidential information stored in the Keychain
   (“File Transfer – integración con Finder”). Click **Always Allow** (it may ask for your Mac’s
   password). It won’t ask again for that connection.
   - It asks again if you delete the connection and create it again, or if you turn the integration
     off and on (turning it off deletes those secrets).
   - It also asks after installing a new version of the app that isn’t signed with Developer ID.
   - Changing a connection’s password does **not** make it ask again.

### Which connections appear

- Only **FTP, SFTP, WebDAV, WebDAVS and S3** connections with **Show in Finder** turned on in their
  settings. SSH ones never do.
- If a name contains a `/`, Finder shows it as `-`.
- Additions, deletions, renames and visibility changes are reflected at once. If you change a
  connection’s server, user, password or initial folder, the location is regenerated.

### Turn it off

Turn off **Show in Finder**. The location disappears and the local cache and the secrets shared with
the extension are deleted.

### Signing requirement

Finder integration only works if the app is **signed with an Apple certificate** (Apple Development
or Developer ID). In unsigned published versions, the switch is disabled and its help explains why;
the rest of the app works normally. To get it, build the app with your own certificate (see the
README).

## 9. Settings

Open them with **File Transfer → Settings…** in the menu bar or with **⌘,**. It is a single window:
the **language** at the top and, below a divider line, the **simultaneous files per connection**.
Changes are saved automatically; there is no OK button. Close the window with the red button or
**⌘W**.

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/en/settings.png" alt="File Transfer Settings window: the language at the top and, below a line, the simultaneous files per connection" />

### Language

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/en/settings-language.png" alt="Language menu open, with the six languages and English checked" />

**Language** is a pop-up menu with the six languages, in alphabetical order and each written in its
own language. The one in use has a ✓.

To change the language:
1. Click the **Language** menu and choose the new one.
2. The app asks **“Restart the app now?”**:
   - **Restart Now:** File Transfer quits and opens again in the new language, with your
     connections. Transfers in progress are cancelled, so wait for them to finish if you don’t want
     to interrupt them.
   - **Later:** you keep working in the current language. Below the language you’ll see the notice “The new language
     will apply when the app restarts” with a **Restart Now** button. If you quit the app and open
     it again, it already uses the new language.
3. If you choose the language in use again before restarting, the notice disappears and no restart
   is needed.

The Finder extension picks up the new language when it starts again (see
[§15](#_15-troubleshooting)).

### Simultaneous files per connection

Sets how many files are transferred **at once on each connection** when you upload, download or copy
from the app. There is one row per protocol:

| Setting | Values | Default |
|---|---|---|
| **FTP** | 0–32 (0 = Automatic) | 3 |
| **SFTP** | 0–32 (0 = Automatic) | 3 |
| **WebDAV and WebDAVS** | 0–32 (0 = Automatic) | 3 |
| **S3** | 0–32 (0 = Automatic) | 3 |

To change a limit, click the **▲** (more) and **▼** (less) arrows at the right of its row. The
current number is shown to the left of the arrows. Going below 1 reaches **Automatic** (0).

**Automatic** transfers as many files as the server allows, up to 32 per connection. How parallelism
is achieved depends on the protocol:
- **FTP:** each simultaneous file opens an **additional connection** with its own login. The main
  connection stays free for browsing, and the additional ones close when done. Many servers limit
  connections per IP: if they allow no more, files wait their turn instead of failing.
- **SFTP:** shares the files over the same SSH connection.
- **WebDAV and S3:** use several HTTP connections. S3 usually handles high limits well (8–16).

Also:
- Changes apply **immediately** to waiting files, without restarting. If you lower the limit, what’s
  in progress finishes normally.
- The limit is **per connection**: two open FTP connections can each use their own.
- In **copies between two connections**, the **destination’s** limit applies (see
  [§4](#protocol-details)).
- **Android** phones have no setting: they always transfer one file at a time, because their
  protocol allows no more.
- These limits **don’t affect Finder**, which manages its own copies.

**Which value should I choose?**
- Many small files (a website, photos): raise the limit (6–8; 8–16 on S3).
- A few large files: 2–4 is enough; more isn’t usually faster.
- An FTP server that drops connections or reports “too many connections”: lower it to 1–2.

### Other settings saved automatically

Outside this window, the app remembers:
- whether the **Transfers** panel was open (⌥⌘L);
- whether the **Finder integration** is on (switch at the bottom of the sidebar);
- the size and position of the windows.

## 10. Menus and keyboard shortcuts

In addition to the standard macOS menus:
- **View → Show/Hide Sidebar.**
- **File → New Tab (⌘T):** opens another tab in the same window, as in Finder or your browser, so
  you can keep several connections open. The tab bar appears on its own; ⌘W closes the tab and ⌃⇥
  moves to the next one. Drag a tab out to turn it into its own window.
- **Help → User Manual (⌘?):** opens this guide inside the app, in the language you chose. The
  contents take you to each section, and external links open in the browser.
- **Help → About File Transfer:** the installed version and the AMAT logo. It is in the Help menu,
  after the manual, not in the app menu.

| Shortcut | Action |
|---|---|
| ⌘, | Settings |
| ⌘T | New tab |
| ⌘? | User manual |
| ⌘↑ | Enclosing folder |
| ⌘↓ / ⌘O | Open the selected folder or file |
| ↩︎ | Rename |
| ⇧⌘N | New folder |
| ⌘⌫ / ⌦ | Delete |
| ⌘C / ⌘V | Copy / paste (also between connections and from Finder) |
| ⌘R | Refresh |
| ⌥⌘L | Show or hide the “Transfers” panel |

## 11. Using it from Terminal

To turn the Finder integration on or off without opening the window (useful in scripts):

```sh
"/Applications/AMATFileTransfer.app/Contents/MacOS/AmatFileTransfer" --finder-integration on   # or off
```

The command applies the state, prints `finder-integration=on|off` and exits.

## 12. Use cases

- **Publish a website over SFTP:** create the connection “Production web” with your ed25519 key,
  open the `public_html` folder and drag the `dist` folder from Finder. With the SFTP limit at 6, six
  files upload at once. Check in the “Transfers” panel that all have ✓.
- **Copy between two servers:** open “Old server” (FTP) and “New server” (SFTP), select folders in
  the first one, press ⌘C, switch to the second and press ⌘V. Each file is downloaded and uploaded, as
  many at once as the limit of the new server, the destination, allows.
- **Backups to S3 or MinIO:** create an S3 connection with the backup bucket, upload whole folders by
  dragging them and raise the S3 limit in Settings to 8–16 to make it faster.
- **Work from Finder with your WebDAV cloud:** turn on “Show in Finder”, drag the connection’s folder
  to Favorites and use Finder, Quick Look or any app with the remote files.
- **Manage a server:** open the SSH connection “Router” and work with `sudo`, `vim` or `htop` as in
  Terminal. If the server is reinstalled, the app will warn you about the key change.
- **Download large backups over FTP:** raise the FTP limit to 4. If the server only accepts 2
  connections, the app uses 2 and the rest wait, without errors.

## 13. Where your data is stored

| Data | Location |
|---|---|
| Connections (without passwords) | `~/Library/Application Support/AmatFileTransfer/connections.json` |
| Known server keys | `~/Library/Application Support/AmatFileTransfer/known_hosts.json` |
| Passwords and passphrases | macOS Keychain (Keychain Access), items “File Transfer – conexión” (those created with version 0.1.0 are called “AMAT File Transfer – conexión”) |
| Preferences | `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist` |
| Files opened with a double-click | `~/Library/Caches/AmatFileTransfer/Abiertos` |

To uninstall completely:
1. Turn off **Show in Finder**.
2. Delete the app and the folders above.
3. Optionally, delete the “File Transfer” items in Keychain Access and, if present, the ones from
   version 0.1.0, “AMAT File Transfer”.

## 14. Migrating from MacFileClient

If you used the development version **MacFileClient** (`MFC.app`), the first time you open File
Transfer these are copied automatically:
- your connections and known server keys;
- your Keychain passwords. macOS may ask you once for each whether to allow access: click **Always
  Allow**;
- your preferences: transfer limits, transfers panel and Finder integration.

The original data **is not deleted**, and the migration only happens once.

If you had the Finder integration on in `MFC.app`, turn it off there (or delete `MFC.app`). Otherwise,
Finder will show two locations: **MFC** and **File Transfer**. The new extension needs the
first-time authorization (see [§8](#_8-finder-integration)).

## 15. Troubleshooting

| Problem | Solution |
|---|---|
| “Can’t be opened because Apple cannot check it…” when opening the app | The version isn’t signed with an Apple Developer certificate. See [Install an unsigned version](./install#gatekeeper). |
| The “Show in Finder” switch is disabled | The app isn’t signed with an Apple certificate (or is run with `swift run`). Hover over it to see why. |
| Finder asks for permission to use the Keychain | It’s normal the first time for each connection: click **Always Allow**. If you clicked **Deny**, Finder will show an error when opening the folder; open it again and choose **Always Allow**. |
| I turned on Finder but the location doesn’t appear | Allow the extension in System Settings → General → Login Items & Extensions → File Providers. |
| Finder stays on “Loading…” when opening a connection | Check that the connection has its password saved (edit it in the app) and that you accepted the Keychain prompt with **Always Allow**. |
| The app appears as “AMATFileTransfer” instead of “File Transfer” | The `.app` was renamed, or Finder shows all extensions. Rename it back to `AMATFileTransfer.app`. |
| “A connection named … already exists” | Names must be unique, ignoring case and accents. |
| SFTP/SSH: changed server key warning | If the server was reinstalled, click **Trust the New Key…**. If you didn’t expect it, don’t continue. |
| The RSA key doesn’t work | The server rejects `ssh-rsa` (SHA‑1). Generate an ed25519 key: `ssh-keygen -t ed25519`. |
| WebDAVS: certificate error | The server uses an untrusted certificate. Install it and mark it as trusted in Keychain Access. |
| S3: “Incorrect user name or password” | The access key ID or secret key is wrong, or the key is disabled on the server. |
| S3: “The connection’s region isn’t the bucket’s region” | Enter in **Region** the one the message shows (on AWS, the bucket’s). |
| S3: “The bucket is in another region or on another server” | On AWS, use the endpoint of the bucket’s region as the server (`s3.<region>.amazonaws.com`). |
| S3: permission denied when opening the connection without a bucket | The key can’t list buckets. Set the bucket in the connection. |
| S3: “This Mac’s clock differs too much…” | The signature expires after 15 minutes. Turn on automatic time in System Settings → General → Date & Time. |
| S3: a huge file can’t be renamed | S3 doesn’t copy objects over 5 GB in one go. Download it and upload it with the new name. |
| Android: the phone doesn’t appear in the sidebar | Unlock it and choose **File transfer** in the USB notification. Try another cable: some only charge. |
| Android: “The phone is in use by another program on this Mac” | Quit Image Capture, Photos, Android File Transfer, OpenMTP or MacDroid, then unplug and reconnect the phone. |
| Android: you have Samsung Smart Switch | Its extensions keep hold of the phone even if you delete the app. Turn them off in System Settings → General → Login Items & Extensions → Extensions → Driver Extensions (the Samsung ones, by DevGuru). |
| Android: “The phone isn’t showing its files” | The phone is locked or in charge-only mode. Unlock it, choose **File transfer** and click Refresh (⌘R). |
| Finder still uses the previous language | The Finder extension picks up the new language when it starts again: turn “Show in Finder” off and on, or restart the Mac. |
| FTP: parallel transfers go one at a time | The server limits connections per IP. That’s normal: the app uses as many as it allows. |
| Changes to a file opened with a double-click don’t reach the server | It’s a local copy. Upload it again by dragging it into the browser. |
