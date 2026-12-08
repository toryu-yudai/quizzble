#!/usr/bin/env python3
"""Empacota o Quizzble e publica no Render. Não imprime segredos.

Variáveis de ambiente:
  RENDER_API_KEY     chave de API do Render (obrigatória)
  RENDER_SERVICE_ID  id do serviço no Render, ex.: srv-xxxxxxxx (obrigatória)
"""
import os, sys, json, base64, gzip, time, pathlib, urllib.request, urllib.error

SID = os.environ.get("RENDER_SERVICE_ID")
ROOT = pathlib.Path(__file__).resolve().parents[1]
SKIP_DIRS = {"node_modules", "test", "screens", "tools", ".git"}
BIN_EXT = {".png", ".jpg", ".jpeg", ".gif", ".ico", ".webp", ".woff", ".woff2", ".mp3", ".mp4", ".bin"}
PACKAGE = '{"name":"quizzble","private":true,"main":"server.js","dependencies":{"express":"^4.22.3","socket.io":"^4.8.4"}}'
CHUNK = 110000

def api(method, path, body=None):
    key = os.environ.get("RENDER_API_KEY")
    if not key:
        sys.exit("RENDER_API_KEY ausente")
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(
        "https://api.render.com/v1" + path,
        method=method,
        data=data,
        headers={"Authorization": "Bearer " + key, "Content-Type": "application/json", "Accept": "application/json"},
    )
    try:
        with urllib.request.urlopen(req) as resp:
            raw = resp.read()
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        err = e.read().decode("utf-8", "replace")[:500]
        print("HTTP", e.code, path, err, file=sys.stderr)
        sys.exit(1)

def collect():
    files = {"package.json": PACKAGE}
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS and not d.startswith(".")]
        for name in filenames:
            if name.startswith(".") or name == "package-lock.json":
                continue
            path = pathlib.Path(dirpath) / name
            rel = path.relative_to(ROOT).as_posix()
            if rel == "package.json":
                continue
            raw = path.read_bytes()
            if path.suffix.lower() in BIN_EXT:
                files[rel] = "b64:" + base64.b64encode(raw).decode("ascii")
            else:
                try:
                    files[rel] = raw.decode("utf-8")
                except UnicodeDecodeError:
                    files[rel] = "b64:" + base64.b64encode(raw).decode("ascii")
    return files

def bootstrap(files):
    parts = [
        'const fs=require("fs"),path=require("path"),cp=require("child_process");',
        "const F=" + json.dumps(files, ensure_ascii=False) + ";",
        'const D=process.env.LAB_DIR||"/tmp/lab";',
        "for(const k in F){const p=path.join(D,k);fs.mkdirSync(path.dirname(p),{recursive:true});const v=F[k];fs.writeFileSync(p,typeof v===\"string\"&&v.startsWith(\"b64:\")?Buffer.from(v.slice(4),\"base64\"):v)}",
        'cp.execSync("npm install --omit=dev --no-audit --no-fund",{cwd:D,stdio:"inherit"});',
        "process.chdir(D);require(path.join(D,\"server.js\"));",
    ]
    return "".join(parts).encode("utf-8")

def main():
    if not SID:
        sys.exit("RENDER_SERVICE_ID ausente")
    files = collect()
    blob = bootstrap(files)
    packed = base64.b64encode(gzip.compress(blob, 9)).decode("ascii")
    chunks = [packed[i:i + CHUNK] for i in range(0, len(packed), CHUNK)]
    print("arquivos", len(files), "bootstrap_bytes", len(blob), "b64", len(packed), "chunks", len(chunks))
    env = [{"key": "LAB_B%d" % i, "value": c} for i, c in enumerate(chunks)]
    api("PUT", "/services/%s/env-vars" % SID, env)
    d = api("POST", "/services/%s/deploys" % SID, {})
    dep = d.get("deploy", d)
    did = dep.get("id")
    print("deploy", did, "status_inicial", dep.get("status"))
    # espera ficar no ar
    deadline = time.time() + 420
    last = None
    while time.time() < deadline:
        info = api("GET", "/services/%s/deploys/%s" % (SID, did))
        dep = info.get("deploy", info)
        st = dep.get("status")
        if st != last:
            print("status", st)
            last = st
        if st in ("live", "succeeded"):
            print("live", did)
            return 0
        if st in ("failed", "canceled", "cancelled", "deactivated", "build_failed", "update_failed"):
            print("falhou", st, file=sys.stderr)
            return 1
        time.sleep(5)
    print("timeout esperando o deploy", file=sys.stderr)
    return 1

if __name__ == "__main__":
    sys.exit(main())
