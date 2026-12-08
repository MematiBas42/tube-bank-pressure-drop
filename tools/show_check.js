// Whole-show verification for a deck built on the me463/me341 engine (render mode).
// Usage: node show_check.js <port> [beatsOutDir] [width=1280]
//   1. prints total length and per-scene seconds (play + hold) from Deck.plan()
//   2. seeks the whole show forward (0.25 s) and backward (0.5 s), prints JS errors (pageerror + console.error, 404s ignored)
//   3. if beatsOutDir is given: one screenshot at the end of every beat (+0.3 s) -> s<scene>_b<beat>.png
//      (reached by stepping forward, so canvas state is exact). Review these with vision before shipping.
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const fs = require('fs');
const [port, out, w = '1280'] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch((process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}));
  const p = await b.newPage({ viewport: { width: +w, height: Math.round(+w * 9 / 16) } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) errs.push(m.text()); });
  await p.goto(`http://127.0.0.1:${port}/index.html?render`, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready.then(() => Deck.start()));
  const pl = await p.evaluate(() => { const r = Deck.plan(); const per = {}; r.segs.forEach((s) => { per[s.i] = +((per[s.i] || 0) + s.play + s.hold).toFixed(2); }); return { total: +r.total.toFixed(2), per, segs: r.segs }; });
  console.log('total', pl.total, 's  per scene', JSON.stringify(pl.per));
  for (let T = 0; T <= pl.total; T += 0.25) await p.evaluate((T) => Deck.seekGlobal(T), T);
  for (let T = pl.total; T >= 0; T -= 0.5) await p.evaluate((T) => Deck.seekGlobal(T), T);
  if (out) {
    fs.mkdirSync(out, { recursive: true });
    let T = 0;
    for (const s of pl.segs) {
      for (; T < s.start + s.play + 0.3; T += 0.5) await p.evaluate((T) => Deck.seekGlobal(T), T);
      await p.evaluate((T) => Deck.seekGlobal(T), s.start + s.play + 0.3);
      await p.screenshot({ path: `${out}/s${s.i}_b${s.b}.png` });
    }
  }
  console.log('ERRORS', errs.length, errs.slice(0, 5));
  await b.close();
})();
