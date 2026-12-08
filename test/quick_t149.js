const { io } = require("socket.io-client");
const URL = "http://localhost:3121";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const seen = new Set(); let fim = false, err = 0;
(async () => {
  const bots = [];
  for (let i = 0; i < 4; i++) {
    const s = io(URL, { transports: ["websocket"], forceNew: true });
    await new Promise((r) => s.on("connect", r));
    const me = await new Promise((r) => s.emit("ola", { nome: "B" + i }, r));
    bots.push({ s, me, i });
  }
  const c = await new Promise((r) => bots[0].s.emit("criar", "t", r));
  for (const b of bots.slice(1)) await new Promise((r) => b.s.emit("entrar", c.id, r));
  bots.forEach((b) => b.s.on("sala", (st) => {
    const g = st.jogo; if (!g) return;
    (g.log||[]).forEach((l) => { if (/2x|perdeu a vez|difícil|digitar/.test(l)) seen.add("LOG:" + l.replace(/B\d/g, "B")); });
    seen.add(g.fase); g.tabuleiro.forEach((x) => seen.add("casa:" + x.tipo));
    if (g.fase === "fim") fim = true;
    const me = b.me.curto, daVez = st.jogadores[g.vez];
    const acerta = Math.random() < (b.i === 0 ? 0.8 : 0.4);
    if (g.fase === "rolar" && daVez.token === me && Math.random() < 0.7) b.s.emit("rolar");
    if (g.fase === "direcao" && daVez.token === me && Math.random() < 0.8) { const d = Math.random() < 0.5 ? 1 : -1; seen.add("direcao:" + d); b.s.emit("direcao", d); }
    if (g.fase === "pergunta" && g.pergunta.quem.includes(me) && g.pergunta.respostas[me] === undefined) {
      const pg = g.pergunta; seen.add("tipo:" + pg.tipo);
      if (pg.digitam.includes(me)) { seen.add("digitou"); setTimeout(() => b.s.emit("responder", acerta ? pg._resposta : "xyz"), 20); }
      else if (Math.random() < 0.9) setTimeout(() => b.s.emit("responder", acerta ? pg._correta : (pg._correta + 1) % pg.opcoes.length), 10 + Math.random() * 40);
    }
    if (g.fase === "escolhaDesafio" && g.escolhaDesafio.quem === me) { const o = st.jogadores.find((p) => p.vivo && p.token !== me); b.s.emit("desafio", Math.random() < 0.5 || !o ? "vida" : o.token); seen.add("escolheuDesafio"); }
    if (g.fase === "sorte" && g.sorte.quem === me) b.s.emit("sorte", Math.floor(Math.random() * 5));
    if (g.fase === "sorteAlvo" && g.sorte.quem === me) { const o = st.jogadores.find((p) => p.vivo && p.token !== me); o && b.s.emit("sorteAlvo", o.token); }
    if (g.fase === "cartas" && g.cartas.alvo === me) b.s.emit("carta", Math.floor(Math.random() * 3));
    st.jogadores.forEach((p) => { if (p.vidas > 4) { err++; console.log("VIDAS>4", p); } });
  }));
  await new Promise((r) => bots[0].s.emit("iniciar", r));
  for (let t = 0; t < 600 && !fim; t++) await sleep(100);
  console.log("fim:", fim, "erros:", err); console.log([...seen].sort().join("\n"));
  process.exit(0);
})();
