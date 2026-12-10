/* S7 — Adım 4: χ. Kare kart açılır ve dikdörtgene morf olur (giriş); hücre S_L = 3 → 4 cm uzar; x = (P_T−1)/(P_L−1) terim terim
   (iki boşluğun oranı); iç grafikteki χ–x doğruları (1,1) etrafında döner; Re = 18 230 okuması iki yoldan (doğrudan, pivot) bir
   "büyüteç" ibresinde ayrılır ve ibre 1,27'de oturur. Tüm sayılar NUM'dan. */
(() => {
  const N = window.NUM, C = N.chart, R = N.res, G = N.given;
  const L10 = Math.log10, ln = Math.log;
  const PT = G.ST / G.D, PL = G.SL / G.D, XR = C.x_ratio;
  const gapT = (G.ST - G.D) * 100, gapL = (G.SL - G.D) * 100;      // cm
  const fr = L10(C.Re / 1e4);                                       // position of Re between the 10⁴ and 10⁵ lines
  const LINES = ['1e3', '1e4', '1e5', '1e6'].map((key, i) => {
    const [[x0, c0], [x1, c1]] = N.chi_lines[key];
    const s = ln(c1 / c0) / ln(x1 / x0);                            // d ln χ / d ln x
    const c1v = c0 * Math.pow(1 / x0, s);                           // value at x = 1
    return { key, e: 3 + i, x0, x1, c0, c1, s, c1v, at: (x) => c1v * Math.pow(x, s) };
  });
  const L4 = LINES[1], L5 = LINES[2];
  const sRe = L4.s + fr * (L5.s - L4.s);                            // pivot-model slope for Re = 18 230
  const atRe = (x) => Math.exp((1 - fr) * ln(L4.at(x)) + fr * ln(L5.at(x)));   // interpolated (direct) line
  const SUP = { 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };

  // chart geometry (stage px)
  const X0 = 620, X1 = 1240, Y0 = 270, Y1 = 870, XMIN = 0.05, XMAX = 8, CMIN = 0.2, CMAX = 8;
  const cx = (x) => X0 + (L10(x / XMIN) / L10(XMAX / XMIN)) * (X1 - X0);
  const cy = (c) => Y1 - (L10(c / CMIN) / L10(CMAX / CMIN)) * (Y1 - Y0);
  // gauge
  const GC = { x: 1580, y: 700, r: 215, v0: 1.2, v1: 1.3 };
  const gAng = (v) => 210 + ((v - GC.v0) / (GC.v1 - GC.v0)) * 120;         // SVG degrees (270 = up)
  const gPt = (v, r) => { const a = gAng(v) * Math.PI / 180; return { x: GC.x + r * Math.cos(a), y: GC.y + r * Math.sin(a) }; };
  // cell drawing (local svg 700×520), 1 cm = 52 px
  const PX = 52, CX = 350, CY = 270, RR = G.D * 100 * PX / 2;
  const sub = (s) => `<tspan baseline-shift="sub" font-size="70%">${s}</tspan>`;
  const sup = (s) => `<tspan baseline-shift="super" font-size="66%">${s}</tspan>`;

  Deck.scene({
    id: 'chi', title: 'Adım 4 · χ (düzeltme katsayısı)', speaker: '', music: 'act2', hud: 'dark', step: 4,
    holds: [7, 9, 12, 9],
    chain: [0, 2],
    notes: [
      `Şekil 7-27a'daki f eğrileri kare sıralı dizilim içindir: akışa dik aralık S_T ile akış yönündeki aralık S_L eşittir. Bizim demette S_T = ${Kit.tr(G.ST * 100)} cm, S_L = ${Kit.tr(G.SL * 100)} cm; hücre kare değil dikdörtgen. Kitap bu farkı ikinci bir katsayıyla, χ ile düzeltir: ΔP formülünde f ile çarpılır.`,
      `Düzeltme, x = (P_T − 1)/(P_L − 1) parametresine bağlıdır. P_T − 1 = (S_T − D)/D yanal boşluğun (iki çubuk arasındaki geçidin) çapa oranıdır, P_L − 1 = (S_L − D)/D boyuna boşluğun. Bizde x = (${Kit.tr(PT)} − 1)/(${Kit.tr(PL)} − 1) = ${Kit.tr(gapT)}/${Kit.tr(gapL)} ≈ ${Kit.tr(XR, 3)}. Kare dizilimde iki boşluk eşittir ve x = 1 olur.`,
      `Şeklin içindeki küçük grafik χ'yi x'e karşı log-log verir; Re = 10³, 10⁴, 10⁵, 10⁶ için birer doğru. Hepsi (1, 1) civarından geçer: kare dizilimde düzeltme yoktur, χ = 1. Re = ${Kit.tr(C.Re)}, 10⁴ ile 10⁵ doğruları arasındadır. Doğrudan okuma (iki doğru arasında log Re ile ara değer) χ = ${Kit.tr(C.chi_direct, 3)}; doğruların (1, 1)'den geçtiğini varsayan pivot modeli χ = ${Kit.tr(C.chi_pivot, 3)} verir. Fark grafikte birkaç piksel; ortalama χ ≈ ${Kit.tr(C.chi_final, 2)}.`,
      `Yorum: x < 1, yani yanal boşluk (${Kit.tr(gapT)} cm) boyuna boşluktan (${Kit.tr(gapL)} cm) dar. Bu durumda χ > 1 çıkar: bir sıranın kaybı, aynı P_L'deki kare dizilimden büyüktür. x > 1 olsaydı χ < 1 olurdu. Böylece bir sıranın kestiği pay f · χ ≈ ${Kit.tr(C.f4, 2)} · ${Kit.tr(C.chi_final, 2)} oldu; sıradaki adım ΔP.`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-chi');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-chi .cover { left: 0; top: 0; width: 1920px; height: 1080px; background-color: var(--paper); transform-origin: 50% 50%; will-change: transform;
          background-image: linear-gradient(rgba(46,143,216,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(46,143,216,.05) 1px, transparent 1px);
          background-size: 24px 24px; box-shadow: 0 30px 90px rgba(0,0,0,.45); }
        .s-chi .cover .edge { position: absolute; inset: 0; border: 14px solid var(--ink); }
        .s-chi .main { left: 0; top: 0; width: 1920px; height: 1080px; }
        .s-chi .main > * { position: absolute; }
        .s-chi .kick { left: 124px; top: 58px; color: var(--press); }
        .s-chi .cap { left: 124px; top: 180px; width: 1600px; font-size: 28px; white-space: nowrap; }
        .s-chi .cap sub { font-size: .6em; vertical-align: -.22em; }
        .s-chi .headline sub { font-size: .6em; vertical-align: baseline; }
        .s-chi .headline sub .wm { vertical-align: -.3em !important; }
        .s-chi svg text { font-family: var(--text); }
        .s-chi .cellw { left: 90px; top: 262px; width: 700px; height: 520px; transform-origin: 0 0; will-change: transform; }
        .s-chi .cellw svg { position: absolute; left: 0; top: 0; width: 700px; height: 520px; overflow: visible; }
        .s-chi .dimt { font: 600 26px var(--mono); fill: var(--ink); paint-order: stroke; stroke: var(--paper); stroke-width: 6px; }
        .s-chi .gapt { font: 700 30px var(--text); paint-order: stroke; stroke: var(--paper); stroke-width: 6px; }
        .s-chi .ctag { left: 100px; top: 800px; font: 600 22px/1 var(--mono); letter-spacing: .12em; text-transform: uppercase; color: var(--ink2); white-space: nowrap; }
        .s-chi .ctag b { color: var(--hot); font-weight: 700; }
        .s-chi .eqx { left: 860px; top: 330px; display: flex; align-items: center; gap: 22px; font: 500 60px/1 var(--text); color: var(--ink); white-space: nowrap; }
        .s-chi .eqx sub { font-size: .58em; vertical-align: -.25em; }
        .s-chi .eqx .it { font: italic 600 66px/1 var(--display); }
        .s-chi .frac { position: relative; display: inline-flex; flex-direction: column; align-items: center; }
        .s-chi .frac .n, .s-chi .frac .d { padding: 6px 10px; display: block; }
        .s-chi .frac .bar { display: block; width: 100%; height: 4px; border-radius: 2px; background: var(--ink); }
        .s-chi .t1 { color: var(--water); } .s-chi .t2 { color: #6C4CD8; }
        .s-chi .ftag { position: absolute; left: 50%; transform: translateX(-50%); font: 600 18px/1 var(--mono); letter-spacing: .06em; white-space: nowrap; }
        .s-chi .ftag.up { top: -34px; color: var(--water); } .s-chi .ftag.dn { bottom: -34px; color: #6C4CD8; }
        .s-chi .bigx { left: 860px; top: 600px; font: 700 160px/0.9 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; letter-spacing: -.035em; white-space: nowrap; color: var(--ink); }
        .s-chi .bigx i { font-style: italic; color: var(--ink2); padding-right: .12em; }
        .s-chi .bigxs { left: 868px; top: 760px; font: 500 26px/1.3 var(--mono); color: var(--ink2); white-space: nowrap; }
        .s-chi .xchip { left: 96px; top: 640px; padding: 10px 18px; border-radius: 12px; background: #FBF8F2; border: 2px solid rgba(30,27,24,.2);
          font: 600 34px/1 var(--text); color: var(--ink); white-space: nowrap; }
        .s-chi .xchip .lt { color: var(--warn); }
        .s-chi .gM { stroke: rgba(30,27,24,.34); stroke-width: 1.6; }
        .s-chi .gm { stroke: rgba(30,27,24,.12); stroke-width: 1; }
        .s-chi .frame { fill: none; stroke: var(--ink); stroke-width: 2.2; }
        .s-chi .tk { font: 500 22px var(--mono); fill: var(--ink2); }
        .s-chi .tkm { font: 500 16px var(--mono); fill: var(--mute); }
        .s-chi .ax { font: italic 500 28px var(--display); fill: var(--ink); }
        .s-chi .llab { font: 700 20px var(--text); fill: #4B33A8; }
        .s-chi .lg { font: 500 19px var(--text); fill: var(--ink); }
        .s-chi .bigchi { left: ${GC.x}px; top: 742px; transform: translateX(-50%); font: 700 140px/0.9 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144;
          letter-spacing: -.035em; white-space: nowrap; color: var(--ink); }
        .s-chi .bigchi i { font-style: normal; color: #6C4CD8; }
        .s-chi .bigchis { left: ${GC.x}px; top: 900px; transform: translateX(-50%); font: 500 24px/1.3 var(--mono); color: var(--ink2); white-space: nowrap; }
        .s-chi .gt { font: 500 20px var(--mono); fill: var(--ink2); }
      `;

      // ---------- entrance cover: a square card that morphs into the full (rectangular) page
      const cover = k.el('div', 'cover', root);
      const edge = k.el('div', 'edge', cover);
      const main = k.el('div', 'main', root);

      // ---------- cell drawing (top view, 4 columns × 3 rows, flow →)
      const NP = 56, rng = k.rng(707);
      const parts = Array.from({ length: NP }, (_, i) => ({ ph: rng(), yb: 30 + rng() * 460, sp: 0.85 + rng() * 0.3, sg: i % 2 ? 1 : -1 }));
      const cellw = k.el('div', 'cellw', main);
      cellw.innerHTML = `<svg viewBox="0 0 700 520">
          <defs><radialGradient id="s7rod" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FF8F5E"/><stop offset=".6" stop-color="#E4572E"/><stop offset="1" stop-color="#8A2A12"/></radialGradient></defs>
          <rect class="cellr" fill="rgba(108,76,216,.07)" stroke="#1E1B18" stroke-width="2.4" stroke-dasharray="10 8"/>
          <g class="pp" stroke="#2E8FD8" stroke-width="4" stroke-linecap="round">${parts.map(() => '<line/>').join('')}</g>
          <g class="rods">${Array.from({ length: 12 }, () => `<circle r="${RR}" fill="url(#s7rod)" stroke="#8A2A12" stroke-width="1.5"/>`).join('')}</g>
          <g class="dimL" fill="none" stroke="#1E1B18" stroke-width="2.2"><path class="dl"/></g>
          <text class="dimt tl" text-anchor="middle"></text>
          <g class="dimT" fill="none" stroke="#1E1B18" stroke-width="2.2"><path class="dt"/></g>
          <text class="dimt tt" text-anchor="middle"></text>
          <g class="gapT"><path class="ga" fill="none" stroke="#2E8FD8" stroke-width="5" stroke-linecap="round"/>
            <text class="gapt" fill="#2E8FD8"></text></g>
          <g class="gapL"><path class="gb" fill="none" stroke="#6C4CD8" stroke-width="5" stroke-linecap="round"/>
            <text class="gapt" fill="#6C4CD8" text-anchor="middle"></text></g>
          <path class="flowarr" d="M14 500 H120 M104 490 L120 500 L104 510" fill="none" stroke="#2E8FD8" stroke-width="3"/>
          <text x="134" y="507" style="font: 600 18px var(--mono); fill: #2E8FD8">akış</text>
        </svg>`;
      const csvg = cellw.querySelector('svg');
      const rodEls = [...csvg.querySelectorAll('.rods circle')], pEls = [...csvg.querySelectorAll('.pp line')];
      const cellr = csvg.querySelector('.cellr'), dl = csvg.querySelector('.dl'), dt = csvg.querySelector('.dt');
      const ttl = csvg.querySelector('.tl'), ttt = csvg.querySelector('.tt');
      const gapTg = csvg.querySelector('.gapT'), gapLg = csvg.querySelector('.gapL');
      const ga = csvg.querySelector('.ga'), gb = csvg.querySelector('.gb');
      const gaT = gapTg.querySelector('text'), gbT = gapLg.querySelector('text');
      const ctag = k.el('div', 'ctag', main, '');
      const ctagA = k.el('span', '', ctag, `kare hücre · S<sub>T</sub> = S<sub>L</sub>`);
      const ctagB = k.el('span', '', ctag, `bizim hücre · <b>${Kit.tr(G.ST * 100)} cm × ${Kit.tr(G.SL * 100)} cm</b>`);
      Object.assign(ctagB.style, { position: 'absolute', left: 0, top: 0 });

      const geo = { sl: G.ST * 100 };   // S_L in cm, morphs 3 → 4
      const colX = (j) => CX + (j - 1.5) * geo.sl * PX;
      const rowY = (i) => CY + (i - 1) * G.ST * 100 * PX;
      function updGeo() {
        rodEls.forEach((c, n) => { c.setAttribute('cx', colX(n % 4).toFixed(1)); c.setAttribute('cy', rowY((n / 4) | 0).toFixed(1)); });
        const x1 = colX(1), x2 = colX(2), y0 = rowY(0), y1 = rowY(1);
        cellr.setAttribute('x', x1); cellr.setAttribute('y', y0); cellr.setAttribute('width', x2 - x1); cellr.setAttribute('height', y1 - y0);
        const yd = y0 - RR - 30;
        dl.setAttribute('d', `M${x1} ${yd} H${x2} M${x1} ${yd - 10} V${yd + 10} M${x2} ${yd - 10} V${yd + 10}`);
        ttl.setAttribute('x', (x1 + x2) / 2); ttl.setAttribute('y', yd - 14);
        ttl.innerHTML = `S${sub('L')} = ${Kit.tr(geo.sl, Math.abs(geo.sl - Math.round(geo.sl)) < 1e-6 ? 0 : 1)} cm`;
        const xd = (colX(0) + x1) / 2;
        dt.setAttribute('d', `M${xd} ${y0} V${y1} M${xd - 10} ${y0} H${xd + 10} M${xd - 10} ${y1} H${xd + 10}`);
        ttt.setAttribute('x', xd - 16); ttt.setAttribute('y', (y0 + y1) / 2);
        ttt.setAttribute('transform', `rotate(-90 ${xd - 16} ${(y0 + y1) / 2})`);
        if (!ttt.firstChild) ttt.innerHTML = `S${sub('T')} = ${Kit.tr(G.ST * 100)} cm`;
        ga.setAttribute('d', `M${x2} ${y0 + RR + 4} V${y1 - RR - 4} M${x2 - 9} ${y0 + RR + 13} L${x2} ${y0 + RR + 4} L${x2 + 9} ${y0 + RR + 13} M${x2 - 9} ${y1 - RR - 13} L${x2} ${y1 - RR - 4} L${x2 + 9} ${y1 - RR - 13}`);
        gaT.setAttribute('x', x2 + 16); gaT.setAttribute('y', (y0 + y1) / 2 + 10);
        gaT.textContent = `${Kit.tr(gapT)} cm`;
        gb.setAttribute('d', `M${x1 + RR + 4} ${y1} H${x2 - RR - 4} M${x1 + RR + 13} ${y1 - 9} L${x1 + RR + 4} ${y1} L${x1 + RR + 13} ${y1 + 9} M${x2 - RR - 13} ${y1 - 9} L${x2 - RR - 4} ${y1} L${x2 - RR - 13} ${y1 + 9}`);
        gbT.setAttribute('x', (x1 + x2) / 2); gbT.setAttribute('y', y1 + 40);
        gbT.textContent = `${Kit.tr(geo.sl - G.D * 100, 0)} cm`;
      }
      updGeo();

      // ---------- x formula (term by term)
      const eqx = k.el('div', 'eqx', main, `
        <span class="it lhs">x</span><span class="e0">=</span>
        <span class="frac f1"><span class="ftag up">yanal boşluk / D</span><span class="n t1">P<sub>T</sub> − 1</span><span class="bar"></span><span class="d t2">P<sub>L</sub> − 1</span><span class="ftag dn">boyuna boşluk / D</span></span>
        <span class="e1">=</span>
        <span class="frac f2"><span class="n t1">${Kit.tr(PT)} − 1</span><span class="bar"></span><span class="d t2">${Kit.tr(PL)} − 1</span></span>
        <span class="e2">=</span>
        <span class="frac f3"><span class="n t1">${Kit.tr(gapT)}</span><span class="bar"></span><span class="d t2">${Kit.tr(gapL)}</span></span>`);
      const q = (s) => eqx.querySelector(s);
      const f1 = q('.f1'), f2 = q('.f2'), f3 = q('.f3');
      const bigx = k.el('div', 'bigx', main, `<i>x</i> = <span class="n">${Kit.tr(XR, 3)}</span>`);
      const bigxs = k.el('div', 'bigxs', main, `kare dizilimde x = 1`);
      const xchip = k.el('div', 'xchip', main, `x = ${Kit.tr(XR, 3)}<span class="lt"> &lt; 1</span>`);
      const xchipLt = xchip.querySelector('.lt');

      // ---------- χ–x inset chart (log-log)
      let grid = '', ticks = '';
      for (const e of [-2, -1, 0]) for (let m = 1; m <= 9; m++) {
        const v = m * 10 ** e; if (v < XMIN - 1e-9 || v > XMAX + 1e-9) continue;
        const x = cx(v).toFixed(1);
        grid += `<line class="${m === 1 ? 'gM' : 'gm'}" x1="${x}" y1="${Y0}" x2="${x}" y2="${Y1}"/>`;
        if ([1, 2, 5].includes(m)) ticks += `<text class="${m === 1 ? 'tk' : 'tkm'}" x="${x}" y="${Y1 + 34}" text-anchor="middle">${Kit.tr(v, v < 0.1 ? 2 : v < 1 ? 1 : 0)}</text>`;
      }
      for (const e of [-1, 0]) for (let m = 1; m <= 9; m++) {
        const v = m * 10 ** e; if (v < CMIN - 1e-9 || v > CMAX + 1e-9) continue;
        const y = cy(v).toFixed(1);
        grid += `<line class="${m === 1 ? 'gM' : 'gm'}" x1="${X0}" y1="${y}" x2="${X1}" y2="${y}"/>`;
        if ([1, 2, 3, 5].includes(m)) ticks += `<text class="${m === 1 ? 'tk' : 'tkm'}" x="${X0 - 12}" y="${+y + 7}" text-anchor="end">${Kit.tr(v, v < 1 ? 1 : 0)}</text>`;
      }
      const shade = ['#B9A6F5', '#8F6BF2', '#6C4CD8', '#3F2A99'];
      const lineD = (f, xa, xb, n = 2) => { let d = ''; for (let i = 0; i <= n; i++) { const x = xa * Math.pow(xb / xa, i / n); d += (i ? ' L' : 'M') + cx(x).toFixed(2) + ' ' + cy(f(x)).toFixed(2); } return d; };
      const xP = cx(1), yP = cy(1), xQ = cx(XR), yD = cy(C.chi_direct), yPv = cy(C.chi_pivot);
      const xrA = LINES[0].x0, xrB = LINES[0].x1;
      const lsvg = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs><clipPath id="s7clip"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}"/></clipPath></defs>
          <g class="chart">
            <rect class="zl" x="${X0}" y="${Y0}" width="${xP - X0}" height="${Y1 - Y0}" fill="rgba(232,70,58,.08)" opacity="0"/>
            <rect class="zr" x="${xP}" y="${Y0}" width="${X1 - xP}" height="${Y1 - Y0}" fill="rgba(46,143,216,.08)" opacity="0"/>
            <g>${grid}</g>
            <rect class="frame" x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}"/>
            ${ticks}
            <text class="ax" x="${(X0 + X1) / 2}" y="${Y1 + 78}" text-anchor="middle">x = (P${sub('T')} − 1) / (P${sub('L')} − 1)</text>
            <text class="ax" x="${X0 - 74}" y="${(Y0 + Y1) / 2 + 10}" text-anchor="middle" style="font-family: var(--text); font-style: normal">χ</text>
            <g class="legend">
              <rect x="${X1 - 330}" y="${Y0 + 14}" width="316" height="118" rx="8" fill="rgba(251,248,242,.95)" stroke="rgba(30,27,24,.18)"/>
              <line x1="${X1 - 314}" y1="${Y0 + 44}" x2="${X1 - 270}" y2="${Y0 + 44}" stroke="#6C4CD8" stroke-width="3.5"/>
              <text class="lg" x="${X1 - 258}" y="${Y0 + 51}">kitap: Re = 10${sup(3)} … 10${sup(6)}</text>
              <line x1="${X1 - 314}" y1="${Y0 + 78}" x2="${X1 - 270}" y2="${Y0 + 78}" stroke="#2E8FD8" stroke-width="3.5" stroke-dasharray="10 6"/>
              <text class="lg" x="${X1 - 258}" y="${Y0 + 85}">Re = ${Kit.tr(C.Re)} (ara değer)</text>
              <line x1="${X1 - 314}" y1="${Y0 + 112}" x2="${X1 - 270}" y2="${Y0 + 112}" stroke="#C25A9E" stroke-width="3.5" stroke-dasharray="2 6" stroke-linecap="round"/>
              <text class="lg" x="${X1 - 258}" y="${Y0 + 119}">pivot modeli</text>
            </g>
          </g>
          <g clip-path="url(#s7clip)">
            ${LINES.map((l, i) => `<path class="cl cl${i}" fill="none" stroke="${shade[i]}" stroke-width="3.6" stroke-linecap="round"/>`).join('')}
            <path class="reL" d="${lineD(atRe, xrA, xrB)}" fill="none" stroke="#2E8FD8" stroke-width="3.5" stroke-dasharray="10 6"/>
            <path class="pvL" d="${lineD((x) => Math.pow(x, sRe), xrA, xrB)}" fill="none" stroke="#C25A9E" stroke-width="3.5" stroke-dasharray="2 6" stroke-linecap="round"/>
          </g>
          <g class="llabs">${LINES.map((l, i) => `<text class="llab" x="${(cx(l.x1) + 8).toFixed(1)}" y="${(cy(l.c1) + 7).toFixed(1)}">10${sup(l.e)}</text>`).join('')}
            <text class="llab" x="${cx(LINES[3].x1) + 8}" y="${cy(LINES[3].c1) - 26}" style="fill: #8A847A; font-weight: 600">Re</text></g>
          <g class="pivot" opacity="0">
            <circle class="pr" cx="${xP}" cy="${yP}" r="16" fill="none" stroke="#1E1B18" stroke-width="3"/>
            <circle cx="${xP}" cy="${yP}" r="5" fill="#1E1B18"/>
            <text x="${xP + 22}" y="${yP - 26}" style="font: 700 22px var(--text); fill: var(--ink)">kare: x = 1 → χ = 1</text>
          </g>
          <g class="read" opacity="0">
            <line class="rv" x1="${xQ}" y1="${Y1}" x2="${xQ}" y2="${Y1}" stroke="#2E8FD8" stroke-width="3"/>
            <line class="rh" x1="${xQ}" y1="${yD}" x2="${xQ}" y2="${yD}" stroke="#2E8FD8" stroke-width="2" stroke-dasharray="6 5"/>
            <rect x="${xQ - 52}" y="${Y1 - 44}" width="104" height="34" rx="17" fill="#2E8FD8"/>
            <text x="${xQ}" y="${Y1 - 20}" text-anchor="middle" style="font: 700 20px var(--text); fill: #fff">${Kit.tr(XR, 3)}</text>
          </g>
          <g class="rdot" transform="translate(${xQ} ${yD})" opacity="0">
            <circle class="rhalo" r="16" fill="rgba(46,143,216,.25)"/><circle r="7" fill="#fff" stroke="#2E8FD8" stroke-width="3.5"/></g>
          <g class="zlab" opacity="0">
            <text x="${X0 + 20}" y="${Y1 - 70}" style="font: 700 24px var(--text); fill: #C2372D">x &lt; 1 → χ &gt; 1</text>
            <text x="${X0 + 20}" y="${Y1 - 42}" style="font: 500 19px var(--text); fill: #8A2A12">geçit dar: kareden fazla kayıp</text>
            <text x="${xP + 20}" y="${Y0 + 186}" style="font: 700 24px var(--text); fill: #12456E">x &gt; 1 → χ &lt; 1</text>
            <text x="${xP + 20}" y="${Y0 + 214}" style="font: 500 19px var(--text); fill: #12456E">geçit geniş: daha az kayıp</text>
          </g>
          <!-- magnifier gauge -->
          <g class="gauge" opacity="0">
            <text class="gt" x="${GC.x}" y="${GC.y - GC.r - 150}" text-anchor="middle" style="letter-spacing: .12em; font-weight: 600">BÜYÜTEÇ · χ = ${Kit.tr(GC.v0, 2)} … ${Kit.tr(GC.v1, 2)}</text>
            <path class="arc" d="M${gPt(GC.v0, GC.r).x} ${gPt(GC.v0, GC.r).y} A ${GC.r} ${GC.r} 0 0 1 ${gPt(GC.v1, GC.r).x} ${gPt(GC.v1, GC.r).y}" fill="none" stroke="#1E1B18" stroke-width="4"/>
            ${Array.from({ length: 21 }, (_, i) => { const v = GC.v0 + i * 0.005, a = gPt(v, GC.r), b = gPt(v, GC.r - (i % 2 ? 10 : 20)); return `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="#1E1B18" stroke-width="${i % 10 ? 1.6 : 3}"/>`; }).join('')}
            ${[GC.v0, GC.v1].map((v) => { const p = gPt(v, GC.r + 30); return `<text class="tk" x="${p.x.toFixed(1)}" y="${(p.y + 8).toFixed(1)}" text-anchor="middle">${Kit.tr(v, 2)}</text>`; }).join('')}
            <g class="gre">${[L4, L5].map((l, i) => { const v = C.chi_all[l.key], a = gPt(v, GC.r - 26), b = gPt(v, GC.r - 62); return `<g class="gr${i}"><line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${gPt(v, GC.r - 44).x.toFixed(1)}" y2="${gPt(v, GC.r - 44).y.toFixed(1)}" stroke="${shade[1 + i]}" stroke-width="5" stroke-linecap="round"/><text x="${b.x.toFixed(1)}" y="${(b.y + 7).toFixed(1)}" text-anchor="middle" style="font: 700 18px var(--text); fill: ${shade[1 + i]}">10${sup(l.e)}</text></g>`; }).join('')}</g>
            ${[['gd', C.chi_direct, '#2E8FD8', 'doğrudan'], ['gp', C.chi_pivot, '#C25A9E', 'pivot']].map(([c, v, col, t]) => {
              const a = gPt(v, GC.r + 4), b = gPt(v, GC.r + 22), lp = gPt(v, GC.r + 84);
              return `<g class="${c}"><line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>
                <text x="${lp.x.toFixed(1)}" y="${(lp.y - 4).toFixed(1)}" text-anchor="middle" style="font: 600 18px var(--text); fill: ${col}">${t}</text>
                <text x="${lp.x.toFixed(1)}" y="${(lp.y + 20).toFixed(1)}" text-anchor="middle" style="font: 700 22px var(--mono); fill: ${col}">${Kit.tr(v, 3)}</text></g>`; }).join('')}
            <g class="needle" transform="rotate(${gAng(GC.v0) - 270} ${GC.x} ${GC.y})">
              <path d="M${GC.x - 7} ${GC.y} L${GC.x} ${GC.y - GC.r + 34} L${GC.x + 7} ${GC.y} Z" fill="#1E1B18"/>
            </g>
            <circle cx="${GC.x}" cy="${GC.y}" r="15" fill="#1E1B18"/><circle cx="${GC.x}" cy="${GC.y}" r="6" fill="#F2B33D"/>
          </g>
        </svg>`, main);
      const chartG = lsvg.querySelector('.chart'), cls = [...lsvg.querySelectorAll('.cl')], llabs = lsvg.querySelector('.llabs');
      const reL = lsvg.querySelector('.reL'), pvL = lsvg.querySelector('.pvL'), pivot = lsvg.querySelector('.pivot'), pr = lsvg.querySelector('.pr');
      const read = lsvg.querySelector('.read'), rv = lsvg.querySelector('.rv'), rh = lsvg.querySelector('.rh'), rdot = lsvg.querySelector('.rdot'), rhalo = lsvg.querySelector('.rhalo');
      const zl = lsvg.querySelector('.zl'), zr = lsvg.querySelector('.zr'), zlab = lsvg.querySelector('.zlab');
      const gauge = lsvg.querySelector('.gauge'), needle = lsvg.querySelector('.needle');
      const gr = [...lsvg.querySelectorAll('.gre > g')], gd = lsvg.querySelector('.gd'), gp = lsvg.querySelector('.gp');
      const bigchi = k.el('div', 'bigchi', main, `<i>χ</i> ≈ <span class="n">${Kit.tr(C.chi_final, 2)}</span>`);
      const bigchis = k.el('div', 'bigchis', main, `(${Kit.tr(C.chi_direct, 3)} + ${Kit.tr(C.chi_pivot, 3)}) / 2`);

      // rotating lines: u = 0 → flat through (1, χ(1)), u = 1 → the book's real line (exact)
      const rot = { u: 0, v: GC.v0 };
      const setRot = () => cls.forEach((p, i) => { const l = LINES[i]; p.setAttribute('d', lineD((x) => l.c1v * Math.pow(x, rot.u * l.s), l.x0, l.x1)); });
      const setNeedle = () => needle.setAttribute('transform', `rotate(${(gAng(rot.v) - 270).toFixed(3)} ${GC.x} ${GC.y})`);
      setRot(); setNeedle();
      const rd = { v: 0, h: 0 };
      const setRead = () => { rv.setAttribute('y2', Kit.lerp(Y1, yD, rd.v)); rh.setAttribute('x2', Kit.lerp(xQ, X0, rd.h)); };
      setRead();

      // ---------- headlines
      const kick = k.el('div', 'kicker kick', main, 'Adım 4 · düzeltme katsayısı χ');
      const hl = (t) => Kit.headline(k, main, t, { x: 120, y: 92, size: 62, width: 1600 });
      const H = [
        hl('Grafik kare içindir; bizim hücre dikdörtgen'),
        hl('Düzeltme parametresi: iki boşluğun oranı'),
        hl('İç grafik: doğrular (1, 1) etrafında döner'),
        hl('x < 1: geçit dar, kayıp kareden fazla'),
      ];
      const CAP = [
        `Şekil 7-27a'daki f, S<sub>T</sub> = S<sub>L</sub> için. Bizde S<sub>T</sub> = ${Kit.tr(G.ST * 100)} cm, S<sub>L</sub> = ${Kit.tr(G.SL * 100)} cm: fark χ ile düzeltilir.`,
        `P<sub>T</sub> − 1 = yanal boşluk / D, P<sub>L</sub> − 1 = boyuna boşluk / D. Kare dizilimde ikisi eşit, x = 1.`,
        `Re = ${Kit.tr(C.Re)}, 10⁴ ile 10⁵ doğruları arasında. İki okuma grafikte üst üste biner; büyüteçte ayrılır.`,
        `Yanal boşluk (${Kit.tr(gapT)} cm) boyuna boşluktan (${Kit.tr(gapL)} cm) dar → χ > 1: her sıra kareden fazla keser.`,
      ].map((h) => k.el('div', 'cap', main, h));

      // ---------- initial states
      tl.set(H.slice(1).flatMap((h) => h.words), { yPercent: 115 }, 0);
      tl.set(CAP, { opacity: 0, y: 16 }, 0);
      tl.set([gapTg, gapLg, eqx, bigx, bigxs, xchip, chartG, llabs, reL, pvL, read, rdot, zlab, gauge, bigchi, bigchis, ctagB], { opacity: 0 }, 0);
      tl.set(xchipLt, { opacity: 0 }, 0);
      tl.set(cls, { opacity: 0 }, 0);
      tl.set([gd, gp, ...gr], { opacity: 0 }, 0);

      // ================= b0: square card → full page (rectangle); square cell → 3 cm × 4 cm cell
      const S0 = 0.3;
      tl.fromTo(cover, { scaleX: 0, scaleY: 0, rotate: -45 }, { scaleX: S0 * 1080 / 1920, scaleY: S0, rotate: 0, duration: 0.55, ease: 'back.out(1.6)' }, 0);
      tl.to(cover, { scaleX: 1, scaleY: 1, duration: 0.75, ease: 'power3.inOut' }, 0.6);
      tl.to(edge, { opacity: 0, duration: 0.3 }, 1.15);
      tl.set(cover, { clearProps: 'willChange' }, 1.4);
      tl.call(k.sfx('pop', { gain: 0.6, rate: 0.8 }), null, 0.05);
      tl.call(k.sfx('whoosh', { gain: 0.6, rate: 1.2 }), null, 0.6);
      tl.fromTo(main, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.1);
      tl.fromTo(kick, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 1.2);
      Kit.rise(tl, H[0].words, 1.25);
      tl.to(CAP[0], { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 1.9);
      tl.fromTo(rodEls, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.45, ease: 'back.out(2.2)', stagger: 0.035 }, 1.3);
      tl.fromTo(cellr, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.8);
      tl.fromTo(ctag, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 1.9);
      tl.call(k.source('Çengel & Ghajar, Şekil 7-27a (kare sıralı dizilim)'), null, 1.2);
      // the morph: S_L stretches 3 → 4 cm
      tl.to(geo, { sl: G.SL * 100, duration: 1.4, ease: 'power3.inOut', onUpdate: updGeo }, 2.8);
      tl.call(k.sfx('rise', { gain: 0.5 }), null, 2.8);
      tl.to(ctagA, { opacity: 0, duration: 0.3 }, 3.0);
      tl.to(ctagB, { opacity: 1, duration: 0.4 }, 3.3);
      tl.fromTo(cellr, { attr: { 'stroke-width': 2.4 } }, { attr: { 'stroke-width': 4 }, duration: 0.3, yoyo: true, repeat: 1 }, 4.2);
      tl.call(k.sfx('thud', { gain: 0.45 }), null, 4.2);
      tl.addLabel('b0', 4.9);

      // ================= b1: x built term by term on the drawing's two gaps
      const B0 = 4.9;
      Kit.sink(tl, H[0].words, B0);
      tl.to(CAP[0], { opacity: 0, duration: 0.3 }, B0);
      Kit.rise(tl, H[1].words, B0 + 0.35);
      tl.to(CAP[1], { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B0 + 0.9);
      tl.set(eqx, { opacity: 1 }, B0 + 0.4);
      const fadeIn = (els, t, o = {}) => tl.fromTo(els, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', ...o }, t);
      tl.set([...eqx.children, ...f1.children], { opacity: 0 }, B0);
      fadeIn([q('.lhs'), q('.e0')], B0 + 0.5);
      tl.set(f1, { opacity: 1 }, B0 + 0.9);
      tl.fromTo(f1.querySelector('.bar'), { scaleX: 0 }, { scaleX: 1, opacity: 1, duration: 0.5, ease: 'expo.out' }, B0 + 0.9);
      // numerator ↔ transverse gap (blue)
      fadeIn([f1.querySelector('.n'), f1.querySelector('.up')], B0 + 1.1);
      tl.to(gapTg, { opacity: 1, duration: 0.3 }, B0 + 1.1);
      tl.fromTo(ga, { attr: { 'stroke-width': 0 } }, { attr: { 'stroke-width': 5 }, duration: 0.4, ease: 'back.out(3)' }, B0 + 1.1);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B0 + 1.1);
      // denominator ↔ longitudinal gap (purple)
      fadeIn([f1.querySelector('.d'), f1.querySelector('.dn')], B0 + 1.7, { y: -18 });
      tl.to(gapLg, { opacity: 1, duration: 0.3 }, B0 + 1.7);
      tl.fromTo(gb, { attr: { 'stroke-width': 0 } }, { attr: { 'stroke-width': 5 }, duration: 0.4, ease: 'back.out(3)' }, B0 + 1.7);
      tl.call(k.sfx('tick', { gain: 0.5, rate: 1.2 }), null, B0 + 1.7);
      fadeIn([q('.e1'), f2], B0 + 2.4);
      tl.set(f2.children, { opacity: 1 }, B0 + 2.4);
      fadeIn([q('.e2'), f3], B0 + 3.0);
      tl.set(f3.children, { opacity: 1 }, B0 + 3.0);
      tl.call(k.sfx('scribble', { gain: 0.4, rate: 1.2 }), null, B0 + 2.4);
      tl.fromTo(bigx, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, B0 + 3.6);
      Kit.count(tl, bigx.querySelector('.n'), 1, XR, B0 + 3.6, 1.1, (v) => Kit.tr(v, 3));
      tl.call(k.sfx('thud', { gain: 0.6 }), null, B0 + 3.65);
      tl.fromTo(bigxs, { opacity: 0 }, { opacity: 1, duration: 0.5 }, B0 + 4.4);
      tl.call(k.source('Çengel & Ghajar, Şekil 7-27a (düzeltme parametresi x)'), null, B0 + 0.4);
      tl.addLabel('b1', B0 + 5.2);

      // ================= b2: inset chart — lines pivot about (1,1); reading at x = 0,667; gauge needle settles at 1,27
      const B1 = B0 + 5.2;
      Kit.sink(tl, H[1].words, B1);
      tl.to(CAP[1], { opacity: 0, duration: 0.3 }, B1);
      tl.to([eqx, bigx, bigxs], { opacity: 0, y: -20, duration: 0.45, ease: 'power2.in' }, B1);
      tl.to(cellw, { scale: 0.5, x: 6, y: 50, duration: 1.0, ease: 'power3.inOut' }, B1 + 0.1);
      tl.to(ctag, { x: -4, y: -212, scale: 0.8, transformOrigin: '0 0', duration: 1.0, ease: 'power3.inOut' }, B1 + 0.1);
      tl.fromTo(xchip, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, B1 + 0.9);
      Kit.rise(tl, H[2].words, B1 + 0.35);
      tl.to(CAP[2], { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B1 + 0.9);
      tl.to(chartG, { opacity: 1, duration: 0.7, ease: 'power2.out' }, B1 + 0.5);
      tl.call(k.sfx('whoosh', { gain: 0.45, rate: 0.9 }), null, B1 + 0.2);
      // pivot first, then the four flat lines swing into place around it
      tl.to(pivot, { opacity: 1, duration: 0.3 }, B1 + 1.1);
      tl.fromTo(pr, { attr: { r: 40 } }, { attr: { r: 16 }, duration: 0.6, ease: 'back.out(2)' }, B1 + 1.1);
      tl.to(cls, { opacity: 1, duration: 0.3, stagger: 0.05 }, B1 + 1.4);
      tl.to(rot, { u: 1, duration: 1.6, ease: 'back.out(1.3)', onUpdate: setRot }, B1 + 1.6);
      tl.call(k.sfx('swell', { gain: 0.45 }), null, B1 + 1.6);
      tl.to(llabs, { opacity: 1, duration: 0.4 }, B1 + 2.9);
      // Re = 18 230 between 10⁴ and 10⁵, pivot model, reading at x = 0,667
      tl.to(reL, { opacity: 1, duration: 0.01 }, B1 + 3.2);
      Kit.draw(tl, reL, B1 + 3.2, 0.7, 'power2.out');
      tl.to(read, { opacity: 1, duration: 0.2 }, B1 + 3.6);
      tl.to(rd, { v: 1, duration: 0.6, ease: 'power3.out', onUpdate: setRead }, B1 + 3.6);
      tl.to(rdot, { opacity: 1, duration: 0.2 }, B1 + 4.15);
      tl.fromTo(rhalo, { attr: { r: 7 } }, { attr: { r: 18 }, duration: 0.6, ease: 'power2.out' }, B1 + 4.15);
      tl.call(k.sfx('pop', { gain: 0.5 }), null, B1 + 4.15);
      tl.to(rd, { h: 1, duration: 0.5, ease: 'power2.out', onUpdate: setRead }, B1 + 4.3);
      tl.to(pvL, { opacity: 1, duration: 0.01 }, B1 + 4.5);
      Kit.draw(tl, pvL, B1 + 4.5, 0.7, 'power2.out');
      // gauge = magnifier of the χ axis
      tl.to(gauge, { opacity: 1, duration: 0.5 }, B1 + 5.0);
      tl.to(gr, { opacity: 1, duration: 0.3, stagger: 0.15 }, B1 + 5.3);
      tl.to(gd, { opacity: 1, duration: 0.3 }, B1 + 5.7);
      tl.to(rot, { v: C.chi_direct, duration: 0.7, ease: 'power3.out', onUpdate: setNeedle }, B1 + 5.7);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B1 + 5.9);
      tl.to(gp, { opacity: 1, duration: 0.3 }, B1 + 6.5);
      tl.to(rot, { v: C.chi_pivot, duration: 0.6, ease: 'power2.inOut', onUpdate: setNeedle }, B1 + 6.5);
      tl.call(k.sfx('tick', { gain: 0.5, rate: 1.2 }), null, B1 + 6.7);
      tl.to(rot, { v: C.chi_final, duration: 1.4, ease: 'elastic.out(1.1, 0.35)', onUpdate: setNeedle }, B1 + 7.2);
      tl.call(k.sfx('boing', { gain: 0.45, rate: 0.9 }), null, B1 + 7.2);
      tl.fromTo(bigchi, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, B1 + 7.4);
      Kit.count(tl, bigchi.querySelector('.n'), 1, C.chi_final, B1 + 7.4, 1.0, (v) => Kit.tr(v, 2));
      tl.call(k.sfx('thud', { gain: 0.6 }), null, B1 + 7.5);
      tl.fromTo(bigchis, { opacity: 0 }, { opacity: 1, duration: 0.5 }, B1 + 7.9);
      tl.call(k.source('Çengel & Ghajar, Şekil 7-27a, iç grafik · okuma: data/num.js'), null, B1 + 0.5);
      tl.addLabel('b2', B1 + 8.8);

      // ================= b3: interpretation — x < 1 side of the chart lights up
      const B2 = B1 + 8.8;
      Kit.sink(tl, H[2].words, B2);
      tl.to(CAP[2], { opacity: 0, duration: 0.3 }, B2);
      Kit.rise(tl, H[3].words, B2 + 0.35);
      tl.to(CAP[3], { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B2 + 0.9);
      tl.to(zl, { opacity: 1, duration: 0.6 }, B2 + 0.5);
      tl.to(zr, { opacity: 1, duration: 0.6 }, B2 + 0.8);
      tl.to(zlab, { opacity: 1, duration: 0.5 }, B2 + 0.9);
      tl.to(xchipLt, { opacity: 1, duration: 0.4 }, B2 + 0.6);
      tl.fromTo(xchip, { scale: 1 }, { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out', transformOrigin: '0 50%' }, B2 + 0.6);
      tl.fromTo([ga, gb], { attr: { 'stroke-width': 5 } }, { attr: { 'stroke-width': 9 }, duration: 0.3, yoyo: true, repeat: 1, stagger: 0.3 }, B2 + 1.0);
      tl.call(k.sfx('stamp', { gain: 0.5 }), null, B2 + 0.9);
      tl.call(k.source('Çengel & Ghajar, Şekil 7-27a, iç grafik'), null, B2 + 0.3);
      tl.addLabel('b3', B2 + 2.6);

      return {
        tl,
        ambient(A) {
          // water particles flow → through the cell, deflected around the rods; pure function of (A, current geometry)
          const x0 = -10, W = 720;
          const yAt = (x, yb, sg) => {
            let y = yb;
            for (let i = 0; i < 3; i++) {
              const dy = y - rowY(i);
              if (Math.abs(dy) > 2.1 * RR) continue;
              let dmin = 1e9; for (let j = 0; j < 4; j++) dmin = Math.min(dmin, Math.abs(x - colX(j)));
              const bump = Math.exp(-Math.pow(dmin / (1.5 * RR), 2));
              y += (dy === 0 ? sg : Math.sign(dy)) * (2.1 * RR - Math.abs(dy)) * bump;
            }
            return y;
          };
          pEls.forEach((c, n) => {
            const p = parts[n];
            const x = x0 + ((p.ph * W + A * 95 * p.sp) % W), xt = x - 16;
            c.setAttribute('x1', xt.toFixed(1)); c.setAttribute('y1', yAt(xt, p.yb, p.sg).toFixed(1));
            c.setAttribute('x2', x.toFixed(1)); c.setAttribute('y2', yAt(x, p.yb, p.sg).toFixed(1));
            c.setAttribute('opacity', (0.8 * Math.max(0, Math.min(1, (x + 10) / 60, (710 - x) / 60))).toFixed(2));
          });
          if (tl.time() > B1 + 4.8) rhalo.setAttribute('r', (18 + 3 * Math.sin(A * 3)).toFixed(1));
        },
      };
    },
  });
})();
