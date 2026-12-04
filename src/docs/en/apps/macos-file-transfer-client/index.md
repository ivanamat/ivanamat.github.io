---
title: File Transfer
description: Native macOS client for FTP, SFTP, WebDAV and WebDAVS, with an SSH terminal and Finder integration.
---

<div class="app-header">
<AppIcon slug="macos-file-transfer-client" :size="96" />
<div>

# File Transfer

<span class="app-vendor">AMAT</span>

</div>
</div>

Native macOS client for **FTP**, **SFTP**, **WebDAV** and **WebDAVS** servers, with a full **SSH
terminal**. Save all your connections with a name, open them with one click and, if you like, show
them in Finder as if they were a disk.

[Download and install](./install) · [User guide](./user_guide)

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="File Transfer main window with two saved connections in the sidebar (Spanish interface)" width="903" />

## Features

- **Saved connections.** As many as you need, each with its own name. Passwords and key passphrases
  are stored in the macOS keychain.
- **File browser.** Path bar, back and forward; create folders, rename, delete, upload, download and
  open files; drag and drop to and from Finder; copy and paste within a connection and between
  connections. Nothing is ever overwritten silently.
- **Full SSH terminal.** Any command or interactive program allowed by the remote user's
  permissions, with password or ed25519/RSA key authentication.
- **Server security.** The key of each SFTP or SSH server is recorded the first time, and the app
  warns you if it changes.
- **Parallel transfers**, configurable per protocol, with progress, speed, elapsed and remaining
  time, and a panel with the pending and transferred lists.
- **Finder integration.** Your connections appear under «Locations» in Finder, with one folder per
  connection. Turn it on and off with a switch.

::: info App language
The app is currently available in **Spanish** only. A version that lets you choose **English** will
be released soon.
:::

## Requirements

- macOS 15 Sequoia or later.
- A Mac with Apple Silicon or Intel.

See [how to install it](./install), including what to do if macOS blocks the first launch.
