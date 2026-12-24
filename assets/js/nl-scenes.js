/* The four banner scenes. nlScene(host, 'strategy' | 'systems' | 'adoption' | 'teaching')
   Each one plays once, the first time it scrolls into view. */
function nlScene(host, name) {
  const NS = 'http://www.w3.org/2000/svg', W = 320, HT = 290, AX = 160, AY = 78, C = .866, uid = 'sc' + name;
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const cl = x => Math.max(0, Math.min(1, x)), ez = x => x * x * (3 - 2 * x), pop = x => { x = cl(x); return x === 0 ? 0 : 1 + 1.9 * (x - 1) ** 3 + .9 * (x - 1) ** 2; };
  const X = (u, v) => AX + (u - v) * C, Y = (u, v, h = 0) => AY + (u + v) / 2 - h, P = (u, v, h) => X(u, v).toFixed(1) + ',' + Y(u, v, h).toFixed(1);
  const S = el('svg', { viewBox: `0 0 ${W} ${HT}`, width: '100%', 'aria-hidden': 'true' }, host); S.style.display = 'block';
  const plane = (p, h = 0) => el('g', { transform: `matrix(${C} .5 ${-C} .5 ${AX} ${AY - h})` }, p);
  const floor = c => el('polygon', { points: [P(0, 0), P(600, 0), P(600, 600), P(0, 600)].join(' '), fill: c }, S);
  const box = (g, u, v, w, d, h, top, left, right, z0 = 0) => { const a = el('polygon', { fill: left }, g), b = el('polygon', { fill: right }, g), t = el('polygon', { fill: top }, g);
    return q => { const z = z0 + h * q; g.style.display = q > .01 ? '' : 'none';
      a.setAttribute('points', [P(u, v + d, z), P(u + w, v + d, z), P(u + w, v + d, z0), P(u, v + d, z0)].join(' '));
      b.setAttribute('points', [P(u + w, v, z), P(u + w, v + d, z), P(u + w, v + d, z0), P(u + w, v, z0)].join(' '));
      t.setAttribute('points', [P(u, v, z), P(u + w, v, z), P(u + w, v + d, z), P(u, v + d, z)].join(' ')); }; };
  const stand = (u, v, s) => { const k = el('g', {}, S); return [k, q => { k.style.display = q > .01 ? '' : 'none'; k.setAttribute('transform', `translate(${X(u, v)} ${Y(u, v)}) scale(${s} ${s * q})`); }]; };
  const chalk = (p, d, c = '#F3F7F2', w = 3) => { const e = el('path', { d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': 1 }, p);
    return q => { e.setAttribute('stroke-dashoffset', 1 - cl(q)); e.setAttribute('opacity', q > .01 ? 1 : 0); }; };

  const scenes = {
    strategy() {
      floor('#23784E'); const g = plane(S), n = 7, s = 72, pal = ['#2F8F60', '#1B6340', '#3FA473', '#23784E'];
      const j = (i, k, a) => i === 0 ? 0 : Math.sin(i * 12.9 + k * 78.2 + a) * 17;
      const pt = (i, k) => `${(i * s + j(i, k, 0)).toFixed(1)},${(k * s + j(k, i, 2)).toFixed(1)}`;
      for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) el('polygon', { points: [pt(i, k), pt(i + 1, k), pt(i + 1, k + 1), pt(i, k + 1)].join(' '), fill: pal[(i * 2 + k * 3 + (i * k) % 3) % 4], stroke: '#BFE3CE', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, g);
      const d = 'M205 195V128H108V42', m = el('mask', { id: uid, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 400, height: 400 }, S);
      const wipe = el('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': 16, pathLength: 1, 'stroke-dasharray': '1 1' }, m);
      el('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': 5, 'stroke-dasharray': '11 7', mask: `url(#${uid})` }, g);
      const pin = (u, v, at, z) => { const [k, up] = stand(u, v, z); el('ellipse', { rx: 4.5, ry: 2.2, fill: '#0F3F2A' }, k); el('path', { d: 'M0 0C-2-6-6.500-8-6.500-13.500a6.500 6.500 0 0 1 13 0C6.500-8 2-6 0 0Z', fill: '#F6C64F' }, k); el('circle', { cy: -13.5, r: 2.4, fill: '#14231C' }, k); return q => up(pop((q - at) * 4)); };
      const [k, up] = stand(108, 42, 2.5); el('ellipse', { rx: 5, ry: 2.4, fill: '#0F3F2A' }, k); el('path', { d: 'M0 0V-33', stroke: '#fff', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, k); el('path', { d: 'M.9-33L21-26.500L.9-20Z', fill: '#FF6F59' }, k);
      const pins = [pin(108, 128, .4, 2.3), pin(100, 225, .55, 1.7), pin(205, 195, 0, 2.6)];
      return q => { wipe.setAttribute('stroke-dashoffset', 1 - cl((q - .1) / .65)); pins.forEach(p => p(q)); up(pop((q - .72) * 3.6)); };
    },
    systems() {
      floor('#FFFFFF'); const g = plane(S); let d = ''; for (let i = 30; i < 420; i += 30) d += `M${i} 0V420M0 ${i}H420`; el('path', { d, stroke: '#DFE8E3', 'stroke-width': 1 }, g);
      const rows = []; for (let i = 0; i < 6; i++) { const r = el('g', {}, g), u = 58, v = 176 + i * 17; el('circle', { cx: u, cy: v, r: 5.5, fill: ['#2F62B0', '#1F6B45', '#F0A92E'][i % 3] }, r); el('rect', { x: u + 11, y: v - 5, width: i % 2 ? 34 : 44, height: 4, fill: '#5D7167' }, r); el('rect', { x: u + 11, y: v + 2, width: 24, height: 3, fill: '#B9C9C0' }, r); rows.push(r); }
      const feed = chalk(g, 'M118 200H150V150', '#2F62B0', 4), dots = [0, .5].map(o => [o, el('circle', { r: 6.5, fill: '#2F62B0' }, g)]);
      const bars = [[24, 82], [57, 58], [90, 38], [123, 22]].map(([v, h], i) => box(el('g', {}, S), 48, v, 30, 24, h, i ? '#6F9BE0' : '#FF8F79', i ? '#2F62B0' : '#E2604A', i ? '#234B8A' : '#C24A36'));
      const page = box(el('g', {}, S), 134, 82, 104, 66, 11, '#FFFFFF', '#1F6B45', '#174F34'), ink = plane(S, 11);
      el('rect', { x: 134, y: 82, width: 104, height: 66, fill: 'none', stroke: '#1F6B45', 'stroke-width': 1.5 }, ink);
      el('path', { d: 'M159 98Q161 113 176 115Q161 117 159 132Q157 117 142 115Q157 113 159 98Z', fill: '#FF6F59' }, ink);
      const lines = [[97, 44], [109, 34], [121, 42], [133, 26]].map(([y, w]) => [w, el('rect', { x: 185, y, height: 4.5, fill: '#5D7167' }, ink)]);
      return q => { rows.forEach((r, i) => r.setAttribute('opacity', cl(q * 8 - i * .5))); feed((q - .25) * 5); bars.forEach((b, i) => b(pop((q - .3 - (3 - i) * .09) * 3))); page(ez(cl((q - .4) * 5))); ink.setAttribute('opacity', cl((q - .55) * 8));
        lines.forEach(([w, e], i) => e.setAttribute('width', w * cl((q - .65 - i * .07) * 8)));
        dots.forEach(([o, e]) => { const t = (o + q * 2.5) % 1 * 82; e.setAttribute('cx', t < 32 ? 118 + t : 150); e.setAttribute('cy', t < 32 ? 200 : 200 - (t - 32)); e.setAttribute('opacity', q > .4 ? 1 : 0); }); };
    },
    adoption() {
      floor('#F6C64F'); const ps = [];
      const jit = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
      for (let i = 0; i < 11; i++) for (let k = 0; k < 11; k++) { const u = 26 + i * 41 + jit(i, k) * 20, v = 26 + k * 41 + jit(k + 9, i) * 20; if (jit(i + 3, k + 5) > .1 && Math.abs(X(u, v) - 160) < 178 && Y(u, v) < HT + 34) ps.push([u, v, 2 + jit(i, k + 20) * .45, Math.floor(jit(i + 40, k) * 5)]); }
      ps.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
      const m = ps.map(([u, v, z, tone]) => { const [k, up] = stand(u, v, z); el('ellipse', { cx: 1.5, cy: .5, rx: 4.8, ry: 2.3, fill: '#D19C2A' }, k);
        const b = el('path', { d: 'M-3.7 0V-6a3.7 3.7 0 0 1 7.4 0V0a3.7 1.8 0 0 1-7.4 0Z' }, k), h = el('circle', { cy: -12, r: 2.9 }, k); return { up, b, h, tone, at: Math.hypot(X(u, v) - 160, (Y(u, v) - 200) * 1.7) / 260 }; });
      return q => m.forEach(o => { const t = q - .3 - o.at * .62, on = t > 0; o.up(cl(q * 5) * (1 + .22 * Math.sin(Math.PI * cl(t * 7)))); o.b.setAttribute('fill', on ? ['#17573A', '#1F6B45', '#2A8257', '#17573A', '#2F62B0'][o.tone] : '#FFF6DD'); o.h.setAttribute('fill', on ? ['#0F3F2A', '#14502F', '#1B6340', '#0F3F2A', '#234B8A'][o.tone] : '#FFFFFF'); });
    },
    teaching() {
      floor('#A8703F'); el('polygon', { points: [P(13, 13), P(600, 13), P(600, 600), P(13, 600)].join(' '), fill: '#23382F' }, S); const g = plane(S);
      const ax = chalk(g, 'M184 66V124H242'), cu = chalk(g, 'M189 119C212 117 230 104 236 70', '#FFD66B', 4.5), un = chalk(g, 'M78 232H196', '#8FD0F0', 3.5);
      const f = "'Source Serif 4',Georgia,serif", t = el('text', { x: 78, y: 220, fill: '#F3F7F2', 'font-size': 29, 'font-family': f, 'font-style': 'italic', textLength: 108, lengthAdjust: 'spacingAndGlyphs' }, g); t.textContent = 'PV(1+r)';
      const n = el('text', { x: 189, y: 205, fill: '#FFD66B', 'font-size': 19, 'font-family': f, 'font-style': 'italic' }, g); n.textContent = 'n';
      const bk = [[62, 62, 86, 62, '#FF8F79', '#E2604A', '#F7F3EA'], [68, 58, 78, 60, '#6F9BE0', '#2F62B0', '#F7F3EA'], [64, 64, 80, 54, '#F6C64F', '#D19C2A', '#F7F3EA']].map(([u, v, w, d, a, b, c], i) => { const k = el('g', {}, S); return [k, box(k, u, v, w, d, 15, a, b, c, i * 15)]; });
      const cap = el('g', {}, S), base = box(el('g', {}, cap), 86, 74, 36, 36, 17, '#14231C', '#14231C', '#0B1611', 45), c = (u, v, h = 66) => P(u, v, h); base(1);
      el('polygon', { points: [c(66, 54, 62), c(142, 54, 62), c(142, 130, 62), c(66, 130, 62)].join(' '), fill: '#0B1611' }, cap);
      el('polygon', { points: [c(66, 54), c(142, 54), c(142, 130), c(66, 130)].join(' '), fill: '#3D584C', stroke: '#8BA598', 'stroke-width': 1 }, cap);
      el('path', { d: `M${c(104, 92)}L${c(76, 130)}v24`, fill: 'none', stroke: '#FFD66B', 'stroke-width': 3, 'stroke-linejoin': 'round' }, cap); el('circle', { cx: X(104, 92), cy: Y(104, 92, 66), r: 3.5, fill: '#FFD66B' }, cap); el('path', { d: `M${c(76, 130)}m-3.500 22h7l1.500 13h-10z`, fill: '#FFD66B' }, cap);
      return q => { bk.forEach(([k, b], i) => { const e = ez(cl((q - i * .11) * 5)); b(1); k.setAttribute('opacity', e); k.setAttribute('transform', `translate(0 ${-46 * (1 - e)})`); });
        const e = ez(cl((q - .36) * 4)); cap.setAttribute('opacity', e); cap.setAttribute('transform', `translate(0 ${-56 * (1 - e)})`);
        ax((q - .25) * 4); cu((q - .5) * 3); t.setAttribute('opacity', cl((q - .5) * 5)); n.setAttribute('opacity', cl((q - .7) * 6)); un((q - .75) * 4); };
    }
  };
  const live = scenes[name](); live(1);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  live(0);
  const seen = new IntersectionObserver(e => { if (!e.some(x => x.isIntersecting)) return; seen.disconnect(); let t0;
    const step = t => { t0 ??= t; const q = cl((t - t0) / 2300); live(q); if (q < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, { threshold: .35 });
  seen.observe(S);
}
