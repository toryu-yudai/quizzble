/* Quizzble — cliente */
(function () {
  "use strict";
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function h(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) { if (k === "class") e.className = attrs[k]; else if (k === "style") e.style.cssText = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var TEMAS = Banco.TEMAS, DIFS = Banco.DIFS;

  // ---------- Ícones ----------
  var ICONES = {
    quimica: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/></svg>',
    historia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8z"/><path d="M5 19h14"/></svg>',
    ciencias: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
    geografia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 4 6 4 9.5s-1 6.5-4 9.5c-3-3-4-6-4-9.5s1-6.5 4-9.5z"/></svg>',
    bonus: '<svg viewBox="0 0 24 24" fill="#ff3d6e" stroke="#c2185b" stroke-width="1.4" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.8 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.4 0 5.6 3.3 4.4 6.7-1.7 4.7-9.2 9.3-9.2 9.3z"/></svg>',
    desafio: '<svg viewBox="0 0 24 24" fill="none" stroke="#4c1d95" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l9 9M4 4h4M4 4v4M20 4l-9 9M20 4h-4M20 4v4M7 17l-3 3M17 17l3 3M9 15l-3-3M15 15l3-3"/></svg>'
  };
  var TIPO_NOME = { normal: "Pergunta", bonus: "❤️ Pergunta bônus", desafio: "⚔️ Desafio", cerebro: "🧠 Pergunta difícil" };
  // Cores vivas por tema (temas novos sem cor aqui usam a cor escura do banco)
  var RICO = { quimica: "#10b9a8", historia: "#e63946", ciencias: "#8b5cf6", geografia: "#2b8cee", gerais: "#65a30d", visuals: "#c026d3", conhecimentos: "#65a30d", conhecimentos_gerais: "#65a30d" };
  var ESPECIAL = { bonus: { cor: "#ff4fa3", simb: "❤️", nome: "Bônus" }, desafio: { cor: "#111827", simb: "⚔️", nome: "Desafio" }, sorte: { cor: "#ffb300", simb: "❓", nome: "Sorte" } };
  var SORTE = {
    vida: { simb: "❤️", nome: "Vida", desc: "O oponente escolhido ganha 1 vida." },
    cerebro: { simb: "🧠", nome: "Cérebro", desc: "O oponente escolhido responde agora uma pergunta difícil." },
    dobro: { simb: "2x", nome: "Dose dupla", desc: "O oponente escolhido joga duas vezes seguidas." },
    bloqueio: { simb: "🚫", nome: "Bloqueio", desc: "Escolha um oponente para perder a vez." },
    caveira: { simb: "💀", nome: "Caveira", desc: "O jogador escolhido digita a próxima resposta, sem alternativas." }
  };
  function corTema(k) { return RICO[k] || (TEMAS[k] && TEMAS[k].escuro) || "#ff7a00"; }
  var CARTA = { dama: { l: "Q", n: "Dama", naipe: "♥", c: "vermelha" }, rei: { l: "K", n: "Rei", naipe: "♠", c: "preta" }, valete: { l: "J", n: "Valete", naipe: "♣", c: "preta" } };

  // ---------- Som (sintetizado, sem música) ----------
  var somLigado = localStorage.getItem("lab_som") !== "0", actx = null;
  function tom(freq, dur, tipo, vol, quando) {
    if (!somLigado) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var t0 = actx.currentTime + (quando || 0), o = actx.createOscillator(), g = actx.createGain();
      o.type = tipo || "sine"; o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { }
  }
  var Som = {
    clique: function () { tom(660, 0.05, "triangle", 0.06); },
    passo: function () { tom(520, 0.05, "sine", 0.05); },
    dado: function () { for (var i = 0; i < 5; i++) tom(300 + Math.random() * 200, 0.04, "square", 0.025, i * 0.07); },
    pergunta: function () { tom(587, 0.12, "sine", 0.07); tom(784, 0.16, "sine", 0.07, 0.1); },
    certo: function () { tom(660, 0.1, "sine", 0.09); tom(880, 0.1, "sine", 0.09, 0.09); tom(1175, 0.2, "sine", 0.08, 0.18); },
    errado: function () { tom(220, 0.18, "triangle", 0.1); tom(175, 0.25, "triangle", 0.1, 0.14); },
    vez: function () { tom(988, 0.09, "sine", 0.06); tom(1319, 0.14, "sine", 0.05, 0.08); },
    carta: function () { tom(400, 0.06, "triangle", 0.07); tom(800, 0.05, "triangle", 0.05, 0.05); },
    escapou: function () { [523, 659, 784, 1047].forEach(function (f, i) { tom(f, 0.16, "sine", 0.07, i * 0.09); }); },
    reprovado: function () { [392, 330, 262, 196].forEach(function (f, i) { tom(f, 0.22, "triangle", 0.08, i * 0.14); }); },
    vitoria: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { tom(f, 0.2, "sine", 0.07, i * 0.12); }); },
    tique: function () { tom(1200, 0.03, "square", 0.02); }
  };
  function atualizaBotoesSom() { $$(".btn-som").forEach(function (b) { b.textContent = somLigado ? "🔊" : "🔈"; b.title = somLigado ? "Som ligado" : "Som desligado"; }); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".btn-som"); if (b) { somLigado = !somLigado; localStorage.setItem("lab_som", somLigado ? "1" : "0"); atualizaBotoesSom(); Som.clique(); return; }
    if (e.target.closest(".btn, .opcao, .chip-dif, .tema-opcao, .btn-voltar")) Som.clique();
    var c = e.target.closest(".copiavel"); if (c) { (navigator.clipboard ? navigator.clipboard.writeText(c.dataset.copiar) : Promise.reject()).then(function () { toast("Copiado: " + c.dataset.copiar); }, function () { toast(c.dataset.copiar); }); }
    var v = e.target.closest("[data-ir]"); if (v) mostra(v.dataset.ir);
  });
  atualizaBotoesSom();

  // ---------- Navegação ----------
  var telaAtual = "inicio";
  function mostra(nome) { telaAtual = nome; $$(".tela").forEach(function (t) { t.classList.toggle("ativa", t.id === "tela-" + nome); }); window.scrollTo(0, 0); }
  var toastT; function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("ver"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("ver"); }, 2600); }
  $("#btn-comecar").onclick = function () { mostra("menu"); };

  // ---------- Nome ----------
  var inputNome = $("#nome");
  inputNome.value = localStorage.getItem("lab_nome") || "";
  function meuNome() { return (inputNome.value || "").trim().slice(0, 16); }
  var inputRapidoNome = $("#rapido-nome");
  inputRapidoNome.value = inputNome.value;
  function setNome(v) {
    v = String(v || "").trim().slice(0, 16);
    inputNome.value = v; inputRapidoNome.value = v;
    localStorage.setItem("lab_nome", v);
    if (sock && sock.connected) sock.emit("nome", v);
  }
  inputNome.addEventListener("input", function () { setNome(inputNome.value); });
  inputRapidoNome.addEventListener("input", function () { setNome(inputRapidoNome.value); });
  // ---------- Personagem ----------
  function meuPerso() { var v = parseInt(localStorage.getItem("lab_perso"), 10); return v >= 0 && v < 4 ? v : 0; }
  function desenhaEscolhaPerso() {
    var box = $("#escolha-perso"); box.innerHTML = "";
    Personagens.NOMES.forEach(function (n, i) {
      var b = h("button", { class: "perso-op" + (i === meuPerso() ? " ativo" : ""), type: "button", "aria-label": n });
      b.innerHTML = Personagens.html(i, "#ff6a00") + "<span>" + n + "</span>";
      b.onclick = function () { localStorage.setItem("lab_perso", i); desenhaEscolhaPerso(); if (sock && sock.connected) sock.emit("perso", i); };
      box.appendChild(b);
    });
  }
  desenhaEscolhaPerso();
  function exigeNome() { if (!meuNome()) { toast("Escolha seu nome primeiro."); inputNome.focus(); return false; } return true; }

  function temaInfo(k) { return TEMAS[k] || { nome: k, curto: k, cor: "#e8e0d4", escuro: "#6b5d4f" }; }
  function chipTema(tema) { var t = temaInfo(tema); return '<span class="chip-tema" style="background:' + corTema(tema) + ';color:#fff">' + (ICONES[tema] || "") + esc(t.curto) + "</span>"; }
  $("#subtitulo").textContent = Object.keys(TEMAS).map(function (k) { return TEMAS[k].curto; }).join(" · ");
  // imagens "v/..." ficam no servidor: no site estático precisam do endereço completo dele
  function urlImg(s) { var S = (window.LAB_SERVIDOR || "").replace(/\/+$/, ""); return S && /^\/?v\//.test(s) ? S + "/" + s.replace(/^\//, "") : s; }
  function formataPergunta(q) { return (q.img ? '<span class="q-img-wrap"><img class="q-img' + (/bandeira-/.test(q.img) ? " bandeira" : "") + '" src="' + esc(urlImg(q.img)) + '" alt=""></span>' : "") + formataTexto(q); }
  function formataTexto(q) {
    if (q.tema === "quimica" && q.destaque) return "Qual é o símbolo químico do elemento <b>" + esc(q.destaque) + "</b>?";
    if (q.data) { var tipo = (q.texto || q.pergunta).split(" — ").pop(); return "<b>" + esc(q.data) + "</b> · " + esc(q.local) + "<br>" + esc(tipo); }
    if (q.tema === "geografia" && q.descricao) return esc(q.descricao) + "<br><b>Que país é este?</b>";
    return esc(q.texto || q.pergunta);
  }

  // ---------- Modo solo ----------
  var soloTemas = JSON.parse(localStorage.getItem("lab_solo_temas3") || JSON.stringify(Object.keys(TEMAS))).filter(function (t) { return t !== "datas"; }), soloDif = 0;
  if (!soloTemas.length) soloTemas = Object.keys(TEMAS);
  var gradeTemas = $("#solo-temas");
  Object.keys(TEMAS).forEach(function (k) {
    var t = TEMAS[k], b = h("button", { class: "tema-opcao", "data-tema": k, style: "background:" + corTema(k) + ";color:#fff" });
    b.innerHTML = (ICONES[k] || "") + "<span>" + esc(t.nome) + "<small>" + Banco.filtra([k]).length + " cartas</small></span>";
    b.onclick = function () { var i = soloTemas.indexOf(k); if (i >= 0) soloTemas.splice(i, 1); else soloTemas.push(k); localStorage.setItem("lab_solo_temas3", JSON.stringify(soloTemas)); atualizaSoloConfig(); };
    gradeTemas.appendChild(b);
  });
  $$("#solo-difs .chip-dif").forEach(function (b) { b.onclick = function () { soloDif = +b.dataset.dif; atualizaSoloConfig(); }; });
  function atualizaSoloConfig() {
    $$(".tema-opcao").forEach(function (b) { b.classList.toggle("ativo", soloTemas.indexOf(b.dataset.tema) >= 0); });
    $$("#solo-difs .chip-dif").forEach(function (b) { b.classList.toggle("ativo", +b.dataset.dif === soloDif); });
    var n = soloTemas.length ? Banco.filtra(soloTemas, soloDif || null).length : 0;
    $("#solo-total").textContent = n ? n + " cartas neste baralho" : "Escolha pelo menos um tema.";
    $("#btn-solo-jogar").disabled = !n;
  }
  $("#btn-solo").onclick = function () { if (!exigeNome()) return; conecta(function () { sock.emit("solo", function (r) { if (r && r.erro) toast(r.erro); }); }); };

  var solo = null;
  $("#btn-solo-jogar").onclick = function () {
    solo = { baralho: Banco.shuffle(Banco.filtra(soloTemas, soloDif || null).slice()), i: -1, digitando: 0, alternativas: 0, erros: 0, seq: 0, melhor: 0 };
    mostra("solo"); proximaSolo();
  };
  function placarSolo() { $("#solo-placar").textContent = "Acertos digitando: " + solo.digitando + " · com alternativas: " + solo.alternativas + " · erros: " + solo.erros + " · sequência: " + solo.seq + " · carta " + (solo.i + 1) + "/" + solo.baralho.length; }
  function proximaSolo() {
    solo.i++; if (solo.i >= solo.baralho.length) { solo.baralho = Banco.shuffle(solo.baralho); solo.i = 0; toast("Baralho completo! Embaralhando de novo."); }
    var q = solo.q = solo.baralho[solo.i]; solo.respondida = false; solo.modoAlt = false;
    $("#solo-tema").outerHTML = '<span id="solo-tema">' + chipTema(q.tema) + "</span>";
    $("#solo-pergunta").innerHTML = formataPergunta(q);
    var inp = $("#solo-input"); inp.value = ""; inp.disabled = false; $("#solo-form").classList.remove("oculto");
    inp.placeholder = q.grupo === "el" ? "Símbolo (ex.: Fe)" : "Digite sua resposta";
    $("#solo-opcoes").innerHTML = ""; $("#solo-feedback").textContent = ""; $("#solo-feedback").className = "feedback";
    $("#btn-alternativas").classList.toggle("oculto", !!q.digitar); $("#btn-proxima").textContent = "Pular";
    placarSolo(); if (window.matchMedia("(pointer:fine)").matches) inp.focus();
  }
  function resultadoSolo(certo, viaAlt) {
    solo.respondida = true;
    if (certo) { if (viaAlt) solo.alternativas++; else solo.digitando++; solo.seq++; Som.certo(); }
    else { solo.erros++; solo.seq = 0; Som.errado(); }
    var fb = $("#solo-feedback");
    fb.className = "feedback " + (certo ? "ok" : "erro");
    fb.innerHTML = certo ? "Certo! " + (viaAlt ? "" : "Resposta: " + esc(solo.q.resposta)) : "Resposta certa: " + esc(solo.q.resposta);
    $("#solo-input").disabled = true; $("#btn-alternativas").classList.add("oculto"); $("#btn-proxima").textContent = "Próxima";
    placarSolo();
  }
  $("#solo-form").onsubmit = function (e) {
    e.preventDefault(); if (solo.respondida) return proximaSolo();
    var v = $("#solo-input").value; if (!v.trim()) return;
    resultadoSolo(Banco.confere(solo.q, v), false);
  };
  $("#btn-alternativas").onclick = function () {
    if (solo.respondida) return;
    solo.modoAlt = true; $("#solo-form").classList.add("oculto"); $("#btn-alternativas").classList.add("oculto");
    var a = Banco.alternativas(solo.q, 4), box = $("#solo-opcoes"); box.innerHTML = "";
    a.opcoes.forEach(function (op, i) {
      var b = h("button", { class: "opcao" }, esc(op));
      b.onclick = function () {
        if (solo.respondida) return;
        $$(".opcao", box).forEach(function (x, j) { x.disabled = true; if (j === a.correta) x.classList.add("certa"); });
        if (i !== a.correta) b.classList.add("errada");
        resultadoSolo(i === a.correta, true);
      };
      box.appendChild(b);
    });
  };
  $("#btn-proxima").onclick = function () { if (!solo.respondida) { solo.erros++; solo.seq = 0; } proximaSolo(); };
  document.addEventListener("keydown", function (e) { if (telaAtual === "solo" && solo && solo.respondida && e.key === "Enter" && document.activeElement.tagName !== "BUTTON") { e.preventDefault(); proximaSolo(); } });

  // ---------- Multiplayer ----------
  var sock = null, eu = null, sala = null, anterior = null, desloc = 0, posVisivel = {}, animPassos = null;
  function conecta(cb) {
    // servidor gratuito ainda acordando (tela de espera aberta): espera ele responder antes de abrir o socket
    if (window.LAB_ACORDADO && !window.LAB_ACORDADO.ok) { window.LAB_ACORDADO.quando(function () { conecta(cb); }); return; }
    if (sock) { if (sock.connected) cb && cb(); else sock.once("connect", function () { cb && cb(); }); return; }
    sock = io(window.LAB_SERVIDOR || undefined, { transports: ["websocket", "polling"] });
    window.__lab = { sock: function () { return sock; }, sala: function () { return sala; }, eu: function () { return eu; } };
    $("#status-conexao").textContent = "Conectando…";
    sock.on("connect", function () {
      sock.emit("ola", { token: localStorage.getItem("lab_token"), nome: meuNome(), perso: meuPerso() }, function (r) {
        // Servidor publicado com versão nova enquanto a aba estava aberta: recarrega pra pegar o jogo atualizado
        if (r.versao && r.versao !== Banco.VERSAO) {
          var k = "lab_recarregou_" + r.versao;
          if (!sessionStorage.getItem(k)) { sessionStorage.setItem(k, "1"); localStorage.setItem("lab_token", r.token); var qs = new URLSearchParams(location.search); qs.set("v", r.versao); qs.set("r", String(Date.now())); location.replace(location.pathname + "?" + qs.toString()); return; }
        }
        eu = r; localStorage.setItem("lab_token", r.token); $("#status-conexao").textContent = "";
        if (cb) { var c = cb; cb = null; c(); }
        if (!r.sala && (telaAtual === "espera" || telaAtual === "jogo" || telaAtual === "rapido-espera" || telaAtual === "rapido-jogo")) {
          sala = null; mostra(telaAtual.indexOf("rapido") === 0 ? "rapido-lobby" : "lobby");
        }
      });
    });
    sock.on("disconnect", function () { $("#status-conexao").textContent = "Conexão perdida. Tentando reconectar…"; toast("Conexão perdida. Reconectando…"); });
    sock.on("lista", desenhaLista);
    sock.on("listaRapido", desenhaListaRapido);
    sock.on("sala", recebeSala);
  }
  $("#btn-multi").onclick = function () { if (!exigeNome()) return; mostra("lobby"); conecta(); };

  function desenhaLista(lista) {
    var ul = $("#lista-salas"); ul.innerHTML = "";
    if (!lista.length) { ul.appendChild(h("li", { class: "vazia" }, "Nenhuma sala aberta. Crie a primeira!")); return; }
    lista.forEach(function (s) {
      var li = h("li");
      li.innerHTML = '<span class="nome-sala">' + esc(s.nome) + '</span><span class="estado">' + (s.estado === "espera" ? "esperando" : s.estado === "jogando" ? "em jogo" : "terminou") + '</span><span class="contagem">' + s.n + "/" + s.max + "</span>";
      var b = h("button", { class: "btn" }, "Entrar"); b.disabled = s.estado !== "espera" || s.n >= s.max;
      b.onclick = function () { sock.emit("entrar", s.id, function (r) { if (r.erro) toast(r.erro); }); };
      li.appendChild(b); ul.appendChild(li);
    });
  }
  $("#form-criar").onsubmit = function (e) {
    e.preventDefault(); conecta(function () {
      sock.emit("criar", $("#nome-sala").value.trim() || ("Sala de " + meuNome()), function (r) { if (r.erro) toast(r.erro); });
    });
  };
  function sairDaSala() {
    var eraSolo = sala && sala.solo, eraRapido = sala && (sala.tipo === "bandeira" || sala.tipo === "artes"), tipoRapido = sala && sala.tipo;
    if (sock) sock.emit("sair"); sala = null; anterior = null; posVisivel = {}; fechaModais();
    if (eraRapido) { modoRapido = tipoRapido; mostra("rapido-lobby"); atualizaLobbyRapido(); }
    else mostra(eraSolo ? "menu" : "lobby");
  }
  $("#btn-sair-espera").onclick = sairDaSala;
  $("#btn-sair-jogo").onclick = function () {
    var p = sala && meuJogador(); if (sala && sala.estado === "jogando" && p && p.vivo && !confirm("Sair agora conta como desistência. Sair mesmo assim?")) return;
    sairDaSala();
  };
  $("#btn-voltar-lobby").onclick = sairDaSala;
  $("#btn-iniciar").onclick = function () { sock.emit("iniciar", function (r) { if (r && r.erro) toast(r.erro); }); };
  $("#btn-revanche").onclick = function () { sock.emit("iniciar", function (r) { if (r && r.erro) toast(r.erro); }); };
  $("#btn-rolar").onclick = function () { sock.emit("rolar"); $("#btn-rolar").disabled = true; };
  function escolheDirecao(d) { $("#direcao").classList.add("oculto"); sock.emit("direcao", d); }
  $("#btn-frente").onclick = function () { escolheDirecao(1); };
  $("#btn-tras").onclick = function () { escolheDirecao(-1); };
  function podeEscolherDirecao() { var g = sala && sala.jogo, me = meuJogador(); return g && g.fase === "direcao" && me && sala.jogadores[g.vez].token === me.token; }

  function meuJogador() { return sala && eu && sala.jogadores.find(function (p) { return p.token === eu.curto; }); }
  function jogadorPor(c) { return sala.jogadores.find(function (p) { return p.token === c; }); }
  function peca(p, extra) {
    var el = h("div", { class: "peca " + p.cor + (p.vivo === false && sala && sala.estado !== "espera" ? " morta" : "") + (extra ? " " + extra : ""), title: p.nome });
    el.innerHTML = Personagens.html(p.perso || 0, CORPECA[p.cor] || "#ff6a00");
    return el;
  }

  var PECA_SVG = '<svg viewBox="0 0 40 48"><ellipse cx="20" cy="44.5" rx="13" ry="2.6" fill="rgba(0,0,0,.18)"/>' +
    '<path d="M8 43c0-3 2-4.6 5-5.4l2.4-12.6c-2.6-1.2-4.4-3.8-4.4-6.9a9 9 0 0 1 18 0c0 3.1-1.8 5.7-4.4 6.9L27 37.6c3 .8 5 2.4 5 5.4z" style="fill:var(--cor)" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/>' +
    '<path d="M8 43c0-3 2-4.6 5-5.4h14c3 .8 5 2.4 5 5.4z" fill="rgba(0,0,0,.16)"/>' +
    '<ellipse cx="16.5" cy="14.5" rx="3.2" ry="4" fill="rgba(255,255,255,.55)"/><ellipse cx="17" cy="29" rx="1.6" ry="5" fill="rgba(255,255,255,.35)"/></svg>';
  function recebeSala(s) {
    var antes = sala; sala = s;
    if (s.tipo === "bandeira" || s.tipo === "artes") {
      desloc = s.rapido && s.rapido.agora ? s.rapido.agora - Date.now() : 0;
      recebeSalaRapido(s, antes);
      return;
    }
    desloc = s.jogo ? s.jogo.agora - Date.now() : 0;
    if (s.estado === "espera") { anterior = null; posVisivel = {}; fechaModais(); desenhaEspera(); if (telaAtual !== "espera") mostra("espera"); return; }
    if (telaAtual !== "jogo") { mostra("jogo"); posVisivel = {}; s.jogadores.forEach(function (p) { posVisivel[p.token] = p.pos; }); desenhaTabuleiro(); }
    if (!antes || !antes.jogo || antes.jogo.tabuleiro !== s.jogo.tabuleiro && JSON.stringify(antes.jogo.tabuleiro) !== JSON.stringify(s.jogo.tabuleiro)) { posVisivel = {}; s.jogadores.forEach(function (p) { posVisivel[p.token] = p.pos; }); desenhaTabuleiro(); }
    sonsDeTransicao(anterior, s); anterior = JSON.parse(JSON.stringify(s));
    desenhaJogo();
  }
  function desenhaEspera() {
    $("#espera-nome").textContent = sala.nome; $("#espera-n").textContent = "(" + sala.jogadores.length + "/4)";
    var ul = $("#espera-jogadores"); ul.innerHTML = "";
    sala.jogadores.forEach(function (p) {
      var li = h("li"); li.appendChild(peca(p));
      li.appendChild(h("span", null, esc(p.nome) + (p.token === eu.curto ? " (você)" : "") + (p.token === sala.anfitriao ? ' <span class="anfitriao">· criou a sala</span>' : "") + (p.conectado ? "" : ' <span class="anfitriao">· reconectando…</span>')));
      ul.appendChild(li);
    });
    var souAnf = sala.anfitriao === eu.curto, n = sala.jogadores.length;
    // configuração do tabuleiro: padrão (sorteado) ou customizado (dono escolhe; soma fixa)
    var cfg = sala.config || { modo: "padrao" }, custom = cfg.modo === "custom", TOT = sala.totalCustom, soma = 0;
    $("#cfg-padrao").classList.toggle("ativo", !custom); $("#cfg-custom").classList.toggle("ativo", custom);
    $("#cfg-padrao").disabled = $("#cfg-custom").disabled = !souAnf;
    var box = $("#cfg-temas"); box.innerHTML = ""; box.classList.toggle("oculto", !custom);
    if (custom) {
      var q = cfg.qtd; Object.keys(q).forEach(function (k) { soma += q[k]; });
      Object.keys(q).forEach(function (k) {
        var li = h("div", { class: "cfg-linha" }, '<span class="cfg-nome"><i style="background:' + corTema(k) + '"></i>' + simbolo(k) + " " + esc(TEMAS[k] ? TEMAS[k].curto : k) + "</span>");
        var menos = h("button", { class: "btn mini secundario", type: "button" }, "−"), mais = h("button", { class: "btn mini", type: "button" }, "+");
        menos.disabled = !souAnf || q[k] <= 1; mais.disabled = !souAnf || q[k] >= 8 || soma >= TOT;
        menos.onclick = function () { ajustaCasas(k, -1); }; mais.onclick = function () { ajustaCasas(k, 1); };
        li.appendChild(menos); li.appendChild(h("b", null, String(q[k]))); li.appendChild(mais); box.appendChild(li);
      });
    }
    $("#cfg-total").textContent = custom ? "Casas de tema: " + soma + "/" + TOT + (soma === TOT ? " ✔" : " · faltam " + (TOT - soma)) : "Quantidade de casas de cada tema sorteada a cada partida (1 a 8).";
    $("#btn-iniciar").classList.toggle("oculto", !souAnf); $("#btn-iniciar").disabled = n < 2 || (custom && soma !== TOT);
    $("#espera-dica").textContent = souAnf ? (n < 2 ? "Aguardando pelo menos mais 1 jogador…" : "Pode iniciar com " + n + "/4 jogadores.") : "Aguardando quem criou a sala iniciar a partida…";
  }

  function ajustaCasas(k, d) { var q = {}; Object.keys(sala.config.qtd).forEach(function (x) { q[x] = sala.config.qtd[x]; }); q[k] += d; sock.emit("config", { modo: "custom", qtd: q }); }
  $("#cfg-padrao").onclick = function () { sock.emit("config", { modo: "padrao" }); };
  $("#cfg-custom").onclick = function () { sock.emit("config", { modo: "custom", qtd: sala && sala.config && sala.config.qtd }); };

  // Tabuleiro
  function coord(i, n) { var L = n - 1; if (i <= L) return [0, i]; if (i <= 2 * L) return [i - L, L]; if (i <= 3 * L) return [L, L - (i - 2 * L)]; return [L - (i - 3 * L), 0]; }
  // Tabuleiro desenhado num único <canvas>: as casas vêm sorteadas do servidor; aqui só desenhamos o que chegou.
  var SIMB = { quimica: "🧪", historia: "👑", ciencias: "🔬", geografia: "🌍", visuals: "📷", bonus: "❤️", desafio: "⚔️", sorte: "❓" };
  var CORPECA = { vermelho: "#ef233c", azul: "#2563eb", amarelo: "#facc15", verde: "#16a34a" };
  function simbolo(k) { return SIMB[k] || (TEMAS[k] && TEMAS[k].simbolo) || "💡"; }
  function desenhaTabuleiro() {
    var lg = $("#legenda"); lg.innerHTML = "";
    Object.keys(TEMAS).forEach(function (k) { lg.innerHTML += '<span class="it"><i style="background:' + corTema(k) + '"></i>' + simbolo(k) + " " + esc(TEMAS[k].curto) + "</span>"; });
    Object.keys(ESPECIAL).forEach(function (k) { if (!sala.jogo.tabuleiro.some(function (c) { return c.tipo === k; })) return; lg.innerHTML += '<span class="it"><i style="background:' + ESPECIAL[k].cor + '"></i>' + ESPECIAL[k].simb + " " + ESPECIAL[k].nome + "</span>"; });
    desenhaCanvas();
  }
  function desenhaPecas() { desenhaCanvas(); }
  function retRed(x, y, w, hh, r) { var c = this; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + hh, r); c.arcTo(x + w, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function clareia(hex, f) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function m(v) { return Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)); } return "rgb(" + m(r) + "," + m(g) + "," + m(b) + ")"; }
  function pecaCanvas(c, cx, base, tam, cor, nome, sobe, perso) {
    // personagem (respira, balança de leve e pisca)
    var t = Date.now() / 1000, fase = (cx * 7 + base * 3) % 6.28, hh = tam;
    var bob = Math.sin(t * 2.2 + fase) * tam * 0.03, resp = 1 + Math.sin(t * 2.2 + fase) * 0.025;
    var pisca = ((t + fase) % 4) < 0.14;
    var im = Personagens.imagem(perso || 0, cor, pisca), w = tam * 0.83, ih = tam;
    c.save();
    c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(cx, base, w * 0.4, w * 0.1, 0, 0, Math.PI * 2); c.fill();
    if (im.complete && im.naturalWidth) { c.translate(cx, base); c.scale(1, resp); c.drawImage(im, -w / 2, -ih + bob, w, ih); }
    c.restore(); c.save();
    var hy = base - hh * 0.8, hr = hh * 0.25;
    // nome
    var fs = Math.max(9, Math.round(tam * 0.3)); c.font = "800 " + fs + "px Outfit, Nunito, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    var txt = String(nome || "").slice(0, 8), tw = c.measureText(txt).width + 10, ty = hy - hr - fs * 0.75 - (sobe ? fs * 1.35 : 0);
    c.fillStyle = cor; retRed.call(c, cx - tw / 2, ty - fs * 0.62, tw, fs * 1.3, fs * 0.6); c.fill();
    c.lineWidth = 1.5; c.strokeStyle = "#fff"; c.stroke();
    c.fillStyle = cor === CORPECA.amarelo ? "#3b2a00" : "#fff"; c.fillText(txt, cx, ty + 1);
    c.restore();
  }
  function desenhaCanvas() {
    if (!sala || !sala.jogo) return;
    var tab = $("#tabuleiro"), wrap = tab.parentNode, cv = $("#tab-canvas");
    if (!cv) { cv = document.createElement("canvas"); cv.id = "tab-canvas"; tab.insertBefore(cv, tab.firstChild); }
    // Largura disponível; no PC também limita pela altura da janela pra caber na tela
    var larg = wrap.clientWidth || (window.innerWidth - 28), alt = window.innerWidth >= 900 ? window.innerHeight - 64 : 9999;
    var W = Math.floor(Math.min(larg, alt, 860));
    if (!(W >= 280)) W = 300;
    tab.style.width = W + "px"; tab.style.height = W + "px";
    var dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(W * dpr); }
    cv.style.width = W + "px"; cv.style.height = W + "px";
    var c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, W);
    var g = sala.jogo, N = g.tabuleiro.length, n = Math.round(N / 4) + 1, pad = Math.max(8, W * 0.02), cel = (W - 2 * pad) / n, gap = Math.max(2, cel * 0.06);
    // centro (área do dado) ocupa o miolo
    var ct = $(".centro"); ct.style.left = ct.style.top = (pad + cel) + "px"; ct.style.width = ct.style.height = (W - 2 * pad - 2 * cel) + "px";
    // moldura branca com borda laranja
    c.save(); c.shadowColor = "rgba(120,40,0,.35)"; c.shadowBlur = 18; c.shadowOffsetY = 6;
    c.fillStyle = "#fff"; retRed.call(c, 0, 0, W, W, W * 0.05); c.fill(); c.restore();
    var gm = c.createLinearGradient(0, 0, W, W); gm.addColorStop(0, "#fff7ec"); gm.addColorStop(1, "#ffe6c7");
    c.fillStyle = gm; retRed.call(c, pad + cel, pad + cel, W - 2 * pad - 2 * cel, W - 2 * pad - 2 * cel, cel * 0.35); c.fill();
    c.lineWidth = 3; c.strokeStyle = "#ff8a1f"; retRed.call(c, 1.5, 1.5, W - 3, W - 3, W * 0.05); c.stroke();
    g.tabuleiro.forEach(function (casa, i) {
      try {
        var rc = coord(i, n), x = pad + rc[1] * cel + gap, y = pad + rc[0] * cel + gap, s = cel - 2 * gap, r = s * 0.22;
        var cor = casa.tipo === "tema" ? corTema(casa.tema) : (ESPECIAL[casa.tipo] || {}).cor || "#999";
        c.save(); c.shadowColor = "rgba(0,0,0,.22)"; c.shadowBlur = s * 0.12; c.shadowOffsetY = s * 0.06;
        var gc = c.createLinearGradient(x, y, x, y + s); gc.addColorStop(0, clareia(cor, 0.22)); gc.addColorStop(1, clareia(cor, -0.18));
        if (casa.tipo === "desafio") { // brilho pulsante vermelho/dourado
          var pu = 0.5 + 0.5 * Math.sin(Date.now() / 180);
          c.shadowColor = "rgba(255," + Math.round(60 + 140 * pu) + ",0,1)"; c.shadowBlur = s * (0.25 + 0.45 * pu); c.shadowOffsetY = 0;
          gc = c.createLinearGradient(x, y, x, y + s); gc.addColorStop(0, "#3b0a0a"); gc.addColorStop(1, "#000");
        }
        c.fillStyle = gc; retRed.call(c, x, y, s, s, r); c.fill(); c.restore();
        if (casa.tipo === "desafio") {
          c.save(); c.lineWidth = Math.max(2, s * (0.06 + 0.05 * pu)); c.strokeStyle = "rgb(255," + Math.round(190 - 150 * pu) + ",0)";
          retRed.call(c, x + 1, y + 1, s - 2, s - 2, r); c.stroke();
          var gg = c.createRadialGradient(x + s / 2, y + s / 2, s * 0.05, x + s / 2, y + s / 2, s * 0.38); gg.addColorStop(0, "#fff7b0"); gg.addColorStop(0.6, "#ffcc00"); gg.addColorStop(1, "#ff3d00");
          c.fillStyle = gg; c.beginPath(); c.arc(x + s / 2, y + s / 2, s * (0.34 + 0.03 * pu), 0, Math.PI * 2); c.fill();
          c.textAlign = "center"; c.textBaseline = "middle"; c.font = Math.round(s * 0.42) + "px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";
          c.fillText("⚔️", x + s / 2, y + s / 2 + s * 0.02);
          c.font = Math.round(s * 0.24) + "px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif"; c.fillText("⚡", x + s * 0.8, y + s * 0.2);
          c.restore(); return;
        }
        // brilho superior
        c.fillStyle = "rgba(255,255,255,.22)"; retRed.call(c, x + s * 0.08, y + s * 0.06, s * 0.84, s * 0.32, r * 0.7); c.fill();
        // círculo branco com símbolo
        c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.arc(x + s / 2, y + s / 2, s * 0.3, 0, Math.PI * 2); c.fill();
        c.textAlign = "center"; c.textBaseline = "middle";
        var sb = simbolo(casa.tipo === "tema" ? casa.tema : casa.tipo);
        c.font = Math.round(s * 0.34) + "px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif"; c.fillStyle = cor;
        c.fillText(sb, x + s / 2, y + s / 2 + s * 0.02);
        if (i === 0) { c.font = "800 " + Math.max(8, Math.round(s * 0.16)) + "px Outfit, Nunito, sans-serif"; c.fillStyle = "#fff"; c.fillText("SAÍDA", x + s / 2, y + s * 0.9); }
      } catch (e) { console.error("casa " + i, e); }
    });
    // destinos possíveis (escolha de lado)
    layoutTab = { pad: pad, cel: cel, n: n, N: N };
    if (g.fase === "direcao" && g.destinos) g.destinos.forEach(function (d, k) {
      var rc = coord(d, n), x = pad + rc[1] * cel + gap / 2, y = pad + rc[0] * cel + gap / 2, s = cel - gap;
      c.save(); c.shadowColor = "#ff6a00"; c.shadowBlur = 16; c.lineWidth = Math.max(3, cel * 0.09); c.strokeStyle = "#ff6a00";
      retRed.call(c, x, y, s, s, s * 0.24); c.stroke(); c.restore();
      c.lineWidth = 2; c.strokeStyle = "#fff"; retRed.call(c, x + 3, y + 3, s - 6, s - 6, s * 0.2); c.stroke();
      var fs = Math.max(10, Math.round(cel * 0.26)); c.font = "800 " + fs + "px Outfit, Nunito, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      var tx = k === 0 ? "▶" : "◀"; c.fillStyle = "#ff6a00"; c.beginPath(); c.arc(x + s - fs * 0.5, y + fs * 0.5, fs * 0.62, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#fff"; c.fillText(tx, x + s - fs * 0.5, y + fs * 0.55);
    });
    // peças
    var porCasa = {};
    sala.jogadores.forEach(function (p) { if (!p.vivo) return; var pos = posVisivel[p.token]; if (pos === undefined) pos = p.pos; (porCasa[pos] = porCasa[pos] || []).push(p); });
    Object.keys(porCasa).forEach(function (pos) {
      var lista = porCasa[pos], rc = coord(+pos, n), k = lista.length;
      lista.forEach(function (p, j) {
        var tam = k === 1 ? cel * 0.78 : cel * 0.55, ox = k === 1 ? 0.5 : (j % 2 ? 0.72 : 0.28), oy = k <= 2 ? 0.92 : (j < 2 ? 0.6 : 0.98);
        pecaCanvas(c, pad + rc[1] * cel + ox * cel, pad + rc[0] * cel + oy * cel, tam, CORPECA[p.cor] || "#666", p.nome, k > 1 && j % 2 === 1, p.perso || 0);
      });
    });
  }
  var layoutTab = null;
  document.addEventListener("click", function (e) {
    if (e.target.id !== "tab-canvas" || !podeEscolherDirecao() || !layoutTab) return;
    var r = e.target.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, L = layoutTab;
    sala.jogo.destinos.forEach(function (d, k) {
      var rc = coord(d, L.n), x = L.pad + rc[1] * L.cel, y = L.pad + rc[0] * L.cel;
      if (px >= x && px <= x + L.cel && py >= y && py <= y + L.cel) escolheDirecao(k === 0 ? 1 : -1);
    });
  });
  function redesenha() { if (sala && sala.jogo && telaAtual === "jogo") desenhaCanvas(); }
  window.addEventListener("resize", redesenha);
  if (window.ResizeObserver) new ResizeObserver(redesenha).observe(document.querySelector(".tabuleiro-wrap"));
  function animaMovimento() {
    if (animPassos) return;
    var N = sala.jogo.tabuleiro.length;
    animPassos = setInterval(function () {
      var mudou = false;
      sala.jogadores.forEach(function (p) { if (posVisivel[p.token] === undefined) posVisivel[p.token] = p.pos; if (posVisivel[p.token] !== p.pos) { posVisivel[p.token] = (posVisivel[p.token] + (sala.jogo.sentido === -1 && p === sala.jogadores[sala.jogo.vez] ? -1 : 1) + N) % N; mudou = true; } });
      if (mudou) { Som.passo(); desenhaPecas(); } else { clearInterval(animPassos); animPassos = null; }
    }, 240);
  }
  var FACES = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function desenhaDado(v) { var d = $("#dado"); d.innerHTML = ""; for (var i = 0; i < 9; i++) d.appendChild(h("i", { class: (FACES[v] || []).indexOf(i) >= 0 ? "on" : "" })); }
  var dadoAnim = null, ultimaChaveDado = null;
  function rolaDadoVisual(v) { var d = $("#dado"), n = 0; d.classList.add("rolando"); clearInterval(dadoAnim); dadoAnim = setInterval(function () { desenhaDado(1 + Math.floor(Math.random() * 6)); if (++n > 6) { clearInterval(dadoAnim); d.classList.remove("rolando"); desenhaDado(v); animaMovimento(); } }, 80); }

  function restante() { return sala && sala.jogo && sala.jogo.prazo ? Math.max(0, sala.jogo.prazo - (Date.now() + desloc)) : 0; }
  function desenhaJogo() {
    var g = sala.jogo, me = meuJogador(), daVez = sala.jogadores[g.vez], minhaVez = me && daVez && me.token === daVez.token;
    $("#jogo-nome").textContent = sala.nome + " · rodada " + g.rodada;
    $("#btn-voltar-lobby").textContent = sala.solo ? "Voltar ao menu" : "Voltar às salas";
    // painel
    var pj = $("#painel-jogadores"); pj.innerHTML = "";
    sala.jogadores.forEach(function (p, i) {
      var d = h("div", { class: "jog" + (i === g.vez && g.fase !== "fim" ? " vez" : "") });
      d.appendChild(peca(p));
      var marcas = (p.extra ? ' <span class="selo">2x</span>' : "") + (p.pula ? ' <span class="selo">🚫</span>' : "") + (p.digitar ? ' <span class="selo">💀</span>' : "");
      if (sala.solo) marcas += ' <span class="selo">✔ ' + p.acertos + "/" + p.respondidas + "</span>";
      var vidas = p.vivo ? "❤️".repeat(p.vidas) + marcas : '<span class="reprovado">' + (p.desistiu ? "Desistiu" : "Reprovado") + "</span>";
      d.appendChild(h("div", { class: "info" }, '<div class="n">' + esc(p.nome) + (p.token === eu.curto ? " (você)" : "") + (p.conectado ? "" : " ⚠") + '</div><div class="vidas">' + vidas + "</div>"));
      pj.appendChild(d);
    });
    // centro
    $("#vez-texto").textContent = g.fase === "fim" ? "Fim de jogo" : minhaVez ? "Sua vez!" : "Vez de " + daVez.nome;
    var podeRolar = g.fase === "rolar" && minhaVez;
    $("#btn-rolar").classList.toggle("oculto", !podeRolar); $("#btn-rolar").disabled = !podeRolar;
    $("#direcao").classList.toggle("oculto", !podeEscolherDirecao());
    if (g.fase === "direcao" && !g.aviso) $("#aviso").textContent = "";
    $("#aviso").textContent = g.aviso || "";
    var ul = $("#log"); ul.innerHTML = ""; g.log.slice().reverse().forEach(function (t) { ul.appendChild(h("li", null, esc(t))); });
    $("#faixa-espectador").classList.toggle("oculto", !(me && !me.vivo && g.fase !== "fim"));
    // dado e peças
    var chaveDado = g.rodada + ":" + g.vez + ":" + g.dado;
    if ((g.fase === "direcao" || g.fase === "movendo") && g.dado && ultimaChaveDado !== chaveDado) { ultimaChaveDado = chaveDado; rolaDadoVisual(g.dado); }
    else { if (!dadoAnim || !$("#dado").classList.contains("rolando")) desenhaDado(g.dado || 1); animaMovimento(); }
    [desenhaPecas, desenhaPergunta, desenhaCartas, desenhaEscolha, desenhaSorte, desenhaFim].forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  }
  function fechaModais() { $$(".modal").forEach(function (m) { m.classList.add("oculto"); }); }

  var chavePergunta = null;
  function desenhaPergunta() {
    var g = sala.jogo, m = $("#modal-pergunta"), pg = g.pergunta;
    if (!pg || (g.fase !== "pergunta" && g.fase !== "resultado")) { m.classList.add("oculto"); return; }
    m.classList.remove("oculto");
    var me = meuJogador(), possoResponder = me && pg.quem.indexOf(me.token) >= 0 && pg.respostas[me.token] === undefined && !pg.encerrada;
    var digito = me && pg.digitam && pg.digitam.indexOf(me.token) >= 0;
    var chave = g.rodada + ":" + g.vez + ":" + pg.texto + ":" + pg.tipo;
    $("#mp-tipo").textContent = TIPO_NOME[pg.tipo] || "Pergunta";
    $("#mp-banner").classList.toggle("oculto", pg.tipo !== "desafio"); m.classList.toggle("eh-desafio", pg.tipo === "desafio");
    $("#mp-tema").outerHTML = '<span id="mp-tema">' + chipTema(pg.tema) + "</span>";
    var nomes = pg.quem.map(function (c) { var p = jogadorPor(c); return p ? p.nome : "?"; });
    var digitamNomes = (pg.digitam || []).map(function (c) { var p = jogadorPor(c); return p ? p.nome : "?"; });
    var txtQuem = pg.tipo === "desafio" ? "Desafio para todos: quem acertar primeiro escolhe ganhar 1 vida ou tirar 1 vida de um adversário." : pg.tipo === "bonus" ? nomes[0] + " responde. Se acertar, ganha 1 vida." : pg.tipo === "cerebro" ? nomes[0] + " responde uma pergunta difícil (carta 🧠)." : nomes[0] + " responde.";
    if (digitamNomes.length && pg.opcoes.length) txtQuem += " 💀 " + digitamNomes.join(", ") + " digita a resposta.";
    else if (!pg.opcoes.length) txtQuem += " Digite a resposta.";
    $("#mp-quem").textContent = txtQuem;
    var htmlQ = formataPergunta(pg), mt = $("#mp-texto"); if (mt.dataset.h !== htmlQ) { mt.dataset.h = htmlQ; mt.innerHTML = htmlQ; }
    var box = $("#mp-opcoes"); box.innerHTML = ""; box.style.gridTemplateColumns = pg.opcoes.length === 6 && window.innerWidth > 420 ? "1fr 1fr 1fr" : "";
    var mostraBotoes = pg.opcoes.length && !(digito && !pg.encerrada);
    if (mostraBotoes) pg.opcoes.forEach(function (op, i) {
      var b = h("button", { class: "opcao" }, esc(op)); b.disabled = !possoResponder || digito;
      var marcas = h("span", { class: "marcas" });
      Object.keys(pg.respostas).forEach(function (c) { if (pg.respostas[c] === i) { var p = jogadorPor(c); if (p) marcas.appendChild(h("span", { class: "marca", style: "background:var(--" + p.cor + ")", title: p.nome })); } });
      b.appendChild(marcas);
      if (me && pg.respostas[me.token] === i) b.classList.add("minha");
      if (pg.encerrada) { if (i === pg.correta) b.classList.add("certa"); else if (marcas.childNodes.length) b.classList.add("errada"); }
      b.onclick = function () { if (!possoResponder) return; possoResponder = false; $$(".opcao", box).forEach(function (x) { x.disabled = true; }); b.classList.add("minha"); sock.emit("responder", i); };
      box.appendChild(b);
    });
    // resposta digitada (pergunta sem alternativas ou efeito 💀)
    var f = $("#mp-form"), inp = $("#mp-input");
    var mostraInput = digito && possoResponder;
    f.classList.toggle("oculto", !mostraInput);
    if (mostraInput && chavePergunta !== chave) { inp.value = ""; inp.disabled = false; if (window.matchMedia("(pointer:fine)").matches) setTimeout(function () { inp.focus(); }, 50); }
    chavePergunta = chave;
    f.onsubmit = function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v || !possoResponder) return; possoResponder = false; inp.disabled = true; sock.emit("responder", v); f.classList.add("oculto"); };
    var r = $("#mp-resultado");
    if (pg.encerrada) {
      var extra = "";
      if (pg.textos) Object.keys(pg.textos).forEach(function (c) { var p = jogadorPor(c); extra += " " + (p ? p.nome : "?") + " digitou “" + pg.textos[c] + "” " + (pg.acertos && pg.acertos[c] ? "✔" : "✘") + "."; });
      r.textContent = (g.aviso || "") + " Resposta: " + (pg.resposta || pg.opcoes[pg.correta] || "") + "." + extra;
      r.className = "feedback " + (/acertou|certa|ganhou/.test(g.aviso || "") ? "ok" : "erro");
    }
    else { r.textContent = possoResponder ? "" : (me && pg.respostas[me.token] !== undefined ? "Resposta enviada. Aguardando…" : "Assistindo…"); r.className = "feedback"; }
  }
  function desenhaEscolha() {
    var g = sala.jogo, m = $("#modal-escolha"), e = g.escolhaDesafio;
    if (!e || g.fase !== "escolhaDesafio") { m.classList.add("oculto"); return; }
    m.classList.remove("oculto");
    var v = jogadorPor(e.quem), me = meuJogador(), sou = me && me.token === e.quem, box = $("#me-botoes");
    $("#me-texto").textContent = sou ? "Você acertou primeiro! Escolha:" : (v ? v.nome : "?") + " acertou primeiro e está escolhendo…";
    if (box.dataset.chave === e.quem + g.rodada) return;
    box.dataset.chave = e.quem + g.rodada; box.innerHTML = "";
    if (!sou) return;
    var b = h("button", { class: "btn grande" }, "❤️ Ganhar 1 vida"); b.disabled = v.vidas >= 4;
    b.onclick = function () { $$("button", box).forEach(function (x) { x.disabled = true; }); sock.emit("desafio", "vida"); };
    box.appendChild(b);
    sala.jogadores.forEach(function (o) {
      if (!o.vivo || o.token === e.quem) return;
      var bo = h("button", { class: "btn grande secundario" }); bo.appendChild(peca(o)); bo.appendChild(h("span", null, "Tirar 1 vida de " + esc(o.nome)));
      bo.onclick = function () { $$("button", box).forEach(function (x) { x.disabled = true; }); sock.emit("desafio", o.token); };
      box.appendChild(bo);
    });
  }
  function desenhaSorte() {
    var g = sala.jogo, m = $("#modal-sorte"), st = g.sorte;
    if (!st || ["sorte", "sorteAlvo", "sorteFeito"].indexOf(g.fase) < 0) { m.classList.add("oculto"); return; }
    m.classList.remove("oculto");
    var quem = jogadorPor(st.quem), me = meuJogador(), sou = me && me.token === st.quem, nome = quem ? quem.nome : "?";
    var ef = st.cartas && st.escolha !== null ? st.cartas[st.escolha] : null;
    $("#ms-texto").textContent = g.fase === "sorte" ? (sou ? "Escolha uma das 5 cartas!" : nome + " está escolhendo uma carta…")
      : g.fase === "sorteAlvo" ? (sou ? "Escolha o oponente para a carta " + SORTE[ef].nome + ":" : nome + " tirou " + SORTE[ef].nome + "…") : "";
    var box = $("#ms-cartas"), chave = st.quem + g.rodada + ":" + (st.cartas ? "v" : "f");
    if (box.dataset.chave !== chave) {
      box.dataset.chave = chave; box.innerHTML = "";
      for (var i = 0; i < 5; i++) (function (i) {
        var b = h("button", { class: "carta" }); b.disabled = !(sou && g.fase === "sorte");
        var k = st.cartas ? st.cartas[i] : null, c = k ? SORTE[k] : null;
        b.innerHTML = '<div class="face verso"><span>?</span></div><div class="face frente">' + (c ? '<span class="simb">' + c.simb + '</span><span class="nome">' + c.nome + '</span><span class="desc">' + c.desc + "</span>" : "") + "</div>";
        if (st.escolha === i) b.classList.add("escolhida"); else if (c) b.classList.add("apagada");
        b.onclick = function () { if (b.disabled) return; $$(".carta", box).forEach(function (x) { x.disabled = true; }); b.classList.add("escolhida"); sock.emit("sorte", i); };
        box.appendChild(b);
        if (c) setTimeout(function () { b.classList.add("virada"); }, i === st.escolha ? 100 : 700);
      })(i);
    }
    var al = $("#ms-alvos"), chA = g.fase + st.quem + g.rodada;
    if (al.dataset.chave !== chA) {
      al.dataset.chave = chA; al.innerHTML = "";
      var ops = sala.jogadores.filter(function (o) { return o.vivo && o.token !== st.quem; });
      if (g.fase === "sorteAlvo" && sou && ops.length > 1) ops.forEach(function (o) {
        var bo = h("button", { class: "btn grande secundario" }); bo.appendChild(peca(o)); bo.appendChild(h("span", null, esc(o.nome)));
        bo.onclick = function () { $$("button", al).forEach(function (x) { x.disabled = true; }); sock.emit("sorteAlvo", o.token); };
        al.appendChild(bo);
      });
    }
    var r = $("#ms-resultado");
    r.textContent = g.fase === "sorte" ? "" : (g.aviso || ""); r.className = "feedback" + (g.fase === "sorteFeito" ? " ok" : "");
  }
  function desenhaCartas() {
    var g = sala.jogo, m = $("#modal-cartas"), c = g.cartas;
    if (!c || (g.fase !== "cartas" && g.fase !== "revelar")) { m.classList.add("oculto"); return; }
    m.classList.remove("oculto");
    var alvo = jogadorPor(c.alvo), me = meuJogador(), souAlvo = me && me.token === c.alvo, pode = souAlvo && g.fase === "cartas";
    $("#mc-texto").textContent = souAlvo && g.fase === "revelar" ? "Você escolheu uma carta…" : pode ? "Você está na última vida. Escolha uma carta: se for a Dama, você escapa!" : alvo.nome + " está na última vida e vai escolher uma carta. Se for a Dama, escapa!";
    var box = $("#mc-cartas");
    if (box.dataset.chave !== c.alvo + g.fase) {
      box.dataset.chave = c.alvo + g.fase; box.innerHTML = "";
      for (var i = 0; i < 3; i++) (function (i) {
        var b = h("button", { class: "carta" }); b.disabled = !pode;
        var face = c.reveladas ? CARTA[c.reveladas[i]] : null;
        b.innerHTML = '<div class="face verso"></div><div class="face frente ' + (face ? face.c : "") + '">' + (face ? '<span class="letra">' + face.l + face.naipe + '</span><span class="nome">' + face.n + "</span>" : "") + "</div>";
        if (c.escolha === i) b.classList.add("escolhida");
        b.onclick = function () { if (!pode) return; pode = false; $$(".carta", box).forEach(function (x) { x.disabled = true; }); b.classList.add("escolhida"); sock.emit("carta", i); };
        box.appendChild(b);
        if (face) setTimeout(function () { b.classList.add("virada"); }, i === c.escolha ? 150 : 900);
      })(i);
    }
    var r = $("#mc-resultado");
    if (g.fase === "revelar") { r.textContent = c.escapou ? (souAlvo ? "Você" : alvo.nome) + " encontrou a Dama e escapou!" : (souAlvo ? "Você foi reprovado!" : alvo.nome + " foi reprovado!"); r.className = "feedback " + (c.escapou ? "ok" : "erro"); }
    else { r.textContent = ""; r.className = "feedback"; }
  }
  function desenhaFim() {
    var g = sala.jogo, m = $("#modal-fim");
    if (g.fase !== "fim") { m.classList.add("oculto"); return; }
    m.classList.remove("oculto");
    var v = g.vencedor && jogadorPor(g.vencedor), box = $("#mf-vencedor"); box.innerHTML = "";
    if (v) { box.appendChild(h("div", { class: "coroa" }, "👑")); box.appendChild(peca(v)); }
    $("#mf-texto").textContent = v ? v.nome + " venceu o Quizzble!" : sala.solo ? g.aviso : "Fim de jogo.";
    var ul = $("#mf-lista"); ul.innerHTML = "";
    sala.jogadores.forEach(function (p) { if (p === v) return; var li = h("li"); li.appendChild(peca(p)); li.appendChild(h("span", null, esc(p.nome) + ' <span class="anfitriao">· ' + (p.desistiu ? "desistiu" : "reprovado") + "</span>")); ul.appendChild(li); });
    $("#btn-revanche").classList.toggle("oculto", sala.anfitriao !== eu.curto);
  }
  // relógio dos prazos
  setInterval(function () { // pulso das casas de desafio
    if (!sala || !sala.jogo || document.hidden) return;
    var cv = $("#tab-canvas"); if (cv && cv.offsetParent) desenhaCanvas();
  }, 110);
  setInterval(function () {
    if (sala && sala.rapido && telaAtual === "rapido-jogo") {
      var r = sala.rapido, ms = restanteRapido();
      var total = r.fase === "pergunta" ? (sala.tipo === "artes" ? 15000 : 7000) : (r.fase === "fim" ? 4500 : 1400);
      var pct = r.prazo ? Math.min(100, ms / total * 100) : 0;
      var b = $("#rapido-barra");
      if (b) { b.style.width = pct + "%"; b.classList.toggle("urgente", r.fase === "pergunta" && ms < 3000); }
      if (r.fase === "pergunta" && ms > 0 && ms < 3000 && Math.floor(ms / 1000) !== desenhaJogoRapido._s) { desenhaJogoRapido._s = Math.floor(ms / 1000); Som.tique(); }
      return;
    }
    if (!sala || !sala.jogo || telaAtual !== "jogo") return;
    var g = sala.jogo, ms = restante();
    var total = g.fase === "pergunta" ? 15000 : 20000;
    var pct = g.prazo ? Math.min(100, ms / total * 100) : 0;
    if (g.fase === "pergunta") { var b = $("#mp-barra"); b.style.width = pct + "%"; b.classList.toggle("urgente", ms < 5000); if (ms > 0 && ms < 5000 && Math.floor(ms / 1000) !== desenhaJogo._s) { desenhaJogo._s = Math.floor(ms / 1000); Som.tique(); } }
    if (g.fase === "cartas") { var c = $("#mc-barra"); c.style.width = pct + "%"; }
    if (g.fase === "escolhaDesafio") $("#me-barra").style.width = pct + "%";
    if (g.fase === "sorte" || g.fase === "sorteAlvo") $("#ms-barra").style.width = pct + "%";
    $("#prazo-rolar").textContent = g.fase === "rolar" && g.prazo ? "rolagem automática em " + Math.ceil(ms / 1000) + "s" : g.fase === "direcao" && g.prazo ? "escolha o lado · avança sozinho em " + Math.ceil(ms / 1000) + "s" : "";
  }, 200);

  function sonsDeTransicao(a, s) {
    if (!a || !a.jogo) { Som.pergunta(); return; }
    var g0 = a.jogo, g = s.jogo, me = meuJogador();
    if (g.fase === "direcao" && g0.fase !== "direcao") Som.dado();
    if (g.fase === "pergunta" && g0.fase !== "pergunta") Som.pergunta();
    if (g.fase === "resultado" && g0.fase === "pergunta") { var pg = g.pergunta; (/acertou|certa|ganhou/.test(g.aviso || "") ? Som.certo : Som.errado)(); }
    if (g.fase === "cartas" && g0.fase !== "cartas") Som.carta();
    if (g.fase === "revelar" && g0.fase !== "revelar") { Som.carta(); setTimeout(g.cartas && g.cartas.escapou ? Som.escapou : Som.reprovado, 700); }
    if (g.fase === "fim" && g0.fase !== "fim") Som.vitoria();
    if ((g.fase === "sorte" || g.fase === "escolhaDesafio") && g0.fase !== g.fase) Som.carta();
    if (g.fase === "sorteAlvo" && g0.fase === "sorte") Som.carta();
    if (g.fase === "sorteFeito" && g0.fase !== "sorteFeito") Som.certo();
    if (g.fase === "rolar" && g0.fase !== "rolar" && me && s.jogadores[g.vez].token === me.token) Som.vez();
  }


  // ---------- Modos rápidos (Bandeira / Artes Visuais) ----------
  var modoRapido = "bandeira";
  var listasRapido = { bandeira: [], artes: [] };
  var ultimaChaveRapido = "";
  function nomeModo(t) { return t === "artes" ? "Modo Artes Visuais" : "Modo Bandeira"; }
  function exigeNomeRapido() {
    if (!meuNome()) { toast("Escolha seu nome primeiro."); (inputRapidoNome || inputNome).focus(); return false; }
    return true;
  }
  function abreLobbyRapido(tipo) {
    modoRapido = tipo === "artes" ? "artes" : "bandeira";
    inputRapidoNome.value = meuNome();
    $("#rapido-lobby-titulo").textContent = nomeModo(modoRapido);
    atualizaLobbyRapido();
    mostra("rapido-lobby");
    conecta();
  }
  $("#btn-modo-bandeira").onclick = function () { abreLobbyRapido("bandeira"); };
  $("#btn-modo-artes").onclick = function () { abreLobbyRapido("artes"); };
  $("#btn-rapido-voltar-inicio").onclick = function () { mostra("inicio"); };

  function desenhaListaRapido(dados) {
    if (dados) listasRapido = dados;
    atualizaLobbyRapido();
  }
  function atualizaLobbyRapido() {
    var ul = $("#lista-rapido"); if (!ul) return;
    var lista = (listasRapido && listasRapido[modoRapido]) || [];
    ul.innerHTML = "";
    if (!lista.length) { ul.appendChild(h("li", { class: "vazia" }, "Nenhuma sala aberta. Crie a primeira!")); return; }
    lista.forEach(function (s) {
      var li = h("li");
      li.innerHTML = '<span class="nome-sala">' + esc(s.nome) + '</span><span class="estado">' + (s.estado === "espera" ? "esperando" : s.estado === "jogando" ? "em jogo" : "terminou") + '</span><span class="contagem">' + s.n + "/" + s.max + "</span>";
      var b = h("button", { class: "btn" }, "Entrar"); b.disabled = s.estado !== "espera" || s.n >= s.max;
      b.onclick = function () { if (!exigeNomeRapido()) return; sock.emit("entrar", s.id, function (r) { if (r && r.erro) toast(r.erro); }); };
      li.appendChild(b); ul.appendChild(li);
    });
  }
  function criaRapido(solo) {
    if (!exigeNomeRapido()) return;
    conecta(function () {
      var nomeSala = $("#rapido-nome-sala").value.trim() || ("Sala de " + meuNome());
      sock.emit("criarRapido", { tipo: modoRapido, nome: nomeSala, solo: !!solo }, function (r) { if (r && r.erro) toast(r.erro); });
    });
  }
  $("#btn-rapido-solo").onclick = function () { criaRapido(true); };
  $("#form-rapido-criar").onsubmit = function (e) { e.preventDefault(); criaRapido(false); };
  $("#form-rapido-entrar").onsubmit = function (e) {
    e.preventDefault();
    if (!exigeNomeRapido()) return;
    var id = ($("#rapido-codigo").value || "").trim().toLowerCase();
    if (!/^[a-f0-9]{6}$/.test(id)) { toast("O código tem 6 caracteres (letras e números)."); return; }
    conecta(function () { sock.emit("entrar", id, function (r) { if (r && r.erro) toast(r.erro); }); });
  };

  function linkSala(id) { return location.origin + location.pathname + "?sala=" + id; }
  function recebeSalaRapido(s, antes) {
    modoRapido = s.tipo;
    if (s.estado === "espera") {
      ultimaChaveRapido = "";
      fechaModais();
      desenhaEsperaRapido();
      if (telaAtual !== "rapido-espera") mostra("rapido-espera");
      return;
    }
    if (telaAtual !== "rapido-jogo") mostra("rapido-jogo");
    sonsRapido(antes, s);
    desenhaJogoRapido();
  }
  function desenhaEsperaRapido() {
    $("#rapido-espera-nome").textContent = sala.nome;
    $("#rapido-espera-n").textContent = "(" + sala.jogadores.length + "/4)";
    $("#rapido-codigo-exibe").textContent = (sala.id || "").toUpperCase();
    var link = linkSala(sala.id);
    var elLink = $("#rapido-link");
    elLink.textContent = link;
    elLink.dataset.copiar = link;
    var ul = $("#rapido-espera-jogadores"); ul.innerHTML = "";
    sala.jogadores.forEach(function (p) {
      var li = h("li"); li.appendChild(peca(p));
      li.appendChild(h("span", null, esc(p.nome) + (p.token === eu.curto ? " (você)" : "") + (p.token === sala.anfitriao ? ' <span class="anfitriao">· criou a sala</span>' : "") + (p.conectado ? "" : ' <span class="anfitriao">· reconectando…</span>')));
      ul.appendChild(li);
    });
    var souAnf = sala.anfitriao === eu.curto;
    $("#btn-rapido-iniciar").classList.toggle("oculto", !souAnf);
    $("#rapido-espera-dica").textContent = souAnf
      ? (sala.jogadores.length < 2 ? "Você pode começar sozinho (modo solo) ou esperar alguém entrar." : "Todo mundo responde junto. Um erro ou o tempo esgotado zera a sequência de todos.")
      : "Esperando " + (jogadorPor(sala.anfitriao) ? jogadorPor(sala.anfitriao).nome : "quem criou a sala") + " iniciar.";
  }
  $("#btn-rapido-copiar").onclick = function () {
    var c = (sala && sala.id || "").toUpperCase();
    if (!c) return;
    var txt = c + " — " + linkSala(sala.id);
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast("Código copiado: " + c); }, function () { toast(c); });
  };
  $("#btn-rapido-iniciar").onclick = function () { sock.emit("iniciar", function (r) { if (r && r.erro) toast(r.erro); }); };
  $("#btn-rapido-sair-espera").onclick = sairDaSala;
  $("#btn-rapido-sair-jogo").onclick = function () {
    if (sala && (sala.estado === "jogando" || sala.estado === "fim") && !confirm("Sair agora? A sala continua para os outros.")) return;
    sairDaSala();
  };
  $("#btn-rapido-de-novo").onclick = function () { sock.emit("iniciar", function (r) { if (r && r.erro) toast(r.erro); }); };
  $("#btn-rapido-voltar").onclick = sairDaSala;

  function restanteRapido() { return sala && sala.rapido && sala.rapido.prazo ? Math.max(0, sala.rapido.prazo - (Date.now() + desloc)) : 0; }
  function desenhaJogoRapido() {
    var r = sala.rapido || {}, q = r.pergunta || {};
    $("#rapido-jogo-titulo").textContent = nomeModo(sala.tipo);
    var rec = r.recorde ? " · recorde " + r.recorde : "";
    $("#rapido-placar").innerHTML = "Sequência: <b>" + (r.streak || 0) + "</b>" + rec + (sala.jogadores.length > 1 ? " · " + sala.jogadores.length + " jogadores" : " · solo");
    var chave = (q.img || "") + "|" + (q.texto || "") + "|" + (r.fase || "") + "|" + (r.streak || 0);
    if (ultimaChaveRapido !== chave) {
      ultimaChaveRapido = chave;
      var htmlImg = q.img ? '<span class="q-img-wrap"><img class="q-img' + (q.bandeira ? " bandeira" : "") + '" src="' + esc(urlImg(q.img)) + '" alt=""></span>' : "";
      $("#rapido-pergunta").innerHTML = htmlImg + esc(q.texto || "");
      var box = $("#rapido-opcoes"); box.innerHTML = "";
      (q.opcoes || []).forEach(function (op, i) {
        var b = h("button", { class: "opcao", type: "button" }, esc(op));
        if (r.fase !== "pergunta") {
          b.disabled = true;
          if (q.correta === i) b.classList.add("certa");
          if (r.acertou === false && r.escolha === i) b.classList.add("errada");
        }
        b.onclick = function () {
          if (r.fase !== "pergunta") return;
          $$("#rapido-opcoes .opcao").forEach(function (x) { x.disabled = true; });
          b.classList.add("minha");
          sock.emit("responderRapido", i);
        };
        box.appendChild(b);
      });
    } else if (r.fase !== "pergunta") {
      $$("#rapido-opcoes .opcao").forEach(function (b, i) {
        b.disabled = true;
        if (q.correta === i) b.classList.add("certa");
        if (r.acertou === false && r.escolha === i) b.classList.add("errada");
      });
    }
    var fb = $("#rapido-feedback");
    if (r.fase === "acerto") { fb.textContent = "Acertou!"; fb.className = "feedback ok"; }
    else if (r.fase === "fim") { fb.textContent = r.motivo === "tempo" ? "Tempo esgotado!" : "Errou!"; fb.className = "feedback erro"; }
    else { fb.textContent = ""; fb.className = "feedback"; }

    var ul = $("#rapido-jogadores"); ul.innerHTML = "";
    sala.jogadores.forEach(function (p) {
      var li = h("li"); li.appendChild(peca(p));
      li.appendChild(h("span", null, esc(p.nome) + (p.token === eu.curto ? " (você)" : "") + (p.conectado ? "" : " · …")));
      ul.appendChild(li);
    });

    var fim = $("#rapido-fim");
    if (r.fase === "fim") {
      fim.classList.remove("oculto");
      $("#rapido-fim-titulo").textContent = r.motivo === "tempo" ? "Tempo esgotado!" : "Errou!";
      $("#rapido-fim-texto").textContent = "Sequência: " + (r.streak || 0) + (r.recorde ? "  ·  recorde: " + r.recorde : "");
      $("#rapido-fim-resposta").textContent = r.resposta ? "Resposta certa: " + r.resposta : "";
      $("#btn-rapido-de-novo").classList.toggle("oculto", sala.anfitriao !== eu.curto);
    } else {
      fim.classList.add("oculto");
    }
  }
  function sonsRapido(antes, s) {
    var a = antes && antes.rapido, r = s.rapido; if (!r) return;
    if (!a || (r.fase === "pergunta" && a.fase !== "pergunta")) Som.pergunta();
    else if (r.fase === "acerto" && a.fase === "pergunta") Som.certo();
    else if (r.fase === "fim" && a.fase === "pergunta") Som.errado();
  }

  // entrada por link ?sala=abcdef
  var salaLink = (location.search.match(/[?&]sala=([a-fA-F0-9]{6})/) || [])[1];
  if (salaLink) {
    conecta(function () {
      if (!meuNome()) setNome("Jogador");
      sock.emit("entrar", salaLink.toLowerCase(), function (r) { if (r && r.erro) toast(r.erro); });
    });
  }

  // ---------- Início ----------
  if (/[?&]tela=/.test(location.search)) { var t = location.search.match(/tela=([a-z-]+)/)[1]; if (t !== "inicio") mostra(t); }
})();
