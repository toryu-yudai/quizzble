// Teste de lógica multiplayer com 2–4 clientes socket.io (servidor com LAB_TEST=1 e TIME_SCALE pequeno).
const { io } = require("socket.io-client");
const Banco = require("../public/shared/bank.js");
const URL = process.env.URL || "http://localhost:3112";
const N = +(process.env.N || 4);
const assert = (c, m) => { if (!c) { console.error("FALHA:", m); process.exitCode = 1; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function corretaDe(pg) {
  const q = Banco.perguntas.find((x) => x.pergunta === pg.texto && x.tema === pg.tema);
  return pg.opcoes.findIndex((o) => o === q.resposta);
}
async function bot(nome, estrategia) {
  const s = io(URL, { transports: ["websocket"], forceNew: true });
  await new Promise((r) => s.on("connect", r));
  const me = await new Promise((r) => s.emit("ola", { nome }, r));
  return { s, me, nome, estrategia, estado: null };
}
(async () => {
  const stats = { normal: 0, bonus: 0, desafio: 0, cartas: 0, escapou: 0, reprovados: 0, timeouts: 0, ganhouVidaDesafio: 0, vidas4: false, bonusAcerto: 0, trapacaBloqueada: 0, espectadorBloqueado: 0, maxRodada: 0 };
  // Estratégias: 0 sempre acerta (deve vencer); outros: erram, às vezes deixam o tempo acabar
  const bots = [];
  for (let i = 0; i < N; i++) bots.push(await bot("Bot" + (i + 1), i === 0 ? "acerta" : i === 1 ? "erra" : i === 2 ? "tempo" : "aleatorio"));
  const [A] = bots;
  const rc = await new Promise((r) => A.s.emit("criar", "Sala de teste", r));
  const sala = { id: rc.id };
  for (const b of bots.slice(1)) { const r = await new Promise((res) => b.s.emit("entrar", sala.id, res)); assert(r.ok, "entrar " + b.nome); }
  await sleep(100);
  const l2 = await new Promise((r) => { const c = io(URL, { transports: ["websocket"], forceNew: true }); c.on("lista", (l) => { c.close(); r(l); }); c.on("connect", () => c.emit("ola", { nome: "Obs" }, () => {})); });
  const naLista = l2.find((x) => x.id === sala.id); assert(naLista && naLista.n === N && naLista.nome === "Sala de teste", `lista pública mostra ${N}/4 (veio ${naLista && naLista.n})`);
  console.log("Lista pública:", JSON.stringify(naLista));
  // não-anfitrião não pode iniciar
  const rIni = await new Promise((r) => bots[1].s.emit("iniciar", r)); assert(rIni && rIni.erro, "só anfitrião inicia");

  let ultimo = null, fim = null, vistos = new Set();
  const porToken = {}; bots.forEach((b) => (porToken[b.me.curto] = b));
  bots.forEach((b) => b.s.on("sala", (st) => {
    b.estado = st; if (b !== A) return; ultimo = st; const g = st.jogo; if (!g) return;
    stats.maxRodada = Math.max(stats.maxRodada, g.rodada);
    if (g.pergunta && !g.pergunta.encerrada) assert(g.pergunta.correta === null, "resposta correta não vaza antes do fim");
    if (g.cartas && g.fase === "cartas") assert(g.cartas.reveladas === null, "cartas não vazam antes da escolha");
    const chave = g.fase + "|" + g.rodada + "|" + g.vez + "|" + (g.log[g.log.length - 1] || "");
    if (vistos.has(chave)) return; vistos.add(chave);
    if (g.fase === "resultado") {
      const pg = g.pergunta; stats[pg.tipo]++;
      if (pg.tipo === "bonus" && pg.alvoBonus) stats.bonusAcerto++;
      if (pg.tipo === "desafio" && pg.vencedorDesafio) stats.ganhouVidaDesafio++;
      if (pg.tipo === "normal" && pg.respostas[st.jogadores[g.vez].token] === undefined) stats.timeouts++;
    }
    if (g.fase === "revelar") { stats.cartas++; if (g.cartas.escapou) stats.escapou++; else stats.reprovados++; }
    if (st.jogadores.some((p) => p.vidas === 4)) stats.vidas4 = true;
    if (g.fase === "fim") fim = st;
  }));
  console.log("iniciando partida…");
  const rOk = await new Promise((r) => A.s.emit("iniciar", r)); assert(rOk.ok, "iniciar");
  // Loop de jogo
  const CANTOS = [0, 7, 14, 21];
  const t0 = Date.now();
  while (!fim && Date.now() - t0 < 240000) {
    await sleep(15);
    const st = ultimo; if (!st || !st.jogo) continue; const g = st.jogo;
    const daVez = st.jogadores[g.vez], bv = porToken[daVez.token];
    if (g.fase === "rolar" && !bv._rolou?.[g.rodada + ":" + g.vez]) {
      bv._rolou = { [g.rodada + ":" + g.vez]: 1 };
      // tentativa de trapaça: outro jogador tenta rolar fora da vez
      const outro = bots.find((b) => b !== bv); outro.s.emit("rolar");
      // dados forçados (modo teste) para cair em cantos com frequência
      const dist = CANTOS.map((c) => (c - daVez.pos + 28) % 28).filter((d) => d >= 1 && d <= 6)[0];
      bv.s.emit("teste:dados", [dist && Math.random() < 0.6 ? dist : 1 + Math.floor(Math.random() * 6)]);
      bv.s.emit("rolar");
    }
    if (g.fase === "direcao" && bv._dir !== g.rodada + ":" + g.vez) { bv._dir = g.rodada + ":" + g.vez; bv.s.emit("direcao", Math.random() < 0.7 ? 1 : -1); }
    if (g.fase === "pergunta") {
      const pg = g.pergunta, c = corretaDe(pg);
      for (const k of pg.quem) {
        const b = porToken[k]; if (b._resp === pg.texto + g.rodada) continue; b._resp = pg.texto + g.rodada;
        const vivo = st.jogadores.find((p) => p.token === k).vivo;
        let idx = null;
        if (b.estrategia === "acerta") idx = c;
        else if (b.estrategia === "erra") idx = (c + 1) % pg.opcoes.length;
        else if (b.estrategia === "tempo") idx = Math.random() < 0.5 ? null : (c + 2) % pg.opcoes.length;
        else idx = Math.floor(Math.random() * pg.opcoes.length);
        if (pg.tipo === "desafio" && b.estrategia !== "acerta") idx = Math.random() < 0.5 ? c : idx; // dá chance a outros no desafio
        if (idx !== null && vivo) b.s.emit("responder", idx);
      }
      // espectador (eliminado) tenta responder: deve ser ignorado
      const morto = st.jogadores.find((p) => !p.vivo);
      if (morto && pg.quem.indexOf(morto.token) < 0) { porToken[morto.token].s.emit("responder", 0); stats.espectadorBloqueado++; }
    }
    if (g.fase === "cartas") {
      const b = porToken[g.cartas.alvo]; if (b._carta !== g.rodada + ":" + g.log.length + g.cartas.alvo) { b._carta = g.rodada + ":" + g.log.length + g.cartas.alvo; const outro = bots.find((x) => x !== b); outro.s.emit("carta", 0); b.s.emit("carta", Math.floor(Math.random() * 3)); }
    }
  }
  await sleep(200);
  assert(fim, "partida terminou");
  if (fim) {
    const v = fim.jogadores.find((p) => p.token === fim.jogo.vencedor);
    console.log("Vencedor:", v && v.nome, "| rodadas:", fim.jogo.rodada, "| vidas finais:", fim.jogadores.map((p) => p.nome + "=" + p.vidas + (p.vivo ? "" : "(reprovado)")).join(", "));
    assert(fim.jogadores.filter((p) => p.vivo).length === 1, "só um vivo no fim");
    assert(fim.jogadores.filter((p) => !p.vivo).length === N - 1, "demais reprovados");
    // espectadores continuam recebendo o estado
    assert(bots.every((b) => b.estado && b.estado.jogo && b.estado.jogo.fase === "fim"), "todos (inclusive espectadores) viram o fim");
    // Revanche
    const rv = await new Promise((r) => A.s.emit("iniciar", r)); assert(rv.ok, "revanche iniciou");
    await sleep(100); assert(ultimo.estado === "jogando" && ultimo.jogadores.every((p) => p.vidas === 3), "revanche com 3 vidas");
    const tab = ultimo.jogo.tabuleiro; assert(tab.length === 28 && [0, 7, 14, 21].every((i) => tab[i].tipo !== "tema") && tab.filter((c) => c.tipo === "bonus").length === 2 && tab.filter((c) => c.tipo === "desafio").length === 2, "tabuleiro: 28 casas, 2 bônus + 2 desafios nos cantos");
  }
  console.log("Estatísticas:", JSON.stringify(stats));
  assert(stats.bonus > 0 && stats.desafio > 0 && stats.cartas > 0 && stats.reprovados === N - 1, "cobriu bônus, desafio, cartas e reprovações");
  // Saída: desistência
  bots.forEach((b) => b.s.close());
  console.log(process.exitCode ? "RESULTADO: FALHOU" : "RESULTADO: OK");
  process.exit();
})();
