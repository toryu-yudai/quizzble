import json, os, io, re, time, urllib.request, urllib.parse, unicodedata, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from imagens_dados import BANDEIRAS, OBRAS, FIGURAS, LIVROS
UA = {"User-Agent": "Quizzble/1.0 educational quiz"}
PUB = os.path.join(os.path.dirname(__file__), "..", "public")
def get(url):
    for t in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r: return r.read()
        except Exception as e:
            if t == 3: raise
            time.sleep(2 + 3 * t)
def linhas(txt): return [l.split("|") for l in txt.strip().split("\n") if l.strip()]
def slug(s): return re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode().lower()).strip("-")[:40]

# Bandeiras
os.makedirs(f"{PUB}/img/flags", exist_ok=True)
band = []
for dif, iso, nome, cont in linhas(BANDEIRAS):
    p = f"{PUB}/img/flags/{iso}.png"
    if not os.path.exists(p) or os.path.getsize(p) < 100:
        open(p, "wb").write(get(f"https://flagcdn.com/w160/{iso}.png"))
    band.append(f"{dif}|{cont}|img/flags/{iso}.png|{nome}")

# Obras e figuras (só imagens livres via pilicense=free)
def thumbs(titles):
    out = {}
    for i in range(0, len(titles), 20):
        q = urllib.parse.urlencode({"action": "query", "titles": "|".join(titles[i:i+20]), "prop": "pageimages", "pithumbsize": 400, "pilicense": "free", "redirects": 1, "format": "json"})
        d = json.loads(get("https://en.wikipedia.org/w/api.php?" + q))["query"]
        mapa = {t: t for t in titles[i:i+20]}
        for k in ("normalized", "redirects"):
            for n in d.get(k, []):
                for t, v in list(mapa.items()):
                    if v == n["from"]: mapa[t] = n["to"]
        pg = {p["title"]: p for p in d["pages"].values()}
        for t, v in mapa.items():
            if v in pg and "thumbnail" in pg[v]: out[t] = pg[v]["thumbnail"]["source"]
        time.sleep(0.5)
    return out
def salva(url, pasta, nome):
    os.makedirs(f"{PUB}/img/{pasta}", exist_ok=True)
    rel = f"img/{pasta}/{nome}.webp"; p = f"{PUB}/{rel}"
    if not os.path.exists(p):
        im = Image.open(io.BytesIO(get(url))).convert("RGB"); im.thumbnail((320, 320))
        im.save(p, "WEBP", quality=70)
        time.sleep(0.3)
    return rel
res = {}
for nome, txt, pasta, ia in (("obras", OBRAS, "obras", 4), ("figuras", FIGURAS, "figuras", 3)):
    L = linhas(txt); th = thumbs([l[ia] for l in L]); r = []
    for l in L:
        u = th.get(l[ia])
        if not u: print("SEM IMAGEM:", l[ia]); continue
        try: rel = salva(u, pasta, slug(l[ia]))
        except Exception as e: print("FALHOU:", l[ia], e); continue
        r.append((l, rel))
    res[nome] = r
out = ["// Perguntas com imagem (bandeiras, obras, figuras) e livros. Gerado por tools/baixa_imagens.py",
       "// Bandeiras: dif|continente|img|país", "var BANDEIRAS_TXT = `"] + band + ["`;",
       "// Obras: dif|grupo|img|obra|artista", "var OBRAS_TXT = `"] + [f"{l[0]}|{l[1]}|{rel}|{l[2]}|{l[3]}" for l, rel in res["obras"]] + ["`;",
       "// Figuras: dif|grupo|img|nome", "var FIGURAS_TXT = `"] + [f"{l[0]}|{l[1]}|{rel}|{l[2]}" for l, rel in res["figuras"]] + ["`;",
       "// Livros: dif|grupo|livro|autor", "var LIVROS_TXT = `"] + ["|".join(l[:4]) for l in linhas(LIVROS)] + ["`;"]
open(f"{PUB}/shared/q_imagens.js", "w").write("\n".join(out) + "\n")
print("bandeiras", len(band), "obras", len(res["obras"]), "figuras", len(res["figuras"]), "livros", len(linhas(LIVROS)))
