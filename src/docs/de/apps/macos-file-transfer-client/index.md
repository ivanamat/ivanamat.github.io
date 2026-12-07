---
title: File Transfer
description: Nativer macOS-Client für FTP, SFTP, WebDAV, WebDAVS und S3, mit SSH-Terminal, Android-Handys und Finder-Integration.
---

<div class="app-header">
<AppIcon slug="macos-file-transfer-client" :size="96" />
<div>

# File Transfer

<span class="app-vendor">AMAT</span>

</div>
</div>

Nativer macOS-Client für **FTP**-, **SFTP**-, **WebDAV**-, **WebDAVS**- und **S3**-Server sowie für
per USB verbundene **Android-Handys**, mit einem vollständigen **SSH-Terminal**. Speichere alle
Verbindungen unter einem Namen, öffne sie mit einem Klick und zeig sie auf Wunsch im Finder an, als
wären sie ein Laufwerk.

[Laden und installieren](./install) · [Benutzerhandbuch](./user_guide)

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="Hauptfenster von File Transfer mit zwei gespeicherten Verbindungen in der Seitenleiste (spanische Oberfläche)" width="903" />

## Funktionen

- **Gespeicherte Verbindungen.** So viele du brauchst, jede mit eigenem Namen. Passwörter und
  Passphrasen der Schlüssel werden im macOS-Schlüsselbund gespeichert.
- **Dateibrowser.** Pfadleiste, zurück und vor; Ordner anlegen, umbenennen, löschen, hochladen,
  herunterladen und Dateien öffnen; Drag-and-drop vom und zum Finder; Kopieren und Einsetzen innerhalb
  einer Verbindung und zwischen Verbindungen. Nichts wird jemals stillschweigend überschrieben.
- **Vollständiges SSH-Terminal.** Jeder Befehl und jedes interaktive Programm, das die Rechte des
  entfernten Benutzers erlauben, mit Passwort oder ed25519/RSA-Schlüssel.
- **Serversicherheit.** Der Schlüssel jedes SFTP- oder SSH-Servers wird beim ersten Mal gespeichert,
  und die Anwendung warnt dich, wenn er sich ändert.
- **Parallele Übertragungen**, pro Protokoll einstellbar, mit Fortschritt, Geschwindigkeit, verstrichener
  und verbleibender Zeit und einem Bereich mit den ausstehenden und übertragenen Dateien.
- **S3 und kompatible Dienste.** Amazon S3, MinIO und andere kompatible Dienste, mit ihren Buckets
  als Ordner.
- **Android-Handys.** Durchsuche und kopiere Dateien im internen Speicher und auf der SD-Karte eines
  per USB verbundenen Handys.
- **Finder-Integration.** Deine Verbindungen erscheinen im Finder unter „Orte“, mit einem Ordner pro
  Verbindung. Ein Schalter aktiviert und deaktiviert sie.

::: info Sprache der Anwendung
Seit Version 0.2.0 gibt es die Anwendung auf **Spanisch**, **Englisch**, **Französisch**, **Deutsch**,
**brasilianischem Portugiesisch** und **vereinfachtem Chinesisch**. Sie folgt der Sprache von macOS,
und du kannst sie in den Einstellungen ändern.
:::

## Voraussetzungen

- macOS 15 Sequoia oder neuer.
- Ein Mac mit Apple Silicon oder Intel.

Sieh dir an, [wie du sie installierst](./install), auch was zu tun ist, wenn macOS das erste Öffnen blockiert.
