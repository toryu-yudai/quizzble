/* Tela de espera em português: aparece enquanto o servidor gratuito (Render) acorda.
   Só age quando o site está num host estático (window.LAB_SERVIDOR preenchido em config.js).
   Quando o próprio servidor entrega o site (endereço antigo onrender.com), não faz nada. */
(function () {
  "use strict";
  var S = (window.LAB_SERVIDOR || "").replace(/\/+$/, "");
  var J = window.LAB_JOGO || {};
  var espera = [];
  var est = window.LAB_ACORDADO = {
    ok: !S,
    quando: function (cb) { if (est.ok) cb(); else espera.push(cb); }
  };
  if (!S || typeof fetch !== "function") { est.ok = true; return; }

  var CHAVE = "lab_acordado_em_" + S;
  var recente = false;
  try { recente = Date.now() - Number(localStorage.getItem(CHAVE) || 0) < 10 * 60 * 1000; } catch (e) {}

  var t0 = Date.now(), mostrado = false, mostradoEm = 0, el = null, parou = false, timerTxt = null, atraso = null;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function monta() {
    var o = J.outro || {};
    el = document.createElement("div");
    el.id = "acordando";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.innerHTML =
      '<div class="ac-miolo">' +
        '<img class="ac-logo" src="img/quizzble-192.png" alt="" width="96" height="96">' +
        '<h1 class="ac-titulo">Acordando o servidor do ' + esc(J.nome || "jogo") + '… <span class="ac-cafe">pode levar até 1 minuto ☕</span></h1>' +
        '<div class="ac-barra" aria-hidden="true"><i></i></div>' +
        '<p class="ac-tempo" id="ac-tempo">Conectando…</p>' +
        '<p class="ac-explica">O jogo roda num servidor gratuito que cochila quando fica um tempo sem visitas. Assim que ele acordar, você entra sozinho — não precisa recarregar.</p>' +
        '<div class="ac-demora oculto" id="ac-demora"><p>Está demorando mais que o normal. 😅 O servidor ainda pode estar ligando; continuo tentando por aqui.</p><button type="button" class="ac-btn" id="ac-tentar">Tentar de novo</button></div>' +
        '<div class="ac-instalar oculto" data-instalar-bloco><button type="button" class="ac-btn" data-instalar>📲 Instalar app</button><p class="ac-dica oculto" data-instalar-dica>No iPhone: toque em Compartilhar e depois em Adicionar à Tela de Início.</p></div>' +
        (o.url ? '<a class="ac-card" href="' + esc(o.url) + '" target="_blank" rel="noopener">' +
          '<span class="ac-card-tag">Enquanto espera, conheça</span>' +
          '<strong class="ac-card-titulo">' + esc(o.titulo || o.nome) + '</strong>' +
          '<span class="ac-card-texto">' + esc(o.texto || "") + '</span>' +
          '<span class="ac-card-cta">' + esc(o.cta || "Abrir") + ' →</span></a>' : '') +
        '<div class="ac-contato"><h2>Sugestões, feedbacks e parcerias:</h2>' +
          '<p><a href="https://wa.me/5544988507754" target="_blank" rel="noopener">WhatsApp: (44) 98850-7754</a></p>' +
          '<p><a href="mailto:yudaitoryu@gmail.com">yudaitoryu@gmail.com</a></p></div>' +
      '</div>';
    document.documentElement.appendChild(el);
    timerTxt = el.querySelector("#ac-tempo");
    if (window.LAB_INSTALAR) window.LAB_INSTALAR.atualiza();
    el.querySelector("#ac-tentar").onclick = function () { location.reload(); };
  }

  function mostra() {
    if (mostrado || parou) return;
    mostrado = true; mostradoEm = Date.now();
    document.documentElement.classList.add("ac-ativo");
    monta();
    atualizaTempo();
  }

  function atualizaTempo() {
    if (!mostrado || parou) return;
    var s = Math.round((Date.now() - t0) / 1000);
    if (timerTxt) timerTxt.textContent = s < 4 ? "Conectando…" : "Esperando há " + s + " s…";
    if (s >= 90) { var d = el && el.querySelector("#ac-demora"); if (d) d.classList.remove("oculto"); }
    setTimeout(atualizaTempo, 1000);
  }

  function pronto() {
    if (parou) return;
    parou = true; est.ok = true;
    try { localStorage.setItem(CHAVE, String(Date.now())); } catch (e) {}
    clearTimeout(atraso);
    var fecha = function () {
      document.documentElement.classList.remove("ac-ativo");
      if (el) { el.classList.add("ac-saindo"); setTimeout(function () { if (el && el.parentNode) el.parentNode.removeChild(el); }, 350); }
      var l = espera.slice(); espera = []; l.forEach(function (cb) { try { cb(); } catch (e) {} });
      try { window.dispatchEvent(new Event("lab-servidor-pronto")); } catch (e) {}
    };
    // se a tela já apareceu, deixa ela um instante pra não piscar
    if (mostrado) setTimeout(fecha, Math.max(0, 700 - (Date.now() - mostradoEm))); else fecha();
  }

  function tenta() {
    if (parou) return;
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var tm = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    fetch(S + "/saude", { cache: "no-store", mode: "cors", signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { clearTimeout(tm); if (j && j.ok) pronto(); else proxima(); })
      .catch(function () { clearTimeout(tm); proxima(); });
  }
  function proxima() { if (!parou) setTimeout(tenta, 2500); }

  // Servidor acordado há pouco: espera mais antes de mostrar a tela (evita piscar). Senão, mostra quase já.
  atraso = setTimeout(mostra, recente ? 1200 : 450);
  tenta();
})();
