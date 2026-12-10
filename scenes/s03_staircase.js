/* S3 — Her sıra bir basamak. Kanal şeridi (6 sıra) + altında p(x): testere dişi → ortalama → merdiven.
   Sonra kamera geri kaçar: 206 basamak; pompa = asansör suyu ΔP kadar geri yükseltir.
   Basamak yüksekliğinin değeri burada YOK ("?"); S8'de açıklanır. Canvas = saf (tl proxy, ambient t) fonksiyonu. */
(() => {
  const N = window.NUM, R = N.res;
  const NL = R.NL;
  const fT = (v, d = 0) => Kit.tr(v, d);

  Deck.scene({
    id: 'staircase', title: 'Her sıra bir basamak', speaker: '', music: 'act1', hud: 'light', step: 0,
    holds: [7, 8, 11],
    chain: [0],
    notes: [
      'Şimdi bir su parçacığını kanal boyunca izleyip basıncını alttaki grafiğe yazalım. Parçacık bir sıranın iki çubuğu arasındaki geçitten geçerken hızlanır ve basıncı keskin biçimde düşer; çubuğun arkasında kısmen toparlanır ama hiçbir zaman bir önceki seviyeye dönmez. Sonuç bir testere dişi: her sıra sonunda basınç bir öncekinden biraz daha düşük.',
      'Dişlerin içindeki ayrıntıyı ortalarsak geriye bir merdiven kalır. Bütün sıralar aynı geometriye sahip ve su her sırada aynı hızla geçiyor; bu yüzden her basamak aynı yükseklikte. Bu yükseklik, yani bir sıranın kaybı, şimdilik soru işareti: değerini 5. adımda hesaplayacağız.',
      `Bizim demette ${NL} sıra var, yani ${NL} eşit basamak. Toplam düşüş ΔP = (bir sıranın kaybı) × N_L. Pompa bir asansör gibi suyu bu ΔP kadar geri yükseltir; harcadığı güç de buradan gelecek. Peki bir basamağın yüksekliğini ne belirler? Geçitteki hız (adım 1), hareket enerjisi ölçeği (adım 2) ve şekil katsayıları f ve χ (adım 3–4).`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-staircase');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-staircase .band { left: 0; width: 1920px; height: 124px; will-change: transform;
          background: linear-gradient(180deg, #0D1622, #0B131E); }
        .s-staircase .band .ed { position: absolute; left: -4px; top: 0; width: 8px; height: 100%; background: rgba(195,174,255,.85); box-shadow: 0 0 30px 8px rgba(143,107,242,.45); }
        .s-staircase canvas.cv { left: 0; top: 270px; width: 1920px; height: 740px; pointer-events: none; }
        .s-staircase .tx { left: 0; top: 0; width: 1920px; height: 1080px; pointer-events: none; }
        .s-staircase .tx > * { position: absolute; }
        .s-staircase .kicker { color: var(--press-hi); }
        .s-staircase .headline em .wm:last-child { padding-right: .16em !important; }
        .s-staircase .cap { width: 1180px; font-size: 28px; }
        .s-staircase .lab { font: 600 24px/1.2 var(--mono); color: rgba(240,246,255,.94); white-space: nowrap; text-shadow: 0 2px 12px rgba(5,10,18,.95); }
        .s-staircase .lab small { display: block; font: 500 17px/1.35 var(--mono); color: rgba(205,220,240,.7); letter-spacing: .04em; }
        .s-staircase .lab.r { text-align: right; }
        .s-staircase .q { font: 700 96px/0.9 var(--display); color: var(--press-hi); text-align: right; text-shadow: 0 2px 16px rgba(5,10,18,.9); }
        .s-staircase .q small { display: block; font: 500 18px/1.4 var(--mono); color: rgba(205,220,240,.75); margin-top: 6px; }
        .s-staircase .cnt { font: 700 132px/0.9 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; letter-spacing: -.03em; color: #F4F7FB; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .s-staircase .cnt small { display: inline-block; font: 600 22px/1 var(--mono); letter-spacing: .08em; color: rgba(205,220,240,.75); margin-left: 18px; vertical-align: .3em; }
        .s-staircase .eqn { font-size: 60px; color: #F4F7FB; white-space: nowrap; }
        .s-staircase .eqn sub { font-size: .55em; vertical-align: -.25em; }
        .s-staircase .tm { display: inline-block; position: relative; }
        .s-staircase .tm .tg { position: absolute; left: 50%; top: 100%; transform: translateX(-50%); margin-top: 0;
          font: 500 16px/1 var(--mono); letter-spacing: .04em; color: rgba(205,220,240,.65); white-space: nowrap; }
        .s-staircase .pump { color: var(--power); } .s-staircase .pump small { color: rgba(255,217,138,.75); }
        .s-staircase .dp { font: 700 76px/0.95 var(--display); color: var(--press-hi); text-align: right; text-shadow: 0 2px 16px rgba(5,10,18,.9); }
        .s-staircase .dp small { display: block; font: 500 18px/1.4 var(--mono); color: rgba(205,220,240,.75); }
      `;

      // ---------------- layout constants ----------------
      const CT = 270, CHh = 740;
      const GX0 = 200, PY0 = 500, AXX = 168, AXY = 962, STRIP = 340;
      const W0 = 230, H0 = 60, W1 = 1480 / NL, H1 = 420 / NL;       // px per row / per step: 6-row view → whole bank
      const SHAFT_X = GX0 + NL * W1 + 72, SHAFT_W = 64;

      // proxies
      const S = { lens: 0, strip: 0, axes: 0, draw: 0, probe: 0, guides: 0, avg: 0, morph: 0, brk: 0, z: 0, more: 0, shaft: 0, lift: 0, fill: 0 };
      const cam = () => {
        const e = S.z;
        return { W: Math.exp(Kit.lerp(Math.log(W0), Math.log(W1), e)), H: Math.exp(Kit.lerp(Math.log(H0), Math.log(H1), e)) };
      };
      // drop (in steps) at row coordinate u
      const sm = Kit.smooth;
      const saw = (x) => (x < 0.5 ? 0.1 * (x / 0.5) + 1.7 * sm(0.36, 0.5, x) ** 2 : 1 + 0.8 * Math.exp(-(x - 0.5) / 0.11));
      const stair = (x) => sm(0.488, 0.512, x);
      const drop = (u, m) => { const n = Math.floor(u), x = u - n; return n + Kit.lerp(saw(x), stair(x), m); };

      // ---------------- layers ----------------
      const bands = Array.from({ length: 9 }, (_, i) => { const b = k.el('div', 'band', root); b.style.top = (i * 120 - 2) + 'px'; k.el('div', 'ed', b); return b; });
      const cv = k.canvas(root, 'cv'); cv.height = CHh;
      const ctx = cv.getContext('2d');
      const tx = k.el('div', 'tx', root);
      const at = (el, x, y) => { el.style.left = x + 'px'; el.style.top = y + 'px'; return el; };
      const atR = (el, xr, y) => { el.style.right = (1920 - xr) + 'px'; el.style.top = y + 'px'; return el; };

      const kick = at(k.el('div', 'kicker', tx, 'Fizik · sıra sıra'), 122, 64);
      const H = [
        Kit.headline(k, tx, 'Her sıra basıncı biraz *{press}düşürür{/}*', { x: 120, y: 94, size: 60, width: 1300, cls: 'light' }),
        Kit.headline(k, tx, 'Ortalamaya bakınca: eşit *{press}basamaklar{/}*', { x: 120, y: 94, size: 60, width: 1300, cls: 'light' }),
        Kit.headline(k, tx, `${NL} basamak: toplam düşüş *{press}ΔP{/}*`, { x: 120, y: 94, size: 60, width: 1300, cls: 'light' }),
      ];
      const C = [
        'Geçitte basınç keskin düşer, çubuğun arkasında kısmen toparlanır; ama her sıra bir öncekinden aşağıda biter.',
        'Her sıra aynı geometri, aynı hız: her basamak aynı yükseklikte. Değerini 5. adımda bulacağız.',
        'Pompa bir asansör gibi suyu ΔP kadar geri yükseltir. Basamak yüksekliğini ne belirler? Hız, ölçek, şekil.',
      ].map((h) => at(k.el('div', 'cap light', tx, h), 122, 176));

      const labP = atR(k.el('div', 'lab r', tx, 'p'), AXX - 14, PY0 - 70); labP.style.fontSize = '30px'; labP.style.color = 'var(--press-hi)';
      const labIn = atR(k.el('div', 'lab r', tx, '<small>giriş</small>'), AXX - 12, PY0 - 14);
      const labX = atR(k.el('div', 'lab r', tx, '<small>x · akış yönü →</small>'), 1780, AXY + 10);
      const qx = GX0 + 2.5 * W0, qy = PY0 + 2 * H0;
      const labQ = at(k.el('div', 'q', tx, '?<small>bir sıranın kaybı</small>'), qx + 40, qy + H0 - 128);
      labQ.style.textAlign = 'left';
      const cnt = at(k.el('div', 'cnt', tx, `<span class="n">6</span><small>sıra = basamak</small>`), 226, 650);
      const cntN = cnt.querySelector('.n');
      const eq = at(k.el('div', 'eqn', tx,
        `<span class="tm press">ΔP</span> <span class="tm">=</span> <span class="tm press">?<span class="tg">bir sıra</span></span> <span class="tm">×</span> <span class="tm">${NL}<span class="tg">N<sub>L</sub> · tahta</span></span>`), 230, 820);
      const eqT = eq.querySelectorAll(':scope > .tm');
      const labPump = atR(k.el('div', 'lab r pump', tx, 'pompa = asansör<small>suyu ΔP kadar geri yükseltir</small>'), SHAFT_X - 26, PY0 + 6);
      const labLens = at(k.el('div', 'lab', tx, '<small>yakından: hâlâ basamak</small>'), 1110, 470);
      const labDP = atR(k.el('div', 'dp', tx, 'ΔP<small>toplam düşüş</small>'), SHAFT_X - 26, PY0 + 140);

      // ---------------- drawing ----------------
      const prng = k.rng(5);
      const parts = Array.from({ length: 80 }, () => { const s = prng() < 0.5 ? -1 : 1; return { x0: prng() * 1990, off: s * (14 + 24 * prng()), sp: 0.85 + 0.3 * prng() }; });
      function curvePath(c, u0, u1, m, close) {
        const X = (u) => GX0 + u * c.W, Y = (u) => PY0 + drop(u, m) * c.H;
        ctx.beginPath();
        if (m >= 0.999) {          // exact staircase corners
          const n0 = Math.floor(u0);
          ctx.moveTo(X(u0), PY0 + (n0 + (u0 - n0 >= 0.5 ? 1 : 0)) * c.H);
          for (let n = n0; n < u1; n++) {
            const xm = n + 0.5;
            if (xm > u0 && xm < u1) { ctx.lineTo(X(xm), PY0 + n * c.H); ctx.lineTo(X(xm), PY0 + (n + 1) * c.H); }
            const xe = Math.min(u1, n + 1);
            ctx.lineTo(X(xe), PY0 + (xe - n >= 0.5 ? n + 1 : n) * c.H);
          }
        } else {
          const per = Math.max(4, Math.min(72, Math.round(c.W / 3)));
          const ns = Math.max(2, Math.ceil((u1 - u0) * per));
          for (let s = 0; s <= ns; s++) { const u = u0 + (u1 - u0) * s / ns; s ? ctx.lineTo(X(u), Y(u)) : ctx.moveTo(X(u), Y(u)); }
        }
        if (close) { ctx.lineTo(X(u1), AXY); ctx.lineTo(X(u0), AXY); ctx.closePath(); }
      }
      function render(A) {
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.setLineDash([]); ctx.globalAlpha = 1; ctx.clearRect(0, 0, 1920, CHh); ctx.setTransform(1, 0, 0, 1, 0, -CT);
        const c = cam();
        const rowsVis = Math.min(NL, Math.ceil((1960 - GX0) / c.W));
        const uEnd6 = Math.min(6, S.draw);
        // --- channel strip: walls, rods, particles
        if (S.strip > 0) {
          ctx.globalAlpha = S.strip * 0.5; ctx.setLineDash([10, 9]); ctx.strokeStyle = 'rgba(200,225,255,.6)'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(0, STRIP - 44); ctx.lineTo(1920, STRIP - 44); ctx.moveTo(0, STRIP + 44); ctx.lineTo(1920, STRIP + 44); ctx.stroke(); ctx.setLineDash([]);
          const rr = Kit.clamp(c.W * 0.07, 1.4, 16);
          for (let i = 0; i < rowsVis; i++) {
            const x = GX0 + (i + 0.5) * c.W, a = i < 6 ? 1 : S.more;
            if (a <= 0.01) continue;
            ctx.globalAlpha = S.strip * a;
            if (rr > 5) {
              const g = ctx.createRadialGradient(x - rr * 0.3, STRIP - rr * 0.3, 0, x, STRIP, rr);
              g.addColorStop(0, '#FFD3B0'); g.addColorStop(1, '#E4572E');
              ctx.fillStyle = 'rgba(228,87,46,.18)'; ctx.beginPath(); ctx.arc(x, STRIP, rr * 2, 0, 7); ctx.fill();
              ctx.fillStyle = g;
            } else ctx.fillStyle = '#F0703F';
            ctx.beginPath(); ctx.arc(x, STRIP, rr, 0, 7); ctx.fill();
          }
          ctx.lineCap = 'round'; ctx.lineWidth = 2.4; ctx.strokeStyle = 'rgba(127,208,255,.9)';
          const amp = Math.min(1, c.W / W0);
          for (const q of parts) {
            const x = ((q.x0 + A * 150 * q.sp) % 1990) - 40;
            const yOf = (xx) => { let y = STRIP + q.off; const u = (xx - GX0) / c.W, cc = Math.floor(u) + 0.5, dx = (u - cc) * c.W;
              if (u > 0 && u < rowsVis) y += Math.sign(q.off) * 11 * amp * Math.exp(-((dx / 30) ** 2)); return y; };
            ctx.globalAlpha = S.strip * 0.85;
            ctx.beginPath(); ctx.moveTo(x - 18, yOf(x - 18)); ctx.lineTo(x - 9, yOf(x - 9)); ctx.lineTo(x, yOf(x)); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
        // --- guides from rods down to the graph
        if (S.guides > 0) {
          ctx.globalAlpha = S.guides * 0.4 * (1 - S.z); ctx.setLineDash([3, 7]); ctx.strokeStyle = 'rgba(240,160,110,.8)'; ctx.lineWidth = 1.5;
          for (let i = 0; i < 6; i++) { const x = GX0 + (i + 0.5) * c.W; ctx.beginPath(); ctx.moveTo(x, STRIP + 24); ctx.lineTo(x, AXY); ctx.stroke(); }
          ctx.setLineDash([]); ctx.globalAlpha = 1;
        }
        // --- axes
        if (S.axes > 0) {
          const a = S.axes;
          ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(230,238,250,.7)'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(AXX, AXY); ctx.lineTo(AXX, Kit.lerp(AXY, PY0 - 70, a)); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(AXX, AXY); ctx.lineTo(Kit.lerp(AXX, 1790, a), AXY); ctx.stroke();
          ctx.fillStyle = 'rgba(230,238,250,.8)';
          ctx.beginPath(); ctx.moveTo(AXX - 8, PY0 - 58); ctx.lineTo(AXX, PY0 - 74); ctx.lineTo(AXX + 8, PY0 - 58); ctx.fill();
          // inlet level
          ctx.setLineDash([6, 8]); ctx.strokeStyle = 'rgba(195,174,255,.35)'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(AXX, PY0); ctx.lineTo(1790, PY0); ctx.stroke(); ctx.setLineDash([]);
          // row ticks
          ctx.font = "500 16px 'JetBrains Mono'"; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(205,220,240,.65)';
          ctx.globalAlpha = a * (1 - sm(0, 0.25, S.z));
          for (let i = 0; i < 6; i++) ctx.fillText(`${i + 1}. sıra`, GX0 + (i + 0.5) * c.W, AXY + 26);
          ctx.globalAlpha = 1;
        }
        // --- p(x)
        if (S.draw > 0) {
          const m = S.morph;
          // fill under
          ctx.globalAlpha = S.fill; ctx.fillStyle = 'rgba(143,107,242,.10)';
          curvePath(c, 0, uEnd6, m, true); ctx.fill();
          if (S.more > 0) { ctx.globalAlpha = S.fill * S.more; curvePath(c, 6, rowsVis, m, true); ctx.fill(); }
          ctx.globalAlpha = 1;
          // averages (dashed treads)
          if (S.avg > 0 && m < 1) {
            ctx.globalAlpha = S.avg * (1 - m); ctx.setLineDash([8, 7]); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2;
            curvePath(c, 0, 6, 1, false); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
          }
          ctx.lineJoin = 'round'; ctx.lineCap = 'round';
          ctx.strokeStyle = 'rgba(143,107,242,.35)'; ctx.lineWidth = 10; curvePath(c, 0, uEnd6, m, false); ctx.stroke();
          ctx.strokeStyle = '#C3AEFF'; ctx.lineWidth = 3.6; ctx.stroke();
          if (S.more > 0 && rowsVis > 6) {
            ctx.globalAlpha = S.more;
            ctx.strokeStyle = 'rgba(143,107,242,.35)'; ctx.lineWidth = 8; curvePath(c, 6, rowsVis, m, false); ctx.stroke();
            ctx.strokeStyle = '#C3AEFF'; ctx.lineWidth = Kit.lerp(3.6, 2.4, S.z); ctx.stroke();
            ctx.globalAlpha = 1;
          }
          // probe: the traced parcel
          if (S.probe > 0 && S.draw < 6) {
            const u = S.draw, x = GX0 + u * c.W, y = PY0 + drop(u, m) * c.H;
            ctx.globalAlpha = S.probe;
            ctx.setLineDash([4, 6]); ctx.strokeStyle = 'rgba(195,174,255,.7)'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(x, STRIP + 46); ctx.lineTo(x, y - 12); ctx.stroke(); ctx.setLineDash([]);
            const yp = STRIP - 30;
            ctx.fillStyle = 'rgba(127,208,255,.3)'; ctx.beginPath(); ctx.arc(x, yp, 15, 0, 7); ctx.fill();
            ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, yp, 7, 0, 7); ctx.fill();
            ctx.fillStyle = '#C3AEFF'; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
            ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.5; ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
        // --- equal-step brackets (all identical), the 3rd one gets the "?"
        if (S.brk > 0) {
          for (let i = 0; i < 6; i++) {
            const x = GX0 + (i + 0.5) * c.W + 14, y0 = PY0 + i * c.H, y1 = y0 + c.H;
            const a = i === 2 ? 1 : 0.7;
            ctx.globalAlpha = S.brk * a * (1 - S.z); ctx.strokeStyle = i === 2 ? '#FFFFFF' : 'rgba(195,174,255,.95)'; ctx.lineWidth = i === 2 ? 3.5 : 2.5;
            ctx.beginPath(); ctx.moveTo(x, y0 + 4); ctx.lineTo(x + 10, y0 + 4); ctx.lineTo(x + 10, y1 - 6); ctx.lineTo(x, y1 - 6); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
        // --- magnifier: zoomed out, every row is still a step
        if (S.lens > 0) {
          const LX = 1000, LY = 556, LR = 96, Z = 7.5, uc = (LX - GX0) / W1, ly = PY0 + uc * H1;
          ctx.globalAlpha = S.lens;
          ctx.strokeStyle = 'rgba(232,222,255,.75)'; ctx.lineWidth = 2; ctx.setLineDash([4, 5]);
          ctx.beginPath(); ctx.moveTo(LX, LY + LR); ctx.lineTo(LX, ly - 6); ctx.stroke(); ctx.setLineDash([]);
          ctx.save(); ctx.beginPath(); ctx.arc(LX, LY, LR * S.lens, 0, 7); ctx.fillStyle = 'rgba(14,20,34,.96)'; ctx.fill(); ctx.clip();
          const cz = { W: W1 * Z, H: H1 * Z };
          ctx.translate(LX - (GX0 + uc * cz.W), LY - (PY0 + uc * cz.H));
          ctx.fillStyle = 'rgba(143,107,242,.16)'; curvePath(cz, uc - 3, uc + 3, 1, false);
          ctx.lineTo(GX0 + (uc + 3) * cz.W, PY0 + (uc + 9) * cz.H); ctx.lineTo(GX0 + (uc - 3) * cz.W, PY0 + (uc + 9) * cz.H); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#C3AEFF'; ctx.lineWidth = 3.4; ctx.lineJoin = 'miter'; curvePath(cz, uc - 3, uc + 3, 1, false); ctx.stroke();
          ctx.restore();
          ctx.strokeStyle = '#E8DEFF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(LX, LY, LR * S.lens, 0, 7); ctx.stroke();
          ctx.globalAlpha = 1;
        }
        // --- elevator (pump)
        if (S.shaft > 0) {
          const top = PY0, bot = PY0 + NL * H1, xs = SHAFT_X;
          ctx.globalAlpha = S.shaft;
          ctx.fillStyle = 'rgba(242,179,61,.07)'; ctx.fillRect(xs, top - 70, SHAFT_W, bot - top + 90);
          ctx.strokeStyle = 'rgba(242,179,61,.75)'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(xs, top - 70); ctx.lineTo(xs, bot + 20); ctx.moveTo(xs + SHAFT_W, top - 70); ctx.lineTo(xs + SHAFT_W, bot + 20); ctx.stroke();
          // landing levels
          ctx.setLineDash([5, 6]); ctx.strokeStyle = 'rgba(195,174,255,.6)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(xs - 70, bot); ctx.lineTo(xs, bot); ctx.moveTo(GX0 + NL * W1, top); ctx.lineTo(xs, top); ctx.stroke(); ctx.setLineDash([]);
          // car
          const ch = 58, cy = Kit.lerp(bot - ch, top - ch, S.lift);
          ctx.strokeStyle = 'rgba(255,217,138,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xs + SHAFT_W / 2, top - 70); ctx.lineTo(xs + SHAFT_W / 2, cy); ctx.stroke();
          ctx.fillStyle = 'rgba(12,20,32,.95)'; ctx.fillRect(xs + 5, cy, SHAFT_W - 10, ch);
          const wv = 3 * Math.sin(A * 4);
          ctx.fillStyle = '#2E8FD8';
          ctx.beginPath(); ctx.moveTo(xs + 8, cy + 22 + wv); ctx.quadraticCurveTo(xs + SHAFT_W / 2, cy + 22 - wv, xs + SHAFT_W - 8, cy + 22 + wv);
          ctx.lineTo(xs + SHAFT_W - 8, cy + ch - 4); ctx.lineTo(xs + 8, cy + ch - 4); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#F2B33D'; ctx.lineWidth = 3.5; ctx.strokeRect(xs + 5, cy, SHAFT_W - 10, ch);
          // up arrow beside the shaft
          if (S.lift > 0.02) {
            const ya = Kit.lerp(bot - 20, top + 30, S.lift);
            ctx.strokeStyle = '#F2B33D'; ctx.lineWidth = 4; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(xs + SHAFT_W + 26, bot - 10); ctx.lineTo(xs + SHAFT_W + 26, ya); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(xs + SHAFT_W + 14, ya + 14); ctx.lineTo(xs + SHAFT_W + 26, ya); ctx.lineTo(xs + SHAFT_W + 38, ya + 14); ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      }

      // ---------------- timeline ----------------
      const all = [labLens, kick, labP, labIn, labX, labQ, cnt, eq, labPump, labDP, ...C];
      tl.set(all, { opacity: 0 }, 0);
      H.forEach((h) => tl.set(h.words, { yPercent: 115 }, 0));
      // b0 — staircase wipe covers S2, strip + axes, then the parcel draws p(x)
      tl.fromTo(bands, { xPercent: 101 }, { xPercent: 0, duration: 0.75, ease: 'power3.out', stagger: 0.055 }, 0);
      tl.fromTo(bands.map((b) => b.firstChild), { opacity: 1 }, { opacity: 0, duration: 0.4, stagger: 0.055 }, 0.55);
      tl.call(k.sfx('whoosh', { gain: 0.6, rate: 1.2 }), null, 0.02);
      tl.fromTo(kick, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 0.9);
      Kit.rise(tl, H[0].words, 0.95);
      tl.to(S, { strip: 1, duration: 0.8, ease: 'power2.out' }, 1.0);
      tl.to(S, { axes: 1, duration: 0.9, ease: 'power3.out' }, 1.3);
      tl.to(S, { guides: 1, duration: 0.6 }, 1.6);
      tl.fromTo([labP, labIn, labX], { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.1 }, 1.7);
      tl.to(S, { probe: 1, fill: 1, duration: 0.3 }, 2.0);
      tl.fromTo(S, { draw: 0 }, { draw: 6, duration: 3.6, ease: 'none', immediateRender: false }, 2.1);
      [0, 2, 4].forEach((i) => tl.call(k.sfx('drop', { gain: 0.35, rate: 1 + i * 0.08 }), null, 2.1 + (i + 0.5) * 0.6));
      tl.to(S, { probe: 0, duration: 0.3 }, 5.7);
      tl.fromTo(C[0], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 2.4);
      tl.call(k.source('Çengel & Ghajar, Bölüm 7-6 (boru demetleri)'), null, 1.0);
      tl.addLabel('b0', 6.0);

      // b1 — average → staircase; every step equal; its height is "?"
      const B0 = 6.0;
      Kit.sink(tl, H[0].words, B0 + 0.05);
      tl.to(C[0], { opacity: 0, duration: 0.35 }, B0 + 0.05);
      Kit.rise(tl, H[1].words, B0 + 0.5);
      tl.to(S, { avg: 1, duration: 0.7, ease: 'power2.out' }, B0 + 0.5);
      tl.to(S, { morph: 1, duration: 1.5, ease: 'power2.inOut' }, B0 + 1.3);
      tl.call(k.sfx('swell', { gain: 0.45 }), null, B0 + 1.3);
      tl.fromTo(C[1], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B0 + 1.2);
      tl.to(S, { brk: 1, duration: 0.6, ease: 'power2.out' }, B0 + 2.9);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B0 + 2.9);
      tl.fromTo(labQ, { opacity: 0, scale: 0.6, transformOrigin: '0% 60%' }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(2)' }, B0 + 3.3);
      tl.call(k.sfx('pop', { gain: 0.55 }), null, B0 + 3.3);
      tl.addLabel('b1', B0 + 4.6);

      // b2 — the camera runs away: 206 steps; pump = elevator
      const B1 = B0 + 4.6;
      Kit.sink(tl, H[1].words, B1 + 0.05);
      tl.to([C[1], labQ, labX], { opacity: 0, duration: 0.35 }, B1 + 0.05);
      tl.to(S, { brk: 0, guides: 0, duration: 0.35 }, B1 + 0.05);
      Kit.rise(tl, H[2].words, B1 + 0.5);
      tl.to(S, { more: 1, duration: 0.5 }, B1 + 0.3);
      tl.to(S, { z: 1, duration: 3.8, ease: 'power2.inOut' }, B1 + 0.4);
      tl.call(k.sfx('whoosh', { gain: 0.75, rate: 0.6 }), null, B1 + 0.45);
      tl.set(cnt, { opacity: 1 }, B1 + 1.0);
      tl.fromTo(cnt, { y: 20 }, { y: 0, duration: 0.6, ease: 'expo.out' }, B1 + 1.0);
      Kit.count(tl, cntN, 6, NL, B1 + 1.0, 3.2, (v) => fT(v), 'power2.inOut');
      tl.call(k.sfx('thud', { gain: 0.6 }), null, B1 + 4.2);
      tl.to(S, { lens: 1, duration: 0.6, ease: 'back.out(1.6)' }, B1 + 4.0);
      tl.fromTo(labLens, { opacity: 0 }, { opacity: 1, duration: 0.5 }, B1 + 4.3);
      tl.to(S, { shaft: 1, duration: 0.6, ease: 'power2.out' }, B1 + 4.3);
      tl.fromTo(labDP, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, B1 + 4.5);
      tl.to(S, { lift: 1, duration: 1.8, ease: 'power2.inOut' }, B1 + 5.0);
      tl.call(k.sfx('rise', { gain: 0.5 }), null, B1 + 5.0);
      tl.call(k.sfx('pop', { gain: 0.5, rate: 1.3 }), null, B1 + 6.8);
      tl.fromTo(labPump, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, B1 + 5.4);
      tl.set(eq, { opacity: 1 }, B1 + 4.6);
      tl.fromTo(eqT, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)', stagger: 0.16 }, B1 + 4.6);
      tl.fromTo(C[2], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B1 + 6.2);
      tl.addLabel('b2', B1 + 7.6);

      return { tl, ambient(A) { render(A); } };
    },
  });
})();
