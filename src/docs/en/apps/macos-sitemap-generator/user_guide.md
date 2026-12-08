---
title: "Sitemap Generator user guide"
description: "Sitemap Generator user guide: Crawls your website and builds its sitemap.xml, respecting robots.txt, noindex, canonicals and nofollow."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la app; los cambios se hacen en su repo.
---

# Sitemap Generator user guide

Sitemap Generator crawls your website from a URL, the way a search engine would, and builds the
`sitemap.xml` you can upload to your server and submit to Google Search Console or Bing Webmaster
Tools.

## Contents

1. [Requirements and installation](#_1-requirements-and-installation)
2. [Language](#_2-language)
3. [The main window](#_3-the-main-window)
4. [Crawling a site](#_4-crawling-a-site)
5. [Crawl settings](#_5-crawl-settings)
6. [Sitemap content](#_6-sitemap-content)
7. [Reviewing the results](#_7-reviewing-the-results)
8. [Exporting](#_8-exporting)
9. [Menus and keyboard shortcuts](#_9-menus-and-keyboard-shortcuts)
10. [Use cases](#_10-use-cases)
11. [Privacy and data](#_11-privacy-and-data)
12. [Troubleshooting](#_12-troubleshooting)

---

## 1. Requirements and installation

- macOS 15 Sequoia or later, on an Apple silicon or Intel Mac.
- Download the latest version and install it by following the
  [installation page](https://ivanamat.github.io/en/apps/macos-sitemap-generator/install),
  which also explains how to open it the first time if macOS blocks it.

The app file is called `AMATSitemapGenerator.app`, with no spaces, so Terminal paths don't need
quotes. Finder, the Dock, Launchpad, Spotlight and the menu bar show it as **Sitemap Generator**.

## 2. Language

The app is available in Spanish, English, Simplified Chinese, French, Brazilian Portuguese and German.

- **First launch:** if macOS uses one of these languages, the app uses it without asking and follows
  it if you change the macOS language. If macOS uses another language, the app asks you to choose
  one, with Spanish already selected.
- **Changing it later:** in **Settings** (⌘,) → **Language**. The app offers to restart to apply it;
  if you prefer to do it later, the new language is used the next time you open the app.

The files you export don't change with the language: the XML, the CSV, the JSON and the rest always
have the same content, so any tool can read them. Only the file name the app suggests when saving
changes.

## 3. The main window

| Area | What it contains |
|---|---|
| **Sidebar** | The settings for each crawl: Limits, Scope, Sitemap content and Exclude URLs. Hide or show it from View → «Hide/Show Sidebar». |
| **URL bar** | The site URL field and the **Crawl** button (or **Stop** while crawling). |
| **Metrics** | Crawled, Queued, In sitemap, Excluded, Errors and Images, in real time. |
| **Tabs** | **Pages** (URL table), **sitemap.xml** (the generated XML) and **Log** (what is happening). |
| **Status bar** | Active and queued requests, or «Done · N URLs in the sitemap», and the elapsed time. |
| **Toolbar** | **Copy XML**, **Export…** and the **Settings** gear. |

The app uses the system colours: it follows light or dark mode and your accent colour. Only the
metrics, the status badges and the log levels use their own colours (green, orange, red…) so you can
tell them apart at a glance.

### Tabs

**File → New Tab** (⌘T) opens another tab in the same window, with standard macOS tabs: you can reorder
them, move one to its own window or close it with ⌘W.
- Each tab is an independent crawl, with its own URL, results, filters, sidebar and export. You can
  crawl several sites at once.
- Each tab is titled with the domain it crawls.
- **Copy XML**, **Export…** (⌘S), ⌘R and ⌘. act on the active tab.
- Closing a tab while it crawls stops its crawl; the other tabs carry on.

## 4. Crawling a site

1. Type the site URL in the URL bar. You can leave out `https://`: `yoursite.com` becomes
   `https://yoursite.com/`.
2. Click **Crawl**, or press ⌘R or Return.
3. Pages appear in the table as they are discovered. You can stop the crawl at any time with
   **Stop** or ⌘.; the sitemap is built from what has been crawled so far.

What the app does on each crawl:
- Reads `/robots.txt` (if «Respect robots.txt» or «Use existing sitemaps as seeds» is on).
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
| **Redirect 301/302…** | Redirects to another URL; the app crawls the target. | No |
| **Excluded** | `noindex`, a different canonical or non‑HTML content. The note gives the reason. | No |
| **Blocked** | Disallowed by robots.txt; it is never requested. | No |
| **Error 404/500…** | Client, server or network error. | No |

## 5. Crawl settings

The settings are in two places:
- in the **sidebar**, what changes from one site to another;
- in the **Settings** window (⌘, or the gear in the toolbar), the technical settings you set once.

All of them are saved and restored when you open the app. With several [tabs](#tabs):
- Each tab has its own sidebar. A new tab starts with the last values you changed.
- The sidebar is locked while its tab is crawling, except the sitemap content.
- The Settings window is shared by all tabs and can be changed at any time: each crawl takes its
  values when it starts, so a change applies to the next crawl.

### Sidebar: Limits

| Setting | Default | Range | Purpose |
|---|---|---|---|
| Max. pages | 2,000 | 1–500,000 | Maximum number of URLs requested. If it is reached, the log tells you how many were left in the queue. |
| Max. depth | 10 | 0–100 | Clicks from the home page. 0 = only the start URL. |

### Sidebar: Scope

| Setting | Default | What it does |
|---|---|---|
| Include subdomains | No | Also crawls `blog.yoursite.com`, `shop.yoursite.com`… |
| Limit to the start path | No | With `https://yoursite.com/blog/`, only crawls what is under `/blog/`. |
| Include PDFs | Yes | Adds linked PDFs to the sitemap (checked with a HEAD request). |

### Sidebar: Exclude URLs

One pattern per line, case‑insensitive:
- With `*` as a wildcard: `*/tag/*`, `*?page=*`, `*/wp-admin/*`.
- With `regex:` at the start, a regular expression: `regex:/\d{4}/\d{2}/$`.
- Lines starting with `#` are comments.

URLs excluded this way are neither crawled nor shown in the results.

### Settings window

**Language** is at the top (see [Language](#_2-language)) and, below a separator line, these sections.
The **Restore Defaults** button resets them, without touching the language or the sidebar.

**Performance**

| Setting | Default | Range | Purpose |
|---|---|---|---|
| Simultaneous requests | 6 | 1–32 | More is faster but puts more load on the server. |
| Delay between requests | 0 s | 0–5 s | How long each worker waits between one request and the next. |
| Timeout | 20 s | 5–120 s | How long to wait for a page to respond. |

**Crawl rules**

| Setting | Default | What it does |
|---|---|---|
| Respect robots.txt | Yes | Doesn't request disallowed URLs (they show as «Blocked») and applies `Crawl-delay` (30 s at most) if it is longer than your delay. |
| Use existing sitemaps as seeds | Yes | Reads the sitemaps listed in robots.txt (or `/sitemap.xml`) to find pages that nothing links to. Each URL is still checked. |
| Respect noindex | Yes | Excludes pages with `noindex` (meta robots or `X-Robots-Tag` header). |
| Respect canonical URL | Yes | Excludes pages whose canonical points to another URL and crawls the canonical instead. |
| Respect nofollow | Yes | Doesn't follow `rel="nofollow"` links or links on pages marked `nofollow`. |
| Remove tracking parameters | Yes | Removes `utm_*`, `gclid`, `fbclid`, `msclkid` and similar. |
| Ignore all query parameters | No | Treats `/p?page=2` as `/p`. Useful on sites with endless filters. |

**Identification**

The **User-Agent** the crawler identifies itself with. By default it ends in
`SitemapGenerator/1.0`. robots.txt can give specific rules to the `SitemapGenerator` agent.

## 6. Sitemap content

These settings are in the sidebar and can be changed at any time, including after the crawl: the XML
is rebuilt instantly, without crawling again.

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

## 7. Reviewing the results

### Pages tab

Columns: include checkbox, Status, URL, Depth, Priority, Title, Images, Time and Notes (the reason for
an exclusion or an error).

- **Filter:** All, In sitemap, Excluded or Errors.
- **Search:** by URL or title.
- **Include or exclude by hand:** tick or untick a row's checkbox. For several rows, select them and
  use the context menu → «Include in Sitemap» or «Exclude from Sitemap».
- **Context menu:** «Open in Browser» (up to 10 URLs) and «Copy URL». Double‑clicking opens the URL.

### sitemap.xml tab

The generated XML, read‑only and selectable, with its size. If it is split, a picker lets you view
each file with its number of URLs.

### Log tab

The crawl messages: robots.txt, sitemaps read, errors for each URL, limits reached and files saved.
It keeps the last 5,000 entries.

## 8. Exporting

**Copy XML** (toolbar) copies `sitemap.xml` to the clipboard.

**Export…** (toolbar or ⌘S) opens a sheet with two choices.

**URLs:** what to export. Each option shows how many there are; empty ones are disabled.

| Option | What it contains |
|---|---|
| All | Every crawled URL, whatever its status. |
| Queued | URLs that were discovered but not crawled, because of the page limit or because you stopped the crawl. |
| In sitemap | The URLs that go in the sitemap. |
| Excluded | Excluded and blocked URLs, and redirects. |
| Errors | URLs with an error. |
| Images | The images on the sitemap's pages, without duplicates, with the page they appear on. |

**Format:** one of these, or **All in a ZIP file**:

| Format | Purpose | Content |
|---|---|---|
| `sitemap.xml` | Search engines (Google, Bing…) | The sitemap. Only with «In sitemap»: a sitemap with errors or excluded URLs is no use to search engines. |
| `urls.txt` | Passing the list to another tool | One URL per line. Google and Bing also accept it as a sitemap. |
| `sitemap.html` | Publishing an index on your website | A self‑contained page, with no external resources, with the domain as its title and the links grouped by section (the first folder of the path). Each link shows the page title. |
| `sitemap.csv` | Numbers or Excel | One row per URL: `url, estado, codigo_http, profundidad, en_sitemap, prioridad, titulo, imagenes, hreflang, enlaces, tiempo_ms, lastmod, canonica, notas`. With «Queued», only `url, profundidad`; with «Images», `imagen, pagina, pie`. |
| `sitemap.json` | Developers and scripts | The same data as the CSV, with `sitio`, `generado`, `seleccion`, `total` and the `urls` list. |

The column and key names are always the same, in any language of the app.

When you click **Export…**:
- If the result is one file, the app asks where to save it.
- If there are several (a sitemap with more than 50,000 URLs, or its `urls.txt`, which is split the
  same way), it asks for a folder and warns you before replacing existing files.
- With **All in a ZIP file** it saves `sitemap-<domain>-<date>.zip` with every format available for
  that selection.

Finder then shows the result and the log records it. For any selection other than «In sitemap», the
suggested names include the selection (for example, `errors.csv`); you can change them when saving.
The sheet remembers the last selection and format. Exporting is disabled while a crawl is running.

## 9. Menus and keyboard shortcuts

| Shortcut | Action |
|---|---|
| ⌘R or Return (in the URL field) | Crawl |
| ⌘. | Stop the crawl |
| ⌘S | Export… |
| ⌘, | Settings |
| ⌘T | New Tab |
| ⌘W | Close the tab |
| View → Hide/Show Sidebar | Show or hide the sidebar |
| Help → User Guide (⌘?) | This guide, inside the app and in its language |
| Help → About Sitemap Generator | Panel with the AMAT logo and the version |

## 10. Use cases

- **First sitemap for a new website:** type the URL, press ⌘R and, when it finishes, press ⌘S and
  export `sitemap.xml` with «In sitemap». Upload it to the root of your server and add
  `Sitemap: https://yoursite.com/sitemap.xml` to your robots.txt.
- **Auditing a site:** filter by **Errors** to find broken links (404) and by **Excluded** to review
  canonicals and `noindex`. Export `sitemap.csv` with «Errors» to share the list of broken links.
- **A site map page for visitors:** export `sitemap.html` with «In sitemap» and publish it on your
  website.
- **Handing everything to a client:** export **All in a ZIP file**.
- **Shop with endless filters:** turn on «Ignore all query parameters» in Settings or exclude `*?*` so
  you don't crawl thousands of filter combinations.
- **Only the blog:** use `https://yoursite.com/blog/` as the start URL and turn on «Limit to the
  start path».
- **Fragile server:** in Settings, lower simultaneous requests to 1–2 and raise the delay between
  requests.
- **Several sites at once:** open one tab per site with ⌘T. Each crawl uses its own simultaneous
  requests, so two crawls of the same server double the load.

## 11. Privacy and data

- The app runs in the **App Sandbox**: it can only connect to the internet and write to the files you
  choose when saving.
- It keeps your settings and language in its preferences, to restore them when you open it. It
  doesn't keep history or results: when you quit, the crawl results are discarded.
- The crawler only visits the site you enter (and its subdomains, if you enable them).

## 12. Troubleshooting

| Problem | Cause and solution |
|---|---|
| «Enter a valid URL…» | The domain must contain a dot (`yoursite.com`) or be `localhost`. |
| Only the home page appears | Max. depth is 0, robots.txt blocks the rest, or the home page has no HTML links (for example, a site rendered only with JavaScript). Check the log. |
| Many «Blocked» pages | robots.txt disallows them. If it's your site and you want them, turn off «Respect robots.txt» in Settings or fix the file. |
| Many «Excluded» with «The canonical points to…» | They are variants of another URL; the canonical is included. That's correct for a sitemap. |
| The crawl is slow | robots.txt sets a `Crawl-delay` (the log says so) or the server responds slowly. Raise simultaneous requests in Settings if the server can handle it. |
| «The N-page limit was reached» | Raise «Max. pages» and crawl again. |
| Timeout errors | In Settings, raise «Timeout» or lower simultaneous requests. |
| `sitemap.xml` is disabled when exporting | It can only be exported with «In sitemap». Choose that option under URLs. |
| I can't find a setting in the sidebar | Performance, crawl rules and the User-Agent are in Settings (⌘,). |
| I changed a setting and the crawl doesn't use it | Settings window changes apply to the next crawl, not to the one in progress. |
| macOS won't open the app | It's a version without an Apple signature: go to **System Settings → Privacy & Security** and click **Open Anyway**, or follow the [installation page](https://ivanamat.github.io/en/apps/macos-sitemap-generator/install). |
| The site's `.gz` sitemaps aren't read | Compressed sitemaps aren't supported as seeds; pages are still discovered by following links. |
