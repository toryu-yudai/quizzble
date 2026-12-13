// Quizzble — servidor (Express + Socket.IO). Estado do jogo é autoritativo no servidor.
const path = require("path");
const crypto = require("crypto");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const Banco = require("./public/shared/bank.js");

const PORT = process.env.PORT || 3000;
const ESCALA = parseFloat(process.env.TIME_SCALE || "1"); // só para testes automáticos (ex.: 0.1)
const MODO_TESTE = process.env.LAB_TEST === "1";
const T = (ms) => Math.max(30, Math.round(ms * ESCALA));
const TEMPOS = { pergunta: 15000, rolar: 20000, resultado: 3500, cartas: 20000, revelar: 4500, porCasa: 260, aviso: 2200, escolha: 20000, sorteVer: 3000, rapidoOk: 1400, rapidoFim: 4500 };
const ehRapido = (s) => s && (s.tipo === "bandeira" || s.tipo === "artes");
const CORES = ["vermelho", "azul", "amarelo", "verde"];
const ESPECIAIS = ["bonus", "bonus", "desafio", "desafio", "sorte", "sorte"]; // posições sorteadas a cada partida
const TOTAL_CUSTOM = 30; // casas de tema no tabuleiro customizado (+6 especiais = 36)
const perso = (v) => (Number.isInteger(v) && v >= 0 && v < 4 ? v : 0);
const SORTE = ["vida", "cerebro", "dobro", "bloqueio", "caveira"];

const app = express();
// Sites estáticos (tela de espera em português) que podem falar com este servidor; CORS_ORIGIN adiciona outros, separados por vírgula
const ORIGENS = (process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",").map((o) => o.trim()).filter(Boolean) : []).concat(["https://quizzble-jogo.onrender.com", "https://quizzble-biblico-jogo.onrender.com"]);
app.use((req, res, next) => {
  const o = req.headers.origin;
  if (o && ORIGENS.includes(o)) { res.setHeader("Access-Control-Allow-Origin", o); res.setHeader("Vary", "Origin"); }
  next();
});
// Endereço antigo (este servidor) -> site estático novo, com a tela de espera em português e o app instalável.
// Só redireciona navegação de página quando o Host é o antigo; /saude, /socket.io, /v/ e arquivos (js, css, imagens) seguem aqui.
// Desligar: REDIRECIONAR_PARA="" (ou "off"). Trocar o código: REDIRECIONAR_CODIGO=301.
const REDIR_PARA = (process.env.REDIRECIONAR_PARA === undefined ? "https://quizzble-jogo.onrender.com" : process.env.REDIRECIONAR_PARA).trim().replace(/\/+$/, "");
const REDIR_DE = (process.env.REDIRECIONAR_DE || "quizzble.onrender.com").split(",").map((h) => h.trim().toLowerCase()).filter(Boolean);
const REDIR_COD = process.env.REDIRECIONAR_CODIGO === "301" ? 301 : 302;
app.use((req, res, next) => {
  if (!REDIR_PARA || /^(off|nao|não|0)$/i.test(REDIR_PARA) || (req.method !== "GET" && req.method !== "HEAD")) return next();
  const host = String(req.headers.host || "").split(":")[0].toLowerCase();
  if (!REDIR_DE.includes(host)) return next();
  const caminho = req.path;
  if (/^\/(saude|socket\.io|v)(\/|$)/.test(caminho)) return next();
  const ultimo = caminho.split("/").pop();
  const ehPagina = caminho === "/" || caminho === "/index.html" || req.headers["sec-fetch-dest"] === "document" || (!ultimo.includes(".") && String(req.headers.accept || "").includes("text/html"));
  if (!ehPagina) return next();
  res.set("Cache-Control", "no-store");
  res.redirect(REDIR_COD, REDIR_PARA + (caminho === "/index.html" ? "/" : caminho) + req.originalUrl.slice(req.path.length));
});
// Sem cache longo: depois de cada publicação o navegador precisa pegar banco/app novos juntos
// (um bank.js antigo com um servidor novo quebrava o tabuleiro e as perguntas).
app.use(express.static(path.join(__dirname, "public"), { maxAge: 0, etag: true, setHeaders: (res) => res.setHeader("Cache-Control", "no-cache") }));
// Imagens do tema Visuals: buscadas na fonte (Wikimedia/wikis) e guardadas em cache local, servidas do mesmo domínio
const fs = require("fs");
const FONTES = (() => { try { return require("./img_fontes.json"); } catch (e) { return {}; } })();
const VDIR = path.join(require("os").tmpdir(), "lab_v"); fs.mkdirSync(VDIR, { recursive: true });
const UA = "Quizzble/1.0";
const baixando = new Map();
function baixaImg(nome) {
  if (baixando.has(nome)) return baixando.get(nome);
  const arq = path.join(VDIR, nome);
  const pr = (async () => {
    if (fs.existsSync(arq)) return arq;
    for (let t = 0; t < 4; t++) {
      try {
        const r = await fetch(FONTES["v/" + nome], { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(20000) });
        if (r.ok) { fs.writeFileSync(arq + ".tmp", Buffer.from(await r.arrayBuffer())); fs.renameSync(arq + ".tmp", arq); return arq; }
        if (r.status === 404) break;
      } catch (e) {}
      await new Promise((ok) => setTimeout(ok, 1500 * (t + 1)));
    }
    throw new Error("falhou");
  })();
  baixando.set(nome, pr); pr.catch(() => baixando.delete(nome));
  return pr;
}
app.get("/v/:f", async (req, res) => {
  const f = req.params.f;
  if (!FONTES["v/" + f]) return res.sendStatus(404);
  try { const arq = await baixaImg(f); res.set("Cache-Control", "public, max-age=604800"); res.sendFile(arq); } catch (e) { res.sendStatus(502); }
});
async function aqueceImagens() { // pré-carrega tudo em segundo plano, devagar
  for (const k of Object.keys(FONTES)) { try { await baixaImg(k.slice(2)); } catch (e) {} await new Promise((ok) => setTimeout(ok, 150)); }
}
app.get("/saude", (req, res) => res.json({ ok: true, salas: salas.size }));
const server = http.createServer(app);
// CORS: liberado só para os sites estáticos listados em ORIGENS (acima)
const io = new Server(server, { cors: { origin: ORIGENS } });

const rnd = (n) => crypto.randomInt(n);
const rng = () => crypto.randomInt(1 << 30) / (1 << 30);
const salas = new Map(); // id -> sala
const jogadores = new Map(); // token -> {token, sid, nome, salaId}

function limpaNome(s, max) { return String(s || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max); }

// ---------- Lobby ----------
function itemLista(s) { return { id: s.id, nome: s.nome, n: s.jogadores.length, max: 4, estado: s.estado, tipo: s.tipo || "tabuleiro" }; }
function listaPublica() {
  return [...salas.values()].filter((s) => !s.solo && !ehRapido(s)).map(itemLista).sort((a, b) => (a.estado === "espera" ? 0 : 1) - (b.estado === "espera" ? 0 : 1));
}
function listaRapido(tipo) {
  return [...salas.values()].filter((s) => !s.solo && s.tipo === tipo).map(itemLista).sort((a, b) => (a.estado === "espera" ? 0 : 1) - (b.estado === "espera" ? 0 : 1));
}
function emiteLista() {
  io.to("lobby").emit("lista", listaPublica());
  io.to("lobby").emit("listaRapido", { bandeira: listaRapido("bandeira"), artes: listaRapido("artes") });
}

function estadoPublico(s) {
  const g = s.jogo;
  return {
    id: s.id, nome: s.nome, estado: s.estado, anfitriao: s.anfitriao, solo: !!s.solo, tipo: s.tipo || "tabuleiro", config: s.config, totalCustom: TOTAL_CUSTOM, rapido: publicaRapido(s),
    jogadores: s.jogadores.map((p) => ({ token: p.token.slice(0, 8), nome: p.nome, cor: p.cor, perso: p.perso || 0, vidas: p.vidas, pos: p.pos, vivo: p.vivo, conectado: p.conectado, desistiu: !!p.desistiu, extra: p.extra || 0, pula: !!p.pula, digitar: !!p.digitar, acertos: p.acertos || 0, respondidas: p.respondidas || 0 })),
    jogo: g ? {
      destinos: g.destinos || null, sentido: g.sentido || 1,
      tabuleiro: g.tabuleiro.map((c) => (c.tipo === "tema" ? { tipo: "tema", tema: c.tema } : { tipo: c.tipo })), vez: g.vez, fase: g.fase, dado: g.dado, prazo: g.prazo, agora: Date.now(),
      pergunta: g.pergunta ? publicaPergunta(g.pergunta) : null,
      cartas: g.cartas ? { alvo: g.cartas.alvo, escolha: g.cartas.escolha, reveladas: g.cartas.reveladas ? g.cartas.cartas : null, escapou: g.cartas.escapou } : null,
      sorte: g.sorte ? { quem: g.sorte.quem, escolha: g.sorte.escolha, cartas: g.sorte.escolha === null ? null : g.sorte.cartas, alvo: g.sorte.alvo, feito: g.sorte.feito } : null,
      escolhaDesafio: g.escolhaDesafio || null,
      aviso: g.aviso, vencedor: g.vencedor, log: g.log.slice(-6), rodada: g.rodada,
    } : null,
  };
}
function publicaPergunta(p) {
  return {
    tipo: p.tipo, tema: p.q.tema, texto: p.q.pergunta, destaque: p.q.destaque || null, data: p.q.data || null, local: p.q.local || null, descricao: p.q.descricao || null, img: p.q.img || null,
    opcoes: p.opcoes, quem: p.quem, respostas: p.respostas, digitam: p.digitam, // respostas: {tokenCurto: indice | -1 se digitou}
    correta: p.encerrada ? p.correta : null, resposta: p.encerrada ? p.q.resposta : null, acertos: p.encerrada ? p.acertos : null, textos: p.encerrada ? p.textos : null, encerrada: p.encerrada, vencedorDesafio: p.vencedorDesafio || null, alvoBonus: p.alvoBonus || null,
    ...(MODO_TESTE ? { _correta: p.correta, _resposta: p.q.resposta } : {}), // só em testes automáticos
  };
}
function emite(s) { io.to("sala:" + s.id).emit("sala", estadoPublico(s)); }
const curto = (t) => t.slice(0, 8);

function novaSala(nome, dono, tipo) {
  const id = crypto.randomBytes(3).toString("hex");
  const s = { id, nome: limpaNome(nome, 28) || "Sala de " + dono.nome, anfitriao: curto(dono.token), estado: "espera", jogadores: [], jogo: null, rapido: null, tipo: tipo || "tabuleiro", timers: [], config: { modo: "padrao", qtd: null } };
  salas.set(id, s);
  return s;
}
function entra(s, j) {
  if (s.jogadores.find((p) => p.token === j.token)) return true;
  if (s.estado !== "espera" || s.jogadores.length >= 4) return false;
  const usadas = s.jogadores.map((p) => p.cor);
  const livres = CORES.filter((c) => !usadas.includes(c));
  s.jogadores.push({ token: j.token, nome: j.nome, perso: perso(j.perso), cor: livres[rnd(livres.length)], vidas: 3, pos: 0, vivo: true, conectado: true });
  j.salaId = s.id;
  return true;
}
function sai(s, token, voluntario) {
  const p = s.jogadores.find((x) => x.token === token);
  if (!p) return;
  const j = jogadores.get(token); if (j) j.salaId = null;
  if (s.estado === "espera") {
    s.jogadores = s.jogadores.filter((x) => x.token !== token);
    if (s.anfitriao === curto(token) && s.jogadores[0]) s.anfitriao = curto(s.jogadores[0].token);
  } else if (ehRapido(s) && (s.estado === "jogando" || s.estado === "fim")) {
    p.conectado = false; p.desistiu = true;
  } else if (s.estado === "jogando" && p.vivo) {
    p.vivo = false; p.vidas = 0; p.desistiu = true; p.conectado = false;
    registra(s, `${p.nome} saiu da partida.`);
    verificaFim(s) || (s.jogo && s.jogo.vez === s.jogadores.indexOf(p) && ["rolar", "direcao"].includes(s.jogo.fase) && proximaVez(s));
  }
  if (s.jogadores.every((x) => !jogadores.get(x.token) || jogadores.get(x.token).salaId !== s.id)) apagaSala(s);
  else emite(s);
  emiteLista();
}
function apagaSala(s) { s.timers.forEach(clearTimeout); salas.delete(s.id); }

// ---------- Jogo ----------
function sorteiaProporcao(total, chaves, minimo) {
  // proporção sorteada a cada partida, com um mínimo por chave
  const pesos = chaves.map(() => 0.4 + rng());
  const soma = pesos.reduce((a, b) => a + b, 0);
  const qtd = pesos.map((w) => minimo + Math.floor(((total - minimo * chaves.length) * w) / soma));
  let resto = total - qtd.reduce((a, b) => a + b, 0);
  while (resto-- > 0) qtd[rnd(qtd.length)]++;
  const lista = [];
  chaves.forEach((k, i) => { for (let n = 0; n < qtd[i]; n++) lista.push(k); });
  return Banco.shuffle(lista, rng);
}
function montaTabuleiro(solo, fixo) {
  const ESP = solo ? ["bonus", "bonus"] : ESPECIAIS; // solo: sem Sorte e Desafio
  // cada tema aparece de 1 a 8 vezes (sorteado a cada partida); total ajustado para fechar o contorno (múltiplo de 4)
  const chaves = Object.keys(Banco.TEMAS).filter((k) => Banco.perguntas.some((q) => q.tema === k));
  const qtd = chaves.map((k) => (fixo ? fixo[k] || 0 : 1 + rnd(8)));
  let total = () => qtd.reduce((a, b) => a + b, 0) + ESP.length;
  while (!fixo && (total() % 4 || total() < 16)) {
    const livres = qtd.map((n, i) => (n < 8 ? i : -1)).filter((i) => i >= 0);
    qtd[livres.length ? livres[rnd(livres.length)] : rnd(qtd.length)]++;
  }
  const temas = [];
  chaves.forEach((k, i) => { for (let n = 0; n < qtd[i]; n++) temas.push(k); });
  Banco.shuffle(temas, rng);
  const N = temas.length + ESP.length;
  // casas especiais em posições sorteadas (nunca na casa de saída)
  const posicoes = Banco.shuffle(Array.from({ length: N - 1 }, (_, i) => i + 1), rng).slice(0, ESP.length);
  const tab = []; let k = 0;
  for (let i = 0; i < N; i++) {
    const e = posicoes.indexOf(i);
    tab.push(e >= 0 ? { tipo: ESP[e] } : { tipo: "tema", tema: temas[k++], dif: 1 + rnd(3) });
  }
  return tab;
}
function registra(s, txt) { s.jogo && s.jogo.log.push(txt); }
function agenda(s, ms, fn) { const t = setTimeout(() => { s.timers = s.timers.filter((x) => x !== t); fn(); }, ms); s.timers.push(t); }
function limpaTimers(s) { s.timers.forEach(clearTimeout); s.timers = []; }
const vivos = (s) => s.jogadores.filter((p) => p.vivo);

function inicia(s) {
  s.jogadores.forEach((p) => Object.assign(p, { vidas: 3, pos: 0, vivo: true, desistiu: false, extra: 0, pula: false, digitar: false, acertos: 0, respondidas: 0 }));
  s.estado = "jogando";
  s.jogo = { tabuleiro: montaTabuleiro(s.solo, !s.solo && s.config.modo === "custom" ? s.config.qtd : null), vez: rnd(s.jogadores.length), fase: "rolar", dado: null, prazo: 0, pergunta: null, cartas: null, filaDano: [], aviso: null, vencedor: null, log: [], rodada: 1, usadas: new Set(), dadosForcados: [] };
  registra(s, "A partida começou!");
  comecaVez(s);
  emiteLista();
}
function comecaVez(s) {
  const g = s.jogo; limpaTimers(s);
  g.fase = "rolar"; g.pergunta = null; g.cartas = null; g.dado = null; g.aviso = null; g.sorte = null; g.escolhaDesafio = null; g.destinos = null; g.sentido = 1;
  g.prazo = Date.now() + T(TEMPOS.rolar);
  agenda(s, T(TEMPOS.rolar), () => rola(s, s.jogadores[g.vez].token, true));
  emite(s);
}
function rola(s, token, automatico) {
  const g = s.jogo; if (!g || g.fase !== "rolar") return;
  const p = s.jogadores[g.vez]; if (p.token !== token) return;
  limpaTimers(s);
  const v = g.dadosForcados.length ? g.dadosForcados.shift() : 1 + rnd(6);
  g.dado = v; g.fase = "direcao"; g.sentido = 1;
  const NC = g.tabuleiro.length; g.destinos = [(p.pos + v) % NC, (p.pos - v + NC) % NC]; // [frente, trás]
  registra(s, `${p.nome} tirou ${v}${automatico ? " (automático)" : ""}.`);
  g.prazo = Date.now() + T(TEMPOS.rolar);
  agenda(s, T(TEMPOS.rolar), () => move(s, p.token, 1, true));
  emite(s);
}
function move(s, token, sentido, automatico) {
  const g = s.jogo; if (!g || g.fase !== "direcao") return;
  const p = s.jogadores[g.vez]; if (p.token !== token) return;
  if (sentido !== 1 && sentido !== -1) return;
  limpaTimers(s);
  const v = g.dado; g.sentido = sentido; g.fase = "movendo"; g.prazo = 0; g.destinos = null;
  const de = p.pos; const NC = s.jogo.tabuleiro.length; p.pos = (p.pos + sentido * v + NC) % NC;
  if (sentido === -1 || automatico) registra(s, `${p.nome} ${sentido === 1 ? "avançou" : "voltou"} ${v} casa${v > 1 ? "s" : ""}${automatico ? " (automático)" : ""}.`);
  emite(s);
  agenda(s, T(700 + TEMPOS.porCasa * v), () => chegou(s, de));
}
function sorteiaPergunta(g, ...filtros) {
  // tenta cada filtro em ordem (ex.: tema+dificuldade → só tema → qualquer)
  let pool = [];
  for (const f of filtros.concat([() => true])) { pool = Banco.perguntas.filter(f); if (pool.length) break; }
  let livres = pool.filter((q) => !g.usadas.has(q.id));
  if (!livres.length) { pool.forEach((q) => g.usadas.delete(q.id)); livres = pool; }
  const q = livres[rnd(livres.length)]; g.usadas.add(q.id); return q;
}
function chegou(s) {
  const g = s.jogo, p = s.jogadores[g.vez], casa = g.tabuleiro[p.pos];
  if (casa.tipo === "sorte") return comecaSorte(s, p);
  let q, n, quem, tipo;
  if (casa.tipo === "tema") { tipo = "normal"; n = 4; quem = [curto(p.token)]; q = sorteiaPergunta(g, (x) => x.tema === casa.tema && x.dif === casa.dif, (x) => x.tema === casa.tema); }
  else if (casa.tipo === "bonus") { tipo = "bonus"; n = 6; quem = [curto(p.token)]; q = sorteiaPergunta(g); }
  else { tipo = "desafio"; n = 4; quem = vivos(s).map((x) => curto(x.token)); q = sorteiaPergunta(g); }
  abrePergunta(s, tipo, q, n, quem);
}
function abrePergunta(s, tipo, q, n, quem) {
  const g = s.jogo;
  // quem digita: pergunta marcada "digitar" (todos) ou jogadores sob o efeito da caveira
  const digitam = quem.filter((c) => { const j = porCurto(s, c); if (q.digitar) return true; if (j && j.digitar) { j.digitar = false; return true; } return false; });
  let opcoes = [], correta = null;
  if (!q.digitar) { const alt = Banco.alternativas(q, n, rng); opcoes = alt.opcoes; correta = alt.correta; }
  g.pergunta = { tipo, q, opcoes, correta, quem, digitam, respostas: {}, acertos: {}, textos: {}, ordem: [], encerrada: false };
  g.fase = "pergunta"; g.prazo = Date.now() + T(TEMPOS.pergunta);
  agenda(s, T(TEMPOS.pergunta) + 150, () => encerraPergunta(s));
  emite(s);
}
function confereTexto(q, txt) {
  if (q.aceitas) return Banco.confere(q, txt);
  const d = Banco.norm(txt); return !!d && [q.resposta].concat(q.variantes || []).some((a) => Banco.norm(a) === d);
}
function responde(s, token, val) {
  const g = s.jogo; if (!g || g.fase !== "pergunta") return;
  const pg = g.pergunta, c = curto(token);
  if (!pg.quem.includes(c) || pg.respostas[c] !== undefined) return;
  if (Date.now() > g.prazo + 300) return;
  if (pg.digitam.includes(c)) {
    if (typeof val !== "string" || !val.trim()) return;
    const txt = val.slice(0, 80);
    pg.respostas[c] = -1; pg.textos[c] = txt; pg.acertos[c] = confereTexto(pg.q, txt);
  } else {
    if (!(Number.isInteger(val) && val >= 0 && val < pg.opcoes.length)) return;
    pg.respostas[c] = val; pg.acertos[c] = val === pg.correta;
  }
  pg.ordem.push(c);
  if (pg.tipo === "desafio" && pg.acertos[c] && !pg.vencedorDesafio) pg.vencedorDesafio = c;
  const todos = pg.quem.every((k) => pg.respostas[k] !== undefined);
  if (todos || pg.vencedorDesafio) { limpaTimers(s); encerraPergunta(s); } else emite(s);
}
function porCurto(s, c) { return s.jogadores.find((p) => curto(p.token) === c); }
function encerraPergunta(s) {
  const g = s.jogo; if (g.fase !== "pergunta") return;
  const pg = g.pergunta;
  pg.encerrada = true; g.fase = "resultado"; g.filaDano = [];
  const p = porCurto(s, pg.quem[0]) || s.jogadores[g.vez]; // quem responde (no cérebro é o oponente escolhido)
  const acertou = !!pg.acertos[curto(p.token)];
  if (pg.tipo !== "desafio") { p.respondidas = (p.respondidas || 0) + 1; if (acertou) p.acertos = (p.acertos || 0) + 1; }
  let depois = () => processaDano(s);
  if (pg.tipo === "normal" || pg.tipo === "cerebro") {
    if (acertou) { g.aviso = `${p.nome} acertou!`; registra(s, `${p.nome} acertou${pg.tipo === "cerebro" ? " a pergunta difícil" : ""}.`); }
    else { g.aviso = pg.respostas[curto(p.token)] === undefined ? `Tempo esgotado para ${p.nome}.` : `${p.nome} errou.`; registra(s, g.aviso); g.filaDano.push(p.token); }
  } else if (pg.tipo === "bonus") {
    if (acertou) { p.vidas = Math.min(4, p.vidas + 1); g.aviso = `Pergunta bônus certa! ${p.nome} ganhou 1 vida.`; registra(s, `${p.nome} acertou o bônus e ganhou 1 vida.`); }
    else { g.aviso = `${p.nome} não acertou a pergunta bônus.`; registra(s, g.aviso); }
  } else {
    const v = pg.vencedorDesafio && porCurto(s, pg.vencedorDesafio);
    if (v) { g.aviso = `${v.nome} respondeu primeiro e acertou!`; registra(s, `Desafio: ${v.nome} acertou primeiro.`); depois = () => comecaEscolhaDesafio(s, v); }
    else { g.aviso = "Ninguém acertou o desafio."; registra(s, g.aviso); }
  }
  g.prazo = 0; emite(s);
  agenda(s, T(TEMPOS.resultado), depois);
}
function alvoBonus(s, p) {
  // adversário vivo com mais vidas; empate → o próximo na ordem dos turnos.
  const n = s.jogadores.length, i0 = s.jogadores.indexOf(p);
  let melhor = null;
  for (let k = 1; k < n; k++) { const o = s.jogadores[(i0 + k) % n]; if (o.vivo && (!melhor || o.vidas > melhor.vidas)) melhor = o; }
  return melhor;
}
const oponentes = (s, p) => s.jogadores.filter((x) => x.vivo && x !== p);

// ---------- Desafio: quem acertou escolhe ganhar 1 vida ou tirar 1 de um adversário ----------
function comecaEscolhaDesafio(s, v) {
  const g = s.jogo;
  if (!v.vivo) return processaDano(s);
  g.pergunta = null; g.fase = "escolhaDesafio"; g.escolhaDesafio = { quem: curto(v.token) };
  g.aviso = `${v.nome} escolhe: ganhar 1 vida ou tirar 1 vida de um adversário.`;
  g.prazo = Date.now() + T(TEMPOS.escolha);
  agenda(s, T(TEMPOS.escolha), () => { const a = alvoBonus(s, v); escolheDesafio(s, v.token, v.vidas < 4 || !a ? "vida" : curto(a.token), true); });
  emite(s);
}
function escolheDesafio(s, token, escolha, automatico) {
  const g = s.jogo; if (!g || g.fase !== "escolhaDesafio" || g.escolhaDesafio.quem !== curto(token)) return;
  const v = porCurto(s, g.escolhaDesafio.quem);
  let alvo = null;
  if (escolha !== "vida") { alvo = porCurto(s, String(escolha)); if (!alvo || !alvo.vivo || alvo === v) return; }
  limpaTimers(s); g.filaDano = [];
  if (alvo) { g.aviso = `${v.nome} tirou 1 vida de ${alvo.nome}!`; g.filaDano.push(alvo.token); }
  else { v.vidas = Math.min(4, v.vidas + 1); g.aviso = `${v.nome} ganhou 1 vida!`; }
  registra(s, (automatico ? "(escolha automática) " : "") + "Desafio: " + g.aviso);
  g.escolhaDesafio = null; g.fase = "resultado"; g.prazo = 0; emite(s);
  agenda(s, T(TEMPOS.aviso), () => processaDano(s));
}

// ---------- Sorte: 5 cartas viradas, embaralhadas a cada vez ----------
const SORTE_TXT = { vida: "ganha 1 vida", cerebro: "responde agora uma pergunta difícil", dobro: "vai jogar duas vezes seguidas", bloqueio: "perde a próxima vez", caveira: "terá que digitar a próxima resposta, sem alternativas" };
function comecaSorte(s, p) {
  const g = s.jogo;
  g.pergunta = null; g.fase = "sorte"; g.sorte = { quem: curto(p.token), cartas: Banco.shuffle(SORTE.slice(), rng), escolha: null, alvo: null, feito: false };
  g.aviso = `${p.nome} caiu na Sorte! Escolha uma das 5 cartas.`; registra(s, `${p.nome} caiu na Sorte.`);
  g.prazo = Date.now() + T(TEMPOS.escolha);
  agenda(s, T(TEMPOS.escolha), () => escolheSorte(s, p.token, rnd(5), true));
  emite(s);
}
function escolheSorte(s, token, idx, automatico) {
  const g = s.jogo; if (!g || g.fase !== "sorte" || g.sorte.quem !== curto(token)) return;
  if (!(Number.isInteger(idx) && idx >= 0 && idx < 5)) return;
  limpaTimers(s);
  const p = porCurto(s, g.sorte.quem), ef = g.sorte.cartas[idx], ops = oponentes(s, p);
  g.sorte.escolha = idx;
  registra(s, (automatico ? "(escolha automática) " : "") + `${p.nome} tirou a carta ${NOME_SORTE[ef]}.`);
  if (!ops.length) { g.aviso = "Sem oponentes para a carta."; g.fase = "resultado"; emite(s); return agenda(s, T(TEMPOS.aviso), () => proximaVez(s)); }
  g.fase = "sorteAlvo";
  if (ops.length === 1) { // só um oponente: escolhido automaticamente
    g.aviso = `Carta ${NOME_SORTE[ef]}: ${ops[0].nome} ${SORTE_TXT[ef]}.`; g.prazo = 0; emite(s);
    return agenda(s, T(TEMPOS.sorteVer), () => aplicaSorte(s, ops[0]));
  }
  g.aviso = `${p.nome} tirou ${NOME_SORTE[ef]} e vai escolher o oponente.`;
  g.prazo = Date.now() + T(TEMPOS.escolha);
  agenda(s, T(TEMPOS.escolha), () => escolheAlvoSorte(s, p.token, curto(ops[rnd(ops.length)].token), true));
  emite(s);
}
const NOME_SORTE = { vida: "❤️ Vida", cerebro: "🧠 Cérebro", dobro: "2x Dose dupla", bloqueio: "🚫 Bloqueio", caveira: "💀 Caveira" };
function escolheAlvoSorte(s, token, alvoC, automatico) {
  const g = s.jogo; if (!g || g.fase !== "sorteAlvo" || g.sorte.quem !== curto(token)) return;
  const p = porCurto(s, g.sorte.quem), alvo = porCurto(s, String(alvoC));
  if (!alvo || !alvo.vivo || alvo === p) return;
  limpaTimers(s);
  if (automatico) registra(s, "(escolha automática do oponente)");
  aplicaSorte(s, alvo);
}
function aplicaSorte(s, alvo) {
  const g = s.jogo; if (!g || g.fase !== "sorteAlvo") return;
  const ef = g.sorte.cartas[g.sorte.escolha];
  g.sorte.alvo = curto(alvo.token); g.sorte.feito = true;
  if (ef === "vida") alvo.vidas = Math.min(4, alvo.vidas + 1);
  else if (ef === "dobro") alvo.extra = (alvo.extra || 0) + 1;
  else if (ef === "bloqueio") alvo.pula = true;
  else if (ef === "caveira") alvo.digitar = true;
  g.aviso = `${alvo.nome} ${SORTE_TXT[ef]}!`; registra(s, `Sorte: ${g.aviso}`);
  g.fase = "sorteFeito"; g.prazo = 0; emite(s);
  agenda(s, T(TEMPOS.sorteVer), () => {
    g.sorte = null;
    if (ef === "cerebro" && alvo.vivo) return abrePergunta(s, "cerebro", sorteiaPergunta(g, (x) => x.dif === 3), 4, [curto(alvo.token)]);
    proximaVez(s);
  });
}
function processaDano(s) {
  const g = s.jogo;
  while (g.filaDano.length) {
    const p = s.jogadores.find((x) => x.token === g.filaDano[0]);
    if (!p || !p.vivo) { g.filaDano.shift(); continue; }
    if (p.vidas > 1) { p.vidas--; g.filaDano.shift(); continue; }
    // Última vida: chance das cartas
    g.filaDano.shift();
    const cartas = Banco.shuffle(["dama", "rei", "valete"], rng);
    g.cartas = { alvo: curto(p.token), cartas, escolha: null, reveladas: false, escapou: null };
    g.fase = "cartas"; g.pergunta = null; g.aviso = `${p.nome} está na última vida! Escolha uma carta: encontre a Dama para escapar.`;
    g.prazo = Date.now() + T(TEMPOS.cartas);
    agenda(s, T(TEMPOS.cartas), () => escolheCarta(s, p.token, rnd(3), true));
    emite(s); return;
  }
  if (!verificaFim(s)) proximaVez(s);
}
function escolheCarta(s, token, idx, automatico) {
  const g = s.jogo; if (!g || g.fase !== "cartas") return;
  if (g.cartas.alvo !== curto(token)) return;
  if (!(Number.isInteger(idx) && idx >= 0 && idx < 3)) return;
  limpaTimers(s);
  const p = porCurto(s, g.cartas.alvo);
  g.cartas.escolha = idx; g.cartas.reveladas = true; g.cartas.escapou = g.cartas.cartas[idx] === "dama";
  if (g.cartas.escapou) { g.aviso = `${p.nome} encontrou a Dama e escapou!`; }
  else { p.vidas = 0; p.vivo = false; g.aviso = `${p.nome} foi reprovado!`; }
  registra(s, (automatico ? "(escolha automática) " : "") + g.aviso);
  g.fase = "revelar"; g.prazo = 0; emite(s);
  agenda(s, T(TEMPOS.revelar), () => { g.cartas = null; processaDano(s); });
}
function verificaFim(s) {
  const v = vivos(s);
  if (s.solo && v.length === 0 && s.estado === "jogando") { // solo: acaba ao ser reprovado; mostra a pontuação
    limpaTimers(s);
    const g = s.jogo, p = s.jogadores[0]; g.fase = "fim"; g.vencedor = null; g.pergunta = null; g.cartas = null;
    g.aviso = `Reprovado! ${p.acertos || 0} acertos em ${p.respondidas || 0} perguntas (${g.rodada} rodadas).`;
    registra(s, g.aviso); s.estado = "fim"; emite(s); if (!p.conectado) apagaSala(s); return true;
  }
  if (!s.solo && v.length <= 1 && s.estado === "jogando") {
    limpaTimers(s);
    const g = s.jogo; g.fase = "fim"; g.vencedor = v[0] ? curto(v[0].token) : null; g.pergunta = null; g.cartas = null;
    g.aviso = v[0] ? `${v[0].nome} venceu o Quizzble!` : "Fim de jogo.";
    registra(s, g.aviso); s.estado = "fim"; emite(s); emiteLista(); return true;
  }
  return false;
}
function proximaVez(s) {
  const g = s.jogo, n = s.jogadores.length, atual = s.jogadores[g.vez];
  if (atual && atual.vivo && atual.extra > 0) { atual.extra--; registra(s, `${atual.nome} joga de novo (2x).`); return comecaVez(s); }
  let achou = false;
  for (let k = 1; k <= n; k++) {
    const i = (g.vez + k) % n, p = s.jogadores[i];
    if (!p.vivo) continue;
    if (p.pula && i !== g.vez) { p.pula = false; registra(s, `${p.nome} perdeu a vez (🚫).`); continue; }
    if (i <= g.vez) g.rodada++; g.vez = i; achou = true; break;
  }
  if (!achou) { const i = s.jogadores.findIndex((p) => p.vivo); if (i >= 0) { s.jogadores[i].pula = false; g.vez = i; } }
  comecaVez(s);
}


// ---------- Modos rápidos (Bandeira / Artes Visuais) ----------
function publicaRapido(s) {
  const r = s.rapido; if (!ehRapido(s) || !r) return null;
  return {
    fase: r.fase, streak: r.streak || 0, recorde: r.recorde || 0, prazo: r.prazo || 0, agora: Date.now(),
    motivo: r.motivo || null, resposta: r.fase === "pergunta" ? null : r.resposta,
    pergunta: r.pergunta ? {
      texto: r.pergunta.texto, img: r.pergunta.img, bandeira: !!r.pergunta.bandeira, opcoes: r.pergunta.opcoes,
      correta: r.fase === "pergunta" ? null : r.pergunta.correta,
      tipoQ: r.pergunta.tipoQ || null
    } : null,
    quem: r.quem || null, acertou: r.acertou, escolha: r.fase === "pergunta" ? null : r.escolha,
  };
}
function iniciaRapido(s) {
  limpaTimers(s);
  s.jogadores.forEach((p) => Object.assign(p, { vivo: true, desistiu: false, acertos: 0, respondidas: 0 }));
  s.solo = s.jogadores.length < 2;
  s.estado = "jogando";
  s.jogo = null;
  s.rapido = { fase: "pergunta", streak: 0, recorde: s.rapido && s.rapido.recorde || 0, usados: [], prazo: 0, pergunta: null, quem: null, acertou: null, motivo: null, resposta: null };
  proximaRapido(s);
  emiteLista();
}
function proximaRapido(s) {
  const r = s.rapido; if (!r) return;
  limpaTimers(s);
  const gera = s.tipo === "artes" ? Banco.geraArte : Banco.geraBandeira;
  const q = gera(r.usados, rng);
  if (!q || !q.opcoes || q.opcoes.length < 2) return;
  r.usados.push(q.chave);
  if (r.usados.length > 400) r.usados = r.usados.slice(-80);
  r.fase = "pergunta"; r.pergunta = q; r.quem = null; r.acertou = null; r.motivo = null; r.resposta = q.resposta; r.escolha = null;
  const ms = s.tipo === "artes" ? 15000 : 7000;
  r.prazo = Date.now() + T(ms);
  agenda(s, T(ms), () => encerraRapido(s, false, null, "tempo"));
  emite(s);
}
function respondeRapido(s, token, i) {
  const r = s.rapido, p = s.jogadores.find((x) => x.token === token);
  if (!r || r.fase !== "pergunta" || !p || p.desistiu) return;
  const idx = parseInt(i, 10);
  if (!(idx >= 0 && r.pergunta && idx < r.pergunta.opcoes.length)) return;
  p.respondidas = (p.respondidas || 0) + 1;
  const ok = idx === r.pergunta.correta;
  if (ok) p.acertos = (p.acertos || 0) + 1;
  encerraRapido(s, ok, p, ok ? "acerto" : "erro", idx);
}
function encerraRapido(s, ok, quem, motivo, escolha) {
  const r = s.rapido; if (!r || r.fase !== "pergunta") return;
  limpaTimers(s);
  r.quem = quem ? curto(quem.token) : null;
  r.escolha = escolha == null ? null : escolha;
  r.acertou = !!ok;
  r.motivo = motivo;
  r.resposta = r.pergunta && r.pergunta.resposta;
  if (ok) {
    r.streak = (r.streak || 0) + 1;
    if (r.streak > (r.recorde || 0)) r.recorde = r.streak;
    r.fase = "acerto";
    r.prazo = Date.now() + T(TEMPOS.rapidoOk);
    emite(s);
    agenda(s, T(TEMPOS.rapidoOk), () => proximaRapido(s));
  } else {
    r.fase = "fim";
    s.estado = "fim";
    r.prazo = Date.now() + T(TEMPOS.rapidoFim);
    emite(s);
    emiteLista();
    agenda(s, T(TEMPOS.rapidoFim), () => { if (s.estado === "fim" && s.jogadores.some((p) => !p.desistiu && jogadores.get(p.token) && jogadores.get(p.token).salaId === s.id)) iniciaRapido(s); });
  }
}

// ---------- Conexões ----------
io.on("connection", (sock) => {
  let eu = null;
  sock.on("ola", (d, cb) => {
    let token = d && typeof d.token === "string" && /^[a-f0-9]{32}$/.test(d.token) ? d.token : crypto.randomBytes(16).toString("hex");
    eu = jogadores.get(token) || { token, salaId: null };
    eu.sid = sock.id; eu.nome = limpaNome(d && d.nome, 16) || eu.nome || "Jogador"; eu.perso = perso(d && d.perso); clearTimeout(eu.saida);
    jogadores.set(token, eu);
    sock.join("lobby");
    const s = eu.salaId && salas.get(eu.salaId);
    if (s) { const p = s.jogadores.find((x) => x.token === token); if (p) { p.conectado = true; p.nome = p.nome || eu.nome; if (s.estado === "espera") p.perso = eu.perso; } sock.join("sala:" + s.id); emite(s); }
    cb && cb({ token, curto: curto(token), sala: s ? s.id : null, teste: MODO_TESTE, versao: Banco.VERSAO });
    sock.emit("lista", listaPublica());
    sock.emit("listaRapido", { bandeira: listaRapido("bandeira"), artes: listaRapido("artes") });
  });
  const comSala = (fn) => (...a) => { if (!eu || !eu.salaId) return; const s = salas.get(eu.salaId); if (s) fn(s, ...a); };
  sock.on("nome", (n) => { if (eu) eu.nome = limpaNome(n, 16) || eu.nome; });
  sock.on("criar", (nome, cb) => {
    if (!eu || eu.salaId) return cb && cb({ erro: "Você já está em uma sala." });
    const s = novaSala(nome, eu); entra(s, eu); sock.join("sala:" + s.id); emite(s); emiteLista(); cb && cb({ ok: true, id: s.id });
  });
  sock.on("criarRapido", (d, cb) => {
    if (!eu || eu.salaId) return cb && cb({ erro: "Você já está em uma sala." });
    const tipo = d && d.tipo === "artes" ? "artes" : "bandeira";
    const solo = !!(d && d.solo);
    const s = novaSala((d && d.nome) || ("Sala de " + eu.nome), eu, tipo);
    s.solo = solo;
    entra(s, eu); sock.join("sala:" + s.id);
    if (solo) iniciaRapido(s); else { emite(s); emiteLista(); }
    cb && cb({ ok: true, id: s.id });
  });
  sock.on("entrar", (id, cb) => {
    const s = salas.get(String(id)); if (!eu) return;
    if (!s) return cb && cb({ erro: "Sala não encontrada." });
    if (eu.salaId && eu.salaId !== s.id) return cb && cb({ erro: "Você já está em outra sala." });
    if (!entra(s, eu)) return cb && cb({ erro: s.estado !== "espera" ? "A partida já começou." : "Sala cheia (4/4)." });
    sock.join("sala:" + s.id); emite(s); emiteLista(); cb && cb({ ok: true, id: s.id });
  });
  sock.on("perso", (v) => {
    if (!eu) return; eu.perso = perso(v);
    const s = eu.salaId && salas.get(eu.salaId); const p = s && s.jogadores.find((x) => x.token === eu.token);
    if (p && s.estado === "espera") { p.perso = eu.perso; emite(s); }
  });
  // Configuração do tabuleiro (só quem criou a sala, antes de começar)
  sock.on("config", comSala((s, c) => {
    if (s.anfitriao !== curto(eu.token) || s.estado !== "espera" || !c) return;
    const chaves = Object.keys(Banco.TEMAS).filter((k) => Banco.perguntas.some((q) => q.tema === k));
    if (c.modo === "custom") {
      const qtd = {}; let ok = true;
      chaves.forEach((k) => { const n = c.qtd ? c.qtd[k] : 5; if (!(Number.isInteger(n) && n >= 1 && n <= 8)) ok = false; qtd[k] = n; });
      if (!ok || chaves.reduce((a, k) => a + qtd[k], 0) > TOTAL_CUSTOM) return;
      s.config = { modo: "custom", qtd };
    } else s.config = { modo: "padrao", qtd: s.config.qtd };
    emite(s);
  }));
  sock.on("solo", (cb) => { // modo solo: sala privada de 1 jogador, mesmo motor do multiplayer
    if (!eu) return;
    const velha = eu.salaId && salas.get(eu.salaId); if (velha) { sock.leave("sala:" + velha.id); sai(velha, eu.token, true); }
    const s = novaSala("Modo solo", eu); s.solo = true; entra(s, eu); sock.join("sala:" + s.id); inicia(s); cb && cb({ ok: true });
  });
  sock.on("sair", comSala((s) => { sock.leave("sala:" + s.id); sai(s, eu.token, true); }));
  sock.on("iniciar", comSala((s, cb) => {
    if (s.anfitriao !== curto(eu.token)) return cb && cb({ erro: "Só quem criou a sala pode iniciar." });
    if (s.estado === "fim") { // revanche: fica quem ainda está na sala
      s.jogadores = s.jogadores.filter((p) => !p.desistiu && jogadores.get(p.token) && jogadores.get(p.token).salaId === s.id);
      s.estado = "espera"; s.jogo = null; s.rapido = s.rapido ? { recorde: s.rapido.recorde || 0 } : null;
    }
    if (s.estado !== "espera") return;
    if (ehRapido(s)) {
      if (!s.jogadores.length) return cb && cb({ erro: "A sala está vazia." });
      iniciaRapido(s); cb && cb({ ok: true }); return;
    }
    if (s.config.modo === "custom" && Object.values(s.config.qtd || {}).reduce((a, b) => a + b, 0) !== TOTAL_CUSTOM) return cb && cb({ erro: "As casas precisam somar " + TOTAL_CUSTOM + "." });
    if (s.jogadores.length < (s.solo ? 1 : 2)) return cb && cb({ erro: "São necessários pelo menos 2 jogadores." });
    inicia(s); cb && cb({ ok: true });
  }));
  sock.on("responderRapido", comSala((s, i) => { if (ehRapido(s)) respondeRapido(s, eu.token, i); }));
  sock.on("rolar", comSala((s) => { if (!ehRapido(s)) rola(s, eu.token); }));
  sock.on("direcao", comSala((s, d) => move(s, eu.token, d)));
  sock.on("responder", comSala((s, i) => responde(s, eu.token, i)));
  sock.on("carta", comSala((s, i) => escolheCarta(s, eu.token, i)));
  sock.on("desafio", comSala((s, e) => escolheDesafio(s, eu.token, e)));
  sock.on("sorte", comSala((s, i) => escolheSorte(s, eu.token, i)));
  sock.on("sorteAlvo", comSala((s, c) => escolheAlvoSorte(s, eu.token, c)));
  if (MODO_TESTE) sock.on("teste:dados", comSala((s, lista) => { if (s.jogo) s.jogo.dadosForcados = (lista || []).map((x) => Math.max(1, Math.min(6, x | 0))); }));
  sock.on("disconnect", () => {
    if (!eu || eu.sid !== sock.id) return;
    const s = eu.salaId && salas.get(eu.salaId);
    if (s) { const p = s.jogadores.find((x) => x.token === eu.token); if (p) p.conectado = false; emite(s); }
    // Na sala de espera, quem cai é removido após 20 s (dá tempo de recarregar a página). Em jogo, os temporizadores seguem.
    const meu = eu;
    meu.saida = setTimeout(() => { const s2 = meu.salaId && salas.get(meu.salaId); if (s2 && (s2.estado !== "jogando" || s2.solo)) sai(s2, meu.token); if (!meu.salaId) jogadores.delete(meu.token); }, 20000);
  });
});

server.listen(PORT, () => { console.log(`Quizzble em http://localhost:${PORT}  (escala de tempo ${ESCALA}${MODO_TESTE ? ", modo teste" : ""})`); if (!MODO_TESTE && !process.env.SEM_AQUECER) setTimeout(aqueceImagens, 3000); });
