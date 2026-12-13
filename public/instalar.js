/* Instalar como app (PWA): botão "📲 Instalar app" e service worker.
   Só ativa no site estático (window.LAB_SERVIDOR preenchido); o app instalado abre sempre o link novo. */
(function () {
  "use strict";
  var estatico = !!window.LAB_SERVIDOR;
  var evento = null, instalado = false, mostraDicaIos = false;
  var ua = navigator.userAgent || "";
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function standalone() {
    try { return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true; } catch (e) { return false; }
  }
  var api = window.LAB_INSTALAR = { atualiza: atualiza, pode: pode };
  function pode() { return estatico && !instalado && !standalone() && (!!evento || ios); }
  function atualiza() {
    var ver = pode();
    var blocos = document.querySelectorAll("[data-instalar-bloco]");
    for (var i = 0; i < blocos.length; i++) blocos[i].classList.toggle("oculto", !ver);
    var dicas = document.querySelectorAll("[data-instalar-dica]");
    for (var j = 0; j < dicas.length; j++) dicas[j].classList.toggle("oculto", !(ver && ios && !evento && mostraDicaIos));
  }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); evento = e; atualiza(); });
  window.addEventListener("appinstalled", function () { instalado = true; evento = null; atualiza(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-instalar]");
    if (!b) return;
    e.preventDefault();
    if (evento) {
      var ev = evento; evento = null;
      ev.prompt();
      (ev.userChoice || Promise.resolve()).then(function (r) { if (r && r.outcome === "accepted") instalado = true; atualiza(); });
      atualiza();
    } else if (ios) { mostraDicaIos = true; atualiza(); }
  });
  try { var mq = window.matchMedia("(display-mode: standalone)"); if (mq.addEventListener) mq.addEventListener("change", atualiza); } catch (e) {}
  document.addEventListener("DOMContentLoaded", atualiza);

  // service worker (cache do app, nunca do socket.io nem do servidor)
  if (estatico && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  }
})();
