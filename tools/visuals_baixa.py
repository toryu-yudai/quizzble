import json, os, io, re, time, sys, urllib.request, urllib.parse, unicodedata, concurrent.futures as cf
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from imagens_dados import BANDEIRAS, OBRAS, FIGURAS
from visuals_dados import LOGOS, MARCAS_EXTRA, JOGOS, WIKIS, WIKI
UA = {"User-Agent": "Quizzble/1.0 educational quiz"}
D = os.path.dirname(os.path.abspath(__file__)); CACHE = D + "/cache"; os.makedirs(CACHE, exist_ok=True)
PUB = D + "/../public"
def get(url, raw=False):
    for t in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r: return r.read()
        except Exception as e:
            if t == 3: raise
            time.sleep(2 + 3 * t)
def L(txt): return [l.split("|") for l in txt.strip().split("\n") if l.strip()]
def slug(s): return re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode().lower()).strip("-")[:40]
def pageimages(api, titles, size, free=False):
    out = {}
    for i in range(0, len(titles), 20):
        prm = {"action": "query", "titles": "|".join(titles[i:i+20]), "prop": "pageimages", "pithumbsize": size, "redirects": 1, "format": "json"}
        if free: prm["pilicense"] = "free"
        d = json.loads(get(api + "/api.php?" + urllib.parse.urlencode(prm)))["query"]
        m = {t: t for t in titles[i:i+20]}
        for k in ("normalized", "redirects"):
            for n in d.get(k, []):
                for t, v in list(m.items()):
                    if v == n["from"]: m[t] = n["to"]
        pg = {p["title"]: p for p in d["pages"].values()}
        for t, v in m.items():
            if v in pg and "thumbnail" in pg[v]: out[t] = pg[v]["thumbnail"]["source"]
        time.sleep(0.3)
    return out
def commons(q):
    d = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"action": "query", "generator": "search", "gsrsearch": q, "gsrnamespace": 6, "gsrlimit": 1, "prop": "imageinfo", "iiprop": "url", "iiurlwidth": 200, "format": "json"})))
    for p in d.get("query", {}).get("pages", {}).values():
        if p.get("imageinfo"): return p["imageinfo"][0]["thumburl"], p["title"]
    return None, None
itens = []  # (sub, grupo, dif, resposta, extra, url)
for dif, iso, nome, cont in L(BANDEIRAS): itens.append(("bandeira", cont, dif, nome, "", f"https://flagcdn.com/w160/{iso}.png"))
o = L(OBRAS); th = pageimages("https://en.wikipedia.org/w", [x[4] for x in o], 250, True)
for x in o:
    if x[4] in th: itens.append(("obra", x[1], x[0], x[3], x[2], th[x[4]]))
f = L(FIGURAS); th = pageimages("https://en.wikipedia.org/w", [x[3] for x in f], 250, True)
for x in f:
    if x[3] in th: itens.append(("figura", x[1], x[0], x[2], "", th[x[3]]))
w = L(WIKI); th = pageimages("https://en.wikipedia.org/w", [x[3] for x in w], 250, True)
for x in w:
    if x[3] in th: itens.append((x[0], x[0], x[1], x[2], "", th[x[3]]))
    else: print("SEM IMAGEM wiki:", x[3])
for g, api in WIKIS.items():
    j = [x for x in L(JOGOS) if x[0] == g]; th = pageimages(api, [x[3] for x in j], 200)
    for x in j:
        if x[3] in th: itens.append((g, g, x[1], x[2], "", th[x[3]]))
        else: print("SEM IMAGEM", g, x[3])
for x in L(LOGOS):
    u, t = commons(x[2])
    if u: itens.append(("logo", "logo", x[0], x[1], t, u))
    else: print("SEM LOGO:", x[2])
    time.sleep(0.2)
# baixa para conferir (cache local, não vai pro site)
def baixa(it):
    sub, grupo, dif, resp, extra, url = it
    ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower()
    if ext not in (".png", ".jpg", ".jpeg", ".webp", ".gif"):
        ext = ".png" if "/latest" in url or "flagcdn" in url else ".jpg"
    if "scale-to-width-down" in url or "/revision/" in url:
        m = re.search(r"\.(png|jpg|jpeg|webp|gif)/revision", url); ext = "." + m.group(1) if m else ".png"
    nome = f"v/{sub}-{slug(extra if sub=='obra' else resp)}{ext.replace('.jpeg', '.jpg')}"
    p = CACHE + "/" + nome.replace("/", "_")
    try:
        if not os.path.exists(p): open(p, "wb").write(get(url))
        Image.open(p).verify()
        return (it, nome, None)
    except Exception as e:
        return (it, nome, str(e))
with cf.ThreadPoolExecutor(6) as ex: res = list(ex.map(baixa, itens))
ok = [(it, n) for it, n, e in res if not e]
for it, n, e in res:
    if e: print("FALHOU", it[3], e)
json.dump([[it[0], it[1], it[2], it[3], it[4], it[5], n] for it, n in ok], open(D + "/visuals_ok.json", "w"), ensure_ascii=False, indent=0)
from collections import Counter
print(Counter(it[0] for it, n in ok))
