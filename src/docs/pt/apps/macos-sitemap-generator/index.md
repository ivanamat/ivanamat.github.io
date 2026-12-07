---
title: Sitemap Generator
description: Aplicativo nativo para macOS que rastreia seu site e gera o sitemap.xml, respeitando robots.txt, noindex, URLs canônicas e nofollow.
---

<div class="app-header">
<AppIcon slug="macos-sitemap-generator" :size="96" />
<div>

# Sitemap Generator

<span class="app-vendor">AMAT</span>

</div>
</div>

Aplicativo nativo para macOS que rastreia seu site a partir da página inicial, como faria um buscador, e
gera um **`sitemap.xml`** pronto para enviar ao seu servidor e ao Google Search Console ou ao Bing
Webmaster Tools.

[Baixar e instalar](./install) · [Guia de uso](./user_guide)

<img class="screenshot" src="/assets/apps/macos-sitemap-generator/screenshots/es/main-window.png" alt="Janela principal do Sitemap Generator com o resultado de um rastreamento: 13 páginas no sitemap (interface em espanhol)" width="903" />

## Funções

- **Rastreamento rápido e configurável.** Máximo de páginas, profundidade, requisições simultâneas,
  pausa entre requisições e tempo limite. Você pode interrompê-lo a qualquer momento.
- **Respeita as regras do site.** robots.txt (incluindo `Crawl-delay`), `noindex`, URL canônica e
  `nofollow`, cada um podendo ser desativado. Pode começar pelos sitemaps que o site já tem.
- **Sitemap completo.** Imagens, idiomas alternativos (`hreflang`), `lastmod`, `changefreq` e
  `priority`, opcionais. Com mais de 50.000 URLs, divide-as em vários arquivos com um índice.
- **Você decide.** Cada URL aparece com seu estado e o motivo, se foi excluída, e você pode incluí-la
  ou excluí-la à mão. Os ajustes de conteúdo do sitemap são aplicados na hora.
- **Exclusões** por padrão (`*`) ou expressão regular.
- **Exportar.** Salve o sitemap, copie o XML ou exporte um relatório do rastreamento em CSV.
- **Privado.** Funciona no App Sandbox: só se conecta ao site que você indicar e só grava os arquivos
  que você escolher ao salvar.

::: info Idioma do aplicativo
Por enquanto, o aplicativo está disponível apenas em **espanhol**.
:::

## Requisitos

- macOS 15 Sequoia ou posterior.
- Um Mac com Apple Silicon ou Intel.

Veja [como instalá-lo](./install), incluindo o que fazer se o macOS bloquear a primeira abertura.
