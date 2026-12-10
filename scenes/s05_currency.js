/* S5 — Adım 2 · ρV²max/2 ve Re. "Para birimi": dinamik basınç 714 Pa = 1 m³ akan suyun 714 J hareket enerjisi
   (Pa = N/m² = J/m³); her sıra bu matrahtan f·χ oranında pay keser. Sonra Re = ρV_max·D/μ terim terim; atalet–viskozite
   halat çekmesi; log ölçekli kadranda ibre 18 230'a düşer ve kadran açılıp grafiğin Re eksenine dönüşür (S6'ya köprü).
   Canvas/SVG geometri = saf (tl proxy, ambient A) fonksiyonu. */
(() => {
  const N = window.NUM, R = N.res, G = N.given;
  const tr = Kit.tr, clamp = Kit.clamp, lerp = Kit.lerp;
  const sRho = tr(G.rho, 1), sVm = tr(R.Vmax, 1), sQ = tr(R.q_dyn), sD = tr(G.D, 2);
  const sMu = tr(G.mu * 1e3, 3), sMuFull = tr(G.mu, 6);
  const RE10 = Math.round(R.Re / 10) * 10, sRe = tr(RE10);
  const numer = G.rho * R.Vmax * G.D, sNum = tr(numer, 1);
  const U_RE = (Math.log10(R.Re) - 1) / 5;            // dial position on 10¹…10⁶
  const backOut = (t, s = 1.7) => { t = clamp(t); const u = t - 1; return 1 + (s + 1) * u * u * u + s * u * u; };
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

  Deck.scene({
    id: 'currency', title: 'Adım 2 · ρV²/2 ve Re', speaker: '', music: 'act2', hud: 'light', step: 2,
    holds: [7, 8, 8, 9, 9],
    chain: [0, 3],
    notes: [
      `Adım 2'nin ilk yarısı: dinamik basınç ρV²max/2. Su özellikleri ortalama sıcaklıkta alınır: giriş ${G.Ti} °C, çıkış ${G.Te} °C → (${G.Ti} + ${G.Te})/2 = ${G.Tm} °C; bu sıcaklıkta ρ = ${sRho} kg/m³. Adım 1'deki V_max = ${sVm} m/s ile ρV²max/2 = ${sRho}·${sVm}²/2 ≈ ${sQ} Pa. Bu sayı ΔP hesabının "para birimi": sonunda ΔP'yi bu birimin kaç katı olduğu şeklinde bulacağız.`,
      `${sQ} Pa'nın fiziksel anlamı: Pa = N/m²; pay ve paydayı metreyle çarparsak N·m/m³ = J/m³ olur. Yani basınç aynı zamanda birim hacim başına enerjidir. 1 m³ su V_max hızıyla akarken ½ρV² = ${sQ} J hareket (kinetik) enerjisi taşır; dinamik basınç bu enerjinin yoğunluğudur.`,
      `Vergi matrahı benzetmesi: her sıra çubuk, bu ${sQ} Pa'lık matrahın küçük bir yüzdesini basınç kaybı olarak keser. Hız her sırada aynı olduğu için matrah da her sırada aynıdır; çubuklar matrahı küçültmez, basıncı düşürür. Kesilen oran f·χ: f'yi kitabın grafiğinden (adım 3), χ'yi dikdörtgen dizilim düzeltmesinden (adım 4) bulacağız. ${R.NL} sıranın payları toplanınca ΔP çıkar (adım 5).`,
      `Adım 2'nin ikinci yarısı: Reynolds sayısı Re = ρ·V_max·D/μ. Pay (ρV_max·D ≈ ${sNum} kg/m·s) suyu ileri taşıyan ataleti, payda (μ) onu frenleyen viskoziteyi temsil eder; birimleri aynı olduğu için Re birimsizdir. ${G.Tm} °C su için μ = ${sMu}×10⁻³ kg/m·s: Re = ${sRho}·${sVm}·${sD}/${sMu}×10⁻³ ≈ ${sRe}. Halatı atalet kazanır.`,
      `Logaritmik ölçekte (10¹…10⁶) ibre ${sRe}'da durur: türbülanslı demet akışı bölgesi. Re'nin asıl işi bir sonraki adımda: kitabın f grafiğinde (Şekil 7-27a) yatay eksen Re'dir. Kadranı açıp düz bir eksene çevirince ibre, f'yi okuyacağımız dikey çizgiye dönüşür.`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true, defaults: { lazy: false } });   // proxies are read synchronously by render()
      root.classList.add('s-currency');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-currency .bg { left: 0; top: 0; width: 1920px; height: 1080px; will-change: transform;
          background: radial-gradient(ellipse 1200px 800px at 40% 50%, #12233A 0%, #0C1420 62%, #080E17 100%); }
        .s-currency .bg::before { content: ''; position: absolute; left: 0; top: -70px; width: 100%; height: 70px;
          background: linear-gradient(0deg, rgba(127,208,255,.9), rgba(46,143,216,0)); }
        .s-currency .fr { left: 0; top: 0; width: 1920px; height: 1080px; will-change: transform; }
        .s-currency .fr > * { position: absolute; }
        .s-currency .kick { left: 124px; top: 70px; color: var(--power-hi); }
        .s-currency .cap { left: 124px; top: 196px; width: 1100px; font-size: 28px; }
        .s-currency sub { font-size: .6em; vertical-align: -.28em; }
        .s-currency sup { font-size: .6em; vertical-align: .55em; line-height: 0; }
        .s-currency .vm { color: #FFFFFF; text-shadow: 0 0 16px rgba(127,208,255,.8); }
        /* b0 equation grid */
        .s-currency .eqA { left: 120px; top: 400px; display: flex; gap: 34px; align-items: flex-start; }
        .s-currency .col { position: relative; display: flex; flex-direction: column; align-items: center; }
        .s-currency .col .sy { font: 500 96px/1 var(--display); color: #F4F7FB; white-space: nowrap; }
        .s-currency .col .sy.op { color: rgba(220,230,240,.5); }
        .s-currency .col .tg { margin-top: 14px; height: 18px; font: 600 15px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; color: rgba(200,215,230,.6); white-space: nowrap; }
        .s-currency .col .nm { margin-top: 44px; font: 600 62px/1 var(--mono); letter-spacing: -.02em; color: #EAF2FB; white-space: nowrap; }
        .s-currency .col .nm.op { color: rgba(220,230,240,.45); }
        .s-currency .col .un { margin-top: 12px; height: 18px; font: 500 18px/1 var(--mono); color: rgba(200,215,230,.6); white-space: nowrap; }
        .s-currency .rho { color: var(--water-hi) !important; }
        .s-currency .eqs { left: 960px; top: 470px; font: 500 120px/1 var(--display); color: rgba(220,230,240,.55); }
        .s-currency .bigA { left: 1060px; top: 392px; transform-origin: 0 0; will-change: transform; white-space: nowrap;
          font: 700 220px/1 var(--display); letter-spacing: -.04em; color: var(--press-hi); text-shadow: 0 0 50px rgba(143,107,242,.5); }
        .s-currency .bigA small { font: 600 84px/1 var(--text); letter-spacing: 0; margin-left: 18px; color: var(--press-hi); }
        /* b1 unit chain */
        .s-currency .ch { left: 1000px; font: 600 66px/1 var(--display); color: #EAF2FB; white-space: nowrap; }
        .s-currency .ch .eq { color: rgba(220,230,240,.45); margin-right: 18px; }
        .s-currency .ch .ct { font: 600 17px/1 var(--mono); letter-spacing: .1em; color: rgba(200,215,230,.6); margin-left: 22px; vertical-align: middle; }
        .s-currency .ch.gold { color: var(--power-hi); text-shadow: 0 0 30px rgba(242,179,61,.45); }
        .s-currency .cube { left: 110px; top: 262px; width: 700px; height: 620px; transform-origin: 0 0; will-change: transform; }
        .s-currency .cube > * { position: absolute; }
        .s-currency .cube canvas { left: 0; top: 0; width: 700px; height: 620px; }
        .s-currency .m1 { font: 600 24px/1 var(--mono); color: #EAF2FB; white-space: nowrap; }
        .s-currency .eJ { font: 700 118px/1 var(--display); letter-spacing: -.03em; color: var(--power-hi); white-space: nowrap;
          text-shadow: 0 0 30px rgba(242,179,61,.7), 0 4px 18px rgba(0,0,0,.6); transform: translate(-50%, -50%); }
        .s-currency .eJ small { font: 700 64px/1 var(--display); margin-left: 10px; }
        .s-currency .matrah { left: 120px; top: 664px; font: 600 24px/1 var(--mono); color: var(--power-hi); white-space: nowrap; }
        /* b2 tax */
        .s-currency .bar { width: 60px; height: 330px; top: 520px; border-radius: 6px 6px 2px 2px; transform-origin: 50% 100%;
          background: linear-gradient(180deg, #FFD98A, #F2B33D 40%, #B57A14); box-shadow: 0 0 22px rgba(242,179,61,.25); }
        .s-currency .barl { top: 484px; font: 600 22px/1 var(--mono); color: var(--power-hi); white-space: nowrap; transform: translateX(-50%); }
        .s-currency .slc { width: 60px; height: 36px; border-radius: 5px; background: linear-gradient(180deg, #C3AEFF, #8F6BF2);
          box-shadow: 0 0 16px rgba(143,107,242,.6); will-change: transform; }
        .s-currency .col5 { left: 1680px; top: 660px; width: 80px; height: 190px; border: 2px dashed rgba(195,174,255,.55); border-top: none; border-radius: 0 0 8px 8px; }
        .s-currency .col5l { left: 1720px; top: 604px; font: 700 34px/1 var(--display); color: var(--press-hi); white-space: nowrap; transform: translateX(-50%); text-align: center; }
        .s-currency .col5l small { display: block; margin-top: 6px; font: 500 17px/1 var(--mono); color: rgba(195,174,255,.85); }
        .s-currency .payl { left: 560px; top: 517px; font: 600 22px/1 var(--mono); color: #0C1420; background: var(--press-hi); padding: 8px 12px; border-radius: 8px; white-space: nowrap; }
        .s-currency .fchip { left: 120px; top: 734px; font: 500 46px/1 var(--display); color: #F4F7FB; white-space: nowrap; padding: 20px 28px 18px; border-radius: 16px;
          background: rgba(20,33,50,.92); box-shadow: inset 0 0 0 1px rgba(195,174,255,.3); }
        .s-currency .fchip .q { position: relative; display: inline-block; padding: 0 10px; margin: 0 2px; border-radius: 8px; border: 2px dashed rgba(195,174,255,.8); color: var(--press-hi); }
        .s-currency .fchip .q i { position: absolute; left: 50%; top: -14px; transform: translateX(-50%); font: 700 13px/1 var(--mono); font-style: normal; letter-spacing: .1em;
          color: #0C1420; background: var(--press-hi); padding: 4px 6px; border-radius: 4px; white-space: nowrap; }
        .s-currency .stream { left: 0; top: 872px; width: 1920px; height: 134px; }
        /* frame B */
        .s-currency .reL { left: 120px; top: 312px; font: 500 70px/1 var(--display); color: #F4F7FB; white-space: nowrap; }
        .s-currency .frac { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; }
        .s-currency .frac .fn, .s-currency .frac .fd { display: flex; gap: 12px; align-items: baseline; white-space: nowrap; }
        .s-currency .frac .fb { width: 100%; height: 4px; background: rgba(234,242,251,.85); border-radius: 2px; margin: 10px 0; transform-origin: 0 50%; }
        .s-currency .fS { left: 300px; top: 270px; font: 500 64px/1 var(--display); }
        .s-currency .fN { left: 120px; top: 478px; font: 600 44px/1 var(--mono); color: #EAF2FB; }
        .s-currency .fN .t, .s-currency .fS .t { position: relative; display: inline-block; }
        .s-currency .fN .u { position: absolute; left: 50%; bottom: 100%; margin-bottom: 8px; transform: translateX(-50%); font: 500 15px/1 var(--mono); color: rgba(200,215,230,.6); white-space: nowrap; }
        .s-currency .fN .fd .u { bottom: auto; top: 100%; margin: 8px 0 0; }
        .s-currency .in { color: var(--water-hi); } .s-currency .vi { color: var(--free-hi); }
        .s-currency .opx { color: rgba(220,230,240,.45); }
        .s-currency .eqN { left: 120px; top: 520px; font: 500 60px/1 var(--display); color: rgba(220,230,240,.5); }
        .s-currency .bigRe { left: 116px; top: 640px; font: 700 150px/1 var(--display); letter-spacing: -.035em; color: #F4FBFF; white-space: nowrap;
          text-shadow: 0 0 40px rgba(127,208,255,.5); }
        .s-currency .bigRe .ap { color: rgba(220,230,240,.5); font-weight: 500; margin-right: 18px; }
        .s-currency .team { width: 96px; height: 96px; border-radius: 50%; transform: translate(-50%, -50%); will-change: transform; }
        .s-currency .team.in { background: radial-gradient(circle at 38% 35%, #BFE8FF, #2E8FD8 55%, #12456E); box-shadow: 0 0 30px rgba(46,143,216,.6); }
        .s-currency .team.vi { background: radial-gradient(circle at 38% 35%, #B8F0EA, #46C2B8 55%, #1F6A64); box-shadow: 0 0 24px rgba(70,194,184,.45); }
        .s-currency .tl1 { font: 700 26px/1 var(--text); white-space: nowrap; transform: translateX(-50%); }
        .s-currency .tl2 { font: 500 18px/1 var(--mono); color: rgba(200,215,230,.75); white-space: nowrap; transform: translateX(-50%); }
        .s-currency .dialw { left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 1470px 800px; will-change: transform; }
        .s-currency .ndl { font: 700 40px/1 var(--display); color: var(--power-hi); white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,.8); transform: translate(-50%, -100%); }
        .s-currency .ndl small { font: 600 20px/1 var(--mono); color: rgba(255,217,138,.8); margin-right: 8px; }
        .s-currency .fq { left: 1620px; top: 560px; font: 600 22px/1 var(--mono); color: #0C1420; background: var(--power); padding: 8px 12px; border-radius: 8px; white-space: nowrap; }
      `;

      // ---------- background: water level rises from the bottom over the previous scene
      const bg = k.el('div', 'bg', root);
      const frA = k.el('div', 'fr', root), frB = k.el('div', 'fr', root);

      // =================== FRAME A ===================
      const kickA = k.el('div', 'kicker kick', frA, 'Adım 2 · Dinamik basınç');
      const hA0 = Kit.headline(k, frA, 'Kaybın para birimi: *dinamik basınç*', { x: 120, y: 104, size: 62, width: 1200, cls: 'light' });
      const hA1 = Kit.headline(k, frA, `1 m³ akan su {power}${sQ} J{/} enerji taşır`, { x: 120, y: 104, size: 62, width: 1200, cls: 'light' });
      const hA2 = Kit.headline(k, frA, 'Her sıra bu matrahtan küçük bir pay keser', { x: 120, y: 104, size: 62, width: 1200, cls: 'light' });
      const cap0 = k.el('div', 'cap light', frA, `Su, ortalama sıcaklıkta: (${G.Ti} + ${G.Te})/2 = ${G.Tm} °C → ρ = ${sRho} kg/m³. V<sub>max</sub> adım 1'den.`);
      const cap1 = k.el('div', 'cap light', frA, `Basınç, birim hacimdeki enerjidir. Bu enerji suyun hareketinden gelir.`);
      const cap2 = k.el('div', 'cap light', frA, `Oranı f·χ belirler: f grafikten (adım 3), χ düzeltme çarpanından (adım 4) gelecek.`);

      const col = (sy, tg, nm, un, cls = '') => `<div class="col"><div class="sy ${cls}">${sy}</div><div class="tg">${tg}</div><div class="nm ${cls}">${nm}</div><div class="un">${un}</div></div>`;
      const eqA = k.el('div', 'eqA', frA, [
        col('<span class="rho">ρ</span>', 'yoğunluk', `<span class="rho">${sRho}</span>`, 'kg/m³'),
        col('·', '', '·', '', 'op'),
        col('<span class="vm">V<sup>2</sup><sub style="margin-left:-.35em">max</sub></span>', 'adım 1', `${sVm}<sup>2</sup>`, 'm²/s²'),
        col('/', '', '/', '', 'op'),
        col('2', '', '2', ''),
      ].join(''));
      const cols = [...eqA.children];
      const syms = cols.map((c) => [c.querySelector('.sy'), c.querySelector('.tg')]);
      const nums = cols.map((c) => [c.querySelector('.nm'), c.querySelector('.un')]);
      const eqs = k.el('div', 'eqs', frA, '=');
      const bigA = k.el('div', 'bigA', frA, `<span class="bn">0</span><small>Pa</small>`);
      const bnA = bigA.querySelector('.bn');

      // unit chain (b1): bigA docks as the first line
      const chain = [
        k.el('div', 'ch', frA, `<span class="eq">=</span>${sQ} N/m²<span class="ct">Pa = N/m²</span>`),
        k.el('div', 'ch', frA, `<span class="eq">=</span>${sQ} N·m/m³<span class="ct">× m/m</span>`),
        k.el('div', 'ch gold', frA, `<span class="eq">=</span>${sQ} J/m³<span class="ct">N·m = J</span>`),
      ];
      chain.forEach((c, i) => (c.style.top = (420 + i * 104) + 'px'));

      // cube (canvas) + labels
      const cube = k.el('div', 'cube', frA);
      const ccv = document.createElement('canvas'); ccv.width = 700; ccv.height = 620; cube.appendChild(ccv);
      const cx = ccv.getContext('2d');
      const CB = { x0: 60, y0: 580, s: 360, dx: 170, dy: -130 };
      const proj = (x, y, z) => [CB.x0 + x * CB.s + z * CB.dx, CB.y0 - y * CB.s + z * CB.dy];
      const m1s = [[0.5, 0, 0, -38, 18], [0, 0.5, 0, -96, -12], [1, 0, 0.5, 26, 0]].map(([x, y, z, ox, oy]) => {
        const e = k.el('div', 'm1', cube, '1 m'); const [px, py] = proj(x, y, z);
        Object.assign(e.style, { left: (px + ox) + 'px', top: (py + oy) + 'px' }); return e;
      });
      const eJ = k.el('div', 'eJ', cube, `${sQ}<small>J</small>`);
      { const [px, py] = proj(0.5, 0.5, 0); Object.assign(eJ.style, { left: px + 'px', top: py + 'px' }); }
      const matrah = k.el('div', 'matrah', frA, `matrah: ρV²<sub>max</sub>/2 = ${sQ} Pa`);

      const rngA = k.rng(5);
      const cparts = Array.from({ length: 150 }, () => ({ x: rngA(), y: 0.03 + rngA() * 0.94, z: 0.04 + rngA() * 0.92, sp: 0.1 + rngA() * 0.06, w: rngA() * 6.28 }));
      const SA = { cube: 0, fill: 0, gold: 0, edge: 0, rods: 0, m: 0, sa: 0 };

      function drawCube(A) {
        cx.clearRect(0, 0, 700, 620);
        if (SA.cube <= 0.001) return;
        cx.globalAlpha = SA.cube;
        const poly = (pts, fill, stroke) => { cx.beginPath(); pts.forEach(([x, y], i) => (i ? cx.lineTo(x, y) : cx.moveTo(x, y))); cx.closePath(); if (fill) { cx.fillStyle = fill; cx.fill(); } if (stroke) { cx.strokeStyle = stroke; cx.stroke(); } };
        // glass back faces
        poly([proj(0, 0, 1), proj(1, 0, 1), proj(1, 1, 1), proj(0, 1, 1)], 'rgba(127,208,255,.04)');
        const h = SA.fill;
        if (h > 0.002) {
          const wob = (x, z) => h + 0.012 * Math.sin(A * 2.2 + x * 7 + z * 4) * Math.min(1, h * 8);
          poly([proj(1, 0, 0), proj(1, 0, 1), proj(1, wob(1, 1), 1), proj(1, wob(1, 0), 0)], 'rgba(18,69,110,.75)');
          poly([proj(0, 0, 1), proj(1, 0, 1), proj(1, wob(1, 1), 1), proj(0, wob(0, 1), 1)], 'rgba(18,69,110,.35)');
          // particles inside the water
          cx.lineCap = 'round';
          const gc = mix([127, 208, 255], [255, 217, 138], SA.gold);
          for (const p of cparts) {
            if (p.y > h - 0.02) continue;
            const x = (p.x + A * p.sp) % 1, x2 = Math.max(0, x - 0.06);
            const yy = p.y + 0.008 * Math.sin(A * 1.3 + p.w);
            const [ax, ay] = proj(x, yy, p.z), [bx, by] = proj(x2, yy, p.z);
            const e = Math.min(1, x / 0.08, (1 - x) / 0.08);
            cx.globalAlpha = SA.cube * e * (0.45 + 0.55 * (1 - p.z * 0.6));
            cx.strokeStyle = `rgb(${gc[0]},${gc[1]},${gc[2]})`; cx.lineWidth = 2.6 - p.z * 1.2;
            cx.beginPath(); cx.moveTo(bx, by); cx.lineTo(ax, ay); cx.stroke();
          }
          cx.globalAlpha = SA.cube;
          poly([proj(0, 0, 0), proj(1, 0, 0), proj(1, wob(1, 0), 0), proj(0, wob(0, 0), 0)], `rgba(46,143,216,${0.32 + 0.1 * SA.gold})`);
          poly([proj(0, wob(0, 0), 0), proj(1, wob(1, 0), 0), proj(1, wob(1, 1), 1), proj(0, wob(0, 1), 1)], 'rgba(127,208,255,.42)', 'rgba(191,232,255,.9)');
          if (SA.gold > 0.001) {   // golden energy glow
            const [gx, gy] = proj(0.5, h * 0.5, 0.5), gr = cx.createRadialGradient(gx, gy, 10, gx, gy, 300);
            gr.addColorStop(0, `rgba(242,179,61,${0.35 * SA.gold * (0.85 + 0.15 * Math.sin(A * 2.4))})`); gr.addColorStop(1, 'rgba(242,179,61,0)');
            cx.globalCompositeOperation = 'lighter'; cx.fillStyle = gr; cx.fillRect(0, 0, 700, 620); cx.globalCompositeOperation = 'source-over';
          }
        }
        // glass edges
        const E = SA.edge;
        if (E > 0.001) {
          const ed = (a, b, dash) => {
            const [x1, y1] = proj(...a), [x2, y2] = proj(...b);
            cx.setLineDash(dash ? [6, 7] : []); cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x1 + (x2 - x1) * E, y1 + (y2 - y1) * E); cx.stroke();
          };
          cx.lineWidth = 2.5; cx.strokeStyle = 'rgba(234,242,251,.35)';
          [[[0, 0, 1], [1, 0, 1]], [[0, 0, 1], [0, 1, 1]], [[0, 0, 0], [0, 0, 1]]].forEach(([a, b]) => ed(a, b, true));
          cx.strokeStyle = 'rgba(234,242,251,.85)';
          [[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[1, 1, 0], [0, 1, 0]], [[0, 1, 0], [0, 0, 0]],
           [[1, 0, 0], [1, 0, 1]], [[1, 1, 0], [1, 1, 1]], [[0, 1, 0], [0, 1, 1]], [[0, 1, 1], [1, 1, 1]], [[1, 0, 1], [1, 1, 1]]].forEach(([a, b]) => ed(a, b, false));
          cx.setLineDash([]);
        }
        cx.globalAlpha = 1;
      }

      // bottom stream + 5 rods (b2)
      const stc = document.createElement('canvas'); stc.width = 1920; stc.height = 134; stc.className = 'stream'; frA.appendChild(stc);
      const sx = stc.getContext('2d');
      const RODX = [880, 1040, 1200, 1360, 1520], RODY = 66, RODR = 22, US = 170;
      const sfield = Flow.field({ U: US, cyl: RODX.map((x) => ({ x, y: RODY, r: RODR })) });
      const sseeds = []; for (let y = 5; y <= 130; y += 7) if (Math.abs(y - RODY) > 4) sseeds.push([-60, y]);
      const spaths = Flow.paths(sfield, sseeds, { x1: 1980, x0: -100, dt: 1 / 90, maxT: 20 });
      const srng = k.rng(23); spaths.forEach((p) => { p.ph = Array.from({ length: 8 }, () => srng()); });
      const rodSpr = document.createElement('canvas'); rodSpr.width = rodSpr.height = 2 * (RODR + 16);
      {
        const s = rodSpr.getContext('2d'), c = RODR + 16;
        const halo = s.createRadialGradient(c, c, RODR * 0.9, c, c, c); halo.addColorStop(0, 'rgba(228,87,46,.4)'); halo.addColorStop(1, 'rgba(228,87,46,0)');
        s.fillStyle = halo; s.fillRect(0, 0, 2 * c, 2 * c);
        const g = s.createRadialGradient(c - 7, c - 8, 2, c, c, RODR); g.addColorStop(0, '#FFC39A'); g.addColorStop(0.4, '#FF8F5E'); g.addColorStop(0.8, '#E4572E'); g.addColorStop(1, '#8A2A12');
        s.fillStyle = g; s.beginPath(); s.arc(c, c, RODR, 0, 7); s.fill();
      }
      function drawStream(A) {
        sx.clearRect(0, 0, 1920, 134);
        if (SA.sa <= 0.001) return;
        sx.lineCap = 'round'; sx.lineWidth = 2.2;
        const per = 8, tail = 0.22, m = SA.m;
        spaths.forEach((p) => {
          if (p.T <= 0) return;
          const sy = p.pts[1], s0 = p.pts[0];
          for (let j = 0; j < per; j++) {
            const tau = ((j + p.ph[j]) / per * p.T + A) % p.T, tb = Math.max(0, tau - tail);
            const [ax, ay] = Flow.at(p, tau), [bx, by] = Flow.at(p, tb);
            const x = s0 + US * tau + (ax - s0 - US * tau) * m, y = sy + (ay - sy) * m;
            const xb = s0 + US * tb + (bx - s0 - US * tb) * m, yb = sy + (by - sy) * m;
            const e = Math.min(1, tau / 0.3, (p.T - tau) / 0.3, x / 120, (1920 - x) / 120, y / 18, (134 - y) / 18);
            if (e <= 0.01) continue;
            const sp = Math.hypot(x - xb, y - yb) / Math.max(1e-3, tau - tb) / US;
            sx.globalAlpha = SA.sa * e * 0.85; sx.strokeStyle = Flow.ramp(0.6 + (sp - 0.6) * 1.3);
            sx.beginPath(); sx.moveTo(xb, yb); sx.lineTo(x, y); sx.stroke();
          }
        });
        sx.globalAlpha = 1;
        if (SA.rods > 0.001) RODX.forEach((x, i) => {
          const s = backOut((SA.rods * 1.6 - i * 0.12) / 0.6); if (s <= 0.001) return;
          const w = rodSpr.width * s * (1 + 0.04 * Math.sin(A * 1.8 + i)); sx.drawImage(rodSpr, x - w / 2, RODY - w / 2, w, w);
        });
      }

      // tax bars + slices
      const bars = RODX.map((x) => { const b = k.el('div', 'bar', frA); b.style.left = (x - 30) + 'px'; return b; });
      const barls = RODX.map((x, i) => { const l = k.el('div', 'barl', frA, i ? sQ : `${sQ} Pa`); l.style.left = x + 'px'; return l; });
      const slcs = RODX.map((x) => { const s = k.el('div', 'slc', frA); Object.assign(s.style, { left: (x - 30) + 'px', top: '520px' }); return s; });
      const col5 = k.el('div', 'col5', frA);
      const col5l = k.el('div', 'col5l', frA, `ΔP<small>${R.NL} payın toplamı</small>`);
      const payl = k.el('div', 'payl', frA, `pay = f·χ · ${sQ} Pa`);
      const fchip = k.el('div', 'fchip', frA, `sıra başına pay = <span class="q">f<i>adım 3</i></span> · <span class="q">χ<i>adım 4</i></span> · ρV²<sub>max</sub>/2`);
      const qs = [...fchip.querySelectorAll('.q')];

      // =================== FRAME B ===================
      const kickB = k.el('div', 'kicker kick', frB, 'Adım 2 · Reynolds sayısı');
      kickB.style.color = 'var(--water-hi)';
      const hB3 = Kit.headline(k, frB, 'Re: atalet ile viskozitenin *halat çekmesi*', { x: 120, y: 104, size: 62, width: 1300, cls: 'light' });
      const hB4 = Kit.headline(k, frB, `İbre ${sRe}'da: türbülanslı demet akışı`, { x: 120, y: 104, size: 62, width: 1300, cls: 'light' });
      const cap3 = k.el('div', 'cap light', frB, `Pay suyu ileri taşıyan <b class="water">ataleti</b>, payda onu frenleyen <b style="color:var(--free-hi)">viskoziteyi</b> temsil eder.`);
      const cap4 = k.el('div', 'cap light', frB, `Re, kitabın grafiğinde hangi noktayı okuyacağımızı seçer: yatay eksen Re.`);

      const reL = k.el('div', 'reL', frB, 'Re =');
      const fS = k.el('div', 'frac fS', frB, `<div class="fn"><span class="t in">ρ</span><span class="t opx">·</span><span class="t vm">V<sub>max</sub></span><span class="t opx">·</span><span class="t in">D</span></div><div class="fb"></div><div class="fd"><span class="t vi">μ</span></div>`);
      const fSn = [...fS.querySelector('.fn').children], fSd = fS.querySelector('.fd .t'), fSb = fS.querySelector('.fb');
      const eqN = k.el('div', 'eqN', frB, '=');
      const fN = k.el('div', 'frac fN', frB, `<div class="fn"><span class="t in">${sRho}<span class="u">ρ · kg/m³</span></span><span class="t opx">·</span><span class="t">${sVm}<span class="u">V<sub>max</sub> · m/s</span></span><span class="t opx">·</span><span class="t in">${sD}<span class="u">D · m</span></span></div><div class="fb"></div><div class="fd"><span class="t vi">${sMu} × 10<sup>−3</sup><span class="u">μ · kg/m·s</span></span></div>`);
      fN.style.left = '190px';
      const fNn = [...fN.querySelector('.fn').children], fNd = fN.querySelector('.fd .t'), fNb = fN.querySelector('.fb');
      const bigRe = k.el('div', 'bigRe', frB, `<span class="ap">≈</span><span class="bn">0</span>`);
      const bnRe = bigRe.querySelector('.bn');

      // tug of war
      const TY = 900, TL = 220, TR = 1480, TK = 850;
      const tugSvg = k.svg(`<svg viewBox="0 0 1920 1080"><line class="mid" x1="${TK}" y1="${TY - 34}" x2="${TK}" y2="${TY + 34}" stroke="rgba(234,242,251,.35)" stroke-width="2" stroke-dasharray="5 6"/>
        <path class="rope" fill="none" stroke="#C9B58F" stroke-width="7" stroke-linecap="round"/>
        <path class="rope2" fill="none" stroke="rgba(90,70,40,.7)" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round"/>
        <circle class="knot" r="13" fill="#F2B33D" stroke="#FFD98A" stroke-width="3"/></svg>`, frB);
      const tugW = tugSvg.parentNode; const rope = tugSvg.querySelector('.rope'), rope2 = tugSvg.querySelector('.rope2'), knot = tugSvg.querySelector('.knot'), mid = tugSvg.querySelector('.mid');
      const teamI = k.el('div', 'team in', frB); Object.assign(teamI.style, { left: TL + 'px', top: TY + 'px' });
      const teamV = k.el('div', 'team vi', frB); Object.assign(teamV.style, { left: TR + 'px', top: TY + 'px' });
      const tI1 = k.el('div', 'tl1 water', frB, 'atalet'); Object.assign(tI1.style, { left: TL + 'px', top: (TY - 92) + 'px' });
      const tI2 = k.el('div', 'tl2', frB, `ρV<sub>max</sub>D ≈ ${sNum} kg/m·s`); Object.assign(tI2.style, { left: (TL + 30) + 'px', top: (TY + 60) + 'px' });
      const tV1 = k.el('div', 'tl1', frB, 'viskozite'); Object.assign(tV1.style, { left: TR + 'px', top: (TY - 92) + 'px', color: 'var(--free-hi)' });
      const tV2 = k.el('div', 'tl2', frB, `μ = ${sMuFull} kg/m·s`); Object.assign(tV2.style, { left: (TR - 30) + 'px', top: (TY + 60) + 'px' });
      const ST = { kx: TK, tug: 0, pull: 0 };

      // log dial 10¹…10⁶ that unrolls into the chart's Re axis
      const DCX = 1470, DCY = 800, DR = 300, LX0 = 1110, LW = 700, LY = 900;
      const NSEG = 40;
      const segC = (u) => { const a = [18, 69, 110], b = [46, 143, 216], c = [127, 208, 255], d = [244, 251, 255];
        return u < 0.33 ? mix(a, b, u / 0.33) : u < 0.66 ? mix(b, c, (u - 0.33) / 0.33) : mix(c, d, (u - 0.66) / 0.34); };
      let dm = '';
      for (let i = 0; i < NSEG; i++) { const c = segC((i + 0.5) / NSEG); dm += `<path class="sg" fill="rgb(${c})"/>`; }
      for (let i = 0; i <= 5; i++) dm += `<line class="tk" stroke="#EAF2FB" stroke-width="3"/><text class="tx" fill="#EAF2FB" font-family="Inter Tight" font-weight="600" font-size="30" text-anchor="middle">10<tspan baseline-shift="super" font-size="19">${i + 1}</tspan></text>`;
      for (let i = 0; i < 5; i++) for (let j = 2; j <= 9; j++) dm += `<line class="mk" stroke="rgba(234,242,251,.55)" stroke-width="1.6"/>`;
      const dialSvg = k.svg(`<svg viewBox="0 0 1920 1080">
        <line class="yax" stroke="rgba(234,242,251,.6)" stroke-width="2.5"/>
        <text class="yl" fill="rgba(234,242,251,.8)" font-family="Inter Tight" font-style="italic" font-weight="600" font-size="34">f</text>
        <text class="xl" fill="rgba(234,242,251,.8)" font-family="Inter Tight" font-weight="600" font-size="30">Re</text>
        ${dm}
        <text class="z1" fill="rgba(127,208,255,.85)" font-family="JetBrains Mono" font-weight="600" font-size="19" text-anchor="middle" letter-spacing="2">LAMİNER</text>
        <text class="z2" fill="#F4FBFF" font-family="JetBrains Mono" font-weight="700" font-size="17" text-anchor="middle" letter-spacing="2">TÜRBÜLANSLI</text>
        <line class="ng" stroke="rgba(242,179,61,.35)" stroke-width="16" stroke-linecap="round"/>
        <line class="nd" stroke="#FFD98A" stroke-width="5.5" stroke-linecap="round"/>
        <circle class="hub" r="20" fill="#1B2A3C" stroke="#FFD98A" stroke-width="4"/>
      </svg>`, frB);
      const dialW = dialSvg.parentNode; dialW.classList.add('dialw');
      const sgs = [...dialSvg.querySelectorAll('.sg')], tks = [...dialSvg.querySelectorAll('.tk')], txs = [...dialSvg.querySelectorAll('.tx')], mks = [...dialSvg.querySelectorAll('.mk')];
      const ng = dialSvg.querySelector('.ng'), nd = dialSvg.querySelector('.nd'), hub = dialSvg.querySelector('.hub');
      const yax = dialSvg.querySelector('.yax'), yl = dialSvg.querySelector('.yl'), xl = dialSvg.querySelector('.xl'), z1 = dialSvg.querySelector('.z1'), z2 = dialSvg.querySelector('.z2');
      const ndl = k.el('div', 'ndl', frB, `<small>Re ≈</small>${sRe}`);
      const fq = k.el('div', 'fq', frB, 'f = ? → adım 3');
      const SD = { un: 0, m: 0, trem: 0, z2: 0, ax: 0 };
      const geo = (u, da, dl, m) => {
        const th = Math.PI * (1 - u), r = DR + da;
        return [lerp(DCX + r * Math.cos(th), LX0 + u * LW, m), lerp(DCY - r * Math.sin(th), LY - dl, m)];
      };
      const P = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
      let lastM = -1;
      function drawDial(A) {
        const m = SD.m;
        if (m !== lastM) {
          lastM = m;
          sgs.forEach((s, i) => { const u0 = i / NSEG, u1 = (i + 1.04) / NSEG;
            s.setAttribute('d', `M${P(geo(u0, -18, -7, m))}L${P(geo(u1, -18, -7, m))}L${P(geo(u1, 18, 7, m))}L${P(geo(u0, 18, 7, m))}Z`); });
          tks.forEach((t, i) => { const u = i / 5, a = geo(u, -30, -16, m), b = geo(u, 30, 16, m);
            t.setAttribute('x1', a[0]); t.setAttribute('y1', a[1]); t.setAttribute('x2', b[0]); t.setAttribute('y2', b[1]); });
          txs.forEach((t, i) => { const p = geo(i / 5, 60, -52, m); t.setAttribute('x', p[0]); t.setAttribute('y', p[1] + 10); });
          let n = 0;
          for (let i = 0; i < 5; i++) for (let j = 2; j <= 9; j++) { const u = (i + Math.log10(j)) / 5, a = geo(u, -18, -9, m), b = geo(u, 18, 9, m);
            const t = mks[n++]; t.setAttribute('x1', a[0]); t.setAttribute('y1', a[1]); t.setAttribute('x2', b[0]); t.setAttribute('y2', b[1]); }
          const p1 = geo(0.1, -64, 34, m), p2 = geo(0.83, -104, 34, m);
          z1.setAttribute('x', p1[0]); z1.setAttribute('y', p1[1]); z2.setAttribute('x', p2[0]); z2.setAttribute('y', p2[1]);
          yax.setAttribute('x1', LX0); yax.setAttribute('y1', LY); yax.setAttribute('x2', LX0); yax.setAttribute('y2', LY - 400 * SD.ax);
          yax.style.opacity = SD.ax; yl.style.opacity = SD.ax; xl.style.opacity = SD.ax;
          yl.setAttribute('x', LX0 - 34); yl.setAttribute('y', LY - 380); xl.setAttribute('x', LX0 + LW + 20); xl.setAttribute('y', LY + 10);
        }
        z2.style.opacity = 0.55 + 0.45 * SD.z2;
        const u = SD.un + SD.trem * 0.006 * Math.sin(A * 29) * Math.sin(A * 6.1 + 1);
        const th = Math.PI * (1 - u);
        const base = [lerp(DCX, LX0 + u * LW, m), lerp(DCY, LY, m)];
        const tip = [lerp(DCX + (DR - 44) * Math.cos(th), LX0 + u * LW, m), lerp(DCY - (DR - 44) * Math.sin(th), LY - 390, m)];
        [ng, nd].forEach((l) => { l.setAttribute('x1', base[0]); l.setAttribute('y1', base[1]); l.setAttribute('x2', tip[0]); l.setAttribute('y2', tip[1]); });
        hub.setAttribute('cx', base[0]); hub.setAttribute('cy', base[1]); hub.setAttribute('r', 20 * (1 - m) + 7 * m);
        const lp = [lerp(DCX + (DR + 96) * Math.cos(th), tip[0], m), lerp(DCY - (DR + 96) * Math.sin(th), tip[1] - 14, m)];
        ndl.style.left = lp[0] + 'px'; ndl.style.top = lp[1] + 'px';
      }
      function drawTug(A) {
        const kx = ST.kx, wob = (1 - ST.pull * 0.6) * 5 * Math.sin(A * 3.1);
        const sag = 14 * (1 - ST.pull) + 3;
        const d = `M${TL + 40},${TY} Q${(TL + kx) / 2},${TY + sag + wob} ${kx},${TY} Q${(kx + TR) / 2},${TY + sag - wob} ${TR - 40},${TY}`;
        rope.setAttribute('d', d); rope2.setAttribute('d', d);
        knot.setAttribute('cx', kx); knot.setAttribute('cy', TY);
        const jit = ST.pull * 2.2 * Math.sin(A * 17);
        teamI.style.transform = `translate(-50%, -50%) translateX(${jit}px) scale(${1 + 0.45 * ST.pull})`;
        teamV.style.transform = `translate(-50%, -50%) translateX(${-jit * 0.6}px) scale(${1 - 0.35 * ST.pull})`;
      }

      // ---------- timeline
      tl.fromTo(bg, { yPercent: 100 }, { yPercent: 0, duration: 1.0, ease: 'power3.inOut' }, 0);
      tl.call(k.sfx('splash', { gain: 0.55 }), null, 0.1);
      tl.set(frB, { x: 1920 }, 0);
      tl.set([...hA0.words, ...hA1.words, ...hA2.words, ...hB3.words, ...hB4.words], { yPercent: 115 }, 0);
      tl.set([cap0, cap1, cap2, cap3, cap4, eqs, bigA, ...chain, ...m1s, eJ, matrah, ...barls, ...slcs, col5, col5l, payl, fchip,
        reL, ...fSn, fSd, eqN, ...fNn, fNd, bigRe, tugW, teamI, teamV, tI1, tI2, tV1, tV2, dialW, ndl, fq, cube], { opacity: 0 }, 0);
      tl.set([...syms.flat(), ...nums.flat()], { opacity: 0 }, 0);
      tl.set(bars, { scaleY: 0 }, 0);
      tl.set([fSb, fNb], { scaleX: 0 }, 0);
      tl.call(k.source('Çengel & Ghajar, Bölüm 7-6'), null, 0.5);

      // b0: ρV²max/2 term by term → 714 Pa
      tl.fromTo(kickA, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.7, ease: 'expo.out' }, 0.6);
      Kit.rise(tl, hA0.words, 0.7);
      tl.to(SA, { sa: 1, duration: 1.0, ease: 'power1.out' }, 0.8);
      tl.fromTo(cap0, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 1.2);
      const pop = (els, at) => tl.fromTo(els, { opacity: 0, y: 26, scale: 0.85 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, at);
      syms.forEach((e, i) => pop(e, 1.6 + i * 0.22));
      tl.call(k.sfx('pop', { gain: 0.45 }), null, 1.6);
      nums.forEach((e, i) => pop(e, 2.8 + i * 0.18));
      tl.call(k.sfx('tick', { gain: 0.5 }), null, 2.8);
      pop(eqs, 3.8);
      tl.fromTo(bigA, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out' }, 3.9);
      Kit.count(tl, bnA, 0, R.q_dyn, 3.95, 1.1, (v) => tr(v), 'power3.out');
      tl.fromTo(bigA, { scale: 1.18 }, { scale: 1, duration: 0.6, ease: 'back.out(1.5)', immediateRender: false }, 5.0);
      tl.call(k.sfx('slam', { gain: 0.5 }), null, 5.05);
      tl.addLabel('b0', 5.8);

      // b1: 1 m³ cube carries 714 J; Pa = N/m² = J/m³
      const B0 = 5.8;
      Kit.sink(tl, hA0.words, B0 + 0.05);
      tl.to(cap0, { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' }, B0 + 0.05);
      tl.to([eqA, eqs], { opacity: 0, y: 40, duration: 0.5, ease: 'power2.in' }, B0 + 0.1);
      tl.to(bigA, { x: 1000 - 1060, y: 316 - 392, scale: 0.3, duration: 1.0, ease: 'power3.inOut' }, B0 + 0.2);
      Kit.rise(tl, hA1.words, B0 + 0.45);
      tl.set(cube, { opacity: 1 }, B0 + 0.5);
      tl.to(SA, { cube: 1, edge: 1, duration: 0.9, ease: 'power2.out' }, B0 + 0.5);
      tl.to(SA, { fill: 1, duration: 1.5, ease: 'power2.inOut' }, B0 + 1.0);
      tl.call(k.sfx('bubbles', { gain: 0.5 }), null, B0 + 1.0);
      tl.fromTo(m1s, { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.12 }, B0 + 1.4);
      chain.forEach((c, i) => tl.fromTo(c, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, B0 + 1.7 + i * 0.55));
      tl.call(k.sfx('tick', { gain: 0.45 }), null, B0 + 1.7);
      tl.call(k.sfx('tick', { gain: 0.45, rate: 1.1 }), null, B0 + 2.25);
      tl.call(k.sfx('shimmer', { gain: 0.55 }), null, B0 + 2.8);
      tl.to(SA, { gold: 1, duration: 0.9, ease: 'power2.out' }, B0 + 3.0);
      tl.fromTo(eJ, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)' }, B0 + 3.2);
      tl.call(k.sfx('pop', { gain: 0.6 }), null, B0 + 3.2);
      tl.fromTo(cap1, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B0 + 3.5);
      tl.addLabel('b1', B0 + 4.6);

      // b2: tax base — every row cuts the same fraction of the same 714 Pa
      const B1 = B0 + 4.6;
      Kit.sink(tl, hA1.words, B1 + 0.05);
      tl.to(cap1, { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' }, B1 + 0.05);
      tl.to([bigA, ...chain], { opacity: 0, x: '+=40', duration: 0.5, ease: 'power2.in', stagger: 0.05 }, B1 + 0.1);
      tl.to(cube, { scale: 0.62, duration: 1.0, ease: 'power3.inOut' }, B1 + 0.2);
      tl.to(m1s, { opacity: 0, duration: 0.3 }, B1 + 0.1);
      tl.fromTo(matrah, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, B1 + 1.1);
      Kit.rise(tl, hA2.words, B1 + 0.45);
      tl.to(SA, { rods: 1, duration: 0.9, ease: 'none' }, B1 + 0.7);
      tl.to(SA, { m: 1, duration: 1.0, ease: 'power2.inOut' }, B1 + 0.8);
      tl.call(k.sfx('thud', { gain: 0.5 }), null, B1 + 0.75);
      tl.to(bars, { scaleY: 1, duration: 0.7, ease: 'back.out(1.3)', stagger: 0.1 }, B1 + 1.3);
      tl.fromTo(barls, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 }, B1 + 1.7);
      tl.call(k.sfx('rise', { gain: 0.4 }), null, B1 + 1.3);
      tl.fromTo(col5, { opacity: 0 }, { opacity: 1, duration: 0.5 }, B1 + 2.1);
      slcs.forEach((s, i) => {
        const at = B1 + 2.4 + i * 0.28, x0 = RODX[i] - 30, tx = 1690 - x0, ty = (850 - (i + 1) * 36) - 520;
        tl.fromTo(s, { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' }, at);
        tl.to(s, { x: tx, duration: 0.75, ease: 'power1.inOut' }, at + 0.25);
        tl.to(s, { y: ty, duration: 0.75, ease: 'back.in(1.6)' }, at + 0.25);
      });
      tl.fromTo(payl, { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out' }, B1 + 2.45);
      tl.call(k.sfx('drop', { gain: 0.45 }), null, B1 + 2.7);
      tl.call(k.sfx('drop', { gain: 0.4, rate: 1.2 }), null, B1 + 3.5);
      tl.fromTo(col5l, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, B1 + 4.0);
      tl.fromTo(fchip, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' }, B1 + 3.2);
      tl.fromTo(qs, { scale: 1 }, { scale: 1.18, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out', stagger: 0.15 }, B1 + 3.9);
      tl.fromTo(cap2, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B1 + 4.2);
      tl.addLabel('b2', B1 + 5.4);

      // b3: camera pans to the Re frame; Re built term by term; tug of war
      const B2 = B1 + 5.4;
      tl.to(frA, { x: -1920, duration: 1.3, ease: 'power3.inOut' }, B2 + 0.05);
      tl.to(frB, { x: 0, duration: 1.3, ease: 'power3.inOut' }, B2 + 0.05);
      tl.call(k.sfx('whoosh', { gain: 0.7 }), null, B2 + 0.1);
      Kit.rise(tl, hB3.words, B2 + 0.9);
      tl.fromTo(cap3, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B2 + 1.4);
      pop(reL, B2 + 1.3);
      fSn.forEach((e, i) => pop(e, B2 + 1.55 + i * 0.16));
      tl.call(k.sfx('pop', { gain: 0.45 }), null, B2 + 1.55);
      tl.to(fSb, { scaleX: 1, duration: 0.45, ease: 'power2.out' }, B2 + 2.25);
      pop(fSd, B2 + 2.45);
      tl.fromTo([tugW, teamI, teamV, tI1, tV1], { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.08 }, B2 + 1.7);
      tl.to(ST, { tug: 1, duration: 0.6 }, B2 + 1.7);
      pop(eqN, B2 + 2.9);
      fNn.forEach((e, i) => pop(e, B2 + 3.0 + i * 0.15));
      tl.to(fNb, { scaleX: 1, duration: 0.4, ease: 'power2.out' }, B2 + 3.7);
      pop(fNd, B2 + 3.85);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B2 + 3.0);
      tl.fromTo([tI2, tV2], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15 }, B2 + 3.4);
      // the yank: inertia wins
      tl.to(ST, { kx: TK - 380, pull: 1, duration: 1.0, ease: 'back.out(1.8)' }, B2 + 4.3);
      tl.call(k.sfx('whistle', { gain: 0.35 }), null, B2 + 4.3);
      Kit.shake(tl, tugW, B2 + 4.4, 6, 0.4, 7);
      tl.fromTo(bigRe, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out' }, B2 + 4.4);
      Kit.count(tl, bnRe, 0, RE10, B2 + 4.45, 1.2, (v) => tr(Math.round(v / 10) * 10), 'power3.out');
      tl.call(k.sfx('slam', { gain: 0.5 }), null, B2 + 5.6);
      tl.addLabel('b3', B2 + 6.2);

      // b4: log dial — needle lands at 18 230 (turbulent), then unrolls into the chart's Re axis
      const B3 = B2 + 6.2;
      Kit.sink(tl, hB3.words, B3 + 0.05);
      tl.to(cap3, { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' }, B3 + 0.05);
      Kit.rise(tl, hB4.words, B3 + 2.1);
      tl.to([tugW, teamI, teamV, tI1, tI2, tV1, tV2], { opacity: 0, duration: 0.5, ease: 'power2.in' }, B3 + 0.1);
      tl.fromTo(dialW, { opacity: 0, scale: 0.85, rotate: -8 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.9, ease: 'expo.out' }, B3 + 0.3);
      tl.call(k.sfx('whoosh', { gain: 0.45, rate: 1.3 }), null, B3 + 0.3);
      tl.to(SD, { un: U_RE, duration: 1.8, ease: 'elastic.out(1, 0.45)' }, B3 + 1.1);
      tl.call(k.sfx('tick', { gain: 0.55 }), null, B3 + 1.15);
      tl.fromTo(ndl, { opacity: 0 }, { opacity: 1, duration: 0.4 }, B3 + 1.6);
      tl.call(k.sfx('thud', { gain: 0.55 }), null, B3 + 1.9);
      tl.to(SD, { trem: 1, z2: 1, duration: 0.6 }, B3 + 2.0);
      tl.fromTo(z2, { scale: 1 }, { scale: 1.25, duration: 0.3, yoyo: true, repeat: 1, transformOrigin: '50% 50%', ease: 'power2.out' }, B3 + 2.1);
      tl.call(k.source('Çengel & Ghajar, Şekil 7-27a'), null, B3 + 3.8);
      tl.to(SD, { trem: 0, duration: 0.4 }, B3 + 3.6);
      tl.to(SD, { m: 1, duration: 1.6, ease: 'power2.inOut' }, B3 + 3.8);
      tl.call(k.sfx('swell', { gain: 0.45 }), null, B3 + 3.8);
      tl.to(SD, { ax: 1, duration: 0.8, ease: 'power2.out' }, B3 + 5.0);
      tl.fromTo(fq, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: 'back.out(1.6)' }, B3 + 5.5);
      tl.fromTo(cap4, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B3 + 5.2);
      tl.addLabel('b4', B3 + 6.4);

      return {
        tl,
        ambient(A) {
          drawCube(A); drawStream(A);
          if (gsap.getProperty(frB, 'x') < 1900) { drawTug(A); drawDial(A); }
        },
      };
    },
  });
})();
