/* S12 — Büyük resim. (b0) Ölçek sürprizi: pompa gücü altın kare, kamera geri çekilince yanında ısı yükü dev bir kare (alanlar
   orantılı) → oran ≈ 7 900. (b1) Özet zincir: bir damla kutudan kutuya zıplar, her inişte değer belirir. (b2) S0 tahtasına
   dönüş: soru işaretleri silinir, cevaplar tebeşirle yazılır + Neden / Nasıl / Verim. Görsel durum = tl zamanı + ambient(t). */
(() => {
  const N = window.NUM, R = N.res, G = N.given, Dv = N.derived;
  const tr = Kit.tr, kPa = (v) => tr(v / 1000, 1), kW = (v) => tr(v / 1000, 2), MW = (v) => tr(v / 1e6, 1);
  const ratio = Math.round(Dv.qOverW / 100) * 100;
  const dT = G.Te - G.Ti;

  Deck.scene({
    id: 'big', title: 'Büyük resim', speaker: '', music: 'end', hud: 'light', step: 7,
    holds: [9, 11, 14],
    chain: [1],
    notes: [
      `Aynı demet suya ısı veriyor: q = ṁ·c_p·ΔT = ${tr(R.mdot, 1)} · ${tr(G.cp)} · ${dT} ≈ ${MW(R.q)} MW. Pompanın suya verdiği güç ise yalnız ${kW(R.W)} kW; oran yaklaşık ${tr(ratio)}. Kareler alanla orantılı çizildi: küçük altın kare pompa gücü, dev turuncu kare ısı yükü. Yani suyu demetten geçirmenin bedeli, taşınan ısının yanında çok küçüktür.`,
      `Bütün yöntem tek bir zincir: geçitteki en yüksek hız V_max = ${tr(R.Vmax, 1)} m/s; onunla Re ≈ ${tr(Math.round(R.Re / 10) * 10)} ve dinamik basınç ρV²max/2 ≈ ${tr(R.q_dyn)} Pa. Re ile grafikten f ≈ ${tr(R.f, 2)} ve düzeltme χ ≈ ${tr(R.chi, 2)} okunur; bir sıranın kaybı ≈ ${tr(Dv.perRow)} Pa. ${R.NL} sırayla ΔP ≈ ${kPa(R.dP)} kPa; hacimsel debi ${tr(R.Vdot, 3)} m³/s ile Ẇ = V̇·ΔP ≈ ${kW(R.W)} kW.`,
      `Sorunun cevapları: (a) ΔP ≈ ${kPa(R.dP)} kPa, (b) Ẇ ≈ ${kW(R.W)} kW. Neden: her sıra çubuk suyun hareket enerjisinden küçük bir vergi keser; ${R.NL} sıranın toplam vergisi ΔP'dir. Nasıl: ΔP = f·N_L·χ·ρV²max/2 ve Ẇ = V̇·ΔP. Verim: V̇·ΔP akışkana verilen güçtür; mil gücü istenirse η ile bölünür (Çengel Denk. 7-49).`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-big');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-big .bg { left: 0; top: 0; width: 1920px; height: 1080px; will-change: transform;
          background: radial-gradient(ellipse 1300px 800px at 50% 45%, #15243A 0%, #0D1623 55%, #080D15 100%); }
        .s-big .bg i { position: absolute; left: 0; top: -6px; width: 100%; height: 8px; background: #FFD98A; box-shadow: 0 0 40px 14px rgba(242,179,61,.5); }
        .s-big .zoom { left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; }
        .s-big .zoom > * { position: absolute; }
        .s-big .hot { border-radius: 4px;
          background: radial-gradient(circle, rgba(255,170,120,.30) 0 18%, transparent 20%), linear-gradient(135deg, #F26B3A 0%, #E4572E 45%, #A63A1A 100%);
          box-shadow: 0 0 80px rgba(228,87,46,.35); }
        .s-big .gold { background: linear-gradient(135deg, #FFE7A8, #F2B33D); border-radius: 2px; box-shadow: 0 0 24px rgba(242,179,61,.8); }
        .s-big .glab { font: 600 30px/1.1 var(--text); color: var(--power-hi); white-space: nowrap; }
        .s-big .glab small { display: block; font: 500 18px/1 var(--mono); letter-spacing: .14em; text-transform: uppercase; color: rgba(255,217,138,.7); margin-top: 6px; }
        .s-big .wtag { left: 200px; top: 440px; font: italic 600 62px/1.1 var(--display); color: #FFF3E8; }
        .s-big .hlab { left: 140px; top: 440px; width: 700px; text-align: center; color: #FFF6EE; }
        .s-big .hlab b { display: block; font: 700 120px/1 var(--display); letter-spacing: -.03em; }
        .s-big .hlab span { display: block; margin-top: 22px; font: 600 22px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; color: rgba(255,240,230,.8); }
        .s-big .kick { left: 124px; top: 68px; color: var(--power-hi); }
        .s-big .rk { left: 1000px; top: 300px; color: #FFF8EE; white-space: nowrap; }
        .s-big .rk b { font: 700 170px/1 var(--display); letter-spacing: -.01em; font-variant-numeric: tabular-nums; color: var(--hot-hi); }
        .s-big .rk em { font: italic 600 90px/1 var(--display); color: var(--hot-hi); margin-left: 10px; }
        .s-big .rk span { display: block; margin-top: 14px; font: 600 20px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; color: rgba(240,246,255,.6); }
        .s-big .cap0 { left: 1000px; top: 560px; width: 820px; }
        .s-big .fq { left: 1000px; top: 690px; font: 500 32px/1.2 var(--text); color: rgba(240,246,255,.85); white-space: nowrap; }
        .s-big .fq sub { font-size: .6em; vertical-align: -.25em; }
        .s-big .chain { left: 0; top: 0; width: 1920px; height: 1080px; }
        .s-big .chain > * { position: absolute; }
        .s-big .cd { top: 420px; width: 180px; height: 172px; border-radius: 16px; background: rgba(18,28,44,.95); border: 2px solid rgba(160,180,210,.25);
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; color: #EAF2FB; }
        .s-big .cd .l { font: 600 24px/1 var(--text); color: var(--c); white-space: nowrap; }
        .s-big .cd .l sub { font-size: .62em; vertical-align: -.25em; } .s-big .cd .l sup { font-size: .62em; vertical-align: .5em; line-height: 0; }
        .s-big .cd .v { font: 700 46px/1 var(--display); letter-spacing: -.02em; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .s-big .cd .v.sm { font-size: 34px; }
        .s-big .cd .u { font: 500 18px/1 var(--mono); color: rgba(234,242,251,.6); white-space: nowrap; }
        .s-big .bd2 { top: 616px; width: 180px; text-align: center; font: 600 16px/1 var(--mono); letter-spacing: .08em; color: rgba(234,242,251,.55); }
        .s-big .bd2 i { display: inline-grid; place-items: center; min-width: 26px; height: 26px; padding: 0 6px; border-radius: 13px; background: var(--ok); color: #0B1522; font-style: normal; font-weight: 700; }
        .s-big .drop { left: 0; top: 0; width: 28px; height: 28px; margin: -14px 0 0 -14px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg);
          background: radial-gradient(circle at 35% 35%, #CFF0FF, #2E8FD8 70%); box-shadow: 0 0 18px rgba(127,208,255,.8); }
        .s-big .eqs { left: 0; top: 724px; width: 1920px; text-align: center; font: 500 60px/1 var(--text); color: #F4F7FB; white-space: nowrap; }
        .s-big .eqs sub { font-size: .5em; vertical-align: -.3em; } .s-big .eqs sup { font-size: .5em; vertical-align: .9em; line-height: 0; }
        .s-big .cap1 { left: 0; top: 836px; width: 1920px; max-width: none; text-align: center; }
        .s-big .cam { left: 0; top: 0; width: 1920px; height: 1080px; will-change: transform; }
        .s-big .cam > * { position: absolute; }
        .s-big .bd { left: 80px; top: 110px; width: 1760px; height: 790px; border-radius: 10px;
          background: radial-gradient(ellipse at 30% 25%, #2C3D35 0%, #213029 45%, #18231E 100%);
          box-shadow: 0 0 0 18px #5B3E25, 0 0 0 22px #3B2715, 0 40px 80px rgba(0,0,0,.55), inset 0 0 160px rgba(0,0,0,.45); }
        .s-big .bd > * { position: absolute; }
        .s-big .smudge { inset: 0; opacity: .55; border-radius: 10px;
          background: radial-gradient(ellipse 420px 120px at 62% 78%, rgba(220,230,225,.06), transparent 70%),
                      radial-gradient(ellipse 520px 160px at 24% 30%, rgba(220,230,225,.05), transparent 70%); }
        .s-big .tray { left: 60px; top: 922px; width: 1800px; height: 24px; border-radius: 4px; background: linear-gradient(#6B4A2C, #3B2715); }
        .s-big .stick { left: 1500px; top: 912px; width: 90px; height: 12px; border-radius: 3px; background: #EEF0EA; }
        .s-big .ck { color: var(--chalk); font: italic 500 64px/1.2 var(--display); font-variation-settings: 'SOFT' 100, 'WONK' 1;
          text-shadow: 0 0 1px rgba(237,239,234,.9), 0 0 9px rgba(237,239,234,.16); white-space: nowrap; }
        .s-big .ck.md { font-size: 44px; }
        .s-big .ck sub { font-size: .6em; vertical-align: -.25em; } .s-big .ck sup { font-size: .6em; vertical-align: .55em; line-height: 0; }
        .s-big .ck .q { color: #FFD98A; display: inline-block; }
        .s-big .ck .gap { display: inline-block; width: 1em; }
        .s-big .ck.ans { color: #FFD98A; font-weight: 700; }
        .s-big .ck .b { color: #9FD8FF; } .s-big .ck .p { color: #C3AEFF; } .s-big .ck .g { color: #8BE8BD; }
        .s-big .ck .ch, .s-big .ck .od { will-change: opacity; }
        .s-big .tag { left: 80px; top: 46px; font: 600 20px/1 var(--mono); letter-spacing: .2em; color: rgba(237,239,234,.55); text-transform: uppercase; }
      `;

      // ---------- entrance panel (rises from below)
      const bg = k.el('div', 'bg', root, '<i></i>');

      // ---------- b0: area-proportional squares + zoom
      const zoomL = k.el('div', 'zoom', root);
      const BY = 880, HX = 140, HS = 700, GX = 846, GS = HS / Math.sqrt(Dv.qOverW), Z0 = 16;
      const hot = k.el('div', 'hot', zoomL);
      const gold = k.el('div', 'gold', zoomL);
      const glab = k.el('div', 'glab', zoomL, `<span class="od">W</span> ≈ ${kW(R.W)} kW<small>pompa → su</small>`);
      const wtag = k.el('div', 'wtag', zoomL, 'Peki suyun aldığı ısı?');
      const hlab = k.el('div', 'hlab', zoomL, `<b>q ≈ ${MW(R.q)} MW</b><span>ısı yükü · çubuklardan suya</span>`);
      const zm = { u: 0, g: 0 };
      const applyZoom = () => {
        const z = Math.exp(Math.log(Z0) * (1 - zm.u));
        const hs = HS * z, gs = GS * z * zm.g;
        Object.assign(hot.style, { left: (GX + (HX - GX) * z).toFixed(1) + 'px', top: (BY - hs).toFixed(1) + 'px', width: hs.toFixed(1) + 'px', height: hs.toFixed(1) + 'px',
          backgroundSize: `${(26 * z).toFixed(2)}px ${(26 * z).toFixed(2)}px, 100% 100%` });
        Object.assign(gold.style, { left: GX + 'px', top: (BY - gs).toFixed(2) + 'px', width: gs.toFixed(2) + 'px', height: gs.toFixed(2) + 'px' });
        Object.assign(glab.style, { left: (GX + GS * z + 20).toFixed(1) + 'px', top: (BY - Math.max(GS * z, 0) / 2 - 34).toFixed(1) + 'px' });
      };

      const kick = k.el('div', 'kicker kick', root, 'Büyük resim');
      const h0 = Kit.headline(k, root, 'Aynı demette iki güç', { x: 1000, y: 150, size: 62, width: 820, cls: 'light' });
      const rk = k.el('div', 'rk', root, `<b>≈ ${tr(ratio)}</b><em>×</em><span>ısı yükü / pompa gücü</span>`);
      const rkNum = rk.querySelector('b');
      const cap0 = k.el('div', 'cap light cap0', root, 'Kareler alanla orantılı: altın nokta pompa gücü, turuncu kare suya aktarılan ısı.');
      const fq = k.el('div', 'fq', root, `q = <span class="water"><span class="od">m</span></span> c<sub>p</sub> ΔT = ${tr(R.mdot, 1)} · ${tr(G.cp)} · ${dT} W`);

      // ---------- b1: summary chain
      const chainL = k.el('div', 'chain', root);
      const h1 = Kit.headline(k, chainL, 'Altı adım, {power}tek zincir{/}', { x: 120, y: 104, size: 62, cls: 'light' });
      const capC = k.el('div', 'cap light', chainL, 'Her kutu bir öncekinin sonucunu kullanır: hız → ölçek → şekil → sıra sayısı → kayıp → güç.');
      Object.assign(capC.style, { left: '124px', top: '196px', width: '1500px' });
      const CW = 180, GAP = 34, X0 = (1920 - (8 * CW + 7 * GAP)) / 2;
      const cards = [
        ['var(--water-hi)', 'V<sub>max</sub>', tr(R.Vmax, 1), 'm/s', '1'],
        ['var(--water-hi)', 'Re', tr(Math.round(R.Re / 10) * 10), 'boyutsuz', '2'],
        ['var(--press-hi)', 'ρV<sup>2</sup><sub>max</sub>/2', tr(R.q_dyn), 'Pa', '2'],
        ['#EAF2FB', 'f · χ', `${tr(R.f, 2)} · ${tr(R.chi, 2)}`, 'grafik + inset', '3·4'],
        ['var(--chalk)', '× N<sub>L</sub>', String(R.NL), 'sıra', 'ısı hesabı'],
        ['var(--press-hi)', 'ΔP', kPa(R.dP), 'kPa', '5'],
        ['var(--water-hi)', '× <span class="od">V</span>', tr(R.Vdot, 3), 'm³/s', '6'],
        ['var(--power)', '<span class="od">W</span>', kW(R.W), 'kW', '6'],
      ].map(([c, l, v, u, b], i) => {
        const x = X0 + i * (CW + GAP);
        const e = k.el('div', 'cd', chainL, `<div class="l">${l}</div><div class="v${i === 3 ? ' sm' : ''}">${v}</div><div class="u">${u}</div>`);
        Object.assign(e.style, { left: x + 'px', '--c': c });
        const bd = k.el('div', 'bd2', chainL, b === 'ısı hesabı' ? 'ısı hesabı' : `adım <i>${b}</i>`);
        bd.style.left = x + 'px';
        return { e, bd, x, c, v: e.querySelector('.v'), u: e.querySelector('.u') };
      });
      const chev = k.svg(`<svg viewBox="0 0 1920 1080"><g fill="none" stroke="rgba(200,215,235,.6)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
          ${cards.slice(0, 7).map((c) => `<path d="M${c.x + CW + 10},${494} l10,12 l-10,12"/>`).join('')}</g></svg>`, chainL);
      const drop = k.el('div', 'drop', chainL);
      const dp = { p: 0, on: 0 };
      const TOP = 420;
      const applyDrop = () => {
        const p = Math.max(0, Math.min(7, dp.p)), i = Math.min(6, Math.floor(p)), f = p - i;
        const x0 = cards[i].x + CW / 2, x1 = cards[Math.min(7, i + 1)].x + CW / 2;
        const x = x0 + (x1 - x0) * f, y = TOP - 16 - Math.sin(Math.PI * f) * 70;
        drop.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(-45deg)`;
        drop.style.opacity = dp.on;
      };
      const eqs = k.el('div', 'eqs', chainL, `<span class="power"><span class="od">W</span></span> = <span class="water"><span class="od">V</span></span> · <span style="color:var(--chalk)">N<sub>L</sub></span> · f · χ · <span class="press">ρV<sup>2</sup><sub>max</sub>/2</span>`);
      const cap1 = k.el('div', 'cap light cap1', chainL, 'Bütün yöntem tek satırda: kitabın ΔP bağıntısı × hacimsel debi.');

      // ---------- b2: the chalkboard callback
      const cam = k.el('div', 'cam', root);
      k.el('div', 'tray', cam); k.el('div', 'stick', cam);
      const bd = k.el('div', 'bd', cam);
      k.el('div', 'smudge', bd);
      k.el('div', 'tag', bd, 'Cevaplar');
      const chalk = (html, x, y, cls = '') => { const e = k.el('div', 'ck ' + cls, bd, html); Object.assign(e.style, { left: x + 'px', top: y + 'px' }); return e; };
      const lineA = chalk('(a)<span class="gap"></span>ΔP <span class="q">= ?</span>', 80, 96);
      const lineB = chalk('(b)<span class="gap"></span><span class="od">W</span> <span class="q">= ?</span>', 80, 206);
      const qA = lineA.querySelector('.q'), qB = lineB.querySelector('.q');
      const ansA = chalk(`≈ ${kPa(R.dP)} kPa`, 80 + qA.offsetLeft, 96, 'ans');
      const ansB = chalk(`≈ ${kW(R.W)} kW`, 80 + qB.offsetLeft, 206, 'ans');
      const chalkChars = (el) => Kit.chars(el).map((c) => (c.parentElement.classList.contains('od') ? c.parentElement : c));
      const cA = chalkChars(ansA), cB = chalkChars(ansB);
      const rx0 = Math.min(ansA.offsetLeft, ansB.offsetLeft) + 22, rx1 = Math.max(ansA.offsetLeft + ansA.offsetWidth, ansB.offsetLeft + ansB.offsetWidth) + 34;
      const l1 = chalk(`<span class="b">Neden</span> · her sıra, suyun hareket enerjisinden küçük bir vergi keser (× ${R.NL}).`, 80, 400, 'md');
      const l2 = chalk('<span class="p">Nasıl</span> · ΔP = f · N<sub>L</sub> · χ · ρV<sup>2</sup><sub>max</sub>/2 <span class="gap"></span>→<span class="gap"></span> <span class="od">W</span> = <span class="od">V</span> · ΔP', 80, 516, 'md');
      const l3 = chalk('<span class="g">Verim</span> · <span class="od">V</span>ΔP akışkan gücüdür; mil gücü için η ile böl.', 80, 632, 'md');
      const c1 = chalkChars(l1), c2 = chalkChars(l2), c3 = chalkChars(l3);
      const sk = k.svg(`
        <svg viewBox="0 0 1760 790"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path class="ring" d="M${rx0 + 40},${82} C${rx1 + 10},${60} ${rx1 + 60},${120} ${rx1 + 20},${250} C${rx1 - 20},${320} ${rx0 - 20},${318} ${rx0 - 10},${240} C${rx0 - 30},${150} ${rx0},${96} ${rx0 + 90},${78}" stroke="#FFD98A" stroke-width="5"/>
          <path class="chk" d="M${rx1 + 90},${190} l26,30 l58,-74" stroke="#8BE8BD" stroke-width="9"/>
          <path class="div" d="M80,${356} C420,${350} 900,${362} 1280,${354}" stroke="#EDEFEA" stroke-width="3.5" opacity=".7"/>
          ${[0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((j) => `<circle class="rod" cx="${1330 + i * 72}" cy="${110 + j * 62}" r="16" stroke="#FFAA85" stroke-width="3.4"/>`).join('')).join('')}
          <path class="arr" d="M1180,172 H1296" stroke="#9FD8FF" stroke-width="4.5"/>
          <path class="arr" d="M1276,156 L1298,172 L1276,188" stroke="#9FD8FF" stroke-width="4.5"/>
        </g></svg>`, bd);
      sk.parentNode.style.cssText = 'left:0;top:0;width:1760px;height:790px';
      const ring = sk.querySelector('.ring'), chk = sk.querySelector('.chk'), dv = sk.querySelector('.div');
      const rods = [...sk.querySelectorAll('.rod')], arrs = [...sk.querySelectorAll('.arr')];
      const write = (chars, at, per = 0.03) => {
        chars.forEach((s, i) => { s.style.transform = `translateY(${((i * 37) % 7) - 3}px) rotate(${((i * 53) % 9) - 4}deg)`; });
        tl.fromTo(chars, { opacity: 0 }, { opacity: 1, duration: 0.05, stagger: per, ease: 'none' }, at);
        tl.to(chars, { y: 0, rotate: 0, duration: 0.3, stagger: per, ease: 'back.out(2)' }, at);
        return at + chars.length * per;
      };

      // ================= timeline
      // b0 — rise in, gold square, the wall, zoom out → ratio
      tl.fromTo(bg, { y: 1100 }, { y: 0, duration: 1.0, ease: 'power3.inOut' }, 0);
      tl.fromTo(bg.firstChild, { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.85);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.8 }), null, 0.05);
      tl.set([h1.words], { yPercent: 115 }, 0);
      tl.set([rk, cap0, fq, hlab, wtag, capC, eqs, cap1, chev, glab], { opacity: 0 }, 0);
      tl.set(hot, { opacity: 0 }, 0);
      tl.set(cards.map((c) => c.e), { opacity: 0 }, 0);
      tl.set(cards.map((c) => c.bd), { opacity: 0 }, 0);
      tl.set(cards.map((c) => c.v), { opacity: 0 }, 0);
      tl.set(cam, { y: -1200 }, 0);
      tl.fromTo(kick, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 0.8);
      Kit.rise(tl, h0.words, 0.85);
      tl.to(zm, { g: 1, duration: 0.7, ease: 'back.out(2.2)' }, 1.0);
      tl.call(k.sfx('pop', { gain: 0.6 }), null, 1.0);
      tl.fromTo(glab, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 1.3);
      tl.call(k.source('Hesap: data/num.js'), null, 1.3);
      tl.to(hot, { opacity: 1, duration: 0.7, ease: 'power2.out' }, 2.3);
      tl.call(k.sfx('thud', { gain: 0.6, rate: 0.8 }), null, 2.3);
      tl.fromTo(wtag, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 2.6);
      tl.to(wtag, { opacity: 0, duration: 0.35 }, 3.6);
      tl.to(zm, { u: 1, duration: 3.0, ease: 'power2.inOut' }, 3.7);
      tl.call(k.sfx('swell', { gain: 0.6 }), null, 3.7);
      tl.fromTo(rk, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, 4.0);
      Kit.count(tl, rkNum, 1, ratio, 4.0, 2.7, (v) => '≈ ' + tr(v < 100 ? Math.round(v) : Math.round(v / 10) * 10), 'power2.in');
      tl.call(k.sfx('slam', { gain: 0.7 }), null, 6.7);
      Kit.shake(tl, rk, 6.7, 10, 0.35, 6);
      tl.fromTo(hlab, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.8)' }, 6.8);
      tl.fromTo(cap0, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 7.1);
      tl.fromTo(fq, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 7.5);
      tl.call(k.source('Hesap: data/num.js (q = ṁ·c_p·ΔT)'), null, 6.8);
      tl.addLabel('b0', 8.4);

      // b1 — the chain, a drop hops card to card
      const B0 = 8.4;
      Kit.sink(tl, h0.words, B0 + 0.05);
      tl.to([zoomL, rk, cap0, fq], { opacity: 0, x: -60, duration: 0.6, ease: 'power2.in', stagger: 0.04 }, B0 + 0.05);
      Kit.rise(tl, h1.words, B0 + 0.5);
      tl.fromTo(capC, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B0 + 0.9);
      tl.call(k.source('Çengel & Ghajar, Bölüm 7-6 · Denk. 7-49'), null, B0 + 0.5);
      tl.fromTo(cards.map((c) => c.e), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)', stagger: 0.07 }, B0 + 0.7);
      tl.to(cards.map((c) => c.bd), { opacity: 1, duration: 0.4, stagger: 0.07 }, B0 + 1.0);
      tl.to(chev, { opacity: 1, duration: 0.5 }, B0 + 1.2);
      const HOP = 0.45, T0 = B0 + 1.8;
      tl.to(dp, { on: 1, duration: 0.25 }, T0 - 0.3);
      tl.to(dp, { p: 7, duration: 7 * HOP, ease: 'none' }, T0);
      cards.forEach((c, i) => {
        const t = T0 + i * HOP;
        tl.fromTo(c.v, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2.4)' }, t);
        tl.fromTo(c.e, { borderColor: 'rgba(160,180,210,.25)' }, { borderColor: c.c, duration: 0.3 }, t);
        tl.fromTo(c.e, { scaleY: 0.9 }, { scaleY: 1, duration: 0.35, ease: 'back.out(3)', immediateRender: false }, t);
      });
      [0, 3, 5].forEach((i) => tl.call(k.sfx('tick', { gain: 0.45, rate: 1 + i * 0.05 }), null, T0 + i * HOP));
      const TE = T0 + 7 * HOP;
      tl.to(dp, { on: 0, duration: 0.25 }, TE);
      tl.to(cards[7].e, { boxShadow: '0 0 50px rgba(242,179,61,.7)', background: 'rgba(60,44,12,.95)', duration: 0.5 }, TE);
      tl.call(k.sfx('shimmer', { gain: 0.6 }), null, TE);
      tl.fromTo(eqs, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, TE + 0.4);
      tl.fromTo(cap1, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, TE + 0.9);
      tl.addLabel('b1', TE + 1.8);

      // b2 — the chalkboard from S0 comes back with the answers
      const B1 = TE + 1.8;
      tl.to(chainL, { opacity: 0, y: -40, duration: 0.5, ease: 'power2.in' }, B1 + 0.05);
      tl.to(kick, { opacity: 0, duration: 0.4 }, B1 + 0.05);
      tl.to(cam, { y: 0, duration: 1.0, ease: 'back.out(1.05)' }, B1 + 0.3);
      tl.call(k.sfx('whoosh', { gain: 0.5, rate: 1.2 }), null, B1 + 0.3);
      tl.call(k.sfx('slam', { gain: 0.6 }), null, B1 + 1.05);
      Kit.shake(tl, cam, B1 + 1.1, 8, 0.35, 6);
      tl.call(k.source('Çengel & Ghajar, Denk. 7-49'), null, B1 + 0.5);
      Kit.draw(tl, rods, B1 + 1.4, 0.3, 'power1.inOut', 0.02);
      Kit.draw(tl, arrs, B1 + 1.6, 0.35);
      let t = B1 + 1.7;
      tl.to(qA, { opacity: 0, scale: 1.6, rotate: 20, duration: 0.3, ease: 'power2.in' }, t);
      tl.call(k.sfx('scribble', { gain: 0.6 }), null, t + 0.2);
      t = write(cA, t + 0.25, 0.05);
      tl.to(qB, { opacity: 0, scale: 1.6, rotate: 20, duration: 0.3, ease: 'power2.in' }, t);
      tl.call(k.sfx('scribble', { gain: 0.55, rate: 0.9 }), null, t + 0.2);
      t = write(cB, t + 0.25, 0.05);
      Kit.draw(tl, ring, t + 0.1, 0.7, 'power2.inOut');
      Kit.draw(tl, chk, t + 0.6, 0.35, 'power2.out');
      tl.call(k.sfx('stamp', { gain: 0.6 }), null, t + 0.7);
      t += 1.1;
      Kit.draw(tl, dv, t, 0.5);
      t = write(c1, t + 0.2, 0.018);
      tl.call(k.sfx('scribble', { gain: 0.45, rate: 1.2 }), null, t - 0.6);
      t = write(c2, t + 0.25, 0.022);
      t = write(c3, t + 0.25, 0.018);
      tl.call(k.sfx('scribble', { gain: 0.45, rate: 1.1 }), null, t - 0.6);
      tl.addLabel('b2', t + 1.0);

      return {
        tl,
        ambient(A) {
          applyZoom();
          applyDrop();
        },
      };
    },
  });
})();
