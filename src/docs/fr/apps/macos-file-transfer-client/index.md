---
title: File Transfer
description: Client natif pour macOS de FTP, SFTP, WebDAV, WebDAVS et S3, avec terminal SSH, téléphones Android et intégration au Finder.
---

<div class="app-header">
<AppIcon slug="macos-file-transfer-client" :size="96" />
<div>

# File Transfer

<span class="app-vendor">AMAT</span>

</div>
</div>

Client natif pour macOS qui fonctionne avec les serveurs **FTP**, **SFTP**, **WebDAV**, **WebDAVS** et
**S3**, et avec les **téléphones Android** connectés en USB, avec un **terminal SSH** complet.
Enregistrez toutes vos connexions sous un nom, ouvrez-les d’un clic et, si vous le souhaitez,
affichez-les dans le Finder comme s’il s’agissait d’un disque.

[Télécharger et installer](./install) · [Guide d’utilisation](./user_guide)

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="Fenêtre principale de File Transfer avec deux connexions enregistrées dans la barre latérale (interface en espagnol)" width="903" />

## Fonctions

- **Connexions enregistrées.** Autant que nécessaire, chacune avec son nom. Les mots de passe et les
  phrases secrètes des clés sont stockés dans le trousseau de macOS.
- **Navigateur de fichiers.** Barre de chemin, précédent et suivant ; créer des dossiers, renommer,
  supprimer, envoyer, télécharger et ouvrir des fichiers ; glisser-déposer depuis et vers le Finder ;
  copier et coller dans une connexion et entre connexions. Rien n’est jamais écrasé sans prévenir.
- **Terminal SSH complet.** Toute commande ou tout programme interactif autorisé par les droits de
  l’utilisateur distant, avec mot de passe ou clé ed25519/RSA.
- **Sécurité des serveurs.** La clé de chaque serveur SFTP ou SSH est enregistrée la première fois,
  et l’application vous avertit si elle change.
- **Transferts en parallèle**, configurables par protocole, avec progression, vitesse, temps écoulé
  et temps restant, et un panneau avec les listes en attente et transférées.
- **S3 et services compatibles.** Amazon S3, MinIO et d’autres services compatibles, avec leurs
  buckets comme dossiers.
- **Téléphones Android.** Parcourez et copiez les fichiers de la mémoire interne et de la carte SD
  d’un téléphone connecté en USB.
- **Intégration au Finder.** Vos connexions apparaissent dans la section « Emplacements » du Finder,
  avec un dossier par connexion. Elle s’active et se désactive avec un interrupteur.

::: info Langue de l’application
Depuis la version 0.2.0, l’application est disponible en **espagnol**, **anglais**, **français**,
**allemand**, **portugais du Brésil** et **chinois simplifié**. Elle suit la langue de macOS, et vous
pouvez la changer dans les Réglages.
:::

## Configuration requise

- macOS 15 Sequoia ou version ultérieure.
- Un Mac avec Apple Silicon ou Intel.

Voyez [comment l’installer](./install), y compris que faire si macOS bloque la première ouverture.
