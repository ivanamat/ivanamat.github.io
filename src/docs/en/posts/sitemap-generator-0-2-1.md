---
title: "How to create a sitemap.xml for your website: Sitemap Generator 0.2.1 for Mac"
description: "Generate a sitemap.xml for any website for free on your Mac: crawl the site, respect robots.txt and noindex, and export XML, TXT, HTML, CSV or JSON."
date: "2026-12-09"
image: /assets/posts/sitemap-generator-0-2-1/og.png
cover: /assets/posts/sitemap-generator-0-2-1/main-window.png
app: macos-sitemap-generator
---

# How to create a sitemap.xml for your website with Sitemap Generator 0.2.1

<PostMeta />

A **sitemap** is the `sitemap.xml` file that tells Google, Bing and other search engines which pages
your website has and which ones they should index. **Sitemap Generator** is my sitemap generator for
macOS: type your website's address, the app crawls it the way a search engine would, and within
seconds you have a `sitemap.xml` ready to upload to your server and submit to Google Search Console.
It is free, native and works with any public website, whether it is built with WordPress, Shopify,
Wix, Squarespace, Joomla, a static site generator or by hand.

Version 0.2.1 comes in **six languages**, with a **Settings window**, **tabs** to crawl several sites at
once and **five export formats**: XML, TXT, HTML, CSV and JSON.

![Sitemap Generator after crawling a website: 73 URLs in the sitemap, the list of pages with their HTTP status and the crawl settings in the sidebar](/assets/posts/sitemap-generator-0-2-1/main-window.png){.screenshot}

## What is a sitemap.xml and why does your website need one?

A sitemap is an XML list of your site's URLs and, optionally, the date each one was last modified,
its images and its versions in other languages. It does not replace links, but it helps search
engines to:

- **discover new pages** or pages that are poorly linked;
- **know when a page has changed**, thanks to `lastmod`;
- **understand the language versions** of each page, with `hreflang`;
- **find your images** for Google Images.

It is especially useful for new websites, online stores with many product pages, multilingual sites,
and after a migration or a redesign.

## How to generate a sitemap in three steps

1. **Type the URL** of your website, for example `https://yoursite.com`, and click **Crawl** (⌘R).
2. **Review the result:** you will see how many pages were crawled, which ones go into the sitemap,
   which ones were excluded and why, and the errors (broken links, pages that do not respond…).
3. **Export** (⌘S) the `sitemap.xml`, upload it to the root of your server and add this line to your
   `robots.txt`:

   ```text
   Sitemap: https://yoursite.com/sitemap.xml
   ```

   Then submit it in **Google Search Console** and **Bing Webmaster Tools** so they read it as soon
   as possible.

## A clean sitemap: only the pages that should be indexed

A sitemap full of redirected, duplicate or blocked pages confuses search engines. That is why
Sitemap Generator behaves like a polite crawler and leaves out what does not belong:

- **robots.txt:** it does not visit disallowed URLs and respects `Crawl-delay`.
- **noindex:** it excludes pages marked `noindex`, in the robots meta tag or in the `X-Robots-Tag`
  header.
- **Canonical URL:** if a page points to another one as canonical, only the canonical is included.
- **nofollow:** it does not follow links marked `nofollow`.
- **Redirects and errors:** they are logged, but they do not go into the sitemap.
- **Tracking parameters:** it removes `utm_*`, `gclid`, `fbclid` and the like, so URLs are not
  duplicated.
- **Existing sitemaps:** it uses them as a starting point to find pages without links.

All of this is on by default, and you can turn it off in Settings if you need to. You can also
exclude whole sections with patterns such as `*/tag/*` or with regular expressions.

## Images, languages and large sites

The sitemap follows the sitemaps.org protocol used by Google and Bing, with all the usual
extensions:

- **`lastmod`**, **`changefreq`** and **`priority`**, with automatic priority based on the depth of
  each page.
- **Images** (`image:image`) of each page.
- **Alternate languages** (`xhtml:link` with `hreflang`) for multilingual websites.
- **Websites with more than 50,000 URLs:** it splits the sitemap into several files and creates the
  sitemap index.

You can change these options after the crawl and the XML is regenerated instantly, without crawling
again.

## What's new in version 0.2.1

### Export in five formats, or all of them in a ZIP

![Sitemap Generator Export sheet with the URL selection and the sitemap.xml, urls.txt, sitemap.html, sitemap.csv, sitemap.json and all in a ZIP file formats](/assets/posts/sitemap-generator-0-2-1/export.png){.screenshot}

- **`sitemap.xml`** for search engines.
- **`urls.txt`**, one URL per line, for other tools. Google and Bing also accept it as a sitemap.
- **`sitemap.html`**, a site map page for your visitors, self-contained and grouped by section.
- **`sitemap.csv`**, a full report for Numbers or Excel: HTTP status, title, canonical, images,
  `hreflang`, response time…
- **`sitemap.json`**, the same data for developers and scripts.
- **All in a ZIP file**, to hand the complete work over to a client.

You also choose **which URLs to export**: all of them, those in the sitemap, the excluded ones, the
ones with errors, the ones left in the queue or the list of the site's images.

### Tabs to crawl several sites at once

**File › New Tab** (⌘T) opens another tab in the same window, as in Finder or Safari. Each tab is an
independent crawl, with its own results and export, and is titled with the domain it crawls.

### In six languages

The whole app is available in **Spanish, English, French, German, Brazilian Portuguese and
Simplified Chinese**. It starts in the macOS language if it is one of them, you can change it in
Settings, and the user guide is built into the app, under **Help › User Guide** (⌘?).

### And also

- **Settings window** (⌘, or the gear in the toolbar) with performance (simultaneous requests, delay,
  timeout), crawl rules and the User-Agent.
- **A clearer sidebar**, with only what changes from one site to another: limits, scope, sitemap
  content and exclusions.
- **Everything is remembered** when you reopen the app: settings, language and last export.

## More than a sitemap generator

The same crawl works as a **quick SEO audit** of any website:

- **Find broken links:** filter by **Errors** to see 404 pages and pages that do not respond, and
  export them to CSV.
- **Check canonicals and noindex:** the **Excluded** filter shows every page that is left out and why.
- **Prepare a migration:** export the list of URLs of the old website to set up the redirects.
- **Crawl just one section**, such as the blog, by limiting the crawl to its path.

## Frequently asked questions

**Is it free?** Yes. It is a free download, with no accounts, no usage limits and no ads.

**How many pages can it crawl?** Up to 500,000 per crawl. By default it stops at 2,000; you can raise
it in the sidebar.

**Does it work with WordPress, Shopify or Wix?** Yes: it reads pages the way a search engine does, so
it works with any website that shows its links in HTML. If a website draws its links only with
JavaScript, the app cannot see them.

**Do I need to install anything on the server?** No. Everything happens on your Mac: you only upload
the resulting `sitemap.xml`.

**What about my data?** The app runs in the macOS App Sandbox, only visits the site you enter and
keeps no history: the results are discarded when you close it.

## Download it

Sitemap Generator requires macOS 15 Sequoia or later, on a Mac with Apple silicon or Intel.

- [Install Sitemap Generator](/en/apps/macos-sitemap-generator/install): download, SHA-256 check
  and how to open it the first time.
- [User guide](/en/apps/macos-sitemap-generator/user_guide), with every feature explained step by
  step.

If you find a bug or miss something, you can
[open an issue on GitHub](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
