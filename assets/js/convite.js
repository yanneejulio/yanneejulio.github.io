/* ============================================================
   CONVITE INTERATIVO — envelope com lacre, convite e atalhos.
   ------------------------------------------------------------
   Endereço: convite.html?f=ID_DA_FAMILIA
   Com o ?f= o envelope traz o nome da família e o botão de
   confirmar já abre a família certa no site. Sem ele, o convite
   funciona igual, só que sem nome.
   Textos em conteudo.js (bloco "convite"). Não precisa mexer aqui.
   ============================================================ */
(function () {
  'use strict';

  var C  = window.CONTEUDO;
  var CV = C.convite || {};
  var M  = (C.noivos.oficial === false) ? {} : (window.MARCA || {});
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function escapar(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  var nomesTexto = C.noivos.nome1 + ' ' + C.noivos.conector + ' ' + C.noivos.nome2;
  var iniciais = C.noivos.nome1.charAt(0) + C.noivos.nome2.charAt(0);

  /* ---------- marca ---------- */
  $$('.monograma').forEach(function (e) { e.innerHTML = M.monograma || escapar(iniciais); });
  $('#lacre-mono').innerHTML = M.monograma || escapar(iniciais);
  $$('.sprig').forEach(function (e) { e.innerHTML = M.elemento || ''; });

  var h1 = $('#cv-nomes');
  h1.setAttribute('aria-label', nomesTexto);
  h1.innerHTML = M.nome || escapar(nomesTexto);
  $('#cv-rodape-nomes').innerHTML = M.nome || escapar(nomesTexto);

  /* ---------- textos ---------- */
  var data = new Date(C.dataHora);
  function dd(n) { return (n < 10 ? '0' : '') + n; }
  var partesData = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric'
  }).format(data).split('/');

  $('#env-dica').textContent   = CV.dica || 'Toque no lacre para abrir';
  $('#cv-bencao').textContent  = CV.bencao || '';
  $('#cv-chamada').textContent = CV.chamada || '';
  $('#cv-data').textContent    = partesData.join('.');
  $('#cv-local').textContent   = (C.cidade || '').replace(/\s*[—–]\s*/g, ' - ');
  $('#cv-texto').textContent   = CV.texto || '';
  $('#cv-assinatura').textContent = CV.assinatura || '';
  $('#cv-rodape-data').textContent = C.dataPorExtenso || '';
  document.title = 'Convite · ' + nomesTexto;

  /* ============================================================
     PARA QUEM É O CONVITE
     ============================================================ */
  var idFamilia = '';
  try { idFamilia = new URLSearchParams(location.search).get('f') || ''; } catch (e) {}
  var familia = null;

  function pessoasDe(fam) {
    return (fam.pessoas || []).map(function (p) { return typeof p === 'string' ? { nome: p } : p; });
  }

  /* como chamar a família no envelope */
  function comoChamar(fam) {
    var p = pessoasDe(fam);
    if (!p.length) return '';
    if (p.length === 1) return p[0].nome;
    if (fam.rotulo) return /^fam[ií]lia\b/i.test(fam.rotulo) ? fam.rotulo : 'Família ' + fam.rotulo;
    var primeiros = p.map(function (x) { return x.nome.split(' ')[0]; });
    if (primeiros.length === 2) return primeiros.join(' e ');
    if (primeiros.length === 3) return primeiros[0] + ', ' + primeiros[1] + ' e ' + primeiros[2];
    return primeiros[0] + ', ' + primeiros[1] + ' e família';
  }

  function aplicarFamilia(fam) {
    familia = fam;
    var nome = fam ? comoChamar(fam) : '';

    $('#env-rotulo').textContent = nome ? (CV.paraQuem || 'Um convite para') : '';
    $('#env-nome').textContent   = nome;
    $('#env-bloco').classList.toggle('visivel', !!nome);

    var bloco = $('#cv-para');
    bloco.classList.toggle('oculto', !fam);
    if (fam) {
      $('#cv-para-rotulo').textContent = 'Este convite é para';
      $('#cv-convidados').innerHTML = pessoasDe(fam).map(function (p) {
        return '<span>' + escapar(p.nome) + '</span>';
      }).join('');
    }

    /* o botão de confirmar leva direto para a família certa */
    $('#cv-confirmar').href = 'index.html' + (fam ? '?f=' + encodeURIComponent(fam.id) : '') + '#confirmar';
  }

  function procurar(lista) {
    if (!idFamilia) return aplicarFamilia(null);
    var achada = (lista || []).filter(function (f) { return f.id === idFamilia; })[0];
    aplicarFamilia(achada || null);
  }

  aplicarFamilia(null);
  /* Quem manda é a lista do painel. A do arquivo (convidados.js) só entra se
     o painel ainda não publicou nenhuma: assim o envelope nunca mostra, nem
     por um instante, um nome antigo que já foi corrigido no painel.        */
  DADOS.ouvirFamilias(function (mapa) {
    var chaves = Object.keys(mapa || {});
    procurar(chaves.length
      ? chaves.map(function (k) { return Object.assign({ id: k }, mapa[k]); })
      : (window.CONVIDADOS || []));
  });

  /* ============================================================
     CONTAGEM REGRESSIVA
     ============================================================ */
  (function () {
    var caixa = $('#cv-contagem');
    function pintar() {
      var falta = data.getTime() - Date.now();
      if (falta <= 0) {
        caixa.className = 'cv-contagem cv-contagem--fim';
        caixa.textContent = 'Chegou o grande dia!';
        return false;
      }
      var s = Math.floor(falta / 1000);
      var partes = [
        [Math.floor(s / 86400), 'dias'], [Math.floor(s % 86400 / 3600), 'horas'],
        [Math.floor(s % 3600 / 60), 'min'], [s % 60, 'seg']
      ];
      caixa.innerHTML = partes.map(function (p) {
        return '<div><strong>' + (p[1] === 'dias' ? p[0] : dd(p[0])) + '</strong><span>' + p[1] + '</span></div>';
      }).join('');
      return true;
    }
    if (pintar()) setInterval(pintar, 1000);
  })();

  /* ============================================================
     O DIA: cartões, rota e programação
     ------------------------------------------------------------
     A rota é montada do mesmo jeito que no site: sem ponto de
     partida, para o mapa usar a localização de quem clicou.
     ============================================================ */
  function ehCoordenada(t) {
    return /^\s*-?\d{1,3}(\.\d+)?\s*,\s*-?\d{1,3}(\.\d+)?\s*$/.test(t || '');
  }
  function rotas(e) {
    if (e.semRota) return null;
    var coord = (e.coordenadas || '').replace(/\s/g, '');
    var busca = [e.local, e.endereco].filter(Boolean).join(', ')
      .replace(/[|·–—]/g, ' ').replace(/\s{2,}/g, ' ').trim();
    var destino = ehCoordenada(coord) ? coord : busca;
    if (!destino) return null;
    return {
      google: e.mapa || ('https://www.google.com/maps/dir/?api=1&destination=' +
              encodeURIComponent(destino) + '&travelmode=driving'),
      waze: ehCoordenada(coord)
        ? 'https://waze.com/ul?ll=' + encodeURIComponent(coord) + '&navigate=yes'
        : 'https://waze.com/ul?q=' + encodeURIComponent(destino) + '&navigate=yes'
    };
  }

  var eventos = C.eventos || [];
  /* no cartão entra só o que tem rota (a cerimônia); a recepção, que é no
     mesmo lugar, aparece na programação logo abaixo */
  var comRota = eventos.filter(function (e) { return !e.semRota; });
  $('#cv-eventos').innerHTML = (comRota.length ? comRota : eventos).map(function (e) {
    var r = rotas(e);
    return '<article class="cv-evento">' +
      '<span class="cv-evento__tipo">' + escapar(e.tipo) + '</span>' +
      '<p class="cv-evento__hora">' + escapar(e.horario) + '</p>' +
      '<p class="cv-evento__local">' + escapar(e.local) + '</p>' +
      '<p class="cv-evento__end">' + escapar(e.endereco) + '</p>' +
      (e.observacao ? '<p class="cv-evento__obs">' + escapar(e.observacao) + '</p>' : '') +
      (r ? '<div class="cv-evento__rotas">' +
             '<a class="botao botao--pequeno" target="_blank" rel="noopener" href="' + escapar(r.google) + '">Ver no mapa</a>' +
             '<a class="botao botao--vazado botao--pequeno" target="_blank" rel="noopener" href="' + escapar(r.waze) + '">Waze</a>' +
           '</div>' : '') +
    '</article>';
  }).join('');

  $('#cv-programa').innerHTML = eventos.map(function (e) {
    return '<li><span class="cv-programa__hora">' + escapar(e.horario) + '</span>' +
           '<span class="cv-programa__oque">' + escapar(e.tipo) + '</span></li>';
  }).join('');

  /* ---------- salvar na agenda (Google) ----------
     O botão "Apple · Outlook" baixa o arquivo assets/casamento.ics. */
  (function () {
    function utc(d) {
      return d.getUTCFullYear() + dd(d.getUTCMonth() + 1) + dd(d.getUTCDate()) + 'T' +
             dd(d.getUTCHours()) + dd(d.getUTCMinutes()) + '00Z';
    }
    var fim = new Date(data.getTime() + (Number(CV.duracaoHoras) || 8) * 3600000);
    var ev = eventos[0] || {};
    var onde = [ev.local, (ev.endereco || '').split('·')[0]].filter(Boolean).join(' - ')
               .replace(/[|–—]/g, '-').replace(/\s{2,}/g, ' ').trim();
    $('#agenda-google').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent('Casamento ' + nomesTexto) +
      '&dates=' + utc(data) + '/' + utc(fim) +
      '&location=' + encodeURIComponent(onde) +
      '&details=' + encodeURIComponent('Cerimônia às ' + (ev.horario || '') + '. Convite e informações: ' +
                                       location.origin + location.pathname.replace(/[^/]*$/, ''));
  })();

  /* ============================================================
     PRAZO PARA CONFIRMAR
     ============================================================ */
  (function () {
    var prazoEm = (C.rsvp && C.rsvp.prazoISO) ? new Date(C.rsvp.prazoISO).getTime() : 0;
    function bonita(ms) {
      return new Date(ms).toLocaleDateString('pt-BR', {
        day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo'
      });
    }
    function pintar() {
      var el = $('#cv-prazo');
      if (!prazoEm) {
        el.textContent = 'Sua resposta nos ajuda a preparar tudo com carinho.';
      } else if (Date.now() <= prazoEm) {
        el.innerHTML = 'Pedimos que confirme até <strong>' + bonita(prazoEm) + '</strong>. ' +
          'Depois dessa data as confirmações se encerram, e os convites não confirmados poderão ser realocados.';
      } else {
        el.innerHTML = 'O prazo para confirmar terminou em <strong>' + bonita(prazoEm) + '</strong>. ' +
          'Se o seu convite chegou depois dessa data, é só tocar no botão abaixo.';
      }
    }
    pintar();
    DADOS.ouvirConfig(function (cfg) {
      var r = cfg && cfg.rsvp;
      if (r && r.prazoEm !== undefined) prazoEm = Number(r.prazoEm) || 0;
      pintar();
    });
  })();

  /* ============================================================
     MÚSICA (só se houver arquivo em convite.musica)
     ============================================================ */
  var audio = null, botaoSom = $('#som');
  if (CV.musica) {
    audio = new Audio(CV.musica);
    audio.loop = true;
    audio.preload = 'metadata';          /* só o cabeçalho: a música em si baixa quando a pessoa toca no lacre */
    /* o volume já vem ajustado no próprio arquivo: o iPhone ignora audio.volume */
    function marcar(tocando) {
      botaoSom.setAttribute('aria-pressed', tocando);
      botaoSom.setAttribute('aria-label', tocando ? 'Desligar a música' : 'Ligar a música');
    }
    botaoSom.addEventListener('click', function () {
      if (audio.paused) audio.play().then(function () { marcar(true); }).catch(function () {});
      else { audio.pause(); marcar(false); }
    });
    audio.addEventListener('pause', function () { marcar(false); });
    audio.addEventListener('play',  function () { marcar(true); });
    /* quem sai da aba não fica ouvindo */
    document.addEventListener('visibilitychange', function () { if (document.hidden) audio.pause(); });
  }

  /* ============================================================
     ABRIR O ENVELOPE
     ============================================================ */
  var envelope = $('#envelope'), aberto = false;

  function abrir() {
    if (aberto) return;
    aberto = true;
    var calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (audio) {                                       /* o toque no lacre libera o som */
      botaoSom.classList.remove('oculto');
      audio.play().catch(function () {});
    }

    envelope.classList.add('envelope--abrindo');
    setTimeout(function () {
      window.scrollTo(0, 0);
      envelope.classList.add('envelope--saindo');
      document.body.classList.remove('fechado');
      document.body.classList.add('aberto');
      setTimeout(function () {
        envelope.setAttribute('hidden', '');
        try { h1.focus({ preventScroll: true }); } catch (e) {}
      }, calmo ? 50 : 1200);
    }, calmo ? 0 : 850);
  }

  $('#lacre').addEventListener('click', abrir);
  /* tocar em qualquer ponto do envelope também abre: ninguém fica preso */
  envelope.addEventListener('click', function (e) { if (!e.target.closest('#lacre')) abrir(); });

  /* ---------- blocos entram suavemente ao rolar ---------- */
  (function () {
    var blocos = $$('.cv-bloco, .cv-rodape');
    if (!('IntersectionObserver' in window)) return;
    blocos.forEach(function (b) { b.classList.add('cv-surge'); });
    var obs = new IntersectionObserver(function (itens) {
      itens.forEach(function (i) {
        if (i.isIntersecting) { i.target.classList.add('visivel'); obs.unobserve(i.target); }
      });
    }, { threshold: .1 });
    blocos.forEach(function (b) { obs.observe(b); });
  })();

})();
