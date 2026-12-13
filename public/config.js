// Endereço do servidor multiplayer. Vazio = mesmo endereço do site (servidor Node único, como em quizzble.onrender.com).
// No site estático (quizzble-jogo.onrender.com) o servidor fica em outro endereço: a tela de espera em português
// (acordar.js) avisa enquanto o servidor gratuito do Render acorda.
(function () {
  var h = location.hostname;
  var SERVIDORES = { "quizzble-jogo.onrender.com": "https://quizzble.onrender.com" };
  var url = SERVIDORES[h] || "";
  // só para testes locais: http://localhost:3000/?servidor=http://localhost:4000
  if ((h === "localhost" || h === "127.0.0.1") && /[?&]servidor=/.test(location.search)) url = new URLSearchParams(location.search).get("servidor") || "";
  window.LAB_SERVIDOR = url;
  window.LAB_JOGO = {
    nome: "Quizzble",
    outro: {
      nome: "Quizzble Bíblico",
      url: "https://quizzble-biblico-jogo.onrender.com",
      titulo: "Quizzble Bíblico 📖",
      texto: "Os mesmos duelos de tabuleiro, agora com 339 perguntas sobre a Bíblia e a série The Chosen. Jogue sozinho ou com até 4 amigos.",
      cta: "Conhecer o Quizzble Bíblico"
    }
  };
})();
