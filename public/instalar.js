/* Instalar como app (PWA): botão "📲 Instalar app" e service worker.
   Só ativa no site estático (window.LAB_SERVIDOR preenchido); o app instalado abre sempre o link novo.
   O botão aparece sempre no celular (Android/iPhone), menos quando o jogo já está aberto como app.
   Se o Chrome oferecer a instalação automática (beforeinstallprompt), o toque abre o aviso do Chrome;
   senão, o toque mostra o passo a passo do navegador (Chrome, Samsung Internet, Firefox, iPhone). */
(function () {
  "use strict";
  var estatico = !!window.LAB_SERVIDOR;
  var evento = null, instalado = false, dicaAberta = false;
  var ua = navigator.userAgent || "";
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var samsung = /SamsungBrowser\//i.test(ua);
  var firefox = /Firefox\/|FxiOS/i.test(ua);
  var android = /Android/i.test(ua);
  var movel = ios || android || /Mobile/i.test(ua) || (navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) < 900);
  function standalone() {
    try { return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true; } catch (e) { return false; }
  }
  var api = window.LAB_INSTALAR = { atualiza: atualiza, pode: pode };

  function textoDica() {
    if (ios) return "No iPhone: toque em Compartilhar (o quadrado com a seta ↑) e depois em Adicionar à Tela de Início.";
    if (samsung) return "No Samsung Internet: toque no menu ≡ (embaixo, à direita), depois em Adicionar página a e em Tela inicial.";
    if (firefox) return "No Firefox: toque nos ⋮ e em 'Instalar' (ou 'Adicionar à tela inicial').";
    if (android) return "No Chrome: toque nos ⋮ (canto de cima, à direita) e depois em Instalar app ou Adicionar à tela inicial. Se estiver no Samsung Internet: menu ≡ → Adicionar página a → Tela inicial.";
    return "No computador: clique no ícone de instalar na barra de endereço ou no menu ⋮ → Transmitir, salvar e compartilhar → Instalar página como app.";
  }
  function montaDicas() {
    var dicas = document.querySelectorAll("[data-instalar-dica]");
    for (var j = 0; j < dicas.length; j++) {
      if (!dicas[j].getAttribute("data-montada")) { dicas[j].textContent = textoDica(); dicas[j].setAttribute("data-montada", "1"); }
    }
  }
  function pode() { return estatico && !instalado && !standalone() && (!!evento || movel); }
  function atualiza() {
    montaDicas();
    var ver = pode();
    var blocos = document.querySelectorAll("[data-instalar-bloco]");
    for (var i = 0; i < blocos.length; i++) blocos[i].classList.toggle("oculto", !ver);
    var dicas = document.querySelectorAll("[data-instalar-dica]");
    for (var j = 0; j < dicas.length; j++) dicas[j].classList.toggle("oculto", !(ver && dicaAberta));
  }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); evento = e; atualiza(); });
  window.addEventListener("appinstalled", function () { instalado = true; evento = null; dicaAberta = false; atualiza(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-instalar]");
    if (!b) return;
    e.preventDefault();
    if (evento) {
      var ev = evento; evento = null;
      ev.prompt();
      (ev.userChoice || Promise.resolve()).then(function (r) { if (r && r.outcome === "accepted") instalado = true; atualiza(); }, function () {});
      atualiza();
    } else { dicaAberta = !dicaAberta; atualiza(); }
  });
  try { var mq = window.matchMedia("(display-mode: standalone)"); if (mq.addEventListener) mq.addEventListener("change", atualiza); } catch (e) {}
  document.addEventListener("DOMContentLoaded", atualiza);

  // service worker (cache do app, nunca do socket.io nem do servidor)
  if (estatico && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  }
})();
