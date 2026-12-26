/* Practice with new numbers. Every answer comes from the circuit solver; e = equations to write, f = values to find, s = the solution. */
const pick = a => a[Math.floor(Math.random() * a.length)], int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nf = (x, d = 4) => { const v = +(+x).toPrecision(d); return String(Math.abs(v) < 1e-9 ? 0 : v); };
const spec = (id, o) => id + ':' + Object.entries(o).map(([k, v]) => k + '=' + v).join(',');
const join = T => T.map(([, t], i) => i && t[0] !== '-' ? '+' + t : t).join('');
const texOf = s => parseX(s).t;
const eqTex = E => texOf(join(E.terms) + '=0');
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
/* c·x + k = 0 as whole numbers, c·x = −k */
function collect(v, lead) {
  for (let m = 1; m <= 5000; m++) if (v.every(x => Math.abs(x * m - Math.round(x * m)) < 1e-7)) { const w = v.map(x => Math.round(x * m)), g = m === 1 ? 1 : w.reduce(gcd, 0) || 1, s = w[lead] < 0 ? -1 : 1; return w.map(x => s * x / g); }
  return v;
}
const vt = nameTex;
const lin = (w, V) => { let h = ''; V.forEach((n, i) => { const c = w[i]; if (c) h += (c < 0 ? '-' : h ? '+' : '') + (Math.abs(c) === 1 ? '' : nf(Math.abs(c), 6)) + vt(n); }); return `${h}=${nf(-w.at(-1), 6)}`; };
const det = m => m.length === 1 ? m[0][0] : m[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(m.slice(1).map(q => q.filter((_, i) => i !== j))), 0);
const vm = m => `\\begin{vmatrix}${m.map(q => q.map(x => nf(x, 6)).join('&')).join('\\\\')}\\end{vmatrix}`;
/* Cramer's rule, the way the lecture solves it */
function cramer(rows, V, unit) {
  const A = rows.map(w => w.slice(0, -1)), b = rows.map(w => -w.at(-1)), D = det(A); if (Math.abs(D) < 1e-9) return null;
  const Dn = V.map((_, j) => A.map((q, i) => q.map((x, c) => c === j ? b[i] : x)));
  return { x: Dn.map(m => det(m) / D), s: [`\\Delta=${vm(A)}=${nf(D, 7)}`, ...Dn.map((m, j) => `\\Delta_${j + 1}=${vm(m)}=${nf(det(m), 7)}`), ...V.map((n, j) => `${vt(n)}=\\frac{\\Delta_${j + 1}}{\\Delta}=\\frac{${nf(det(Dn[j]), 7)}}{${nf(D, 7)}}=${nf(det(Dn[j]) / D)}${unit}`)] };
}
const vec = (E, V) => linear(join(E.terms) + '=0', V);
const system = (E, V, unit) => { const rows = E.map((e, i) => collect(vec(e, V), Math.max(0, e.lead ?? i))); return [...E.flatMap((e, i) => [`# ${e.l}:`, ...(e.st ? [`@ ${e.c} ${e.st}`] : []), eqTex(e), lin(rows[i], V) + `\\qquad(${i + 1})`]), '# Solve:', ...cramer(rows, V, unit).s]; };
/* What is wrong with a typed equation: a sign, or a missing term. */
function checkEq(E, V, src) {
  if (!src.trim()) return { v: null, m: 'Write the equation first.' };
  let u; try { u = linear(src, V); } catch (e) { return { v: null, m: e.message }; }
  const x = vec(E, V); if (sameEq(x, u) || E.put && sameEq(E.put(x), E.put(u))) return { v: true, m: 'Right.' };
  for (const [n, t] of E.terms) { const w = linear(t + '=0', V); if (sameEq(x.map((a, i) => a - 2 * w[i]), u)) return { v: false, m: `Check the sign of the ${n} term.` }; }
  for (const [n, t] of E.terms) { const w = linear(t + '=0', V); if (sameEq(x.map((a, i) => a - w[i]), u)) return { v: false, m: `The ${n} term is missing.` }; }
  const bad = V.filter((_, i) => Math.abs(x[i]) > 1e-9 && Math.abs(u[i]) < 1e-9);
  return { v: false, m: bad.length ? `${bad.join(' and ')} should be in this equation.` : 'Not right yet. Go through the lit elements one by one.' };
}
const readNum = s => { try { const t = s.replace(/^[^=]*=/, '').replace(/\s*[kmµuM]?\s*(V|A|W|C|J|S|Ω|ohms?|volts?|amps?|watts?|Wh)\s*$/i, ''); return t.trim() ? parseX(t).l({ get() { throw Error(); } }) : null; } catch { return null; } };
const checkNum = (f, s) => { const v = readNum(s); return v === null || !isFinite(v) ? null : Math.abs(v - f.a) <= Math.max(.012 * Math.abs(f.a), 1e-6); };
const F = (l, a, u) => ({ l, a, u });

let made = 0;
const GENS = {
  ohm() {
    const k = int(0, 6), a = int(2, 9), b = int(2, 9), t = pick([5, 10, 20, 30]);
    if (k === 0) return { q: `A charge of ${a * t} C passes in ${t} s. Find the current.`, f: [F('$I$', a, 'A')], s: ['I=\\frac{Q}{t}', `! I=\\frac{${a * t}}{${t}}=${a}\\Am`] };
    if (k === 1) return { q: `A charge of ${a} C receives ${a * b * 10} J of energy. Find the voltage.`, f: [F('$V$', b * 10, 'V')], s: ['V=\\frac{E}{Q}', `! V=\\frac{${a * b * 10}}{${a}}=${b * 10}\\Vo`] };
    if (k === 2) return { q: `A ${a * b} V source is connected to a ${a} Ω resistor. Find the current and the power.`, f: [F('$I$', b, 'A'), F('$P$', a * b * b, 'W')], s: [`I=\\frac{V}{R}=\\frac{${a * b}}{${a}}=${b}\\Am`, `P=VI=${a * b}\\times ${b}`, `! I=${b}\\Am,\\quad P=${a * b * b}\\Wa`] };
    if (k === 3) return { q: `A current of ${a} A flows through a ${b * 5} Ω resistor. Find the power.`, f: [F('$P$', a * a * b * 5, 'W')], s: ['P=I^2R', `! P=(${a})^2(${b * 5})=${a * a * b * 5}\\Wa`] };
    if (k === 4) return { q: `A ${a * 100} W heater operates for ${b} h. Find the energy in Wh and in kWh.`, f: [F('$E$ in Wh', a * b * 100, 'Wh'), F('$E$ in kWh', a * b / 10, 'kWh')], s: ['E=Pt', `! E=${a * 100}\\times ${b}=${a * b * 100}\\,\\text{Wh}=${nf(a * b / 10)}\\,\\text{kWh}`] };
    if (k === 5) { const R = pick([2, 4, 5, 10]), v = a * R; return { q: `A resistor of ${R} kΩ is connected to ${v} V. Find the current in mA, the conductance in mS and the power in mW.`, f: [F('$i$', a, 'mA'), F('$G$', 1 / R, 'mS'), F('$p$', a * v, 'mW')], s: [`i=\\frac{v}{R}=\\frac{${v}}{${R}\\times 10^3}=${a}\\mAm`, `G=\\frac{1}{R}=\\frac{1}{${R}\\times 10^3}=${nf(1 / R)}\\,\\text{mS}`, `p=vi=${v}(${a}\\times 10^{-3})`, `! i=${a}\\mAm,\\quad G=${nf(1 / R)}\\,\\text{mS},\\quad p=${a * v}\\,\\text{mW}`] }; }
    const P = pick([500, 1000, 1500, 2000]); return { q: `A heater is rated 220 V, ${P} W. Find its current and its resistance.`, f: [F('$I$', P / 220, 'A'), F('$R$', 48400 / P, 'Ω')], s: [`I=\\frac{P}{V}=\\frac{${P}}{220}=${nf(P / 220)}\\Am`, `R=\\frac{V^2}{P}=\\frac{(220)^2}{${P}}=${nf(48400 / P)}\\Om`, `! I=${nf(P / 220)}\\Am,\\quad R=${nf(48400 / P)}\\Om`] };
  },
  sign() {
    const V = int(2, 12), I = int(1, 6), down = pick([true, false]), top = pick([true, false]), id = 'sign' + ++made, enters = down === top, p = enters ? V * I : -V * I;
    CK[id] = `B1 ${top ? '0,1 0,2.7' : '0,2.7 0,1'} pm=${V}~V\nW 0,0 0,1\nW 0,2.7 0,3.7\nA 0,.45 ${down ? 'd' : 'u'} ${I}~A`;
    return { c: id, q: 'Find the power of this element, with its sign.', f: [F('$p$', p, 'W')], s: [`# The current ${enters ? 'enters' : 'leaves'} the + terminal:`, enters ? 'p=+vi' : 'p=-vi', `! p=${enters ? '' : '-'}${V}\\times ${I}=${p}\\Wa\\quad\\text{(${enters ? 'absorbed' : 'supplied'})}`] };
  },
  count() {
    const id = pick(['s56q1', 's56q2', 's78q1', 's78q3', 's78q4', 's78q5', 's9q1', 's9q4', 's10q1', 's10q3', 'l9vx', 's56q5']), C = ck(id), b = C.el.length, n = new Set(C.el.flatMap(e => [C.node(e.a), C.node(e.b)])).size;
    return { c: id, q: 'How many branches, nodes and independent loops?', f: [F('Branches $b$', b, ''), F('Nodes $n$', n, ''), F('Loops $l$', b - n + 1, '')], s: ['# Branches: ' + C.el.map(e => e.lab ? e.lab.replace('_', '') : shv(e.v)).join(', '), `b=${b}`, '# Nodes, each colour is one node:', `@ ${id} nodes`, `n=${n}`, `l=b-n+1=${b}-${n}+1=${b - n + 1}`, `! b=${b},\\quad n=${n},\\quad l=${b - n + 1}`] };
  },
  kvl() {
    let R1, R2, I, V2, V3, V1; do { R1 = int(1, 9); R2 = int(1, 9); I = int(1, 6); V2 = int(2, 15); V3 = int(2, 15); V1 = I * (R1 + R2) + V3 - V2; } while (V1 < 3);
    const c = spec('s34q6', { V1: V1 + 'V', V2: V2 + 'V', V3: V3 + 'V', R1: R1 + 'Ω', R2: R2 + 'Ω' }), E = { l: 'KVL clockwise', c, st: '', terms: [[`${V1} V`, `-${V1}`], [`${R1} Ω`, `${R1}I`], [`${V2} V`, `-${V2}`], [`${R2} Ω`, `${R2}I`], [`${V3} V`, `${V3}`]] };
    return { c, q: 'Write KVL around the loop, then find $I$ and $V_{ab}$.', V: ['I'], e: [E], f: [F('$I$', I, 'A'), F('$V_{ab}$', R2 * I + V3, 'V')], s: ['# KVL clockwise:', eqTex(E), `${R1 + R2}I=${V1 + V2 - V3}`, `I=${I}\\Am`, `V_{ab}=${R2}I+${V3}=${R2 * I + V3}\\Vo`, `! I=${I}\\Am,\\quad V_{ab}=${R2 * I + V3}\\Vo`] };
  },
  req() {
    const v = [int(1, 8), pick([4, 6, 8, 12]), int(1, 6), pick([3, 4, 6, 12]), int(1, 6), int(1, 6), int(1, 6), int(1, 6)], [a, b, c, d, e, f, g, h] = v, p = (x, y) => x * y / (x + y);
    const id = spec('l34ex5', Object.fromEntries(v.map((x, i) => ['R' + (i + 1), x + 'Ω']))), s1 = e + f + h, p1 = p(s1, d), s2 = p1 + c, p2 = p(s2, b), r = a + p2 + g;
    return { c: id, q: 'Find $R_{eq}$ at the terminals a-b.', f: [F('$R_{eq}$', r, 'Ω')], s: ['# From the far side, in series:', `@ ${id} e:R5,R6,R8`, `${e}+${f}+${h}=${s1}\\Om`, `# In parallel with the ${d} Ω:`, `\\frac{${s1}\\times ${d}}{${s1}+${d}}=${nf(p1)}\\Om`, `# In series with the ${c} Ω:`, `${nf(p1)}+${c}=${nf(s2)}\\Om`, `# In parallel with the ${b} Ω:`, `\\frac{${nf(s2)}\\times ${b}}{${nf(s2)}+${b}}=${nf(p2)}\\Om`, `# In series with the first ${a} Ω and ${g} Ω:`, `! R_{eq}=${a}+${nf(p2)}+${g}=${nf(r)}\\Om`] };
  },
  divider() {
    const V = pick([12, 18, 24, 30, 36]), R1 = int(1, 8), R2 = pick([4, 6, 12]), R3 = pick([2, 3, 4, 6, 12]), id = spec('l34ex4', { V1: V + 'V', R1: R1 + 'Ω', R2: R2 + 'Ω', R3: R3 + 'Ω' }), p = R2 * R3 / (R2 + R3), i = V / (R1 + p), v = p * i, io = v / R3;
    return { c: id, q: `Find $v_o$ and $i_o$, then the power in the ${R3} Ω.`, f: [F('$v_o$', v, 'V'), F('$i_o$', io, 'A'), F('$p_o$', v * io, 'W')], s: [`${R2}\\pl ${R3}=\\frac{${R2}\\times ${R3}}{${R2}+${R3}}=${nf(p)}\\Om`, `i=\\frac{${V}}{${R1}+${nf(p)}}=${nf(i)}\\Am`, '# Voltage divider:', `v_o=\\frac{${nf(p)}}{${nf(p)}+${R1}}(${V})=${nf(v)}\\Vo`, '# Current divider:', `i_o=\\frac{${R2}}{${R2}+${R3}}(${nf(i)})=${nf(io)}\\Am`, `p_o=v_oi_o=${nf(v)}\\times ${nf(io)}=${nf(v * io)}\\Wa`, `! v_o=${nf(v)}\\Vo,\\quad i_o=${nf(io)}\\Am,\\quad p_o=${nf(v * io)}\\Wa`] };
  },
  delta() {
    const [a, b, c] = [int(1, 12) * 2, int(1, 12) * 2, int(1, 12) * 2];
    if (pick([0, 1])) { const S = a + b + c, r1 = b * c / S, r2 = c * a / S, r3 = a * b / S, id = spec('delta', { Ra: a + 'Ω', Rb: b + 'Ω', Rc: c + 'Ω' });
      return { c: id, q: 'Change this delta to a star. $R_1$ is at a, $R_2$ at b and $R_3$ at c.', f: [F('$R_1$', r1, 'Ω'), F('$R_2$', r2, 'Ω'), F('$R_3$', r3, 'Ω')], s: [`R_a+R_b+R_c=${a}+${b}+${c}=${S}`, `R_1=\\frac{R_bR_c}{R_a+R_b+R_c}=\\frac{${b}\\times ${c}}{${S}}=${nf(r1)}\\Om`, `R_2=\\frac{R_cR_a}{R_a+R_b+R_c}=\\frac{${c}\\times ${a}}{${S}}=${nf(r2)}\\Om`, `R_3=\\frac{R_aR_b}{R_a+R_b+R_c}=\\frac{${a}\\times ${b}}{${S}}=${nf(r3)}\\Om`, `! R_1=${nf(r1)}\\Om,\\quad R_2=${nf(r2)}\\Om,\\quad R_3=${nf(r3)}\\Om`] }; }
    const T = a * b + b * c + c * a, id = spec('stard', { R1: a + 'Ω', R2: b + 'Ω', R3: c + 'Ω' });
    return { c: id, q: 'Change this star to a delta. $R_a$ is opposite a, $R_b$ opposite b and $R_c$ opposite c.', f: [F('$R_a$', T / a, 'Ω'), F('$R_b$', T / b, 'Ω'), F('$R_c$', T / c, 'Ω')], s: [`R_1R_2+R_2R_3+R_3R_1=${a * b}+${b * c}+${c * a}=${T}`, `R_a=\\frac{${T}}{R_1}=\\frac{${T}}{${a}}=${nf(T / a)}\\Om`, `R_b=\\frac{${T}}{R_2}=\\frac{${T}}{${b}}=${nf(T / b)}\\Om`, `R_c=\\frac{${T}}{R_3}=\\frac{${T}}{${c}}=${nf(T / c)}\\Om`, `! R_a=${nf(T / a)}\\Om,\\quad R_b=${nf(T / b)}\\Om,\\quad R_c=${nf(T / c)}\\Om`] };
  },
  nodal() {
    const V = ['V1', 'V2'], R = [int(2, 8), int(2, 8), int(2, 8)], I1 = int(1, 9), I2 = int(1, 9), A = pick([true, false]);
    const c = spec(A ? 'l56ex1' : 's56q1', { I1: I1 + 'A', I2: I2 + 'A', R1: R[0] + 'Ω', R2: R[1] + 'Ω', R3: R[2] + 'Ω' }), one = { l: 'KCL at node 1', c, st: 'n:V_1' }, two = { l: 'KCL at node 2', c, st: 'n:V_2' };
    if (A) { one.terms = [[`${I1} A`, `-${I1}`], [`${R[0]} Ω`, `V1/${R[0]}`], [`${R[1]} Ω`, `(V1-V2)/${R[1]}`]]; two.terms = [[`${R[1]} Ω`, `(V2-V1)/${R[1]}`], [`${R[2]} Ω`, `V2/${R[2]}`], [`${I2} A`, `${I2}`]]; }
    else { one.terms = [[`${I1} A`, `-${I1}`], [`${R[1]} Ω`, `V1/${R[1]}`], [`${R[0]} Ω`, `(V1-V2)/${R[0]}`]]; two.terms = [[`${I1} A`, `${I1}`], [`${I2} A`, `-${I2}`], [`${R[0]} Ω`, `(V2-V1)/${R[0]}`], [`${R[2]} Ω`, `V2/${R[2]}`]]; }
    const e = [one, two], x = [ask(ck(c), 'v(V_1)'), ask(ck(c), 'v(V_2)')];
    return { c, q: 'Write KCL at each node, then find $V_1$ and $V_2$.', V, e, f: [F('$V_1$', x[0], 'V'), F('$V_2$', x[1], 'V')], s: [...system(e, V, '\\Vo'), `! V_1=${nf(x[0])}\\Vo,\\quad V_2=${nf(x[1])}\\Vo`] };
  },
  supern() {
    const V = ['v1', 'v2'], I1 = int(1, 9), I2 = int(1, 9), Vs = int(1, 12), R2 = int(2, 8), R3 = int(2, 8), c = spec('s56q3', { I1: I1 + 'A', I2: I2 + 'A', V1: Vs + 'V', R1: int(3, 12) + 'Ω', R2: R2 + 'Ω', R3: R3 + 'Ω' });
    const e = [{ l: 'KCL at the supernode', c, st: 'e:I1,R2,R3,I2,V1', terms: [[`${I1} A`, `-${I1}`], [`${R2} Ω`, `v1/${R2}`], [`${R3} Ω`, `v2/${R3}`], [`${I2} A`, `${I2}`]] }, { l: `KVL for the ${Vs} V source`, c, st: 'e:R2,V1,R3', lead: 1, terms: [['$v_1$', '-v1'], [`${Vs} V`, `-${Vs}`], ['$v_2$', 'v2']] }];
    const x = [ask(ck(c), 'v(v_1)'), ask(ck(c), 'v(v_2)')];
    return { c, q: 'Write the two supernode equations, then find $v_1$ and $v_2$.', V, e, f: [F('$v_1$', x[0], 'V'), F('$v_2$', x[1], 'V')], s: [...system(e, V, '\\Vo'), `! v_1=${nf(x[0])}\\Vo,\\quad v_2=${nf(x[1])}\\Vo`] };
  },
  mesh() {
    if (pick([0, 1])) {
      const V = ['I1', 'I2'], R = [int(1, 9), int(2, 9), int(1, 9), int(1, 9)], [a, b, d] = [int(5, 25), int(1, 12), int(5, 25)], c = spec('s78q1', { R1: R[0] + 'Ω', R2: R[1] + 'Ω', R3: R[2] + 'Ω', R4: R[3] + 'Ω', V1: a + 'V', V2: b + 'V', V3: d + 'V' });
      const e = [{ l: 'Mesh 1', c, st: 'm:I_1', terms: [[`${a} V`, `-${a}`], [`${R[0]} Ω`, `${R[0]}I1`], [`${R[1]} Ω`, `${R[1]}(I1-I2)`], [`${b} V`, `${b}`]] }, { l: 'Mesh 2', c, st: 'm:I_2', terms: [[`${b} V`, `-${b}`], [`${R[1]} Ω`, `${R[1]}(I2-I1)`], [`${R[2]} Ω`, `${R[2]}I2`], [`${R[3]} Ω`, `${R[3]}I2`], [`${d} V`, `-${d}`]] }];
      const x = [ask(ck(c), 'i(R1)'), ask(ck(c), 'i(R3)')];
      return { c, q: 'Write KVL in each mesh, then find $I_1$ and $I_2$.', V, e, f: [F('$I_1$', x[0], 'A'), F('$I_2$', x[1], 'A')], s: [...system(e, V, '\\Am'), `! I_1=${nf(x[0])}\\Am,\\quad I_2=${nf(x[1])}\\Am`] };
    }
    const V = ['I1', 'I2', 'I3'], g = () => int(1, 6) * 2, R = [g(), g(), g(), g(), g(), g()], S = [int(2, 9) * 5, int(1, 5) * 2, int(1, 5) * 3, int(2, 8) * 5], c = spec('s78q3', { ...Object.fromEntries(R.map((x, i) => ['R' + (i + 1), x + 'Ω'])), ...Object.fromEntries(S.map((x, i) => ['V' + (i + 1), x + 'V'])) });
    const e = [{ l: 'Mesh 1', c, st: 'm:I_1', terms: [[`${S[0]} V`, `-${S[0]}`], [`${R[0]} Ω`, `${R[0]}I1`], [`${R[1]} Ω`, `${R[1]}(I1-I2)`], [`${S[1]} V`, `${S[1]}`]] }, { l: 'Mesh 2', c, st: 'm:I_2', terms: [[`${S[1]} V`, `-${S[1]}`], [`${R[1]} Ω`, `${R[1]}(I2-I1)`], [`${R[2]} Ω`, `${R[2]}I2`], [`${S[2]} V`, `-${S[2]}`], [`${R[3]} Ω`, `${R[3]}(I2-I3)`]] }, { l: 'Mesh 3', c, st: 'm:I_3', terms: [[`${R[3]} Ω`, `${R[3]}(I3-I2)`], [`${S[2]} V`, `${S[2]}`], [`${R[4]} Ω`, `${R[4]}I3`], [`${R[5]} Ω`, `${R[5]}I3`], [`${S[3]} V`, `-${S[3]}`]] }];
    const x = ['R1', 'R3', 'R5'].map(n => ask(ck(c), `i(${n})`));
    return { c, q: 'Write KVL in each mesh, then find the three currents.', V, e, f: V.map((n, i) => F(`$I_${i + 1}$`, x[i], 'A')), s: [...system(e, V, '\\Am'), `! I_1=${nf(x[0])}\\Am,\\quad I_2=${nf(x[1])}\\Am,\\quad I_3=${nf(x[2])}\\Am`] };
  },
  superm() {
    const V = ['i1', 'i2'], a = int(5, 30), I = int(1, 8), R = [int(1, 9), int(1, 9), int(1, 9), int(1, 9)], c = spec('l78ex2', { V1: a + 'V', I1: I + 'A', R1: R[0] + 'Ω', R2: R[1] + 'Ω', R3: R[2] + 'Ω', R4: R[3] + 'Ω' });
    const e = [{ l: 'KVL around the supermesh', c, st: 'e:V1,R1,R3,R4', terms: [[`${a} V`, `-${a}`], [`${R[0]} Ω`, `${R[0]}i1`], [`${R[2]} Ω`, `${R[2]}i2`], [`${R[3]} Ω`, `${R[3]}i2`]] }, { l: `KCL for the ${I} A source`, c, st: 'e:I1,R2', lead: 1, terms: [['$i_2$', 'i2'], ['$i_1$', '-i1'], [`${I} A`, `-${I}`]] }], x = [ask(ck(c), 'i(R1)'), ask(ck(c), 'i(R3)')];
    return { c, q: 'Write the two supermesh equations, then find $i_1$ and $i_2$.', V, e, f: [F('$i_1$', x[0], 'A'), F('$i_2$', x[1], 'A')], s: [...system(e, V, '\\Am'), `! i_1=${nf(x[0])}\\Am,\\quad i_2=${nf(x[1])}\\Am`] };
  },
  superp() {
    if (pick([0, 1])) {
      const V = int(2, 12) * 2, I = int(1, 9), a = int(2, 9), b = int(2, 9), c = spec('s9q2', { V1: V + 'V', I1: I + 'A', R1: a + 'Ω', R2: b + 'Ω' }), v1 = b / (a + b) * V, i3 = a / (a + b) * I, v2 = b * i3;
      return { c, q: `Find $v$ with superposition. $v_1$ is from the ${V} V source and $v_2$ is from the ${I} A source.`, f: [F('$v_1$', v1, 'V'), F('$v_2$', v2, 'V'), F('$v$', v1 + v2, 'V')], s: [`# The ${V} V source alone:`, `@ ${c} off:I1`, `v_1=\\frac{${b}}{${b}+${a}}(${V})=${nf(v1)}\\Vo`, '? The open source carries no current, so the two resistors are in series.', `# The ${I} A source alone:`, `@ ${c} off:V1`, `i_3=\\frac{${a}}{${a}+${b}}(${I})=${nf(i3)}\\Am`, '? The voltage source is now a wire, so the two resistors are in parallel.', `v_2=${b}i_3=${nf(v2)}\\Vo`, `! v=v_1+v_2=${nf(v1 + v2)}\\Vo`] };
    }
    const a = int(5, 30), b = int(5, 30), R = [int(1, 9), int(1, 9), int(1, 9)], S = R[0] + R[1] + R[2], c = spec('l9two', { V1: a + 'V', V2: b + 'V', R1: R[0] + 'Ω', R2: R[1] + 'Ω', R3: R[2] + 'Ω' }), i1 = a / S, i2 = -b / S;
    return { c, q: `Find $I$ with superposition. $I_1$ is from the ${a} V source, $I_2$ is from the ${b} V source. Give both in the direction of the arrow.`, f: [F('$I_1$', i1, 'A'), F('$I_2$', i2, 'A'), F('$I$', i1 + i2, 'A')], s: [`# The ${a} V source alone:`, `@ ${c} off:V2`, `I_1=\\frac{${a}}{${R.join('+')}}=${nf(i1)}\\Am`, `# The ${b} V source alone, against the arrow:`, `@ ${c} off:V1`, `I_2=-\\frac{${b}}{${R.join('+')}}=${nf(i2)}\\Am`, `! I=I_1+I_2=${nf(i1 + i2)}\\Am`] };
  },
  convert() {
    let r1, r2, r3, r4, i, v, I2, I4; do { r1 = int(1, 6); r2 = int(1, 6); r3 = int(2, 10); r4 = int(1, 6); i = int(1, 6); v = int(1, 6) * r4; I2 = i * r1 / (r1 + r2); I4 = v / r4; } while (I4 - I2 < .2);
    const o = { I1: i + 'A', R1: r1 + 'Ω', R2: r2 + 'Ω', R3: r3 + 'Ω', R4: r4 + 'Ω', V1: v + 'V' }, c = spec('s10q1', o), Rp = (r1 + r2) * r4 / (r1 + r2 + r4), I = I4 - I2, io = Rp / (Rp + r3) * I;
    return { c, q: 'Find $v_o$ with source transformation. First give the voltage source $V$ that replaces the current source.', f: [F('$V$', i * r1, 'V'), F('$v_o$', io * r3, 'V')], s: ['# Swap both sources:', `V=${r1}\\times ${i}=${i * r1}\\Vo,\\qquad I=\\frac{${v}}{${r4}}=${I4}\\Am`, `@ ${spec('s10q1a', { V1: i * r1 + 'V', R1: r1 + 'Ω', R2: r2 + 'Ω', R3: r3 + 'Ω', R4: r4 + 'Ω', I1: I4 + 'A' })}`, `# ${r1} Ω and ${r2} Ω in series, then swap back:`, `${r1}+${r2}=${r1 + r2}\\Om,\\qquad I=\\frac{${i * r1}}{${r1 + r2}}=${nf(I2)}\\Am`, `@ ${spec('s10q1b', { I1: nf(I2, 3) + 'A', R1: r1 + r2 + 'Ω', R3: r3 + 'Ω', R4: r4 + 'Ω', I2: I4 + 'A' })}`, `\\frac{${r1 + r2}\\times ${r4}}{${r1 + r2}+${r4}}=${nf(Rp)}\\Om,\\qquad I=${I4}-${nf(I2)}=${nf(I)}\\Am`, `@ ${spec('s10q1c', { R3: r3 + 'Ω', R1: nf(Rp, 3) + 'Ω', I1: nf(I, 3) + 'A' })}`, `i=\\frac{${nf(Rp)}}{${nf(Rp)}+${r3}}(${nf(I)})=${nf(io)}\\Am`, `! v_o=${r3}i=${nf(io * r3)}\\Vo`] };
  },
  thev() {
    const V = int(4, 20) * 2, r1 = pick([2, 3, 4, 6, 8, 12]), r2 = pick([4, 6, 8, 12]), r3 = int(1, 5), I = int(1, 5), RL = int(2, 20), c = spec('s1112q1', { V1: V + 'V', R1: r1 + 'Ω', R2: r2 + 'Ω', R3: r3 + 'Ω', I1: I + 'A' }), t = thev(ck(c)), i1 = (V - r2 * I) / (r1 + r2);
    return { c, st: 'x:rl', q: `Find $R_{Th}$ and $V_{Th}$ at a-b, then the current in the load $R_L=${RL}$ Ω.`, f: [F('$R_{Th}$', t.r, 'Ω'), F('$V_{Th}$', t.v, 'V'), F('$I_L$', t.v / (t.r + RL), 'A')], s: ['# $R_L$ is only the load at a-b. First take it out and leave a-b open:', `@ ${c}`, '# Now solve only what is left. $R_L$ comes back at the end.', '# Find $R_{Th}$, sources off:', `@ ${c} off:V1,I1`, `R_{Th}=\\frac{${r1}\\times ${r2}}{${r1}+${r2}}+${r3}=${nf(t.r)}\\Om`, '# Find $V_{Th}$ with mesh analysis:', `@ ${c} x:m`, `-${V}+${r1}i_1+${r2}(i_1-i_2)=0`, `i_2=-${I}\\Am`, `${r1 + r2}i_1=${V}+${r2}(-${I})=${V - r2 * I}`, `i_1=${nf(i1)}\\Am`, `V_{Th}=${r2}(i_1-i_2)=${nf(t.v)}\\Vo`, `? a-b is open, so the ${r3} Ω has no current and no voltage.`, `I_L=\\frac{V_{Th}}{R_{Th}+R_L}=\\frac{${nf(t.v)}}{${nf(t.r)}+${RL}}`, `! R_{Th}=${nf(t.r)}\\Om,\\quad V_{Th}=${nf(t.v)}\\Vo,\\quad I_L=${nf(t.v / (t.r + RL))}\\Am`] };
  },
  norton() {
    const V = int(3, 12) * 5, r1 = pick([4, 5, 6, 10, 12, 20]), r2 = pick([10, 12, 20, 30, 40]), r3 = int(1, 10), I = int(1, 6), c = spec('s1112q3', { V1: V + 'V', R1: r1 + 'Ω', R2: r2 + 'Ω', R3: r3 + 'Ω', I1: I + 'A' }), t = thev(ck(c)), v = (V / r1) / (1 / r1 + 1 / r2 + 1 / r3);
    return { c, q: 'Find the Norton equivalent at a-b.', f: [F('$R_N$', t.r, 'Ω'), F('$I_N$', t.v / t.r, 'A')], s: ['# Find $R_N$, sources off:', `@ ${c} off:V1,I1`, `R_N=${r3}+\\frac{${r1}\\times ${r2}}{${r1}+${r2}}=${nf(t.r)}\\Om`, '# Find $I_N$, short a-b. KCL at V:', `@ ${c} x:sc,v`, `\\frac{V-${V}}{${r1}}+\\frac{V}{${r2}}+\\frac{V}{${r3}}=0`, `V=${nf(v)}\\Vo`, `I_N=\\frac{${nf(v)}}{${r3}}+${I}`, '? Both currents enter a, and the wire takes them both.', `! R_N=${nf(t.r)}\\Om,\\quad I_N=${nf(t.v / t.r)}\\Am`] };
  },
  maxp() {
    const V = int(3, 15) * 2, r1 = pick([3, 4, 6, 12]), r2 = pick([4, 6, 12]), r3 = int(1, 6), r4 = int(1, 6), I = int(1, 4), c = spec('s1112q4', { V1: V + 'V', R1: r1 + 'Ω', R2: r2 + 'Ω', R3: r3 + 'Ω', R4: r4 + 'Ω', I1: I + 'A' }), t = thev(ck(c)), i1 = (V - r2 * I) / (r1 + r2), P = t.v ** 2 / 4 / t.r;
    return { c, st: 'x:rl', q: 'Find $R_L$ for maximum power transfer and the maximum power.', f: [F('$R_L$', t.r, 'Ω'), F('$V_{Th}$', t.v, 'V'), F('$P_{max}$', P, 'W')], s: ['# $R_L$ is only the load at a-b. First take it out and leave a-b open:', `@ ${c}`, '# Now solve only what is left. $R_L$ comes back at the end.', '# Find $R_{Th}$, sources off:', `@ ${c} off:V1,I1`, `R_{Th}=${r4}+${r3}+\\frac{${r1}\\times ${r2}}{${r1}+${r2}}=${nf(t.r)}\\Om`, '# Find $V_{Th}$:', `@ ${c} x:m`, `-${V}+${r1 + r2}i_1-${r2}i_2=0`, `i_2=-${I}\\Am`, `i_1=${nf(i1)}\\Am`, `-${V}+${r1}i_1+${r3}i_2+${r4}(0)+V_{Th}=0`, `? a-b is open, so the ${r4} Ω next to a has no current.`, `V_{Th}=${nf(t.v)}\\Vo`, `P_{max}=\\frac{V_{Th}^2}{4R_L}=\\frac{(${nf(t.v)})^2}{4\\times ${nf(t.r)}}`, `! R_L=${nf(t.r)}\\Om,\\quad P_{max}=${nf(P)}\\Wa`] };
  },
  op() {
    const O = ['Inverting', 'Summing', 'Non-inverting'], k = int(0, 2), rf = pick([10, 20, 30, 40, 50]), r1 = pick([2, 4, 5, 10]), v = pick([0.2, 0.5, 1, 1.5, 2, -0.5, -1]);
    if (k === 0) { const c = spec('op1', { V1: v + 'V', R1: r1 + 'kΩ', R2: rf + 'kΩ' }); return { c, q: 'Say the type, then find $v_o$ and the current $i$ in mA.', f: [{ t: 'pick', l: 'Type', o: O, a: 0 }, F('$v_o$', -rf / r1 * v, 'V'), F('$i$', v / r1, 'mA')], s: ['# The signal goes to the − input, so it is inverting:', `v_o=-\\frac{R_f}{R_{in}}v_i=-\\frac{${rf}}{${r1}}(${v})=${nf(-rf / r1 * v)}\\Vo`, `i=\\frac{v_i-0}{R_{in}}=\\frac{${v}}{${r1}\\times 10^3}=${nf(v / r1)}\\mAm`, '? $V_-=V_+=0$, so all of $v_i$ is across the input resistor.', `! v_o=${nf(-rf / r1 * v)}\\Vo,\\quad i=${nf(v / r1)}\\mAm`] }; }
    if (k === 2) { const c = spec('opn', { V1: v + 'V', R1: r1 + 'kΩ', R2: rf + 'kΩ' }), a = (1 + rf / r1) * v; return { c, q: 'Say the type, then find $v_o$.', f: [{ t: 'pick', l: 'Type', o: O, a: 2 }, F('$v_o$', a, 'V')], s: ['# The signal goes to the + input, so it is non-inverting:', `v_o=\\left(1+\\frac{R_f}{R_1}\\right)v_i=\\left(1+\\frac{${rf}}{${r1}}\\right)(${v})`, `! v_o=${nf(a)}\\Vo`] }; }
    const R = [0, 0, 0].map(() => pick([5, 10, 20, 40])), w = [0, 0, 0].map(() => int(-2, 3)), c = spec('op6', { S1: w[0] + 'V', S2: w[1] + 'V', S3: w[2] + 'V', R1: R[0] + 'kΩ', R2: R[1] + 'kΩ', R3: R[2] + 'kΩ', R4: rf + 'kΩ' }), a = -R.reduce((s, x, i) => s + rf / x * w[i], 0);
    return { c, q: 'Say the type, then find $v_o$.', f: [{ t: 'pick', l: 'Type', o: O, a: 1 }, F('$v_o$', a, 'V')], s: ['# Three signals go to the − input, so it is a summing amplifier:', `v_o=-\\left[${R.map((x, i) => `\\frac{${rf}}{${x}}(${w[i]})`).join('+')}\\right]`, `! v_o=${nf(a)}\\Vo`] };
  },
  op2() {
    const k = int(0, 2);
    if (k === 0) { const r1 = pick([5, 10, 20]), r2 = pick([10, 20, 50, 100]), r3 = pick([10, 20]), r4 = pick([10, 20, 40]), a = int(1, 4), b = int(1, 5), c = spec('opd', { V1: a + 'V', V2: b + 'V', R1: r1 + 'kΩ', R2: r2 + 'kΩ', R3: r3 + 'kΩ', R4: r4 + 'kΩ' }), v = (1 + r2 / r1) * r4 / (r3 + r4) * b - r2 / r1 * a; return { c, q: `Find $v_o$ when $v_1=${a}$ V and $v_2=${b}$ V.`, f: [F('$v_o$', v, 'V')], s: ['# Difference amplifier:', 'v_o=\\left(1+\\frac{R_2}{R_1}\\right)\\left(\\frac{R_4}{R_3+R_4}\\right)v_2-\\frac{R_2}{R_1}v_1', `v_o=\\left(1+\\frac{${r2}}{${r1}}\\right)\\left(\\frac{${r4}}{${r3}+${r4}}\\right)(${b})-\\frac{${r2}}{${r1}}(${a})`, `! v_o=${nf(v)}\\Vo`] }; }
    if (k === 1) { const v = int(1, 5) * 10, a = pick([6, 9, 12, 15]), b = 3, d = pick([8, 10, 20]), e = pick([4, 5, 10]), va = (1 + a / b) * v, vo = (1 + d / e) * va, c = spec('op4', { V1: v + 'mV', R1: a + 'kΩ', R2: b + 'kΩ', R3: d + 'kΩ', R4: e + 'kΩ' }); return { c, q: 'Find $v_a$, $v_o$ and $i_o$.', f: [F('$v_a$', va, 'mV'), F('$v_o$', vo, 'mV'), F('$i_o$', (vo - va) / d, 'µA')], s: ['# Both stages are non-inverting:', `v_a=\\left(1+\\frac{${a}}{${b}}\\right)(${v})=${nf(va)}\\mVo`, `v_o=\\left(1+\\frac{${d}}{${e}}\\right)(${nf(va)})=${nf(vo)}\\mVo`, `i_o=\\frac{v_o-v_b}{${d}\\times 10^3}=\\frac{(${nf(vo)}-${nf(va)})\\times 10^{-3}}{${d}\\times 10^3}=${nf((vo - va) / d)}\\,\\mu\\text{A}`, `! v_a=${nf(va)}\\mVo,\\quad v_o=${nf(vo)}\\mVo,\\quad i_o=${nf((vo - va) / d)}\\,\\mu\\text{A}`] }; }
    const v1 = int(1, 3), v2 = int(1, 3), a = pick([4, 6, 8]), b = pick([4, 8, 12]), d = pick([5, 10]), e = pick([10, 15, 20]), va = -a / 2 * v1, vb = -b / 4 * v2, vo = -(10 / d * va + 10 / e * vb), c = spec('op5', { S1: v1 + 'V', S2: v2 + 'V', R2: a + 'kΩ', R5: b + 'kΩ', R3: d + 'kΩ', R6: e + 'kΩ' });
    return { c, q: 'Find the output of each stage and $v_o$.', f: [F('$v_a$', va, 'V'), F('$v_b$', vb, 'V'), F('$v_o$', vo, 'V')], s: ['# The first two stages are inverting:', `v_a=-\\frac{${a}}{2}(${v1})=${nf(va)}\\Vo`, `v_b=-\\frac{${b}}{4}(${v2})=${nf(vb)}\\Vo`, '# The last stage is summing:', `v_o=-\\left[\\frac{10}{${d}}(${nf(va)})+\\frac{10}{${e}}(${nf(vb)})\\right]`, `! v_o=${nf(vo)}\\Vo`] };
  },
};
