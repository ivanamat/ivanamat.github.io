---
title: "File Transfer 0.2.0 : S3, téléphones Android et six langues"
description: "La nouvelle version de File Transfer pour macOS ajoute les connexions S3, l’accès aux téléphones Android en USB et toute l’application en six langues."
date: "2026-12-07"
image: /assets/posts/file-transfer-0-2-0/og.png
cover: /assets/posts/file-transfer-0-2-0/main-window.png
app: macos-file-transfer-client
---

# File Transfer 0.2.0 : S3, téléphones Android et six langues

<PostMeta />

**File Transfer** est mon client de transfert de fichiers pour macOS. Il réunit dans une seule application
native FTP, SFTP, WebDAV et WebDAVS, un terminal SSH et l’intégration au Finder. La version 0.2.0 est
la plus importante à ce jour : elle ajoute les **connexions S3**, ouvre les **téléphones Android en
USB** et est disponible en **six langues**.

![Fenêtre principale de File Transfer avec plusieurs connexions enregistrées dans la barre latérale et le contenu d’un serveur](/assets/posts/file-transfer-0-2-0/main-window.png){.screenshot}

## Connexions S3 : Amazon S3, MinIO et services compatibles

Vous pouvez désormais enregistrer des connexions à un stockage S3 comme n’importe quelle autre :

- Serveur, région et ID de clé d’accès. La clé secrète est conservée dans le trousseau de macOS.
- Bucket facultatif : sans lui, la connexion affiche tous vos buckets sous forme de dossiers.
- HTTPS par défaut, avec l’option HTTP non chiffré pour les serveurs de votre réseau.

Le navigateur fonctionne comme avec les autres protocoles : créer des dossiers, renommer, déplacer,
copier sur le serveur, supprimer des dossiers avec tout leur contenu, glisser-déposer, et copier-coller
entre connexions. Les fichiers de plus de 64 Mo sont envoyés par parties, avec la progression toujours
visible. Les connexions S3 peuvent aussi apparaître dans le Finder et disposent de leur propre limite
de transferts simultanés dans les Réglages.

## Téléphones Android en USB

macOS ne sait pas ouvrir seul les fichiers d’un téléphone Android. File Transfer, si, et sans rien
configurer :

1. Branchez le téléphone au Mac avec un câble USB et déverrouillez-le.
2. Dans la notification USB du téléphone, choisissez **Transfert de fichiers**.
3. Le téléphone apparaît dans la barre latérale, sous **Appareils Android**.

Vous verrez le stockage interne et, s’il en a une, la carte SD. Vous pouvez naviguer, créer des
dossiers, renommer, déplacer, supprimer, envoyer, télécharger, glisser-déposer, et copier-coller entre
le téléphone et n’importe quelle autre connexion. Dans cette version, les téléphones ne sont pas
enregistrés comme connexions et n’apparaissent pas dans le Finder.

## En six langues

Toute l’application est disponible en **espagnol, anglais, français, allemand, portugais du Brésil et chinois
simplifié** : menus, fenêtres, erreurs, alertes et messages de l’intégration au Finder.

- Elle démarre dans la langue de macOS si c’est l’une des six ; sinon, elle vous demande de choisir.
- Vous pouvez la changer à tout moment dans les Réglages.
- Le manuel d’utilisation est intégré à l’application, dans **Aide › Manuel d’utilisation** (⌘?), dans la
  langue choisie. Il est aussi disponible sur le web.

## Et aussi

- **Onglets avec ⌘T** : **Fichier › Nouvel onglet** ouvre une autre connexion dans la même fenêtre,
  comme dans le Finder ou le navigateur.
- **Annuler des transferts est plus simple** : un bouton **Tout annuler** pour les transferts en
  attente, et une confirmation s’il reste beaucoup de fichiers.
- **Les copies entre connexions** respectent la limite de fichiers simultanés de la destination.
- **Le Finder ne reste plus bloqué** à l’ouverture des connexions si l’une d’elles utilise un
  protocole que cette version ne connaît pas.
- **Une nouvelle icône**, et des réglages réunis dans une seule fenêtre.

## Tout ce que fait File Transfer

- **Protocoles :** FTP, SFTP, WebDAV, WebDAVS et S3, ainsi que les téléphones Android en USB.
- **Navigateur de fichiers** avec toutes les opérations habituelles, le glisser-déposer et le
  copier-coller entre connexions différentes.
- **Transferts en parallèle**, avec progression, durées et liste des fichiers en attente.
- **Un terminal SSH complet**, pour exécuter n’importe quelle commande sur votre serveur.
- **Sécurité :** mots de passe dans le trousseau de macOS, clés ed25519 et RSA, et avertissement si la
  clé d’un serveur change.
- **Intégration au Finder :** vos connexions sous **Emplacements**, comme un disque réseau.

## Téléchargez-la

File Transfer nécessite macOS 15 Sequoia ou une version ultérieure, sur un Mac avec puce Apple ou
Intel.

- [Installer File Transfer](/fr/apps/macos-file-transfer-client/install) :
  téléchargement, vérification du SHA-256 et première ouverture.
- [Guide d’utilisation](/fr/apps/macos-file-transfer-client/user_guide),
  avec toutes les fonctions expliquées pas à pas.

Si vous trouvez un bug ou s’il vous manque quelque chose, vous pouvez
[ouvrir une issue sur GitHub](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
