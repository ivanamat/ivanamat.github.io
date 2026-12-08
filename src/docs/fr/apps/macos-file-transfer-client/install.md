---
title: Installer File Transfer
description: Configuration requise, téléchargement de la dernière version et installation de File Transfer pour macOS.
---

# Installer File Transfer

<DownloadButton app="macos-file-transfer-client" />

## Configuration requise

- **macOS 15 Sequoia** ou version ultérieure.
- Un Mac avec **Apple Silicon** ou **Intel**.
- Environ 50 Mo d’espace libre.

::: info Langue de l’application
Depuis la version 0.2.0, l’application est disponible en **espagnol**, **anglais**, **français**,
**allemand**, **portugais du Brésil** et **chinois simplifié**. Elle suit la langue de macOS, et vous
pouvez la changer dans les Réglages.
:::

## Dernière version

<!-- download:start -->
<!-- Bloc généré automatiquement à chaque version ; ne le modifiez pas à la main. -->

- **Version:** 0.2.1 (publiée le 2026-12-08)
- **Téléchargement:** [AMAT-File-Transfer-0.2.1.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-file-transfer-client-v0.2.1/AMAT-File-Transfer-0.2.1.dmg)
- **SHA-256:** `6c52aab751e3f038076486b63a86c7215989398f6e12beea4ddbc4037971a9ab`
- [Toutes les versions](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-file-transfer-client-v&expanded=true)

<!-- download:end -->

## Installation

1. Téléchargez le fichier `.dmg` de la dernière version.
2. Ouvrez-le et faites glisser l’application dans le dossier **Applications**.
3. Éjectez le disque `.dmg` et ouvrez l’application depuis **Applications** ou le **Launchpad**. Si macOS la
   bloque, suivez la section suivante.

::: info Nom de l’application et nom du fichier
L’application s’appelle **File Transfer**, et c’est ainsi que vous la verrez dans le Finder, le Dock, le
Launchpad, Spotlight et la barre des menus. Le fichier s’appelle `AMATFileTransfer.app`, sans espaces,
pour que les chemins du Terminal n’aient pas besoin de guillemets ; vous ne le verrez que dans le
Terminal, dans « Lire les informations » ou si le Finder affiche toutes les extensions. Ne le
renommez pas.
:::

## Si macOS bloque la première ouverture {#gatekeeper}

Tant que l’application n’a pas de certificat **Apple Developer ID**, les versions sont **signées ad hoc** et
**non notarisées**. macOS (Gatekeeper) n’ouvre directement les applications téléchargées sur Internet que si
Apple les a vérifiées. L’avertissement ne signifie pas que l’application est dangereuse, mais qu’**Apple ne
l’a pas vérifiée**.

La première fois, vous verrez un avertissement du type *« Impossible d’ouvrir “File Transfer”, car
Apple ne peut pas vérifier qu’il ne contient pas de logiciel malveillant »*. Vous pouvez l’ouvrir de
deux façons. Il suffit de le faire une fois.

### Option A : depuis les Réglages Système (recommandé)

1. Essayez d’ouvrir l’application et cliquez sur **OK** (ou **Terminé**) dans l’avertissement.
2. Ouvrez **Réglages Système → Confidentialité et sécurité**.
3. Faites défiler jusqu’à la section **Sécurité**. Vous verrez *« “File Transfer” a été bloqué… »*.
   Cliquez sur **Ouvrir quand même**.
4. Confirmez avec votre mot de passe ou Touch ID et cliquez sur **Ouvrir** dans la dernière fenêtre.

::: tip
Sur macOS 15 ou version ultérieure, l’ancienne astuce Contrôle-clic → « Ouvrir » ne fonctionne plus :
utilisez les Réglages Système ou l’option B.
:::

### Option B : depuis le Terminal

Supprimez l’attribut de quarantaine que macOS ajoute aux fichiers téléchargés, puis ouvrez l’application
normalement :

```sh
xattr -cr /Applications/AMATFileTransfer.app
```

`xattr -cr` ne supprime que les attributs étendus de cette application (dont `com.apple.quarantine`). Il ne
désactive Gatekeeper pour rien d’autre. Ne le faites qu’avec des applications d’une source de confiance.

::: warning Intégration au Finder
L’intégration au Finder exige que l’application soit signée avec un certificat Apple : elle n’est donc **pas
disponible** dans les versions signées ad hoc. Le reste de l’application fonctionne normalement.
:::

## Vérifier le téléchargement

Chaque version est publiée avec sa somme SHA-256, indiquée ci-dessus et dans le fichier
`SHA256SUMS.txt` de la version. Pour vérifier que le `.dmg` n’a pas été modifié :

1. Ouvrez le **Terminal** et tapez `shasum -a 256 ` (avec une espace à la fin).
2. Faites glisser le `.dmg` téléchargé dans la fenêtre du Terminal et appuyez sur **Retour**.
3. Comparez le résultat avec la somme SHA-256 ci-dessus : elles doivent être identiques.

```sh
shasum -a 256 ~/Downloads/nom-du-fichier.dmg
```

## Mettre à jour

Téléchargez la nouvelle version et remplacez l’application dans **Applications**. Vos connexions, mots de
passe et préférences sont conservés.

## Désinstaller

1. Si vous l’utilisez, désactivez **Afficher dans le Finder** dans l’app.
2. Supprimez `AMATFileTransfer.app` du dossier **Applications**.
3. Pour supprimer aussi vos données, effacez :
   - `~/Library/Application Support/AmatFileTransfer/`
   - `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist`
   - `~/Library/Caches/AmatFileTransfer/`
   - Si vous le souhaitez, les éléments « File Transfer » dans **Trousseaux d’accès** et, si vous avez
     installé la version 0.1.0, ceux nommés « AMAT File Transfer ».

Plus de détails dans le [guide d’utilisation](./user_guide).
