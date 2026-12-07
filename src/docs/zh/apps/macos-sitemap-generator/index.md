---
title: Sitemap Generator
description: 原生 macOS 应用，从首页开始抓取你的网站并生成 sitemap.xml，遵守 robots.txt、noindex、规范网址和 nofollow，可提交给 Google Search Console。
---

<div class="app-header">
<AppIcon slug="macos-sitemap-generator" :size="96" />
<div>

# Sitemap Generator

<span class="app-vendor">AMAT</span>

</div>
</div>

原生 macOS 应用，像搜索引擎一样从首页开始抓取你的网站，并生成可直接上传到服务器、提交给 Google Search
Console 或 Bing Webmaster Tools 的 **`sitemap.xml`**。

[下载并安装](./install) · [使用指南](./user_guide)

<img class="screenshot" src="/assets/apps/macos-sitemap-generator/screenshots/es/main-window.png" alt="Sitemap Generator 主窗口，显示一次抓取的结果：站点地图中有 13 个页面（西班牙语界面）" width="903" />

## 功能

- **快速、可配置的抓取。** 可设置最大页面数、深度、并发请求数、请求间隔和超时，并可随时停止。
- **遵守网站规则。** robots.txt（包括 `Crawl-delay`）、`noindex`、规范网址和 `nofollow`，每项都可关闭。可以从网站
  现有的站点地图开始。
- **完整的站点地图。** 可选包含图片、备用语言（`hreflang`）、`lastmod`、`changefreq` 和 `priority`。超过
  50,000 个网址时，会拆分为多个文件并生成索引。
- **由你决定。** 每个网址都显示其状态，如被排除还会显示原因，你可以手动包含或排除。站点地图内容设置会立即生效。
- **排除规则**，支持通配符（`*`）或正则表达式。
- **导出。** 保存站点地图、拷贝 XML，或导出 CSV 格式的抓取报告。
- **注重隐私。** 在 App 沙盒中运行：只连接你输入的网站，只写入你保存时选择的文件。

::: info App 语言
App 目前仅提供**西班牙语**版本。
:::

## 系统要求

- macOS 15 Sequoia 或更高版本。
- 搭载 Apple 芯片或 Intel 处理器的 Mac。

查看[如何安装](./install)，包括 macOS 阻止首次打开时该怎么办。
