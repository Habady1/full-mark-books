/* What to type for every question of the real exams, and how a typed answer is checked. ASK[id] = list of fields. No field = solve on paper and compare.
   t: num (a, tol) | expr (a, v: letters) | pt (a: [x, y]) | pick (o, a) | dom (ok: is the point in the domain, on: points on the borders)
      ode (s: dy/dx as f(x,y), at: [x0,y0]) = any correct form of the solution is accepted, because the answer is put back in the equation
      ode2 (y'' + p y' + q y = g(x), at: [y(0), y'(0)]) */
const num = (l, a, tol) => ({ l, t: 'num', a, tol }), expr = (l, a, v = 'xy') => ({ l, t: 'expr', a, v: [...v] }), pt = (l, ...a) => ({ l, t: 'pt', a });
const dom = (ok, ...on) => [{ l: 'The domain is all points with', t: 'dom', ok, on }];
const ode = (s, at, l = at ? 'The solution' : 'The general solution') => ({ l, t: 'ode', s, at }), ode2 = (p, q, g = () => 0, at) => [{ l: at ? '$y=$' : 'The general solution, $y=$', t: 'ode2', p, q, g, at }];
const yes = (l, o, a) => ({ l, t: 'pick', o, a });
const E = Math.exp, { sin: sn, cos: cs } = Math;
const CRIT = [pt('The saddle point', -1 / 3, 11 / 3), pt('The local minimum point', 1, 5), num('The minimum value', -15)];
const ASK = {
  'x-dom1': dom((x, y) => y * y >= x, [1, 1], [4, -2], [0, 0], [.25, .5]),
  'x-dom2': dom((x, y) => x + y > -1 && y !== x, [0, -1], [-1, 0], [2, -3], [1, 1], [2, 2], [0, 0]),
  'x-dom3': dom((x, y) => y !== 5, [0, 5], [2, 5], [-3, 5]),
  'x-dom4': dom((x, y) => x !== y && (x + y) * (x - y) >= 0, [1, -1], [-2, 2], [1, 1], [-3, -3], [0, 0]),
  'x-dom5': dom((x, y) => x > y * y, [1, 1], [4, -2], [0, 0]),
  'x-dom6': dom((x, y) => x * x + y * y >= 4, [2, 0], [0, -2]),
  'x-lim1': [expr('Along $y=mx$ the limit is', '(1-m^2)/(1+m^2)', 'm'), yes('So the limit', ['exists', 'does not exist'], 1)],
  's2-2': [num('The limit', 2)],
  's2-8': [num('The limit', 2)],
  'x-def1': [expr('$\\pd{f}{x}=$', 'y^2+2xy'), expr('$\\pd{f}{y}=$', '2xy+x^2')],
  'x-def2': [expr('$f_x=$', 'y^2+2xy')],
  'x-slope': [num('(i) The slope in the plane $y=1$', -4), num('(ii) The slope in the plane $x=1$', -2)],
  'x-lap': [expr('$\\pds{u}{x}=$', 'e^x sin(y)'), expr('$\\pds{u}{y}=$', '-e^x sin(y)')],
  'x-sec': [expr('$\\pds{z}{x}=$', '-4sin(2x+4y)'), expr('$\\pds{z}{y}=$', '-16sin(2x+4y)'), expr('$\\pdm{z}{x}{y}=$', '-8sin(2x+4y)')],
  'x-sinxy2': [expr('$z_x=$', 'y cos(xy)'), expr('$z_y=$', 'x cos(xy)'), expr('$z_{xy}=$', 'cos(xy)-xy sin(xy)')],
  'x-ch1': [expr('$\\pd{z}{t}=$', '0', 'st'), { ...expr('$\\pd{z}{s}=$', '2/sqrt(1-4s^2)', 'st'), small: 1 }],
  'x-ch2': [expr('$\\pd{z}{x}=$ (with $x$ and $y$)', '2x cos(2y)'), expr('$\\pd{z}{y}=$ (with $x$ and $y$)', '-2x^2 sin(2y)')],
  'x-tank': [num('$\\dd{h}{t}$ in m per min', 8 / 9 / Math.PI)],
  'x-max1': [pt('The saddle point', 0, 0), pt('The local minimum point', 2, 1), num('The minimum value', -8)],
  'x-crit': CRIT,
  'x-tay': [expr('The polynomial', '1+x+y+x^2/2+y^2/2')],
  'x-dbl1': [num('The answer', 3)],
  'x-vol': [num('$V=$', (1 - 1 / Math.E) / 2)],
  'x-dbl2': [num('The answer', 5 / 6)],
  'x-tri1': [num('The answer', 2 / 27)],
  'x-sep1': [ode((x, y) => E(y) * sn(2 * x) / cs(x) / (E(2 * y) - y), [0, 0])],
  'x-sep2': [ode((x, y) => (x * x + 1) / 2 / y)],
  'x-hom1': [ode((x, y) => (y * y - x * x) / x / y)],
  'x-hom2': [yes('The equation is', ['homogeneous', 'nonhomogeneous'], 0), ode((x, y) => y / x + E(y / x))],
  'x-ex1': [yes('The equation is', ['exact', 'not exact'], 0), ode((x, y) => -(E(2 * y) - y * cs(x * y)) / (2 * x * E(2 * y) - x * cs(x * y) + 2 * y))],
  'x-ex2': [yes('As it is printed, the equation is', ['exact', 'not exact'], 1), ode((x, y) => -(y * E(2 * x) + 8) / (E(2 * x) / 2 - 7 * y), null, 'The general solution of $(ye^{2x}+8)\\,dx+\\left(\\frac12e^{2x}-7y\\right)dy=0$')],
  'x-lin1': [expr('$\\mu=$', 'e^(-x^2)', 'x'), num('$c$, when the integral goes from $0$ to $x$', 1)],
  'x-lin2': [ode((x, y) => (3 * x - 4 * y) / 5 / x)],
  'x-lin3': [ode((x, y) => x ** 5 * E(x) + 4 * y / x)],
  'x-2nd1': ode2(11, 24, undefined, [0, -7]),
  'x-2nd2': ode2(0, 1, undefined, [2, 3]),
  'x-2nd3': ode2(-6, 8),
  'x-uc1': ode2(-1, -2, x => 3 * x * x + x - 5),
  'x-vp1': ode2(0, -1, x => x),
  'x-ps': [expr('$y=$', '-7x+77x^2/2-679x^3/6+5621x^4/24', 'x')]
};
const TYPE = { num: 'like 13/6 or 0.25', expr: 'like 3x^2y + 2', pt: 'like (4, 7)', dom: 'like 2x+y>3, x≠0', ode: 'like x^2 + y^2 = c', ode2: 'like c1 e^(4x) + c2 x' };
const KEYS = { num: ['√(', 'π', 'e^(', 'ln(', '(', ')', '/', '-'], expr: ['^', '√(', 'e^(', 'sin(', 'cos(', '(', ')', '/'], pt: ['(', ')', ',', '-', '/'], dom: ['≥', '≤', '>', '<', '≠', '^', ','], ode: ['^', 'e^(', 'ln(', 'c', '=', '(', ')', '/'], ode2: ['c1', 'c2', 'e^(', 'sin(', 'cos(', '^', '(', ')', '/'] };

/* ---------- reading and checking ---------- */
const tidy = s => String(s).toLowerCase().replace(/c_?[1₁]/g, 'k').replace(/c_?[2₂]/g, 'l').replace(/e\^(-?\d+(?:\.\d+)?[xy])(?![\w(^])/g, 'e^($1)').replace(/\|([^|]+)\|/g, '($1)').replace(/≥|=>/g, '>=').replace(/≤|=</g, '<=').replace(/≠|<>|=\/=/g, '!=').trim();
const letters = (e, S = new Set()) => { if (e.v && e.v !== 'pi' && e.v !== 'e') S.add(e.v); if (e.a) letters(e.a, S); if (e.b) letters(e.b, S); return S; };
const REL = />=|<=|!=|>|<|=/g;
const parts = s => tidy(s).split(/,|;|&|\band\b/).map(x => x.trim()).filter(Boolean).map(p => ({ e: p.split(REL).map(parseMath), o: p.match(REL) || [] }));
const HOLD = { '>=': (a, b) => a >= b, '<=': (a, b) => a <= b, '!=': (a, b) => a !== b, '>': (a, b) => a > b, '<': (a, b) => a < b, '=': (a, b) => a === b };
const D1 = (f, x, h = 1e-4) => (8 * (f(x + h) - f(x - h)) - f(x + 2 * h) + f(x - 2 * h)) / 12 / h;
const D2 = (f, x, h = 4e-3) => (16 * (f(x + h) + f(x - h)) - f(x + 2 * h) - f(x - 2 * h) - 30 * f(x)) / 12 / h / h;
const roots = (f, a, b, n) => {                                                  // where f changes its sign
  const R = []; let u = a, p = f(a);
  for (let i = 1; i <= n; i++) { const v = a + (b - a) * i / n, q = f(v); if (p === 0) R.push(u); else if (p * q < 0) { let lo = u, hi = v, s = p; for (let j = 0; j < 80; j++) { const m = (lo + hi) / 2, w = f(m); if (w * s > 0) lo = m; else hi = m; } if (Math.abs(f((lo + hi) / 2)) < 1e-6 * (1 + Math.abs(p) + Math.abs(q))) R.push((lo + hi) / 2); } u = v; p = q; } return R;
};
function checkODE(f, text) {
  const P = tidy(text).split('=').map(parseMath); if (P.length > 2) return null;
  const has = P.map(e => [...letters(e)]).flat(), c = [...new Set(has)].filter(v => v !== 'x' && v !== 'y');
  const [A, B] = P.length === 2 ? P : has.includes('y') ? [P[0], f.at ? null : { v: 'c' }] : [{ v: 'y' }, P[0]]; if (!B) return 'Write the whole equation, with = in it.';
  const cl = P.length === 1 && has.includes('y') ? 'c' : c[0];
  if (c.length > 1) return 'Use only one constant, c.'; if (!f.at && !cl) return 'Where is the constant c?'; if (f.at && cl) return 'Use the condition to find c first.';
  const R = (x, y, k) => { const env = { x, y }; if (cl) env[cl] = k; return evalMath(A, env) - evalMath(B, env); }, dec = /\d\.\d/.test(text), tol = dec ? 1e-2 : 1e-4; let good = 0;
  const same = (x, y, k) => { const ry = D1(t => R(x, t, k), y), rx = D1(t => R(t, y, k), x), w = f.s(x, y); if (![rx, ry, w].every(isFinite) || Math.abs(ry) < 1e-7) return true; good++; return Math.abs(-rx / ry - w) <= tol * (1 + Math.abs(w)); };
  if (f.at) {
    const [x0, y0] = f.at, r0 = R(x0, y0); if (!(Math.abs(r0) < (dec ? 2e-2 : 1e-6))) { if (isFinite(r0)) return false; }
    for (const d of [.13, .29, .41, .62, .85, 1.2]) for (const y of roots(t => R(x0 + d, t), y0 - 4.013, y0 + 4.027, 400)) if (!same(x0 + d, y)) return false;
    return good > 1;
  }
  for (const [x, y] of [[1.3, .7], [.6, 1.4], [1.7, 1.1], [.9, .4], [2.1, 1.6], [.5, 2.3], [2.4, .9], [1.2, 3.1], [2.6, 2.1]]) {
    const g = k => R(x, y, k), [a, b, d] = [g(1), g(2), g(3)], ks = Math.abs(a + d - 2 * b) < 1e-9 * (1 + Math.abs(a) + Math.abs(d)) ? (Math.abs(b - a) < 1e-12 ? [] : [1 - a / (b - a)]) : [...roots(g, 1e-6, 400, 4000), ...roots(g, -60, 0, 1200)].slice(0, 3);
    for (const k of ks) if (!same(x, y, k)) return false;
  }
  return good > 2;
}
function checkODE2(f, text) {
  const p = tidy(text).split('='); if (p.length > 2 || (p.length === 2 && p[0].trim() !== 'y' && !/^y\s*\(\s*x\s*\)$/.test(p[0].trim()))) return 'Write it as y = …'; const e = parseMath(p.at(-1)), c = [...letters(e)].filter(v => v !== 'x');
  if (f.at && c.length) return 'Use the conditions to find the constants first.'; if (!f.at && c.length !== 2) return 'The general solution has two constants, c1 and c2.';
  const Y = (a, b) => x => evalMath(e, { x, [c[0]]: a, [c[1]]: b }), tol = /\d\.\d/.test(text) ? 1e-2 : 1e-5;
  for (const [a, b] of f.at ? [[0, 0]] : [[0, 0], [1.3, .6], [-.7, 1.9]]) for (const x of [.2, .5, .9, 1.3]) { const y = Y(a, b), q = [D2(y, x), f.p * D1(y, x), f.q * y(x), -f.g(x)], z = q.reduce((m, v) => m + v, 0); if (!(Math.abs(z) <= tol * (1 + q.reduce((m, v) => m + Math.abs(v), 0)))) return false; }
  if (f.at) { const y = Y(0, 0); return Math.abs(y(0) - f.at[0]) <= tol * 10 && Math.abs(D1(y, 0) - f.at[1]) <= tol * 10 * (1 + Math.abs(f.at[1])); }
  const u = x => Y(1, 0)(x) - Y(0, 0)(x), v = x => Y(0, 1)(x) - Y(0, 0)(x), W = u(.7) * D1(v, .7) - v(.7) * D1(u, .7); return Math.abs(W) > 1e-6 * (Math.abs(u(.7) * D1(v, .7)) + 1e-9);
}
/* true, false, null = cannot read it, or a sentence that says what is missing */
function checkAsk(f, text) {
  text = String(text ?? '').trim(); if (!text) return null;
  try {
    if (f.t === 'pick') return +text === f.a;
    if (f.t === 'ode') return checkODE(f, text); if (f.t === 'ode2') return checkODE2(f, text);
    if (f.t === 'pt') { const p = text.replace(/^.*=/, '').replace(/^\s*\(|\)\s*$/g, '').split(/[,;]/).map(t => evalMath(parseMath(t))); return p.length !== 2 ? null : p.every((v, i) => Math.abs(v - f.a[i]) < (/\./.test(text) ? .01 : 1e-6)); }
    if (f.t === 'dom') {
      const C = parts(text); if (!C.length || C.some(c => !c.o.length || c.e.length !== c.o.length + 1)) return 'Write it with >, <, ≥, ≤ or ≠'; if (C.some(c => c.e.some(e => [...letters(e)].some(v => v !== 'x' && v !== 'y')))) return null;
      const T = (x, y) => C.every(c => { const v = c.e.map(e => evalMath(e, { x, y })); return c.o.every((o, i) => HOLD[o](v[i], v[i + 1])); }), P = [...f.on]; for (let i = 0; i < 23; i++) for (let j = 0; j < 23; j++) P.push([-8 + i * .731 + .0137, -8 + j * .719 + .0071]); for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) P.push([-2 + i * .2113, -2 + j * .2071]); return P.every(([x, y]) => T(x, y) === f.ok(x, y));
    }
    text = tidy(text).replace(/^.*=/, ''); const e = parseMath(text);
    if (f.t === 'num') { const v = evalMath(e), d = Math.abs(v - f.a); return d < 1e-6 * (1 + Math.abs(f.a)) || (/\./.test(text) && d <= (f.tol || .006) * Math.abs(f.a)) || (!f.tol && /^-?\d*\.\d\d+$/.test(text) && d <= .5001 * 10 ** -text.split('.')[1].length); }
    const w = parseMath(f.a), z = f.small ? .25 : 1, P = [...PTS, [-.8, 1.2, .9], [1.1, -.6, 1.4]].map(p => Object.fromEntries(f.v.map((v, i) => [v, p[i] * z]))).filter(q => isFinite(evalMath(w, q)));
    return P.length > 1 && P.every(q => { const a = evalMath(e, q), b = evalMath(w, q); return Math.abs(a - b) <= (/\d\.\d/.test(text) ? 4e-3 : 1e-6) * Math.max(1, Math.abs(b)); });
  } catch { return null; }
}
const readAsk = s => { try { const T = { '>=': '\\ge ', '<=': '\\le ', '!=': '\\ne ' }; return parts(s.replace(/^\s*\((.*,.*)\)\s*$/, '$1')).map(p => p.e.map((e, i) => texMath(e).replace(/(^|[^\\a-z])k(?![a-z])/g, '$1c_1').replace(/(^|[^\\a-z])l(?![a-z])/g, '$1c_2') + (p.o[i] ? T[p.o[i]] || p.o[i] : '')).join('')).join(',\\;\\;'); } catch { return ''; } };
if (typeof module !== 'undefined') module.exports = { ASK, checkAsk, readAsk };
