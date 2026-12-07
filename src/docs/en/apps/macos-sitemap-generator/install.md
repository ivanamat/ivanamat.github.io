---
title: Install Sitemap Generator
description: Requirements, latest version download and installation of Sitemap Generator for macOS.
---

# Install Sitemap Generator

<DownloadButton app="macos-sitemap-generator" />

## Requirements

- **macOS 15 Sequoia** or later.
- A Mac with **Apple Silicon** or **Intel**.
- About 20 MB of free space.

::: info App language
The app is currently available in **Spanish** only.
:::

## Latest version

<!-- download:start -->
<!-- Block generated automatically on every release; do not edit it by hand. -->

- **Version:** 0.1.0 (released on 2026-12-05)
- **Download:** [AMAT-Sitemap-Generator-0.1.0.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-sitemap-generator-v0.1.0/AMAT-Sitemap-Generator-0.1.0.dmg)
- **SHA-256:** `7add35574b5f43411573ef33ee43a65c3c9a5117b85adc30716a6a67e34d7eb9`
- [All releases](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-sitemap-generator-v&expanded=true)

<!-- download:end -->

## Installation

1. Download the `.dmg` file of the latest version.
2. Open it and drag the app to the **Applications** folder.
3. Eject the `.dmg` disk and open the app from **Applications** or **Launchpad**. If macOS blocks it,
   follow the next section.

::: info App name and file name
The app is called **Sitemap Generator**, and that's how you'll see it in Finder, the Dock,
Launchpad, Spotlight and the menu bar. The file is called `AMATSitemapGenerator.app`, with no spaces,
so Terminal paths don't need quotes; you'll only see it in Terminal, in «Get Info» or if Finder shows
all file extensions. Don't rename it.
:::

## If macOS blocks the first launch {#gatekeeper}

Until the app has an **Apple Developer ID** certificate, releases are **ad hoc signed** and **not
notarized**. macOS (Gatekeeper) only opens apps downloaded from the internet straight away if Apple
has checked them. The warning doesn't mean the app is harmful, only that **Apple hasn't checked it**.

The first time you'll see a warning such as *«"Sitemap Generator" cannot be opened because Apple
cannot check it for malicious software»*. You can open it in two ways. You only need to do this once.

### Option A: from System Settings (recommended)

1. Try to open the app and click **OK** (or **Done**) in the warning.
2. Open **System Settings → Privacy & Security**.
3. Scroll down to the **Security** section. You'll see *«"Sitemap Generator" was blocked…»*. Click
   **Open Anyway**.
4. Confirm with your password or Touch ID and click **Open** in the last warning.

::: tip
On macOS 15 or later the old Control-click → «Open» trick no longer works: use System Settings or
option B.
:::

### Option B: from Terminal

Remove the quarantine attribute macOS adds to downloads and open the app as usual:

```sh
xattr -cr /Applications/AMATSitemapGenerator.app
```

`xattr -cr` only removes that app's extended attributes (including `com.apple.quarantine`). It
doesn't turn off Gatekeeper for anything else. Only do this with apps from a known source.

## Verify the download

Every release is published with its SHA-256 checksum, shown above and in the release's
`SHA256SUMS.txt` file. To check that the `.dmg` hasn't been altered:

1. Open **Terminal** and type `shasum -a 256 ` (with a space at the end).
2. Drag the downloaded `.dmg` into the Terminal window and press **Return**.
3. Compare the result with the SHA-256 checksum above: they must be identical.

```sh
shasum -a 256 ~/Downloads/file-name.dmg
```

## Update

Download the new version and replace the app in **Applications**. The app doesn't keep any data
between sessions, so there's nothing to migrate.

## Uninstall

1. Quit the app and delete `AMATSitemapGenerator.app` from **Applications**.
2. Optionally, delete its sandbox container. The app doesn't store anything in it and it takes up
   very little space:
   1. In Finder, press **⇧⌘G**, type `~/Library/Containers/` and press **Return**.
   2. Drag the `es.ivanamat.AmatSitemapGenerator` folder to the **Trash** and confirm with your
      password or Touch ID.

::: info Terminal can't delete the container
macOS protects app containers, even from `sudo`: `rm` replies *Operation not permitted*. Delete it
from Finder or, if you prefer Terminal, first give it **Full Disk Access** in **System Settings →
Privacy & Security**.
:::

The sitemaps and reports you've saved are yours and aren't deleted.

More details in the [user guide](./user_guide).
