/* Expressions, the circuit solver and the circuit drawing. One text description of a circuit is used for all three. */

/* ---------- expressions: 4V1 - V2, 6(I1-I2), 20/3, 5kΩ ---------- */
const FNS = ['v', 'i', 'p', 'io'];
const mk = (f, t, p) => Object.assign(f, { t, p }), par = (a, p) => a.p < p ? `\\left(${a.t}\\right)` : a.t;
const nameTex = s => { const m = s.replace(/[_{}]/g, '').match(/^([A-Za-z])(\w*)('*)$/); return m ? m[1] + m[3] + (m[2] ? `_{${m[2]}}` : '') : s; };
function parseX(src, calls) {
  const T = String(src).replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[\[{](?=[^\]}]*[\]}])/g, m => m === '[' ? '(' : m).replace(/\]/g, ')').match(/\d*\.\d+|\d+|[A-Za-z][A-Za-z0-9_{}']*|[-+*/^()=]|\S/g) || [];
  let k = 0;
  const peek = () => T[k], eat = t => { if (T[k] !== t) throw Error(`Missing “${t}”.`); k++; };
  const sum = () => { let a = prod(); while (peek() === '+' || peek() === '-') { const o = T[k++], b = prod(), l = a; a = o === '+' ? mk(e => l(e) + b(e), `${l.t}+${par(b, 2)}`, 1) : mk(e => l(e) - b(e), `${l.t}-${par(b, 2)}`, 1); } return a; };
  const times = (l, b, dot) => mk(e => l(e) * b(e), par(l, 2) + (dot || /^\d/.test(b.t) && b.p > 2 ? '\\times ' : '') + par(b, 2), 2);
  const prod = () => {
    let a = un();
    for (;;) {
      const t = peek();
      if (t === '*' || t === '/') { k++; const b = un(), l = a; a = t === '*' ? times(l, b, 1) : mk(e => l(e) / b(e), `\\frac{${l.t}}{${b.t}}`, 3); }
      else if (t !== undefined && /^[\dA-Za-z(.]/.test(t)) a = times(a, pow()); else return a;
    }
  };
  const un = () => { if (peek() === '-') { k++; const a = un(); return mk(e => -a(e), '-' + par(a, 2), 1.5); } if (peek() === '+') { k++; return un(); } return pow(); };
  const pow = () => { const a = atom(); if (peek() === '^') { k++; const b = un(); return mk(e => a(e) ** b(e), `${par(a, 4)}^{${b.t}}`, 3); } return a; };
  const atom = () => {
    const t = T[k++];
    if (t === undefined) throw Error('The equation is not finished.');
    if (/^[\d.]/.test(t)) { const n = +t; return mk(() => n, t, 4); }
    if (t === '(') { const a = sum(); eat(')'); return a; }
    if (/^[A-Za-z]/.test(t)) {
      if (calls && FNS.includes(t) && peek() === '(') { k++; let n = ''; while (peek() !== ')' && peek() !== undefined) n += T[k++]; eat(')'); return mk(e => e.call(t, n), t, 4); }
      return mk(e => e.get(t), nameTex(t), 4);
    }
    throw Error(`I cannot read “${t}”.`);
  };
  const L = sum(); let Rr = null;
  if (peek() === '=') { k++; Rr = sum(); }
  if (k < T.length) throw Error(`I cannot read “${T[k]}”.`);
  return { l: L, r: Rr, t: L.t + (Rr ? '=' + Rr.t : '') };
}
const keyOf = s => s.replace(/[_{}']/g, '').toLowerCase();
/* A linear equation as [coefficients..., constant]; throws when it is not linear or has unknown letters. */
function linear(src, vars, defs = {}) {
  const x = parseX(src), V = vars.map(keyOf), D = Object.fromEntries(Object.entries(defs).map(([a, b]) => [keyOf(a), parseX(b)]));
  if (!x.r) throw Error('An equation needs an = sign.');
  const at = p => { const e = { get(n) { const q = keyOf(n), j = V.indexOf(q); if (j >= 0) return p[j]; if (D[q]) return D[q].l(e); throw Error(`I do not know “${n}”. Use only ${vars.join(', ')}${Object.keys(defs).length ? ', ' + Object.keys(defs).join(', ') : ''}.`); } }; return x.l(e) - x.r(e); };
  const z = V.map(() => 0), c0 = at(z), c = V.map((_, j) => at(z.map((_, q) => +(q === j))) - c0), t = V.map((_, j) => 1.7 + j * .9);
  if (Math.abs(at(t) - c0 - c.reduce((s, a, j) => s + a * t[j], 0)) > 1e-6) throw Error('This is not a linear equation.');
  return [...c, c0];
}
function sameEq(a, b) {
  const m = a.reduce((q, x, j) => Math.abs(x) > Math.abs(a[q]) ? j : q, 0); if (Math.abs(a[m]) < 1e-9 || Math.abs(b[m]) < 1e-9) return false;
  const r = a[m] / b[m]; return b.every((x, j) => Math.abs(x * r - a[j]) < 2e-3 * Math.abs(a[m]));
}

/* ---------- circuit text ---------- */
const MUL = { k: 1e3, M: 1e6, m: 1e-3, 'µ': 1e-6 };
const val = s => { const m = String(s).replace('−', '-').match(/^(-?[\d.]+)\s*([kMmµ]?)(Ω|V|A)?$/); return m ? +m[1] * (MUL[m[2]] || 1) : NaN; };
const pt = s => s.split(',').map(Number), pk = p => p[0] + ',' + p[1];
/* Lines: name from to value options. V: from is the + side. I: the arrow points from → to. Also W wires, N node names, T terminals, GND, M mesh currents, A arrows, S labelled inputs, O op amps. */
function parseC(txt, ov = {}, keys = []) {
  const C = { el: [], w: [], n: [], t: [], g: [], m: [], a: [], l: [] };
  txt.trim().split('\n').forEach(line => {
    const q = line.trim().split(/\s+/); if (!q[0]) return;
    const o = {}; const f = q.filter(x => { if (/^[a-z]+=/.test(x)) { const j = x.indexOf('='); o[x.slice(0, j)] = x.slice(j + 1).replace(/~/g, ' '); return false; } if (x[0] === '?') { o.key = x.slice(1); return false; } return true; });
    const [n, ...r] = f;
    if (n === 'W') C.w.push({ p: r.map(pt), ...o });
    else if (n === 'N') C.n.push({ n: r[0], p: pt(r[1]), d: r[2] || 't', ...o });
    else if (n === 'T') C.t.push({ n: r[0], p: pt(r[1]), d: r[2] || 'r', ...o });
    else if (n === 'L') C.l.push({ p: pt(r[0]), s: r[1].replace(/\{(\w+)\}/, (m, x) => ov[x] ? shv(ov[x]) : x), ...o });
    else if (n === 'GND') C.g.push({ p: pt(r[0]) });
    else if (n === 'M') C.m.push({ n: r[0], p: pt(r[1]), e: r[2].split(','), ...o });
    else if (n === 'A') C.a.push({ p: pt(r[0]), d: r[1], l: r[2].replace(/~/g, ' '), ...o });
    else if (n[0] === 'O') { const p = pt(r[0]), up = r[1] === '+t' ? 1 : -1; C.el.push({ k: 'O', n, p, up, plus: [p[0], p[1] - .5 * up], minus: [p[0], p[1] + .5 * up], out: [p[0] + 1.8, p[1]] }); }
    else if (n[0] === 'S') { const v = ov[n] ?? r[1]; C.el.push({ k: 'V', s: 1, n, a: pt(r[0]), b: null, v, lab: o.lab }); }
    else { const k = n[0], v = ov[n] ?? r[2]; C.el.push({ k, n, a: pt(r[0]), b: pt(r[1]), v, ...o }); }
  });
  /* nodes: points joined by wires */
  const up = {}, find = x => up[x] === x ? x : (up[x] = find(up[x])), add = p => { const q = pk(p); up[q] ??= q; return q; };
  C.el.forEach(e => (e.k === 'O' ? [e.plus, e.minus, e.out] : e.b ? [e.a, e.b] : [e.a]).forEach(add));
  [...C.n, ...C.t, ...C.g].forEach(x => add(x.p)); C.w.forEach(w => w.p.forEach(add));
  const on = (p, a, b) => { const c = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), d = (p[0] - a[0]) * (p[0] - b[0]) + (p[1] - a[1]) * (p[1] - b[1]); return Math.abs(c) < 1e-6 && d <= 1e-6; };
  C.w.filter(w => !w.key || keys.includes(w.key)).forEach(w => w.p.slice(1).forEach((b, i) => { const a = w.p[i]; Object.keys(up).forEach(q => { if (on(pt(q), a, b)) up[find(q)] = find(pk(a)); }); }));
  C.g.forEach(g => { up[find(pk(g.p))] = find(pk(C.g[0].p)); });
  C.node = p => find(pk(p));
  C.gnd = !C.el.length ? '' : C.g.length ? C.node(C.g[0].p) : C.node((C.el.find(e => e.k === 'V' && e.b) || C.el[0]).b || C.el[0].out || C.el[0].a);
  C.at = n => { const x = C.n.find(q => q.n === n) || C.t.find(q => q.n === n); return x && C.node(x.p); };
  return C;
}

/* ---------- solver (modified nodal analysis) ---------- */
function gauss(A, b) {
  const n = b.length; A = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    if (Math.abs(A[p][c]) < 1e-13) return null; [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < n; r++) if (r !== c && A[r][c]) { const f = A[r][c] / A[c][c]; for (let j = c; j <= n; j++) A[r][j] -= f * A[c][j]; }
  }
  return A.map((r, i) => r[n] / r[i]);
}
function solve(C, o = {}) {
  const off = o.off || [], el = C.el.filter(e => e.k !== 'B' && !(e.key && !(o.keys || []).includes(e.key)) && !(o.drop || []).includes(e.n));
  if (o.test) el.push(...o.test);
  const N = {}, id = x => x === C.gnd ? -1 : (N[x] ??= Object.keys(N).length);
  const P = el.map(e => e.k === 'O' ? [id(C.node(e.plus)), id(C.node(e.minus)), id(C.node(e.out))] : [id(e.na ?? C.node(e.a)), e.b || e.nb ? id(e.nb ?? C.node(e.b)) : -1]);
  const n = Object.keys(N).length, B = []; el.forEach((e, i) => { if ('VEO'.includes(e.k)) B.push(i); });
  const z = n + B.length, A = Array.from({ length: z }, () => Array(z).fill(0)), b = Array(z).fill(0), add = (r, c, v) => { if (r >= 0 && c >= 0) A[r][c] += v; };
  const col = i => n + B.indexOf(i), num = e => off.includes(e.n) ? 0 : (o.val?.[e.n] ?? val(e.v));
  /* the controlling quantity of a dependent source, as a row of coefficients */
  const ctrl = e => { const m = e.v.match(/^(-?[\d.]*)\*?([vi])\(([^)]+)\)$/), g = o.val?.[e.n] ?? (m[1] === '' ? 1 : +m[1]), w = Array(z).fill(0), put = (c, v) => { if (c >= 0) w[c] += v; };
    const j = el.findIndex(x => x.n === m[3]);
    if (j < 0) put(id(C.at(m[3])), g); else if (m[2] === 'v') { put(P[j][0], g); put(P[j][1], -g); } else if (el[j].k === 'R') { const y = g / num(el[j]); put(P[j][0], y); put(P[j][1], -y); } else put(col(j), g); return w; };
  el.forEach((e, i) => {
    const [a, c, out] = P[i];
    if (e.k === 'R') { const y = 1 / num(e); add(a, a, y); add(c, c, y); add(a, c, -y); add(c, a, -y); }
    if (e.k === 'I') { const v = num(e); if (a >= 0) b[a] -= v; if (c >= 0) b[c] += v; }
    if (e.k === 'G') ctrl(e).forEach((v, q) => { if (v) { add(a, q, v); add(c, q, -v); } });
    if (e.k === 'V' || e.k === 'E') { const q = col(i); add(a, q, 1); add(c, q, -1); add(q, a, 1); add(q, c, -1); if (e.k === 'V') b[q] = num(e); else ctrl(e).forEach((v, j) => add(q, j, -v)); }
    if (e.k === 'O') { const q = col(i); add(out, q, -1); add(q, a, 1); add(q, c, -1); }
  });
  const x = z ? gauss(A, b) : []; if (!x) return null;
  const at = q => q < 0 ? 0 : x[q], R = { V: {}, I: {}, P: {}, node: k => k === C.gnd ? 0 : N[k] === undefined ? NaN : x[N[k]] };
  el.forEach((e, i) => {
    const [a, c, out] = P[i];
    if (e.k === 'O') { R.V[e.n] = at(out); R.I[e.n] = x[col(i)]; return; }
    R.V[e.n] = at(a) - at(c);
    R.I[e.n] = e.k === 'R' ? R.V[e.n] / num(e) : e.k === 'I' ? num(e) : e.k === 'G' ? ctrl(e).reduce((s, v, q) => s + v * x[q], 0) : x[col(i)];
    R.P[e.n] = R.V[e.n] * R.I[e.n];
  });
  R.call = (f, n) => f === 'v' ? (n in R.V ? R.V[n] : R.node(C.at(n))) : f === 'p' ? R.P[n] : R.I[n];
  return R;
}
const ask = (C, x, o) => { const R = solve(C, o); return parseX(x, true).l({ call: R.call, get: n => { throw Error(n); } }); };
/* Equivalent circuit between two named points: open-circuit voltage and resistance with the sources off. */
function thev(C, a = 'a', b = 'b', drop = []) {
  const na = C.at(a), nb = C.at(b), src = C.el.filter(e => e.k === 'V' || e.k === 'I').map(e => e.n), R0 = C.el.some(e => e.k === 'V' || e.k === 'I') ? solve(C, { drop }) : null;
  const gnd = C.gnd; if (C.g.length === 0) C.gnd = nb;
  const T = solve(C, { off: src, drop, test: [{ k: 'I', n: '_t', na: nb, nb: na, v: '1' }] }), r = T ? T.node(na) - T.node(nb) : NaN; C.gnd = gnd;
  return { v: R0 ? R0.node(na) - R0.node(nb) : 0, r };
}

/* ---------- drawing ---------- */
const U = 44;
const txt = s => { // v_o, 4i_o, 12 kΩ
  s = String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); let out = '', dy = 0;
  for (const m of s.matchAll(/_\{([^}]*)\}|_(\w)|((?<![A-Za-z])[A-Za-z](?=_|$| =))|([^_])/g)) {
    if (m[1] !== undefined || m[2] !== undefined) { out += `<tspan class="sb" dy="${4 - dy}">${m[1] ?? m[2]}</tspan>`; dy = 4; }
    else { const it = m[3] !== undefined && !(m.index + 1 === s.length && /[ \d][VAW]$/.test(s)); out += `<tspan${it ? ' class="it"' : ''}${dy ? ` dy="${-dy}"` : ''}>${m[0]}</tspan>`; dy = 0; }
  }
  return out;
};
const shv = v => String(v).replace(/^(-?[\d.]+)\s*(?=[kMmµ]?(Ω|V|A)$)/, '$1 ').replace('-', '−');
/* st: { n:[node names], e:[elements], m:[meshes], off:[sources], x:[extra keys], hide:[elements] } */
function draw(C, st = {}, o = {}) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const box = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
  const L = [], X = [], keys = st.x || [], vis = e => (!e.key || keys.includes(e.key)) && !(st.hide || []).includes(e.n), off = st.off || [];
  const litN = new Set((st.n || []).map(n => C.at(n)).filter(Boolean)), litE = new Set(st.e || []);
  (st.m || []).forEach(m => C.m.find(q => q.n === m)?.e.forEach(e => litE.add(e)));
  if (litN.size && !st.only) C.el.forEach(e => { if (e.k !== 'O' && e.b && (litN.has(C.node(e.a)) || litN.has(C.node(e.b)))) litE.add(e.n); });
  const any = litN.size + litE.size > 0 && !st.bright, cl = (k, on) => `class="${k}${any ? on ? ' on' : ' dim' : ''}"`;
  const f = a => (a * U).toFixed(1), P = (x, y) => `${f(x)},${f(y)}`;
  const NC = {}, tint = n => { if (!st.nodes) return ''; NC[n] ??= Object.keys(NC).length; return ` style="stroke:var(--n${NC[n] % 6})"`; };
  const line = (a, b, n, k = 'w') => L.push(`<path ${cl(k, litN.has(n))}${tint(n)} d="M${P(...a)}L${P(...b)}"/>`);
  const text = (x, y, s, an = 'middle', k = 'lb', on = true) => { X.push(`<text ${cl(k, on)} x="${f(x)}" y="${f(y)}" text-anchor="${an}">${txt(s)}</text>`); const w = String(s).replace(/[_{}]/g, '').length * .21; box(an === 'end' ? x - w : an === 'start' ? x : x - w / 2, y - .32); box(an === 'end' ? x : an === 'start' ? x + w : x + w / 2, y + .12); };
  const deg = {}, dg = p => { deg[pk(p)] = (deg[pk(p)] || 0) + 1; }, segs = [];
  C.w.filter(vis).forEach(w => { w.p.forEach(p => box(...p)); const n = C.node(w.p[0]); L.push(`<path ${cl('w' + (w.key && w.key !== 'rl' ? ' ex' : ''), litN.has(n) || w.key)} ${tint(n)} d="M${w.p.map(p => P(...p)).join('L')}"/>`); if (!w.key) { dg(w.p[0]); dg(w.p.at(-1)); w.p.slice(1).forEach((b, i) => segs.push([w.p[i], b])); } });
  for (const e of C.el.filter(vis)) {
    if (e.k === 'O') {
      const [x, y] = e.p, on = litE.has(e.n); box(x, y - 1); box(x + 1.8, y + 1); L.push(`<path ${cl('op', on)} d="M${P(x, y - 1)}L${P(x + 1.8, y)}L${P(x, y + 1)}Z"/>`);
      X.push(`<text ${cl('pm', on)} x="${f(x + .24)}" y="${f(e.plus[1] + .13)}" text-anchor="middle">+</text><text ${cl('pm', on)} x="${f(x + .24)}" y="${f(e.minus[1] + .13)}" text-anchor="middle">−</text>`); dg(e.plus); dg(e.minus); dg(e.out); continue;
    }
    if (e.s) { const [x, y] = e.a; box(x - .2, y); dg(e.a); L.push(`<circle ${cl('tm', litE.has(e.n))} cx="${f(x)}" cy="${f(y)}" r="5"/>`); text(x - .25, y + .12, `${e.lab ? e.lab + ' = ' : ''}${shv(o.val?.[e.n] !== undefined ? o.val[e.n] + 'V' : e.v)}`, 'end', 'lb', litE.has(e.n)); continue; }
    const [ax, ay] = e.a, [bx, by] = e.b, len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len, on = litE.has(e.n), dead = off.includes(e.n);
    const h = e.k === 'R' ? .62 : e.k === 'B' ? .55 : .46, c = +(e.at || .5) * len, px = d => [ax + ux * d, ay + uy * d], [mx, my] = px(c); box(ax, ay); box(bx, by); if (h < .5) { box(mx - uy * h, my - ux * h); box(mx + uy * h, my + ux * h); } dg(e.a); dg(e.b);
    line(e.a, px(c - h), C.node(e.a)); line(px(c + h), e.b, C.node(e.b));
    if (on) L.unshift(`<path class="glow" d="M${P(...px(Math.max(0, c - h - .1)))}L${P(...px(Math.min(len, c + h + .1)))}"/>`);
    const rot = `transform="translate(${P(mx, my)}) rotate(${(Math.atan2(uy, ux) * 180 / Math.PI).toFixed(2)})"`, H = h * U;
    if (dead) { if (e.k === 'V') L.push(`<path class="dead" ${rot} d="M${-H},0H${H}"/>`); else L.push(`<g class="dead" ${rot}><circle cx="${-H}" r="4"/><circle cx="${H}" r="4"/></g>`); }
    else if (e.k === 'R') { const q = H / 6; let d = `M${-H},0`; for (let i = 0; i < 6; i++) d += `l${q / 2},${i % 2 ? 8 : -8}l${q},${i % 2 ? -16 : 16}l${q / 2},${i % 2 ? 8 : -8}`; L.push(`<path ${cl('r', on)} ${rot} d="${d}"/>`); }
    else if (e.k === 'B') L.push(`<rect ${cl('bx', on)} ${rot} x="${-H}" y="-9" width="${2 * H}" height="18" rx="4"/>`);
    else if (e.k === 'V' || e.k === 'I') L.push(`<circle ${cl('src', on)} cx="${f(mx)}" cy="${f(my)}" r="${H}"/>`);
    else L.push(`<path ${cl('src', on)} ${rot} d="M${-H},0L0,${-H}L${H},0L0,${H}Z"/>`);
    if (!dead && (e.k === 'V' || e.k === 'E')) { X.push(`<text ${cl('pm', on)} x="${f(mx - ux * .22)}" y="${f(my - uy * .22 + .13)}" text-anchor="middle">+</text><text ${cl('pm', on)} x="${f(mx + ux * .22)}" y="${f(my + uy * .22 + .13)}" text-anchor="middle">−</text>`); }
    if (!dead && (e.k === 'I' || e.k === 'G')) L.push(`<g ${cl('ar', on)} ${rot}><path d="M-12,0H5"/><path class="hd" d="M13,0L3,-5.5L3,5.5Z"/></g>`);
    /* labels */
    const vert = Math.abs(uy) > Math.abs(ux), diag = Math.abs(ux) > .1 && Math.abs(uy) > .1, side = e.side || (vert ? 'r' : 't'), w = h > .5 && e.k !== 'B' ? .34 : e.k === 'B' ? .34 : .6;
    const put = (sd, s, k, z = 0) => diag && (sd === 'r' || sd === 'l') ? (g => text(mx + g * Math.abs(uy) * .4, my + g * -ux * Math.sign(uy) * .5 + .13, s, sd === 'r' ? 'start' : 'end', k, on))(sd === 'r' ? 1 : -1) : sd === 'r' ? text(mx + w + z + (diag ? .12 : 0), my + .13, s, 'start', k, on) : sd === 'l' ? text(mx - w - z - (diag ? .12 : 0), my + .13, s, 'end', k, on) : sd === 't' ? text(mx, my - w - z + (k === 'pv' ? .05 : 0), s, 'middle', k, on) : text(mx, my + w + z + .26, s, 'middle', k, on);
    const label = dead ? e.k === 'V' ? 'short' : 'open' : o.val?.[e.n] !== undefined && e.unit ? shv(o.val[e.n] + e.unit) : e.lab ?? (e.k === 'B' ? '' : shv(e.v));
    if (label && !(e.k === 'B')) put(side, label, dead ? 'lb dd' : 'lb');
    const opp = { r: 'l', l: 'r', t: 'b', b: 't' };
    if (e.pm) { // + v −
      const s2 = e.k === 'B' ? side : e.ps || opp[side], g = .62, q = s2 === 'r' ? .42 : s2 === 'l' ? -.42 : 0, q2 = s2 === 't' ? -.38 : s2 === 'b' ? .5 : 0;
      const pp = (d, s) => X.push(`<text ${cl('pm2', on)} x="${f(mx + ux * d + q)}" y="${f(my + uy * d + q2 + (vert ? .13 : .04))}" text-anchor="middle">${s}</text>`); pp(-g - .1, '+'); pp(g + .1, '−'); put(s2, e.pm, 'pv', vert ? -.05 : 0); box(mx + q * 2, my + q2 * 1.2);
    }
    if (e.k === 'B' && e.i) { const sd = side, nx = sd === 'r' ? .42 : sd === 'l' ? -.42 : 0, ny = sd === 't' ? -.42 : sd === 'b' ? .42 : 0; L.push(`<g ${cl('ar cu', on)} transform="translate(${P(mx + nx, my + ny)}) rotate(${(Math.atan2(uy, ux) * 180 / Math.PI).toFixed(1)})"><path d="M-14,0H6"/><path class="hd" d="M14,0L4,-5L4,5Z"/></g>`); text(mx + nx * (vert ? 1.7 : 1), my + (vert ? .13 : ny * 1.55 + (sd === 'b' ? .22 : 0)), e.i, vert ? sd === 'r' ? 'start' : 'end' : 'middle', 'pv', on); }
    else if (e.i) { const d = Math.max(.32, (c - h) * .55), rv = e.ir ? -1 : 1, [qx, qy] = px(d); L.push(`<g ${cl('ar cu', on)} transform="translate(${P(qx, qy)}) rotate(${(Math.atan2(uy * rv, ux * rv) * 180 / Math.PI).toFixed(1)})"><path class="hd" d="M9,0L-5,-6L-5,6Z"/></g>`); const is = e.is || side; vert ? text(qx + (is === 'l' ? -.28 : .28), qy + .13, e.i, is === 'l' ? 'end' : 'start', 'pv', on) : text(qx, qy - .24, e.i, 'middle', 'pv', on); }
    if (o.flow) { const I = o.flow.I[e.n]; if (Math.abs(I) > 1e-9) { const s = Math.sign(I), [qx, qy] = px(Math.min(len - .2, c + h + (len - c - h) * .55)); L.push(`<g class="fl" transform="translate(${P(qx, qy)}) rotate(${(Math.atan2(uy * s, ux * s) * 180 / Math.PI).toFixed(1)})"><path d="M8,0L-6,-7L-6,7Z"/></g>`); } }
    if (o.tap) X.push(`<path class="tap" data-el="${e.n}" d="M${P(...px(Math.max(0, c - h - .2)))}L${P(...px(Math.min(len, c + h + .2)))}"/>`);
  }
  /* junction dots */
  Object.keys(deg).forEach(q => { const p = pt(q); let d = deg[q]; segs.forEach(([a, b]) => { if (pk(a) !== q && pk(b) !== q && Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) < 1e-6 && (p[0] - a[0]) * (p[0] - b[0]) + (p[1] - a[1]) * (p[1] - b[1]) < 0) d += 2; }); if (d > 2) L.push(`<circle ${cl('dt', litN.has(C.node(p)))} cx="${f(p[0])}" cy="${f(p[1])}" r="3.6"/>`); });
  C.g.forEach(({ p: [x, y] }) => { box(x, y + .75); L.push(`<path class="w" d="M${P(x, y)}v14m-13,0h26m-21,6h16m-12,6h8"/>`); });
  const off2 = { t: [0, -.3, 'middle'], b: [0, .5, 'middle'], l: [-.25, .13, 'end'], r: [.25, .13, 'start'], tl: [-.18, -.18, 'end'], tr: [.18, -.18, 'start'], bl: [-.18, .42, 'end'], br: [.18, .42, 'start'] };
  C.n.filter(vis).forEach(n => { const [dx, dy, an] = off2[n.d]; text(n.p[0] + dx, n.p[1] + dy, n.lab ?? n.n, an, 'nd', litN.has(C.node(n.p))); if (n.lab !== '') L.push(`<circle ${cl('dt', litN.has(C.node(n.p)))} cx="${f(n.p[0])}" cy="${f(n.p[1])}" r="4.4"/>`); });
  C.t.filter(vis).forEach(n => { const [dx, dy, an] = off2[n.d]; L.push(`<circle ${cl('tm', litN.has(C.node(n.p)))} cx="${f(n.p[0])}" cy="${f(n.p[1])}" r="5"/>`); box(n.p[0] + .15, n.p[1] + .15); if (n.lab !== '') text(n.p[0] + dx, n.p[1] + dy, n.lab ?? n.n, an, 'nd', litN.has(C.node(n.p))); });
  C.m.filter(vis).forEach(m => { box(m.p[0] - .5, m.p[1] - .5); box(m.p[0] + .5, m.p[1] + .5); const [x, y] = m.p, on = (st.m || []).includes(m.n), r = 21; L.push(`<g ${cl('ms', on)} transform="translate(${P(x, y)})"><path d="M${-r * .77},${r * .64}A${r},${r} 0 1 1 ${r * .77},${r * .64}"/><path class="hd" d="M${r * .77 - 7},${r * .64 + 6}l-1,-11l10,5z"/></g>`); text(x, y + .12, m.n, 'middle', 'pv', on); });
  C.l.filter(vis).forEach(l => text(l.p[0], l.p[1], l.s));
  C.a.filter(vis).forEach(a => { const ang = { r: 0, d: 90, l: 180, u: 270 }[a.d], [x, y] = a.p; L.push(`<g ${cl('ar cu', true)} transform="translate(${P(x, y)}) rotate(${ang})"><path class="hd" d="M9,0L-5,-6L-5,6Z"/></g>`); a.d === 'r' || a.d === 'l' ? text(x, y - .24, a.l, 'middle', 'pv') : text(x + .28, y + .13, a.l, 'start', 'pv'); });
  const m = .22, W = x1 - x0 + 2 * m, H = y1 - y0 + 2 * m;
  return `<svg class="ck${W > 9 ? ' wd' : ''}" viewBox="${f(x0 - m)} ${f(y0 - m)} ${f(W)} ${f(H)}" style="--w:${W.toFixed(2)};--h:${H.toFixed(2)}" ${o.alt ? `role="img" aria-label="${o.alt}"` : 'aria-hidden="true"'}>${L.join('')}${X.join('')}</svg>`;
}
/* "n:v_1 off:V1 x:sc" → state */
const state = s => { const o = {}; String(s || '').trim().split(/\s+/).filter(Boolean).forEach(q => { const j = q.indexOf(':'); if (j < 0) o[q] = 1; else o[q.slice(0, j)] = q.slice(j + 1).split(','); }); return o; };
