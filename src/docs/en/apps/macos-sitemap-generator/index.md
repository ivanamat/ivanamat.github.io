---
title: Sitemap Generator
description: Native macOS app that crawls your website and builds its sitemap.xml, respecting robots.txt, noindex, canonicals and nofollow.
---

<div class="app-header">
<AppIcon slug="macos-sitemap-generator" :size="96" />
<div>

# Sitemap Generator

<span class="app-vendor">AMAT</span>

</div>
</div>

Native macOS app that crawls your website from the home page, the way a search engine would, and
builds a **`sitemap.xml`** ready to upload to your server and submit to Google Search Console or Bing
Webmaster Tools.

[Download and install](./install) · [User guide](./user_guide)

<img class="screenshot" src="/assets/apps/macos-sitemap-generator/screenshots/es/main-window.png" alt="Sitemap Generator main window with the result of a crawl: 13 pages in the sitemap (Spanish interface)" width="903" />

## Features

- **Fast, configurable crawling.** Maximum pages, depth, concurrent requests, pause between requests
  and timeout. You can stop it at any time.
- **Respects the site's rules.** robots.txt (including `Crawl-delay`), `noindex`, canonical URL and
  `nofollow`, each of which can be turned off. It can start from the site's existing sitemaps.
- **Complete sitemap.** Optional images, alternate languages (`hreflang`), `lastmod`, `changefreq`
  and `priority`. With more than 50,000 URLs, it splits them into several files with an index.
- **You decide.** Every URL is shown with its state and the reason if it was excluded, and you can
  include or exclude it by hand. Sitemap content settings apply instantly.
- **Exclusions** by pattern (`*`) or regular expression.
- **Export.** Save the sitemap, copy the XML or export a CSV crawl report.
- **Private.** It runs in the App Sandbox: it only connects to the site you enter and only writes
  the files you choose when saving.

::: info App language
The app is currently available in **Spanish** only.
:::

## Requirements

- macOS 15 Sequoia or later.
- A Mac with Apple Silicon or Intel.

See [how to install it](./install), including what to do if macOS blocks the first launch.
