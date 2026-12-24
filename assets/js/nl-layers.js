/* Adapted from the NL layers handoff. */
/* NL layers: a monogram that opens into four layers as the page scrolls.
   nlLayers(host, { layers, track })  scroll-driven; track is the tall wrapper around the sticky hero
   nlLayers(host, { only: 0..3 })     one open layer on its own (0 = bottom, 3 = top)            */
function nlLayers(host, opts) {
  const { layers = [], track = null, only = null, progress = null, shape = 'nl', hold = 0 } = opts;
  const NS = 'http://www.w3.org/2000/svg', KX = .84, KY = .485, OX = 76, OY = 295, H = 13, PITCH = 82;
  const uid = 'nl' + Math.random().toString(36).slice(2, 7);
  const el = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const cl = x => Math.max(0, Math.min(1, x)), ez = x => x * x * (3 - 2 * x);
  const N = [[0,0],[27,0],[57,44],[57,0],[84,0],[84,84],[57,84],[27,40],[27,84],[0,84]];
  const L = [[96,0],[123,0],[123,57],[154,57],[154,84],[96,84]];
  /* shape 'tile' draws a layer's scene on a plain block instead of the letters */
  const SH = shape === 'tile' ? [[[0,0],[154,0],[154,84],[0,84]]] : [N, L];
  const X = (u, v) => OX + (u - v) * KX, Y = (u, v, h) => OY + (u + v) * KY - h;
  const P = (u, v, h) => X(u, v).toFixed(1) + ',' + Y(u, v, h).toFixed(1);
  const svg = el('svg', { viewBox: only === null ? '0 0 360 420' : '0 246 212 168', width: '100%', role: 'group', 'aria-label': 'The letters NL, built from four layers: strategy, systems and AI, adoption, and teaching' }, host);
  svg.style.cssText = 'display:block;height:100%';
  const clip = el('clipPath', { id: uid }, el('defs', {}, svg));
  SH.forEach(q => el('polygon', { points: q.join(' ') }, clip));

  const edges = [];
  SH.forEach(q => q.forEach((a, i) => { const b = q[(i + 1) % q.length], du = b[0] - a[0], dv = b[1] - a[1];
    if (dv - du > 0) edges.push({ a, b, right: dv > -du, z: a[0] + a[1] + b[0] + b[1] }); }));
  edges.sort((x, y) => x.z - y.z);
  const slab = (p, top, left, right) => { const g = el('g', {}, p);
    edges.forEach(e => { const c = e.right ? right : left;
      el('polygon', { points: [P(...e.a, H), P(...e.b, H), P(...e.b, 0), P(...e.a, 0)].join(' '), fill: c, stroke: c, 'stroke-width': .5 }, g); });
    SH.forEach(q => el('polygon', { points: q.map(v => P(v[0], v[1], H)).join(' '), fill: top }, g)); return g; };
  const face = g => el('g', { 'clip-path': `url(#${uid})` }, el('g', { transform: `matrix(${KX} ${KY} ${-KX} ${KY} ${OX} ${OY - H})` }, g));
  const inside = (u, v) => SH.some(q => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++)
    if ((q[i][1] > v) !== (q[j][1] > v) && u < (q[j][0] - q[i][0]) * (v - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) c = !c; return c; });
  const fits = (u, v, m) => inside(u - m, v - m) && inside(u + m, v - m) && inside(u - m, v + m) && inside(u + m, v + m);
  /* a block standing on the surface; returns a function that sets how far it has risen */
  const box = (g, u, v, w, d, h, top, left, right) => { const a = el('polygon', { fill: left }, g), b = el('polygon', { fill: right }, g), t = el('polygon', { fill: top }, g);
    return q => { const z = H + h * q;
      a.setAttribute('points', [P(u, v + d, z), P(u + w, v + d, z), P(u + w, v + d, H), P(u, v + d, H)].join(' '));
      b.setAttribute('points', [P(u + w, v, z), P(u + w, v + d, z), P(u + w, v + d, H), P(u + w, v, H)].join(' '));
      t.setAttribute('points', [P(u, v, z), P(u + w, v, z), P(u + w, v + d, z), P(u, v + d, z)].join(' ')); }; };
  const stand = (g, u, v) => { const k = el('g', {}, g); return [k, q => k.setAttribute('transform', `translate(${X(u, v)} ${Y(u, v, H)}) scale(1 ${Math.max(.001, q)})`) || (k.style.display = q > .01 ? '' : 'none')]; };

  const build = [
    /* Teaching: a chalkboard in a wood frame */
    g => { slab(g, '#23382F', '#A8703F', '#855530'); const f = face(g), ch = { fill: 'none', stroke: '#F3F7F2', 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
      SH.forEach(q => el('polygon', { points: q.join(' '), fill: 'none', stroke: '#C28A54', 'stroke-width': 6 }, f));
      const w = [];
      const line = (d, c) => { const e = el('path', { ...ch, d, pathLength: 1, 'stroke-dasharray': 1, ...c }, f); w.push(e); };
      line('M7 14V76H21'); line('M10 70C15 68 17 50 19 20', { stroke: '#FFD66B', 'stroke-width': 2.2 });
      line('M31 24L52 55'); line('M44 54L52 55L51 45');
      line('M64 14H77M64 23H77M64 32H72'); line('M64 76V64M70.5 76V56M77 76V46', { stroke: '#8FD0F0', 'stroke-width': 3.6, 'stroke-linecap': 'butt' });
      const t = el('text', { x: 101, y: 74.5, fill: '#F3F7F2', 'font-size': 10, 'font-family': "'Source Serif 4',Georgia,serif", 'font-style': 'italic' }, f); t.textContent = 'PV(1+r)';
      const s = el('text', { x: 146, y: 69, fill: '#FFD66B', 'font-size': 8, 'font-family': "'Source Serif 4',Georgia,serif", 'font-style': 'italic' }, f); s.textContent = 'n';
      const base = box(g, 103, 21, 13, 13, 7, '#14231C', '#14231C', '#0B1611');
      const cap = el('g', {}, g), c = (u, v) => P(u, v, H + 9);
      el('polygon', { points: [c(98, 16), c(121, 16), c(121, 39), c(98, 39)].join(' '), fill: '#30473D', stroke: '#6E8A7D', 'stroke-width': .8 }, cap);
      el('path', { d: `M${c(109.5, 27.5)}L${c(98, 39)}v9`, fill: 'none', stroke: '#FFD66B', 'stroke-width': 1.6 }, cap);
      return q => { w.forEach((e, i) => { e.setAttribute('stroke-dashoffset', 1 - cl(q * 2 - i * .16)); e.setAttribute('opacity', q > .02 ? 1 : 0); }); t.setAttribute('opacity', cl(q * 3 - 2)); s.setAttribute('opacity', cl(q * 3 - 2)); base(q); cap.setAttribute('opacity', cl(q * 3 - 1)); cap.setAttribute('transform', `translate(0 ${-10 * (1 - q)})`); }; },
    /* Adoption: people filling the floor, switching on as the rollout spreads */
    g => { slab(g, '#F6C64F', '#D19C2A', '#B27F18'); const ps = [];
      for (let u = 7; u < 154; u += 10.2) for (let v = 7; v < 84; v += 11.6) if (fits(u, v, 4.6)) ps.push([u, v]);
      ps.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
      const m = ps.map(([u, v]) => { const [k, up] = stand(g, u, v);
        el('ellipse', { cx: 1.5, cy: .6, rx: 4.6, ry: 2.3, fill: '#C48F22' }, k);
        const b = el('path', { d: 'M-3.7 0V-6a3.7 3.7 0 0 1 7.4 0V0a3.7 1.8 0 0 1-7.4 0Z' }, k), h = el('circle', { cx: 0, cy: -12, r: 2.9 }, k);
        return { up, b, h, at: Math.hypot(u - 10, v - 70) / 150 }; });
      return q => m.forEach(o => { const on = q > .22 + o.at * .72; o.up(cl(q * 4)); o.b.setAttribute('fill', on ? '#17573A' : '#FFF6DD'); o.h.setAttribute('fill', on ? '#0F3F2A' : '#FFFFFF'); }); },
    /* Systems and AI: records, a data feed, live charts and a finished brief */
    g => { slab(g, '#FFFFFF', '#CBD8D1', '#A9BBB1'); const f = face(g);
      el('rect', { x: 0, y: 0, width: 154, height: 11, fill: '#14231C' }, f);
      ['#FF7A62', '#F6C64F', '#5CC08C'].forEach((c, i) => el('circle', { cx: 6 + i * 6, cy: 5.5, r: 1.8, fill: c }, f));
      [0, 57].forEach(x => { for (let v = 18, i = 0; v < 82; v += 11, i++) { el('circle', { cx: x + 6, cy: v + 2.5, r: 2.8, fill: ['#2F62B0', '#1F6B45', '#F0A92E'][(i + (x ? 1 : 0)) % 3] }, f);
        el('rect', { x: x + 11.5, y: v, width: i % 2 ? 9 : 12, height: 2, fill: '#5D7167' }, f); el('rect', { x: x + 11.5, y: v + 3.6, width: 7, height: 1.6, fill: '#B9C9C0' }, f); } });
      el('path', { d: 'M27 20L57 64', stroke: '#2F62B0', 'stroke-width': 2, fill: 'none' }, f);
      const dots = [0, .33, .66].map(o => [o, el('circle', { r: 3.1, fill: '#2F62B0' }, f)]);
      el('rect', { x: 100, y: 15, width: 19, height: 40, fill: '#E7EEEA' }, f);
      const bars = [[17, 21], [26.5, 15], [36, 10], [45.5, 6]].map(([v, h], i) => box(g, 104, v, 11, 6.5, h, i === 0 ? '#FF8F79' : '#5B8BD6', i === 0 ? '#E2604A' : '#2F62B0', i === 0 ? '#C24A36' : '#234B8A'));
      const page = box(g, 106, 61, 40, 18, 5, '#FFFFFF', '#1F6B45', '#174F34');
      const ink = el('g', { transform: `matrix(${KX} ${KY} ${-KX} ${KY} ${OX} ${OY - H - 5})` }, g);
      el('path', { d: 'M115 63.5Q116 69 121.5 70Q116 71 115 76.5Q114 71 108.5 70Q114 69 115 63.5Z', fill: '#FF6F59' }, ink);
      [[65, 18], [69.5, 14], [74, 17]].forEach(([y, w]) => el('rect', { x: 125, y, width: w, height: 2, fill: '#5D7167' }, ink));
      return q => { bars.forEach((b, i) => b(ez(cl(q * 1.8 - i * .22)))); page(cl(q * 2)); ink.setAttribute('opacity', cl(q * 3 - 1.6));
        dots.forEach(([o, e]) => { const t = (o + q * 1.4) % 1; e.setAttribute('cx', 27 + 30 * t); e.setAttribute('cy', 20 + 44 * t); }); }; },
    /* Strategy: a territory map with a plotted route to the goal */
    g => { slab(g, '#23784E', '#195A3A', '#124229'); const f = face(g), k = el('g', {}, f);
      [['0 0 34 0 25 32 0 38', '#2F8F60'], ['0 38 25 32 46 52 22 84 0 84', '#1B6340'], ['34 0 84 0 84 28 60 38 25 32', '#23784E'], ['60 38 84 28 84 84 52 84 46 52', '#3FA473'],
       ['96 0 123 0 123 26 96 36', '#1B6340'], ['96 36 123 26 123 57 112 66 96 60', '#3FA473'], ['96 60 112 66 118 84 96 84', '#23784E'], ['112 66 123 57 154 57 154 84 118 84', '#2F8F60'], ...(shape === 'tile' ? [['84 0 96 0 96 44 84 56', '#2F8F60'], ['84 56 96 44 96 84 84 84', '#1B6340']] : [])]
        .forEach(([p, c]) => el('polygon', { points: p, fill: c, stroke: '#BFE3CE', 'stroke-width': 1, 'stroke-linejoin': 'round' }, k));
      const mask = el('mask', { id: uid + 'r', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 160, height: 90 }, f), d = 'M13 70L13 26L70 66L84 56L96 44L109 40L109 71L140 71';
      const wipe = el('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': 8, pathLength: 1, 'stroke-dasharray': '1 1' }, mask);
      const route = el('path', { d, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 2.4, 'stroke-dasharray': '4.5 3', mask: `url(#${uid}r)` }, f);
      const pins = [[13, 70, 0], [70, 66, .35]].sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([u, v, at]) => { const [n, up] = stand(g, u, v);
        el('ellipse', { rx: 4, ry: 2, fill: '#0F3F2A' }, n); el('path', { d: 'M0 0C-2-6-6.500-8-6.500-13.500a6.500 6.500 0 0 1 13 0C6.500-8 2-6 0 0Z', fill: '#F6C64F' }, n); el('circle', { cy: -13.5, r: 2.4, fill: '#14231C' }, n);
        return q => up(ez(cl((q - at) * 4))); });
      const [n, up] = stand(g, 140, 71); el('ellipse', { rx: 5, ry: 2.4, fill: '#0F3F2A' }, n); el('path', { d: 'M0 0V-31', stroke: '#FFFFFF', 'stroke-width': 2, 'stroke-linecap': 'round' }, n); el('path', { d: 'M1-31L19-25.500L1-19Z', fill: '#FF6F59' }, n);
      return q => { k.setAttribute('opacity', cl(q * 2)); wipe.setAttribute('stroke-dashoffset', 1 - q); route.setAttribute('opacity', q > .02 ? 1 : 0); pins.forEach(p => p(q)); up(ez(cl(q * 4 - 3))); }; }
  ];

  if (only !== null) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Illustration of this layer'); const live = build[only](el('g', {}, svg)), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    live(1); if (calm || !('IntersectionObserver' in window)) return;
    /* plays once, the first time the layer scrolls into view */
    live(0); const seen = new IntersectionObserver(e => { if (!e.some(x => x.isIntersecting)) return; seen.disconnect(); let t0;
      const step = t => { t0 ??= t; const q = cl((t - t0) / 1700); live(q); if (q < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, { threshold: .45 });
    seen.observe(svg); return; }

  const world = el('g', { 'aria-hidden': 'true' }, svg);
  const floors = build.map((b, i) => { const g = el('g', {}, world), live = b(g); return { g, live, lid: i < 3 ? slab(g, '#3B9A6B', '#195A3A', '#124229') : null }; });
  const tags = layers.map((d, k) => { const i = 3 - k, y = OY + 52 - PITCH * i, a = el('a', { href: d.href || '#' }, svg);
    el('rect', { x: 188, y: y - 24, width: 172, height: 66, fill: 'transparent' }, a);
    (d.lines ? [[d.name, 0, 'nl-name'], [d.lines[0], 19, 'nl-fact'], [d.lines[1], 35, 'nl-fact']] : [[d.name, 12, 'nl-name']]).forEach(([s, dy, c]) => { el('text', { x: 194, y: y + dy, class: c }, a).textContent = s; });
    return { a, k }; });

  function draw(p) {
    const m = ez(cl(p / .62)), z = 1.35 - .35 * m;
    world.setAttribute('transform', `translate(${180 - 75 * m} 210) scale(${z}) translate(-105 ${-(325 - 115 * m)})`);
    floors.forEach((o, i) => { o.g.setAttribute('transform', `translate(0 ${-i * (H + 1.4 + (PITCH - H - 1.4) * m)})`);
      if (o.lid) { const v = 1 - cl((p - .03) * 7); o.lid.setAttribute('opacity', v); o.lid.style.display = v ? '' : 'none'; }
      o.live(cl((p - .24 - (3 - i) * .05) / .5)); });
    tags.forEach(({ a, k }) => { const v = cl((p - .5 - k * .06) / .12); a.setAttribute('opacity', v); a.style.visibility = v ? 'visible' : 'hidden'; });
  }
  if ((!track && !progress) || matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(1); return; }
  /* hold: the first part of the scroll keeps the NL closed. The drawing eases toward the scroll position so it moves smoothly. */
  let queued = false, cur = 0, goal = 0, raf = 0;
  const shown = x => { const h = typeof hold === 'function' ? hold() : hold; return cl((x - h) / (1 - h)); };
  const glide = () => { cur += (goal - cur) * 0.14; if (Math.abs(goal - cur) < 0.0015) cur = goal; draw(shown(cur)); raf = cur === goal ? 0 : requestAnimationFrame(glide); };
  const read = () => { queued = false; if (progress) { goal = cl(progress()); if (!raf) raf = requestAnimationFrame(glide); return; } const r = track.getBoundingClientRect(), d = r.height - innerHeight; draw(d > 0 ? cl(-r.top / d * 1.12) : 1); };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); if (progress) { cur = goal = cl(progress()); draw(shown(cur)); } read();
}
