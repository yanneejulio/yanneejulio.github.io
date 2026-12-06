/* ============================================================
   CONTEÚDO DO SITE — textos, datas, locais e lista de presentes.
   ------------------------------------------------------------
   Este é o arquivo do "o que está escrito". O visual fica em
   assets/css/tema.css. Edite à vontade: tudo aqui é texto simples.
   Os valores marcados com  // TROCAR  são exemplos.
   ============================================================ */

window.CONTEUDO = {

  /* ---------- OS NOIVOS ---------- */
  noivos: {
    nome1: 'Yanne',
    nome2: 'Júlio',
    conector: 'e',              // pode ser 'e', '&', '♥'  — a identidade usa 'e'
    hashtag: '#YanneEJulio',    // deixe '' para esconder
    monograma: '',              // vazio = monta sozinho com as iniciais (Y & J)

    /* oficial: true  = usa o monograma e o lettering do manual
                       da identidade visual (assets/js/marca.js)
                false = volta para as iniciais em fonte            */
    oficial: true
  },

  /* ---------- ÁREA DOS NOIVOS ----------
     A senha NÃO fica aqui: quem valida é o Firebase.
     Este e-mail é o do usuário que você criou no Firebase
     (Authentication › Users). A senha desse usuário é a senha
     que vocês digitam na tela de entrada do painel.            */
  painel: {
    email: 'noivos@yanneejulio.com'          // TROCAR pelo e-mail criado no Firebase
  },

  /* ---------- CAPA ----------
     foto: caminho ou link de uma foto horizontal do casal.
     Vazio = capa clara, no estilo de um convite impresso.        */
  capa: { foto: '' },

  /* ---------- DATA E HORA ----------
     Formato: 'AAAA-MM-DDTHH:MM:SS-03:00'  (o -03:00 é o fuso do Brasil) */
  dataHora: '2027-11-01T15:00:00-03:00',
  dataPorExtenso: '1º de novembro de 2027',
  diaSemana: 'Segunda-feira',
  cidade: 'Itaipava, Petrópolis — RJ',

  /* ---------- FRASE DE ABERTURA ---------- */
  frase: 'Vamos nos casar, e queremos você por perto.',

  /* ---------- CONVITE INTERATIVO (convite.html) ----------
     A página que vocês mandam para cada família: abre com um
     envelope lacrado e, ao tocar no lacre, mostra o convite.
     O link de cada família sai do painel (aba Convidados › Convite).

     bencao / chamada: as duas linhas em volta dos nomes.
     texto:   o corpo do convite. PROVISÓRIO — troquem pelo de vocês.
     duracaoHoras: usado só no "Salvar na agenda", para o fim do evento.
     musica:  caminho de um arquivo .mp3 (ex.: 'assets/musica.mp3').
              Vazio = sem música e sem o botão de som.                */
  convite: {
    dica: 'Toque no lacre para abrir',
    paraQuem: 'Um convite para',
    bencao: 'Com a bênção de Deus e de nossos pais',
    chamada: 'convidamos você para celebrar o nosso casamento',
    texto: 'Com imensa alegria, queremos dividir com você um dos dias mais importantes das nossas vidas. ' +
           'Cada convidado foi escolhido com carinho, e a sua presença é o que vai deixar esse dia completo.',
    assinatura: 'Com carinho, Yanne e Júlio',
    /* mensagem que acompanha o link no WhatsApp ({link} vira o endereço) */
    mensagem: 'Com muito carinho, este é o convite do nosso casamento. Toque para abrir:\n{link}\n\nYanne e Júlio',
    duracaoHoras: 8,
    musica: 'assets/musica.mp3'
  },

  /* ---------- NOSSA HISTÓRIA ----------
     Quantos momentos quiser. Para esconder a seção, deixe [] */
  historia: {
    titulo: 'Nossa história',
    texto: 'Um resumo curto de como tudo começou — dois ou três parágrafos bastam. ' +
           'Escreva do jeito de vocês; é o trecho que os convidados mais leem.',
    momentos: [
      { data: 'Ano do encontro',  titulo: 'O primeiro encontro', texto: 'Como vocês se conheceram. TROCAR' },
      { data: 'Ano da viagem',    titulo: 'A primeira viagem',   texto: 'Um momento marcante do casal. TROCAR' },
      { data: 'Ano do pedido',    titulo: 'O pedido',            texto: 'Como foi o pedido de casamento. TROCAR' }
    ]
  },

  /* ---------- CERIMÔNIA E FESTA ----------
     Cerimônia e recepção acontecem no mesmo endereço.
     A cerimônia começa às 15h. A recepção não tem hora marcada:
     aparece como "Em seguida". Se quiser mostrar uma hora, é só
     trocar o texto do horario da recepção (ex.: '17h00').

     COMO O BOTÃO DE ROTA FUNCIONA
     -----------------------------
     O site monta um link de ROTA sem ponto de partida. Assim o
     Google Maps e o Waze usam sempre a localização atual de quem
     clicou — não importa de onde a pessoa esteja.

     coordenadas: o jeito mais confiável de apontar o destino.
       Abra o Google Maps, clique com o botão direito em cima do
       local, e o primeiro item do menu já são as coordenadas —
       clique nelas para copiar e cole aqui como 'lat,long'.
       Vazio: usamos o nome + endereço para achar o lugar.

     mapa: deixe vazio. Só preencha se quiser forçar um link
       específico — e cuidado: link copiado do app de mapas
       costuma vir com o SEU ponto de partida embutido.          */
  eventos: [
    {
      tipo: 'Cerimônia',
      horario: '15h00',
      local: 'Casa do Lago | Enfesta',
      endereco: 'BR-040, Km 69 — Itaipava, Petrópolis/RJ · CEP 25665-060',
      observacao: 'Depois da antiga fábrica de café solúvel. ' +
                  'Pedimos a gentileza de chegar 30 minutos antes.',
      coordenadas: '',                                   // PREENCHER — ex.: '-22.3089,-43.1234'
      mapa: ''
    },
    {
      tipo: 'Recepção',
      horario: 'Em seguida',
      local: 'Casa do Lago | Enfesta',
      endereco: 'No mesmo endereço, logo após a cerimônia — sem deslocamento.',
      observacao: '',     // estacionamento ainda não confirmado com o local — não prometer
      coordenadas: '',
      mapa: '',
      semRota: true                                      // não repete os botões de rota
    }
  ],

  /* ---------- INFORMAÇÕES PRÁTICAS ---------- */
  informacoes: [
    { icone: 'traje',      titulo: 'Traje',       texto: 'Esporte fino. Evitem branco e off-white — cores reservadas à noiva.' },
    { icone: 'hospedagem', titulo: 'Onde ficar',  texto: 'Itaipava e o centro de Petrópolis têm boas pousadas e hotéis. Veja algumas sugestões logo abaixo.' },
    { icone: 'transporte', titulo: 'Como chegar', texto: 'Cerca de 1h20 saindo do Rio pela BR-040, na altura do Km 69. A serra costuma ter neblina no fim da tarde — vá com calma e saia com folga.' },
    { icone: 'criancas',   titulo: 'Crianças',    texto: 'Teremos espaço kids com recreação durante toda a festa.' }
  ],

  /* ---------- ONDE FICAR ----------
     Sugestões de hospedagem na região. A lista que vale é a da Área
     dos noivos (aba Textos do site › Onde ficar): estas aqui são as
     sugestões de partida, que entram pelo botão do painel.
     Levantadas em dez/2026 em sites oficiais e de reserva. NÃO foi
     conferida disponibilidade para a data nem negociado desconto.

     preco: 1 a 4 cifrões, pela diária de casal encontrada em dez/2026
       1 = até R$ 350 · 2 = R$ 350 a 600 · 3 = R$ 600 a 1.000 · 4 = mais
       É uma estimativa: muda com a data, e no feriado costuma subir.
     link: site oficial quando existe; senão, a busca do lugar no
       Google Maps (que mostra telefone, fotos e como reservar).     */
  hospedagem: {
    titulo: 'Onde ficar',
    texto: 'Algumas opções na região para quem quiser passar a noite. ' +
           'São só sugestões: reservas e valores são direto com cada lugar.',
    legenda: '$ até R$ 350 · $$ R$ 350 a 600 · $$$ R$ 600 a 1.000 · $$$$ acima de R$ 1.000',
    legendaNota: 'Diária para casal, valores aproximados. Em feriado costumam subir.',
    sugestoes: [
      { regiao: 'Pertinho da festa · BR-040, Km 69', nome: 'Hotel Caminhos de Itaipava', preco: 2,
        texto: 'Hotel de chalés com piscinas e cachoeira, na mesma altura da BR-040 que a Casa do Lago.',
        link: 'https://www.voahoteis.com.br/caminhos-de-itaipava' },
      { regiao: 'Pertinho da festa · BR-040, Km 69', nome: 'Kastel Pedra Bonita', preco: 2,
        texto: 'Hotel com chalés, piscina coberta e sauna, também no Km 69 da BR-040.',
        link: 'https://www.google.com/maps/search/?api=1&query=Kastel%20Pedra%20Bonita%20hotel%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Itaipava', nome: 'Bomtempo Itaipava Hotel', preco: 1,
        texto: 'Hotel de lazer com boa estrutura e tarifa que costuma ser das mais baixas da região.',
        link: 'https://www.google.com/maps/search/?api=1&query=Bomtempo%20Itaipava%20Hotel%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Itaipava', nome: 'Itaipava Cama e Café', preco: 1,
        texto: 'Cama e café simples e bem avaliado.',
        link: 'https://www.google.com/maps/search/?api=1&query=Itaipava%20Cama%20e%20Caf%C3%A9%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Itaipava', nome: 'Pouso Donana Cama e Café', preco: 1,
        texto: 'Cama e café na Estrada União e Indústria.',
        link: 'https://www.google.com/maps/search/?api=1&query=Pouso%20Donana%20Cama%20e%20Caf%C3%A9%20Itaipava%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Itaipava', nome: 'Kastel Itaipava Centro Hotel', preco: 2,
        texto: 'Opção simples, no centrinho de Itaipava.',
        link: 'https://www.google.com/maps/search/?api=1&query=Kastel%20Itaipava%20Centro%20Hotel%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Itaipava', nome: 'Castelo de Itaipava', preco: 2,
        texto: 'Hotel grande em estilo castelo, à beira da BR-040, com restaurante.',
        link: 'https://www.google.com/maps/search/?api=1&query=Castelo%20de%20Itaipava%20Hotel%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Itaipava', nome: 'Hotel Granja Brasil Resort', preco: 2,
        texto: 'Resort com spa, perto do comércio e dos restaurantes de Itaipava.',
        link: 'https://www.google.com/maps/search/?api=1&query=Hotel%20Granja%20Brasil%20Resort%20Itaipava%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Itaipava', nome: 'Villa Itaipava Resort', preco: 2,
        texto: 'Resort grande, com estrutura para grupos e famílias, também na BR-040.',
        link: 'https://www.google.com/maps/search/?api=1&query=Villa%20Itaipava%20Resort%20%26%20Conventions%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Itaipava', nome: 'Pousada Parador Santarém', preco: 3,
        texto: 'Pousada de charme em área verde, de frente para um lago.',
        link: 'https://www.google.com/maps/search/?api=1&query=Pousada%20Parador%20Santar%C3%A9m%20Itaipava%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Itaipava', nome: 'Pousada Boutique Itaipava', preco: 3,
        texto: 'Pousada de charme para casais, com lareira, piscina e bistrô.',
        link: 'https://www.pousadaboutiqueitaipava.com.br/' },
      { regiao: 'Itaipava', nome: 'Quinta da Paz', preco: 4,
        texto: 'Resort em meio à mata, com spa, piscina aquecida e restaurantes.',
        link: 'https://quintadapaz.com.br/' },
      { regiao: 'Nogueira', nome: 'Pousada Sítio Sossego', preco: 1,
        texto: 'Pousada familiar com piscina e café da manhã.',
        link: 'https://www.google.com/maps/search/?api=1&query=Pousada%20S%C3%ADtio%20Sossego%20Nogueira%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Corrêas', nome: 'Pousada da Alcobaça', preco: 3,
        texto: 'Casarão clássico com jardim e restaurante.',
        link: 'https://www.google.com/maps/search/?api=1&query=Pousada%20da%20Alcoba%C3%A7a%20Corr%C3%AAas%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Centro histórico de Petrópolis', nome: 'Hotel Grão Pará', preco: 1,
        texto: 'Hotel tradicional no centro histórico, com café da manhã.',
        link: 'https://www.google.com/maps/search/?api=1&query=Hotel%20Gr%C3%A3o%20Par%C3%A1%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Centro histórico de Petrópolis', nome: 'Pousada 14 Bis', preco: 1,
        texto: 'Pousada perto do Museu Imperial.',
        link: 'https://www.google.com/maps/search/?api=1&query=Pousada%2014%20Bis%2C%20Petr%C3%B3polis%20RJ' },
      { regiao: 'Centro histórico de Petrópolis', nome: 'Hotel Solar do Império', preco: 3,
        texto: 'Hotel boutique em casarão histórico na Av. Koeler, perto do Museu Imperial.',
        link: 'https://www.google.com/maps/search/?api=1&query=Hotel%20Solar%20do%20Imp%C3%A9rio%2C%20Petr%C3%B3polis%20RJ' }
    ]
  },

  /* ---------- CONFIRMAÇÃO DE PRESENÇA ---------- */
  rsvp: {
    titulo: 'Confirme sua presença',
    texto: 'Procure seu nome na lista de convidados e confirme por você e por quem vem com você. ' +
           'Se algo mudar antes do prazo, é só voltar aqui e confirmar de novo.',
    /* Data-limite para confirmar. Depois dela o site fecha as
       confirmações — só confirma quem os noivos liberarem no painel.
       Esta é a data de partida; a que vale é a gravada na Área dos
       noivos (aba Confirmações). Para não ter prazo, deixe ''.     */
    prazoISO: '2027-06-30T23:59:59-03:00'
  },

  /* ---------- LISTA DE PRESENTES ----------
     Cada presente vira um cartão. O convidado escolhe, paga via PIX
     e o item some da lista (fica marcado como "já presenteado").

     imagem: cole o link de uma foto (pode ser do próprio site da loja),
             ou deixe '' para aparecer um ícone no lugar.
     cotas:  divide o presente entre vários convidados. 1 = inteiro.
             Depois de publicar a lista, tudo isso se edita no painel. */
  presentes: {
    titulo: 'Lista de presentes',
    texto: 'Sua presença já é o maior presente. Mas se quiser nos ajudar a montar o cantinho novo, ' +
           'escolha um item abaixo — o pagamento é por PIX, direto e sem taxa.',
    // Dados do PIX que recebe os presentes:
    pix: {
      chave: 'exemplo@email.com.br',     // TROCAR — CPF, e-mail, telefone ou chave aleatória
      nomeRecebedor: 'YANNE E JULIO',    // TROCAR — máx. 25 caracteres, sem acento
      cidade: 'BELO HORIZONTE'           // TROCAR — máx. 15 caracteres, sem acento
    },
    itens: [
      { id: 'p01', nome: 'Jogo de panelas',        valor: 450,  categoria: 'Cozinha',    imagem: '' },
      { id: 'p02', nome: 'Liquidificador',         valor: 280,  categoria: 'Cozinha',    imagem: '' },
      { id: 'p03', nome: 'Air fryer',              valor: 520,  categoria: 'Cozinha',    imagem: '' },
      { id: 'p04', nome: 'Jogo de taças de cristal', valor: 320, categoria: 'Mesa',      imagem: '' },
      { id: 'p05', nome: 'Aparelho de jantar',     valor: 680,  categoria: 'Mesa',       imagem: '', cotas: 4 },
      { id: 'p06', nome: 'Jogo de lençóis king',   valor: 390,  categoria: 'Quarto',     imagem: '' },
      { id: 'p07', nome: 'Edredom',                valor: 450,  categoria: 'Quarto',     imagem: '' },
      { id: 'p08', nome: 'Jogo de toalhas',        valor: 240,  categoria: 'Banho',      imagem: '' },
      { id: 'p09', nome: 'Robô aspirador',         valor: 1200, categoria: 'Casa',       imagem: '', cotas: 6 },
      { id: 'p10', nome: 'Ferro de passar',        valor: 180,  categoria: 'Casa',       imagem: '' },
      { id: 'p11', nome: 'Uma diária da lua de mel', valor: 600, categoria: 'Lua de mel', imagem: '' },
      { id: 'p12', nome: 'Um jantar romântico na viagem', valor: 350, categoria: 'Lua de mel', imagem: '' },
      { id: 'p13', nome: 'Um passeio de barco',    valor: 800,  categoria: 'Lua de mel', imagem: '', cotas: 4 },
      { id: 'p14', nome: 'Contribuição livre',     valor: 0,    categoria: 'Lua de mel', imagem: '',
        descricao: 'Você escolhe o valor.' }
    ]
  },

  /* ---------- MURAL DE RECADOS ---------- */
  recados: {
    titulo: 'Deixe um recado',
    texto: 'Escreva um votinho para os noivos. Vamos ler todos, prometemos.',
    moderar: true   // true = você aprova antes de aparecer no site
  },

  /* ---------- GALERIA ----------
     Cole os links das fotos. Deixe [] para esconder a seção.        */
  galeria: {
    titulo: 'Nós dois',
    fotos: []
  },

  /* ---------- PERGUNTAS FREQUENTES ---------- */
  faq: [
    { p: 'Posso levar acompanhante?', r: 'O convite indica quantos lugares foram reservados para você. Na dúvida, é só perguntar na confirmação de presença.' },
    { p: 'Até quando confirmo presença?', r: 'Até 1º de outubro de 2027. Depois dessa data não conseguimos mais incluir no buffet.' },
    { p: 'Tem estacionamento?', r: 'Sim, no próprio local.' },
    { p: 'Preciso me deslocar entre a cerimônia e a festa?', r: 'Não. Tudo acontece na Casa do Lago, em Itaipava — a festa começa logo depois da cerimônia.' },
    { p: 'Faz frio em Petrópolis?', r: 'Em novembro as noites na serra ficam frescas. Vale levar um casaco leve, principalmente se a cerimônia for ao ar livre.' },
    { p: 'Posso tirar fotos durante a cerimônia?', r: 'Pedimos que a cerimônia seja sem celulares — temos fotógrafo. Na festa, fotografem à vontade!' }
  ],

  /* ---------- CONTATO ---------- */
  contato: {
    texto: 'Ficou com alguma dúvida? Fale com a gente.',
    /* Um botão de WhatsApp por pessoa. numero: só dígitos, com 55 e DDD. */
    whatsapps: [
      { rotulo: 'Júlio', numero: '5524988518600' },
      { rotulo: 'Yanne', numero: '5521974665972' }
    ],
    email: ''                        // vazio = sem botão de e-mail
  }
};
