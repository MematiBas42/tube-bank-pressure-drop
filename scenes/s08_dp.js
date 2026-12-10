/* S8 — Adım 5 · ΔP. Dört adımın sonucu tek denklemde buluşur: her terim kaynağından (tahta, grafik, inset, adım 2) uçarak
   yerine oturur. Bir sıranın "vergisi" 127 Pa'lık bir jetondur (çubuktan doğar); 206 jeton üst üste dizilir, sayaç 26 163 Pa'ya koşar.
   Sürpriz: jeton sütunu suya dönüşür — 2,69 m'lik su sütunu, 1,75 m'lik insanın yanında. Canvas'lar = saf (proxy, ambient zamanı). */
(() => {
  const N = window.NUM, R = N.res, G = N.given, Dv = N.derived;
  const GRAV = 9.81;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  Deck.scene({
    id: 'dp', title: 'Adım 5 · ΔP', speaker: '', music: 'act2', hud: 'light', step: 5,
    holds: [8, 9, 9, 10],
    chain: [1],
    notes: [
      `Önceki dört adımda bulduğumuz her şey tek bir denklemde birleşiyor: ΔP = N_L · f · χ · ρV²max/2. N_L = ${R.NL} ısı transferi hesabından, f = ${Kit.tr(R.f, 2)} Şekil 7-27a grafiğinden (P_L = 4'e uzatılmış okuma), χ = ${Kit.tr(R.chi, 2)} aynı şeklin içindeki inset'ten, ρV²max/2 = ${Kit.tr(R.q_dyn, 1)} Pa ise adım 2'de hesapladığımız dinamik basınç. Burada yeni bir fizik yok; parçaları yerine koyup çarpıyoruz.`,
      `Denklemi iki parçada oku: f · χ · ρV²max/2 bir sıranın kaybı, N_L ise sıra sayısı. ${Kit.tr(R.f, 2)} · ${Kit.tr(R.chi, 2)} · ${Kit.tr(R.q_dyn, 1)} ≈ ${Kit.tr(Dv.perRow)} Pa: su bir sıra çubuğu geçerken basıncından yaklaşık ${Kit.tr(Dv.perRow)} Pa kaybeder. f·χ ≈ ${Kit.tr(R.f * R.chi, 2)} olduğu için her sıra, suyun ${Kit.tr(R.q_dyn)} Pa'lık dinamik basıncının kabaca %${Kit.tr(R.f * R.chi * 100)}'ini "vergi" olarak keser.`,
      `Bütün sıralar aynı geometride ve aynı hızda olduğu için her biri aynı vergiyi keser; toplam kayıp basitçe ${Kit.tr(Dv.perRow)} Pa × ${R.NL} = ${Kit.tr(R.dP)} Pa ≈ ${Kit.tr(R.dP / 1000, 1)} kPa. Bu yaklaşık ${Kit.tr(Dv.dP_bar, 2)} bar eder. Pompanın demet boyunca karşılaması gereken basınç farkı budur.`,
      `${Kit.tr(R.dP / 1000, 1)} kPa çok mu, az mı? h = ΔP/(ρg) ile su sütunu yüksekliğine çevirelim: ${Kit.tr(R.dP)} / (${Kit.tr(G.rho, 1)} · ${Kit.tr(GRAV, 2)}) ≈ ${Kit.tr(Dv.headM, 2)} m. Yani demet, 1,75 m boyundaki bir insandan neredeyse bir metre daha yüksek bir su sütununun tabanındaki basıncı yutuyor. Pompa bu basıncı sürekli yeniden sağlamak zorunda; bir sonraki adımda bunun gücünü hesaplıyoruz.`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-dp');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-dp .bg { left: 0; top: 0; width: 1920px; height: 1080px;
          background: radial-gradient(ellipse 1300px 900px at 28% 30%, #16233A 0%, #0C1420 58%, #070C14 100%); }
        .s-dp .wipe { top: 0; width: 162px; height: 1080px; background: #0C1420; will-change: transform; }
        .s-dp .wipe i { position: absolute; left: 76px; top: 0; width: 9px; height: 100%; border-radius: 5px;
          background: linear-gradient(90deg, #8A2A12, #FF8F5E 45%, #A93A1A); box-shadow: 0 0 22px rgba(228,87,46,.55); }
        .s-dp canvas.lane { left: 100px; top: 800px; width: 1050px; height: 180px; }
        .s-dp canvas.vault { left: 1080px; top: 100px; width: 800px; height: 900px; }
        .s-dp .kick { left: 120px; top: 54px; color: var(--press-hi); }
        .s-dp .hl { color: #F4F7FB; }
        .s-dp .math { left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 120px 196px; will-change: transform; }
        .s-dp .math > * { position: absolute; }
        .s-dp .eq { left: 120px; top: 196px; white-space: nowrap; font: italic 500 104px/1.15 var(--display);
          font-variation-settings: 'SOFT' 100, 'WONK' 1, 'opsz' 144; color: #F3EEE4; }
        .s-dp .eq .t { display: inline-block; will-change: transform; }
        .s-dp .eq .op { display: inline-block; font-style: normal; font-weight: 300; color: rgba(220,230,245,.45); margin: 0 .24em; }
        .s-dp .eq sub { font: 500 .4em/1 var(--text); vertical-align: -.22em; }
        .s-dp .eq .ss { display: inline-block; vertical-align: -.42em; font: 500 .4em/1.02 var(--text); font-style: normal; margin: 0 .02em 0 .06em; }
        .s-dp .eq .ss > span { display: block; }
        .s-dp .eq .t0 { color: var(--press-hi); font-style: normal; }
        .s-dp .eq .t1 { color: var(--hot-hi); } .s-dp .eq .t4 { color: var(--water-hi); }
        .s-dp .val { top: 340px; font: 600 34px/1 var(--mono); white-space: nowrap; }
        .s-dp .tg { top: 390px; font: 600 14px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; white-space: nowrap;
          padding: 6px 11px 5px; border-radius: 99px; border: 1.5px solid currentColor; opacity: .85; }
        .s-dp .card { position: absolute; width: 270px; height: 200px; border-radius: 16px; overflow: hidden; will-change: transform; }
        .s-dp .card > * { position: absolute; }
        .s-dp .card .ct { left: 16px; top: 14px; font: 600 13px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; }
        .s-dp .card .cv { left: 0; right: 0; bottom: 16px; text-align: center; font: italic 600 44px/1 var(--display); white-space: nowrap; }
        .s-dp .card .cv sub { font: 500 .45em/1 var(--text); vertical-align: -.2em; }
        .s-dp .card svg { left: 15px; top: 34px; overflow: visible; }
        .s-dp .c-board { background: radial-gradient(ellipse at 30% 25%, #2C3D35, #18231E); color: #EDEFEA;
          box-shadow: inset 0 0 0 7px #5B3E25, 0 24px 50px rgba(0,0,0,.45); }
        .s-dp .c-board .cv { font-family: var(--display); text-shadow: 0 0 8px rgba(237,239,234,.2); }
        .s-dp .c-paper { background: #F3EEE4; color: #1E1B18; box-shadow: 0 24px 50px rgba(0,0,0,.45); }
        .s-dp .c-paper .ct { color: #4A443D; }
        .s-dp .c-coin { background: linear-gradient(160deg, #173352, #0E2238); color: var(--water-hi);
          box-shadow: inset 0 0 0 2px rgba(127,208,255,.35), 0 24px 50px rgba(0,0,0,.45); }
        .s-dp .c-coin .cv { font: 600 40px/1 var(--mono); font-style: normal; }
        .s-dp .coin { left: 880px; top: 510px; width: 260px; height: 260px; border-radius: 50%; will-change: transform; color: #FFF8EE; text-align: center;
          background: radial-gradient(circle at 34% 28%, #E4DAFF 0%, #A98FFF 24%, #7D5FE6 56%, #4A2FA8 100%);
          box-shadow: inset 0 0 0 9px rgba(255,255,255,.14), inset 0 0 0 15px rgba(40,18,96,.32), 0 26px 60px rgba(0,0,0,.5), 0 0 80px rgba(143,107,242,.45); }
        .s-dp .coin > * { position: absolute; left: 0; right: 0; }
        .s-dp .coin .k1 { top: 40px; font: 600 15px/1 var(--mono); letter-spacing: .2em; text-transform: uppercase; opacity: .85; }
        .s-dp .coin .k2 { top: 66px; font: 700 120px/1 var(--display); letter-spacing: -.03em; font-variant-numeric: tabular-nums;
          text-shadow: 0 3px 0 rgba(40,18,96,.45); }
        .s-dp .coin .k3 { top: 192px; font: 600 30px/1 var(--text); }
        .s-dp .calc { left: 120px; top: 548px; font: 500 44px/1 var(--mono); color: #EEF3FA; white-space: nowrap; }
        .s-dp .calc span { display: inline-block; }
        .s-dp .cap1 { left: 120px; top: 628px; width: 700px; }
        .s-dp .brl { top: 470px; font: 600 16px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; color: var(--press-hi); white-space: nowrap; }
        .s-dp .mul { left: 120px; top: 488px; font: 500 38px/1 var(--mono); color: rgba(235,242,250,.88); white-space: nowrap; }
        .s-dp .mul b { color: var(--hot-hi); font-weight: 600; }
        .s-dp .cnt { left: 110px; top: 540px; font: 700 160px/1 var(--display); color: var(--press-hi); letter-spacing: -.035em; white-space: nowrap;
          font-variant-numeric: tabular-nums; will-change: transform; transform-origin: 0 60%; }
        .s-dp .cnt small { font: 600 .34em/1 var(--text); letter-spacing: 0; margin-left: .32em; color: rgba(195,174,255,.85); }
        .s-dp .sub { left: 120px; top: 716px; font: 500 38px/1 var(--text); color: #EEF3FA; white-space: nowrap; }
        .s-dp .sub b { color: var(--press-hi); font-weight: 700; }
        .s-dp .lanelab { left: 120px; top: 776px; font: 600 14px/1 var(--mono); letter-spacing: .18em; text-transform: uppercase; color: rgba(127,208,255,.62); }
        .s-dp .hf { left: 120px; top: 548px; font: 500 40px/1 var(--text); color: #EEF3FA; white-space: nowrap; }
        .s-dp .hf i { font-family: var(--display); }
        .s-dp .hbig { left: 110px; top: 610px; font: 700 170px/1 var(--display); color: var(--water-hi); letter-spacing: -.035em; white-space: nowrap;
          font-variant-numeric: tabular-nums; }
        .s-dp .hbig small { font: 600 .34em/1 var(--text); letter-spacing: 0; margin-left: .3em; color: rgba(127,208,255,.85); }
        .s-dp .cap3 { left: 120px; top: 812px; width: 880px; }
      `;

      // ---------------------------------------------------------------- layers
      const bg = k.el('div', 'bg', root);
      const lane = k.el('canvas', 'lane', root); lane.width = 1050; lane.height = 180;
      const lx = lane.getContext('2d');
      const vault = k.el('canvas', 'vault', root); vault.width = 800; vault.height = 900;
      const vx = vault.getContext('2d');

      // vault geometry (stage px): 206 coins stack exactly to the 2,69 m water column
      const CX = 1590, FLOOR = 960, PXM = 280, HPX = Dv.headM * PXM, TH = HPX / R.NL, RX = 66, RY = 15;
      const yM = (m) => FLOOR - m * PXM;

      // deco svg: human (1,75 m), glass tube, ruler, level markers
      const HX = 1372, HH = 1.75 * PXM, HT = FLOOR - HH;
      let ticks = '', tlabs = '';
      for (let m = 0; m <= 3.001; m += 0.5) {
        const y = yM(m), big = Math.abs(m - Math.round(m)) < 1e-6;
        ticks += `M1716 ${y} H${big ? 1696 : 1705} `;
        if (big) tlabs += `<text x="1732" y="${y + 8}">${m === 0 ? '0' : Kit.tr(m) + ' m'}</text>`;
      }
      const deco = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs>
            <linearGradient id="dpHum" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F1F5FA"/><stop offset="1" stop-color="#B9C6D6"/></linearGradient>
          </defs>
          <g class="hum" fill="url(#dpHum)">
            <circle cx="${HX}" cy="${HT + 30}" r="30"/>
            <rect x="${HX - 50}" y="${HT + 70}" width="100" height="196" rx="28"/>
            <rect x="${HX - 76}" y="${HT + 78}" width="22" height="176" rx="11"/>
            <rect x="${HX + 54}" y="${HT + 78}" width="22" height="176" rx="11"/>
            <rect x="${HX - 44}" y="${HT + 226}" width="40" height="${HH - 226}" rx="15"/>
            <rect x="${HX + 4}" y="${HT + 226}" width="40" height="${HH - 226}" rx="15"/>
          </g>
          <g class="hlev" opacity="0">
            <path d="M${HX + 40} ${HT} H${CX - 84}" stroke="#E9EEF5" stroke-width="2.5" stroke-dasharray="8 8" fill="none"/>
            <text x="${HX - 42}" y="${HT + 8}" text-anchor="end" font-family="JetBrains Mono" font-weight="600" font-size="26" fill="#E9EEF5">1,75 m</text>
          </g>
          <path class="tube" d="M${CX - 80} ${yM(2.95)} V${FLOOR - 12} Q${CX - 80} ${FLOOR + 10} ${CX - 58} ${FLOOR + 10} H${CX + 58} Q${CX + 80} ${FLOOR + 10} ${CX + 80} ${FLOOR - 12} V${yM(2.95)}"
            fill="none" stroke="rgba(200,232,255,.55)" stroke-width="4" stroke-linecap="round"/>
          <path class="tubehi" d="M${CX - 66} ${yM(2.85)} V${FLOOR - 40}" stroke="rgba(255,255,255,.22)" stroke-width="6" stroke-linecap="round" fill="none"/>
          <g class="ruler" stroke="rgba(233,238,245,.6)" stroke-width="2.5" fill="none">
            <path class="rl" d="M1716 ${FLOOR} V${yM(3)}"/>
            <path class="rt" d="${ticks}"/>
          </g>
          <g class="rlab" font-family="Inter Tight" font-weight="500" font-size="22" fill="rgba(233,238,245,.7)" opacity="0">${tlabs}</g>
          <g class="wlev" opacity="0">
            <path d="M${CX + 84} ${yM(Dv.headM)} H1716" stroke="#7FD0FF" stroke-width="3" stroke-dasharray="7 6"/>
            <text x="1732" y="${yM(Dv.headM) + 14}" font-family="Fraunces" font-weight="700" font-size="42" fill="#7FD0FF">${Kit.tr(Dv.headM, 2)} m</text>
          </g>
        </svg>`, root);
      const hum = deco.querySelector('.hum'), hlev = deco.querySelector('.hlev'), tube = deco.querySelector('.tube'), tubehi = deco.querySelector('.tubehi');
      const rl = deco.querySelector('.rl'), rt = deco.querySelector('.rt'), rlab = deco.querySelector('.rlab'), wlev = deco.querySelector('.wlev');

      // ---------------------------------------------------------------- math group (equation, values, tags, totals)
      const math = k.el('div', 'math', root);
      const eq = k.el('div', 'eq', math, `
        <span class="t t0">ΔP</span><span class="op o0">=</span><span class="t t1">N<sub>L</sub></span><span class="op o1">·</span><span class="t t2">f</span><span class="op o2">·</span><span class="t t3">χ</span><span class="op o3">·</span><span class="t t4">ρV<span class="ss"><span>2</span><span>max</span></span>/2</span>`);
      const T = [0, 1, 2, 3, 4].map((i) => eq.querySelector('.t' + i));
      const OP = [0, 1, 2, 3].map((i) => eq.querySelector('.o' + i));
      const EQX = 120, EQY = 196;
      const tc = (e) => ({ x: EQX + e.offsetLeft + e.offsetWidth / 2, y: EQY + e.offsetTop + e.offsetHeight / 2, l: EQX + e.offsetLeft, r: EQX + e.offsetLeft + e.offsetWidth });
      const TC = T.map(tc);

      const valsTxt = ['?', String(R.NL), Kit.tr(R.f, 2), Kit.tr(R.chi, 2), Kit.tr(R.q_dyn, 1) + ' Pa'];
      const valCol = ['var(--press-hi)', 'var(--hot-hi)', '#F3EEE4', '#F3EEE4', 'var(--water-hi)'];
      const tagTxt = [null, 'ısı hesabı', 'grafik', 'inset', 'adım 2'];
      const tagCol = [null, 'var(--hot-hi)', '#E9DFC9', '#E9DFC9', 'var(--water-hi)'];
      const VAL = T.map((t, i) => { const e = k.el('div', 'val', math, valsTxt[i]); e.style.left = TC[i].x + 'px'; e.style.color = valCol[i]; gsap.set(e, { xPercent: -50 }); return e; });
      const ans = k.el('div', 'val', math, `${Kit.tr(R.dP / 1000, 1)} kPa`); ans.style.left = TC[0].x + 'px'; ans.style.color = valCol[0]; gsap.set(ans, { xPercent: -50 });
      const TAG = T.map((t, i) => { if (!tagTxt[i]) return null; const e = k.el('div', 'tg', math, tagTxt[i]); e.style.left = TC[i].x + 'px'; e.style.color = tagCol[i]; gsap.set(e, { xPercent: -50 }); return e; });

      // bracket under f · χ · ρV²/2 = one row
      const bx1 = TC[2].l - 4, bx2 = TC[4].r + 4, bm = (bx1 + bx2) / 2, by = 432;
      const brSvg = k.svg(`<svg viewBox="0 0 1920 1080"><path d="M${bx1} ${by} Q${bx1} ${by + 18} ${bx1 + 18} ${by + 18} H${bm - 16} Q${bm} ${by + 18} ${bm} ${by + 32} Q${bm} ${by + 18} ${bm + 16} ${by + 18} H${bx2 - 18} Q${bx2} ${by + 18} ${bx2} ${by}" fill="none" stroke="#C3AEFF" stroke-width="3.5" stroke-linecap="round"/></svg>`, math);
      const brPath = brSvg.querySelector('path');
      const brl = k.el('div', 'brl', math, 'bir sıranın kaybı'); brl.style.left = bm + 'px'; gsap.set(brl, { xPercent: -50 });
      const nlRing = k.svg(`<svg viewBox="0 0 1920 1080"><ellipse cx="${TC[1].x}" cy="${TC[1].y + 6}" rx="${(TC[1].r - TC[1].l) / 2 + 26}" ry="78" fill="none" stroke="#FF8F5E" stroke-width="3.5"/></svg>`, math).querySelector('ellipse');

      const mul = k.el('div', 'mul', math, `${Kit.tr(Dv.perRow)} Pa × <b class="rows">0</b> sıra`);
      const rowsEl = mul.querySelector('.rows');
      const cnt = k.el('div', 'cnt', math, `<span class="cv">0</span><small>Pa</small>`);
      const cvEl = cnt.querySelector('.cv');
      const sub = k.el('div', 'sub', math, `≈ <b>${Kit.tr(R.dP / 1000, 1)} kPa</b> = ${Kit.tr(Dv.dP_bar, 2)} bar`);

      // ---------------------------------------------------------------- origin cards (right zone)
      const cardsWrap = k.el('div', '', root); Object.assign(cardsWrap.style, { left: 0, top: 0, width: '1920px', height: '1080px' });
      const cardDefs = [
        { cls: 'c-board', tag: 'Isı hesabı', val: `N<sub>L</sub> = ${R.NL}`, ill: `<svg width="240" height="96" viewBox="0 0 240 96"><g fill="none" stroke="#EDEFEA" stroke-width="2.4" opacity=".85">${[0, 1, 2, 3, 4, 5, 6].map((i) => [0, 1, 2].map((j) => `<circle cx="${32 + i * 30}" cy="${22 + j * 24}" r="7"/>`).join('')).join('')}</g><path d="M6 46 H22 M16 40 L23 46 L16 52" stroke="#9FD8FF" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>` },
        { cls: 'c-paper', tag: 'Grafik · Şek. 7-27a', val: `f = ${Kit.tr(R.f, 2)}`, ill: `<svg width="240" height="96" viewBox="0 0 240 96"><path d="M12 4 V88 H236" stroke="#4A443D" stroke-width="2" fill="none"/><g fill="none" stroke-width="2.4"><path d="M16 10 C 70 34, 140 40, 232 44" stroke="#8A847A"/><path d="M16 26 C 70 46, 140 52, 232 56" stroke="#8A847A"/><path d="M16 40 C 70 56, 140 62, 232 66" stroke="#8A847A"/><path d="M16 52 C 70 66, 140 70, 232 74" stroke="#1E1B18"/></g><path d="M150 6 V88" stroke="#2E8FD8" stroke-width="2" stroke-dasharray="4 4"/><circle cx="150" cy="70" r="6" fill="#E4572E"/></svg>` },
        { cls: 'c-paper', tag: 'İnset · χ–x', val: `χ = ${Kit.tr(R.chi, 2)}`, ill: `<svg width="240" height="96" viewBox="0 0 240 96"><path d="M12 4 V88 H236" stroke="#4A443D" stroke-width="2" fill="none"/><g stroke-width="2.4" fill="none"><path d="M24 12 L216 84" stroke="#8A847A"/><path d="M24 22 L216 76" stroke="#8A847A"/><path d="M24 30 L216 70" stroke="#1E1B18"/></g><circle cx="132" cy="52" r="4" fill="#4A443D"/><path d="M96 6 V88" stroke="#8F6BF2" stroke-width="2" stroke-dasharray="4 4"/><circle cx="96" cy="44" r="6" fill="#E4572E"/></svg>` },
        { cls: 'c-coin', tag: 'Adım 2 · ρV²/2', val: `${Kit.tr(R.q_dyn, 1)} Pa`, ill: `<svg width="240" height="96" viewBox="0 0 240 96"><circle cx="120" cy="46" r="38" fill="#12456E" stroke="#7FD0FF" stroke-width="3"/><circle cx="120" cy="46" r="29" fill="none" stroke="rgba(127,208,255,.45)" stroke-width="2"/><text x="120" y="56" text-anchor="middle" font-family="Fraunces" font-style="italic" font-weight="600" font-size="28" fill="#7FD0FF">ρV²/2</text></svg>` },
      ];
      const CP = [[1250, 236], [1556, 236], [1250, 470], [1556, 470]];
      const CARD = cardDefs.map((d, i) => {
        const c = k.el('div', 'card ' + d.cls, cardsWrap, `<div class="ct">${d.tag}</div>${d.ill}<div class="cv">${d.val}</div>`);
        Object.assign(c.style, { left: CP[i][0] + 'px', top: CP[i][1] + 'px' });
        return c;
      });

      // ---------------------------------------------------------------- per-row coin, calc line, scale texts
      const calc = k.el('div', 'calc', root, `<span style="color:#F3EEE4">${Kit.tr(R.f, 2)}</span> <span>·</span> <span style="color:#F3EEE4">${Kit.tr(R.chi, 2)}</span> <span>·</span> <span style="color:var(--water-hi)">${Kit.tr(R.q_dyn, 1)} Pa</span> <span style="color:var(--press-hi)">≈</span>`);
      const calcParts = [...calc.querySelectorAll('span')];
      const capA = k.el('div', 'cap light cap1', root, `f·χ ≈ ${Kit.tr(R.f * R.chi, 2)}: her sıra, suyun ${Kit.tr(R.q_dyn)} Pa'lık dinamik basıncının yaklaşık <b class="press">%${Kit.tr(R.f * R.chi * 100)}</b>'ini keser.`);
      const coin = k.el('div', 'coin', root, `<div class="k1">1 sıra</div><div class="k2">0</div><div class="k3">Pa</div>`);
      const coinNum = coin.querySelector('.k2');
      const laneLab = k.el('div', 'lanelab', root, 'bir kanal · üstten görünüş · su →');

      const hf = k.el('div', 'hf', root, `h = ΔP / (ρ<i>g</i>) = ${Kit.tr(R.dP)} / (${Kit.tr(G.rho, 1)} · ${Kit.tr(GRAV, 2)})`);
      const hbig = k.el('div', 'hbig', root, `<span class="hv">0,00</span><small>m</small>`);
      const hvEl = hbig.querySelector('.hv');
      const cap3 = k.el('div', 'cap light cap3', root, 'Demetin yuttuğu basınç, <b class="water">insan boyunu aşan</b> bir su sütununun tabanındaki basınca eşit.');

      // ---------------------------------------------------------------- headlines
      const kick = k.el('div', 'kicker kick', root, 'Adım 5 · Basınç düşüşü');
      const H = [
        Kit.headline(k, root, 'Dört adımın sonucu tek denklemde birleşiyor', { x: 120, y: 92, width: 1700, cls: 'hl' }),
        Kit.headline(k, root, `Her sıra ${Kit.tr(Dv.perRow)} Pa {press}vergi{/} keser`, { x: 120, y: 92, width: 1700, cls: 'hl' }),
        Kit.headline(k, root, `${R.NL} sıranın toplam vergisi: {press}ΔP{/}`, { x: 120, y: 92, width: 1700, cls: 'hl' }),
        Kit.headline(k, root, `Bu kayıp ${Kit.tr(Dv.headM, 2)} m'lik {water}su sütununa{/} eşit`, { x: 120, y: 92, width: 1700, cls: 'hl' }),
      ];

      // entrance strips (rows of rods dropping in) — on top of everything, fade after covering
      const strips = Array.from({ length: 12 }, (_, i) => { const s = k.el('div', 'wipe', root, '<i></i>'); s.style.left = i * 160 - 1 + 'px'; return s; });

      // ---------------------------------------------------------------- proxies (canvas + text are derived from these)
      const L = { op: 0, scroll: 0, hi: 0 };
      const V = { op: 1, plate: 0, n: 0, water: 0 };
      const C = { v: 0 };

      // ---------------------------------------------------------------- lane: in-line rods (top view) + Flow particles
      const LW = 1050, LH = 180, SLp = 96, STp = 72, RR = 12, ROWS = [18, 90, 162];
      const cols = []; for (let j = -4; j <= 15; j++) cols.push({ x: 48 + j * SLp, y: 90, r: RR });
      const fld = Flow.field({ U: 85, cyl: cols, period: STp, images: 2 });
      const seeds = []; for (let y = 3; y < LH; y += 6.5) { if (ROWS.some((r) => Math.abs(y - r) < 4.5)) continue; seeds.push([-330, y]); }
      const paths = Flow.paths(fld, seeds, { x0: -400, x1: LW + 260, dt: 1 / 45, maxT: 30 });
      // rod sprite (drawn once)
      const rodS = document.createElement('canvas'); rodS.width = rodS.height = 64;
      { const c = rodS.getContext('2d'), g = c.createRadialGradient(28, 27, 2, 32, 32, 30);
        g.addColorStop(0, 'rgba(255,190,140,1)'); g.addColorStop(0.32, 'rgba(240,110,60,1)'); g.addColorStop(0.42, 'rgba(160,50,22,1)');
        g.addColorStop(0.47, 'rgba(228,87,46,.35)'); g.addColorStop(1, 'rgba(228,87,46,0)');
        c.fillStyle = g; c.beginPath(); c.arc(32, 32, 32, 0, 7); c.fill(); }
      let laneOp = -1;
      function drawLane(A) {
        if (L.op !== laneOp) { lane.style.opacity = L.op; laneOp = L.op; }
        lx.globalCompositeOperation = 'source-over';
        lx.clearRect(0, 0, LW, LH);
        if (L.op <= 0.001) return;
        const off = -(L.scroll % SLp);
        lx.save(); lx.translate(off, 0);
        lx.fillStyle = 'rgba(46,143,216,.07)'; lx.fillRect(-off, 0, LW, LH);
        Flow.draw(lx, paths, A, { per: 3, tail: 0.2, width: 2.2, U: 85, color: (s) => Flow.ramp(s, 0.9) });
        for (const c of cols) {
          const x = c.x + off; if (x < -40 || x > LW + 40) continue;
          for (const y of ROWS) lx.drawImage(rodS, c.x - 30, y - 30, 60, 60);
        }
        if (L.hi > 0.001) {
          const x = 48 + 9 * SLp, pulse = 0.5 + 0.5 * Math.sin(A * 5);
          lx.strokeStyle = `rgba(195,174,255,${L.hi * (0.65 + 0.35 * pulse)})`; lx.lineWidth = 3;
          for (const y of ROWS) { lx.beginPath(); lx.arc(x, y, RR + 7 + 3 * pulse, 0, 7); lx.stroke(); }
          lx.fillStyle = `rgba(143,107,242,${0.12 * L.hi})`; lx.fillRect(x - SLp / 2, 0, SLp, LH);
        }
        lx.restore();
        // soft edges (alpha mask)
        lx.globalCompositeOperation = 'destination-out';
        let g = lx.createLinearGradient(0, 0, 110, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        lx.fillStyle = g; lx.fillRect(0, 0, 110, LH);
        g = lx.createLinearGradient(LW - 110, 0, LW, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
        lx.fillStyle = g; lx.fillRect(LW - 110, 0, 110, LH);
        lx.globalCompositeOperation = 'source-over';
      }

      // ---------------------------------------------------------------- vault: coin stack -> water column
      const gCoin = vx.createLinearGradient(CX - RX, 0, CX + RX, 0);
      gCoin.addColorStop(0, '#3A2390'); gCoin.addColorStop(0.3, '#9277F5'); gCoin.addColorStop(0.5, '#B8A2FF'); gCoin.addColorStop(0.75, '#7A5BE0'); gCoin.addColorStop(1, '#3A2390');
      const gWater = vx.createLinearGradient(CX - RX - 8, 0, CX + RX + 8, 0);
      gWater.addColorStop(0, '#0F3E66'); gWater.addColorStop(0.35, '#2E8FD8'); gWater.addColorStop(0.55, '#4FA9EA'); gWater.addColorStop(1, '#12456E');
      const bub = Array.from({ length: 16 }, (_, i) => { const r = k.rng(31 + i); return { x: (r() - 0.5) * 2 * (RX - 10), sp: 40 + r() * 60, ph: r(), s: 2 + r() * 3.5 }; });
      const flyP = (i, u) => {
        const p0x = 1140, p0y = 880, p2x = CX, p2y = FLOOR - (i + 1) * TH, p1x = 1390, p1y = Math.min(p0y, p2y) - 170;
        const a = 1 - u;
        return [a * a * p0x + 2 * a * u * p1x + u * u * p2x, a * a * p0y + 2 * a * u * p1y + u * u * p2y];
      };
      function drawVault(A) {
        vx.setTransform(1, 0, 0, 1, -1080, -100);
        vx.clearRect(1080, 100, 800, 900);
        if (V.plate > 0.001) {
          vx.globalAlpha = V.plate;
          vx.fillStyle = 'rgba(0,0,0,.45)'; vx.beginPath(); vx.ellipse(CX, FLOOR + 14, 128, 26, 0, 0, 7); vx.fill();
          vx.fillStyle = '#1D2A3B'; vx.beginPath(); vx.ellipse(CX, FLOOR + 8, 112, 22, 0, 0, 7); vx.fill();
          vx.strokeStyle = 'rgba(195,174,255,.35)'; vx.lineWidth = 2; vx.stroke();
          vx.globalAlpha = 1;
        }
        const ns = Math.min(R.NL, Math.floor(V.n + 1e-6));
        if (ns > 0) {
          const top = FLOOR - ns * TH;
          vx.fillStyle = '#3A2390'; vx.beginPath(); vx.ellipse(CX, FLOOR, RX, RY, 0, 0, 7); vx.fill();
          vx.fillStyle = gCoin; vx.fillRect(CX - RX, top, 2 * RX, ns * TH);
          vx.strokeStyle = 'rgba(28,14,70,.55)'; vx.lineWidth = 1; vx.beginPath();
          for (let i = 1; i < ns; i++) { const y = FLOOR - i * TH; vx.moveTo(CX - RX, y); vx.lineTo(CX + RX, y); }
          vx.stroke();
          vx.fillStyle = '#C9B8FF'; vx.beginPath(); vx.ellipse(CX, top, RX, RY, 0, 0, 7); vx.fill();
          vx.strokeStyle = '#EDE6FF'; vx.lineWidth = 2; vx.beginPath(); vx.ellipse(CX, top, RX - 10, RY - 4, 0, 0, 7); vx.stroke();
          const glow = 0.25 + 0.1 * Math.sin(A * 2.2);
          vx.fillStyle = `rgba(143,107,242,${glow * (1 - V.water)})`; vx.beginPath(); vx.ellipse(CX, top, RX + 22, RY + 10, 0, 0, 7); vx.fill();
        }
        // coins in flight (lane -> stack)
        if (V.n > 0.999 && V.n < R.NL) {
          const F = 5;
          for (let i = ns; i < Math.min(R.NL, ns + F); i++) {
            const u = cl((V.n - (i + 1 - F)) / F);
            if (u <= 0 || u >= 1) continue;
            const e = u * u * (3 - 2 * u), [x, y] = flyP(i, e);
            const rx = 26 + (RX - 26) * e, ry = 11 + (RY - 11) * e;
            vx.globalAlpha = Math.min(1, u / 0.15);
            vx.fillStyle = '#5B3FC4'; vx.beginPath(); vx.ellipse(x, y + 4, rx, ry, 0, 0, 7); vx.fill();
            vx.fillStyle = '#B8A2FF'; vx.beginPath(); vx.ellipse(x, y, rx, ry, 0, 0, 7); vx.fill();
          }
          vx.globalAlpha = 1;
        }
        // water rising in the tube, swallowing the coins
        if (V.water > 0.001) {
          const lw = V.water * HPX, yt = FLOOR - lw, wv = 3 * Math.sin(A * 2.4);
          vx.fillStyle = gWater;
          vx.beginPath(); vx.moveTo(CX - RX - 8, FLOOR); vx.lineTo(CX - RX - 8, yt + wv); vx.lineTo(CX + RX + 8, yt - wv); vx.lineTo(CX + RX + 8, FLOOR);
          vx.ellipse(CX, FLOOR, RX + 8, RY + 2, 0, 0, Math.PI); vx.fill();
          vx.fillStyle = 'rgba(160,220,255,.85)'; vx.beginPath(); vx.ellipse(CX, yt, RX + 8, RY - 2, -wv / 120, 0, 7); vx.fill();
          vx.fillStyle = 'rgba(127,208,255,.25)'; vx.beginPath(); vx.ellipse(CX, yt, RX + 26, RY + 8, 0, 0, 7); vx.fill();
          if (lw > 30) {
            vx.strokeStyle = 'rgba(210,240,255,.55)'; vx.lineWidth = 1.5;
            for (const b of bub) {
              const y = FLOOR - 10 - ((b.ph * lw + A * b.sp) % (lw - 20));
              vx.beginPath(); vx.arc(CX + b.x + 3 * Math.sin(A * 3 + b.ph * 9), y, b.s, 0, 7); vx.stroke();
            }
          }
        }
        vx.setTransform(1, 0, 0, 1, 0, 0);
      }

      // text derived from proxies (seek-safe)
      const cache = {};
      const setT = (key, el, txt) => { if (cache[key] !== txt) { cache[key] = txt; el.textContent = txt; } };
      function texts() {
        setT('coin', coinNum, Kit.tr(C.v));
        const ns = Math.min(R.NL, Math.floor(V.n + 1e-6));
        setT('rows', rowsEl, String(ns));
        setT('cnt', cvEl, Kit.tr(ns * Dv.perRow));
        setT('h', hvEl, Kit.tr(V.water * Dv.headM, 2));
        const lvl = V.water * Dv.headM;
        const o = Math.round(HL.op * (lvl >= 1.75 ? 1 : 0.55) * 100) / 100;
        if (cache.hlo !== o) { cache.hlo = o; hlev.setAttribute('opacity', o); }
      }
      const HL = { op: 0 };

      // ================================================================= TIMELINE
      // ---- b0: entrance + equation built term by term
      tl.fromTo(strips, { yPercent: -101 }, { yPercent: 0, duration: 0.75, ease: 'expo.out', stagger: 0.035 }, 0.02);
      tl.fromTo(strips.map((s) => s.firstChild), { scaleY: 1 }, { scaleY: 0, duration: 0.35, ease: 'power2.in', stagger: 0.02 }, 0.8);
      tl.fromTo(bg, { opacity: 0 }, { opacity: 1, duration: 0.01 }, 1.17);
      tl.to(strips, { opacity: 0, duration: 0.4, ease: 'power1.out' }, 1.18);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 1.1 }), null, 0.05);
      tl.call(k.source('Çengel & Ghajar, Bölüm 7-6'), null, 1.2);

      tl.fromTo(kick, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 1.15);
      Kit.rise(tl, H[0].words, 1.2);
      [1, 2, 3].forEach((i) => tl.set(H[i].words, { yPercent: 115 }, 0));
      tl.fromTo(L, { op: 0 }, { op: 1, duration: 0.9, ease: 'power1.out' }, 1.3);
      tl.fromTo(laneLab, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.6);

      tl.fromTo([T[0], OP[0]], { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1 }, 1.5);
      tl.fromTo(VAL[0], { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, 1.9);
      tl.fromTo(CARD, { opacity: 0, y: 40, scale: 0.85, rotate: (i) => [-4, 3, -2, 4][i] }, { opacity: 1, y: 0, scale: 1, rotate: (i) => [-2, 1.5, 1, -1.5][i], duration: 0.7, ease: 'back.out(1.6)', stagger: 0.12 }, 1.7);
      tl.call(k.sfx('flap', { gain: 0.5 }), null, 1.75);
      tl.set(OP.slice(1), { opacity: 0 }, 0);
      const fly0 = 2.6, fdt = 0.62;
      [1, 2, 3, 4].forEach((i, j) => {
        const at = fly0 + j * fdt;
        const cx = CP[j][0] + 135, cy = CP[j][1] + 100, dx = cx - TC[i].x, dy = cy - TC[i].y;
        tl.fromTo(CARD[j], { scale: 1 }, { scale: 1.06, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, at - 0.05);
        tl.fromTo(T[i], { x: dx }, { x: 0, duration: 0.95, ease: 'power3.inOut' }, at);
        tl.fromTo(T[i], { y: dy }, { y: 0, duration: 0.95, ease: 'back.out(1.1)' }, at);
        tl.fromTo(T[i], { opacity: 0, scale: 0.45 }, { opacity: 1, scale: 1, duration: 0.95, ease: 'power2.out' }, at);
        tl.to(CARD[j], { opacity: 0.38, duration: 0.5 }, at + 0.4);
        if (i > 1) tl.fromTo(OP[i - 1], { opacity: 0 }, { opacity: 1, duration: 0.3 }, at + 0.55);
        tl.fromTo(VAL[i], { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, at + 0.85);
        tl.fromTo(TAG[i], { opacity: 0, scale: 0.6 }, { opacity: 0.85, scale: 1, duration: 0.45, ease: 'back.out(2.4)' }, at + 0.95);
        tl.call(k.sfx('pop', { gain: 0.45, rate: 0.9 + j * 0.12 }), null, at + 0.9);
      });
      tl.addLabel('b0', 6.0);

      // ---- b1: one row's tax = coin
      const B1 = 6.0;
      tl.to(CARD, { opacity: 0, x: 80, duration: 0.55, ease: 'power2.in', stagger: 0.05 }, B1);
      Kit.sink(tl, H[0].words, B1);
      Kit.rise(tl, H[1].words, B1 + 0.35);
      tl.fromTo(brPath, { opacity: 0 }, { opacity: 1, duration: 0.01 }, B1 + 0.5);
      Kit.draw(tl, brPath, B1 + 0.5, 0.6, 'power2.out');
      tl.fromTo(brl, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4 }, B1 + 0.9);
      tl.fromTo(L, { hi: 0 }, { hi: 1, duration: 0.5, ease: 'power2.out' }, B1 + 0.9);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B1 + 0.9);
      tl.fromTo(coin, { y: 245, scale: 0.08, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1.0, ease: 'back.out(1.5)' }, B1 + 1.3);
      tl.fromTo(coin, { rotateY: -540, transformPerspective: 900 }, { rotateY: 0, duration: 1.1, ease: 'power3.out' }, B1 + 1.3);
      tl.fromTo(C, { v: 0 }, { v: Dv.perRow, duration: 1.1, ease: 'power3.out' }, B1 + 1.4);
      tl.call(k.sfx('stamp', { gain: 0.7 }), null, B1 + 1.9);
      tl.fromTo(calcParts, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', stagger: 0.14 }, B1 + 1.6);
      tl.fromTo(capA, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B1 + 2.6);
      tl.addLabel('b1', B1 + 4.0);

      // ---- b2: x 206 -> coins stack, counter runs
      const B2 = tl.labels.b1;
      Kit.sink(tl, H[1].words, B2);
      Kit.rise(tl, H[2].words, B2 + 0.35);
      tl.to([calc, capA, brl], { opacity: 0, duration: 0.4 }, B2);
      tl.to(L, { hi: 0, duration: 0.5 }, B2 + 0.2);
      tl.to(laneLab, { opacity: 0, duration: 0.4 }, B2);
      tl.fromTo(V, { plate: 0 }, { plate: 1, duration: 0.5 }, B2);
      // coin flies to the stack base and lies flat
      const cdx = CX - 1010, cdy = FLOOR - TH / 2 - 640;
      tl.to(coin, { x: cdx, duration: 0.85, ease: 'power2.inOut' }, B2 + 0.2);
      tl.to(coin, { y: cdy, duration: 0.85, ease: 'back.in(1.4)' }, B2 + 0.2);
      tl.to(coin, { scaleX: RX / 130, scaleY: RY / 130, duration: 0.85, ease: 'power2.in' }, B2 + 0.2);
      tl.set(coin, { opacity: 0 }, B2 + 1.05);
      tl.set(V, { n: 1 }, B2 + 1.05);
      tl.call(k.sfx('thud', { gain: 0.5 }), null, B2 + 1.05);
      tl.fromTo(nlRing, { opacity: 0, scale: 0.7, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, B2 + 0.5);
      tl.fromTo(mul, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, B2 + 0.6);
      tl.fromTo(cnt, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, B2 + 0.8);
      tl.to(V, { n: R.NL, duration: 4.2, ease: 'power2.inOut' }, B2 + 1.1);
      tl.fromTo(L, { scroll: 0 }, { scroll: SLp * 32, duration: 4.2, ease: 'power2.inOut' }, B2 + 1.1);
      tl.call(k.sfx('rise', { gain: 0.5 }), null, B2 + 1.2);
      const BE = B2 + 5.3;
      tl.call(k.sfx('slam', { gain: 0.7 }), null, BE);
      tl.fromTo(cnt, { scale: 1 }, { scale: 1.07, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, BE);
      tl.to(nlRing, { opacity: 0, duration: 0.5 }, BE + 0.2);
      tl.fromTo(sub, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, BE + 0.3);
      tl.to(VAL[0], { opacity: 0, y: 14, duration: 0.3 }, BE + 0.5);
      tl.fromTo(ans, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, BE + 0.6);
      tl.addLabel('b2', BE + 1.4);

      // ---- b3: the coin stack turns into a 2,69 m water column next to a 1,75 m person
      const B3 = tl.labels.b2;
      Kit.sink(tl, H[2].words, B3);
      Kit.rise(tl, H[3].words, B3 + 0.35);
      tl.call(k.source('Hesap: h = ΔP/(ρg) · data/num.js'), null, B3 + 0.3);
      tl.to(math, { scale: 0.55, duration: 1.0, ease: 'power2.inOut' }, B3);
      tl.to(L, { op: 0, duration: 0.7 }, B3);
      tl.fromTo(hum, { opacity: 0, x: -70 }, { opacity: 0.94, x: 0, duration: 0.9, ease: 'expo.out' }, B3 + 0.5);
      tl.fromTo(HL, { op: 0 }, { op: 1, duration: 0.5 }, B3 + 1.0);
      Kit.draw(tl, [rl, rt], B3 + 0.6, 0.8, 'power2.out');
      tl.fromTo(rlab, { opacity: 0 }, { opacity: 1, duration: 0.5 }, B3 + 1.0);
      tl.fromTo(tube, { opacity: 0 }, { opacity: 1, duration: 0.01 }, B3 + 0.7);
      Kit.draw(tl, tube, B3 + 0.7, 0.9, 'power2.inOut');
      tl.fromTo(tubehi, { opacity: 0 }, { opacity: 1, duration: 0.5 }, B3 + 1.3);
      tl.fromTo(hf, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, B3 + 0.9);
      tl.fromTo(hbig, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, B3 + 1.3);
      tl.to(V, { water: 1, duration: 2.6, ease: 'power1.inOut' }, B3 + 1.5);
      tl.call(k.sfx('bubbles', { gain: 0.55 }), null, B3 + 1.5);
      tl.call(k.sfx('rise', { gain: 0.45, rate: 0.9 }), null, B3 + 1.6);
      tl.fromTo(wlev, { opacity: 0 }, { opacity: 1, duration: 0.4 }, B3 + 4.0);
      tl.fromTo(wlev, { x: 20 }, { x: 0, duration: 0.6, ease: 'back.out(2)' }, B3 + 4.0);
      tl.call(k.sfx('splash', { gain: 0.55 }), null, B3 + 4.05);
      tl.fromTo(cap3, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B3 + 4.3);
      tl.addLabel('b3', B3 + 5.2);

      // initial hidden states for elements revealed later (fromTo immediateRender covers most)
      tl.set([brl, mul, cnt, sub, ans, calc, capA, coin, hf, hbig, cap3, rlab, wlev, tubehi], { opacity: 0 }, 0);
      tl.set(hum, { opacity: 0 }, 0);

      return {
        tl,
        ambient(A) {
          drawLane(A);
          drawVault(A);
          texts();
        },
      };
    },
  });
})();
