// Live-mode frame timing for one beat: node tools/perf.js <scene> <beatBefore> [seconds=4] [w=1280]
// Goes to <scene>.<beatBefore>, presses next, records requestAnimationFrame deltas, prints p50/p95/max and long frames.
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const [si, bi, secs = '4', w = '1280'] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: Math.round(+w * 9 / 16) } });
  await p.goto(`http://127.0.0.1:8471/index.html#${si}.${bi}`);
  await p.waitForTimeout(2500);
  const r = await p.evaluate(async (secs) => {
    const d = []; let last = performance.now(), run = true;
    const loop = (t) => { d.push(t - last); last = t; if (run) requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    Deck.next();
    await new Promise((res) => setTimeout(res, secs * 1000)); run = false;
    d.shift(); const s = [...d].sort((a, b) => a - b);
    const q = (x) => s[Math.min(s.length - 1, Math.floor(x * s.length))];
    return { n: d.length, p50: q(0.5).toFixed(1), p95: q(0.95).toFixed(1), max: s[s.length - 1].toFixed(1), over50: d.filter((x) => x > 50).length };
  }, +secs);
  console.log(`scene ${si} beat ${bi}->${+bi + 1}`, JSON.stringify(r));
  await b.close();
})();
