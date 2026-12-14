---
title: "File Transfer 0.2.0: S3, Android-Smartphones und sechs Sprachen"
description: "Die neue Version von File Transfer für macOS bringt S3-Verbindungen, Zugriff auf Android-Smartphones per USB und die ganze Anwendung in sechs Sprachen."
date: "2026-12-07"
image: /assets/posts/file-transfer-0-2-0/og.png
cover: /assets/posts/file-transfer-0-2-0/main-window.png
app: macos-file-transfer-client
---

# File Transfer 0.2.0: S3, Android-Smartphones und sechs Sprachen

<PostMeta />

**File Transfer** ist mein Client für Dateiübertragungen unter macOS. Er vereint FTP, SFTP, WebDAV
und WebDAVS, ein SSH-Terminal und die Finder-Integration in einer einzigen nativen Anwendung. Version 0.2.0
ist das bisher größte Update: Sie bringt **S3-Verbindungen**, öffnet **Android-Smartphones per USB**
und ist in **sechs Sprachen** verfügbar.

![Hauptfenster von File Transfer mit mehreren gespeicherten Verbindungen in der Seitenleiste und dem Inhalt eines Servers](/assets/posts/file-transfer-0-2-0/main-window.png){.screenshot}

## S3-Verbindungen: Amazon S3, MinIO und kompatible Dienste

Du kannst jetzt Verbindungen zu S3-Speicher wie jede andere speichern:

- Server, Region und Zugriffsschlüssel-ID. Der geheime Schlüssel wird im macOS-Schlüsselbund
  gespeichert.
- Optionaler Bucket: Ohne ihn zeigt die Verbindung alle deine Buckets als Ordner.
- Standardmäßig HTTPS, mit der Option für unverschlüsseltes HTTP bei Servern in deinem Netzwerk.

Der Browser funktioniert wie bei den anderen Protokollen: Ordner erstellen, umbenennen, verschieben,
auf dem Server kopieren, Ordner mit ihrem gesamten Inhalt löschen, Drag & Drop sowie Kopieren und
Einsetzen zwischen Verbindungen. Dateien über 64 MB werden in Teilen hochgeladen, mit stets
sichtbarem Fortschritt. S3-Verbindungen können auch im Finder erscheinen und haben in den
Einstellungen ein eigenes Limit für gleichzeitige Übertragungen.

## Android-Smartphones per USB

macOS kann die Dateien eines Android-Smartphones nicht selbst öffnen. File Transfer schon, ganz ohne
Einrichtung:

1. Verbinde das Smartphone per USB-Kabel mit dem Mac und entsperre es.
2. Wähle in der USB-Mitteilung des Smartphones **Dateiübertragung**.
3. Das Smartphone erscheint in der Seitenleiste unter **Android-Geräte**.

Du siehst den internen Speicher und, falls vorhanden, die SD-Karte. Du kannst navigieren, Ordner
erstellen, umbenennen, verschieben, löschen, hochladen, herunterladen, Drag & Drop nutzen sowie
zwischen dem Smartphone und jeder anderen Verbindung kopieren und einsetzen. In dieser Version werden
Smartphones nicht als Verbindungen gespeichert und erscheinen nicht im Finder.

## In sechs Sprachen

Die ganze Anwendung ist auf **Spanisch, Englisch, Französisch, Deutsch, brasilianischem Portugiesisch und
vereinfachtem Chinesisch** verfügbar: Menüs, Fenster, Fehler, Hinweise und die Meldungen der
Finder-Integration.

- Sie startet in der Sprache von macOS, wenn es eine der sechs ist; andernfalls fragt sie nach.
- Du kannst sie jederzeit in den Einstellungen ändern.
- Das Benutzerhandbuch ist in die Anwendung integriert, unter **Hilfe › Benutzerhandbuch** (⌘?), in der
  gewählten Sprache. Es ist auch im Web verfügbar.

## Außerdem

- **Tabs mit ⌘T**: **Ablage › Neuer Tab** öffnet eine weitere Verbindung im selben Fenster, wie im
  Finder oder im Browser.
- **Übertragungen abbrechen ist einfacher**: eine Taste **Alle abbrechen** für ausstehende
  Übertragungen und eine Bestätigung, wenn noch viele Dateien übrig sind.
- **Kopien zwischen Verbindungen** richten sich nach dem Limit gleichzeitiger Dateien des Ziels.
- **Der Finder hängt nicht mehr** beim Öffnen der Verbindungen, wenn eine davon ein Protokoll nutzt,
  das diese Version nicht kennt.
- **Ein neues Symbol**, und die Einstellungen in einem einzigen Fenster.

## Alles, was File Transfer kann

- **Protokolle:** FTP, SFTP, WebDAV, WebDAVS und S3 sowie Android-Smartphones per USB.
- **Dateibrowser** mit allen üblichen Aktionen, Drag & Drop sowie Kopieren und Einsetzen zwischen
  verschiedenen Verbindungen.
- **Parallele Übertragungen** mit Fortschritt, Zeiten und einer Liste ausstehender Dateien.
- **Ein vollständiges SSH-Terminal**, um beliebige Befehle auf deinem Server auszuführen.
- **Sicherheit:** Passwörter im macOS-Schlüsselbund, ed25519- und RSA-Schlüssel und eine Warnung,
  wenn sich der Schlüssel eines Servers ändert.
- **Finder-Integration:** deine Verbindungen unter **Orte**, wie ein Netzlaufwerk.

## Herunterladen

File Transfer benötigt macOS 15 Sequoia oder neuer, auf einem Mac mit Apple Chip oder Intel.

- [File Transfer installieren](/de/apps/macos-file-transfer-client/install):
  Download, SHA-256-Prüfung und das erste Öffnen.
- [Benutzerhandbuch](/de/apps/macos-file-transfer-client/user_guide),
  mit allen Funktionen Schritt für Schritt erklärt.

Wenn du einen Fehler findest oder dir etwas fehlt, kannst du
[ein Issue auf GitHub eröffnen](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
