---
title: "如何为网站生成 sitemap.xml：适用于 Mac 的 Sitemap Generator 0.2.1"
description: "在 Mac 上免费生成任意网站的 sitemap.xml 网站地图：抓取整个网站，遵守 robots.txt 和 noindex，并导出为 XML、TXT、HTML、CSV 或 JSON 格式。"
date: "2026-12-09"
image: /assets/posts/sitemap-generator-0-2-1/og.png
cover: /assets/posts/sitemap-generator-0-2-1/main-window.png
app: macos-sitemap-generator
---

# 如何用 Sitemap Generator 0.2.1 为网站生成 sitemap.xml

<PostMeta />

**站点地图**（网站地图，sitemap）就是 `sitemap.xml` 文件，它告诉 Google、Bing、百度等搜索引擎你的网站有哪些页面、哪些页面需要收录。**Sitemap Generator** 是我为 macOS 开发的站点地图生成器：输入网站地址，应用会像搜索引擎一样抓取整个网站，几秒钟后就能得到一个 `sitemap.xml`，可以直接上传到服务器并提交到 Google Search Console。它免费、原生，适用于任何公开网站，无论是用 WordPress、Shopify、Wix、静态网站生成器搭建，还是手写的网站。

0.2.1 版本支持**六种语言**，新增**设置窗口**、可同时抓取多个网站的**标签页**，以及**五种导出格式**：XML、TXT、HTML、CSV 和 JSON。

![Sitemap Generator 抓取网站后的界面：站点地图中有 73 个网址，页面列表显示 HTTP 状态，侧边栏为抓取设置](/assets/posts/sitemap-generator-0-2-1/main-window.png){.screenshot}

## 什么是 sitemap.xml？为什么你的网站需要它？

站点地图是一份 XML 格式的网址列表，还可以包含每个页面的最后修改日期、图片以及其他语言版本。它不能代替链接，但能帮助搜索引擎：

- **发现新页面**或链接不足的页面；
- 通过 `lastmod` **了解页面何时更新**；
- 通过 `hreflang` **识别每个页面的多语言版本**；
- 为 Google 图片搜索**找到你的图片**。

对于新网站、商品页面众多的网店、多语言网站，以及网站迁移或改版之后，站点地图尤其有用。

## 三步生成站点地图

1. **输入网站网址**，例如 `https://yoursite.com`，然后点击**抓取**（⌘R）。
2. **查看结果**：可以看到抓取了多少页面、哪些进入站点地图、哪些被排除及原因，以及各种错误（死链、无响应的页面等）。
3. **导出**（⌘S）`sitemap.xml`，上传到服务器根目录，并在 `robots.txt` 中加入这一行：

   ```text
   Sitemap: https://yoursite.com/sitemap.xml
   ```

   然后在 **Google Search Console** 和 **Bing Webmaster Tools** 中提交，让搜索引擎尽快读取。

## 干净的站点地图：只包含应该收录的页面

如果站点地图里满是重定向、重复或被屏蔽的页面，搜索引擎会感到困惑。因此 Sitemap Generator 像一个守规矩的爬虫，会排除不该出现的内容：

- **robots.txt**：不访问被禁止的网址，并遵守 `Crawl-delay`。
- **noindex**：排除在 robots 元标记或 `X-Robots-Tag` 响应头中标记了 `noindex` 的页面。
- **规范网址**：如果某个页面把另一个页面设为规范网址（canonical），只收录规范网址。
- **nofollow**：不跟踪标记为 `nofollow` 的链接。
- **重定向和错误**：会记录下来，但不会进入站点地图。
- **跟踪参数**：去掉 `utm_*`、`gclid`、`fbclid` 等参数，避免网址重复。
- **已有的站点地图**：以它们为起点，找到没有链接指向的页面。

以上功能默认全部开启，需要时可以在设置中关闭。你还可以用 `*/tag/*` 这样的模式或正则表达式排除整个栏目。

## 图片、多语言和大型网站

生成的站点地图遵循 Google 和 Bing 使用的 sitemaps.org 协议，并支持所有常用扩展：

- **`lastmod`**、**`changefreq`** 和 **`priority`**，优先级可按页面深度自动计算。
- 每个页面的**图片**（`image:image`）。
- 多语言网站的**备用语言**（带 `hreflang` 的 `xhtml:link`）。
- **超过 50,000 个网址的网站**：自动拆分为多个站点地图文件，并生成站点地图索引。

抓取结束后也可以修改这些选项，XML 会立即重新生成，无需重新抓取。

## 0.2.1 版本新功能

### 五种导出格式，或全部打包为 ZIP

![Sitemap Generator 的导出面板：可选择网址范围，以及 sitemap.xml、urls.txt、sitemap.html、sitemap.csv、sitemap.json 和全部打包为 ZIP 文件等格式](/assets/posts/sitemap-generator-0-2-1/export.png){.screenshot}

- **`sitemap.xml`**：提交给搜索引擎。
- **`urls.txt`**：每行一个网址，便于导入其他工具。Google 和 Bing 也接受它作为站点地图。
- **`sitemap.html`**：给访客看的网站地图页面，独立文件，按栏目分组。
- **`sitemap.csv`**：适用于 Numbers 或 Excel 的完整报告：HTTP 状态、标题、规范网址、图片、`hreflang`、响应时间等。
- **`sitemap.json`**：同样的数据，供开发者和脚本使用。
- **全部打包为 ZIP 文件**：把完整成果交给客户。

你还可以选择**导出哪些网址**：全部、站点地图中的、已排除的、出错的、留在队列中的，或网站的图片列表。

### 用标签页同时抓取多个网站

**文件 › 新建标签页**（⌘T）会在同一窗口中打开另一个标签页，就像在访达或 Safari 中一样。每个标签页都是独立的抓取任务，有自己的结果和导出，并以所抓取的域名作为标题。

### 支持六种语言

整个应用提供**西班牙语、英语、法语、德语、巴西葡萄牙语和简体中文**。如果 macOS 的语言是其中之一，应用会以该语言启动；也可以在设置中更改。用户手册内置于应用中，位于**帮助 › 用户手册**（⌘?）。

### 其他改进

- **设置窗口**（⌘, 或工具栏中的齿轮按钮）：包括性能（同时请求数、请求间隔、超时）、抓取规则和 User-Agent。
- **更清晰的侧边栏**，只保留因网站而异的设置：限制、范围、站点地图内容和排除规则。
- **重新打开应用时会记住一切**：设置、语言和上次的导出选项。

## 不只是站点地图生成器

同一次抓取也可以作为任何网站的**快速 SEO 检查**：

- **查找死链**：按**错误**筛选，查看 404 页面和无响应的页面，并导出为 CSV。
- **检查规范网址和 noindex**：**已排除**筛选会列出每个被排除的页面及原因。
- **准备网站迁移**：导出旧网站的网址列表，用来设置重定向。
- **只抓取一个栏目**，例如博客，把抓取范围限制在它的路径下。

## 常见问题

**免费吗？** 是的。免费下载，无需账户，没有使用限制，也没有广告。

**最多能抓取多少页面？** 每次最多 500,000 个。默认在 2,000 个时停止，可以在侧边栏中调高。

**支持 WordPress、Shopify 或 Wix 吗？** 支持：它像搜索引擎一样读取页面，所以适用于任何以 HTML 输出链接的网站。如果网站的链接完全由 JavaScript 生成，应用就看不到这些链接。

**需要在服务器上安装什么吗？** 不需要。一切都在你的 Mac 上完成，只需上传生成的 `sitemap.xml`。

**我的数据安全吗？** 应用运行在 macOS 的 App Sandbox 中，只访问你指定的网站，不保存任何历史记录：关闭应用后结果即被丢弃。

## 立即下载

Sitemap Generator 需要 macOS 15 Sequoia 或更高版本，支持搭载 Apple 芯片或 Intel 处理器的 Mac。

- [安装 Sitemap Generator](/zh/apps/macos-sitemap-generator/install)：下载、校验 SHA-256，以及首次打开的方法。
- [使用指南](/zh/apps/macos-sitemap-generator/user_guide)：逐步讲解所有功能。

如果发现错误或希望增加功能，可以[在 GitHub 上提交 issue](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose)。
