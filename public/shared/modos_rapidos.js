// Modos rápidos (Bandeira e Artes Visuais). Usado no navegador e no servidor.
(function (root) {
  var isNode = typeof module !== "undefined" && module.exports;

  // ISO 3166-1 alpha-2 + nome em pt-BR. Bandeiras: https://flagcdn.com/w320/{codigo}.png
  var PAISES = [
    ["ad", "Andorra"], ["ae", "Emirados Árabes Unidos"], ["af", "Afeganistão"], ["ag", "Antígua e Barbuda"],
    ["al", "Albânia"], ["am", "Armênia"], ["ao", "Angola"], ["ar", "Argentina"], ["at", "Áustria"],
    ["au", "Austrália"], ["az", "Azerbaijão"], ["ba", "Bósnia e Herzegovina"], ["bb", "Barbados"],
    ["bd", "Bangladesh"], ["be", "Bélgica"], ["bf", "Burquina Faso"], ["bg", "Bulgária"], ["bh", "Bahrein"],
    ["bi", "Burundi"], ["bj", "Benim"], ["bn", "Brunei"], ["bo", "Bolívia"], ["br", "Brasil"],
    ["bs", "Bahamas"], ["bt", "Butão"], ["bw", "Botsuana"], ["by", "Belarus"], ["bz", "Belize"],
    ["ca", "Canadá"], ["cd", "República Democrática do Congo"], ["cf", "República Centro-Africana"],
    ["cg", "República do Congo"], ["ch", "Suíça"], ["ci", "Costa do Marfim"], ["cl", "Chile"],
    ["cm", "Camarões"], ["cn", "China"], ["co", "Colômbia"], ["cr", "Costa Rica"], ["cu", "Cuba"],
    ["cv", "Cabo Verde"], ["cy", "Chipre"], ["cz", "Tchéquia"], ["de", "Alemanha"], ["dj", "Djibuti"],
    ["dk", "Dinamarca"], ["dm", "Dominica"], ["do", "República Dominicana"], ["dz", "Argélia"],
    ["ec", "Equador"], ["ee", "Estônia"], ["eg", "Egito"], ["er", "Eritreia"], ["es", "Espanha"],
    ["et", "Etiópia"], ["fi", "Finlândia"], ["fj", "Fiji"], ["fm", "Micronésia"], ["fr", "França"],
    ["ga", "Gabão"], ["gb", "Reino Unido"], ["gd", "Granada"], ["ge", "Geórgia"], ["gh", "Gana"],
    ["gm", "Gâmbia"], ["gn", "Guiné"], ["gq", "Guiné Equatorial"], ["gr", "Grécia"], ["gt", "Guatemala"],
    ["gw", "Guiné-Bissau"], ["gy", "Guiana"], ["hn", "Honduras"], ["hr", "Croácia"], ["ht", "Haiti"],
    ["hu", "Hungria"], ["id", "Indonésia"], ["ie", "Irlanda"], ["il", "Israel"], ["in", "Índia"],
    ["iq", "Iraque"], ["ir", "Irã"], ["is", "Islândia"], ["it", "Itália"], ["jm", "Jamaica"],
    ["jo", "Jordânia"], ["jp", "Japão"], ["ke", "Quênia"], ["kg", "Quirguistão"], ["kh", "Camboja"],
    ["ki", "Kiribati"], ["km", "Comores"], ["kn", "São Cristóvão e Névis"], ["kp", "Coreia do Norte"],
    ["kr", "Coreia do Sul"], ["kw", "Kuwait"], ["kz", "Cazaquistão"], ["la", "Laos"], ["lb", "Líbano"],
    ["lc", "Santa Lúcia"], ["li", "Liechtenstein"], ["lk", "Sri Lanka"], ["lr", "Libéria"],
    ["ls", "Lesoto"], ["lt", "Lituânia"], ["lu", "Luxemburgo"], ["lv", "Letônia"], ["ly", "Líbia"],
    ["ma", "Marrocos"], ["mc", "Mônaco"], ["md", "Moldávia"], ["me", "Montenegro"], ["mg", "Madagascar"],
    ["mh", "Ilhas Marshall"], ["mk", "Macedônia do Norte"], ["ml", "Mali"], ["mm", "Mianmar"],
    ["mn", "Mongólia"], ["mr", "Mauritânia"], ["mt", "Malta"], ["mu", "Maurício"], ["mv", "Maldivas"],
    ["mw", "Malaui"], ["mx", "México"], ["my", "Malásia"], ["mz", "Moçambique"], ["na", "Namíbia"],
    ["ne", "Níger"], ["ng", "Nigéria"], ["ni", "Nicarágua"], ["nl", "Países Baixos"], ["no", "Noruega"],
    ["np", "Nepal"], ["nr", "Nauru"], ["nz", "Nova Zelândia"], ["om", "Omã"], ["pa", "Panamá"],
    ["pe", "Peru"], ["pg", "Papua-Nova Guiné"], ["ph", "Filipinas"], ["pk", "Paquistão"],
    ["pl", "Polônia"], ["ps", "Palestina"], ["pt", "Portugal"], ["pw", "Palau"], ["py", "Paraguai"],
    ["qa", "Catar"], ["ro", "Romênia"], ["rs", "Sérvia"], ["ru", "Rússia"], ["rw", "Ruanda"],
    ["sa", "Arábia Saudita"], ["sb", "Ilhas Salomão"], ["sc", "Seicheles"], ["sd", "Sudão"],
    ["se", "Suécia"], ["sg", "Singapura"], ["si", "Eslovênia"], ["sk", "Eslováquia"],
    ["sl", "Serra Leoa"], ["sm", "San Marino"], ["sn", "Senegal"], ["so", "Somália"],
    ["sr", "Suriname"], ["ss", "Sudão do Sul"], ["st", "São Tomé e Príncipe"], ["sv", "El Salvador"],
    ["sy", "Síria"], ["sz", "Essuatíni"], ["td", "Chade"], ["tg", "Togo"], ["th", "Tailândia"],
    ["tj", "Tajiquistão"], ["tl", "Timor-Leste"], ["tm", "Turcomenistão"], ["tn", "Tunísia"],
    ["to", "Tonga"], ["tr", "Turquia"], ["tt", "Trinidad e Tobago"], ["tv", "Tuvalu"],
    ["tw", "Taiwan"], ["tz", "Tanzânia"], ["ua", "Ucrânia"], ["ug", "Uganda"],
    ["us", "Estados Unidos"], ["uy", "Uruguai"], ["uz", "Uzbequistão"], ["va", "Vaticano"],
    ["vc", "São Vicente e Granadinas"], ["ve", "Venezuela"], ["vn", "Vietnã"], ["vu", "Vanuatu"],
    ["ws", "Samoa"], ["ye", "Iêmen"], ["za", "África do Sul"], ["zm", "Zâmbia"], ["zw", "Zimbábue"]
  ];

  // Grupo do banco → movimento em pt-BR.
  // "antigo" no banco são o Davi e a Pietà (Michelangelo) → Renascimento.
  var MOVIMENTO = {
    renasc: "Renascimento",
    antigo: "Renascimento",
    barroco: "Barroco",
    romant: "Romantismo",
    impress: "Impressionismo",
    moderno: "Modernismo"
  };

  function pick(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }

  function geraBandeira(usados, rng, shuffle) {
    var pool = PAISES.filter(function (p) { return usados.indexOf(p[0]) < 0; });
    if (pool.length < 4) pool = PAISES.slice();
    var certo = pick(pool, rng);
    var outros = shuffle(PAISES.filter(function (p) { return p[0] !== certo[0]; }), rng).slice(0, 3).map(function (p) { return p[1]; });
    var ops = shuffle(outros.concat([certo[1]]), rng);
    return {
      texto: "De qual país é esta bandeira?",
      img: "https://flagcdn.com/w320/" + certo[0] + ".png",
      bandeira: true,
      opcoes: ops,
      correta: ops.indexOf(certo[1]),
      chave: "b:" + certo[0],
      resposta: certo[1]
    };
  }

  function listaObras(perguntas) {
    return (perguntas || []).filter(function (q) { return q.tema === "visuals" && q.sub === "obra" && q.img && (q.titulo || q.obra); }).map(function (q) {
      return {
        img: q.img,
        artista: q.resposta,
        titulo: q.titulo || q.obra,
        movimento: q.movimento || MOVIMENTO[q.grupo] || q.grupo,
        grupo: q.grupo
      };
    });
  }

  function unicos(arr) {
    var vistos = {}, out = [];
    arr.forEach(function (x) {
      if (x && !vistos[x]) { vistos[x] = 1; out.push(x); }
    });
    return out;
  }

  function geraArte(obras, usados, rng, shuffle) {
    var pool = obras.filter(function (o) { return usados.indexOf("a:" + o.img) < 0; });
    if (pool.length < 1) pool = obras.slice();
    var certo = pick(pool, rng);
    var tipos = ["artista", "titulo"];
    if (certo.movimento) tipos.push("movimento");
    var tipo = pick(tipos, rng);
    var resposta, texto, campo, poolAlts;
    if (tipo === "artista") {
      texto = "Quem é o artista desta obra?";
      resposta = certo.artista;
      poolAlts = unicos(obras.map(function (o) { return o.artista; }).filter(function (a) { return a !== certo.artista; }));
    } else if (tipo === "titulo") {
      texto = "Qual é o nome desta obra?";
      resposta = certo.titulo;
      poolAlts = unicos(obras.map(function (o) { return o.titulo; }).filter(function (a) { return a !== certo.titulo; }));
    } else {
      texto = "A que movimento artístico esta obra pertence?";
      resposta = certo.movimento;
      poolAlts = unicos(obras.map(function (o) { return o.movimento; }).filter(function (a) { return a && a !== certo.movimento; }));
    }
    var outros = shuffle(poolAlts, rng).slice(0, 3);
    var ops = shuffle(outros.concat([resposta]), rng);
    return {
      texto: texto,
      img: certo.img.charAt(0) === "/" || /^https?:/.test(certo.img) ? certo.img : "/" + certo.img,
      bandeira: false,
      opcoes: ops,
      correta: ops.indexOf(resposta),
      chave: "a:" + certo.img + ":" + tipo,
      resposta: resposta,
      tipoQ: tipo
    };
  }

  var API = { PAISES: PAISES, MOVIMENTO: MOVIMENTO, geraBandeira: geraBandeira, listaObras: listaObras, geraArte: geraArte };
  if (isNode) module.exports = API; else root.ModosRapidos = API;
})(this);
