---
title: "Guia de uso do File Transfer"
description: "Guia de uso do File Transfer: Cliente nativo de FTP, SFTP, WebDAV, WebDAVS e S3, com terminal SSH, celulares Android e integração com o Finder."
outline: [2, 3]
editLink: false
# Importada automáticamente de la guía de la aplicativo; los cambios se hacen en su repo.
---

# Guia de uso do File Transfer

O File Transfer é um cliente nativo do macOS para trabalhar com servidores **FTP**, **SFTP**,
**WebDAV** e **WebDAVS**, com armazenamento **S3** (Amazon S3, MinIO e compatíveis), com **celulares
Android** conectados por USB e para abrir um **terminal SSH** completo. Ele salva todas as suas
conexões com um nome, abre cada uma com um clique e, se você quiser, mostra-as no Finder como se
fossem um disco.

## Índice

1. [Requisitos e instalação](#_1-requisitos-e-instalacao)
2. [A janela principal](#_2-a-janela-principal)
3. [Conexões salvas](#_3-conexoes-salvas)
4. [Explorador de arquivos](#_4-explorador-de-arquivos-ftp-sftp-webdav-webdavs-s3-android)
5. [Transferências: paralelismo, progresso e listas](#_5-transferencias-paralelismo-progresso-e-listas)
6. [Terminal SSH](#_6-terminal-ssh)
7. [Segurança: senhas, chaves e servidores](#_7-seguranca-senhas-chaves-e-servidores)
8. [Integração com o Finder](#_8-integracao-com-o-finder)
9. [Ajustes](#_9-ajustes)
10. [Menus e atalhos de teclado](#_10-menus-e-atalhos-de-teclado)
11. [Uso pelo Terminal](#_11-uso-pelo-terminal)
12. [Casos de uso](#_12-casos-de-uso)
13. [Onde seus dados ficam guardados](#_13-onde-seus-dados-ficam-guardados)
14. [Migração do MacFileClient](#_14-migracao-do-macfileclient)
15. [Problemas frequentes](#_15-problemas-frequentes)

---

## 1. Requisitos e instalação

- macOS 15 Sequoia ou posterior, em um Mac com Apple Silicon ou Intel.
- Para instalar uma versão publicada ou compilar a partir do código, siga o [README](./install):
  - [Instalar uma versão publicada](./install)
  - [Instalar uma versão sem assinatura](./install#gatekeeper)

O arquivo do aplicativo se chama `AMATFileTransfer.app`, sem espaços, para que os caminhos no Terminal não
precisem de aspas. O Finder, o Dock, o Launchpad, o Spotlight e a barra de menus o mostram como
**File Transfer**. Você só verá o nome do arquivo no Terminal, em “Obter Informações” ou se tiver
ativado “Mostrar todas as extensões de nomes de arquivo” nos ajustes do Finder. Não renomeie o aplicativo:
se fizer isso, o macOS mostrará o nome novo em vez de “File Transfer”.

### Idioma

O File Transfer está disponível em **alemão** (Deutsch), **chinês simplificado** (简体中文),
**espanhol** (Español), **francês** (Français), **inglês** (English) e **português do Brasil**.

- **Na primeira vez que você abre o aplicativo**, ele usa o idioma do macOS (o primeiro de Ajustes do
  Sistema → Geral → Idioma e Região), sem perguntar nada. Enquanto você não escolher outro nos ajustes
  do aplicativo, o File Transfer segue o macOS: se você mudar o idioma do sistema, o aplicativo passa a usá-lo na
  próxima vez que for aberto.
- **Se o macOS estiver em um idioma que o aplicativo não tem** (por exemplo, catalão, italiano ou chinês
  tradicional), aparece uma janela para escolher. Os idiomas aparecem em ordem alfabética, cada um
  escrito na própria língua, e o espanhol já vem selecionado, destacado e marcado com ✓. Escolha um e
  clique em **Continuar**; se não for o espanhol, o aplicativo reinicia sozinho para aplicá-lo.
- Para mudar quando quiser: **Ajustes → Idioma** (veja a [§9](#_9-ajustes)). Um idioma
  escolhido ali fica salvo e deixa de seguir o do macOS.
- O idioma vale para o aplicativo inteiro: menus, janelas, mensagens de erro, o manual do usuário e as
  mensagens da integração com o Finder.

## 2. A janela principal

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png" alt="Janela principal do File Transfer com conexões salvas na barra lateral (interface em espanhol)" width="903" />

- **Barra lateral “Conexões”:** suas conexões salvas, em ordem alfabética. Cada uma mostra o
  protocolo, o servidor e “Finder” se estiver visível no Finder. A marca à direita indica o estado:
  ● verde se está conectada, ◌ se está conectando e ⚠︎ vermelho se houve um erro.
- **Botão “+” (Nova conexão):** no extremo direito da barra de ferramentas.
- **Título:** sem conexão aberta, a janela não mostra título. Com uma conexão aberta, mostra o nome
  dela.
- **Seção “Dispositivos Android”:** abaixo das conexões, separada por uma linha, aparece enquanto
  houver algum celular Android conectado por USB (veja a [§3](#celulares-android-usb)).
- **Detalhe:** o explorador de arquivos (FTP, SFTP, WebDAV, WebDAVS, S3 e Android) ou o terminal
  (SSH) da conexão selecionada. Enquanto conecta, ou se falhar, mostra o estado e os dados da
  conexão.
- **Botão “Mostrar no Finder”:** no pé da barra lateral (veja a [§8](#_8-integracao-com-o-finder)).

A interface usa as cores do sistema: adapta-se sozinha ao modo claro ou escuro e à cor de destaque
que você escolher nos Ajustes do Sistema.

## 3. Conexões salvas

### Criar uma conexão

1. Clique em **+** na barra de ferramentas (ou em **Nova conexão…** se ainda não tiver nenhuma).
2. Preencha os campos:

| Campo | Descrição |
|---|---|
| **Nome** | Identifica a máquina. Deve ser único: maiúsculas e acentos não são diferenciados, então “Produção” e “producao” são considerados iguais. |
| **Protocolo** | FTP, SFTP, WebDAV, WebDAVS, S3 ou SSH. |
| **Servidor** | Nome ou IP, sem protocolo nem caminho (`exemplo.com`, `192.168.1.10`). |
| **Porta** | Opcional. Se ficar vazia, usa a do protocolo: FTP 21, SFTP/SSH 22, WebDAV 80, WebDAVS 443 e S3 443 (80 com HTTP). |
| **Pasta inicial** | Opcional, e não se aplica ao SSH. Se ficar vazia, abre sua pasta pessoal no servidor. |
| **Usuário** | Seu usuário remoto. No FTP, vazio significa acesso anônimo. No S3 se chama **ID da chave de acesso**. |
| **Autenticação** | No SFTP e no SSH, **Senha** ou **Chave privada** (veja a [§7](#_7-seguranca-senhas-chaves-e-servidores)). |
| **Senha / Frase secreta da chave** | Opcional. É guardada nas Chaves do macOS. No S3 se chama **Chave secreta** e é obrigatória. |
| **Mostrar no Finder** | Só no FTP, SFTP, WebDAV, WebDAVS e S3. Vem marcado por padrão. |

3. Clique em **Adicionar**.

### Conexões S3 (Amazon S3, MinIO e compatíveis)

Uma conexão S3 tem ainda estes campos:

| Campo | Descrição |
|---|---|
| **Servidor** | O endpoint, sem `https://`. Na AWS, o da região do bucket (`s3.eu-west-1.amazonaws.com`); no MinIO, o do seu servidor (`s3.exemplo.com`). |
| **Região** | A da assinatura. Por padrão `us-east-1`, que é a que o MinIO usa se nenhuma outra tiver sido configurada. Na AWS, a região do bucket (`eu-west-1`…). |
| **Bucket** | Opcional. Se informado, a conexão abre dentro dele e não sai dele. Se ficar vazio, a raiz mostra **todos os seus buckets** como pastas. |
| **Pasta inicial** | Opcional: uma pasta dentro do bucket (ou `/bucket/pasta` se não informar o bucket). |
| **ID da chave de acesso** e **Chave secreta** | As credenciais do S3. A chave secreta é guardada nas Chaves e nunca é enviada: cada requisição leva só uma assinatura (Signature V4). |
| **Usar HTTP sem criptografia** | Desativado por padrão (HTTPS). Ative só para um MinIO em uma rede confiável: os arquivos trafegam sem criptografia. |
| **Endereçamento** | **Automático** (recomendado): `bucket.servidor` na AWS e `servidor/bucket` no MinIO e nos demais. Você pode forçar um ou outro se o seu provedor precisar. |

A chave de acesso só precisa de permissões nos buckets que você usa. Sem bucket na conexão, também
precisa de permissão para listar os buckets (`s3:ListAllMyBuckets`).

Não há limite no número de conexões.

### Abrir, editar e apagar

- **Abrir:** clique na conexão na barra lateral, ou use **Conectar** no menu de contexto dela
  (clique secundário). Se já estiver aberta, ela só é mostrada.
- **Desconectar:** botão ⏏︎ da barra de ferramentas.
- **Editar:** menu de contexto → **Editar…**. Se deixar a senha vazia, a salva é mantida. Para
  apagá-la, ative **Esquecer a senha salva**.
- **Apagar:** menu de contexto → **Apagar…**. A senha dela também é apagada das Chaves.
- **Mostrar no Finder:** menu de contexto. Aparece se a integração estiver ativa e a conexão
  estiver visível no Finder.
- **Se a conexão falhar:** o motivo é mostrado junto com o botão **Conectar** para tentar de novo.

### Celulares Android (USB)

O macOS não sabe abrir sozinho os arquivos de um celular Android. O File Transfer sabe, por USB e sem
configurar nada:

1. Conecte o celular ao Mac com um cabo USB e desbloqueie-o.
2. No aviso de USB do celular, escolha **Transferência de arquivos**. Se não vir o aviso, deslize
   para baixo a partir do topo e toque na notificação do USB.
3. Na barra lateral, abaixo das suas conexões, aparecem uma linha e a seção **Dispositivos
   Android** com o celular: o nome dele (o que está nos ajustes) e o modelo.
4. Clique nele para abri-lo.

- A seção só aparece enquanto houver algum celular conectado. Ao desconectar o cabo, o celular
  desaparece e a sessão dele é fechada.
- Os celulares **não são salvos** como conexões nem aparecem no Finder (nesta versão).
- A raiz mostra cada armazenamento como uma pasta: **Armazenamento interno** e, se o celular tiver,
  o **cartão SD**.

## 4. Explorador de arquivos (FTP, SFTP, WebDAV, WebDAVS, S3, Android)

### Navegar

- **Clique duas vezes** em uma pasta, ou use **⌘↓** / **⌘O**, para entrar.
- **⌘↑** ou o botão ↑ para ir à pasta superior. **‹ ›** para voltar e avançar.
- A **barra de caminho** no alto permite pular para qualquer pasta anterior.
- **⌘R** ou ⟳ para atualizar.

### Operações

| Ação | Como |
|---|---|
| Nova pasta | ⇧⌘N, o botão 📁+ ou o menu de contexto |
| Renomear | ↩︎ sobre o item, ou menu de contexto → **Renomear…** |
| Apagar | ⌘⌫ ou ⌦, o botão 🗑 ou o menu de contexto. Pede confirmação e não pode ser desfeito. |
| Enviar | Arraste arquivos ou pastas do Finder, use o botão **Enviar…** ou o menu de contexto → **Enviar arquivos…**, ou ⌘C no Finder e ⌘V no aplicativo |
| Baixar | Arraste para o Finder ou para a Mesa, use o botão **Baixar…** ou o menu de contexto → **Baixar em…** |
| Mover | Arraste dentro do explorador para outra pasta da mesma conexão |
| Copiar e colar | ⌘C e ⌘V dentro de uma conexão ou **entre duas conexões abertas** |
| Abrir um arquivo | Clique duas vezes. Uma cópia temporária é baixada e aberta com o aplicativo padrão. |

**Regras importantes:**
- **Nada é substituído em silêncio.** Se no destino já existe um item com o mesmo nome, o novo é
  salvo com um nome livre (“relatorio 2.pdf”), como “Manter Ambos” no Finder. Renomear para um nome
  que já existe dá erro.
- **As alterações em um arquivo aberto com clique duplo não são enviadas sozinhas:** é uma cópia
  local. Para enviá-la, arraste-a de novo para o explorador.
- **Não é possível colar no Finder o que foi copiado no aplicativo,** porque o Finder não aceita arquivos
  remotos pela área de transferência. Use arrastar e soltar ou **Baixar em…**.
- **WebDAV** e **S3** copiam direto no servidor. Nos demais protocolos, uma cópia passa por uma pasta
  temporária do Mac.

### Detalhes por protocolo

- **FTP:** modo passivo, compatível com NAT. **Sem criptografia:** a senha trafega em texto aberto.
  Use só em redes confiáveis; se o servidor permitir, prefira o SFTP.
- **SFTP:** criptografado por SSH, com autenticação por senha ou chave.
- **WebDAV / WebDAVS:** o WebDAVS usa HTTPS com a validação de certificados do sistema, então
  certificados autoassinados são recusados se não estiverem instalados e marcados como confiáveis
  nas Chaves.
- **S3:**
  - **Pastas.** O S3 não tem pastas de verdade: são prefixos dos nomes (`fotos/2026/praia.jpg`). O
    aplicativo as mostra como pastas normais. Ao criar uma pasta vazia, ele grava um objeto marcador
    (`fotos/2026/`) para que ela apareça mesmo vazia.
  - **Renomear ou mover uma pasta** copia cada objeto com o nome novo e depois apaga os originais.
    Com muitos objetos, pode demorar.
  - **Apagar uma pasta** apaga todos os objetos que começam com o prefixo dela.
  - **Arquivos grandes.** A partir de 64 MB são enviados em partes, com progresso contínuo. Se o
    envio falhar ou você cancelar, as partes enviadas são descartadas.
  - **Limites:**
    - não é possível criar, renomear nem apagar buckets pelo aplicativo;
    - não é possível enviar arquivos para a raiz dos buckets;
    - objetos com mais de 5 GB não podem ser renomeados, movidos nem copiados dentro do servidor
      (é possível baixá-los e enviá-los de novo).
- **Cópias entre duas conexões:** passam pelo Mac e são feitas ao mesmo tempo quantas o limite do
  **destino** nos Ajustes permitir. Se a origem for FTP ou um Android, cada cópia precisa ainda de
  uma conexão própria com a origem, então não vai mais rápido do que a origem permite.
- **Android:**
  - Os arquivos são transferidos **um de cada vez**: o protocolo do celular (MTP) não aceita vários
    ao mesmo tempo. Enquanto isso, você pode continuar navegando.
  - **Mover** para outra pasta: muitos celulares (Samsung, por exemplo) não sabem mover sozinhos,
    então o aplicativo copia e depois apaga o original. Com pastas grandes, pode demorar.
  - Não é possível enviar arquivos de **4 GB ou mais**.
  - Não é possível criar arquivos nem pastas na raiz, fora de um armazenamento.

## 5. Transferências: paralelismo, progresso e listas

Isto vale para o que você faz **dentro do aplicativo**. O que você faz pelo Finder é gerenciado pelo Finder.

### Transferências em paralelo

- Ao enviar, baixar ou copiar vários arquivos (ou pastas), **vários arquivos são transferidos ao
  mesmo tempo**. Primeiro as pastas são criadas e depois os arquivos são distribuídos.
- O número máximo é configurado em **Ajustes (⌘,)**, separadamente para FTP, SFTP, WebDAV/WebDAVS e
  S3 (veja a [§9](#_9-ajustes)).
- **Um erro em um arquivo não interrompe os demais.**
- Criar pastas, renomear, mover e apagar são feitos em ordem, fora desse limite.

### Barra de estado: progresso e tempos

Enquanto há transferências, a barra inferior do explorador mostra:

- a **barra de progresso** geral;
- os **arquivos concluídos do total** e quantos estão em andamento;
- os **bytes transferidos do total** e a **velocidade**;
- o **tempo decorrido** e o **tempo restante estimado** (“Calculando…” nos primeiros segundos).

Passe o mouse por cima para ver o detalhe completo. O botão **Cancelar** (ⓧ) cancela tudo o que está
em andamento e aguardando. O que já foi transferido fica no destino.

### Painel “Transferências”

Abra-o com **⌥⌘L**, com o botão ⇅ da barra de ferramentas ou pela barra de estado. O aplicativo lembra se
você o deixou aberto.

- **Pendentes:** primeiro os arquivos em andamento, com o progresso, e depois os que aguardam a vez.
  - **Cancelar tudo**, à direita do título, cancela todos os pendentes. Se restarem 10 arquivos ou
    mais, pede confirmação antes.
  - Para cancelar **um só arquivo**, passe o mouse sobre a linha dele e clique em ⓧ, ou use
    **Cancelar** no menu de contexto. Se estava aguardando, sai da fila na hora; se estava sendo
    transferido, é interrompido e o próximo começa.
- **Transferidos:** do mais recente ao mais antigo, com ✓ **concluído** ou ⚠︎ **erro**. Os erros
  mostram o motivo, e os cancelados aparecem como erro “Cancelado”.
- Cada linha indica se é um envio, um download ou uma cópia, e o destino. Menu de contexto:
  **Mostrar no Finder** (downloads), **Copiar caminho de destino** e **Copiar motivo do erro**.
- **Limpar** esvazia a lista de transferidos. A lista dura enquanto a conexão estiver aberta e
  guarda no máximo os 1000 mais recentes.

## 6. Terminal SSH

- Ao abrir uma conexão **SSH**, aparece um terminal completo (xterm, 256 cores). Você pode executar
  **qualquer comando ou programa** que as permissões do seu usuário remoto permitam: `top`, `vim`,
  `sudo`, `tmux`, Control‑C…
- O aplicativo não filtra nem bloqueia nada.
- A janela pode ser redimensionada: o servidor recebe o novo tamanho.
- A tecla **Option** funciona como *Meta*.
- Um programa remoto pode **copiar** texto para a sua área de transferência (OSC 52), mas **não
  lê-la**: é uma proteção de privacidade.
- Ao trocar de conexão na barra lateral, o conteúdo e o histórico são mantidos enquanto a sessão
  continuar aberta.
- Quando o shell termina (por exemplo, com `exit`), são mostrados o código de saída e os botões
  **Reconectar** e **Fechar**.

## 7. Segurança: senhas, chaves e servidores

- **Senhas e frases secretas:** são guardadas nas **Chaves do macOS**. Nunca são gravadas em arquivos
  nem em registros.
- **Chaves privadas (SFTP e SSH):** escolha o arquivo da chave, **não o `.pub`** (por padrão abre
  `~/.ssh`).
  - São aceitas chaves OpenSSH **ed25519** (recomendadas) e **RSA**.
  - As RSA assinam com `ssh-rsa` (SHA‑1), que o OpenSSH 8.8 ou posterior recusa por padrão no
    servidor. Se uma chave RSA falhar, use ed25519.
  - Não são aceitos chaves ECDSA, `ssh-agent`, `~/.ssh/config` nem o segundo fator
    (`keyboard-interactive`).
- **Chaves de servidor:**
  - Na primeira vez que você se conecta a um servidor SFTP ou SSH, a chave dele é registrada (*trust
    on first use*).
  - Se ela mudar depois, a conexão **é recusada** com um aviso de possível falsificação.
  - Se você sabe que o servidor foi reinstalado, clique em **Confiar na nova chave…** e confirme.

## 8. Integração com o Finder

Mostra suas conexões na barra lateral do Finder, em **Localizações**, em uma única localização
chamada **File Transfer** que contém **uma pasta por conexão**. O Finder as trata como um disco de
rede: você pode abrir, copiar, criar, renomear, mover e apagar arquivos com o Finder, e é o Finder
que mostra o progresso.

### Ativá-la

1. Ative **Mostrar no Finder** no pé da barra lateral do app.
2. **Só na primeira vez**, o macOS pede para autorizar a extensão. Vá em **Ajustes do Sistema →
   Geral → Itens de Início e Extensões**, procure **Provedores de Arquivos** e ative o **File
   Transfer**. O aplicativo oferece abrir esse painel diretamente.
3. Abra o Finder: em **Localizações** aparece **File Transfer**. Para ter uma conexão sempre à mão,
   arraste a pasta dela para **Favoritos**.
4. **Na primeira vez que você abrir cada conexão no Finder**, o macOS pergunta se
   “AmatFileTransferFileProvider” pode usar a informação confidencial guardada nas Chaves
   (“File Transfer – integración con Finder”). Clique em **Permitir Sempre** (pode pedir a senha do
   seu Mac). Assim, não pergunta de novo para essa conexão.
   - Pergunta de novo se você apagar a conexão e criá-la outra vez, ou se desativar e reativar a
     integração (ao desativá-la, esses segredos são apagados).
   - Também pergunta depois de instalar uma versão nova do aplicativo que não esteja assinada com Developer
     ID.
   - Mudar a senha de uma conexão **não** faz perguntar de novo.

### Quais conexões aparecem

- Só as **FTP, SFTP, WebDAV, WebDAVS e S3** que tenham **Mostrar no Finder** marcado na
  configuração. As SSH, nunca.
- Se um nome tiver uma `/`, o Finder a mostra como `-`.
- Inclusões, exclusões, renomeações e mudanças de visibilidade aparecem na hora. Se você mudar o
  servidor, o usuário, a senha ou a pasta inicial de uma conexão, a localização é regenerada.

### Desativá-la

Desative **Mostrar no Finder**. A localização desaparece e o cache local e os segredos compartilhados
com a extensão são apagados.

### Requisito de assinatura

A integração com o Finder só funciona se o aplicativo estiver **assinado com um certificado da Apple**
(Apple Development ou Developer ID). Nas versões publicadas sem assinatura, o botão aparece
desativado e a ajuda dele explica o motivo; o restante do aplicativo funciona normalmente. Para tê-la,
compile o aplicativo com o seu próprio certificado (veja o README).

## 9. Ajustes

Abra-os em **File Transfer → Ajustes…** na barra de menus ou com **⌘,**. É uma única janela: no alto,
o **idioma**; abaixo de uma linha separadora, os **arquivos simultâneos por conexão**. As alterações
são salvas sozinhas; não há botão OK. Feche a janela com o botão vermelho ou com **⌘W**.

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/pt/settings.png" alt="Janela de Ajustes do File Transfer: o idioma no alto e, abaixo de uma linha, os arquivos simultâneos por conexão" />

### Idioma

<img class="screenshot" src="/assets/apps/macos-file-transfer-client/guide/pt/settings-language.png" alt="Menu Idioma aberto, com os seis idiomas e Português (Brasil) marcado" />

**Idioma** é um menu local com os seis idiomas, em ordem alfabética e cada um escrito na própria
língua. O que está em uso tem uma ✓.

Para mudar o idioma:
1. Clique no menu **Idioma** e escolha o novo.
2. O aplicativo pergunta **“Reiniciar o app agora?”**:
   - **Reiniciar agora:** o File Transfer fecha e abre de novo no novo idioma, com as suas conexões.
     As transferências em andamento são canceladas; espere que terminem se não quiser interrompê-las.
   - **Mais tarde:** você continua trabalhando no idioma atual. Abaixo do idioma aparece o aviso “O novo idioma
     será aplicado quando o aplicativo reiniciar” com um botão **Reiniciar agora**. Se você fechar o aplicativo e abri-lo
     de novo, ele já estará no novo idioma.
3. Se você escolher de novo o idioma em uso antes de reiniciar, o aviso desaparece e não é preciso
   reiniciar.

A extensão do Finder adota o novo idioma quando volta a iniciar (veja a
[§15](#_15-problemas-frequentes)).

### Arquivos simultâneos por conexão

Define quantos arquivos são transferidos **ao mesmo tempo em cada conexão** ao enviar, baixar ou
copiar pelo app. Há uma linha por protocolo:

| Ajuste | Valores | Padrão |
|---|---|---|
| **FTP** | 0–32 (0 = Automático) | 3 |
| **SFTP** | 0–32 (0 = Automático) | 3 |
| **WebDAV e WebDAVS** | 0–32 (0 = Automático) | 3 |
| **S3** | 0–32 (0 = Automático) | 3 |

Para mudar um limite, clique nas setas **▲** (mais) e **▼** (menos) à direita da linha. O número atual
aparece à esquerda das setas. Ao descer abaixo de 1, chega-se a **Automático** (0).

**Automático** transfere tantos arquivos quanto o servidor aceitar, até 32 por conexão. A forma de
conseguir o paralelismo depende do protocolo:
- **FTP:** cada arquivo simultâneo abre uma **conexão adicional** com o próprio login. A conexão
  principal fica livre para continuar navegando, e as adicionais são fechadas no final. Muitos
  servidores limitam as conexões por IP: se não aceitarem mais, os arquivos aguardam a vez em vez de
  falhar.
- **SFTP:** distribui os arquivos sobre a mesma conexão SSH.
- **WebDAV e S3:** usam várias conexões HTTP. O S3 costuma aceitar bem limites altos (8–16).

Além disso:
- As alterações valem **na hora** para o que está aguardando, sem reiniciar. Se você baixar o
  limite, o que está em andamento termina normalmente.
- O limite é **por conexão**: duas conexões FTP abertas podem usar cada uma o seu.
- Nas **cópias entre duas conexões** vale o limite do **destino** (veja a
  [§4](#detalhes-por-protocolo)).
- Os celulares **Android** não têm ajuste: sempre transferem um arquivo de cada vez, porque o
  protocolo deles não aceita mais.
- Esses limites **não afetam o Finder**, que gerencia as próprias cópias.

**Que valor escolher?**
- Muitos arquivos pequenos (um site, fotos): suba o limite (6–8; 8–16 no S3).
- Poucos arquivos grandes: 2–4 bastam; mais não costuma ser mais rápido.
- Um servidor FTP que derruba conexões ou mostra “conexões demais”: baixe para 1–2.

### Outros ajustes salvos automaticamente

Fora desta janela, o aplicativo lembra:
- se o painel **Transferências** estava aberto (⌥⌘L);
- se a **integração com o Finder** está ativa (botão no pé da barra lateral);
- o tamanho e a posição das janelas.

## 10. Menus e atalhos de teclado

Além dos menus padrão do macOS:
- **Visualizar → Mostrar/Ocultar Barra Lateral.**
- **Arquivo → Nova aba (⌘T):** abre outra aba na mesma janela, como no Finder ou no navegador,
  para manter várias conexões abertas. A barra de abas aparece sozinha; ⌘W fecha a aba e ⌃⇥ vai
  para a próxima. Arraste uma aba para fora para transformá-la em janela.
- **Ajuda → Manual do usuário (⌘?):** abre este guia dentro do aplicativo, no idioma que você escolheu. O
  índice leva a cada seção e os links externos abrem no navegador.
- **Ajuda → Sobre o File Transfer:** a versão instalada e o logotipo AMAT. Fica no menu Ajuda,
  depois do manual, e não no menu do app.

| Atalho | Ação |
|---|---|
| ⌘, | Ajustes |
| ⌘T | Nova aba |
| ⌘? | Manual do usuário |
| ⌘↑ | Pasta superior |
| ⌘↓ / ⌘O | Abrir a pasta ou o arquivo selecionado |
| ↩︎ | Renomear |
| ⇧⌘N | Nova pasta |
| ⌘⌫ / ⌦ | Apagar |
| ⌘C / ⌘V | Copiar / colar (também entre conexões e a partir do Finder) |
| ⌘R | Atualizar |
| ⌥⌘L | Mostrar ou ocultar o painel “Transferências” |

## 11. Uso pelo Terminal

Para ativar ou desativar a integração com o Finder sem abrir a janela (útil em scripts):

```sh
"/Applications/AMATFileTransfer.app/Contents/MacOS/AmatFileTransfer" --finder-integration on   # ou off
```

O comando aplica o estado, escreve `finder-integration=on|off` e termina.

## 12. Casos de uso

- **Publicar um site por SFTP:** crie a conexão “Site produção” com a sua chave ed25519, abra a pasta
  `public_html` e arraste a pasta `dist` do Finder. Com o limite SFTP em 6, seis arquivos são
  enviados ao mesmo tempo. Confira no painel “Transferências” que todos têm ✓.
- **Copiar entre dois servidores:** abra “Servidor antigo” (FTP) e “Servidor novo” (SFTP), selecione
  pastas no primeiro, pressione ⌘C, passe para o segundo e pressione ⌘V. Cada arquivo é baixado e
  enviado, tantos ao mesmo tempo quanto o limite do servidor novo, que é o destino, permitir.
- **Backups no S3 ou no MinIO:** crie uma conexão S3 com o bucket de backups, envie pastas inteiras
  arrastando-as e suba o limite do S3 nos Ajustes para 8–16 para ir mais rápido.
- **Trabalhar pelo Finder com a sua nuvem WebDAV:** ative “Mostrar no Finder”, arraste a pasta da
  conexão para Favoritos e use o Finder, a Visualização Rápida ou qualquer aplicativo com os arquivos
  remotos.
- **Administrar um servidor:** abra a conexão SSH “Roteador” e trabalhe com `sudo`, `vim` ou `htop`
  como no Terminal. Se o servidor for reinstalado, o aplicativo avisará da mudança de chave.
- **Baixar backups grandes por FTP:** suba o limite do FTP para 4. Se o servidor só aceitar 2
  conexões, o aplicativo usa 2 e o restante aguarda, sem erros.

## 13. Onde seus dados ficam guardados

| Dado | Local |
|---|---|
| Conexões (sem senhas) | `~/Library/Application Support/AmatFileTransfer/connections.json` |
| Chaves de servidor conhecidas | `~/Library/Application Support/AmatFileTransfer/known_hosts.json` |
| Senhas e frases secretas | Chaves do macOS (Acesso às Chaves), itens “File Transfer – conexión” (os criados com a versão 0.1.0 se chamam “AMAT File Transfer – conexión”) |
| Preferências | `~/Library/Preferences/es.ivanamat.AmatFileTransfer.plist` |
| Arquivos abertos com clique duplo | `~/Library/Caches/AmatFileTransfer/Abiertos` |

Para desinstalar por completo:
1. Desative **Mostrar no Finder**.
2. Apague o aplicativo e as pastas acima.
3. Se quiser, apague no Acesso às Chaves os itens “File Transfer” e, se houver, os da versão 0.1.0,
   “AMAT File Transfer”.

## 14. Migração do MacFileClient

Se você usava a versão de desenvolvimento **MacFileClient** (`MFC.app`), na primeira vez que abrir o
File Transfer são copiados automaticamente:
- suas conexões e as chaves de servidor conhecidas;
- suas senhas das Chaves. O macOS pode perguntar uma vez por cada uma se você permite o acesso:
  clique em **Permitir Sempre**;
- suas preferências: limites de transferência, painel de transferências e integração com o Finder.

Os dados originais **não são apagados**, e a migração só é feita uma vez.

Se a integração com o Finder estava ativa no `MFC.app`, desative-a lá (ou apague o `MFC.app`). Caso
contrário, o Finder mostrará duas localizações: **MFC** e **File Transfer**. A nova extensão precisa
da autorização da primeira vez (veja a [§8](#_8-integracao-com-o-finder)).

## 15. Problemas frequentes

| Problema | Solução |
|---|---|
| “Não é possível abri-lo porque a Apple não pode verificar…” ao abrir o aplicativo | A versão não está assinada com um certificado Apple Developer. Veja [Instalar uma versão sem assinatura](./install#gatekeeper). |
| O botão “Mostrar no Finder” está desativado | O aplicativo não está assinado com um certificado da Apple (ou está sendo executado com `swift run`). Passe o mouse por cima para ver o motivo. |
| O Finder pede permissão para usar as Chaves | É normal na primeira vez de cada conexão: clique em **Permitir Sempre**. Se você clicou em **Negar**, o Finder mostrará um erro ao abrir a pasta; abra-a de novo e escolha **Permitir Sempre**. |
| Ativei o Finder, mas a localização não aparece | Autorize a extensão em Ajustes do Sistema → Geral → Itens de Início e Extensões → Provedores de Arquivos. |
| O Finder fica em “Carregando…” ao abrir uma conexão | Verifique se a conexão tem a senha salva (edite-a no aplicativo) e se você aceitou o aviso das Chaves com **Permitir Sempre**. |
| O aplicativo aparece como “AMATFileTransfer” e não como “File Transfer” | O `.app` foi renomeado, ou o Finder mostra todas as extensões. Devolva o nome `AMATFileTransfer.app`. |
| “Já existe uma conexão chamada…” | Os nomes devem ser únicos, sem diferenciar maiúsculas nem acentos. |
| SFTP/SSH: aviso de chave de servidor alterada | Se o servidor foi reinstalado, clique em **Confiar na nova chave…**. Se você não esperava por isso, não continue. |
| A chave RSA não funciona | O servidor recusa `ssh-rsa` (SHA‑1). Gere uma chave ed25519: `ssh-keygen -t ed25519`. |
| WebDAVS: erro de certificado | O servidor usa um certificado não confiável. Instale-o e marque-o como confiável no Acesso às Chaves. |
| S3: “Usuário ou senha incorretos” | O ID da chave de acesso ou a chave secreta não estão corretos, ou a chave está desativada no servidor. |
| S3: “A região da conexão não é a do bucket” | Escreva em **Região** a que a mensagem indica (na AWS, a do bucket). |
| S3: “O bucket está em outra região ou servidor” | Na AWS, use como servidor o endpoint da região do bucket (`s3.<região>.amazonaws.com`). |
| S3: permissão negada ao abrir a conexão sem bucket | A chave não pode listar os buckets. Informe o bucket na conexão. |
| S3: “O horário deste Mac difere demais…” | A assinatura expira em 15 minutos. Ative o horário automático em Ajustes do Sistema → Geral → Data e Hora. |
| S3: não é possível renomear um arquivo enorme | O S3 não copia objetos com mais de 5 GB de uma vez. Baixe-o e envie-o com o nome novo. |
| Android: o celular não aparece na barra lateral | Desbloqueie-o e escolha **Transferência de arquivos** no aviso de USB. Teste outro cabo: alguns só carregam. |
| Android: “O celular está em uso por outro programa do Mac” | Feche Captura de Imagem, Fotos, Android File Transfer, OpenMTP ou MacDroid, e desconecte e reconecte o celular. |
| Android: você tem o Samsung Smart Switch | As extensões dele ficam com o celular mesmo que você apague o app. Desative-as em Ajustes do Sistema → Geral → Itens de Início e Extensões → Extensões → Extensões de Driver (as da Samsung, da DevGuru). |
| Android: “O celular não mostra os arquivos” | O celular está bloqueado ou em modo só de carga. Desbloqueie-o, escolha **Transferência de arquivos** e clique em Atualizar (⌘R). |
| O Finder continua no idioma anterior | A extensão do Finder adota o idioma novo quando volta a iniciar: desative e ative “Mostrar no Finder” ou reinicie o Mac. |
| FTP: as transferências em paralelo vão uma de cada vez | O servidor limita as conexões por IP. É normal: o aplicativo usa as que ele permite. |
| As alterações em um arquivo aberto com clique duplo não chegam ao servidor | É uma cópia local. Envie-a de novo arrastando-a para o explorador. |
