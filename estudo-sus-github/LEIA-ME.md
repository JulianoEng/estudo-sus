# Estudo SUS no GitHub Pages: passo a passo

São 3 arquivos: `index.html` (a página), `config.js` (o login) e este `LEIA-ME.md`.
Tudo é gratuito. Faça na ordem abaixo, de preferência no computador.

## 1. Subir a página no GitHub

1. Crie uma conta gratuita em https://github.com (se ainda não tiver).
2. Clique em **+** (canto de cima) > **New repository**.
   - Nome: por exemplo `estudo-sus`.
   - Deixe **Public**. Na conta gratuita, o GitHub Pages só funciona com repositório público.
   - Clique em **Create repository**.
3. Na tela do repositório, clique em **uploading an existing file** (ou **Add file > Upload files**).
   Arraste `index.html` e `config.js`. Clique em **Commit changes**.
4. Vá em **Settings > Pages**. Em **Source**, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**. Clique em **Save**.
5. Em alguns minutos o endereço aparece no alto dessa tela, no formato
   `https://SEU-USUARIO.github.io/estudo-sus/`.
   Anote só a parte `https://SEU-USUARIO.github.io` (sem o resto). Ela é a "origem" usada no passo 2.

Ao abrir agora, a página mostra "Falta configurar o login". Isso é esperado.

## 2. Criar o login Google (Google Cloud, gratuito)

1. Entre em https://console.cloud.google.com com sua conta Google e crie um projeto
   (seletor de projetos no alto > **Novo projeto** > nome `estudo-sus` > **Criar**).
2. Ative a API do Drive: menu > **APIs e serviços > Biblioteca** > procure **Google Drive API** > **Ativar**.
3. Configure a tela de consentimento. O menu se chama **Google Auth Platform**
   (em algumas contas ainda aparece como **Tela de permissão OAuth**):
   - **Branding / Informações do app**: nome do app (ex.: Estudo SUS) e seu e-mail de suporte.
   - **Público (Audience)**: tipo **Externo**, e deixe em **Teste** (Testing). Não precisa publicar.
   - Em **Usuários de teste**, adicione o seu e-mail Google e o de cada pessoa que vai usar.
     No modo Teste, só esses e-mails conseguem dar acesso ao Drive.
   - **Acesso a dados (Data access)**: **Adicionar escopos** > marque
     `https://www.googleapis.com/auth/drive.readonly` (ler arquivos do Drive) > salvar.
4. Crie o cliente: **Clientes (Clients)** ou **Credenciais > Criar credenciais > ID do cliente OAuth**:
   - Tipo: **Aplicativo da Web**.
   - **Origens JavaScript autorizadas**: cole `https://SEU-USUARIO.github.io` (sem barra no fim e sem o nome do repositório).
   - Não precisa de URI de redirecionamento. Clique em **Criar**.
5. Copie o **ID do cliente** (termina em `.apps.googleusercontent.com`).

## 3. Preencher o config.js e liberar os e-mails

1. No GitHub, abra `config.js` > ícone de lápis (editar).
2. Cole o ID do cliente entre as aspas de `GOOGLE_CLIENT_ID`. Clique em **Commit changes**.
3. Abra a página e entre com sua conta Google. Como seu e-mail ainda não está liberado,
   a página mostra um **código** (64 letras e números). Esse código representa o e-mail sem mostrá-lo.
4. Edite de novo o `config.js` e cole o código dentro de `ALLOWED_EMAIL_HASHES`, entre aspas:
   ```
   ALLOWED_EMAIL_HASHES: [
     "codigo-do-seu-email",
     "codigo-de-outra-pessoa",
   ],
   ```
5. Salve (**Commit changes**), espere um minuto e recarregue a página. Pronto, você entra.

Para liberar outra pessoa: dentro da página, aba **Gestão > Liberar outra pessoa**, digite o e-mail dela
e copie o código gerado para a lista. Lembre de também colocar o e-mail dela em **Usuários de teste** (passo 2.3).

Na primeira vez que for ler o Drive, o Google mostra o aviso "O Google não verificou este app".
É normal para app em modo Teste: clique em **Continuar**. O acesso é só de leitura.

## 4. Chave do Gemini (para o chat dos livros)

1. Entre em https://aistudio.google.com/apikey e clique em **Criar chave de API**.
2. Na página, vá em **Gestão**, cole a chave em **Chave de API do Gemini** e clique em **Salvar**.
3. A chave fica guardada só naquele navegador. **Nunca coloque a chave no config.js nem em nenhum arquivo do GitHub**, porque o repositório é público.
   Em outro aparelho (tablet, celular), cole a chave de novo na aba Gestão.

No plano gratuito do Gemini há limite de uso por minuto e por dia, e o Google pode usar o que é enviado
para melhorar os produtos dele. Os trechos dos livros que vão na pergunta passam por lá.

## 5. Livros do Google Drive

1. Deixe os PDFs (Guyton, Patologia) numa pasta do seu Drive.
2. Copie o link da pasta e cole em **Gestão > Pasta dos livros no Google Drive** > **Salvar**.
3. Clique em **Listar PDFs do Drive** e depois em preparar cada livro. O texto fica guardado só naquele aparelho.
4. Os livros nunca vão para o GitHub. Não suba PDF de livro no repositório.

## O que o login protege, e o que não protege

O login esconde as funções da página (fichas, filtros, chat) de quem não está liberado.
Mas o repositório é público: quem souber o endereço do GitHub consegue ver o código-fonte,
incluindo o conteúdo oficial (dados do DATASUS, fichas e glossário, todos de fontes públicas do Ministério da Saúde).
Isso não expõe nada seu: os livros ficam no seu Drive, a chave do Gemini fica no seu navegador,
e a lista de acesso guarda só códigos, não e-mails.
A página também pede aos buscadores para não aparecer em pesquisas (noindex).

## Se algo der errado

- **Botão do Google não aparece ou dá erro de origem**: confira se a origem no passo 2.4 é exatamente `https://SEU-USUARIO.github.io`.
- **"Acesso bloqueado" ao ler o Drive**: o e-mail não está em Usuários de teste, ou o escopo drive.readonly não foi adicionado.
- **Mudou o config.js e nada aconteceu**: o GitHub leva cerca de um minuto para publicar. Recarregue a página.
- **Sair da conta**: aba Gestão > Sair.
