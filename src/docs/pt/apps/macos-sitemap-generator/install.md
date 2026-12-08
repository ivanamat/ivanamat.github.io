---
title: Instalar o Sitemap Generator
description: Requisitos, download da versão mais recente e instalação do Sitemap Generator para macOS.
---

# Instalar o Sitemap Generator

<DownloadButton app="macos-sitemap-generator" />

## Requisitos

- **macOS 15 Sequoia** ou posterior.
- Um Mac com **Apple Silicon** ou **Intel**.
- Cerca de 20 MB de espaço livre.

::: info Idioma do aplicativo
Por enquanto, o aplicativo está disponível apenas em **espanhol**.
:::

## Versão mais recente

<!-- download:start -->
<!-- Bloco gerado automaticamente a cada versão; não o edite à mão. -->

- **Versão:** 0.2.0 (publicada em 2026-12-08)
- **Download:** [AMAT-Sitemap-Generator-0.2.0.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-sitemap-generator-v0.2.0/AMAT-Sitemap-Generator-0.2.0.dmg)
- **SHA-256:** `0557f007b2d26baf464c02757e9d546047fa25dd923d2ee998c59cfa10f590f9`
- [Todas as versões](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-sitemap-generator-v&expanded=true)

<!-- download:end -->

## Instalação

1. Baixe o arquivo `.dmg` da versão mais recente.
2. Abra-o e arraste o aplicativo para a pasta **Aplicativos**.
3. Ejete o disco `.dmg` e abra o aplicativo em **Aplicativos** ou no **Launchpad**. Se o macOS bloquear,
   siga a próxima seção.

::: info Nome do aplicativo e nome do arquivo
O aplicativo se chama **Sitemap Generator**, e é assim que você o verá no Finder, no Dock, no Launchpad, no
Spotlight e na barra de menus. O arquivo se chama `AMATSitemapGenerator.app`, sem espaços, para que os
caminhos no Terminal não precisem de aspas; você só o verá no Terminal, em “Obter Informações” ou se o
Finder mostrar todas as extensões. Não o renomeie.
:::

## Se o macOS bloquear a primeira abertura {#gatekeeper}

Enquanto o aplicativo não tiver um certificado **Apple Developer ID**, as versões são **assinadas ad hoc** e
**não notarizadas**. O macOS (Gatekeeper) só abre diretamente os aplicativos baixados da internet que a
Apple verificou. O aviso não significa que o aplicativo seja perigoso, e sim que **a Apple não o
verificou**.

Na primeira vez você verá um aviso como *“Não é possível abrir “Sitemap Generator” porque a Apple não
pode verificar se ele contém software malicioso”*. Você pode abri-lo de duas formas. Só é preciso
fazer isso uma vez.

### Opção A: pelos Ajustes do Sistema (recomendado)

1. Tente abrir o aplicativo e clique em **OK** (ou **Concluído**) no aviso.
2. Abra **Ajustes do Sistema → Privacidade e Segurança**.
3. Role até a seção **Segurança**. Você verá *““Sitemap Generator” foi bloqueado…”*. Clique em **Abrir
   Mesmo Assim**.
4. Confirme com sua senha ou Touch ID e clique em **Abrir** no último aviso.

::: tip
No macOS 15 ou posterior, o antigo truque de Control-clique → “Abrir” não funciona mais: use os
Ajustes do Sistema ou a opção B.
:::

### Opção B: pelo Terminal

Remova o atributo de quarentena que o macOS adiciona aos arquivos baixados e abra o aplicativo normalmente:

```sh
xattr -cr /Applications/AMATSitemapGenerator.app
```

`xattr -cr` remove apenas os atributos estendidos desse aplicativo (incluindo `com.apple.quarantine`). Não
desativa o Gatekeeper para mais nada. Faça isso só com aplicativos de uma fonte confiável.

## Verificar o download

Cada versão é publicada com seu checksum SHA-256, mostrado acima e no arquivo `SHA256SUMS.txt` da
versão. Para confirmar que o `.dmg` não foi alterado:

1. Abra o **Terminal** e digite `shasum -a 256 ` (com um espaço no final).
2. Arraste o `.dmg` baixado para a janela do Terminal e pressione **Return**.
3. Compare o resultado com o checksum SHA-256 acima: devem ser idênticos.

```sh
shasum -a 256 ~/Downloads/nome-do-arquivo.dmg
```

## Atualizar

Baixe a nova versão e substitua o aplicativo em **Aplicativos**. O aplicativo não guarda dados entre as sessões,
então não há nada para migrar.

## Desinstalar

1. Encerre o aplicativo e apague `AMATSitemapGenerator.app` da pasta **Aplicativos**.
2. Se quiser, apague o contêiner do sandbox. O aplicativo não guarda nada nele e ele ocupa muito pouco
   espaço:
   1. No Finder, pressione **⇧⌘G**, digite `~/Library/Containers/` e pressione **Return**.
   2. Arraste a pasta `es.ivanamat.AmatSitemapGenerator` para o **Lixo** e confirme com sua senha ou
      Touch ID.

::: info O Terminal não consegue apagar o contêiner
O macOS protege os contêineres dos aplicativos, inclusive do `sudo`: o `rm` responde *Operation not
permitted*. Apague-o pelo Finder ou, se preferir o Terminal, dê a ele antes **Acesso Total ao Disco**
em **Ajustes do Sistema → Privacidade e Segurança**.
:::

Os sitemaps e relatórios que você salvou são seus e não são apagados.

Mais detalhes no [guia de uso](./user_guide).
