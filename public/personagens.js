// Personagens dos jogadores: 4 bonequinhos originais em SVG. A roupa usa a cor do jogador.
(function () {
  var NOMES = ["Tito", "Lia", "Bip", "Momo"];
  function olhos(x1, x2, y, fechado, cor) {
    cor = cor || "#1f2937";
    return fechado
      ? '<path d="M' + (x1 - 1.6) + " " + y + "h3.2M" + (x2 - 1.6) + " " + y + 'h3.2" stroke="' + cor + '" stroke-width="1.2" stroke-linecap="round"/>'
      : '<ellipse cx="' + x1 + '" cy="' + y + '" rx="1.4" ry="1.8" fill="' + cor + '"/><ellipse cx="' + x2 + '" cy="' + y + '" rx="1.4" ry="1.8" fill="' + cor + '"/>' +
        '<circle cx="' + (x1 + 0.5) + '" cy="' + (y - 0.7) + '" r=".45" fill="#fff"/><circle cx="' + (x2 + 0.5) + '" cy="' + (y - 0.7) + '" r=".45" fill="#fff"/>';
  }
  var SOMBRA = '<ellipse cx="20" cy="46" rx="11" ry="2" fill="rgba(0,0,0,.2)"/>';
  var PELE = "#f6c9a4", BOCHECHA = '<circle cx="13.8" cy="21" r="1.6" fill="#ff8fa3" opacity=".55"/><circle cx="26.2" cy="21" r="1.6" fill="#ff8fa3" opacity=".55"/>';
  var SORRISO = '<path d="M18 22.3q2 1.6 4 0" stroke="#7c2d12" stroke-width="1" fill="none" stroke-linecap="round"/>';
  function corpo(cor) {
    return '<rect x="14.5" y="38" width="4.6" height="7" rx="2" fill="#334155"/><rect x="20.9" y="38" width="4.6" height="7" rx="2" fill="#334155"/>' +
      '<path d="M11 40q0-12 9-12t9 12z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>';
  }
  var DESENHO = [
    // 0 Tito: menino de cabelo arrepiado
    function (cor, f) {
      return SOMBRA + corpo(cor) + '<circle cx="11.5" cy="36" r="2" fill="' + PELE + '"/><circle cx="28.5" cy="36" r="2" fill="' + PELE + '"/>' +
        '<circle cx="20" cy="17" r="10" fill="' + PELE + '"/>' +
        '<path d="M9.6 16.5Q9 6 20 6.2T30.4 16.5Q28 11 24 12.4L22 9.5 19.5 12.2 16.5 9.6 15 12.8Q12 12.5 9.6 16.5z" fill="#5b3a1e"/>' +
        olhos(16.5, 23.5, 18, f) + BOCHECHA + SORRISO;
    },
    // 1 Lia: menina de cabelo comprido com laço
    function (cor, f) {
      return SOMBRA + '<path d="M9 18q-2 14 4 18h14q6-4 4-18z" fill="#3b2314"/>' +
        '<rect x="15" y="39" width="4" height="6" rx="2" fill="' + PELE + '"/><rect x="21" y="39" width="4" height="6" rx="2" fill="' + PELE + '"/>' +
        '<path d="M10.5 42 15 28h10l4.5 14z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>' +
        '<circle cx="12.3" cy="35" r="1.9" fill="' + PELE + '"/><circle cx="27.7" cy="35" r="1.9" fill="' + PELE + '"/>' +
        '<circle cx="20" cy="17" r="10" fill="' + PELE + '"/>' +
        '<path d="M10 17Q9.5 6.5 20 6.5T30 17Q27 10.5 20 11.5 14 10.5 10 17z" fill="#3b2314"/>' +
        '<path d="M24.5 7.5l4-3 .8 4.6zM24.5 7.5l5.2 1.2-2.2 3.3z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".5"/><circle cx="25.6" cy="8.3" r="1.2" fill="' + cor + '"/>' +
        olhos(16.5, 23.5, 18, f) + '<path d="M14.6 16.3l-1-.9M25.4 16.3l1-.9" stroke="#1f2937" stroke-width=".7" stroke-linecap="round"/>' + BOCHECHA + SORRISO;
    },
    // 2 Bip: robozinho
    function (cor, f) {
      return SOMBRA + '<rect x="14.5" y="38" width="4.6" height="7" rx="1.5" fill="#64748b"/><rect x="20.9" y="38" width="4.6" height="7" rx="1.5" fill="#64748b"/>' +
        '<rect x="11.5" y="28" width="17" height="12.5" rx="4" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/><circle cx="20" cy="34" r="2" fill="rgba(255,255,255,.7)"/>' +
        '<rect x="8.5" y="30" width="3" height="7" rx="1.5" fill="#94a3b8"/><rect x="28.5" y="30" width="3" height="7" rx="1.5" fill="#94a3b8"/>' +
        '<path d="M20 8V3.5" stroke="#94a3b8" stroke-width="1.4"/><circle cx="20" cy="3" r="2" fill="' + cor + '"/>' +
        '<rect x="10" y="8" width="20" height="18" rx="6" fill="#cbd5e1" stroke="rgba(0,0,0,.2)" stroke-width=".8"/>' +
        '<rect x="12.5" y="12" width="15" height="9" rx="4" fill="#1e293b"/>' +
        (f ? '<path d="M15 16.5h3M22 16.5h3" stroke="#22d3ee" stroke-width="1.4" stroke-linecap="round"/>'
           : '<circle cx="16.5" cy="16.5" r="1.9" fill="#22d3ee"/><circle cx="23.5" cy="16.5" r="1.9" fill="#22d3ee"/>') +
        '<path d="M18 23.5h4" stroke="#64748b" stroke-width="1" stroke-linecap="round"/>';
    },
    // 3 Momo: raposinha de moletom
    function (cor, f) {
      return SOMBRA + '<path d="M27 40q9-2 7-11-3 4-8 6z" fill="#f28c38"/><path d="M33.4 30.5q-1 3-3.6 4.2l1.2 1.8q3-1.4 2.4-6z" fill="#fff"/>' +
        '<rect x="14.5" y="38" width="4.6" height="7" rx="2" fill="#7c2d12"/><rect x="20.9" y="38" width="4.6" height="7" rx="2" fill="#7c2d12"/>' +
        '<path d="M11 40q0-12 9-12t9 12z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>' +
        '<circle cx="11.5" cy="36" r="2" fill="#f28c38"/><circle cx="28.5" cy="36" r="2" fill="#f28c38"/>' +
        '<path d="M11 13 10 2.5l8 6.5zM29 13l1-10.5-8 6.5z" fill="#f28c38"/><path d="M12 10.5l-.4-5.6 4.2 3.6zM28 10.5l.4-5.6-4.2 3.6z" fill="#7c2d12" opacity=".5"/>' +
        '<ellipse cx="20" cy="17.5" rx="10.5" ry="9.5" fill="#f28c38"/>' +
        '<path d="M12 20q4-1 8 6 4-7 8-6-1.5 6.5-8 6.5T12 20z" fill="#fff"/><ellipse cx="20" cy="21.3" rx="1.5" ry="1.1" fill="#1f2937"/>' +
        olhos(16, 24, 17.5, f);
    }
  ];
  function svg(id, cor, fechado) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 48">' + DESENHO[id] (cor, fechado) + "</svg>"; }
  // Para o DOM: piscar e respirar via CSS (duas camadas: olhos abertos/fechados)
  function html(id, cor) {
    id = DESENHO[id] ? id : 0;
    return '<span class="perso perso-' + id + '"><span class="perso-a">' + svg(id, cor, false) + '</span><span class="perso-f">' + svg(id, cor, true) + "</span></span>";
  }
  // Para o canvas: imagens em cache (aberto/fechado)
  var cache = {};
  function imagem(id, cor, fechado) {
    id = DESENHO[id] ? id : 0;
    var k = id + cor + fechado; if (cache[k]) return cache[k];
    var im = new Image(); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(id, cor, fechado)); cache[k] = im; return im;
  }
  window.Personagens = { NOMES: NOMES, html: html, imagem: imagem };
})();
