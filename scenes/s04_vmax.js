/* S4 — Adım 1 · V_max. Akışa dik kesit: bir kanalın 3 cm'lik su şeridi çubuklar arasındaki 2 cm'lik geçide sıkışır.
   Parçacıklar Flow.field (periyodik sıralı kolon, periyot = S_T) ile gerçekten hızlanır; altın "su dilimi" 1-B süreklilikle
   (V·S_T = V_max·(S_T − D)) geçitte tam 1,5× hızlanır, yanında sabit V ile giden hayalet dilim. Canvas = saf (tl, A) fonksiyonu. */
(() => {
  const N = window.NUM, R = N.res, G = N.given;
  const PXCM = 80;                                   // 1 cm = 80 px
  const ST = G.ST * 100, DC = G.D * 100;             // cm
  const GAPC = (G.ST - G.D) * 100;                   // cm
  const P = ST * PXCM, RR = DC * PXCM / 2;           // period 240 px, rod radius 40 px
  const RATIO = G.ST / (G.ST - G.D);                 // 1,5
  const CW = 1120, CH = 810, CX = 0, CY = 200;       // flow window (stage px)
  const COLS = [380, 700, 1020];                     // S_L = 4 cm = 320 px
  const YA = 285, YB = YA + P, YM = (YA + YB) / 2;   // band = one channel between two rod rows
  const ROWS = [YA - P, YA, YB, YB + P];
  const U = 150;                                     // px/s  (free stream on screen)
  const f1 = (v, d = 1) => Kit.tr(v, d);
  const clamp = Kit.clamp;
  const backOut = (t, s = 1.7) => { t = clamp(t); const u = t - 1; return 1 + (s + 1) * u * u * u + s * u * u; };

  const sV = f1(G.V), sST = f1(ST, 0), sGap = f1(GAPC, 0), sD = f1(DC, 0), sVm = f1(R.Vmax), sRat = f1(RATIO);

  Deck.scene({
    id: 'vmax', title: 'Adım 1 · V_max', speaker: '', music: 'act2', hud: 'light', step: 1,
    holds: [7, 10, 9],
    chain: [0],
    notes: [
      `Demete akış yönüne dik bir kesitten (üstten) bakıyoruz. Her kanalın genişliği S_T = ${sST} cm; ama kanalın iki kenarında birer çubuk var, bu yüzden çubukların hizasında suya yalnız S_T − D = ${sST} − ${sD} = ${sGap} cm'lik bir geçit kalıyor. Mavi şerit tek bir kanalın taşıdığı suyu gösteriyor: genişliği ${sST} cm'den ${sGap} cm'ye iniyor, sonra tekrar açılıyor.`,
      `Su sıkıştırılamaz; bir kanaldan birim derinlik başına geçen debi her kesitte aynıdır: V·S_T = V_max·(S_T − D). Sayılarla: ${sV}·${sST} = V_max·${sGap} → V_max = ${sV}·${sST}/${sGap} = ${sVm} m/s. Kesit ${sST}/${sGap} = ${sRat} kat daraldığı için hız da ${sRat} kat artar. Altın dilim gerçek suyu, kesikli çizgi ise hiç daralmasa sabit V ile gidecek suyu gösterir: her geçitte altın dilim incelir ve öne fırlar.`,
      `Neden V yerine V_max? Kayıplar (yüzey sürtünmesi ve çubukların arkasındaki girdaplı iz) demetin içindeki en yüksek hızla, yani geçitteki hızla ölçeklenir. Bu yüzden Çengel & Ghajar boru demetleri için hem Re sayısını hem de ΔP bağıntısındaki dinamik basıncı V_max ile tanımlar; sonraki adımda ikisini de ${sVm} m/s ile hesaplayacağız. Sıralı (in-line) dizilimde en dar kesit bu dik geçittir; şaşırtmalı dizilimde çapraz (diyagonal) geçit de kontrol edilir.`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true, defaults: { lazy: false } });   // proxies are read synchronously by render()
      root.classList.add('s-vmax');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-vmax .bg { left: 0; top: 0; width: 1920px; height: 1080px; will-change: transform;
          background: radial-gradient(ellipse 1100px 800px at 30% 56%, #11233A 0%, #0C1420 60%, #080E17 100%); }
        .s-vmax .bg::after { content: ''; position: absolute; left: 100%; top: 0; width: 260px; height: 100%;
          background: linear-gradient(90deg, rgba(127,208,255,.95), rgba(46,143,216,.55) 30%, rgba(46,143,216,0)); }
        .s-vmax .win { left: ${CX}px; top: ${CY}px; width: ${CW}px; height: ${CH}px; overflow: hidden;
          -webkit-mask-image: linear-gradient(90deg, #000 84%, transparent 100%); mask-image: linear-gradient(90deg, #000 84%, transparent 100%); }
        .s-vmax .sq { left: 0; top: 190px; display: flex; align-items: flex-start; gap: 26px; white-space: nowrap; }
        .s-vmax .sq .c { display: flex; flex-direction: column; align-items: center; }
        .s-vmax .sq .n { font: 700 132px/1 var(--display); letter-spacing: -.03em; }
        .s-vmax .sq .n small { font: 600 50px/1 var(--text); letter-spacing: 0; margin-left: 10px; }
        .s-vmax .sq .a { color: var(--water-hi); } .s-vmax .sq .b { color: #F4FBFF; text-shadow: 0 0 30px rgba(127,208,255,.6); }
        .s-vmax .sq .ar { font: 400 90px/132px var(--display); color: rgba(220,230,240,.45); }
        .s-vmax .sq .tg { margin-top: 14px; font: 600 16px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; color: rgba(200,215,230,.6); }
        .s-vmax .cam { left: 0; top: 0; width: ${CW}px; height: ${CH}px; transform-origin: ${COLS[0]}px ${YM}px; will-change: transform; }
        .s-vmax .cam > * { position: absolute; }
        .s-vmax .cam canvas { left: 0; top: 0; width: ${CW}px; height: ${CH}px; }
        .s-vmax .kick { left: 124px; top: 70px; color: var(--water-hi); }
        .s-vmax .lbl { font: 600 24px/1 var(--mono); color: #EAF2FB; white-space: nowrap; padding: 7px 12px; border-radius: 8px;
          background: rgba(8,14,23,.82); box-shadow: 0 0 0 1px rgba(127,208,255,.28); }
        .s-vmax sub { font-size: .62em; vertical-align: -.28em; }
        .s-vmax .headline sub { font-size: .55em; vertical-align: baseline; }
        .s-vmax .headline sub .wm { vertical-align: -.32em !important; }
        .s-vmax .lbl.r { transform-origin: 100% 50%; }
        .s-vmax .pill { font: 700 26px/1 var(--text); white-space: nowrap; padding: 9px 16px; border-radius: 99px; color: #0C1420; }
        .s-vmax .pill.v { background: var(--water-hi); }
        .s-vmax .pill.vm { background: #F4FBFF; box-shadow: 0 0 24px rgba(127,208,255,.75); }
        .s-vmax .dsm { font: 500 20px/1 var(--mono); color: rgba(255,200,170,.95); white-space: nowrap; }
        .s-vmax .panel { left: 1170px; top: 214px; width: 690px; height: 790px; }
        .s-vmax .panel > * { position: absolute; }
        .s-vmax .cap { font-size: 28px; width: 660px; }
        .s-vmax .eq { left: 0; font: 500 54px/1 var(--display); color: #F4F7FB; white-space: nowrap; display: flex; align-items: baseline; gap: 14px; }
        .s-vmax .eq .t { position: relative; display: inline-block; }
        .s-vmax .eq .tg { position: absolute; left: 50%; top: 100%; margin-top: 12px; transform: translateX(-50%); font: 600 15px/1 var(--mono);
          letter-spacing: .12em; text-transform: uppercase; color: rgba(200,215,230,.6); white-space: nowrap; }
        .s-vmax .eq .op { color: rgba(220,230,240,.55); }
        .s-vmax .eq .vv { color: var(--water-hi); }
        .s-vmax .eq .vm { color: #FFFFFF; text-shadow: 0 0 18px rgba(127,208,255,.85); }
        .s-vmax .eq .ww { color: #E6D9C8; }
        .s-vmax .eq.num { font: 600 48px/1 var(--mono); letter-spacing: -.02em; }
        .s-vmax .eq.num .vm { font: 500 54px/1 var(--display); }
        .s-vmax .bigw { left: 0; top: 0; width: 680px; height: 230px; transform-origin: 0 0; will-change: transform; }
        .s-vmax .bigw > * { position: absolute; }
        .s-vmax .bigl { left: 4px; top: 0; font: 600 34px/1 var(--display); color: rgba(234,244,255,.8); white-space: nowrap; }
        .s-vmax .big { left: 0; top: 50px; font-size: 176px; color: #F4FBFF; text-shadow: 0 0 40px rgba(127,208,255,.55); white-space: nowrap; }
        .s-vmax .big small { font: 600 54px/1 var(--text); letter-spacing: 0; color: var(--water-hi); margin-left: 16px; }
        .s-vmax .big .vl { font: 600 64px/1 var(--display); letter-spacing: 0; color: rgba(234,244,255,.85); margin-right: 18px; }
        .s-vmax .gold { left: 2px; font: 600 26px/1 var(--text); color: #0C1420; background: var(--power); padding: 10px 18px; border-radius: 99px; white-space: nowrap; }
        .s-vmax .chip { left: 0; font: 500 44px/1 var(--display); color: #F4F7FB; white-space: nowrap; padding: 22px 28px 20px; border-radius: 16px;
          background: rgba(20,33,50,.9); box-shadow: inset 0 0 0 1px rgba(127,208,255,.22); }
        .s-vmax .chip .vm { color: #FFFFFF; text-shadow: 0 0 16px rgba(127,208,255,.9); display: inline-block; }
        .s-vmax .chip .ct { position: absolute; right: 18px; top: -12px; font: 600 14px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase;
          color: #0C1420; background: rgba(200,215,230,.85); padding: 5px 8px; border-radius: 5px; }
        .s-vmax .foot { left: 0; font: 500 21px/1.4 var(--mono); color: rgba(200,215,230,.62); width: 660px; }
      `;

      // ---------- background (water-front wipe from the left covers the previous scene)
      const bg = k.el('div', 'bg', root);

      // ---------- flow window (cropped canvas) + camera
      const win = k.el('div', 'win', root);
      const cam = k.el('div', 'cam', win);
      const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH; cam.appendChild(cv);
      const ctx = cv.getContext('2d');

      // dimension brackets (SVG over the canvas, same coordinates)
      const B1X = 236, B2X = COLS[0];
      const dims = k.svg(`
        <svg viewBox="0 0 ${CW} ${CH}" width="${CW}" height="${CH}">
          <g fill="none" stroke="#EAF2FB" stroke-width="3" stroke-linecap="round">
            <path class="b1" d="M${B1X - 14} ${YA} H${B1X + 14} M${B1X} ${YA} V${YB} M${B1X - 14} ${YB} H${B1X + 14}"/>
            <path class="b2" d="M${B2X - 12} ${YA + RR} H${B2X + 12} M${B2X} ${YA + RR} V${YB - RR} M${B2X - 12} ${YB - RR} H${B2X + 12}" stroke="#FFFFFF"/>
            <path class="dd" d="M${B2X} ${YB - RR + 4} V${YB + RR - 4}" stroke="rgba(255,230,210,.95)" stroke-width="2.4" stroke-dasharray="5 6"/>
          </g>
        </svg>`, cam);
      dims.parentNode.style.cssText = `left:0;top:0;width:${CW}px;height:${CH}px`;
      const b1p = dims.querySelector('.b1'), b2p = dims.querySelector('.b2'), ddp = dims.querySelector('.dd');
      const lb1 = k.el('div', 'lbl r', cam, `S<sub>T</sub> = ${sST} cm`);
      Object.assign(lb1.style, { left: (B1X - 200) + 'px', top: (YM - 21) + 'px' });
      const lb2 = k.el('div', 'lbl', cam, `S<sub>T</sub> − D = ${sGap} cm`);
      Object.assign(lb2.style, { left: (B2X + 62) + 'px', top: (YA + RR - 2) + 'px', boxShadow: '0 0 0 1px rgba(255,255,255,.55)' });
      const lbD = k.el('div', 'dsm', cam, `D = ${sD} cm`);
      Object.assign(lbD.style, { left: (B2X + 50) + 'px', top: (YB + 16) + 'px' });
      const pV = k.el('div', 'pill v', cam, `V = ${sV} m/s`);
      Object.assign(pV.style, { left: (B1X - 92) + 'px', top: (YA - 70) + 'px' });
      const pVm = k.el('div', 'pill vm', cam, `V<sub>max</sub> = ${sVm} m/s`);
      Object.assign(pVm.style, { left: (B2X + 62) + 'px', top: (YB - RR - 52) + 'px' });

      // ---------- text
      const kick = k.el('div', 'kicker kick', root, 'Adım 1 · En dar kesitteki hız');
      const h1 = Kit.headline(k, root, `${sST} cm'lik şerit, ${sGap} cm'lik geçide sıkışır`, { x: 120, y: 104, size: 62, width: 1100, cls: 'light' });
      const h2 = Kit.headline(k, root, `Aynı debi, dar geçit: hız {water}${sRat} katına{/} çıkar`, { x: 120, y: 104, size: 62, width: 1100, cls: 'light' });
      const h3 = Kit.headline(k, root, 'Kaybı en hızlı nokta belirler: *V<sub>max</sub>*', { x: 120, y: 104, size: 62, width: 1100, cls: 'light' });

      const panel = k.el('div', 'panel', root);
      const cap1 = k.el('div', 'cap light', panel, `Akışa dik kesitte her kanal S<sub>T</sub> genişliğinde. Çubukların hizasında suya yalnız S<sub>T</sub> − D kalır.`);
      const cap2 = k.el('div', 'cap light', panel, `Su sıkışmaz: bir kanaldan geçen debi her kesitte aynı. Kesit daralırsa hız artmak zorunda.`);
      const cap3 = k.el('div', 'cap light', panel, `Kayıplar geçitteki en yüksek hızla ölçeklenir; kitap Re ve ΔP'yi bu yüzden V<sub>max</sub> ile tanımlar.`);
      [cap1, cap2, cap3].forEach((c) => (c.style.top = '8px'));
      const sq = k.el('div', 'sq', panel, `<div class="c"><div class="n a">${sST}<small>cm</small></div><div class="tg">şerit · S<sub>T</sub></div></div>`
        + `<div class="ar">→</div><div class="c"><div class="n b">${sGap}<small>cm</small></div><div class="tg">geçit · S<sub>T</sub> − D</div></div>`);
      const sqc = [...sq.children];

      const term = (cls, html, tag) => `<span class="t ${cls}">${html}${tag ? `<span class="tg">${tag}</span>` : ''}</span>`;
      const E1 = k.el('div', 'eq', panel, [
        term('vv', 'V', 'giriş hızı'), term('op', '·'), term('ww', 'S<sub>T</sub>', 'şerit'), term('op', '='),
        term('vm', 'V<sub>max</sub>', 'geçit hızı'), term('op', '·'), term('ww', '(S<sub>T</sub> − D)', 'geçit'),
      ].join(''));
      E1.style.top = '168px';
      const E2 = k.el('div', 'eq num', panel, [
        term('vv', sV, 'm/s'), term('op', '·'), term('ww', sST, 'cm'), term('op', '='),
        term('vm', 'V<sub>max</sub>', ''), term('op', '·'), term('ww', sGap, 'cm'),
      ].join(''));
      E2.style.top = '300px';
      const e1t = [...E1.children], e2t = [...E2.children];

      const bigw = k.el('div', 'bigw', panel); bigw.style.top = '420px';
      const bigl = k.el('div', 'bigl', bigw, `V<sub>max</sub> = ${sV} · ${sST} / ${sGap}`);
      const big = k.el('div', 'big', bigw, `<span class="bn">0,0</span><small>m/s</small>`);
      const bn = big.querySelector('.bn');
      const gold = k.el('div', 'gold', panel, `aynı debi · ${sRat}× hız`); gold.style.top = '680px';

      const chipRe = k.el('div', 'chip', panel, `Re = ρ · <span class="vm">V<sub>max</sub></span> · D / μ<span class="ct">adım 2</span>`);
      chipRe.style.top = '360px';
      const chipDp = k.el('div', 'chip', panel, `ΔP = N<sub>L</sub> · f · χ · ρ<span class="vm">V<sup style="font-size:.6em;vertical-align:.5em;line-height:0">2</sup><sub style="margin-left:-.32em">max</sub></span> / 2<span class="ct">adım 5</span>`);
      chipDp.style.top = '500px';
      const foot = k.el('div', 'foot', panel, 'Not: sıralı dizilimde en dar kesit bu dik geçit; şaşırtmalı dizilimde çapraz geçit de kontrol edilir.');
      foot.style.top = '660px';
      const chipVm = [chipRe, chipDp].map((c) => c.querySelector('.vm'));

      // ---------- flow (paths integrated ONCE)
      const field = Flow.field({ U, cyl: COLS.map((x) => ({ x, y: YA, r: RR })), period: P, images: 4 });
      const seeds = [];
      for (let y = 2; y <= CH - 2; y += 10) {
        const d = (((y - YA) % P) + P) % P;
        if (d < 9 || d > P - 9) continue;        // stagnation streamlines would stall on the rods
        seeds.push([-70, y]);
      }
      const paths = Flow.paths(field, seeds, { x1: CW + 60, x0: -120, dt: 1 / 110, maxT: 22 });
      const prng = k.rng(41); paths.forEach((p) => { p.ph = [prng(), prng(), prng(), prng(), prng()]; });

      // 1-D continuity slab: width(x) = S_T − rod intrusion; dx/dτ = U · S_T / width(x)  →  exactly 1,5× in the gap
      const bump = (x) => { let b = 0; for (const c of COLS) { const d = x - c; if (d * d < RR * RR) b = Math.max(b, Math.sqrt(RR * RR - d * d)); } return b; };
      const slab = (() => {
        const xs = [], dt = 1 / 240; let x = -30, t = 0;
        while (x < CW + 40) { xs.push(x); x += U * P / (P - 2 * bump(x)) * dt; t += dt; }
        return { xs, T: t + 1.2, dt };
      })();
      const slabX = (tau) => { const i = tau / slab.dt, i0 = Math.floor(i), a = i - i0, n = slab.xs.length - 1;
        if (i0 >= n) return slab.xs[n] + U * (tau - n * slab.dt);
        return slab.xs[i0] + (slab.xs[i0 + 1] - slab.xs[i0]) * a; };

      // rod sprite (drawn once)
      const SP = RR + 22, spr = document.createElement('canvas'); spr.width = spr.height = SP * 2;
      {
        const s = spr.getContext('2d');
        const halo = s.createRadialGradient(SP, SP, RR * 0.9, SP, SP, SP);
        halo.addColorStop(0, 'rgba(228,87,46,.38)'); halo.addColorStop(1, 'rgba(228,87,46,0)');
        s.fillStyle = halo; s.fillRect(0, 0, SP * 2, SP * 2);
        const g = s.createRadialGradient(SP - RR * 0.35, SP - RR * 0.4, RR * 0.1, SP, SP, RR);
        g.addColorStop(0, '#FFC39A'); g.addColorStop(0.35, '#FF8F5E'); g.addColorStop(0.75, '#E4572E'); g.addColorStop(1, '#8A2A12');
        s.fillStyle = g; s.beginPath(); s.arc(SP, SP, RR, 0, Math.PI * 2); s.fill();
        s.strokeStyle = 'rgba(255,210,180,.55)'; s.lineWidth = 1.5; s.stroke();
      }
      const glowSpr = document.createElement('canvas'); glowSpr.width = glowSpr.height = 200;
      {
        const s = glowSpr.getContext('2d'), g = s.createRadialGradient(100, 100, 0, 100, 100, 100);
        g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.35, 'rgba(127,208,255,.45)'); g.addColorStop(1, 'rgba(127,208,255,0)');
        s.fillStyle = g; s.fillRect(0, 0, 200, 200);
      }

      // proxies driven by the timeline
      const S = { pa: 0, m: 0, rods: 0, band: 0, sq: 0, race: 0, glow: 0 };
      const edge = (x, y) => Math.min(1, (x + 40) / 120, (CW - x) / 140, (y + 10) / 50, (CH - y) / 50);

      function render(A) {
        ctx.clearRect(0, 0, CW, CH);
        // band (one channel) — straight 3 cm, squeezes to 2 cm at the rods
        if (S.band > 0.001) {
          const top = (x) => YA + S.sq * bump(x), bot = (x) => YB - S.sq * bump(x);
          ctx.beginPath();
          for (let x = -10; x <= CW + 10; x += 4) ctx.lineTo(x, top(x));
          for (let x = CW + 10; x >= -10; x -= 4) ctx.lineTo(x, bot(x));
          ctx.closePath();
          const g = ctx.createLinearGradient(0, 0, CW, 0);
          g.addColorStop(0, `rgba(46,143,216,${0.05 * S.band})`); g.addColorStop(0.2, `rgba(46,143,216,${0.22 * S.band})`);
          g.addColorStop(0.85, `rgba(46,143,216,${0.12 * S.band})`); g.addColorStop(1, 'rgba(46,143,216,0)');
          ctx.fillStyle = g; ctx.fill();
          ctx.setLineDash([10, 9]); ctx.lineDashOffset = -A * 30;
          const gs = ctx.createLinearGradient(0, 0, CW, 0);
          gs.addColorStop(0, `rgba(127,208,255,${0.2 * S.band})`); gs.addColorStop(0.12, `rgba(127,208,255,${0.75 * S.band})`);
          gs.addColorStop(0.85, `rgba(127,208,255,${0.6 * S.band})`); gs.addColorStop(1, 'rgba(127,208,255,0)');
          ctx.strokeStyle = gs; ctx.lineWidth = 2.2;
          ctx.beginPath(); for (let x = -10; x <= CW + 10; x += 4) ctx.lineTo(x, top(x)); ctx.stroke();
          ctx.beginPath(); for (let x = -10; x <= CW + 10; x += 4) ctx.lineTo(x, bot(x)); ctx.stroke();
          ctx.setLineDash([]);
        }
        // particles: straight stream (m=0) blends into the potential-flow paths (m=1)
        if (S.pa > 0.001) {
          ctx.lineCap = 'round'; ctx.lineWidth = 2.6;
          const per = 5, tail = 0.3, m = S.m;
          paths.forEach((p, i) => {
            if (p.T <= 0) return;
            const sy = p.pts[1], sx = p.pts[0];
            for (let j = 0; j < per; j++) {
              const ph = ((j + p.ph[j]) / per) * p.T;
              const tau = (ph + A) % p.T, tb = Math.max(0, tau - tail);
              const [cx, cy] = Flow.at(p, tau), [bx, by] = Flow.at(p, tb);
              const x = sx + U * tau + (cx - sx - U * tau) * m, y = sy + (cy - sy) * m;
              const xb = sx + U * tb + (bx - sx - U * tb) * m, yb = sy + (by - sy) * m;
              const e = Math.min(1, tau / 0.35, (p.T - tau) / 0.35) * edge(x, y);
              if (e <= 0.01) continue;
              const sp = Math.hypot(x - xb, y - yb) / Math.max(1e-3, tau - tb) / U;
              ctx.globalAlpha = S.pa * e;
              ctx.strokeStyle = Flow.ramp(0.55 + (sp - 0.55) * 1.25);
              ctx.beginPath(); ctx.moveTo(xb, yb); ctx.lineTo(x, y); ctx.stroke();
            }
          });
          ctx.globalAlpha = 1;
        }
        // gap glow (b2): the fastest spots
        if (S.glow > 0.001) {
          ctx.globalCompositeOperation = 'lighter';
          COLS.forEach((cx, ci) => [YA - P / 2, YM, YB + P / 2].forEach((gy, gi) => {
            const br = S.glow * (0.55 + 0.25 * Math.sin(A * 2.6 + ci * 1.3 + gi)) * (gy === YM ? 1 : 0.6);
            ctx.globalAlpha = br; const r = 92;
            ctx.drawImage(glowSpr, cx - r * 0.7, gy - r, r * 1.4, r * 2);
          }));
          ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
        }
        // rods (pop in with back-out, staggered)
        if (S.rods > 0.001) {
          let n = 0;
          for (const cx of COLS) for (const ry of ROWS) {
            const s = backOut((S.rods * 1.5 - n * 0.035) / 0.6); n++;
            if (s <= 0.001) continue;
            const w = SP * 2 * s * (1 + 0.04 * Math.sin(A * 1.7 + n));
            ctx.drawImage(spr, cx - w / 2, ry - w / 2, w, w);
          }
        }
        // continuity slab vs ghost slab (b1+)
        if (S.race > 0.001) {
          const tau = A % slab.T, xs = slabX(tau), xg = -30 + U * tau;
          const b = bump(xs) * S.sq, top = YA + b, bot = YB - b, kx = P / (P - 2 * b);
          const fade = Math.min(1, (CW + 20 - xs) / 80, tau / 0.3);
          ctx.globalAlpha = S.race * Math.max(0, fade);
          // ghost: constant V, full width
          ctx.setLineDash([7, 7]); ctx.strokeStyle = 'rgba(234,242,251,.75)'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(xg, YA + 6); ctx.lineTo(xg, YB - 6); ctx.stroke(); ctx.setLineDash([]);
          ctx.font = "600 18px 'JetBrains Mono'"; ctx.textAlign = 'right';
          ctx.fillStyle = 'rgba(8,14,23,.8)'; ctx.beginPath(); ctx.roundRect(xg - 98, YM + 34, 88, 28, 6); ctx.fill();
          ctx.fillStyle = 'rgba(234,242,251,.85)'; ctx.fillText('sabit V', xg - 18, YM + 54);
          // gold slab: narrows and speeds up in every gap
          ctx.lineCap = 'round';
          ctx.strokeStyle = 'rgba(242,179,61,.35)'; ctx.lineWidth = 16;
          ctx.beginPath(); ctx.moveTo(xs, top + 8); ctx.lineTo(xs, bot - 8); ctx.stroke();
          ctx.strokeStyle = '#FFD98A'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(xs, top + 8); ctx.lineTo(xs, bot - 8); ctx.stroke();
          // speed readout riding on the slab
          const txt = `${Kit.tr(kx, 2)}×V`;
          ctx.font = "700 22px 'JetBrains Mono'"; ctx.textAlign = 'left';
          const tw = ctx.measureText(txt).width;
          ctx.fillStyle = 'rgba(8,14,23,.85)'; ctx.beginPath(); ctx.roundRect(xs + 14, YM - 17, tw + 16, 34, 7); ctx.fill();
          ctx.fillStyle = '#FFD98A'; ctx.fillText(txt, xs + 22, YM + 8);
          ctx.globalAlpha = 1;
        }
      }

      // ---------- timeline
      // entrance: night water-front wipes in from the left over the previous scene
      tl.fromTo(bg, { xPercent: -100 }, { xPercent: 0, duration: 1.0, ease: 'power3.inOut' }, 0);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.9 }), null, 0.05);
      tl.fromTo(win, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power1.out' }, 0.55);
      tl.set([lb1, lb2, lbD, pV, pVm, cap1, cap2, cap3, gold, chipRe, chipDp, foot, bigw, ...sqc], { opacity: 0 }, 0);
      tl.set([...h1.words, ...h2.words, ...h3.words], { yPercent: 115 }, 0);
      tl.set([...e1t, ...e2t], { opacity: 0 }, 0);
      tl.set([b1p, b2p, ddp], { opacity: 0 }, 0);
      tl.fromTo(kick, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.7, ease: 'expo.out' }, 0.6);
      Kit.rise(tl, h1.words, 0.7);
      tl.call(k.source('Çengel & Ghajar, Bölüm 7-6'), null, 0.6);
      tl.to(S, { pa: 1, duration: 0.9, ease: 'power1.out' }, 0.6);
      // the 3 cm band
      tl.to(S, { band: 1, duration: 0.7, ease: 'power2.out' }, 1.2);
      tl.set(b1p, { opacity: 1 }, 1.35);
      Kit.draw(tl, b1p, 1.35, 0.5, 'power2.out');
      tl.fromTo(lb1, { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, 1.55);
      // rods drop in: band squeezes, flow bends
      tl.to(S, { rods: 1, duration: 1.0, ease: 'none' }, 2.0);
      tl.call(k.sfx('thud', { gain: 0.6 }), null, 2.05);
      tl.to(S, { m: 1, sq: 1, duration: 1.1, ease: 'power2.inOut' }, 2.15);
      tl.set([b2p, ddp], { opacity: 1 }, 3.05);
      Kit.draw(tl, [b2p, ddp], 3.05, 0.45, 'power2.out', 0.15);
      tl.fromTo(lb2, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.6)' }, 3.2);
      tl.fromTo(lbD, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 3.4);
      tl.call(k.sfx('pop', { gain: 0.5 }), null, 3.2);
      tl.fromTo(cap1, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 3.3);
      tl.fromTo(sqc[0], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, 1.6);
      tl.fromTo(sqc.slice(1), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.6, ease: 'back.out(1.6)', stagger: 0.15 }, 3.05);
      tl.addLabel('b0', 4.4);

      // b1: continuity, term by term → V_max = 1,2 m/s
      const B0 = 4.4;
      Kit.sink(tl, h1.words, B0 + 0.05);
      tl.to(cap1, { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' }, B0 + 0.05);
      tl.to(sq, { opacity: 0, y: -24, duration: 0.45, ease: 'power2.in' }, B0 + 0.1);
      Kit.rise(tl, h2.words, B0 + 0.35);
      tl.fromTo(cap2, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B0 + 0.8);
      tl.to(S, { race: 1, duration: 0.8, ease: 'power1.out' }, B0 + 0.6);
      tl.fromTo(pV, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.8)' }, B0 + 1.0);
      // E1: V · S_T = V_max · (S_T − D)
      const termIn = (el, at) => tl.fromTo(el, { opacity: 0, y: 26, scale: 0.85 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, at);
      [1.3, 1.55, 1.75, 2.05, 2.35, 2.55, 2.75].forEach((dt, i) => termIn(e1t[i], B0 + dt));
      tl.call(k.sfx('pop', { gain: 0.45 }), null, B0 + 1.3);
      tl.call(k.sfx('pop', { gain: 0.45, rate: 1.15 }), null, B0 + 2.05);
      // brackets pulse with their term
      tl.fromTo(lb1, { scale: 1 }, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, B0 + 1.55);
      tl.fromTo(lb2, { scale: 1 }, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, B0 + 2.75);
      // E2: numbers
      [3.2, 3.35, 3.5, 3.65, 3.8, 3.95, 4.1].forEach((dt, i) => termIn(e2t[i], B0 + dt));
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B0 + 3.2);
      // big number
      tl.fromTo(bigw, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, B0 + 4.4);
      Kit.count(tl, bn, 0, R.Vmax, B0 + 4.5, 1.0, (v) => f1(v), 'power3.out');
      tl.fromTo(big, { scale: 1.25, transformOrigin: '0% 60%' }, { scale: 1, duration: 0.7, ease: 'back.out(1.4)' }, B0 + 5.35);
      tl.call(k.sfx('slam', { gain: 0.55 }), null, B0 + 5.4);
      tl.fromTo(pVm, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, B0 + 5.5);
      tl.fromTo(gold, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, B0 + 5.8);
      tl.addLabel('b1', B0 + 6.6);

      // b2: why V_max — the gaps light up, camera dives into the first gap; V_max slots into Re and ΔP
      const B1 = B0 + 6.6;
      Kit.sink(tl, h2.words, B1 + 0.05);
      tl.to([cap2, gold], { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' }, B1 + 0.05);
      tl.to([E1, E2], { opacity: 0, y: -30, duration: 0.5, ease: 'power2.in', stagger: 0.06 }, B1 + 0.1);
      tl.to(bigl, { opacity: 0, duration: 0.3 }, B1 + 0.2);
      tl.to(bigw, { y: -238, scale: 0.62, duration: 1.0, ease: 'power3.inOut' }, B1 + 0.3);
      Kit.rise(tl, h3.words, B1 + 0.4);
      tl.fromTo(cap3, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B1 + 1.2);
      tl.to(S, { glow: 1, duration: 1.0, ease: 'power2.out' }, B1 + 0.7);
      tl.to(cam, { scale: 1.28, x: 70, duration: 1.8, ease: 'power2.inOut' }, B1 + 0.2);
      tl.to([lb1, pV], { opacity: 0, duration: 0.4 }, B1 + 0.2);
      tl.call(k.sfx('shimmer', { gain: 0.5 }), null, B1 + 0.8);
      tl.fromTo(chipRe, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'expo.out' }, B1 + 1.9);
      tl.fromTo(chipDp, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.7, ease: 'expo.out' }, B1 + 2.2);
      tl.call(k.sfx('pop', { gain: 0.45 }), null, B1 + 1.9);
      tl.fromTo(chipVm, { scale: 1 }, { scale: 1.3, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out', stagger: 0.15 }, B1 + 2.9);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B1 + 2.9);
      tl.fromTo(foot, { opacity: 0 }, { opacity: 1, duration: 0.6 }, B1 + 3.4);
      tl.addLabel('b2', B1 + 4.4);

      return { tl, ambient(A) { render(A); } };
    },
  });
})();
