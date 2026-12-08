// Per-frame render cost (software raster): node tools/framecost.js <scene> <beat> [step=0.25] [w=1280]
// For each time in the beat's play window: seekGlobal + screenshot; prints median/max ms (relative comparison only).
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const [si, bi, step = '0.25', w = '1280', css = ''] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch((process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}));
  const p = await b.newPage({ viewport: { width: +w, height: Math.round(+w * 9 / 16) } });
  await p.goto('http://127.0.0.1:8471/index.html?render');
  await p.evaluate(() => document.fonts.ready.then(() => Deck.start()));
  if (css) await p.addStyleTag({ content: css });
  const seg = await p.evaluate(([si, bi]) => Deck.plan().segs.find((s) => s.i === +si && s.b === +bi), [si, bi]);
  const ms = [];
  await p.evaluate((T) => Deck.seekGlobal(T), seg.start - 0.1);
  await p.screenshot({ type: 'jpeg' });
  for (let T = seg.start; T <= seg.start + seg.play; T += +step) {
    const t0 = Date.now();
    await p.evaluate((T) => Deck.seekGlobal(T), T);
    await p.screenshot({ type: 'jpeg', quality: 80 });
    ms.push(Date.now() - t0);
  }
  const s = [...ms].sort((a, b) => a - b);
  console.log(`${css.slice(0,60)} | scene ${si} b${bi}: n=${ms.length} median=${s[s.length >> 1]}ms p90=${s[Math.floor(s.length * 0.9)]}ms max=${s[s.length - 1]}ms`);
  await b.close();
})();
