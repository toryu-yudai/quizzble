/* Service worker do app instalável. Só mexe em arquivos do próprio site estático:
   socket.io, /saude, imagens do servidor e fontes (outros endereços) passam direto, sem cache.
   Para publicar uma versão nova, troque VERSAO abaixo (o cache velho é apagado ao ativar). */
const VERSAO = "pwa-17";
const CACHE = "quizzble-" + VERSAO;

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    try {
      // guarda a casca do app: a página inicial e tudo o que ela carrega do próprio site
      const r = await fetch("/", { cache: "reload" });
      const html = await r.clone().text();
      await c.put("/", r);
      const urls = new Set(["/manifest.webmanifest"]);
      const re = /(?:src|href)="([^"#]+)"/g; let m;
      while ((m = re.exec(html))) {
        if (/^([a-z]+:|\/\/)/i.test(m[1])) continue;
        const u = new URL(m[1], self.location.origin + "/");
        urls.add(u.pathname + u.search);
      }
      await Promise.all([...urls].map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => {})));
    } catch (err) {}
    self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("quizzble-") && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

// rede primeiro (sempre o jogo mais novo); sem internet, usa o que está guardado
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/^\/(socket\.io|saude|v)(\/|$)/.test(url.pathname)) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === "basic") { const c = await caches.open(CACHE); c.put(req, res.clone()); }
      return res;
    } catch (err) {
      const c = await caches.open(CACHE);
      return (await c.match(req, { ignoreSearch: req.mode === "navigate" })) || (req.mode === "navigate" ? await c.match("/") : undefined) || Response.error();
    }
  })());
});
