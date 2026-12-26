/* Practice with different circuits. A circuit is a row of branches: sh = the branches that go down, se = the branches along the top.
   One element is [kind, value, direction]: V down 1 = + on top, V along the top 1 = + on the left, I down 1 = arrow up, I along the top 1 = arrow to the right.
   The same description draws the circuit, writes the equations and gives the solution. */
const NET = (() => {
  const UN = { R: 'Ω', V: 'V', I: 'A' }, has = (b, k) => b.some(e => e[0] === k), res = b => b.reduce((s, e) => s + (e[0] === 'R' ? e[1] : 0), 0), only = (b, k) => b.length > 0 && b.every(e => e[0] === k);
  const sg = v => (v < 0 ? '-' : '+') + Math.abs(v), neg = v => v < 0 ? `(${nf(v)})` : nf(v), coin = () => pick([1, -1]);
  /* names in the order they are met, then the text of the circuit. o.t = 'n' node names, 'm' mesh names, o.ab = resistor on the way to a */
  function text(N, o = {}) {
    const cnt = { R: 0, V: 0, I: 0 }, nm = e => { e.n = e[0] + ++cnt[e[0]]; return e; }, H = N.sh.some(b => b.length > 1) ? 4.2 : 3, X = [0], T = []; N.sh.forEach((b, i) => { b.forEach(nm); if (N.se[i]) N.se[i].forEach(nm); });
    N.se.forEach(b => X.push(+(X.at(-1) + (b.length > 1 ? 2.4 * b.length : 3)).toFixed(3)));
    const el = (e, p, q, side) => { const back = (e[0] === 'V' && e[2] === -1) || (e[0] === 'I' && e[2] === (p[0] === q[0] ? 1 : -1)); T.push(`${e.n} ${(back ? [q, p] : [p, q]).map(z => z.map(v => +v.toFixed(3)).join()).join(' ')} ${e[1]}${UN[e[0]]}${side ? ' side=' + side : ''}${e[3] ? ' ' + e[3] : ''}`); };
    N.sh.forEach((b, i) => { if (!b.length) { T.push(`W ${X[i]},0 ${X[i]},${H}`); return; } const h = H / b.length; b.forEach((e, j) => el(e, [X[i], j * h], [X[i], (j + 1) * h], i === N.sh.length - 1 && i && !N.ab ? '' : 'l')); });
    N.se.forEach((b, i) => { if (!b.length) { T.push(`W ${X[i]},0 ${X[i + 1]},0`); return; } const w = (X[i + 1] - X[i]) / b.length; b.forEach((e, j) => el(e, [X[i] + j * w, 0], [X[i] + (j + 1) * w, 0])); });
    let end = X.at(-1); if (N.ab) { const x = +(end + 2.6).toFixed(3); if (N.rs) { N.rs.n = 'R' + (cnt.R + 1); el(N.rs, [end, 0], [x, 0]); } else T.push(`W ${end},0 ${x},0`); T.push(`T a ${x},0 t`, `T b ${x},${H} b`, `W ${x},0 ${x},${H} ?sc`, `A ${x},${H / 2} d I_N ?sc`, `W ${x},0 ${+(x + 1.4).toFixed(3)},0 ?rl`, `RL ${+(x + 1.4).toFixed(3)},0 ${+(x + 1.4).toFixed(3)},${H} 1Ω lab=R_L ?rl`, `W ${x},${H} ${+(x + 1.4).toFixed(3)},${H} ?rl`); end = x; }
    T.push(`W 0,${H} ${end},${H}`); if (N.gnd) T.push(`GND ${X.at(-1) / 2},${H}`);
    if (N.nn) N.nn.forEach((n, i) => { if (n.name) T.push(`N ${n.name.replace(/(\d)/, '_$1')} ${X[i]},0 t${N.ab ? ' ?v' : ''}`); });
    if (N.mm) N.se.forEach((b, i) => T.push(`M ${N.mm}_${i + 1} ${(X[i] + (X[i + 1] - X[i]) * (X[i + 1] - X[i] > 4 ? .42 : .36)).toFixed(2)},${(H * .56).toFixed(2)} ${[...N.sh[i], ...b, ...N.sh[i + 1]].map(e => e.n).join() || 'x'}${N.ab ? ' ?m' : ''}`));
    return T.join('\n');
  }
  let id = 0; const save = N => { const k = 'net' + ++id; CK[k] = text(N, {}); N.c = k; return k; };
  /* mesh equations: i goes up on the left of its mesh, right along the top, down on the right */
  function mesh(N, c) {
    const m = N.mm, n = N.se.length, V = N.se.map((_, i) => m + (i + 1)), E = [], src = [], link = [];
    const cur = (j, up) => up ? (j === 0 ? V[0] : `(${V[j]}-${V[j - 1]})`) : (j === n ? V[n - 1] : `(${V[j - 1]}-${V[j]})`);
    const side = (j, up) => (up ? [...N.sh[j]].reverse() : N.sh[j]).map(e => e[0] === 'R' ? [`${e[1]} Ω`, `${e[1]}${cur(j, up)}`, e] : [`${e[1]} V`, `${(up ? -1 : 1) * e[2] < 0 ? '-' : ''}${e[1]}`, e]);
    const top = j => N.se[j].map(e => e[0] === 'R' ? [`${e[1]} Ω`, `${e[1]}${V[j]}`, e] : [`${e[1]} V`, `${e[2] < 0 ? '-' : ''}${e[1]}`, e]);
    const known = Array(n).fill(null), I = b => b.find(e => e[0] === 'I');
    N.se.forEach((b, j) => { const e = I(b); if (e) known[j] = [e, e[2]]; }); { const a = I(N.sh[0]), z = I(N.sh[n]); if (a) known[0] = [a, a[2]]; if (z) known[n - 1] = [z, -z[2]]; }
    known.forEach((k, j) => { if (k) src.push({ l: `The ${k[0][1]} A source is only in mesh ${j + 1}`, c, st: 'e:' + k[0].n, k: j, val: k[1] * k[0][1], why: `The ${k[0][1]} A source is on the outside and points ${k[1] > 0 ? 'with' : 'against'} $${vt(V[j])}$, so it gives $${vt(V[j])}$ directly.`, terms: [[`$${vt(V[j])}$`, V[j]], [`${k[0][1]} A`, String(-k[1] * k[0][1])]] }); });
    const gr = []; for (let j = 0; j < n; j++) if (j && I(N.sh[j])) gr.at(-1).push(j); else gr.push([j]);
    gr.forEach(g => { if (!g.some(j => known[j])) { const t = [...side(g[0], true), ...g.flatMap(top), ...side(g.at(-1) + 1, false)], sup = g.length > 1; if (t.length) E.push({ l: sup ? `KVL around the supermesh of ${g.map(j => j + 1).join(' and ')}` : `KVL in mesh ${g[0] + 1}`, c, st: 'e:' + t.map(x => x[2].n).join(), lead: g[0], why: sup ? 'You do not know the voltage of a current source, so go around it.' : t.some(x => /\(/.test(x[1])) ? `${t.filter(x => /\(/.test(x[1])).map(x => `The ${x[0]} is shared, so its current is $${texOf(x[1].match(/\((.*)\)/)[1])}$.`).join(' ')}` : '', terms: t.map(x => [x[0], x[1]]) }); }
      g.slice(1).forEach(j => { const e = I(N.sh[j]), [a, b] = e[2] > 0 ? [V[j], V[j - 1]] : [V[j - 1], V[j]]; link.push({ l: `KCL for the ${e[1]} A source`, c, st: 'e:' + e.n, lead: V.indexOf(a), why: `The arrow goes ${e[2] > 0 ? 'up' : 'down'}, the same way as $${vt(a)}$ in that branch, so $${vt(a)}$ comes first.`, terms: [[`$${vt(a)}$`, a], [`$${vt(b)}$`, '-' + b], [`${e[1]} A`, '-' + e[1]]] }); }); });
    const put = w => { const q = [...w]; known.forEach((k, j) => { if (k) { q[n] += q[j] * k[1] * k[0][1]; q[j] = 0; } }); return q; }; if (src.length) [...E, ...link].forEach(e => { e.put = put; });
    return { V, E: [...src, ...E, ...link] };
  }
  /* node equations: all currents leave the node */
  function names(N, L) { let q = 0; N.nn = N.sh.map(b => !b.length ? { v: 0 } : only(b, 'V') ? { v: b.reduce((s, e) => s + e[2] * e[1], 0) } : { name: L + ++q }); if (q === 1) N.nn.forEach(n => { if (n.name) n.name = L; }); return N; }
  function node(N, c, ab) {
    const S = ab ? { sh: [...N.sh, []], se: [...N.se, [N.rs]], nn: [...N.nn, { v: 0 }] } : N, nn = S.nn, V = nn.filter(n => n.name).map(n => n.name), E = [], link = [], K = nn.map(() => []);
    const dif = (a, z) => { const c0 = (a.name ? 0 : a.v) - (z.name ? 0 : z.v), s = (a.name || '') + (z.name ? '-' + z.name : ''); return { s, c0 }; }, frac = (a, z, off, r) => { const { s, c0 } = dif(a, z), k = c0 + off, b = s ? s + (k ? sg(k) : '') : String(k); return /[-+]/.test(b.slice(1)) || b[0] === '-' ? `(${b})/${r}` : `${b}/${r}`; };
    S.sh.forEach((b, i) => { if (!nn[i].name) return; const e = b.find(x => x[0] === 'I'); if (e) K[i].push([`${e[1]} A`, `${e[2] > 0 ? '-' : ''}${e[1]}`, e]); else { const v = b.reduce((s, x) => s + (x[0] === 'V' ? x[2] * x[1] : 0), 0); K[i].push([`${res(b)} Ω`, frac(nn[i], { v: 0 }, -v, res(b)), b.find(x => x[0] === 'R')]); } });
    S.se.forEach((b, i) => { const l = nn[i], r = nn[i + 1], e = b.find(x => x[0] === 'I'), v = b.reduce((s, x) => s + (x[0] === 'V' ? x[2] * x[1] : 0), 0); if (e) { if (l.name) K[i].push([`${e[1]} A`, `${e[2] < 0 ? '-' : ''}${e[1]}`, e]); if (r.name) K[i + 1].push([`${e[1]} A`, `${e[2] > 0 ? '-' : ''}${e[1]}`, e]); return; }
      if (only(b, 'V')) { const [a, z] = v > 0 ? [l, r] : [r, l]; K[i].tie = 1; link.push({ l: `KVL for the ${b[0][1]} V source`, c, st: 'e:' + b[0].n, lead: V.indexOf(a.name), why: `The + side is at $${vt(a.name)}$, so it is ${b[0][1]} V higher.`, terms: [[`$${vt(a.name)}$`, a.name], [`$${vt(z.name)}$`, '-' + z.name], [`${b[0][1]} V`, '-' + b[0][1]]] }); return; }
      const r0 = b.find(x => x[0] === 'R'); if (!r0) return; if (l.name) K[i].push([`${res(b)} Ω`, frac(l, r, -v, res(b)), r0]); if (r.name) K[i + 1].push([`${res(b)} Ω`, frac(r, l, v, res(b)), r0]); });
    let i = 0; while (i < nn.length) { const g = [i]; while (K[g.at(-1)].tie) g.push(g.at(-1) + 1); i = g.at(-1) + 1; if (!nn[g[0]].name) continue; const t = g.flatMap(q => K[q]), sup = g.length > 1; E.push({ l: sup ? 'KCL at the supernode' : `KCL at $${vt(nn[g[0]].name)}$`, c, st: 'e:' + t.map(x => x[2].n).join(), lead: V.indexOf(nn[g[0]].name), why: sup ? 'You do not know the current of a voltage source between two nodes, so take both nodes together. Every current leaves with a +.' : 'Every current that leaves is +, and a source that pushes current into the node is −.', terms: t.map(x => [x[0], x[1]]) }); }
    return { V, E: [...E, ...link] };
  }
  const roots = ({ V, E }) => { const r = E.map(e => linear(join(e.terms) + '=0', V)); return r.length === V.length ? gauss(r.map(w => w.slice(0, -1)), r.map(w => -w.at(-1))) : null; };
  /* the written solution: what a source gives directly comes first, then it is put in the other equations */
  function work({ V, E }, unit, st = '') {
    const kn = {}, out = []; E.filter(e => e.k !== undefined).forEach(e => { kn[e.k] = e.val; out.push(`# ${e.l}:`, `@ ${e.c} ${st} ${e.st}`, `${vt(V[e.k])}=${nf(e.val)}${unit}`, `? ${e.why}`); });
    const U = V.map((_, i) => i).filter(i => !(i in kn)), W = U.map(i => V[i]), rows = []; let n = 0;
    E.filter(e => e.k === undefined).forEach(e => { const w = linear(join(e.terms) + '=0', V), r = [...U.map(i => w[i]), w.at(-1) + Object.entries(kn).reduce((s, [i, v]) => s + w[i] * v, 0)], c = collect(r, Math.max(0, U.indexOf(e.lead))); rows.push(c); out.push(`# ${e.l}:`, `@ ${e.c} ${st} ${e.st}`, eqTex(e), ...(e.why ? [`? ${e.why}`] : []), ...(Object.keys(kn).some(i => w[i]) ? [texOf(Object.entries(kn).reduce((t, [i, v]) => t.replaceAll(V[i], `(${nf(v)})`), join(e.terms) + '=0')), `? Put ${Object.entries(kn).filter(([i]) => w[i]).map(([i, v]) => `$${vt(V[i])}=${nf(v)}$`).join(' and ')} in it.`] : []), lin(c, W) + (U.length > 1 ? `\\qquad(${++n})` : ''), ...(/\//.test(join(e.terms)) ? ['? Multiply by the denominators, then collect.'] : [])); });
    if (U.length === 1) { const [a, b] = rows[0]; if (a !== 1) out.push(`${vt(W[0])}=\\frac{${nf(-b, 7)}}{${nf(a, 7)}}=${nf(-b / a)}${unit}`); } else if (U.length) out.push('# Solve (1)' + (U.length > 2 ? ', (2) and (3)' : ' and (2)') + ':', ...cramer(rows, W, unit).s);
    return out;
  }
  /* resistance seen from the right, sources off. Every step is one line */
  function fold(N) {
    let z = Infinity; const s = []; N.sh.forEach((b, i) => { const y = has(b, 'I') ? Infinity : res(b), was = z;
      if (z === Infinity) z = y; else if (y !== Infinity) { if (!z || !y) { z = 0; } else { z = z * y / (z + y); s.push(`# ${nf(was)} Ω and ${nf(y)} Ω are in parallel:`, `\\frac{${nf(was)}\\times ${nf(y)}}{${nf(was)}+${nf(y)}}=${nf(z)}\\Om`); } }
      const t = N.se[i]; if (!t) return; if (has(t, 'I')) { if (z !== Infinity || i) s.push('# The open current source cuts everything on its left.'); z = Infinity; } else if (res(t) && z !== Infinity) { if (z) s.push(`# In series with ${res(t)} Ω:`, `${nf(z)}+${res(t)}=${nf(z + res(t))}\\Om`); z += res(t); } });
    if (N.rs) { s.push(`# In series with ${N.rs[1]} Ω:`, `${nf(z)}+${N.rs[1]}=${nf(z + N.rs[1])}\\Om`); z += N.rs[1]; } return { z, s };
  }
  /* keep trying until the answers are easy numbers */
  function nice(make, get) { let best = null; for (let i = 0; i < 700; i++) { const N = make(); let f; try { f = get(N); } catch (e) { nice.err = e; continue; } if (!f || !f.every(x => isFinite(x) && Math.abs(x) < 400) || f.every(x => Math.abs(x) < 1e-9)) continue; const bad = f.reduce((s, x) => s + (Math.abs(x * 4 - Math.round(x * 4)) < 1e-6 ? Math.abs(x) < 1e-9 ? 2 : 0 : Math.abs(x * 20 - Math.round(x * 20)) < 1e-6 ? 1 : 5), 0); if (!best || bad < best.bad) best = { N, f, bad }; if (!bad) break; } return best.N; }
  const R = (a = 1, b = 12, o) => ['R', int(a, b), 0, o], Vs = (d = 1) => ['V', int(4, 40), d], Is = (d = 1) => ['I', int(1, 6), d];
  return { text, save, mesh, names, node, roots, work, fold, nice, R, Vs, Is, has, res, coin, neg, only };
})();

(() => {
  const { save, mesh, names, node, roots, work, fold, nice, R, Vs, Is, has, res, coin, neg } = NET, old = { ...GENS }, W = [];
  const src = N => [...N.sh, ...N.se].flat().filter(e => e[0] !== 'R').map(e => e.n).join(), els = N => [...N.sh, ...N.se].flat();
  const M = (m, make) => () => { const N = nice(() => ({ mm: m, ...make() }), N => roots(mesh(N, ''))); const c = save(N), S = mesh(N, c), x = roots(S), I = S.V; return { c, q: `Write the equations, then find ${I.map(v => `$${vt(v)}$`).join(I.length > 2 ? ', ' : ' and ')}.`, V: I, e: S.E, f: I.map((v, i) => F(`$${vt(v)}$`, x[i], 'A')), s: [...work(S, '\\Am'), `! ${I.map((v, i) => `${vt(v)}=${nf(x[i])}\\Am`).join(',\\quad ')}`] }; };
  const K = (L, make) => () => { const N = nice(() => names({ gnd: 1, ...make() }, L), N => roots(node(N, ''))); const c = save(N), S = node(N, c), x = roots(S), I = S.V; return { c, q: `Write the equations, then find ${I.map(v => `$${vt(v)}$`).join(I.length > 2 ? ', ' : ' and ')}.`, V: I, e: S.E, f: I.map((v, i) => F(`$${vt(v)}$`, x[i], 'V')), s: [...work(S, '\\Vo'), `! ${I.map((v, i) => `${vt(v)}=${nf(x[i])}\\Vo`).join(',\\quad ')}`] }; };

  /* ---------- Thevenin, Norton, maximum power: the same shapes ---------- */
  const rs = () => pick([R(1, 9), R(1, 9), null]), AB = [
    () => ({ sh: [[Vs()], [Is(coin())], [R(2)]], se: [[R()], []] }),                            // the source where the resistor was
    () => ({ sh: [[Vs()], [Is(coin())], [R(2)]], se: [[R()], [R()]] }),
    () => ({ sh: [[Vs()], [R(2)], [R(2)]], se: [[Is(coin())], []] }),                            // the source along the top
    () => ({ sh: [[Vs()], [R(2)], [R(2)]], se: [[Is(coin())], [R()]] }),
    () => ({ sh: [[Vs()], [R(2)], [R(2)]], se: [[R()], [R()]] }),
    () => ({ sh: [[Vs()], [R(1, 9), Vs(coin())]], se: [[R()]] }),
    () => ({ sh: [[Is(coin())], [R(2)], [R(2)]], se: [[], [R()]] }),
    () => ({ sh: [[Is()], [R(2)], [R(1, 9), Vs(coin())]], se: [[], [R()]] }),
    () => ({ sh: [[Vs()], [R(2)], [Is(coin())]], se: [[R()], [R()]] }),
    () => ({ sh: [[Vs()], [R(2)]], se: [[R(), Vs(coin())]] }),
    () => ({ sh: [[Vs(coin())], [Is(coin())]], se: [[R()]] }),
  ];
  const vab = N => { const n = N.se.length; let k = n; while (has(N.sh[k], 'I') || N.se.slice(k).some(b => has(b, 'I'))) k--; const cur = k === 0 ? '-i1' : k === n ? `i${n}` : `(i${k}-i${k + 1})`, t = [], w = [];
    [...N.sh[k]].reverse().forEach(e => { t.push(e[0] === 'R' ? k === 0 ? `-${e[1]}i1` : `${e[1]}${cur}` : `${e[2] < 0 ? '-' : ''}${e[1]}`); w.push(`the ${e[1]} ${e[0] === 'R' ? 'Ω' : 'V source'}`); }); N.se.slice(k).forEach((b, j) => b.forEach(e => { t.push(e[0] === 'R' ? `-${e[1]}i${k + j + 1}` : `${e[2] > 0 ? '-' : ''}${e[1]}`); w.push(`the ${e[1]} ${e[0] === 'R' ? 'Ω' : 'V source'}`); })); return { t: t.map((x, i) => i && x[0] !== '-' ? '+' + x : x).join(''), w: w.join(', then '), mine: [...N.sh[k], ...N.se.slice(k).flat()].map(e => e.n).join() }; };
  const vth = (N, x) => { const { t } = vab(N); return parseX(t).l({ get: q => x[q.slice(1) - 1] }); };
  const TH = make => { const N = nice(() => ({ mm: 'i', ab: 1, rs: rs(), ...make() }), N => { const x = roots(mesh(N, '')); return x && [vth(N, x), fold(N).z, ...x]; }), c = save(N), S = mesh(N, c), x = roots(S), v = vth(N, x), P = vab(N), Z = fold(N), off = src(N);
    const s = ['# $R_L$ is only the load at a-b. First take it out and leave a-b open:', `@ ${c}`, '# Now solve only what is left. $R_L$ comes back at the end.', '# Find $R_{Th}$. Voltage sources short, current sources open:', `@ ${c} off:${off}`, ...Z.s, `R_{Th}=${nf(Z.z)}\\Om`, '# Find $V_{Th}$. Put the sources back and keep a-b open:', ...work(S, '\\Am', 'x:m'), '# Walk from b to a:', `@ ${c} x:m e:${P.mine}`, `V_{Th}=${texOf(P.t)}`, `? On the way there is ${P.w}.${N.rs ? ` The ${N.rs[1]} Ω next to a has no current, so it has 0 V.` : ''}`, ...(/i/.test(P.t) ? [`V_{Th}=${texOf(P.t.replace(/(\d)i(\d)/g, (_, a, j) => `${a}*(${nf(x[j - 1])})`).replace(/(\d)\(i(\d)-i(\d)\)/g, (_, a, j, k) => `${a}*(${nf(x[j - 1])}-(${nf(x[k - 1])}))`))}`] : []), `V_{Th}=${nf(v)}\\Vo`]; return { N, c, v, r: Z.z, s, Z, off }; };
  const thv = AB.map(m => () => { const t = TH(m), Ls = [...Array(19)].map((_, i) => i + 2), easy = Ls.filter(L => { const q = t.v / (t.r + L) * 20; return Math.abs(q - Math.round(q)) < 1e-6; }), L = pick(easy.length ? easy : Ls); return { c: t.c, st: 'x:rl', q: `Find $R_{Th}$ and $V_{Th}$ at a-b, then the current in the load $R_L=${L}$ Ω.`, f: [F('$R_{Th}$', t.r, 'Ω'), F('$V_{Th}$', t.v, 'V'), F('$I_L$', t.v / (t.r + L), 'A')], s: [...t.s, '# Put the load back on the equivalent circuit:', `@ ${save({ sh: [[['V', nf(Math.abs(t.v)), t.v < 0 ? -1 : 1, t.v < 0 ? '' : `lab=V_{Th}~=~${nf(t.v)}~V`]], [['R', L, 0, 'lab=R_L i=I_L']]], se: [[['R', nf(t.r), 0, `lab=R_{Th}~=~${nf(t.r)}~Ω`]]] })}`, ...(t.v < 0 ? ['# $V_{Th}$ is negative, so its + side is at the bottom.'] : []), `I_L=\\frac{V_{Th}}{R_{Th}+R_L}=\\frac{${nf(t.v)}}{${nf(t.r)}+${L}}`, `! R_{Th}=${nf(t.r)}\\Om,\\quad V_{Th}=${nf(t.v)}\\Vo,\\quad I_L=${nf(t.v / (t.r + L))}\\Am`] }; });
  const mxp = AB.map(m => () => { const t = TH(m), P = t.v ** 2 / 4 / t.r; return { c: t.c, st: 'x:rl', q: 'Find $R_L$ for maximum power transfer and the maximum power.', f: [F('$R_L$', t.r, 'Ω'), F('$V_{Th}$', t.v, 'V'), F('$P_{max}$', P, 'W')], s: [...t.s, '# Maximum power is when $R_L=R_{Th}$:', `P_{max}=\\frac{V_{Th}^2}{4R_{Th}}=\\frac{(${nf(t.v)})^2}{4\\times ${nf(t.r)}}`, `! R_L=${nf(t.r)}\\Om,\\quad P_{max}=${nf(P)}\\Wa`] }; });
  const ntn = AB.map(m => () => { const N = nice(() => names({ ab: 1, rs: R(1, 9), ...m() }, 'V'), N => { const S = node(N, '', 1); if (!S.V.length || N.se.some(b => !b.length)) { if (N.se.some(b => !b.length)) return null; } const x = roots(S); return x && [x.at(-1), x.at(-1) / N.rs[1], fold(N).z]; }), c = save(N), S = node(N, c, 1), x = roots(S), Z = fold(N), I = x.at(-1) / N.rs[1];
    return { c, q: 'Find the Norton equivalent at a-b.', f: [F('$R_N$', Z.z, 'Ω'), F('$I_N$', I, 'A')], s: ['# Find $R_N$. Voltage sources short, current sources open:', `@ ${c} off:${src(N)}`, ...Z.s, `R_N=${nf(Z.z)}\\Om`, '# Find $I_N$. Put the sources back and a wire from a to b:', `@ ${c} x:sc,v`, ...work(S, '\\Vo', 'x:sc,v'), `# $I_N$ is the current in the ${N.rs[1]} Ω:`, `I_N=\\frac{${vt(S.V.at(-1))}}{${N.rs[1]}}=\\frac{${nf(x.at(-1))}}{${N.rs[1]}}=${nf(I)}\\Am`, '? The wire makes a the same as b, 0 V.', `! R_N=${nf(Z.z)}\\Om,\\quad I_N=${nf(I)}\\Am`] }; }).filter((_, i) => ![0, 2, 6, 7].includes(i));

  /* ---------- one node: superposition ---------- */
  const SP = [['V', 'V'], ['I', 'V'], ['V', 'I'], ['I', 'I']].flatMap(([a, z]) => [0, 1].map(ask => () => {
    const L = a === 'V' ? [[Vs()], [R(2)]] : [[Is(coin())], []], Q = z === 'V' ? [[Vs(coin())], [R(2)]] : [[Is(coin())], []];
    const mk = () => { const g = k => k === 'V' ? [[Vs(pick([1, 1, -1]))], [R(2)]] : [[Is(pick([1, 1, -1]))], []], l = g(a), r = g(z), o = R(2, 12, ask ? 'i=i' : 'pm=v'); return z === 'I' && a === 'I' ? { sh: [l[0], [R(2)], [o], r[0]], se: [[], [], []], l, r, o, ex: 1 } : { sh: [l[0], [o], r[0]], se: [l[1], r[1]], l, r, o }; };
    const calc = N => { const br = [N.l, N.r].map(b => b[1].length ? b[1][0][1] : 0), more = N.ex ? N.sh[1][0][1] : 0, par = q => 1 / q.reduce((s, x) => s + 1 / x, 0); return [N.l, N.r].map((b, i) => { const s = b[0][0], oth = [N.o[1], more, br[1 - i]].filter(Boolean), Rp = par(oth); if (s[0] === 'V') return { s, Rp, oth, Ra: br[i], v: s[2] * s[1] * Rp / (Rp + br[i]) }; const all = [...oth, br[i]].filter(Boolean); return { s, Rp: par(all), oth: all, v: s[2] * s[1] * par(all) }; }); };
    const N = nice(mk, N => { const [p, q] = calc(N); return [p.v, q.v, ...(ask ? [p.v / N.o[1], q.v / N.o[1]] : [])]; }), c = save(N), T = calc(N), Ro = N.o[1], k = ask ? 1 / Ro : 1, u = ask ? 'i' : 'v', U = ask ? '\\Am' : '\\Vo', X = T.map(t => t.v * k), nm = t => `${t.s[1]} ${t.s[0]}`;
    const par = t => t.oth.length < 2 ? [] : t.oth.length === 2 ? [`${t.oth[0]}\\pl ${t.oth[1]}=\\frac{${t.oth[0]}\\times ${t.oth[1]}}{${t.oth[0]}+${t.oth[1]}}=${nf(t.Rp)}\\Om`] : [`\\frac{1}{R}=${t.oth.map(x => `\\frac{1}{${x}}`).join('+')}\\qquad R=${nf(t.Rp)}\\Om`];
    const one = (t, i) => [`# The ${nm(t)} source alone:`, `@ ${c} off:${T[1 - i].s.n}`, ...par(t), ...(t.s[0] === 'V' ? [`v_${i + 1}=${t.s[2] < 0 ? '-' : ''}\\frac{${nf(t.Rp)}}{${nf(t.Rp)}+${t.Ra}}(${t.s[1]})=${nf(t.v)}\\Vo`, `? Voltage divider.${t.s[2] < 0 ? ' The + side of the source is at the bottom, so it is −.' : ''}`] : [`v_${i + 1}=${t.s[2] < 0 ? '-' : ''}${t.s[1]}\\times ${nf(t.Rp)}=${nf(t.v)}\\Vo`, `? All the resistors are in parallel, so $V=IR$.${t.s[2] < 0 ? ' The source pulls current down out of the top wire, so it is −.' : ''}`]), ...(ask ? [`i_${i + 1}=\\frac{v_${i + 1}}{${Ro}}=${nf(X[i])}\\Am`] : [])];
    return { c, q: `Find $${u}$ with superposition. $${u}_1$ is from the ${nm(T[0])} source on the left and $${u}_2$ is from the ${nm(T[1])} source on the right.`, f: [F(`$${u}_1$`, X[0], ask ? 'A' : 'V'), F(`$${u}_2$`, X[1], ask ? 'A' : 'V'), F(`$${u}$`, X[0] + X[1], ask ? 'A' : 'V')], s: [...one(T[0], 0), ...one(T[1], 1), '# Add them:', `! ${u}=${u}_1+${u}_2=${nf(X[0])}${X[1] < 0 ? '' : '+'}${nf(X[1])}=${nf(X[0] + X[1])}${U}`] };
  }));

  /* ---------- source transformation ---------- */
  const CV = [() => {
    const mk = () => { const a = R(2), b = R(2), o = R(2, 12, 'pm=v_o'), v = Vs(), w = Vs(coin()); return { sh: [[v], [o], [w]], se: [[a], [b]], a, b, o, v, w }; }, g = N => { const i1 = N.v[1] / N.a[1], i2 = N.w[2] * N.w[1] / N.b[1], p = N.a[1] * N.b[1] / (N.a[1] + N.b[1]), I = i1 + i2; return [i1, i2, p, p / (p + N.o[1]) * I * N.o[1], I]; };
    const N = nice(mk, g), c = save(N), [i1, i2, p, vo, I] = g(N), a = N.a[1], b = N.b[1], o = N.o[1], c2 = save({ sh: [[['I', nf(i1), 1]], [['R', a]], [['R', o, 0, 'pm=v_o']], [['R', b]], [['I', nf(Math.abs(i2)), i2 < 0 ? -1 : 1]]], se: [[], [], [], []] });
    return { c, q: 'Find $v_o$ with source transformation. First give the current source $I_1$ that replaces the left voltage source.', f: [F('$I_1$', i1, 'A'), F('$v_o$', vo, 'V')], s: ['# Swap both voltage sources, each with its series resistor:', `I_1=\\frac{${N.v[1]}}{${a}}=${nf(i1)}\\Am,\\qquad I_2=\\frac{${N.w[1]}}{${b}}=${nf(Math.abs(i2))}\\Am`, `@ ${c2}`, '? The arrow points to the side where the + was.', '# Add the two sources, and the two resistors in parallel:', `I=${nf(i1)}${i2 < 0 ? '-' : '+'}${nf(Math.abs(i2))}=${nf(I)}\\Am`, `R=\\frac{${a}\\times ${b}}{${a}+${b}}=${nf(p)}\\Om`, '# Current divider:', `i_o=\\frac{${nf(p)}}{${nf(p)}+${o}}(${nf(I)})=${nf(vo / o)}\\Am`, `! v_o=${o}\\times ${neg(vo / o)}=${nf(vo)}\\Vo`] };
  }, () => {
    const mk = () => { const a = R(2), b = R(2), d = R(1, 9), o = R(2, 12, 'pm=v_o'), v = Vs(coin()); return { sh: [[v], [b], [o]], se: [[a], [d]], a, b, d, o, v }; }, g = N => { const i = N.v[1] / N.a[1], p = N.a[1] * N.b[1] / (N.a[1] + N.b[1]), e = i * p * N.v[2]; return [i, p, e, N.o[1] / (N.o[1] + N.d[1] + p) * e]; };
    const N = nice(mk, g), c = save(N), [i, p, e, vo] = g(N), [a, b, d, o] = [N.a[1], N.b[1], N.d[1], N.o[1]], c2 = save({ sh: [[['I', nf(i), N.v[2]]], [['R', a]], [['R', b]], [['R', o, 0, 'pm=v_o']]], se: [[], [], [['R', d]]] }), c3 = save({ sh: [[['V', nf(Math.abs(e)), N.v[2]]], [['R', o, 0, 'pm=v_o']]], se: [[['R', nf(p)], ['R', d]]] });
    return { c, q: 'Find $v_o$ with source transformation. First give the current source $I$ that replaces the voltage source.', f: [F('$I$', i, 'A'), F('$v_o$', vo, 'V')], s: ['# Swap the voltage source and its series resistor:', `I=\\frac{${N.v[1]}}{${a}}=${nf(i)}\\Am`, `@ ${c2}`, `# ${a} Ω and ${b} Ω are in parallel:`, `R=\\frac{${a}\\times ${b}}{${a}+${b}}=${nf(p)}\\Om`, '# Swap back to a voltage source:', `V=${nf(i)}\\times ${nf(p)}=${nf(Math.abs(e))}\\Vo`, `@ ${c3}`, '# Voltage divider:', `v_o=${e < 0 ? '-' : ''}\\frac{${o}}{${o}+${d}+${nf(p)}}(${nf(Math.abs(e))})`, `! v_o=${nf(vo)}\\Vo`] };
  }];

  /* ---------- KVL, equivalent resistance, dividers, bridge ---------- */
  const kv = [2, 3, 4].map(n => () => {
    const mk = () => { const top = [...Array(n)].map((_, i) => i % 2 ? Vs(coin()) : R(1, 9)); if (n > 2 && coin() > 0) top.reverse(); return { sh: [[Vs()], pick([[R(1, 9)], [R(1, 9), Vs(coin())], [Vs(coin()), R(1, 9)]])], se: [top], mm: 'I' }; }, N = nice(mk, N => roots(mesh(N, ''))), c = save(N), S = mesh(N, c), [I] = roots(S), t = N.sh[1].map(e => e[0] === 'R' ? `${e[1]}I` : `${e[2] < 0 ? '-' : ''}${e[1]}`).reduce((s, x) => s + (x[0] === '-' ? x : '+' + x)), v = N.sh[1].reduce((s, e) => s + (e[0] === 'R' ? e[1] * I : e[2] * e[1]), 0), H = N.sh[1].length > 1 ? 4.2 : 3, X = +(2.4 * n).toFixed(3);
    CK[c] = CK[c].replace(/^M .*$/m, m => m.replace('I_1', 'I')) + `\nN a ${X},0 t\nN b ${X},${H} b`; const e = { ...S.E[0], l: 'KVL clockwise', st: '', terms: S.E[0].terms.map(([a, b]) => [a, b.replace(/I1/g, 'I')]) }, w = collect(linear(join(e.terms) + '=0', ['I']), 0);
    return { c, q: 'Write KVL around the loop, then find $I$ and $V_{ab}$.', V: ['I'], e: [e], f: [F('$I$', I, 'A'), F('$V_{ab}$', v, 'V')], s: ['# KVL clockwise:', eqTex(e), '? Write the sign that you meet first in each element.', ...(w[0] === 1 ? [] : [lin(w, ['I'])]), `I=${nf(I)}\\Am`, '# From a down to b:', `V_{ab}=${texOf(t)}=${nf(v)}\\Vo`, `! I=${nf(I)}\\Am,\\quad V_{ab}=${nf(v)}\\Vo`] };
  });
  const rq = [() => ({ sh: [[R(2)], [R(2)], [R(2)]], se: [[R()], [R()]] }), () => ({ sh: [[], [R(2)], [R(2)]], se: [[R(2)], [R()]] }), () => ({ sh: [[R(2)], [R(2)], [R(2)]], se: [[], [R()]] }), () => ({ sh: [[R(1, 9), R(1, 9)], [R(2)], [R(2)]], se: [[R()], [R()]] }), () => ({ sh: [[R(2)], [R(2)], [R(2)], [R(2)]], se: [[R()], [], [R()]] })].map(m => () => { const N = nice(() => ({ ab: 1, rs: rs(), ...m() }), N => [fold(N).z]), c = save(N), Z = fold(N); return { c, q: 'Find $R_{eq}$ at the terminals a-b.', f: [F('$R_{eq}$', Z.z, 'Ω')], s: ['# Start from the side far from a-b:', ...Z.s, `! R_{eq}=${nf(Z.z)}\\Om`] }; });
  const dv = [() => {
    const mk = () => ({ sh: [[Is()], [R(2)], [R(2)], [R(2, 12, 'i=i_o')]], se: [[], [], []] }), g = N => { const r = N.sh.slice(1).map(b => b[0][1]), p = 1 / r.reduce((s, x) => s + 1 / x, 0); return [N.sh[0][0][1] * p, N.sh[0][0][1] * p / r[2], p]; }, N = nice(mk, g), c = save(N), [v, io, p] = g(N), r = N.sh.slice(1).map(b => b[0][1]), I = N.sh[0][0][1];
    return { c, q: 'Find the voltage $v$ of the three resistors, then $i_o$.', f: [F('$v$', v, 'V'), F('$i_o$', io, 'A')], s: ['# The three are in parallel:', `\\frac{1}{R}=${r.map(x => `\\frac{1}{${x}}`).join('+')}\\qquad R=${nf(p)}\\Om`, `v=IR=${I}\\times ${nf(p)}=${nf(v)}\\Vo`, '# The same voltage is on each one:', `i_o=\\frac{v}{${r[2]}}=\\frac{${nf(v)}}{${r[2]}}`, `! v=${nf(v)}\\Vo,\\quad i_o=${nf(io)}\\Am`] };
  }, () => {
    const mk = () => ({ sh: [[Vs()], [R(2, 12, 'pm=v_1')], [R(2, 12, 'pm=v_o')]], se: [[R()], [R()]] }), g = N => { const [a, b, d, o] = [N.se[0][0][1], N.sh[1][0][1], N.se[1][0][1], N.sh[2][0][1]], p = b * (d + o) / (b + d + o), v = N.sh[0][0][1] * p / (p + a); return [v, v * o / (d + o), p]; }, N = nice(mk, g), c = save(N), [v, vo, p] = g(N), [V, a, b, d, o] = [N.sh[0][0][1], N.se[0][0][1], N.sh[1][0][1], N.se[1][0][1], N.sh[2][0][1]];
    return { c, q: 'Find $v_1$, then $v_o$.', f: [F('$v_1$', v, 'V'), F('$v_o$', vo, 'V')], s: [`# ${d} Ω and ${o} Ω are in series, and together in parallel with ${b} Ω:`, `${d}+${o}=${d + o}\\Om`, `R=\\frac{${b}\\times ${d + o}}{${b}+${d + o}}=${nf(p)}\\Om`, '# First voltage divider:', `v_1=\\frac{${nf(p)}}{${nf(p)}+${a}}(${V})=${nf(v)}\\Vo`, `# Then $v_1$ divides between ${d} Ω and ${o} Ω:`, `v_o=\\frac{${o}}{${o}+${d}}(${nf(v)})`, `! v_1=${nf(v)}\\Vo,\\quad v_o=${nf(vo)}\\Vo`] };
  }, () => {
    const mk = () => ({ sh: [[Vs()], [R(2, 12, 'pm=v_o')]], se: [[R(), R()]] }), g = N => { const r = [...N.se[0], N.sh[1][0]].map(e => e[1]), i = N.sh[0][0][1] / (r[0] + r[1] + r[2]); return [i * r[2], i, i * i * r[2]]; }, N = nice(mk, g), c = save(N), [vo, i, P] = g(N), r = [...N.se[0], N.sh[1][0]].map(e => e[1]), V = N.sh[0][0][1];
    return { c, q: `Find $v_o$ with the voltage divider, then the power in the ${r[2]} Ω.`, f: [F('$v_o$', vo, 'V'), F('$p_o$', P, 'W')], s: ['# The three are in series:', `v_o=\\frac{${r[2]}}{${r.join('+')}}(${V})=${nf(vo)}\\Vo`, `p_o=\\frac{v_o^2}{R}=\\frac{(${nf(vo)})^2}{${r[2]}}`, `! v_o=${nf(vo)}\\Vo,\\quad p_o=${nf(P)}\\Wa`] };
  }];
  let bn = 0; const bridge = () => {
    const g = r => { const S = r[0] + r[1] + r[2], a = r[0] * r[1] / S, c = r[0] * r[2] / S, d = r[1] * r[2] / S, x = c + r[3], y = d + r[4], p = x * y / (x + y); return [a, c, d, x, y, p, a + p]; }, { r } = nice(() => ({ r: [0, 0, 0, 0, 0].map(() => int(1, 15)) }), N => g(N.r)), [a, c, d, x, y, p, Q] = g(r), S = r[0] + r[1] + r[2], id = 'bridge' + ++bn, i2 = id + 's';
    CK[id] = `R1 0,2 3,0 ${r[0]}Ω side=l\nR2 0,2 3,4 ${r[1]}Ω side=l\nR3 3,0 3,4 ${r[2]}Ω\nR4 3,0 6,2 ${r[3]}Ω side=r\nR5 3,4 6,2 ${r[4]}Ω side=r\nT a 0,2 l\nT b 6,2 r\nN c 3,0 t\nN d 3,4 b`; CK[i2] = `R1 0,1.5 2.4,1.5 ${nf(a)}Ω\nW 2.4,0 2.4,3\nR2 2.4,0 4.8,0 ${nf(c)}Ω\nR4 4.8,0 7.2,0 ${r[3]}Ω\nR3 2.4,3 4.8,3 ${nf(d)}Ω\nR5 4.8,3 7.2,3 ${r[4]}Ω\nW 7.2,0 7.2,3\nT a 0,1.5 l\nT b 7.2,1.5 r\nN c 4.8,0 t\nN d 4.8,3 b`;
    return { c: id, q: 'Find $R_{ab}$ of this bridge. First change the delta a-c-d to a star and give its resistor $R_1$ at a.', f: [F('$R_1$', a, 'Ω'), F('$R_{ab}$', Q, 'Ω')], s: ['# Nothing is in series or parallel. Change the delta a-c-d to a star:', `@ ${id} e:R1,R2,R3`, `${r[0]}+${r[1]}+${r[2]}=${S}`, `R_1=\\frac{${r[0]}\\times ${r[1]}}{${S}}=${nf(a)}\\Om`, `R_2=\\frac{${r[0]}\\times ${r[2]}}{${S}}=${nf(c)}\\Om`, `R_3=\\frac{${r[1]}\\times ${r[2]}}{${S}}=${nf(d)}\\Om`, '? Each star resistor is the product of the two that touch its corner over the sum. $R_1$ is at a, $R_2$ at c and $R_3$ at d.', '# Draw it again:', `@ ${i2}`, `${nf(c)}+${r[3]}=${nf(x)}\\Om,\\qquad ${nf(d)}+${r[4]}=${nf(y)}\\Om`, `\\frac{${nf(x)}\\times ${nf(y)}}{${nf(x)}+${nf(y)}}=${nf(p)}\\Om`, `R_{ab}=${nf(a)}+${nf(p)}`, `! R_{ab}=${nf(Q)}\\Om`] };
  };

  /* ---------- the list of different circuits for every topic ---------- */
  const RV = () => pick([[R(1, 9), Vs(coin())], [R(2)]]);
  const LIST = {
    kvl: kv, req: rq, divider: dv, delta: [bridge], thev: thv, maxp: mxp, norton: ntn, superp: SP, convert: CV,
    mesh: [
      () => ({ sh: [[Vs()], [R(2)], [Vs(coin())]], se: [[R()], [R()]] }), () => ({ sh: [[Vs()], [R(2)], [R(2)]], se: [[R()], [R(), Vs(coin())]] }), () => ({ sh: [[Vs()], [R(2)], [R(2)]], se: [[R(), Vs(coin())], [R()]] }), () => ({ sh: [[R(2)], [R(1, 9), Vs(coin())], [Vs(coin())]], se: [[R()], [R()]] }),
      () => ({ sh: [[Vs()], [R(2)], [Is(coin())]], se: [[R()], [R()]] }), () => ({ sh: [[Is()], [R(2)], [R(1, 9), Vs(coin())]], se: [[], [R()]] }), () => ({ sh: [[Vs()], [R(2)], [R(2)], [R(2)]], se: [[R()], [R()], [R()]] }), () => ({ sh: [[Vs()], [R(2)], [R(2)], [Is(coin())]], se: [[R()], [R()], [R()]] }), () => ({ sh: [[Vs()], [R(2)], [R(2)]], se: [[R()], [Is(coin())]] }),
    ].map(m => M('I', m)),
    superm: [
      () => ({ sh: [[Vs()], [Is(coin())], [R(2)]], se: [[R()], [R()]] }), () => ({ sh: [[Vs()], [Is(coin())], [Vs(coin())]], se: [[R()], [R()]] }), () => ({ sh: [[R(2)], [Is(coin())], [R(1, 9), Vs(coin())]], se: [[R()], [R()]] }), () => ({ sh: [[Vs()], [Is(coin())], [R(2)]], se: [[R()], [R(), Vs(coin())]] }),
      () => ({ sh: [[Vs()], [Is(coin())], [R(2)], [R(2)]], se: [[R()], [R()], [R()]] }), () => ({ sh: [[Vs()], [R(2)], [Is(coin())], [R(2)]], se: [[R()], [R()], [R()]] }),
    ].map(m => M('i', m)),
    nodal: [
      () => ({ sh: [[Vs()], [R(2)], [R(2)]], se: [[R(2)], [R(2)]] }), () => ({ sh: [[Vs()], [R(2)], [Vs(coin())]], se: [[R(2)], [R(2)]] }), () => ({ sh: [[Vs()], [R(2)], [Is(coin())]], se: [[R(2)], [R(2)]] }), () => ({ sh: [[Is()], [R(1, 9), Vs(coin())]], se: [[R(2)]] }), () => ({ sh: [[R(2)], [R(2)], [Vs(coin())]], se: [[Is(coin())], [R(2)]] }),
      () => ({ sh: [[Vs()], [R(2)], [R(2)], [Vs(coin())]], se: [[R(2)], [R(2)], [R(2)]] }), () => ({ sh: [[Vs()], [Is(coin())], [R(2)]], se: [[R(2)], [R(2)]] }), () => ({ sh: [[R(2)], [Is(coin())], [R(2)]], se: [[R(2)], [R(2)]] }), () => ({ sh: [[R(1, 9), Vs(coin())], [R(1, 9), Vs(coin())]], se: [[R(2)]] }),
    ].map(m => K('V', m)),
    supern: [
      () => ({ sh: [[Is(coin())], [R(2)], [R(2)]], se: [[R(2)], [Vs(coin())]] }), () => ({ sh: [[Vs()], [R(2)], [R(2)]], se: [[R(2)], [Vs(coin())]] }), () => ({ sh: [[Vs()], [Is(coin())], [R(2)]], se: [[R(2)], [Vs(coin())]] }), () => ({ sh: [[R(1, 9), Vs(coin())], [R(2)]], se: [[Vs(coin())]] }), () => ({ sh: [[R(2)], [R(2)], [Vs(coin())]], se: [[Vs(coin())], [R(2)]] }), () => ({ sh: [[Vs()], [R(2)], [R(2)], [Vs(coin())]], se: [[R(2)], [Vs(coin())], [R(2)]] }),
    ].map(m => K('v', m)),
  };
  /* go through all the shapes before one comes back */
  const BAG = {}; for (const k in LIST) { const all = [...LIST[k], old[k]]; GENS[k] = n => { if (n !== undefined) return all[n](); if (!BAG[k]?.length) BAG[k] = all.map((_, i) => i).sort(() => Math.random() - .5); return all[BAG[k].pop()](); }; GENS[k].n = all.length; }
})();
