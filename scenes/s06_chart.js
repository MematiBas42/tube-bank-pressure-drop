/* S6 — Adım 3: f. Kitabın gerçek (sayısallaştırılmış) Şekil 7-27a eğrileri kağıda çizilir; Re = 18 230 çizgisi beş eğriyi keser
   (büyüteçte okunur); bizim P_L = 4 grafikte yok ("?" grafikten düşer) → okumalar f–P_L log-log mini grafiğine taşınır ve iki eğimle
   köprü kurulur → f ≈ 0,14. Hayalet alternatif: basılı 3,0 eğrisi → 0,17. Tüm sayılar NUM'dan. */
(() => {
  const N = window.NUM, C = N.chart, R = N.res, G = N.given;
  const L10 = Math.log10;
  const KEYS = ['1.25', '1.5', '2.0', '2.5', '3.0'];
  const PLV = KEYS.map(Number);
  const plTxt = (k) => Kit.tr(+k, k === '1.25' ? 2 : 1);
  const P_L = G.SL / G.D;                              // 4
  const P_LAST = PLV[PLV.length - 1];                  // 3,0 — son basılı eğri
  const f3 = C.f_all['3.0'];
  // Örnek 7-7 (PLAN §5 S6 notu, NUM'da yok): kitap S_L/D = 3,33'te eğri dışında f = 0,16 okur. slope_A bu adımdan türetildi
  // (digitize.py: ln(0,16/f3_ex)/ln(3,33/3)) → burada tutarlılık kontrolü yapılır.
  const EX77 = { PL: 3.33, f: 0.16 };
  const chkA = Math.log(EX77.f / C.f3_ex) / Math.log(EX77.PL / P_LAST);
  if (Math.abs(chkA - C.slope_A) > 0.03) console.warn('S6: Örnek 7-7 değerleri slope_A ile tutarsız', chkA, C.slope_A);

  // ---------- main chart geometry (stage px): Re 10..10^6, f 0,1..30, log-log
  const MX0 = 200, MX1 = 1230, MY0 = 262, MY1 = 900, FMIN = 0.1, FMAX = 30;
  const dX = (MX1 - MX0) / 5, dY = (MY1 - MY0) / L10(FMAX / FMIN);
  const X = (Re) => MX0 + (L10(Re) - 1) * dX;
  const Y = (f) => MY1 - L10(f / FMIN) * dY;
  // ---------- mini chart: f vs P_L, log-log. P_L 1,15..4,6 ; f 0,1..0,5
  const mX0 = 960, mX1 = 1760, mY0 = 300, mY1 = 800, PMIN = 1.15, PMAX = 4.6, GMIN = 0.1, GMAX = 0.5;
  const mx = (P) => mX0 + (L10(P / PMIN) / L10(PMAX / PMIN)) * (mX1 - mX0);
  const my = (f) => mY1 - (L10(f / GMIN) / L10(GMAX / GMIN)) * (mY1 - mY0);

  // log-log interpolation along a digitized curve
  const fOn = (pts, Re) => {
    for (let i = 1; i < pts.length; i++) if (pts[i][0] >= Re) {
      const [a, fa] = pts[i - 1], [b, fb] = pts[i];
      const t = Math.log(Re / a) / Math.log(b / a);
      return Math.exp(Math.log(fa) + t * Math.log(fb / fa));
    }
    return pts[pts.length - 1][1];
  };
  const sub = (s) => `<tspan baseline-shift="sub" font-size="70%">${s}</tspan>`;
  const sup = (s) => `<tspan baseline-shift="super" font-size="66%">${s}</tspan>`;

  Deck.scene({
    id: 'chart', title: 'Adım 3 · f (sürtünme faktörü)', speaker: '', music: 'act2', hud: 'dark', step: 3,
    holds: [7, 9, 12, 9],
    notes: [
      `Bir sıranın ${Kit.tr(R.q_dyn)} Pa'lık dinamik basınçtan ne kadarını yediğini f söyler. f'yi formülle hesaplamıyoruz; kitabın Şekil 7-27a grafiğinden okuyoruz. Bu grafik kare sıralı demetler (S_T = S_L) için çizilmiştir ve her eğri bir P_L = S_L/D değerine aittir. İki eksen de logaritmiktir: her kalın çizgi 10 kat demektir. Ekrandaki eğriler kitabın vektör çiziminden sayısallaştırılmış gerçek eğrilerdir.`,
      `Adım 2'de bulduğumuz Re = ${Kit.tr(C.Re)} grafikte hangi dikey çizgide okuyacağımızı seçer. Bu çizgi beş eğriyi keser: ${KEYS.map((k) => `P_L = ${plTxt(k)} için f = ${Kit.tr(C.f_all[k], 3)}`).join('; ')}. P_L büyüdükçe sıralar birbirinden uzaklaşır ve f küçülür: bir sıranın kestiği "vergi" azalır.`,
      `Bizim demette P_L = S_L/D = ${Kit.tr(G.SL * 100)} cm / ${Kit.tr(G.D * 100)} cm = ${Kit.tr(P_L)}; kitaptaki son eğri ise ${Kit.tr(P_LAST, 1)}. Grafiğin dışına taştık. Çözüm: beş okumayı P_L'ye karşı log-log çizip uzatmak (log-log'da doğru = kuvvet yasası). A eğimi kitabın kendi Örnek 7-7 adımından gelir (kitap da S_L/D = ${Kit.tr(EX77.PL, 2)}'te eğri dışında f = ${Kit.tr(EX77.f, 2)} okur): ${Kit.tr(C.slope_A, 3)} → f = ${Kit.tr(C.f4_A, 3)}. B eğimi bu grafiğin 2,5→3,0 aralığından: ${Kit.tr(C.slope_B, 2)} → f = ${Kit.tr(C.f4_B, 3)}. İkisinin ortalaması f ≈ ${Kit.tr(C.f4, 2)}.`,
      `Başka bir yol: P_L = ${Kit.tr(P_L)} için doğrudan basılı son eğriyi (${Kit.tr(P_LAST, 1)}) kullanmak → f ≈ ${Kit.tr(R.f_P3, 2)}. Bu daha büyük, temkinli bir değerdir. Güven sahnesinde etkisini göreceğiz (ΔP ≈ ${Kit.tr(R.dP_P3 / 1000, 1)} kPa). Kağıtta ana çözüm f = ${Kit.tr(C.f4, 2)}; alternatif bir "Not:" satırında.`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-chart');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-chart .sheet { left: 0; top: 0; width: 1920px; height: 1080px; background-color: var(--paper);
          background-image: linear-gradient(rgba(46,143,216,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(46,143,216,.05) 1px, transparent 1px);
          background-size: 24px 24px; box-shadow: -40px 0 80px rgba(0,0,0,.45); will-change: transform; }
        .s-chart .sheet > * { position: absolute; }
        .s-chart .cam { left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; }
        .s-chart .kick { left: 124px; top: 58px; color: var(--press); }
        .s-chart .cap { left: 124px; top: 180px; width: 1500px; font-size: 28px; white-space: nowrap; }
        .s-chart .cap sub { font-size: .6em; vertical-align: -.22em; }
        .s-chart .headline sub { font-size: .6em; vertical-align: baseline; }
        .s-chart .headline sub .wm { vertical-align: -.3em !important; }
        .s-chart svg text { font-family: var(--text); }
        .s-chart .gM { stroke: rgba(30,27,24,.34); stroke-width: 1.6; }
        .s-chart .gm { stroke: rgba(30,27,24,.12); stroke-width: 1; }
        .s-chart .frame { fill: none; stroke: var(--ink); stroke-width: 2.2; }
        .s-chart .tk { font: 500 22px var(--mono); fill: var(--ink2); }
        .s-chart .tkm { font: 500 16px var(--mono); fill: var(--mute); }
        .s-chart .ax { font: italic 500 28px var(--display); fill: var(--ink); }
        .s-chart .crv { fill: none; stroke: #6C4CD8; stroke-width: 3.6; stroke-linejoin: round; stroke-linecap: round; }
        .s-chart .clab { font: 700 24px var(--text); fill: #4B33A8; }
        .s-chart .loupe { left: 0; top: 0; width: 340px; height: 340px; border-radius: 50%; overflow: hidden; background: #FBF8F2;
          box-shadow: 0 0 0 5px var(--ink), 0 18px 40px rgba(30,27,24,.28); }
        .s-chart .loupe svg { position: absolute; left: 0; top: 0; width: 340px; height: 340px; }
        .s-chart .loupe line, .s-chart .loupe path, .s-chart .loupe circle { vector-effect: non-scaling-stroke; }
        .s-chart .rows { left: 1300px; top: 0; width: 560px; height: 1080px; }
        .s-chart .rows > * { position: absolute; }
        .s-chart .rk { left: 0; top: 316px; font: 600 18px/1 var(--mono); letter-spacing: .14em; color: var(--water); text-transform: uppercase; white-space: nowrap; }
        .s-chart .row { left: 0; width: 520px; height: 64px; display: flex; align-items: center; gap: 18px; }
        .s-chart .row .chip { width: 20px; height: 20px; border-radius: 50%; background: #fff; border: 4px solid #6C4CD8; flex: none; }
        .s-chart .row .pl { font: 500 24px/1 var(--mono); color: var(--ink2); width: 190px; white-space: nowrap; }
        .s-chart .row .pl sub { font-size: .7em; vertical-align: -.25em; }
        .s-chart .row .fv { font: 700 50px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
        .s-chart .row.q .chip { border-color: var(--warn); }
        .s-chart .row.q .pl, .s-chart .row.q .fv { color: var(--warn); }
        .s-chart .bign { left: 92px; top: 700px; font: 700 168px/0.9 var(--display); font-variation-settings: 'SOFT' 30, 'opsz' 144; letter-spacing: -.035em;
          color: var(--ink); white-space: nowrap; }
        .s-chart .bign i { color: #6C4CD8; font-style: italic; padding-right: .1em; }
        .s-chart .bigsub { left: 98px; top: 868px; font: 500 24px/1.3 var(--mono); color: var(--ink2); white-space: nowrap; }
        .s-chart .ex77 { left: 960px; top: 912px; font: italic 400 23px/1.3 var(--text); color: var(--ink2); white-space: nowrap; }
        .s-chart .ex77 sub { font-size: .7em; vertical-align: -.25em; }
        .s-chart .mlab { font: 500 20px var(--text); fill: var(--ink); }
        .s-chart .mlab.b { font-weight: 700; }
      `;

      // ---------- sheet + camera
      const sheet = k.el('div', 'sheet', root);
      const cam = k.el('div', 'cam', sheet);
      cam.style.willChange = 'transform';

      // ---------- main chart SVG
      let grid = '', ticks = '';
      for (let e = 1; e <= 6; e++) for (let m = 1; m <= 9; m++) {
        const v = m * 10 ** e; if (v > 1e6) break;
        const x = X(v).toFixed(1);
        grid += `<line class="${m === 1 ? 'gM' : 'gm'}" x1="${x}" y1="${MY0}" x2="${x}" y2="${MY1}"/>`;
        if (m === 1) ticks += `<text class="tk" x="${x}" y="${MY1 + 38}" text-anchor="middle">10${sup(e)}</text>`;
        else if ((m === 2 || m === 5) && e < 6) ticks += `<text class="tkm" x="${x}" y="${MY1 + 30}" text-anchor="middle">${m}</text>`;
      }
      for (const e of [-1, 0, 1]) for (let m = 1; m <= 9; m++) {
        const v = m * 10 ** e; if (v > FMAX + 1e-9) break;
        const y = Y(v).toFixed(1);
        grid += `<line class="${m === 1 ? 'gM' : 'gm'}" x1="${MX0}" y1="${y}" x2="${MX1}" y2="${y}"/>`;
        if ([1, 2, 3, 5].includes(m)) ticks += `<text class="${m === 1 ? 'tk' : 'tkm'}" x="${MX0 - 12}" y="${+y + 7}" text-anchor="end">${Kit.tr(v, v < 1 ? 1 : 0)}</text>`;
      }
      grid += `<line class="gM" x1="${MX0}" y1="${Y(FMAX)}" x2="${MX1}" y2="${Y(FMAX)}"/>`;
      ticks += `<text class="tkm" x="${MX0 - 12}" y="${Y(20) + 7}" text-anchor="end">20</text><text class="tkm" x="${MX0 - 12}" y="${Y(FMAX) + 7}" text-anchor="end">30</text>`;

      // curves: digitized points + the reading point inserted (it lies on the original vector curve) → dots sit exactly on the drawn path
      const pts = {};
      KEYS.forEach((key) => {
        const p = N.curves[key].map((q) => q.slice());
        const i = p.findIndex((q) => q[0] > C.Re);
        if (i > 0) p.splice(i, 0, [C.Re, C.f_all[key]]);
        pts[key] = p;
      });
      const dPath = (p) => 'M' + p.map(([re, f]) => `${X(re).toFixed(2)} ${Y(f).toFixed(2)}`).join(' L');
      // curve labels: 1,25/1,5/2,0 near Re ≈ 13–18 (above/below their own curve), 2,5/3,0 left of their first point (as in the book)
      const labPos = {
        '1.25': { x: X(18) + 6, y: Y(fOn(pts['1.25'], 18)) - 16, a: 'start', t: `P${sub('L')} = 1,25` },
        '1.5': { x: X(13) + 8, y: Y(fOn(pts['1.5'], 13)) + 36, a: 'start', t: plTxt('1.5') },
        '2.0': { x: X(13) + 8, y: Y(fOn(pts['2.0'], 13)) + 36, a: 'start', t: plTxt('2.0') },
        '2.5': { x: X(pts['2.5'][0][0]) - 12, y: Y(pts['2.5'][0][1]) + 8, a: 'end', t: plTxt('2.5') },
        '3.0': { x: X(pts['3.0'][0][0]) - 12, y: Y(pts['3.0'][0][1]) + 16, a: 'end', t: plTxt('3.0') },
      };
      const xR = X(C.Re);
      const dots = KEYS.map((key) => ({ x: xR, y: Y(C.f_all[key]) }));
      const LB = { x: 430, y: 284, w: 380, h: 156 };
      const rodC = [[650, 330], [730, 330], [650, 400], [730, 400]];
      const msvg = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs>
            <radialGradient id="s6rod" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FF8F5E"/><stop offset=".6" stop-color="#E4572E"/><stop offset="1" stop-color="#8A2A12"/></radialGradient>
            <clipPath id="s6clip"><rect x="${MX0}" y="${MY0}" width="${MX1 - MX0}" height="${MY1 - MY0}"/></clipPath>
          </defs>
          <g class="grid">${grid}</g>
          <rect class="frame" x="${MX0}" y="${MY0}" width="${MX1 - MX0}" height="${MY1 - MY0}"/>
          <g class="ticks">${ticks}
            <text class="ax" x="${(MX0 + MX1) / 2}" y="${MY1 + 80}" text-anchor="middle">Re = ρV${sub('max')}D / μ</text>
            <text class="ax" x="${MX0 - 86}" y="${(MY0 + MY1) / 2}" text-anchor="middle" transform="rotate(-90 ${MX0 - 86} ${(MY0 + MY1) / 2})">sürtünme faktörü, f</text>
          </g>
          <g class="legend">
            <rect x="${LB.x}" y="${LB.y}" width="${LB.w}" height="${LB.h}" rx="10" fill="#FBF8F2" stroke="rgba(30,27,24,.25)" stroke-width="1.5"/>
            <text x="${LB.x + 22}" y="${LB.y + 62}" style="font: italic 600 34px var(--display); fill: #4B33A8">P${sub('L')} = S${sub('L')}/D</text>
            <text x="${LB.x + 22}" y="${LB.y + 112}" style="font: 500 21px var(--mono); fill: var(--ink2)">kare: S${sub('T')} = S${sub('L')}</text>
            <g class="lflow">${[0, 1, 2, 3, 4, 5].map(() => `<circle r="4.5" fill="#2E8FD8"/>`).join('')}</g>
            ${rodC.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="url(#s6rod)"/>`).join('')}
            <path d="M650 302 H730 M650 296 V308 M730 296 V308" stroke="#1E1B18" stroke-width="2" fill="none"/>
            <text x="690" y="292" text-anchor="middle" style="font: 500 17px var(--mono); fill: var(--ink2)">S${sub('L')}</text>
            <path d="M770 330 V400 M764 330 H776 M764 400 H776" stroke="#1E1B18" stroke-width="2" fill="none"/>
            <text x="782" y="372" style="font: 500 17px var(--mono); fill: var(--ink2)">S${sub('T')}</text>
          </g>
          <g class="curves" clip-path="url(#s6clip)">
            ${KEYS.map((key) => `<path class="crv c${key.replace('.', '')}" d="${dPath(pts[key])}"/>`).join('')}
          </g>
          <path class="glow3" d="${dPath(pts['3.0'])}" fill="none" stroke="#F2B33D" stroke-width="12" stroke-linecap="round" opacity="0"/>
          <g class="clabs">${KEYS.map((key) => { const p = labPos[key]; return `<text class="clab" x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="${p.a}">${p.t}</text>`; }).join('')}</g>
          <g class="reline" opacity="0">
            <line class="rl" x1="0" y1="${MY0}" x2="0" y2="${MY1}" stroke="#2E8FD8" stroke-width="3.5"/>
            <rect class="rp" x="0" y="${MY0 + 12}" width="196" height="44" rx="22" fill="#2E8FD8"/>
            <text class="rt" x="0" y="${MY0 + 42}" style="font: 700 24px var(--text); fill: #fff">Re = 10</text>
          </g>
          <g class="dots">${dots.map((d) => `<g transform="translate(${d.x.toFixed(2)} ${d.y.toFixed(2)})"><circle class="halo" r="14" fill="rgba(108,76,216,.22)"/><circle r="6" fill="#fff" stroke="#6C4CD8" stroke-width="3"/></g>`).join('')}</g>
          <g class="qdot" transform="translate(${xR} ${Y(f3)})" opacity="0">
            <g class="qin"><circle r="20" fill="#fff" stroke="#E8463A" stroke-width="4"/>
            <text y="9" text-anchor="middle" style="font: 800 26px var(--text); fill: #E8463A">?</text></g>
          </g>
          <g class="qlab" opacity="0">
            <path d="M${xR + 22} ${Y(f3) + 24} L ${xR + 70} ${Y(0.118) - 8}" stroke="#E8463A" stroke-width="2.4" fill="none"/>
            <text x="${xR + 78}" y="${Y(0.118) + 2}" style="font: 700 26px var(--text); fill: #E8463A">P${sub('L')} = ${Kit.tr(P_L)} eğrisi yok</text>
          </g>
        </svg>`, cam);
      const curves = KEYS.map((key) => msvg.querySelector('.c' + key.replace('.', '')));
      const clabs = [...msvg.querySelectorAll('.clab')];
      const gridG = msvg.querySelector('.grid'), frame = msvg.querySelector('.frame'), ticksG = msvg.querySelector('.ticks'), legend = msvg.querySelector('.legend');
      const reline = msvg.querySelector('.reline'), rl = msvg.querySelector('.rl'), rp = msvg.querySelector('.rp'), rt = msvg.querySelector('.rt');
      const dotG = [...msvg.querySelectorAll('.dots > g')], halos = [...msvg.querySelectorAll('.halo')];
      const qdot = msvg.querySelector('.qdot'), qin = msvg.querySelector('.qin'), qlab = msvg.querySelector('.qlab'), glow3 = msvg.querySelector('.glow3');
      const lflow = [...msvg.querySelectorAll('.lflow circle')];

      // ---------- loupe (2,5× magnifier over the intersection cluster) + callout cone + leaders (sheet level, unscaled)
      const LP = { cx: 1050, cy: 520, r: 170, z: 2.5 };
      const vx = xR - 10, vy = (Y(C.f_all['1.25']) + Y(f3)) / 2, hv = LP.r / LP.z;
      const ldot = (d) => ({ x: LP.cx + (d.x - vx) * LP.z, y: LP.cy + (d.y - vy) * LP.z });
      const loupe = k.el('div', 'loupe', sheet);
      Object.assign(loupe.style, { left: (LP.cx - LP.r) + 'px', top: (LP.cy - LP.r) + 'px', width: 2 * LP.r + 'px', height: 2 * LP.r + 'px' });
      loupe.innerHTML = `<svg viewBox="${vx - hv} ${vy - hv} ${2 * hv} ${2 * hv}">
          <g>${grid}</g>
          ${KEYS.map((key) => `<path d="${dPath(pts[key])}" fill="none" stroke="#6C4CD8" stroke-width="4"/>`).join('')}
          <line x1="${xR}" y1="${MY0}" x2="${xR}" y2="${MY1}" stroke="#2E8FD8" stroke-width="3"/>
          <g class="ldots">${dots.map((d) => `<circle cx="${d.x.toFixed(2)}" cy="${d.y.toFixed(2)}" r="${(9 / LP.z).toFixed(2)}" fill="#fff" stroke="#6C4CD8" stroke-width="4"/>`).join('')}</g>
        </svg>`;
      const lsvg = loupe.querySelector('svg');
      const ldots = [...lsvg.querySelectorAll('.ldots circle')];
      // external tangents between callout circle (vx,vy,hv) and loupe circle
      const tang = (() => {
        const dx = LP.cx - vx, dy = LP.cy - vy, d = Math.hypot(dx, dy), th = Math.atan2(dy, dx), al = Math.acos((hv - LP.r) / d);
        return [th + al, th - al].map((a) => `M${(vx + hv * Math.cos(a)).toFixed(1)} ${(vy + hv * Math.sin(a)).toFixed(1)} L${(LP.cx + LP.r * Math.cos(a)).toFixed(1)} ${(LP.cy + LP.r * Math.sin(a)).toFixed(1)}`).join(' ');
      })();
      const osvg = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <g class="callout" fill="none" stroke="#1E1B18" stroke-width="2.4">
            <circle class="cc" cx="${vx}" cy="${vy}" r="${hv}"/>
            <path class="ct" d="${tang}" stroke-opacity=".35" stroke-width="2"/>
          </g>
          <g class="leaders" fill="none" stroke="#6C4CD8" stroke-width="2" opacity=".6">
            ${dots.map((d, i) => { const p = ldot(d), ty = 392 + i * 82; return `<path d="M${(p.x + 12).toFixed(1)} ${p.y.toFixed(1)} C ${p.x + 120} ${p.y.toFixed(1)}, 1190 ${ty}, 1292 ${ty}"/>`; }).join('')}
          </g>
        </svg>`, sheet);
      osvg.parentNode.style.zIndex = 2;
      const callout = osvg.querySelector('.callout'), cc = osvg.querySelector('.cc'), ct = osvg.querySelector('.ct');
      const leaders = [...osvg.querySelectorAll('.leaders path')], leadersG = osvg.querySelector('.leaders');

      // ---------- reading rows (right panel)
      const rows = k.el('div', 'rows', sheet);
      const rk = k.el('div', 'rk', rows, `Re = ${Kit.tr(C.Re)} için okunan f`);
      const rowEls = KEYS.map((key, i) => {
        const r = k.el('div', 'row', rows, `<span class="chip"></span><span class="pl">P<sub>L</sub> = ${plTxt(key)}</span><span class="fv">0</span>`);
        r.style.top = (360 + i * 82) + 'px';
        return r;
      });
      const rowQ = k.el('div', 'row q', rows, `<span class="chip"></span><span class="pl">P<sub>L</sub> = ${Kit.tr(P_L, 1)}</span><span class="fv">?</span>`);
      rowQ.style.top = (360 + 5 * 82) + 'px';

      // ---------- mini chart (f vs P_L, log-log)
      let mg = '', mt = '';
      [1.25, 1.5, 2, 2.5, 3, 4].forEach((P) => {
        const x = mx(P).toFixed(1);
        mg += `<line class="${P === P_L ? 'gM' : 'gm'}" x1="${x}" y1="${mY0}" x2="${x}" y2="${mY1}"/>`;
        mt += `<text class="tk" x="${x}" y="${mY1 + 36}" text-anchor="middle">${Kit.tr(P, P === 1.25 ? 2 : P % 1 ? 1 : 0)}</text>`;
      });
      [0.1, 0.15, 0.2, 0.3, 0.4, 0.5].forEach((f) => {
        const y = my(f).toFixed(1);
        mg += `<line class="${f === 0.1 ? 'gM' : 'gm'}" x1="${mX0}" y1="${y}" x2="${mX1}" y2="${y}"/>`;
        mt += `<text class="tk" x="${mX0 - 12}" y="${+y + 7}" text-anchor="end">${Kit.tr(f, f === 0.15 ? 2 : 1)}</text>`;
      });
      const mp = PLV.map((P, i) => ({ x: mx(P), y: my(C.f_all[KEYS[i]]) }));
      const p3 = mp[4];
      const pA = { x: mx(P_L), y: my(C.f4_A) }, pB = { x: mx(P_L), y: my(C.f4_B) }, p4 = { x: mx(P_L), y: my(C.f4) };
      const pG = { x: mx(P_L), y: my(R.f_P3) }, pG3 = { x: mx(P_L), y: my(f3) };
      const hx = mx(P_LAST);
      const ssvg = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs><pattern id="s6hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="16" height="16" fill="rgba(232,70,58,.04)"/><line x1="0" y1="0" x2="0" y2="16" stroke="rgba(232,70,58,.22)" stroke-width="3"/></pattern></defs>
          <g class="maxes">
            <g>${mg}</g>
            <rect class="frame" x="${mX0}" y="${mY0}" width="${mX1 - mX0}" height="${mY1 - mY0}"/>
            ${mt}
            <text class="ax" x="${(mX0 + mX1) / 2}" y="${mY1 + 80}" text-anchor="middle">P${sub('L')} = S${sub('L')} / D</text>
            <text class="ax" x="${mX0 - 76}" y="${(mY0 + mY1) / 2 + 10}" text-anchor="middle">f</text>
            <text x="${mX0 + 16}" y="${mY1 - 18}" style="font: 600 18px var(--mono); letter-spacing: .1em; fill: #2E8FD8">Re = ${Kit.tr(C.Re)}</text>
          </g>
          <g class="hatch"><rect x="${hx}" y="${mY0}" width="${mX1 - hx}" height="${mY1 - mY0}" fill="url(#s6hatch)"/>
            <text x="${(hx + mX1) / 2}" y="${mY1 - 18}" text-anchor="middle" style="font: 700 20px var(--text); fill: #E8463A">kitapta eğri yok</text></g>
          <path class="mline" d="M${mp.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L')}" fill="none" stroke="#6C4CD8" stroke-width="3.5" stroke-linejoin="round"/>
          <path class="wedge" d="M${p3.x} ${p3.y} L${pA.x} ${pA.y} L${pB.x} ${pB.y} Z" fill="rgba(242,179,61,.30)" opacity="0"/>
          <line class="brA" x1="${p3.x}" y1="${p3.y}" x2="${p3.x}" y2="${p3.y}" stroke="#1E1B18" stroke-width="3" stroke-dasharray="10 7"/>
          <line class="brB" x1="${p3.x}" y1="${p3.y}" x2="${p3.x}" y2="${p3.y}" stroke="#1E1B18" stroke-width="3" stroke-dasharray="3 6" stroke-linecap="round"/>
          <g class="endA" opacity="0"><circle cx="${pA.x}" cy="${pA.y}" r="6" fill="#1E1B18"/>
            <text x="${pA.x + 16}" y="${pA.y + 2}" class="mlab b">A ${Kit.tr(C.f4_A, 3)}</text></g>
          <g class="endB" opacity="0"><circle cx="${pB.x}" cy="${pB.y}" r="6" fill="#1E1B18"/>
            <text x="${pB.x + 16}" y="${pB.y + 16}" class="mlab b">B ${Kit.tr(C.f4_B, 3)}</text></g>
          <g class="legAB" opacity="0">
            <rect x="1170" y="${mY0 + 16}" width="578" height="96" rx="8" fill="rgba(251,248,242,.94)"/>
            <line x1="1186" y1="${mY0 + 48}" x2="1236" y2="${mY0 + 48}" stroke="#1E1B18" stroke-width="3" stroke-dasharray="10 7"/>
            <text x="1250" y="${mY0 + 55}" class="mlab"><tspan class="mlab b">A</tspan> Örnek 7-7 adımı · eğim ${Kit.tr(C.slope_A, 3)}</text>
            <line x1="1186" y1="${mY0 + 88}" x2="1236" y2="${mY0 + 88}" stroke="#1E1B18" stroke-width="3" stroke-dasharray="3 6" stroke-linecap="round"/>
            <text x="1250" y="${mY0 + 95}" class="mlab"><tspan class="mlab b">B</tspan> bu grafikte 2,5→3,0 · eğim ${Kit.tr(C.slope_B, 2)}</text>
          </g>
          <g class="ghost" opacity="0">
            <line class="gl" x1="${p3.x}" y1="${p3.y}" x2="${p3.x}" y2="${p3.y}" stroke="#8A847A" stroke-width="3" stroke-dasharray="6 6"/>
            <g class="gc"><circle cx="${pG.x}" cy="${pG.y}" r="17" fill="none" stroke="#8A847A" stroke-width="3" stroke-dasharray="5 5"/>
              <text x="${(hx + mX1) / 2 + 6}" y="${pG.y - 72}" text-anchor="middle" style="font: 700 30px var(--text); fill: #6F695F">f = ${Kit.tr(R.f_P3, 2)}</text>
              <text x="${(hx + mX1) / 2 + 6}" y="${pG.y - 44}" text-anchor="middle" style="font: 500 20px var(--text); fill: #6F695F">basılı ${Kit.tr(P_LAST, 1)} eğrisi</text></g>
          </g>
          <g class="mpts">${mp.map((p) => `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><circle r="10" fill="#fff" stroke="#6C4CD8" stroke-width="4.5"/></g>`).join('')}</g>
          <g class="p4" transform="translate(${p4.x} ${p4.y})" opacity="0">
            <circle class="p4h" r="30" fill="rgba(108,76,216,.16)"/><rect x="-13" y="-13" width="26" height="26" rx="4" fill="#6C4CD8" stroke="#fff" stroke-width="3"/></g>
        </svg>`, sheet);
      const maxes = ssvg.querySelector('.maxes'), hatch = ssvg.querySelector('.hatch'), mline = ssvg.querySelector('.mline');
      const mpts = [...ssvg.querySelectorAll('.mpts > g')], wedge = ssvg.querySelector('.wedge');
      const brA = ssvg.querySelector('.brA'), brB = ssvg.querySelector('.brB'), endA = ssvg.querySelector('.endA'), endB = ssvg.querySelector('.endB');
      const legAB = ssvg.querySelector('.legAB'), ghost = ssvg.querySelector('.ghost'), gl = ssvg.querySelector('.gl'), gc = ssvg.querySelector('.gc');
      const p4g = ssvg.querySelector('.p4'), p4h = ssvg.querySelector('.p4h');
      const bign = k.el('div', 'bign', sheet, `<i>f</i> ≈ <span class="n">${Kit.tr(C.f4, 2)}</span>`);
      const bigsub = k.el('div', 'bigsub', sheet, `ortalama (${Kit.tr(C.f4_A, 3)} + ${Kit.tr(C.f4_B, 3)}) / 2`);
      const ex77 = k.el('div', 'ex77', sheet, `Kitap da Örnek 7-7'de eğri dışında okur: S<sub>L</sub>/D = ${Kit.tr(EX77.PL, 2)} → f = ${Kit.tr(EX77.f, 2)}`);

      // ---------- headlines (one per beat, same slot)
      const kick = k.el('div', 'kicker kick', sheet, 'Adım 3 · sürtünme faktörü f');
      const hl = (t) => Kit.headline(k, sheet, t, { x: 120, y: 92, size: 62, width: 1500 });
      const H = [
        hl('Kitabın gerçek eğrileri: f, Re ve P<sub>L</sub>\'ye bağlı'),
        hl(`Re = ${Kit.tr(C.Re)} çizgisi beş eğriyi keser`),
        hl(`P<sub>L</sub> = ${Kit.tr(P_L)} kitapta yok: köprüyü biz kurarız`),
        hl(`Alternatif: basılı ${Kit.tr(P_LAST, 1)} eğrisi → f = ${Kit.tr(R.f_P3, 2)}`),
      ];
      const CAP = [
        `Çengel Şekil 7-27a, kare sıralı demet. Her eğri bir P<sub>L</sub> = S<sub>L</sub>/D değeri; iki eksen de logaritmik.`,
        `Her kesişim, o P<sub>L</sub> için bir sıranın f'si. Sıralar seyreldikçe (P<sub>L</sub> ↑) f küçülür.`,
        `Okumaları P<sub>L</sub>'ye karşı log-log çiz; ${Kit.tr(P_LAST, 1)}'dan ${Kit.tr(P_L)}'e iki eğimle uzat, ortalamayı al.`,
        `Daha büyük, temkinli bir okuma. Etkisini güven sahnesinde göreceğiz; ana çözüm f ≈ ${Kit.tr(C.f4, 2)}.`,
      ].map((h) => k.el('div', 'cap', sheet, h));

      // ---------- proxies
      const st = { lre: 1, A: 0, B: 0, G: 0 };
      const setRe = () => {
        const x = X(10 ** st.lre);
        rl.setAttribute('x1', x); rl.setAttribute('x2', x);
        rp.setAttribute('x', x + 10); rt.setAttribute('x', x + 26);
        rt.textContent = 'Re = ' + Kit.tr(10 ** st.lre);
      };
      const setBr = () => {
        brA.setAttribute('x2', Kit.lerp(p3.x, pA.x, st.A)); brA.setAttribute('y2', Kit.lerp(p3.y, pA.y, st.A));
        brB.setAttribute('x2', Kit.lerp(p3.x, pB.x, st.B)); brB.setAttribute('y2', Kit.lerp(p3.y, pB.y, st.B));
        gl.setAttribute('x2', Kit.lerp(p3.x, pG3.x, st.G)); gl.setAttribute('y2', Kit.lerp(p3.y, pG3.y, st.G));
      };
      setRe(); setBr();

      // initial hidden states
      tl.set(H.slice(1).flatMap((h) => h.words), { yPercent: 115 }, 0);
      tl.set(CAP, { opacity: 0, y: 16 }, 0);
      tl.set([reline, qdot, qlab, callout, leadersG, loupe], { opacity: 0 }, 0);
      tl.set(dotG, { scale: 0, transformOrigin: '50% 50%' }, 0);
      tl.set([rk, ...rowEls, rowQ], { opacity: 0 }, 0);
      tl.set([maxes, hatch, mline, legAB, ghost, bign, bigsub, ex77, brA, brB], { opacity: 0 }, 0);
      tl.set(mpts, { scale: 0, transformOrigin: '50% 50%' }, 0);

      // ================= b0: graph paper slides in over the previous scene, the book's curves draw themselves
      tl.fromTo(sheet, { xPercent: 100, rotate: 3 }, { xPercent: 0, rotate: 0, duration: 1.1, ease: 'expo.out' }, 0);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 1.1 }), null, 0.02);
      tl.fromTo(gridG, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.5);
      tl.fromTo(frame, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.6);
      tl.fromTo(ticksG, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 0.8);
      tl.fromTo(kick, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 0.6);
      Kit.rise(tl, H[0].words, 0.8);
      tl.to(CAP[0], { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 1.5);
      Kit.draw(tl, curves, 1.2, 1.7, 'power2.inOut', 0.22);
      tl.call(k.sfx('scribble', { gain: 0.5, rate: 0.9 }), null, 1.25);
      tl.fromTo(clabs, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: 'back.out(2)', stagger: 0.18 }, 2.5);
      tl.fromTo(legend, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 2.2);
      tl.call(k.source('Çengel & Ghajar, Şekil 7-27a (Zukauskas & Ulinskas, 1985)'), null, 0.8);
      tl.addLabel('b0', 4.3);

      // ================= b1: Re line sweeps to 18 230, five intersections pop, a loupe magnifies them, readings stack on the right
      const B0 = 4.3;
      Kit.sink(tl, H[0].words, B0);
      tl.to(CAP[0], { opacity: 0, duration: 0.3 }, B0);
      Kit.rise(tl, H[1].words, B0 + 0.35);
      tl.to(CAP[1], { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B0 + 0.9);
      tl.to(reline, { opacity: 1, duration: 0.3 }, B0 + 0.2);
      tl.to(st, { lre: L10(C.Re), duration: 2.0, ease: 'power3.inOut', onUpdate: setRe }, B0 + 0.3);
      tl.call(k.sfx('whoosh', { gain: 0.45, rate: 1.4 }), null, B0 + 0.4);
      tl.to(dotG, { scale: 1, duration: 0.5, ease: 'back.out(2.6)', stagger: 0.12 }, B0 + 2.3);
      tl.fromTo(halos, { attr: { r: 6 }, opacity: 1 }, { attr: { r: 24 }, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.12 }, B0 + 2.3);
      [0, 1, 2, 3, 4].forEach((i) => tl.call(k.sfx('pop', { gain: 0.4, rate: 0.9 + i * 0.08 }), null, B0 + 2.3 + i * 0.12));
      // loupe
      tl.to(callout, { opacity: 1, duration: 0.01 }, B0 + 2.8);
      Kit.draw(tl, cc, B0 + 2.8, 0.5, 'power2.out');
      tl.fromTo(ct, { opacity: 0 }, { opacity: 1, duration: 0.4 }, B0 + 3.1);
      tl.fromTo(loupe, { opacity: 0, scale: 0.2, x: (vx - LP.cx) * 0.8, y: (vy - LP.cy) * 0.8 },
        { opacity: 1, scale: 1, x: 0, y: 0, duration: 0.8, ease: 'back.out(1.4)' }, B0 + 3.0);
      tl.call(k.sfx('pop', { gain: 0.55, rate: 0.7 }), null, B0 + 3.05);
      tl.fromTo(ldots, { opacity: 0 }, { opacity: 1, duration: 0.25, stagger: 0.1 }, B0 + 3.5);
      tl.to(leadersG, { opacity: 0.6, duration: 0.01 }, B0 + 3.7);
      Kit.draw(tl, leaders, B0 + 3.7, 0.7, 'power2.out', 0.1);
      tl.fromTo(rk, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, B0 + 3.6);
      rowEls.forEach((r, i) => {
        const t = B0 + 3.9 + i * 0.12;
        tl.fromTo(r, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, t);
        Kit.count(tl, r.querySelector('.fv'), 0, C.f_all[KEYS[i]], t, 1.0, (v) => Kit.tr(v, 3));
      });
      tl.call(k.sfx('tick', { gain: 0.45 }), null, B0 + 4.9);
      tl.addLabel('b1', B0 + 5.6);

      // ================= b2: P_L = 4 is missing → "?" falls off the chart → mini chart + bridge → f ≈ 0,14
      const B1 = B0 + 5.6;
      Kit.sink(tl, H[1].words, B1);
      tl.to(CAP[1], { opacity: 0, duration: 0.3 }, B1);
      tl.to([loupe, callout, leadersG], { opacity: 0, duration: 0.4, ease: 'power2.in' }, B1);
      tl.to(loupe, { scale: 0.6, duration: 0.4, ease: 'power2.in' }, B1);
      Kit.rise(tl, H[2].words, B1 + 0.35);
      tl.fromTo(rowQ, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, B1 + 0.4);
      tl.to(qdot, { opacity: 1, duration: 0.2 }, B1 + 0.6);
      tl.fromTo(qin, { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, B1 + 0.6);
      tl.call(k.sfx('boing', { gain: 0.5 }), null, B1 + 0.6);
      tl.fromTo(qlab, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, B1 + 0.9);
      // the "?" steps below the last curve … and falls off the bottom of the chart (gravity)
      tl.to(qdot, { attr: { transform: `translate(${xR} ${Y(f3) + 30})` }, duration: 0.35, ease: 'power2.out' }, B1 + 1.5);
      tl.to(qdot, { attr: { transform: `translate(${xR} 1180)` }, duration: 0.75, ease: 'power2.in' }, B1 + 1.85);
      tl.call(k.sfx('drop', { gain: 0.6 }), null, B1 + 1.9);
      Kit.shake(tl, cam, B1 + 2.55, 8, 0.35, 7);
      tl.to([qlab, qdot], { opacity: 0, duration: 0.3 }, B1 + 2.6);
      tl.to(reline, { opacity: 0.5, duration: 0.4 }, B1 + 2.7);
      // camera: main chart shrinks to the left, readings fly into the mini chart
      tl.to(cam, { scale: 0.52, x: 30, y: 150, duration: 1.3, ease: 'power3.inOut' }, B1 + 2.95);
      tl.call(k.sfx('whoosh', { gain: 0.5, rate: 0.8 }), null, B1 + 2.95);
      tl.to(CAP[2], { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B1 + 3.1);
      tl.to(maxes, { opacity: 1, duration: 0.8, ease: 'power2.out' }, B1 + 3.3);
      tl.to(rk, { opacity: 0, duration: 0.3 }, B1 + 3.0);
      rowEls.forEach((r, i) => {
        const chip = r.querySelector('.chip');
        const cx = 1300 + 10, cy = 360 + i * 82 + 32;
        tl.to(chip, { x: mp[i].x - cx, y: mp[i].y - cy, duration: 0.9, ease: 'power3.inOut' }, B1 + 3.2 + i * 0.08);
        tl.to([r.querySelector('.pl'), r.querySelector('.fv')], { opacity: 0, x: 30, duration: 0.35, ease: 'power2.in' }, B1 + 3.1 + i * 0.05);
        tl.to(chip, { opacity: 0, duration: 0.15 }, B1 + 4.1 + i * 0.08);
        tl.to(mpts[i], { scale: 1, duration: 0.35, ease: 'back.out(2.4)' }, B1 + 4.05 + i * 0.08);
      });
      tl.to(rowQ, { opacity: 0, x: 30, duration: 0.4, ease: 'power2.in' }, B1 + 3.2);
      tl.to(mline, { opacity: 1, duration: 0.01 }, B1 + 4.5);
      Kit.draw(tl, mline, B1 + 4.5, 0.7, 'power2.out');
      tl.to(hatch, { opacity: 1, duration: 0.6 }, B1 + 4.8);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B1 + 4.8);
      // bridge: two slopes from the last printed curve
      tl.to(legAB, { opacity: 1, duration: 0.5 }, B1 + 5.2);
      tl.set(brA, { opacity: 1 }, B1 + 5.4);
      tl.to(st, { A: 1, duration: 0.8, ease: 'power2.inOut', onUpdate: setBr }, B1 + 5.4);
      tl.fromTo(endA, { opacity: 0 }, { opacity: 1, duration: 0.3 }, B1 + 6.1);
      tl.set(brB, { opacity: 1 }, B1 + 6.2);
      tl.to(st, { B: 1, duration: 0.8, ease: 'power2.inOut', onUpdate: setBr }, B1 + 6.2);
      tl.fromTo(endB, { opacity: 0 }, { opacity: 1, duration: 0.3 }, B1 + 6.9);
      tl.call(k.sfx('scribble', { gain: 0.4, rate: 1.3 }), null, B1 + 5.4);
      tl.fromTo(wedge, { opacity: 0 }, { opacity: 1, duration: 0.6 }, B1 + 7.0);
      // f4 drops between the two bridge ends
      tl.fromTo(p4g, { opacity: 0, attr: { transform: `translate(${p4.x} ${p4.y - 120})` } },
        { opacity: 1, attr: { transform: `translate(${p4.x} ${p4.y})` }, duration: 0.6, ease: 'bounce.out' }, B1 + 7.3);
      tl.fromTo(p4h, { attr: { r: 14 } }, { attr: { r: 30 }, duration: 0.8, ease: 'power2.out' }, B1 + 7.6);
      tl.call(k.sfx('thud', { gain: 0.7 }), null, B1 + 7.55);
      tl.fromTo(bign, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, B1 + 7.6);
      Kit.count(tl, bign.querySelector('.n'), f3, C.f4, B1 + 7.6, 1.0, (v) => Kit.tr(v, 2));
      tl.fromTo(bigsub, { opacity: 0 }, { opacity: 1, duration: 0.5 }, B1 + 8.0);
      tl.fromTo(ex77, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, B1 + 8.2);
      tl.call(k.source('Çengel & Ghajar, Şekil 7-27a ve Örnek 7-7 · uzatma: data/num.js'), null, B1 + 3.0);
      tl.addLabel('b2', B1 + 9.0);

      // ================= b3: ghost alternative — printed 3,0 curve used as-is → f = 0,17
      const B2 = B1 + 9.0;
      Kit.sink(tl, H[2].words, B2);
      tl.to(CAP[2], { opacity: 0, duration: 0.3 }, B2);
      tl.to(ex77, { opacity: 0.4, duration: 0.4 }, B2);
      Kit.rise(tl, H[3].words, B2 + 0.35);
      tl.to(CAP[3], { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B2 + 0.9);
      tl.fromTo(glow3, { opacity: 0 }, { opacity: 0.55, duration: 0.6, ease: 'power2.out' }, B2 + 0.4);
      tl.to(ghost, { opacity: 1, duration: 0.2 }, B2 + 0.7);
      tl.to(st, { G: 1, duration: 0.8, ease: 'power2.inOut', onUpdate: setBr }, B2 + 0.7);
      tl.fromTo(gc, { opacity: 0, scale: 0.4, svgOrigin: `${pG.x} ${pG.y}` }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, B2 + 1.4);
      tl.call(k.sfx('shimmer', { gain: 0.45 }), null, B2 + 1.4);
      tl.call(k.source('Çengel & Ghajar, Şekil 7-27a · alternatif okuma'), null, B2 + 0.4);
      tl.addLabel('b3', B2 + 2.8);

      return {
        tl,
        ambient(A) {
          // water particles through the legend cell (continuity object), pure function of A
          lflow.forEach((c, i) => {
            const u = ((A * 0.45 + i / lflow.length) % 1);
            const x = 600 + u * 200;
            const near = Math.min(Math.abs(x - 650), Math.abs(x - 730));
            c.setAttribute('cx', x.toFixed(1));
            c.setAttribute('cy', (365 + (i % 2 ? 7 : -7) * (1 - Math.min(1, near / 40))).toFixed(1));
            c.setAttribute('opacity', (Math.sin(Math.PI * u) * 0.9).toFixed(2));
          });
          // final f point breathes once it has landed
          if (tl.time() > B1 + 8.4) p4h.setAttribute('r', (30 + 4 * Math.sin(A * 3)).toFixed(1));
        },
      };
    },
  });
})();
