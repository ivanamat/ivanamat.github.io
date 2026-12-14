---
title: "So erstellst du die sitemap.xml deiner Website: Sitemap Generator 0.2.1 für Mac"
description: "Erstelle kostenlos auf dem Mac die sitemap.xml jeder Website: crawlen, robots.txt und noindex beachten, als XML, TXT, HTML, CSV oder JSON exportieren."
date: "2026-12-09"
image: /assets/posts/sitemap-generator-0-2-1/og.png
cover: /assets/posts/sitemap-generator-0-2-1/main-window.png
app: macos-sitemap-generator
---

# So erstellst du die sitemap.xml deiner Website mit Sitemap Generator 0.2.1

<PostMeta />

Eine **Sitemap** ist die Datei `sitemap.xml`, die Google, Bing und anderen Suchmaschinen mitteilt,
welche Seiten deine Website hat und welche sie indexieren sollen. **Sitemap Generator** ist mein
Sitemap-Generator für macOS: Du gibst die Adresse deiner Website ein, die App crawlt sie wie eine
Suchmaschine, und nach wenigen Sekunden hast du eine `sitemap.xml`, die du auf deinen Server laden
und in der Google Search Console einreichen kannst. Sie ist kostenlos, nativ und funktioniert mit
jeder öffentlichen Website, ob mit WordPress, Shopify, Wix, Shopware, TYPO3, einem
Static-Site-Generator oder von Hand gebaut.

Version 0.2.1 kommt in **sechs Sprachen**, mit einem **Einstellungsfenster**, **Tabs**, um mehrere
Websites gleichzeitig zu crawlen, und **fünf Exportformaten**: XML, TXT, HTML, CSV und JSON.

![Sitemap Generator nach dem Crawlen einer Website: 73 URLs in der Sitemap, die Liste der Seiten mit ihrem HTTP-Status und die Crawl-Einstellungen in der Seitenleiste](/assets/posts/sitemap-generator-0-2-1/main-window.png){.screenshot}

## Was ist eine sitemap.xml und warum braucht deine Website eine?

Die Sitemap ist eine XML-Liste der URLs deiner Website, optional mit dem Datum der letzten Änderung,
den Bildern und den Versionen in anderen Sprachen. Sie ersetzt keine Links, hilft Suchmaschinen aber
dabei,

- **neue Seiten zu entdecken** oder solche, die schlecht verlinkt sind;
- **zu erkennen, wann sich eine Seite geändert hat**, dank `lastmod`;
- **die Sprachversionen** jeder Seite zu verstehen, mit `hreflang`;
- **deine Bilder zu finden**, für die Google-Bildersuche.

Besonders nützlich ist sie bei neuen Websites, Onlineshops mit vielen Produktseiten, mehrsprachigen
Websites und nach einer Migration oder einem Relaunch.

## So erstellst du eine Sitemap in drei Schritten

1. **Gib die URL** deiner Website ein, zum Beispiel `https://deineseite.de`, und klicke auf
   **Crawlen** (⌘R).
2. **Prüfe das Ergebnis:** Du siehst, wie viele Seiten gecrawlt wurden, welche in die Sitemap kommen,
   welche ausgeschlossen wurden und warum, und die Fehler (defekte Links, Seiten, die nicht
   antworten …).
3. **Exportiere** (⌘S) die `sitemap.xml`, lade sie in das Stammverzeichnis deines Servers und füge
   diese Zeile zu deiner `robots.txt` hinzu:

   ```text
   Sitemap: https://deineseite.de/sitemap.xml
   ```

   Reiche sie anschließend in der **Google Search Console** und den **Bing Webmaster Tools** ein,
   damit sie möglichst schnell gelesen wird.

## Eine saubere Sitemap: nur die Seiten, die indexiert werden sollen

Eine Sitemap voller weitergeleiteter, doppelter oder gesperrter Seiten verwirrt Suchmaschinen.
Deshalb verhält sich Sitemap Generator wie ein rücksichtsvoller Crawler und lässt weg, was nicht
hineingehört:

- **robots.txt:** Verbotene URLs werden nicht besucht, und `Crawl-delay` wird beachtet.
- **noindex:** Seiten mit `noindex` im Meta-Tag robots oder im Header `X-Robots-Tag` werden
  ausgeschlossen.
- **Canonical-URL:** Verweist eine Seite auf eine andere als Canonical, kommt nur die Canonical
  hinein.
- **nofollow:** Links mit `nofollow` werden nicht verfolgt.
- **Weiterleitungen und Fehler:** Sie werden protokolliert, kommen aber nicht in die Sitemap.
- **Tracking-Parameter:** `utm_*`, `gclid`, `fbclid` und Ähnliches werden entfernt, damit keine
  doppelten URLs entstehen.
- **Vorhandene Sitemaps:** Sie dienen als Ausgangspunkt, um Seiten ohne Links zu finden.

All das ist standardmäßig aktiviert und lässt sich bei Bedarf in den Einstellungen abschalten. Du
kannst auch ganze Bereiche mit Mustern wie `*/tag/*` oder mit regulären Ausdrücken ausschließen.

## Bilder, Sprachen und große Websites

Die Sitemap folgt dem Protokoll von sitemaps.org, das Google und Bing verwenden, mit allen üblichen
Erweiterungen:

- **`lastmod`**, **`changefreq`** und **`priority`**, mit automatischer Priorität nach der Tiefe
  jeder Seite.
- **Bilder** (`image:image`) jeder Seite.
- **Alternative Sprachen** (`xhtml:link` mit `hreflang`) für mehrsprachige Websites.
- **Websites mit mehr als 50.000 URLs:** Die Sitemap wird auf mehrere Dateien aufgeteilt und ein
  Sitemap-Index erstellt.

Diese Optionen lassen sich nach dem Crawlen ändern, und das XML wird sofort neu erzeugt, ohne erneut
zu crawlen.

## Neu in Version 0.2.1

### Export in fünf Formaten oder alle in einer ZIP-Datei

![Export-Blatt von Sitemap Generator mit der URL-Auswahl und den Formaten sitemap.xml, urls.txt, sitemap.html, sitemap.csv, sitemap.json und alle in einer ZIP-Datei](/assets/posts/sitemap-generator-0-2-1/export.png){.screenshot}

- **`sitemap.xml`** für Suchmaschinen.
- **`urls.txt`**, eine URL pro Zeile, für andere Tools. Google und Bing akzeptieren sie auch als
  Sitemap.
- **`sitemap.html`**, eine Sitemap-Seite für deine Besucher, eigenständig und nach Bereichen
  gruppiert.
- **`sitemap.csv`**, ein vollständiger Bericht für Numbers oder Excel: HTTP-Status, Titel,
  Canonical, Bilder, `hreflang`, Antwortzeit …
- **`sitemap.json`**, dieselben Daten für Entwickler und Skripte.
- **Alle in einer ZIP-Datei**, um einem Kunden die komplette Arbeit zu übergeben.

Außerdem wählst du, **welche URLs exportiert werden**: alle, die in der Sitemap, die ausgeschlossenen,
die mit Fehlern, die in der Warteschlange gebliebenen oder die Liste der Bilder der Website.

### Tabs, um mehrere Websites gleichzeitig zu crawlen

**Ablage › Neuer Tab** (⌘T) öffnet einen weiteren Tab im selben Fenster, wie im Finder oder in
Safari. Jeder Tab ist ein eigener Crawl mit eigenen Ergebnissen und eigenem Export und trägt den
Namen der gecrawlten Domain.

### In sechs Sprachen

Die ganze App gibt es auf **Spanisch, Englisch, Französisch, Deutsch, brasilianischem Portugiesisch
und vereinfachtem Chinesisch**. Sie startet in der Sprache von macOS, wenn es eine davon ist, die
Sprache lässt sich in den Einstellungen ändern, und das Benutzerhandbuch ist in die App eingebaut,
unter **Hilfe › Benutzerhandbuch** (⌘?).

### Außerdem

- **Einstellungsfenster** (⌘, oder das Zahnrad in der Symbolleiste) mit Leistung (gleichzeitige
  Anfragen, Pause, Zeitlimit), Crawl-Regeln und User-Agent.
- **Eine übersichtlichere Seitenleiste**, nur mit dem, was sich von Website zu Website ändert:
  Grenzen, Umfang, Sitemap-Inhalt und Ausschlüsse.
- **Alles bleibt gespeichert**, wenn du die App wieder öffnest: Einstellungen, Sprache und letzter
  Export.

## Mehr als ein Sitemap-Generator

Derselbe Crawl dient als **schneller SEO-Audit** jeder Website:

- **Defekte Links finden:** Filtere nach **Fehler**, um 404-Seiten und nicht antwortende Seiten zu
  sehen, und exportiere sie als CSV.
- **Canonicals und noindex prüfen:** Der Filter **Ausgeschlossen** zeigt jede ausgelassene Seite und
  den Grund.
- **Eine Migration vorbereiten:** Exportiere die URL-Liste der alten Website, um die Weiterleitungen
  anzulegen.
- **Nur einen Bereich crawlen**, etwa den Blog, indem du den Crawl auf dessen Pfad beschränkst.

## Häufige Fragen

**Ist sie kostenlos?** Ja. Der Download ist kostenlos, ohne Konto, ohne Nutzungsgrenzen und ohne
Werbung.

**Wie viele Seiten kann sie crawlen?** Bis zu 500.000 pro Crawl. Standardmäßig hält sie bei 2.000 an;
das Limit erhöhst du in der Seitenleiste.

**Funktioniert sie mit WordPress, Shopify oder Wix?** Ja: Sie liest Seiten wie eine Suchmaschine und
funktioniert daher mit jeder Website, die ihre Links in HTML ausgibt. Zeichnet eine Website ihre Links
nur mit JavaScript, sieht die App sie nicht.

**Muss ich etwas auf dem Server installieren?** Nein. Alles passiert auf deinem Mac: Du lädst nur die
fertige `sitemap.xml` hoch.

**Was ist mit meinen Daten?** Die App läuft in der App Sandbox von macOS, besucht nur die angegebene
Website und speichert keinen Verlauf: Die Ergebnisse werden beim Schließen verworfen.

## Lade sie herunter

Sitemap Generator benötigt macOS 15 Sequoia oder neuer auf einem Mac mit Apple Silicon oder Intel.

- [Sitemap Generator installieren](/de/apps/macos-sitemap-generator/install): Download,
  SHA-256-Prüfung und erstes Öffnen.
- [Bedienungsanleitung](/de/apps/macos-sitemap-generator/user_guide), mit allen Funktionen Schritt
  für Schritt erklärt.

Wenn du einen Fehler findest oder dir etwas fehlt, kannst du
[ein Issue auf GitHub eröffnen](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
