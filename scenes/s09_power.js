/* S9 — Adım 6 · Ẇ. Pompa = kanaldaki suyu iten bir piston. Basınç × ön yüz alanı = kuvvet (F = ΔP·A ≈ 3 140 N);
   sürpriz: bu kuvvet, makaradan sarkan ≈ 320 kg'lık bir ağırlığa eşit. Ağırlık V = 0,8 m/s ile inerken pistonu iter:
   güç = F·V = ΔP·A·V = ΔP·V̇. Pistonun 1 s'de süpürdüğü hacim = V̇ = 0,096 m³/s. Sonuç Ẇ ≈ 2 512 W (altın).
   Tüm hareketli geometri (piston, ip, makara, ağırlık, parçacıklar) proxy'lerden + ambient zamanından türetilir (seek-safe). */
(() => {
  const N = window.NUM, R = N.res, G = N.given, Dv = N.derived;
  const GRAV = 9.81;
  const F = R.dP * Dv.area;          // N
  const KG = F / GRAV;               // kg

  Deck.scene({
    id: 'power', title: 'Adım 6 · Ẇ', speaker: '', music: 'act3', hud: 'light', step: 6,
    holds: [10, 9, 8, 10],
    chain: [0, 2],
    notes: [
      `Pompanın ne yaptığını görmek için onu kanaldaki suyu iten bir piston gibi düşünelim. Kanalın ön kesiti A = S_T · L = ${Kit.tr(G.ST, 2)} · ${Kit.tr(G.L)} = ${Kit.tr(Dv.area, 2)} m². Piston suyu ΔP = ${Kit.tr(R.dP)} Pa ile itiyorsa yüzüne etkiyen kuvvet F = ΔP · A ≈ ${Kit.tr(F)} N olur. Bu, yaklaşık ${Kit.tr(KG)} kg'lık bir kütlenin ağırlığına eşit (F/g): pistonu ipe asılı böyle bir ağırlık çekiyor gibi düşünebilirsin.`,
      `Güç, birim zamanda yapılan iştir: kuvvet × hız. Ağırlık V = ${Kit.tr(G.V, 1)} m/s ile inerken pistonu da aynı hızla iter; güç F · V = ΔP · A · V olur. A · V çarpımı kanaldan saniyede geçen su hacmidir, yani hacimsel debi V̇. Böylece Ẇ = ΔP · V̇.`,
      `V̇ = V · S_T · L = ${Kit.tr(G.V, 1)} · ${Kit.tr(G.ST, 2)} · ${Kit.tr(G.L)} = ${Kit.tr(R.Vdot, 3)} m³/s: pistonun bir saniyede süpürdüğü hacim, kanaldan geçen debinin ta kendisi. Kütlesel debi ise ṁ = ρV̇ = ${Kit.tr(R.mdot, 1)} kg/s.`,
      `Sonuç: Ẇ = ΔP · V̇ = ${Kit.tr(R.dP)} · ${Kit.tr(R.Vdot, 3)} ≈ ${Kit.tr(R.W)} W ≈ ${Kit.tr(R.W / 1000, 2)} kW. Birimler tutarlı: Pa · m³/s = N/m² · m³/s = N·m/s = W. Bu, Çengel Denk. 7-49'un verdiği güçtür: pompanın akışkana verdiği güç. Formülde pompa verimi yok; bir sonraki sahnede bunu konuşacağız.`,
    ],
    build(root, k) {
      const { gsap } = k;
      const tl = gsap.timeline({ paused: true });
      root.classList.add('s-power');
      const css = k.el('style', '', root);
      css.textContent = `
        .s-power .cov { left: 0; top: 0; width: 1920px; height: 1080px; will-change: transform;
          background: radial-gradient(ellipse 1300px 900px at 35% 35%, #16233A 0%, #0C1420 58%, #070C14 100%); }
        .s-power .cov .edge { position: absolute; right: -54px; top: 0; width: 54px; height: 1080px;
          background: linear-gradient(90deg, #2B3646, #8DA0B8 40%, #4A5A6E 70%, #C3AEFF 100%); box-shadow: 0 0 60px rgba(143,107,242,.65); }
        .s-power canvas.pc { left: 250px; top: 260px; width: 1250px; height: 400px; }
        .s-power .app { left: 0; top: 0; width: 1920px; height: 1080px; }
        .s-power .app > * { position: absolute; }
        .s-power .kick { left: 120px; top: 54px; color: var(--power); }
        .s-power .hl { color: #F4F7FB; }
        .s-power .cp { left: 120px; top: 178px; width: 1250px; font-size: 28px; white-space: nowrap; }
        .s-power .ln { left: 120px; font: 500 40px/1 var(--text); color: #EEF3FA; white-space: nowrap; }
        .s-power .ln i { font-family: var(--display); }
        .s-power .ln sub, .s-power .eqw sub { font-size: .6em; vertical-align: -.25em; }
        .s-power .ln sup { font-size: .6em; vertical-align: .55em; line-height: 0; }
        .s-power .big { left: 110px; font: 700 150px/1 var(--display); letter-spacing: -.035em; white-space: nowrap; font-variant-numeric: tabular-nums; }
        .s-power .big small { font: 600 .34em/1 var(--text); letter-spacing: 0; margin-left: .3em; }
        .s-power .big small sup { font-size: .6em; vertical-align: .6em; }
        .s-power .eqw { left: 120px; top: 712px; font: 500 72px/1 var(--display); color: #F4F7FB; white-space: nowrap; }
        .s-power .eqw > span { display: inline-block; }
        .s-power .eqw .g { color: var(--power); } .s-power .eqw .p { color: var(--press-hi); } .s-power .eqw .w { color: var(--water-hi); }
        .s-power .eqw .av { display: inline-block; }
        .s-power .brl { top: 842px; font: 600 16px/1 var(--mono); letter-spacing: .16em; text-transform: uppercase; color: var(--water-hi); white-space: nowrap; }
        .s-power .glow { left: -120px; top: 660px; width: 1200px; height: 400px;
          background: radial-gradient(closest-side, rgba(242,179,61,.26), rgba(242,179,61,.08) 60%, rgba(242,179,61,0)); }
        .s-power .kw { left: 760px; top: 830px; font: 600 60px/1 var(--display); color: var(--power-hi); white-space: nowrap; }
        .s-power .chain { left: 120px; top: 950px; font: 500 28px/1 var(--mono); color: rgba(235,242,250,.85); white-space: nowrap; }
        .s-power .chain span { display: inline-block; }
        .s-power .chain .eqs { color: var(--power); margin: 0 .35em; }
        .s-power .chain sup { font-size: .62em; vertical-align: .5em; line-height: 0; }
        .s-power .timer { left: 120px; top: 646px; font: 600 22px/1 var(--mono); color: rgba(127,208,255,.85); white-space: nowrap; }
      `;

      // ---------------------------------------------------------------- geometry
      const X0 = 300, X1 = 1340, Y0 = 330, Y1 = 630, DX = 56, DY = -40;   // channel front face + oblique depth (S_T)
      const PX0 = 400, DMAX = 160;                                         // piston face x at rest, travel shown as "1 s"
      const PUX = 1560, PUY = 290, PUR = 36, ROPEY = PUY - PUR;            // pulley
      const WX = 1596, WTOP = 440;                                          // weight hook x, weight top at rest
      const RODS = Array.from({ length: 12 }, (_, i) => 616 + i * 62);
      const cs = (a) => Math.cos(a * Math.PI / 180), sn = (a) => Math.sin(a * Math.PI / 180);

      // ---------------------------------------------------------------- layers
      const cov = k.el('div', 'cov', root, '<div class="edge"></div>');
      const app = k.el('div', 'app', root);
      const back = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <polygon points="${X0 + DX},${Y0 + DY} ${X1 + DX},${Y0 + DY} ${X1 + DX},${Y1 + DY} ${X0 + DX},${Y1 + DY}" fill="rgba(18,34,54,.75)" stroke="rgba(127,208,255,.22)" stroke-width="2"/>
          <polygon points="${X0},${Y0} ${X0 + DX},${Y0 + DY} ${X1 + DX},${Y0 + DY} ${X1},${Y0}" fill="rgba(127,208,255,.07)" stroke="rgba(127,208,255,.35)" stroke-width="2"/>
          <polygon points="${X0},${Y1} ${X0 + DX},${Y1 + DY} ${X1 + DX},${Y1 + DY} ${X1},${Y1}" fill="rgba(127,208,255,.13)" stroke="rgba(127,208,255,.35)" stroke-width="2"/>
        </svg>`, app);
      const pc = k.el('canvas', 'pc', app); pc.width = 1250; pc.height = 400;
      const px = pc.getContext('2d');
      const fr = k.svg(`
        <svg viewBox="0 0 1920 1080">
          <defs>
            <linearGradient id="pwRod" x1="0" x2="1"><stop offset="0" stop-color="#8A2A12"/><stop offset=".45" stop-color="#FF9A66"/><stop offset="1" stop-color="#A93A1A"/></linearGradient>
            <linearGradient id="pwSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3A4658"/><stop offset=".5" stop-color="#8DA0B8"/><stop offset="1" stop-color="#4A5A6E"/></linearGradient>
            <linearGradient id="pwWt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4C5A6E"/><stop offset="1" stop-color="#1A222E"/></linearGradient>
          </defs>
          <g class="rods">${RODS.map((x) => `<g class="rod"><rect x="${x + 28 - 13}" y="${Y0 + DY / 2}" width="26" height="${Y1 - Y0}" rx="13" fill="rgba(228,87,46,.16)"/><rect x="${x + 28 - 7}" y="${Y0 + DY / 2}" width="14" height="${Y1 - Y0}" rx="7" fill="url(#pwRod)"/></g>`).join('')}</g>
          <path class="edges" d="M${X0} ${Y0} H${X1} M${X0} ${Y1} H${X1} M${X0 + DX} ${Y0 + DY} H${X1 + DX}" stroke="rgba(200,232,255,.7)" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path class="exit" d="M${X1} ${Y0} V${Y1} M${X1 + DX} ${Y0 + DY} V${Y1 + DY}" stroke="rgba(200,232,255,.35)" stroke-width="2" stroke-dasharray="6 7" fill="none"/>
          <g class="ldim" stroke="rgba(233,238,245,.65)" stroke-width="2.5" fill="none">
            <path d="M${X1 + 12} ${Y0} H${X1 + 34} M${X1 + 12} ${Y1} H${X1 + 34} M${X1 + 23} ${Y0} V${Y1}"/>
            <text x="${X1 + 56}" y="${(Y0 + Y1) / 2}" transform="rotate(-90 ${X1 + 56} ${(Y0 + Y1) / 2})" text-anchor="middle" stroke="none" fill="rgba(233,238,245,.85)" font-family="JetBrains Mono" font-weight="600" font-size="24">L = ${Kit.tr(G.L)} m</text>
            <text x="${X1}" y="${Y1 + 34}" text-anchor="end" stroke="none" fill="rgba(233,238,245,.45)" font-family="JetBrains Mono" font-size="16">ölçeksiz çizim</text>
          </g>
          <g class="prism">
            <polygon points="${PX0},${Y0} ${PX0 + DX},${Y0 + DY} ${PX0 + DX},${Y1 + DY} ${PX0},${Y1}" fill="rgba(46,143,216,.22)"/>
            <polygon points="${PX0},${Y0} ${PX0 + DX},${Y0 + DY} ${PX0 + DMAX + DX},${Y0 + DY} ${PX0 + DMAX},${Y0}" fill="rgba(127,208,255,.30)"/>
            <rect x="${PX0}" y="${Y0}" width="${DMAX}" height="${Y1 - Y0}" fill="rgba(46,143,216,.32)"/>
            <path class="prl" d="M${PX0} ${Y0} H${PX0 + DMAX} V${Y1} H${PX0} Z M${PX0} ${Y0} L${PX0 + DX} ${Y0 + DY} H${PX0 + DMAX + DX} L${PX0 + DMAX} ${Y0}" fill="none" stroke="#7FD0FF" stroke-width="3" stroke-linejoin="round"/>
            <text x="${PX0 + 54}" y="${Y1 - 34}" text-anchor="middle" font-family="Inter Tight" font-style="italic" font-weight="700" font-size="62" fill="#9FDCFF">V\u0307</text>
          </g>
          <g class="ddim">
            <path d="M${PX0} ${Y1 + 18} V${Y1 + 36} M${PX0 + DMAX} ${Y1 + 18} V${Y1 + 36} M${PX0} ${Y1 + 27} H${PX0 + DMAX}" stroke="#7FD0FF" stroke-width="2.5" fill="none"/>
            <text x="${PX0 + DMAX + 16}" y="${Y1 + 35}" font-family="JetBrains Mono" font-weight="600" font-size="22" fill="#7FD0FF">1 s → ${Kit.tr(G.V, 1)} m</text>
          </g>
          <!-- piston: outer = travel (ambient), inner = entrance (timeline) -->
          <g class="pst"><g class="pstIn">
            <path class="arm" d="M170 460 V${ROPEY}" stroke="#8DA0B8" stroke-width="8" stroke-linecap="round" fill="none"/>
            <rect x="170" y="453" width="182" height="14" rx="4" fill="url(#pwSteel)"/>
            <rect x="156" y="436" width="28" height="48" rx="5" fill="#5A6B80" stroke="#9FB2C8" stroke-width="2"/>
            <polygon points="350,${Y0} ${350 + DX},${Y0 + DY} ${PX0 + DX},${Y0 + DY} ${PX0},${Y0}" fill="#9FB2C8"/>
            <rect x="350" y="${Y0}" width="50" height="${Y1 - Y0}" fill="url(#pwSteel)" stroke="#B8C8DA" stroke-width="2"/>
            <polygon class="face" points="${PX0},${Y0} ${PX0 + DX},${Y0 + DY} ${PX0 + DX},${Y1 + DY} ${PX0},${Y1}" fill="rgba(143,107,242,.38)" stroke="#C3AEFF" stroke-width="3" stroke-linejoin="round"/>
            <g class="parr" stroke="#C3AEFF" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
              ${[0, 1, 2, 3, 4].map((i) => { const y = Y0 + 26 + i * 58 - 18; return `<path d="M${PX0 + 40} ${y} H${PX0 + 78} M${PX0 + 68} ${y - 8} L${PX0 + 79} ${y} L${PX0 + 68} ${y + 8}"/>`; }).join('')}
            </g>
            <g class="alab">
              <text x="${PX0 + 92}" y="${Y0 + 50}" font-family="Fraunces" font-style="italic" font-weight="700" font-size="40" fill="#C3AEFF" stroke="#0C1420" stroke-width="5" paint-order="stroke">A</text>
              <text x="${PX0 + 122}" y="${Y0 + 50}" font-family="Inter Tight" font-weight="600" font-size="24" fill="#C3AEFF" stroke="#0C1420" stroke-width="5" paint-order="stroke">= S<tspan font-size="16" dy="6">T</tspan><tspan dy="-6"> · L</tspan></text>
              <text x="${PX0 + DX / 2}" y="${Y1 + 30}" text-anchor="middle" font-family="Inter Tight" font-weight="600" font-size="22" fill="#C3AEFF">S<tspan font-size="15" dy="5">T</tspan><tspan dy="-5"> = ${Kit.tr(G.ST * 100)} cm</tspan></text>
            </g>
            <g class="farr">
              <path d="M196 408 H322" stroke="#C3AEFF" stroke-width="12" stroke-linecap="round" fill="none"/>
              <path d="M314 390 L346 408 L314 426 Z" fill="#C3AEFF"/>
              <text x="240" y="384" font-family="Fraunces" font-style="italic" font-weight="700" font-size="44" fill="#C3AEFF">F</text>
            </g>
            <g class="varr">
              <path d="M${PX0 + 96} 500 H${PX0 + 196}" stroke="#7FD0FF" stroke-width="8" stroke-linecap="round" fill="none"/>
              <path d="M${PX0 + 190} 487 L${PX0 + 214} 500 L${PX0 + 190} 513 Z" fill="#7FD0FF"/>
              <text x="${PX0 + 104}" y="480" font-family="Inter Tight" font-weight="700" font-size="26" fill="#7FD0FF" stroke="#0C1420" stroke-width="5" paint-order="stroke">V = ${Kit.tr(G.V, 1)} m/s</text>
            </g>
          </g></g>
          <!-- pulley + ropes + weight -->
          <g class="mount">
            <path d="M${PUX - 70} 226 H${PUX + 70}" stroke="#5A6B80" stroke-width="8" stroke-linecap="round"/>
            <path d="M${PUX - 20} 228 L${PUX} ${PUY} L${PUX + 20} 228" stroke="#5A6B80" stroke-width="6" fill="none" stroke-linejoin="round"/>
          </g>
          <line class="ropeH" x1="170" y1="${ROPEY}" x2="170" y2="${ROPEY}" stroke="#E8DCC0" stroke-width="4" stroke-linecap="round"/>
          <line class="ropeV" x1="${WX}" y1="${PUY}" x2="${WX}" y2="${PUY}" stroke="#E8DCC0" stroke-width="4" stroke-linecap="round"/>
          <g class="pul">
            <circle cx="${PUX}" cy="${PUY}" r="${PUR}" fill="#2B3646" stroke="#9FB2C8" stroke-width="4"/>
            <g class="spk" stroke="#9FB2C8" stroke-width="4" stroke-linecap="round">${[0, 60, 120].map((a) => `<path d="M${PUX - 26 * cs(a)} ${PUY - 26 * sn(a)} L${PUX + 26 * cs(a)} ${PUY + 26 * sn(a)}"/>`).join('')}</g>
            <circle cx="${PUX}" cy="${PUY}" r="7" fill="#C8D6E6"/>
          </g>
          <g class="wt"><g class="wtIn">
            <circle cx="${WX}" cy="${WTOP - 8}" r="9" fill="none" stroke="#9FB2C8" stroke-width="4"/>
            <path d="M${WX - 80} ${WTOP + 16} Q${WX - 80} ${WTOP} ${WX - 60} ${WTOP} H${WX + 60} Q${WX + 80} ${WTOP} ${WX + 80} ${WTOP + 16} L${WX + 100} ${WTOP + 158} Q${WX + 102} ${WTOP + 172} ${WX + 86} ${WTOP + 172} H${WX - 86} Q${WX - 102} ${WTOP + 172} ${WX - 100} ${WTOP + 158} Z" fill="url(#pwWt)" stroke="#8DA0B8" stroke-width="3"/>
            <text x="${WX}" y="${WTOP + 100}" text-anchor="middle" font-family="Fraunces" font-weight="700" font-size="52" fill="#FFF8EE">≈ ${Kit.tr(KG)} kg</text>
            <text x="${WX}" y="${WTOP + 140}" text-anchor="middle" font-family="JetBrains Mono" font-weight="600" font-size="20" fill="rgba(233,238,245,.6)">m = F / g</text>
          </g></g>
          <g class="gold">${Array.from({ length: 10 }, () => '<circle r="5" fill="#FFD98A" opacity="0"/>').join('')}</g>
        </svg>`, app);
      const $ = (s) => fr.querySelector(s);
      const rods = [...fr.querySelectorAll('.rod')], edges = $('.edges'), exitL = $('.exit'), ldim = $('.ldim'), prism = $('.prism'), prl = $('.prl'), ddim = $('.ddim');
      const pst = $('.pst'), pstIn = $('.pstIn'), arm = $('.arm'), face = $('.face'), parr = [...fr.querySelectorAll('.parr path')], alab = $('.alab'), farr = $('.farr'), varr = $('.varr');
      const mount = $('.mount'), ropeH = $('.ropeH'), ropeV = $('.ropeV'), pul = $('.pul'), spk = $('.spk'), wt = $('.wt'), wtIn = $('.wtIn');
      const goldDots = [...fr.querySelectorAll('.gold circle')];

      // ---------------------------------------------------------------- text (eq zone)
      const kick = k.el('div', 'kicker kick', root, 'Adım 6 · Pompa gücü');
      const H = [
        Kit.headline(k, root, 'Basınç, piston yüzünde {press}kuvvete{/} dönüşür', { x: 120, y: 92, width: 1700, cls: 'hl' }),
        Kit.headline(k, root, 'Güç = kuvvet × hız', { x: 120, y: 92, width: 1700, cls: 'hl' }),
        Kit.headline(k, root, `Piston her saniye {water}${Kit.tr(R.Vdot, 3)} m³{/} su iter`, { x: 120, y: 92, width: 1700, cls: 'hl' }),
        Kit.headline(k, root, 'Pompanın suya verdiği {power}güç{/}', { x: 120, y: 92, width: 1700, cls: 'hl' }),
      ];
      const CAP = [
        'Pompayı, kanaldaki suyu ΔP basıncıyla iten bir piston gibi düşün.',
        `Ağırlık ${Kit.tr(G.V, 1)} m/s ile inerken pistonu aynı hızla iter; saniyedeki iş = güç.`,
        'Pistonun bir saniyede süpürdüğü hacim, kanaldan geçen debidir.',
        'Denk. 7-49: akışkana verilen güç. Birimler de bunu söylüyor:',
      ].map((t) => k.el('div', 'cap light cp', root, t));

      const lA = k.el('div', 'ln', root, `<i>A</i> = S<sub>T</sub> · <i>L</i> = ${Kit.tr(G.ST, 2)} m · ${Kit.tr(G.L)} m = <b class="press">${Kit.tr(Dv.area, 2)} m²</b>`); lA.style.top = '694px';
      const lF = k.el('div', 'ln', root, `<i>F</i> = <span class="press">ΔP</span> · <i>A</i> = ${Kit.tr(R.dP)} Pa · ${Kit.tr(Dv.area, 2)} m²`); lF.style.top = '752px';
      const bigF = k.el('div', 'big', root, `<span class="press">≈ <span class="v">0</span></span><small class="press">N</small>`); bigF.style.top = '812px';
      const bigFv = bigF.querySelector('.v');

      const eqw = k.el('div', 'eqw', root, `<span class="s1"><span class="g"><span class="od">W</span></span> = <i class="p">F</i> · <i class="w">V</i></span> <span class="s2">= <span class="p">ΔP</span> · <span class="av"><i class="p">A</i> · <i class="w">V</i></span></span> <span class="s3">= <span class="p">ΔP</span> · <span class="w"><span class="od">V</span></span></span>`);
      const S1 = eqw.querySelector('.s1'), S2 = eqw.querySelector('.s2'), S3 = eqw.querySelector('.s3'), AV = eqw.querySelector('.av');
      const avL = 120 + AV.offsetLeft, avR = avL + AV.offsetWidth, avM = (avL + avR) / 2, avY = 806;
      const avBr = k.svg(`<svg viewBox="0 0 1920 1080"><path d="M${avL} ${avY} Q${avL} ${avY + 16} ${avL + 16} ${avY + 16} H${avM - 14} Q${avM} ${avY + 16} ${avM} ${avY + 28} Q${avM} ${avY + 16} ${avM + 14} ${avY + 16} H${avR - 16} Q${avR} ${avY + 16} ${avR} ${avY}" fill="none" stroke="#7FD0FF" stroke-width="3.5" stroke-linecap="round"/></svg>`, root).querySelector('path');
      const brl = k.el('div', 'brl', root, 'saniyede geçen hacim = debi'); brl.style.left = avM + 'px'; gsap.set(brl, { xPercent: -50 });

      const lV = k.el('div', 'ln', root, `<span class="water"><span class="od">V</span></span> = <i>V</i> · S<sub>T</sub> · <i>L</i> = ${Kit.tr(G.V, 1)} · ${Kit.tr(G.ST, 2)} · ${Kit.tr(G.L)}`); lV.style.top = '694px';
      const bigV = k.el('div', 'big', root, `<span class="water v">0</span><small class="water">m<sup>3</sup>/s</small>`); bigV.style.top = '756px';
      const bigVv = bigV.querySelector('.v');
      const lm = k.el('div', 'ln', root, `<span class="od">m</span> = ρ<span class="od">V</span> = <b class="water">${Kit.tr(R.mdot, 1)} kg/s</b>`); lm.style.top = '926px'; lm.style.fontSize = '32px';

      const glow = k.el('div', 'glow', root);
      const lW = k.el('div', 'ln', root, `<span class="power"><span class="od">W</span></span> = <span class="press">ΔP</span> · <span class="water"><span class="od">V</span></span> = ${Kit.tr(R.dP)} Pa · ${Kit.tr(R.Vdot, 3)} m³/s`); lW.style.top = '694px';
      const bigW = k.el('div', 'big', root, `<span class="power v">0</span><small class="power">W</small>`); bigW.style.top = '752px'; bigW.style.fontSize = '170px';
      const bigWv = bigW.querySelector('.v');
      const kw = k.el('div', 'kw', root, `≈ ${Kit.tr(R.W / 1000, 2)} kW`);
      const chain = k.el('div', 'chain', root, ['Pa · m<sup>3</sup>/s', 'N/m<sup>2</sup> · m<sup>3</sup>/s', 'N·m/s', '<b class="power">W</b>'].map((t, i) => (i ? '<span class="eqs">=</span>' : '') + `<span class="u">${t}</span>`).join(''));
      const chainParts = [...chain.children];
      const timer = k.el('div', 'timer', root, 't = 0,00 s');

      // ---------------------------------------------------------------- proxies
      const P = { d: 0, flow: 0, rope: 0, wy: -560, gold: 0, tm: 0 };
      const C = { f: 0, v: 0, w: 0 };

      // ---------------------------------------------------------------- particles (pure function of A and P.d)
      const prng = k.rng(91);
      const parts = Array.from({ length: 190 }, () => ({ h: prng(), z: prng(), ph: prng(), sp: 0.85 + prng() * 0.3 }));
      const XA = PX0 + 10, XB = X1 + DX + 70, LEN = XB - XA;
      const TW = Math.PI * 2 / 62;
      function drawParts(A) {
        px.setTransform(1, 0, 0, 1, -250, -260);
        px.clearRect(250, 260, 1250, 400);
        if (P.flow <= 0.001) return;
        const faceX = PX0 + P.d;
        px.fillStyle = `rgba(46,143,216,${0.13 * P.flow})`;
        px.beginPath(); px.moveTo(faceX, Y0); px.lineTo(faceX + DX, Y0 + DY); px.lineTo(X1 + DX, Y0 + DY); px.lineTo(X1 + DX, Y1 + DY); px.lineTo(X1, Y1); px.lineTo(faceX, Y1); px.closePath(); px.fill();
        px.lineCap = 'round'; px.lineWidth = 2.4;
        const D = A * 62 + P.d * 1.6;
        for (const q of parts) {
          const xr = XA + ((q.ph * LEN + D * q.sp) % LEN);
          if (xr < faceX + 8) continue;
          const x = xr + q.z * DX;
          const yb = Y0 + 8 + q.h * (Y1 - Y0 - 16) + q.z * DY;
          const inBank = xr > 590 && xr < X1;
          const ph = (xr - 616) * TW + q.h * 5;
          const y = yb + (inBank ? 5 * Math.sin(ph) : 0), yt = yb + (inBank ? 5 * Math.sin(ph - 16 * TW) : 0);
          let a = Math.min(1, (xr - faceX - 8) / 40, (XB - xr) / 90);
          if (xr > X1) a *= 0.6;
          if (a <= 0) continue;
          px.globalAlpha = a * P.flow * (0.45 + 0.55 * q.z);
          px.strokeStyle = q.z > 0.5 ? '#7FD0FF' : '#46A0E1';
          px.beginPath(); px.moveTo(x - 16, yt); px.lineTo(x, y); px.stroke();
        }
        px.globalAlpha = 1;
      }

      // ---------------------------------------------------------------- apparatus from proxies
      const cache = {};
      const setA = (el, key, name, val) => { const kk = key + name; if (cache[kk] !== val) { cache[kk] = val; el.setAttribute(name, val); } };
      const setT = (key, el, txt) => { if (cache[key] !== txt) { cache[key] = txt; el.textContent = txt; } };
      function apparatus(A) {
        const d = P.d;
        setA(pst, 'p', 'transform', `translate(${d.toFixed(2)},0)`);
        const ax = 170 + d;
        setA(ropeH, 'rh', 'x1', ax.toFixed(2));
        setA(ropeH, 'rh', 'x2', (ax + (PUX - ax) * P.rope).toFixed(2));
        setA(ropeH, 'rh', 'opacity', P.rope > 0.002 ? 1 : 0);
        const wy = WTOP + d + P.wy;
        setA(wt, 'w', 'transform', `translate(0,${(d + P.wy).toFixed(2)})`);
        const y2 = wy - 17;
        setA(ropeV, 'rv', 'y2', Math.max(PUY, y2).toFixed(2));
        setA(ropeV, 'rv', 'opacity', y2 > PUY + 2 ? 1 : 0);
        setA(spk, 's', 'transform', `rotate(${(d / PUR * 180 / Math.PI).toFixed(2)} ${PUX} ${PUY})`);
        // gold energy dots: weight -> pulley -> along the rope -> arm -> rod -> piston
        const segs = [[WX, wy - 17, WX, PUY], [PUX, ROPEY, ax, ROPEY], [ax, ROPEY, ax, 460], [ax, 460, PX0 + d - 50, 460]];
        const lens = segs.map((s) => Math.hypot(s[2] - s[0], s[3] - s[1])), tot = lens.reduce((a, b) => a + b, 0);
        goldDots.forEach((c, i) => {
          if (P.gold <= 0.001) { setA(c, 'g' + i, 'opacity', 0); return; }
          const u = ((i / goldDots.length) + A * 0.28) % 1;
          let s = u * tot, j = 0;
          while (j < segs.length - 1 && s > lens[j]) { s -= lens[j]; j++; }
          const g = segs[j], f = lens[j] ? s / lens[j] : 0;
          setA(c, 'g' + i, 'cx', (g[0] + (g[2] - g[0]) * f).toFixed(1));
          setA(c, 'g' + i, 'cy', (g[1] + (g[3] - g[1]) * f).toFixed(1));
          setA(c, 'g' + i, 'opacity', (P.gold * Math.min(1, u / 0.08, (1 - u) / 0.08)).toFixed(3));
        });
        setT('f', bigFv, Kit.tr(C.f));
        setT('v', bigVv, Kit.tr(C.v, 3));
        setT('w', bigWv, Kit.tr(C.w));
        setT('t', timer, `t = ${Kit.tr(P.tm, 2)} s`);
      }

      // ================================================================= TIMELINE
      tl.set([lA, lF, bigF, S1, S2, S3, brl, lV, bigV, lm, lW, bigW, kw, glow, timer, varr, prism, ddim, alab, ldim, mount, pul, wtIn, arm, farr], { opacity: 0 }, 0);
      tl.set(CAP, { opacity: 0 }, 0);
      [1, 2, 3].forEach((i) => tl.set(H[i].words, { yPercent: 115 }, 0));

      // ---- b0: piston-edge wipe; channel, piston, A, F = ΔP·A, weight drops (surprise)
      tl.fromTo(cov, { x: -1985 }, { x: 0, duration: 0.95, ease: 'power3.inOut' }, 0.05);
      tl.call(k.sfx('whoosh', { gain: 0.7, rate: 0.9 }), null, 0.1);
      tl.call(k.sfx('thud', { gain: 0.5 }), null, 0.95);
      tl.to(cov.firstChild, { opacity: 0, duration: 0.2 }, 1.0);
      tl.call(k.source('Çengel & Ghajar, Denk. 7-49'), null, 1.1);
      tl.fromTo(kick, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' }, 1.0);
      Kit.rise(tl, H[0].words, 1.1);
      tl.fromTo(CAP[0], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 1.7);

      tl.fromTo(back.parentNode, { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.0);
      tl.fromTo(edges, { opacity: 0 }, { opacity: 1, duration: 0.01 }, 1.0);
      Kit.draw(tl, edges, 1.0, 1.0, 'power2.inOut');
      tl.fromTo(exitL, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.6);
      tl.fromTo(rods, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.6, ease: 'back.out(1.6)', stagger: 0.04 }, 1.3);
      tl.fromTo(P, { flow: 0 }, { flow: 1, duration: 0.9 }, 1.6);
      tl.fromTo(pstIn, { x: -300, opacity: 0 }, { x: 0, opacity: 1, duration: 0.85, ease: 'expo.out' }, 1.7);
      tl.call(k.sfx('slam', { gain: 0.45 }), null, 2.1);
      tl.fromTo(face, { fillOpacity: 0.4 }, { fillOpacity: 1, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out' }, 2.6);
      tl.fromTo(parr, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.4, ease: 'back.out(2)', stagger: 0.06 }, 2.7);
      tl.to([alab, ldim], { opacity: 1, duration: 0.5, stagger: 0.15 }, 2.8);
      tl.fromTo(lA, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 3.0);
      tl.fromTo(lF, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 3.7);
      tl.fromTo(farr, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.6, ease: 'back.out(1.6)' }, 4.1);
      tl.fromTo(bigF, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, 4.2);
      tl.fromTo(C, { f: 0 }, { f: F, duration: 1.0, ease: 'power3.out' }, 4.2);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, 4.2);
      // surprise: the same force = a hanging ~320 kg weight
      tl.to([mount, pul], { opacity: 1, duration: 0.4 }, 5.1);
      tl.to(arm, { opacity: 1, duration: 0.01 }, 5.2);
      Kit.draw(tl, arm, 5.2, 0.35, 'power2.out');
      tl.fromTo(P, { rope: 0 }, { rope: 1, duration: 0.6, ease: 'power2.inOut' }, 5.45);
      tl.to(wtIn, { opacity: 1, duration: 0.15 }, 6.0);
      tl.fromTo(P, { wy: -560 }, { wy: 0, duration: 1.2, ease: 'elastic.out(0.7, 0.42)' }, 6.0);
      tl.call(k.sfx('drop', { gain: 0.6 }), null, 6.0);
      tl.call(k.sfx('thud', { gain: 0.8, rate: 0.8 }), null, 6.35);
      Kit.shake(tl, app, 6.35, 7, 0.4, 7);
      tl.addLabel('b0', 7.6);

      // ---- b1: power = F·V; piston travels 0,8 m in 1 s
      const B1 = 7.6;
      Kit.sink(tl, H[0].words, B1); Kit.rise(tl, H[1].words, B1 + 0.35);
      tl.to(CAP[0], { opacity: 0, duration: 0.3 }, B1);
      tl.fromTo(CAP[1], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B1 + 0.7);
      tl.to([lA, lF, bigF], { opacity: 0, y: -14, duration: 0.4, stagger: 0.05, ease: 'power2.in' }, B1);
      tl.to(alab, { opacity: 0, duration: 0.3 }, B1);
      tl.fromTo(varr, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, ease: 'back.out(2)' }, B1 + 0.4);
      tl.fromTo(S1, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, B1 + 0.6);
      tl.to(timer, { opacity: 1, duration: 0.3 }, B1 + 0.9);
      tl.to(P, { d: DMAX, tm: 1, duration: 2.4, ease: 'none' }, B1 + 1.0);
      tl.call(k.sfx('hum', { gain: 0.4 }), null, B1 + 1.0);
      tl.to(ddim, { opacity: 1, duration: 0.4 }, B1 + 3.4);
      tl.call(k.sfx('tick', { gain: 0.5 }), null, B1 + 3.4);
      tl.fromTo(S2, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, B1 + 3.7);
      tl.fromTo(avBr, { opacity: 0 }, { opacity: 1, duration: 0.01 }, B1 + 4.3);
      Kit.draw(tl, avBr, B1 + 4.3, 0.5, 'power2.out');
      tl.fromTo(brl, { opacity: 0 }, { opacity: 1, duration: 0.4 }, B1 + 4.6);
      tl.fromTo(S3, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, B1 + 5.0);
      tl.call(k.sfx('pop', { gain: 0.5 }), null, B1 + 5.0);
      tl.addLabel('b1', B1 + 6.0);

      // ---- b2: swept volume = V̇
      const B2 = tl.labels.b1;
      Kit.sink(tl, H[1].words, B2); Kit.rise(tl, H[2].words, B2 + 0.35);
      tl.to(CAP[1], { opacity: 0, duration: 0.3 }, B2);
      tl.fromTo(CAP[2], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B2 + 0.7);
      tl.to([eqw, avBr.parentNode, brl, timer], { opacity: 0, duration: 0.4 }, B2);
      tl.to(prism, { opacity: 1, duration: 0.5 }, B2 + 0.4);
      Kit.draw(tl, prl, B2 + 0.4, 0.8, 'power2.out');
      tl.call(k.sfx('pop', { gain: 0.6, rate: 0.9 }), null, B2 + 0.5);
      tl.fromTo(lV, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, B2 + 0.8);
      tl.fromTo(bigV, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }, B2 + 1.3);
      tl.fromTo(C, { v: 0 }, { v: R.Vdot, duration: 1.0, ease: 'power3.out' }, B2 + 1.3);
      tl.fromTo(lm, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, B2 + 2.3);
      tl.addLabel('b2', B2 + 3.3);

      // ---- b3: Ẇ = ΔP·V̇ ≈ 2 512 W
      const B3 = tl.labels.b2;
      Kit.sink(tl, H[2].words, B3); Kit.rise(tl, H[3].words, B3 + 0.35);
      tl.to(CAP[2], { opacity: 0, duration: 0.3 }, B3);
      tl.fromTo(CAP[3], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, B3 + 0.7);
      tl.to([lV, bigV, lm], { opacity: 0, y: -14, duration: 0.4, stagger: 0.05, ease: 'power2.in' }, B3);
      tl.to(prism, { opacity: 0.4, duration: 0.6 }, B3 + 0.2);
      tl.fromTo(lW, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, B3 + 0.5);
      tl.fromTo(P, { gold: 0 }, { gold: 1, duration: 0.8 }, B3 + 0.8);
      tl.fromTo(bigW, { opacity: 0, y: 24, scale: 0.92, transformOrigin: '0% 60%' }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'expo.out' }, B3 + 1.0);
      tl.fromTo(C, { w: 0 }, { w: R.W, duration: 1.4, ease: 'power3.out' }, B3 + 1.0);
      tl.call(k.sfx('rise', { gain: 0.45 }), null, B3 + 1.0);
      tl.fromTo(glow, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, B3 + 2.1);
      tl.call(k.sfx('shimmer', { gain: 0.6 }), null, B3 + 2.2);
      tl.fromTo(kw, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: 'back.out(2)' }, B3 + 2.4);
      tl.call(k.sfx('stamp', { gain: 0.6 }), null, B3 + 2.45);
      tl.fromTo(chainParts, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out', stagger: 0.18 }, B3 + 2.9);
      tl.addLabel('b3', B3 + 4.6);

      return {
        tl,
        ambient(A) {
          drawParts(A);
          apparatus(A);
        },
      };
    },
  });
})();
