/* What the note pad gives to Math 3 and to AI: formulas you type, graphs of what you type, trees, tables and boards. pad.js uses this file. The circuit parts are in pad.js.
   The kinds here have names in small letters, so they are never taken for circuit parts */
const PADKITS = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), cv = document.createElement('canvas').getContext('2d'), n1 = v => +v.toFixed(1);
  let face = ''; const wide = (t, s) => { face ||= getComputedStyle(document.documentElement).getPropertyValue('--font').trim() || 'sans-serif'; cv.font = `500 ${s}px ${face}`; return cv.measureText(t).width; };

  /* ---------- formulas. A box is { w, u: height above the line, d: below it, s(x, y): the drawing with its line at y } ---------- */
  const word = (t, s) => ({ w: wide(t, s), u: s * .78, d: s * .24, s: (x, y) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="start" style="font-size:${n1(s)}px">${esc(t)}</text>` }), gap = w => ({ w, u: 0, d: 0, s: () => '' }), ln = (d, w = 1.6) => `<path d="${d}" style="stroke-width:${w}"/>`;
  const row = L => ({ w: L.reduce((a, b) => a + b.w, 0), u: Math.max(0, ...L.map(b => b.u)), d: Math.max(0, ...L.map(b => b.d)), s: (x, y) => { let h = ''; for (const b of L) { h += b.s(x, y); x += b.w; } return h; } });
  const frac = (n, d, s) => { const w = Math.max(n.w, d.w) + s * .4, m = s * .3, g = s * .16; return { w: w + s * .16, u: m + g + n.d + n.u, d: g + d.u + d.d - m, s: (x, y) => { x += s * .08; return n.s(x + (w - n.w) / 2, y - m - g - n.d) + ln(`M${n1(x)} ${n1(y - m)}h${n1(w)}`) + d.s(x + (w - d.w) / 2, y - m + g + d.u); } }; };
  const wrap = (b, s, l, r) => {                                                 // brackets as tall as what is inside
    if (b.u + b.d < s * 1.25) return row([word(l, s), b, word(r, s)]); const k = s * .36, side = (c, x, y) => { const t = y - b.u - 2, z = y + b.d + 2, a = n1(x + 3), e = n1(x + k - 2); if (c === '|') return ln(`M${n1(x + k / 2)} ${n1(t)}V${n1(z)}`); if (c === '(') return ln(`M${e} ${n1(t)}Q${n1(x - 2)} ${n1((t + z) / 2)} ${e} ${n1(z)}`); if (c === ')') return ln(`M${a} ${n1(t)}Q${n1(x + k + 2)} ${n1((t + z) / 2)} ${a} ${n1(z)}`); if (c === '[') return ln(`M${e} ${n1(t)}H${a}V${n1(z)}H${e}`); return ln(`M${a} ${n1(t)}H${e}V${n1(z)}H${a}`); };
    return { w: b.w + 2 * k, u: b.u + 3, d: b.d + 3, s: (x, y) => side(l, x, y) + b.s(x + k, y) + side(r, x + k + b.w, y) };
  };
  const root = (b, s) => { const k = s * .62; return { w: b.w + k + 4, u: b.u + 5, d: b.d, s: (x, y) => ln(`M${n1(x + 1)} ${n1(y - s * .3)}l${n1(k * .25)} -2L${n1(x + k * .6)} ${n1(y + b.d)}L${n1(x + k)} ${n1(y - b.u - 3)}H${n1(x + k + b.w + 3)}`) + b.s(x + k + 1, y) }; };
  const integral = (n, s, lo, hi) => { const g = s * .5, w0 = s * .62 + (n - 1) * g, sw = Math.max(lo ? lo.w - s * .14 : 0, hi ? hi.w : 0); return { w: w0 + sw + s * .12, u: s * 1.3 + (hi ? hi.u * .5 : 0), d: s * .75 + (lo ? lo.d + 2 : 0), s: (x, y) => { let h = ''; for (let i = 0; i < n; i++) { const X = x + i * g; h += ln(`M${n1(X + s * .6)} ${n1(y - s * 1.08)}C${n1(X + s * .42)} ${n1(y - s * 1.42)} ${n1(X + s * .33)} ${n1(y - s * .95)} ${n1(X + s * .31)} ${n1(y - s * .3)}S${n1(X + s * .2)} ${n1(y + s * .82)} ${n1(X + s * .02)} ${n1(y + s * .48)}`); } return h + (hi ? hi.s(x + w0, y - s * 1.02) : '') + (lo ? lo.s(x + w0 - s * .14, y + s * .72) : ''); } }; };
  const under = (b, lo, s) => { const w = Math.max(b.w, lo.w); return { w: w + s * .2, u: b.u, d: b.d + lo.u + lo.d + 1, s: (x, y) => b.s(x + (w - b.w) / 2, y) + lo.s(x + (w - lo.w) / 2, y + b.d + lo.u + 1) }; };
  const grid = (M, s) => {                                                       // rows of a determinant
    const n = Math.max(...M.map(r => r.length)), W = Array.from({ length: n }, (_, i) => Math.max(...M.map(r => r[i]?.w || 0))), g = s * .8, H = M.map(r => [Math.max(...r.map(b => b.u)), Math.max(...r.map(b => b.d))]), h = H.reduce((a, [u, d]) => a + u + d, 0) + (M.length - 1) * s * .4, w = W.reduce((a, b) => a + b, 0) + (n - 1) * g, u = h / 2 + s * .3;
    return { w, u, d: h - u, s: (x, y) => { let t = y - u, o = ''; M.forEach((r, j) => { let X = x; r.forEach((b, i) => { o += b.s(X + (W[i] - b.w) / 2, t + H[j][0]); X += W[i] + g; }); t += H[j][0] + H[j][1] + s * .4; }); return o; } };
  };
  const FN = ['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'ln', 'log', 'exp', 'max', 'min', 'MAX', 'MIN'], SIGN = { pi: 'π', theta: 'θ', lambda: 'λ', alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', phi: 'φ', omega: 'ω', mu: 'μ', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', epsilon: 'ε', inf: '∞', del: '∂', sum: '∑' }, OPS = { '<=': '≤', '>=': '≥', '!=': '≠', '->': '→', '=>': '⇒', '-': '−', '*': '·', '+-': '±' }, BIG = { int: 1, '∫': 1, iint: 2, '∬': 2, iiint: 3, '∭': 3 }, OP = /^(<=|>=|!=|->|=>|\+-|[-+=<>*−±≤≥≠≅→⇒·×÷∈,;:])$/;
  const split = t => {
    if (SIGN[t] || BIG[t] || FN.includes(t) || /^(sqrt|lim|det)$/.test(t)) return [t]; let m = t.match(/^del([A-Za-z])$/); if (m) return ['del', m[1]]; m = t.match(/^(.{0,2}?)(sin|cos|tan|ln)(.{0,2})$/); if (m) return [...m[1], m[2], ...m[3]]; return t.length > 3 ? [t] : [...t];
  };
  function lex(s) {
    const out = []; let m, run = 0; const re = /"([^"]*)"?|\s+|\d+(?:\.\d+)?|[A-Za-z]+|<=|>=|!=|->|=>|\+-|./gu;
    while ((m = re.exec(s))) { const t = m[0]; if (/^\s/.test(t)) { out.push({ ws: 1 }); continue; } if (m[1] !== undefined) { out.push({ t: m[1], q: 1 }); continue; } if (/^[A-Za-z]/.test(t)) { run++; split(t).forEach((x, i) => out.push({ t: x, word: t, run, i })); } else out.push({ t }); } return out;
  }
  const memo = new Map();
  function fm(src, size = 20) {
    const id = size + '|' + src; if (/[\u0600-\u06ff]/.test(src)) { const t = String(src).trim(), b = word(t, size); return { ...b, s: (x, y) => `<text x="${n1(x)}" y="${n1(y)}" style="font-size:${n1(size)}px;direction:rtl;text-anchor:end">${esc(t)}</text>` }; }   // Arabic letters join, so the words are drawn in one piece
    if (memo.has(id)) return memo.get(id); const K = lex(String(src)); let i = 0; const is = t => K[i] && !K[i].q && K[i].t === t, skip = () => { while (K[i]?.ws) i++; };
    const inner = (s, close) => { const b = line(s, close); if (K[i] && close.includes(K[i].t)) i++; return b; }, small = s => Math.max(11, s * .7);
    function script(s) {                                                         // what follows ^ or _ : a bracket, a number, or the whole word
      skip(); const z = small(s); if (is('(') || is('{')) { const c = K[i++].t === '(' ? ')' : '}'; return inner(z, c); } let L = []; if (is('-') || is('−')) { L.push(word('−', z)); i++; } const k = K[i]; if (!k) return row(L); if (k.run) { let t = ''; while (K[i]?.run === k.run) t += SIGN[K[i].t] || K[i].t, i++; L.push(word(t, z)); } else { L.push(word(SIGN[k.t] || k.t, z)); i++; } return row(L);
    }
    function scripts(b, s) {
      for (;;) { if (is("'") || is('′')) { i++; b = row([b, word('′', s)]); continue; } if (!is('^') && !is('_')) return b; let lo, hi; for (let n = 0; n < 2 && (is('^') || is('_')); n++) { if (K[i].t === '^' ? hi : lo) break; const up = K[i++].t === '^', x = script(s); if (up) hi = x; else lo = x; }
        const a = b, ru = Math.max(s * .36, a.u - s * .42), rd = Math.max(s * .2, a.d - s * .06); b = { w: a.w + Math.max(hi?.w || 0, lo?.w || 0) + 1.5, u: Math.max(a.u, hi ? ru + hi.u : 0), d: Math.max(a.d, lo ? rd + lo.d : 0), s: (x, y) => a.s(x, y) + (hi ? hi.s(x + a.w + 1, y - ru) : '') + (lo ? lo.s(x + a.w + 1, y + rd) : '') }; }
    }
    function atom(s) {                                                           // [box, box without its brackets]
      const k = K[i++]; if (k.q) return [word(k.t, s)]; const t = k.t;
      if (t === '(' || t === '[' || t === '{') { const c = { '(': ')', '[': ']', '{': '}' }[t], b = inner(s, c); return t === '{' ? [scripts(b, s)] : is('^') || is('_') || is("'") ? [scripts(wrap(b, s, t, c), s)] : [wrap(b, s, t, c), t === '(' ? b : undefined]; }
      if (t === 'sqrt' || t === '√') { skip(); if (!K[i]) return [root(word('', s), s)]; const [b, q] = atom(s); return [scripts(root(q || b, s), s)]; }
      if (BIG[t]) { let lo, hi; for (let n = 0; n < 2; n++) { if (is('_') && !lo) { i++; lo = script(s); } else if (is('^') && !hi) { i++; hi = script(s); } } return [integral(BIG[t], s, lo, hi)]; }
      if (t === 'lim') { const b = word('lim', s); if (!is('_')) return [b]; i++; return [under(b, script(s), s)]; }
      if (t === 'det') { skip(); if (!is('(')) return [word('det', s)]; i++; const M = [[]]; while (K[i] && !is(')')) { M.at(-1).push(line(s, ',;)')); if (is(';')) M.push([]); if (is(',') || is(';')) i++; } if (is(')')) i++; return [scripts(wrap(grid(M.map(r => r.length ? r : [word('', s)]), s), s, '|', '|'), s)]; }
      const f = FN.includes(t), b = scripts(word(SIGN[t] || t, s), s); return [f && K[i] && !K[i].ws && !is('(') && !is(')') ? row([b, gap(s * .18)]) : b];
    }
    function line(s, close = '') {
      const out = []; let run = [], bare; const flush = () => { if (run.length) out.push(...run); run = []; bare = undefined; }, stopped = () => !K[i] || (!K[i].q && close && close.includes(K[i].t));
      while (!stopped()) {
        const k = K[i]; if (k.ws) { skip(); if (is('/')) continue; flush(); if (out.length && K[i] && !stopped()) out.push(gap(s * .24)); continue; }
        if (!k.q && k.t === '/') { i++; skip(); const n = bare && run.length === 1 ? bare : row(run); let den = [], q; while (!stopped() && !K[i].ws && (K[i].q || (!OP.test(K[i].t) && K[i].t !== '/'))) { const [b, x] = atom(s); den.push(b); q = x; } if (den.length === 1 && q) den = [q]; run = [frac(run.length ? n : word('', s), den.length ? row(den) : word('', s), s)]; bare = undefined; continue; }
        if (!k.q && OP.test(k.t)) { flush(); i++; const t = OPS[k.t] || k.t, un = /^[−+±]$/.test(t) && !out.some(b => b.w && !b.op || b.op === 2), b = word(t, s), g = /^[,;:]$/.test(t) ? 0 : un ? 0 : t === '·' ? .18 : .26; if (!un) while (out.at(-1) && !out.at(-1).u) out.pop(); if (g && out.length) out.push(gap(s * g)); b.op = 1; out.push(b); if (g || /^[,;:]$/.test(t)) out.push(gap(s * (g || .3))); else if (un && K[i]?.ws) out.push(gap(s * .2)); if (/^[=<>≤≥≠⇒→(,;]$/.test(t)) out.forEach(x => { if (!x.op) x.op = 1; }); skip(); continue; }
        const [b, x] = atom(s); bare = run.length ? undefined : x; run.push(b);
      }
      flush(); return row(out);
    }
    let all = []; for (;;) { all.push(line(size)); if (!K[i]) break; i++; } let b = row(all); if (!b.u) b = { ...b, u: size * .78, d: size * .24 }; if (memo.size > 600) memo.clear(); memo.set(id, b); return b;
  }

  /* ---------- the same words as numbers, for the graph ---------- */
  const NUM = { pi: Math.PI, 'π': Math.PI, e: Math.E }, DO = { sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log, exp: Math.exp, sqrt: Math.sqrt, '√': Math.sqrt, abs: Math.abs }, ARC = { sin: Math.asin, cos: Math.acos, tan: Math.atan };
  function calc(src) {                                                           // gives f(x, y). Letters without a space belong together, as in the formulas: 1/2x is 1 over 2x
    const K = []; for (const m of src.matchAll(/\s+|\d+(?:\.\d+)?|\.\d+|[A-Za-z]+|./gu)) { let t = m[0]; if (/^\s/.test(t)) { K.push(' '); continue; } while (/^[A-Za-z]/.test(t)) { const w = ['sqrt', 'sin', 'cos', 'tan', 'exp', 'abs', 'log', 'ln', 'pi'].find(w => t.startsWith(w)) || t[0]; K.push(w); t = t.slice(w.length); } if (t) K.push(t); }
    let i = 0; const skip = () => { while (K[i] === ' ') i++; }, bad = () => { throw Error('?'); }, starts = t => t !== undefined && /^([\d.(|√π]|[A-Za-z])/.test(t);
    const sum = () => { skip(); let a = term(); for (;;) { skip(); const t = K[i]; if (t === '+' || t === '-') { i++; const p = a, q = term(); a = t === '+' ? (x, y) => p(x, y) + q(x, y) : (x, y) => p(x, y) - q(x, y); } else return a; } };
    const term = () => { let a = sign(); for (;;) { skip(); const t = K[i]; if (t === '*' || t === '/') { i++; const p = a, q = sign(); a = t === '*' ? (x, y) => p(x, y) * q(x, y) : (x, y) => p(x, y) / q(x, y); } else if (starts(t)) { const p = a, q = run(); a = (x, y) => p(x, y) * q(x, y); } else return a; } };
    const sign = () => { skip(); if (K[i] === '-') { i++; const a = sign(); return (x, y) => -a(x, y); } if (K[i] === '+') { i++; return sign(); } return run(); };
    const run = () => { if (!starts(K[i])) bad(); let a = power(); while (starts(K[i])) { const p = a, q = power(); a = (x, y) => p(x, y) * q(x, y); } return a; };
    const up = () => { skip(); if (K[i] === '-') { i++; const a = up(); return (x, y) => -a(x, y); } return power(); };
    const power = () => { const a = one(); if (K[i] !== '^') return a; i++; const b = up(); return (x, y) => a(x, y) ** b(x, y); };
    const one = () => {
      const t = K[i++]; if (/^[\d.]/.test(t)) { const v = +t; return () => v; } if (t === '(') { const a = sum(); skip(); if (K[i++] !== ')') bad(); return a; } if (t === 'x') return x => x; if (t === 'y') return (_, y) => y; if (t in NUM) { const v = NUM[t]; return () => v; }
      if (DO[t]) { let f = DO[t], n; if (K[i] === '^') { i++; skip(); if (K[i] === '-' && K[i + 1] === '1' && ARC[t]) { i += 2; f = ARC[t]; } else if (K[i] === '(' && K[i + 1] === '-' && K[i + 2] === '1' && K[i + 3] === ')' && ARC[t]) { i += 4; f = ARC[t]; } else n = one(); } skip(); if (!starts(K[i])) bad(); const a = K[i] === '(' ? one() : run(); return n ? (x, y) => f(a(x, y)) ** n(x, y) : (x, y) => f(a(x, y)); } return bad();
    };
    const a = sum(); skip(); if (i < K.length) bad(); return a;
  }
  const flat = s => s.replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/²/g, '^2').replace(/³/g, '^3').replace(/≤/g, '<=').replace(/≥/g, '>=');
  function rules(v) {
    return String(v || '').split(/[;\n]/).map(s => s.trim()).filter(Boolean).slice(0, 6).map(s => { const m = flat(s).match(/^(.*?)(<=|>=|<|>|=)(.*)$/); try { if (!m) { if (/y/.test(s)) return { s }; const f = calc(flat(s)); return { s: 'y = ' + s, op: '=', f: (x, y) => y - f(x, y) }; } const a = calc(m[1]), b = calc(m[3]); return { s, op: m[2], f: (x, y) => a(x, y) - b(x, y) }; } catch { return { s }; } });
  }
  const HALF = 140, plots = new Map();
  function plot(v, r) {                                                          // the lines of every rule, and the part of the paper that obeys all the < and > ones
    const id = r + '|' + v; if (plots.has(id)) return plots.get(id); const R = rules(v), n = 112, h = 2 * HALF / n, V = i => (i / n * 2 - 1) * r + r * .00137, X = i => n1(i * h - HALF), curves = R.map(q => {
      if (!q.f) return null; const F = new Float64Array((n + 1) ** 2); for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) F[j * (n + 1) + i] = q.f(V(i), -V(j)); const at = new Map(), link = new Map();
      const cross = (key, x0, y0, x1, y1, f0, f1) => { if (!Number.isFinite(f0) || !Number.isFinite(f1) || (f0 > 0) === (f1 > 0)) return null; if (!at.has(key)) { let a = 0, b = 1, fa = f0; for (let t = 0; t < 12; t++) { const m = (a + b) / 2, fm2 = q.f(x0 + (x1 - x0) * m, y0 + (y1 - y0) * m); if ((fm2 > 0) === (fa > 0)) a = m; else b = m; } const m = (a + b) / 2; at.set(key, Math.abs(q.f(x0 + (x1 - x0) * m, y0 + (y1 - y0) * m)) > Math.max(Math.abs(f0), Math.abs(f1)) ? null : [(x0 + (x1 - x0) * m) / r * HALF, -(y0 + (y1 - y0) * m) / r * HALF]); } return at.get(key) ? key : null; };   // a jump like 1 over x is not a line
      const N = n + 1, seg = (a, b) => { (link.get(a) || link.set(a, []).get(a)).push(b); (link.get(b) || link.set(b, []).get(b)).push(a); };
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * N + i, a = F[k], b = F[k + 1], c = F[k + N + 1], d = F[k + N], x0 = V(i), x1 = V(i + 1), y0 = -V(j), y1 = -V(j + 1), E = [cross('h' + k, x0, y0, x1, y0, a, b), cross('v' + (k + 1), x1, y0, x1, y1, b, c), cross('h' + (k + N), x0, y1, x1, y1, d, c), cross('v' + k, x0, y0, x0, y1, a, d)].filter(Boolean); if (E.length === 2) seg(...E); else if (E.length === 4) { const mid = q.f((x0 + x1) / 2, (y0 + y1) / 2) > 0; if (mid === (a > 0)) { seg(E[0], E[1]); seg(E[2], E[3]); } else { seg(E[0], E[3]); seg(E[1], E[2]); } } }
      let d = ''; const used = new Set(), go = s => { let k = s, w = ''; for (;;) { const p = at.get(k); w += `${w ? 'L' : 'M'}${n1(p[0])} ${n1(p[1])}`; used.add(k); const nx = link.get(k).find(z => !used.has(z)); if (!nx) { if (k !== s && link.get(k).includes(s) && link.get(k).length > 1 && w.length > 30) w += 'Z'; return w; } k = nx; } }; for (const [k, L] of link) if (L.length === 1 && !used.has(k)) d += go(k); for (const k of link.keys()) if (!used.has(k)) d += go(k); return { d, F };
    });
    let area = ''; const U = R.map((q, i) => [q, curves[i]]).filter(([q, c]) => c && q.op !== '='); if (U.length) for (let j = 0; j < n; j++) { let s = -1; for (let i = 0; i <= n; i++) { const x = (V(i) + V(i + 1)) / 2, y = -(V(j) + V(j + 1)) / 2, on = i < n && U.every(([q]) => { const f = q.f(x, y); return q.op[0] === '<' ? f <= 0 : f >= 0; }); if (on && s < 0) s = i; if (!on && s >= 0) { area += `M${X(s)} ${X(j)}H${X(i)}v${n1(h + .3)}H${X(s)}Z`; s = -1; } } }
    const out = { R, curves, area }; if (plots.size > 60) plots.clear(); plots.set(id, out); return out;
  }

  /* ---------- how the parts look. o.a is where a part stands, o.b its other end ---------- */
  const HUE = ['var(--pad-b)', 'var(--pad-r)', 'var(--pad-g)', 'currentColor'], label = (t, x, y, an = 'middle', s = 17) => { const b = fm(t, s); return b.s(x - (an === 'middle' ? b.w / 2 : an === 'end' ? b.w : 0), y); }, cap = o => fm(o.v || '', 17), head = (x, y, ux, uy, s = 10) => `<path class="hd" d="M${n1(x)} ${n1(y)}L${n1(x - ux * s - uy * s * .5)} ${n1(y - uy * s + ux * s * .5)}L${n1(x - ux * s + uy * s * .5)} ${n1(y - uy * s - ux * s * .5)}Z"/>`;
  const names = (o, n) => { const L = String(o.v || '').split(/[\s,]+/).filter(Boolean); return Array.from({ length: n }, (_, i) => L[i] || ''); }, ray = o => { const dx = o.b[0] - o.a[0], dy = o.b[1] - o.a[1], len = Math.hypot(dx, dy) || 1; return { len, ux: dx / len, uy: dy / len }; };
  const nodeText = o => { const m = String(o.v || '').trim().match(/^(\S+)\s+(.+)$/); return m && !o.n ? [m[1], m[2]] : [String(o.v || '').trim(), '']; }, R0 = o => o.n ? 15 : Math.max(20, wide(nodeText(o)[0], 17) / 2 + 9);
  const mid = o => { const { ux, uy } = ray(o), b = cap(o), g = 9 + Math.abs(uy) * b.w / 2 + Math.abs(ux) * b.u * .4, s = ux > .02 || (Math.abs(ux) <= .02 && uy < 0) ? 1 : -1; return [(o.a[0] + o.b[0]) / 2 + uy * g * s, (o.a[1] + o.b[1]) / 2 - ux * g * s + b.u * .42]; };
  const LEG = 26, COLS = o => { const M = [o.h, ...o.r]; return o.h.map((_, i) => Math.max(o.h.length > 3 ? 64 : 84, ...M.map(r => fm(r[i] || '', 17).w + 22))); }, ROWS = o => [o.h, ...o.r].map(r => Math.max(34, ...r.map(t => { const b = fm(t || '', 17); return b.u + b.d + 14; }))), sum = (L, n = L.length) => L.slice(0, n).reduce((a, b) => a + b, 0), CELL = 36;
  const tiles = o => { const t = String(o.v || '').replace(/[\s,/|]/g, ''); return Array.from({ length: 9 }, (_, i) => /[_.0-]/.test(t[i] || '_') ? '' : t[i]); };
  const line2 = o => { const { len, ux, uy } = ray(o), [p, q] = o.tr || [0, 0]; return { x0: o.a[0] + ux * p, y0: o.a[1] + uy * p, x1: o.b[0] - ux * q, y1: o.b[1] - uy * q, ux, uy, len }; };
  const DRAW = {
    fx: o => { const b = fm(o.v || ' '); return b.s(o.a[0], o.a[1] + b.u); },
    pt: o => `<circle class="hd" cx="${o.a[0]}" cy="${o.a[1]}" r="4.5"/>` + (o.v ? label(o.v, o.a[0] + 10, o.a[1] - 8, 'start') : ''),
    arrow: o => { const L = line2(o); return `<path d="M${n1(L.x0)} ${n1(L.y0)}L${n1(L.x1 - L.ux * 5)} ${n1(L.y1 - L.uy * 5)}"/>` + head(L.x1, L.y1, L.ux, L.uy, 11) + (o.v ? label(o.v, ...mid(o)) : ''); },
    edge: o => { const L = line2(o); return `<path ${o.s ? 'stroke-dasharray="7 6"' : ''} d="M${n1(L.x0)} ${n1(L.y0)}L${n1(L.x1)} ${n1(L.y1)}"/>` + (o.v ? label(o.v, ...mid(o)) : ''); },
    circ: o => { const r = Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]); return `<circle cx="${o.a[0]}" cy="${o.a[1]}" r="${n1(r)}" ${o.s ? 'stroke-dasharray="7 6"' : ''}/>` + (o.v ? label(o.v, o.a[0] + r * .71 + 6, o.a[1] - r * .71 - 4, 'start') : ''); },
    axes: o => { const [x, y] = o.a, [p, q] = names(o, 2); return `<path d="M${x - 110} ${y}H${x + 112}M${x} ${y + 110}V${y - 112}"/>` + head(x + 120, y, 1, 0) + head(x, y - 120, 0, -1) + label(p, x + 126, y + 6, 'start') + label(q, x + 10, y - 112, 'start'); },
    axes3: o => { const [x, y] = o.a, [p, q, r] = names(o, 3), s = .707; return `<path d="M${x} ${y}V${y - 122}M${x} ${y}H${x + 132}M${x} ${y}l-78 78"/>` + head(x, y - 130, 0, -1) + head(x + 140, y, 1, 0) + head(x - 84, y + 84, -s, s) + label(p, x - 92, y + 88, 'end') + label(q, x + 146, y + 6, 'start') + label(r, x + 10, y - 122, 'start'); },
    node: o => {
      const [x, y] = o.a, r = R0(o), [t, side] = nodeText(o), c = t ? label(t, x, y + 6.2) : ''; if (o.n) return c;
      return `<circle cx="${x}" cy="${y}" r="${n1(r)}" style="${o.m ? 'fill:currentColor;fill-opacity:.24' : 'fill:var(--paper)'}"/>` + (o.g ? `<circle cx="${x}" cy="${y}" r="${n1(r - 4)}"/>` : '') + c + (side ? label(side, x + r + 5, y - 6, 'start', 15) : '');
    },
    graph: o => {
      const [x, y] = o.a, r = o.r || 5, st = r <= 6 ? 1 : r <= 12 ? 2 : 5, k = HALF / r, P = plot(o.v, r); let t = '', h = `<path style="stroke-width:1.5" d="M${x - HALF} ${y}H${x + HALF + 8}M${x} ${y + HALF}V${y - HALF - 8}`; const num = (v, X, Y, an) => { t += `<text x="${n1(X)}" y="${n1(Y)}" text-anchor="${an}" style="font-size:12px">${String(v).replace('-', '−')}</text>`; };
      for (let i = st; i < r + .01; i += st) for (const s of [1, -1]) { h += `M${n1(x + s * i * k)} ${y - 3}v6M${x - 3} ${n1(y + s * i * k)}h6`; num(s * i, x + s * i * k, y + 16, 'middle'); num(s * i, x - 7, y - s * i * k + 4, 'end'); } h += '"/>' + head(x + HALF + 15, y, 1, 0, 9) + head(x, y - HALF - 15, 0, -1, 9) + t + label('x', x + HALF + 18, y + 5, 'start') + label('y', x + 9, y - HALF - 6, 'start');
      let g = ''; if (P.area) g += `<path d="${P.area}" style="stroke:none;fill:var(--pad-b);fill-opacity:.2"/>`; P.curves.forEach((c, i) => { if (c?.d) g += `<path d="${c.d}" style="stroke:${HUE[i % 4]};stroke-width:2.4" ${/^[<>]$/.test(P.R[i].op) ? 'stroke-dasharray="7 6"' : ''}/>`; }); h += `<g transform="translate(${x} ${y})">${g}</g>`;
      let Y = y + HALF + LEG; P.R.forEach((q, i) => { const b = fm(q.s, 17); h += `<g style="color:${q.f ? HUE[i % 4] : 'inherit'}">${b.s(x - HALF, Y + b.u - 8)}${q.f ? '' : label('"cannot draw this one"', x - HALF + b.w + 14, Y + b.u - 8, 'start', 14)}</g>`; Y += b.u + b.d + 6; }); return h;
    },
    tab: o => { const [x, y] = o.a, W = COLS(o), H = ROWS(o), w = sum(W), h = sum(H); let p = `<rect x="${x}" y="${y}" width="${n1(w)}" height="${n1(H[0])}" rx="6" style="fill:currentColor;fill-opacity:.1"/><path style="stroke-width:1.5" d="M${x} ${y}h${n1(w)}v${n1(h)}h${n1(-w)}Z`; for (let i = 1; i < W.length; i++) p += `M${n1(x + sum(W, i))} ${y}v${n1(h)}`; for (let i = 1; i < H.length; i++) p += `M${x} ${n1(y + sum(H, i))}h${n1(w)}`; p += '"/>'; [o.h, ...o.r].forEach((r, j) => r.forEach((t, i) => { if (!t) return; const b = fm(t, 17), T = y + sum(H, j); p += b.s(j ? x + sum(W, i) + 11 : x + sum(W, i) + (W[i] - b.w) / 2, T + (H[j] - b.u - b.d) / 2 + b.u); })); return p; },
    board: o => { const [x, y] = o.a; let h = `<path d="M${x} ${y}h${3 * CELL}v${3 * CELL}h${-3 * CELL}ZM${x + CELL} ${y}v${3 * CELL}M${x + 2 * CELL} ${y}v${3 * CELL}M${x} ${y + CELL}h${3 * CELL}M${x} ${y + 2 * CELL}h${3 * CELL}"/>`; tiles(o).forEach((t, i) => { if (t) h += label(t.toUpperCase(), x + (i % 3 + .5) * CELL, y + (Math.floor(i / 3) + .5) * CELL + 7, 'middle', 20); }); return h; }
  };
  const both = (A, B) => [Math.min(A[0], B[0]), Math.min(A[1], B[1]), Math.max(A[2], B[2]), Math.max(A[3], B[3])], at = (t, x, y, an = 'middle', s = 17) => { const b = fm(t, s), l = x - (an === 'middle' ? b.w / 2 : an === 'end' ? b.w : 0); return [l, y - b.u, l + b.w, y + b.d]; }, two = (o, r) => [Math.min(o.a[0], o.b[0]) - r, Math.min(o.a[1], o.b[1]) - r, Math.max(o.a[0], o.b[0]) + r, Math.max(o.a[1], o.b[1]) + r];
  const BOX = {
    fx: o => { const b = fm(o.v || ' '); return [o.a[0], o.a[1], o.a[0] + Math.max(24, b.w), o.a[1] + b.u + b.d]; }, pt: o => { const [x, y] = o.a, B = [x - 7, y - 7, x + 7, y + 7]; return o.v ? both(B, at(o.v, x + 10, y - 8, 'start')) : B; },
    arrow: o => o.v ? both(two(o, 6), at(o.v, ...mid(o))) : two(o, 6), edge: o => o.v ? both(two(o, 3), at(o.v, ...mid(o))) : two(o, 3),
    circ: o => { const [x, y] = o.a, r = Math.hypot(o.b[0] - x, o.b[1] - y), B = [x - r, y - r, x + r, y + r]; return o.v ? both(B, at(o.v, x + r * .71 + 6, y - r * .71 - 4, 'start')) : B; }, axes: ({ a: [x, y] }) => [x - 112, y - 128, x + 140, y + 112], axes3: ({ a: [x, y] }) => [x - 106, y - 138, x + 160, y + 96],
    node: o => { const [x, y] = o.a, r = R0(o), s = nodeText(o)[1], B = [x - r, y - r, x + r, y + r]; return s ? both(B, at(s, x + r + 5, y - 6, 'start', 15)) : B; }, graph: o => { const [x, y] = o.a; let h = HALF + LEG - 8, w = HALF; for (const q of rules(o.v)) { const b = fm(q.s, 17); h += b.u + b.d + 6; w = Math.max(w, b.w - HALF); } return [x - HALF - 4, y - HALF - 20, x + w + 30, y + h]; },
    tab: o => [o.a[0], o.a[1], o.a[0] + sum(COLS(o)), o.a[1] + sum(ROWS(o))], board: ({ a: [x, y] }) => [x, y, x + 3 * CELL, y + 3 * CELL]
  };
  const inside = (B, x, y, d = 4) => x > B[0] - d && y > B[1] - d && x < B[2] + d && y < B[3] + d, seg = (x, y, ax, ay, bx, by) => { const q = (bx - ax) ** 2 + (by - ay) ** 2, t = q ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / q)) : 0; return Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y); };
  function hit(o, x, y, d) {
    const [a, b] = o.a; if (o.k === 'node') return Math.hypot(x - a, y - b) < R0(o) + 3 || inside(BOX.node(o), x, y, 0); if (o.k === 'edge' || o.k === 'arrow') return seg(x, y, ...o.a, ...o.b) < d || !!(o.v && inside(at(o.v, ...mid(o)), x, y, 5));
    if (o.k === 'circ') { const r = Math.hypot(o.b[0] - a, o.b[1] - b); return Math.abs(Math.hypot(x - a, y - b) - r) < d || !!(o.v && inside(at(o.v, a + r * .71 + 6, b - r * .71 - 4, 'start'), x, y)); } if (o.k === 'axes') return seg(x, y, a - 110, b, a + 120, b) < d || seg(x, y, a, b + 110, a, b - 120) < d; if (o.k === 'axes3') return seg(x, y, a, b, a, b - 130) < d || seg(x, y, a, b, a + 140, b) < d || seg(x, y, a, b, a - 84, b + 84) < d;
    return inside(BOX[o.k](o), x, y);
  }
  const place = o => o.k === 'node' ? [o.a[0], o.a[1] + 6, 'middle'] : o.k === 'pt' ? [o.a[0] + 10, o.a[1] - 8, 'start'] : o.k === 'circ' ? [o.a[0] + Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]) * .71 + 6, o.a[1] - Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]) * .71 - 4, 'start'] : o.b ? [...mid(o), 'middle'] : o.k === 'graph' ? [o.a[0] - HALF, o.a[1] + HALF + LEG + 8, 'start'] : o.k === 'fx' ? [o.a[0], o.a[1] + fm(o.v || ' ').u, 'start'] : o.k === 'axes' ? [o.a[0] + 40, o.a[1] - 100, 'start'] : [o.a[0], o.a[1] + 19, 'start'];
  const cell = (o, x, y) => { const W = COLS(o), H = ROWS(o); let c = 0, r = 0; while (c < W.length - 1 && x > o.a[0] + sum(W, c + 1)) c++; while (r < H.length - 1 && y > o.a[1] + sum(H, r + 1)) r++; return [r - 1, c]; }, cellBox = (o, r, c) => [o.a[0] + sum(COLS(o), c), o.a[1] + sum(ROWS(o), r + 1), COLS(o)[c], ROWS(o)[r + 1]];

  /* ---------- the tools of each subject: name, hint for its label, unit, length when you only click ---------- */
  const FX = ['Formula', 'dz/dx = 2x'], TREE = (v, L) => ({ tree: [v, L] });
  const SUBJECTS = {
    math: { name: 'Math 3', key: 'padmath', sub: 'Math tools',
      kit: { fx: FX, graph: ['Graph: type y = x^2 or x^2 + y^2 < 4', 'y = x^2'], axes: ['Axes', 'x y'], axes3: ['Axes in space', 'x y z'], circ: ['Circle', 'r = 2', '', 60], edge: ['Line, solid or dashed', 'y = x', '', 96], arrow: ['Arrow', 'dx', '', 72], pt: ['Point', '(1, 2)'], node: ['Letter of a chain rule tree', 'x'] }, extra: { shade: 'Shade: draw around a region' },
      keys: { fx: 'F', graph: 'G', axes: 'X', axes3: 'Z', circ: 'C', edge: 'D', arrow: 'W', pt: 'N', node: 'K', shade: 'S' },
      say: [['F', 'Formula. Type 1/x, x^2, u_x, sqrt(x), int_0^1, lim_(x->0), dz/dx'], ['G', 'Graph. Type y = x^2, or x^2 + y^2 < 4 for a region. Write ; between two'], ['X, Z', 'Axes, axes in space'], ['C', 'Circle: drag from its centre'], ['D', 'Line, solid or dashed'], ['W', 'Arrow'], ['N', 'Point'], ['S', 'Shade: draw around a region'], ['K', 'Letter of a chain rule tree. Tab adds a branch']],
      signs: [['a over b', '()/()', 1, 'frac'], ['√', 'sqrt()', 5], ['xⁿ', '^()', 2], ['xₙ', '_()', 2], ['∂', '∂'], ['∂ over ∂', '∂z/∂x', 0, 'pd'], ['∫', 'int_()^() ', 5], ['∬', 'iint '], ['∭', 'iiint '], ['lim', 'lim_(x->0) '], ['|  |', 'det(u_x, u_y; v_x, v_y)'], ['π', 'π'], ['θ', 'θ'], ['λ', 'λ'], ['Δ', 'Δ'], ['∞', '∞'], ['±', '±'], ['≤', '≤'], ['≥', '≥'], ['≠', '≠'], ['→', '→'], ['⇒', '⇒']],
      ready: [
        ['Total derivative', ['dz/dt = ∂z/∂x dx/dt + ∂z/∂y dy/dt', TREE('z', [['x', 't'], ['y', 't']])]], ['Chain rule', ['∂z/∂x = ∂z/∂u ∂u/∂x + ∂z/∂v ∂v/∂x', '∂z/∂y = ∂z/∂u ∂u/∂y + ∂z/∂v ∂v/∂y', TREE('z', [['u', 'x', 'y'], ['v', 'x', 'y']])]],
        ['Jacobian', ['J = ∂(u, v)/∂(x, y) = det(u_x, u_y; v_x, v_y) = u_x v_y - u_y v_x', 'J J\' = 1']], ['Dependent or independent', ['J = 0 => "functionally dependent"', 'J ≠ 0 => "functionally independent"']],
        ['Maximum and minimum', ['f_x = 0 , f_y = 0', 'Δ = f_xx f_yy - (f_xy)^2', { tab: [['Δ', 'f_xx', 'The point is'], ['> 0', '< 0', 'Maximum'], ['> 0', '> 0', 'Minimum'], ['< 0', 'any', 'Saddle point'], ['= 0', 'any', 'The test fails']] }]],
        ['Taylor’s series', ['f(x, y) = f(a, b)', '+ f_x (a, b)(x - a) + f_y (a, b)(y - b)', '+ 1/2 f_xx (a, b)(x - a)^2 + f_xy (a, b)(x - a)(y - b)', '+ 1/2 f_yy (a, b)(y - b)^2 + …']], ['Double integral', ['int_a^b int_c^d f(x, y) dy dx', '= int_a^b [int_c^d f(x, y) dy] dx']], ['Triple integral', ['int_(x_1)^(x_2) int_(y_1)^(y_2) int_(z_1)^(z_2) f dz dy dx']],
        ['Separation of variables', ['dy/dx = f(x) · f(y)', 'int dy/f(y) = int f(x) dx']], ['Exact equation', ['∂M/∂y = ∂N/∂x => "exact"', 'int M dx + int N dy = c', '"First: y constant. Second: only the terms free from x"']],
        ['Linear, from the roots', [{ tab: [['Roots of the A.E', 'y_c'], ['Real and different', 'c_1 e^(m_1 x) + c_2 e^(m_2 x)'], ['Two equal', '(c_1 + c_2 x) e^(m_1 x)']] }]], ['Inverse functions', ['d/dx sin^-1 x = 1/sqrt(1 - x^2)', 'd/dx cos^-1 x = (-1)/sqrt(1 - x^2)', 'd/dx tan^-1 x = 1/(1 + x^2)']], ['Limit does not exist', ['"Put" y = mx', '"If the answer still has m, the limit does not exist"']]] },
    ai: { name: 'AI', key: 'padai', sub: 'AI tools',
      kit: { node: ['Node. It takes the next letter', 'A'], edge: ['Line between two nodes', '5', '', 96], arrow: ['Arrow between two nodes', '5', '', 96], tab: ['Table: Open, Close, X', 'B5, C4'], board: ['Puzzle board: type 283164705 or XO_', '283164705'], fx: ['Formula', 'f(N) = g(N) + h(N)'] }, extra: {},
      keys: { node: 'N', edge: 'D', arrow: 'W', tab: 'G', board: 'B', fx: 'F' },
      say: [['N', 'Node. It takes the next letter. Write A 5 to put h = 5 beside it'], ['D', 'Line: drag from node to node. Drag to empty paper: a new node'], ['W', 'Arrow'], ['Tab', 'On a selected node: add a child, and the tree arranges itself'], ['G', 'Table. Enter or Tab: next cell'], ['B', 'Board of 9: 8-puzzle or XO'], ['F', 'Formula']],
      signs: [['a over b', '()/()', 1, 'frac'], ['xⁿ', '^()', 2], ['xₙ', '_()', 2], ['√', 'sqrt()', 5], ['α', 'α'], ['β', 'β'], ['∞', '∞'], ['Σ', 'Σ'], ['≤', '≤'], ['≥', '≥'], ['≠', '≠'], ['→', '→'], ['⇒', '⇒']],
      ready: [
        ['Open, Close, X table', [{ tab: [['Open', 'Close', 'X'], ['', '', ''], ['', '', ''], ['', '', '']] }]], ['Iteration, X, open, closed', [{ tab: [['Iteration #', 'X', 'open', 'closed'], ['', '', '', ''], ['', '', '', ''], ['', '', '', '']] }]], ['Backtrack: CS, SL, NSL, DE', [{ tab: [['Iteration #', 'CS', 'SL', 'NSL', 'DE'], ['0', '', '[ ]', '[ ]', '[ ]'], ['1', '', '', '', ''], ['2', '', '', '', '']] }]], ['Uniform cost: Nodes List, X', [{ tab: [['Nodes List', 'X'], ['', ''], ['', ''], ['', '']] }]],
        ['Tree with 3 levels', [TREE('A', [['B', 'D', 'E'], ['C', 'F', 'G']])]], ['Game tree: MAX and MIN', [{ game: 1 }]], ['Greedy', ['f(N) = h(N)']], ['With the cost', ['f(N) = g(N) + h(N)', '"g(N): cost from the start. h(N): guess to the goal"']], ['Nodes at level d', ['"number of nodes at level d" = b^d']]] },
    rights: { name: 'Rights', key: 'padrights', sub: 'Human Rights tools',
      kit: { tab: ['Table: السنة, الإعلان', '1215, المجنا كارتا'], arrow: ['Arrow', '', '', 96], edge: ['Line', '', '', 96] }, extra: {}, keys: { tab: 'G', arrow: 'W', edge: 'D' },
      say: [['G', 'Table. Enter or Tab: next cell'], ['W', 'Arrow'], ['D', 'Line']], signs: [['«»', '«»', 1], ['→', '→'], ['=', '=']],
      ready: [['الإعلانات بالتواريخ', [{ tab: [['السنة', 'الإعلان'], ['1215', 'المجنا كارتا'], ['1628', 'عريضة الحقوق'], ['1679', 'الهيبياس كوربس'], ['1776', 'إعلان فرجينيا'], ['1791', 'شرعة الحقوق، أمريكا'], ['1798', 'حقوق الإنسان، فرنسا']] }]], ['الأجيال', [{ tab: [['الحقوق', 'الجيل'], ['المدنية والسياسية', 'الأول'], ['الاقتصادية والاجتماعية', 'الثاني'], ['البيئية والتنمية', 'الثالث']] }]]] }
  };
  /* Measurements uses the circuit parts of pad.js and adds a formula, a table and the laws of the course */
  const MEASURE = { name: 'Measure', key: 'padmeasure', sub: 'Circuit parts and laws',
    kit: { fx: ['Formula', 'R_sh = R_m/(n - 1)'], tab: ['Table: t (ms), V, cm', '0, 0, 0'] }, keys: { fx: 'K', tab: 'Y' },
    signs: [['a over b', '()/()', 1, 'frac'], ['xⁿ', '^()', 2], ['xₙ', '_()', 2], ['√', 'sqrt()', 5], ['Ω', 'Ω'], ['μ', 'μ'], ['ω', 'ω'], ['θ', 'θ'], ['°', '°'], ['π', 'π'], ['×', '×'], ['±', '±'], ['∞', '∞'], ['⇒', '⇒']],
    ready: [
      ['Limiting error', ['Δ = "accuracy" × "full scale"', '"error" = Δ/"reading" × 100']], ['Standard deviation', ['d_n = x_n - x_avg', 'D = (|d_1| + |d_2| + … + |d_n|)/n', 'S = sqrt((d_1^2 + d_2^2 + … + d_n^2)/(n - 1))']], ['PMMC', ['B I L N D = K θ']],
      ['Ammeter shunt', ['n = I/I_m', 'R_sh = R_m/(n - 1)']], ['Ayrton shunt', ['n = I_1/I_m , R_sh = R_m/(n - 1)', 'R_c = I_m (R_sh + R_m) 1/I_3', 'R_b = I_m (R_sh + R_m)(1/I_2 - 1/I_3)', 'R_a = R_sh - (R_b + R_c)']], ['Voltmeter', ['v_m = I_m R_m , m = V/v_m', 'R_s = (m - 1) R_m', 'S = 1/I_m']],
      ['Series ohmmeter', ['R_sh = (I_m R_m R_h)/(E - I_m R_h)', 'R_se = R_h - (I_m R_m R_h)/E']], ['AC voltmeter', ['I_p = I_FSD/0.636 , V_p = V_rms/0.707', 'R_s = (V_p - 2 V_F)/I_p - R_m']],
      ['Maxwell bridge', ['R_x = (R_2 R_3)/R_1 , L_x = R_2 R_3 C_1', 'Q = ω R_1 C_1']], ['Hay bridge', ['R_x = (ω^2 R_1 R_2 R_3 C_1^2)/(1 + ω^2 R_1^2 C_1^2)', 'L_x = (R_2 R_3 C_1)/(1 + ω^2 R_1^2 C_1^2)', 'Q = 1/(ω R_1 C_1)']],
      ['CRT table', [{ tab: [['Point', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ['t (ms)', '', '', '', '', '', '', '', '', ''], ['Vertical (cm)', '', '', '', '', '', '', '', '', ''], ['Horizontal (cm)', '', '', '', '', '', '', '', '', '']] }]], ['Lissajous', ['f_v/f_h = "peaks on the top"/"peaks on the right side"', 'sin θ = Y_1/Y_2']]] };
  const ICON = {
    fx: '<path d="M4 12h16M9 3l6 6M15 3 9 9M9 15l3 3.500 3 -3.500M12 18.500V22"/>', kit2: '<path d="M4 4h6v6H4ZM14 14h6v6h-6ZM17 4l3.500 6h-7ZM7 14a3 3 0 1 0 .01 0"/>', graph: '<path d="M4 3v17h17"/><path d="M6 6c3 14 9 14 13 -1"/>', axes: '<path d="M2 14h19M8 21V3M18.500 11.500 21 14l-2.500 2.500M5.500 5.500 8 3l2.500 2.500"/>', axes3: '<path d="M10 14V3M10 14h11M10 14l-7 7M8 5l2-2 2 2M19 12l2 2-2 2"/>', circ: '<circle cx="12" cy="12" r="8.500"/><path d="M12 12h.01"/>', edge: '<path d="M4 20 20 4" stroke-dasharray="4 4"/>', arrow: '<path d="M4 20 19 5M10 4.500h9.500V14"/>', pt: '<circle cx="12" cy="12" r="3.200" fill="currentColor"/>', shade: '<path d="M4 9c2-6 13-7 16-1s-1 12-8 12S2 15 4 9ZM7 17 17 6M5 12l6-7M12 19l8-9"/>',
    node: '<circle cx="12" cy="12" r="8.500"/><path d="m9 16 3-8 3 8M10 13.500h4"/>', tab: '<path d="M3 5h18v14H3ZM3 10h18M9 5v14M15 5v14"/>', board: '<path d="M4 4h16v16H4ZM4 9.300h16M4 14.700h16M9.300 4v16M14.700 4v16"/>'
  };
  const AI_EDGE = '<path d="M7.500 16.500 16.500 7.500"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="5" r="3"/>';
  return { SUBJECTS, MEASURE, ICON, AI_EDGE, DRAW, BOX, hit, place, cell, cellBox, fm, rules, R: R0, forget: () => { memo.clear(); }, has: k => !!DRAW[k] };
})();
