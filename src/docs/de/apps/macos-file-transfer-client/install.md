---
title: File Transfer installieren
description: Voraussetzungen, Download der neuesten Version und Installation von File Transfer für macOS.
---

# File Transfer installieren

<DownloadButton app="macos-file-transfer-client" />

## Voraussetzungen

- **macOS 15 Sequoia** oder neuer.
- Ein Mac mit **Apple Silicon** oder **Intel**.
- Etwa 50 MB freier Speicherplatz.

::: info Sprache der Anwendung
Seit Version 0.2.0 gibt es die Anwendung auf **Spanisch**, **Englisch**, **Französisch**, **Deutsch**,
**brasilianischem Portugiesisch** und **vereinfachtem Chinesisch**. Sie folgt der Sprache von macOS,
und du kannst sie in den Einstellungen ändern.
:::

## Neueste Version

<!-- download:start -->
<!-- Block wird bei jeder Version automatisch erzeugt; bitte nicht von Hand bearbeiten. -->

- **Version:** 0.2.1 (veröffentlicht am 2026-12-08)
- **Download:** [AMAT-File-Transfer-0.2.1.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-file-transfer-client-v0.2.1/AMAT-File-Transfer-0.2.1.dmg)
- **SHA-256:** `6c52aab751e3f038076486b63a86c7215989398f6e12beea4ddbc4037971a9ab`
- [Alle Versionen](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-file-transfer-client-v&expanded=true)

<!-- download:end -->

## Installation

1. Lade die `.dmg`-Datei der neuesten Version.
2. Öffne sie und zieh die Anwendung in den Ordner **Programme**.
3. Wirf das `.dmg`-Volume aus und öffne die Anwendung über **Programme** oder das **Launchpad**. Falls
   macOS sie blockiert, folge dem nächsten Abschnitt.

::: info Name der Anwendung und Dateiname
Die Anwendung heißt **File Transfer**, und so siehst du sie im Finder, im Dock, im Launchpad, in Spotlight
und in der Menüleiste. Die Datei heißt `AMATFileTransfer.app`, ohne Leerzeichen, damit Pfade im
Terminal keine Anführungszeichen brauchen; du siehst sie nur im Terminal, unter „Informationen“ oder
wenn der Finder alle Dateierweiterungen anzeigt. Benenne sie nicht um.
:::

## Wenn macOS das erste Öffnen blockiert {#gatekeeper}

Solange die Anwendung kein **Apple Developer ID**-Zertifikat hat, sind die Versionen **ad hoc signiert**
und **nicht notarisiert**. macOS (Gatekeeper) öffnet aus dem Internet geladene Anwendungen nur dann direkt,
wenn Apple sie geprüft hat. Die Warnung bedeutet nicht, dass die Anwendung schädlich ist, sondern dass
**Apple sie nicht geprüft hat**.

Beim ersten Mal siehst du eine Warnung wie *„„File Transfer“ kann nicht geöffnet werden, da Apple
darin nicht nach Schadsoftware suchen kann.“* Du kannst sie auf zwei Arten öffnen. Das musst du nur
einmal tun.

### Option A: über die Systemeinstellungen (empfohlen)

1. Versuche, die Anwendung zu öffnen, und klicke in der Warnung auf **OK** (oder **Fertig**).
2. Öffne **Systemeinstellungen → Datenschutz & Sicherheit**.
3. Scrolle zum Abschnitt **Sicherheit**. Dort steht *„„File Transfer“ wurde blockiert …“*. Klicke
   auf **Dennoch öffnen**.
4. Bestätige mit deinem Passwort oder Touch ID und klicke im letzten Dialog auf **Öffnen**.

::: tip
Ab macOS 15 funktioniert der alte Trick Control-Klick → „Öffnen“ nicht mehr: Nutze die
Systemeinstellungen oder Option B.
:::

### Option B: über das Terminal

Entferne das Quarantäne-Attribut, das macOS geladenen Dateien hinzufügt, und öffne die Anwendung dann wie
gewohnt:

```sh
xattr -cr /Applications/AMATFileTransfer.app
```

`xattr -cr` entfernt nur die erweiterten Attribute dieser Anwendung (einschließlich
`com.apple.quarantine`). Gatekeeper wird für nichts anderes deaktiviert. Mach das nur mit Anwendungen aus
einer vertrauenswürdigen Quelle.

::: warning Finder-Integration
Die Finder-Integration setzt voraus, dass die Anwendung mit einem Apple-Zertifikat signiert ist, daher ist
sie in ad hoc signierten Versionen **nicht verfügbar**. Der Rest der Anwendung funktioniert normal.
:::

## Download prüfen

Jede Version wird mit ihrer SHA-256-Prüfsumme veröffentlicht, die oben und in der Datei
`SHA256SUMS.txt` der Version steht. So prüfst du, dass die `.dmg` nicht verändert wurde:

1. Öffne das **Terminal** und tippe `shasum -a 256 ` (mit einem Leerzeichen am Ende).
2. Zieh die geladene `.dmg` in das Terminal-Fenster und drück den **Zeilenschalter**.
3. Vergleiche das Ergebnis mit der SHA-256-Prüfsumme oben: Sie müssen identisch sein.

```sh
shasum -a 256 ~/Downloads/dateiname.dmg
```

## Aktualisieren

Lade die neue Version und ersetze die Anwendung im Ordner **Programme**. Deine Verbindungen, Passwörter und
Einstellungen bleiben erhalten.

## Deinstallieren

1. Falls du sie nutzt, deaktiviere in der Anwendung **Im Finder anzeigen**.
2. Lösche `AMATFileTransfer.app` aus dem Ordner **Programme**.
3. Um auch deine Daten zu löschen, entferne:
   - `~/Library/Application Support/AmatFileTransfer/`
   - `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist`
   - `~/Library/Caches/AmatFileTransfer/`
   - Optional die Einträge „File Transfer“ in der **Schlüsselbundverwaltung** und, falls du Version
     0.1.0 installiert hattest, die Einträge „AMAT File Transfer“.

Mehr Details im [Benutzerhandbuch](./user_guide).
