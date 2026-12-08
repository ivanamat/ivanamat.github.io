---
title: "Guia de uso do Sitemap Generator"
description: "Guia de uso do Sitemap Generator: Rastreia seu site e gera o sitemap.xml respeitando robots.txt, noindex, URLs canônicas e nofollow."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la app; los cambios se hacen en su repo.
---

# Guia de uso do Sitemap Generator

O Sitemap Generator percorre o seu site a partir de uma URL, como faria um buscador, e gera o
`sitemap.xml` que você pode enviar ao seu servidor e ao Google Search Console ou ao Bing Webmaster
Tools.

## Índice

1. [Requisitos e instalação](#_1-requisitos-e-instalacao)
2. [Idioma](#_2-idioma)
3. [A janela principal](#_3-a-janela-principal)
4. [Rastrear um site](#_4-rastrear-um-site)
5. [Ajustes do rastreamento](#_5-ajustes-do-rastreamento)
6. [Conteúdo do sitemap](#_6-conteudo-do-sitemap)
7. [Revisar os resultados](#_7-revisar-os-resultados)
8. [Exportar](#_8-exportar)
9. [Menus e atalhos de teclado](#_9-menus-e-atalhos-de-teclado)
10. [Casos de uso](#_10-casos-de-uso)
11. [Privacidade e dados](#_11-privacidade-e-dados)
12. [Problemas frequentes](#_12-problemas-frequentes)

---

## 1. Requisitos e instalação

- macOS 15 Sequoia ou posterior, em um Mac com Apple Silicon ou Intel.
- Baixe a versão mais recente e instale-a seguindo a
  [página de instalação](https://ivanamat.github.io/pt/apps/macos-sitemap-generator/install), que
  também explica como abri-la pela primeira vez se o macOS a bloquear.

O arquivo do app se chama `AMATSitemapGenerator.app`, sem espaços, para que os caminhos no Terminal
não precisem de aspas. O Finder, o Dock, o Launchpad, o Spotlight e a barra de menus o mostram como
**Sitemap Generator**.

## 2. Idioma

O app está disponível em espanhol, inglês, chinês simplificado, francês, português do Brasil e
alemão.

- **Primeira abertura:** se o macOS usa um desses idiomas, o app o usa sem perguntar e o acompanha se
  você mudar o idioma do macOS. Se o macOS usa outro idioma, o app pede que você escolha um, com o
  espanhol já selecionado.
- **Mudar depois:** em **Ajustes** (⌘,) → **Idioma**. O app oferece reiniciar para aplicá-lo; se
  preferir fazer isso depois, o novo idioma será usado na próxima vez que você o abrir.

Os arquivos exportados não mudam com o idioma: o XML, o CSV, o JSON e os demais têm sempre o mesmo
conteúdo, para que qualquer ferramenta possa lê-los. Só muda o nome sugerido pelo app ao salvar.

## 3. A janela principal

| Área | O que contém |
|---|---|
| **Barra lateral** | Os ajustes de cada rastreamento: Limites, Escopo, Conteúdo do sitemap e Excluir URLs. Mostre ou oculte em Visualizar → «Mostrar/Ocultar barra lateral». |
| **Barra de URL** | O campo da URL do site e o botão **Rastrear** (ou **Parar** durante o rastreamento). |
| **Métricas** | Rastreadas, Na fila, No sitemap, Excluídas, Erros e Imagens, em tempo real. |
| **Abas** | **Páginas** (tabela de URLs), **sitemap.xml** (o XML gerado) e **Registro** (o que está acontecendo). |
| **Barra de status** | Solicitações ativas e na fila, ou «Pronto · N URLs no sitemap», e o tempo decorrido. |
| **Barra de ferramentas** | **Copiar XML**, **Exportar…** e a engrenagem de **Ajustes**. |

O app usa as cores do sistema: segue o modo claro ou escuro e a sua cor de destaque. Só as métricas,
os selos de status e os níveis do registro têm cores próprias (verde, laranja, vermelho…) para que
você os distinga de relance.

### Abas

**Arquivo → Nova aba** (⌘T) abre outra aba na mesma janela, com as abas padrão do macOS: você pode
reordená-las, mover uma para uma janela própria ou fechá-la com ⌘W.
- Cada aba é um rastreamento independente, com a sua URL, os seus resultados, filtros, barra lateral e
  exportação. Você pode rastrear vários sites ao mesmo tempo.
- Cada aba tem como título o domínio que rastreia.
- **Copiar XML**, **Exportar…** (⌘S), ⌘R e ⌘. atuam sobre a aba ativa.
- Fechar uma aba durante o rastreamento o interrompe; as outras abas continuam.

## 4. Rastrear um site

1. Digite a URL do site na barra de URL. Você pode omitir `https://`: `seusite.com` vira
   `https://seusite.com/`.
2. Clique em **Rastrear**, ou pressione ⌘R ou Return.
3. As páginas aparecem na tabela conforme são descobertas. Você pode parar o rastreamento a qualquer
   momento com **Parar** ou ⌘.; o sitemap é gerado com o que foi rastreado até então.

O que o app faz em cada rastreamento:
- Lê `/robots.txt` (se «Respeitar robots.txt» ou «Usar sitemaps existentes como ponto de partida»
  estiver ativado).
- Começa pela URL inicial (profundidade 0) e, se ativado, pelas URLs dos sitemaps que o site já tem
  (profundidade 1).
- Segue os links de cada página que ficam no mesmo site, sem passar da profundidade máxima.
- **Normaliza** cada URL antes de rastreá-la, para não buscar a mesma página duas vezes: domínio em
  minúsculas, sem `#fragmento`, sem a porta padrão e, se você pedir, sem parâmetros de rastreamento
  (`utm_*`, `gclid`, `fbclid`…).
- **Não rastreia** imagens, folhas de estilo, scripts, fontes, vídeos, arquivos compactados nem
  documentos de escritório: não são páginas para um sitemap.

Cada URL termina em um destes status:

| Status | Significado | No sitemap? |
|---|---|---|
| **OK 200** | Página HTML ou PDF válida. | Sim |
| **Redirecionamento 301/302…** | Redireciona para outra URL; o app rastreia o destino. | Não |
| **Excluída** | `noindex`, canônica diferente ou conteúdo que não é HTML. A nota diz o motivo. | Não |
| **Bloqueada** | Proibida pelo robots.txt; nunca é solicitada. | Não |
| **Erro 404/500…** | Erro do cliente, do servidor ou da rede. | Não |

## 5. Ajustes do rastreamento

Os ajustes ficam em dois lugares:
- na **barra lateral**, o que muda de um site para outro;
- na janela de **Ajustes** (⌘, ou a engrenagem da barra de ferramentas), o que é técnico e se
  configura uma vez.

Todos são salvos e recuperados ao abrir o app. Com várias [abas](#abas):
- Cada aba tem a sua própria barra lateral. Uma aba nova começa com os últimos valores que você mudou.
- A barra lateral fica bloqueada enquanto a sua aba rastreia, exceto o conteúdo do sitemap.
- A janela de Ajustes é comum a todas as abas e pode ser alterada a qualquer momento: cada
  rastreamento pega os valores ao começar, então uma alteração vale a partir do próximo.

### Barra lateral: Limites

| Ajuste | Padrão | Intervalo | Para quê |
|---|---|---|---|
| Máx. de páginas | 2.000 | 1–500.000 | Número máximo de URLs solicitadas. Se for atingido, o registro avisa quantas ficaram na fila. |
| Profundidade máx. | 10 | 0–100 | Cliques a partir da página inicial. 0 = só a URL inicial. |

### Barra lateral: Escopo

| Ajuste | Padrão | O que faz |
|---|---|---|
| Incluir subdomínios | Não | Rastreia também `blog.seusite.com`, `loja.seusite.com`… |
| Limitar ao caminho inicial | Não | Com `https://seusite.com/blog/`, só rastreia o que está em `/blog/`. |
| Incluir PDFs | Sim | Adiciona ao sitemap os PDFs com link (verificados com uma solicitação HEAD). |

### Barra lateral: Excluir URLs

Um padrão por linha, sem diferenciar maiúsculas:
- Com `*` como curinga: `*/tag/*`, `*?page=*`, `*/wp-admin/*`.
- Com `regex:` no início, uma expressão regular: `regex:/\d{4}/\d{2}/$`.
- As linhas que começam com `#` são comentários.

As URLs excluídas assim não são rastreadas nem aparecem nos resultados.

### Janela de Ajustes

No topo fica o **Idioma** (veja [Idioma](#_2-idioma)) e, abaixo de uma linha separadora, estas seções.
O botão **Restaurar padrões** as devolve aos valores padrão, sem mexer no idioma nem na barra lateral.

**Desempenho**

| Ajuste | Padrão | Intervalo | Para quê |
|---|---|---|---|
| Solicitações simultâneas | 6 | 1–32 | Mais é mais rápido, mas sobrecarrega mais o servidor. |
| Pausa entre solicitações | 0 s | 0–5 s | Espera de cada tarefa entre uma solicitação e a seguinte. |
| Tempo limite | 20 s | 5–120 s | Quanto se espera pela resposta de uma página. |

**Regras de rastreamento**

| Ajuste | Padrão | O que faz |
|---|---|---|
| Respeitar robots.txt | Sim | Não solicita as URLs proibidas (aparecem como «Bloqueada») e aplica `Crawl-delay` (no máximo 30 s) se for maior que a sua pausa. |
| Usar sitemaps existentes como ponto de partida | Sim | Lê os sitemaps do robots.txt (ou `/sitemap.xml`) para descobrir páginas sem links. Cada URL é verificada mesmo assim. |
| Respeitar noindex | Sim | Exclui as páginas com `noindex` (meta robots ou cabeçalho `X-Robots-Tag`). |
| Respeitar URL canônica | Sim | Exclui as páginas cuja canônica aponta para outra URL e rastreia a canônica. |
| Respeitar nofollow | Sim | Não segue links `rel="nofollow"` nem os de páginas marcadas como `nofollow`. |
| Remover parâmetros de rastreamento | Sim | Remove `utm_*`, `gclid`, `fbclid`, `msclkid` e similares. |
| Ignorar todos os parâmetros de consulta | Não | Trata `/p?page=2` como `/p`. Útil em sites com filtros infinitos. |

**Identificação**

O **User-Agent** com que o rastreador se apresenta. Por padrão termina em `SitemapGenerator/1.0`. O
robots.txt pode dar regras específicas ao agente `SitemapGenerator`.

## 6. Conteúdo do sitemap

Estes ajustes ficam na barra lateral e podem ser alterados a qualquer momento, inclusive ao terminar:
o XML é gerado de novo na hora, sem rastrear outra vez.

| Ajuste | Padrão | Resultado no XML |
|---|---|---|
| Imagens | Sim | Um `<image:image>` por imagem da página (até 1.000). |
| Idiomas alternativos | Sim | Um `<xhtml:link rel="alternate" hreflang="…">` por idioma. |
| Data de modificação | Sim | `<lastmod>` se o servidor ou a página informarem a data. |
| Frequência de alteração | Sim, semanal | `<changefreq>` com a frequência escolhida. |
| Prioridade | Sim | `<priority>`: automática (1,0 a página inicial e 0,2 a menos por nível, até 0,1) ou fixa em 0,5. |

As URLs são ordenadas por profundidade e depois em ordem alfabética. Com **mais de 50.000 URLs** (o
limite do protocolo), o sitemap é dividido em `sitemap-1.xml`, `sitemap-2.xml`… e `sitemap.xml` passa a
ser um índice que aponta para eles na raiz do seu site.

## 7. Revisar os resultados

### Aba Páginas

Colunas: caixa de inclusão, Status, URL, Profundidade, Prioridade, Título, Imagens, Tempo e Notas (o
motivo de uma exclusão ou de um erro).

- **Filtro:** Todas, No sitemap, Excluídas ou Erros.
- **Busca:** por URL ou título.
- **Incluir ou excluir manualmente:** marque ou desmarque a caixa de uma linha. Para várias,
  selecione-as e use o menu de contexto → «Incluir no sitemap» ou «Excluir do sitemap».
- **Menu de contexto:** «Abrir no navegador» (até 10 URLs) e «Copiar URL». Um clique duplo abre a
  URL.

### Aba sitemap.xml

O XML gerado, somente leitura e selecionável, com o seu tamanho. Se estiver dividido, um seletor
mostra cada arquivo com o seu número de URLs.

### Aba Registro

As mensagens do rastreamento: robots.txt, sitemaps lidos, erros de cada URL, limites atingidos e
arquivos salvos. Guarda as últimas 5.000 entradas.

## 8. Exportar

**Copiar XML** (barra de ferramentas) copia o `sitemap.xml` para a área de transferência.

**Exportar…** (barra de ferramentas ou ⌘S) abre uma janela com duas escolhas.

**URLs:** o que exportar. Cada opção mostra quantas há; as vazias aparecem desativadas.

| Opção | O que contém |
|---|---|
| Todas | Todas as URLs rastreadas, com qualquer status. |
| Na fila | As URLs descobertas que não chegaram a ser rastreadas, pelo limite de páginas ou porque você parou o rastreamento. |
| No sitemap | As URLs que vão no sitemap. |
| Excluídas | As excluídas, as bloqueadas e os redirecionamentos. |
| Erros | As URLs com erro. |
| Imagens | As imagens das páginas do sitemap, sem repetir, com a página onde aparecem. |

**Formato:** um destes, ou **Todos em um arquivo ZIP**:

| Formato | Para quê | Conteúdo |
|---|---|---|
| `sitemap.xml` | Buscadores (Google, Bing…) | O sitemap. Só com «No sitemap»: um sitemap com erros ou URLs excluídas não serve aos buscadores. |
| `urls.txt` | Passar a lista para outra ferramenta | Uma URL por linha. O Google e o Bing também o aceitam como sitemap. |
| `sitemap.html` | Publicar um índice no seu site | Página autônoma, sem recursos externos, com o domínio como título e os links agrupados por seção (a primeira pasta do caminho). Cada link mostra o título da página. |
| `sitemap.csv` | Numbers ou Excel | Uma linha por URL: `url, estado, codigo_http, profundidad, en_sitemap, prioridad, titulo, imagenes, hreflang, enlaces, tiempo_ms, lastmod, canonica, notas`. Com «Na fila», só `url, profundidad`; com «Imagens», `imagen, pagina, pie`. |
| `sitemap.json` | Desenvolvedores e scripts | Os mesmos dados do CSV, com `sitio`, `generado`, `seleccion`, `total` e a lista `urls`. |

Os nomes das colunas e das chaves são sempre os mesmos, em qualquer idioma do app.

Ao clicar em **Exportar…**:
- Se o resultado for um arquivo, o app pergunta onde salvá-lo.
- Se forem vários (um sitemap com mais de 50.000 URLs, ou o seu `urls.txt`, que é dividido do mesmo
  jeito), pede uma pasta e avisa antes de substituir arquivos existentes.
- Com **Todos em um arquivo ZIP**, salva `sitemap-<domínio>-<data>.zip` com todos os formatos
  disponíveis para essa seleção.

Depois, o Finder mostra o resultado e o registro o anota. Com qualquer seleção que não seja «No
sitemap», os nomes sugeridos incluem a seleção (por exemplo, `erros.csv`); você pode mudá-los ao
salvar. A janela lembra a última seleção e o último formato. Exportar fica desativado durante o
rastreamento.

## 9. Menus e atalhos de teclado

| Atalho | Ação |
|---|---|
| ⌘R ou Return (no campo de URL) | Rastrear |
| ⌘. | Parar o rastreamento |
| ⌘S | Exportar… |
| ⌘, | Ajustes |
| ⌘T | Nova aba |
| ⌘W | Fechar a aba |
| Visualizar → Mostrar/Ocultar barra lateral | Mostrar ou ocultar a barra lateral |
| Ajuda → Manual do usuário (⌘?) | Este guia, dentro do app e no seu idioma |
| Ajuda → Sobre o Sitemap Generator | Janela com o logotipo AMAT e a versão |

## 10. Casos de uso

- **Primeiro sitemap de um site novo:** digite a URL, pressione ⌘R e, ao terminar, ⌘S e exporte o
  `sitemap.xml` com «No sitemap». Envie-o para a raiz do servidor e adicione
  `Sitemap: https://seusite.com/sitemap.xml` ao seu robots.txt.
- **Auditar um site:** filtre por **Erros** para achar links quebrados (404) e por **Excluídas** para
  revisar canônicas e `noindex`. Exporte `sitemap.csv` com «Erros» para compartilhar a lista de links
  quebrados.
- **Página de mapa do site para visitantes:** exporte `sitemap.html` com «No sitemap» e publique-a no
  seu site.
- **Entregar tudo a um cliente:** exporte **Todos em um arquivo ZIP**.
- **Loja com filtros infinitos:** ative «Ignorar todos os parâmetros de consulta» nos Ajustes ou
  exclua `*?*` para não rastrear milhares de combinações de filtros.
- **Só o blog:** use `https://seusite.com/blog/` como URL inicial e ative «Limitar ao caminho
  inicial».
- **Servidor sensível:** nos Ajustes, reduza as solicitações simultâneas para 1–2 e aumente a pausa
  entre solicitações.
- **Vários sites ao mesmo tempo:** abra uma aba por site com ⌘T. Cada rastreamento usa as suas
  próprias solicitações simultâneas; dois rastreamentos do mesmo servidor dobram a carga.

## 11. Privacidade e dados

- O app funciona no **App Sandbox**: só pode se conectar à internet e gravar nos arquivos que você
  escolhe ao salvar.
- Guarda os seus ajustes e o idioma nas preferências, para recuperá-los ao abrir. Não guarda
  histórico nem resultados: ao fechá-lo, os resultados do rastreamento são descartados.
- O rastreador só visita o site que você indicar (e os seus subdomínios, se você ativá-los).

## 12. Problemas frequentes

| Problema | Causa e solução |
|---|---|
| «Digite uma URL válida…» | O domínio deve ter um ponto (`seusite.com`) ou ser `localhost`. |
| Só aparece a página inicial | A profundidade máxima é 0, o robots.txt bloqueia o resto ou a página inicial não tem links HTML (por exemplo, um site desenhado só com JavaScript). Veja o registro. |
| Muitas páginas «Bloqueada» | O robots.txt as proíbe. Se o site é seu e você as quer, desative «Respeitar robots.txt» nos Ajustes ou corrija o arquivo. |
| Muitas «Excluída» com «A canônica aponta para…» | São variantes de outra URL; a canônica é incluída. É o correto para um sitemap. |
| O rastreamento está lento | Há um `Crawl-delay` no robots.txt (o registro informa) ou o servidor responde devagar. Aumente as solicitações simultâneas nos Ajustes se o servidor aguentar. |
| «O limite de N páginas foi atingido» | Aumente «Máx. de páginas» e rastreie de novo. |
| Erros de tempo limite | Nos Ajustes, aumente o «Tempo limite» ou reduza as solicitações simultâneas. |
| `sitemap.xml` aparece desativado ao exportar | Ele só é exportado com «No sitemap». Escolha essa opção em URLs. |
| Não encontro um ajuste na barra lateral | Desempenho, regras de rastreamento e User-Agent estão nos Ajustes (⌘,). |
| Mudei um ajuste e o rastreamento não o usa | As alterações da janela de Ajustes valem a partir do próximo rastreamento, não para o que está em andamento. |
| O macOS não deixa abrir o app | É uma versão sem assinatura da Apple: vá em **Ajustes do Sistema → Privacidade e Segurança** e clique em **Abrir Mesmo Assim**, ou siga a [página de instalação](https://ivanamat.github.io/pt/apps/macos-sitemap-generator/install). |
| Os sitemaps `.gz` do site não são lidos | Sitemaps compactados não são aceitos como ponto de partida; as páginas são descobertas mesmo assim seguindo os links. |
