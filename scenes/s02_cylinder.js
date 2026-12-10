/* S2 — Neden basınç düşer? Tek çubuk (üstten), etrafında deterministik parçacık akışı (Flow.field/paths, build'de bir kez).
   Bir parçacığa yapışık manometre: durma noktasında fırlar, tepede düşer; ayrılmadan sonra izde geri gelmez.
   Ayrılma: ideal yollar → "gerçek" yollar (arka yarıda kaynak eklenmiş alan = ayrılmış iz sınırı) morfu; iz girdapları saf t fonksiyonu. */
(() => {
  const N = window.NUM;
  const D2R = Math.PI / 180;
  const fT = (v, d = 0) => Kit.tr(v, d);
  const SEP_DEG = 80;                       // PLAN §5 S2 b2: laminer sınır tabaka ≈ 80°'de ayrılır

  Deck.scene({
    id: 'cylinder', title: 'Neden basınç düşer?', speaker: '', music: 'act1', hud: 'light', step: 0,
    holds: [6, 9, 9, 11],
    chain: [0, 2],
    notes: [
      'Kanaldaki tek bir çubuğa üstten yakından bakıyoruz. Her çizgi bir su parçacığının kısa izi: çizgi uzun ve beyazsa parçacık hızlı, kısa ve koyu maviyse yavaş. Çubuğun tam önüne gelen parçacıklar fren yapar gibi yavaşlıyor; yanlardan geçenler ise hızlanıyor.',
      'Bir parçacığa küçük bir manometre takalım. Çubuğun tam önündeki durma noktasında hız sıfıra iner; parçacığın hareket enerjisi basınca dönüşür ve basınç yaklaşık ρV²/2 kadar yükselir. Parçacık çubuğun tepesine doğru kayarken hızlanır ve basıncı düşer: hız ile basınç birbirinin karşılığıdır (Bernoulli).',
      `Gerçek akışta çubuk yüzeyinde ince bir sınır tabaka vardır. Bu tabaka arka yüzdeki basınç artışına karşı ilerleyemez ve yüzeyden kopar. Re < 2×10⁵ için (bizde Re ≈ ${fT(N.chart.Re)}) sınır tabaka laminerdir ve yaklaşık 80°'de ayrılır. Arkada girdaplarla dolu bir iz (wake) oluşur.`,
      'Ayrılmadan sonra basınç geri kazanılamaz: manometre arkada, girişteki değerine dönmüyor. Ön yüz yüksek, arka yüz düşük basınçta kalır; bu fark çubuğu akış yönünde iter (form sürüklemesi). Kaybolan enerji girdaplarda dönen suya geçer ve viskoz sönümle ısıya dönüşür. Her sıra çubuk bu kaybı bir kez yaşatır.',
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-cylinder');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-cylinder .iris { width: 4800px; height: 4800px; border-radius: 50%; will-change: transform;
          background: radial-gradient(circle at 50% 50%, #13233A 0%, #0C1420 9%, #0A111B 22%, #070C14 40%); }
        .s-cylinder canvas.cv { left: 0; top: 240px; width: 1920px; height: 780px; pointer-events: none; }
        .s-cylinder .tx { left: 0; top: 0; width: 1920px; height: 1080px; pointer-events: none; }
        .s-cylinder .tx > * { position: absolute; }
        .s-cylinder .kicker { color: var(--water-hi); }
        .s-cylinder .headline em .wm:last-child { padding-right: .16em !important; }
        .s-cylinder .cap { width: 1180px; font-size: 28px; }
        .s-cylinder .cap sup { font-size: .62em; vertical-align: .5em; line-height: 0; }
        .s-cylinder .lab { font: 600 24px/1.2 var(--mono); color: rgba(240,246,255,.94); white-space: nowrap; text-shadow: 0 2px 12px rgba(5,10,18,.95), 0 0 3px rgba(5,10,18,.9); }
        .s-cylinder .lab small { display: block; font: 500 17px/1.35 var(--mono); color: rgba(205,220,240,.7); letter-spacing: .04em; }
        .s-cylinder .lab.r { text-align: right; } .s-cylinder .lab.c { text-align: center; transform: translateX(-50%); }
        .s-cylinder .lab.p { color: var(--press-hi); } .s-cylinder .lab.w { color: var(--water-hi); } .s-cylinder .lab.k { color: var(--warn); }
        .s-cylinder .legend { left: 122px; top: 930px; font: 500 17px/1 var(--mono); color: rgba(205,220,240,.75); display: flex; align-items: center; gap: 12px; }
        .s-cylinder .legend i { display: block; width: 200px; height: 6px; border-radius: 3px;
          background: linear-gradient(90deg, rgb(46,143,216), rgb(120,190,235), rgb(235,250,255)); }
        .s-cylinder .verdict { font: 600 46px/1.1 var(--text); color: var(--press-hi); white-space: nowrap; text-shadow: 0 2px 16px rgba(5,10,18,.95); }
        .s-cylinder .verdict sub { font-size: .55em; vertical-align: -.25em; }
        .s-cylinder .verdict small { display: block; font: 500 19px/1.5 var(--mono); color: rgba(205,220,240,.7); }
      `;

      // ---------------- geometry + flow (computed once) ----------------
      const CX = 820, CY = 640, R = 135, U = 260;
      const CT = 240, CH = 780;                           // canvas crop (stage y 240..1020)
      const pot = Flow.field({ U, cyl: [{ x: CX, y: CY, r: R }] });
      const SX = CX - 0.15 * R, M = 2.3 * R * U;           // wake "source": far wake half-width = M/(2U) ≈ 1.15 R
      const real = (x, y) => {
        const [u, w] = pot(x, y);
        const b = Kit.smooth(CX - 0.4 * R, CX + 0.1 * R, x);
        if (b <= 0) return [u, w];
        const dx = x - SX, dy = y - CY, r2 = dx * dx + dy * dy + 1;
        const f = b * M / (2 * Math.PI) / r2;
        return [u + f * dx, w + f * dy];
      };
      real.U = U; real.cyl = pot.cyl; real.inside = pot.inside;
      const seeds = [];
      for (let y = 302; y <= 996; y += 17) { if (Math.abs(y - CY) < 10) continue; seeds.push([-40, y]); }
      const opt = { x0: -60, x1: 1990, dt: 1 / 110, maxT: 14 };
      const pPot = Flow.paths(pot, seeds, opt), pReal = Flow.paths(real, seeds, opt);
      const PER = 9, TAIL = 0.13;
      const prng = k.rng(23), PH = seeds.map(() => Array.from({ length: PER }, (_, j) => (j + 0.15 + 0.7 * prng()) / PER));
      const pathT = pPot.map((p, i) => Math.max(p.T, pReal[i].T));
      const exited = pPot.map((p, i) => p.pts[(p.n - 1) * 3] > 1900 && pReal[i].pts[(pReal[i].n - 1) * 3] > 1900);

      // tracked particle (rides over the top)
      const trkSeed = [[140, CY - 22]];
      const tPot = Flow.paths(pot, trkSeed, { x0: -60, x1: 1990, dt: 1 / 400, maxT: 14 })[0];
      const tReal = Flow.paths(real, trkSeed, { x0: -60, x1: 1990, dt: 1 / 400, maxT: 14 })[0];
      const angOf = (x, y) => Math.atan2(CY - y, CX - x) / D2R;   // 0° = front stagnation, 90° = top
      const tauAt = (deg) => { for (let n = 0; n < tPot.n; n++) { const x = tPot.pts[n * 3], y = tPot.pts[n * 3 + 1]; if (x > CX - 2 * R && angOf(x, y) >= deg) return tPot.pts[n * 3 + 2]; } return tPot.T; };
      const tauShoulder = tauAt(72), tauSep = tauAt(SEP_DEG);
      const S_END = 3.3, U_END = tauSep + S_END;
      const lerp2 = (a, b, w) => [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w];
      const trkPos = (u, w) => {
        if (u <= tauSep) return lerp2(Flow.at(tPot, u), Flow.at(tReal, u), w);
        const s = u - tauSep, a = lerp2(Flow.at(tPot, tauSep), Flow.at(tReal, tauSep), w);
        // caught by a clockwise wake vortex: centre drifts downstream, orbit radius grows from 0
        const cxv = a[0] + 0.62 * U * s * Kit.smooth(0, 0.8, s) + 0.25 * R * Kit.smooth(0, 0.6, s);
        const cyv = a[1] + 0.48 * R * Kit.smooth(0, 1.2, s);
        const rho = 0.42 * R * (1 - Math.exp(-s * 2.2)), ph = -Math.PI / 2 + 4.2 * s;
        return [cxv + rho * Math.cos(ph) * Kit.smooth(0, 0.5, s), cyv + rho * Math.sin(ph) - 0.48 * R * Kit.smooth(0, 1.2, s) * (1 - Kit.smooth(0, 0.5, s)) * 0];
      };
      // pressure read-out along the tracker: Cp = 1 - (V/U)² before separation; after: base pressure, no recovery
      const CP_BASE = -0.85;
      const cpAt = (u) => {
        if (u <= tauSep) { const [x, y] = Flow.at(tPot, u); const s = Flow.speedAt(pot, x, y); return 1 - s * s; }
        const s = u - tauSep, [x, y] = Flow.at(tPot, tauSep), s0 = Flow.speedAt(pot, x, y), c0 = 1 - s0 * s0;
        return Kit.lerp(c0, CP_BASE, Kit.smooth(0, 0.7, s)) + 0.07 * Math.sin(4.2 * s * 2) * Kit.smooth(0.4, 1.2, s);
      };
      const gOf = (cp) => (cp >= 0 ? 0.95 * cp : -(1 - Math.exp(cp * 0.8)));       // dial position −1..1
      const DIAL = 130;                                                           // ±130° sweep
      // needle = damped spring driven by g(u), integrated once (deterministic lookup)
      const DU = 1 / 240, NG = Math.ceil(U_END / DU) + 2, ndl = new Float32Array(NG);
      { let n = gOf(cpAt(0)), v = 0; const om = 15, ze = 0.3;
        for (let i = 0; i < NG; i++) { ndl[i] = n; const g = gOf(cpAt(i * DU)); v += (om * om * (g - n) - 2 * ze * om * v) * DU; n += v * DU; } }
      const needleAt = (u) => { const f = Kit.clamp(u / DU, 0, NG - 1), i = Math.floor(f), j = Math.min(NG - 1, i + 1); return ndl[i] + (ndl[j] - ndl[i]) * (f - i); };
      let uStag = 0; { let best = -9; for (let u = 0; u < tauShoulder; u += 0.01) { const c = cpAt(u); if (c > best) { best = c; uStag = u; } } }

      // ---------------- layers ----------------
      const iris = k.el('div', 'iris', root);
      Object.assign(iris.style, { left: (CX - 2400) + 'px', top: (CY - 2400) + 'px' });
      const cv = k.canvas(root, 'cv'); cv.height = CH;
      const ctx = cv.getContext('2d');
      const tx = k.el('div', 'tx', root);
      const at = (el, x, y) => { el.style.left = x + 'px'; el.style.top = y + 'px'; return el; };
      const atR = (el, xr, y) => { el.style.right = (1920 - xr) + 'px'; el.style.top = y + 'px'; return el; };

      const kick = at(k.el('div', 'kicker', tx, 'Fizik · tek çubuk, üstten'), 122, 64);
      const H = [
        Kit.headline(k, tx, 'Çubuğun önünde su *{water}yavaşlar{/}*', { x: 120, y: 94, size: 60, width: 1150, cls: 'light' }),
        Kit.headline(k, tx, 'Durma noktasında basınç *{press}yükselir{/}*, tepede düşer', { x: 120, y: 94, size: 60, width: 1500, cls: 'light' }),
        Kit.headline(k, tx, 'Arka yüzde akış yüzeyden *kopar*', { x: 120, y: 94, size: 60, width: 1150, cls: 'light' }),
        Kit.headline(k, tx, 'İzde basınç *{press}geri gelmez{/}*: kayıp', { x: 120, y: 94, size: 60, width: 1150, cls: 'light' }),
      ];
      const C = [
        'Çizgi boyu ve rengi hızı gösterir: kısa ve koyu = yavaş, uzun ve beyaz = hızlı.',
        'Hız sıfıra inince hareket enerjisi basınca döner (≈ +ρV²/2). Tepede su hızlanır, basınç düşer.',
        `Sınır tabaka arka yüzü izleyemez: Re < 2×10<sup>5</sup> (bizde ${fT(N.chart.Re)}) için ≈ ${SEP_DEG}°'de ayrılır; arkada girdaplı iz oluşur.`,
        'Ön yüz yüksek, arka yüz düşük basınçta: fark çubuğu iter. Girdapların enerjisi sürtünmeyle ısıya döner.',
      ].map((h) => at(k.el('div', 'cap light', tx, h), 122, 176));

      const legend = k.el('div', 'legend', tx, 'yavaş <i></i> hızlı');
      const labSlow = atR(k.el('div', 'lab r w', tx, 'yavaşlıyor<small>önde sıkışan su</small>'), CX - R - 40, CY + 30);
      const labStag = atR(k.el('div', 'lab r p', tx, 'durma noktası<small>V → 0 · basınç ↑</small>'), CX - R - 40, CY + 30);
      const labTop = at(k.el('div', 'lab w', tx, 'tepe<small>hız ↑ · basınç ↓</small>'), CX + 70, CY - R - 92);
      const labSep = at(k.el('div', 'lab', tx, `ayrılma ≈ ${SEP_DEG}°<small>sınır tabaka kopar</small>`), CX + 40, CY - R - 112);
      const labWake = at(k.el('div', 'lab w', tx, 'girdaplı iz (wake)'), CX + 2.6 * R, CY + 1.55 * R);
      const labDrag = at(k.el('div', 'lab c', tx, 'form sürüklemesi<small>ön–arka basınç farkı</small>'), CX, CY + R + 34);
      const labHeat = at(k.el('div', 'lab', tx, 'girdap → ısı<small>viskoz sönüm</small>'), 1600, CY + 1.25 * R);
      labHeat.style.color = 'var(--hot-hi)';
      const verdict = k.el('div', 'verdict', tx, 'p<sub>giriş</sub> &gt; p<sub>çıkış</sub><small>manometre girişe dönmedi</small>');

      // ---------------- proxies ----------------
      const S = { cyl: 0.06, flow: 0, sep: 0, ringF: 0, ringR: 0, trkA: 0, u: 0, gA: 0, sepMk: 0, vortex: 0, heat: 0, signs: 0, drag: 0, loss: 0 };

      // ---------------- drawing ----------------
      const smooth = Kit.smooth;
      const ramp = Flow.ramp;
      const cpColor = (cp, a) => {   // pressure = purple: bright when high, deep when low
        const t = Kit.clamp((cp + 1.2) / 2.2);
        const r = Math.round(46 + (195 - 46) * t), g = Math.round(30 + (174 - 30) * t), b = Math.round(110 + (255 - 110) * t);
        return `rgba(${r},${g},${b},${a})`;
      };
      const cpSurf = (deg, w) => {   // displayed surface pressure: ideal front; real rear stays at base pressure
        const id = 1 - 4 * Math.sin(deg * D2R) ** 2;
        const rl = deg < 70 ? id : Kit.lerp(Math.max(id, -1.2), CP_BASE, smooth(70, 95, deg));
        return Kit.lerp(id, rl, w);
      };
      function drawGauge(gx, gy, nAng, alpha) {
        const RG = 92;
        ctx.save(); ctx.globalAlpha = alpha; ctx.translate(gx, gy);
        ctx.fillStyle = 'rgba(9,14,24,.93)'; ctx.beginPath(); ctx.arc(0, 0, RG, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(195,174,255,.85)'; ctx.lineWidth = 3; ctx.stroke();
        const toRad = (deg) => (deg - 90) * D2R;
        // scale band: low (left) deep → high (right) bright
        for (let a = -DIAL; a < DIAL; a += 5) {
          ctx.strokeStyle = cpColor(Kit.lerp(-1.2, 1, (a + DIAL) / (2 * DIAL)), 0.95); ctx.lineWidth = 8;
          ctx.beginPath(); ctx.arc(0, 0, RG - 13, toRad(a), toRad(a + 5.4)); ctx.stroke();
        }
        // loss wedge (inlet → current)
        if (S.loss > 0 && nAng < 0) {
          ctx.globalAlpha = alpha * S.loss; ctx.fillStyle = 'rgba(232,70,58,.38)';
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, RG - 20, toRad(nAng), toRad(0)); ctx.closePath(); ctx.fill();
          ctx.globalAlpha = alpha;
        }
        // ticks: inlet (0) and stagnation (+ρV²/2)
        const tick = (deg, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
          ctx.moveTo((RG - 4) * Math.cos(toRad(deg)), (RG - 4) * Math.sin(toRad(deg))); ctx.lineTo((RG - 24) * Math.cos(toRad(deg)), (RG - 24) * Math.sin(toRad(deg))); ctx.stroke(); };
        tick(0, '#FFFFFF', 3); tick(gOf(1) * DIAL, '#E8DEFF', 3);
        ctx.font = "600 15px 'Inter Tight'"; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(235,240,250,.9)';
        ctx.fillText('giriş', 0, -RG + 46);
        ctx.font = "600 15px 'Inter Tight'"; ctx.fillStyle = '#E8DEFF'; ctx.fillText('+ρV²/2', 20, 66);
        ctx.font = "700 20px 'Inter Tight'"; ctx.fillStyle = 'rgba(205,220,240,.75)'; ctx.fillText('−', -50, 52);
        // needle
        const na = toRad(nAng);
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-10 * Math.cos(na), -10 * Math.sin(na)); ctx.lineTo((RG - 18) * Math.cos(na), (RG - 18) * Math.sin(na)); ctx.stroke();
        ctx.fillStyle = '#C3AEFF'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.fill();
        ctx.restore();
      }

      function render(A) {
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.setLineDash([]); ctx.globalAlpha = 1; ctx.clearRect(0, 0, 1920, CH); ctx.setTransform(1, 0, 0, 1, 0, -CT);
        const w = S.sep;
        // --- wake vortices (behind particles), pure function of A
        if (S.vortex > 0.001) {
          const TS = 1.3, LIFE = 7.5, half = TS / 2, n1 = Math.floor(A / half), n0 = Math.floor((A - LIFE) / half);
          ctx.lineCap = 'round'; ctx.lineWidth = 2.6;
          for (let n = n0; n <= n1; n++) {
            const age = A - n * half; if (age < 0 || age > LIFE) continue;
            const sg = ((n % 2) + 2) % 2 ? 1 : -1;                     // -1 = upper (clockwise), +1 = lower
            const vx = CX + 1.3 * R + 0.42 * U * age, vy = CY + sg * R * (0.7 - 0.32 * smooth(0, 2.5, age));
            const Rv = R * (0.16 + 0.34 * smooth(0, 1.6, age));
            const rot = -sg * 3.4 * 4 * (1 - Math.exp(-age / 4));
            const a0 = S.vortex * smooth(0, 0.7, age) * (1 - smooth(LIFE - 2.5, LIFE, age));
            const hh = S.heat * smooth(1.5, LIFE - 1, age);
            const col = `${Math.round(127 + 128 * hh)},${Math.round(208 - 65 * hh)},${Math.round(255 - 161 * hh)}`;
            ctx.strokeStyle = `rgba(${col},.95)`;
            for (let q = 0; q < 16; q++) {
              const rf = 0.18 + 0.82 * ((q * 0.618034 + n * 0.37) % 1), ph = ((q * 0.7548777 + n * 0.131) % 1) * 6.2832;
              const ang = ph + rot * (1.25 - 0.75 * rf), len = 0.5 + 0.5 * (1 - rf);
              ctx.globalAlpha = a0 * (0.4 + 0.6 * (1 - rf));
              ctx.beginPath();
              for (let m = 0; m <= 6; m++) {               // short spiral arm trailing behind the rotation
                const f = m / 6, aa = ang + sg * len * (1 - f), rr = Rv * rf * (1 + 0.18 * (1 - f));
                const X = vx + rr * Math.cos(aa), Y = vy + rr * Math.sin(aa);
                m ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
              }
              ctx.stroke();
            }
          }
          ctx.globalAlpha = 1;
        }
        // --- flow particles
        if (S.flow > 0.001) {
          ctx.lineCap = 'round'; ctx.lineWidth = 2.4;
          for (let i = 0; i < pPot.length; i++) {
            const pa = pPot[i], pb = pReal[i], T = pathT[i];
            for (let j = 0; j < PER; j++) {
              const tau = (PH[i][j] * T + A) % T;
              const h = w <= 0 ? Flow.at(pa, tau) : w >= 1 ? Flow.at(pb, tau) : lerp2(Flow.at(pa, tau), Flow.at(pb, tau), w);
              const tb = Math.max(0, tau - TAIL);
              const t2 = w <= 0 ? Flow.at(pa, tb) : w >= 1 ? Flow.at(pb, tb) : lerp2(Flow.at(pa, tb), Flow.at(pb, tb), w);
              const sp = Math.hypot(h[0] - t2[0], h[1] - t2[1]) / Math.max(1e-3, Math.min(TAIL, tau)) / U;
              let e = Math.min(1, tau / 0.3); if (!exited[i]) e = Math.min(e, (T - tau) / 0.5);
              if (e <= 0) continue;
              ctx.globalAlpha = S.flow * e; ctx.strokeStyle = ramp(sp);
              ctx.beginPath(); ctx.moveTo(t2[0], t2[1]); ctx.lineTo(h[0], h[1]); ctx.stroke();
            }
          }
          ctx.globalAlpha = 1;
        }
        // --- cylinder (hot rod seen end-on)
        const rC = R * S.cyl;
        if (rC > 0.5) {
          const gl = 0.88 + 0.12 * Math.sin(A * 1.6);
          const halo = ctx.createRadialGradient(CX, CY, rC * 0.9, CX, CY, rC * 1.5);
          halo.addColorStop(0, `rgba(228,87,46,${0.28 * gl})`); halo.addColorStop(1, 'rgba(228,87,46,0)');
          ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(CX, CY, rC * 1.5, 0, 7); ctx.fill();
          const g = ctx.createRadialGradient(CX - rC * 0.35, CY - rC * 0.4, rC * 0.05, CX, CY, rC);
          g.addColorStop(0, `rgb(255,${Math.round(190 + 25 * gl)},${Math.round(140 + 25 * gl)})`); g.addColorStop(0.55, '#F0703F'); g.addColorStop(1, '#B23A17');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(CX, CY, rC, 0, 7); ctx.fill();
          ctx.strokeStyle = 'rgba(255,200,170,.35)'; ctx.lineWidth = 2; ctx.stroke();
        }
        // --- surface pressure ring
        if (S.ringF > 0 || S.ringR > 0) {
          ctx.lineWidth = 12; ctx.lineCap = 'butt';
          for (let d = 0; d < 360; d += 4) {
            const deg = d <= 180 ? d : 360 - d;
            const a = deg <= SEP_DEG ? S.ringF : S.ringR;
            if (a <= 0.001) continue;
            const cp = cpSurf(deg, w);
            ctx.strokeStyle = cpColor(cp, 0.95 * a);
            const a0 = Math.PI + (d <= 180 ? d : d) * D2R;        // start at the front (−x), sweep over the top
            ctx.beginPath(); ctx.arc(CX, CY, R + 9, Math.PI - d * D2R - 2.3 * D2R, Math.PI - d * D2R + 2.3 * D2R); ctx.stroke();
            void a0;
          }
        }
        // --- separation markers + 80° angle
        if (S.sepMk > 0) {
          ctx.globalAlpha = S.sepMk;
          const sx = CX - R * Math.cos(SEP_DEG * D2R), syT = CY - R * Math.sin(SEP_DEG * D2R), syB = CY + R * Math.sin(SEP_DEG * D2R);
          ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(240,246,255,.75)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(CX - R - 40, CY); ctx.lineTo(CX, CY); ctx.lineTo(sx, syT); ctx.stroke(); ctx.setLineDash([]);
          ctx.strokeStyle = '#FFD98A'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(CX, CY, 58, Math.PI, Math.PI + SEP_DEG * D2R * S.sepMk); ctx.stroke();
          ctx.font = "700 24px 'JetBrains Mono'"; ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(12,20,32,.85)'; ctx.beginPath(); ctx.roundRect(CX - 100, CY - 98, 64, 34, 8); ctx.fill();
          ctx.fillStyle = '#FFD98A'; ctx.fillText(`${SEP_DEG}°`, CX - 68, CY - 73);
          for (const sy of [syT, syB]) { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(sx, sy, 7, 0, 7); ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy, 13 + 4 * Math.sin(A * 4), 0, 7); ctx.stroke(); }
          ctx.globalAlpha = 1;
        }
        // --- + / − signs and form drag arrow
        if (S.signs > 0) {
          ctx.globalAlpha = S.signs; ctx.font = "700 34px 'Inter Tight'"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          for (const d of [-36, -18, 0, 18, 36]) { const a = Math.PI + d * D2R; ctx.fillStyle = '#E8DEFF'; ctx.fillText('+', CX + (R + 36) * Math.cos(a), CY + (R + 36) * Math.sin(a)); }
          for (const d of [-30, -15, 0, 15, 30]) { const a = d * D2R; ctx.fillStyle = '#9C86E8'; ctx.fillText('−', CX + (R + 34) * Math.cos(a), CY + (R + 34) * Math.sin(a)); }
          ctx.textBaseline = 'alphabetic'; ctx.globalAlpha = 1;
        }
        if (S.drag > 0) {
          const L = 150 * S.drag, x0 = CX - 70;
          ctx.globalAlpha = Math.min(1, S.drag * 2);
          ctx.strokeStyle = 'rgba(20,10,30,.55)'; ctx.lineWidth = 16; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(x0, CY); ctx.lineTo(x0 + L, CY); ctx.stroke();
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9;
          ctx.beginPath(); ctx.moveTo(x0, CY); ctx.lineTo(x0 + L, CY); ctx.stroke();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(x0 + L + 30, CY); ctx.lineTo(x0 + L - 4, CY - 22); ctx.lineTo(x0 + L - 4, CY + 22); ctx.closePath(); ctx.fill();
          ctx.globalAlpha = 1;
        }
        // --- tracked particle + gauge
        if (S.trkA > 0.001) {
          const [px, py] = trkPos(S.u, w);
          ctx.globalAlpha = S.trkA;
          ctx.fillStyle = 'rgba(195,174,255,.25)'; ctx.beginPath(); ctx.arc(px, py, 16 + 3 * Math.sin(A * 5), 0, 7); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px, py, 8, 0, 7); ctx.fill();
          ctx.strokeStyle = '#C3AEFF'; ctx.lineWidth = 3; ctx.stroke();
          const gx = px - 80, gy = Math.max(CT + 104, py - 196);
          ctx.setLineDash([4, 5]); ctx.strokeStyle = 'rgba(195,174,255,.8)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(gx + 24, gy + 88); ctx.lineTo(px - 6, py - 8); ctx.stroke(); ctx.setLineDash([]);
          ctx.globalAlpha = 1;
          if (S.gA > 0.001) drawGauge(gx, gy, Kit.clamp(needleAt(S.u), -1.08, 1.08) * DIAL, S.gA * S.trkA);
        }
      }

      // ---------------- timeline ----------------
      const allLabs = [kick, legend, labSlow, labStag, labTop, labSep, labWake, labDrag, labHeat, verdict, ...C];
      tl.set(allLabs, { opacity: 0 }, 0);
      H.forEach((h) => tl.set(h.words, { yPercent: 115 }, 0));
      // b0 — iris: zoom into one rod (covers S1), flow starts
      tl.fromTo(iris, { scale: 0.004 }, { scale: 1, duration: 1.1, ease: 'power3.in' }, 0);
      tl.to(S, { cyl: 1, duration: 1.4, ease: 'expo.inOut' }, 0.1);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.9 }), null, 0.05);
      tl.to(S, { flow: 1, duration: 1.2, ease: 'power1.out' }, 1.0);
      tl.call(k.sfx('bubbles', { gain: 0.35 }), null, 1.1);
      tl.fromTo(kick, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 1.0);
      Kit.rise(tl, H[0].words, 1.1);
      tl.fromTo(C[0], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 1.8);
      tl.fromTo(legend, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 2.2);
      tl.fromTo(labSlow, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 2.6);
      tl.call(k.source('Çengel & Ghajar, Bölüm 7-3 (silindir üzerinde akış)'), null, 1.1);
      tl.addLabel('b0', 4.0);

      // b1 — tracker + gauge: stagnation spike, shoulder drop
      const B0 = 4.0;
      Kit.sink(tl, H[0].words, B0 + 0.05);
      tl.to([C[0], labSlow, legend], { opacity: 0, duration: 0.35 }, B0 + 0.05);
      Kit.rise(tl, H[1].words, B0 + 0.5);
      tl.fromTo(C[1], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B0 + 1.0);
      tl.to(S, { trkA: 1, gA: 1, duration: 0.5, ease: 'power2.out' }, B0 + 0.4);
      tl.call(k.sfx('pop', { gain: 0.5 }), null, B0 + 0.45);
      const TRK0 = B0 + 0.9;
      tl.to(S, { u: tauShoulder, duration: tauShoulder, ease: 'none' }, TRK0);
      tl.call(k.sfx('boing', { gain: 0.6 }), null, TRK0 + uStag - 0.15);
      tl.to(S, { ringF: 1, duration: 0.6, ease: 'power2.out' }, TRK0 + uStag - 0.3);
      tl.fromTo(labStag, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, TRK0 + uStag - 0.2);
      tl.fromTo(labTop, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, TRK0 + tauShoulder - 0.5);
      tl.call(k.sfx('drop', { gain: 0.5 }), null, TRK0 + tauShoulder - 0.4);
      tl.addLabel('b1', TRK0 + tauShoulder + 0.9);

      // b2 — separation: the ideal flow tears off, wake vortices roll up
      const B1 = TRK0 + tauShoulder + 0.9;
      Kit.sink(tl, H[1].words, B1 + 0.05);
      tl.to([C[1], labTop, labStag], { opacity: 0, duration: 0.35 }, B1 + 0.05);
      tl.to(S, { gA: 0.35, duration: 0.4 }, B1 + 0.05);
      Kit.rise(tl, H[2].words, B1 + 0.5);
      tl.to(S, { sep: 1, duration: 1.8, ease: 'power2.inOut' }, B1 + 0.6);
      tl.call(k.sfx('crack', { gain: 0.55 }), null, B1 + 0.7);
      tl.to(S, { vortex: 1, duration: 1.6, ease: 'power1.out' }, B1 + 1.2);
      tl.to(S, { ringR: 1, duration: 0.8, ease: 'power2.out' }, B1 + 1.6);
      tl.to(S, { sepMk: 1, duration: 0.9, ease: 'power2.out' }, B1 + 1.4);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B1 + 1.5);
      tl.fromTo(labSep, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, B1 + 1.9);
      tl.fromTo(labWake, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, B1 + 2.3);
      tl.call(k.sfx('swell', { gain: 0.4 }), null, B1 + 2.0);
      tl.fromTo(C[2], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B1 + 1.2);
      tl.addLabel('b2', B1 + 3.6);

      // b3 — the tracker enters the wake: the needle does not come back
      const B2 = B1 + 3.6;
      Kit.sink(tl, H[2].words, B2 + 0.05);
      tl.to([C[2], labSep], { opacity: 0, duration: 0.35 }, B2 + 0.05);
      tl.to(S, { sepMk: 0, duration: 0.4 }, B2 + 0.05);
      Kit.rise(tl, H[3].words, B2 + 0.5);
      tl.to(S, { gA: 1, duration: 0.4 }, B2 + 0.3);
      tl.to(S, { u: U_END, duration: U_END - tauShoulder, ease: 'power1.inOut' }, B2 + 0.6);
      tl.call(k.sfx('drop', { gain: 0.45, rate: 0.8 }), null, B2 + 0.6 + (tauSep - tauShoulder) + 0.2);
      tl.fromTo(C[3], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B2 + 1.0);
      const B3a = B2 + 0.6 + (U_END - tauShoulder);
      tl.to(S, { signs: 1, duration: 0.6, ease: 'power2.out' }, B2 + 1.4);
      tl.to(S, { drag: 1, duration: 0.8, ease: 'back.out(1.6)' }, B2 + 2.0);
      tl.call(k.sfx('thud', { gain: 0.55 }), null, B2 + 2.05);
      tl.fromTo(labDrag, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, B2 + 2.3);
      tl.to(S, { heat: 1, duration: 2.0, ease: 'power1.inOut' }, B2 + 2.2);
      tl.to(labWake, { opacity: 0, duration: 0.4 }, B2 + 2.2);
      tl.fromTo(labHeat, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, B2 + 2.8);
      tl.to(S, { loss: 1, duration: 0.6, ease: 'power2.out' }, B3a - 0.2);
      tl.call(k.sfx('stamp', { gain: 0.55 }), null, B3a);
      tl.fromTo(verdict, { opacity: 0, scale: 0.85, transformOrigin: '0% 50%' }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)' }, B3a);
      tl.addLabel('b3', B3a + 1.2);

      // verdict sits right of the gauge's final position
      const pEnd = trkPos(U_END, 1);
      const gEndY = Math.max(CT + 104, pEnd[1] - 196);
      at(verdict, pEnd[0] + 64, gEndY - 50);

      return { tl, ambient(A) { render(A); } };
    },
  });
})();
