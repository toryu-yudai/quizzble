// Teste de ponta a ponta em navegador: desktop (1280×800) + celular (390×844); screenshots em screens/.
const { chromium } = require("playwright-core");
const URL = process.env.URL || "http://localhost:3113";
const D = __dirname + "/../screens/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const br = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  const mk = async (vp, mobile) => { const c = await br.newContext({ viewport: vp, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile }); const p = await c.newPage(); p.erros = []; p.on("pageerror", (e) => p.erros.push(e.message)); return p; };
  const A = await mk({ width: 1280, height: 800 }, false), B = await mk({ width: 390, height: 844 }, true);
  const nomeV = (p) => (p === A ? "desktop" : "celular");
  const shot = (p, nome) => p.screenshot({ path: D + nome + "_" + nomeV(p) + ".png" });
  for (const p of [A, B]) { await p.goto(URL); await sleep(400); await shot(p, "01_inicio"); }
  for (const [p, nome] of [[A, "Tōryū"], [B, "Wayus"]]) {
    await p.click("#btn-comecar"); await p.fill("#nome", nome); await shot(p, "02_menu");
    await p.click("#btn-solo"); await shot(p, "03_solo_temas");
    await p.click("#btn-solo-jogar"); await sleep(200);
    const resp = await p.evaluate(() => { const t = document.querySelector("#solo-pergunta").textContent; const q = Banco.perguntas.find((x) => t.includes(x.destaque || x.data || x.descricao || x.pergunta)); return q && q.resposta; });
    await p.fill("#solo-input", resp.toLowerCase()); await p.click("#solo-form button"); await sleep(200);
    const fb = await p.textContent("#solo-feedback"); console.log(nomeV(p), "solo digitado:", JSON.stringify(resp.toLowerCase()), "→", fb);
    if (!/Certo/.test(fb)) process.exitCode = 1;
    await shot(p, "04_solo_digitado");
    await p.click("#btn-proxima"); await p.click("#btn-alternativas"); await sleep(150); await shot(p, "05_solo_alternativas");
    await p.click("#solo-opcoes .opcao >> nth=0"); await sleep(150); await shot(p, "06_solo_alternativa_respondida");
    console.log(nomeV(p), "solo alternativas →", await p.textContent("#solo-feedback"));
    await p.click("#tela-solo .btn-voltar"); await p.click("#tela-solo-config .btn-voltar");
  }
  await A.click("#btn-multi"); await sleep(500); await A.fill("#nome-sala", "Sala do Tōryū"); await A.click("#form-criar button"); await sleep(400);
  await B.click("#btn-multi"); await sleep(600); await shot(B, "07_lobby_lista"); await shot(A, "07_lobby_lista");
  await B.click("#lista-salas .btn"); await sleep(400); await shot(A, "08_sala_espera"); await shot(B, "08_sala_espera");
  await A.click("#btn-iniciar"); await sleep(700); await shot(A, "09_tabuleiro"); await shot(B, "09_tabuleiro");
  const vistos = new Set(); const t0 = Date.now(); let fim = false;
  const correta = (p) => p.evaluate(() => { const pg = window.__lab.sala().jogo.pergunta; const q = Banco.perguntas.find((x) => x.pergunta === pg.texto && x.tema === pg.tema); return pg.opcoes.indexOf(q.resposta); });
  while (!fim && Date.now() - t0 < 300000) {
    for (const p of [A, B]) {
      const st = await p.evaluate(() => { const s = window.__lab.sala(); return s && s.jogo && { fase: s.jogo.fase, tipo: s.jogo.pergunta && s.jogo.pergunta.tipo, enc: s.jogo.pergunta && s.jogo.pergunta.encerrada, pos: s.jogadores[s.jogo.vez].pos, minha: s.jogadores[s.jogo.vez].token === window.__lab.eu().curto, alvo: s.jogo.cartas && s.jogo.cartas.alvo === window.__lab.eu().curto }; });
      if (!st) continue;
      if (st.fase === "rolar" && st.minha && (await p.isVisible("#btn-rolar")) && (await p.isEnabled("#btn-rolar"))) {
        const dist = [0, 7, 14, 21].map((c) => (c - st.pos + 28) % 28).filter((d) => d >= 1 && d <= 6)[0];
        await p.evaluate((d) => window.__lab.sock().emit("teste:dados", [d]), dist || 3);
        await p.click("#btn-rolar"); await sleep(250); if (!vistos.has("dado")) { vistos.add("dado"); await shot(A, "10_dado"); await shot(B, "10_dado"); }
      }
      if (st.fase === "direcao" && st.minha && (await p.isVisible("#btn-frente"))) { if (!vistos.has("dir")) { vistos.add("dir"); await shot(p, "10b_direcao"); } await p.click(Math.random() < 0.5 ? "#btn-frente" : "#btn-tras"); }
      if (st.fase === "pergunta" && !st.enc && (await p.isVisible("#mp-opcoes .opcao:enabled"))) {
        const k = "q_" + st.tipo + nomeV(p); if (!vistos.has(k)) { vistos.add(k); await shot(p, "11_pergunta_" + st.tipo); }
        const c = await correta(p); const n = await p.locator("#mp-opcoes .opcao").count();
        await p.click(`#mp-opcoes .opcao >> nth=${p === A ? c : (c + 1) % n}`);
      }
      if (st.fase === "resultado" && !vistos.has("res" + nomeV(p))) { vistos.add("res" + nomeV(p)); await shot(p, "12_resultado"); }
      if (st.fase === "cartas") {
        if (!vistos.has("cartas")) { vistos.add("cartas"); await shot(A, "13_cartas_escolha"); await shot(B, "13_cartas_escolha"); }
        if (st.alvo && (await p.isEnabled("#mc-cartas .carta >> nth=1"))) await p.click("#mc-cartas .carta >> nth=1");
      }
      if (st.fase === "revelar" && !vistos.has("rev")) { vistos.add("rev"); await sleep(1000); await shot(A, "14_cartas_reveladas"); await shot(B, "14_cartas_reveladas"); }
      if (st.fase === "fim") { fim = true; await sleep(500); await shot(A, "15_fim"); await shot(B, "15_fim"); }
    }
    await sleep(120);
  }
  console.log("fim:", fim, "| telas vistas:", [...vistos].join(", "));
  console.log("erros de página:", A.erros, B.erros);
  if (!fim || A.erros.length || B.erros.length) process.exitCode = 1;
  await br.close();
})();
