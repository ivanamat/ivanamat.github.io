---
title: "File Transfer 0.2.0：S3、Android 手机和六种语言"
description: "适用于 macOS 的 File Transfer 新版本带来了 S3 连接、通过 USB 访问 Android 手机的功能，整个应用也全面支持六种语言，包括菜单、窗口、提示和用户手册。"
date: "2026-12-07"
image: /assets/posts/file-transfer-0-2-0/og.png
cover: /assets/posts/file-transfer-0-2-0/main-window.png
app: macos-file-transfer-client
---

# File Transfer 0.2.0：S3、Android 手机和六种语言

<PostMeta />

**File Transfer** 是我为 macOS 开发的文件传输客户端。它把 FTP、SFTP、WebDAV 和 WebDAVS、SSH 终端以及访达集成整合在一个原生应用中。0.2.0 是迄今为止最大的一次更新：新增 **S3 连接**，可以**通过 USB 打开 Android 手机**，并支持**六种语言**。

![File Transfer 主窗口：侧边栏中有多个已保存的连接，右侧显示服务器的内容](/assets/posts/file-transfer-0-2-0/main-window.png){.screenshot}

## S3 连接：Amazon S3、MinIO 及兼容服务

现在可以像其他连接一样保存 S3 存储连接：

- 服务器、区域和访问密钥 ID。私有访问密钥保存在 macOS 钥匙串中。
- 存储桶可选：不填写时，连接会把你的所有存储桶显示为文件夹。
- 默认使用 HTTPS，也可以为局域网中的服务器选择未加密的 HTTP。

文件浏览器的用法与其他协议完全相同：新建文件夹、重命名、移动、在服务器内复制、删除文件夹及其全部内容、拖放，以及在不同连接之间拷贝和粘贴。超过 64 MB 的文件会分段上传，并始终显示进度。S3 连接同样可以显示在访达中，并在设置中拥有独立的同时传输数量限制。

## 通过 USB 连接 Android 手机

macOS 本身无法打开 Android 手机中的文件，File Transfer 可以，而且无需任何设置：

1. 用 USB 线把手机连接到 Mac，并解锁手机。
2. 在手机的 USB 通知中选择**文件传输**。
3. 手机会出现在侧边栏的 **Android 设备**中。

你会看到内部存储，如果有 SD 卡也会一并显示。可以浏览、新建文件夹、重命名、移动、删除、上传、下载、拖放，以及在手机和其他任何连接之间拷贝和粘贴。在此版本中，手机不会保存为连接，也不会显示在访达中。

## 六种语言

整个应用支持**西班牙语、英语、法语、德语、巴西葡萄牙语和简体中文**：菜单、窗口、错误、提示以及访达集成的消息都已翻译。

- 如果 macOS 的语言是这六种之一，应用会直接使用该语言；否则会请你选择。
- 你可以随时在设置中更改语言。
- 用户手册内置在应用中，位于**帮助 › 用户手册**（⌘?），使用你选择的语言，网上也可以查看。

## 其他改进

- **⌘T 打开标签页**：**文件 › 新建标签页**会在同一窗口中打开另一个连接，就像在访达或浏览器中一样。
- **取消传输更方便**：待处理传输有**全部取消**按钮，剩余文件较多时会请你确认。
- **连接之间的拷贝**会遵循目标连接的同时传输文件数限制。
- **访达不再卡住**：即使某个连接使用了当前版本不认识的协议，其他连接也能正常打开。
- **全新的图标**，设置也集中到同一个窗口中。

## File Transfer 的全部功能

- **协议**：FTP、SFTP、WebDAV、WebDAVS 和 S3，以及通过 USB 连接的 Android 手机。
- **文件浏览器**：支持所有常用操作、拖放，以及在不同连接之间拷贝和粘贴。
- **并行传输**：显示进度、时间和待处理文件列表。
- **完整的 SSH 终端**：可以在服务器上执行任何命令。
- **安全**：密码保存在 macOS 钥匙串中，支持 ed25519 和 RSA 密钥，服务器密钥变化时会发出警告。
- **访达集成**：你的连接显示在**位置**中，就像网络磁盘一样。

## 下载

File Transfer 需要 macOS 15 Sequoia 或更高版本，支持搭载 Apple 芯片或 Intel 处理器的 Mac。

- [安装 File Transfer](/zh/apps/macos-file-transfer-client/install)：下载、SHA-256 校验以及首次打开的方法。
- [使用指南](/zh/apps/macos-file-transfer-client/user_guide)：逐步介绍所有功能。

如果发现错误或希望增加某项功能，可以[在 GitHub 上提交 issue](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose)。
