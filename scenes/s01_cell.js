/* S1 — Birim hücre. İzometrik demet (4 m çubuklar, su soldan) → kamera devrilir, üstten görünüş (S_T, S_L, D; P_T, P_L)
   → tek kanal (genişlik S_T, yükseklik L) seçilir, komşular silinir, kamera yeniden eğilir: ön alan A = S_T·L.
   Canvas = saf (tl proxy'leri, ambient zamanı) fonksiyonu; parçacık yolları build'de bir kez (Flow.paths). */
(() => {
  const N = window.NUM, G = N.given;
  const D2R = Math.PI / 180;
  const backOut = (t, s = 1.25) => { const u = t - 1; return 1 + (s + 1) * u * u * u + s * u * u; };
  const cm = (m) => m * 100;
  const fT = (v, d = 0) => Kit.tr(v, d);
  const AREA = G.ST * G.L;                        // = NUM.derived.area

  Deck.scene({
    id: 'cell', title: 'Hesap tek bir kanal için', speaker: '', music: 'act1', hud: 'light', step: 0,
    holds: [7, 9, 11],
    chain: [0],
    notes: [
      `Önce gerçek düzeneğe bakalım. Demet ${fT(cm(G.D))} cm çaplı, ${fT(G.L)} m boyunda çubuklardan oluşuyor; çubuk yüzeyleri ${fT(G.Ts)} °C'de tutuluyor. Su soldan ${fT(G.Ti)} °C'de ve ${fT(G.V, 1)} m/s hızla giriyor, çubukların arasından geçerken ısınıyor. Çizimde düşey ölçek sıkıştırıldı: gerçekte bir çubuk, çapının ${fT(G.L / G.D)} katı uzunluğunda.`,
      `Demeti üstten görünce düzen ortaya çıkar: akışa dik yönde çubuk merkezleri arası S_T = ${fT(cm(G.ST))} cm, akış yönünde S_L = ${fT(cm(G.SL))} cm, çap D = ${fT(cm(G.D))} cm. Dizilim sıralı (in-line): her çubuk bir öncekinin tam arkasında durur. Kitabın grafikleri bu aralıkları çapa bölerek kullanır: P_T = S_T/D = ${fT(G.ST / G.D)}, P_L = S_L/D = ${fT(G.SL / G.D)}. Bu iki oran f ve χ okumalarında yeniden karşımıza çıkacak.`,
      `Burada N_T = 1 alınıyor: hesap, genişliği S_T ve yüksekliği L = ${fT(G.L)} m olan tek bir kanal için yapılıyor. Kanalın kenarları komşu çubuk sıraları arasındaki simetri çizgileridir; her kanal aynı akışı kendi başına yaşar. Suyun girdiği ön alan A = S_T · L = ${fT(G.ST, 2)} · ${fT(G.L)} = ${fT(AREA, 2)} m²; bu alan ileride debide ve pompa gücünde kullanılacak. Gerçek demette bu kanaldan yan yana birçok tane vardır; toplam güç kanal sayısıyla çarpılır.`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-cell');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-cell .wipe { left: 0; top: 0; width: 1920px; height: 1080px; will-change: transform;
          background: radial-gradient(ellipse 1300px 900px at 62% 48%, #142336 0%, #0C1420 58%, #070C14 100%); }
        .s-cell .wipe .edge { position: absolute; right: -6px; top: 0; width: 12px; height: 100%;
          background: linear-gradient(90deg, rgba(127,208,255,0), rgba(127,208,255,.95)); box-shadow: 0 0 60px 18px rgba(46,143,216,.45); }
        .s-cell canvas.cv { left: 440px; top: 110px; width: 1480px; height: 900px; pointer-events: none; }
        .s-cell .tx { left: 0; top: 0; width: 1920px; height: 1080px; pointer-events: none; }
        .s-cell .tx > * { position: absolute; }
        .s-cell .kicker { color: var(--water-hi); }
        .s-cell .lab sub, .s-cell .eqn sub, .s-cell .chip sub, .s-cell .kicker sub { font-size: .62em; vertical-align: -.28em; }
        .s-cell .lab { font: 600 25px/1.15 var(--mono); color: rgba(240,246,255,.92); white-space: nowrap; text-shadow: 0 2px 10px rgba(5,10,18,.9); }
        .s-cell .lab small { display: block; font: 500 16px/1.3 var(--mono); color: rgba(200,215,235,.62); letter-spacing: .06em; }
        .s-cell .lab.r { text-align: right; }
        .s-cell .lab.w { color: var(--water-hi); } .s-cell .lab.h { color: var(--hot-hi); }
        .s-cell .chip { font: 500 46px/1.1 var(--text); color: #F4F7FB; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .s-cell .chip b { font-weight: 700; color: var(--power-hi); }
        .s-cell .chip small { display: block; font: 500 17px/1.6 var(--mono); color: rgba(200,215,235,.6); letter-spacing: .08em; }
        .s-cell .eqn { color: #F4F7FB; white-space: nowrap; font-size: 54px; }
        .s-cell .tm { display: inline-block; position: relative; }
        .s-cell .tm .tg { position: absolute; left: 50%; top: 100%; transform: translateX(-50%); margin-top: 2px;
          font: 500 16px/1 var(--mono); letter-spacing: .05em; color: rgba(200,215,235,.6); white-space: nowrap; }
        .s-cell .bign { font: 700 156px/0.9 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; letter-spacing: -.035em;
          color: var(--water-hi); white-space: nowrap; font-variant-numeric: tabular-nums; }
        .s-cell .bign .u { font-size: .42em; letter-spacing: 0; margin-left: .12em; color: rgba(200,230,255,.85); }
        .s-cell .headline em .wm:last-child { padding-right: .16em !important; }
        .s-cell .tag2 { font: 600 17px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; color: rgba(127,208,255,.75); }
      `;

      // ---------------- world (cm) ----------------
      const SL = cm(G.SL), ST = cm(G.ST), RR = cm(G.D) / 2;
      const NR = 9, J = 3, HZ = 15;                     // rows along flow, columns -J..J, drawn rod height (compressed)
      const xs = Array.from({ length: NR }, (_, i) => (i - (NR - 1) / 2) * SL);
      const X0 = xs[0] - 0.9 * SL, X1 = xs[NR - 1] + 0.9 * SL, YW = (J + 0.5) * ST, HW = ST / 2;
      const rods = [];
      for (let i = 0; i < NR; i++) for (let j = -J; j <= J; j++) rods.push({ x: xs[i], y: j * ST, i, j });

      const CAM = {
        iso: { th: -32, ph: 28, s: 25, cx: 1215, cy: 742 },
        top: { th: 0, ph: 90, s: 30, cx: 1215, cy: 590 },
        slab: { th: -58, ph: 22, s: 28, cx: 1330, cy: 712 },
      };
      const cam = Object.assign({ grow: 0, parts: 0, dim: 0, gone: 0, lanes: 0, walls: 0, face: 0, dims: 0, Ldim: 0 }, CAM.iso);
      const projC = (c, x, y, z) => {
        const t = c.th * D2R, p = c.ph * D2R, ct = Math.cos(t), st = Math.sin(t);
        const xr = x * ct - y * st, yr = x * st + y * ct;
        return [c.cx + c.s * xr, c.cy + c.s * (yr * Math.sin(p) - z * Math.cos(p)), yr];
      };

      // ---------------- flow (top-view field, in-line periodic images) ----------------
      const U = 6;
      const field = Flow.field({ U, cyl: xs.map((x) => ({ x, y: 0, r: RR })), period: ST, images: 4 });
      const seeds = [];
      for (let y = -YW + 0.25; y <= YW - 0.25 + 1e-6; y += 0.2) {
        const m = y - ST * Math.round(y / ST);
        if (Math.abs(m) < 0.3) continue;
        seeds.push([X0 - 1.2, y]);
      }
      const paths = Flow.paths(field, seeds, { x0: X0 - 10, x1: X1 + 0.4, dt: 1 / 50, maxT: 20 });
      const rng = k.rng(11);
      const parts = [];
      paths.forEach((p) => { for (let q = 0; q < 3; q++) parts.push({ p, ph: rng(), z: HZ * (0.06 + 0.88 * rng()) }); });
      const TAIL = 0.34;

      // ---------------- layers ----------------
      const wipe = k.el('div', 'wipe', root);
      const edge = k.el('div', 'edge', wipe);
      const OX = 440, OY = 110, CW = 1480, CH = 900;
      const cv = k.canvas(root, 'cv'); cv.width = CW; cv.height = CH;
      const ctx = cv.getContext('2d');
      const tx = k.el('div', 'tx', root);
      const at = (el, x, y) => { el.style.left = x + 'px'; el.style.top = y + 'px'; return el; };
      const atR = (el, xr, y) => { el.style.left = 'auto'; el.style.right = (1920 - xr) + 'px'; el.style.top = y + 'px'; return el; };

      // b0 text
      const kick0 = at(k.el('div', 'kicker', tx, 'Geometri · gerçek demet'), 122, 70);
      const h0 = Kit.headline(k, tx, `Su, ${fT(G.L)} m boyunda *{hot}sıcak çubukların{/}* arasından geçer`, { x: 120, y: 102, size: 62, width: 900, cls: 'light' });
      const cap0 = at(k.el('div', 'cap light', tx, `Sıralı (in-line) demet: Ø${fT(cm(G.D))} cm çubuklar, yüzey <b class="hot">${fT(G.Ts)} °C</b>. Su soldan <b class="water">${fT(G.V, 1)} m/s</b> ile girer.`), 122, 268);
      cap0.style.width = '520px';
      const I = CAM.iso;
      const pRodB = projC(I, xs[0], -J * ST, 0), pRodT = projC(I, xs[0], -J * ST, HZ);
      const labL = atR(k.el('div', 'lab r h', tx, `L = ${fT(G.L)} m<small>düşey ölçek sıkıştırıldı</small>`), pRodB[0] - RR * I.s - 32, (pRodB[1] + pRodT[1]) / 2 - 24);
      const pIn = projC(I, X0, YW * 0.35, 0);
      const labIn = atR(k.el('div', 'lab r w', tx, `su ${fT(G.Ti)} °C →<small>giriş hızı V = ${fT(G.V, 1)} m/s</small>`), pIn[0] - 30, pIn[1] - 10);

      // b1 text
      const kick1 = at(k.el('div', 'kicker', tx, 'Üstten görünüş'), 122, 70);
      const h1 = Kit.headline(k, tx, 'Üstten bakınca: *düzenli* bir ızgara', { x: 120, y: 102, size: 62, width: 860, cls: 'light' });
      const cap1 = at(k.el('div', 'cap light', tx, 'Sıralı dizilim: her çubuk bir öncekinin tam arkasında durur.'), 122, 440);
      cap1.style.width = '430px';
      const chipT = at(k.el('div', 'chip', tx, `P<sub>T</sub> = S<sub>T</sub> / D = <b>${fT(G.ST / G.D)}</b><small>enine aralık oranı</small>`), 120, 640);
      const chipL = at(k.el('div', 'chip', tx, `P<sub>L</sub> = S<sub>L</sub> / D = <b>${fT(G.SL / G.D)}</b><small>boyuna aralık oranı</small>`), 120, 770);
      const T = CAM.top;
      const pSL = projC(T, (xs[0] + xs[1]) / 2, -YW - 0.55, 0);
      const labSL = at(k.el('div', 'lab', tx, `S<sub>L</sub> = ${fT(cm(G.SL))} cm<small>akış yönünde</small>`), pSL[0] - 80, pSL[1] - 66);
      const pST = projC(T, X0 + 0.55, -2.5 * ST, 0);
      const labST = atR(k.el('div', 'lab r', tx, `S<sub>T</sub> = ${fT(cm(G.ST))} cm<small>akışa dik</small>`), pST[0] - 18, pST[1] - 26);
      const pD = projC(T, xs[NR - 1], J * ST, 0);
      const labD = at(k.el('div', 'lab h', tx, `D = ${fT(cm(G.D))} cm`), pD[0] - 200, pD[1] + 26);

      // b2 text
      const kick2 = at(k.el('div', 'kicker', tx, 'Birim hücre · N<sub>T</sub> = 1'), 122, 70);
      const h2 = Kit.headline(k, tx, 'Hesap *tek bir kanal* için', { x: 120, y: 102, size: 66, width: 900, cls: 'light' });
      const eq1 = at(k.el('div', 'eqn', tx,
        `<span class="tm water">A</span> <span class="tm">=</span> <span class="tm">S<sub>T</sub></span> <span class="tm">·</span> <span class="tm hot">L</span>`), 122, 262);
      const eq2 = at(k.el('div', 'eqn', tx,
        `<span class="tm">=</span> <span class="tm">${fT(G.ST, 2)} m<span class="tg">kanal genişliği</span></span> <span class="tm">·</span> <span class="tm">${fT(G.L)} m<span class="tg">çubuk boyu</span></span>`), 122, 360);
      const tag2 = at(k.el('div', 'tag2', tx, 'ön alan'), 126, 478);
      const big = at(k.el('div', 'bign', tx, `<span class="n">${fT(0, 2)}</span><span class="u">m²</span>`), 112, 500);
      const bigN = big.querySelector('.n');
      const cap2 = at(k.el('div', 'cap light', tx, 'Her kanal aynı akışı yaşar; gerçek demette toplam güç <b class="power">kanal sayısıyla</b> çarpılır.'), 122, 700);
      cap2.style.width = '620px';
      const S = CAM.slab;
      const fTopL = projC(S, X0, -HW, HZ), fBotM = projC(S, X0, 0, 0), fL = projC(S, X0, -HW, HZ * 0.9);
      const labA = atR(k.el('div', 'lab r w', tx, 'A<small>suyun girdiği yüz</small>'), fTopL[0] - 8, fTopL[1] - 100);
      labA.style.fontSize = '40px';
      const labST2 = at(k.el('div', 'lab', tx, `S<sub>T</sub> = ${fT(cm(G.ST))} cm`), fBotM[0] - 70, fBotM[1] + 40);
      const labL2 = atR(k.el('div', 'lab r h', tx, `L = ${fT(G.L)} m`), fL[0] - 44, fL[1] - 6);
      const pCh = projC(T, X1 - 0.2, -HW - 0.4, 0);
      const labCh = at(k.el('div', 'lab', tx, 'tek kanal<small>kenarlar = simetri çizgileri</small>'), pCh[0] - 250, pCh[1] - 70);

      // ---------------- canvas render ----------------
      const smooth = Kit.smooth;
      function render(A) {
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.setLineDash([]); ctx.globalAlpha = 1; 
        ctx.clearRect(0, 0, CW, CH);
        ctx.setTransform(1, 0, 0, 1, -OX, -OY);
        const c = cam, th = c.th * D2R, ph = c.ph * D2R, ct = Math.cos(th), st = Math.sin(th), sp = Math.sin(ph), cp = Math.cos(ph), s = c.s;
        const P = (x, y, z) => [c.cx + s * (x * ct - y * st), c.cy + s * ((x * st + y * ct) * sp - z * cp)];
        const poly = (pts) => { ctx.beginPath(); pts.forEach(([x, y, z], n) => { const q = P(x, y, z); n ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); };
        const line = (a, b) => { const p = P(...a), q = P(...b); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); };
        const out = (1 - 0.86 * c.dim) * (1 - c.gone);      // alpha of everything outside the chosen channel
        const fl = Math.min(1, c.grow * 2.5);
        if (fl > 0) {   // floor (tube sheet)
          ctx.globalAlpha = fl * (0.12 + 0.88 * out);
          ctx.fillStyle = 'rgba(46,143,216,.075)'; poly([[X0, -YW, 0], [X1, -YW, 0], [X1, YW, 0], [X0, YW, 0]]); ctx.fill();
          ctx.strokeStyle = 'rgba(127,208,255,.22)'; ctx.lineWidth = 1.5; ctx.stroke();
          ctx.globalAlpha = 1;
        }
        if (c.lanes > 0) {
          ctx.globalAlpha = c.lanes;
          ctx.fillStyle = 'rgba(46,143,216,.18)'; poly([[X0, -HW, 0], [X1, -HW, 0], [X1, HW, 0], [X0, HW, 0]]); ctx.fill();
          ctx.globalAlpha = 1;
        }
        const wall = (y, front) => {
          if (c.walls <= 0) return;
          ctx.globalAlpha = c.walls;
          ctx.fillStyle = front ? 'rgba(200,225,255,.04)' : 'rgba(200,225,255,.07)';
          poly([[X0, y, 0], [X1, y, 0], [X1, y, HZ], [X0, y, HZ]]); ctx.fill();
          ctx.setLineDash([10, 9]); ctx.strokeStyle = 'rgba(200,225,255,.4)'; ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]);
          ctx.globalAlpha = 1;
        };
        wall(-HW, false);
        // rods + particles, painter's order by depth
        const items = [];
        for (const r of rods) {
          const a = r.j === 0 ? 1 : out;
          const g = Kit.clamp(c.grow * 1.7 - (r.i / (NR - 1)) * 0.55 - ((r.j + J) / (2 * J)) * 0.15);
          if (a <= 0.003 || g <= 0) continue;
          items.push({ d: r.x * st + r.y * ct, r, a: a * Math.min(1, g * 5), h: HZ * backOut(g) });
        }
        if (c.parts > 0) {
          for (const q of parts) {
            const p = q.p; if (p.T <= 0.4) continue;
            const tau = (q.ph * p.T + A) % p.T;
            const e = Math.min(1, tau / 0.5, (p.T - tau) / 0.5);
            if (e <= 0) continue;
            const [hx, hy] = Flow.at(p, tau);
            const inS = 1 - smooth(HW - 0.1, HW + 0.25, Math.abs(hy));
            const a = c.parts * e * (inS + (1 - inS) * out);
            if (a <= 0.01) continue;
            items.push({ d: hx * st + hy * ct + 0.01, q, tau, hx, hy, a });
          }
        }
        items.sort((u, v) => u.d - v.d);
        const lw = 2.8 * s / 28;
        ctx.lineCap = 'round';
        for (const it of items) {
          if (it.r) {
            const r = it.r, [bx, by] = P(r.x, r.y, 0), [tx2, ty] = P(r.x, r.y, it.h);
            const rx = RR * s, ry = Math.max(0.6, RR * s * sp);
            const gl = 0.85 + 0.15 * Math.sin(A * 1.3 + r.i * 0.6 + r.j * 1.1);
            ctx.globalAlpha = it.a;
            if (sp > 0.85) {   // heat halo seen from above
              ctx.fillStyle = `rgba(228,87,46,${0.18 * smooth(0.85, 1, sp) * gl})`;
              ctx.beginPath(); ctx.arc(tx2, ty, rx * 2.1, 0, 7); ctx.fill();
            }
            if (by - ty > 0.6) {
              const g = ctx.createLinearGradient(bx - rx, 0, bx + rx, 0);
              g.addColorStop(0, '#5E1A0A'); g.addColorStop(0.4, `rgb(255,${Math.round(118 + 32 * gl)},${Math.round(64 + 22 * gl)})`); g.addColorStop(1, '#8A2A12');
              ctx.fillStyle = g;
              ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI); ctx.lineTo(tx2 - rx, ty);
              ctx.ellipse(tx2, ty, rx, ry, 0, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fill();
            }
            const cg = ctx.createRadialGradient(tx2 - rx * 0.3, ty - ry * 0.3, 0, tx2, ty, rx);
            cg.addColorStop(0, `rgb(255,${Math.round(196 + 30 * gl)},${Math.round(150 + 30 * gl)})`); cg.addColorStop(1, '#E4572E');
            ctx.fillStyle = cg;
            ctx.beginPath(); ctx.ellipse(tx2, ty, rx, ry, 0, 0, 2 * Math.PI); ctx.fill();
          } else {
            const { q, tau, hx, hy } = it, p = q.p;
            const [bx2, by2] = Flow.at(p, Math.max(0, tau - TAIL));
            const spd = Math.hypot(hx - bx2, hy - by2) / Math.max(1e-3, Math.min(TAIL, tau)) / U;
            const a1 = P(hx, hy, q.z), b1 = P(bx2, by2, q.z);
            ctx.globalAlpha = it.a; ctx.strokeStyle = Flow.ramp(spd); ctx.lineWidth = lw;
            ctx.beginPath(); ctx.moveTo(b1[0], b1[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
        wall(HW, true);
        if (c.lanes > 0) {   // symmetry lines (channel edges)
          ctx.globalAlpha = c.lanes; ctx.setLineDash([12, 10]); ctx.strokeStyle = 'rgba(220,236,255,.85)'; ctx.lineWidth = 2;
          line([X0, -HW, 0], [X1, -HW, 0]); line([X0, HW, 0], [X1, HW, 0]);
          if (c.walls > 0) { ctx.globalAlpha = c.lanes * c.walls; line([X0, -HW, HZ], [X1, -HW, HZ]); line([X0, HW, HZ], [X1, HW, HZ]); }
          ctx.setLineDash([]); ctx.globalAlpha = 1;
        }
        if (c.face > 0) {   // frontal area A = inlet face of the channel
          const br = 0.85 + 0.15 * Math.sin(A * 2.2);
          ctx.globalAlpha = c.face;
          ctx.fillStyle = `rgba(46,143,216,${0.45 * br})`; poly([[X0, -HW, 0], [X0, HW, 0], [X0, HW, HZ], [X0, -HW, HZ]]); ctx.fill();
          ctx.strokeStyle = '#7FD0FF'; ctx.lineWidth = 3; ctx.stroke();
          ctx.strokeStyle = 'rgba(127,208,255,.9)'; ctx.lineWidth = 3;
          for (const zz of [0.18, 0.4, 0.62]) {
            const sh = ((A * 0.8 + zz) % 1) * 0.8;
            const a1 = P(X0 - 6 + sh, 0, HZ * zz), b1 = P(X0 - 0.7 + sh * 0.1, 0, HZ * zz);
            const ang = Math.atan2(b1[1] - a1[1], b1[0] - a1[0]);
            ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(b1[0], b1[1]);
            ctx.moveTo(b1[0] - 14 * Math.cos(ang - 0.45), b1[1] - 14 * Math.sin(ang - 0.45)); ctx.lineTo(b1[0], b1[1]);
            ctx.lineTo(b1[0] - 14 * Math.cos(ang + 0.45), b1[1] - 14 * Math.sin(ang + 0.45)); ctx.stroke();
          }
          // dimension ticks: S_T below the face, L along its left edge
          ctx.strokeStyle = 'rgba(240,246,255,.8)'; ctx.lineWidth = 2;
          const s0 = P(X0, -HW, -1.1), s1 = P(X0, HW, -1.1);
          ctx.beginPath(); ctx.moveTo(s0[0], s0[1]); ctx.lineTo(s1[0], s1[1]);
          ctx.moveTo(s0[0], s0[1] - 8); ctx.lineTo(s0[0], s0[1] + 8); ctx.moveTo(s1[0], s1[1] - 8); ctx.lineTo(s1[0], s1[1] + 8); ctx.stroke();
          ctx.strokeStyle = 'rgba(255,143,94,.9)';
          const l0 = P(X0, -HW, 0), l1 = P(X0, -HW, HZ);
          ctx.beginPath(); ctx.moveTo(l0[0] - 22, l0[1]); ctx.lineTo(l1[0] - 22, l1[1]);
          ctx.moveTo(l0[0] - 30, l0[1]); ctx.lineTo(l0[0] - 14, l0[1]); ctx.moveTo(l1[0] - 30, l1[1]); ctx.lineTo(l1[0] - 14, l1[1]); ctx.stroke();
          ctx.globalAlpha = 1;
        }
        if (c.Ldim > 0) {   // iso: L on the far-left rod
          const b = P(xs[0], -J * ST, 0), t2 = P(xs[0], -J * ST, HZ), xL = b[0] - RR * s - 14;
          ctx.globalAlpha = c.Ldim; ctx.strokeStyle = 'rgba(255,143,94,.9)'; ctx.lineWidth = 2;
          const yT = Kit.lerp(b[1], t2[1], c.Ldim);
          ctx.beginPath(); ctx.moveTo(xL, b[1]); ctx.lineTo(xL, yT); ctx.moveTo(xL - 9, b[1]); ctx.lineTo(xL + 9, b[1]); ctx.moveTo(xL - 9, yT); ctx.lineTo(xL + 9, yT); ctx.stroke();
          ctx.globalAlpha = 1;
        }
        if (c.dims > 0) {   // top view dimension lines
          const d = c.dims;
          ctx.strokeStyle = 'rgba(240,246,255,.85)'; ctx.lineWidth = 2; ctx.globalAlpha = d;
          const yL = -YW - 0.55, a1 = P(xs[0], yL, 0), b1 = P(Kit.lerp(xs[0], xs[1], d), yL, 0);
          ctx.setLineDash([5, 6]); line([xs[0], -J * ST - RR - 0.2, 0], [xs[0], yL - 0.35, 0]); line([xs[1], -J * ST - RR - 0.2, 0], [xs[1], yL - 0.35, 0]); ctx.setLineDash([]);
          ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(a1[0], a1[1] - 10); ctx.lineTo(a1[0], a1[1] + 10); ctx.moveTo(b1[0], b1[1] - 10); ctx.lineTo(b1[0], b1[1] + 10); ctx.stroke();
          const xT = X0 + 0.55, a2 = P(xT, -J * ST, 0), b2 = P(xT, Kit.lerp(-J * ST, -(J - 1) * ST, d), 0);
          ctx.setLineDash([5, 6]); line([xs[0] - RR - 0.2, -J * ST, 0], [xT - 0.35, -J * ST, 0]); line([xs[0] - RR - 0.2, -(J - 1) * ST, 0], [xT - 0.35, -(J - 1) * ST, 0]); ctx.setLineDash([]);
          ctx.beginPath(); ctx.moveTo(a2[0], a2[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(a2[0] - 10, a2[1]); ctx.lineTo(a2[0] + 10, a2[1]); ctx.moveTo(b2[0] - 10, b2[1]); ctx.lineTo(b2[0] + 10, b2[1]); ctx.stroke();
          const pr = P(xs[NR - 1], J * ST, 0), rx = RR * s;
          ctx.strokeStyle = 'rgba(255,217,138,.95)'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.arc(pr[0], pr[1], rx + 5, 0, 6.2832 * d); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(pr[0] - rx, pr[1]); ctx.lineTo(pr[0] + rx, pr[1]); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(pr[0] - rx * 0.7 - 3, pr[1] + rx * 0.7 + 3); ctx.lineTo(pr[0] - 44, pr[1] + 38); ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }

      // ---------------- timeline ----------------
      const hideAll = [kick0, cap0, labL, labIn, kick1, cap1, chipT, chipL, labSL, labST, labD, kick2, eq1, eq2, big, cap2, tag2, labA, labST2, labL2, labCh];
      tl.set(hideAll, { opacity: 0 }, 0);
      tl.set([...h0.words, ...h1.words, ...h2.words], { yPercent: 115 }, 0);
      // b0 — entrance: a dark wash with a water edge sweeps in (covers S0), rods rise, water starts
      tl.fromTo(wipe, { xPercent: -101 }, { xPercent: 0, duration: 0.95, ease: 'power3.inOut' }, 0);
      tl.fromTo(edge, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: 'power1.out' }, 0.95);
      tl.call(k.sfx('whoosh', { gain: 0.6, rate: 1.1 }), null, 0.05);
      tl.fromTo(kick0, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 0.75);
      Kit.rise(tl, h0.words, 0.8);
      tl.to(cam, { grow: 1, duration: 1.8, ease: 'power2.out' }, 0.9);
      tl.call(k.sfx('rise', { gain: 0.45 }), null, 0.9);
      tl.to(cam, { parts: 1, duration: 1.0, ease: 'power1.out' }, 1.7);
      tl.call(k.sfx('bubbles', { gain: 0.35 }), null, 1.8);
      tl.fromTo(cap0, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 1.9);
      tl.to(cam, { Ldim: 1, duration: 0.8, ease: 'power2.out' }, 2.5);
      tl.fromTo(labIn, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 2.6);
      tl.fromTo(labL, { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 2.8);
      tl.call(k.source('Çengel & Ghajar, Bölüm 7-6 (boru demetleri)'), null, 0.8);
      tl.addLabel('b0', 3.8);

      // b1 — the camera tips over: 4 m rods fold into circles (top view)
      const B0 = 3.8;
      Kit.sink(tl, h0.words, B0 + 0.05);
      tl.to([kick0, cap0, labL, labIn], { opacity: 0, duration: 0.4, ease: 'power1.in' }, B0 + 0.05);
      tl.to(cam, { Ldim: 0, duration: 0.3 }, B0 + 0.05);
      tl.to(cam, { ...CAM.top, duration: 2.6, ease: 'power2.inOut' }, B0 + 0.25);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.7 }), null, B0 + 0.3);
      tl.call(k.sfx('thud', { gain: 0.4 }), null, B0 + 2.75);
      tl.fromTo(kick1, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, B0 + 1.5);
      Kit.rise(tl, h1.words, B0 + 1.55);
      tl.to(cam, { dims: 1, duration: 1.1, ease: 'power2.out' }, B0 + 2.7);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B0 + 2.8);
      tl.fromTo([labSL, labST, labD], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.18 }, B0 + 2.9);
      tl.fromTo(cap1, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B0 + 3.3);
      tl.fromTo(chipT, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.7, ease: 'back.out(1.4)' }, B0 + 3.7);
      tl.fromTo(chipL, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.7, ease: 'back.out(1.4)' }, B0 + 4.1);
      tl.call(k.sfx('pop', { gain: 0.45 }), null, B0 + 3.75);
      tl.call(k.sfx('pop', { gain: 0.45, rate: 1.15 }), null, B0 + 4.15);
      tl.addLabel('b1', B0 + 5.3);

      // b2 — one channel: neighbours dim then vanish, camera tilts back: frontal area A
      const B1 = B0 + 5.3;
      Kit.sink(tl, h1.words, B1 + 0.05);
      tl.to([kick1, cap1, chipT, chipL, labSL, labST, labD], { opacity: 0, duration: 0.4, ease: 'power1.in' }, B1 + 0.05);
      tl.to(cam, { dims: 0, duration: 0.4 }, B1 + 0.05);
      tl.to(cam, { lanes: 1, duration: 0.7, ease: 'power2.out' }, B1 + 0.35);
      tl.to(cam, { dim: 1, duration: 0.9, ease: 'power2.inOut' }, B1 + 0.45);
      tl.call(k.sfx('shimmer', { gain: 0.4 }), null, B1 + 0.4);
      tl.fromTo(labCh, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, B1 + 0.8);
      tl.to(labCh, { opacity: 0, duration: 0.35 }, B1 + 2.0);
      tl.fromTo(kick2, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, B1 + 0.6);
      Kit.rise(tl, h2.words, B1 + 0.65);
      tl.to(cam, { ...CAM.slab, duration: 2.4, ease: 'power2.inOut' }, B1 + 2.0);
      tl.to(cam, { gone: 1, duration: 1.3, ease: 'power1.inOut' }, B1 + 2.0);
      tl.call(k.sfx('whoosh', { gain: 0.6, rate: 0.85 }), null, B1 + 2.05);
      tl.to(cam, { walls: 1, duration: 0.8, ease: 'power2.out' }, B1 + 3.4);
      tl.to(cam, { face: 1, duration: 0.6, ease: 'power2.out' }, B1 + 4.0);
      tl.call(k.sfx('splash', { gain: 0.45 }), null, B1 + 4.0);
      tl.fromTo([labA, labL2, labST2], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.15 }, B1 + 4.2);
      const t1 = eq1.querySelectorAll(':scope > .tm'), t2 = eq2.querySelectorAll(':scope > .tm');
      tl.set(eq1, { opacity: 1 }, B1 + 4.3);
      tl.fromTo(t1, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)', stagger: 0.14 }, B1 + 4.3);
      tl.call(k.sfx('tick', { gain: 0.45 }), null, B1 + 4.3);
      tl.set(eq2, { opacity: 1 }, B1 + 5.1);
      tl.fromTo(t2, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)', stagger: 0.14 }, B1 + 5.1);
      tl.fromTo(tag2, { opacity: 0 }, { opacity: 1, duration: 0.4 }, B1 + 5.8);
      tl.fromTo(big, { opacity: 0, scale: 0.8, transformOrigin: '0% 70%' }, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }, B1 + 5.8);
      Kit.count(tl, bigN, 0, AREA, B1 + 5.8, 0.9, (v) => fT(v, 2));
      tl.call(k.sfx('thud', { gain: 0.6 }), null, B1 + 5.9);
      tl.fromTo(cap2, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B1 + 6.6);
      tl.addLabel('b2', B1 + 7.6);

      return { tl, ambient(A) { render(A); } };
    },
  });
})();
