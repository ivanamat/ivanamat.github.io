---
title: "Comment créer le sitemap.xml de votre site : Sitemap Generator 0.2.1 pour Mac"
description: "Générez gratuitement le sitemap.xml de n’importe quel site depuis votre Mac : exploration, robots.txt et noindex respectés, export XML, TXT, HTML, CSV, JSON."
date: "2026-12-09"
image: /assets/posts/sitemap-generator-0-2-1/og.png
cover: /assets/posts/sitemap-generator-0-2-1/main-window.png
app: macos-sitemap-generator
---

# Comment créer le sitemap.xml de votre site avec Sitemap Generator 0.2.1

<PostMeta />

Un **sitemap** (plan du site) est le fichier `sitemap.xml` qui indique à Google, Bing et aux autres
moteurs de recherche quelles pages compte votre site et lesquelles ils doivent indexer.
**Sitemap Generator** est mon générateur de sitemap pour macOS : vous saisissez l’adresse de votre
site, l’application l’explore comme le ferait un moteur de recherche et, en quelques secondes, vous
obtenez un `sitemap.xml` prêt à être envoyé sur votre serveur et soumis à Google Search Console.
Elle est gratuite, native et fonctionne avec n’importe quel site public, qu’il soit fait avec
WordPress, Shopify, Wix, PrestaShop, Joomla, un générateur de site statique ou à la main.

La version 0.2.1 arrive en **six langues**, avec une **fenêtre de réglages**, des **onglets** pour
explorer plusieurs sites à la fois et **cinq formats d’export** : XML, TXT, HTML, CSV et JSON.

![Sitemap Generator après l’exploration d’un site : 73 URL dans le sitemap, la liste des pages avec leur statut HTTP et les réglages de l’exploration dans la barre latérale](/assets/posts/sitemap-generator-0-2-1/main-window.png){.screenshot}

## Qu’est-ce qu’un sitemap.xml et pourquoi votre site en a-t-il besoin ?

Le sitemap est une liste XML des URL de votre site avec, en option, la date de leur dernière
modification, leurs images et leurs versions dans d’autres langues. Il ne remplace pas les liens,
mais il aide les moteurs de recherche à :

- **découvrir les nouvelles pages** ou celles qui sont mal reliées ;
- **savoir quand une page a changé**, grâce à `lastmod` ;
- **comprendre les versions linguistiques** de chaque page, avec `hreflang` ;
- **trouver vos images** pour Google Images.

Il est particulièrement utile pour les nouveaux sites, les boutiques en ligne avec beaucoup de fiches
produit, les sites multilingues et après une migration ou une refonte.

## Comment générer un sitemap en trois étapes

1. **Saisissez l’URL** de votre site, par exemple `https://votresite.fr`, et cliquez sur
   **Explorer** (⌘R).
2. **Vérifiez le résultat :** vous voyez combien de pages ont été explorées, lesquelles vont dans le
   sitemap, lesquelles ont été exclues et pourquoi, ainsi que les erreurs (liens cassés, pages qui ne
   répondent pas…).
3. **Exportez** (⌘S) le `sitemap.xml`, placez-le à la racine de votre serveur et ajoutez cette ligne
   à votre `robots.txt` :

   ```text
   Sitemap: https://votresite.fr/sitemap.xml
   ```

   Soumettez-le ensuite dans **Google Search Console** et dans **Bing Webmaster Tools** pour qu’ils le
   lisent au plus vite.

## Un sitemap propre : uniquement les pages à indexer

Un sitemap rempli de pages redirigées, en double ou bloquées perturbe les moteurs de recherche.
C’est pourquoi Sitemap Generator se comporte comme un robot respectueux et laisse de côté ce qui n’a
rien à y faire :

- **robots.txt :** il ne visite pas les URL interdites et respecte le `Crawl-delay`.
- **noindex :** il exclut les pages marquées `noindex`, dans la balise meta robots ou dans l’en-tête
  `X-Robots-Tag`.
- **URL canonique :** si une page désigne une autre page comme canonique, seule la canonique est
  incluse.
- **nofollow :** il ne suit pas les liens marqués `nofollow`.
- **Redirections et erreurs :** elles sont consignées, mais n’entrent pas dans le sitemap.
- **Paramètres de suivi :** il retire `utm_*`, `gclid`, `fbclid` et les autres pour ne pas dupliquer
  les URL.
- **Sitemaps existants :** il s’en sert comme point de départ pour trouver les pages sans liens.

Tout cela est activé par défaut et se désactive dans les réglages si besoin. Vous pouvez aussi
exclure des sections entières avec des motifs comme `*/tag/*` ou avec des expressions régulières.

## Images, langues et grands sites

Le sitemap suit le protocole sitemaps.org utilisé par Google et Bing, avec toutes les extensions
courantes :

- **`lastmod`**, **`changefreq`** et **`priority`**, avec une priorité automatique selon la
  profondeur de chaque page.
- **Images** (`image:image`) de chaque page.
- **Langues alternatives** (`xhtml:link` avec `hreflang`) pour les sites multilingues.
- **Sites de plus de 50 000 URL :** il divise le sitemap en plusieurs fichiers et crée l’index de
  sitemaps.

Ces options se modifient une fois l’exploration terminée et le XML est régénéré instantanément, sans
explorer à nouveau.

## Les nouveautés de la version 0.2.1

### Export en cinq formats, ou tous dans un ZIP

![Feuille Exporter de Sitemap Generator avec la sélection des URL et les formats sitemap.xml, urls.txt, sitemap.html, sitemap.csv, sitemap.json et tous dans un fichier ZIP](/assets/posts/sitemap-generator-0-2-1/export.png){.screenshot}

- **`sitemap.xml`** pour les moteurs de recherche.
- **`urls.txt`**, une URL par ligne, pour d’autres outils. Google et Bing l’acceptent aussi comme
  sitemap.
- **`sitemap.html`**, une page de plan du site pour vos visiteurs, autonome et regroupée par
  section.
- **`sitemap.csv`**, un rapport complet pour Numbers ou Excel : statut HTTP, titre, canonique,
  images, `hreflang`, temps de réponse…
- **`sitemap.json`**, les mêmes données pour les développeurs et les scripts.
- **Tous dans un fichier ZIP**, pour remettre le travail complet à un client.

Vous choisissez aussi **quelles URL exporter** : toutes, celles du sitemap, les exclues, celles en
erreur, celles restées en attente ou la liste des images du site.

### Des onglets pour explorer plusieurs sites à la fois

**Fichier › Nouvel onglet** (⌘T) ouvre un autre onglet dans la même fenêtre, comme dans le Finder ou
Safari. Chaque onglet est une exploration indépendante, avec ses résultats et son export, et porte le
nom du domaine exploré.

### En six langues

L’application est entièrement disponible en **espagnol, anglais, français, allemand, portugais du
Brésil et chinois simplifié**. Elle démarre dans la langue de macOS si c’est l’une d’elles, se change
dans les réglages, et le manuel d’utilisation est intégré à l’application, dans
**Aide › Manuel d’utilisation** (⌘?).

### Et aussi

- **Fenêtre de réglages** (⌘, ou la roue dentée de la barre d’outils) avec les performances
  (requêtes simultanées, pause, délai d’attente), les règles d’exploration et le User-Agent.
- **Une barre latérale plus claire**, avec seulement ce qui change d’un site à l’autre : limites,
  périmètre, contenu du sitemap et exclusions.
- **Tout est mémorisé** quand vous rouvrez l’application : réglages, langue et dernier export.

## Bien plus qu’un générateur de sitemap

La même exploration sert d’**audit SEO rapide** de n’importe quel site :

- **Trouver les liens cassés :** filtrez par **Erreurs** pour voir les pages 404 et celles qui ne
  répondent pas, puis exportez-les en CSV.
- **Vérifier les canoniques et les noindex :** le filtre **Exclues** montre chaque page laissée de
  côté et la raison.
- **Préparer une migration :** exportez la liste des URL de l’ancien site pour créer les
  redirections.
- **N’explorer qu’une section**, comme le blog, en limitant l’exploration à son chemin.

## Questions fréquentes

**Est-ce gratuit ?** Oui. Le téléchargement est gratuit, sans compte, sans limite d’utilisation et
sans publicité.

**Combien de pages peut-elle explorer ?** Jusqu’à 500 000 par exploration. Par défaut, elle s’arrête
à 2 000 ; vous augmentez la limite dans la barre latérale.

**Fonctionne-t-elle avec WordPress, Shopify ou Wix ?** Oui : elle lit les pages comme un moteur de
recherche, donc elle fonctionne avec tout site qui affiche ses liens en HTML. Si un site ne dessine
ses liens qu’en JavaScript, l’application ne les voit pas.

**Faut-il installer quelque chose sur le serveur ?** Non. Tout se passe sur votre Mac : vous envoyez
seulement le `sitemap.xml` obtenu.

**Et mes données ?** L’application fonctionne dans l’App Sandbox de macOS, ne visite que le site
indiqué et ne garde aucun historique : les résultats sont effacés à sa fermeture.

## Téléchargez-la

Sitemap Generator nécessite macOS 15 Sequoia ou une version ultérieure, sur un Mac Apple silicon ou
Intel.

- [Installer Sitemap Generator](/fr/apps/macos-sitemap-generator/install) : téléchargement,
  vérification du SHA-256 et première ouverture.
- [Guide d’utilisation](/fr/apps/macos-sitemap-generator/user_guide), avec toutes les fonctions
  expliquées pas à pas.

Si vous trouvez un bug ou s’il vous manque quelque chose, vous pouvez
[ouvrir un ticket sur GitHub](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
