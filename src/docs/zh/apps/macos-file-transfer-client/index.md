---
title: File Transfer
description: 原生 macOS 客户端，支持 FTP、SFTP、WebDAV、WebDAVS 和 S3，提供 SSH 终端、Android 手机支持和“访达”集成。一键打开已保存的连接。
---

<div class="app-header">
<AppIcon slug="macos-file-transfer-client" :size="96" />
<div>

# File Transfer

<span class="app-vendor">AMAT</span>

</div>
</div>

原生 macOS 客户端，可连接 **FTP**、**SFTP**、**WebDAV**、**WebDAVS** 和 **S3** 服务器，也可连接通过 USB
接入的 **Android 手机**，并提供完整的 **SSH 终端**。为每个连接命名并保存，一键打开；如有需要，还可以让它们像磁盘一样
显示在“访达”中。

[下载并安装](./install) · [使用指南](./user_guide)

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="File Transfer 主窗口，边栏中有两个已保存的连接（西班牙语界面）" width="903" />

## 功能

- **已保存的连接。** 数量不限，每个连接都有自己的名称。密码和密钥口令保存在 macOS 钥匙串中。
- **文件浏览器。** 路径栏、后退和前进；新建文件夹、重命名、删除、上传、下载和打开文件；与“访达”之间拖放；
  在同一连接内或不同连接之间拷贝和粘贴。绝不会在未提示的情况下覆盖任何内容。
- **完整的 SSH 终端。** 可运行远程用户权限允许的任何命令或交互式程序，支持密码或 ed25519/RSA 密钥。
- **服务器安全。** 首次连接时记录每台 SFTP 或 SSH 服务器的密钥，密钥变化时 App 会提醒你。
- **并行传输**，可按协议设置，显示进度、速度、已用时间和剩余时间，并有一个面板列出待传输和已传输的文件。
- **S3 及兼容服务。** Amazon S3、MinIO 和其他兼容服务，存储桶显示为文件夹。
- **Android 手机。** 浏览并拷贝通过 USB 连接的手机内部存储和 SD 卡中的文件。
- **“访达”集成。** 你的连接会出现在“访达”的“位置”部分，每个连接一个文件夹。用一个开关即可启用或停用。

::: info App 语言
从 0.2.0 版开始，App 提供**西班牙语**、**英语**、**法语**、**德语**、**巴西葡萄牙语**和**简体中文**。它会跟随
macOS 的语言，你也可以在“设置”中更改。
:::

## 系统要求

- macOS 15 Sequoia 或更高版本。
- 搭载 Apple 芯片或 Intel 处理器的 Mac。

查看[如何安装](./install)，包括 macOS 阻止首次打开时该怎么办。
