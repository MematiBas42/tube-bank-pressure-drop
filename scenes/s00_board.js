/* S0 — Kara tahta. Örnek problem (N_L = 206) tebeşirle yazılır, soru satırları gelir; sonra kamera tahtadan
   kopar ve 206 sıralık çubuk ormanının içinden geri çekilir (8,24 m). Canvas = saf (tl zamanı, ambient zamanı) fonksiyonu. */
(() => {
  const N = window.NUM, R = N.res, G = N.given, Dv = N.derived;
  const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  Deck.scene({
    id: 'board', title: 'Problem', speaker: '', music: 'act1', hud: 'light', step: 0,
    holds: [6, 8, 9],
    notes: [
      'Örnek problem: 15 °C su, yüzeyi 90 °C tutulan 1 cm çaplı, 4 m boyunda çubuklardan oluşan sıralı (in-line) bir demetin içinden 0,8 m/s ile geçiyor ve 65 °C\'ye ısınmalı. Soru: akış yönünde kaç sıra çubuk gerekir? Isı transferi hesabı N_L ≈ 206 sıra verir.',
      'Şimdi bu demetin "bedelini" soruyoruz: (a) su 206 sıranın arasından geçerken ne kadar basınç kaybeder (ΔP), (b) bu kaybı karşılamak için pompa ne kadar güç harcar (Ẇ). Kullanacağımız bağıntı: ΔP = f · N_L · χ · ρV²max/2.',
      'Önce ölçeği görelim: 206 sıra, sıralar arası 4 cm → demet akış yönünde 8,24 m uzunluğunda. Su bu sık ormanın içinden geçmek zorunda. Sonraki sahnelerde neden basınç kaybettiğini, kaybın nasıl hesaplandığını ve pompanın bunu nasıl ödediğini adım adım kuracağız.',
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      const css = k.el('style', '', root);
      css.textContent = `
        .s-board { background: #070C13; }
        .s-board .cam { left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 50% 46%; will-change: transform; }
        .s-board .cam > * { position: absolute; }
        .s-board .bd { left: 80px; top: 74px; width: 1760px; height: 846px; border-radius: 10px;
          background: radial-gradient(ellipse at 30% 25%, #2C3D35 0%, #213029 45%, #18231E 100%);
          box-shadow: 0 0 0 18px #5B3E25, 0 0 0 22px #3B2715, 0 40px 80px rgba(0,0,0,.55), inset 0 0 160px rgba(0,0,0,.45); }
        .s-board .bd > * { position: absolute; }
        .s-board .smudge { inset: 0; opacity: .55; border-radius: 10px;
          background: radial-gradient(ellipse 420px 120px at 62% 78%, rgba(220,230,225,.06), transparent 70%),
                      radial-gradient(ellipse 520px 160px at 24% 30%, rgba(220,230,225,.05), transparent 70%),
                      radial-gradient(ellipse 300px 90px at 80% 22%, rgba(220,230,225,.05), transparent 70%); }
        .s-board .tray { left: 60px; top: 940px; width: 1800px; height: 26px; border-radius: 4px; background: linear-gradient(#6B4A2C, #3B2715); }
        .s-board .chalkstick { top: 930px; height: 12px; border-radius: 3px; background: #EEF0EA; }
        .s-board .ck { color: var(--chalk); font: italic 500 46px/1.25 var(--display); font-variation-settings: 'SOFT' 100, 'WONK' 1;
          text-shadow: 0 0 1px rgba(237,239,234,.9), 0 0 9px rgba(237,239,234,.16); white-space: nowrap; }
        .s-board .ck .ch { will-change: opacity; }
        .s-board .ck sub { font-size: .6em; vertical-align: -.25em; }
        .s-board .ck sup { font-size: .6em; vertical-align: .55em; line-height: 0; }
        .s-board .ck .q { color: #FFD98A; }
        .s-board .ck .b { color: #9FD8FF; } .s-board .ck .r { color: #FFAA85; }
        .s-board .small { font-size: 38px; }
        .s-board .gap { display: inline-block; width: 1.2em; }
        .s-board .ck.big2 { font-size: 58px; }
        .s-board .ans { font: italic 700 120px/1 var(--display); color: #FFF3D6; }
        .s-board .tag { font: 600 20px/1 var(--mono); letter-spacing: .2em; color: rgba(237,239,234,.55); text-transform: uppercase; }
        .s-board canvas.fx { opacity: 0; }
        .s-board .ov { left: 0; top: 0; width: 1920px; height: 1080px; pointer-events: none; }
        .s-board .ov > * { position: absolute; }
        .s-board .head2 { left: 130px; top: 104px; width: 1300px; color: #F4F7FB; }
        .s-board .kick2 { left: 134px; top: 70px; color: var(--water-hi); }
        .s-board .cap2 { left: 134px; top: 214px; width: 860px; }
        .s-board .meter { left: 0; top: 0; }
        .s-board .meter .lab { font: 700 104px/1 var(--display); color: var(--power-hi); letter-spacing: -.03em; white-space: nowrap; }
        .s-board .meter .sub { font: 500 26px/1.2 var(--mono); color: rgba(240,246,255,.75); margin-top: 8px; white-space: nowrap; }
      `;
      root.classList.add('s-board');

      // ---------- forest canvas (behind the board)
      const cv = k.canvas(root, 'fx');
      const ctx = cv.getContext('2d');

      // ---------- camera + board
      const cam = k.el('div', 'cam', root);
      const tray = k.el('div', 'tray', cam);
      const stick = k.el('div', 'chalkstick', cam); Object.assign(stick.style, { left: '1500px', width: '90px' });
      const bd = k.el('div', 'bd', cam);
      k.el('div', 'smudge', bd);

      const chalk = (html, x, y, cls = '') => {
        const e = k.el('div', 'ck ' + cls, bd, html);
        Object.assign(e.style, { left: x + 'px', top: y + 'px' });
        return { e, ch: Kit.chars(e) };
      };
      const write = (c, at, per = 0.022) => {
        c.ch.forEach((s, i) => { s.style.transform = `translateY(${((i * 37) % 7) - 3}px) rotate(${((i * 53) % 9) - 4}deg)`; });
        tl.fromTo(c.ch, { opacity: 0 }, { opacity: 1, duration: 0.06, stagger: per, ease: 'none' }, at);
        tl.to(c.ch, { y: 0, rotate: 0, duration: 0.3, stagger: per, ease: 'back.out(2)' }, at);
        return at + c.ch.length * per;
      };

      const tag1 = k.el('div', 'tag', bd, 'Örnek problem'); Object.assign(tag1.style, { left: '80px', top: '56px' });

      // chalk sketch of an in-line bank (SVG strokes, drawn by dashoffset — no filters, board gets scaled later)
      const sk = k.svg(`
        <svg viewBox="0 0 1800 900">
          <g fill="none" stroke="#EDEFEA" stroke-linecap="round" stroke-linejoin="round" opacity=".92">
            ${[0, 1, 2, 3, 4, 5].map((i) => [0, 1, 2, 3].map((j) => `<circle class="rod" cx="${360 + i * 96}" cy="${150 + j * 72}" r="20" stroke-width="3.4"/>`).join('')).join('')}
            <path class="arr" d="M90 260 H 300" stroke="#9FD8FF" stroke-width="4"/>
            <path class="arr" d="M278 243 L302 260 L278 277" stroke="#9FD8FF" stroke-width="4"/>
            <path class="arr" d="M890 260 H 1030" stroke="#FFAA85" stroke-width="4"/>
            <path class="arr" d="M1008 243 L1032 260 L1008 277" stroke="#FFAA85" stroke-width="4"/>
            <path class="dim" d="M360 390 V 420 M456 390 V 420 M360 408 H 456" stroke-width="2.4" opacity=".8"/>
            <path class="dim" d="M318 150 H 336 M318 222 H 336 M327 150 V 222" stroke-width="2.4" opacity=".8"/>
            <path class="ring" d="M1480 330 C 1400 330, 1360 270, 1385 220 C 1420 160, 1620 150, 1675 205 C 1720 255, 1660 330, 1550 332 C 1515 333, 1485 330, 1462 325" stroke="#FFD98A" stroke-width="4.5"/>
            <path class="ul" d="M80 572 C 300 568, 520 578, 760 570" stroke-width="3.5"/>
          </g>
        </svg>`, bd);
      sk.parentNode.style.cssText = 'left:0;top:0;width:1800px;height:900px';
      const rods = [...sk.querySelectorAll('.rod')], arrs = [...sk.querySelectorAll('.arr')], dims = [...sk.querySelectorAll('.dim')];
      const ring = sk.querySelector('.ring'), ul = sk.querySelector('.ul');

      const cIn = chalk('<span class="b">su 15 °C</span>', 92, 186, 'small');
      const cV = chalk('<span class="b">V = 0,8 m/s</span>', 92, 284, 'small');
      const cOut = chalk('<span class="r">65 °C</span>', 900, 186, 'small');
      const cTs = chalk('<span class="r">T<sub>s</sub> = 90 °C</span><span class="gap"></span>D = 1 cm<span class="gap"></span>L = 4 m<span class="gap"></span>in-line', 92, 452, 'small');
      const cSL = chalk('S<sub>L</sub> = 4 cm', 290, 380, 'small');
      cSL.e.style.fontSize = '28px'; cSL.e.style.top = '410px'; cSL.e.style.left = '362px';
      const cST = chalk('S<sub>T</sub> = 3 cm', 0, 0, 'small'); cST.e.style.fontSize = '28px'; cST.e.style.left = '196px'; cST.e.style.top = '96px';
      const cQ = chalk('N<sub>L</sub> = <span class="q">?</span>', 1180, 214, 'big2');
      const ans = k.el('div', 'ans', bd, String(R.NL)); Object.assign(ans.style, { left: '1440px', top: '182px' });
      
      const tag2 = k.el('div', 'tag', bd, 'Bu anlatımın sorusu'); Object.assign(tag2.style, { left: '80px', top: '540px' });
      const cA = chalk('(a)<span class="gap"></span>ΔP = <span class="q">?</span><span class="gap"></span><span class="gap"></span>ΔP = f · N<sub>L</sub> · χ · ρV<sup>2</sup><sub>max</sub> / 2<span class="gap"></span>[Pa]', 80, 612, 'big2');
      const cB = chalk('(b)<span class="gap"></span><span class="od">W</span> = <span class="q">?</span><span class="gap"></span><span class="gap"></span><span class="small">pompa gücü</span>', 80, 716, 'big2');
      const qMarks = [cQ, cA, cB].map((c) => c.e.querySelector('.q'));

      // ---------- overlay text for the forest beat
      const ov = k.el('div', 'ov', root);
      const kick2 = k.el('div', 'kicker kick2', ov, 'Ölçek');
      const h2 = Kit.headline(k, ov, '206 sıra: 8,24 metrelik bir çubuk ormanı', { x: 130, y: 104, size: 78, width: 1300, cls: 'light' });
      const cap2 = k.el('div', 'cap light cap2', ov, 'Su bu ormanın içinden geçmek zorunda. Bunun bir bedeli var: <b class="press">basınç</b> kaybı ve onu ödeyen <b class="power">pompa gücü</b>.');
      const meter = k.el('div', 'meter', ov);
      meter.innerHTML = `<div class="lab">${Kit.tr(Dv.bankLen, 2)} m</div><div class="sub">${R.NL} sıra × S<sub>L</sub> ${Kit.tr(G.SL * 100, 0)} cm</div>`;
      Object.assign(meter.style, { left: '1110px', top: '186px' });

      // ---------- timeline
      // b0: board appears, sketch + question + 206
      tl.fromTo(cam, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }, 0);
      tl.set([kick2, cap2, meter], { opacity: 0 }, 0);
      tl.set(h2.words, { yPercent: 115 }, 0);
      tl.fromTo(tag1, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.4);
      Kit.draw(tl, rods, 0.6, 0.35, 'power1.inOut', 0.03);
      tl.call(k.sfx('scribble', { gain: 0.5 }), null, 0.6);
      Kit.draw(tl, arrs.slice(0, 2), 1.2, 0.4);
      let t = write(cIn, 1.25); write(cV, 1.4);
      Kit.draw(tl, arrs.slice(2), 1.7, 0.4);
      write(cOut, 1.8);
      Kit.draw(tl, dims, 2.0, 0.4, 'power1.inOut', 0.1);
      write(cSL, 2.1, 0.02); write(cST, 2.15, 0.02);
      t = write(cTs, 2.3, 0.018);
      t = write(cQ, 2.6, 0.05);
      tl.call(k.sfx('scribble', { gain: 0.6, rate: 1.1 }), null, 2.6);
      tl.fromTo(ans, { opacity: 0, scale: 0.6, rotate: -8 }, { opacity: 1, scale: 1, rotate: -3, duration: 0.7, ease: 'back.out(2.2)' }, 3.2);
      tl.call(k.sfx('pop', { gain: 0.7 }), null, 3.2);
      Kit.draw(tl, ring, 3.5, 0.6, 'power2.out');
      tl.call(k.sfx('scribble', { gain: 0.5, rate: 1.3 }), null, 3.5);
      tl.addLabel('b0', 4.3);

      // b1: problem lines
      tl.fromTo(tag2, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 'b0+=0.2');
      Kit.draw(tl, ul, 4.5, 0.5);
      tl.call(k.sfx('scribble', { gain: 0.6 }), null, 'b0+=0.3');
      let tb = write(cA, 4.8, 0.028);
      tl.call(k.sfx('scribble', { gain: 0.5, rate: 0.9 }), null, tb - 0.4);
      tb = write(cB, tb + 0.2, 0.035);
      tl.fromTo(qMarks.slice(1), { scale: 1 }, { scale: 1.45, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out', stagger: 0.12 }, tb + 0.1);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, tb + 0.1);
      tl.addLabel('b1', tb + 0.8);

      // b2: camera pulls away from the board into the forest
      const B1 = tl.labels.b1;
      const fly = { p: 0, rev: 0 };
      tl.to(cam, { scale: 0.22, x: 620, y: -330, rotate: -6, duration: 1.6, ease: 'power3.inOut' }, B1 + 0.1);
      tl.to(cam, { opacity: 0, duration: 0.5, ease: 'power1.in' }, B1 + 1.35);
      tl.to(cv, { opacity: 1, duration: 0.8, ease: 'power1.out' }, B1 + 0.6);
      tl.to(fly, { rev: 1, duration: 0.8, ease: 'power1.out' }, B1 + 0.6);
      tl.to(fly, { p: 1, duration: 4.2, ease: 'power2.inOut' }, B1 + 0.6);
      tl.call(k.sfx('whoosh', { gain: 0.8, rate: 0.8 }), null, B1 + 0.2);
      tl.call(k.sfx('swell', { gain: 0.5 }), null, B1 + 1.6);
      tl.set(kick2, { opacity: 1 }, B1 + 3.4);
      tl.fromTo(kick2, { x: -20 }, { x: 0, duration: 0.6, ease: 'expo.out' }, B1 + 3.4);
      Kit.rise(tl, h2.words, B1 + 3.5);
      tl.fromTo(cap2, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, B1 + 4.1);
      tl.fromTo(meter, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, B1 + 4.6);
      tl.call(k.sfx('thud', { gain: 0.5 }), null, B1 + 4.6);
      tl.call(k.source('Çengel & Ghajar, Bölüm 7-6'), null, B1 + 3.4);
      tl.addLabel('b2', B1 + 5.6);
      tl.call(k.source('Çengel & Ghajar, Bölüm 7-6'), null, 0.3);

      // ---------- side elevation of the bank (orthographic): zoom out from 3 rods to all 206 rows next to a 1,75 m person
      const NL = R.NL, SL = G.SL, L = G.L;
      const rng = k.rng(7);
      const parts = Array.from({ length: 220 }, () => ({ y: 0.08 + rng() * (L - 0.16), ph: rng(), sp: 0.8 + rng() * 0.4, w: rng() }));
      const FLOOR = 1000;
      function view(p) {
        const e = io(p);
        const sc = Math.exp(Kit.lerp(Math.log(2600), Math.log(150), e));      // px per metre
        const ax = Kit.lerp(260, 560, e);                                     // screen x of the first row
        return { sc, ax };
      }
      function render(A) {
        if (fly.rev <= 0.001) { ctx.clearRect(0, 0, 1920, 1080); return; }
        const { sc, ax } = view(fly.p);
        const X = (z) => ax + z * sc, Y = (y) => FLOOR - y * sc;
        const g = ctx.createLinearGradient(0, 0, 0, 1080);
        g.addColorStop(0, '#060B12'); g.addColorStop(0.7, '#0B1724'); g.addColorStop(1, '#0D1B2A');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
        // water body behind the rods
        const top = Math.max(-10, Y(L));
        ctx.fillStyle = 'rgba(46,143,216,.10)';
        ctx.fillRect(X(-0.02), top, (NL - 1) * SL * sc + 0.04 * sc, FLOOR - top);
        // floor
        ctx.fillStyle = '#16222F'; ctx.fillRect(0, FLOOR, 1920, 80);
        ctx.strokeStyle = 'rgba(127,208,255,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, FLOOR); ctx.lineTo(1920, FLOOR); ctx.stroke();
        // rods
        const w = Math.max(1.1, 0.01 * sc);
        const i1 = Math.min(NL - 1, Math.ceil((1920 - ax) / (SL * sc)) + 1);
        for (let i = 0; i <= i1; i++) {
          const x = X(i * SL);
          const glow = 0.82 + 0.18 * Math.sin(A * 1.4 + i * 0.37);
          if (w > 6) {
            const gr = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
            gr.addColorStop(0, '#8A2A12'); gr.addColorStop(0.45, `rgba(255,${Math.round(130 + 40 * glow)},90,1)`); gr.addColorStop(1, '#A93A1A');
            ctx.fillStyle = gr;
          } else ctx.fillStyle = `rgba(${Math.round(230 * glow + 25)},${Math.round(95 + 30 * glow)},50,.95)`;
          ctx.fillRect(x - w / 2, top, w, FLOOR - top);
        }
        // water particles flowing between rods (+Z), deterministic in A
        ctx.lineCap = 'round';
        const len = (NL - 1) * SL + 0.3;
        for (const q of parts) {
          const z = ((q.ph * len + A * 0.8 * q.sp) % len) - 0.15;
          const x = X(z), y = Y(q.y + 0.004 * Math.sin(z * 157 + q.w * 6));
          if (x < -20 || x > 1940) continue;
          const tail = Math.max(10, 0.12 * sc);
          ctx.strokeStyle = 'rgba(127,208,255,.85)'; ctx.lineWidth = Math.max(1.5, Math.min(5, 0.004 * sc));
          ctx.beginPath(); ctx.moveTo(x - tail, y); ctx.lineTo(x, y); ctx.stroke();
        }
        // person (1,75 m) left of the first row, to scale
        const hh = 1.75 * sc, px = X(-0.55);
        if (px > -200) {
          ctx.fillStyle = '#E9EEF5';
          const y0 = FLOOR - hh;
          ctx.beginPath(); ctx.arc(px, y0 + hh * 0.07, hh * 0.065, 0, 7); ctx.fill();
          ctx.beginPath(); ctx.roundRect(px - hh * 0.095, y0 + hh * 0.15, hh * 0.19, hh * 0.40, hh * 0.05); ctx.fill();
          ctx.fillRect(px - hh * 0.085, y0 + hh * 0.52, hh * 0.075, hh * 0.48); ctx.fillRect(px + hh * 0.01, y0 + hh * 0.52, hh * 0.075, hh * 0.48);
          if (fly.p > 0.7) {
            ctx.globalAlpha = Math.min(1, (fly.p - 0.7) / 0.2);
            ctx.font = "500 22px 'JetBrains Mono'"; ctx.fillStyle = 'rgba(233,238,245,.8)'; ctx.textAlign = 'center';
            ctx.fillText('1,75 m', px, FLOOR + 36);
            ctx.fillText('4 m', X(-0.2) - 30, Y(L / 2));
            ctx.globalAlpha = 1;
          }
        }
        // dimension line above the bank: 8,24 m
        if (fly.p > 0.6) {
          const al = Math.min(1, (fly.p - 0.6) / 0.25), yd = top - 34;
          ctx.globalAlpha = al; ctx.strokeStyle = '#FFD98A'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(X(0), yd); ctx.lineTo(X((NL - 1) * SL), yd);
          ctx.moveTo(X(0), yd - 14); ctx.lineTo(X(0), yd + 14); ctx.moveTo(X((NL - 1) * SL), yd - 14); ctx.lineTo(X((NL - 1) * SL), yd + 14); ctx.stroke();
          // 4 m height marker
          ctx.strokeStyle = 'rgba(233,238,245,.5)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(X(-0.2), top); ctx.lineTo(X(-0.2), FLOOR); ctx.stroke();
          ctx.globalAlpha = 1;
        }
        if (fly.rev < 1) { ctx.fillStyle = `rgba(7,12,19,${1 - fly.rev})`; ctx.fillRect(0, 0, 1920, 1080); }
      }

      return {
        tl,
        ambient(A) {
          render(A);
          // question marks breathe while unanswered
          const s = 1 + 0.06 * Math.sin(A * 3.2);
          qMarks.forEach((q) => { if (!gsap.isTweening(q)) q.style.transform = `scale(${s})`; });
        },
      };
    },
  });
})();
