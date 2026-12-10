/* Shared motion helpers for scenes. All helpers ADD tweens to a given timeline (seekable, deterministic). */
window.Kit = {
  /* Headline with masked word reveal. Returns { el, words }.
     opts: { x, y, cls, size, width, align } — stage pixels. */
  headline(k, parent, text, o = {}) {
    const el = k.el('div', 'headline ' + (o.cls || ''), parent);
    Object.assign(el.style, { left: (o.x ?? 120) + 'px', top: (o.y ?? 110) + 'px', width: (o.width ?? 1500) + 'px',
      textAlign: o.align || 'left' });
    if (o.size) el.style.fontSize = o.size + 'px';
    // allow *italic* emphasis and {cu}copper{/} colour spans
    const html = text.replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\{(\w+)\}(.+?)\{\/\}/g, '<span class="$1">$2</span>');
    el.innerHTML = html; // authored text only
    const words = [];
    const wrap = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return; }
            const m = document.createElement('span'); m.className = 'wm';
            m.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding:0 .16em .12em .06em;margin:0 -.16em -.12em -.06em';
            const i = document.createElement('span'); i.className = 'wi'; i.style.display = 'inline-block'; i.textContent = w;
            m.appendChild(i); frag.appendChild(m); words.push(i);
          });
          n.replaceWith(frag);
        } else wrap(n);
      });
    };
    wrap(el);
    return { el, words };
  },
  /* masked rise of words */
  rise(tl, words, at = 0, o = {}) {
    tl.fromTo(words, { yPercent: 115, rotate: o.rot ?? 4 }, { yPercent: 0, rotate: 0, duration: o.dur ?? 0.9,
      ease: o.ease || 'expo.out', stagger: o.stagger ?? 0.045 }, at);
    return tl;
  },
  /* masked fall-away of words */
  sink(tl, words, at = 0, o = {}) {
    tl.to(words, { yPercent: -115, duration: o.dur ?? 0.5, ease: 'power3.in', stagger: o.stagger ?? 0.02 }, at);
    return tl;
  },
  /* number counter on an element's textContent */
  count(tl, el, from, to, at, dur = 1.2, fmt = (v) => Math.round(v), ease = 'power3.out') {
    const o = { v: from };
    el.textContent = fmt(from);
    tl.to(o, { v: to, duration: dur, ease, onUpdate: () => { el.textContent = fmt(o.v); } }, at);
    return tl;
  },
  /* camera shake on a target (decaying), deterministic */
  shake(tl, target, at, amp = 18, dur = 0.5, n = 9) {
    // shaken containers get their own compositor layer: moving them re-composites instead of re-rasterising children
    (Array.isArray(target) ? target : [target]).forEach((el) => { if (el && el.style && !el.style.willChange) el.style.willChange = 'transform'; });
    const step = dur / n;
    for (let i = 0; i < n; i++) {
      const a = amp * (1 - i / n), s = i % 2 ? -1 : 1;
      tl.to(target, { x: s * a * (0.6 + 0.4 * ((i * 7) % 3) / 2), y: -s * a * 0.5, duration: step, ease: 'sine.inOut' }, at + i * step);
    }
    tl.to(target, { x: 0, y: 0, duration: step, ease: 'sine.out' }, at + dur);
    return tl;
  },
  /* draw an SVG path by stroke-dashoffset */
  draw(tl, paths, at, dur = 1, ease = 'power2.inOut', stagger = 0) {
    const list = Array.isArray(paths) ? paths : [paths];
    list.forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    tl.to(list, { strokeDashoffset: 0, duration: dur, ease, stagger }, at);
    return tl;
  },
  /* Turkish number format: decimal comma, thin-space thousands. Kit.tr(26162.96) -> "26 163", Kit.tr(0.14, 2) -> "0,14" */
  tr(v, dec = 0) {
    const s = Math.abs(v).toFixed(dec).split('.');
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
    return (v < 0 ? '−' : '') + s.join(',');
  },
  /* chalk/handwriting reveal: wraps every character of authored HTML (keeps <sub>/<sup>/<span>) into spans.
     returns the char spans in reading order; animate with tl.fromTo(chars, {opacity:0}, {opacity:1, stagger}) */
  chars(el) {
    const out = [];
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const ch of n.textContent.match(/\P{M}\p{M}*/gu) || []) {   // graphemes: keep V̇ / ṁ combining dots
            if (/\s/.test(ch)) { frag.appendChild(document.createTextNode(ch)); continue; }
            const s = document.createElement('span'); s.className = 'ch'; s.style.display = 'inline-block'; s.textContent = ch;
            frag.appendChild(s); out.push(s);
          }
          n.replaceWith(frag);
        } else walk(n);
      });
    };
    walk(el);
    return out;
  },
  lerp: (a, b, t) => a + (b - a) * t,
  clamp: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  smooth(e0, e1, x) { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); },
};
