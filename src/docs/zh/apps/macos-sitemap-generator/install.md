---
title: 安装 Sitemap Generator
description: Sitemap Generator for macOS 的系统要求、最新版本下载、安装方法、解除 macOS 首次打开时的阻止、校验下载、更新和卸载。
---

# 安装 Sitemap Generator

<DownloadButton app="macos-sitemap-generator" />

## 系统要求

- **macOS 15 Sequoia** 或更高版本。
- 搭载 **Apple 芯片**或 **Intel** 处理器的 Mac。
- 约 20 MB 可用空间。

::: info App 语言
App 目前仅提供**西班牙语**版本。
:::

## 最新版本

<!-- download:start -->
<!-- 此区块在每次发布时自动生成，请勿手动编辑。 -->

- **版本:** 0.2.1 (发布于 2026-12-08)
- **下载:** [AMAT-Sitemap-Generator-0.2.1.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-sitemap-generator-v0.2.1/AMAT-Sitemap-Generator-0.2.1.dmg)
- **SHA-256:** `c13c85fd514095fe73e49806007d37a6613265f674953081dfc7d37e8751d4d0`
- [所有版本](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-sitemap-generator-v&expanded=true)

<!-- download:end -->

## 安装

1. 下载最新版本的 `.dmg` 文件。
2. 打开它，把 App 拖到“应用程序”文件夹。
3. 推出 `.dmg` 磁盘，然后从“应用程序”或“启动台”打开 App。如果 macOS 阻止打开，请按照下一节操作。

::: info App 名称和文件名
App 的名称是 **Sitemap Generator**，你会在“访达”、程序坞、启动台、聚焦搜索和菜单栏中看到这个名称。文件名为
`AMATSitemapGenerator.app`，不含空格，这样在“终端”中使用路径时无需加引号；只有在“终端”、“显示简介”中，或“访达”显示
所有文件扩展名时才会看到它。请勿重命名。
:::

## 如果 macOS 阻止首次打开 {#gatekeeper}

在 App 获得 **Apple Developer ID** 证书之前，各版本采用 **ad hoc 签名**且**未经公证**。macOS（Gatekeeper）只会直接
打开经过 Apple 检查的从互联网下载的 App。这个警告并不表示 App 有害，只表示 **Apple 尚未检查它**。

第一次打开时，你会看到类似 *“无法打开‘Sitemap Generator’，因为 Apple 无法检查其是否包含恶意软件”* 的警告。你可以用
两种方法打开它，只需操作一次。

### 方法 A：通过“系统设置”（推荐）

1. 尝试打开 App，然后在警告中点按**好**（或**完成**）。
2. 打开**系统设置 → 隐私与安全性**。
3. 向下滚动到**安全性**部分，你会看到 *“已阻止使用‘Sitemap Generator’……”*。点按**仍要打开**。
4. 使用密码或触控 ID 确认，然后在最后一个对话框中点按**打开**。

::: tip
在 macOS 15 或更高版本中，过去按住 Control 点按 →“打开”的方法已不再有效：请使用“系统设置”或方法 B。
:::

### 方法 B：通过“终端”

移除 macOS 添加到下载文件上的隔离属性，然后像平常一样打开 App：

```sh
xattr -cr /Applications/AMATSitemapGenerator.app
```

`xattr -cr` 只会移除该 App 的扩展属性（包括 `com.apple.quarantine`），不会对其他任何内容停用 Gatekeeper。
请只对来源可信的 App 这样做。

## 校验下载

每个版本发布时都附带 SHA-256 校验和，显示在上方以及该版本的 `SHA256SUMS.txt` 文件中。要确认 `.dmg` 未被篡改：

1. 打开**终端**，输入 `shasum -a 256 `（末尾带一个空格）。
2. 将下载的 `.dmg` 拖到“终端”窗口中，然后按下**return**键。
3. 将结果与上方的 SHA-256 校验和比较：两者必须完全相同。

```sh
shasum -a 256 ~/Downloads/文件名.dmg
```

## 更新

下载新版本并替换“应用程序”中的 App。App 不会在两次使用之间保存任何数据，因此无需迁移。

## 卸载

1. 退出 App，然后从“应用程序”中删除 `AMATSitemapGenerator.app`。
2. 如有需要，删除它的沙盒容器。App 不会在其中保存任何内容，它占用的空间也很小：
   1. 在“访达”中按下 **⇧⌘G**，输入 `~/Library/Containers/`，然后按下 **return** 键。
   2. 将 `es.ivanamat.AmatSitemapGenerator` 文件夹拖到**废纸篓**，并使用密码或触控 ID 确认。

::: info “终端”无法删除容器
macOS 会保护 App 的容器，即使使用 `sudo` 也不行：`rm` 会提示 *Operation not permitted*。请在“访达”中删除；
如果你更喜欢用“终端”，请先在**系统设置 → 隐私与安全性**中为它开启**完全磁盘访问权限**。
:::

你保存的站点地图和报告属于你，不会被删除。

更多详情请参阅[使用指南](./user_guide)。
