# `sites/` — sites que não são apps

## `lorenabraganca/` → www.lorenabraganca.com.br

O site pessoal da Lorena. Ele não deve citar nenhum app deste repositório:
ela pediu isso com todas as letras.

É uma página de captação em HTML puro e sem build: dá para abrir o
`index.html` direto no navegador. Desde 31/10 ela ocupa o lugar do antigo
"em breve, novidades por aqui" (o pedido de não dar spoiler acabou com ele).

**A cara é a do post dela** — "Eu construo a ferramenta pro seu negócio",
fundo grafite, verde-limão e cartões arredondados. As cores foram medidas no
pixel da arte que ela mandou: fundo `#0F1115`, limão `#C8F26B`, cartão
`#181B21`, borda `#262A32`. A `previa.jpg`, o ícone e o `404.html` seguem
as mesmas. O Instagram dela nesta página é o **@lo_braganca**.

### 01/12: a página no modelo do lamounier.studio

Ela pediu: "tem que ser igual a https://lamounier.studio/, só que com a minha paleta e logo".
Veio de lá a estrutura e o jeito: faixas escuras (grafite `#0F1115`) alternando com claras
(`#F3F4EE`), Bricolage Grotesque nos títulos e Space Mono nos rótulos com ponto aceso, título
grande com a segunda frase em limão, painel "ao vivo" no topo, "Onde vaza" com o extrato,
7 cartões numerados, a vitrine (site + gestão), o método numa linha que acende ao rolar
(`#passos`), trabalho selecionado, o diagnóstico, o pedido de orçamento no fim (`#orcamento`,
como o "Comece pelo mapa" deles), rodapé grafite e os dois botões flutuantes (WhatsApp +
proposta). Nada do texto, dos clientes ou dos casos deles foi copiado: o conteúdo é dela.
As seções escuras só trocam as variáveis (`.escuro`), e o diagnóstico e o orçamento se pintam
sozinhos — mexeu numa cor, mexa na variável, não na peça.

### O diagnóstico, que termina no WhatsApp — e agora fica gravado

Sete perguntas, uma por vez. Quatro valem de 0 a 3 pontos (onde ficam as
informações, se sabe os números do mês, tempo perdido, se a empresa anda sem
ela) e viram um índice de 0 a 100. Ramo, equipe e objetivo só vão para a
conversa e para a sugestão de serviço.

Ele grava em etapas que caem no mesmo registro (o id nasce no navegador):

1. **"inicio" — nome, WhatsApp e empresa, ANTES das perguntas** (pedido dela,
   31/10). O aviso vai para o celular dela aqui ("Ana · Studio Ana começou o
   diagnóstico"), então o contato chega mesmo de quem desiste no meio. No /adm
   essa pessoa aparece como "não terminou", e o "Chamar" fala que ela começou.
2. **"resultado"** — respostas, índice e nível, no mesmo registro, sem segundo
   aviso. "Refazer" é a mesma pessoa: substitui o resultado, não cria outro.

A etapa antiga "contato" (contato DEPOIS do resultado, de 01/11) segue aceita
por `api/diagnostico.mjs`, para quem estiver com a página velha aberta.

A página **não fala com o banco**: manda para `/api/diagnostico` e não espera
resposta. Se o servidor ou o banco estiverem fora, a pessoa não percebe e o
WhatsApp abre igual — o que se perde é só a linha no /adm.

O número que recebe a mensagem fica na constante `WHATSAPP` do `index.html` —
`5531971473162`, confirmado por ela em 31/10. É o mesmo do suporte do Ei.

### O pedido de orçamento da página inicial (21/11)

Ela pediu a página "mais intuitiva, inteligente e de alto padrão", para a pessoa pedir
orçamento contando a tarefa que repete (o mesmo assunto do carrossel e do Reel de
20/11), e dizer que ela faz site integrado à gestão. A inicial ganhou:

- **Topo novo**: "Me conta a tarefa que você repete. Eu transformo numa ferramenta."
- **01 · Pedido de orçamento** (`#orcamento`): 4 passos. A pessoa escreve a tarefa e,
  enquanto escreve, a página reconhece a tarefa por palavras (lista `IDEIAS` no fim do
  `index.html`, sem IA paga: escolha dela) e mostra a ferramenta, com o "hoje" e o
  "com ela". Depois o tempo (a conta do carrossel: min × vezes por semana × 50) e o
  que mais quer; no fim nome e WhatsApp. Vai para `api/formulario.mjs` como
  `orcamento` e aparece no /adm em Formulários de clientes; o aviso no celular já traz
  a tarefa.
- **02 · Site integrado à gestão** (`#integrado`).
- O diagnóstico continua, agora como 05. O botão fixo do celular leva ao orçamento.

### `/planilhas` — sistemas e planilhas sob medida (10/12)

Página própria, em `planilhas/index.html`, versão CLARA (fundo `#FAFAF6`, verde `#1D7A4C`
e limão `#C6F432`). Pedidos dela, em ordem: vender planilhas; depois "não quero preços nem
modelos, quero que a pessoa entre em contato e me fale o que precisa"; depois "ênfase nos
sistemas", "muitas animações", "para me conhecer, acessar o @lo_braganca" e "botão para o
WhatsApp (31) 97147-3162".

- **Sem preço e sem catálogo.** Não volte a pôr lista de planilhas com valor.
- Diagnóstico de 7 perguntas (sistema online / Google Sheets / Excel) que só recomenda o
  caminho e abre o WhatsApp com o resumo. Este NÃO grava em `/api/diagnostico`: é outro
  diagnóstico, só no navegador.
- "Me conte a sua ideia" (texto livre) também vai direto para o WhatsApp.
- A seção "Quem vai criar o seu sistema" usa a `/foto.jpg` da raiz.
- Rodapé com a assinatura padrão dela (L. limão, "Site criado por Lorena Bragança",
  botões redondos de WhatsApp e Instagram).
- **Mesmo dia, à noite: "o site ficou muito simples".** Refeita na linguagem da inicial
  (Plus Jakarta + Figtree + Instrument Serif itálico + Space Mono, limão `#C8F26B`, faixas
  grafite alternadas). Ganhou partes interativas: a demonstração do topo com abas que trocam
  sozinhas (agenda, estoque, equipe, vendas), o "antes e depois" de arrastar (caderno x
  sistema), o bento escuro com gráfico vivo e avisos que trocam, e o **"Monte o seu
  sistema"**: a pessoa liga as partes (lista `MODS` no script) e a tela se monta; o botão
  leva ao WhatsApp com a lista escolhida. Não volte para o visual simples.

### Formulários de clientes: o `/pousadamare` (19/11)

Um formulário de diagnóstico feito para um cliente só, numa página dele, fora do
Google (`noindex`). O primeiro é o da Pousada Maré, com as perguntas que ela
mandou em 19/11. A paleta é a dela, nas cores claras da lead page, com a logo da
pousada no topo (`pousadamare/logo-mare.png`, recortada do print que ela mandou).
A logo vai com endereço completo (`/pousadamare/logo-mare.png`): aberta sem a barra
no fim, a página procurava a imagem na raiz e ela não aparecia (19/11). As perguntas ficam numa lista no começo
do script da página: mudar uma pergunta é mudar uma linha.

- Uma pergunta por tela (pedido dela, 19/11 à tarde), com Voltar e Próxima; pergunta
  de marcar uma opção passa sozinha. No fim, a tela de agradecimento.
- Cada "Próxima" já salva no servidor o que foi respondido (`concluido: false`): no
  /adm aparece como "respondendo". O aviso no celular dela só sai quando a pessoa
  toca em Enviar. Tudo fica também no aparelho de quem responde, para continuar
  depois de onde parou; enviar de novo atualiza a mesma resposta (não duplica).
- `api/formulario.mjs` grava em `form:<id>` (fila `forms`), 2 anos como o contato,
  e manda o aviso para o celular dela ("Nova resposta · Pousada Maré").
- No /adm, aparece em **Diagnósticos > Formulários de clientes**; o aviso abre
  direto ali (`/adm/#formularios`).
- **Cliente novo**: uma linha em `FORMULARIOS` (`api/_lib.mjs`) e em
  `PAGINAS_DE_CLIENTES` (`adm/index.html`), e uma cópia da pasta `sinalverde/` com
  as perguntas dele (essa já tem o "se" genérico: pergunta que só aparece conforme
  outra resposta). Mexeu no /adm: suba a `VERSAO_DA_TELA`.
- `/sinalverde` (19/11): Sinal Verde Veículos, @sinalverde_veiculos. A logo é branca
  sobre fundo escuro, então vai recortada com o próprio fundo, num cartão arredondado. O servidor
  recusa formulário que não está na lista.

### O `/adm` e o servidor (`api/`)

**A tela do /adm tem versão** (`VERSAO_DA_TELA`, em `adm/index.html` E em
`api/adm.mjs`): mexeu na tela, mude as duas, juntas. O app da tela inicial do
iPhone guardava a tela velha e só atualizava os números (19/11: ela fechou e abriu
e a parte nova não aparecia); quando o servidor diz outra versão, a tela se
recarrega sozinha, uma vez.

`/adm` é a lista de quem fez o diagnóstico, só dela: senha, números no topo,
botão "Chamar" (abre a conversa já começada) e "Já falei com essa pessoa".
Fica fora do Google (`noindex`) e sem link em lugar nenhum.

**A senha é pedida uma vez por aparelho** (ela pediu, 01/11). O passe vai por
dois caminhos, e qualquer um basta: um cookie gravado pelo servidor (`HttpOnly`,
`SameSite=Lax`, 180 dias) e uma cópia no `localStorage`, mandada no cabeçalho.
Os dois se renovam a cada abertura. Só pede de novo depois de 6 meses sem abrir,
em "Sair", ou se `ADMIN_SENHA` mudar.

Por que dois: só com o cookie, no app de tela inicial do iPhone dela, a senha
"não fazia nada" — passava, o cookie não voltava na chamada seguinte, e a tela
caía de novo na senha, vazia e sem erro. Reproduzido no teste apagando o cookie
a cada resposta (cuidado: o Playwright guarda o cookie sozinho no `route.fetch`;
tirar o `Set-Cookie` da resposta não basta, tem de `clearCookies()`). Se nem a
cópia for guardada, a tela agora diz "a senha está certa, mas este celular não
guardou o login", em vez de nada.

O app da tela inicial e o Safari guardam login separado: entrar num não entra
no outro. A tela de senha tem um campo de usuário invisível: sem ele, o iPhone
não oferece "Salvar senha" no Chaveiro.

Tudo passa pelas funções da Vercel em `api/` — `diagnostico.mjs` (público),
`adm.mjs` (com o passe que a senha gera) e `_lib.mjs`
(o "_" faz a Vercel não publicá-lo). São **`.mjs` de propósito**: a raiz do
repositório tem `"type": "module"`, e um `.js` aqui seria lido de um jeito ou
de outro conforme quem olhasse. O teste local pegou isso antes de subir.

Precisam de duas coisas ligadas na Vercel:

| O quê | Onde |
|---|---|
| o banco | aba **Storage** do projeto > Upstash (Redis) > conectar ao projeto. A Vercel cria sozinha as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` (o código aceita qualquer prefixo, `*_REST_API_URL`/`*_REST_API_TOKEN`, e nunca a de só leitura) |
| `ADMIN_SENHA` | Settings > Environment Variables. É a senha do /adm, escolhida por ela; trocá-la desloga todo mundo |

Sem elas, as funções respondem 503 dizendo o que falta, e o /adm mostra isso
na tela. Variável nova só vale depois de uma nova publicação (Redeploy).

### As visitas, contadas pela própria página

Ela quis ver no /adm quantas visitas a página teve (31/10). O painel de visitas
da Vercel não deixa outro programa ler os números no plano grátis, então a
página principal e o portfólio avisam `/api/visita` a cada abertura: um contador
por dia e um HyperLogLog por dia ("pessoas diferentes", sem guardar quem é),
nos dias de **São Paulo** — no fuso do servidor, a visita das 22h cairia amanhã.
Guardados 100 dias. Sem cookie: só um número aleatório no `localStorage`.

Quem já entrou no /adm naquele navegador (ela) não conta, nem robô que roda
JavaScript (o de prévia de link do WhatsApp nem roda, então nunca chega). O
/adm mostra hoje / 7 / 30 dias, o gráfico de 14 dias e quantos, de quem
visitou, fizeram o diagnóstico. Se a conta das visitas falhar, a lista de
pessoas aparece mesmo assim.

O botão **Atualizar** (no topo e no fim) sempre responde: "Atualizando…" e
depois "Nada novo" ou "2 novos", com a hora em segundos. Antes, sem novidade,
nada mudava na tela — e ela achou que o botão não funcionava.

### Política de privacidade e origem — para anunciar no TikTok (01/11)

**`/privacidade`** existe porque o TikTok exige política de privacidade em
página que coleta dado pessoal (e a LGPD também). O formulário do diagnóstico
e os rodapés apontam para ela. **O que ela promete o código cumpre** — mexeu
num, confira o outro:

- contato e respostas **vencem sozinhos em 2 anos** (`EX` no `SET` de
  `diag:<id>`; marcar "já falei" regrava com o prazo que faltava, não renova);
- **apagar quando a pessoa pedir**: botão "Apagar este contato" em cada cartão
  do /adm, com dois toques (`acao: "apagar"`, `DEL` + `ZREM`);
- visitas por 100 dias, sem cookie.

**A origem:** o link do anúncio leva `?origem=tiktok` (aceita também
`utm_source` e apelidos como `ig`, `tt`, `zap`); sem isso, vale o site de onde
a pessoa clicou (instagram, tiktok, google...). A marcação sai do endereço logo
ao abrir, para não ir junto quando alguém copia o link. Cada visita conta para a
própria origem (`origens:<página>:<dia>`, um hash). O **contato** fica com a
última origem que não foi "direto" nos 30 dias anteriores (`localStorage`): quem
viu o anúncio hoje e voltou amanhã digitando o endereço ainda conta para o
anúncio. O /adm mostra "veio do TikTok" no cartão e o quadro "De onde vieram",
com visitas e contatos por origem.

### O banco: Upstash (Redis), pela própria Vercel

**Não é o Supabase**: o plano grátis dela no Supabase já estava no limite de
projetos (01/11), e ela escolheu o banco grátis da Vercel em vez de pausar um
projeto antigo ou assinar o Pro. Vantagem que sobrou: nenhuma chave passa pela
mão dela — a Vercel liga o banco ao projeto e cria as variáveis.

O que fica lá, tudo pela API REST da Upstash (`/pipeline`), sem dependência:

| Chave | O quê |
|---|---|
| `diag:<id>` | um diagnóstico, em JSON (respostas, índice, nível, nome, WhatsApp, datas) |
| `diags` | a fila por data (sorted set; pontuação = quando nasceu) — é dela que sai a lista do /adm |
| `negocio:<id>`, `negocios` | o funil de vendas: um negócio em JSON e a fila por data (ver "O funil e os projetos") |
| `push` | os celulares inscritos para o aviso (hash: endereço → inscrição) |
| `config:vapid` | o par de chaves das notificações; a parte privada nunca sai do servidor |
| `visitas:<página>:<dia>`, `unicos:<página>:<dia>` | visitas e pessoas diferentes por dia (`inicio`, `portifolio`), por 100 dias; `visitas:<página>:total` desde o começo |

Ligado por ela em 01/11, pela aba Storage do projeto na Vercel.

As regras que o banco não impõe (WhatsApp `55` + DDD + número, índice de 0 a
100, textos curtos) estão em `api/diagnostico.mjs`, antes de gravar.

### O funil e os projetos (02/11)

Ela pediu uma área para gerir as propostas que chegam pela lead page, num funil,
e os contratos e projetos que saem dele. É o mesmo /adm (mesma senha, mesmo app
da tela inicial, agora chamado "Gestão"), com três telas: **Funil**, **Projetos**
e **Diagnósticos** (a lista de antes).

- **Etapas:** Novo contato → Em conversa → Proposta enviada → Negociando →
  Fechado, e Perdido. O botão do cartão passa para a etapa seguinte; "Fechou!"
  abre a ficha já em Fechado, para ela pôr forma de pagamento, recebido e contrato.
- **Quem deixa o contato na lead page entra sozinho em "Novo contato"**, com o
  MESMO id do diagnóstico (`negocioDoDiagnostico`, `SET NX`): chegar de novo não
  duplica, e o painel liga um ao outro sem campo extra. Os contatos de antes do
  funil aparecem numa faixa "ainda não estão no funil", com o botão de trazer
  (`acao: "importar"`).
- **Projetos** = os negócios em Fechado: situação (a fazer, em andamento,
  entregue), prazo, quanto já recebeu e o link do contrato (só `https://`).
- **"Para hoje"** lista o próximo passo que venceu (datas de São Paulo).
- Cada mudança de etapa, valor e recebido fica no histórico da ficha.
- **O servidor regrava o negócio inteiro** com o que chega em `acao: "negocio"`:
  quem chama manda todos os campos (`dadosDe()` no painel). Mandar só um campo
  apaga os outros.
- **Prazo de guarda:** quem virou cliente (Fechado) fica sem prazo — é o contrato
  dela. O resto some em 2 anos, como o contato do diagnóstico, que é o que a
  política de privacidade promete. Apagar um contato pelo Diagnósticos (pedido
  da pessoa) tira também do funil, a não ser que já seja cliente.

As regras de cada campo (texto curto, valor de 0 a 100 milhões, data
`AAAA-MM-DD`, WhatsApp com DDD) estão em `montarNegocio`, em `api/adm.mjs`.

### A notificação no celular (Web Push)

Ela escolheu o aviso no próprio /adm, sem app de terceiro. O /adm é um app
instalável (`adm/manifest.webmanifest` + `adm/sw.js`, escopo `/adm/`).
**No iPhone só funciona com o /adm salvo na Tela de Início e aberto por lá**
(regra da Apple) — a tela explica isso em vez de mostrar um botão que falha.

A cifra (RFC 8291) e a assinatura VAPID foram feitas à mão em `_lib.mjs`, com
o `crypto` do Node, para não ter dependência. Foram conferidas contra a
biblioteca de referência (`http_ece`): ela abre a mensagem, e recusa quando a
chave do aparelho é outra. O par de chaves VAPID nasce no primeiro uso e fica
em `config:vapid`; a parte privada nunca sai do servidor.

### O portfólio: `/portifolio`

Assim, com "i": é o endereço que ela pediu (01/11). A pasta `portfolio/`, com
a grafia certa, só redireciona para lá, para quem digitar da outra forma não
cair no 404.

Nove serviços em três frentes (gestão, ferramentas, presença digital) e
quatro trabalhos de verdade como exemplo, com foto de tela: a página com
diagnóstico, a página de lista de espera da mentoria, as capas dos destaques
e o post "Eu construo a ferramenta". As fotos de tela (`portifolio/*.jpg`)
foram tiradas das páginas reais; se uma delas mudar, a foto fica velha até
alguém tirar outra.

O portfólio usa endereços que começam na raiz (`/foto.jpg`, `/favicon.svg`):
abrir o arquivo direto no navegador não mostra a foto nem o ícone. Para ver
como fica, sirva a pasta: `python3 -m http.server` dentro de `lorenabraganca/`.

### TUDO o que está dentro de `lorenabraganca/` vai para o ar

Sem build, a Vercel publica a pasta inteira, arquivo por arquivo. Uma
anotação deixada lá dentro fica aberta em
`www.lorenabraganca.com.br/nome-do-arquivo`. Foi por isso que este LEIA-ME
saiu de lá: ele estava a um deploy de publicar o spoiler e o nome do outro
app. Anotação fica aqui, um nível acima.

E o repositório é **público**: o que entra num commit, mensagem incluída,
qualquer pessoa lê no GitHub, mesmo depois de apagado.

| Arquivo | Para quê |
|---|---|
| `index.html` | a página |
| `404.html` | endereço errado volta para o início, em vez da página 404 da Vercel, em inglês |
| `foto.jpg` | a foto dela, em preto e branco (402×467: a original que ela mandou era desse tamanho) |
| `previa.jpg` | a imagem que aparece quando o link é colado no WhatsApp e no Instagram (1200×630) |
| `favicon.svg` | o desenho do ícone. Os dois PNG saem dele |
| `favicon-32.png`, `icone-180.png` | o ícone de aba para navegador que não lê SVG, e o da tela inicial do iPhone |

### Onde publica

Num projeto **próprio** na Vercel, o `nuvem-lorena-lorenabraganca`
(endereço provisório `nuvem-lorena-lorenabraganca.vercel.app`), separado do
`ei-itabirito` e do `nuvem-lorena-4uiw` (este é do procurô), com o
Root Directory = `sites/lorenabraganca` e o Framework Preset = "Other".
O `vercel.json` da raiz é do outro app e não vale aqui.

Os três projetos se reconstroem a cada push na `ei-itabirito`, porque o
repositório não tem workspaces e a Vercel não sabe pular projeto não
afetado. É inofensivo. Não ponha "Ignored Build Step" para evitar isso: a
comparação é só com o commit anterior, e um push de vários commits pode
pular uma montagem necessária.

O DNS do domínio está na **GoDaddy** (nameservers `ns37`/`ns38.domaincontrol.com`),
não no registro.br. São dois registros: o A de `@` e o CNAME de `www`, com
os valores do cartão do domínio na Vercel.

### `/desafio2027` leva ao app do desafio (31/12)

A dona pediu o app do desafio nesse endereço. É um redirecionamento no `vercel.json`, e não
uma cópia: o app tem projeto e login próprios, e quem já entrou continua entrando. É provisório
(307) de propósito, para poder trocar o destino depois. O código do convite vem depois do `#` e
o navegador o leva junto. A página inicial continua sem citar o app.

### A prévia do link aponta para o domínio com www

`og:image`, `og:url` e o `canonical` usam `https://www.lorenabraganca.com.br/`.
Se o domínio principal na Vercel for o sem `www`, troque os três, ou a
prévia some no WhatsApp sem nenhum aviso.

### Os ícones e a prévia saem de desenho, não se editam à mão

Os dois PNG de ícone saem do `favicon.svg`. O primeiro `icone-180.png` foi
gerado de um `<img>` que não carregou: saiu um quadrado azul com o símbolo
de imagem quebrada, e nenhuma conferência de tipo ou de build pega isso.
Quem refizer: olhe o arquivo gerado antes de commitar.

## `instagram/` — capas dos destaques do @lolemos

Quatro capas com fundo preto, desenho de traço fino e claro e o sublinhado
amarelo do título do site embaixo: pessoa (sobre mim), estrela de quatro
pontas (novidades), câmera (bastidores) e balão (contato). Ficam fora de
`lorenabraganca/`, então não vão para o ar.

**É o estilo "B", escolhido por ela em 25/10 entre três.** A primeira versão,
de adesivos coloridos com contorno e estrelinha, ela achou infantil. A cor
fica só no sublinhado; não volte a pôr cor dentro do desenho.

```bash
cd /home/user/Nuvem-Lorena/sites/instagram
python3 gerar-capas.py && node gerar-png.mjs
```

Os SVG são a fonte; os PNG saem deles. Capa nova é uma entrada a mais em
`CAPAS`, no `gerar-capas.py`, e não um PNG feito à mão: é o mesmo cuidado
dos ícones do Ei, que já saíram de três fontes diferentes sem ninguém ver.

São de 1080×1920, o tamanho do story. O Instagram recorta o círculo do
destaque no meio da imagem, com a largura dela, por isso o desenho fica todo
no centro, longe das bordas.

## `marca/` — a logo "L" e a capa do WhatsApp

`fontes/` tem os desenhos; `node gerar.mjs` (dentro de `sites/marca`) faz os
PNG ao lado. Fora de `lorenabraganca/`, então não vão para o ar.

| Arquivo | Para quê |
|---|---|
| `whatsapp-perfil.png` | foto de perfil, 1080×1080: o L do favicon, centralizado e um pouco maior, porque o WhatsApp recorta em círculo |
| `whatsapp-perfil-escuro.png` | a mesma, com fundo escuro e L limão |
| `whatsapp-capa.png` | capa do perfil do WhatsApp Business, 1920×1080 (16:9). O WhatsApp não publica medida nem área segura; a mais citada é 1211×681, a mesma proporção. A foto de perfil pode cobrir a parte de baixo, então o texto termina em 63% da altura (medido) |

O L é o desenho do `lorenabraganca/favicon.svg`. Se o favicon mudar, mude
`fontes/whatsapp-perfil*.svg` junto e rode o gerador: logo que sai de duas
fontes diferentes é o defeito que o Ei já teve três vezes.

### `marca/video/` — o vídeo do anúncio do TikTok (01/11)

16 s, 1080×1920, MP4 H.264 com faixa de áudio muda (a música se põe no próprio
TikTok). Não é vídeo gravado: `anuncio-tiktok.html` desenha cada quadro com
`quadro(t)`, e `node gerar-video.mjs saida.mp4` fotografa 30 por segundo e
entrega ao ffmpeg. Abrir o HTML com `?ver` toca no navegador, para ver o ritmo.
`--quadros 2.6,8.9` tira só alguns quadros em PNG, para conferir.

Cenas: o gancho ("Sua empresa ainda vive de planilha e caderno?"), três dores,
a virada ("Eu construo a ferramenta pro seu negócio."), o medidor do
diagnóstico subindo a 72 e a chamada com o L e o endereço. O texto fica entre
x 80–940 e y 220–1480: à direita ficam os botões do TikTok e embaixo a legenda.
As cenas se cruzam e o primeiro quadro já tem texto — tela vazia é onde a
pessoa rola para o próximo vídeo. O MP4 não vai para o repositório (`.gitignore`).
