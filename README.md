# Site — Muller Capital

Site estático (HTML/CSS/JS) de uma **firma que opera negócios no Brasil**. São duas
frentes, com públicos diferentes:

1. **Operação no Brasil (Build · Operate · Transfer)** — empresas **estrangeiras** do setor
   de alimentos que querem entrar no país. É a frente principal e tem versão em inglês.
2. **Gestão de desempenho** — empresas **brasileiras** que já existem: Diagnóstico de Gestão,
   método BRIO, consultoria, palestras e treinamentos.

> **Site público.** Usa `<meta name="robots" content="index, follow">` — aparece no Google.
> Domínio de destino: **mullercapital.net** · Hospedagem: **GitHub Pages**

## Estrutura

```
site/
├── index.html                  # A HOME (português). É esta que vai ao ar.
├── operacao-brasil.html        # FRENTE PRINCIPAL: Build · Operate · Transfer
├── gestao.html                 # frente brasileira: BRIO, diagnóstico, palestras, treinamentos
├── ia.html                     # página de serviço: IA aplicada a negócios
├── en/
│   ├── index.html              # home em inglês
│   └── brazil-operations.html  # versão em inglês de operacao-brasil.html
├── artigos/                    # lista de artigos + um HTML por artigo (só em português)
├── materiais/                  # PDFs para download
├── css/styles.css              # estilo (paleta navy/grafite + dourado)
├── js/main.js                  # menu, formulário, gráficos, lightbox, textos PT/EN
├── assets/                     # fotos e logo (compartilhados pelos dois idiomas)
├── CNAME                       # domínio personalizado (GitHub Pages lê este arquivo)
├── robots.txt                  # libera indexação + aponta o sitemap
├── sitemap.xml                 # ajuda o Google a achar as páginas
├── .nojekyll                   # GitHub serve os arquivos como estão
├── serve.ps1                   # servidor local para testar
├── _arquivo/                   # backups e material antigo — NÃO publica (está no .gitignore)
└── lucas-muller-publico.html   # CÓPIA de arquivo único (para enviar por e-mail/WhatsApp)
```

### Estrutura da home

A home segue esta ordem, e cada bloco tem um comentário `<!-- ===== NOME ===== -->`
no `index.html` para você achar rápido:

| Seção | O que é |
|-------|---------|
| Hero | Foto, "Não assessoramos empresas. Operamos." e os quatro números de topo |
| Logos | Faixa animada de empresas da cadeia de alimentos |
| Sobre | Trajetória, **em terceira pessoa** (a firma apresentando o operador) |
| **Operação no Brasil** | A faixa navy do Build · Operate · Transfer → `operacao-brasil.html` |
| Faixa de 3 quadros | Gestão · IA · Artigos, cada um para sua página |
| Resultados | Banner R$ 750 mil → R$ 40 mi + gráfico |
| Em ação | Galeria de fotos + podcast |
| Formação | Credenciais em duas colunas |
| Contato | Formulário Formspree |

O que **saiu** da home e virou `gestao.html`: a seção de sintomas, o método BRIO,
a faixa do Diagnóstico e os quatro cards de serviço. A home ficou mais curta de propósito —
quem chega nela precisa escolher uma das duas frentes, não ler as duas.

> **Ao mexer no CSS, mude o `?v=` .** Os HTML carregam `css/styles.css?v=6`.
> Se você editar o CSS e não subir esse número (para `?v=7` etc.), quem já visitou
> o site continua vendo o estilo antigo guardado no navegador — e a página quebra.
> O número precisa ser trocado em **todos** os HTML: os da raiz, os de `en/`
> e os de `artigos/`. Para conferir se sobrou algum antigo:
>
> ```powershell
> Select-String -Path *.html, en\*.html, artigos\*.html -Pattern 'v=6' -NotMatch |
>   Select-String -Pattern 'styles\.css'
> ```

**Importante:** `lucas-muller-publico.html` é uma cópia idêntica do site em um único arquivo
(CSS e JS embutidos). Serve para anexar em e-mail ou abrir sem internet. **Não é o arquivo
publicado** — quem vai ao ar é o `index.html`. Se editar o site, veja "Como regerar a cópia".

Arquivos antigos (design anterior, versão com a frase de convite, fotos originais em alta)
foram movidos para `../site-arquivo/` — fora desta pasta, para não subirem por engano.

---

## Como ver localmente antes de publicar

```powershell
# dentro da pasta site/
powershell -ExecutionPolicy Bypass -File serve.ps1
# acesse http://localhost:8080   (Ctrl+C para parar)
```

Abrir o `index.html` com duplo clique também funciona, mas o servidor local é mais fiel
ao que acontece na hospedagem.

---

## Publicar no GitHub Pages (passo a passo)

Há dois caminhos. **A Opção A não exige instalar nada** e é a recomendada para a
primeira publicação. A Opção B (Git) é mais prática para atualizar depois.

### 1. Criar a conta e o repositório no GitHub

1. Crie a conta em <https://github.com> (se ainda não tiver).
2. Clique em **New repository** (botão verde, ou o `+` no topo direito).
3. **Repository name:** `site` (ou `mullercapital`).
4. Visibilidade: **Public** — o GitHub Pages gratuito exige repositório público.
   Isso torna os *arquivos* visíveis; o site ficaria público de qualquer forma.
5. **Não** marque "Add a README file" — a pasta já tem um.
6. **Create repository**.

---

### Opção A — Upload pelo navegador (sem instalar nada)

Na página do repositório recém-criado:

1. Clique em **uploading an existing file** (link no meio da tela). Se o repositório
   já tiver arquivos, use **Add file → Upload files**.
2. Abra a pasta `site/` no Explorer, selecione **tudo** com `Ctrl+A` e arraste para
   a área de upload do navegador.
3. Espere as barras de progresso terminarem (as fotos demoram um pouco).
4. Em **Commit changes**, escreva `Primeira versão do site` e clique em
   **Commit changes**.

**Confira se o arquivo `.nojekyll` subiu.** O Windows esconde arquivos que começam
com ponto, então ele pode ficar de fora. Na lista de arquivos do repositório, se não
aparecer `.nojekyll`:

- Clique em **Add file → Create new file**
- Nome do arquivo: `.nojekyll` (deixe o conteúdo vazio)
- **Commit changes**

Mesma checagem vale para o `CNAME` — sem ele o domínio próprio não funciona.

---

### Opção B — Git (melhor para atualizar depois)

Instale o Git:

```powershell
winget install --id Git.Git -e
```

Feche e reabra o terminal. Configure sua identidade:

```powershell
git config --global user.name "Lucas Müller"
git config --global user.email "lucas11muller@gmail.com"
```

Dentro da pasta `site/`:

```powershell
git init
git add .
git commit -m "Primeira versão do site"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/site.git
git push -u origin main
```

Na primeira vez o Git abre o navegador pedindo login do GitHub — autorize.

---

### 2. Ligar o GitHub Pages

No repositório: **Settings → Pages**

- **Source:** `Deploy from a branch`
- **Branch:** `main` · **Folder:** `/ (root)` → **Save**

Em 1–2 minutos o site fica no ar em `https://SEU_USUARIO.github.io/site/`.

### 3. Apontar o domínio mullercapital.net (Squarespace)

#### 3a. Primeiro no GitHub

O arquivo `CNAME` já está na pasta com o domínio, então o GitHub deve detectá-lo sozinho.
Confirme em **Settings → Pages → Custom domain** que aparece `mullercapital.net`.
Se estiver vazio, digite `mullercapital.net` e clique em **Save**.

> A ordem importa: o GitHub recomenda cadastrar o domínio **antes** de mexer no DNS.

#### 3b. Depois no Squarespace

> ### ⚠️ NÃO APAGUE OS REGISTROS DE E-MAIL
> O endereço `lmuller@mullercapital.net` roda no **Google Workspace** e depende destes
> registros, que já existem no domínio:
>
> - **MX** → `aspmx.l.google.com`, `alt1`…`alt4.aspmx.l.google.com`
> - **TXT** → `v=spf1 include:_spf.google.com ~all`
>
> Se você apagar qualquer um deles, **seu e-mail para de funcionar**. Eles não têm
> nenhuma relação com o site — adicionar os registros A abaixo não os afeta.
>
> Antes de começar, tire um print da tela de DNS. Se algo quebrar, dá para voltar.

1. Acesse <https://account.squarespace.com/domains>
2. Clique no domínio **mullercapital.net**
3. No painel lateral, clique em **DNS**
4. Pode ser pedida a senha ou o código de dois fatores — confirme e clique em **Continue**

**Não há nada para remover.** Hoje o domínio não tem nenhum registro **A** na raiz nem
`www` configurado — ele simplesmente não aponta para nenhum site. Você só vai adicionar.

(Se por algum motivo aparecer um registro **A** com nome `@` apontando para
`198.185.159.x` / `198.49.23.x`, ou um **CNAME** `www` para `ext-cust.squarespace.com`,
são padrões do Squarespace e aí sim precisam ser apagados — eles conflitam com o GitHub.)

**Adicione os 4 registros A do GitHub.** Clique em **Add record** e preencha:

| Type | Name | Data              |
|------|------|-------------------|
| A    | @    | 185.199.108.153   |
| A    | @    | 185.199.109.153   |
| A    | @    | 185.199.110.153   |
| A    | @    | 185.199.111.153   |

Os quatro são obrigatórios — são servidores redundantes do GitHub, não alternativas.
Deixe o **TTL** no padrão (4 horas).

**Adicione 1 registro CNAME** para o `www`:

| Type  | Name | Data                    |
|-------|------|-------------------------|
| CNAME | www  | `SEU_USUARIO.github.io` |

Troque `SEU_USUARIO` pelo seu usuário do GitHub. É `usuario.github.io` — **sem** o nome
do repositório no final.

#### 3c. Ativar HTTPS

Volte em **Settings → Pages** no GitHub e marque **Enforce HTTPS**.
A opção fica cinza até o DNS propagar (normalmente minutos, às vezes até 24h).
O certificado é gratuito e automático.

### 4. Conferir se está no ar

- Abra `https://mullercapital.net` numa aba anônima (evita cache).
- Teste no celular.
- Cole o link no WhatsApp e veja se aparece título, descrição e foto.
- **Mande um e-mail de teste para `lmuller@mullercapital.net`** e confirme que chegou.

Se aparecer erro 404 logo depois de publicar, espere 2 minutos e recarregue —
o GitHub leva um instante para montar o site.

Para checar se o DNS já propagou, rode no PowerShell:

```powershell
Resolve-DnsName mullercapital.net -Type A
```

Deve responder com os quatro endereços `185.199.10x.153`. Enquanto aparecerem os
antigos (`198.185.x` do Squarespace), ainda não propagou — é só esperar.

---

## Publicar alterações depois

**Se usou a Opção A (navegador):** repita o *Add file → Upload files* com os arquivos
que mudaram. O GitHub substitui os antigos automaticamente.

**Se usou a Opção B (Git):** dentro da pasta `site/`:

```powershell
git add .
git commit -m "descrição da mudança"
git push
```

Nos dois casos o site atualiza sozinho em ~1 minuto. Se não vir a mudança,
force o recarregamento com `Ctrl+Shift+R`.

> **Nunca envie a pasta `../site-arquivo/`.** Ela está fora da pasta `site/` de
> propósito: guarda a versão antiga do site e a versão com a frase de convite.
>
> A pasta `_arquivo/` (dentro de `site/`) também não sobe — ela está no `.gitignore`.
> É onde ficam os backups. O anterior à reformulação está em
> `_arquivo/backup-2026-09-21/`: se algo der errado, é só copiar os arquivos de volta.
> Se estiver publicando pelo navegador (Opção A), **não arraste `_arquivo/`** junto —
> o `.gitignore` só protege quem usa Git.

---

## Os dois idiomas

O site é **português por padrão**, com um botão `🌐 EN` no fim do menu. As páginas em
inglês ficam em `en/` e compartilham o mesmo CSS, o mesmo JS e as mesmas fotos.

| Português | Inglês |
|-----------|--------|
| `index.html` | `en/index.html` |
| `operacao-brasil.html` | `en/brazil-operations.html` |
| `gestao.html`, `ia.html`, `artigos/` | *sem versão em inglês* |

**Só a frente internacional é bilíngue, de propósito.** Quem compra palestra, treinamento
ou Diagnóstico de Gestão é empresa brasileira e lê português; traduzir essas páginas
dobraria o trabalho de manutenção sem trazer ninguém. Nas páginas que não têm par em
inglês, o botão `EN` leva para a home em inglês.

### Três coisas que não podem ser esquecidas numa página em inglês

1. **`<html lang="en">`** — é isso, e só isso, que faz o `js/main.js` trocar as mensagens
   do formulário ("Enviando..." → "Sending..."). Não existe nenhuma outra configuração.
2. **Caminhos com `../`** — de dentro de `en/`, o CSS é `../css/styles.css?v=6`,
   o JS é `../js/main.js` e as fotos são `../assets/...`.
3. **O par de `hreflang`** — as duas páginas do par apontam uma para a outra no `<head>`,
   e o par entra no `sitemap.xml`. Sem isso o Google trata as duas como conteúdo duplicado.

> Os **nomes dos campos** do formulário em inglês continuam em português
> (`nome`, `empresa`, `email`, `interesse`, `mensagem`) de propósito: é o mesmo Formspree,
> e assim o e-mail chega sempre no mesmo formato, venha de onde vier. Só os rótulos
> na tela mudam.

### Se um dia quiser traduzir o site inteiro

Não há build: cada página em inglês é um arquivo HTML separado, e **toda alteração passa
a ser feita duas vezes**. Isso é tranquilo com 2 páginas e vira um problema com 20.
Se chegar a esse ponto, o caminho é um gerador de site estático — não mais arquivos soltos.

---

## O que personalizar

### Fotos

Substitua os arquivos em `assets/` mantendo **exatamente** estes nomes:

| Arquivo                     | Foto                                        | Onde aparece             |
|-----------------------------|---------------------------------------------|--------------------------|
| `assets/lucas.jpg`          | Headshot profissional (retrato)             | Topo / hero + compartilhamento |
| `assets/palestra-office.jpg`| Palestra no escritório ("comprador B2B")    | Galeria (destaque)       |
| `assets/midia-globo.jpg`    | Entrevista na TV Globo                      | Galeria (selo "Na mídia")|
| `assets/palestra-fesp.jpg`  | Palestra na FESP                            | Galeria                  |
| `assets/palestra-3.jpg`     | Palestra para plateia                       | Galeria                  |
| `assets/palestra-4.jpg`     | Workshop in-company                         | Galeria                  |
| `assets/india-campo.jpg`    | Visita de campo na Índia                    | Galeria                  |
| `assets/muller-capital.png` | Logo Muller Capital                         | Rodapé                   |

As fotos já foram otimizadas para web (máx. 1600px de largura, ~1,2 MB no total).
Os originais em alta resolução estão em `../site-arquivo/assets-originais/`.
Se trocar alguma foto por uma muito grande (> 1 MB), reduza antes — o site fica mais lento.

Se um arquivo faltar, o site continua funcionando (no topo aparece um marcador "LM").

### Artigos

Os artigos ficam em `artigos/`. Cada um é um arquivo HTML independente.

```
artigos/
├── index.html                    # lista de todos os artigos
└── preparacao-negociacao.html    # um artigo
```

**Para publicar um artigo novo:**

1. Duplique `artigos/preparacao-negociacao.html` e renomeie
   (use nome curto, minúsculo, com hífens — vira o endereço da página)
2. No `<head>`, troque `title`, `description`, `canonical` e as tags `og:`
3. Troque o `<h1>`, o `<p class="post-lead">` e o conteúdo de `<div class="post-body">`
4. Adicione um bloco `<li class="artigo-item">` em `artigos/index.html`
5. Adicione uma entrada em `sitemap.xml`

> A home **não lista os artigos**. Ela leva para `/artigos/` pelo menu e pelo terceiro
> quadro da faixa que vem logo depois do bloco de Operação no Brasil. Não é preciso copiar
> nada para o `index.html` — publicar em `artigos/index.html` já basta.
>
> Os artigos são só em português e **não têm versão em inglês**. O botão `EN` deles
> leva para a home em inglês.

**Estilos disponíveis dentro de `.post-body`:** `<h2>`, `<h3>`, `<p>`, `<ul>` (vira lista com ✓),
`<ol>` (vira lista numerada 01, 02, 03), `<blockquote class="post-quote">` e `<strong>`.

#### Artigos em PDF

Um PDF sozinho posiciona mal no Google: não tem título de verdade, é ruim no celular
e não tem botão levando aos seus serviços. Por isso **cada PDF ganha uma página HTML na
frente dele** — é essa página que aparece na busca; o PDF fica como download.

```
materiais/negociacao-internacional.pdf   ← o arquivo
artigos/negociacao-internacional.html    ← a página que o Google indexa
```

**Passo a passo:**

1. Coloque o PDF em `materiais/` (nome minúsculo, sem acento, com hífens)
2. Duplique `artigos/modelo-material.html` e renomeie
3. Preencha tudo que está entre `[COLCHETES]`
4. **Troque `robots` de `noindex, nofollow` para `index, follow`** — sem isso a página
   não entra no Google
5. Descomente o grupo "Materiais para download" em `artigos/index.html` e adicione o item
6. Adicione a URL da **página HTML** (não a do PDF) em `sitemap.xml`

> ⚠️ **Confira cada PDF antes de subir.** O repositório é público. Nome de cliente,
> margem, dado interno de terceiro — nada disso pode ir. Depois de publicado, apagar
> não desfaz: o arquivo continua no histórico do Git.

#### Artigos do LinkedIn

O grupo "Publicado no LinkedIn" existe comentado em `artigos/index.html`.

Vale saber o custo: todo o ganho de busca de um artigo no LinkedIn fica com o
**linkedin.com**, não com o seu domínio — e o link tira o visitante do seu site.
Se o texto é seu, republicá-lo aqui como artigo HTML rende muito mais.
Use o grupo do LinkedIn como prova social, não como biblioteca principal.

> **Sem datas de propósito.** Um artigo com data de um ano atrás parece abandonado.
> Sem data, o conteúdo continua atual enquanto for útil.

### Material gratuito com captura de e-mail

> ### ⚠️ NÃO COLOQUE O ARQUIVO NESTE REPOSITÓRIO
> O repositório é **público** (exigência do GitHub Pages gratuito). Qualquer PDF aqui
> fica acessível por link direto — em `mullercapital.net/...` e no próprio github.com —
> e o Google indexa o arquivo. Um formulário em JavaScript na frente dele **não protege nada**:
> basta ver o código-fonte da página.

Para ter captura de e-mail de verdade, o arquivo precisa ficar numa plataforma de e-mail,
que só envia depois do cadastro:

1. Crie conta grátis em **Brevo** (<https://brevo.com>) ou **MailerLite** — o plano gratuito
   do Brevo cobre contatos ilimitados e 300 e-mails/dia.
2. Suba o PDF lá e monte um formulário de cadastro.
3. Configure o e-mail automático que entrega o arquivo.
4. Substitua o botão do bloco `.post-cta` em `artigos/index.html` pelo formulário
   (ou por um link para a landing page da plataforma).

**Não use o Formspree para isso:** são só 50 mensagens/mês, compartilhadas com o formulário
de contato, e ele não entrega arquivos nem gerencia lista/descadastro.

**LGPD:** ao coletar e-mails você vira controlador de dados. É preciso ter política de
privacidade, caixa de consentimento (não pré-marcada), finalidade declarada e forma de
excluir os dados a pedido. As plataformas acima já cuidam de consentimento e descadastro,
mas a página de política de privacidade é sua responsabilidade.

### Formulário de contato

O formulário envia via **Formspree**: a mensagem chega direto em
`lmuller@mullercapital.net` sem o visitante sair da página.

**Onde estão os formulários:** são dois, com o mesmo endpoint — um em `index.html`
(português) e um em `en/index.html` (inglês). Se trocar o endereço do Formspree,
troque nos dois.

**Como está ligado:** a única coisa que define o destino é o `action` do formulário:

```html
<form class="contact-form" id="contact-form" action="https://formspree.io/f/xoeqajvz" method="POST">
```

O JavaScript decide sozinho o que fazer:

- `action` começando com `https://` → envia via AJAX e mostra a confirmação na página
- `action` começando com `mailto:` → abre o app de e-mail do visitante (modo antigo)

Para voltar ao modo antigo, é só trocar o `action` de volta para
`mailto:lmuller@mullercapital.net` (e devolver `method="post" enctype="text/plain"`).

**Plano gratuito do Formspree:** 50 mensagens por mês, formulários ilimitados,
filtro de spam e histórico de 30 dias no painel.

> ⚠️ No plano gratuito o painel guarda as mensagens por **apenas 30 dias**.
> O e-mail que você recebe é a cópia permanente — não apague.
> Passando de 50 mensagens/mês, o Formspree para de aceitar até virar o mês
> (planos pagos começam em US$ 10/mês para 1.000 mensagens).

**Proteção anti-spam:** o formulário tem um campo invisível (`_gotcha`) que pessoas não
veem e robôs preenchem. Se vier preenchido, a mensagem é descartada em silêncio.
O Formspree também reconhece esse nome de campo nativamente. **Não remova esse bloco.**

### Textos, preços e números

Cada frente tem o seu arquivo, e dentro dele os comentários
(`<!-- ===== SERVIÇOS ===== -->`, etc.) marcam cada bloco:

| O que você quer mudar | Arquivo |
|------------------------|---------|
| Frase de abertura, números de topo, "Sobre" | `index.html` |
| Passos do BOT, formas de entrada, curva de honorários, terreno regulatório | `operacao-brasil.html` |
| Preço do Diagnóstico, BRIO, palestras, treinamentos | `gestao.html` |
| Qualquer um dos acima, em inglês | o arquivo equivalente em `en/` |

#### Operação no Brasil — o que provavelmente vai mudar primeiro

- **Os três passos** (Market Review → Build → Operate &amp; Transfer) estão na `<ol class="ia-list">`.
  Nenhum tem preço na tela: o valor sai do Market Review, caso a caso.
- **A curva de honorários** é o bloco `<figure class="curve">`. Cada ano tem duas barras, e a
  altura é o `--h` no `style`. Se mudar o desenho comercial, mude as alturas junto —
  e a linha `.curve-note` já avisa que o gráfico é ilustrativo.
- **O terreno regulatório** (`<ul class="terreno">`) cita ANVISA, MAPA/SIF, rotulagem, registro
  de capital estrangeiro e GACC. **Confirme com o escritório jurídico antes de tratar
  qualquer prazo como compromisso** — a nota abaixo da lista diz exatamente isso ao visitante.
- **A prova** não nomeia a empresa, por confidencialidade. Se um dia houver autorização
  para nomear, é o bloco `<section id="prova">` — e o mesmo em `en/brazil-operations.html`.

> ⚠️ **Sobre o papel:** o site diz **administrador** e **procurador residente** — não
> "advogado" nem "consultor jurídico". No Brasil "advogado" é título registrado na OAB;
> usar essa palavra no site seria impreciso e arriscado. O trabalho jurídico é dos
> escritórios parceiros, e o bloco `.nota` da seção "O nosso papel" deixa isso explícito.
> **Não troque esses termos.**

#### Diagnóstico de Gestão

É a porta de entrada comercial da frente brasileira: faixa navy no topo da seção Serviços,
com preço na tela. Fica em `gestao.html`, no bloco `<div class="diagnostico" id="diagnostico">`.

- **Preço:** `R$ 43.900` — dentro de `<span class="diag-price">`
- **Reembolso:** a linha em dourado (`class="diag-meta-hi"`) diz que 100% do valor é
  reembolsável caso vire Projeto. É o argumento que transforma o valor em antecipação
  em vez de despesa — se mudar a política comercial, mude esta linha junto.
- Para tirar o preço da tela, troque o conteúdo de `.diag-price` por `Sob consulta`
  e apague o `<span class="diag-price-unit">`.

#### Método BRIO — duas vertentes

Fica em `gestao.html`. O BRIO aparece em duas colunas com uma espinha de letras no meio: à esquerda a leitura
original (mentoria de líder: Brilhante, Resiliente, Inovador, Obsessivo), à direita a
aplicação na empresa (**B**ase, **R**esultado, **I**nstrumentos, **O**peração).

Cada linha é um `<div class="brio-row">` com três filhos: a letra, o lado esquerdo e o
lado direito. No celular as colunas empilham e a etiqueta "No líder" / "Na empresa"
aparece em cada lado — é o `.brio-side-tag`, que fica escondido no desktop.

> Se mexer na altura do círculo da letra (hoje 64px) ou no `padding` da linha (26px),
> ajuste também `.brio-row::before/::after` no CSS — são os dois segmentos da linha
> vertical, cortados exatamente em volta do círculo.

---

## Como regerar a cópia de arquivo único

Depois de editar `index.html`, `css/styles.css` ou `js/main.js`, rode isto na pasta `site/`
para atualizar o `lucas-muller-publico.html`:

```powershell
$root = $PWD.Path
$utf8 = New-Object System.Text.UTF8Encoding($false)
$html = [System.IO.File]::ReadAllText("$root\index.html", [System.Text.Encoding]::UTF8)
$css  = [System.IO.File]::ReadAllText("$root\css\styles.css", [System.Text.Encoding]::UTF8)
$js   = [System.IO.File]::ReadAllText("$root\js\main.js", [System.Text.Encoding]::UTF8)
$antes = $html.Length
$html = $html.Replace('<link rel="stylesheet" href="css/styles.css?v=6" />', "<style>`n$css`n  </style>")
$html = $html.Replace('<script src="js/main.js"></script>', "<script>`n$js`n  </script>")
if ($html.Length -le $antes) { "ERRO: nada foi substituido - confira o ?v= do link do CSS" }
else { [System.IO.File]::WriteAllText("$root\lucas-muller-publico.html", $html, $utf8); "OK" }
```

> ⚠️ O `?v=` está escrito dentro do script. Se você subir o número do cache-buster
> no `index.html` (de `?v=6` para `?v=7`), **troque também aqui** — senão o script
> não acha o link, não embute o CSS e a cópia sai sem estilo. A linha do `if` acima
> avisa quando isso acontece.

A cópia de arquivo único é da **home apenas**. As páginas `operacao-brasil.html`,
`gestao.html`, `ia.html`, as versões em inglês e os artigos não entram nela — ela existe
para anexar em e-mail, não para levar o site inteiro.

---

## Depois de publicar

- **Google Search Console** (<https://search.google.com/search-console>): adicione
  `mullercapital.net`, valide a propriedade e envie `https://mullercapital.net/sitemap.xml`.
  Acelera bastante o aparecimento no Google.
- **Teste o compartilhamento**: cole o link no WhatsApp/LinkedIn e confirme que aparece
  título, descrição e a foto.
- **Teste no celular** — mais da metade das visitas virá de lá.

## Contato configurado no site

- E-mail: lmuller@mullercapital.net
- WhatsApp: +55 41 98411 7807
- LinkedIn: linkedin.com/in/losmuller
