---
title: Installer Sitemap Generator
description: Configuration requise, téléchargement de la dernière version et installation de Sitemap Generator pour macOS.
---

# Installer Sitemap Generator

<DownloadButton app="macos-sitemap-generator" />

## Configuration requise

- **macOS 15 Sequoia** ou version ultérieure.
- Un Mac avec **Apple Silicon** ou **Intel**.
- Environ 20 Mo d’espace libre.

::: info Langue de l’application
L’application est pour l’instant disponible uniquement en **espagnol**.
:::

## Dernière version

<!-- download:start -->
<!-- Bloc généré automatiquement à chaque version ; ne le modifiez pas à la main. -->

- **Version:** 0.1.0 (publiée le 2026-12-05)
- **Téléchargement:** [AMAT-Sitemap-Generator-0.1.0.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-sitemap-generator-v0.1.0/AMAT-Sitemap-Generator-0.1.0.dmg)
- **SHA-256:** `7add35574b5f43411573ef33ee43a65c3c9a5117b85adc30716a6a67e34d7eb9`
- [Toutes les versions](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-sitemap-generator-v&expanded=true)

<!-- download:end -->

## Installation

1. Téléchargez le fichier `.dmg` de la dernière version.
2. Ouvrez-le et faites glisser l’application dans le dossier **Applications**.
3. Éjectez le disque `.dmg` et ouvrez l’application depuis **Applications** ou le **Launchpad**. Si macOS la
   bloque, suivez la section suivante.

::: info Nom de l’application et nom du fichier
L’application s’appelle **Sitemap Generator**, et c’est ainsi que vous la verrez dans le Finder, le Dock, le
Launchpad, Spotlight et la barre des menus. Le fichier s’appelle `AMATSitemapGenerator.app`, sans espaces,
pour que les chemins du Terminal n’aient pas besoin de guillemets ; vous ne le verrez que dans le
Terminal, dans « Lire les informations » ou si le Finder affiche toutes les extensions. Ne le
renommez pas.
:::

## Si macOS bloque la première ouverture {#gatekeeper}

Tant que l’application n’a pas de certificat **Apple Developer ID**, les versions sont **signées ad hoc** et
**non notarisées**. macOS (Gatekeeper) n’ouvre directement les applications téléchargées sur Internet que si
Apple les a vérifiées. L’avertissement ne signifie pas que l’application est dangereuse, mais qu’**Apple ne
l’a pas vérifiée**.

La première fois, vous verrez un avertissement du type *« Impossible d’ouvrir “Sitemap Generator”, car
Apple ne peut pas vérifier qu’il ne contient pas de logiciel malveillant »*. Vous pouvez l’ouvrir de
deux façons. Il suffit de le faire une fois.

### Option A : depuis les Réglages Système (recommandé)

1. Essayez d’ouvrir l’application et cliquez sur **OK** (ou **Terminé**) dans l’avertissement.
2. Ouvrez **Réglages Système → Confidentialité et sécurité**.
3. Faites défiler jusqu’à la section **Sécurité**. Vous verrez *« “Sitemap Generator” a été bloqué… »*.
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
xattr -cr /Applications/AMATSitemapGenerator.app
```

`xattr -cr` ne supprime que les attributs étendus de cette application (dont `com.apple.quarantine`). Il ne
désactive Gatekeeper pour rien d’autre. Ne le faites qu’avec des applications d’une source de confiance.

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

Téléchargez la nouvelle version et remplacez l’application dans **Applications**. L’application ne conserve aucune
donnée entre les sessions : il n’y a rien à migrer.

## Désinstaller

1. Quittez l’application et supprimez `AMATSitemapGenerator.app` du dossier **Applications**.
2. Si vous le souhaitez, supprimez son conteneur de sandbox. L’application n’y enregistre rien et il occupe
   très peu de place :
   1. Dans le Finder, appuyez sur **⇧⌘G**, tapez `~/Library/Containers/` et appuyez sur **Retour**.
   2. Faites glisser le dossier `es.ivanamat.AmatSitemapGenerator` dans la **Corbeille** et confirmez
      avec votre mot de passe ou Touch ID.

::: info Le Terminal ne peut pas supprimer le conteneur
macOS protège les conteneurs des applications, même contre `sudo` : `rm` répond *Operation not permitted*.
Supprimez-le depuis le Finder ou, si vous préférez le Terminal, accordez-lui d’abord l’**Accès complet
au disque** dans **Réglages Système → Confidentialité et sécurité**.
:::

Les sitemaps et rapports que vous avez enregistrés vous appartiennent et ne sont pas supprimés.

Plus de détails dans le [guide d’utilisation](./user_guide).
