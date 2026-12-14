---
title: "File Transfer 0.2.0: S3, celulares Android e seis idiomas"
description: "A nova versão do File Transfer para macOS traz conexões S3, acesso a celulares Android por USB e o aplicativo inteiro em seis idiomas."
date: "2026-12-07"
image: /assets/posts/file-transfer-0-2-0/og.png
cover: /assets/posts/file-transfer-0-2-0/main-window.png
app: macos-file-transfer-client
---

# File Transfer 0.2.0: S3, celulares Android e seis idiomas

<PostMeta />

O **File Transfer** é o meu cliente de transferência de arquivos para macOS. Ele reúne em um único aplicativo
nativo FTP, SFTP, WebDAV e WebDAVS, um terminal SSH e a integração com o Finder. A versão 0.2.0 é a
maior até agora: traz **conexões S3**, abre **celulares Android por USB** e está disponível em **seis
idiomas**.

![Janela principal do File Transfer com várias conexões salvas na barra lateral e o conteúdo de um servidor](/assets/posts/file-transfer-0-2-0/main-window.png){.screenshot}

## Conexões S3: Amazon S3, MinIO e compatíveis

Agora você pode salvar conexões com armazenamento S3 como qualquer outra:

- Servidor, região e ID da chave de acesso. A chave secreta fica nas Chaves do macOS.
- Bucket opcional: sem ele, a conexão mostra todos os seus buckets como pastas.
- HTTPS por padrão, com a opção de HTTP sem criptografia para servidores da sua rede.

O navegador funciona como nos outros protocolos: criar pastas, renomear, mover, copiar dentro do
servidor, apagar pastas com todo o conteúdo, arrastar e soltar, e copiar e colar entre conexões.
Arquivos com mais de 64 MB são enviados em partes, com o progresso sempre à vista. As conexões S3
também podem aparecer no Finder e têm o seu próprio limite de transferências simultâneas nos Ajustes.

## Celulares Android por USB

O macOS não consegue abrir sozinho os arquivos de um celular Android. O File Transfer consegue, sem
configurar nada:

1. Conecte o celular ao Mac com um cabo USB e desbloqueie-o.
2. Na notificação de USB do celular, escolha **Transferência de arquivos**.
3. O celular aparece na barra lateral, em **Dispositivos Android**.

Você verá o armazenamento interno e, se houver, o cartão SD. Dá para navegar, criar pastas, renomear,
mover, apagar, enviar, baixar, arrastar e soltar, e copiar e colar entre o celular e qualquer outra
conexão. Nesta versão, os celulares não são salvos como conexões nem aparecem no Finder.

## Em seis idiomas

O aplicativo inteiro está disponível em **espanhol, inglês, francês, alemão, português do Brasil e chinês
simplificado**: menus, janelas, erros, avisos e as mensagens da integração com o Finder.

- Ele abre no idioma do macOS se for um dos seis; caso contrário, pede para você escolher.
- Você pode mudar o idioma quando quiser nos Ajustes.
- O manual do usuário está dentro do aplicativo, em **Ajuda › Manual do usuário** (⌘?), no idioma escolhido.
  Também está disponível na web.

## E mais

- **Abas com ⌘T**: **Arquivo › Nova aba** abre outra conexão na mesma janela, como no Finder ou no
  navegador.
- **Cancelar transferências ficou mais fácil**: botão **Cancelar tudo** nas pendentes e confirmação
  quando restam muitos arquivos.
- **As cópias entre conexões** respeitam o limite de arquivos simultâneos do destino.
- **O Finder não fica mais travado** ao abrir as conexões se alguma usar um protocolo que essa versão
  não conhece.
- **Ícone novo** e ajustes reunidos em uma única janela.

## Tudo o que o File Transfer faz

- **Protocolos:** FTP, SFTP, WebDAV, WebDAVS e S3, além de celulares Android por USB.
- **Navegador de arquivos** com todas as operações habituais, arrastar e soltar, e copiar e colar
  entre conexões diferentes.
- **Transferências em paralelo**, com progresso, tempos e uma lista de pendentes.
- **Terminal SSH** completo, para executar qualquer comando no seu servidor.
- **Segurança:** senhas nas Chaves do macOS, chaves ed25519 e RSA, e aviso se a chave de um servidor
  mudar.
- **Integração com o Finder:** suas conexões em **Localizações**, como se fossem um disco de rede.

## Baixe o aplicativo

O File Transfer requer o macOS 15 Sequoia ou posterior, em um Mac com Apple Silicon ou Intel.

- [Instalar o File Transfer](/pt/apps/macos-file-transfer-client/install):
  download, verificação do SHA-256 e como abri-lo pela primeira vez.
- [Guia de uso](/pt/apps/macos-file-transfer-client/user_guide),
  com todas as funções explicadas passo a passo.

Se encontrar um erro ou sentir falta de algo, você pode
[abrir uma issue no GitHub](https://github.com/ivanamat/ivanamat.github.io/issues/new/choose).
