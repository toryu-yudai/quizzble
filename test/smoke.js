const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const erros = []; p.on("pageerror", e => erros.push(e.message)); p.on("console", m => m.type() === "error" && erros.push(m.text()));
  await p.goto("http://localhost:3111/"); await p.waitForTimeout(500);
  await p.screenshot({ path: "/tmp/s1.png" });
  await p.click("#btn-comecar"); await p.fill("#nome", "Tōryū"); await p.click("#btn-solo"); await p.screenshot({ path: "/tmp/s2.png" });
  await p.click("#btn-solo-jogar"); await p.waitForTimeout(300); await p.screenshot({ path: "/tmp/s3.png" });
  console.log("erros", erros); await b.close();
})();
