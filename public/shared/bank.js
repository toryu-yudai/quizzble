// Banco de perguntas compartilhado (navegador e servidor). Fixo: as mesmas perguntas sempre.
(function (root) {
  var isNode = typeof module !== "undefined" && module.exports;
  var E, H, D, G, C;
  if (isNode) {
    var vm = require("vm"), fs = require("fs"), path = require("path"), ctx = {};
    ["q_elementos.js", "q_historia.js", "q_datas.js", "q_geografia.js", "q_ciencias.js", "q_gerais.js", "q_imagens.js", "q_visuals.js"].forEach(function (f) {
      vm.runInNewContext(fs.readFileSync(path.join(__dirname, f), "utf8"), ctx);
    });
    E = ctx; H = ctx.HISTORIA_TXT; D = ctx.DATAS_TXT; G = ctx.GEOGRAFIA_TXT; C = ctx.CIENCIAS_TXT; root = ctx;
  } else {
    E = root; H = root.HISTORIA_TXT; D = root.DATAS_TXT; G = root.GEOGRAFIA_TXT; C = root.CIENCIAS_TXT;
  }

  var TEMAS = {
    quimica:   { nome: "Elementos químicos", curto: "Química",   cor: "#9fd3c7", escuro: "#3f8f80" },
    historia:  { nome: "História",           curto: "História",  cor: "#f6c6a8", escuro: "#b8673a" },
    ciencias:  { nome: "Ciências",           curto: "Ciências",  cor: "#cdb9e6", escuro: "#7356a3" },
    geografia: { nome: "Geografia",          curto: "Geografia", cor: "#a9cfee", escuro: "#3b76a8" },
    gerais:    { nome: "Conhecimentos gerais", curto: "Gerais",  cor: "#bfe3a0", escuro: "#4d7c0f" },
    visuals:   { nome: "Visuals", curto: "Visuals", cor: "#fbcfe8", escuro: "#db2777" }
  };
  var SIMBOLOS = { quimica: "🧪", historia: "👑", ciencias: "🔬", geografia: "🌍", gerais: "💡", visuals: "📷" };
  Object.keys(SIMBOLOS).forEach(function (k) { TEMAS[k].simbolo = SIMBOLOS[k]; });
  var DIFS = { 1: { nome: "Fácil", cor: "#4f9d69" }, 2: { nome: "Médio", cor: "#e0a030" }, 3: { nome: "Difícil", cor: "#b8402f" } };
  var TIPO_DATA = { g: "Qual guerra?", r: "Qual revolta ou revolução?", p: "Qual período?", e: "Qual evento?" };

  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/ł/g, "l").replace(/[^a-z0-9]+/g, " ").trim();
  }
  var TITULOS = /^(o |a |os |as |dom |dona |d |rei |rainha |imperador |imperatriz |principe |princesa |czar |sultao |presidente |general |marechal |faraó |farao |aiatola |kaiser |sir )+/;
  var ROM = ["", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii", "xiv", "xv", "xvi", "xvii", "xviii", "xix", "xx"];
  function romaniza(s) { return s.replace(/\b(\d{1,2})$/, function (m, n) { return ROM[+n] || n; }); }
  function normSemTitulo(s) { return romaniza(normSemTitulo0(s)); }
  function normSemTitulo0(s) { return norm(s).replace(TITULOS, "").replace(/ (o|a) (grande|terrivel|conquistador|magnifico|catolica)$/, " $2"); }

  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }

  var Q = [], id = 0;
  function add(q) { q.id = id++; q.aceitas = [q.resposta].concat(q.variantes || []).filter(Boolean); Q.push(q); }

  // 1. Elementos
  E.ELEMENTOS.forEach(function (e) {
    var sym = e[2], dif = E.ELEM_D1.indexOf(sym) >= 0 ? 1 :
      ((e[0] >= 57 && e[0] <= 71) || (e[0] >= 89 && e[0] !== 92 && e[0] !== 94) || E.ELEM_D3_EXTRA.indexOf(sym) >= 0) ? 3 : 2;
    add({ tema: "quimica", dif: dif, pergunta: "Qual é o símbolo químico do elemento " + e[1] + "?",
      destaque: e[1], resposta: sym, variantes: [], grupo: "el", exato: true, z: e[0] });
  });
  function parse(txt, fn) { txt.split("\n").map(function (l) { return l.trim(); }).filter(function (l) { return /^[123]\|/.test(l); }).forEach(function (l) { fn(l.split("|")); }); }
  // Ano aproximado (negativo = a.C.) para ordenar alternativas por época
  var ROMN = { i: 1, v: 5, x: 10 };
  function romano(r) { var t = 0, i, a, b; r = r.toLowerCase(); for (i = 0; i < r.length; i++) { a = ROMN[r[i]]; b = ROMN[r[i + 1]] || 0; t += a < b ? -a : a; } return t; }
  function ano(txt) {
    var m = /s[ée]culos? ([IVX]+)/i.exec(txt);
    if (m) return (romano(m[1]) - 1) * 100 + 50 - (/s[ée]culos? [IVX]+[^|]*a\.C\./i.test(txt) ? 2 * ((romano(m[1]) - 1) * 100 + 50) : 0);
    m = /(\d{2,4})(?:[–-]\d{1,4})?\s*(a\.\s?C\.)?/.exec(txt);
    if (!m) return null;
    return m[2] ? -(+m[1]) : +m[1];
  }
  // País/região de cada pergunta de governante (ordem importa)
  var PAISES = [
    ["babilonia", /babil|mesopot/i], ["persia", /persa|pérsi/i], ["egito_ant", /faraó|egito ptolom|governou o egito como/i],
    ["grecia", /esparta|atenas|macedôn|grego/i], ["israel_ant", /rei de israel/i], ["roma", /roman|bizantin/i],
    ["barbaros", /hunos|visigod|francos/i], ["pt", /portugal/i], ["br", /brasil|tancredo|lei áurea/i], ["fr", /fran[cç]/i],
    ["uk", /inglaterra|britân|reino unido|normandia|anglo-sax/i], ["us", /\beua\b|dia d/i], ["de", /alem|prússia|kaiser|weimar|führer|germânico/i],
    ["ru", /rússia|russa|czar|soviét/i], ["es", /espanha|castela/i], ["it", /itália/i], ["europa_c", /áustria|suécia|belga|iugosl|romênia|tchecosl|polônia/i],
    ["cn", /china|mongol|kuomintang/i], ["jp", /japão|xogum/i], ["in", /índia|mogol|máuria|paquist/i], ["asia_se", /coreia|vietnã|camboja/i],
    ["tr", /otoman|turquia/i], ["oriente", /egito|irã|iraque|líbia|israel/i], ["la", /méxico|asteca|inca|venezuela|argentina|chile|cuba|paraguai|peru|colômbia/i],
    ["africa", /áfrica|etiópia|zulu|mali|gana|ndongo/i]
  ];
  var FEM = /\b(rainha|princesa|imperatriz|primeira mulher|primeira-ministra)/i;
  // 2. História (governantes)
  parse(H, function (p) {
    var pais = p[1];
    for (var i = 0; i < PAISES.length; i++) if (PAISES[i][1].test(p[2])) { pais = PAISES[i][0]; break; }
    add({ tema: "historia", sub: "gov", dif: +p[0], grupo: pais, regiao: p[1], ano: ano(p[2]), fem: FEM.test(p[2]), pergunta: p[2], resposta: p[3], variantes: (p[4] || "").split(";").filter(Boolean) });
  });
  // 3. Datas (agora dentro de História)
  var BR = /brasil|bahia|pernambuc|minas|são paulo|rio de janeiro|rio grande|paraná|pará|maranh|santa catarina|canudos|palmares|recife|salvador|vila rica|acre|amazon|goiás|mato grosso|ceará|paraíba|alagoas/i;
  parse(D, function (p) { add({ tema: "historia", sub: "data", dif: +p[0], grupo: p[1], regiao: BR.test(p[3]) ? "br" : "mundo", ano: ano(p[2]), data: p[2], local: p[3], pergunta: p[2] + " · " + p[3] + " — " + TIPO_DATA[p[1]], resposta: p[4], variantes: (p[5] || "").split(";").filter(Boolean) }); });
  // 4. Geografia
  parse(G, function (p) { add({ tema: "geografia", dif: +p[0], grupo: p[1], pergunta: p[2] + " Que país é este?", descricao: p[2], resposta: p[3], variantes: (p[4] || "").split(";").filter(Boolean) }); });
  // 5. Ciências (com alternativas erradas escritas à mão)
  parse(C, function (p) { add({ tema: "ciencias", dif: +p[0], grupo: p[1], pergunta: p[2], resposta: p[3], variantes: (p[4] || "").split(";").filter(Boolean), erradas: (p[5] || "").split(";").filter(Boolean) }); });

  // ---- t149: novas perguntas ----
  function difEl(e) {
    var sym = e[2];
    return E.ELEM_D1.indexOf(sym) >= 0 ? 1 : ((e[0] >= 57 && e[0] <= 71) || (e[0] >= 89 && e[0] !== 92 && e[0] !== 94) || E.ELEM_D3_EXTRA.indexOf(sym) >= 0) ? 3 : 2;
  }
  function classeEl(z) {
    function em(l) { return l.indexOf(z) >= 0; }
    if (em([3, 11, 19, 37, 55, 87])) return "Metal alcalino";
    if (em([4, 12, 20, 38, 56, 88])) return "Metal alcalinoterroso";
    if (em([2, 10, 18, 36, 54, 86])) return "Gás nobre";
    if (em([9, 17, 35, 53, 85])) return "Halogênio";
    if (em([5, 14, 32, 33, 51, 52])) return "Semimetal";
    if (em([6, 7, 8, 15, 16, 34])) return "Ametal";
    if (em([13, 31, 49, 50, 81, 82, 83, 84])) return "Metal representativo";
    if (z >= 57 && z <= 71) return "Lantanídeo";
    if (z >= 89 && z <= 103) return "Actinídeo";
    if ((z >= 21 && z <= 30) || (z >= 39 && z <= 48) || (z >= 72 && z <= 80) || (z >= 104 && z <= 112)) return "Metal de transição";
    return null;
  }
  var CLASSE_VAR = {
    "Metal alcalino": ["Alcalino", "Metais alcalinos", "Família 1A"], "Metal alcalinoterroso": ["Alcalinoterroso", "Alcalino-terroso", "Metal alcalino-terroso", "Família 2A"],
    "Gás nobre": ["Gases nobres", "Família 8A", "Família 0"], "Halogênio": ["Halogênios", "Família 7A"], "Semimetal": ["Metaloide", "Semimetais"],
    "Ametal": ["Não metal", "Não-metal", "Ametais"], "Metal representativo": ["Metal pós-transição", "Metal do bloco p"], "Lantanídeo": ["Lantanídio", "Lantanídeos"],
    "Actinídeo": ["Actinídio", "Actinídeos"], "Metal de transição": ["Transição", "Metais de transição"]
  };
  // 6. Química: símbolo → nome, e classe do elemento (sem "destaque", para o app não reescrever o enunciado)
  E.ELEMENTOS.forEach(function (e) {
    var dif = difEl(e);
    add({ tema: "quimica", sub: "nome", dif: dif, grupo: "nome", z: e[0], sim: e[2], pergunta: "Qual elemento químico tem o símbolo " + e[2] + "?", resposta: e[1], variantes: [] });
    var c = classeEl(e[0]);
    if (c) add({ tema: "quimica", sub: "classe", dif: Math.min(3, dif + (e[0] > 103 ? 1 : 0)), grupo: "classe", z: e[0], pergunta: "A que classe da tabela periódica pertence o elemento " + e[1] + " (" + e[2] + ")?", resposta: c, variantes: CLASSE_VAR[c] });
  });
  // Formato manual: dif|área|pergunta|resposta|variantes(;)|erradas(;)  — área começando com * = sem alternativas (digitar)
  function parseManual(txt, tema, sub) {
    if (!txt) return;
    parse(txt, function (p) {
      var area = p[1], dig = area.charAt(0) === "*"; if (dig) area = area.slice(1);
      var q = { tema: tema, dif: +p[0], grupo: area, pergunta: p[2], resposta: p[3], variantes: (p[4] || "").split(";").filter(Boolean), erradas: (p[5] || "").split(";").filter(Boolean) };
      if (sub) q.sub = sub;
      if (dig) q.digitar = true;
      add(q);
    });
  }
  // 7. Ciências difícil: histologia
  parseManual(root.HISTO_TXT, "ciencias");
  // 8. História difícil: início/fim de guerras com anos nas alternativas
  function addAno(perg, a, outro) { add({ tema: "historia", sub: "ano", dif: 3, grupo: "guerra", pergunta: perg, resposta: String(a), variantes: [], exato: true, ano: a, outroAno: outro || null }); }
  String(root.GUERRAS_TXT || "").split("\n").forEach(function (l) {
    l = l.trim(); if (!l || l.indexOf("|") < 0 || l.indexOf("//") === 0) return;
    var p = l.split("|"), pl = /^as /.test(p[0]), ini = +p[1] || 0, fim = +p[2] || 0;
    if (ini && fim && ini === fim) { addAno("Em que ano aconteceu " + p[0] + "?", ini); return; }
    if (ini) addAno("Em que ano " + (pl ? "começaram " : "começou ") + p[0] + "?", ini, fim);
    if (fim) addAno("Em que ano " + (pl ? "terminaram " : "terminou ") + p[0] + "?", fim, ini);
  });
  // 9. Geografia: capitais, moedas e línguas (tabela) + perguntas escritas à mão
  var GENT = {};
  String(root.GENTILICOS_TXT || "").split("\n").forEach(function (l) { var p = l.trim().split("|"); if (p.length >= 2) GENT[p[0]] = { adj: p[1], lin: p[2] || "" }; });
  parse(String(root.PAISES_TXT || ""), function (p) {
    var dif = +p[0], cont = p[1], de = p[2], pais = de.replace(/^(do|da|de|dos|das) /, ""), cap = p[3].split("/"), moe = p[5].split("/"), lin = p[6] || "-";
    if (cap[0] !== "-") add({ tema: "geografia", sub: "capital", dif: dif, grupo: cont, pergunta: "Qual é a capital " + de + "?", resposta: cap[0], variantes: cap.slice(1), erradas: (p[4] || "").split(";").filter(Boolean) });
    var pede = /!$/.test(moe[0]); moe[0] = moe[0].replace("!", "");
    if (moe[0] !== "Euro" || pede) add({ tema: "geografia", sub: "moeda", dif: Math.min(3, dif + 1), grupo: cont, pais: pais, pergunta: "Qual é a moeda oficial " + de + "?", resposta: moe[0], variantes: moe.slice(1) });
    if (lin !== "-") {
      var ls = lin.split(";"), nomes = [];
      ls.forEach(function (x) { nomes = nomes.concat(x.split("/")); });
      add({ tema: "geografia", sub: "lingua", dif: dif, grupo: cont, pais: pais, pergunta: (ls.length > 1 ? "Qual é uma das línguas oficiais " : "Qual é a língua oficial ") + de + "?", resposta: nomes[0], variantes: nomes.slice(1) });
    }
  });
  parseManual(root.GEO2_TXT, "geografia", "geo2");
  // 10. Conhecimentos gerais
  parseManual(root.GERAIS_TXT, "gerais", "g");
  parse(String(root.CAPITAIS_BR || ""), function (p) {
    var c = p[2].split("/");
    add({ tema: "gerais", sub: "capbr", dif: +p[0], grupo: "capbr", digitar: true, pergunta: "Qual é a capital " + p[1] + "? (digite)", resposta: c[0], variantes: c.slice(1).concat(p.slice(3).filter(Boolean)) });
  });

  // 11. Perguntas com imagem (campo img) e livros
  var PERG_V = { bandeira: "De qual país é esta bandeira?", figura: "Quem é esta personalidade histórica?", logo: "De qual marca é este logotipo?",
    lol: "Qual campeão de League of Legends é este?", mlbb: "Qual herói de Mobile Legends é este?", mine: "Qual item ou criatura do Minecraft é este?",
    cs: "Qual arma do Counter-Strike é esta?", ff: "Qual personagem do Free Fire é este?", cod: "Qual arma de Call of Duty é esta?",
    lugar: "Que cartão-postal é este?", planta: "Que planta é esta?", cao: "Qual raça de cão é esta?", gato: "Qual raça de gato é esta?", selv: "Que animal é este?" };
  var SEMEL = {};
  String(root.VIS_SEMELHANTES_TXT || "").split("\n").forEach(function (l) { var p = l.trim().split("|"); if (p.length >= 2) SEMEL[p[0]] = p[1].split(";").filter(Boolean); });
  String(root.VISUALS_TXT || "").split("\n").forEach(function (l) {
    var p = l.trim().split("|"); if (p.length < 5 || !/^[123]$/.test(p[2])) return;
    add({ tema: "visuals", sub: p[0], grupo: p[1], dif: +p[2], img: p[3], resposta: p[4], variantes: [], erradas: SEMEL[p[4]] || undefined,
      titulo: p[0] === "obra" ? (p[5] || "") : undefined,
      movimento: p[0] === "obra" ? ({ renasc: "Renascimento", antigo: "Renascimento", barroco: "Barroco", romant: "Romantismo", impress: "Impressionismo", moderno: "Modernismo" }[p[1]] || p[1]) : undefined,
      pergunta: p[0] === "obra" ? "Quem é o autor da obra “" + p[5] + "”?" : PERG_V[p[0]] || "O que é isto?" });
  });
  parse(String(root.LIVROS_TXT || ""), function (p) { add({ tema: "gerais", sub: "livro", dif: +p[0], grupo: p[1], pergunta: "Quem escreveu “" + p[2] + "”?", resposta: p[3], variantes: [] }); });

  // ---- Alternativas "parecidas" ----
  // Química: siglas parecidas (a partir do nome e do próprio símbolo; podem ser inventadas)
  function siglasParecidas(q, rng) {
    var sym = q.resposta, nome = norm(q.destaque).replace(/ /g, ""), A = [], B = [], i, c;
    var N0 = nome.charAt(0).toUpperCase();
    if (N0 !== sym) A.push(N0);
    for (i = 1; i < nome.length; i++) { c = N0 + nome.charAt(i); if (c !== sym && nome.charAt(i) !== nome.charAt(0)) A.push(c); }
    var S0 = sym.charAt(0);
    if (sym.length === 1) "aeiolnru".split("").forEach(function (x) { B.push(S0 + x); });
    else { B.push(S0); "aeilnorsu".split("").forEach(function (x) { if (x !== sym.charAt(1) && x !== S0.toLowerCase()) B.push(S0 + x); }); }
    A = shuffle(A, rng); B = shuffle(B, rng);
    return [A[0], B[0], A[1], B[1]].filter(function (x) { return x && x !== sym; });
  }
  // Nomes próprios: nomes fantasiosos misturando a resposta com outra alternativa
  var PART = /^(da|de|do|dos|das|von|van|del|di|du|le|la|al|el|bin|ibn)$/i;
  var TIT = /^(Dom|Dona|D\.|Rainha|Princesa|Imperador|Imperatriz|Rei|Czar|Mansa|Aiatolá|Shah|Sir|Marechal|Presidente)$/;
  var NUMS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII"];
  function partesNome(s) {
    var m = /^(.*?), (o|a) (.+)$/.exec(s); if (m) return { tipo: "ep", base: m[1], art: m[2], ep: m[3] };
    var t = s.split(" "), num = null;
    if (t.length > 1 && /^[IVX]+$/.test(t[t.length - 1])) num = t.pop();
    if (num) return { tipo: "num", base: t.join(" "), num: num };
    var i = 0; while (i < t.length - 1 && TIT.test(t[i])) i++;
    if (t.length - i < 2) return { tipo: "um", base: t.join(" ") };
    var j = t.length - 1; if (j - 1 > i && PART.test(t[j - 1])) j--;
    return { tipo: "multi", ini: t.slice(0, j).join(" "), fim: t.slice(j).join(" ") };
  }
  function outroNum(n, d) { var i = NUMS.indexOf(n), j = i + d; if (i < 0) return "II"; if (j < 0 || j >= NUMS.length) j = i - d; return NUMS[j]; }
  function fantasiaNome(c, o) {
    var a = partesNome(c), b = partesNome(o), r = [];
    if (a.tipo === "multi" && b.tipo === "multi") r.push(a.ini + " " + b.fim, b.ini + " " + a.fim);
    if (a.tipo === "num" && b.tipo === "num") r.push(a.base + " " + b.num, b.base + " " + a.num);
    if (a.tipo === "ep" && b.tipo === "ep" && a.art === b.art) r.push(a.base + ", " + a.art + " " + b.ep, b.base + ", " + a.art + " " + a.ep);
    if (a.tipo === "num") r.push(a.base + " " + outroNum(a.num, 1), a.base + " " + outroNum(a.num, -1), a.base + " " + outroNum(a.num, 2));
    if (a.tipo === "um" || a.tipo === "ep") r.push(a.base + " II", a.base + " III");
    if (a.tipo === "multi" && b.tipo !== "multi") r.push(a.ini + " " + (b.base || "").split(" ").pop(), (b.base || "").split(" ").pop() + " " + a.fim);
    return r;
  }
  // Eventos: troca de números e mistura de "cabeça" com o resto do nome de outra alternativa
  var PREP = /^(de|do|da|dos|das|em|no|na|nos|nas|a|à|ao|contra|sobre|pelo|pela|e)$/;
  var CLASSES = [["Revolta", "Revolução", "Rebelião", "Insurreição", "Conjuração", "Inconfidência", "Sedição", "Levante", "Sabinada", "Balaiada", "Cabanagem", "Guerra", "Guerras", "Primavera"],
    ["Tratado", "Pacto", "Acordo", "Conferência", "Congresso", "Concílio"], ["Era", "Idade", "Período", "Época"], ["Queda", "Tomada", "Fim"], ["Criação", "Fundação"]];
  var MASC = /^(Tratado|Pacto|Acordo|Período|Movimento|Golpe|Plano|Genocídio|Massacre|Ataque|Acidente|Terremoto|Naufrágio|Concílio|Congresso|Cisma|Holocausto|Bloqueio|Incêndio|Lançamento|Assassinato|Armistício|Dia|Grande|Maio|Brasil|Quilombo|Barroco|Iluminismo|Renascimento|Apartheid|Terceiro|Impeachment|Descobrimento|Fim|AI-5|Plano|Grande)$/;
  var EVENTO = /^(Guerra|Guerras|Revolução|Revolta|Batalha|Tratado|Conferência|Congresso|Massacre|Crise|Queda|Inconfidência|Conjuração|Insurreição|Confederação|Era|Período|Golpe|Plano|Pacto|Acordo|Cerco|Tomada|Criação|Fundação|Independência|Unificação|Proclamação|Abolição)$/;
  function classeCab(w) { for (var i = 0; i < CLASSES.length; i++) if (CLASSES[i].indexOf(w) >= 0) return i; return "w:" + w; }
  var TROCA_NUM = { Cem: "Oitenta", Trinta: "Quarenta", Sete: "Nove", Seis: "Oito", Duas: "Três", Primeira: "Terceira", Segunda: "Terceira", Primeiro: "Terceiro", Segundo: "Terceiro" };
  function fantasiaEvento(q, c, o) {
    var r = [], a = c.split(" "), b = o.split(" ");
    a.forEach(function (w, i) { if (TROCA_NUM[w]) { var t = a.slice(); t[i] = TROCA_NUM[w]; r.push(t.join(" ")); } });
    if (a.length > 1 && b.length > 1 && EVENTO.test(a[0]) && EVENTO.test(b[0]) && classeCab(a[0]) !== classeCab(b[0])) {
      var ta = a.slice(1).join(" "), tb = b.slice(1).join(" ");
      var cabCorretas = q.aceitas.map(function (x) { return classeCab(x.split(" ")[0]); });
      var ok = function (head, tail, headOrig) { return PREP.test(tail.split(" ")[0]) || (MASC.test(head) === MASC.test(headOrig) && /s$/.test(head) === /s$/.test(headOrig)); };
      if (ok(a[0], tb, b[0])) r.push(a[0] + " " + tb);
      if (ok(b[0], ta, a[0]) && cabCorretas.indexOf(classeCab(b[0])) < 0) r.push(b[0] + " " + ta);
    }
    // reserva: troca a "cabeça" por outra de sentido diferente e cria uma "Segunda ..." inexistente
    var TROCA_CAB = { Guerra: "Batalha", Guerras: "Batalhas", Batalha: "Guerra", Revolta: "Guerra", "Revolução": "Guerra", "Conjuração": "Guerra", "Inconfidência": "Guerra", Tratado: "Concílio", "Conferência": "Batalha", Queda: "Fundação", "Criação": "Queda", "Fundação": "Queda", Era: "Idade", Idade: "Era", "Período": "Ciclo", "República": "Monarquia", Ditadura: "Monarquia", Estado: "Império", "Independência": "Unificação", "Chegada": "Partida", Massacre: "Cerco", Crise: "Revolta", "Semana": "Década" };
    if (a.length > 1 && TROCA_CAB[a[0]]) r.push(TROCA_CAB[a[0]] + " " + a.slice(1).join(" "));
    if (/^(Guerra|Revolução|Revolta|Batalha|Cruzada)$/.test(a[0])) r.push("Segunda " + c);
    return r;
  }

  // Índice de todas as respostas aceitas: um palpite que é exatamente outra resposta do banco não ganha tolerância a erro de digitação.
  var INDICE = {};
  Q.forEach(function (q) { q.aceitas.forEach(function (a) { INDICE[normSemTitulo(a)] = q.id; }); });
  function confere(q, digitado) {
    if (q.exato) return norm(digitado) === norm(q.resposta);
    var d = norm(digitado), d2 = normSemTitulo(digitado);
    if (!d) return false;
    var dono = INDICE[d2];
    for (var i = 0; i < q.aceitas.length; i++) {
      var a = norm(q.aceitas[i]), a2 = normSemTitulo(q.aceitas[i]);
      if (d === a || d2 === a2 || d === a2 || d2 === a) return true;
      var tol = a2.length >= 14 ? 2 : a2.length >= 6 ? 1 : 0;
      // Números romanos e algarismos precisam bater exatamente (Luís XIV ≠ Luís XV)
      var num = /\b([ivxlc]+|\d+)$/;
      var na = a2.match(num), nd = d2.match(num);
      if ((na ? na[0] : "") !== (nd ? nd[0] : "")) continue;
      if (tol && dono === undefined && lev(d2, a2) <= tol) return true;
    }
    return false;
  }

  function rand(rng) { return rng ? rng() : Math.random(); }
  function shuffle(a, rng) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand(rng) * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // Alternativas: 1 correta + (n-1) erradas plausíveis (mesmo grupo/região, época mais próxima primeiro).
  function alternativas(q, n, rng) {
    var bloqueadas = {}; q.aceitas.forEach(function (a) { bloqueadas[norm(a)] = 1; bloqueadas[normSemTitulo(a)] = 1; });
    var escolhidas = [], vistos = {};
    function pega(txt) {
      if (escolhidas.length >= n - 1) return;
      var k = norm(txt), k2 = normSemTitulo(txt);
      if (vistos[k] || bloqueadas[k] || bloqueadas[k2]) return;
      vistos[k] = 1; escolhidas.push(txt);
    }
    // Ordena por proximidade de época (embaralhando empates/sem ano)
    function porEpoca(lista) {
      lista = shuffle(lista.slice(), rng);
      if (q.ano == null) return lista;
      return lista.map(function (o, i) { return { o: o, d: o.ano == null ? 1e6 + i : Math.abs(o.ano - q.ano) }; })
        .sort(function (a, b) { return a.d - b.d; }).map(function (x) { return x.o; });
    }
    function tenta(lista, epoca) { (epoca ? porEpoca(lista) : shuffle(lista.slice(), rng)).forEach(function (o) { pega(o.resposta); }); }
    var mesmo = Q.filter(function (o) { return o.tema === q.tema && o.id !== q.id && (o.sub || "") === (q.sub || ""); });
    if (q.erradas && q.erradas.length) shuffle(q.erradas.slice(), rng).slice(0, q.sub === "capital" ? 2 : 99).forEach(pega);
    // Moeda e língua: sempre pegadinhas com o nome do país (Dólar peruano, Guianês...)
    if ((q.sub === "moeda" || q.sub === "lingua") && GENT[q.pais]) {
      var gt = GENT[q.pais], cap1 = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); }, arm = [];
      var ini1 = {}; q.aceitas.forEach(function (a) { ini1[norm(a).split(" ")[0]] = 1; });
      if (q.sub === "moeda") shuffle(["Dólar", "Peso"], rng).concat(["Real", "Franco"]).forEach(function (m) { if (!ini1[norm(m)]) arm.push(m + " " + gt.adj); });
      else arm = shuffle([gt.lin, cap1(gt.adj)].filter(Boolean), rng);
      arm.filter(function (x) { return !bloqueadas[norm(x)] && !vistos[norm(x)]; }).slice(0, n >= 6 ? 2 : 1).forEach(pega);
    }
    if (q.sub === "ano") {
      var a0 = +q.resposta; if (q.outroAno && q.outroAno !== a0) pega(String(q.outroAno));
      shuffle([1, 2, 3, 4, 5, 6, 8, 10, -1, -2, -3, -4, -5, -6, -8, -10], rng).forEach(function (d) { if (a0 + d <= 2026) pega(String(a0 + d)); });
    } else if (q.grupo === "nome") {
      var l0 = q.sim.charAt(0).toLowerCase();
      tenta(mesmo.filter(function (o) { return o.sim.charAt(0).toLowerCase() === l0 || norm(o.resposta).charAt(0) === l0; }).sort(function (a, b) { return Math.abs(a.z - q.z) - Math.abs(b.z - q.z); }).slice(0, 10));
    } else if (q.grupo === "classe") {
      tenta(mesmo);
    } else if (q.tema === "quimica") {
      siglasParecidas(q, rng).slice(0, 2).forEach(pega);
      var ini = q.resposta[0], nome = norm(q.destaque);
      tenta(mesmo.filter(function (o) { return o.resposta[0] === ini || nome.indexOf(o.resposta.toLowerCase()) === 0; }).sort(function (a, b) { return Math.abs(a.z - q.z) - Math.abs(b.z - q.z); }).slice(0, 8));
    } else if (q.sub === "gov") {
      var sexo = mesmo.filter(function (o) { return !!o.fem === !!q.fem; });
      tenta(sexo.filter(function (o) { return o.grupo === q.grupo; }), true);
      tenta(sexo.filter(function (o) { return o.regiao === q.regiao; }), true);
      tenta(mesmo.filter(function (o) { return o.grupo === q.grupo; }), true);
    } else if (q.tema === "visuals" && q.sub !== "bandeira" && q.sub !== "obra" && q.sub !== "figura") {
      // nomes parecidos: mesma inicial, prefixo comum, palavras em comum, tamanho próximo
      var r0 = norm(q.resposta), pal = r0.split(" ");
      var pool = mesmo.map(function (o) { return o.resposta; });
      if (q.sub === "logo") pool = pool.concat(String(root.MARCAS_EXTRA || "").split(";"));
      var nota = function (t) {
        var x = norm(t), c = 0, k = 0;
        while (k < x.length && k < r0.length && x[k] === r0[k]) k++;
        x.split(" ").forEach(function (w) { if (w.length > 2 && pal.indexOf(w) >= 0) c++; });
        return (x[0] === r0[0] ? (q.sub === "logo" ? 10 : 3) : 0) + Math.min(k, 4) + c * 2 - Math.abs(x.length - r0.length) * 0.15 + rand(rng) * 1.5;
      };
      pool.map(function (t) { return { t: t, v: nota(t) }; }).sort(function (a, b) { return b.v - a.v; }).forEach(function (o) { pega(o.t); });
    } else if (q.sub === "data") {
      tenta(mesmo.filter(function (o) { return o.grupo === q.grupo && o.regiao === q.regiao; }), true);
      tenta(mesmo.filter(function (o) { return o.grupo === q.grupo; }), true);
    } else {
      tenta(mesmo.filter(function (o) { return o.grupo === q.grupo; }));
    }
    tenta(mesmo, true);
    // Nomes próprios e datas: sempre 2 nomes fantasiosos parecidos com a resposta
    if ((q.sub === "gov" || q.sub === "data" || q.sub === "figura") && escolhidas.length >= 2) {
      for (var pi = 0; pi < escolhidas.length; pi++) {
        var par = escolhidas[pi], usados = {}, fant = [];
        if (q.sub === "figura" && (partesNome(q.resposta).tipo !== "multi" || partesNome(par).tipo !== "multi")) continue;
        escolhidas.forEach(function (x) { usados[norm(x)] = 1; });
        (q.sub !== "data" ? fantasiaNome(q.resposta, par) : fantasiaEvento(q, q.resposta, par)).forEach(function (f) {
          var k = norm(f), k2 = normSemTitulo(f);
          if (fant.length < 2 && f && !usados[k] && !bloqueadas[k] && !bloqueadas[k2]) { usados[k] = 1; fant.push(f); }
        });
        if (fant.length) {
          var resto = escolhidas.filter(function (x) { return x !== par; });
          escolhidas = [par].concat(fant, resto).slice(0, n - 1);
          break;
        }
      }
    }
    var ops = shuffle(escolhidas.concat([q.resposta]), rng);
    return { opcoes: ops, correta: ops.indexOf(q.resposta) };
  }

  function filtra(temas, dif) {
    return Q.filter(function (q) { return (!temas || temas.indexOf(q.tema) >= 0) && (!dif || q.dif === dif); });
  }

  var VERSAO = "15"; // subir a cada publicação: cliente com versão diferente recarrega sozinho
  var Rapidos = isNode ? require("./modos_rapidos.js") : root.ModosRapidos;
  var OBRAS = Rapidos ? Rapidos.listaObras(Q) : [];
  function geraBandeira(usados, rng) { return Rapidos.geraBandeira(usados, rng || Math.random, shuffle); }
  function geraArte(usados, rng) { return Rapidos.geraArte(OBRAS, usados, rng || Math.random, shuffle); }
  var API = { VERSAO: VERSAO, TEMAS: TEMAS, DIFS: DIFS, perguntas: Q, confere: confere, alternativas: alternativas, filtra: filtra, norm: norm, shuffle: shuffle, PAISES: Rapidos && Rapidos.PAISES || [], OBRAS: OBRAS, geraBandeira: geraBandeira, geraArte: geraArte };
  if (isNode) module.exports = API; else root.Banco = API;
})(this);
