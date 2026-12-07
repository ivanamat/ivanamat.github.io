---
title: "Benutzerhandbuch für File Transfer"
description: "File Transfer-Benutzerhandbuch: Nativer FTP-, SFTP-, WebDAV-, WebDAVS- und S3-Client mit SSH-Terminal, Android-Handys und Finder-Integration."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la Anwendung; los cambios se hacen en su repo.
---

# Benutzerhandbuch für File Transfer

> Lebendes Dokument, übersetzt aus dem spanischen Handbuch (`docs/es/USER_GUIDE.md`), das als
> Referenz dient. Es wird bei jeder neuen oder geänderten Funktion aktualisiert.

File Transfer ist ein nativer macOS-Client für **FTP**-, **SFTP**-, **WebDAV**- und
**WebDAVS**-Server, für **S3**-Speicher (Amazon S3, MinIO und kompatible Dienste), für per USB
verbundene **Android-Smartphones** und zum Öffnen eines vollständigen **SSH-Terminals**. Die Anwendung
speichert alle Verbindungen unter einem Namen, öffnet sie mit einem Klick und zeigt sie auf Wunsch im
Finder wie ein Laufwerk an.

## Inhalt

1. [Voraussetzungen und Installation](#_1-voraussetzungen-und-installation)
2. [Das Hauptfenster](#_2-das-hauptfenster)
3. [Gespeicherte Verbindungen](#_3-gespeicherte-verbindungen)
4. [Dateibrowser](#_4-dateibrowser-ftp-sftp-webdav-webdavs-s3-android)
5. [Übertragungen: Parallelität, Fortschritt und Listen](#_5-ubertragungen-parallelitat-fortschritt-und-listen)
6. [SSH-Terminal](#_6-ssh-terminal)
7. [Sicherheit: Passwörter, Schlüssel und Server](#_7-sicherheit-passworter-schlussel-und-server)
8. [Finder-Integration](#_8-finder-integration)
9. [Einstellungen](#_9-einstellungen)
10. [Menüs und Tastaturkurzbefehle](#_10-menus-und-tastaturkurzbefehle)
11. [Verwendung im Terminal](#_11-verwendung-im-terminal)
12. [Anwendungsbeispiele](#_12-anwendungsbeispiele)
13. [Wo deine Daten gespeichert werden](#_13-wo-deine-daten-gespeichert-werden)
14. [Umstieg von MacFileClient](#_14-umstieg-von-macfileclient)
15. [Häufige Probleme](#_15-haufige-probleme)

---

## 1. Voraussetzungen und Installation

- macOS 15 Sequoia oder neuer, auf einem Mac mit Apple Chip oder Intel-Prozessor.
- Zum Installieren einer veröffentlichten Version oder zum Kompilieren aus dem Quellcode folge der
  [README](./install):
  - [Veröffentlichte Version installieren](./install)
  - [Nicht signierte Version installieren](./install#gatekeeper)

Die App-Datei heißt `AMATFileTransfer.app`, ohne Leerzeichen, damit Pfade im Terminal keine
Anführungszeichen brauchen. Finder, Dock, Launchpad, Spotlight und die Menüleiste zeigen sie als
**File Transfer** an. Den Dateinamen siehst du nur im Terminal, unter „Informationen“ oder wenn in den
Finder-Einstellungen „Alle Dateinamensuffixe einblenden“ aktiviert ist. Benenne die Anwendung nicht um:
sonst zeigt macOS den neuen Namen statt „File Transfer“ an.

### Sprache

File Transfer gibt es auf **Deutsch**, **Englisch** (English), **Spanisch** (Español),
**Französisch** (Français), **brasilianischem Portugiesisch** (Português (Brasil)) und
**vereinfachtem Chinesisch** (简体中文).

- **Beim ersten Öffnen** verwendet die Anwendung die Sprache von macOS (die erste in Systemeinstellungen →
  Allgemein → Sprache & Region), ohne zu fragen. Solange du in den Einstellungen der Anwendung keine andere
  wählst, folgt File Transfer macOS: Änderst du die Systemsprache, verwendet die Anwendung sie beim
  nächsten Öffnen.
- **Ist macOS auf eine Sprache eingestellt, die die Anwendung nicht hat** (zum Beispiel Katalanisch,
  Italienisch oder traditionelles Chinesisch), erscheint ein Fenster zur Auswahl. Die Sprachen sind
  alphabetisch sortiert, jede in ihrer eigenen Sprache geschrieben, und Spanisch ist bereits
  ausgewählt, hervorgehoben und mit ✓ markiert. Wähle eine aus und klicke auf **Weiter**; ist es
  nicht Spanisch, startet die Anwendung von selbst neu, um sie anzuwenden.
- Zum späteren Ändern: **Einstellungen → Sprache** (siehe [§9](#_9-einstellungen)). Eine
  dort gewählte Sprache wird gespeichert und folgt nicht mehr macOS.
- Die Sprache gilt für die ganze Anwendung: Menüs, Fenster, Fehlermeldungen, das Benutzerhandbuch und die
  Meldungen der Finder-Integration.

## 2. Das Hauptfenster

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="Hauptfenster von File Transfer mit gespeicherten Verbindungen in der Seitenleiste (spanische Oberfläche)" width="903" />

- **Seitenleiste „Verbindungen“:** deine gespeicherten Verbindungen in alphabetischer Reihenfolge.
  Jede zeigt das Protokoll, den Server und „Finder“, wenn sie im Finder sichtbar ist. Das Zeichen
  rechts zeigt den Status: grünes ● bei bestehender Verbindung, ◌ beim Verbinden und rotes ⚠︎ bei
  einem Fehler.
- **Taste „+“ (Neue Verbindung):** ganz rechts in der Symbolleiste.
- **Titel:** Ohne geöffnete Verbindung zeigt das Fenster keinen Titel. Mit einer geöffneten
  Verbindung zeigt es deren Namen.
- **Bereich „Android-Geräte“:** unter den Verbindungen, durch eine Linie getrennt; er erscheint,
  solange ein Android-Smartphone per USB verbunden ist (siehe [§3](#android-smartphones-usb)).
- **Detail:** der Dateibrowser (FTP, SFTP, WebDAV, WebDAVS, S3 und Android) oder das Terminal (SSH)
  der ausgewählten Verbindung. Beim Verbinden oder bei einem Fehler zeigt er den Status und die Daten
  der Verbindung.
- **Schalter „Im Finder anzeigen“:** unten in der Seitenleiste (siehe [§8](#_8-finder-integration)).

Die Oberfläche verwendet die Systemfarben: Sie passt sich automatisch dem hellen oder dunklen
Erscheinungsbild und der in den Systemeinstellungen gewählten Akzentfarbe an.

## 3. Gespeicherte Verbindungen

### Verbindung erstellen

1. Klicke in der Symbolleiste auf **+** (oder auf **Neue Verbindung …**, wenn du noch keine hast).
2. Fülle die Felder aus:

| Feld | Beschreibung |
|---|---|
| **Name** | Bezeichnet den Rechner. Er muss eindeutig sein: Groß-/Kleinschreibung und Akzente werden ignoriert, „Produktion“ und „produktion“ gelten also als gleich. |
| **Protokoll** | FTP, SFTP, WebDAV, WebDAVS, S3 oder SSH. |
| **Server** | Name oder IP-Adresse, ohne Protokoll und Pfad (`beispiel.de`, `192.168.1.10`). |
| **Port** | Optional. Bleibt er leer, wird der des Protokolls verwendet: FTP 21, SFTP/SSH 22, WebDAV 80, WebDAVS 443 und S3 443 (80 mit HTTP). |
| **Startordner** | Optional, gilt nicht für SSH. Bleibt er leer, öffnet sich dein Benutzerordner auf dem Server. |
| **Benutzer** | Dein Benutzer auf dem Server. Bei FTP bedeutet leer anonymer Zugang. Bei S3 heißt das Feld **Zugriffsschlüssel-ID**. |
| **Authentifizierung** | Bei SFTP und SSH **Passwort** oder **Privater Schlüssel** (siehe [§7](#_7-sicherheit-passworter-schlussel-und-server)). |
| **Passwort / Passphrase des Schlüssels** | Optional. Wird im macOS-Schlüsselbund gespeichert. Bei S3 heißt das Feld **Geheimer Schlüssel** und ist Pflicht. |
| **Im Finder anzeigen** | Nur bei FTP, SFTP, WebDAV, WebDAVS und S3. Standardmäßig aktiviert. |

3. Klicke auf **Hinzufügen**.

### S3-Verbindungen (Amazon S3, MinIO und kompatible Dienste)

Eine S3-Verbindung hat zusätzlich diese Felder:

| Feld | Beschreibung |
|---|---|
| **Server** | Der Endpunkt, ohne `https://`. Bei AWS der der Region des Buckets (`s3.eu-west-1.amazonaws.com`); bei MinIO der deines Servers (`s3.beispiel.de`). |
| **Region** | Die Region der Signatur. Standard ist `us-east-1`, die MinIO verwendet, wenn nichts anderes eingestellt ist. Bei AWS die Region des Buckets (`eu-west-1` …). |
| **Bucket** | Optional. Wenn angegeben, öffnet sich die Verbindung darin und verlässt ihn nicht. Bleibt er leer, zeigt die oberste Ebene **alle deine Buckets** als Ordner. |
| **Startordner** | Optional: ein Ordner im Bucket (oder `/bucket/ordner`, wenn kein Bucket angegeben ist). |
| **Zugriffsschlüssel-ID** und **Geheimer Schlüssel** | Die S3-Zugangsdaten. Der geheime Schlüssel wird im Schlüsselbund gespeichert und nie gesendet: Jede Anfrage enthält nur eine Signatur (Signature V4). |
| **Unverschlüsseltes HTTP verwenden** | Standardmäßig aus (HTTPS). Aktiviere es nur für einen MinIO-Server in einem vertrauenswürdigen Netzwerk: Die Dateien werden unverschlüsselt übertragen. |
| **Adressierung** | **Automatisch** (empfohlen): `bucket.server` bei AWS und `server/bucket` bei MinIO und anderen. Du kannst eine der beiden erzwingen, falls dein Anbieter das braucht. |

Der Zugriffsschlüssel braucht nur Rechte für die verwendeten Buckets. Ohne Bucket in der Verbindung
braucht er zusätzlich das Recht, Buckets aufzulisten (`s3:ListAllMyBuckets`).

Die Zahl der Verbindungen ist nicht begrenzt.

### Öffnen, bearbeiten und löschen

- **Öffnen:** Klicke in der Seitenleiste auf die Verbindung oder wähle **Verbinden** in ihrem
  Kontextmenü (Sekundärklick). Ist sie schon offen, wird sie nur angezeigt.
- **Trennen:** Taste ⏏︎ in der Symbolleiste.
- **Bearbeiten:** Kontextmenü → **Bearbeiten …**. Lässt du das Passwort leer, bleibt das gespeicherte
  erhalten. Zum Löschen aktiviere **Gespeichertes Passwort vergessen**.
- **Löschen:** Kontextmenü → **Löschen …**. Das Passwort wird auch aus dem Schlüsselbund entfernt.
- **Im Finder anzeigen:** Kontextmenü. Erscheint, wenn die Integration aktiv und die Verbindung im
  Finder sichtbar ist.
- **Wenn die Verbindung fehlschlägt:** Der Grund wird mit der Taste **Verbinden** zum erneuten
  Versuch angezeigt.

### Android-Smartphones (USB)

macOS kann die Dateien eines Android-Smartphones nicht von selbst öffnen. File Transfer schon, per
USB und ohne Einrichtung:

1. Verbinde das Smartphone mit einem USB-Kabel mit dem Mac und entsperre es.
2. Wähle in der USB-Mitteilung des Smartphones **Dateiübertragung**. Siehst du sie nicht, wische von
   oben nach unten und tippe auf die USB-Mitteilung.
3. In der Seitenleiste erscheinen unter deinen Verbindungen eine Linie und der Bereich
   **Android-Geräte** mit dem Smartphone: sein Name (der in seinen Einstellungen) und sein Modell.
4. Klicke darauf, um es zu öffnen.

- Der Bereich erscheint nur, solange ein Smartphone verbunden ist. Ziehst du das Kabel ab,
  verschwindet das Smartphone und seine Sitzung wird geschlossen.
- Smartphones werden **nicht** als Verbindungen **gespeichert** und erscheinen nicht im Finder (in
  dieser Version).
- Die oberste Ebene zeigt jeden Speicher als Ordner: **Interner Speicher** und, falls vorhanden, die
  **SD-Karte**.

## 4. Dateibrowser (FTP, SFTP, WebDAV, WebDAVS, S3, Android)

### Navigieren

- **Doppelklicke** auf einen Ordner oder drücke **⌘↓** / **⌘O**, um ihn zu öffnen.
- **⌘↑** oder die Taste ↑ führt zum übergeordneten Ordner. **‹ ›** gehen zurück und vor.
- Mit der **Pfadleiste** oben springst du zu jedem vorherigen Ordner.
- **⌘R** oder ⟳ aktualisiert.

### Aktionen

| Aktion | So geht’s |
|---|---|
| Neuer Ordner | ⇧⌘N, die Taste 📁+ oder das Kontextmenü |
| Umbenennen | ↩︎ auf dem Objekt oder Kontextmenü → **Umbenennen …** |
| Löschen | ⌘⌫ oder ⌦, die Taste 🗑 oder das Kontextmenü. Fragt nach und lässt sich nicht widerrufen. |
| Hochladen | Dateien oder Ordner aus dem Finder ziehen, die Taste **Hochladen …** oder Kontextmenü → **Dateien hochladen …**, oder ⌘C im Finder und ⌘V in der Anwendung |
| Laden | In den Finder oder auf den Schreibtisch ziehen, die Taste **Laden …** oder Kontextmenü → **Laden nach …** |
| Bewegen | Im Browser in einen anderen Ordner derselben Verbindung ziehen |
| Kopieren und einsetzen | ⌘C und ⌘V innerhalb einer Verbindung oder **zwischen zwei geöffneten Verbindungen** |
| Datei öffnen | Doppelklick. Eine temporäre Kopie wird geladen und mit ihrer Standard-App geöffnet. |

**Wichtige Regeln:**
- **Es wird nie unbemerkt etwas überschrieben.** Gibt es am Ziel schon ein Objekt mit gleichem Namen,
  wird das neue unter einem freien Namen gespeichert („bericht 2.pdf“), wie „Beide behalten“ im
  Finder. Umbenennen in einen vorhandenen Namen ergibt einen Fehler.
- **Änderungen an einer per Doppelklick geöffneten Datei werden nicht automatisch hochgeladen:** Es
  ist eine lokale Kopie. Ziehe sie zum Hochladen wieder in den Browser.
- **Was du in der Anwendung kopierst, kannst du nicht im Finder einsetzen,** weil der Finder keine
  entfernten Dateien aus der Zwischenablage annimmt. Verwende Drag & Drop oder **Laden nach …**.
- **WebDAV** und **S3** kopieren direkt auf dem Server. Bei den anderen Protokollen läuft eine Kopie
  über einen temporären Ordner auf dem Mac.

### Details zu den Protokollen

- **FTP:** passiver Modus, NAT-tauglich. **Keine Verschlüsselung:** Das Passwort wird im Klartext
  übertragen. Verwende es nur in vertrauenswürdigen Netzwerken; wenn der Server es erlaubt, ist SFTP
  besser.
- **SFTP:** über SSH verschlüsselt, mit Passwort- oder Schlüssel-Authentifizierung.
- **WebDAV / WebDAVS:** WebDAVS verwendet HTTPS mit der Zertifikatsprüfung des Systems, daher werden
  selbstsignierte Zertifikate abgelehnt, sofern sie nicht installiert und im Schlüsselbund als
  vertrauenswürdig markiert sind.
- **S3:**
  - **Ordner.** S3 hat keine echten Ordner: Es sind Präfixe der Namen (`fotos/2026/strand.jpg`). Die
    Anwendung zeigt sie als normale Ordner. Beim Anlegen eines leeren Ordners speichert sie ein
    Markierungsobjekt (`fotos/2026/`), damit er auch leer sichtbar ist.
  - **Umbenennen oder Bewegen eines Ordners** kopiert jedes Objekt unter dem neuen Namen und löscht
    dann die Originale. Bei vielen Objekten kann das dauern.
  - **Löschen eines Ordners** löscht alle Objekte, die mit seinem Präfix beginnen.
  - **Große Dateien.** Ab 64 MB werden sie in Teilen hochgeladen, mit durchgehendem Fortschritt.
    Schlägt der Upload fehl oder brichst du ihn ab, werden die hochgeladenen Teile verworfen.
  - **Einschränkungen:**
    - Buckets lassen sich in der Anwendung nicht erstellen, umbenennen oder löschen;
    - auf die oberste Ebene der Buckets lassen sich keine Dateien hochladen;
    - Objekte über 5 GB lassen sich auf dem Server nicht umbenennen, bewegen oder kopieren (laden und
      wieder hochladen geht).
- **Kopien zwischen zwei Verbindungen:** Sie laufen über den Mac, und es laufen so viele gleichzeitig,
  wie das Limit des **Ziels** in den Einstellungen erlaubt. Ist die Quelle FTP oder ein Android-Gerät,
  braucht jede Kopie zusätzlich eine eigene Verbindung zur Quelle, sie gehen also nicht schneller, als
  die Quelle es zulässt.
- **Android:**
  - Dateien werden **einzeln** übertragen: Das Protokoll des Smartphones (MTP) erlaubt nicht mehrere
    gleichzeitig. Du kannst währenddessen weiter navigieren.
  - **Bewegen** in einen anderen Ordner: Viele Smartphones (zum Beispiel Samsung) können nicht von
    selbst bewegen, daher kopiert die Anwendung und löscht dann das Original. Bei großen Ordnern kann das
    dauern.
  - Dateien ab **4 GB** lassen sich nicht hochladen.
  - Auf der obersten Ebene, außerhalb eines Speichers, lassen sich keine Dateien oder Ordner anlegen.

## 5. Übertragungen: Parallelität, Fortschritt und Listen

Das gilt für das, was du **in der Anwendung** machst. Was du im Finder machst, verwaltet der Finder.

### Parallele Übertragungen

- Beim Hoch- und Herunterladen oder Kopieren mehrerer Dateien (oder Ordner) werden **mehrere Dateien
  gleichzeitig** übertragen. Zuerst werden die Ordner angelegt, dann die Dateien verteilt.
- Die Höchstzahl stellst du in den **Einstellungen (⌘,)** ein, getrennt für FTP, SFTP,
  WebDAV/WebDAVS und S3 (siehe [§9](#_9-einstellungen)).
- **Ein Fehler bei einer Datei hält die anderen nicht auf.**
- Ordner anlegen, umbenennen, bewegen und löschen erfolgen der Reihe nach, außerhalb dieses Limits.

### Statusleiste: Fortschritt und Zeiten

Während Übertragungen laufen, zeigt die untere Leiste des Browsers:

- den gesamten **Fortschrittsbalken**;
- **fertige Dateien von der Gesamtzahl** und wie viele gerade laufen;
- **übertragene Bytes von der Gesamtmenge** und die **Geschwindigkeit**;
- die **vergangene Zeit** und die **geschätzte Restzeit** („Wird berechnet …“ in den ersten
  Sekunden).

Bewege den Zeiger darüber, um alle Details zu sehen. Die Taste **Abbrechen** (ⓧ) bricht alles ab,
was läuft und wartet. Bereits Übertragenes bleibt am Ziel.

### Bereich „Übertragungen“

Öffne ihn mit **⌥⌘L**, mit der Taste ⇅ in der Symbolleiste oder über die Statusleiste. Die Anwendung merkt
sich, ob du ihn offen gelassen hast.

- **Ausstehend:** zuerst die laufenden Dateien mit ihrem Fortschritt, dann die wartenden.
  - **Alle abbrechen** rechts neben dem Titel bricht alle ausstehenden Dateien ab. Bleiben 10 oder
    mehr übrig, wird vorher nachgefragt.
  - Um **eine einzelne Datei** abzubrechen, bewege den Zeiger über ihre Zeile und klicke auf ⓧ, oder
    wähle **Abbrechen** in ihrem Kontextmenü. Wartete sie, verlässt sie sofort die Warteschlange;
    wurde sie gerade übertragen, wird sie gestoppt und die nächste beginnt.
- **Übertragen:** von der neuesten zur ältesten, mit ✓ **erfolgreich** oder ⚠︎ **Fehler**. Fehler
  zeigen den Grund, und abgebrochene Dateien erscheinen als Fehler „Abgebrochen“.
- Jede Zeile zeigt, ob es ein Upload, ein Download oder eine Kopie ist, und ihr Ziel. Kontextmenü:
  **Im Finder anzeigen** (Downloads), **Zielpfad kopieren** und **Fehlergrund kopieren**.
- **Leeren** leert die Liste der übertragenen Dateien. Die Liste besteht, solange die Verbindung offen
  ist, und behält höchstens die 1000 neuesten Einträge.

## 6. SSH-Terminal

- Beim Öffnen einer **SSH**-Verbindung erscheint ein vollständiges Terminal (xterm, 256 Farben). Du
  kannst **jeden Befehl und jedes Programm** ausführen, das die Rechte deines entfernten Benutzers
  erlauben: `top`, `vim`, `sudo`, `tmux`, Control‑C …
- Die Anwendung filtert und blockiert nichts.
- Die Fenstergröße lässt sich ändern: Der Server erhält die neue Größe.
- Die **Wahltaste** funktioniert als *Meta*.
- Ein entferntes Programm kann Text in deine Zwischenablage **kopieren** (OSC 52), sie aber **nicht
  lesen**: Das ist ein Schutz der Privatsphäre.
- Beim Wechseln der Verbindung in der Seitenleiste bleiben Inhalt und Verlauf erhalten, solange die
  Sitzung offen bleibt.
- Wenn die Shell endet (zum Beispiel mit `exit`), werden der Exit-Code und die Tasten **Erneut
  verbinden** und **Schließen** angezeigt.

## 7. Sicherheit: Passwörter, Schlüssel und Server

- **Passwörter und Passphrasen:** werden im **macOS-Schlüsselbund** gespeichert. Sie werden nie in
  Dateien oder Protokolle geschrieben.
- **Private Schlüssel (SFTP und SSH):** Wähle die Schlüsseldatei, **nicht die `.pub`** (standardmäßig
  öffnet sich `~/.ssh`).
  - Unterstützt werden OpenSSH-Schlüssel vom Typ **ed25519** (empfohlen) und **RSA**.
  - RSA-Schlüssel signieren mit `ssh-rsa` (SHA‑1), das OpenSSH 8.8 oder neuer auf dem Server
    standardmäßig ablehnt. Funktioniert ein RSA-Schlüssel nicht, verwende ed25519.
  - Nicht unterstützt werden ECDSA-Schlüssel, `ssh-agent`, `~/.ssh/config` und der zweite Faktor
    (`keyboard-interactive`).
- **Serverschlüssel:**
  - Beim ersten Verbinden mit einem SFTP- oder SSH-Server wird sein Schlüssel gespeichert (*trust on
    first use*).
  - Ändert er sich später, wird die Verbindung **abgelehnt**, mit einer Warnung vor möglicher
    Täuschung.
  - Weißt du, dass der Server neu installiert wurde, klicke auf **Dem neuen Schlüssel vertrauen …**
    und bestätige.

## 8. Finder-Integration

Zeigt deine Verbindungen in der Finder-Seitenleiste unter **Orte** an, in einem einzigen Ort namens
**File Transfer**, der **einen Ordner pro Verbindung** enthält. Der Finder behandelt sie wie ein
Netzlaufwerk: Du kannst mit dem Finder Dateien öffnen, kopieren, anlegen, umbenennen, bewegen und
löschen, und der Finder zeigt den Fortschritt.

### Aktivieren

1. Aktiviere **Im Finder anzeigen** unten in der Seitenleiste der App.
2. **Nur beim ersten Mal** bittet macOS, die Erweiterung zu erlauben. Öffne **Systemeinstellungen →
   Allgemein → Anmeldeobjekte & Erweiterungen**, suche **Dateianbieter** und aktiviere **File
   Transfer**. Die Anwendung bietet an, diesen Bereich direkt zu öffnen.
3. Öffne den Finder: Unter **Orte** erscheint **File Transfer**. Um eine Verbindung immer griffbereit
   zu haben, ziehe ihren Ordner in die **Favoriten**.
4. **Beim ersten Öffnen jeder Verbindung im Finder** fragt macOS, ob
   „AmatFileTransferFileProvider“ die im Schlüsselbund gespeicherten vertraulichen Informationen
   verwenden darf („File Transfer – integración con Finder“). Klicke auf **Immer erlauben** (eventuell
   wird das Passwort deines Mac abgefragt). Dann fragt er für diese Verbindung nicht mehr.
   - Er fragt erneut, wenn du die Verbindung löschst und neu anlegst oder die Integration aus- und
     wieder einschaltest (beim Ausschalten werden diese Geheimnisse gelöscht).
   - Er fragt auch nach der Installation einer neuen App-Version, die nicht mit Developer ID signiert
     ist.
   - Eine Passwortänderung bei einer Verbindung führt **nicht** zu einer neuen Abfrage.

### Welche Verbindungen erscheinen

- Nur **FTP-, SFTP-, WebDAV-, WebDAVS- und S3**-Verbindungen, bei denen in den Einstellungen **Im
  Finder anzeigen** aktiviert ist. SSH-Verbindungen nie.
- Enthält ein Name ein `/`, zeigt der Finder es als `-`.
- Neue, gelöschte und umbenannte Verbindungen sowie Änderungen der Sichtbarkeit werden sofort
  übernommen. Änderst du Server, Benutzer, Passwort oder Startordner einer Verbindung, wird der Ort
  neu erzeugt.

### Deaktivieren

Deaktiviere **Im Finder anzeigen**. Der Ort verschwindet, und der lokale Cache sowie die mit der
Erweiterung geteilten Geheimnisse werden gelöscht.

### Signatur erforderlich

Die Finder-Integration funktioniert nur, wenn die Anwendung **mit einem Apple-Zertifikat signiert** ist
(Apple Development oder Developer ID). In unsignierten veröffentlichten Versionen ist der Schalter
deaktiviert und seine Hilfe erklärt den Grund; der Rest der Anwendung funktioniert normal. Um sie zu
nutzen, kompiliere die Anwendung mit deinem eigenen Zertifikat (siehe README).

## 9. Einstellungen

Öffne sie mit **File Transfer → Einstellungen …** in der Menüleiste oder mit **⌘,**. Es ist ein
einziges Fenster: oben die **Sprache**, unter einer Trennlinie die **gleichzeitigen Dateien pro
Verbindung**. Änderungen werden automatisch gesichert; es gibt keine OK-Taste. Schließe das Fenster
mit der roten Taste oder mit **⌘W**.

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/de/settings.png" alt="Einstellungsfenster von File Transfer: oben die Sprache und unter einer Linie die gleichzeitigen Dateien pro Verbindung" />

### Sprache

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/de/settings-language.png" alt="Geöffnetes Menü Sprache mit den sechs Sprachen, Deutsch ist markiert" />

**Sprache** ist ein Einblendmenü mit den sechs Sprachen, alphabetisch sortiert und jede in ihrer
eigenen Sprache geschrieben. Die aktuelle hat ein ✓.

So änderst du die Sprache:
1. Klicke auf das Menü **Sprache** und wähle die neue aus.
2. Die Anwendung fragt **„App jetzt neu starten?“**:
   - **Jetzt neu starten:** File Transfer wird beendet und in der neuen Sprache wieder geöffnet, mit
     deinen Verbindungen. Laufende Übertragungen werden abgebrochen; warte also, bis sie fertig sind,
     wenn du sie nicht unterbrechen willst.
   - **Später:** Du arbeitest in der aktuellen Sprache weiter. Unter der Sprache erscheint der Hinweis „Die neue
     Sprache gilt nach dem Neustart der App.“ mit der Taste **Jetzt neu starten**. Beendest du die Anwendung
     und öffnest sie wieder, ist sie schon in der neuen Sprache.
3. Wählst du vor dem Neustart wieder die aktuelle Sprache, verschwindet der Hinweis und kein Neustart
   ist nötig.

Die Finder-Erweiterung übernimmt die neue Sprache, wenn sie neu startet (siehe
[§15](#_15-haufige-probleme)).

### Gleichzeitige Dateien pro Verbindung

Legt fest, wie viele Dateien beim Hoch- und Herunterladen oder Kopieren in der Anwendung **gleichzeitig
pro Verbindung** übertragen werden. Es gibt eine Zeile pro Protokoll:

| Einstellung | Werte | Standard |
|---|---|---|
| **FTP** | 0–32 (0 = Automatisch) | 3 |
| **SFTP** | 0–32 (0 = Automatisch) | 3 |
| **WebDAV und WebDAVS** | 0–32 (0 = Automatisch) | 3 |
| **S3** | 0–32 (0 = Automatisch) | 3 |

Um ein Limit zu ändern, klicke auf die Pfeile **▲** (mehr) und **▼** (weniger) rechts in der Zeile.
Der aktuelle Wert steht links neben den Pfeilen. Unter 1 erreichst du **Automatisch** (0).

**Automatisch** überträgt so viele Dateien, wie der Server zulässt, bis zu 32 pro Verbindung. Wie die
Parallelität erreicht wird, hängt vom Protokoll ab:
- **FTP:** Jede gleichzeitige Datei öffnet eine **zusätzliche Verbindung** mit eigener Anmeldung. Die
  Hauptverbindung bleibt zum Navigieren frei, und die zusätzlichen werden am Ende geschlossen. Viele
  Server begrenzen die Verbindungen pro IP: Lassen sie keine weiteren zu, warten die Dateien, statt
  fehlzuschlagen.
- **SFTP:** verteilt die Dateien auf dieselbe SSH-Verbindung.
- **WebDAV und S3:** verwenden mehrere HTTP-Verbindungen. S3 verträgt meist hohe Limits (8–16).

Außerdem:
- Änderungen gelten **sofort** für wartende Dateien, ohne Neustart. Senkst du das Limit, werden
  laufende Übertragungen normal beendet.
- Das Limit gilt **pro Verbindung**: Zwei offene FTP-Verbindungen können jeweils ihr eigenes nutzen.
- Bei **Kopien zwischen zwei Verbindungen** gilt das Limit des **Ziels** (siehe
  [§4](#details-zu-den-protokollen)).
- **Android**-Smartphones haben keine Einstellung: Sie übertragen immer eine Datei nach der anderen,
  weil ihr Protokoll nicht mehr zulässt.
- Diese Limits **betreffen den Finder nicht**, der seine eigenen Kopien verwaltet.

**Welcher Wert ist sinnvoll?**
- Viele kleine Dateien (eine Website, Fotos): Limit erhöhen (6–8; bei S3 8–16).
- Wenige große Dateien: 2–4 reichen; mehr ist meist nicht schneller.
- Ein FTP-Server, der Verbindungen trennt oder „zu viele Verbindungen“ meldet: auf 1–2 senken.

### Weitere automatisch gesicherte Einstellungen

Außerhalb dieses Fensters merkt sich die Anwendung:
- ob der Bereich **Übertragungen** offen war (⌥⌘L);
- ob die **Finder-Integration** aktiv ist (Schalter unten in der Seitenleiste);
- Größe und Position der Fenster.

## 10. Menüs und Tastaturkurzbefehle

Zusätzlich zu den Standardmenüs von macOS:
- **Darstellung → Seitenleiste ein-/ausblenden.**
- **Ablage → Neuer Tab (⌘T):** öffnet einen weiteren Tab im selben Fenster, wie im Finder oder im
  Browser, damit mehrere Verbindungen offen bleiben. Die Tableiste erscheint von selbst; ⌘W schließt
  den Tab, ⌃⇥ wechselt zum nächsten. Zieh einen Tab heraus, um daraus ein eigenes Fenster zu machen.
- **Hilfe → Benutzerhandbuch (⌘?):** öffnet dieses Handbuch in der Anwendung, in der gewählten Sprache. Das
  Inhaltsverzeichnis führt zu jedem Abschnitt, und externe Links öffnen sich im Browser.
- **Hilfe → Über File Transfer:** die installierte Version und das AMAT-Logo. Es steht im Menü Hilfe,
  nach dem Handbuch, nicht im App-Menü.

| Kurzbefehl | Aktion |
|---|---|
| ⌘, | Einstellungen |
| ⌘T | Neuer Tab |
| ⌘? | Benutzerhandbuch |
| ⌘↑ | Übergeordneter Ordner |
| ⌘↓ / ⌘O | Ausgewählten Ordner oder ausgewählte Datei öffnen |
| ↩︎ | Umbenennen |
| ⇧⌘N | Neuer Ordner |
| ⌘⌫ / ⌦ | Löschen |
| ⌘C / ⌘V | Kopieren / Einsetzen (auch zwischen Verbindungen und aus dem Finder) |
| ⌘R | Aktualisieren |
| ⌥⌘L | Bereich „Übertragungen“ ein- oder ausblenden |

## 11. Verwendung im Terminal

Um die Finder-Integration ohne Öffnen des Fensters ein- oder auszuschalten (nützlich in Skripten):

```sh
"/Applications/AMATFileTransfer.app/Contents/MacOS/AmatFileTransfer" --finder-integration on   # oder off
```

Der Befehl wendet den Zustand an, gibt `finder-integration=on|off` aus und beendet sich.

## 12. Anwendungsbeispiele

- **Website per SFTP veröffentlichen:** Lege die Verbindung „Website Produktion“ mit deinem
  ed25519-Schlüssel an, öffne den Ordner `public_html` und ziehe den Ordner `dist` aus dem Finder
  hinein. Mit SFTP-Limit 6 werden sechs Dateien gleichzeitig hochgeladen. Prüfe im Bereich
  „Übertragungen“, dass alle ein ✓ haben.
- **Zwischen zwei Servern kopieren:** Öffne „Alter Server“ (FTP) und „Neuer Server“ (SFTP), wähle im
  ersten Ordner aus, drücke ⌘C, wechsle zum zweiten und drücke ⌘V. Jede Datei wird geladen und
  hochgeladen, so viele gleichzeitig, wie das Limit des neuen Servers, also des Ziels, erlaubt.
- **Backups auf S3 oder MinIO:** Lege eine S3-Verbindung mit dem Backup-Bucket an, lade ganze Ordner
  per Drag & Drop hoch und erhöhe das S3-Limit in den Einstellungen auf 8–16, damit es schneller geht.
- **Mit deiner WebDAV-Cloud im Finder arbeiten:** Aktiviere „Im Finder anzeigen“, ziehe den Ordner der
  Verbindung in die Favoriten und verwende Finder, Übersicht oder jede Anwendung mit den entfernten Dateien.
- **Einen Server verwalten:** Öffne die SSH-Verbindung „Router“ und arbeite mit `sudo`, `vim` oder
  `htop` wie im Terminal. Wird der Server neu installiert, warnt dich die Anwendung vor dem
  Schlüsselwechsel.
- **Große Backups per FTP laden:** Erhöhe das FTP-Limit auf 4. Akzeptiert der Server nur 2
  Verbindungen, nutzt die Anwendung 2 und der Rest wartet, ohne Fehler.

## 13. Wo deine Daten gespeichert werden

| Daten | Ort |
|---|---|
| Verbindungen (ohne Passwörter) | `~/Library/Application Support/AmatFileTransfer/connections.json` |
| Bekannte Serverschlüssel | `~/Library/Application Support/AmatFileTransfer/known_hosts.json` |
| Passwörter und Passphrasen | macOS-Schlüsselbund (Schlüsselbundverwaltung), Einträge „File Transfer – conexión“ (die mit Version 0.1.0 erstellten heißen „AMAT File Transfer – conexión“) |
| Einstellungen | `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist` |
| Per Doppelklick geöffnete Dateien | `~/Library/Caches/AmatFileTransfer/Abiertos` |

Zum vollständigen Deinstallieren:
1. Deaktiviere **Im Finder anzeigen**.
2. Lösche die Anwendung und die obigen Ordner.
3. Lösche bei Bedarf in der Schlüsselbundverwaltung die Einträge „File Transfer“ und, falls
   vorhanden, die der Version 0.1.0, „AMAT File Transfer“.

## 14. Umstieg von MacFileClient

Wenn du die Entwicklungsversion **MacFileClient** (`MFC.app`) verwendet hast, werden beim ersten
Öffnen von File Transfer automatisch kopiert:
- deine Verbindungen und die bekannten Serverschlüssel;
- deine Passwörter aus dem Schlüsselbund. macOS fragt eventuell einmal pro Passwort, ob du den Zugriff
  erlaubst: Klicke auf **Immer erlauben**;
- deine Einstellungen: Übertragungslimits, Übertragungsbereich und Finder-Integration.

Die ursprünglichen Daten **werden nicht gelöscht**, und der Umstieg erfolgt nur einmal.

Hattest du in `MFC.app` die Finder-Integration aktiviert, deaktiviere sie dort (oder lösche
`MFC.app`). Sonst zeigt der Finder zwei Orte: **MFC** und **File Transfer**. Die neue Erweiterung
braucht die Erlaubnis beim ersten Mal (siehe [§8](#_8-finder-integration)).

## 15. Häufige Probleme

| Problem | Lösung |
|---|---|
| „Kann nicht geöffnet werden, da Apple … nicht überprüfen kann“ beim Öffnen der Anwendung | Die Version ist nicht mit einem Apple-Developer-Zertifikat signiert. Siehe [Nicht signierte Version installieren](./install#gatekeeper). |
| Der Schalter „Im Finder anzeigen“ ist deaktiviert | Die Anwendung ist nicht mit einem Apple-Zertifikat signiert (oder läuft mit `swift run`). Bewege den Zeiger darüber, um den Grund zu sehen. |
| Der Finder bittet um Erlaubnis für den Schlüsselbund | Das ist beim ersten Mal pro Verbindung normal: Klicke auf **Immer erlauben**. Hast du auf **Verweigern** geklickt, zeigt der Finder beim Öffnen des Ordners einen Fehler; öffne ihn erneut und wähle **Immer erlauben**. |
| Finder-Integration aktiviert, aber der Ort erscheint nicht | Erlaube die Erweiterung in Systemeinstellungen → Allgemein → Anmeldeobjekte & Erweiterungen → Dateianbieter. |
| Der Finder bleibt beim Öffnen einer Verbindung auf „Laden …“ | Prüfe, ob für die Verbindung das Passwort gespeichert ist (bearbeite sie in der Anwendung) und ob du die Schlüsselbund-Abfrage mit **Immer erlauben** bestätigt hast. |
| Die Anwendung erscheint als „AMATFileTransfer“ statt „File Transfer“ | Die `.app` wurde umbenannt, oder der Finder zeigt alle Suffixe. Gib ihr wieder den Namen `AMATFileTransfer.app`. |
| „Es gibt bereits eine Verbindung namens …“ | Namen müssen eindeutig sein, ohne Unterscheidung von Groß-/Kleinschreibung und Akzenten. |
| SFTP/SSH: Warnung wegen geändertem Serverschlüssel | Wurde der Server neu installiert, klicke auf **Dem neuen Schlüssel vertrauen …**. Hast du das nicht erwartet, fahre nicht fort. |
| Der RSA-Schlüssel funktioniert nicht | Der Server lehnt `ssh-rsa` (SHA‑1) ab. Erzeuge einen ed25519-Schlüssel: `ssh-keygen -t ed25519`. |
| WebDAVS: Zertifikatsfehler | Der Server verwendet ein nicht vertrauenswürdiges Zertifikat. Installiere es und markiere es in der Schlüsselbundverwaltung als vertrauenswürdig. |
| S3: „Benutzername oder Passwort falsch“ | Zugriffsschlüssel-ID oder geheimer Schlüssel sind falsch, oder der Schlüssel ist auf dem Server deaktiviert. |
| S3: „Die Region der Verbindung ist nicht die des Buckets“ | Trage unter **Region** die in der Meldung genannte ein (bei AWS die des Buckets). |
| S3: „Der Bucket liegt in einer anderen Region oder auf einem anderen Server“ | Verwende bei AWS als Server den Endpunkt der Region des Buckets (`s3.<region>.amazonaws.com`). |
| S3: Zugriff verweigert beim Öffnen der Verbindung ohne Bucket | Der Schlüssel darf keine Buckets auflisten. Gib den Bucket in der Verbindung an. |
| S3: „Die Uhrzeit dieses Mac weicht zu stark ab …“ | Die Signatur läuft nach 15 Minuten ab. Aktiviere die automatische Uhrzeit in Systemeinstellungen → Allgemein → Datum & Uhrzeit. |
| S3: Eine riesige Datei lässt sich nicht umbenennen | S3 kopiert Objekte über 5 GB nicht in einem Schritt. Lade sie herunter und unter dem neuen Namen wieder hoch. |
| Android: Das Smartphone erscheint nicht in der Seitenleiste | Entsperre es und wähle in der USB-Mitteilung **Dateiübertragung**. Probiere ein anderes Kabel: Manche laden nur. |
| Android: „Das Smartphone wird von einem anderen Programm auf dem Mac verwendet“ | Beende Digitale Bilder, Fotos, Android File Transfer, OpenMTP oder MacDroid und schließe das Smartphone neu an. |
| Android: Samsung Smart Switch ist installiert | Seine Erweiterungen halten das Smartphone fest, auch wenn du die Anwendung löschst. Deaktiviere sie in Systemeinstellungen → Allgemein → Anmeldeobjekte & Erweiterungen → Erweiterungen → Treibererweiterungen (die von Samsung, von DevGuru). |
| Android: „Das Smartphone zeigt seine Dateien nicht“ | Das Smartphone ist gesperrt oder im Nur-Laden-Modus. Entsperre es, wähle **Dateiübertragung** und klicke auf Aktualisieren (⌘R). |
| Der Finder bleibt in der vorherigen Sprache | Die Finder-Erweiterung übernimmt die neue Sprache beim nächsten Start: Schalte „Im Finder anzeigen“ aus und wieder ein oder starte den Mac neu. |
| FTP: Parallele Übertragungen laufen einzeln | Der Server begrenzt die Verbindungen pro IP. Das ist normal: Die Anwendung nutzt so viele, wie er erlaubt. |
| Änderungen an einer per Doppelklick geöffneten Datei kommen nicht auf dem Server an | Es ist eine lokale Kopie. Lade sie erneut hoch, indem du sie in den Browser ziehst. |
