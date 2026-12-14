---
title: "Como criar o sitemap.xml do seu site: Sitemap Generator 0.2.1 para Mac"
description: "Gere grátis o sitemap.xml de qualquer site no seu Mac: rastreie o site, respeite robots.txt e noindex e exporte em XML, TXT, HTML, CSV ou JSON."
date: "2026-12-09"
image: /assets/posts/sitemap-generator-0-2-1/og.png
cover: /assets/posts/sitemap-generator-0-2-1/main-window.png
app: macos-sitemap-generator
---

# Como criar o sitemap.xml do seu site com o Sitemap Generator 0.2.1

<PostMeta />

Um **sitemap** (mapa do site) é o arquivo `sitemap.xml` que diz ao Google, ao Bing e aos outros
buscadores quais páginas o seu site tem e quais eles devem indexar. O **Sitemap Generator** é o meu
gerador de sitemap para macOS: você digita o endereço do seu site, o aplicativo o rastreia como um
buscador faria e, em poucos segundos, você tem um `sitemap.xml` pronto para enviar ao servidor e ao
Google Search Console. Ele é gratuito, nativo e funciona com qualquer site público, feito com
WordPress, Shopify, Wix, Nuvemshop, Joomla, um gerador de sites estáticos ou à mão.

A versão 0.2.1 chega em **seis idiomas**, com uma **janela de Ajustes**, **abas** para rastrear vários
sites ao mesmo tempo e **cinco formatos de exportação**: XML, TXT, HTML, CSV e JSON.

![Sitemap Generator depois de rastrear um site: 73 URLs no sitemap, a lista de páginas com o status HTTP e os ajustes do rastreamento na barra lateral](/assets/posts/sitemap-generator-0-2-1/main-window.png){.screenshot}

## O que é um sitemap.xml e por que o seu site precisa de um?

O sitemap é uma lista em XML com as URLs do seu site e, opcionalmente, a data da última modificação,
as imagens e as versões em outros idiomas de cada uma. Ele não substitui os links, mas ajuda os
buscadores a:

- **descobrir páginas novas** ou mal linkadas;
- **saber quando uma página mudou**, graças ao `lastmod`;
- **entender as versões em outros idiomas** de cada página, com `hreflang`;
- **encontrar as suas imagens** para o Google Imagens.

É especialmente útil em sites novos, em lojas virtuais com muitas páginas de produto, em sites
multilíngues e depois de uma migração ou de um redesign.

## Como gerar um sitemap em três passos

1. **Digite a URL** do seu site, por exemplo `https://seusite.com.br`, e clique em **Rastrear** (⌘R).
2. **Confira o resultado:** você vê quantas páginas foram rastreadas, quais vão para o sitemap, quais
   foram excluídas e por quê, e os erros (links quebrados, páginas que não respondem…).
3. **Exporte** (⌘S) o `sitemap.xml`, envie-o para a raiz do servidor e adicione esta linha ao seu
   `robots.txt`:

   ```text
   Sitemap: https://seusite.com.br/sitemap.xml
   ```

   Depois, envie-o no **Google Search Console** e no **Bing Webmaster Tools** para que seja lido o
   quanto antes.

## Um sitemap limpo: só as páginas que devem ser indexadas

Um sitemap cheio de páginas redirecionadas, duplicadas ou bloqueadas confunde os buscadores. Por
isso o Sitemap Generator age como um rastreador educado e deixa de fora o que não deve estar lá:

- **robots.txt:** não visita as URLs proibidas e respeita o `Crawl-delay`.
- **noindex:** exclui as páginas marcadas com `noindex`, na meta tag robots ou no cabeçalho
  `X-Robots-Tag`.
- **URL canônica:** se uma página aponta para outra como canônica, inclui só a canônica.
- **nofollow:** não segue os links marcados como `nofollow`.
- **Redirecionamentos e erros:** ficam registrados, mas não entram no sitemap.
- **Parâmetros de rastreamento:** remove `utm_*`, `gclid`, `fbclid` e similares para não duplicar
  URLs.
- **Sitemaps existentes:** usa-os como ponto de partida para encontrar páginas sem links.

Tudo isso vem ativado e pode ser desativado em Ajustes, se precisar. Você também pode excluir seções
inteiras com padrões como `*/tag/*` ou com expressões regulares.

## Imagens, idiomas e sites grandes

O sitemap segue o protocolo do sitemaps.org usado pelo Google e pelo Bing, com todas as extensões
habituais:

- **`lastmod`**, **`changefreq`** e **`priority`**, com prioridade automática conforme a
  profundidade de cada página.
- **Imagens** (`image:image`) de cada página.
- **Idiomas alternativos** (`xhtml:link` com `hreflang`) para sites multilíngues.
- **Sites com mais de 50.000 URLs:** divide o sitemap em vários arquivos e cria o índice de sitemaps.

Essas opções podem ser mudadas ao terminar o rastreamento, e o XML é gerado de novo na hora, sem
rastrear outra vez.

## Novidades da versão 0.2.1

### Exporte em cinco formatos, ou todos em um ZIP

![Folha Exportar do Sitemap Generator com a seleção de URLs e os formatos sitemap.xml, urls.txt, sitemap.html, sitemap.csv, sitemap.json e todos em um arquivo ZIP](/assets/posts/sitemap-generator-0-2-1/export.png){.screenshot}

- **`sitemap.xml`** para os buscadores.
- **`urls.txt`**, uma URL por linha, para outras ferramentas. O Google e o Bing também o aceitam como
  sitemap.
- **`sitemap.html`**, uma página de mapa do site para os seus visitantes, autônoma e agrupada por
  seção.
- **`sitemap.csv`**, um relatório completo para o Numbers ou o Excel: status HTTP, título, canônica,
  imagens, `hreflang`, tempo de resposta…
- **`sitemap.json`**, os mesmos dados para desenvolvedores e scripts.
- **Todos em um arquivo ZIP**, para entregar o trabalho completo a um cliente.

Você também escolhe **quais URLs exportar**: todas, as do sitemap, as excluídas, as com erro, as que
ficaram na fila ou a lista de imagens do site.

### Abas para rastrear vários sites ao mesmo tempo

**Arquivo › Nova aba** (⌘T) abre outra aba na mesma janela, como no Finder ou no Safari. Cada aba é
um rastreamento independente, com os seus resultados e a sua exportação, e leva o nome do domínio
que rastreia.

### Em seis idiomas

O aplicativo completo está em **espanhol, inglês, francês, alemão, português do Brasil e chinês
simplificado**. Ele abre no idioma do macOS se for um deles, o idioma pode ser trocado em Ajustes, e
o manual do usuário está dentro do aplicativo, em **Ajuda › Manual do usuário** (⌘?).

### E mais

- **Janela de Ajustes** (⌘, ou a engrenagem da barra de ferramentas) com o desempenho (requisições
  simultâneas, pausa, tempo limite), as regras de rastreamento e o User-Agent.
- **Barra lateral mais clara**, só com o que muda de um site para outro: limites, alcance, conteúdo
  do sitemap e exclusões.
- **Tudo é lembrado** ao abrir o aplicativo de novo: ajustes, idioma e última exportação.

## Mais que um gerador de sitemap

O mesmo rastreamento serve como uma **auditoria de SEO rápida** de qualquer site:

- **Encontrar links quebrados:** filtre por **Erros** para ver as páginas 404 e as que não
  respondem, e exporte-as para CSV.
- **Revisar canônicas e noindex:** o filtro **Excluídas** mostra cada página que ficou de fora e o
  motivo.
- **Preparar uma migração:** exporte a lista de URLs do site antigo para criar os
  redirecionamentos.
- **Rastrear só uma seção**, como o blog, limitando o rastreamento ao caminho dela.

## Perguntas frequentes

**É grátis?** Sim. O download é gratuito, sem conta, sem limites de uso e sem anúncios.

**Quantas páginas ele consegue rastrear?** Até 500.000 por rastreamento. Por padrão, para em 2.000;
você aumenta o limite na barra lateral.

**Funciona com WordPress, Shopify ou Wix?** Sim: ele lê as páginas como um buscador, então funciona
com qualquer site que mostre os links em HTML. Se um site desenha os links só com JavaScript, o
aplicativo não os vê.

**Preciso instalar algo no servidor?** Não. Tudo acontece no seu Mac: você só envia o `sitemap.xml`
gerado.

**E os meus dados?** O aplicativo funciona no App Sandbox do macOS, só visita o site que você indicar
e não guarda histórico: os resultados são descartados ao fechá-lo.

## Baixe agora

O Sitemap Generator precisa do macOS 15 Sequoia ou posterior, em um Mac com Apple Silicon ou Intel.

- [Instalar o Sitemap Generator](/pt/apps/macos-sitemap-generator/install): download, verificação do
  SHA-256 e como abri-lo pela primeira vez.
- [Guia de uso](/pt/apps/macos-sitemap-generator/user_guide), com todas as funções explicadas passo
  a passo.

Se encontrar um erro ou sentir falta de algo, você pode
[abrir uma issue no GitHub](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
