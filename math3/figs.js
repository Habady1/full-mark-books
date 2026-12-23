/* Drawings: domain sketches, regions of integration, level curves, the turning surface and the chain rule tree. */
const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const circ = R => { const p = []; for (let i = 0; i <= 90; i++) p.push([R * Math.cos(i * Math.PI / 45), R * Math.sin(i * Math.PI / 45)]); return p; };
const curve = (f, a, b) => { const p = []; for (let i = 0; i <= 120; i++) { const t = a + (b - a) * i / 120; p.push(f(t)); } return p; };
/* r: half width of the picture, ok: is the point in the domain, b: boundaries [points, solid?], l: labels [text, x, y] */
const DOMS = {
  c25: { r: 7, ok: (x, y) => x * x + y * y <= 25, b: [[circ(5), 1]], l: [['x² + y² = 25', 3.8, 4.4]], n: 'Inside the circle of radius 5, with the circle itself.' },
  c4: { r: 3.4, ok: (x, y) => x * x + y * y <= 4, b: [[circ(2), 1]], l: [['x² + y² = 4', 1.5, 1.75]], n: 'Inside the circle of radius 2, with the circle itself.' },
  par: { r: 4, ok: (x, y) => y < x * x, b: [[curve(t => [t, t * t], -2.2, 2.2), 0]], l: [['y = x²', 1.95, 2.9]], n: 'Below the parabola. The parabola is not included.' },
  xy: { r: 4, ok: (x, y) => x * y >= 0, b: [[[[-9, 0], [9, 0]], 1], [[[0, -9], [0, 9]], 1]], hole: [0, 0], l: [['xy ≥ 0', 1.4, 2], ['xy ≥ 0', -3, -2]], n: 'First and third quadrants with the axes, but without the origin.' },
  l1: { r: 3.5, ok: (x, y) => x + y < 1, b: [[[[-3, 4], [4, -3]], 0]], l: [['x + y = 1', .8, 1.1]], n: 'Below the line. The line is not included.' },
  s1: { r: 5, ok: (x, y) => y - x >= 2, b: [[[[-7, -5], [3, 5]], 1]], l: [['y − x = 2', 1.2, 1.9]], n: 'Above the line, with the line itself.' },
  s2: { r: 4.2, ok: (x, y) => x * x + y * y > 4, b: [[circ(2), 0]], l: [['x² + y² = 4', 1.55, 1.9]], n: 'Outside the circle. The circle is not included.' },
  s3: { r: 4, ok: () => true, b: [], l: [['all points', .5, 1.5]], n: 'The whole plane.' },
  s4: { r: 5, ok: x => Math.abs(x) <= 3, b: [[[[-3, -5], [-3, 5]], 1], [[[3, -5], [3, 5]], 1]], l: [['x = −3', -4.9, 3.8], ['x = 3', 3.2, 3.8]], n: 'The strip between the two lines, with the lines.' },
  s5: { r: 4, ok: (x, y) => y - 2 * x > 0, b: [[[[-2, -4], [2, 4]], 0]], l: [['y = 2x', 1.6, 2.4]], n: 'Above and to the left of the line. The line is not included.' },
  s6: { r: 4, ok: (x, y) => Math.abs(x + y) > 1e-9, b: [[[[-4, 4], [4, -4]], 0]], ay: 't', l: [['x = −t', -2.3, 2.7]], n: 'Every point except the line.' },
  s7: { r: 4, ok: (x, y) => x + y >= -1, b: [[[[-5, 4], [4, -5]], 1], [[[1, -2], [1, 4]], 0]], l: [['x + y = −1', -3.7, 1.3], ['x = 1', 1.2, 3.1]], n: 'Above the solid line, without the points on x = 1.' },
  s8: { r: 4, ok: (x, y) => y * y > x, b: [[curve(t => [t * t, t], -2.8, 2.8), 0]], l: [['x = y²', 2.2, 2.2]], n: 'Outside the sideways parabola. The curve is not included.' },
  x1: { r: 4, ok: (x, y) => y * y >= x, b: [[curve(t => [t * t, t], -2.8, 2.8), 1]], l: [['x = y²', 2.2, 2.2]], n: 'Outside the sideways parabola, with the curve itself.' },
  x2: { r: 4, ok: (x, y) => x + y > -1, b: [[[[-5, 4], [4, -5]], 0], [[[-5, -5], [5, 5]], 0]], l: [['x + y = −1', -4.4, 2.2], ['y = x', 2.5, 1.7]], n: 'Above the first line, without the points on y = x.' },
  x3: { r: 7, ok: () => true, b: [[[[-12, 5], [12, 5]], 0]], l: [['y = 5', 2, 5.4]], n: 'Every point except the line y = 5.' },
  x4: { r: 4, ok: (x, y) => (x + y) * (x - y) >= 0, b: [[[[-5, 5], [5, -5]], 1], [[[-5, -5], [5, 5]], 0]], hole: [0, 0], l: [['x + y = 0', 1.2, -3], ['y = x', 1.3, 3]], n: 'The right and the left parts, with the solid line but without y = x.' },
  x5: { r: 4, ok: (x, y) => x > y * y, b: [[curve(t => [t * t, t], -2.8, 2.8), 0]], l: [['x = y²', 1.2, 2.4]], n: 'Inside the sideways parabola. The curve is not included.' },
  x6: { r: 4.2, ok: (x, y) => x * x + y * y >= 4, b: [[circ(2), 1]], l: [['x² + y² = 4', 1.55, 1.9]], n: 'Outside the circle of radius 2, with the circle itself.' },
  x7: { r: 4.4, ok: (x, y) => x * x + y * y <= 9, b: [[circ(3), 1]], l: [['x² + y² = 9', 2.3, 2.6]], n: 'Inside the circle of radius 3, with the circle itself.' },
  x8: { r: 2.6, ok: (x, y) => x * x + 9 * y * y < 9, b: [[circ(3).map(([x, y]) => [x, y / 3]), 0]], l: [['x² + 9y² = 9', 1.3, 1.3]], n: 'Inside the ellipse. The ellipse is not included.' },
};
function setup(cv, h) {
  const w = cv.clientWidth || 300, d = window.devicePixelRatio || 1;
  cv.width = w * d; cv.height = h * d; cv.style.height = h + 'px';
  const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
  return [g, w, h];
}
const path = (g, pts, X, Y) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); };
function axes(g, w, h, X, Y, nx = 'x', ny = 'y') {
  g.strokeStyle = cssv('--soft'); g.lineWidth = 1; g.setLineDash([]);
  g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(w, Y(0)); g.moveTo(X(0), 0); g.lineTo(X(0), h); g.stroke();
  g.fillStyle = cssv('--soft'); g.font = 'italic 17px KaTeX_Math,serif'; g.fillText(nx, w - 14, Y(0) - 7); g.fillText(ny, X(0) + 8, 14);
}
function label(g, t, x, y) {
  g.font = '16px KaTeX_Main,serif'; const m = g.measureText(t).width;
  g.fillStyle = cssv('--paper'); g.globalAlpha = .88; g.fillRect(x - 4, y - 15, m + 8, 21); g.globalAlpha = 1;
  g.fillStyle = cssv('--ink'); g.fillText(t, x, y);
}
function drawDomain(cv, D) {
  const [g, w, h] = setup(cv, Math.min(290, cv.clientWidth * .82)), k = h / (2 * D.r), X = x => w / 2 + x * k, Y = y => h / 2 - y * k;
  // hatching: one slanted stroke set, drawn only where the point is allowed
  g.strokeStyle = cssv('--blue'); g.globalAlpha = .55; g.lineWidth = 1.2; g.beginPath();
  for (let c = -h; c < w; c += 11) {
    let on = false;
    for (let t = 0; t <= h; t += 1.5) {
      const px = c + t, py = h - t, ok = px >= 0 && px <= w && D.ok((px - w / 2) / k, (h / 2 - py) / k);
      if (ok && !on) g.moveTo(px, py); if (ok) g.lineTo(px, py); on = ok;
    }
  }
  g.stroke(); g.globalAlpha = 1;
  axes(g, w, h, X, Y, 'x', D.ay || 'y');
  for (const [pts, solid] of D.b) { path(g, pts, X, Y); g.strokeStyle = cssv('--ink'); g.lineWidth = 2.6; g.setLineDash(solid ? [] : [8, 6]); g.stroke(); }
  g.setLineDash([]);
  if (D.hole) { g.beginPath(); g.arc(X(0), Y(0), 5, 0, 7); g.fillStyle = cssv('--paper'); g.fill(); g.strokeStyle = cssv('--ink'); g.lineWidth = 2; g.stroke(); }
  for (const [t, x, y] of D.l) label(g, t, Math.max(4, Math.min(w - g.measureText(t).width - 14, X(x))), Y(y));
}
const REGS = {
  r52: { x: [-.25, 2.5], y: [-.25, 1.4], p: [[0, 0], [2, 0], [2, 1]], c: [[0, 0], [2, 1]], l: [['y = ½x', .62, .62], ['x = 2', 2.04, .55], ['y = 0', .9, -.16]], s: [1.35, 0, .675], n: 'The arrow is the inside integral: y from 0 to ½x. Then x goes from 0 to 2.' },
  r53: { x: [-.3, 2.7], y: [-.3, 2.5], p: [...curve(t => [t * t / 2, t], 0, 2), [0, 2]], c: curve(t => [t * t / 2, t], 0, 2), l: [['y = √(2x)', 1.0, .95], ['y = 2', .8, 2.12], ['x = 0', -.28, 1.1]], s: [.6, Math.sqrt(1.2), 2], n: 'The arrow is the inside integral: y from √(2x) up to 2. Then x goes from 0 to 2.' },
  x1: { x: [-.25, 1.5], y: [-.2, 1.2], p: [[0, 0], [1, 0], [1, 1]], c: [[0, 0], [1, 1]], l: [['y = x', .25, .62], ['x = 1', 1.05, .5], ['y = 0', .4, -.13]], s: [.7, 0, .7], n: 'The base of the solid. The arrow is y from 0 to x. Then x goes from 0 to 1.' },
  x2: { x: [-2.6, 2.6], y: [-3.4, 1.5], p: [...curve(t => [t, 1 - t * t], -Math.SQRT2, Math.SQRT2), ...curve(t => [t, t * t - 3], Math.SQRT2, -Math.SQRT2)], c: curve(t => [t, 1 - t * t], -Math.SQRT2, Math.SQRT2), l: [['y = 1 − x²', .95, .75], ['y = x² − 3', 1.05, -2.5]], s: [-.6, -2.64, .64], n: 'The arrow goes from the lower curve up to the upper curve. x goes from −√2 to √2.' },
  x3: { x: [-1, 7], y: [-1, 9.8], p: [[1, 5], ...curve(t => [t, 6 * t - t * t], 1, 6), [3, 0]], c: curve(t => [t, 6 * t - t * t], 0, 6), l: [['y = 6x − x²', 4.7, 8.2], ['2y + 5x = 15', -3.7, 5.1], ['3', 2.7, -.75], ['6', 5.8, -.75]], s: [2, 2.5, 8], n: 'From 1 to 3 the bottom is the line. From 3 to 6 the bottom is the x axis.' },
};
function drawRegion(cv, R) {
  const [g, w, h] = setup(cv, Math.min(260, cv.clientWidth * .7)), k = Math.min(w / (R.x[1] - R.x[0]), h / (R.y[1] - R.y[0])), ox = (w - k * (R.x[1] - R.x[0])) / 2, X = x => ox + (x - R.x[0]) * k, Y = y => h - (y - R.y[0]) * k;
  path(g, R.p, X, Y); g.closePath(); g.fillStyle = cssv('--blue'); g.globalAlpha = .2; g.fill(); g.globalAlpha = 1;
  axes(g, w, h, X, Y); path(g, R.p, X, Y); g.closePath(); g.strokeStyle = cssv('--blue'); g.lineWidth = 1.5; g.stroke();
  path(g, R.c, X, Y); g.strokeStyle = cssv('--ink'); g.lineWidth = 2.6; g.stroke();
  const [sx, y0, y1] = R.s; g.strokeStyle = g.fillStyle = cssv('--ink'); g.lineWidth = 2.2; g.beginPath(); g.moveTo(X(sx), Y(y0)); g.lineTo(X(sx), Y(y1) + 3); g.stroke();
  g.beginPath(); g.moveTo(X(sx), Y(y1)); g.lineTo(X(sx) - 5, Y(y1) + 10); g.lineTo(X(sx) + 5, Y(y1) + 10); g.fill();
  R.l.forEach(([t, x, y]) => label(g, t, X(x), Y(y)));
}
function drawLevels(cv, z) {
  const [g, w, h] = setup(cv, Math.min(330, cv.clientWidth * .9)), k = h / 13.2, X = x => w / 2 + x * k, Y = y => h / 2 - y * k;
  axes(g, w, h, X, Y);
  for (let i = 0; i <= 5; i++) { path(g, circ(Math.sqrt(35 - i * i)), X, Y); const on = i === z; g.strokeStyle = cssv(on ? '--ink' : '--blue'); g.lineWidth = on ? 3.4 : 1.4; g.globalAlpha = on ? 1 : .7; g.stroke(); g.globalAlpha = 1; }
}
/* u = x⁴ + y⁴ − 2x² + 4xy − 2y², the doctor's max and min example */
const U = (x, y) => x ** 4 + y ** 4 - 2 * x * x + 4 * x * y - 2 * y * y;
function surface(cv) {
  let a = .55, tilt = .52, drag = null;
  const N = 34;
  const draw = () => {
    const [g, w, h] = setup(cv, Math.max(230, Math.min(360, cv.clientWidth * .62))), s = Math.min(w / 5.6, h / 4.1), cx = w / 2, cy = h * .6;
    const ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(tilt), st = Math.sin(tilt);
    const P = (x, y, z) => { const X = x * ca - y * sa, Yy = x * sa + y * ca, Z = z * .145; return [cx + X * s, cy + Yy * st * s - Z * ct * s, Yy]; };
    const q = [], blue = cssv('--blue'), red = cssv('--ink'), paper = cssv('--paper');
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([m, n]) => { const p = 2.4 * (2 * m / N - 1) / Math.SQRT2, t = (2 * n / N - 1) / Math.SQRT2; return [t + p, t - p]; }), z = c.map(p => U(...p));   // a strip along the valley
      const v = c.map((p, m) => P(p[0], p[1], z[m])); q.push([v, z.reduce((x, y) => x + y) / 4, v.reduce((x, y) => x + y[2], 0)]);
    }
    q.sort((x, y) => x[2] - y[2]); g.lineJoin = 'round';
    for (const [v, z] of q) {
      g.beginPath(); v.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath();
      g.fillStyle = paper; g.fill(); g.globalAlpha = Math.max(.05, Math.min(.62, (3 - z) / 17)); g.fillStyle = blue; g.fill();
      g.globalAlpha = .75; g.strokeStyle = blue; g.lineWidth = .8; g.stroke(); g.globalAlpha = 1;
    }
    const m = Math.SQRT2;
    for (const [x, y, t] of [[m, -m, 'min −8'], [-m, m, 'min −8'], [0, 0, '(0, 0)']]) {
      const p = P(x, y, U(x, y)); g.beginPath(); g.arc(p[0], p[1], 5.5, 0, 7); g.fillStyle = red; g.fill(); g.strokeStyle = paper; g.lineWidth = 2; g.stroke();
      label(g, t, Math.min(w - 62, p[0] + 10), Math.min(h - 8, p[1] + (t[0] === '(' ? -10 : 20)));
    }
  };
  cv.onpointerdown = e => { drag = [e.clientX, a]; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { if (drag) { a = drag[1] + (e.clientX - drag[0]) / 130; draw(); } };
  cv.onpointerup = cv.onpointercancel = () => { drag = null; };
  cv.onkeydown = e => { const d = { ArrowLeft: -.15, ArrowRight: .15 }[e.key]; if (d) { e.preventDefault(); a += d; draw(); } };
  return draw;
}
/* "z:u,v:x,y" → a tree drawn as SVG */
function treeSVG(spec) {
  const [top, mid, low] = spec.split(':').map(s => s.split(',')), W = Math.max(mid.length * 110, 230), x = i => W * (i + .5) / mid.length, one = low.length === 1;
  const step = Math.min(34, 92 / low.length), lx = (i, j) => x(i) + (j - (low.length - 1) / 2) * step;
  let s = '';
  const ln = (a, b, c, d) => { s += `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`; }, tx = (a, b, t, c = '') => { s += `<text x="${a}" y="${b}" class="${c}">${t}</text>`; };
  mid.forEach((m, i) => { ln(W / 2, 30, x(i), 72); tx(x(i), 90, m); low.forEach((l, j) => { ln(x(i), 98, lx(i, j), 134); tx(lx(i, j), 152, l, 'lo'); }); });
  tx(W / 2, 22, top[0], 'hi');
  return `<svg class="tree" viewBox="0 0 ${W} 162" style="max-width:${W * 1.15}px" role="img" aria-label="${top[0]} depends on ${mid.join(', ')}; ${mid.length > 1 ? 'each depends' : 'it depends'} on ${low.join(', ')}">${s}</svg>`;
}
/* the water tank: a cone standing on its point */
const tankSVG = () => `<svg class="tree tank" viewBox="0 -10 250 186" style="max-width:300px" role="img" aria-label="Cone standing on its point. Radius 2 at the top, height 4. The water has radius r and depth h."><path class="wat" d="M79,65H161L120,160Z"/><ellipse class="wat" cx="120" cy="65" rx="41" ry="7"/><ellipse class="out" cx="120" cy="22" rx="60" ry="10"/><path class="out" d="M60,22L120,160L180,22"/><path class="dim" d="M120,22H180M120,65H161M120,65V160M212,22V160M206,22H218M206,160H218"/><text x="150" y="7">2</text><text x="138" y="60">r</text><text x="109" y="112">h</text><text x="228" y="97">4</text></svg>`;
