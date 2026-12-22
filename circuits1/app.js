/* Pages, saved progress and buttons. */
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const KEY = 'circuits1book';
let S = { pr: {}, gen: {}, last: '', mode: '' };            // pr[id]=1 got it / 0 not yet, gen[lesson]=[right, tried], mode='dark' or ''
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage may be off */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage may be off */ } tell(); };
let exam = null, lab = { c: '', ov: {}, off: [], el: '', eq: '' };
const MACROS = { '\\pl': '\\mathbin{\\|}', '\\Am': '\\,\\text{A}', '\\Vo': '\\,\\text{V}', '\\Wa': '\\,\\text{W}', '\\Om': '\\,\\Omega', '\\kOm': '\\,\\text{k}\\Omega', '\\mAm': '\\,\\text{mA}', '\\mVo': '\\,\\text{mV}', '\\arraystretch': '1.2' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tex = (t, block) => { try { return katex.renderToString((block ? '' : '\\displaystyle ') + t, { displayMode: !!block, macros: { ...MACROS }, throwOnError: false, strict: 'ignore' }); } catch { return `<code>${esc(t)}</code>`; } };
const M = s => String(s).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (m, a, b) => a ? `<div class="eq"><div>${tex(a, 1)}</div></div>` : `<span class="im">${tex(b)}</span>`);
const cir = (c, st = '', alt) => { const S = typeof st === 'string' ? state(st) : st; return `<div class="cw">${draw(ck(c, S.x), S, { alt })}</div>`; };
const lines = s => (Array.isArray(s) ? s : s.trim().split('\n')).map(l => l.trim()).filter(Boolean).map(l => {
  if (l.startsWith('# ')) return `<li class="say">${M(l.slice(2))}</li>`;
  if (l.startsWith('@ ')) { const [c, ...q] = l.slice(2).split(' '); return `<li class="cir">${cir(c, q.join(' '), 'The circuit at this step')}</li>`; }
  const f = l.startsWith('! '); const t = f ? l.slice(2) : l, p = /\\begin/.test(t) ? [t] : t.split(/(?<=,)\\q?quad/), h = p.map(x => `<div class="eq"><div>${tex(x, 1)}</div></div>`).join('');
  return `<li${f ? ' class="fin"' : ''}>${p.length > 1 ? `<div class="eqs">${h}</div>` : h}</li>`;
}).join('');

const LES = Object.fromEntries(LESSONS.map(l => [l.id, l])), ITEMS = {};
LESSONS.forEach(l => l.body.forEach(b => { if (b.k) ITEMS[b.id] = { ...b, les: l.id }; }));
const prs = l => l.body.filter(b => b.k === 'pr');
const score = l => {
  const p = prs(l), g = l.body.filter(b => b.gen), got = p.filter(b => S.pr[b.id] === 1).length + g.filter(b => (S.gen[b.gen] || [0])[0] > 0).length;
  return p.length + g.length ? Math.round(100 * got / (p.length + g.length)) : 0;
};
// what the home page shows for this subject
function tell() {
  const all = {};
  LESSONS.forEach(l => { prs(l).forEach(b => { all[b.id] = S.pr[b.id] === 1; }); l.body.forEach(b => { if (b.gen) all['gen ' + b.gen] = (S.gen[b.gen] || [0])[0] > 0; }); });
  const v = Object.values(all);
  STUDY.report('circuits1', { done: v.filter(Boolean).length, total: v.length, last: S.last, lastT: LES[S.last]?.t || '' });
}
const TOP = [['mock-exam', 'Practice quiz'], ['revision', 'Revision'], ['lab', 'Circuit lab'], ['which', 'Which method'], ['sheets', 'Sheets'], ['slide-mistakes', 'Slide mistakes'], ['my-mistakes', 'My mistakes']];
const plain = s => s.replace(/\$[^$]*\$/g, '').trim();

/* ---------- side list ---------- */
const at = (id, cur) => cur === id ? ' aria-current="page"' : '';
function side(cur) {
  let part = '', h = '';
  for (const l of LESSONS) {
    if (l.part !== part) { part = l.part; h += `<h2>${part}</h2>`; }
    h += `<a href="#${l.id}"${at(l.id, cur)}><span>${l.t}</span><b>${score(l)}%</b></a>`;
  }
  $('#side').innerHTML = h + `<div class="more"><h2>Before the exam</h2>${TOP.map(([id, t]) => `<a href="#${id}"${at(id, cur)}>${t}</a>`).join('')}</div>`;
  $('.links').innerHTML = TOP.map(([id, t]) => `<a href="#${id}"${at(id, cur)}>${t}</a>`).join('');
}

/* ---------- pieces ---------- */
const fig = b => b.c ? `<figure>${cir(b.c, '', 'Circuit of this question')}</figure>` : '';
const paper = s => `<div class="sbox"><div class="st">Solution<span></span></div><ol class="paper">${lines(s)}</ol></div>`;
const card = (b, attr, right, body) => `<article class="item" ${attr}><div class="t"><h3>${M(b.t)}</h3><p class="src">${right}</p></div><div class="b"><p class="q">${M(b.q)}</p>${fig(b)}${body}</div></article>`;
const exHTML = b => card(b, `id="i-${b.id}"`, b.src, paper(b.sol));
const prHTML = b => card(b, `id="i-${b.id}" data-pr="${b.id}"`, `${b.src}${S.pr[b.id] === 1 ? ' <b class="ok">Got it</b>' : S.pr[b.id] === 0 ? ' <b class="no">Not yet</b>' : ''}`,
  `<div class="sol"></div><div class="btns"><button type="button" data-a="next">Show next line</button><button type="button" data-a="all" class="alt">Show the solution</button></div>`);
function genHTML(id, t) {
  return `<section class="gen" data-gen="${id}"><div class="t"><h2>Your turn: ${/^(Thev|Nort)/.test(t) ? t : t[0].toLowerCase() + t.slice(1)}</h2><p class="src">New numbers every time</p></div><div class="b gb"></div></section>`;
}
const inp = (id, l, k, i, hint) => `<div class="fld${k === 'e' ? ' eqf' : ''}" data-${k}="${i}"><label for="${id}">${M(l)}</label><input type="text" id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"${hint ? ` placeholder="${hint}"` : ''}><span class="read" aria-live="polite"></span></div>`;
function fillGen(box, id) {
  const p = GENS[id](); box._p = p; box._done = false; p.e ??= [];
  $('.gb', box).innerHTML = `<p class="q">${M(p.q)}</p>${p.c ? `<figure>${cir(p.c)}</figure>` : ''}`
    + (p.e.length ? `<p class="src">Type ${p.V.join(', ')} for the unknowns and / for fractions, like (${p.V[0]}-3)/2 + 4${p.V.at(-1)} = 0. Any correct form of the equation is accepted.</p>` : '') + p.e.map((e, i) => inp(`${id}-e${i}`, `${i + 1}. ${e.l}`, 'e', i)).join('')
    + p.f.map((f, i) => f.t === 'pick' ? `<div class="fld" data-f="${i}"><p style="margin:0 0 6px">${f.l}</p><div class="pick">${f.o.map((o, n) => `<button type="button" data-pick="${n}" aria-pressed="false">${o}</button>`).join('')}</div></div>` : inp(`${id}-${i}`, f.l + (f.u ? `, in ${f.u}` : ''), 'f', i)).join('')
    + `<p class="msg" role="status"></p><div class="btns"><button type="button" data-g="check">Check my answer</button><button type="button" data-g="sol" class="alt">Show the solution</button><button type="button" data-g="new" class="alt">Another question</button></div><div class="sol"></div>`;
  fit(box);
}
const answers = box => $$('[data-e],[data-f]', box).map(el => { const D = el.dataset, p = box._p; if (D.e) { const v = $('input', el).value, r = checkEq(p.e[D.e], p.V, v); return { el, v: r.v, m: r.m }; } const f = p.f[D.f]; if (f.t === 'pick') { const b = $('[aria-pressed=true]', el); return { el, v: b ? +b.dataset.pick === f.a : null }; } return { el, v: checkNum(f, $('input', el).value), raw: $('input', el).value }; });

/* quick questions of Sheet 1 */
const qzHTML = b => `<section class="item qz" data-qz="${b.id}"><div class="t"><h2>${b.t}</h2><p class="src">${b.src}</p></div><ol>${b.list.map((x, i) => { const o = b.qz === 'tf' ? ['True', 'False'] : b.qz === 'mc' ? x[1] : null; return `<li data-i="${i}"><b>${i + 1}.</b> ${M(x[0])}${o ? `<div class="op4">${o.map((t, n) => `<button type="button" data-o="${n}">${t}</button>`).join('')}</div><p class="ans" role="status" hidden></p>` : ` <br><button type="button" class="alt sh" data-sh>Show</button>`}</li>`; }).join('')}</ol></section>`;
const QZ = {}; LESSONS.forEach(l => l.body.forEach(b => { if (b.qz) QZ[b.id] = b; }));

/* ---------- pages ---------- */
const home = () => {
  const next = LES[S.last] || LESSONS.find(l => score(l) < 100) || LESSONS[0];
  const row = l => { const n = score(l); return `<li><a href="#${l.id}"><span>${l.t}</span><small>${n}%</small><small>${l.src}</small><span class="bar"><i style="width:${n}%"></i></span></a></li>`; };
  return `<div class="in"><h1>Circuits 1 full mark book</h1><p class="lead">Every lecture and sheet question, solved line by line with the circuit redrawn at each step.</p>
  <div class="btns"><a class="btn" href="#${next.id}">${S.last ? 'Continue: ' : 'Start: '}${next.t}</a><a class="btn alt" href="#lab">Circuit lab</a></div>
  <figure style="margin-top:24px" id="hero"><div class="pick" role="group" aria-label="Light up a mesh">${['Mesh 1', 'Mesh 2', 'Mesh 3'].map((t, i) => `<button type="button" data-hero="${i}" aria-pressed="false">${t}</button>`).join('')}</div><div class="hb"></div></figure>
  ${[...new Set(LESSONS.map(l => l.part))].map(p => `<section class="part"><h2>${p}</h2><ul class="chap">${LESSONS.filter(l => l.part === p).map(row).join('')}</ul></section>`).join('')}</div>`;
};
const HERO = ['-24+10(i_1-i_2)+12(i_1-i_3)=0', '24i_2+4(i_2-i_3)+10(i_2-i_1)=0', '4I_o+12(i_3-i_1)+4(i_3-i_2)=0'];
const hero = n => { const h = $('#hero'); if (!h) return; $$('button', h).forEach((b, i) => b.setAttribute('aria-pressed', i === n)); $('.hb', h).innerHTML = `<div style="margin:14px 0">${cir('l78ex1', `m:i_${n + 1}`, `Mesh ${n + 1} is lit`)}</div><div class="eq"><div>${tex(HERO[n], 1)}</div></div>`; fit(h); };
const lesson = l => {
  const i = LESSONS.indexOf(l), a = LESSONS[i - 1], b = LESSONS[i + 1];
  return `<h1>${l.t}</h1><p class="src">From ${l.src}</p><div class="pills"></div>` + l.body.map(x => typeof x === 'string' ? M(x) : x.gen ? genHTML(x.gen, x.t) : x.qz ? qzHTML(x) : x.k === 'ex' ? exHTML(x) : prHTML(x)).join('')
    + `<p><button type="button" class="alt" data-reset="${l.id}">Clear my marks here</button></p>
    <nav class="pn" aria-label="Next lesson">${b ? `<a class="btn" href="#${b.id}">Next: ${b.t}</a>` : '<a class="btn" href="#mock-exam">Next: Practice quiz</a>'}${a ? `<a class="btn alt" href="#${a.id}">Back: ${a.t}</a>` : ''}</nav>`;
};
const srcKeys = () => {
  const g = {};
  Object.values(ITEMS).forEach(b => { const t = b.src.match(/(Lecture|Sheet) \d+( & \d+)?/g) || []; [...new Set(t)].forEach(k => (g[k] ||= []).push(b)); });
  return Object.entries(g).sort(([a], [b]) => { const f = s => (s[0] === 'L') * 100 + parseInt(s.match(/\d+/)[0]); return f(a) - f(b); });
};
const ref = (b, k) => { const m = b.src.split(/, (?=Lecture|Sheet)/).find(s => s.startsWith(k)); return m && m !== k ? m.slice(k.length).replace(/^[,\s]+/, '') : ''; };
const sheets = () => {
  return `<h1>Find by sheet or lecture</h1><p>Tap a question to open its solution.</p>` + srcKeys().map(([k, v]) => {
    if (k.startsWith('Sheet')) v = [...v].sort((a, b) => ref(a, k).localeCompare(ref(b, k), 'en', { numeric: true }));
    return `<details class="xtra"${k === 'Sheet 1' ? '' : ''}><summary>${k}</summary>${k === 'Sheet 1' ? '<a class="row" href="#basics"><span><small>Parts A to E and N</small>True or false, complete, match, choose, conversions and laboratory questions</span></a>' : ''}${v.map(b => `<a class="row" href="#go-${b.id}"><span>${ref(b, k) ? `<small>${ref(b, k)}</small>` : ''}${b.t}</span></a>`).join('')}</details>`;
  }).join('');
};
const slide = () => `<h1>Mistakes in the slides</h1><p>I solved every problem again with a circuit solver. These lines in your files are wrong.</p>` + FIXES.map(f => `<article class="item"><div class="t"><h3>${f[1]}</h3><a href="#${f[0]}">Open the lesson</a></div><div class="b"><p><b class="no">Written:</b> ${M(f[2])}</p><p><b class="ok">Correct:</b> ${M(f[3])}</p></div></article>`).join('')
  + `<div class="warn"><b>If the doctor corrects with the slide answer.</b> Show your steps. With the steps on the paper it is clear where the number comes from. You can also ask about these before the exam.</div>`;
const mine = () => {
  const p = Object.keys(S.pr).filter(id => S.pr[id] === 0 && ITEMS[id]).map(id => ITEMS[id]);
  if (!p.length) return `<h1>My mistakes</h1><p>Nothing here yet. Questions you mark “Not yet” are collected on this page.</p><a class="btn" href="#${LESSONS[0].id}">Start: ${LESSONS[0].t}</a>`;
  return `<h1>My mistakes</h1><p>Solve these again on paper.</p>${p.map(b => prHTML(b)).join('')}`;
};
const newExam = () => {
  const one = ids => ids[Math.floor(Math.random() * ids.length)], from = (...ls) => ls.flatMap(l => LES[l].body.filter(b => b.k && b.c && !/^(no-t|k-\d)$/.test(b.id) && !/^s34-(3|8)/.test(b.id)).map(b => b.id));
  return { wr: [one([...from('kirchhoff', 'resistors', 'star')]), one(from('nodal', 'supernode')), one(from('mesh', 'supermesh')), one(from('superposition', 'source')), one(from('thevenin', 'norton', 'maxpower')), one(from('opamp', 'opamp2'))], m: {}, done: false };
};
const mock = () => {
  if (!exam) return `<h1>Practice quiz</h1><p>Six circuits from your lectures and sheets: basics, nodal, mesh, superposition or source transformation, Thevenin or Norton, and an op-amp. Solve on paper, then compare with the solution and give yourself marks out of 5.</p><p class="src">I do not know the real quiz’s number of questions or marks, this split is mine.</p><button type="button" data-x="start">Start the quiz</button>`;
  const got = Object.values(exam.m), left = exam.wr.length - got.length;
  return `<h1>Practice quiz</h1>${exam.done ? `<p class="score" role="status"><b>${got.reduce((a, b) => a + b, 0)}</b> of ${5 * exam.wr.length}${left ? ` so far. ${left} still to mark` : ''}</p>` : ''}${exam.wr.map((id, i) => { const b = ITEMS[id]; return `<article class="item"><div class="t"><h3>Question ${i + 1}</h3><p class="src">${exam.done ? `${b.src}. <a href="#${b.les}">Open the lesson</a>` : ''}</p></div><div class="b"><p class="q">${M(b.q)}</p>${fig(b)}${exam.done ? `${paper(b.sol)}<fieldset class="mk"><legend>Marks out of 5</legend>${[0, 1, 2, 3, 4, 5].map(n => `<button type="button" class="alt" data-mk="${i}:${n}" aria-pressed="${exam.m[i] === n}">${n}</button>`).join('')}</fieldset>` : ''}</div></article>`; }).join('')}
  <div class="btns">${exam.done ? '<button type="button" data-x="start">New quiz</button>' : '<button type="button" data-x="done">Finish and show the solutions</button>'}</div>`;
};
const revision = () => `<h1>Revision sheet</h1><p>The formulas you need, in the order of the lessons.</p>` + FORMULAS.map(f => `<section class="rv"><h2><a href="#${f[0]}">${f[1]}</a></h2>${M(f[2])}</section>`).join('');

/* ---------- which method ---------- */
const METH = ['Series and parallel', 'Star-delta', 'Nodal analysis', 'Supernode', 'Mesh analysis', 'Supermesh', 'Source transformation', 'Thevenin'];
const opts = i => { const a = METHODS[i][2], k = METH.indexOf(a), near = { Supernode: 'Nodal analysis', Supermesh: 'Mesh analysis', 'Nodal analysis': 'Supernode', 'Mesh analysis': 'Supermesh', 'Star-delta': 'Series and parallel', 'Series and parallel': 'Star-delta', Thevenin: 'Superposition', 'Source transformation': 'Star-delta' }[a]; const o = [a, near, METH[(k + 3) % 8] === near ? METH[(k + 4) % 8] : METH[(k + 3) % 8]]; return o.map((x, n) => o[(n + i) % 3]); };
const which = () => `<h1>Which method?</h1><p>Look at the sources first. They decide the method.</p>
<table class="tb"><thead><tr><th>You see</th><th>Use</th></tr></thead><tbody>${[['One source, resistors only', 'Series and parallel, then dividers', 'resistors'], ['A bridge, nothing in series or parallel', 'Star-delta', 'star'], ['Current sources, or “find the node voltages”', 'Nodal', 'nodal'], ['Voltage source between two nodes, not the ground', 'Supernode', 'supernode'], ['Voltage sources, or “find the mesh currents”', 'Mesh', 'mesh'], ['Current source shared by two meshes', 'Supermesh', 'supermesh'], ['“Use superposition”', 'One source at a time', 'superposition'], ['Sources with their own series or parallel resistor', 'Source transformation', 'source'], ['Load that changes, terminals a-b, “maximum power”', 'Thevenin or Norton', 'thevenin']].map(x => `<tr><td>${x[0]}</td><td><a href="#${x[2]}">${x[1]}</a></td></tr>`).join('')}</tbody></table>
<h2 style="margin-top:34px">Try it</h2>${METHODS.map((m, i) => `<section class="item qz" data-me="${i}"><p class="q">${M(m[1])}</p><figure>${cir(m[0], '', 'Circuit')}</figure><div class="op4">${opts(i).map(o => `<button type="button" data-m="${o}">${o}</button>`).join('')}</div><p class="ans" role="status" hidden></p></section>`).join('')}`;

/* ---------- circuit lab ---------- */
const keysOf = id => /\?rl/.test(CK[id]) ? ['rl'] : [];
const LAB = (() => { const o = {}; Object.values(ITEMS).forEach(b => { if (!b.c) return; const id = b.c.split(':')[0]; if (o[id]) return; const C = ck(id, keysOf(id)); if (!C.el.some(e => e.k === 'V' || e.k === 'I') || C.el.some(e => e.k === 'B') || !solve(C)) return; o[id] = `${b.src.split(/, (?=Sheet)/).pop()}: ${b.t}`; }); return o; })();
const unit = e => String(e.v).match(/([kMmµ]?)(Ω|V|A)$/)?.[0] || '';
const NAME = { R: 'resistor', V: 'voltage source', I: 'current source', E: 'dependent voltage source', G: 'dependent current source', O: 'op-amp' };
const eng = (x, u) => { const a = Math.abs(x); if (a < 1e-12) return `0 ${u}`; const [m, p] = a < 1e-4 ? [1e6, 'µ'] : a < .1 ? [1e3, 'm'] : a >= 1e4 ? [1e-3, 'k'] : [1, '']; return `${nf(x * m).replace('-', '−')} ${p}${u}`; };
const labC = () => ck(lab.c + (Object.keys(lab.ov).length ? ':' + Object.entries(lab.ov).map(([k, v]) => `${k}=${v}`).join(',') : ''), keysOf(lab.c));
const elName = (C, e) => e.k === 'O' ? 'op-amp' + (C.el.filter(x => x.k === 'O').length > 1 ? ' ' + e.n.slice(1) : '') : `${(e.lab && isNaN(val(e.v)) ? e.lab : shv(e.v)).replace(/_/g, '')} ${NAME[e.k]}`;
const labPage = () => `<h1>Circuit lab</h1><p>Any circuit of the course, solved for you. Change the numbers, turn sources off and check your own work.</p>
<div class="fld"><label for="lc">Circuit</label><select id="lc">${Object.entries(LAB).map(([k, t]) => `<option value="${k}"${k === lab.c ? ' selected' : ''}>${t}</option>`).join('')}</select></div><div id="lb"></div>
<section class="part"><h2>Solve two or three equations</h2><p>Write one equation on each line. You get the determinants, the way the lecture solves them.</p><div class="fld"><label for="eqs">Equations</label><textarea id="eqs" rows="3" spellcheck="false" autocapitalize="off">${esc(lab.eq || '11i1 - 5i2 - 6i3 = 12\n-5i1 + 19i2 - 2i3 = 0\n-i1 - i2 + 2i3 = 0')}</textarea></div><button type="button" data-l="eq">Solve</button><p class="msg" role="status"></p><div class="sol"></div></section>`;
function labDraw() {
  const C = labC(), keys = keysOf(lab.c), R = solve(C, { off: lab.off, keys }), box = $('#lb'); lab.el = C.el.some(e => e.n === lab.el) ? lab.el : C.el[0].n;
  const e = C.el.find(x => x.n === lab.el), on = !lab.off.includes(e.n), src = e.k === 'V' || e.k === 'I', num = !isNaN(val(e.v));
  let h = `<figure><div class="cw">${draw(C, { e: [e.n], bright: 1, off: lab.off, x: [...keys, 'n0'] }, { tap: 1, flow: R || undefined, alt: 'The circuit. Choose an element below or tap it.' })}</div><figcaption>Tap an element. Green arrows show the real direction of the current.</figcaption></figure>
  <div class="fld"><label for="le">Element</label><select id="le">${C.el.map(x => `<option value="${x.n}"${x.n === e.n ? ' selected' : ''}>${elName(C, x)}</option>`).join('')}</select></div>`;
  if (num) h += `<div class="fld"><label for="lv">Value, in ${unit(e)}</label><input type="text" id="lv" inputmode="decimal" autocomplete="off" value="${esc(String(e.v).replace(unit(e), ''))}"></div>`;
  if (src) h += `<button type="button" class="alt" data-l="off">${on ? 'Turn this source off' : 'Turn this source on'}</button>`;
  if (!R) h += `<div class="warn"><b>No answer.</b> With these sources off, a part of the circuit has no closed path.</div>`;
  else {
    const v = R.V[e.n], i = R.I[e.n], p = R.P[e.n], row = (a, b) => `<tr><th>${a}</th><td class="val">${b}</td></tr>`;
    h += `<table class="tb" style="margin-top:16px"><tbody>${e.k === 'O' ? row('Output voltage', eng(v, 'V')) + row('Output current', eng(i, 'A')) : row('Voltage', eng(Math.abs(v), 'V')) + row('Current', eng(Math.abs(i), 'A')) + row('Power', `${eng(Math.abs(p), 'W')}${Math.abs(p) > 1e-12 ? p > 0 ? ', absorbs' : ', supplies' : ''}`)}</tbody></table>`;
    const N = C.g.length ? [...C.n, ...C.t].filter(n => n.lab !== '' || C.t.includes(n)).map(n => [n.n, R.node(C.node(n.p))]).filter(x => !isNaN(x[1])) : [], T = C.at('a') && C.t.length > 1 ? (() => { const C0 = ck((lab.c + ':' + Object.entries(lab.ov).map(([k, v]) => `${k}=${v}`).join(','))); return lab.off.length ? null : thev(C0); })() : null;
    if (N.length || T) h += `<table class="tb" style="margin-top:12px"><tbody>${N.map(([n, x]) => row(M(`$${n}$`), eng(x, 'V'))).join('')}${T ? row(M('$V_{Th}$'), eng(T.v, 'V')) + row(M('$R_{Th}$'), eng(T.r, 'Ω')) + row(M('$I_N$'), eng(T.v / T.r, 'A')) : ''}</tbody></table>`;
  }
  if (Object.keys(lab.ov).length || lab.off.length) h += `<p><button type="button" class="alt" data-l="reset">Back to the sheet’s numbers</button></p>`;
  box.innerHTML = h; fit(box);
}
function eqSolve() {
  const sec = $('#eqs').closest('section'), msg = $('.msg', sec), out = $('.sol', sec), L = $('#eqs').value.split('\n').map(x => x.trim()).filter(Boolean); lab.eq = $('#eqs').value; msg.textContent = ''; out.innerHTML = '';
  const V = [...new Set(L.join(' ').match(/[A-Za-z][A-Za-z0-9_]*/g) || [])].filter((x, i, a) => a.findIndex(y => keyOf(y) === keyOf(x)) === i).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  try {
    if (L.length < 2 || L.length > 4) throw Error('Write two, three or four equations.');
    if (V.length !== L.length) throw Error(`There are ${V.length} unknowns (${V.join(', ')}) and ${L.length} equations. The two numbers must be equal.`);
    const rows = L.map((l, i) => collect(linear(l, V), i)), r = cramer(rows, V, ''); if (!r) throw Error('These equations have no single answer. Δ = 0.');
    out.innerHTML = paper([...rows.map((w, i) => lin(w, V) + `\\qquad(${i + 1})`), ...r.s, `! ${V.map((n, i) => `${nameTex(n)}=${nf(r.x[i])}`).join(',\\quad ')}`]); fit(out);
  } catch (e) { msg.className = 'msg no'; msg.textContent = e.message; }
}

/* ---------- maximum power curve ---------- */
function curve(box) {
  const V = 22, R = 9, W = 600, H = 260, l = 46, b = 40, X = r => l + r / 40 * (W - l - 14), Y = p => H - b - p / 15 * (H - b - 14), P = r => V * V * r / (R + r) ** 2;
  const w = document.createElement('div'); w.innerHTML = `<p>${M('$V_{Th}=22$ V and $R_{Th}=9$ Ω. The power rises until $R_L=9$ Ω, then falls.')}</p><svg class="curve" viewBox="0 0 ${W} ${H}" role="img" aria-label="Load power against load resistance, highest at 9 ohms"><path class="gd" d="M${X(9)},${Y(0)}V${Y(P(9))}H${l}"/><path class="ax" d="M${l},14V${H - b}H${W - 14}"/><path d="M${Array.from({ length: 161 }, (_, i) => `${X(i / 4).toFixed(1)},${Y(P(i / 4)).toFixed(1)}`).join('L')}"/><text x="${X(9)}" y="${H - b + 20}" text-anchor="middle">9 Ω</text><text x="${X(40)}" y="${H - b + 20}" text-anchor="end">40 Ω</text><text x="${l}" y="${H - b + 20}" text-anchor="middle">0</text><text x="${l - 6}" y="${Y(P(9)) + 5}" text-anchor="end">13.44</text><circle r="8"/></svg><label class="sl">Load <input type="range" min="0.5" max="40" step="0.5" value="4"><output></output></label>`;
  box.append(w); const f = () => { const r = +$('input', w).value; $('circle', w).setAttribute('cx', X(r)); $('circle', w).setAttribute('cy', Y(P(r))); $('output', w).innerHTML = tex(`R_L=${r}\\Om,\\;P_L=${P(r).toFixed(2)}\\Wa`); }; $('input', w).oninput = f; f();
}

/* ---------- show a page ---------- */
/* Long formulas: first make them a little smaller, then let that line scroll by itself. */
function fit(root = document) {
  $$('.eq', root).forEach(e => { const k = e.firstElementChild; if (!k || !e.clientWidth) return; k.style.fontSize = ''; const c = getComputedStyle(e), W = e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), r = W / k.scrollWidth; if (r < 1) k.style.fontSize = Math.max(.68, r * .985) + 'em'; e.classList.toggle('long', k.scrollWidth > W + 1); });
  $$('.im', root).forEach(e => { e.style.fontSize = ''; e.classList.remove('long'); const w = e.parentElement.closest('p,li,td,h2,h3,button,label,legend,summary,span:not(.im),div')?.clientWidth || 0; const n = e.firstElementChild?.getBoundingClientRect().width || 0; if (w && n > w) { e.style.fontSize = Math.max(.68, w / n * .97) + 'em'; if (e.firstElementChild.getBoundingClientRect().width > w + 1) e.classList.add('long'); } });
}
const PAGES = { home, revision, sheets, which, lab: labPage, 'slide-mistakes': slide, 'my-mistakes': mine, 'mock-exam': mock };
function show(keep) {
  let id = location.hash.slice(1) || 'home', jump = null;
  if (id.startsWith('go-') && ITEMS[id.slice(3)]) { jump = id.slice(3); id = ITEMS[jump].les; }
  if (!PAGES[id] && !LES[id]) id = 'home';
  if (LES[id]) { S.last = id; save(); }
  const m = $('#main'); m.innerHTML = id === 'home' ? home() : `<div class="in">${PAGES[id] ? PAGES[id]() : lesson(LES[id])}</div>`;
  $$('.cf[data-c]', m).forEach(e => e.insertAdjacentHTML('afterbegin', cir(e.dataset.c, '', 'Circuit')));
  $$('[data-curve]', m).forEach(curve);
  if (id === 'home') hero(0);
  if (id === 'lab') { if (!LAB[lab.c]) lab = { ...lab, c: 'l78ex1', ov: {}, off: [], el: 'R1' }; $('#lc').value = lab.c; labDraw(); }
  $$('[data-gen]', m).forEach(b => fillGen(b, b.dataset.gen));
  const P = $('.pills', m);                                        // jump buttons to the parts of this lesson
  if (P) { const T = [['.rule', 'Rules'], ['.how', 'How to solve'], ['.item[id]:not([data-pr])', 'Solved examples'], ['[data-pr]', 'Questions'], ['.gen[data-gen]', 'Your turn'], ['.qz', 'Quick questions']].filter(([q]) => $(q, m)); P.innerHTML = T.map(([q, t], i) => `<button type="button" data-to="${i}">${t}</button>`).join(''); P._t = T.map(([q]) => $(q, m)); }
  side(id); closeMenu(); fit(m);
  if (jump) { const e = $('#i-' + jump); e.classList.add('hit'); e.scrollIntoView(); if (ITEMS[jump].k === 'pr') reveal(e, true); }
  else if (!keep) { scrollTo(0, 0); }
}
const closeMenu = () => { document.body.classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
function reveal(card, all) {
  const b = ITEMS[card.dataset.pr], sol = $('.sol', card);
  if (!sol.firstChild) { sol.innerHTML = paper(b.sol); $$('li', sol).forEach(l => { l.hidden = true; }); }
  for (const l of $$('li[hidden]', sol)) { l.hidden = false; if (!all && !l.matches('.say,.cir')) break; }
  const L = $$('li', sol), N = L.filter(l => !l.hidden).length; $('.st span', sol).textContent = N < L.length ? `line ${N} of ${L.length}` : '';
  const end = !$('li[hidden]', sol);
  if (end) $('.btns', card).innerHTML = `<button type="button" data-a="got">I got it</button><button type="button" data-a="not" class="alt">Not yet</button><button type="button" data-a="hide" class="alt">Hide</button>`;
  fit(card);
}

/* ---------- buttons ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'menu') { const o = document.body.classList.toggle('open'); b.setAttribute('aria-expanded', o); return; }
  if (b.id === 'look') { STUDY.mode = S.mode = S.mode === 'dark' ? '' : 'dark'; save(); look(); return; }
  const card = b.closest('[data-pr]'), box = b.closest('[data-gen]'), D = b.dataset;
  if (D.a && card) {
    if (D.a === 'next') reveal(card); else if (D.a === 'all') reveal(card, true);
    else { if (D.a !== 'hide') { S.pr[card.dataset.pr] = D.a === 'got' ? 1 : 0; save(); side(location.hash.slice(1).replace(/^go-.*/, m => ITEMS[m.slice(3)]?.les) || 'home'); }
      const t = document.createElement('div'); t.innerHTML = prHTML(ITEMS[card.dataset.pr]); const n = t.firstElementChild, y = card.getBoundingClientRect().top; card.replaceWith(n); fit(n); if (y < 60) n.scrollIntoView(); }
  } else if (D.g && box) {
    const p = box._p, id = box.dataset.gen, msg = $('.msg', box);
    if (D.g === 'new') { fillGen(box, id); return; }
    if (D.g === 'sol') { $('.sol', box).innerHTML = paper(p.s); box._done = true; b.hidden = true; fit(box); return; }
    const r = answers(box); r.forEach(x => { x.el.classList.toggle('right', x.v === true); x.el.classList.toggle('wrong', x.v === false); if (x.el.dataset.e) { let t = $('.msg', x.el); if (!t) { t = document.createElement('p'); x.el.append(t); } t.className = 'msg ' + (x.v ? 'ok' : 'no'); t.textContent = x.v === null && !$('input', x.el).value.trim() ? '' : x.m; } });
    const bad = r.filter(x => x.v === false).length, none = r.filter(x => x.v === null), good = !bad && !none.length;
    msg.className = 'msg ' + (good ? 'ok' : bad ? 'no' : ''); msg.textContent = good ? 'Right.' : bad ? 'Not right yet. Look at the red ones.' : none.some(x => x.raw?.trim()) ? 'I cannot read one of the numbers.' : r.some(x => x.v) ? 'Good so far. Fill in the rest.' : 'Fill in your answer first.';
    if (!box._done && (good || bad)) { const g = S.gen[id] || [0, 0]; S.gen[id] = [g[0] + (good ? 1 : 0), g[1] + 1]; save(); if (good) { box._done = true; side(location.hash.slice(1)); } }
  }
  else if (D.pick) { $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); b.closest('.fld').classList.remove('right', 'wrong'); }
  else if (D.hero) hero(+D.hero);
  else if (D.o || 'sh' in D) {
    const li = b.closest('li'), Q = QZ[b.closest('[data-qz]').dataset.qz], x = Q.list[li.dataset.i];
    if ('sh' in D) { const t = document.createElement('p'); t.className = 'ans ok'; t.innerHTML = `<b>${M(x[1])}</b>`; b.replaceWith(t); fit(li); return; }
    const a = Q.qz === 'tf' ? 1 - x[1] : x[2], ok = +D.o === a; $$('button', li).forEach((y, n) => { y.classList.toggle('right', n === a); y.classList.toggle('wrong', n === +D.o && !ok); });
    const t = $('.ans', li); t.hidden = false; t.className = 'ans ' + (ok ? 'ok' : 'no'); t.textContent = (ok ? 'Right. ' : 'Wrong. ') + (x[2] && Q.qz === 'tf' ? x[2] : '');
  }
  else if (D.m) { const s = b.closest('[data-me]'), m = METHODS[s.dataset.me], ok = D.m === m[2]; $$('button', s).forEach(y => { y.classList.toggle('right', y.dataset.m === m[2]); y.classList.toggle('wrong', y === b && !ok); }); const t = $('.ans', s); t.hidden = false; t.innerHTML = `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Right.' : m[2] + '.'}</b> ${M(m[3])}`; fit(s); }
  else if (D.l === 'eq') eqSolve();
  else if (D.l === 'off') { lab.off = lab.off.includes(lab.el) ? lab.off.filter(x => x !== lab.el) : [...lab.off, lab.el]; labDraw(); }
  else if (D.l === 'reset') { lab.ov = {}; lab.off = []; labDraw(); }
  else if (D.to) b.parentElement._t[D.to].scrollIntoView();
  else if (D.reset) { const l = LES[D.reset]; prs(l).forEach(p => delete S.pr[p.id]); l.body.forEach(g => delete S.gen[g.gen]); save(); show(); }
  else if (D.x === 'start') { exam = newExam(); show(); } else if (D.x === 'done') { exam.done = true; show(); }
  else if (D.mk) { const [i, n] = D.mk.split(':'); exam.m[i] = +n; const y = scrollY; show(true); scrollTo(0, y); }
});
document.addEventListener('input', e => {                        // show how a typed equation is read
  const f = e.target.closest('[data-gen] .fld'); if (!f) return;
  const o = $('.read', f); f.classList.remove('right', 'wrong'); if (f.dataset.e) { const t = $('.msg', f); if (t) t.textContent = ''; }
  try { o.innerHTML = f.dataset.e && e.target.value.trim() ? tex(parseX(e.target.value).t) : ''; } catch { o.textContent = ''; }
});
document.addEventListener('focusin', e => {                      // light up the node or mesh you are writing
  const f = e.target.closest('[data-e]'), box = f?.closest('[data-gen]'); if (!box) return;
  const p = box._p, q = p.e[f.dataset.e]; if (q.st) $('figure', box).innerHTML = cir(p.c, q.st, q.l);
});
document.addEventListener('focusout', e => { const f = e.target.closest('[data-e]'), box = f?.closest('[data-gen]'); if (box && !e.relatedTarget?.closest?.('[data-e]')) $('figure', box).innerHTML = cir(box._p.c); });
document.addEventListener('change', e => {
  const t = e.target; if (t.id === 'lc') { lab = { ...lab, c: t.value, ov: {}, off: [], el: '' }; labDraw(); }
  if (t.id === 'le') { lab.el = t.value; labDraw(); $('#le').focus(); }
  if (t.id === 'lv') { const C = labC(), x = C.el.find(q => q.n === lab.el), v = parseFloat(t.value.replace('−', '-')); if (isFinite(v) && (x.k !== 'R' || v > 0)) lab.ov[lab.el] = v + unit(x); labDraw(); }
});
$('#main').addEventListener('click', e => { const t = e.target.closest?.('[data-el]'); if (t && t.closest('#lb')) { lab.el = t.dataset.el; labDraw(); } });
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('.fld input')) { e.preventDefault(); if (e.target.id === 'lv') e.target.blur(); else $('[data-g="check"]', e.target.closest('[data-gen]')).click(); }
  if (e.key === 'Escape') closeMenu();
});
$('#main').addEventListener('click', () => { if (document.body.classList.contains('open')) closeMenu(); });
let w0 = innerWidth, timer;
addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => { if (innerWidth !== w0) { w0 = innerWidth; fit(); } }, 120); });
function look() { document.documentElement.toggleAttribute('data-dark', S.mode === 'dark'); $('#look').textContent = S.mode === 'dark' ? 'Light' : 'Dark'; }
document.fonts?.ready.then(() => { fit(); });
addEventListener('hashchange', () => show());

S.mode = STUDY.mode;
look(); show(); if (S.last) tell();
}
