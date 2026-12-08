---
title: Install File Transfer
description: Requirements, latest version download and installation of File Transfer for macOS.
---

# Install File Transfer

<DownloadButton app="macos-file-transfer-client" />

## Requirements

- **macOS 15 Sequoia** or later.
- A Mac with **Apple Silicon** or **Intel**.
- About 50 MB of free space.

::: info App language
Since version 0.2.0, the app is available in **Spanish**, **English**, **French**, **German**,
**Brazilian Portuguese** and **Simplified Chinese**. It follows the macOS language, and you can change
it in Settings.
:::

## Latest version

<!-- download:start -->
<!-- Block generated automatically on every release; do not edit it by hand. -->

- **Version:** 0.2.1 (released on 2026-12-08)
- **Download:** [AMAT-File-Transfer-0.2.1.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-file-transfer-client-v0.2.1/AMAT-File-Transfer-0.2.1.dmg)
- **SHA-256:** `6c52aab751e3f038076486b63a86c7215989398f6e12beea4ddbc4037971a9ab`
- [All releases](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-file-transfer-client-v&expanded=true)

<!-- download:end -->

## Installation

1. Download the `.dmg` file of the latest version.
2. Open it and drag the app to the **Applications** folder.
3. Eject the `.dmg` disk and open the app from **Applications** or **Launchpad**. If macOS blocks it,
   follow the next section.

::: info App name and file name
The app is called **File Transfer**, and that is how you will see it in Finder, the Dock, Launchpad,
Spotlight and the menu bar. The file is named `AMATFileTransfer.app`, without spaces, so that
Terminal paths need no quotes; you will only see it in Terminal, in "Get Info" or if Finder shows all
file extensions. Do not rename it.
:::

## If macOS blocks the first launch {#gatekeeper}

Until the app has an **Apple Developer ID** certificate, releases are **ad hoc signed** and **not
notarized**. macOS (Gatekeeper) only opens apps downloaded from the Internet directly when Apple has
verified them. The warning does not mean the app is harmful; it means **Apple has not verified it**.

The first time, you will see a warning such as *“"File Transfer" cannot be opened because Apple
cannot check it for malicious software”*. You can open it in two ways. You only need to do this
once.

### Option A: from System Settings (recommended)

1. Try to open the app and click **OK** (or **Done**) in the warning.
2. Open **System Settings → Privacy & Security**.
3. Scroll down to the **Security** section. You will see *“"File Transfer" was blocked…”*.
   Click **Open Anyway**.
4. Confirm with your password or Touch ID and click **Open** in the last dialog.

::: tip
On macOS 15 or later, the old Control-click → “Open” trick no longer works: use System Settings or
option B.
:::

### Option B: from Terminal

Remove the quarantine attribute that macOS adds to downloaded files, then open the app as usual:

```sh
xattr -cr /Applications/AMATFileTransfer.app
```

`xattr -cr` only clears the extended attributes of that app (including `com.apple.quarantine`). It
does not disable Gatekeeper for anything else. Only do this with apps from a source you trust.

::: warning Finder integration
Finder integration requires the app to be signed with an Apple certificate, so it is **not
available** in ad hoc signed releases. The rest of the app works normally.
:::

## Verify the download

Each version is published with its SHA-256 checksum, shown above and in the release's
`SHA256SUMS.txt` file. To check that the `.dmg` has not been tampered with:

1. Open **Terminal** and type `shasum -a 256 ` (with a trailing space).
2. Drag the downloaded `.dmg` onto the Terminal window and press **Return**.
3. Compare the result with the SHA-256 checksum above: they must be identical.

```sh
shasum -a 256 ~/Downloads/file-name.dmg
```

## Update

Download the new version and replace the app in **Applications**. Your connections, passwords and
preferences are kept.

## Uninstall

1. If you use it, turn off **Show in Finder** in the app.
2. Delete `AMATFileTransfer.app` from **Applications**.
3. To also delete your data, remove:
   - `~/Library/Application Support/AmatFileTransfer/`
   - `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist`
   - `~/Library/Caches/AmatFileTransfer/`
   - Optionally, the "File Transfer" items in **Keychain Access** and, if you installed version
     0.1.0, the ones named "AMAT File Transfer".

More details in the [user guide](./user_guide).
