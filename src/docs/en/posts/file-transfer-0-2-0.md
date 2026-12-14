---
title: "File Transfer 0.2.0: S3, Android phones and six languages"
description: "The new release of File Transfer for macOS adds S3 connections, access to Android phones over USB and the whole app in six languages."
date: "2026-12-07"
image: /assets/posts/file-transfer-0-2-0/og.png
cover: /assets/posts/file-transfer-0-2-0/main-window.png
app: macos-file-transfer-client
---

# File Transfer 0.2.0: S3, Android phones and six languages

<PostMeta />

**File Transfer** is my file transfer client for macOS. It brings FTP, SFTP, WebDAV and WebDAVS, an
SSH terminal and Finder integration together in a single native app. Version 0.2.0 is the biggest
release so far: it adds **S3 connections**, opens **Android phones over USB** and is available in
**six languages**.

![File Transfer main window with several saved connections in the sidebar and the contents of a server](/assets/posts/file-transfer-0-2-0/main-window.png){.screenshot}

## S3 connections: Amazon S3, MinIO and compatible services

You can now save connections to S3 storage like any other:

- Server, region and access key ID. The secret key is stored in the macOS keychain.
- Optional bucket: without one, the connection shows all your buckets as folders.
- HTTPS by default, with the option of unencrypted HTTP for servers on your network.

The browser works just as it does with the other protocols: create folders, rename, move, copy within
the server, delete folders with everything in them, drag and drop, and copy and paste between
connections. Files larger than 64 MB are uploaded in parts, with progress always in view. S3
connections can also appear in Finder and have their own limit of simultaneous transfers in Settings.

## Android phones over USB

macOS can’t open the files on an Android phone on its own. File Transfer can, with nothing to set up:

1. Connect the phone to your Mac with a USB cable and unlock it.
2. In the phone’s USB notification, choose **File transfer**.
3. The phone appears in the sidebar, under **Android Devices**.

You’ll see the internal storage and, if it has one, the SD card. You can browse, create folders,
rename, move, delete, upload, download, drag and drop, and copy and paste between the phone and any
other connection. In this version, phones aren’t saved as connections and don’t appear in Finder.

## In six languages

The whole app is available in **Spanish, English, French, German, Brazilian Portuguese and
Simplified Chinese**: menus, windows, errors, alerts and the Finder integration messages.

- It starts in your macOS language if it’s one of the six; otherwise, it asks you to choose.
- You can change it at any time in Settings.
- The user manual is built into the app, under **Help › User Manual** (⌘?), in the language you
  choose. It’s also available on the web.

## And also

- **Tabs with ⌘T**: **File › New Tab** opens another connection in the same window, just like in
  Finder or your browser.
- **Cancelling transfers is easier**: a **Cancel All** button for pending transfers, and a
  confirmation when many files are left.
- **Copies between connections** follow the destination’s limit of simultaneous files.
- **Finder no longer hangs** when opening connections if one of them uses a protocol that version
  doesn’t know.
- **A new icon**, and settings gathered in a single window.

## Everything File Transfer does

- **Protocols:** FTP, SFTP, WebDAV, WebDAVS and S3, plus Android phones over USB.
- **File browser** with all the usual operations, drag and drop, and copy and paste between
  different connections.
- **Parallel transfers**, with progress, timings and a list of pending files.
- **A full SSH terminal**, to run any command on your server.
- **Security:** passwords in the macOS keychain, ed25519 and RSA keys, and a warning if a server’s key
  changes.
- **Finder integration:** your connections under **Locations**, as if they were a network drive.

## Download it

File Transfer requires macOS 15 Sequoia or later, on a Mac with Apple silicon or Intel.

- [Install File Transfer](/en/apps/macos-file-transfer-client/install):
  download, SHA-256 check and how to open it the first time.
- [User guide](/en/apps/macos-file-transfer-client/user_guide),
  with every feature explained step by step.

If you find a bug or miss something, you can
[open an issue on GitHub](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
