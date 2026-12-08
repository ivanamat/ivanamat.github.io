---
title: "Guide d’utilisation de Sitemap Generator"
description: "Guide d’utilisation de Sitemap Generator : Explore votre site web et génère son sitemap.xml en respectant robots.txt, noindex, les URL canoniques et nofollow."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la app; los cambios se hacen en su repo.
---

# Guide d’utilisation de Sitemap Generator

> Document vivant. Il doit être mis à jour chaque fois qu’une fonction est ajoutée ou modifiée (voir
> `openspec/AGENTS.md` §3). Le guide de référence est le guide espagnol (`docs/es/USER_GUIDE.md`). Il
> décrit la version indiquée dans le fichier `VERSION` du dépôt.

Sitemap Generator parcourt votre site web à partir d’une URL, comme le ferait un moteur de recherche,
et crée le `sitemap.xml` que vous pouvez déposer sur votre serveur et soumettre à Google Search
Console ou à Bing Webmaster Tools.

## Sommaire

1. [Configuration requise et installation](#_1-configuration-requise-et-installation)
2. [Langue](#_2-langue)
3. [La fenêtre principale](#_3-la-fenetre-principale)
4. [Explorer un site](#_4-explorer-un-site)
5. [Réglages de l’exploration](#_5-reglages-de-l-exploration)
6. [Contenu du sitemap](#_6-contenu-du-sitemap)
7. [Examiner les résultats](#_7-examiner-les-resultats)
8. [Exporter](#_8-exporter)
9. [Menus et raccourcis clavier](#_9-menus-et-raccourcis-clavier)
10. [Cas d’usage](#_10-cas-d-usage)
11. [Confidentialité et données](#_11-confidentialite-et-donnees)
12. [Problèmes fréquents](#_12-problemes-frequents)

---

## 1. Configuration requise et installation

- macOS 15 Sequoia ou version ultérieure, sur un Mac avec puce Apple ou Intel.
- Téléchargez la dernière version et installez-la en suivant la
  [page d’installation](https://ivanamat.github.io/fr/apps/macos-sitemap-generator/install), qui
  explique aussi comment l’ouvrir la première fois si macOS la bloque.

Le fichier de l’app s’appelle `AMATSitemapGenerator.app`, sans espaces, pour que les chemins du
Terminal n’aient pas besoin de guillemets. Le Finder, le Dock, Launchpad, Spotlight et la barre des
menus l’affichent sous le nom **Sitemap Generator**.

## 2. Langue

L’app est disponible en espagnol, anglais, chinois simplifié, français, portugais du Brésil et
allemand.

- **Premier lancement :** si macOS utilise l’une de ces langues, l’app l’utilise sans rien demander et
  la suit si vous changez la langue de macOS. Si macOS utilise une autre langue, l’app vous demande
  d’en choisir une, l’espagnol étant déjà sélectionné.
- **La changer ensuite :** dans **Réglages** (⌘,) → **Langue**. L’app propose de redémarrer pour
  l’appliquer ; si vous préférez le faire plus tard, la nouvelle langue sera utilisée à la prochaine
  ouverture.

Les fichiers exportés ne changent pas avec la langue : le XML, le CSV, le JSON et les autres ont
toujours le même contenu, pour que n’importe quel outil puisse les lire. Seul le nom de fichier
proposé à l’enregistrement change.

## 3. La fenêtre principale

| Zone | Contenu |
|---|---|
| **Barre latérale** | Les réglages de chaque exploration : Limites, Portée, Contenu du sitemap et Exclure des URL. Elle s’affiche ou se masque depuis Présentation → « Afficher/Masquer la barre latérale ». |
| **Barre d’URL** | Le champ de l’URL du site et le bouton **Explorer** (ou **Arrêter** pendant l’exploration). |
| **Indicateurs** | Explorées, En attente, Dans le sitemap, Exclues, Erreurs et Images, en temps réel. |
| **Onglets** | **Pages** (tableau des URL), **sitemap.xml** (le XML généré) et **Journal** (ce qui se passe). |
| **Barre d’état** | Requêtes actives et en attente, ou « Terminé · N URL dans le sitemap », et le temps écoulé. |
| **Barre d’outils** | **Copier le XML**, **Exporter…** et la roue dentée des **Réglages**. |

L’app utilise les couleurs du système : elle suit le mode clair ou sombre et votre couleur
d’accentuation. Seuls les indicateurs, les badges d’état et les niveaux du journal ont leurs propres
couleurs (vert, orange, rouge…) pour les distinguer d’un coup d’œil.

### Onglets

**Fichier → Nouvel onglet** (⌘T) ouvre un autre onglet dans la même fenêtre, avec les onglets standard
de macOS : vous pouvez les réordonner, en déplacer un dans sa propre fenêtre ou le fermer avec ⌘W.
- Chaque onglet est une exploration indépendante, avec son URL, ses résultats, ses filtres, sa barre
  latérale et son exportation. Vous pouvez explorer plusieurs sites à la fois.
- Chaque onglet porte le nom du domaine qu’il explore.
- **Copier le XML**, **Exporter…** (⌘S), ⌘R et ⌘. agissent sur l’onglet actif.
- Fermer un onglet pendant une exploration arrête celle-ci ; les autres onglets continuent.

## 4. Explorer un site

1. Saisissez l’URL du site dans la barre d’URL. Vous pouvez omettre `https://` : `votresite.com`
   devient `https://votresite.com/`.
2. Cliquez sur **Explorer**, ou appuyez sur ⌘R ou Retour.
3. Les pages apparaissent dans le tableau au fur et à mesure. Vous pouvez arrêter l’exploration à
   tout moment avec **Arrêter** ou ⌘. ; le sitemap est créé avec ce qui a été exploré jusque-là.

Ce que fait l’app à chaque exploration :
- Elle lit `/robots.txt` (si « Respecter robots.txt » ou « Utiliser les sitemaps existants comme
  point de départ » est activé).
- Elle part de l’URL initiale (profondeur 0) et, si l’option est activée, des URL des sitemaps
  existants du site (profondeur 1).
- Elle suit les liens de chaque page qui restent sur le même site, sans dépasser la profondeur
  maximale.
- Elle **normalise** chaque URL avant de l’explorer, pour ne pas récupérer deux fois la même page :
  domaine en minuscules, sans `#fragment`, sans port par défaut et, si vous le demandez, sans
  paramètres de suivi (`utm_*`, `gclid`, `fbclid`…).
- Elle **n’explore pas** les images, feuilles de style, scripts, polices, vidéos, archives ni
  documents bureautiques : ce ne sont pas des pages pour un sitemap.

Chaque URL se termine dans l’un de ces états :

| État | Signification | Dans le sitemap ? |
|---|---|---|
| **OK 200** | Page HTML ou PDF valide. | Oui |
| **Redirection 301/302…** | Redirige vers une autre URL ; l’app explore la destination. | Non |
| **Exclue** | `noindex`, canonique différente ou contenu non HTML. La note indique le motif. | Non |
| **Bloquée** | Interdite par robots.txt ; elle n’est jamais demandée. | Non |
| **Erreur 404/500…** | Erreur du client, du serveur ou du réseau. | Non |

## 5. Réglages de l’exploration

Les réglages se trouvent à deux endroits :
- dans la **barre latérale**, ce qui change d’un site à l’autre ;
- dans la fenêtre **Réglages** (⌘, ou la roue dentée de la barre d’outils), les réglages techniques
  que l’on configure une fois.

Ils sont tous enregistrés et restaurés à l’ouverture de l’app. Avec plusieurs [onglets](#onglets) :
- Chaque onglet a sa propre barre latérale. Un nouvel onglet commence avec les dernières valeurs que
  vous avez modifiées.
- La barre latérale est verrouillée pendant l’exploration de son onglet, sauf le contenu du sitemap.
- La fenêtre Réglages est commune à tous les onglets et se modifie à tout moment : chaque exploration
  prend ses valeurs au démarrage, donc un changement s’applique à l’exploration suivante.

### Barre latérale : Limites

| Réglage | Par défaut | Plage | Usage |
|---|---|---|---|
| Pages max. | 2 000 | 1–500 000 | Nombre maximal d’URL demandées. S’il est atteint, le journal indique combien sont restées en attente. |
| Profondeur max. | 10 | 0–100 | Clics depuis la page d’accueil. 0 = uniquement l’URL initiale. |

### Barre latérale : Portée

| Réglage | Par défaut | Effet |
|---|---|---|
| Inclure les sous-domaines | Non | Explore aussi `blog.votresite.com`, `boutique.votresite.com`… |
| Limiter au chemin initial | Non | Avec `https://votresite.com/blog/`, n’explore que ce qui se trouve sous `/blog/`. |
| Inclure les PDF | Oui | Ajoute au sitemap les PDF liés (vérifiés avec une requête HEAD). |

### Barre latérale : Exclure des URL

Un motif par ligne, sans distinction de casse :
- Avec `*` comme joker : `*/etiquette/*`, `*?page=*`, `*/wp-admin/*`.
- Avec `regex:` au début, une expression régulière : `regex:/\d{4}/\d{2}/$`.
- Les lignes qui commencent par `#` sont des commentaires.

Les URL exclues ainsi ne sont ni explorées ni affichées dans les résultats.

### Fenêtre Réglages

En haut se trouve la **Langue** (voir [Langue](#_2-langue)) et, sous une ligne de séparation, ces
sections. Le bouton **Rétablir les valeurs par défaut** les réinitialise, sans toucher à la langue ni
à la barre latérale.

**Performances**

| Réglage | Par défaut | Plage | Usage |
|---|---|---|---|
| Requêtes simultanées | 6 | 1–32 | Plus c’est élevé, plus c’est rapide, mais plus le serveur est sollicité. |
| Pause entre les requêtes | 0 s | 0–5 s | Attente de chaque tâche entre deux requêtes. |
| Délai d’attente | 20 s | 5–120 s | Durée d’attente de la réponse d’une page. |

**Règles d’exploration**

| Réglage | Par défaut | Effet |
|---|---|---|
| Respecter robots.txt | Oui | Ne demande pas les URL interdites (affichées « Bloquée ») et applique `Crawl-delay` (30 s au maximum) s’il dépasse votre pause. |
| Utiliser les sitemaps existants comme point de départ | Oui | Lit les sitemaps de robots.txt (ou `/sitemap.xml`) pour trouver les pages sans liens. Chaque URL est tout de même vérifiée. |
| Respecter noindex | Oui | Exclut les pages en `noindex` (meta robots ou en-tête `X-Robots-Tag`). |
| Respecter l’URL canonique | Oui | Exclut les pages dont la canonique pointe vers une autre URL et explore la canonique. |
| Respecter nofollow | Oui | Ne suit pas les liens `rel="nofollow"` ni ceux des pages marquées `nofollow`. |
| Supprimer les paramètres de suivi | Oui | Supprime `utm_*`, `gclid`, `fbclid`, `msclkid` et similaires. |
| Ignorer tous les paramètres de requête | Non | Traite `/p?page=2` comme `/p`. Utile sur les sites à filtres infinis. |

**Identification**

Le **User-Agent** sous lequel se présente le robot. Par défaut, il se termine par
`SitemapGenerator/1.0`. robots.txt peut donner des règles propres à l’agent `SitemapGenerator`.

## 6. Contenu du sitemap

Ces réglages se trouvent dans la barre latérale et peuvent être modifiés à tout moment, même après
l’exploration : le XML est régénéré immédiatement, sans nouvelle exploration.

| Réglage | Par défaut | Résultat dans le XML |
|---|---|---|
| Images | Oui | Un `<image:image>` par image de la page (jusqu’à 1 000). |
| Langues alternatives | Oui | Un `<xhtml:link rel="alternate" hreflang="…">` par langue. |
| Date de modification | Oui | `<lastmod>` si le serveur ou la page indique la date. |
| Fréquence de modification | Oui, hebdomadaire | `<changefreq>` avec la fréquence choisie. |
| Priorité | Oui | `<priority>` : automatique (1,0 pour l’accueil, 0,2 de moins par niveau, jusqu’à 0,1) ou fixe à 0,5. |

Les URL sont triées par profondeur, puis par ordre alphabétique. Au-delà de **50 000 URL** (la
limite du protocole), le sitemap est divisé en `sitemap-1.xml`, `sitemap-2.xml`… et `sitemap.xml`
devient un index qui pointe vers eux à la racine de votre site.

## 7. Examiner les résultats

### Onglet Pages

Colonnes : case d’inclusion, État, URL, Profondeur, Priorité, Titre, Images, Durée et Notes (le motif
d’une exclusion ou d’une erreur).

- **Filtre :** Toutes, Dans le sitemap, Exclues ou Erreurs.
- **Recherche :** par URL ou par titre.
- **Inclure ou exclure à la main :** cochez ou décochez la case d’une ligne. Pour plusieurs lignes,
  sélectionnez-les et utilisez le menu contextuel → « Inclure dans le sitemap » ou « Exclure du
  sitemap ».
- **Menu contextuel :** « Ouvrir dans le navigateur » (jusqu’à 10 URL) et « Copier l’URL ». Un
  double-clic ouvre l’URL.

### Onglet sitemap.xml

Le XML généré, en lecture seule et sélectionnable, avec sa taille. S’il est divisé, un menu permet
d’afficher chaque fichier avec son nombre d’URL.

### Onglet Journal

Les messages de l’exploration : robots.txt, sitemaps lus, erreurs de chaque URL, limites atteintes et
fichiers enregistrés. Il conserve les 5 000 dernières entrées.

## 8. Exporter

**Copier le XML** (barre d’outils) copie `sitemap.xml` dans le presse-papiers.

**Exporter…** (barre d’outils ou ⌘S) ouvre une feuille avec deux choix.

**URL :** ce qui est exporté. Chaque option indique combien il y en a ; celles qui sont vides sont
désactivées.

| Option | Contenu |
|---|---|
| Toutes | Toutes les URL explorées, quel que soit leur état. |
| En attente | Les URL découvertes mais non explorées, à cause de la limite de pages ou parce que vous avez arrêté l’exploration. |
| Dans le sitemap | Les URL qui vont dans le sitemap. |
| Exclues | Les URL exclues et bloquées, et les redirections. |
| Erreurs | Les URL en erreur. |
| Images | Les images des pages du sitemap, sans doublons, avec la page où elles apparaissent. |

**Format :** l’un de ceux-ci, ou **Tous dans un fichier ZIP** :

| Format | Usage | Contenu |
|---|---|---|
| `sitemap.xml` | Moteurs de recherche (Google, Bing…) | Le sitemap. Uniquement avec « Dans le sitemap » : un sitemap avec des erreurs ou des URL exclues ne sert à rien aux moteurs de recherche. |
| `urls.txt` | Transmettre la liste à un autre outil | Une URL par ligne. Google et Bing l’acceptent aussi comme sitemap. |
| `sitemap.html` | Publier un index sur votre site | Page autonome, sans ressources externes, avec le domaine pour titre et les liens regroupés par section (le premier dossier du chemin). Chaque lien affiche le titre de la page. |
| `sitemap.csv` | Numbers ou Excel | Une ligne par URL : `url, estado, codigo_http, profundidad, en_sitemap, prioridad, titulo, imagenes, hreflang, enlaces, tiempo_ms, lastmod, canonica, notas`. Avec « En attente », seulement `url, profundidad` ; avec « Images », `imagen, pagina, pie`. |
| `sitemap.json` | Développeurs et scripts | Les mêmes données que le CSV, avec `sitio`, `generado`, `seleccion`, `total` et la liste `urls`. |

Les noms des colonnes et des clés sont toujours les mêmes, quelle que soit la langue de l’app.

Quand vous cliquez sur **Exporter…** :
- Si le résultat est un seul fichier, l’app demande où l’enregistrer.
- S’il y en a plusieurs (un sitemap de plus de 50 000 URL, ou son `urls.txt`, divisé de la même
  façon), elle demande un dossier et prévient avant de remplacer des fichiers existants.
- Avec **Tous dans un fichier ZIP**, elle enregistre `sitemap-<domaine>-<date>.zip` avec tous les
  formats disponibles pour cette sélection.

Le Finder affiche ensuite le résultat et le journal le note. Pour toute sélection autre que « Dans le
sitemap », les noms proposés incluent la sélection (par exemple, `erreurs.csv`) ; vous pouvez les
modifier à l’enregistrement. La feuille mémorise la dernière sélection et le dernier format.
L’exportation est désactivée pendant une exploration.

## 9. Menus et raccourcis clavier

| Raccourci | Action |
|---|---|
| ⌘R ou Retour (dans le champ d’URL) | Explorer |
| ⌘. | Arrêter l’exploration |
| ⌘S | Exporter… |
| ⌘, | Réglages |
| ⌘T | Nouvel onglet |
| ⌘W | Fermer l’onglet |
| Présentation → Afficher/Masquer la barre latérale | Afficher ou masquer la barre latérale |
| Aide → Manuel d’utilisation (⌘?) | Ce guide, dans l’app et dans sa langue |
| Aide → À propos de Sitemap Generator | Fenêtre avec le logo AMAT et la version |

## 10. Cas d’usage

- **Premier sitemap d’un nouveau site :** saisissez l’URL, appuyez sur ⌘R puis, à la fin, sur ⌘S et
  exportez `sitemap.xml` avec « Dans le sitemap ». Déposez-le à la racine du serveur et ajoutez
  `Sitemap: https://votresite.com/sitemap.xml` à votre robots.txt.
- **Auditer un site :** filtrez par **Erreurs** pour trouver les liens cassés (404) et par
  **Exclues** pour vérifier les canoniques et les `noindex`. Exportez `sitemap.csv` avec « Erreurs »
  pour partager la liste des liens cassés.
- **Page plan du site pour les visiteurs :** exportez `sitemap.html` avec « Dans le sitemap » et
  publiez-la sur votre site.
- **Tout remettre à un client :** exportez **Tous dans un fichier ZIP**.
- **Boutique à filtres infinis :** activez « Ignorer tous les paramètres de requête » dans les
  Réglages ou excluez `*?*` pour ne pas explorer des milliers de combinaisons de filtres.
- **Seulement le blog :** utilisez `https://votresite.com/blog/` comme URL initiale et activez
  « Limiter au chemin initial ».
- **Serveur fragile :** dans les Réglages, réduisez les requêtes simultanées à 1–2 et augmentez la
  pause entre les requêtes.
- **Plusieurs sites à la fois :** ouvrez un onglet par site avec ⌘T. Chaque exploration utilise ses
  propres requêtes simultanées : deux explorations du même serveur doublent sa charge.

## 11. Confidentialité et données

- L’app fonctionne dans l’**App Sandbox** : elle peut seulement se connecter à Internet et écrire dans
  les fichiers que vous choisissez à l’enregistrement.
- Elle conserve vos réglages et la langue dans ses préférences, pour les restaurer à l’ouverture. Elle
  ne conserve ni historique ni résultats : à la fermeture, les résultats de l’exploration sont
  supprimés.
- Le robot ne visite que le site indiqué (et ses sous-domaines, si vous les activez).

## 12. Problèmes fréquents

| Problème | Cause et solution |
|---|---|
| « Saisissez une URL valide… » | Le domaine doit contenir un point (`votresite.com`) ou être `localhost`. |
| Seule la page d’accueil apparaît | La profondeur max. est 0, robots.txt bloque le reste ou la page d’accueil n’a pas de liens HTML (par exemple, un site affiché uniquement en JavaScript). Consultez le journal. |
| Beaucoup de pages « Bloquée » | robots.txt les interdit. S’il s’agit de votre site et que vous les voulez, désactivez « Respecter robots.txt » dans les Réglages ou corrigez le fichier. |
| Beaucoup de « Exclue » avec « La canonique pointe vers… » | Ce sont des variantes d’une autre URL ; la canonique, elle, est incluse. C’est correct pour un sitemap. |
| L’exploration est lente | robots.txt définit un `Crawl-delay` (le journal l’indique) ou le serveur répond lentement. Augmentez les requêtes simultanées dans les Réglages si le serveur le supporte. |
| « La limite de N pages a été atteinte » | Augmentez « Pages max. » et relancez l’exploration. |
| Erreurs de délai d’attente | Dans les Réglages, augmentez « Délai d’attente » ou réduisez les requêtes simultanées. |
| `sitemap.xml` est désactivé à l’exportation | Il ne s’exporte qu’avec « Dans le sitemap ». Choisissez cette option sous URL. |
| Je ne trouve pas un réglage dans la barre latérale | Les performances, les règles d’exploration et le User-Agent sont dans les Réglages (⌘,). |
| J’ai modifié un réglage et l’exploration ne l’utilise pas | Les changements de la fenêtre Réglages s’appliquent à l’exploration suivante, pas à celle en cours. |
| macOS refuse d’ouvrir l’app | C’est une version sans signature Apple : allez dans **Réglages Système → Confidentialité et sécurité** et cliquez sur **Ouvrir quand même**, ou suivez la [page d’installation](https://ivanamat.github.io/fr/apps/macos-sitemap-generator/install). |
| Les sitemaps `.gz` du site ne sont pas lus | Les sitemaps compressés ne sont pas pris en charge comme point de départ ; les pages sont tout de même découvertes en suivant les liens. |
