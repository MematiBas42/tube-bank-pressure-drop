/* Flow — deterministic particle flow around cylinders (shared by scenes).
 * Model: uniform stream U (+x) plus one doublet per cylinder (ideal potential flow), optional periodic images in y
 * (in-line tube bank channel). Paths are integrated ONCE at build time; a particle's position at time t is a lookup
 * along its path by travel time, so particles move faster where the flow is faster (continuity is visible) and
 * every frame is a pure function of t (seek / rewind safe).
 *
 *   const field = Flow.field({ U: 120, cyl: [{x, y, r}], period: 0 });        // px, px/s
 *   const paths = Flow.paths(field, seeds, { x1: 1920, dt: 1/120, maxT: 30, skip: cyl-inside test });
 *   Flow.draw(ctx, paths, t, { per: 3, tail: 0.18, color: (speedRatio) => 'rgba(...)', width: 2.2 });
 *   Flow.speedAt(field, x, y) -> |u| / U
 */
window.Flow = (() => {
  function field(o) {
    const U = o.U ?? 100, cyl = o.cyl || [], P = o.period || 0, nImg = P ? (o.images ?? 3) : 0;
    const list = [];
    cyl.forEach((c) => { for (let j = -nImg; j <= nImg; j++) list.push({ x: c.x, y: c.y + j * P, r: c.r }); });
    const v = (x, y) => {
      let u = U, w = 0;
      for (const c of list) {
        const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy;
        if (r2 < 1e-6) continue;
        const R2 = c.r * c.r, r4 = r2 * r2;
        u -= U * R2 * (dx * dx - dy * dy) / r4;
        w -= U * R2 * 2 * dx * dy / r4;
      }
      return [u, w];
    };
    v.U = U; v.cyl = list;
    v.inside = (x, y, pad = 0) => list.some((c) => (x - c.x) ** 2 + (y - c.y) ** 2 < (c.r + pad) ** 2);
    return v;
  }

  // integrate path lines (RK2). seeds: [[x, y], ...]. returns [{ pts: Float32Array [x,y,t,...], T, n }]
  function paths(f, seeds, o = {}) {
    const dt = o.dt ?? 1 / 90, maxT = o.maxT ?? 40, x1 = o.x1 ?? 1920, x0 = o.x0 ?? -200;
    return seeds.map(([sx, sy]) => {
      const out = [sx, sy, 0];
      let x = sx, y = sy, t = 0;
      while (t < maxT && x < x1 && x > x0) {
        const [u1, w1] = f(x, y);
        const [u2, w2] = f(x + u1 * dt * 0.5, y + w1 * dt * 0.5);
        x += u2 * dt; y += w2 * dt; t += dt;
        if (f.inside(x, y, -0.5)) break;
        out.push(x, y, t);
      }
      return { pts: Float32Array.from(out), T: t, n: out.length / 3 };
    });
  }

  function at(p, tau) {
    // binary search by time
    const a = p.pts; let lo = 0, hi = p.n - 1;
    if (tau <= 0) return [a[0], a[1]];
    if (tau >= p.T) return [a[(p.n - 1) * 3], a[(p.n - 1) * 3 + 1]];
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (a[m * 3 + 2] <= tau) lo = m; else hi = m; }
    const t0 = a[lo * 3 + 2], t1 = a[hi * 3 + 2], k = (tau - t0) / (t1 - t0 || 1);
    return [a[lo * 3] + (a[hi * 3] - a[lo * 3]) * k, a[lo * 3 + 1] + (a[hi * 3 + 1] - a[lo * 3 + 1]) * k];
  }

  // draw particles as streaks. per = particles per path; phase spread is deterministic.
  function draw(ctx, ps, t, o = {}) {
    const per = o.per ?? 3, tail = o.tail ?? 0.15, width = o.width ?? 2, U = o.U ?? 100;
    const color = o.color || (() => 'rgba(127,208,255,.9)');
    const alpha = o.alpha ?? 1, speed = o.speed ?? 1;
    ctx.lineCap = 'round'; ctx.lineWidth = width;
    ps.forEach((p, i) => {
      if (p.T <= 0) return;
      for (let j = 0; j < per; j++) {
        const ph = ((j / per) + ((i * 0.6180339) % 1)) * p.T;
        const tau = (ph + t * speed) % p.T;
        const [x, y] = at(p, tau), [xb, yb] = at(p, Math.max(0, tau - tail));
        const sp = Math.hypot(x - xb, y - yb) / Math.max(1e-3, Math.min(tail, tau)) / U;
        // fade in at start / out at end of the path
        const e = Math.min(1, tau / 0.35, (p.T - tau) / 0.35);
        if (e <= 0) continue;
        ctx.globalAlpha = alpha * e;
        ctx.strokeStyle = color(sp, x, y);
        ctx.beginPath(); ctx.moveTo(xb, yb); ctx.lineTo(x, y); ctx.stroke();
      }
    });
    ctx.globalAlpha = 1;
  }

  const speedAt = (f, x, y) => { const [u, w] = f(x, y); return Math.hypot(u, w) / f.U; };
  // blue (slow) -> cyan -> white (fast) ramp, speed ratio s (1 = free stream)
  const ramp = (s, a = 1) => {
    const k = Math.max(0, Math.min(1, (s - 0.4) / 1.4));
    const r = Math.round(46 + (235 - 46) * k * k), g = Math.round(143 + (250 - 143) * k), b = Math.round(216 + (255 - 216) * k);
    return `rgba(${r},${g},${b},${a})`;
  };
  return { field, paths, at, draw, speedAt, ramp };
})();
