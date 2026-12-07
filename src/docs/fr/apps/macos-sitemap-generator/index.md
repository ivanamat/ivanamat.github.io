---
title: Sitemap Generator
description: Application native pour macOS qui explore votre site web et génère son sitemap.xml, en respectant robots.txt, noindex, les URL canoniques et nofollow.
---

<div class="app-header">
<AppIcon slug="macos-sitemap-generator" :size="96" />
<div>

# Sitemap Generator

<span class="app-vendor">AMAT</span>

</div>
</div>

Application native pour macOS qui explore votre site web depuis la page d’accueil, comme le ferait un moteur
de recherche, et génère un **`sitemap.xml`** prêt à être envoyé sur votre serveur et soumis à Google
Search Console ou Bing Webmaster Tools.

[Télécharger et installer](./install) · [Guide d’utilisation](./user_guide)

<img class="screenshot" src="/assets/apps/macos-sitemap-generator/screenshots/es/main-window.png" alt="Fenêtre principale de Sitemap Generator avec le résultat d’une exploration : 13 pages dans le sitemap (interface en espagnol)" width="903" />

## Fonctions

- **Exploration rapide et configurable.** Nombre maximal de pages, profondeur, requêtes simultanées,
  pause entre les requêtes et délai d’attente. Vous pouvez l’arrêter à tout moment.
- **Respecte les règles du site.** robots.txt (y compris `Crawl-delay`), `noindex`, URL canonique et
  `nofollow`, chacun pouvant être désactivé. Elle peut partir des sitemaps existants du site.
- **Sitemap complet.** Images, langues alternatives (`hreflang`), `lastmod`, `changefreq` et
  `priority`, en option. Au-delà de 50 000 URL, elle les répartit en plusieurs fichiers avec un index.
- **C’est vous qui décidez.** Chaque URL est affichée avec son état et la raison de son exclusion le
  cas échéant, et vous pouvez l’inclure ou l’exclure à la main. Les réglages de contenu du sitemap
  s’appliquent instantanément.
- **Exclusions** par motif (`*`) ou par expression régulière.
- **Export.** Enregistrez le sitemap, copiez le XML ou exportez un rapport d’exploration en CSV.
- **Privée.** Elle fonctionne dans l’App Sandbox : elle ne se connecte qu’au site que vous indiquez et
  n’écrit que les fichiers que vous choisissez d’enregistrer.

::: info Langue de l’application
L’application est pour l’instant disponible uniquement en **espagnol**.
:::

## Configuration requise

- macOS 15 Sequoia ou version ultérieure.
- Un Mac avec Apple Silicon ou Intel.

Voyez [comment l’installer](./install), y compris que faire si macOS bloque la première ouverture.
