---
title: "Guide d’utilisation de File Transfer"
description: "Guide d’utilisation de File Transfer : Client natif FTP, SFTP, WebDAV, WebDAVS et S3, avec terminal SSH, téléphones Android et intégration au Finder."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la application; los cambios se hacen en su repo.
---

# Guide d’utilisation de File Transfer

> Document vivant, traduit du guide en espagnol (`docs/es/USER_GUIDE.md`), qui fait référence. Il est
> mis à jour chaque fois qu’une fonction est ajoutée ou modifiée.

File Transfer est un client macOS natif pour travailler avec des serveurs **FTP**, **SFTP**,
**WebDAV** et **WebDAVS**, avec du stockage **S3** (Amazon S3, MinIO et compatibles), avec des
**téléphones Android** connectés en USB, et pour ouvrir un **terminal SSH** complet. Il enregistre
toutes vos connexions sous un nom, les ouvre d’un clic et, si vous le souhaitez, les affiche dans le
Finder comme s’il s’agissait d’un disque.

## Sommaire

1. [Configuration requise et installation](#_1-configuration-requise-et-installation)
2. [La fenêtre principale](#_2-la-fenetre-principale)
3. [Connexions enregistrées](#_3-connexions-enregistrees)
4. [Explorateur de fichiers](#_4-explorateur-de-fichiers-ftp-sftp-webdav-webdavs-s3-android)
5. [Transferts : parallélisme, progression et listes](#_5-transferts-parallelisme-progression-et-listes)
6. [Terminal SSH](#_6-terminal-ssh)
7. [Sécurité : mots de passe, clés et serveurs](#_7-securite-mots-de-passe-cles-et-serveurs)
8. [Intégration au Finder](#_8-integration-au-finder)
9. [Réglages](#_9-reglages)
10. [Menus et raccourcis clavier](#_10-menus-et-raccourcis-clavier)
11. [Utilisation depuis le Terminal](#_11-utilisation-depuis-le-terminal)
12. [Cas d’usage](#_12-cas-d-usage)
13. [Où sont enregistrées vos données](#_13-ou-sont-enregistrees-vos-donnees)
14. [Migration depuis MacFileClient](#_14-migration-depuis-macfileclient)
15. [Problèmes fréquents](#_15-problemes-frequents)

---

## 1. Configuration requise et installation

- macOS 15 Sequoia ou ultérieur, sur un Mac avec puce Apple ou processeur Intel.
- Pour installer une version publiée ou compiler depuis le code, suivez le [README](./install) :
  - [Installer une version publiée](./install)
  - [Installer une version non signée](./install#gatekeeper)

Le fichier de l’application s’appelle `AMATFileTransfer.app`, sans espaces, pour que les chemins du Terminal
n’aient pas besoin de guillemets. Le Finder, le Dock, Launchpad, Spotlight et la barre des menus
l’affichent sous le nom **File Transfer**. Vous ne verrez le nom du fichier que dans le Terminal,
dans « Lire les informations » ou si « Afficher toutes les extensions » est activé dans les réglages
du Finder. Ne renommez pas l’application : sinon, macOS affichera le nouveau nom au lieu de « File
Transfer ».

### Langue

File Transfer est disponible en **allemand** (Deutsch), **anglais** (English), **chinois simplifié**
(简体中文), **espagnol** (Español), **français** et **portugais du Brésil** (Português (Brasil)).

- **À la première ouverture**, l’application utilise la langue de macOS (la première de Réglages Système →
  Général → Langue et région), sans rien demander. Tant que vous n’en choisissez pas une autre dans
  les réglages de l’application, File Transfer suit macOS : si vous changez la langue du système, l’application
  l’utilise à sa prochaine ouverture.
- **Si macOS est dans une langue que l’application n’a pas** (par exemple le catalan, l’italien ou le chinois
  traditionnel), une fenêtre s’affiche pour en choisir une. Les langues sont classées par ordre
  alphabétique, chacune écrite dans sa propre langue, et l’espagnol est déjà sélectionné, mis en
  évidence et coché ✓. Choisissez-en une et cliquez sur **Continuer** ; si ce n’est pas l’espagnol,
  l’application redémarre seule pour l’appliquer.
- Pour la changer à tout moment : **Réglages → Langue** (voir [§9](#_9-reglages)). Une
  langue choisie là est enregistrée et ne suit plus celle de macOS.
- La langue s’applique à toute l’application : menus, fenêtres, messages d’erreur, manuel d’utilisation et
  messages de l’intégration au Finder.

## 2. La fenêtre principale

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="Fenêtre principale de File Transfer avec des connexions enregistrées dans la barre latérale (interface en espagnol)" width="903" />

- **Barre latérale « Connexions » :** vos connexions enregistrées, par ordre alphabétique. Chacune
  indique le protocole, le serveur et « Finder » si elle est visible dans le Finder. La marque de
  droite indique l’état : ● vert si elle est connectée, ◌ pendant la connexion et ⚠︎ rouge en cas
  d’erreur.
- **Bouton « + » (Nouvelle connexion) :** tout à droite de la barre d’outils.
- **Titre :** sans connexion ouverte, la fenêtre n’affiche pas de titre. Avec une connexion
  ouverte, elle affiche son nom.
- **Section « Appareils Android » :** sous les connexions, après une ligne de séparation, elle
  apparaît tant qu’un téléphone Android est connecté en USB (voir [§3](#telephones-android-usb)).
- **Détail :** l’explorateur de fichiers (FTP, SFTP, WebDAV, WebDAVS, S3 et Android) ou le terminal
  (SSH) de la connexion sélectionnée. Pendant la connexion, ou en cas d’échec, il affiche l’état et
  les informations de la connexion.
- **Interrupteur « Afficher dans le Finder » :** en bas de la barre latérale (voir
  [§8](#_8-integration-au-finder)).

L’interface utilise les couleurs du système : elle s’adapte au mode clair ou sombre et à la couleur
d’accentuation choisie dans Réglages Système.

## 3. Connexions enregistrées

### Créer une connexion

1. Cliquez sur **+** dans la barre d’outils (ou sur **Nouvelle connexion…** si vous n’en avez
   encore aucune).
2. Remplissez les champs :

| Champ | Description |
|---|---|
| **Nom** | Identifie la machine. Il doit être unique : majuscules et accents sont ignorés, donc « Production » et « production » sont considérés comme identiques. |
| **Protocole** | FTP, SFTP, WebDAV, WebDAVS, S3 ou SSH. |
| **Serveur** | Nom ou adresse IP, sans protocole ni chemin (`exemple.com`, `192.168.1.10`). |
| **Port** | Facultatif. S’il est vide, celui du protocole est utilisé : FTP 21, SFTP/SSH 22, WebDAV 80, WebDAVS 443 et S3 443 (80 en HTTP). |
| **Dossier initial** | Facultatif, et sans effet en SSH. S’il est vide, votre dossier de départ sur le serveur s’ouvre. |
| **Utilisateur** | Votre utilisateur distant. En FTP, vide signifie accès anonyme. En S3, il s’appelle **ID de clé d’accès**. |
| **Authentification** | En SFTP et SSH, **Mot de passe** ou **Clé privée** (voir [§7](#_7-securite-mots-de-passe-cles-et-serveurs)). |
| **Mot de passe / Phrase secrète de la clé** | Facultatif. Enregistré dans le trousseau de macOS. En S3, il s’appelle **Clé secrète** et il est obligatoire. |
| **Afficher dans le Finder** | Uniquement en FTP, SFTP, WebDAV, WebDAVS et S3. Activé par défaut. |

3. Cliquez sur **Ajouter**.

### Connexions S3 (Amazon S3, MinIO et compatibles)

Une connexion S3 comporte en plus ces champs :

| Champ | Description |
|---|---|
| **Serveur** | Le point de terminaison, sans `https://`. Sur AWS, celui de la région du bucket (`s3.eu-west-1.amazonaws.com`) ; sur MinIO, celui de votre serveur (`s3.exemple.com`). |
| **Région** | Celle de la signature. Par défaut `us-east-1`, utilisée par MinIO si aucune autre n’est configurée. Sur AWS, la région du bucket (`eu-west-1`…). |
| **Bucket** | Facultatif. S’il est indiqué, la connexion s’ouvre dedans et n’en sort pas. S’il est vide, la racine affiche **tous vos buckets** comme des dossiers. |
| **Dossier initial** | Facultatif : un dossier dans le bucket (ou `/bucket/dossier` si aucun bucket n’est indiqué). |
| **ID de clé d’accès** et **Clé secrète** | Les identifiants S3. La clé secrète est enregistrée dans le trousseau et n’est jamais envoyée : chaque requête ne porte qu’une signature (Signature V4). |
| **Utiliser HTTP sans chiffrement** | Désactivé par défaut (HTTPS). Activez-le uniquement pour un serveur MinIO sur un réseau de confiance : les fichiers transitent sans chiffrement. |
| **Adressage** | **Automatique** (recommandé) : `bucket.serveur` sur AWS et `serveur/bucket` sur MinIO et les autres. Vous pouvez forcer l’un ou l’autre si votre fournisseur l’exige. |

La clé d’accès n’a besoin que des autorisations sur les buckets utilisés. Sans bucket dans la
connexion, elle doit aussi pouvoir lister les buckets (`s3:ListAllMyBuckets`).

Le nombre de connexions n’est pas limité.

### Ouvrir, modifier et supprimer

- **Ouvrir :** cliquez sur la connexion dans la barre latérale, ou utilisez **Se connecter** dans son
  menu contextuel (clic secondaire). Si elle est déjà ouverte, elle est simplement affichée.
- **Se déconnecter :** bouton ⏏︎ de la barre d’outils.
- **Modifier :** menu contextuel → **Modifier…**. Si vous laissez le mot de passe vide, celui
  enregistré est conservé. Pour l’effacer, activez **Oublier le mot de passe enregistré**.
- **Supprimer :** menu contextuel → **Supprimer…**. Son mot de passe est aussi supprimé du trousseau.
- **Afficher dans le Finder :** menu contextuel. Apparaît si l’intégration est active et la
  connexion visible dans le Finder.
- **Si la connexion échoue :** la cause s’affiche avec le bouton **Se connecter** pour réessayer.

### Téléphones Android (USB)

macOS ne sait pas ouvrir seul les fichiers d’un téléphone Android. File Transfer, si, en USB et sans
rien configurer :

1. Branchez le téléphone au Mac avec un câble USB et déverrouillez-le.
2. Dans la notification USB du téléphone, choisissez **Transfert de fichiers**. Si vous ne la voyez
   pas, faites glisser vers le bas depuis le haut de l’écran et touchez la notification USB.
3. Dans la barre latérale, sous vos connexions, apparaissent une ligne et la section **Appareils
   Android** avec le téléphone : son nom (celui défini dans ses réglages) et son modèle.
4. Cliquez dessus pour l’ouvrir.

- La section n’apparaît que lorsqu’un téléphone est connecté. Quand vous débranchez le câble, le
  téléphone disparaît et sa session se ferme.
- Les téléphones **ne sont pas enregistrés** comme connexions et n’apparaissent pas dans le Finder
  (dans cette version).
- La racine affiche chaque stockage comme un dossier : **Stockage interne** et, si le téléphone en a
  une, la **carte SD**.

## 4. Explorateur de fichiers (FTP, SFTP, WebDAV, WebDAVS, S3, Android)

### Naviguer

- **Double-cliquez** sur un dossier, ou appuyez sur **⌘↓** / **⌘O**, pour y entrer.
- **⌘↑** ou le bouton ↑ pour aller au dossier parent. **‹ ›** pour reculer et avancer.
- La **barre de chemin** en haut permet de revenir à n’importe quel dossier précédent.
- **⌘R** ou ⟳ pour actualiser.

### Opérations

| Action | Comment |
|---|---|
| Nouveau dossier | ⇧⌘N, le bouton 📁+ ou le menu contextuel |
| Renommer | ↩︎ sur l’élément, ou menu contextuel → **Renommer…** |
| Supprimer | ⌘⌫ ou ⌦, le bouton 🗑 ou le menu contextuel. Demande une confirmation et ne peut pas être annulé. |
| Envoyer | Faites glisser des fichiers ou dossiers depuis le Finder, utilisez le bouton **Envoyer…** ou le menu contextuel → **Envoyer des fichiers…**, ou ⌘C dans le Finder et ⌘V dans l’application |
| Télécharger | Faites glisser vers le Finder ou le bureau, utilisez le bouton **Télécharger…** ou le menu contextuel → **Télécharger dans…** |
| Déplacer | Faites glisser dans l’explorateur vers un autre dossier de la même connexion |
| Copier et coller | ⌘C et ⌘V dans une connexion ou **entre deux connexions ouvertes** |
| Ouvrir un fichier | Double-clic. Une copie temporaire est téléchargée et ouverte avec son application par défaut. |

**Règles importantes :**
- **Rien n’est jamais remplacé en silence.** Si un élément du même nom existe déjà à destination, le
  nouveau est enregistré sous un nom libre (« rapport 2.pdf »), comme « Conserver les deux » dans le
  Finder. Renommer avec un nom existant provoque une erreur.
- **Les modifications d’un fichier ouvert par double-clic ne sont pas envoyées automatiquement :**
  c’est une copie locale. Pour l’envoyer, faites-la glisser à nouveau dans l’explorateur.
- **On ne peut pas coller dans le Finder ce qui a été copié dans l’application,** car le Finder n’accepte pas
  de fichiers distants depuis le presse-papiers. Utilisez le glisser-déposer ou **Télécharger
  dans…**.
- **WebDAV** et **S3** copient directement sur le serveur. Avec les autres protocoles, une copie
  passe par un dossier temporaire du Mac.

### Détails par protocole

- **FTP :** mode passif, compatible NAT. **Pas de chiffrement :** le mot de passe circule en clair.
  À n’utiliser que sur des réseaux de confiance ; si le serveur le permet, préférez SFTP.
- **SFTP :** chiffré par SSH, avec authentification par mot de passe ou par clé.
- **WebDAV / WebDAVS :** WebDAVS utilise HTTPS avec la validation des certificats du système : les
  certificats auto-signés sont refusés s’ils ne sont pas installés et marqués comme fiables dans le
  trousseau.
- **S3 :**
  - **Dossiers.** S3 n’a pas de vrais dossiers : ce sont des préfixes de noms
    (`photos/2026/plage.jpg`). L’application les affiche comme des dossiers normaux. En créant un dossier
    vide, elle enregistre un objet marqueur (`photos/2026/`) pour qu’il apparaisse même vide.
  - **Renommer ou déplacer un dossier** copie chaque objet sous son nouveau nom puis supprime les
    originaux. Avec beaucoup d’objets, cela peut prendre du temps.
  - **Supprimer un dossier** supprime tous les objets qui commencent par son préfixe.
  - **Fichiers volumineux.** À partir de 64 Mo, ils sont envoyés en plusieurs parties, avec une
    progression continue. Si l’envoi échoue ou si vous l’annulez, les parties envoyées sont
    supprimées.
  - **Limites :**
    - impossible de créer, renommer ou supprimer des buckets depuis l’application ;
    - impossible d’envoyer des fichiers à la racine des buckets ;
    - les objets de plus de 5 Go ne peuvent pas être renommés, déplacés ni copiés sur le serveur
      (on peut les télécharger puis les renvoyer).
- **Copies entre deux connexions :** elles passent par le Mac et autant s’exécutent à la fois que le
  permet la limite de la **destination** dans les Réglages. Si la source est FTP ou un Android, chaque
  copie a aussi besoin de sa propre connexion à la source : elles ne vont donc pas plus vite que ce
  que celle-ci permet.
- **Android :**
  - Les fichiers sont transférés **un par un** : le protocole du téléphone (MTP) n’en accepte pas
    plusieurs à la fois. Vous pouvez continuer à naviguer pendant ce temps.
  - **Déplacer** vers un autre dossier : beaucoup de téléphones (Samsung, par exemple) ne savent pas
    déplacer seuls, l’application copie donc puis supprime l’original. Avec de gros dossiers, cela peut
    prendre du temps.
  - Impossible d’envoyer des fichiers de **4 Go ou plus**.
  - Impossible de créer des fichiers ou des dossiers à la racine, hors d’un stockage.

## 5. Transferts : parallélisme, progression et listes

Cela concerne ce que vous faites **dans l’application**. Ce que vous faites depuis le Finder est géré par le
Finder.

### Transferts en parallèle

- Lorsque vous envoyez, téléchargez ou copiez plusieurs fichiers (ou dossiers), **plusieurs fichiers
  sont transférés à la fois**. Les dossiers sont créés d’abord, puis les fichiers sont répartis.
- Le nombre maximum se règle dans **Réglages (⌘,)**, séparément pour FTP, SFTP, WebDAV/WebDAVS et S3
  (voir [§9](#_9-reglages)).
- **Une erreur sur un fichier n’arrête pas les autres.**
- Créer des dossiers, renommer, déplacer et supprimer se font dans l’ordre, hors de cette limite.

### Barre d’état : progression et durées

Pendant les transferts, la barre inférieure de l’explorateur affiche :

- la **barre de progression** globale ;
- les **fichiers terminés sur le total** et le nombre en cours ;
- les **octets transférés sur le total** et la **vitesse** ;
- le **temps écoulé** et le **temps restant estimé** (« Calcul… » pendant les premières secondes).

Survolez-la pour voir le détail complet. Le bouton **Annuler** (ⓧ) annule tout ce qui est en cours
et en attente. Ce qui a déjà été transféré reste à destination.

### Panneau « Transferts »

Ouvrez-le avec **⌥⌘L**, avec le bouton ⇅ de la barre d’outils ou depuis la barre d’état. L’application se
souvient s’il était ouvert.

- **En attente :** d’abord les fichiers en cours, avec leur progression, puis ceux qui attendent
  leur tour.
  - **Tout annuler**, à droite du titre, annule tous les fichiers en attente. S’il en reste 10 ou
    plus, une confirmation est demandée.
  - Pour annuler **un seul fichier**, survolez sa ligne et cliquez sur ⓧ, ou choisissez **Annuler**
    dans son menu contextuel. S’il attendait, il quitte la file aussitôt ; s’il était en cours de
    transfert, il s’arrête et le suivant commence.
- **Transférés :** du plus récent au plus ancien, avec ✓ **réussi** ou ⚠︎ **erreur**. Les erreurs
  indiquent la cause, et les fichiers annulés apparaissent comme une erreur « Annulé ».
- Chaque ligne indique s’il s’agit d’un envoi, d’un téléchargement ou d’une copie, et sa
  destination. Menu contextuel : **Afficher dans le Finder** (téléchargements), **Copier le chemin
  de destination** et **Copier la cause de l’erreur**.
- **Effacer** vide la liste des transférés. La liste dure tant que la connexion est ouverte et garde
  au maximum les 1000 plus récents.

## 6. Terminal SSH

- En ouvrant une connexion **SSH**, un terminal complet apparaît (xterm, 256 couleurs). Vous pouvez
  exécuter **toute commande ou tout programme** que permettent les droits de votre utilisateur
  distant : `top`, `vim`, `sudo`, `tmux`, Contrôle‑C…
- L’application ne filtre ni ne bloque rien.
- La fenêtre peut être redimensionnée : le serveur reçoit la nouvelle taille.
- La touche **Option** fait office de *Meta*.
- Un programme distant peut **copier** du texte dans votre presse-papiers (OSC 52), mais **pas le
  lire** : c’est une protection de la vie privée.
- Quand vous changez de connexion dans la barre latérale, le contenu et l’historique sont conservés
  tant que la session reste ouverte.
- Quand le shell se termine (par exemple avec `exit`), le code de sortie s’affiche avec les boutons
  **Se reconnecter** et **Fermer**.

## 7. Sécurité : mots de passe, clés et serveurs

- **Mots de passe et phrases secrètes :** enregistrés dans le **trousseau de macOS**. Ils ne sont
  jamais écrits dans des fichiers ni dans des journaux.
- **Clés privées (SFTP et SSH) :** choisissez le fichier de la clé, **pas le `.pub`** (`~/.ssh`
  s’ouvre par défaut).
  - Les clés OpenSSH **ed25519** (recommandées) et **RSA** sont acceptées.
  - Les clés RSA signent avec `ssh-rsa` (SHA‑1), que OpenSSH 8.8 ou ultérieur refuse par défaut côté
    serveur. Si une clé RSA échoue, utilisez ed25519.
  - Les clés ECDSA, `ssh-agent`, `~/.ssh/config` et le second facteur (`keyboard-interactive`) ne
    sont pas pris en charge.
- **Clés de serveur :**
  - À la première connexion à un serveur SFTP ou SSH, sa clé est enregistrée (*trust on first use*).
  - Si elle change ensuite, la connexion **est refusée** avec un avertissement d’usurpation possible.
  - Si vous savez que le serveur a été réinstallé, cliquez sur **Faire confiance à la nouvelle
    clé…** et confirmez.

## 8. Intégration au Finder

Affiche vos connexions dans la barre latérale du Finder, sous **Emplacements**, dans un seul
emplacement nommé **File Transfer** qui contient **un dossier par connexion**. Le Finder les traite
comme un disque réseau : vous pouvez ouvrir, copier, créer, renommer, déplacer et supprimer des
fichiers avec le Finder, et c’est le Finder qui affiche la progression.

### L’activer

1. Activez **Afficher dans le Finder** en bas de la barre latérale de l’app.
2. **La première fois seulement**, macOS demande d’autoriser l’extension. Allez dans **Réglages
   Système → Général → Ouverture et extensions**, cherchez **Fournisseurs de fichiers** et activez
   **File Transfer**. L’application propose d’ouvrir directement ce panneau.
3. Ouvrez le Finder : **File Transfer** apparaît sous **Emplacements**. Pour garder une connexion à
   portée de main, faites glisser son dossier dans **Favoris**.
4. **La première fois que vous ouvrez chaque connexion dans le Finder**, macOS demande si
   « AmatFileTransferFileProvider » peut utiliser les informations confidentielles du trousseau
   (« File Transfer – integración con Finder »). Cliquez sur **Toujours autoriser** (le mot de passe
   de votre Mac peut être demandé). La question ne revient plus pour cette connexion.
   - Elle revient si vous supprimez puis recréez la connexion, ou si vous désactivez puis réactivez
     l’intégration (la désactiver efface ces secrets).
   - Elle revient aussi après l’installation d’une nouvelle version de l’application non signée avec
     Developer ID.
   - Changer le mot de passe d’une connexion ne la fait **pas** revenir.

### Quelles connexions apparaissent

- Seules les connexions **FTP, SFTP, WebDAV, WebDAVS et S3** avec **Afficher dans le Finder** activé
  dans leurs réglages. Jamais les SSH.
- Si un nom contient un `/`, le Finder l’affiche comme `-`.
- Les ajouts, suppressions, changements de nom et de visibilité sont pris en compte aussitôt. Si
  vous changez le serveur, l’utilisateur, le mot de passe ou le dossier initial d’une connexion,
  l’emplacement est régénéré.

### La désactiver

Désactivez **Afficher dans le Finder**. L’emplacement disparaît, et le cache local ainsi que les
secrets partagés avec l’extension sont effacés.

### Signature requise

L’intégration au Finder ne fonctionne que si l’application est **signée avec un certificat Apple** (Apple
Development ou Developer ID). Dans les versions publiées sans signature, l’interrupteur est désactivé
et son aide l’explique ; le reste de l’application fonctionne normalement. Pour en profiter, compilez l’application
avec votre propre certificat (voir le README).

## 9. Réglages

Ouvrez-les avec **File Transfer → Réglages…** dans la barre des menus ou avec **⌘,**. C’est une seule
fenêtre : en haut, la **langue** ; sous une ligne de séparation, les **fichiers simultanés par
connexion**. Les modifications sont enregistrées automatiquement ; il n’y a pas de bouton OK. Fermez
la fenêtre avec le bouton rouge ou **⌘W**.

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/fr/settings.png" alt="Fenêtre Réglages de File Transfer : la langue en haut et, sous une ligne, les fichiers simultanés par connexion" />

### Langue

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/fr/settings-language.png" alt="Menu Langue ouvert, avec les six langues et Français coché" />

**Langue** est un menu local avec les six langues, par ordre alphabétique et chacune écrite dans sa
propre langue. Celle en cours d’utilisation est cochée ✓.

Pour changer de langue :
1. Cliquez sur le menu **Langue** et choisissez la nouvelle.
2. L’application demande **« Redémarrer l’app maintenant ? »** :
   - **Redémarrer maintenant :** File Transfer se ferme et se rouvre dans la nouvelle langue, avec vos
     connexions. Les transferts en cours sont annulés : attendez qu’ils se terminent si vous ne
     voulez pas les interrompre.
   - **Plus tard :** vous continuez dans la langue actuelle. Sous la langue s’affiche l’avis « La nouvelle
     langue s’appliquera au redémarrage de l’application » avec un bouton **Redémarrer maintenant**. Si vous
     quittez l’application et la rouvrez, elle est déjà dans la nouvelle langue.
3. Si vous choisissez à nouveau la langue en cours avant de redémarrer, l’avis disparaît et aucun
   redémarrage n’est nécessaire.

L’extension du Finder prend la nouvelle langue à son prochain démarrage (voir
[§15](#_15-problemes-frequents)).

### Fichiers simultanés par connexion

Indique combien de fichiers sont transférés **à la fois sur chaque connexion** lorsque vous envoyez,
téléchargez ou copiez depuis l’app. Il y a une ligne par protocole :

| Réglage | Valeurs | Par défaut |
|---|---|---|
| **FTP** | 0–32 (0 = Automatique) | 3 |
| **SFTP** | 0–32 (0 = Automatique) | 3 |
| **WebDAV et WebDAVS** | 0–32 (0 = Automatique) | 3 |
| **S3** | 0–32 (0 = Automatique) | 3 |

Pour modifier une limite, cliquez sur les flèches **▲** (plus) et **▼** (moins) à droite de sa ligne.
La valeur actuelle s’affiche à gauche des flèches. En descendant sous 1, on arrive à **Automatique**
(0).

**Automatique** transfère autant de fichiers que le serveur l’accepte, jusqu’à 32 par connexion. La
manière d’obtenir le parallélisme dépend du protocole :
- **FTP :** chaque fichier simultané ouvre une **connexion supplémentaire** avec sa propre
  identification. La connexion principale reste libre pour naviguer, et les supplémentaires se
  ferment à la fin. Beaucoup de serveurs limitent les connexions par IP : s’ils n’en acceptent pas
  davantage, les fichiers attendent leur tour au lieu d’échouer.
- **SFTP :** répartit les fichiers sur la même connexion SSH.
- **WebDAV et S3 :** utilisent plusieurs connexions HTTP. S3 accepte en général bien des limites
  élevées (8–16).

En outre :
- Les modifications s’appliquent **immédiatement** aux fichiers en attente, sans redémarrer. Si vous
  baissez la limite, ce qui est en cours se termine normalement.
- La limite est **par connexion** : deux connexions FTP ouvertes peuvent chacune utiliser la sienne.
- Pour les **copies entre deux connexions**, c’est la limite de la **destination** qui s’applique
  (voir [§4](#details-par-protocole)).
- Les téléphones **Android** n’ont pas de réglage : ils transfèrent toujours un fichier à la fois,
  car leur protocole n’en accepte pas plus.
- Ces limites **n’affectent pas le Finder**, qui gère ses propres copies.

**Quelle valeur choisir ?**
- Beaucoup de petits fichiers (un site web, des photos) : montez la limite (6–8 ; 8–16 sur S3).
- Quelques gros fichiers : 2–4 suffisent ; davantage ne va généralement pas plus vite.
- Un serveur FTP qui coupe les connexions ou signale « trop de connexions » : baissez-la à 1–2.

### Autres réglages enregistrés automatiquement

En dehors de cette fenêtre, l’application se souvient :
- si le panneau **Transferts** était ouvert (⌥⌘L) ;
- si l’**intégration au Finder** est active (interrupteur en bas de la barre latérale) ;
- de la taille et de la position des fenêtres.

## 10. Menus et raccourcis clavier

En plus des menus standard de macOS :
- **Présentation → Afficher/Masquer la barre latérale.**
- **Fichier → Nouvel onglet (⌘T) :** ouvre un autre onglet dans la même fenêtre, comme dans le
  Finder ou le navigateur, pour garder plusieurs connexions ouvertes. La barre d’onglets apparaît
  d’elle-même ; ⌘W ferme l’onglet et ⌃⇥ passe au suivant. Faites glisser un onglet pour en faire une
  fenêtre.
- **Aide → Manuel d’utilisation (⌘?) :** ouvre ce guide dans l’application, dans la langue choisie. Le
  sommaire mène à chaque section et les liens externes s’ouvrent dans le navigateur.
- **Aide → À propos de File Transfer :** la version installée et le logo AMAT. Il se trouve dans le
  menu Aide, après le manuel, et non dans le menu de l’app.

| Raccourci | Action |
|---|---|
| ⌘, | Réglages |
| ⌘T | Nouvel onglet |
| ⌘? | Manuel d’utilisation |
| ⌘↑ | Dossier parent |
| ⌘↓ / ⌘O | Ouvrir le dossier ou le fichier sélectionné |
| ↩︎ | Renommer |
| ⇧⌘N | Nouveau dossier |
| ⌘⌫ / ⌦ | Supprimer |
| ⌘C / ⌘V | Copier / coller (aussi entre connexions et depuis le Finder) |
| ⌘R | Actualiser |
| ⌥⌘L | Afficher ou masquer le panneau « Transferts » |

## 11. Utilisation depuis le Terminal

Pour activer ou désactiver l’intégration au Finder sans ouvrir la fenêtre (utile dans des scripts) :

```sh
"/Applications/AMATFileTransfer.app/Contents/MacOS/AmatFileTransfer" --finder-integration on   # ou off
```

La commande applique l’état, écrit `finder-integration=on|off` et se termine.

## 12. Cas d’usage

- **Publier un site web en SFTP :** créez la connexion « Web production » avec votre clé ed25519,
  ouvrez le dossier `public_html` et faites glisser le dossier `dist` depuis le Finder. Avec la limite
  SFTP à 6, six fichiers sont envoyés à la fois. Vérifiez dans le panneau « Transferts » qu’ils ont
  tous ✓.
- **Copier entre deux serveurs :** ouvrez « Ancien serveur » (FTP) et « Nouveau serveur » (SFTP),
  sélectionnez des dossiers dans le premier, appuyez sur ⌘C, passez au second et appuyez sur ⌘V.
  Chaque fichier est téléchargé puis envoyé, autant à la fois que le permet la limite du nouveau
  serveur, qui est la destination.
- **Sauvegardes sur S3 ou MinIO :** créez une connexion S3 avec le bucket de sauvegarde, envoyez des
  dossiers entiers en les faisant glisser et montez la limite S3 dans les Réglages à 8–16 pour aller
  plus vite.
- **Travailler depuis le Finder avec votre nuage WebDAV :** activez « Afficher dans le Finder »,
  faites glisser le dossier de la connexion dans Favoris et utilisez le Finder, Coup d’œil ou
  n’importe quelle application avec les fichiers distants.
- **Administrer un serveur :** ouvrez la connexion SSH « Routeur » et travaillez avec `sudo`, `vim`
  ou `htop` comme dans le Terminal. Si le serveur est réinstallé, l’application vous signalera le changement
  de clé.
- **Télécharger de grosses sauvegardes en FTP :** montez la limite FTP à 4. Si le serveur n’accepte
  que 2 connexions, l’application en utilise 2 et le reste attend, sans erreur.

## 13. Où sont enregistrées vos données

| Donnée | Emplacement |
|---|---|
| Connexions (sans mots de passe) | `~/Library/Application Support/AmatFileTransfer/connections.json` |
| Clés de serveur connues | `~/Library/Application Support/AmatFileTransfer/known_hosts.json` |
| Mots de passe et phrases secrètes | Trousseau de macOS (Trousseaux d’accès), éléments « File Transfer – conexión » (ceux créés avec la version 0.1.0 s’appellent « AMAT File Transfer – conexión ») |
| Préférences | `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist` |
| Fichiers ouverts par double-clic | `~/Library/Caches/AmatFileTransfer/Abiertos` |

Pour tout désinstaller :
1. Désactivez **Afficher dans le Finder**.
2. Supprimez l’application et les dossiers ci-dessus.
3. Si vous le souhaitez, supprimez dans Trousseaux d’accès les éléments « File Transfer » et, s’il y
   en a, ceux de la version 0.1.0, « AMAT File Transfer ».

## 14. Migration depuis MacFileClient

Si vous utilisiez la version de développement **MacFileClient** (`MFC.app`), la première ouverture de
File Transfer copie automatiquement :
- vos connexions et les clés de serveur connues ;
- vos mots de passe du trousseau. macOS peut vous demander une fois pour chacun si vous autorisez
  l’accès : cliquez sur **Toujours autoriser** ;
- vos préférences : limites de transfert, panneau des transferts et intégration au Finder.

Les données d’origine **ne sont pas supprimées**, et la migration n’a lieu qu’une fois.

Si l’intégration au Finder était active dans `MFC.app`, désactivez-la là-bas (ou supprimez
`MFC.app`). Sinon, le Finder affichera deux emplacements : **MFC** et **File Transfer**. La nouvelle
extension a besoin de l’autorisation de la première fois (voir [§8](#_8-integration-au-finder)).

## 15. Problèmes fréquents

| Problème | Solution |
|---|---|
| « Impossible d’ouvrir, car Apple ne peut pas vérifier… » à l’ouverture de l’application | La version n’est pas signée avec un certificat Apple Developer. Voir [Installer une version non signée](./install#gatekeeper). |
| L’interrupteur « Afficher dans le Finder » est désactivé | L’application n’est pas signée avec un certificat Apple (ou est lancée avec `swift run`). Survolez-le pour voir la raison. |
| Le Finder demande l’autorisation d’utiliser le trousseau | C’est normal la première fois pour chaque connexion : cliquez sur **Toujours autoriser**. Si vous avez cliqué sur **Refuser**, le Finder affichera une erreur à l’ouverture du dossier ; rouvrez-le et choisissez **Toujours autoriser**. |
| J’ai activé le Finder mais l’emplacement n’apparaît pas | Autorisez l’extension dans Réglages Système → Général → Ouverture et extensions → Fournisseurs de fichiers. |
| Le Finder reste sur « Chargement… » à l’ouverture d’une connexion | Vérifiez que la connexion a son mot de passe enregistré (modifiez-la dans l’application) et que vous avez accepté l’alerte du trousseau avec **Toujours autoriser**. |
| L’application apparaît comme « AMATFileTransfer » et non « File Transfer » | Le `.app` a été renommé, ou le Finder affiche toutes les extensions. Redonnez-lui le nom `AMATFileTransfer.app`. |
| « Une connexion nommée … existe déjà » | Les noms doivent être uniques, sans distinction de majuscules ni d’accents. |
| SFTP/SSH : avertissement de clé de serveur modifiée | Si le serveur a été réinstallé, cliquez sur **Faire confiance à la nouvelle clé…**. Si vous ne vous y attendiez pas, n’allez pas plus loin. |
| La clé RSA ne fonctionne pas | Le serveur refuse `ssh-rsa` (SHA‑1). Générez une clé ed25519 : `ssh-keygen -t ed25519`. |
| WebDAVS : erreur de certificat | Le serveur utilise un certificat non fiable. Installez-le et marquez-le comme fiable dans Trousseaux d’accès. |
| S3 : « Nom d’utilisateur ou mot de passe incorrect » | L’ID de clé d’accès ou la clé secrète sont incorrects, ou la clé est désactivée sur le serveur. |
| S3 : « La région de la connexion n’est pas celle du bucket » | Indiquez dans **Région** celle que donne le message (sur AWS, celle du bucket). |
| S3 : « Le bucket se trouve dans une autre région ou sur un autre serveur » | Sur AWS, utilisez comme serveur le point de terminaison de la région du bucket (`s3.<région>.amazonaws.com`). |
| S3 : autorisation refusée à l’ouverture de la connexion sans bucket | La clé ne peut pas lister les buckets. Indiquez le bucket dans la connexion. |
| S3 : « L’heure de ce Mac diffère trop… » | La signature expire au bout de 15 minutes. Activez l’heure automatique dans Réglages Système → Général → Date et heure. |
| S3 : impossible de renommer un fichier énorme | S3 ne copie pas en une fois les objets de plus de 5 Go. Téléchargez-le et renvoyez-le sous le nouveau nom. |
| Android : le téléphone n’apparaît pas dans la barre latérale | Déverrouillez-le et choisissez **Transfert de fichiers** dans la notification USB. Essayez un autre câble : certains ne font que charger. |
| Android : « Le téléphone est utilisé par un autre programme du Mac » | Quittez Transfert d’images, Photos, Android File Transfer, OpenMTP ou MacDroid, puis débranchez et rebranchez le téléphone. |
| Android : vous avez Samsung Smart Switch | Ses extensions gardent le téléphone même si vous supprimez l’app. Désactivez-les dans Réglages Système → Général → Ouverture et extensions → Extensions → Extensions de pilote (celles de Samsung, par DevGuru). |
| Android : « Le téléphone n’affiche pas ses fichiers » | Le téléphone est verrouillé ou en mode recharge seule. Déverrouillez-le, choisissez **Transfert de fichiers** et cliquez sur Actualiser (⌘R). |
| Le Finder reste dans l’ancienne langue | L’extension du Finder prend la nouvelle langue à son prochain démarrage : désactivez puis réactivez « Afficher dans le Finder », ou redémarrez le Mac. |
| FTP : les transferts en parallèle se font un par un | Le serveur limite les connexions par IP. C’est normal : l’application utilise celles qu’il autorise. |
| Les modifications d’un fichier ouvert par double-clic n’arrivent pas au serveur | C’est une copie locale. Renvoyez-la en la faisant glisser dans l’explorateur. |
