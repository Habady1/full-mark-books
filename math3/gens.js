/* Reads typed maths, checks answers, and makes new questions. No page code in this file, so it can be tested on its own. */

/* ---------- reading what the student types ---------- */
const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log, exp: Math.exp, sqrt: Math.sqrt };
function parseMath(src) {
  let s = String(src).toLowerCase().replace(/\s+/g, ' ').trim()
    .replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/\*\*/g, '^')
    .replace(/[\[{]/g, '(').replace(/[\]}]/g, ')')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''));
  if (!s) throw Error('empty');
  const T = [];
  while (s) {
    let m;
    if ((m = s.match(/^ +/))) { s = s.slice(m[0].length); continue; }
    if ((m = s.match(/^(\d+\.?\d*|\.\d+)/))) T.push({ n: parseFloat(m[0]), raw: m[0] });
    else if ((m = s.match(/^(sqrt|sin|cos|tan|log|ln|exp)/))) T.push({ f: m[0] });
    else if ((m = s.match(/^pi/))) T.push({ v: 'pi' });
    else if ((m = s.match(/^[a-z]/))) T.push({ v: m[0] });
    else if ((m = s.match(/^[-+*/^()]/))) T.push({ o: m[0] });
    else throw Error('bad');
    s = s.slice(m[0].length);
  }
  let i = 0;
  const is = o => T[i] && T[i].o === o;
  const starts = () => T[i] && (T[i].o === '(' || !T[i].o);
  const sum = () => {
    let a = term();
    while (is('+') || is('-')) { const o = T[i++].o; a = { o, a, b: term() }; }
    return a;
  };
  const term = () => {
    let a = unary();
    for (;;) {
      if (is('*') || is('/')) { const o = T[i++].o; a = { o, a, b: unary() }; }
      else if (starts()) a = { o: '*', a, b: power() };
      else return a;
    }
  };
  const unary = () => is('-') ? (i++, { o: 'neg', a: unary() }) : is('+') ? (i++, unary()) : power();
  const power = () => {
    const a = atom();
    if (is('^')) { i++; const b = is('-') ? (i++, { o: 'neg', a: power() }) : power(); return { o: '^', a, b }; }
    return a;
  };
  const atom = () => {
    const t = T[i++];
    if (!t) throw Error('end');
    if (t.o === '(') { const e = sum(); if (!is(')')) throw Error('paren'); i++; return { o: '()', a: e }; }
    if (t.f) {
      let p = null;
      if (is('^')) { i++; p = atom(); }
      let a;
      if (is('(')) a = atom().a;
      else { a = is('-') ? unary() : power(); while (T[i] && !T[i].o && !T[i].f) a = { o: '*', a, b: power() }; }
      const c = { f: t.f, a };
      return p ? { o: '^', a: c, b: p, fp: 1 } : c;
    }
    if (t.v) return { v: t.v };
    if ('n' in t) return { n: t.n, raw: t.raw };
    throw Error('unexpected');
  };
  const e = sum();
  if (i < T.length) throw Error('extra');
  return e;
}
function evalMath(e, env = {}) {
  if ('n' in e) return e.n;
  if (e.v) {
    if (e.v === 'pi') return Math.PI;
    if (e.v in env) return env[e.v];
    if (e.v === 'e') return Math.E;
    throw Error('letter ' + e.v);
  }
  if (e.f) return FN[e.f](evalMath(e.a, env));
  const a = evalMath(e.a, env);
  if (e.o === '()') return a;
  if (e.o === 'neg') return -a;
  const b = evalMath(e.b, env);
  return e.o === '+' ? a + b : e.o === '-' ? a - b : e.o === '*' ? a * b : e.o === '/' ? a / b : Math.pow(a, b);
}
function texMath(e) {
  const t = texMath, strip = x => x.o === '()' ? x.a : x;
  if ('n' in e) return e.raw;
  if (e.v) return e.v === 'pi' ? '\\pi ' : e.v;
  if (e.f) return e.f === 'sqrt' ? `\\sqrt{${t(e.a)}}` : e.f === 'exp' ? `e^{${t(e.a)}}` : `\\${e.f}\\left(${t(e.a)}\\right)`;
  switch (e.o) {
    case '()': return `\\left(${t(e.a)}\\right)`;
    case 'neg': return `-${t(e.a)}`;
    case '/': return `\\frac{${t(strip(e.a))}}{${t(strip(e.b))}}`;
    case '^': return e.fp ? `\\${e.a.f}^{${t(strip(e.b))}}\\left(${t(e.a.a)}\\right)` : `{${t(e.a)}}^{${t(strip(e.b))}}`;
    case '*': { const b = t(e.b); return t(e.a) + (/^[\d.]/.test(b) || /^-/.test(b) ? '\\cdot ' : '\\,') + b; }
  }
  return `${t(e.a)}${e.o}${t(e.b)}`;
}
const PTS = [[1.3, .7, 1.9], [.6, 1.4, .8], [1.7, 1.1, .5], [.9, .4, 1.2], [2.1, 1.6, .7]];
const near = (a, b) => Number.isFinite(a) && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
const envs = vars => PTS.map(p => Object.fromEntries(vars.map((v, i) => [v, p[i]])));
/* A field is {t:'num',a} | {t:'expr',a:'text',v:['x','y'],upTo:'const'} | {t:'roots',a:[…]} | {t:'pick',o:[…],a:index}. Returns true, false or null (cannot read it). */
function checkField(f, typed) {
  if (f.t === 'pick') return typed === '' || typed == null ? null : +typed === f.a;
  let text = String(typed || '').trim();
  if (!text) return null;
  if (f.t === 'roots') {
    const parts = text.replace(/m\s*=|and/gi, ' ').split(/[,;،]|\s+(?=[-−\d])/).map(x => x.trim()).filter(Boolean);
    try {
      const got = parts.map(p => evalMath(parseMath(p))).sort((a, b) => a - b), want = [...f.a].sort((a, b) => a - b);
      return got.length === want.length && got.every((g, i) => near(g, want[i]));
    } catch { return null; }
  }
  text = f.t === 'expr' && f.upTo ? text.replace(/=.*$/, '') : text.replace(/^.*=/, '');
  if (f.upTo) text = text.replace(/\+\s*c\s*$/i, '');
  let e;
  try { e = parseMath(text); } catch { return null; }
  try {
    if (f.t === 'num') return near(evalMath(e), f.a);
    const w = parseMath(f.a), E = envs(f.v), g = E.map(p => evalMath(e, p)), h = E.map(p => evalMath(w, p));
    if (!f.upTo) return g.every((x, i) => near(x, h[i]));
    // f(x,y)=c means the same thing after multiplying by a number or adding one
    const k = (g[1] - g[0]) / (h[1] - h[0]);
    return Math.abs(k) > 1e-9 && g.every((x, i) => near(x - g[0], k * (h[i] - h[0])));
  } catch { return null; }
}

/* ---------- making questions ---------- */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const nz = (a, b) => { let v; do v = ri(a, b); while (!v); return v; };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const fr = (n, d = 1) => {                       // number as LaTeX, as a fraction in lowest terms
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1; n /= g; d /= g;
  return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`;
};
const pw = (v, n) => n === 0 ? '' : n === 1 ? v : `${v}^{${n}}`;
const mono = (k, body) => !k ? '0' : body === '' ? String(k) : k === 1 ? body : k === -1 ? '-' + body : k + body;
const add = parts => { const p = parts.filter(x => x && x !== '0'); return p.length ? p.map((x, i) => i && x[0] !== '-' ? '+' + x : x).join('') : '0'; };
const sg = n => n < 0 ? `-${-n}` : `+${n}`;
const par = n => n < 0 ? `(${n})` : `${n}`;
const typed = tex => tex.replace(/\\,/g, ' ').replace(/\\(sin|cos|ln)/g, '$1').replace(/\{([^{}]*)\}/g, '($1)').replace(/\\/g, '');   // LaTeX of a simple sum → typed form
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const picks = (l, right, wrong) => { const o = shuffle([right, ...wrong]); return { l, t: 'pick', o, a: o.indexOf(right) }; };

const GENS = {
  domain() {
    const a = ri(2, 7), b = ri(1, 6), k = ri(2, 5), q = 'Find the domain of';
    return pick([
      () => ({ q: `${q} $f(x,y)=\\sqrt{${a * a}-x^2-y^2}$`, f: [picks('$D$ is all points with', `$x^2+y^2\\le ${a * a}$`, [`$x^2+y^2\\ge ${a * a}$`, `$x^2+y^2<${a * a}$`, `$x^2+y^2\\le ${a}$`])], s: [`${a * a}-x^2-y^2\\ge0`, `-x^2-y^2\\ge-${a * a}`, `! x^2+y^2\\le ${a * a}`, '? Both sides were multiplied by $-1$, and that flips $\\ge$ to $\\le$.'] }),
      () => ({ q: `${q} $f(x,y)=\\ln(x^2+y^2-${a * a})$`, f: [picks('$D$ is all points with', `$x^2+y^2>${a * a}$`, [`$x^2+y^2\\ge ${a * a}$`, `$x^2+y^2<${a * a}$`, `$x^2+y^2\\ne ${a * a}$`])], s: [`x^2+y^2-${a * a}>0`, `! x^2+y^2>${a * a}`] }),
      () => ({ q: `${q} $f(x,y)=\\sqrt{y-${k}x-${b}}$`, f: [picks('$D$ is all points with', `$y-${k}x\\ge ${b}$`, [`$y-${k}x>${b}$`, `$y-${k}x\\le ${b}$`, `$y-${k}x\\ge -${b}$`])], s: [`y-${k}x-${b}\\ge0`, `! y-${k}x\\ge ${b}`] }),
      () => ({ q: `${q} $f(x,y)=\\ln(${b}-x-y)$`, f: [picks('$D$ is all points with', `$x+y<${b}$`, [`$x+y>${b}$`, `$x+y\\le ${b}$`, `$x+y<-${b}$`])], s: [`${b}-x-y>0`, `${b}>x+y`, `! x+y<${b}`] }),
      () => ({ q: `${q} $f(x,y)=\\frac{1}{x-${k}y}$`, f: [picks('$D$ is all points with', `$x\\ne ${k}y$`, [`$x>${k}y$`, `$x\\ne -${k}y$`, `$x\\ne0,\\;y\\ne0$`])], s: [`x-${k}y\\ne0`, `! x\\ne ${k}y`] }),
      () => ({ q: `${q} $f(x,y)=\\frac{\\sqrt{x+y+${a}}}{x-${b}}$`, f: [picks('$D$ is all points with', `$x+y\\ge-${a},\\;x\\ne ${b}$`, [`$x+y>-${a},\\;x\\ne ${b}$`, `$x+y\\ge ${a},\\;x\\ne ${b}$`, `$x+y\\ge-${a},\\;x\\ne -${b}$`])], s: [`x+y+${a}\\ge0`, `x+y\\ge-${a}`, `x-${b}\\ne0`, `! x+y\\ge-${a},\\quad x\\ne ${b}`] }),
      () => ({ q: `${q} $f(x,y)=e^{${b}x-y^2}$`, f: [picks('$D$ is', '$\\R^2$', [`$${b}x>y^2$`, `$${b}x\\ge y^2$`, `$(x,y)\\ne(0,0)$`])], s: ['# The exponential accepts every value.', '! D=\\R^2'] }),
    ])();
  },
  limit() {
    const a = ri(2, 6), b = ri(1, 7), k = ri(2, 6), c = ri(2, 5), L = (x, y) => `\\lim_{(x,y)\\to(${x},${y})}`;
    return pick([
      () => ({ q: `Find $${L(a, a)}\\frac{x^2-y^2}{x-y}$`, f: [{ l: 'Limit', t: 'num', a: 2 * a }], s: [`=${L(a, a)}\\frac{(x-y)(x+y)}{x-y}`, '? Putting the point in gives $\\frac00$, so factor to cancel the part that makes it $0$.', `=${L(a, a)}(x+y)`, `=${a}+${a}`, `! =${2 * a}`] }),
      () => { let d = b === k ? b + 1 : b; return { q: `Find $${L(c, d)}\\frac{xy-${c}y-${k}x+${c * k}}{x-${c}}$`, f: [{ l: 'Limit', t: 'num', a: d - k }], s: [`=${L(c, d)}\\frac{y(x-${c})-${k}(x-${c})}{x-${c}}`, '? Putting the point in gives $\\frac00$, so factor to cancel the part that makes it $0$.', `=${L(c, d)}(y-${k})`, `=${d}-${k}`, `! =${d - k}`] }; },
      () => { const x = ri(Math.ceil(c * c / 2), Math.ceil(c * c / 2) + 3), y = 2 * x - c * c; return { q: `Find $${L(x, y)}\\frac{\\sqrt{2x-y}-${c}}{2x-y-${c * c}}$`, f: [{ l: 'Limit', t: 'num', a: 1 / (2 * c) }], s: [`=${L(x, y)}\\frac{\\sqrt{2x-y}-${c}}{(\\sqrt{2x-y}-${c})(\\sqrt{2x-y}+${c})}`, `=${L(x, y)}\\frac{1}{\\sqrt{2x-y}+${c}}`, `=\\frac{1}{${c}+${c}}`, `! =\\frac{1}{${2 * c}}`] }; },
      () => { const x = ri(1, c * c - 1), y = c * c - x; return { q: `Find $${L(x, y)}\\frac{x+y-${c * c}}{\\sqrt{x+y}-${c}}$`, f: [{ l: 'Limit', t: 'num', a: 2 * c }], s: [`=${L(x, y)}\\frac{(\\sqrt{x+y}-${c})(\\sqrt{x+y}+${c})}{\\sqrt{x+y}-${c}}`, `=${L(x, y)}(\\sqrt{x+y}+${c})`, `=${c}+${c}`, `! =${2 * c}`] }; },
      () => ({ q: `Find $${L(0, 0)}\\frac{${k}xy}{x^2+${c}y^2}$`, f: [picks('The limit is', 'does not exist', ['$0$', `$${k}$`, `$${fr(k, 1 + c)}$`])], s: ['# Let y = mx:', '? You can reach $(0,0)$ from many directions. $y=mx$ is a straight line through it, a different line for each $m$.', `\\frac{${k}x(mx)}{x^2+${c}(mx)^2}=\\frac{${k}m\\,x^2}{x^2(1+${c}m^2)}`, `=\\frac{${k}m}{1+${c}m^2}`, '# The value changes with m.', '? A limit must be the same number from every direction.', '! \\text{The limit does not exist}'] }),
    ])();
  },
  partial() {
    const a = nz(-5, 6), b = nz(-6, 6), c = nz(-5, 5), m = ri(2, 4), n = ri(2, 4), p = ri(1, 4), h = ri(2, 5), k = ri(2, 5);
    const F = (z, fx, fy, s) => ({ q: `$z=${z}$. Find $\\pd{z}{x}$ and $\\pd{z}{y}$`, f: [{ l: '$\\pd{z}{x}=$', t: 'expr', a: fx, v: ['x', 'y'] }, { l: '$\\pd{z}{y}=$', t: 'expr', a: fy, v: ['x', 'y'] }], s });
    return pick([
      () => {
        const z = add([mono(a, pw('x', m) + pw('y', n)), mono(b, pw('x', p)), mono(c, 'y')]);
        const fx = add([mono(a * m, pw('x', m - 1) + pw('y', n)), mono(b * p, pw('x', p - 1))]), fy = add([mono(a * n, pw('x', m) + pw('y', n - 1)), String(c)]);
        return F(z, typed(fx), typed(fy), ['# For x, the term with only y becomes 0:', `! \\pd{z}{x}=${fx}`, '# For y, the term with only x becomes 0:', `! \\pd{z}{y}=${fy}`]);
      },
      () => F(`\\sin(${h}x+${k}y)`, `${h}cos(${h}x+${k}y)`, `${k}cos(${h}x+${k}y)`, [`! \\pd{z}{x}=${h}\\cos(${h}x+${k}y)`, `! \\pd{z}{y}=${k}\\cos(${h}x+${k}y)`]),
      () => F(`\\cos ${h}x\\sin ${k}y`, `-${h}sin(${h}x)sin(${k}y)`, `${k}cos(${h}x)cos(${k}y)`, [`! \\pd{z}{x}=-${h}\\sin ${h}x\\sin ${k}y`, `! \\pd{z}{y}=${k}\\cos ${h}x\\cos ${k}y`]),
      () => F(`e^{${h}xy}`, `${h}y e^(${h}xy)`, `${h}x e^(${h}xy)`, [`! \\pd{z}{x}=${h}y\\,e^{${h}xy}`, `! \\pd{z}{y}=${h}x\\,e^{${h}xy}`]),
      () => F(`\\ln(x^2+${h}y^2)`, `2x/(x^2+${h}y^2)`, `${2 * h}y/(x^2+${h}y^2)`, [`! \\pd{z}{x}=\\frac{2x}{x^2+${h}y^2}`, `! \\pd{z}{y}=\\frac{${2 * h}y}{x^2+${h}y^2}`]),
      () => F(`\\frac{${h}x}{y^${n}}`, `${h}/y^${n}`, `-${h * n}x/y^${n + 1}`, [`z=${h}x\\,y^{-${n}}`, `! \\pd{z}{x}=\\frac{${h}}{y^${n}}`, `\\pd{z}{y}=-${h * n}x\\,y^{-${n + 1}}`, `! \\pd{z}{y}=-\\frac{${h * n}x}{y^${n + 1}}`]),
    ])();
  },
  second() {
    const a = nz(-4, 5), b = nz(-4, 5), c = nz(-4, 5), m = ri(2, 4), n = ri(2, 4), p = ri(2, 4), q = ri(2, 4), h = ri(2, 4);
    const out = (f, x, y, xx, yy, xy, T = typed) => ({ q: `$f(x,y)=${f}$. Find $f_{xx},\\;f_{yy},\\;f_{xy}$`,
      f: [['xx', xx], ['yy', yy], ['xy', xy]].map(([l, v]) => ({ l: `$f_{${l}}=$`, t: 'expr', a: T(v), v: ['x', 'y'] })),
      s: [`f_x=${x}`, `f_y=${y}`, `! f_{xx}=${xx}`, `! f_{yy}=${yy}`, `! f_{xy}=f_{yx}=${xy}`] });
    return pick([
      () => out(add([mono(a, pw('x', m) + pw('y', n)), mono(b, pw('x', p)), mono(c, pw('y', q))]),
        add([mono(a * m, pw('x', m - 1) + pw('y', n)), mono(b * p, pw('x', p - 1))]), add([mono(a * n, pw('x', m) + pw('y', n - 1)), mono(c * q, pw('y', q - 1))]),
        add([mono(a * m * (m - 1), pw('x', m - 2) + pw('y', n)), mono(b * p * (p - 1), pw('x', p - 2))]), add([mono(a * n * (n - 1), pw('x', m) + pw('y', n - 2)), mono(c * q * (q - 1), pw('y', q - 2))]), mono(a * m * n, pw('x', m - 1) + pw('y', n - 1))),
      () => out(`x^${m}e^{${h}y}`, `${m}${pw('x', m - 1)}\\,e^{${h}y}`, `${h}x^${m}\\,e^{${h}y}`, `${m * (m - 1)}${pw('x', m - 2)}\\,e^{${h}y}`, `${h * h}x^${m}\\,e^{${h}y}`, `${m * h}${pw('x', m - 1)}\\,e^{${h}y}`),
      () => out(`x^${m}\\sin(${h}y)`, `${m}${pw('x', m - 1)}\\sin(${h}y)`, `${h}x^${m}\\cos(${h}y)`, `${m * (m - 1)}${pw('x', m - 2)}\\sin(${h}y)`, `-${h * h}x^${m}\\sin(${h}y)`, `${m * h}${pw('x', m - 1)}\\cos(${h}y)`),
    ])();
  },
  chain() {
    const m = ri(1, 3), n = ri(1, 3), p = ri(1, 3), q = ri(1, 3), k = ri(1, 3);
    if (Math.random() < .5) {
      const N = p * m + q * n, z = pw('x', m) + pw('y', n);
      const X = k === 1 ? pw('t', p) : k + pw('t', p), K = k ** m;
      return { q: `$z=${z}$ where $x=${X}$ and $y=${pw('t', q)}$. Find $\\dd{z}{t}$ in terms of $t$`, f: [{ l: '$\\dd{z}{t}=$', t: 'expr', a: `${K * N} t^(${N - 1})`, v: ['t'] }],
        s: [`\\pd{z}{x}=${mono(m, pw('x', m - 1) + pw('y', n))},\\qquad\\pd{z}{y}=${mono(n, pw('x', m) + pw('y', n - 1))}`, `\\dd{x}{t}=${mono(k * p, pw('t', p - 1))},\\qquad\\dd{y}{t}=${mono(q, pw('t', q - 1))}`, '\\dd{z}{t}=\\pd{z}{x}\\dd{x}{t}+\\pd{z}{y}\\dd{y}{t}', `=${mono(K * m * p, pw('t', N - 1))}+${mono(K * n * q, pw('t', N - 1))}`, `! \\dd{z}{t}=${mono(K * N, pw('t', N - 1))}`] };
    }
    const a = ri(2, 5), b = ri(2, 5);
    return { q: `$z=x^2+${a}xy$ where $x=t^2$ and $y=${b}t$. Find $\\dd{z}{t}$ in terms of $t$`, f: [{ l: '$\\dd{z}{t}=$', t: 'expr', a: `4t^3+${3 * a * b}t^2`, v: ['t'] }],
      s: [`\\pd{z}{x}=2x+${a}y,\\qquad\\pd{z}{y}=${a}x`, `\\dd{x}{t}=2t,\\qquad\\dd{y}{t}=${b}`, '\\dd{z}{t}=\\pd{z}{x}\\dd{x}{t}+\\pd{z}{y}\\dd{y}{t}', `=(2t^2+${a * b}t)(2t)+${a}t^2(${b})`, `=4t^3+${2 * a * b}t^2+${a * b}t^2`, `! \\dd{z}{t}=4t^3+${3 * a * b}t^2`] };
  },
  jacobian() {
    const a = nz(-4, 5), b = nz(-4, 5), c = nz(-4, 5), d = nz(-4, 5);
    return pick([
      () => { const J = a * d - b * c; return { q: `$u=${add([mono(a, 'x'), mono(b, 'y')])},\\quad v=${add([mono(c, 'x'), mono(d, 'y')])}$. Find $\\frac{\\partial(u,v)}{\\partial(x,y)}$`, f: [{ l: '$J=$', t: 'num', a: J }], s: [`J=\\begin{vmatrix}${a}&${b}\\\\${c}&${d}\\end{vmatrix}`, `=${par(a)}${par(d).replace(/^(\d+)$/, '($1)')}-${par(b)}${par(c).replace(/^(\d+)$/, '($1)')}`, `! J=${J}`] }; },
      () => { const J = add([String(a * d), mono(-4 * b * c, 'xy')]); return { q: `$u=${add([mono(a, 'x'), mono(b, 'y^2')])},\\quad v=${add([mono(c, 'x^2'), mono(d, 'y')])}$. Find $\\frac{\\partial(u,v)}{\\partial(x,y)}$`, f: [{ l: '$J=$', t: 'expr', a: J, v: ['x', 'y'] }], s: [`J=\\begin{vmatrix}${a}&${mono(2 * b, 'y')}\\\\${mono(2 * c, 'x')}&${d}\\end{vmatrix}`, `=(${a})(${d})-(${mono(2 * b, 'y')})(${mono(2 * c, 'x')})`, `! J=${J}`] }; },
      () => { const k = ri(2, 5), h = ri(2, 5); return { q: `$u=x^2+${k}y^2,\\quad v=${h}xy$. Find $\\frac{\\partial(u,v)}{\\partial(x,y)}$`, f: [{ l: '$J=$', t: 'expr', a: add([mono(2 * h, 'x^2'), mono(-2 * k * h, 'y^2')]), v: ['x', 'y'] }], s: [`J=\\begin{vmatrix}2x&${2 * k}y\\\\${h}y&${h}x\\end{vmatrix}`, `=(2x)(${h}x)-(${2 * k}y)(${h}y)`, `! J=${add([mono(2 * h, 'x^2'), mono(-2 * k * h, 'y^2')])}`] }; },
      () => { const k = ri(2, 6); return { q: `$x+${k}y^2=u,\\quad y+z^2=v,\\quad z+x^2=w$. Find $\\frac{\\partial(x,y,z)}{\\partial(u,v,w)}$`, f: [{ l: 'Answer', t: 'expr', a: `1/(1+${8 * k}xyz)`, v: ['x', 'y', 'z'] }], s: [`\\J{u,v,w}{x,y,z}=\\begin{vmatrix}1&${2 * k}y&0\\\\0&1&2z\\\\2x&0&1\\end{vmatrix}`, `=1(1-0)-${2 * k}y(0-4xz)+0`, `=1+${8 * k}xyz`, `! \\frac{\\partial(x,y,z)}{\\partial(u,v,w)}=\\frac{1}{1+${8 * k}xyz}`, '? The product of the two opposite Jacobians is $1$, so this one is $1$ over the other.'] }; },
    ])();
  },
  depend() {
    const k = ri(2, 6), D = 'dependent', I = 'independent';
    const out = (u, v, dep, J, s) => ({ q: `$u=${u},\\quad v=${v}$. Find $J$ and decide.`, f: [{ l: '$J=$', t: 'expr', a: J, v: ['x', 'y'] }, picks('They are functionally', dep ? D : I, [dep ? I : D])], s });
    return pick([
      () => out(`x+${k}y`, `x^2+${2 * k}xy+${k * k}y^2`, 1, '0', [`J=\\begin{vmatrix}1&${k}\\\\2x+${2 * k}y&${2 * k}x+${2 * k * k}y\\end{vmatrix}`, `=${2 * k}x+${2 * k * k}y-${k}(2x+${2 * k}y)`, '=0', '# Dependent. The relation:', `v=(x+${k}y)^2`, '! v=u^2']),
      () => out(`x-${k}y`, `x^2+${k * k}y^2`, 0, `${2 * k * k}y+${2 * k}x`, [`J=\\begin{vmatrix}1&-${k}\\\\2x&${2 * k * k}y\\end{vmatrix}`, `=${2 * k * k}y+${2 * k}x`, '! J\\ne0\\quad\\text{functionally independent}']),
      () => out('\\frac xy', `\\frac{x+${k}y}{x-${k}y}`, 1, '0', [`u_x=\\frac1y,\\qquad u_y=-\\frac{x}{y^2}`, `v_x=\\frac{-${2 * k}y}{(x-${k}y)^2},\\qquad v_y=\\frac{${2 * k}x}{(x-${k}y)^2}`, `J=\\frac{${2 * k}x}{y(x-${k}y)^2}-\\frac{${2 * k}x}{y(x-${k}y)^2}`, '=0', '# Dependent. Divide v by y:', `! v=\\frac{u+${k}}{u-${k}}`]),
      () => out(`${k}xy`, '\\ln x+\\ln y', 1, '0', [`J=\\begin{vmatrix}${k}y&${k}x\\\\[4pt]\\frac1x&\\frac1y\\end{vmatrix}`, `=${k}-${k}=0`, '# Dependent. The relation:', 'v=\\ln xy', `! v=\\ln\\frac{u}{${k}}`]),
      () => out(`${k}x+y`, 'xy', 0, `${k}x-y`, [`J=\\begin{vmatrix}${k}&1\\\\y&x\\end{vmatrix}`, `=${k}x-y`, '! J\\ne0\\quad\\text{functionally independent}']),
    ])();
  },
  maxmin() {
    const N = ['Maximum', 'Minimum', 'Saddle point'], sel = (l, a) => ({ l, t: 'pick', o: N, a });
    if (Math.random() < .6) {
      const a = ri(1, 4), b = pick([-3, -2, -1, 1, 2, 3]), c = nz(-4, 4);
      const f = add(['x^3', mono(-3 * a * a, 'x'), mono(b, 'y^2'), mono(-2 * b * c, 'y')]), D = 12 * b * a, up = b > 0;
      return { q: `$f(x,y)=${f}$. Classify the stationary points.`, f: [{ l: `$\\D$ at $(${a},${c})$`, t: 'num', a: D }, sel(`$(${a},${c})$ is`, up ? 1 : 2), sel(`$(-${a},${c})$ is`, up ? 2 : 0)],
        s: [`f_x=3x^2-${3 * a * a}=0`, `x=\\pm${a}`, `f_y=${add([mono(2 * b, 'y'), String(-2 * b * c)])}=0`, `y=${c}`, `f_{xx}=6x,\\qquad f_{yy}=${2 * b},\\qquad f_{xy}=0`, `# At (${a}, ${c}):`, `\\D=(${6 * a})(${2 * b})-0=${D}`, up ? `! (${a},${c}):\\;\\D>0,\\;f_{xx}>0,\\;\\text{Minimum}` : `! (${a},${c}):\\;\\D<0,\\;\\text{Saddle point}`, `# At (−${a}, ${c}):`, `\\D=(${-6 * a})(${2 * b})-0=${-D}`, up ? `! (-${a},${c}):\\;\\D<0,\\;\\text{Saddle point}` : `! (-${a},${c}):\\;\\D>0,\\;f_{xx}<0,\\;\\text{Maximum}`] };
    }
    const a = nz(-4, 4), up = a > 0;
    return { q: `$f(x,y)=${add(['x^3', 'y^3', mono(-3 * a, 'xy')])}$. The stationary points are $(0,0)$ and $(${a},${a})$. Classify them.`, f: [sel('$(0,0)$ is', 2), { l: `$\\D$ at $(${a},${a})$`, t: 'num', a: 27 * a * a }, sel(`$(${a},${a})$ is`, up ? 1 : 0), { l: `Value of $f$ at $(${a},${a})$`, t: 'num', a: -(a ** 3) }],
      s: [`f_x=${add(['3x^2', mono(-3 * a, 'y')])}=0,\\qquad f_y=${add(['3y^2', mono(-3 * a, 'x')])}=0`, `f_{xx}=6x,\\qquad f_{yy}=6y,\\qquad f_{xy}=${-3 * a}`, '# At (0, 0):', `\\D=0-(${-3 * a})^2=${-9 * a * a}<0`, '! (0,0):\\;\\text{Saddle point}', `# At (${a}, ${a}):`, `\\D=(${6 * a})(${6 * a})-(${-3 * a})^2=${27 * a * a}>0`, `f_{xx}=${6 * a}${up ? '>' : '<'}0`, `f=${a ** 3}${sg(a ** 3)}${sg(-3 * a ** 3)}=${-(a ** 3)}`, `! (${a},${a}):\\;\\text{${up ? 'Minimum' : 'Maximum'}, value }${-(a ** 3)}`] };
  },
  taylor() {
    const nm = ['f', 'f_x', 'f_y', 'f_{xy}', 'f_{xx}', 'f_{yy}'];
    const out = (f, a, b, forms, vals) => {
      const bin = (v, p) => p === 0 ? v : `(${v}${sg(-p)})`, X = bin('x', a), Y = bin('y', b), H = (n, body) => !n ? '0' : n % 2 ? `${n < 0 ? '-' : ''}\\tfrac{${Math.abs(n)}}{2}${body}` : mono(n / 2, body);
      const one = add([String(vals[0]), mono(vals[1], X), mono(vals[2], Y)]), two = add([mono(vals[3], X + Y), H(vals[4], X + '^2'), H(vals[5], Y + '^2')]), ans = `\\begin{aligned}f(x,y)={}&${one}\\\\&${two[0] === '-' ? '' : '+'}${two}+\\cdots\\end{aligned}`;
      return { q: `Expand $f(x,y)=${f}$ about $(${a},${b})$. Find the six numbers at that point.`, f: nm.map((l, i) => ({ l: `$${l}(${a},${b})=$`, t: 'num', a: vals[i] })), s: [...nm.map((l, i) => `${l}=${forms[i]}\\qquad\\to\\quad ${vals[i]}`), `! ${ans}`] };
    };
    const a = nz(-3, 3), b = nz(-3, 3), p = ri(1, 3), q = nz(-5, 5), k = ri(2, 4);
    return pick([
      () => out(add([mono(p, 'x^2y'), mono(q, 'y')]), a, b, [add([mono(p, 'x^2y'), mono(q, 'y')]), mono(2 * p, 'xy'), add([mono(p, 'x^2'), String(q)]), mono(2 * p, 'x'), mono(2 * p, 'y'), '0'], [p * a * a * b + q * b, 2 * p * a * b, p * a * a + q, 2 * p * a, 2 * p * b, 0]),
      () => out(`x\\,e^{${k}y}`, a, 0, [`x\\,e^{${k}y}`, `e^{${k}y}`, `${k}x\\,e^{${k}y}`, `${k}e^{${k}y}`, '0', `${k * k}x\\,e^{${k}y}`], [a, 1, k * a, k, 0, k * k * a]),
      () => out('e^{xy}', a, 0, ['e^{xy}', 'y\\,e^{xy}', 'x\\,e^{xy}', '(1+xy)\\,e^{xy}', 'y^2e^{xy}', 'x^2e^{xy}'], [1, 0, a, 1, 0, a * a]),
    ])();
  },
  double() {
    const a = ri(1, 3), b = ri(1, 3), p = ri(1, 5), q = ri(1, 5);
    return pick([
      () => { const n = 2 * p * a * a * b, m = 2 * q * a * b * b; /* over 4 */ return { q: `Evaluate $\\int_0^{${a}}\\!\\int_0^{${b}}(${mono(p, 'x')}+${mono(q, 'y')})\\,dy\\,dx$`, f: [{ l: 'Answer', t: 'num', a: (n + m) / 4 }], s: [`=\\int_0^{${a}}\\left[${mono(p, 'xy')}+\\frac{${mono(q, 'y^2')}}{2}\\right]_0^{${b}}dx`, `=\\int_0^{${a}}\\left(${mono(p * b, 'x')}+${fr(q * b * b, 2)}\\right)dx`, `=\\left[\\frac{${mono(p * b, 'x^2')}}{2}+${fr(q * b * b, 2)}x\\right]_0^{${a}}`, `=${fr(p * b * a * a, 2)}+${fr(q * b * b * a, 2)}`, `! =${fr(n + m, 4)}`] }; },
      () => { const n = ri(1, 3), N = p * a ** (n + 3), d = (n + 1) * (n + 3); return { q: `Evaluate $\\int_0^{${a}}\\!\\int_0^x ${mono(p, 'x' + pw('y', n))}\\,dy\\,dx$`, f: [{ l: 'Answer', t: 'num', a: N / d }], s: [`=\\int_0^{${a}}\\left[\\frac{${mono(p, 'xy^{' + (n + 1) + '}')}}{${n + 1}}\\right]_0^xdx`, `=${fr(p, n + 1) === '1' ? '' : fr(p, n + 1)}\\int_0^{${a}}x^{${n + 2}}\\,dx`, `=${fr(p, n + 1) === '1' ? '' : fr(p, n + 1)}\\left[\\frac{x^{${n + 3}}}{${n + 3}}\\right]_0^{${a}}`, `! =${fr(N, d)}`] }; },
      () => ({ q: `Evaluate $\\int_0^1\\!\\int_x^1(x+${mono(p, 'y')})\\,dy\\,dx$`, f: [{ l: 'Answer', t: 'num', a: 1 / 6 + p / 3 }], s: [`=\\int_0^1\\left[xy+\\frac{${mono(p, 'y^2')}}{2}\\right]_x^1dx`, `=\\int_0^1\\left[\\left(x+${fr(p, 2)}\\right)-\\left(x^2+\\frac{${mono(p, 'x^2')}}{2}\\right)\\right]dx`, `=\\left[\\frac{x^2}{2}+${fr(p, 2)}x-\\frac{x^3}{3}-\\frac{${mono(p, 'x^3')}}{6}\\right]_0^1`, `=\\frac12+${fr(p, 2)}-\\frac13-${fr(p, 6)}`, `! =${fr(1 + 2 * p, 6)}`] }),
      () => { const w = ri(2, 4), v = ri(2, 4); return { q: `Evaluate $\\int_1^{${w}}\\!\\int_1^{${v}}\\frac{dx\\,dy}{xy}$`, f: [{ l: 'Answer', t: 'num', a: Math.log(w) * Math.log(v) }], s: [`=\\int_1^{${w}}\\frac1y\\left[\\ln x\\right]_1^{${v}}dy`, `=\\ln ${v}\\left[\\ln y\\right]_1^{${w}}`, `! =\\ln ${v}\\,\\ln ${w}`] }; },
    ])();
  },
  triple() {
    const a = ri(1, 3), b = ri(1, 3), c = ri(1, 3), k = ri(1, 6);
    return pick([
      () => { const n = k * a * a * b ** 3 * c * c; return { q: `Evaluate $\\int_0^{${a}}\\!\\int_0^{${b}}\\!\\int_0^{${c}}${mono(k, 'xy^2z')}\\,dz\\,dy\\,dx$`, f: [{ l: 'Answer', t: 'num', a: n / 12 }], s: [`=\\int_0^{${a}}\\int_0^{${b}}\\left[\\frac{${mono(k, 'xy^2z^2')}}{2}\\right]_0^{${c}}dy\\,dx`, `=${fr(k * c * c, 2)}\\int_0^{${a}}\\int_0^{${b}}xy^2\\,dy\\,dx`, `=${fr(k * c * c, 2)}\\int_0^{${a}}\\left[\\frac{xy^3}{3}\\right]_0^{${b}}dx`, `=${fr(k * c * c * b ** 3, 6)}\\int_0^{${a}}x\\,dx`, `=${fr(k * c * c * b ** 3, 6)}\\left[\\frac{x^2}{2}\\right]_0^{${a}}`, `! =${fr(n, 12)}`] }; },
      () => { const n = k * a ** 4; return { q: `Evaluate $\\int_0^{${a}}\\!\\int_0^x\\!\\int_0^y ${mono(k, 'z')}\\,dz\\,dy\\,dx$`, f: [{ l: 'Answer', t: 'num', a: n / 24 }], s: [`=\\int_0^{${a}}\\int_0^x\\left[\\frac{${mono(k, 'z^2')}}{2}\\right]_0^ydy\\,dx`, `=\\int_0^{${a}}\\int_0^x\\frac{${mono(k, 'y^2')}}{2}\\,dy\\,dx`, `=\\int_0^{${a}}\\left[\\frac{${mono(k, 'y^3')}}{6}\\right]_0^xdx`, `=\\int_0^{${a}}\\frac{${mono(k, 'x^3')}}{6}\\,dx`, `=\\left[\\frac{${mono(k, 'x^4')}}{24}\\right]_0^{${a}}`, `! =${fr(n, 24)}`] }; },
      () => { const n = a * b * c * (a + b + c); return { q: `Evaluate $\\int_0^{${a}}\\!\\int_0^{${b}}\\!\\int_0^{${c}}(x+y+z)\\,dz\\,dy\\,dx$`, f: [{ l: 'Answer', t: 'num', a: n / 2 }], s: [`=\\int_0^{${a}}\\int_0^{${b}}\\left[xz+yz+\\frac{z^2}{2}\\right]_0^{${c}}dy\\,dx`, `=\\int_0^{${a}}\\int_0^{${b}}\\left(${mono(c, 'x')}+${mono(c, 'y')}+${fr(c * c, 2)}\\right)dy\\,dx`, `=\\int_0^{${a}}\\left(${mono(b * c, 'x')}+${fr(c * b * b, 2)}+${fr(b * c * c, 2)}\\right)dx`, `=${fr(b * c * a * a, 2)}+${fr(a * c * b * b, 2)}+${fr(a * b * c * c, 2)}`, `! =${fr(n, 2)}`] }; },
    ])();
  },
  separable() {
    const a = nz(-5, 6), b = nz(-6, 6), x0 = ri(0, 2), y0 = ri(-3, 6);
    const F = (q, a, s) => ({ q, f: [{ l: '$y=$', t: 'expr', a, v: ['x'] }], s });
    return pick([
      () => { const n2 = 2 * y0 - a * x0 * x0 - 2 * b * x0, gen = add([Math.abs(a) === 2 ? mono(a / 2, 'x^2') : a % 2 ? `${a < 0 ? '-' : ''}\\frac{${mono(Math.abs(a), 'x^2')}}{2}` : mono(a / 2, 'x^2'), mono(b, 'x')]);
        return F(`Solve $\\dd{y}{x}=${add([mono(a, 'x'), String(b)])}$, given $y=${y0}$ when $x=${x0}$`, `${a}x^2/2+${b}x+(${n2}/2)`, [`dy=(${add([mono(a, 'x'), String(b)])})\\,dx`, `y=${gen}+c`, `# Since y = ${y0} when x = ${x0}:`, `c=${fr(n2, 2)}`, `! y=${add([gen, fr(n2, 2)])}`]); },
      () => { const p = ri(2, 6), q = ri(1, 4), c = y0 + q; return F(`Solve $x\\dd{y}{x}=${p}-${2 * q}x^2$, given $y=${y0}$ when $x=1$`, `${p}ln(x)-${q}x^2+(${c})`, [`\\dd{y}{x}=\\frac{${p}}{x}-${2 * q}x`, `y=${p}\\ln x-${mono(q, 'x^2')}+c`, `# Since y = ${y0} when x = 1, and ln 1 = 0:`, `${y0}=0-${q}+c`, `c=${c}`, `! y=${add([`${p}\\ln x-${mono(q, 'x^2')}`, String(c)])}`]); },
      () => { const k = ri(1, 4), A = ri(2, 6), K = k === 1 ? '' : k; return F(`Solve $\\dd{y}{x}=${2 * k}xy$, given $y=${A}$ when $x=0$`, `${A}e^(${k}x^2)`, [`\\frac{dy}{y}=${2 * k}x\\,dx`, `\\ln y=${K}x^2+c`, `y=A\\,e^{${K}x^2}`, '? $e^c$ is only a number, so call it $A$.', `# Since y = ${A} when x = 0:`, `A=${A}`, `! y=${A}\\,e^{${K}x^2}`]); },
      () => { const k = ri(2, 5), p = ri(1, 4); return F(`Solve $\\dd{y}{x}=\\cos ${k}x-${2 * p}x$, given $y=${y0}$ when $x=0$`, `sin(${k}x)/${k}-${p}x^2+(${y0})`, [`dy=(\\cos ${k}x-${2 * p}x)\\,dx`, `y=\\frac{1}{${k}}\\sin ${k}x-${mono(p, 'x^2')}+c`, `# Since y = ${y0} when x = 0:`, `c=${y0}`, `! y=${add([`\\frac{1}{${k}}\\sin ${k}x-${mono(p, 'x^2')}`, String(y0)])}`]); },
    ])();
  },
  exact() {
    const a = ri(1, 4), b = nz(-6, 6), c = nz(-4, 4), k = ri(1, 5);
    const F = (q, ans, s) => ({ q, f: [{ l: 'Solution $=c$', t: 'expr', a: ans, v: ['x', 'y'], upTo: 1, h: 'Type the left side only' }], s });
    const head = (M, N, d) => [`M=${M}`, `N=${N}`, `\\pd{M}{y}=${d},\\qquad\\pd{N}{x}=${d}`, '\\pd{M}{y}=\\pd{N}{x}\\qquad\\text{The equation is exact.}'];
    return pick([
      () => { const M = add([mono(2 * a, 'xy'), String(b)]), N = add([mono(a, 'x^2'), mono(2 * c, 'y')]); return F(`Solve $(${M})\\,dx+(${N})\\,dy=0$`, `${a}x^2y+${b}x+${c}y^2`, [...head(M, N, mono(2 * a, 'x')), `\\int(${M})\\,dx+\\int ${mono(2 * c, 'y')}\\,dy=c`, `! ${add([mono(a, 'x^2y'), mono(b, 'x'), mono(c, 'y^2')])}=c`]); },
      () => { const M = `y+${2 * a}x`, N = add(['x', mono(2 * c, 'y')]); return F(`Solve $(${M})\\,dx+(${N})\\,dy=0$`, `xy+${a}x^2+${c}y^2`, [...head(M, N, '1'), `\\int(${M})\\,dx+\\int ${mono(2 * c, 'y')}\\,dy=c`, `! ${add(['xy', mono(a, 'x^2'), mono(c, 'y^2')])}=c`]); },
      () => { const M = `(e^y+${k})\\cos x`, N = 'e^y\\sin x'; return F(`Solve $${M}\\,dx+${N}\\,dy=0$`, `(e^y+${k})sin(x)`, [...head(M, N, 'e^y\\cos x'), `\\int ${M}\\,dx+\\int0\\,dy=c`, `! (e^y+${k})\\sin x=c`]); },
      () => { const M = `y\\cos x+${2 * a}x`, N = `\\sin x+${k}`; return F(`Solve $(${M})\\,dx+(${N})\\,dy=0$`, `y sin(x)+${a}x^2+${k}y`, [...head(M, N, '\\cos x'), `\\int(${M})\\,dx+\\int ${k}\\,dy=c`, `! y\\sin x+${mono(a, 'x^2')}+${mono(k, 'y')}=c`]); },
    ])();
  },
  linear() {
    const E = (m, v = 'x') => m === 0 ? '' : `e^{${mono(m, v)}}`, B = m => m === 0 ? 'm' : `(m${sg(-m)})`;
    const poly = (c, L) => add(c.map((k, i) => mono(k, i === 0 ? '' : pw(L, i))).reverse());
    const y2 = c => add(c.map((k, i) => mono(k, i === 0 ? 'y' : i === 1 ? '\\dd{y}{x}' : `\\frac{d^${i}y}{dx^${i}}`)).reverse());
    const mul = rs => rs.reduce((c, r) => { const o = Array(c.length + 1).fill(0); c.forEach((k, i) => { o[i + 1] += k; o[i] -= k * r; }); return o; }, [1]);
    const kind = pick(['two', 'two', 'rep', 'rep', 'three', 'three1']);
    let p = nz(-4, 4), q; do q = nz(-4, 4); while (q === p); let r; do r = nz(-3, 3); while (r === p || r === q);
    const S = n => `$y=${n}$`;
    let rs, right, wrong;
    if (kind === 'two') { rs = [p, q]; right = `c_1${E(p)}+c_2${E(q)}`; wrong = p === -q ? [`c_1${E(2 * p)}+c_2${E(2 * q)}`, `(c_1+c_2x)${E(p)}`, `(c_1+c_2x)${E(q)}`] : [`c_1${E(-p)}+c_2${E(-q)}`, `(c_1+c_2x)${E(p)}`, `(c_1+c_2x)${E(q)}`]; }
    if (kind === 'rep') { rs = [p, p]; right = `(c_1+c_2x)${E(p)}`; wrong = [`(c_1+c_2)${E(p)}`, `(c_1+c_2x)${E(-p)}`, `c_1${E(p)}+c_2${E(-p)}`]; }
    if (kind === 'three') { rs = [p, p, q]; right = `(c_1+c_2x)${E(p)}+c_3${E(q)}`; wrong = [`(c_1+c_2)${E(p)}+c_3${E(q)}`, `c_1${E(p)}+(c_2+c_3x)${E(q)}`, `(c_1+c_2x+c_3x^2)${E(p)}`]; }
    if (kind === 'three1') { rs = [p, q, r]; right = `c_1${E(p)}+c_2${E(q)}+c_3${E(r)}`; wrong = [`(c_1+c_2x)${E(p)}+c_3${E(r)}`, `(c_1+c_2x+c_3x^2)${E(p)}`, `c_1${E(p)}\\cdot c_2${E(q)}\\cdot c_3${E(r)}`]; }
    const c = mul(rs);
    return { q: `Solve $${y2(c)}=0$`, f: [{ l: 'Roots', t: 'roots', a: rs, h: 'Separate with commas, write a repeated root twice' }, picks('The solution is', S(right), wrong.map(S))],
      s: [`(${poly(c, 'D')})\\,y=0`, `\\text{A.E:}\\quad ${poly(c, 'm')}=0`, `${rs.map(B).join('')}=0`, `m=${rs.join(',\\;')}`, `! y=${right}`, ...(kind === 'rep' || kind === 'three' ? ['? The root comes twice. Without the $x$, the two constants would join into one.'] : [])] };
  },
};
/* Reasons for the changing-number questions: [which question, which line, the reason]. The first line that fits gets it, once, and never above another reason. */
const R = String.raw, WHYS = {
  domain: [[/sqrt/, /^[^!#?].*\\ge ?0$/, R`This is what is under the root in the question. A square root accepts only $0$ or a positive number.`], [/\\ln/, /^[^!#?].*>0$/, R`This is what is inside the $\ln$ in the question, and $\ln$ accepts only positive numbers.`], [/frac/, /\\ne ?0$/, R`This is the denominator, and you can never divide by $0$.`]],
  limit: [[/sqrt/, /^=.*\\frac\{.*sqrt.*sqrt/, R`It is a difference of squares: $a^2-b^2=(a-b)(a+b)$, where $a$ is the root. One bracket cancels.`]],
  partial: [[/\\sin|\\cos/, /^! \\pd\{z\}\{x\}/, R`The derivative of $\sin$ is $\cos$, and the derivative of $\cos$ is $-\sin$. The number in front comes from the inside.`], [/\\ln/, /^! \\pd\{z\}\{x\}/, R`The derivative of $\ln$ is the derivative of the inside over the inside.`], [/e\^/, /^! \\pd\{z\}\{x\}/, R`$e$ to a power stays the same, times the derivative of the power.`], [/frac\{\d*x\}/, /^z=/, R`The same question, with the fraction written as a negative power. Now the power rule works.`]],
  second: [[/\\sin|\\cos/, /^f_y=/, R`The derivative of $\sin$ is $\cos$, times the number from the inside. $x$ is only a number here.`], [/e\^/, /^f_y=/, R`$e$ to a power stays the same, times the derivative of the power. $x$ is only a number here.`]],
  chain: [[/./, /^\\dd\{z\}\{t\}=\\pd/, R`$z$ depends on $x$ and $y$, and both depend on $t$. So go through each one and add. Then write $x$ and $y$ with $t$.`], [/./, /^\\pd\{z\}\{x\}=/, R`By $x$, $y$ is a number. By $y$, $x$ is a number.`], [/./, /^\\dd\{x\}\{t\}=/, R`$x$ and $y$ with $t$ are given in the question, so differentiate each one by $t$.`], [/./, /^=/, R`Put the four from above in the rule, and write $x$ and $y$ with $t$. The answer must have only $t$.`]],
  jacobian: [[/./, /vmatrix/, R`First row: the derivatives of $u$ by each letter. The next row is $v$, and so on.`],
    [/w\$/, /^=1\(1-0\)/, R`Open along the first row, signs $+\;-\;+$. For each number cover its row and column, then multiply the four that stay crosswise, ↘ minus ↙.`],
    [/w\$/, /^=1\+/, R`Minus times minus is plus, so the second part is positive.`], [/w\$/, /^! /, R`$J\,J'=1$. The question wants the opposite one, so it is $1$ over the one you found.`],
    [/./, /^=\(/, R`Multiply crosswise, ↘ minus ↙. The first two are on ↘ and the last two are on ↙.`]],
  depend: [[/./, /vmatrix/, R`First row: the derivatives of $u$ by $x$ and by $y$. Second row: the same for $v$.`], [/./, /^=.*-/, R`Multiply crosswise, ↘ minus ↙.`], [/./, /^=0$/, R`The two parts are the same, so one minus the other is $0$. That means dependent.`], [/./, /^! J/, R`Dependent only when $J=0$.`], [/./, /^! v=/, R`We want $v$ written with $u$ only, so put $u$ in place of what it equals in the question.`]],
  maxmin: [[/./, /^f_x=.*=0/, R`At a stationary point the surface is flat, so both first derivatives are $0$.`], [/./, /^x=/, R`It comes from the line above: move the number, divide by $3$, then take the root. A root gives $+$ and $-$.`], [/./, /^y=/, R`It comes from the line above, after you move the number and divide.`],
    [/./, /^f_\{xx\}=6x,/, R`$f_x$ by $x$ again, $f_y$ by $y$ again, and $f_x$ by $y$. We need the three for the test.`], [/./, /^\\D=f/, R`You memorize this formula.<br>$\D>0$ and $f_{xx}>0$: minimum.<br>$\D>0$ and $f_{xx}<0$: maximum.<br>$\D<0$: saddle point.`],
    [/./, /^\\D=\(|^\\D=0/, R`The numbers come from putting the point in $f_{xx}$, $f_{yy}$ and $f_{xy}$.`], [/./, /^f=/, R`Put the point in the question.`]],
  taylor: [[/./, /^f=/, R`The number is $f$ with the point put in place of $x$ and $y$. Do the same in every line below.`], [/./, /^! /, R`Each number goes in its place in the formula. $\tfrac12f_{xx}$ and $\tfrac12f_{yy}$ are half of their numbers.`]],
  double: [[/dx\\,dy|dxdy/, /^=.*\\left\[\\ln x/, R`$\int\frac1x\,dx=\ln x$. The $\frac1y$ is a number here, so it waits outside.`], [/dy\\,dx|dydx/, /^=.*\\left\[/, R`The inside is $dy$, so $x$ is only a number here.`], [/dy\\,dx/, /^=(?!.*\\left\[).*\\int|^=\\int_0\^1\\left\[\\left/, R`Put the top limit of $y$, then subtract the bottom limit.`]],
  triple: [[/./, /^=.*\\left\[/, R`Start with the inside, $dz$. $x$ and $y$ are only numbers here.`], [/./, /^=(?!.*\\left\[).*\\int/, R`Put the top limit of $z$, then subtract the bottom limit.`]],
  separable: [[/./, /^\\frac\{dy\}\{y\}/, R`Put every $y$ on one side with $dy$ and every $x$ on the other side with $dx$.`], [/\\cos/, /^y=/, R`The integral of $\cos$ is $\sin$, divided by the number inside.`], [/x\\dd/, /^\\dd\{y\}\{x\}=/, R`Divide both sides by $x$ to get $\dd{y}{x}$ alone.`], [/./, /^dy=/, R`Multiply both sides by $dx$, to get $dy$ alone. Then integrate both sides.`], [/x\\dd/, /^y=.*\\+c$/, R`Integrate both sides. $\frac1x$ gives $\ln x$, and $x$ gives $\frac{x^2}{2}$. $c$ comes from integrating.`], [/./, /^y=.*\\+c$/, R`Integrate both sides: add $1$ to the power and divide by it. $c$ comes from integrating.`], [/./, /^! y=/, R`Put the number you just found in the general solution.`]],
  exact: [[/./, /^N=/, R`It is what is beside $dy$ in the question.`], [/./, /^\\pd\{M\}\{y\}=(?!\\pd)/, R`$M$ by $y$, so $x$ is a number. $N$ by $x$, so $y$ is a number.`],
    [/./, /^\\int\(?.*=c$/, R`The first integral is $M$ from the question. The second has only the terms of $N$ with no $x$.`], [/\\cos x/, /^! /, R`The integral of $\cos x$ is $\sin x$. The rest is a number here, so it stays.`], [/./, /^! /, R`In the first integral $y$ is a number: add $1$ to the power of $x$ and divide by it. Do the same by $y$ in the second.`]],
  linear: [[/./, /^\\text\{A\.E/, R`$D$ means $\frac{d}{dx}$. Put $y=e^{mx}$: every derivative brings down one $m$, so $D$ becomes $m$.`]],
};
/* The formula each one uses, written as its own step before the first line that fits. */
const FORM = {
  maxmin: [/^# At|^\\D=/, '# The test:', '\\D=f_{xx}f_{yy}-(f_{xy})^2'],
  taylor: [/^f=/, '# 1. Write the formula:', '\\begin{aligned}f(x,y)={}&f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)\\\\&+\\tfrac12f_{xx}(a,b)(x-a)^2+f_{xy}(a,b)(x-a)(y-b)\\\\&+\\tfrac12f_{yy}(a,b)(y-b)^2+\\cdots\\end{aligned}', "? This is Taylor's formula, you memorize it. It needs six numbers, so we find them next. $a$ and $b$ are the two numbers of the point.", '# 2. Find the six numbers at the point:'],
  exact: [/^\\int/, '# The formula:', '\\int M\\,dx+\\int(N\\text{ without the terms that have }x)\\,dy=c', '? You memorize this formula, and it works only when the equation is exact. The first integral already gives every term that has $x$, so from $N$ we take only what has no $x$.'],
};
for (const k in FORM) { const make = GENS[k], [at, ...add] = FORM[k]; GENS[k] = () => { const g = make(), i = g.s.findIndex(x => at.test(x)); if (i >= 0) g.s.splice(i, 0, ...add); if (k === 'taylor') g.s.splice(g.s.length - 1, 0, '# 3. Put them in the formula:'); return g; }; }
for (const k in WHYS) { const make = GENS[k]; GENS[k] = () => { const g = make(); for (const [q, line, why] of WHYS[k]) { if (!q.test(g.q)) continue; const i = g.s.findIndex(x => line.test(x)); if (i >= 0 && !(g.s[i + 1] || '').startsWith('? ')) g.s.splice(i + 1, 0, '? ' + why); } return g; }; }
/* What is still without a reason after that: every line that fits gets one. */
const INT = R`Integrate: add $1$ to the power and divide by it. A number in front stays.`, LIM = R`Put the top limit, then subtract the bottom limit.`;
const REST = {
  domain: [[/^! D=\\R/, R`Nothing can go wrong, so every point works. $\R^2$ means every point in the plane.`], [/^! /, R`It is the line above, only read from the other side.`, /^\d+>/], [/^! /, R`Move one part to the other side, so its sign changes. Every point that makes this true is in the domain.`], [/./, R`Move the terms to the other side, so their signs change.`]],
  partial: [[/^! .*\\frac/, R`It is the line above. The negative power goes to the bottom and becomes positive.`, /^\\pd/], [/\{x\}=/, R`Only $x$ moves, so $y$ is a number.`], [/\{y\}=/, R`Only $y$ moves, so $x$ is a number.`], [/./, R`It comes from the question, written in an easier way to differentiate.`]],
  second: [[/^f_x=/, R`$f$ by $x$. $y$ is a number here.`], [/^f_y=/, R`$f$ by $y$. $x$ is a number here.`], [/f_\{xx\}=/, R`$f_x$ from above, by $x$ again.`], [/f_\{yy\}=/, R`$f_y$ from above, by $y$ again.`], [/f_\{xy\}=/, R`$f_x$ from above, but now by $y$.`]],
  chain: [[/^! /, R`Add the terms that have the same power of $t$.`], [/./, R`Open the brackets from the line above.`]],
  jacobian: [[/^! /, R`It is the line above after you multiply.`], [/./, R`Multiply crosswise, ↘ minus ↙.`]],
  depend: [[/^u_x=/, R`$u$ is in the question. By $x$, $y$ is a number. By $y$, $\frac1y$ gives $-\frac{1}{y^2}$.`], [/^v_x=/, R`It is a fraction, so use the quotient rule: $\frac{(\text{der first})(\text{second})-(\text{der second})(\text{first})}{(\text{second})^2}$`], [/^J=/, R`Multiply crosswise, ↘ minus ↙: $u_xv_y-u_yv_x$.`], [/^v=\\ln/, R`Adding two $\ln$ multiplies their insides.`], [/^v=/, R`$v$ in the question is this bracket squared. Open it and you get the same three terms.`], [/./, R`It is the line above after you multiply.`]],
  maxmin: [[/^f_y=/, R`$f$ by $y$, so $x$ is a number. It is $0$ because the surface is flat there.`], [/^f_\{xx\}=/, R`The number comes from putting $x$ of the point in $6x$. Its sign tells minimum or maximum.`], [/^\\D=/, R`The numbers come from putting the point in $f_{xx}$, $f_{yy}$ and $f_{xy}$.`], [/Saddle/, R`It is a saddle point because $\D$ is negative.`], [/Minimum/, R`It is a minimum because $\D>0$ and $f_{xx}>0$.`], [/Maximum/, R`It is a maximum because $\D>0$ and $f_{xx}<0$.`]],
  taylor: [[/^f_x=/, R`$f$ by $x$, so $y$ is a number. Then put the point in it.`], [/^f_y=/, R`$f$ by $y$, so $x$ is a number. Then put the point in it.`], [/^f_\{xy\}=/, R`$f_x$ from above, by $y$. Then put the point in it.`], [/^f_\{xx\}=/, R`$f_x$ from above, by $x$ again. Then put the point in it.`], [/^f_\{yy\}=/, R`$f_y$ from above, by $y$ again. Then put the point in it.`]],
  double: [[/^! =|^=[\d\\]/, R`Only numbers are left, so work them out from the line above.`, /^(?!.*(\\right\]|\\int))/], [/\\ln [xy]\\right\]/, R`The integral of $\frac1y$ is $\ln y$. The number in front comes from the top limit of $x$, and $\ln1=0$.`], [/\\left\[/, INT], [/./, LIM]],
  triple: [[/^! =|^=[\d\\]/, R`Only numbers are left, so work them out from the line above.`, /^(?!.*(\\right\]|\\int))/], [/\\left\[/, INT], [/./, LIM]],
  separable: [[/^\\ln y=/, R`Integrate both sides. $\frac1y$ gives $\ln y$, and $c$ comes from integrating.`], [/^A=/, R`Put the numbers from the question in the line above. $e^0=1$.`], [/^y=/, INT], [/^c=/, R`Move the numbers to the other side, so $c$ is alone.`, /^-?\d/], [/./, R`The numbers come from the question. Put them in the line above to find $c$.`]],
  exact: [[/^M=/, R`It is what is beside $dx$ in the question.`], [/Exact|exact/, R`The two answers above are the same. Only then can we use the formula.`], [/./, R`The first integral is $M$ from the question. The second has only the terms of $N$ with no $x$.`]],
  linear: [[/^\(/, R`$D$ is only a short way to write $\frac{d}{dx}$, so $\frac{d^2y}{dx^2}$ becomes $D^2y$.`], [/^m=/, R`Each bracket is $0$, so $m$ is the number inside with the opposite sign.`], [/^! /, R`Each root goes in the power of its own $e$, with its own constant in front.`], [/./, R`Factor the line above. The calculator, EQN mode, gives the same roots.`]],
};
for (const k in REST) { const make = GENS[k]; GENS[k] = () => { const g = make(); g.s = g.s.flatMap((x, i) => { if (/^[#?]/.test(x) || (g.s[i + 1] || '').startsWith('? ')) return [x]; const was = g.s.slice(0, i).filter(l => !/^[#?]/.test(l)).pop() || '', w = REST[k].find(([re, , prev]) => re.test(x) && (!prev || prev.test(was))); return w ? [x, '? ' + w[1]] : [x]; }); return g; }; }
if (typeof module !== 'undefined') module.exports = { parseMath, evalMath, texMath, checkField, GENS };
