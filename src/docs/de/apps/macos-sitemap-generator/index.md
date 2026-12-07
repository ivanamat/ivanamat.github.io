---
title: Sitemap Generator
description: Native macOS-App, die deine Website durchsucht und ihre sitemap.xml erstellt, unter Beachtung von robots.txt, noindex, kanonischen URLs und nofollow.
---

<div class="app-header">
<AppIcon slug="macos-sitemap-generator" :size="96" />
<div>

# Sitemap Generator

<span class="app-vendor">AMAT</span>

</div>
</div>

Native macOS-App, die deine Website ab der Startseite durchsucht, wie es eine Suchmaschine tun würde,
und eine **`sitemap.xml`** erstellt, die du auf deinen Server laden und bei der Google Search Console
oder den Bing Webmaster Tools einreichen kannst.

[Laden und installieren](./install) · [Benutzerhandbuch](./user_guide)

<img class="screenshot" src="/assets/apps/macos-sitemap-generator/screenshots/es/main-window.png" alt="Hauptfenster von Sitemap Generator mit dem Ergebnis eines Crawls: 13 Seiten in der Sitemap (spanische Oberfläche)" width="903" />

## Funktionen

- **Schnelles, einstellbares Crawling.** Maximale Seitenzahl, Tiefe, gleichzeitige Anfragen, Pause
  zwischen Anfragen und Zeitlimit. Du kannst es jederzeit anhalten.
- **Beachtet die Regeln der Website.** robots.txt (einschließlich `Crawl-delay`), `noindex`,
  kanonische URL und `nofollow`, jeweils abschaltbar. Es kann bei den vorhandenen Sitemaps der Website
  beginnen.
- **Vollständige Sitemap.** Optional Bilder, alternative Sprachen (`hreflang`), `lastmod`,
  `changefreq` und `priority`. Bei mehr als 50.000 URLs verteilt es sie auf mehrere Dateien mit einem
  Index.
- **Du entscheidest.** Jede URL wird mit ihrem Status angezeigt und, falls ausgeschlossen, mit dem
  Grund, und du kannst sie von Hand ein- oder ausschließen. Inhaltseinstellungen der Sitemap gelten
  sofort.
- **Ausschlüsse** per Muster (`*`) oder regulärem Ausdruck.
- **Export.** Sitemap speichern, XML kopieren oder einen Crawl-Bericht als CSV exportieren.
- **Privat.** Die Anwendung läuft in der App Sandbox: Sie verbindet sich nur mit der angegebenen Website und
  schreibt nur die Dateien, die du beim Speichern wählst.

::: info Sprache der Anwendung
Die Anwendung gibt es derzeit nur auf **Spanisch**.
:::

## Voraussetzungen

- macOS 15 Sequoia oder neuer.
- Ein Mac mit Apple Silicon oder Intel.

Sieh dir an, [wie du sie installierst](./install), auch was zu tun ist, wenn macOS das erste Öffnen blockiert.
