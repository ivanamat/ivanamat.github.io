---
title: Instalar o File Transfer
description: Requisitos, download da versão mais recente e instalação do File Transfer para macOS.
---

# Instalar o File Transfer

<DownloadButton app="macos-file-transfer-client" />

## Requisitos

- **macOS 15 Sequoia** ou posterior.
- Um Mac com **Apple Silicon** ou **Intel**.
- Cerca de 50 MB de espaço livre.

::: info Idioma do aplicativo
Desde a versão 0.2.0, o aplicativo está em **espanhol**, **inglês**, **francês**, **alemão**, **português do
Brasil** e **chinês simplificado**. Ele usa o idioma do macOS, e você pode mudá-lo nos Ajustes.
:::

## Versão mais recente

<!-- download:start -->
<!-- Bloco gerado automaticamente a cada versão; não o edite à mão. -->

- **Versão:** 0.2.1 (publicada em 2026-12-08)
- **Download:** [AMAT-File-Transfer-0.2.1.dmg](https://github.com/ivanamat/ivanamat.github.io/releases/download/macos-file-transfer-client-v0.2.1/AMAT-File-Transfer-0.2.1.dmg)
- **SHA-256:** `6c52aab751e3f038076486b63a86c7215989398f6e12beea4ddbc4037971a9ab`
- [Todas as versões](https://github.com/ivanamat/ivanamat.github.io/releases?q=macos-file-transfer-client-v&expanded=true)

<!-- download:end -->

## Instalação

1. Baixe o arquivo `.dmg` da versão mais recente.
2. Abra-o e arraste o aplicativo para a pasta **Aplicativos**.
3. Ejete o disco `.dmg` e abra o aplicativo em **Aplicativos** ou no **Launchpad**. Se o macOS bloquear,
   siga a próxima seção.

::: info Nome do aplicativo e nome do arquivo
O aplicativo se chama **File Transfer**, e é assim que você o verá no Finder, no Dock, no Launchpad, no
Spotlight e na barra de menus. O arquivo se chama `AMATFileTransfer.app`, sem espaços, para que os
caminhos no Terminal não precisem de aspas; você só o verá no Terminal, em “Obter Informações” ou se o
Finder mostrar todas as extensões. Não o renomeie.
:::

## Se o macOS bloquear a primeira abertura {#gatekeeper}

Enquanto o aplicativo não tiver um certificado **Apple Developer ID**, as versões são **assinadas ad hoc** e
**não notarizadas**. O macOS (Gatekeeper) só abre diretamente os aplicativos baixados da internet que a
Apple verificou. O aviso não significa que o aplicativo seja perigoso, e sim que **a Apple não o
verificou**.

Na primeira vez você verá um aviso como *“Não é possível abrir “File Transfer” porque a Apple não
pode verificar se ele contém software malicioso”*. Você pode abri-lo de duas formas. Só é preciso
fazer isso uma vez.

### Opção A: pelos Ajustes do Sistema (recomendado)

1. Tente abrir o aplicativo e clique em **OK** (ou **Concluído**) no aviso.
2. Abra **Ajustes do Sistema → Privacidade e Segurança**.
3. Role até a seção **Segurança**. Você verá *““File Transfer” foi bloqueado…”*. Clique em **Abrir
   Mesmo Assim**.
4. Confirme com sua senha ou Touch ID e clique em **Abrir** no último aviso.

::: tip
No macOS 15 ou posterior, o antigo truque de Control-clique → “Abrir” não funciona mais: use os
Ajustes do Sistema ou a opção B.
:::

### Opção B: pelo Terminal

Remova o atributo de quarentena que o macOS adiciona aos arquivos baixados e abra o aplicativo normalmente:

```sh
xattr -cr /Applications/AMATFileTransfer.app
```

`xattr -cr` remove apenas os atributos estendidos desse aplicativo (incluindo `com.apple.quarantine`). Não
desativa o Gatekeeper para mais nada. Faça isso só com aplicativos de uma fonte confiável.

::: warning Integração com o Finder
A integração com o Finder exige que o aplicativo seja assinado com um certificado da Apple, por isso **não
está disponível** nas versões assinadas ad hoc. O resto do aplicativo funciona normalmente.
:::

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

Baixe a nova versão e substitua o aplicativo em **Aplicativos**. Suas conexões, senhas e preferências são
mantidas.

## Desinstalar

1. Se você usa, desative **Mostrar no Finder** no aplicativo.
2. Apague `AMATFileTransfer.app` da pasta **Aplicativos**.
3. Para apagar também os seus dados, remova:
   - `~/Library/Application Support/AmatFileTransfer/`
   - `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist`
   - `~/Library/Caches/AmatFileTransfer/`
   - Se quiser, os itens “File Transfer” no **Acesso às Chaves** e, se você instalou a versão 0.1.0,
     os chamados “AMAT File Transfer”.

Mais detalhes no [guia de uso](./user_guide).
