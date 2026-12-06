# Site de casamento — guia completo

Site estático (GitHub Pages) com banco de dados em tempo real (Firebase).
Custo: **R$ 0,00** — só o domínio, se quiser um.

---

## O que já vem pronto

| Recurso | Onde |
|---|---|
| Capa com contagem regressiva | `index.html` |
| Nossa história (linha do tempo) | `#historia` |
| Cerimônia e recepção, com link do mapa | `#quando` |
| Informações úteis (traje, hospedagem, transporte, crianças) | `#info` |
| Confirmação de presença por lista fechada, com famílias | `#confirmar` |
| Lista de presentes com PIX, com divisão em cotas | `#presentes` |
| Mural de recados com moderação | `#recados` |
| Galeria de fotos | `#galeria` |
| Perguntas frequentes | `#faq` |
| Área dos noivos, com senha | `admin.html` (menu ⋮ do site) |
| Convite interativo, com um link por família | `convite.html` |

---

## Os 4 arquivos que você vai mexer

| Arquivo | Serve para |
|---|---|
| `assets/js/convidados.js` | **Lista de convidados**, organizada por família |
| `assets/js/conteudo.js` | **Textos**: nomes, datas, locais, lista de presentes, chave PIX |
| `assets/css/tema.css` | **Visual**: cores, fontes, arredondamentos, textura |
| `assets/js/firebase-config.js` | **Conexão** com o banco de dados |

Todo o resto é a "máquina" do site — não precisa abrir.

---

## Passo 1 — Testar no seu computador

Abra o `index.html` no navegador. Ele já funciona em **modo demonstração**:
tudo é clicável, mas nada é salvo de verdade (fica só no seu navegador).
Uma tarja no topo avisa que está nesse modo.

---

## Passo 2 — Criar o banco de dados (Firebase)

1. Acesse <https://console.firebase.google.com> e clique em **Adicionar projeto**.
   Pode desativar o Google Analytics — não é necessário.
2. No menu lateral: **Criar** › **Realtime Database** › **Criar banco de dados**.
   - Local: `us-central1` (ou o mais próximo).
   - Comece em **modo bloqueado** (vamos colocar as regras certas no passo 4).
3. No menu lateral: **Criar** › **Authentication** › **Primeiros passos** ›
   ative o método **E-mail/senha**.
4. Ainda em Authentication, aba **Users** › **Adicionar usuário**:
   - **E-mail**: um e-mail só para isso, por exemplo `noivos@yanneejulio.com`.
     Não precisa existir de verdade — é só um identificador.
   - **Senha**: a senha que vocês vão digitar na Área dos noivos.
     Mínimo de 6 caracteres.

   Depois copie esse e-mail para `painel.email` em `assets/js/conteudo.js`.
5. Clique na engrenagem ⚙️ › **Configurações do projeto** › role até
   **Seus apps** › ícone `</>` (Web) › registre o app.
   Vai aparecer um bloco `const firebaseConfig = { ... }`.

Copie os valores desse bloco para o arquivo **`assets/js/firebase-config.js`**.

> ⚠️ Essas chaves são públicas por natureza — qualquer site Firebase as expõe.
> Quem protege os dados são as **regras** do passo 4, não as chaves.

---

## A lista de convidados

O convite não é aberto: só quem está na lista consegue confirmar. O convidado
digita o nome, se encontra na lista e confirma por toda a família de uma vez.

A lista mora em dois lugares, nessa ordem de prioridade:

1. **No banco**, editável pela aba **Convidados** da Área dos noivos —
   é o que você vai usar no dia a dia.
2. **No arquivo** `assets/js/convidados.js`, que serve de ponto de partida
   enquanto o banco estiver vazio.

Na primeira vez, entre na aba Convidados e clique em **Publicar a lista
atual**. Isso copia o arquivo para o banco. Dali em diante, tudo é feito pelo
painel: adicionar família, adicionar pessoa, marcar quem é criança, corrigir
nome, excluir. **As mudanças entram no ar na hora**, sem subir nada no GitHub.

### Crianças

Cada pessoa tem uma marcação de **criança**. O painel conta adultos e crianças
separadamente — na hora de fechar o buffet, que costuma cobrar meia ou nada
por criança, esse número é o que você vai precisar. A contagem aparece tanto
dos convidados quanto dos que já confirmaram, e a planilha exportada traz uma
coluna dizendo se é adulto ou criança.

### Detalhes que importam

- O **id** identifica a família no banco. Depois que o convite for enviado,
  não mude um id existente — a confirmação já feita se perde. Famílias
  criadas pelo painel ganham id sozinhas, então isso só é assunto se você
  mexer no arquivo na mão.
- **Nome da família** é opcional. Vazio, usamos o primeiro nome da lista.
- A busca **ignora acentos e maiúsculas**: quem digita `erika` acha `Érika`.
- Ela casa com o **começo de qualquer palavra** do nome: `dias` encontra
  `Érika Dias` e `Gislaine Dias`.
- Para quem é conhecido por outro nome, o arquivo aceita `apelidos`:
  `{ nome: 'Beatriz Souza', apelidos: ['Bia'] }`.

**Se a família confirmar duas vezes**, a segunda resposta substitui a
primeira — de propósito, para quem mudar de ideia corrigir sozinho sem
incomodar vocês. No painel você vê a data da última resposta.

**Um aviso honesto:** a lista de nomes fica visível para quem for procurar no
código do site. Não dá para esconder num site estático — e vale para qualquer
plataforma de casamento que faça busca por nome. O que está protegido de
verdade é **quem confirmou, os telefones e os valores**, que só aparecem para
você logado na Área dos noivos.

---

## Prazo para confirmar presença

O site tem uma data-limite. Ela aparece na seção de confirmação
("Confirmações até 30 de junho de 2027") e funciona assim:

- **Até o fim do dia do prazo** — qualquer convidado da lista confirma.
- **Depois** — o site fecha. Quem procurar o nome vê o aviso de que as
  confirmações se encerraram, com o WhatsApp de vocês. Vale também para
  quem já tinha confirmado e queria mudar: aí é falando com vocês.
- **Convites realocados** — na aba **Convidados**, cada família ganha um
  botão **Liberar**. Família liberada confirma mesmo depois do prazo.
  Família nova, criada depois do prazo, já nasce liberada.

Onde mexer: Área dos noivos › **Confirmações** › "Prazo para confirmar
presença". Escolha o dia e clique em **Salvar prazo**. Dá para mudar a
data ou tirar o prazo quando quiser.

**Importante:** o bloqueio de verdade é feito pelas regras do banco, e
elas só enxergam a data gravada pelo painel. Enquanto você não clicar em
Salvar prazo, o site mostra a data do `conteudo.js`, mas alguém com o
relógio do celular errado ainda conseguiria confirmar.

Depois do prazo, o roteiro para fechar a lista é:

1. Aba **Convidados**: quem está como "Não respondeu no prazo" são os
   convites que podem ser realocados. Abra **Editar** e exclua a família.
2. **+ Nova família** para cada convite novo. Já entra liberada.
3. Aba **Confirmações**: baixe a planilha final para o buffet.

## Onde ficar (hospedagem)

Seção com cartões de pousadas e hotéis, agrupados por região, logo abaixo
das informações úteis. Edita-se em Área dos noivos › **Textos do site** ›
"Onde ficar". Enquanto a lista estiver vazia, a seção não aparece.

O botão **Carregar sugestões da região** traz nove lugares levantados em
dezembro de 2026 em sites oficiais e de reserva. Ninguém conferiu vaga
para a data, distância até a Casa do Lago nem combinou desconto: revise,
apague o que não servir e ajuste os textos antes de divulgar.

Em cada lugar, o campo **Link** aceita o site, uma página de reserva ou
um link do Google Maps (aí o cartão mostra "Ver no mapa").

Cada lugar tem também uma **faixa de preço**, de um a quatro cifrões,
pela diária de casal: $ até R$ 350 · $$ até R$ 600 · $$$ até R$ 1.000 ·
$$$$ acima disso. No site, os cartões aparecem do mais barato para o
mais caro dentro de cada região, e o convidado pode filtrar por faixa.
As faixas das sugestões são estimativas de dezembro de 2026, tiradas de
sites de reserva; em feriado os valores sobem. Ajuste como achar melhor.

Quando o `conteudo.js` trouxer sugestões que ainda não estão na sua
lista, o painel avisa e oferece o botão **Trazer para a lista**. Ele só
acrescenta: o que você já editou ou apagou não é mexido — mas um lugar
que você apagou e que continua nas sugestões volta a ser oferecido.

## Contato e prévia do link

- Os WhatsApps do rodapé ficam em `conteudo.js`, em `contato.whatsapps`
  — um botão por pessoa.
- Ao mandar o link do site no WhatsApp, aparece uma prévia com o
  monograma e a data (`assets/img/capa-social.png`). O WhatsApp guarda
  essa prévia por um tempo: se você já mandou o link antes para alguém,
  nessa conversa pode demorar a atualizar.

## Cotas: dividir um presente entre vários convidados

Um item de R$ 1.200 afasta quase todo mundo. Dividido em 6 cotas de R$ 200,
vira um presente que várias pessoas dão juntas.

Na aba **Editar lista**, a coluna **Cotas** tem um campo em cada linha: digite
o número, saia do campo e pronto — não precisa abrir o presente. O mesmo campo
existe dentro do formulário, ao criar ou editar um item.

- **1** — presente inteiro, uma pessoa só compra.
- **mais de 1** — o site mostra o valor **por cota**, uma barrinha de progresso
  e quantas ainda faltam. O convidado escolhe quantas quer dar no `+` e `−`,
  e o PIX já sai com o valor certo.

O painel não deixa reduzir o número de cotas abaixo do que já foi preenchido —
senão alguém ficaria com uma cota que não existe mais.

O presente só sai da lista quando **todas** as cotas são preenchidas.

No painel, em **Presentes recebidos**, cada cota aparece como uma linha
própria, com o nome de quem deu e quantas cotas pegou. Você confirma o
recebimento de cada uma separadamente, conforme os PIX caem na conta.

---

## Fotos dos presentes

Ainda em **Editar lista**, ao abrir um presente tem um quadro de foto que
aceita três coisas:

- **Clicar e escolher** um arquivo do computador
- **Arrastar e soltar** a imagem em cima do quadro
- **Colar um print** com Ctrl+V — útil para recortar da tela de uma loja

Depois de carregar, **arraste a imagem dentro do quadro** para escolher o
enquadramento e use o **Zoom** para aproximar. O site recorta em 4:3 e comprime
automaticamente — cada foto fica em torno de 30 KB, então a lista continua
rápida de abrir no celular.

As fotos ficam guardadas separadas do resto, para os nomes e valores
aparecerem primeiro e as imagens entrarem em seguida.

---

## O botão de rota

Cada evento tem **Como chegar** (Google Maps) e **Waze**. Os dois links são
montados **sem ponto de partida** — sem origem definida, os aplicativos usam
a localização atual de quem clicou, de onde quer que a pessoa esteja.

> Nunca cole no campo `mapa` um link copiado do app de mapas depois de traçar
> uma rota: esse link vem com o **seu** ponto de partida embutido, e todo
> convidado recebe a rota saindo de onde você estava.

**Para o destino ficar exato**, preencha `coordenadas` em `conteudo.js`:
abra o Google Maps, clique com o botão direito em cima do local (no celular,
segure o dedo) e o primeiro item do menu já são as coordenadas — copie e cole
como `'-22.3089,-43.1234'`.

Sem coordenadas, o site usa o nome + endereço, que funciona mas depende do
mapa acertar o lugar. Para um sítio na serra, sem número na estrada, as
coordenadas são bem mais seguras.

---

## Passo 3 — Ligar o PIX

Faz-se pelo painel, na aba **PIX** — não precisa editar arquivo.

**O jeito mais rápido:** abra o app do seu banco, vá em *Receber por PIX*,
tire um print do QR Code e **arraste esse print** para o quadro da aba PIX
(ou cole com Ctrl+V). O site **lê o QR Code**, extrai a chave, o nome e a
cidade, e preenche os três campos sozinho. Confira e clique em **Salvar**.

Também funciona colar o **código copia e cola** do banco no lugar do print.

Se preferir, dá para digitar na mão: a chave pode ser CPF, e-mail,
telefone (`+5521999998888`) ou chave aleatória.

> Nome até 25 e cidade até 15 caracteres, sem acento — é regra do padrão do
> Banco Central. O site corta e tira os acentos sozinho se precisar.

### Teste antes de divulgar

Na mesma aba, clique em **Testar com R$ 1,00**. Aparece um QR Code de teste:
leia no app do seu banco e confira se mostra **o seu nome** e **R$ 1,00**.
Não finalize o pagamento — é só conferência. Se o nome estiver certo, todos
os presentes vão funcionar.

**Por que o site gera o código em vez de usar o seu QR:** o QR do banco tem
valor fixo (ou nenhum). O site monta um código novo para cada presente, com o
valor exato daquele item ou daquela cota — o convidado não precisa digitar
nada, e você recebe o valor certo.

A chave salva no painel tem prioridade sobre a que está no `conteudo.js`.

---

## Passo 4 — Aplicar as regras de segurança

No Firebase: **Realtime Database** › aba **Regras** › apague tudo e cole o
conteúdo do arquivo `database.rules.json` › **Publicar**.

O que essas regras fazem:

- **Confirmações**: o convidado só consegue gravar a resposta da própria
  família, e no formato certo. Ninguém além de você (logado) consegue ler
  quem confirmou.
- **Presentes**: qualquer um lê a lista (para saber o que já foi escolhido),
  mas ninguém consegue alterar ou apagar um presente já reservado — só você.
- **Recados**: o convidado envia sempre como "não aprovado". Só você aprova.
- **Catálogo e fotos**: qualquer um lê a lista de presentes; só você (logado)
  edita. Cada cota é gravada separada, e ninguém consegue alterar ou apagar
  a cota de outra pessoa.
- **Convidados**: qualquer um lê a lista de nomes (o site precisa dela para a
  busca funcionar); só você (logado) edita.

> Se você colocar `moderar: false` no `conteudo.js`, precisa ajustar a regra
> dos recados: troque `newData.child('aprovado').val() === false` por
> `newData.child('aprovado').isBoolean()`.

---

## Passo 5 — Subir no GitHub

1. No GitHub: **New repository** › nome, por exemplo, `casamento` › **Public**.
2. Na página do repositório: **Add file** › **Upload files** ›
   arraste **todos** os arquivos e pastas desta pasta › **Commit changes**.
3. Aba **Settings** › **Pages** ›
   - Source: **Deploy from a branch**
   - Branch: **main** / **/ (root)** › **Save**

Em 1–2 minutos o site estará em:

```
https://SEU-USUARIO.github.io/casamento/
```

> Isso não interfere em nenhum outro site seu no GitHub Pages. Cada
> repositório vira um site independente, com endereço próprio.

### Domínio próprio (opcional)

1. Registre o domínio (Registro.br, uns R$ 40/ano).
2. No DNS do domínio, crie 4 registros **A** apontando para:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. No GitHub: **Settings** › **Pages** › **Custom domain** › digite o domínio.
4. Marque **Enforce HTTPS** (aparece alguns minutos depois).

---

## Passo 6 — A Área dos noivos

No site, o menu de **três pontinhos** no canto superior direito leva até lá.
O endereço direto é `.../casamento/admin.html`.

A entrada é por **senha** — a mesma que você cadastrou no usuário do Firebase
(passo 2.4). Para trocar depois: Firebase › Authentication › Users ›
os três pontinhos ao lado do usuário › **Redefinir senha**.

### Como a senha funciona (e por que não fica no código)

A senha **não está escrita em lugar nenhum** dos arquivos do site. O que
acontece quando vocês digitam é que o site tenta fazer login no Firebase com
ela. Quem diz "sim" ou "não" é o Firebase, do lado de fora.

Isso importa porque qualquer pessoa consegue ler o código de um site — basta
apertar F12. Se a senha estivesse escrita ali, seria decoração. Do jeito que
está, mesmo alguém lendo todo o código não consegue entrar, e as regras do
banco continuam exigindo login para devolver qualquer dado privado.

> **Escolha uma senha com mais de 6 dígitos se puder.** Uma data de 6 números
> tem só um milhão de combinações. O Firebase bloqueia tentativas repetidas,
> mas uma senha maior é bem mais segura — e vocês vão digitar isso umas vinte
> vezes na vida.

### O que tem lá dentro

**Resumo** — quanto já entrou de presente por categoria, os cinco últimos
presentes recebidos, e a lista de quem ainda não confirmou presença.

**Confirmações** — todas as famílias, com quem não respondeu no topo. Cada
família que respondeu tem um botão de **WhatsApp** para falar direto.
Exporta para Excel com uma linha por pessoa, pronto para montar mesas.

**Presentes recebidos** — quem deu o quê, quanto foi, a mensagem que deixou.
Quando o PIX cair na conta, clique em **Confirmar recebimento**: o valor sai
de "aguardando conferência" e entra no total recebido. Se alguém marcar que
pagou e o dinheiro não aparecer, **Devolver à lista** libera o presente.

**Convidados** — a lista inteira, agrupada por família, com a contagem de
adultos e crianças. Dá para adicionar família, adicionar ou remover pessoas,
marcar quem é criança e corrigir nomes. Na primeira vez, clique em
**Publicar a lista atual** para levar o arquivo `convidados.js` para o banco.

**Editar lista** — adicionar, editar, esconder e excluir presentes, sem mexer
em arquivo nenhum. É aqui que ficam as **cotas** e as **fotos**. Na primeira vez, clique em **Publicar a lista de exemplo**:
isso copia os itens do `conteudo.js` para o banco. A partir daí, é esta tela
que manda no que aparece no site — as mudanças entram no ar na hora, sem
precisar subir nada no GitHub.

**Textos do site** — escrever a **nossa história**, a **linha do tempo** e as
**informações úteis**, mais as **perguntas frequentes**. Na primeira vez,
clique em **Publicar os textos atuais**: isso copia o que está no
`conteudo.js` para o banco. Depois disso:

- **Nossa história** — o título da seção e o parágrafo de abertura. Deixe os
  dois vazios (e a linha do tempo sem nenhum item) para a seção inteira sumir
  do site.
- **Linha do tempo** — cada momento tem um *quando* (opcional: "2019", "Verão
  de 2021"), um título e um texto. As setas ↑ ↓ mudam a ordem.
- **Informações úteis** — os cartões de traje, hospedagem, como chegar,
  crianças. Cada um escolhe um dos sete ícones.
- **Perguntas frequentes** — pergunta e resposta, na ordem que você quiser.

Tudo entra no ar na hora, sem subir nada no GitHub. Atenção: depois de
publicar, quem manda é o painel — se você apagar todos os itens de uma seção,
ela fica vazia mesmo; a lista de exemplo do `conteudo.js` não volta.

**Recados** — aprovar ou tirar do mural.

**PIX** — cadastrar a chave que recebe os presentes. Arraste ou cole o print
do QR Code do seu banco e o painel lê a chave sozinho. O botão **Testar com
R$ 1,00** gera um código para você conferir no app do banco antes de
divulgar o site.

## Quando você atualizar os arquivos

O navegador guarda CSS e JavaScript por alguns minutos. Se você subir uma
versão nova e a página continuar igual, é cache — não erro.

- **Para ver na hora:** Ctrl + Shift + R (Cmd + Shift + R no Mac), ou abra
  numa janela anônima.
- **Para os convidados verem na hora:** no `index.html` e no `admin.html`,
  os arquivos são chamados com `?v=2` no fim. Toda vez que você mudar um CSS
  ou JS, **suba o número** (`?v=3`, `?v=4`...). Isso faz o navegador de todo
  mundo baixar a versão nova imediatamente.

Isso só vale para mudanças em arquivo. O que você edita pelo painel
(convidados, lista de presentes) aparece na hora, sem cache nenhum.

---

## Passo 7 — A identidade visual oficial

**Já está aplicada.** O site usa a identidade final entregue pela
designer Carolina Barreto em novembro de 2026. As cores saíram dos
próprios arquivos vetoriais do manual — não de foto nem de print — e o
monograma, a assinatura e o ramo foram vetorizados dos PDFs oficiais.

### O que veio do manual

| Elemento | Onde está no site |
|---|---|
| Monograma **YJ** | capa e rodapé |
| Monograma na moldura oval | tela de entrada da Área dos noivos |
| Assinatura "Yanne e Júlio" | capa e rodapé |
| Ramo de oliveira | ornamento entre as seções |
| Lineart da Casa do Lago | seção "O grande dia" |
| Estampa (monograma + ramo) | fundo do rodapé, bem apagada |
| Verde `#404a1f` | botões, títulos pequenos, detalhes, rodapé |
| Creme `#f8f6ea` | fundo de tudo |
| Paleta de cores | ícones das informações e marcos da linha do tempo |

As sete cores da paleta, exatas: `#f9dd46` `#f48134` `#ed2c6d`
`#d33291` `#844e9c` `#838656` `#4c5434`.

### Sobre as fontes — leia antes de mexer

O manual define duas: **Citadel Script** (principal) e **Quicksand**
(secundária).

A **Quicksand** vai junto com o site, em `assets/fontes/`, na versão
livre (SIL Open Font License). A licença está no mesmo lugar.

A **Citadel Script NÃO vai no site**, de propósito. Ela é uma fonte
licenciada da Monotype: a licença que vem com o arquivo serve para usar
no computador, não para publicar o arquivo num servidor — e, se
publicado, qualquer visitante conseguiria baixar a fonte. Como os nomes
e o monograma aqui são o **desenho** oficial e não texto digitado, ela
não faz falta nenhuma: o resultado é idêntico ao convite, em qualquer
tamanho de tela.

Se algum dia quiser a Citadel como fonte de verdade no site, o caminho
é comprar uma licença de webfont com a Monotype.

### Os arquivos da marca

- `assets/img/monograma.svg`, `monograma-oval.svg`, `assinatura.svg`,
  `assinatura-data.svg`, `elemento.svg` — os vetores. Servem para
  qualquer tamanho e tomam a cor de onde estiverem.
- `assets/js/marca.js` — os mesmos desenhos, prontos para o site.
  **Não edite à mão.**
- `assets/img/local.png` — o lineart da Casa do Lago.
- `assets/img/estampa.svg` — a estampa, montada a partir do monograma
  e do ramo.
- `assets/fontes/` — a Quicksand e a licença dela.

### Se quiser ajustar

Tudo continua em `assets/css/tema.css`, comentado:

1. **Site só em verde** — aponte todos os `--acento-*` para
   `var(--cor-destaque)`. As cores vibrantes somem dos ícones.
2. **Fundo liso** — `--textura-papel: none`.
3. **Títulos sem caixa alta** — mude `--titulo-caixa` para `none` e
   `--titulo-tracking` para `.02em`.
4. **Voltar para as iniciais em fonte** — em `conteudo.js`, mude
   `noivos.oficial` para `false`.

### Se os nomes mudarem

A assinatura é um desenho, não uma fonte: ela continuará escrita
"Yanne e Júlio". Para outro texto na mesma letra, peça o arquivo à
designer.

---

## O convite interativo

Além do site, cada família recebe um **convite**: uma página separada
(`convite.html`) que abre como um envelope fechado com o lacre do YJ. Ao
tocar no lacre, o envelope abre e aparece o convite, no desenho do Save the
Date (papel claro, assinatura e a aquarela da Casa do Lago).

O que tem dentro, de cima para baixo: os nomes de quem foi convidado, o texto
do convite, a contagem regressiva, o local com **Ver no mapa** e **Waze**
(os mesmos botões do site), **Salvar na agenda**, a programação, o prazo para
confirmar e o botão **Confirmar presença**, que leva ao site já com a família
aberta — a pessoa não precisa procurar o nome.

### Como mandar

Na Área dos noivos, aba **Convidados**, cada família tem o botão **Convite**.
Ele mostra como o nome vai aparecer no envelope e traz três atalhos:

- **Enviar pelo WhatsApp** — abre o WhatsApp com a mensagem pronta; é só
  escolher a conversa.
- **Copiar link** / **Copiar mensagem** — para colar onde quiser.
- **Ver o convite** — abre o convite daquela família para você conferir.

**Baixar links dos convites** gera uma planilha com o link de todas as
famílias de uma vez.

Cada família tem o seu link (termina em `?f=` e o código dela). Não mande o
link de uma família para outra: o nome no envelope e a confirmação são os
daquela família.

### O nome no envelope

- Uma pessoa só: o nome completo.
- Família com "Nome da família" preenchido: **Família Dias**.
- Sem nome de família: os primeiros nomes (**Jane, César e Érika**; com
  mais de três, **Ana, Bruno e família**).

Para mudar, use **Editar** na família e preencha o "Nome da família".

### Textos, música e agenda

Os textos ficam no `conteudo.js`, bloco `convite`: a frase da bênção, a
chamada, o texto do convite, a assinatura e a mensagem do WhatsApp.

- **Música**: está em `assets/musica.mp3` (o caminho fica em `musica`, no
  `conteudo.js`). Ela começa quando a pessoa toca no lacre, e aparece um
  botão para desligar. Para trocar, substitua o arquivo por outro `.mp3`
  com o mesmo nome; para tirar, deixe `musica: ''`. O volume vem do próprio
  arquivo (o iPhone não deixa o site ajustar), então use um arquivo que não
  esteja alto demais.
- **Agenda**: se a data ou o horário mudarem, troque também as linhas
  `DTSTART` e `DTEND` do arquivo `assets/casamento.ics` (elas estão no
  horário de Greenwich: 15h de Brasília = 18h).
- A imagem que aparece quando o link é colado no WhatsApp é
  `assets/img/capa-convite.jpg`. Ao colar o link, espere a prévia com a
  imagem aparecer em cima do campo de digitar e só então envie: quem envia
  antes disso manda o link "pelado".

---

## Checklist antes de mandar o convite

- [ ] Nomes, data e horários corretos em `conteudo.js`
- [ ] Lista de convidados publicada e completa (nomes como as pessoas se reconhecem)
- [ ] Crianças marcadas, para a contagem do buffet fechar
- [ ] Endereços e links de mapa testados no celular
- [ ] Chave PIX testada de verdade (leia o QR no app do banco)
- [ ] Presentes caros divididos em cotas
- [ ] Fotos dos principais presentes
- [ ] Regras do Firebase publicadas (senão o site não salva nada)
- [ ] Senha da Área dos noivos funcionando
- [ ] Lista de presentes publicada pelo painel (aba "Editar lista")
- [ ] Confirmação de presença enviada como teste, e aparecendo no painel
- [ ] Site aberto no celular — é onde 90% dos convidados vão acessar
- [ ] Prazo de confirmação conferido
- [ ] Convite aberto no celular pelo botão **Ver o convite** de uma família, até confirmar
- [ ] Foto de capa, se for usar (a capa também funciona bem sem foto)

---

## Perguntas rápidas

**Quantos convidados aguenta?**
O plano gratuito do Firebase dá 100 conexões simultâneas e 10 GB de tráfego
por mês. Um casamento de 500 convidados usa uma fração disso.

**E se acabar a cota?**
Não acaba. Mas se acontecer, o site continua no ar — só o salvamento para,
e volta no mês seguinte.

**Posso mudar os textos depois de publicar?**
Sim. Edite o `conteudo.js`, suba de novo no GitHub e em 1 minuto está no ar.

**Alguém pode bagunçar a lista de presentes?**
Com as regras do passo 4, não. Um presente reservado não pode ser alterado
nem apagado por quem não está logado como noivo.

**O convidado precisa criar conta?**
Não. Nada de login para os convidados.
