/* S10 — Pompa verimi. Enerji zinciri (Sankey): şebeke → motor → pompa → su, her halkada ısı kaybı şeridi (sayı yok:
   verim verilmedi). Denk. 7-49 yalnız son halkayı ölçer; kitap verimi isterse açıkça verir (Problem 8-65); genel kural.
   Giriş: altın kenarlı gece paneli soldan siler (enerji şebekeden akar). Görsel durum = tl zamanı + ambient(t). */
(() => {
  const N = window.NUM, R = N.res;
  const tr = Kit.tr, kW = (v) => tr(v / 1000, 2);

  Deck.scene({
    id: 'eta', title: 'Pompa verimi', speaker: '', music: 'act3', hud: 'light', step: 6,
    holds: [8, 10, 11, 9],
    notes: [
      'Pompayı çalıştıran enerji bir zincirden geçer: şebekeden gelen elektrik motorda mil gücüne, mil gücü pompada suyun (akışkanın) enerjisine dönüşür. Her dönüşümde enerjinin bir kısmı ısıya gider; bu yüzden her halkanın bir verimi vardır. Bu örnekte verimler ele alınmıyor, o yüzden şeritlerin üzerinde sayı yok.',
      `Çengel Denk. 7-49: Ẇ_pompa = V̇·ΔP = ṁΔP/ρ. Bu, suyun ${R.NL} sıradan geçerken kaybettiği basıncı geri vermek için akışkana her saniye verilmesi gereken enerjidir; yani zincirin yalnız son halkası. Formülde η yok: bulduğumuz ${kW(R.W)} kW akışkana verilen (faydalı, hidrolik) güçtür.`,
      'Mil ya da elektrik gücü istendiğinde zincirde bir halka geri gidilir ve verimle bölünür: Ẇ_mil = V̇ΔP/η. Kitap bu durumda verimi açıkça verir; örneğin Problem 8-65\'te "overall fan efficiency of 55 percent" yazar. Pompa gerçekte her zaman V̇ΔP\'den fazla güç çeker; aradaki fark ısıya gider.',
      'Genel kural: önce sorunun hangi gücü istediğine bak. Akışkana verilen güç sorulduysa Ẇ = V̇ΔP; mil gücü sorulduysa Ẇ_mil = V̇ΔP/η_pompa; şebekeden çekilen elektrik sorulduysa motor verimiyle de bölünür.',
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-eta');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-eta .bg { left: -140px; top: 0; width: 2200px; height: 1080px; transform: skewX(-12deg); will-change: transform;
          background: radial-gradient(ellipse 1200px 760px at 46% 44%, #172840 0%, #0E1826 55%, #090F18 100%); }
        .s-eta .bg i { position: absolute; right: 0; top: 0; width: 10px; height: 100%; background: #FFD98A;
          box-shadow: 0 0 40px 16px rgba(242,179,61,.55); }
        .s-eta .world { left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 960px 400px; }
        .s-eta .world > * { position: absolute; }
        .s-eta .kick { left: 124px; top: 68px; color: var(--power-hi); }
        .s-eta .cap0 { left: 124px; top: 196px; width: 1300px; }
        .s-eta svg text { font-family: var(--text); }
        .s-eta .eq { left: 150px; top: 742px; font: 500 64px/1 var(--text); color: #F4F7FB; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .s-eta .eq .t { display: inline-block; position: relative; margin: 0 .1em; }
        .s-eta .eq sub { font-size: .46em; vertical-align: -.32em; margin-left: .06em; }
        .s-eta .eq .tag { position: absolute; left: 50%; top: calc(100% + 16px); transform: translateX(-50%); font: 500 19px/1 var(--mono);
          letter-spacing: .04em; color: rgba(240,246,255,.62); white-space: nowrap; font-style: normal; }
        .s-eta .eq .tag.lo { top: calc(100% + 46px); }
        .s-eta .eq .res { color: var(--power); font-weight: 700; }
        .s-eta .chip { top: 728px; font: 600 58px/1 var(--text); color: var(--warn); border: 3px dashed var(--warn); border-radius: 18px;
          padding: 12px 22px; background: rgba(232,70,58,.08); }
        .s-eta .chip b { position: absolute; left: -6%; top: 50%; width: 112%; height: 6px; margin-top: -3px; background: var(--warn); border-radius: 3px; transform-origin: 0 50%; }
        .s-eta .cap1 { left: 150px; top: 912px; width: 1500px; }
        .s-eta .book { left: 120px; top: 690px; width: 820px; height: 250px; background: var(--paper); border-radius: 6px;
          box-shadow: 0 30px 60px rgba(0,0,0,.5); padding: 32px 40px; color: var(--ink); transform: rotate(-1deg); }
        .s-eta .book .bh { font: 600 18px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; color: var(--mute); }
        .s-eta .book .bq { margin-top: 30px; font: italic 500 38px/1.3 var(--display); font-variation-settings: 'SOFT' 100, 'WONK' 1; }
        .s-eta .book .hl { position: relative; display: inline; }
        .s-eta .book .hl i { position: absolute; left: -6px; right: -6px; top: 8%; bottom: 2%; background: rgba(255,217,138,.95); z-index: -1;
          transform-origin: 0 50%; border-radius: 4px; }
        .s-eta .book .bqw { position: relative; z-index: 0; }
        .s-eta .book .bf { margin-top: 16px; font: 500 20px/1 var(--mono); color: var(--ink2); }
        .s-eta .rule { left: 1040px; white-space: nowrap; }
        .s-eta .rule .lab { display: block; font: 600 19px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; color: rgba(240,246,255,.6); margin-bottom: 14px; }
        .s-eta .rule .v { font: 500 56px/1 var(--text); }
        .s-eta .rule sub { font-size: .46em; vertical-align: -.32em; }
        .s-eta .r1 { top: 700px; } .s-eta .r2 { top: 842px; }
        .s-eta .r2 .v { font-size: 44px; color: var(--ok); font-weight: 600; }
        .s-eta .sheet { left: 220px; top: 330px; width: 1500px; height: 440px; border-radius: 6px; transform: rotate(-1.2deg);
          background: linear-gradient(90deg, transparent 128px, rgba(228,87,46,.55) 128px, rgba(228,87,46,.55) 131px, transparent 131px),
                      repeating-linear-gradient(180deg, transparent 0 68px, rgba(46,143,216,.28) 68px 70px), #FBF8F1;
          box-shadow: 0 40px 80px rgba(0,0,0,.55); }
        .s-eta .sheet > * { position: absolute; }
        .s-eta .sheet .sh { left: 160px; top: 30px; font: 600 18px/1 var(--mono); letter-spacing: .14em; color: #8A847A; text-transform: uppercase; }
        .s-eta .ink { color: #1C3A8C; font: italic 500 56px/1 var(--display); font-variation-settings: 'SOFT' 100, 'WONK' 1; white-space: nowrap; }
        .s-eta .ink .ch, .s-eta .ink .od { will-change: opacity; }
        .s-eta .ink .gr { color: #0F7A52; }
      `;

      // ---------- wipe-in background (covers the previous scene by b0)
      const bg = k.el('div', 'bg', root, '<i></i>');

      // ---------- Sankey world
      const world = k.el('div', 'world', root);
      const X = [250, 700, 1150, 1600], yT = 410, w0 = 190, w1 = 146, w2 = 96;
      const cy = [yT + w0 / 2, yT + w0 / 2, yT + w1 / 2, yT + w2 / 2];
      const wAt = (x) => w0 - (w0 - w1) * Kit.smooth(700, 770, x) - (w1 - w2) * Kit.smooth(1150, 1220, x);
      const line = (fr, x0, x1) => { let d = ''; for (let x = x0; x <= x1 + 0.1; x += 10) d += (d ? 'L' : 'M') + x + ',' + (yT + fr * wAt(x)).toFixed(1); return d; };
      const FR = [0.22, 0.5, 0.78];
      const y1 = yT + (w1 + w0) / 2, y2 = yT + (w2 + w1) / 2;
      const L1 = { w: w0 - w1, d: `M700,${y1} H735 C795,${y1} 822,615 822,672 V770` };
      const L2 = { w: w1 - w2, d: `M1150,${y2} H1185 C1250,${y2} 1280,570 1280,640 V770` };
      const heat = (x) => [-18, 0, 18].map((dx) => `<path class="hw" d="M${x + dx},842 c-8,-10 8,-18 0,-28 c-8,-10 8,-18 0,-28" fill="none" stroke="#FF8F5E" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 7"/>`).join('');
      const med = (i, ring, icon) => `<g class="nd nd${i}" transform="translate(${X[i]},${cy[i]})">
          <circle r="62" fill="none" stroke="${ring}" stroke-opacity=".22" stroke-width="16"/>
          <circle r="54" fill="#0B1522" stroke="${ring}" stroke-width="4"/>${icon}</g>`;
      const blades = [0, 60, 120, 180, 240, 300].map((a) => `<path d="M0,-7 C9,-14 15,-22 11,-31" transform="rotate(${a})" fill="none" stroke="#7FD0FF" stroke-width="4.5" stroke-linecap="round"/>`).join('');
      const svg = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs>
            <linearGradient id="eta-main" gradientUnits="userSpaceOnUse" x1="250" y1="0" x2="1840" y2="0">
              <stop offset="0" stop-color="#FFE7A8"/><stop offset=".28" stop-color="#F7C351"/><stop offset=".566" stop-color="#F2B33D"/>
              <stop offset=".64" stop-color="#2E8FD8"/><stop offset=".85" stop-color="#4AA8EE"/><stop offset="1" stop-color="#2E8FD8" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="eta-loss" gradientUnits="userSpaceOnUse" x1="0" y1="540" x2="0" y2="775">
              <stop offset="0" stop-color="#F2B33D"/><stop offset=".3" stop-color="#E4572E"/><stop offset=".75" stop-color="#B83A1C" stop-opacity=".75"/>
              <stop offset="1" stop-color="#8A2A12" stop-opacity="0"/>
            </linearGradient>
            <clipPath id="eta-clip"><rect class="clipr" x="200" y="300" width="0" height="340"/></clipPath>
          </defs>
          <g class="gA">
            <g clip-path="url(#eta-clip)">
              <path class="seg s0" d="M250,${yT} H700 V${yT + w0} H250 Z" fill="url(#eta-main)"/>
              <path class="seg s1" d="M700,${yT} H1150 V${yT + w1} H700 Z" fill="url(#eta-main)"/>
            </g>
            <path class="loss" d="${L1.d}" fill="none" stroke="url(#eta-loss)" stroke-width="${L1.w}"/>
            <path class="loss" d="${L2.d}" fill="none" stroke="url(#eta-loss)" stroke-width="${L2.w}"/>
            <g class="lstk" fill="none" stroke="rgba(255,226,200,.6)" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 22">
              <path d="${L1.d}"/><path d="${L2.d}"/>
            </g>
            <g class="stkA" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2 24">
              ${FR.map((f) => `<path d="${line(f, 250, 1150)}"/>`).join('')}
            </g>
            <g class="htx">${heat(822)}${heat(1280)}
              <text x="822" y="880" text-anchor="middle" font-size="25" font-weight="600" fill="#FF8F5E">ısı · motor</text>
              <text x="1280" y="880" text-anchor="middle" font-size="25" font-weight="600" fill="#FF8F5E">ısı · pompa</text>
            </g>
            <text class="rl rl0" x="475" y="${cy[0] + 10}" text-anchor="middle" font-size="28" font-weight="700" fill="#2A1C05" letter-spacing="1">elektrik</text>
            <text class="rl rl1" x="925" y="${yT + w1 / 2 + 10}" text-anchor="middle" font-size="28" font-weight="700" fill="#2A1C05" letter-spacing="1">mil</text>
            ${med(0, '#FFD98A', '<path d="M6,-27 L-15,4 H0 L-6,27 L15,-6 H0 Z" fill="#FFD98A"/>')}
            ${med(1, '#F2B33D', '<g class="rot1"><circle r="25" fill="none" stroke="#F2B33D" stroke-width="4"/><path d="M0,-25 V25 M-25,0 H25 M-17.7,-17.7 L17.7,17.7 M-17.7,17.7 L17.7,-17.7" stroke="#F2B33D" stroke-width="3" opacity=".7"/></g><circle r="7" fill="#F2B33D"/>')}
            <text class="lb" x="${X[0]}" y="${yT - 30}" text-anchor="middle" font-size="30" font-weight="600" fill="#EAF2FB">Şebeke</text>
            <text class="lb" x="${X[1]}" y="${yT - 30}" text-anchor="middle" font-size="30" font-weight="600" fill="#EAF2FB">Motor</text>
          </g>
          <g class="gB">
            <g clip-path="url(#eta-clip)">
              <path class="seg s2" d="M1150,${yT} H1600 V${yT + w2} H1150 Z" fill="url(#eta-main)"/>
              <path class="seg s3" d="M1600,${yT} H1840 V${yT + w2} H1600 Z" fill="url(#eta-main)"/>
            </g>
            <g class="stkB" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="2 24">
              ${FR.map((f) => `<path d="${line(f, 1150, 1840)}"/>`).join('')}
            </g>
            <g class="rods">${[[1690, 436], [1752, 480], [1812, 440]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#E4572E" stroke="#FF8F5E" stroke-width="2"/>`).join('')}</g>
            <text class="rl rl2" x="1375" y="${cy[3] + 10}" text-anchor="middle" font-size="28" font-weight="700" fill="#F4FAFF" letter-spacing="1">akışkan</text>
            ${med(2, '#7FD0FF', `<circle r="31" fill="none" stroke="#7FD0FF" stroke-width="3" opacity=".5"/><g class="rot2">${blades}</g><circle r="7" fill="#7FD0FF"/>`)}
            ${med(3, '#2E8FD8', '<path d="M0,-28 C11,-12 19,-2 19,8 A19,19 0 0 1 -19,8 C-19,-2 -11,-12 0,-28 Z" fill="#2E8FD8" stroke="#7FD0FF" stroke-width="3"/>')}
            <text class="lb" x="${X[2]}" y="${yT - 30}" text-anchor="middle" font-size="30" font-weight="600" fill="#EAF2FB">Pompa</text>
            <text class="lb" x="${X[3]}" y="${yT - 30}" text-anchor="middle" font-size="30" font-weight="600" fill="#EAF2FB">Su</text>
            <g class="brk" fill="none" stroke="#FFD98A" stroke-width="3.5" stroke-linecap="round">
              <path class="bp" d="M1150,342 V322 H1600 V342"/>
            </g>
            <text class="brt" x="1375" y="302" text-anchor="middle" font-size="27" font-weight="700" fill="#FFD98A">akışkana verilen güç</text>
            <g class="arc" fill="none" stroke="#FFD98A" stroke-width="4" stroke-linecap="round" stroke-dasharray="14 12">
              <path class="ap" d="M1560,338 C1440,214 1060,214 950,336"/>
            </g>
            <path class="ah" d="M934,312 L950,340 L976,322" fill="none" stroke="#FFD98A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <text class="at" x="1255" y="236" text-anchor="middle" font-size="40" font-weight="700" fill="#FFD98A">÷ η</text>
          </g>
        </svg>`, world);
      const q = (s) => svg.querySelector(s), qa = (s) => [...svg.querySelectorAll(s)];
      const clipr = q('.clipr'), losses = qa('.loss'), nds = qa('.nd'), lbs = qa('.lb'), rls = qa('.rl');
      const stks = qa('.stkA path, .stkB path'), lstk = qa('.lstk path'), hws = qa('.hw');
      const rot1 = q('.rot1'), rot2 = q('.rot2');
      const seg1 = q('.s1'), nd1 = q('.nd1'), lb1 = lbs[1], rl1 = q('.rl1');
      const dimA = [q('.s0'), seg1, losses[0], losses[1], q('.lstk'), q('.stkA'), q('.nd0'), nd1, lbs[0], lb1, q('.rl0'), rl1];

      // ---------- text
      const kick = k.el('div', 'kicker kick', root, 'Pompa verimi · <span style="text-transform:none">η</span>');
      const h0 = Kit.headline(k, root, 'Prizden suya: her halkada biraz enerji ısıya döner', { x: 120, y: 104, size: 62, width: 1500, cls: 'light' });
      const cap0 = k.el('div', 'cap light cap0', root, 'Her halkada enerjinin bir kısmı ısıya gider; her dönüşümün bir verimi vardır.');
      const h1 = Kit.headline(k, root, '{power}Denk. 7-49{/} yalnız son halkayı ölçer', { x: 120, y: 104, size: 62, width: 1500, cls: 'light' });
      const h2 = Kit.headline(k, root, 'Mil gücü istenirse: η ile böl', { x: 120, y: 104, size: 62, width: 900, cls: 'light' });
      const h3 = Kit.headline(k, root, 'Genel kural: {ok}hangi güç soruluyor?{/}', { x: 120, y: 104, size: 62, width: 1500, cls: 'light' });

      const eq = k.el('div', 'eq', root, `<span class="t power"><span class="od">W</span><sub>pompa</sub></span><span class="t">=</span><span class="t water"><span class="od">V</span><i class="tag lo">hacimsel debi</i></span><span class="t">·</span><span class="t press">ΔP<i class="tag">${R.NL} sıranın kaybı</i></span><span class="t">=</span><span class="t"><span class="water"><span class="od">m</span></span><span class="press">ΔP</span>/ρ<i class="tag">aynı güç</i></span><span class="t res">≈ ${kW(R.W)} kW<i class="tag">akışkana verilen</i></span>`);
      const terms = [...eq.querySelectorAll('.t')];
      const chip = k.el('div', 'chip', root, '÷ η<b></b>');
      chip.style.left = (eq.offsetLeft + eq.offsetWidth + 50) + 'px';
      const chipBar = chip.querySelector('b');
      const cap1 = k.el('div', 'cap light cap1', root, 'Formülde η yok: bulduğun <b class="power">' + kW(R.W) + ' kW</b>, suya verilen (hidrolik) güç.');

      const book = k.el('div', 'book', root, `<div class="bh">Çengel &amp; Ghajar · Problem 8-65</div>
        <div class="bq"><span class="bqw">“…<span class="hl"><i></i>overall fan efficiency of 55 percent</span>…”</span></div>
        <div class="bf">→ verim açıkça verilmiş</div>`);
      const hlBg = book.querySelector('.hl i');
      const ar = k.svg(`<svg viewBox="0 0 1920 1080"><path d="M950,812 C985,812 1000,770 1024,756" fill="none" stroke="#FFD98A" stroke-width="4" stroke-linecap="round"/>
          <path d="M1004,748 L1026,755 L1016,776" fill="none" stroke="#FFD98A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`, root);
      const arP = [...ar.querySelectorAll('path')];
      const r1 = k.el('div', 'rule r1', root, `<span class="lab"><span style="text-transform:none">η</span> verilirse</span><span class="v power"><span class="od">W</span><sub>mil</sub> = <span class="od">V</span>ΔP / η</span>`);
      const r2 = k.el('div', 'rule r2', root, `<span class="lab"><span style="text-transform:none">η</span> verilmezse (bizim soru)</span><span class="v">sorulan = akışkan gücü</span>`);

      const sheet = k.el('div', 'sheet', root, '<div class="sh">kural · pompa gücü</div>');
      const ink1 = k.el('div', 'ink', sheet, 'Akışkan gücü:&nbsp; <span class="od">W</span> = <span class="od">V</span>ΔP');
      Object.assign(ink1.style, { left: '160px', top: '106px' });
      const ink2 = k.el('div', 'ink', sheet, 'Mil gücü:&nbsp; <span class="od">W</span><sub>mil</sub> = <span class="od">V</span>ΔP / η <span class="gr">(Denk. 7-49)</span>');
      Object.assign(ink2.style, { left: '160px', top: '246px' });
      const inkChars = (el) => Kit.chars(el).map((c) => (c.parentElement.classList.contains('od') ? c.parentElement : c));
      const c1 = inkChars(ink1), c2 = inkChars(ink2);
      const chk = k.svg(`<svg viewBox="0 0 160 160"><circle class="cc" cx="80" cy="80" r="66" fill="none" stroke="#0F9E6A" stroke-width="6" stroke-linecap="round" opacity=".5"/>
          <path class="ck" d="M44,84 L70,110 L120,50" fill="none" stroke="#0F9E6A" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>`, sheet);
      Object.assign(chk.parentNode.style, { left: (160 + ink2.offsetWidth + 30) + 'px', top: '196px', width: '160px', height: '160px', right: 'auto', bottom: 'auto' });

      const write = (chars, at, per = 0.03) => {
        chars.forEach((s, i) => { s.style.transform = `translateY(${((i * 37) % 7) - 3}px) rotate(${((i * 53) % 9) - 4}deg)`; });
        tl.fromTo(chars, { opacity: 0 }, { opacity: 1, duration: 0.05, stagger: per, ease: 'none' }, at);
        tl.to(chars, { y: 0, rotate: 0, duration: 0.3, stagger: per, ease: 'back.out(2)' }, at);
        return at + chars.length * per;
      };

      // ================= timeline
      // b0 — wipe in, Sankey builds link by link
      tl.fromTo(bg, { x: -2450 }, { x: 0, duration: 1.05, ease: 'power3.inOut' }, 0);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.9 }), null, 0.05);
      tl.fromTo(bg.firstChild, { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.9);
      tl.fromTo(kick, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 0.75);
      Kit.rise(tl, h0.words, 0.8);
      tl.fromTo(cap0, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 1.5);
      tl.set([h1.words, h2.words, h3.words], { yPercent: 115 }, 0);
      tl.set([eq, chip, cap1, book, r1, r2, sheet, ar], { opacity: 0 }, 0);
      tl.set([q('.brk'), q('.brt'), q('.arc'), q('.ah'), q('.at')], { opacity: 0 }, 0);
      tl.set([q('.stkA'), q('.stkB'), q('.lstk'), q('.htx'), ...rls, q('.rods')], { opacity: 0 }, 0);
      const pop = (el, at) => tl.fromTo(el, { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2.2)' }, at);
      const lbIn = (el, at) => tl.fromTo(el, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, at);
      pop(nds[0], 1.0); lbIn(lbs[0], 1.1);
      tl.call(k.sfx('hum', { gain: 0.45 }), null, 1.0);
      tl.to(clipr, { attr: { width: 520 }, duration: 0.85, ease: 'power2.inOut' }, 1.2);   // to motor
      pop(nds[1], 1.85); lbIn(lbs[1], 1.9);
      tl.call(k.sfx('pop', { gain: 0.5 }), null, 1.85);
      Kit.draw(tl, losses[0], 2.05, 0.8, 'power2.out');
      tl.to(clipr, { attr: { width: 970 }, duration: 0.85, ease: 'power2.inOut' }, 2.15);  // to pump
      pop(nds[2], 2.8); lbIn(lbs[2], 2.85);
      tl.call(k.sfx('pop', { gain: 0.5, rate: 1.15 }), null, 2.8);
      Kit.draw(tl, losses[1], 3.0, 0.8, 'power2.out');
      tl.to(clipr, { attr: { width: 1680 }, duration: 1.0, ease: 'power2.inOut' }, 3.1);   // to water and beyond
      pop(nds[3], 3.75); lbIn(lbs[3], 3.8);
      tl.call(k.sfx('bubbles', { gain: 0.5 }), null, 3.75);
      tl.to(q('.rods'), { opacity: 1, duration: 0.6 }, 3.9);
      tl.to(rls, { opacity: 1, duration: 0.6, stagger: 0.12 }, 3.9);
      tl.to([q('.stkA'), q('.stkB'), q('.lstk')], { opacity: 1, duration: 0.8 }, 4.0);
      tl.fromTo(q('.htx'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 4.1);
      tl.addLabel('b0', 5.0);

      // b1 — only the last link: Denk. 7-49
      const B0 = 5.0;
      Kit.sink(tl, h0.words, B0 + 0.05);
      tl.to(cap0, { opacity: 0, y: -10, duration: 0.4, ease: 'power2.in' }, B0 + 0.05);
      tl.to(world, { y: -110, scale: 0.9, duration: 1.3, ease: 'power2.inOut' }, B0 + 0.2);
      tl.to(dimA, { opacity: 0.2, duration: 0.9, ease: 'power2.out' }, B0 + 0.5);
      tl.to(q('.htx'), { opacity: 0.12, duration: 0.9, ease: 'power2.out' }, B0 + 0.5);
      Kit.rise(tl, h1.words, B0 + 0.6);
      tl.call(k.source('Çengel & Ghajar, Denk. 7-49'), null, B0 + 0.6);
      tl.set(q('.brk'), { opacity: 1 }, B0 + 1.3);
      Kit.draw(tl, q('.bp'), B0 + 1.3, 0.6, 'power2.out');
      tl.fromTo(q('.brt'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, B0 + 1.6);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B0 + 1.4);
      tl.set(eq, { opacity: 1 }, B0 + 1.8);
      const tAt = [1.8, 2.25, 2.35, 2.7, 2.8, 3.25, 3.35, 3.9];
      terms.forEach((t, i) => tl.fromTo(t, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)' }, B0 + tAt[i]));
      tl.call(k.sfx('click', { gain: 0.5 }), null, B0 + 2.35);
      tl.call(k.sfx('click', { gain: 0.5, rate: 1.1 }), null, B0 + 2.8);
      tl.call(k.sfx('click', { gain: 0.5, rate: 1.2 }), null, B0 + 3.35);
      tl.call(k.sfx('thud', { gain: 0.5 }), null, B0 + 3.9);
      // the ghost "÷ η" tries to join the formula, bounces off, gets struck out
      tl.fromTo(chip, { opacity: 0, x: 360 }, { opacity: 1, x: 0, duration: 0.55, ease: 'power3.out' }, B0 + 4.4);
      tl.to(chip, { x: 70, rotate: 10, y: 14, duration: 0.45, ease: 'back.out(3)' }, B0 + 4.95);
      tl.call(k.sfx('boing', { gain: 0.6 }), null, B0 + 4.95);
      tl.fromTo(chipBar, { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, B0 + 5.35);
      tl.call(k.sfx('scribble', { gain: 0.5, rate: 1.3 }), null, B0 + 5.35);
      tl.fromTo(cap1, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B0 + 5.6);
      tl.addLabel('b1', B0 + 6.4);

      // b2 — the book gives η when it wants it
      const B1 = B0 + 6.4;
      Kit.sink(tl, h1.words, B1 + 0.05);
      tl.to([eq, cap1], { opacity: 0, y: 20, duration: 0.45, ease: 'power2.in' }, B1 + 0.05);
      tl.to(chip, { opacity: 0, y: 60, rotate: 24, duration: 0.45, ease: 'power2.in' }, B1 + 0.05);
      tl.to([q('.brk'), q('.brt'), q('.htx')], { opacity: 0, duration: 0.4 }, B1 + 0.1);
      tl.to(losses, { opacity: 0.1, duration: 0.6 }, B1 + 0.1);
      tl.to([seg1, nd1, lb1, rl1], { opacity: 0.95, duration: 0.6 }, B1 + 0.5);
      Kit.rise(tl, h2.words, B1 + 0.5);
      tl.call(k.source('Çengel & Ghajar, Problem 8-65 · Denk. 7-49'), null, B1 + 0.5);
      tl.set(q('.arc'), { opacity: 1 }, B1 + 0.8);
      Kit.draw(tl, q('.ap'), B1 + 0.8, 0.9, 'power2.inOut');
      tl.to(q('.ah'), { opacity: 1, duration: 0.2 }, B1 + 1.6);
      tl.fromTo(q('.at'), { opacity: 0, scale: 0.4, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2.4)' }, B1 + 1.2);
      tl.call(k.sfx('whoosh', { gain: 0.4, rate: 1.4 }), null, B1 + 0.8);
      tl.fromTo(book, { opacity: 0, y: 80, rotate: -5 }, { opacity: 1, y: 0, rotate: -1, duration: 0.9, ease: 'expo.out' }, B1 + 1.6);
      tl.call(k.sfx('flap', { gain: 0.6 }), null, B1 + 1.6);
      tl.fromTo(hlBg, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, B1 + 2.5);
      tl.call(k.sfx('scribble', { gain: 0.45, rate: 1.4 }), null, B1 + 2.5);
      tl.set(ar, { opacity: 1 }, B1 + 3.0);
      Kit.draw(tl, arP, B1 + 3.0, 0.4, 'power2.out', 0.25);
      tl.fromTo(r1, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.7, ease: 'expo.out' }, B1 + 3.3);
      tl.fromTo(r2, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.7, ease: 'expo.out' }, B1 + 4.1);
      tl.call(k.sfx('pop', { gain: 0.5 }), null, B1 + 4.1);
      tl.addLabel('b2', B1 + 5.1);

      // b3 — one line on the paper, green check
      const B2 = B1 + 5.1;
      Kit.sink(tl, h2.words, B2 + 0.05);
      tl.to([book, ar, r1, r2], { opacity: 0, y: 30, duration: 0.5, ease: 'power2.in', stagger: 0.04 }, B2 + 0.05);
      tl.to(world, { opacity: 0.1, y: -40, duration: 1.0, ease: 'power2.inOut' }, B2 + 0.2);
      Kit.rise(tl, h3.words, B2 + 0.6);
      tl.call(k.source('Çengel & Ghajar, Denk. 7-49'), null, B2 + 0.6);
      tl.fromTo(sheet, { opacity: 0, y: 260, rotate: 4 }, { opacity: 1, y: 0, rotate: -1.2, duration: 1.0, ease: 'expo.out' }, B2 + 0.45);
      tl.call(k.sfx('flap', { gain: 0.6, rate: 0.9 }), null, B2 + 0.5);
      let tw = write(c1, B2 + 1.4, 0.04);
      tl.call(k.sfx('scribble', { gain: 0.55 }), null, B2 + 1.4);
      tw = write(c2, tw + 0.15, 0.03);
      tl.call(k.sfx('scribble', { gain: 0.5, rate: 0.9 }), null, tw - 1.0);
      Kit.draw(tl, chk.querySelector('.ck'), tw + 0.2, 0.45, 'power2.out');
      Kit.draw(tl, chk.querySelector('.cc'), tw + 0.25, 0.55, 'power2.out');
      tl.fromTo(chk, { scale: 1.4, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.5, ease: 'back.out(2)' }, tw + 0.2);
      tl.call(k.sfx('stamp', { gain: 0.7 }), null, tw + 0.25);
      tl.addLabel('b3', tw + 1.1);
      tl.call(k.source(''), null, 0.01);

      return {
        tl,
        ambient(A) {
          const o = -A * 70;
          for (const p of stks) p.style.strokeDashoffset = o;
          for (const p of lstk) p.style.strokeDashoffset = -A * 48;
          for (const p of hws) p.style.strokeDashoffset = A * 20;
          rot1.setAttribute('transform', `rotate(${(A * 150) % 360})`);
          rot2.setAttribute('transform', `rotate(${(A * 220) % 360})`);
        },
      };
    },
  });
})();
