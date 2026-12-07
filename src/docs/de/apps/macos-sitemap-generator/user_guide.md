---
title: "Sitemap Generator user guide"
description: "Sitemap Generator-Benutzerhandbuch: Durchsucht deine Website und erstellt die sitemap.xml unter Beachtung von robots.txt, noindex, Canonicals und nofollow."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la Anwendung; los cambios se hacen en su repo.
---

# Sitemap Generator user guide

::: info Handbuch auf Englisch
Dieses Handbuch ist noch nicht auf Deutsch verfügbar. Hier findest du die englische Version.
:::

Sitemap Generator crawls your website from a URL, the way a search engine would, and builds the
`sitemap.xml` you can upload to your server and submit to Google Search Console or Bing Webmaster
Tools.

## Contents

1. [Requirements and installation](#_1-requirements-and-installation)
2. [The main window](#_2-the-main-window)
3. [Crawling a site](#_3-crawling-a-site)
4. [Crawl settings](#_4-crawl-settings)
5. [Sitemap content](#_5-sitemap-content)
6. [Reviewing the results](#_6-reviewing-the-results)
7. [Exporting](#_7-exporting)
8. [Menus and keyboard shortcuts](#_8-menus-and-keyboard-shortcuts)
9. [Use cases](#_9-use-cases)
10. [Privacy and data](#_10-privacy-and-data)
11. [Troubleshooting](#_11-troubleshooting)

---

## 1. Requirements and installation

- macOS 15 Sequoia or later, on an Apple silicon or Intel Mac.
- Download the latest version and install it by following the
  [installation page](https://ivanamat.github.io/macos/en/apps/macos-sitemap-generator/install),
  which also explains how to open it the first time if macOS blocks it.

The Anwendung file is called `AMATSitemapGenerator.app`, with no spaces, so Terminal paths don't need
quotes. Finder, the Dock, Launchpad, Spotlight and the menu bar show it as **Sitemap Generator**.

## 2. The main window

| Area | What it contains |
|---|---|
| **Sidebar** | The settings: Limits, Crawl rules, Sitemap content, Exclude URLs and Identification. Hide or show it from View → «Hide/Show Sidebar». |
| **URL bar** | The site URL field and the **Crawl** button (or **Stop** while crawling). |
| **Metrics** | Crawled, Queued, In sitemap, Excluded, Errors and Images, in real time. |
| **Tabs** | **Pages** (URL table), **sitemap.xml** (the generated XML) and **Log** (what is happening). |
| **Status bar** | Active and queued requests, or «Done · N URLs in the sitemap», and the elapsed time. |
| **Toolbar** | Copy XML, Export CSV report and Save sitemap.xml. |

The Anwendung uses the system colours: it follows light or dark mode and your accent colour. Only the
metrics, the status badges and the log levels use their own colours (green, orange, red…) so you can
tell them apart at a glance.

> The Anwendung's interface is in Spanish. This guide uses the Spanish labels where it helps you find them
> (for example, **Rastrear** is Crawl and **Detener** is Stop).

## 3. Crawling a site

1. Type the site URL in the URL bar. You can leave out `https://`: `yoursite.com` becomes
   `https://yoursite.com/`.
2. Press **Rastrear** (Crawl), ⌘R or Return.
3. Pages appear in the table as they are discovered. You can stop the crawl at any time with
   **Detener** (Stop) or ⌘.; the sitemap is built from what has been crawled so far.

What the Anwendung does on each crawl:
- Reads `/robots.txt` (if «Respect robots.txt» or «Use existing sitemaps» is on).
- Starts from the start URL (depth 0) and, if enabled, from the URLs in the site's existing sitemaps
  (depth 1).
- Follows the links on each page that stay on the same site, up to the maximum depth.
- **Normalises** each URL before crawling it, so the same page isn't fetched twice with small
  variations: lowercase domain, no `#fragment`, no default port and, if you ask for it, no tracking
  parameters (`utm_*`, `gclid`, `fbclid`…).
- **Does not crawl** images, stylesheets, scripts, fonts, videos, archives or office documents: they
  aren't pages for a sitemap.

Each URL ends up in one of these states:

| State | Meaning | In the sitemap? |
|---|---|---|
| **OK 200** | A valid HTML page or PDF. | Yes |
| **Redirect 301/302…** | Redirects to another URL; the Anwendung crawls the target. | No |
| **Excluded** | `noindex`, a different canonical or non‑HTML content. The note gives the reason. | No |
| **Blocked** | Disallowed by robots.txt; it is never requested. | No |
| **Error 404/500…** | Client, server or network error. | No |

## 4. Crawl settings

The Limits, Rules, Exclusions and Identification settings are locked while a crawl is running. They
are not saved between sessions.

### Limits

| Setting | Default | Range | Purpose |
|---|---|---|---|
| Max. pages | 2,000 | 1–500,000 | Maximum number of URLs requested. If it is reached, the log tells you how many were left in the queue. |
| Max. depth | 10 | 0–100 | Clicks from the home page. 0 = only the start URL. |
| Concurrent requests | 6 | 1–32 | More is faster but puts more load on the server. |
| Pause between requests | 0 s | 0–5 s | How long each worker waits between one request and the next. |
| Timeout | 20 s | 5–120 s | How long to wait for a page to respond. |

### Crawl rules

| Setting | Default | What it does |
|---|---|---|
| Respect robots.txt | Yes | Doesn't request disallowed URLs (they show as «Blocked») and applies `Crawl-delay` (30 s at most) if it is longer than your pause. |
| Use existing sitemaps as seed | Yes | Reads the sitemaps listed in robots.txt (or `/sitemap.xml`) to find pages that nothing links to. Each URL is still checked. |
| Respect noindex | Yes | Excludes pages with `noindex` (meta robots or `X-Robots-Tag` header). |
| Respect canonical URL | Yes | Excludes pages whose canonical points to another URL and crawls the canonical instead. |
| Respect nofollow | Yes | Doesn't follow `rel="nofollow"` links or links on pages marked `nofollow`. |
| Include subdomains | No | Also crawls `blog.yoursite.com`, `shop.yoursite.com`… |
| Limit to the start path | No | With `https://yoursite.com/blog/`, only crawls what is under `/blog/`. |
| Include PDFs | Yes | Adds linked PDFs to the sitemap (checked with a HEAD request). |
| Remove tracking parameters | Yes | Removes `utm_*`, `gclid`, `fbclid`, `msclkid` and similar. |
| Ignore all query parameters | No | Treats `/p?page=2` as `/p`. Useful on sites with endless filters. |

### Exclude URLs

One pattern per line, case‑insensitive:
- With `*` as a wildcard: `*/tag/*`, `*?page=*`, `*/wp-admin/*`.
- With `regex:` at the start, a regular expression: `regex:/\d{4}/\d{2}/$`.
- Lines starting with `#` are comments.

URLs excluded this way are neither crawled nor shown in the results.

### Identification

The **User-Agent** the crawler identifies itself with. By default it ends in
`SitemapGenerator/1.0`. robots.txt can give specific rules to the `SitemapGenerator` agent.

## 5. Sitemap content

These settings can be changed at any time, including after the crawl: the XML is rebuilt instantly,
without crawling again.

| Setting | Default | Result in the XML |
|---|---|---|
| Images | Yes | One `<image:image>` per image on the page (up to 1,000). |
| Alternate languages | Yes | One `<xhtml:link rel="alternate" hreflang="…">` per language. |
| Last modified date | Yes | `<lastmod>` when the server or the page provides the date. |
| Change frequency | Yes, weekly | `<changefreq>` with the chosen frequency. |
| Priority | Yes | `<priority>`: automatic (1.0 for the home page, 0.2 less per level, down to 0.1) or fixed at 0.5. |

URLs are sorted by depth and then alphabetically. With **more than 50,000 URLs** (the protocol
limit) the sitemap is split into `sitemap-1.xml`, `sitemap-2.xml`… and `sitemap.xml` becomes an index
that points to them at the root of your site.

## 6. Reviewing the results

### Pages tab

Columns: include checkbox, State, URL, Depth, Priority, Title, Images, Response time and Notes (the
reason for an exclusion or an error).

- **Filter:** All, In the sitemap, Excluded or Errors.
- **Search:** by URL or title.
- **Include or exclude by hand:** tick or untick a row's checkbox. For several rows, select them and
  use the context menu → «Include in the sitemap» or «Exclude from the sitemap».
- **Context menu:** «Open in browser» (up to 10 URLs) and «Copy URL». Double‑clicking opens the URL.

### sitemap.xml tab

The generated XML, read‑only and selectable, with its size. If it is split, a picker lets you view
each file with its number of URLs.

### Log tab

The crawl messages: robots.txt, sitemaps read, errors for each URL, limits reached and files saved.
It keeps the last 5,000 entries.

## 7. Exporting

| Action | Where | Result |
|---|---|---|
| **Save sitemap.xml** | Toolbar or ⌘S | With one file, asks where to save `sitemap.xml`. With several, asks for a folder and saves them all. Finder then shows the result. |
| **Copy XML** | Toolbar | Copies `sitemap.xml` to the clipboard. |
| **Export CSV report** | Toolbar | `informe-rastreo.csv` with one row per URL: `url, estado, codigo_http, profundidad, en_sitemap, prioridad, titulo, imagenes, hreflang, enlaces, tiempo_ms, lastmod, canonica, notas`. |

Saving and exporting are disabled while a crawl is running.

## 8. Menus and keyboard shortcuts

| Shortcut | Action |
|---|---|
| ⌘R or Return (in the URL field) | Crawl |
| ⌘. | Stop the crawl |
| ⌘S | Save sitemap.xml |
| View → Hide/Show Sidebar | Show or hide the settings |
| Help → About Sitemap Generator | Panel with the AMAT logo and the version |

## 9. Use cases

- **First sitemap for a new website:** type the URL, press ⌘R and, when it finishes, ⌘S. Upload
  `sitemap.xml` to the root of your server and add `Sitemap: https://yoursite.com/sitemap.xml` to your
  robots.txt.
- **Auditing a site:** filter by **Errors** to find broken links (404) and by **Excluded** to review
  canonicals and `noindex`. Export the CSV to share it.
- **Shop with endless filters:** turn on «Ignore all query parameters» or exclude `*?*` so you don't
  crawl thousands of filter combinations.
- **Only the blog:** use `https://yoursite.com/blog/` as the start URL and turn on «Limit to the
  start path».
- **Fragile server:** lower concurrent requests to 1–2 and raise the pause between requests.

## 10. Privacy and data

- The Anwendung runs in the **App Sandbox**: it can only connect to the internet and write to the files you
  choose when saving.
- It doesn't keep settings, history or results: when you quit, everything is discarded.
- The crawler only visits the site you enter (and its subdomains, if you enable them).

## 11. Troubleshooting

| Problem | Cause and solution |
|---|---|
| «Introduce una URL válida…» (enter a valid URL) | The domain must contain a dot (`yoursite.com`) or be `localhost`. |
| Only the home page appears | Max. depth is 0, robots.txt blocks the rest, or the home page has no HTML links (for example, a site rendered only with JavaScript). Check the log. |
| Many «Blocked» pages | robots.txt disallows them. If it's your site and you want them, turn off «Respect robots.txt» or fix the file. |
| Many «Excluded» with «The canonical points to…» | They are variants of another URL; the canonical is included. That's correct for a sitemap. |
| The crawl is slow | robots.txt sets a `Crawl-delay` (the log says so) or the server responds slowly. Raise concurrent requests if the server can handle it. |
| «The limit of N pages was reached» | Raise «Max. pages» and crawl again. |
| Timeout errors | Raise «Timeout» or lower concurrent requests. |
| macOS won't open the Anwendung | It's a version without an Apple signature: go to **System Settings → Privacy & Security** and click **Open Anyway**, or follow the [installation page](https://ivanamat.github.io/macos/en/apps/macos-sitemap-generator/install). |
| The site's `.gz` sitemaps aren't read | Compressed sitemaps aren't supported as seeds; pages are still discovered by following links. |
