---
title: "Benutzerhandbuch für Sitemap Generator"
description: "Sitemap Generator-Benutzerhandbuch: Durchsucht deine Website und erstellt die sitemap.xml unter Beachtung von robots.txt, noindex, Canonicals und nofollow."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la app; los cambios se hacen en su repo.
---

# Benutzerhandbuch für Sitemap Generator

> Lebendes Dokument. Es muss bei jeder neuen oder geänderten Funktion aktualisiert werden (siehe
> `openspec/AGENTS.md` §3). Maßgeblich ist das spanische Handbuch (`docs/es/USER_GUIDE.md`). Es
> beschreibt die Version in der Datei `VERSION` des Repositorys.

Sitemap Generator durchsucht deine Website ab einer URL – so wie eine Suchmaschine – und erstellt die
`sitemap.xml`, die du auf deinen Server laden und an die Google Search Console oder die Bing
Webmaster Tools senden kannst.

## Inhalt

1. [Voraussetzungen und Installation](#_1-voraussetzungen-und-installation)
2. [Sprache](#_2-sprache)
3. [Das Hauptfenster](#_3-das-hauptfenster)
4. [Eine Website crawlen](#_4-eine-website-crawlen)
5. [Crawl-Einstellungen](#_5-crawl-einstellungen)
6. [Sitemap-Inhalt](#_6-sitemap-inhalt)
7. [Ergebnisse prüfen](#_7-ergebnisse-prufen)
8. [Exportieren](#_8-exportieren)
9. [Menüs und Tastaturkurzbefehle](#_9-menus-und-tastaturkurzbefehle)
10. [Anwendungsfälle](#_10-anwendungsfalle)
11. [Datenschutz und Daten](#_11-datenschutz-und-daten)
12. [Häufige Probleme](#_12-haufige-probleme)

---

## 1. Voraussetzungen und Installation

- macOS 15 Sequoia oder neuer, auf einem Mac mit Apple Chip oder Intel.
- Lade die neueste Version herunter und installiere sie anhand der
  [Installationsseite](https://ivanamat.github.io/de/apps/macos-sitemap-generator/install), die auch
  erklärt, wie du die App beim ersten Mal öffnest, falls macOS sie blockiert.

Die App-Datei heißt `AMATSitemapGenerator.app`, ohne Leerzeichen, damit Pfade im Terminal keine
Anführungszeichen brauchen. Finder, Dock, Launchpad, Spotlight und die Menüleiste zeigen sie als
**Sitemap Generator** an.

## 2. Sprache

Die App gibt es auf Spanisch, Englisch, vereinfachtem Chinesisch, Französisch, brasilianischem
Portugiesisch und Deutsch.

- **Erster Start:** Verwendet macOS eine dieser Sprachen, übernimmt die App sie ohne Nachfrage und
  folgt ihr, wenn du die Sprache von macOS änderst. Verwendet macOS eine andere Sprache, bittet die
  App dich, eine auszuwählen; Spanisch ist bereits ausgewählt.
- **Später ändern:** unter **Einstellungen** (⌘,) → **Sprache**. Die App bietet einen Neustart an, um
  sie zu übernehmen; machst du das lieber später, gilt die neue Sprache beim nächsten Öffnen.

Exportierte Dateien ändern sich nicht mit der Sprache: XML, CSV, JSON und die anderen haben immer
denselben Inhalt, damit jedes Werkzeug sie lesen kann. Nur der vorgeschlagene Dateiname beim
Speichern ändert sich.

## 3. Das Hauptfenster

| Bereich | Inhalt |
|---|---|
| **Seitenleiste** | Die Einstellungen für jeden Crawl: Grenzen, Umfang, Sitemap-Inhalt und URLs ausschließen. Ein- und ausblenden über Darstellung → „Seitenleiste einblenden/ausblenden“. |
| **URL-Leiste** | Das Feld für die URL der Website und die Taste **Crawlen** (bzw. **Stoppen** während des Crawlens). |
| **Kennzahlen** | Gecrawlt, In Warteschlange, In der Sitemap, Ausgeschlossen, Fehler und Bilder, in Echtzeit. |
| **Tabs** | **Seiten** (URL-Tabelle), **sitemap.xml** (das erzeugte XML) und **Protokoll** (was gerade passiert). |
| **Statusleiste** | Aktive und wartende Anfragen oder „Fertig · N URLs in der Sitemap“ sowie die verstrichene Zeit. |
| **Symbolleiste** | **XML kopieren**, **Exportieren …** und das Zahnrad der **Einstellungen**. |

Die App verwendet die Systemfarben: Sie folgt dem hellen oder dunklen Erscheinungsbild und deiner
Akzentfarbe. Nur die Kennzahlen, die Status-Plaketten und die Protokollstufen haben eigene Farben
(grün, orange, rot …), damit du sie auf einen Blick unterscheidest.

### Tabs

**Ablage → Neuer Tab** (⌘T) öffnet einen weiteren Tab im selben Fenster, mit den Standard-Tabs von
macOS: Du kannst sie umsortieren, einen in ein eigenes Fenster verschieben oder mit ⌘W schließen.
- Jeder Tab ist ein eigener Crawl, mit eigener URL, eigenen Ergebnissen, Filtern, eigener Seitenleiste
  und eigenem Export. Du kannst mehrere Websites gleichzeitig crawlen.
- Jeder Tab trägt den Namen der Domain, die er crawlt.
- **XML kopieren**, **Exportieren …** (⌘S), ⌘R und ⌘. wirken auf den aktiven Tab.
- Schließt du einen Tab während des Crawlens, stoppt sein Crawl; die anderen Tabs laufen weiter.

## 4. Eine Website crawlen

1. Gib die URL der Website in die URL-Leiste ein. `https://` kannst du weglassen: Aus
   `deineseite.de` wird `https://deineseite.de/`.
2. Klicke auf **Crawlen** oder drücke ⌘R oder den Zeilenschalter.
3. Die Seiten erscheinen in der Tabelle, sobald sie gefunden werden. Mit **Stoppen** oder ⌘. kannst
   du den Crawl jederzeit beenden; die Sitemap wird aus dem bis dahin Gecrawlten erstellt.

Was die App bei jedem Crawl macht:
- Sie liest `/robots.txt` (wenn „robots.txt beachten“ oder „Vorhandene Sitemaps als Ausgangspunkt
  nutzen“ aktiviert ist).
- Sie beginnt bei der Start-URL (Tiefe 0) und, falls aktiviert, bei den URLs aus vorhandenen
  Sitemaps der Website (Tiefe 1).
- Sie folgt den Links jeder Seite, die auf derselben Website bleiben, bis zur maximalen Tiefe.
- Sie **normalisiert** jede URL vor dem Crawlen, damit dieselbe Seite nicht doppelt abgerufen wird:
  Domain in Kleinbuchstaben, ohne `#Fragment`, ohne Standardport und auf Wunsch ohne
  Tracking-Parameter (`utm_*`, `gclid`, `fbclid` …).
- Sie **crawlt nicht** Bilder, Stylesheets, Skripte, Schriften, Videos, Archive oder
  Office-Dokumente: Das sind keine Seiten für eine Sitemap.

Jede URL endet in einem dieser Status:

| Status | Bedeutung | In der Sitemap? |
|---|---|---|
| **OK 200** | Gültige HTML-Seite oder PDF. | Ja |
| **Weiterleitung 301/302 …** | Leitet auf eine andere URL weiter; die App crawlt das Ziel. | Nein |
| **Ausgeschlossen** | `noindex`, andere kanonische URL oder kein HTML-Inhalt. Der Hinweis nennt den Grund. | Nein |
| **Blockiert** | Durch robots.txt verboten; sie wird nie angefragt. | Nein |
| **Fehler 404/500 …** | Client-, Server- oder Netzwerkfehler. | Nein |

## 5. Crawl-Einstellungen

Die Einstellungen sind auf zwei Orte verteilt:
- in der **Seitenleiste** das, was sich von Website zu Website ändert;
- im Fenster **Einstellungen** (⌘, oder das Zahnrad in der Symbolleiste) die technischen
  Einstellungen, die du einmal festlegst.

Alle werden gespeichert und beim Öffnen der App wiederhergestellt. Mit mehreren [Tabs](#tabs):
- Jeder Tab hat eine eigene Seitenleiste. Ein neuer Tab beginnt mit den zuletzt geänderten Werten.
- Die Seitenleiste ist gesperrt, solange ihr Tab crawlt, außer dem Sitemap-Inhalt.
- Das Fenster „Einstellungen“ gilt für alle Tabs und lässt sich jederzeit ändern: Jeder Crawl übernimmt
  die Werte beim Start, eine Änderung gilt also ab dem nächsten Crawl.

### Seitenleiste: Grenzen

| Einstellung | Standard | Bereich | Zweck |
|---|---|---|---|
| Max. Seiten | 2.000 | 1–500.000 | Höchstzahl angefragter URLs. Wird sie erreicht, nennt das Protokoll die Zahl der wartenden URLs. |
| Max. Tiefe | 10 | 0–100 | Klicks ab der Startseite. 0 = nur die Start-URL. |

### Seitenleiste: Umfang

| Einstellung | Standard | Wirkung |
|---|---|---|
| Subdomains einbeziehen | Nein | Crawlt auch `blog.deineseite.de`, `shop.deineseite.de` … |
| Auf den Startpfad beschränken | Nein | Mit `https://deineseite.de/blog/` wird nur gecrawlt, was unter `/blog/` liegt. |
| PDFs einbeziehen | Ja | Nimmt verlinkte PDFs in die Sitemap auf (geprüft mit einer HEAD-Anfrage). |

### Seitenleiste: URLs ausschließen

Ein Muster pro Zeile, ohne Unterscheidung von Groß- und Kleinschreibung:
- Mit `*` als Platzhalter: `*/tag/*`, `*?page=*`, `*/wp-admin/*`.
- Mit `regex:` am Anfang ein regulärer Ausdruck: `regex:/\d{4}/\d{2}/$`.
- Zeilen, die mit `#` beginnen, sind Kommentare.

So ausgeschlossene URLs werden weder gecrawlt noch in den Ergebnissen angezeigt.

### Fenster „Einstellungen“

Oben steht die **Sprache** (siehe [Sprache](#_2-sprache)) und unter einer Trennlinie diese Abschnitte.
Die Taste **Standardwerte wiederherstellen** setzt sie zurück, ohne Sprache oder Seitenleiste zu
ändern.

**Leistung**

| Einstellung | Standard | Bereich | Zweck |
|---|---|---|---|
| Gleichzeitige Anfragen | 6 | 1–32 | Mehr ist schneller, belastet den Server aber stärker. |
| Pause zwischen Anfragen | 0 s | 0–5 s | Wartezeit jedes Arbeitsprozesses zwischen zwei Anfragen. |
| Zeitlimit | 20 s | 5–120 s | Wie lange auf die Antwort einer Seite gewartet wird. |

**Crawl-Regeln**

| Einstellung | Standard | Wirkung |
|---|---|---|
| robots.txt beachten | Ja | Fragt verbotene URLs nicht an (sie erscheinen als „Blockiert“) und wendet `Crawl-delay` (höchstens 30 s) an, wenn er länger als deine Pause ist. |
| Vorhandene Sitemaps als Ausgangspunkt nutzen | Ja | Liest die Sitemaps aus robots.txt (oder `/sitemap.xml`), um Seiten ohne Links zu finden. Jede URL wird trotzdem geprüft. |
| noindex beachten | Ja | Schließt Seiten mit `noindex` aus (meta robots oder Header `X-Robots-Tag`). |
| Kanonische URL beachten | Ja | Schließt Seiten aus, deren kanonische URL auf eine andere verweist, und crawlt stattdessen diese. |
| nofollow beachten | Ja | Folgt keinen `rel="nofollow"`-Links und keinen Links auf Seiten mit `nofollow`. |
| Tracking-Parameter entfernen | Ja | Entfernt `utm_*`, `gclid`, `fbclid`, `msclkid` und Ähnliches. |
| Alle Abfrageparameter ignorieren | Nein | Behandelt `/p?page=2` wie `/p`. Nützlich bei Websites mit endlosen Filtern. |

**Identifikation**

Der **User-Agent**, mit dem sich der Crawler meldet. Standardmäßig endet er auf
`SitemapGenerator/1.0`. robots.txt kann dem Agenten `SitemapGenerator` eigene Regeln geben.

## 6. Sitemap-Inhalt

Diese Einstellungen stehen in der Seitenleiste und lassen sich jederzeit ändern, auch nach dem
Crawlen: Das XML wird sofort neu erstellt, ohne erneut zu crawlen.

| Einstellung | Standard | Ergebnis im XML |
|---|---|---|
| Bilder | Ja | Ein `<image:image>` pro Bild der Seite (bis zu 1.000). |
| Alternative Sprachen | Ja | Ein `<xhtml:link rel="alternate" hreflang="…">` pro Sprache. |
| Änderungsdatum | Ja | `<lastmod>`, wenn der Server oder die Seite das Datum angibt. |
| Änderungshäufigkeit | Ja, wöchentlich | `<changefreq>` mit der gewählten Häufigkeit. |
| Priorität | Ja | `<priority>`: automatisch (1,0 für die Startseite, 0,2 weniger pro Ebene, bis 0,1) oder fest 0,5. |

Die URLs werden nach Tiefe und dann alphabetisch sortiert. Bei **mehr als 50.000 URLs** (die Grenze
des Protokolls) wird die Sitemap in `sitemap-1.xml`, `sitemap-2.xml` … aufgeteilt, und `sitemap.xml`
wird zu einem Index, der im Stammverzeichnis deiner Website auf sie verweist.

## 7. Ergebnisse prüfen

### Tab „Seiten“

Spalten: Auswahlfeld zum Aufnehmen, Status, URL, Tiefe, Priorität, Titel, Bilder, Zeit und Hinweise
(der Grund für einen Ausschluss oder Fehler).

- **Filter:** Alle, In der Sitemap, Ausgeschlossen oder Fehler.
- **Suche:** nach URL oder Titel.
- **Von Hand aufnehmen oder ausschließen:** Markiere das Feld einer Zeile oder entferne die
  Markierung. Für mehrere Zeilen wählst du sie aus und nutzt das Kontextmenü → „In die Sitemap
  aufnehmen“ oder „Aus der Sitemap ausschließen“.
- **Kontextmenü:** „Im Browser öffnen“ (bis zu 10 URLs) und „URL kopieren“. Ein Doppelklick öffnet
  die URL.

### Tab „sitemap.xml“

Das erzeugte XML, schreibgeschützt und auswählbar, mit seiner Größe. Ist es aufgeteilt, zeigt eine
Auswahl jede Datei mit ihrer URL-Anzahl.

### Tab „Protokoll“

Die Meldungen des Crawls: robots.txt, gelesene Sitemaps, Fehler je URL, erreichte Grenzen und
gespeicherte Dateien. Es behält die letzten 5.000 Einträge.

## 8. Exportieren

**XML kopieren** (Symbolleiste) kopiert `sitemap.xml` in die Zwischenablage.

**Exportieren …** (Symbolleiste oder ⌘S) öffnet ein Fenster mit zwei Auswahlen.

**URLs:** was exportiert wird. Jede Option zeigt ihre Anzahl; leere Optionen sind deaktiviert.

| Option | Inhalt |
|---|---|
| Alle | Alle gecrawlten URLs, mit jedem Status. |
| In Warteschlange | Gefundene, aber nicht gecrawlte URLs – wegen der Seitengrenze oder weil du den Crawl gestoppt hast. |
| In der Sitemap | Die URLs, die in die Sitemap kommen. |
| Ausgeschlossen | Ausgeschlossene und blockierte URLs sowie Weiterleitungen. |
| Fehler | URLs mit Fehler. |
| Bilder | Die Bilder der Sitemap-Seiten, ohne Duplikate, mit der Seite, auf der sie vorkommen. |

**Format:** eines davon oder **Alle in einer ZIP-Datei**:

| Format | Zweck | Inhalt |
|---|---|---|
| `sitemap.xml` | Suchmaschinen (Google, Bing …) | Die Sitemap. Nur mit „In der Sitemap“: Eine Sitemap mit Fehlern oder ausgeschlossenen URLs nützt Suchmaschinen nichts. |
| `urls.txt` | Die Liste an ein anderes Werkzeug weitergeben | Eine URL pro Zeile. Google und Bing akzeptieren sie auch als Sitemap. |
| `sitemap.html` | Eine Übersicht auf deiner Website veröffentlichen | Eigenständige Seite ohne externe Ressourcen, mit der Domain als Titel und den Links nach Bereich gruppiert (der erste Ordner des Pfads). Jeder Link zeigt den Seitentitel. |
| `sitemap.csv` | Numbers oder Excel | Eine Zeile pro URL: `url, estado, codigo_http, profundidad, en_sitemap, prioridad, titulo, imagenes, hreflang, enlaces, tiempo_ms, lastmod, canonica, notas`. Mit „In Warteschlange“ nur `url, profundidad`; mit „Bilder“ `imagen, pagina, pie`. |
| `sitemap.json` | Entwickler und Skripte | Dieselben Daten wie die CSV, mit `sitio`, `generado`, `seleccion`, `total` und der Liste `urls`. |

Spalten- und Schlüsselnamen sind immer gleich, in jeder Sprache der App.

Wenn du auf **Exportieren …** klickst:
- Entsteht eine Datei, fragt die App, wo sie gespeichert werden soll.
- Entstehen mehrere (eine Sitemap mit mehr als 50.000 URLs oder ihre `urls.txt`, die genauso
  aufgeteilt wird), fragt sie nach einem Ordner und warnt, bevor vorhandene Dateien ersetzt werden.
- Mit **Alle in einer ZIP-Datei** speichert sie `sitemap-<domain>-<datum>.zip` mit allen Formaten, die
  für diese Auswahl verfügbar sind.

Danach zeigt der Finder das Ergebnis, und das Protokoll vermerkt es. Bei jeder Auswahl außer „In der
Sitemap“ enthalten die vorgeschlagenen Namen die Auswahl (zum Beispiel `fehler.csv`); du kannst sie
beim Speichern ändern. Das Fenster merkt sich die letzte Auswahl und das letzte Format. Während eines
Crawls ist das Exportieren deaktiviert.

## 9. Menüs und Tastaturkurzbefehle

| Kurzbefehl | Aktion |
|---|---|
| ⌘R oder Zeilenschalter (im URL-Feld) | Crawlen |
| ⌘. | Crawl stoppen |
| ⌘S | Exportieren … |
| ⌘, | Einstellungen |
| ⌘T | Neuer Tab |
| ⌘W | Tab schließen |
| Darstellung → Seitenleiste einblenden/ausblenden | Seitenleiste ein- oder ausblenden |
| Hilfe → Benutzerhandbuch (⌘?) | Dieses Handbuch, in der App und in ihrer Sprache |
| Hilfe → Über Sitemap Generator | Fenster mit dem AMAT-Logo und der Version |

## 10. Anwendungsfälle

- **Erste Sitemap einer neuen Website:** URL eingeben, ⌘R drücken und am Ende ⌘S drücken und
  `sitemap.xml` mit „In der Sitemap“ exportieren. Lade sie ins Stammverzeichnis des Servers und
  ergänze `Sitemap: https://deineseite.de/sitemap.xml` in deiner robots.txt.
- **Eine Website prüfen:** Filtere nach **Fehler**, um defekte Links (404) zu finden, und nach
  **Ausgeschlossen**, um kanonische URLs und `noindex` zu prüfen. Exportiere `sitemap.csv` mit
  „Fehler“, um die Liste defekter Links weiterzugeben.
- **Sitemap-Seite für Besucher:** Exportiere `sitemap.html` mit „In der Sitemap“ und veröffentliche
  sie auf deiner Website.
- **Alles an einen Kunden übergeben:** Exportiere **Alle in einer ZIP-Datei**.
- **Shop mit endlosen Filtern:** Aktiviere „Alle Abfrageparameter ignorieren“ in den Einstellungen
  oder schließe `*?*` aus, damit nicht tausende Filterkombinationen gecrawlt werden.
- **Nur der Blog:** Nutze `https://deineseite.de/blog/` als Start-URL und aktiviere „Auf den
  Startpfad beschränken“.
- **Empfindlicher Server:** Senke in den Einstellungen die gleichzeitigen Anfragen auf 1–2 und erhöhe
  die Pause zwischen Anfragen.
- **Mehrere Websites gleichzeitig:** Öffne mit ⌘T einen Tab pro Website. Jeder Crawl nutzt eigene
  gleichzeitige Anfragen; zwei Crawls desselben Servers verdoppeln also die Last.

## 11. Datenschutz und Daten

- Die App läuft in der **App Sandbox**: Sie kann nur ins Internet und in die Dateien schreiben, die
  du beim Speichern auswählst.
- Sie speichert deine Einstellungen und die Sprache in ihren Voreinstellungen, um sie beim Öffnen
  wiederherzustellen. Verlauf und Ergebnisse speichert sie nicht: Beim Beenden werden die
  Crawl-Ergebnisse verworfen.
- Der Crawler besucht nur die angegebene Website (und ihre Subdomains, wenn du sie aktivierst).

## 12. Häufige Probleme

| Problem | Ursache und Lösung |
|---|---|
| „Gib eine gültige URL ein …“ | Die Domain muss einen Punkt enthalten (`deineseite.de`) oder `localhost` sein. |
| Nur die Startseite erscheint | Die max. Tiefe ist 0, robots.txt blockiert den Rest oder die Startseite hat keine HTML-Links (zum Beispiel eine Website, die nur mit JavaScript gezeichnet wird). Sieh im Protokoll nach. |
| Viele Seiten „Blockiert“ | robots.txt verbietet sie. Ist es deine Website und willst du sie aufnehmen, deaktiviere „robots.txt beachten“ in den Einstellungen oder korrigiere die Datei. |
| Viele „Ausgeschlossen“ mit „Die kanonische URL verweist auf …“ | Es sind Varianten einer anderen URL; die kanonische URL wird aufgenommen. Das ist für eine Sitemap richtig. |
| Der Crawl ist langsam | robots.txt legt ein `Crawl-delay` fest (das Protokoll zeigt es) oder der Server antwortet langsam. Erhöhe die gleichzeitigen Anfragen in den Einstellungen, wenn der Server das verkraftet. |
| „Das Limit von N Seiten wurde erreicht“ | Erhöhe „Max. Seiten“ und crawle erneut. |
| Zeitlimit-Fehler | Erhöhe in den Einstellungen „Zeitlimit“ oder senke die gleichzeitigen Anfragen. |
| `sitemap.xml` ist beim Exportieren deaktiviert | Sie lässt sich nur mit „In der Sitemap“ exportieren. Wähle diese Option unter URLs. |
| Eine Einstellung fehlt in der Seitenleiste | Leistung, Crawl-Regeln und User-Agent findest du in den Einstellungen (⌘,). |
| Ich habe eine Einstellung geändert, aber der Crawl nutzt sie nicht | Änderungen im Fenster „Einstellungen“ gelten ab dem nächsten Crawl, nicht für den laufenden. |
| macOS öffnet die App nicht | Es ist eine Version ohne Apple-Signatur: Öffne **Systemeinstellungen → Datenschutz & Sicherheit** und klicke auf **Dennoch öffnen**, oder folge der [Installationsseite](https://ivanamat.github.io/de/apps/macos-sitemap-generator/install). |
| Die `.gz`-Sitemaps der Website werden nicht gelesen | Komprimierte Sitemaps werden als Ausgangspunkt nicht unterstützt; die Seiten werden trotzdem über Links gefunden. |
