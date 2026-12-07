---
title: File Transfer
description: Cliente nativo para macOS de FTP, SFTP, WebDAV, WebDAVS e S3, com terminal SSH, celulares Android e integração com o Finder.
---

<div class="app-header">
<AppIcon slug="macos-file-transfer-client" :size="96" />
<div>

# File Transfer

<span class="app-vendor">AMAT</span>

</div>
</div>

Cliente nativo para macOS que trabalha com servidores **FTP**, **SFTP**, **WebDAV**, **WebDAVS** e
**S3**, e com **celulares Android** conectados por USB, com um **terminal SSH** completo. Salve todas
as suas conexões com um nome, abra-as com um clique e, se quiser, mostre-as no Finder como se fossem
um disco.

[Baixar e instalar](./install) · [Guia de uso](./user_guide)

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="Janela principal do File Transfer com duas conexões salvas na barra lateral (interface em espanhol)" width="903" />

## Funções

- **Conexões salvas.** Quantas você precisar, cada uma com seu nome. As senhas e as frases das chaves
  ficam no Porta-chaves do macOS.
- **Navegador de arquivos.** Barra de caminho, voltar e avançar; criar pastas, renomear, apagar,
  enviar, baixar e abrir arquivos; arrastar e soltar de e para o Finder; copiar e colar dentro de uma
  conexão e entre conexões. Nada é substituído sem aviso.
- **Terminal SSH completo.** Qualquer comando ou programa interativo que as permissões do usuário
  remoto permitam, com senha ou chave ed25519/RSA.
- **Segurança dos servidores.** A chave de cada servidor SFTP ou SSH é registrada na primeira vez, e
  o aplicativo avisa se ela mudar.
- **Transferências em paralelo**, configuráveis por protocolo, com progresso, velocidade, tempo
  decorrido e tempo restante, e um painel com as listas de pendentes e transferidos.
- **S3 e compatíveis.** Amazon S3, MinIO e outros serviços compatíveis, com seus buckets como pastas.
- **Celulares Android.** Explore e copie arquivos da memória interna e do cartão SD de um celular
  conectado por USB.
- **Integração com o Finder.** Suas conexões aparecem na seção “Locais” do Finder, com uma pasta por
  conexão. Ela é ativada e desativada com um botão.

::: info Idioma do aplicativo
Desde a versão 0.2.0, o aplicativo está em **espanhol**, **inglês**, **francês**, **alemão**, **português do
Brasil** e **chinês simplificado**. Ele usa o idioma do macOS, e você pode mudá-lo nos Ajustes.
:::

## Requisitos

- macOS 15 Sequoia ou posterior.
- Um Mac com Apple Silicon ou Intel.

Veja [como instalá-lo](./install), incluindo o que fazer se o macOS bloquear a primeira abertura.
