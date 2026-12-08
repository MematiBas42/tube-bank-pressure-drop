// Verify an offline bundle opened from file://: node tools/bundle_check.js <bundle.html> [httpUrl]
// Checks JS errors, network requests (must be none besides data:), fonts, audio buffers, presenter bridge,
// and pixel-compares a few render-mode frames against the served deck.
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const path = require('path');
const [file, http = 'http://127.0.0.1:8471/index.html'] = process.argv.slice(2);
const FILE = 'file://' + path.resolve(file);
(async () => {
  const b = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}), args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 960, height: 540 } });
  const p = await ctx.newPage();
  const errs = [], reqs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('request', (r) => { if (!/^(data|blob|file):/.test(r.url())) reqs.push(r.url()); });
  await p.goto(FILE); await p.waitForTimeout(1500);
  await p.mouse.click(480, 270); await p.waitForTimeout(3000);   // gate click unlocks audio
  const st = await p.evaluate(() => ({ fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family), title: document.title }));
  // presenter window
  const [pres] = await Promise.all([ctx.waitForEvent('page', { timeout: 5000 }).catch(() => null), p.keyboard.press('p')]);
  let presTxt = 'no window';
  if (pres) { await pres.waitForTimeout(1200); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(1500); presTxt = await pres.evaluate(() => document.getElementById('pos').textContent); }
  console.log(JSON.stringify({ errors: errs, externalRequests: reqs, ...st, presenter: presTxt }));
  // pixel compare render-mode frames (file vs http)
  const shots = {};
  for (const [name, url] of [['file', FILE + '?render'], ['http', http + '?render']]) {
    const q = await ctx.newPage(); await q.goto(url); await q.evaluate(() => document.fonts.ready.then(() => Deck.start()));
    await q.addStyleTag({ content: '#grain{display:none!important}' });   // grain is a wall-clock CSS animation
    for (const T of [5, 60, 150, 240, 330, 420, 520]) { await q.evaluate((T) => Deck.seekGlobal(T), T); /* data-URI images decode async */ await q.waitForTimeout(400); shots[name + T] = await q.screenshot(); }
    await q.close();
  }
  const same = Object.keys(shots).filter((k) => k.startsWith('file')).map((k) => [k.slice(4), Buffer.compare(shots[k], shots['http' + k.slice(4)]) === 0]);
  console.log('identical frames (T, same):', JSON.stringify(same));
  await b.close();
})();
