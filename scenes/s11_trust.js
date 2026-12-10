/* S11 — Sonuç ne kadar sağlam? Hedef tahtası + ΔP sayı doğrusu: ±%10 bant (grafik okuma payı), bağımsız Zukauskas–Ulinskas
   oku bandın ortasına saplanır (sürpriz), basılı 3,0 eğrisi okuması bandın dışında ayrı bir hayalet ok.
   Hedefin merkezi turuncu çubuk, etrafından mavi parçacıklar akar (Flow). Görsel durum = tl zamanı + ambient(t). */
(() => {
  const N = window.NUM, R = N.res, Dv = N.derived;
  const tr = Kit.tr, kPa = (v) => tr(v / 1000, 1), kW = (v) => tr(v / 1000, 2);
  const bandPct = Math.round((R.dP_hi - R.dP_lo) / 2 / R.dP * 100);
  const diffPct = Math.round((Dv.zuk_perRow_fchi / Dv.chart_perRow_fchi - 1) * 100);

  Deck.scene({
    id: 'trust', title: 'Sonuç ne kadar sağlam?', speaker: '', music: 'act3', hud: 'light', step: 7,
    holds: [9, 10, 11],
    chain: [1],
    notes: [
      `Bu yöntemde iki değer (f ve χ) grafikten gözle okunuyor, üstelik P_L = 4 için eğri dışına uzatma yapıyoruz. Okuma payı yüzünden sonuç yaklaşık ±%${bandPct} oynayabilir: ΔP ${kPa(R.dP_lo)}–${kPa(R.dP_hi)} kPa, Ẇ ${kW(R.W_lo)}–${kW(R.W_hi)} kW. Grafik okumalı bir yöntemde bu belirsizlik normaldir; önemli olan sonucun bu bandın neresinde durduğunu bilmek.`,
      `Grafikten bağımsız bir kontrol: Zukauskas–Ulinskas'ın Euler sayısı bağıntısı. Bu bağıntı sıra başına f·χ ≈ ${tr(Dv.zuk_perRow_fchi, 3)} veriyor; grafikten okuduğumuz f·χ = ${tr(R.f, 2)}·${tr(R.chi, 2)} ≈ ${tr(Dv.chart_perRow_fchi, 3)}. Fark yaklaşık %${diffPct}; bu yoldan ΔP ≈ ${kPa(Dv.dP_zuk)} kPa çıkar ve bandın tam ortasına düşer. İki bağımsız yol aynı yeri gösteriyorsa sonuca güvenebiliriz.`,
      `Başka bir okuma: P_L = 4 eğrisi kitapta olmadığı için en yakın basılı eğriyi (P_L = 3,0) doğrudan kullanmak. O zaman f = ${tr(R.f_P3, 2)} olur; ΔP ≈ ${kPa(R.dP_P3)} kPa, Ẇ ≈ ${kW(R.W_P3)} kW çıkar ve bu nokta bandın dışında, büyük tarafta kalır. Raporlarken ana sonuç f = ${tr(R.f, 2)} ile verilir; alternatif okuma ve etkisi ayrıca not edilir. Grafik okumalı yöntemlerde iyi uygulama budur: belirsizliği saklamak yerine görünür kılmak.`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-trust');

      // ---------- geometry (stage px)
      const X = (kp) => 120 + (kp - 20) * 95;
      const CY = 560, AX = 850, WY = 915;
      const xlo = X(R.dP_lo / 1000), xhi = X(R.dP_hi / 1000), xm = (xlo + xhi) / 2, xmain = X(R.dP / 1000);
      const rr = (xhi - xlo) / 2;
      const xz = X(Dv.dP_zuk / 1000), xalt = X(R.dP_P3 / 1000);

      const css = k.el('style', '', root);
      css.textContent = `
        .s-trust .iris { left: ${xm - 1400}px; top: ${CY - 1400}px; width: 2800px; height: 2800px; border-radius: 50%; will-change: transform;
          background: radial-gradient(circle at 50% 50%, #18233A 0%, #0E1724 30%, #0A1019 52%); box-shadow: 0 0 0 6px rgba(195,174,255,.5), 0 0 60px 20px rgba(143,107,242,.35); }
        .s-trust .world { left: 0; top: 0; width: 1920px; height: 1080px; }
        .s-trust .world > * { position: absolute; }
        .s-trust canvas.flow { left: 0; top: 240px; width: 1920px; height: 620px; }
        .s-trust svg text { font-family: var(--text); }
        .s-trust .kick { left: 124px; top: 68px; color: var(--press-hi); }
        .s-trust .cap { left: 124px; top: 196px; width: 1200px; }
        .s-trust .pill { transform: translate(-50%, 0); padding: 8px 16px; border-radius: 99px; white-space: nowrap; font: 600 24px/1 var(--text);
          background: rgba(10,16,25,.88); border: 2px solid currentColor; }
        .s-trust .pill.main { left: ${xm}px; top: 270px; color: var(--press-hi); }
        .s-trust .pill.zk { left: ${xz + 70}px; top: ${CY + 40}px; color: var(--ok); }
        .s-trust .pill.alt { left: ${xalt - 40}px; top: ${CY - 66}px; color: #EDEFEA; border-style: dashed; }
        .s-trust .card { left: 1330px; top: 250px; width: 480px; border-radius: 14px; padding: 24px 28px; }
        .s-trust .c1 { background: rgba(16,26,40,.96); border: 1.5px solid rgba(51,194,138,.55); box-shadow: 0 24px 60px rgba(0,0,0,.45); color: #EAF2FB; }
        .s-trust .card .kk { font: 600 17px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; color: var(--ok); }
        .s-trust .card .tt { margin-top: 12px; font: 500 23px/1.3 var(--text); color: rgba(234,242,251,.8); }
        .s-trust .c1 .row { display: flex; align-items: flex-end; gap: 22px; margin-top: 18px; }
        .s-trust .c1 .row > div { display: flex; flex-direction: column; gap: 6px; }
        .s-trust .c1 .row b { font: 700 62px/1 var(--display); letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
        .s-trust .c1 .row span { font: 500 17px/1 var(--mono); color: rgba(234,242,251,.6); }
        .s-trust .c1 .row .vs { font: italic 500 30px/1 var(--display); color: rgba(234,242,251,.5); padding-bottom: 30px; }
        .s-trust .c1 .diff { margin-top: 18px; font: 600 30px/1 var(--text); color: var(--ok); }
        .s-trust .c1 .diff b { font: 700 54px/1 var(--display); }
        .s-trust .c2 { background: var(--paper); color: var(--ink); box-shadow: 0 30px 60px rgba(0,0,0,.5); transform: rotate(1deg); }
        .s-trust .c2 .kk { color: var(--mute); }
        .s-trust .c2 .ln { margin-top: 16px; font: 500 25px/1.35 var(--text); }
        .s-trust .c2 .ln b { font-weight: 700; }
        .s-trust .c2 .note { padding-top: 14px; border-top: 2px dashed rgba(30,27,24,.25); color: var(--ink2); }
        .s-trust .c2 .note b { color: #6A4BD0; }
        .s-trust .mini { top: 330px; width: 700px; height: 360px; border-radius: 8px; color: var(--chalk);
          background: radial-gradient(ellipse at 30% 25%, #2C3D35 0%, #213029 45%, #18231E 100%);
          box-shadow: 0 0 0 12px #5B3E25, 0 0 0 15px #3B2715, 0 30px 60px rgba(0,0,0,.55), inset 0 0 100px rgba(0,0,0,.45); }
        .s-trust .mini > * { position: absolute; left: 44px; }
        .s-trust .mini .tg { top: 34px; font: 600 19px/1 var(--mono); letter-spacing: .16em; color: rgba(237,239,234,.6); }
        .s-trust .mini .ck { top: 104px; font: italic 500 84px/1 var(--display); font-variation-settings: 'SOFT' 100, 'WONK' 1; white-space: nowrap;
          text-shadow: 0 0 1px rgba(237,239,234,.9), 0 0 9px rgba(237,239,234,.16); }
        .s-trust .mini .ck sub { font-size: .5em; vertical-align: -.2em; }
        .s-trust .mini .old { position: relative; display: inline-block; color: rgba(237,239,234,.75); }
        .s-trust .mini .old i { position: absolute; left: -8%; top: 52%; width: 116%; height: 7px; border-radius: 4px; background: #FF6A5C; transform-origin: 0 50%; transform: rotate(-6deg); }
        .s-trust .mini .new { color: #7BE3B4; display: inline-block; }
        .s-trust .mini .arr { display: inline-block; color: rgba(237,239,234,.6); font-style: normal; margin: 0 .25em; font-size: .7em; vertical-align: .12em; }
        .s-trust .mini .unit { font-size: .45em; color: rgba(237,239,234,.7); }
        .s-trust .mini .sm { top: 236px; font: 500 27px/1.35 var(--text); color: rgba(237,239,234,.78); width: 620px; }
        .s-trust .m1 { left: 180px; transform: rotate(-1.5deg); } .s-trust .m2 { left: 1040px; transform: rotate(1.2deg); }
        .s-trust .cap3 { top: 760px; left: 124px; width: 1600px; }
      `;

      const iris = k.el('div', 'iris', root);
      const world = k.el('div', 'world', root);

      // ---------- flow canvas (cropped band behind the target)
      const cv = k.el('canvas', 'flow', world); cv.width = 1920; cv.height = 620;
      const ctx = cv.getContext('2d');
      const field = Flow.field({ U: 150, cyl: [{ x: xm, y: CY, r: rr + 14 }] });
      const seeds = []; for (let y = 268; y <= 830; y += 14) seeds.push([-40, y]);
      const paths = Flow.paths(field, seeds, { x1: 1960, dt: 1 / 60, maxT: 22 });
      const fl = { a: 0 };

      // ---------- target + axes SVG
      const ticks = []; for (let v = 20; v <= 34; v++) ticks.push(v);
      const dart = (cls, col, dash) => `<g class="${cls}" opacity="0"><g class="dr">
          <path d="M-176,0 H-14" stroke="${col}" stroke-width="5" stroke-linecap="round" ${dash ? 'stroke-dasharray="10 8"' : ''}/>
          <path d="M0,0 L-24,-9 L-24,9 Z" fill="${dash ? 'none' : col}" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M-176,0 L-204,-20 L-150,-2 Z M-176,0 L-204,20 L-150,2 Z" fill="${dash ? 'none' : col}" stroke="${col}" stroke-width="2.5" stroke-linejoin="round" ${dash ? 'stroke-dasharray="6 5"' : ''}/>
        </g></g>`;
      const svg = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs>
            <radialGradient id="tr-rod" cx=".38" cy=".35" r=".8"><stop offset="0" stop-color="#FFB08A"/><stop offset=".45" stop-color="#E4572E"/><stop offset="1" stop-color="#8A2A12"/></radialGradient>
            <radialGradient id="tr-glow"><stop offset="0" stop-color="#FF8F5E" stop-opacity=".55"/><stop offset="1" stop-color="#FF8F5E" stop-opacity="0"/></radialGradient>
          </defs>
          <g class="tg">
            <circle class="fill" cx="${xm}" cy="${CY}" r="${rr}" fill="rgba(143,107,242,.13)"/>
            <circle class="fill" cx="${xm}" cy="${CY}" r="${rr * 0.66}" fill="rgba(10,16,25,.55)"/>
            <circle class="fill" cx="${xm}" cy="${CY}" r="${rr * 0.33}" fill="rgba(143,107,242,.16)"/>
            <circle class="ring" cx="${xm}" cy="${CY}" r="${rr}" fill="none" stroke="#C3AEFF" stroke-width="4"/>
            <circle class="ring" cx="${xm}" cy="${CY}" r="${rr * 0.66}" fill="none" stroke="#8F6BF2" stroke-width="2.5"/>
            <circle class="ring" cx="${xm}" cy="${CY}" r="${rr * 0.33}" fill="none" stroke="#8F6BF2" stroke-width="2.5"/>
            <path class="cl" d="M${xm - rr - 30},${CY} H${xalt + 120}" stroke="rgba(195,174,255,.35)" stroke-width="2" stroke-dasharray="4 8"/>
            <circle class="glow" cx="${xmain}" cy="${CY}" r="70" fill="url(#tr-glow)"/>
            <circle class="rod" cx="${xmain}" cy="${CY}" r="30" fill="url(#tr-rod)" stroke="#FF8F5E" stroke-width="2"/>
          </g>
          <g class="proj" stroke="rgba(195,174,255,.55)" stroke-width="2" stroke-dasharray="6 7">
            <path d="M${xlo},${CY} V${AX}"/><path d="M${xhi},${CY} V${AX}"/><path d="M${xmain},${CY + 30} V${AX}"/>
          </g>
          <g class="axis">
            <rect class="band" x="${xlo}" y="${AX - 12}" width="${xhi - xlo}" height="24" rx="4" fill="rgba(143,107,242,.55)"/>
            <path class="ax" d="M${X(20)},${AX} H${X(34) + 26}" stroke="#C9D3E0" stroke-width="2.5"/>
            <path class="ah" d="M${X(34) + 14},${AX - 8} L${X(34) + 28},${AX} L${X(34) + 14},${AX + 8}" fill="none" stroke="#C9D3E0" stroke-width="2.5"/>
            <g class="tk" stroke="#C9D3E0" stroke-width="2">${ticks.map((v) => `<path d="M${X(v)},${AX} v${v % 2 ? 7 : 12}"/>`).join('')}</g>
            <g class="tl" font-size="20" fill="rgba(220,228,240,.72)" text-anchor="middle">${ticks.filter((v) => v % 2 === 0).map((v) => `<text x="${X(v)}" y="${AX + 36}">${v}</text>`).join('')}</g>
            <text class="un" x="${X(34) + 44}" y="${AX + 7}" font-size="22" font-weight="600" fill="#C3AEFF">ΔP [kPa]</text>
            <path class="wx" d="M${X(20)},${WY} H${X(34)}" stroke="rgba(242,179,61,.6)" stroke-width="2"/>
            <text class="un2" x="${X(34) + 44}" y="${WY + 7}" font-size="22" font-weight="600" fill="#F2B33D">Ẇ [kW]</text>
          </g>
          <g class="bl" font-weight="700" font-size="27">
            <text x="${xlo - 12}" y="${AX - 26}" text-anchor="end" fill="#C3AEFF">${kPa(R.dP_lo)}</text>
            <text x="${xhi + 12}" y="${AX - 26}" text-anchor="start" fill="#C3AEFF">${kPa(R.dP_hi)}</text>
            <text x="${xmain}" y="${AX - 26}" text-anchor="middle" fill="#FFFFFF">${kPa(R.dP)}</text>
          </g>
          <g class="wl" font-weight="700" font-size="24" fill="#F2B33D" text-anchor="middle">
            ${[[xlo, R.W_lo], [xmain, R.W], [xhi, R.W_hi]].map(([x, w]) => `<path d="M${x},${WY - 7} V${WY + 7}" stroke="#F2B33D" stroke-width="2.5"/><text x="${x}" y="${WY + 36}">${kW(w)}</text>`).join('')}
          </g>
          <g class="altax" opacity="0">
            <path d="M${xalt},${CY + 12} V${AX}" stroke="rgba(237,239,234,.55)" stroke-width="2" stroke-dasharray="6 7"/>
            <circle cx="${xalt}" cy="${AX}" r="8" fill="#0A1019" stroke="#EDEFEA" stroke-width="3"/>
            <text x="${xalt}" y="${AX - 26}" text-anchor="middle" font-size="27" font-weight="700" fill="#EDEFEA">${kPa(R.dP_P3)}</text>
            <path d="M${xalt},${WY - 7} V${WY + 7}" stroke="#F2B33D" stroke-width="2.5"/>
            <text x="${xalt}" y="${WY + 36}" text-anchor="middle" font-size="24" font-weight="700" fill="#F2B33D">${kW(R.W_P3)}</text>
          </g>
          <circle class="rip rip1" cx="${xz}" cy="${CY}" r="10" fill="none" stroke="#33C28A" stroke-width="4" opacity="0"/>
          <circle class="rip rip2" cx="${xalt}" cy="${CY}" r="10" fill="none" stroke="#EDEFEA" stroke-width="3" opacity="0"/>
          ${dart('d1', '#33C28A', false)}
          ${dart('d2', '#EDEFEA', true)}
        </svg>`, world);
      const q = (s) => svg.querySelector(s), qa = (s) => [...svg.querySelectorAll(s)];
      const tg = q('.tg'), rings = qa('.ring'), fills = qa('.fill'), rod = q('.rod'), glow = q('.glow');
      const d1 = q('.d1'), d2 = q('.d2'), dr1 = d1.querySelector('.dr'), dr2 = d2.querySelector('.dr');

      const pillMain = k.el('div', 'pill main', world, `bizim sonuç · f = ${tr(R.f, 2)} → <b>${kPa(R.dP)} kPa</b>`);
      const pillZ = k.el('div', 'pill zk', world, `Zukauskas: ${kPa(Dv.dP_zuk)} kPa`);
      const pillAlt = k.el('div', 'pill alt', world, `basılı 3,0 eğrisi · f = ${tr(R.f_P3, 2)}`);

      // ---------- text
      const kick = k.el('div', 'kicker kick', root, 'Güven · belirsizlik');
      const h0 = Kit.headline(k, root, `Grafik okumalı yöntemde ±%${bandPct} {press}normaldir{/}`, { x: 120, y: 104, size: 62, cls: 'light' });
      const cap0 = k.el('div', 'cap light', root, 'f ve χ gözle okunur; okuma payı sonucu bu bandın içinde oynatır.');
      const h1 = Kit.headline(k, root, 'Bağımsız kontrol bandın {ok}tam ortasına{/} saplanıyor', { x: 120, y: 104, size: 62, cls: 'light' });
      const h2 = Kit.headline(k, root, 'Alternatif okuma: basılı 3,0 eğrisi', { x: 120, y: 104, size: 62, cls: 'light' });

      const c1 = k.el('div', 'card c1', root, `<div class="kk">Bağımsız kontrol</div>
        <div class="tt">Zukauskas–Ulinskas (Euler sayısı) · sıra başına f·χ</div>
        <div class="row"><div><b class="ok">${tr(Dv.zuk_perRow_fchi, 3)}</b><span>Euler bağıntısı</span></div><div class="vs">vs</div>
        <div><b class="press">${tr(Dv.chart_perRow_fchi, 3)}</b><span>grafik ${tr(R.f, 2)}·${tr(R.chi, 2)}</span></div></div>
        <div class="diff">fark ≈ <b>%${diffPct}</b></div>`);
      const c1parts = [...c1.querySelectorAll('.row > div, .diff')];
      const c2 = k.el('div', 'card c2', root, `<div class="kk">Raporlama</div>
        <div class="ln"><b>Ana çözüm:</b> f = ${tr(R.f, 2)} → ΔP ≈ ${kPa(R.dP)} kPa, <span class="od">W</span> ≈ ${kW(R.W)} kW</div>
        <div class="ln note"><b>Alternatif:</b> basılı 3,0 eğrisiyle f = ${tr(R.f_P3, 2)} → ΔP ≈ ${kPa(R.dP_P3)} kPa, <span class="od">W</span> ≈ ${kW(R.W_P3)} kW</div>`);
      const c2lines = [...c2.querySelectorAll('.ln')];


      // ---------- dart flights (proxies; transforms applied in ambient)
      const fly1 = { p: 0, w: 0 }, fly2 = { p: 0, w: 0 };
      const F1 = { a: [2060, 150], c: [1320, 60], b: [xz, CY] };
      const F2 = { a: [2080, 820], c: [1640, 720], b: [xalt, CY] };
      const bez = (F, p) => {
        const u = 1 - p;
        const x = u * u * F.a[0] + 2 * u * p * F.c[0] + p * p * F.b[0], y = u * u * F.a[1] + 2 * u * p * F.c[1] + p * p * F.b[1];
        const dx = 2 * u * (F.c[0] - F.a[0]) + 2 * p * (F.b[0] - F.c[0]), dy = 2 * u * (F.c[1] - F.a[1]) + 2 * p * (F.b[1] - F.c[1]);
        return [x, y, Math.atan2(dy, dx) * 180 / Math.PI];
      };
      const place = (g, F, o) => { const [x, y, a] = bez(F, o.p); g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(a + o.w).toFixed(2)})`); };

      // ================= timeline
      // b0 — iris opens on the target; band and dual axis
      tl.fromTo(iris, { scale: 0 }, { scale: 1, duration: 1.15, ease: 'power3.inOut' }, 0);
      tl.call(k.sfx('whoosh', { gain: 0.6, rate: 1.1 }), null, 0.05);
      tl.set([h1.words, h2.words], { yPercent: 115 }, 0);
      tl.set([pillMain, pillZ, pillAlt, c1, c2, q('.proj'), q('.bl'), q('.wl'), ...fills, rod, glow, q('.tk'), q('.tl'), q('.un'), q('.un2'), q('.wx'), q('.ah'), q('.cl')], { opacity: 0 }, 0);
      tl.fromTo(kick, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 0.75);
      Kit.rise(tl, h0.words, 0.8);
      tl.fromTo(cap0, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 1.4);
      tl.to(fl, { a: 1, duration: 1.2, ease: 'power1.out' }, 0.9);
      Kit.draw(tl, rings, 1.1, 0.8, 'power2.inOut', 0.12);
      tl.to(fills, { opacity: 1, duration: 0.6, stagger: 0.1 }, 1.4);
      tl.fromTo(rod, { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2.4)' }, 1.8);
      tl.to(glow, { opacity: 1, duration: 0.6 }, 1.9);
      tl.call(k.sfx('pop', { gain: 0.5 }), null, 1.8);
      Kit.draw(tl, q('.ax'), 1.2, 0.9, 'power2.out');
      tl.to([q('.ah'), q('.tk'), q('.tl'), q('.un'), q('.wx'), q('.un2'), q('.cl')], { opacity: 1, duration: 0.5, stagger: 0.06 }, 1.7);
      tl.fromTo(q('.band'), { scaleX: 0, transformOrigin: '50% 50%' }, { scaleX: 1, duration: 0.9, ease: 'back.out(1.6)' }, 2.4);
      tl.call(k.sfx('swell', { gain: 0.45 }), null, 2.4);
      tl.to(q('.proj'), { opacity: 1, duration: 0.5 }, 2.6);
      tl.fromTo(q('.bl'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 2.9);
      tl.fromTo(q('.wl'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 3.2);
      tl.fromTo(pillMain, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)' }, 3.5);
      tl.call(k.source('Hesap: data/num.js'), null, 0.8);
      tl.addLabel('b0', 4.6);

      // b1 — independent check: the green dart lands in the middle
      const B0 = 4.6;
      Kit.sink(tl, h0.words, B0 + 0.05);
      tl.to(cap0, { opacity: 0, y: -10, duration: 0.4, ease: 'power2.in' }, B0 + 0.05);
      Kit.rise(tl, h1.words, B0 + 0.3);
      tl.call(k.source('Zukauskas & Ulinskas (1985) · Hesap: data/num.js'), null, B0 + 0.3);
      tl.set(d1, { opacity: 1 }, B0 + 0.6);
      tl.fromTo(fly1, { p: 0 }, { p: 1, duration: 0.9, ease: 'power1.in' }, B0 + 0.6);
      tl.call(k.sfx('whistle', { gain: 0.45, rate: 1.2 }), null, B0 + 0.6);
      tl.fromTo(fly1, { w: 16 }, { w: 0, duration: 1.4, ease: 'elastic.out(1, 0.25)', immediateRender: false }, B0 + 1.5);
      tl.call(k.sfx('thud', { gain: 0.8 }), null, B0 + 1.5);
      Kit.shake(tl, tg, B0 + 1.5, 7, 0.4, 7);
      tl.set(q('.rip1'), { attr: { r: 8 }, opacity: 1 }, B0 + 1.5);
      tl.to(q('.rip1'), { attr: { r: 90 }, opacity: 0, duration: 0.9, ease: 'power2.out' }, B0 + 1.5);
      tl.fromTo(pillZ, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)' }, B0 + 1.8);
      tl.fromTo(c1, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.8, ease: 'expo.out' }, B0 + 2.2);
      tl.fromTo(c1parts, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.35 }, B0 + 2.5);
      tl.call(k.sfx('shimmer', { gain: 0.5 }), null, B0 + 3.3);
      tl.addLabel('b1', B0 + 4.4);

      // b2 — alternative reading: ghost dart outside the band, a "Note:" line on the paper
      const B1 = B0 + 4.4;
      Kit.sink(tl, h1.words, B1 + 0.05);
      tl.to(c1, { opacity: 0, x: 40, duration: 0.45, ease: 'power2.in' }, B1 + 0.05);
      Kit.rise(tl, h2.words, B1 + 0.3);
      tl.call(k.source('Çengel & Ghajar, Şekil 7-27a · Hesap: data/num.js'), null, B1 + 0.3);
      tl.set(d2, { opacity: 0.95 }, B1 + 0.6);
      tl.fromTo(fly2, { p: 0 }, { p: 1, duration: 0.8, ease: 'power1.in' }, B1 + 0.6);
      tl.call(k.sfx('whistle', { gain: 0.35, rate: 0.9 }), null, B1 + 0.6);
      tl.fromTo(fly2, { w: 12 }, { w: 0, duration: 1.2, ease: 'elastic.out(1, 0.3)', immediateRender: false }, B1 + 1.4);
      tl.call(k.sfx('thud', { gain: 0.5, rate: 1.2 }), null, B1 + 1.4);
      tl.set(q('.rip2'), { attr: { r: 8 }, opacity: 1 }, B1 + 1.4);
      tl.to(q('.rip2'), { attr: { r: 80 }, opacity: 0, duration: 0.8, ease: 'power2.out' }, B1 + 1.4);
      tl.fromTo(pillAlt, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)' }, B1 + 1.6);
      tl.fromTo(q('.altax'), { opacity: 0 }, { opacity: 1, duration: 0.6 }, B1 + 1.9);
      tl.fromTo(c2, { opacity: 0, y: 60, rotate: 5 }, { opacity: 1, y: 0, rotate: 1, duration: 0.9, ease: 'expo.out' }, B1 + 2.5);
      tl.call(k.sfx('flap', { gain: 0.55 }), null, B1 + 2.5);
      tl.fromTo(c2lines, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out', stagger: 0.5 }, B1 + 2.9);
      tl.addLabel('b2', B1 + 4.3);


      return {
        tl,
        ambient(A) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, 1920, 620);
          if (fl.a > 0.01) {
            ctx.setTransform(1, 0, 0, 1, 0, -240);
            Flow.draw(ctx, paths, A, { per: 2, tail: 0.22, width: 2.2, U: 150, alpha: 0.55 * fl.a, color: (s) => Flow.ramp(s) });
          }
          place(dr1, F1, fly1); place(dr2, F2, fly2);
          glow.setAttribute('r', (64 + 8 * Math.sin(A * 2.2)).toFixed(1));
        },
      };
    },
  });
})();
