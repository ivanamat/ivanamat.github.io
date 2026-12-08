---
title: Sitemap Generator installieren
description: Voraussetzungen, Download der neuesten Version und Installation von Sitemap Generator für macOS.
---

# Sitemap Generator installieren

<DownloadButton app="macos-sitemap-generator" />

## Voraussetzungen

- **macOS 15 Sequoia** oder neuer.
- Ein Mac mit **Apple Silicon** oder **Intel**.
- Etwa 20 MB freier Speicherplatz.

::: info Sprache der Anwendung
Die Anwendung gibt es derzeit nur auf **Spanisch**.
:::

## Neueste Version

<!-- download:start -->
<!-- Block wird bei jeder Version automatisch erzeugt; bitte nicht von Hand bearbeiten. -->

- **Version:** 0.2.1 (veröffentlicht am 2026-12-08)
- **Download:** [AMAT-Sitemap-Generator-0.2.1.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-sitemap-generator-v0.2.1/AMAT-Sitemap-Generator-0.2.1.dmg)
- **SHA-256:** `c13c85fd514095fe73e49806007d37a6613265f674953081dfc7d37e8751d4d0`
- [Alle Versionen](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-sitemap-generator-v&expanded=true)

<!-- download:end -->

## Installation

1. Lade die `.dmg`-Datei der neuesten Version.
2. Öffne sie und zieh die Anwendung in den Ordner **Programme**.
3. Wirf das `.dmg`-Volume aus und öffne die Anwendung über **Programme** oder das **Launchpad**. Falls
   macOS sie blockiert, folge dem nächsten Abschnitt.

::: info Name der Anwendung und Dateiname
Die Anwendung heißt **Sitemap Generator**, und so siehst du sie im Finder, im Dock, im Launchpad, in Spotlight
und in der Menüleiste. Die Datei heißt `AMATSitemapGenerator.app`, ohne Leerzeichen, damit Pfade im
Terminal keine Anführungszeichen brauchen; du siehst sie nur im Terminal, unter „Informationen“ oder
wenn der Finder alle Dateierweiterungen anzeigt. Benenne sie nicht um.
:::

## Wenn macOS das erste Öffnen blockiert {#gatekeeper}

Solange die Anwendung kein **Apple Developer ID**-Zertifikat hat, sind die Versionen **ad hoc signiert**
und **nicht notarisiert**. macOS (Gatekeeper) öffnet aus dem Internet geladene Anwendungen nur dann direkt,
wenn Apple sie geprüft hat. Die Warnung bedeutet nicht, dass die Anwendung schädlich ist, sondern dass
**Apple sie nicht geprüft hat**.

Beim ersten Mal siehst du eine Warnung wie *„„Sitemap Generator“ kann nicht geöffnet werden, da Apple
darin nicht nach Schadsoftware suchen kann.“* Du kannst sie auf zwei Arten öffnen. Das musst du nur
einmal tun.

### Option A: über die Systemeinstellungen (empfohlen)

1. Versuche, die Anwendung zu öffnen, und klicke in der Warnung auf **OK** (oder **Fertig**).
2. Öffne **Systemeinstellungen → Datenschutz & Sicherheit**.
3. Scrolle zum Abschnitt **Sicherheit**. Dort steht *„„Sitemap Generator“ wurde blockiert …“*. Klicke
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
xattr -cr /Applications/AMATSitemapGenerator.app
```

`xattr -cr` entfernt nur die erweiterten Attribute dieser Anwendung (einschließlich
`com.apple.quarantine`). Gatekeeper wird für nichts anderes deaktiviert. Mach das nur mit Anwendungen aus
einer vertrauenswürdigen Quelle.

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

Lade die neue Version und ersetze die Anwendung im Ordner **Programme**. Die Anwendung speichert zwischen den
Sitzungen keine Daten, es gibt also nichts zu übernehmen.

## Deinstallieren

1. Beende die Anwendung und lösche `AMATSitemapGenerator.app` aus dem Ordner **Programme**.
2. Optional kannst du ihren Sandbox-Container löschen. Die Anwendung speichert darin nichts, und er belegt
   sehr wenig Platz:
   1. Drück im Finder **⇧⌘G**, tippe `~/Library/Containers/` ein und drück den **Zeilenschalter**.
   2. Zieh den Ordner `es.ivanamat.AmatSitemapGenerator` in den **Papierkorb** und bestätige mit
      deinem Passwort oder Touch ID.

::: info Das Terminal kann den Container nicht löschen
macOS schützt die Container von Anwendungen, sogar vor `sudo`: `rm` antwortet *Operation not permitted*.
Lösch ihn im Finder oder gib dem Terminal zuerst **Festplattenvollzugriff** unter
**Systemeinstellungen → Datenschutz & Sicherheit**.
:::

Die Sitemaps und Berichte, die du gespeichert hast, gehören dir und werden nicht gelöscht.

Mehr Details im [Benutzerhandbuch](./user_guide).
