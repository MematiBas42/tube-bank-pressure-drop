// Engine behaviour test (live mode): sound default off + first-scene sound button, global SPEED, beat chains, trimmed beats.
// Usage: node tools/test_engine.js [url=http://127.0.0.1:8471/index.html]   (exit 1 on any failure)
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const URL = process.argv[2] || 'http://127.0.0.1:8471/index.html';
const CHROME = process.env.CHROME_PATH;
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(CHROME ? { executablePath: CHROME } : {});
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const sep = URL.includes('?') ? '&' : '?';
  await p.goto(URL);
  await p.waitForFunction(() => window.Deck && Deck.defs.length && Deck.defs[0]._nb);
  await p.waitForTimeout(300);
  const st = () => p.evaluate(() => ({ hash: location.hash, muted: Audio2.isMuted && Audio2.isMuted(),
    btn: !!document.getElementById('snd'), btnOff: document.getElementById('snd')?.classList.contains('off') }));
  let s = await st();
  ok(s.muted === true, 'sound is muted by default');
  ok(s.btn && !s.btnOff, 'sound button visible on scene 0');
  await p.click('#snd');
  s = await st();
  ok(s.muted === false, 'button click unmutes');
  ok(s.hash === '#0.0', 'button click does not advance the deck (' + s.hash + ')');
  await p.click('#snd');
  ok((await st()).muted === true, 'second click mutes again');
  const speed = await p.evaluate(() => Deck.SPEED);
  ok(Math.abs(speed - 1.2) < 1e-9, 'default SPEED 1.2 (' + speed + ')');
  const nb = await p.evaluate(() => Deck.defs.map((d) => d.id + ':' + d._nb).join(' '));
  ok(/chart:3/.test(nb) && /eta:3/.test(nb), 'duplicate beats trimmed (chart 3, eta 3): ' + nb);
  // chain: leave scene 0 → scene 1 entrance (b0) auto-continues to b1 after the dwell
  await p.evaluate(() => Deck.go(0, Deck.defs[0]._nb - 1));
  await p.waitForTimeout(200);
  await p.evaluate(() => Deck.next());
  await p.waitForTimeout(300);
  s = await st();
  ok(s.hash === '#1.0', 'next enters scene 1 (' + s.hash + ')');
  ok(s.btnOff === true, 'sound button hidden after scene 0');
  await p.waitForTimeout(9000);
  s = await st();
  ok(s.hash === '#1.1', 'chained beat auto-continues within the scene (' + s.hash + ')');
  await p.waitForTimeout(12000);
  ok((await st()).hash === '#1.1', 'chain stops at a click beat (no autoplay)');
  // a click during the dwell skips it
  await p.evaluate(() => Deck.go(2, 2));
  await p.waitForTimeout(100);
  await p.evaluate(() => Deck.back());   // b2 -> b1
  await p.waitForTimeout(3000);
  ok((await st()).hash === '#2.1', 'back does not trigger a chain');
  // speed param
  const p2 = await b.newPage({ viewport: { width: 640, height: 360 } });
  await p2.goto(URL + sep + 'speed=1');
  await p2.waitForFunction(() => window.Deck && Deck.defs[0]._nb);
  ok((await p2.evaluate(() => Deck.SPEED)) === 1, '?speed=1 overrides SPEED');
  // render plan honours speed + chains
  const p3 = await b.newPage({ viewport: { width: 640, height: 360 } });
  await p3.goto(URL + sep + 'render');
  await p3.evaluate(() => document.fonts.ready.then(() => Deck.start()));
  const plan = await p3.evaluate(() => { const pl = Deck.plan(); const s1 = pl.segs.find((x) => x.i === 1 && x.b === 0); return { total: pl.total, s1, dur: Deck.defs[1]._dur[0], dwell: Deck.DWELL }; });
  ok(Math.abs(plan.s1.play - plan.dur / 1.2) < 1e-6, 'render plan play time scaled by SPEED');
  ok(plan.dwell > 0 && plan.s1.hold === plan.dwell, 'render plan uses dwell for chained beats (' + plan.s1.hold + ')');
  ok(plan.total < 600, 'render plan total shorter than before (' + plan.total.toFixed(0) + ' s)');
  ok(!errs.length, 'no page errors ' + errs.join(' | '));
  await b.close();
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASS');
  process.exit(fails ? 1 : 0);
})();
