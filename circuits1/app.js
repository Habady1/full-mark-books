/* Pages, saved progress and buttons. */
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const KEY = 'circuits1book';
let S = { pr: {}, gen: {}, last: '', best: {}, exam: null };   // pr[id]=1 got it / 0 not yet, gen[lesson]=[right, tried], best[quiz]=[marks, of]
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage may be off */ }
const save = () => { S.exam = exam; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage may be off */ } tell(); };
let exam = null, lab = { c: '', ov: {}, off: [], el: '', eq: '' };
const MACROS = { '\\pl': '\\mathbin{\\|}', '\\Am': '\\,\\text{A}', '\\Vo': '\\,\\text{V}', '\\Wa': '\\,\\text{W}', '\\Om': '\\,\\Omega', '\\kOm': '\\,\\text{k}\\Omega', '\\mAm': '\\,\\text{mA}', '\\mVo': '\\,\\text{mV}', '\\arraystretch': '1.2' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tex = (t, block) => { try { return katex.renderToString((block ? '' : '\\displaystyle ') + t, { displayMode: !!block, macros: { ...MACROS }, throwOnError: false, strict: 'ignore' }); } catch { return `<code>${esc(t)}</code>`; } };
/* the steps of a determinant: which numbers are multiplied, with a small picture of the covered row and column */
const DT = (m, open = 1, name = '\\Delta') => {
  const p = v => v < 0 ? `(${nf(v, 6)})` : nf(v, 6), X = (a, b, c, d) => `${p(a)}\\times${p(d)}-${p(b)}\\times${p(c)}`, mini = (n, f) => `<span class="mx" style="--n:${n}" aria-hidden="true">${m.map((q, i) => q.map((v, j) => `<i class="${f(i, j)}">${nf(v, 6)}</i>`).join('')).join('')}</span>`, line = t => `<div class="eq"><div>${tex(t, 1)}</div></div>`;
  let h;
  if (m.length === 2) { const [[a, b], [c, d]] = m; h = `<div class="dt">${mini(2, (i, j) => i === j ? 'a' : 'b')}<div>${line(`${X(a, b, c, d)}`)}${line(`=${nf(a * d, 7)}${b * c < 0 ? '+' : '-'}${nf(Math.abs(b * c), 7)}=${nf(a * d - b * c, 7)}`)}</div></div>`; }
  else {
    const T = m[0].map((v, k) => { const [a, b] = [0, 1, 2].filter(j => j !== k), q = [m[1][a], m[1][b], m[2][a], m[2][b]], D = q[0] * q[3] - q[1] * q[2]; return { v, k, q, D, t: (k === 1 ? -1 : 1) * v * D }; });
    h = T.map(({ v, k, q, D, t }) => `<div class="dt"><b>${'+−+'[k]}</b>${mini(3, (i, j) => i === 0 && j === k ? 'pk' : i === 0 || j === k ? 'x' : (i === 1) === (j === (k ? 0 : 1)) ? 'a' : 'b')}<div>${v === 0 ? line(`${'+-+'[k]}0\\times(\\dots)=0`) : line(`${'+-+'[k]}${p(v)}\\,[\\,${X(...q)}\\,]`) + line(`=${'+-+'[k]}${p(v)}\\,[${nf(D, 7)}]=${nf(t, 7)}`)}</div></div>`).join('')
      + line(`${name}=${T.map(({ t }, k) => (k ? t < 0 ? '-' : '+' : t < 0 ? '-' : '') + nf(Math.abs(t), 7)).join('')}=${nf(T.reduce((s, x) => s + x.t, 0), 7)}`);
  }
  return open ? `<div class="det">${h}</div>` : `<details class="det"><summary>Show the steps</summary>${h}</details>`;
};
const VM = t => { const m = t.match(/^(\\Delta(?:_\d)?)=\\begin\{vmatrix\}([-\d.&\\]+)\\end\{vmatrix\}/); return m ? DT(m[2].split('\\\\').map(q => q.split('&').map(Number)), m[1] === '\\Delta', m[1]) : ''; };
const M = s => String(s).replace(/\[\[det ([^\]]+)\]\]/g, (m, a) => DT(a.split(';').map(q => q.split(',').map(Number)))).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (m, a, b) => a ? `<div class="eq"><div>${tex(a, 1)}</div></div>` : `<span class="im">${tex(b)}</span>`);
/* a circuit of the lesson as loose parts for the note pad: every part can be moved, changed or deleted there */
const NOTE = [], toNote = (C, S) => typeof PAD === 'undefined' || !PAD ? '' : `<button type="button" class="tonote" data-note="${NOTE.push([C, S]) - 1}">Copy to notes</button>`;
const loose = (C, S) => {
  const u = 48, p = (x, y) => [x * u, y * u], keys = S.x || [], vis = e => (!e.key || keys.includes(e.key)) && !(S.hide || []).includes(e.n), out = [], add = (k, a, b, o) => out.push({ k, a: p(...a), ...(b ? { b: p(...b) } : {}), ...o });
  C.w.filter(vis).forEach(w => w.p.slice(1).forEach((b, i) => add('W', w.p[i], b)));
  for (const e of C.el.filter(vis)) {
    if (e.k === 'O') { add('O', e.p, null, { u: +(e.up > 0) }); continue; } if (e.s) { add('D', e.a, null, { o: 1, s: 'l', v: `${e.lab ? e.lab + ' = ' : ''}${shv(e.v)}` }); continue; }
    const [ax, ay] = e.a, [bx, by] = e.b, len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len, vert = Math.abs(uy) > Math.abs(ux), c = +(e.at || .5) * len, h = e.k === 'R' ? .62 : .46, at = d => [ax + ux * d, ay + uy * d], [mx, my] = at(c), side = e.side || (vert ? 'r' : 't'), opp = { r: 'l', l: 'r', t: 'b', b: 't' };
    if ((S.off || []).includes(e.n)) { if (e.k === 'V') add('W', e.a, e.b); else { add('W', e.a, at(c - h)); add('W', at(c + h), e.b); add('D', at(c - h), null, { o: 1 }); add('D', at(c + h), null, { o: 1 }); } continue; }
    add(e.k, e.a, e.b, { v: e.lab ?? (e.k === 'B' ? '' : shv(e.v)), s: side, ...(c === len / 2 ? {} : { f: c / len }) });
    if (e.pm) { const s = e.k === 'B' ? side : e.ps || opp[side], q = s === 'r' ? .55 : s === 'l' ? -.55 : 0, z = s === 't' ? -.5 : s === 'b' ? .5 : 0; add('P', [mx + q - ux * .75, my + z - uy * .75], [mx + q + ux * .75, my + z + uy * .75], { v: e.pm, c: 'blue' }); }
    if (e.i) { const r = e.ir ? -.2 : .2, B = e.k === 'B', [x, y] = B ? [mx, my] : at(Math.max(.32, (c - h) * .55)), q = B ? side === 'r' ? .42 : side === 'l' ? -.42 : 0 : 0, z = B ? side === 't' ? -.42 : side === 'b' ? .42 : 0 : 0; add('A', [x + q - ux * r, y + z - uy * r], [x + q + ux * r, y + z + uy * r], { v: e.i, s: vert ? e.is || side : B ? side : 't', c: 'blue' }); }
  }
  C.n.filter(vis).forEach(n => { if (n.lab !== '') add('D', n.p, null, { v: n.lab ?? n.n, s: n.d, c: 'blue' }); }); C.t.filter(vis).forEach(n => add('D', n.p, null, { o: 1, v: n.lab ?? n.n, s: n.d, c: 'blue' }));
  C.g.forEach(g => add('GND', g.p)); C.m.filter(vis).forEach(m => add('M', m.p, null, { v: m.n, c: 'blue' })); C.l.filter(vis).forEach(l => add('L', [l.p[0], l.p[1] - .12], null, { v: String(l.s) }));
  C.a.filter(vis).forEach(a => { const [x, y] = { r: [1, 0], l: [-1, 0], d: [0, 1], u: [0, -1] }[a.d], [q, z] = a.p; add('A', [q - x * .25, z - y * .25], [q + x * .25, z + y * .25], { v: a.l, s: x ? 't' : 'r', c: 'blue' }); }); return out;
};
document.addEventListener('click', e => { const b = e.target.closest?.('.tonote'); if (b) PAD.put(loose(...NOTE[b.dataset.note])); });
const cir = (c, st = '', alt) => { const go = / flow$/.test(st); if (go) st = st.slice(0, -5); const S = typeof st === 'string' ? state(st) : st, C = ck(c, S.x); return `<div class="cw">${toNote(C, S)}${draw(C, S, { alt: go ? alt + ', with green arrows for the current' : alt, flow: go && solve(C, { off: S.off || [], keys: S.x || [] }) || undefined })}</div>`; };   // flow = green arrows show where the current really goes
const lines = s => (Array.isArray(s) ? s : s.trim().split('\n')).map(l => l.trim()).filter(Boolean).map(l => {
  if (l.startsWith('? ')) return STUDY.why(M(l.slice(2)));
  if (l.startsWith('# ')) return `<li class="say">${M(l.slice(2))}</li>`;
  if (l.startsWith('@ ')) { const [c, ...q] = l.slice(2).split(' '); return `<li class="cir">${cir(c, q.join(' '), 'The circuit at this step')}</li>`; }
  const f = l.startsWith('! '); const t = f ? l.slice(2) : l, p = /\\begin/.test(t) ? [t] : t.split(/(?<=,)\\q?quad/), h = p.map(x => `<div class="eq"><div>${tex(x, 1)}</div></div>`).join('');
  return `<li${f ? ' class="fin"' : ''}>${p.length > 1 ? `<div class="eqs">${h}</div>` : h}${VM(t)}</li>`;
}).join('');

const LES = Object.fromEntries(LESSONS.map(l => [l.id, l])), ITEMS = {};
LESSONS.forEach(l => l.body.forEach(b => { if (b.k) ITEMS[b.id] = { ...b, les: l.id }; }));
const GRP = id => MAIN.find(g => id in g.in);
const prs = l => l.body.filter(b => (b.k === 'pr' || b.k === 'ex') && !b.own);                // every example and question of your files
const gitems = g => Object.keys(g.in).flatMap(id => prs(LES[id]));
const count = p => ({ done: p.filter(b => S.pr[b.id] === 1).length, total: p.length });
const score = g => STUDY.pct(count(gitems(g)));
function tell() {                                                                // what the home page shows for this subject
  STUDY.report('circuits1', { ...count(LESSONS.flatMap(prs)), last: LES[S.last] ? S.last : '', lastT: LES[S.last] ? GRP(S.last).t : '' });
}
function mark(id, v) {                                                           // 1 got it, 0 not yet, null no mark
  const g = GRP(ITEMS[id].les), was = S.pr[id], b4 = score(g);
  if (v === null) delete S.pr[id]; else S.pr[id] = v; save();
  if (v !== 1 || was === 1) return;
  band.wave(0, 0, 1.3); if (b4 < 100 && score(g) === 100) STUDY.toast(`${g.t}: 100%`);
}
const TOP = [['quiz', 'Quizzes'], ['revision', 'Revision sheet'], ['lab', 'Circuit lab'], ['symbols', 'Symbols'], ['calculator', 'Calculator']];
const MORE = [['which', 'Which method?'], ['slide-mistakes', 'Mistakes in the slides'], ['sheets', 'Find by sheet or lecture'], ['my-mistakes', 'My mistakes']];
const plain = s => s.replace(/\$[^$]*\$/g, '').trim();

/* ---------- side list ---------- */
const at = (id, cur) => cur === id ? ' aria-current="page"' : '';
function side(cur) {
  const G = LES[cur] && GRP(cur), more = TOP.map(([id, t]) => `<a href="#${id}"${at(id, cur)}>${t}</a>`).join('');
  $('#side').innerHTML = MAIN.map(g => `<a href="#${Object.keys(g.in)[0]}"${G === g ? ' aria-current="page"' : ''}><span>${g.t}</span><b>${score(g)}%</b></a>`).join('') + `<div class="more">${more}</div>`;
  $('.links').innerHTML = more;
}

/* ---------- pieces ---------- */
const fig = b => b.c ? `<figure>${cir(b.c.split(' ')[0], b.c.split(' ')[1] || '', 'Circuit of this question')}</figure>` : '';
const paper = s => `<div class="sbox"><div class="st">Solution<span></span></div><ol class="paper">${lines(s)}</ol></div>`;
const card = (b, attr, right, body) => `<article class="item" ${attr}><div class="t"><h3>${M(b.t)}</h3><p class="src">${right}</p></div><div class="b"><p class="q">${M(b.q)}</p>${fig(b)}${body}</div></article>`;
const got1 = b => S.pr[b.id] === 1;
const exHTML = b => card(b, `id="i-${b.id}"`, b.src, paper(b.sol) + `<div class="btns"><button type="button" class="${got1(b) ? '' : 'alt'}" data-ok="${b.id}" aria-pressed="${got1(b)}">${got1(b) ? 'Got it' : 'I got it'}</button></div>`);
const prHTML = b => card(b, `id="i-${b.id}" data-pr="${b.id}"`, `${b.src}${S.pr[b.id] === 1 ? ' <b class="ok">Got it</b>' : S.pr[b.id] === 0 ? ' <b class="no">Not yet</b>' : ''}`,
  `<div class="sol"></div><div class="btns"><button type="button" data-a="next">Show next line</button><button type="button" data-a="all" class="alt">Show the solution</button></div>`);
function genHTML(id, t) {
  return `<section class="gen" data-gen="${id}"><div class="t"><h2>${t}</h2><p class="src">A different circuit and new numbers every time</p></div><div class="b gb"></div></section>`;
}
const inp = (id, l, k, i, hint) => `<div class="fld${k === 'e' ? ' eqf' : ''}" data-${k}="${i}"><label for="${id}">${M(l)}</label><input type="text" id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"${hint ? ` placeholder="${hint}"` : ''}><span class="read" aria-live="polite"></span></div>`;
function fillGen(box, id) {
  const p = GENS[id](); box._p = p; box._done = false; p.e ??= [];
  $('.gb', box).innerHTML = `<p class="q">${M(p.q)}</p>${p.c ? `<figure>${cir(p.c, p.st || '')}</figure>` : ''}`
    + (p.e.length ? `<p class="src">Type ${p.V.join(', ')} for the unknowns and / for fractions, like (${p.V[0]}-3)/2 + 4${p.V.at(-1)} = 0. Any correct form of the equation is accepted.</p>` : '') + p.e.map((e, i) => inp(`${id}-e${i}`, `${i + 1}. ${e.l}`, 'e', i)).join('')
    + p.f.map((f, i) => f.t === 'pick' ? `<div class="fld" data-f="${i}"><p style="margin:0 0 6px">${f.l}</p><div class="pick">${f.o.map((o, n) => `<button type="button" data-pick="${n}" aria-pressed="false">${o}</button>`).join('')}</div></div>` : inp(`${id}-${i}`, f.l + (f.u ? `, in ${f.u}` : ''), 'f', i)).join('')
    + `<p class="msg" role="status"></p><div class="btns"><button type="button" data-g="check">Check my answer</button><button type="button" data-g="sol" class="alt">Show the solution</button><button type="button" data-g="new" class="alt">Another question</button></div><div class="sol"></div>`;
  fit(box);
}
const answers = box => $$('[data-e],[data-f]', box).map(el => { const D = el.dataset, p = box._p; if (D.e) { const v = $('input', el).value, r = checkEq(p.e[D.e], p.V, v); return { el, v: r.v, m: r.m }; } const f = p.f[D.f]; if (f.t === 'pick') { const b = $('[aria-pressed=true]', el); return { el, v: b ? +b.dataset.pick === f.a : null }; } return { el, v: checkNum(f, $('input', el).value), raw: $('input', el).value }; });

/* quick questions of Sheet 1 */
const qzHTML = b => `<section class="item qz${b.def ? ' df' : ''}" data-qz="${b.id}"><div class="t"><h2>${b.t}</h2><p class="src">${b.src}</p></div><ol>${b.list.map((x, i) => { const o = b.qz === 'tf' ? ['True', 'False'] : b.qz === 'mc' ? x[1] : null; return `<li data-i="${i}"><b>${i + 1}.</b> ${M(x[0])}${o ? `<div class="op4">${o.map((t, n) => `<button type="button" data-o="${n}">${t}</button>`).join('')}</div><p class="ans" role="status" hidden></p>` : ` <br><button type="button" class="alt sh" data-sh>Show</button>`}</li>`; }).join('')}</ol></section>`;
const QZ = {}; LESSONS.forEach(l => l.body.forEach(b => { if (b.qz) QZ[b.id] = b; }));

/* ---------- pages ---------- */
const home = () => {
  const cur = LES[S.last] && GRP(S.last), g = cur || MAIN.find(x => score(x) < 100) || MAIN[0], to = cur ? S.last : Object.keys(g.in)[0], c = count(LESSONS.flatMap(prs));
  return `<div class="in"><h1>Circuits 1</h1><p class="lead"><b>${STUDY.pct(c)}%</b> ${c.done} of ${c.total} questions</p>
  <div class="btns"><a class="btn" href="#${to}">${cur ? 'Continue' : 'Start'}</a><a class="btn alt" href="#quiz">Quizzes</a><a class="btn alt" href="#random">Random question</a></div>
  <ol class="rows">${MAIN.map(x => `<li><a href="#${Object.keys(x.in)[0]}" data-pin="${x.id}"><span>${x.t}</span><b>${score(x)}%</b></a></li>`).join('')}</ol></div>`;
};
const lesson = l => {
  const g = GRP(l.id), T = Object.entries(g.in), n = T.findIndex(([id]) => id === l.id), next = T[n + 1], after = MAIN[MAIN.indexOf(g) + 1];
  const gens = l.body.filter(x => x.gen), body = l.body.filter(x => !x.gen);
  return `<h1>${g.t}</h1><p class="src">${g.src}</p>`
    + (T.length > 1 ? `<nav class="tabs" aria-label="Parts of this lesson">${T.map(([id, t]) => `<a href="#${id}"${id === l.id ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>` : '') + `<div class="pills"></div>${M(SYM.box(l.id))}`
    + body.map(x => typeof x === 'string' ? M(x) : x.qz ? qzHTML(x) : x.k === 'ex' ? exHTML(x) : prHTML(x)).join('')
    + (gens.length ? `<details class="xtra gens"><summary>Extra practice with different circuits</summary><p class="src">The same kinds of questions, but these circuits are not from your files. It does not count in your percentage.</p>${gens.map(x => genHTML(x.gen, x.t)).join('')}</details>` : '')
    + `<nav class="pn" aria-label="Next">${next ? `<a class="btn" href="#${next[0]}">Next: ${next[1]}</a>` : `<a class="btn" href="#quiz-${g.id}">Quiz on this lesson</a>${after ? `<a class="btn alt" href="#${Object.keys(after.in)[0]}">Next lesson: ${after.t}</a>` : ''}`}</nav>
    <p><button type="button" class="alt" data-reset="${l.id}">Clear my marks here</button></p>`;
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
/* ---------- quizzes: every question is an example or question of the lectures, sections and sheets ---------- */
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const some = (g, n) => {                                                         // n questions, from every part of the lesson in turn
  const T = shuf(Object.keys(g.in)).map(id => shuf(prs(LES[id]).map(b => b.id))), out = [];
  for (let i = 0; out.length < n && T.some(t => t.length); i++) { const t = T[i % T.length]; if (t.length) out.push(t.pop()); } return out;
};
const DEFQ = {}; LESSONS.forEach(l => l.body.forEach(b => { if (b.def) b.list.forEach((x, i) => { DEFQ[`${b.id}:${i}`] = { t: '', q: x[0], sol: '# ' + x[1], src: b.src, les: l.id }; }); }));
const part = (...ls) => rnd(ls.flatMap(l => prs(LES[l])).filter(b => b.c && !/^(no-t|k-\d|s34-[38])/.test(b.id)).map(b => b.id));
const quick = n => shuf(['q-tf', 'q-mc', 'q-match'].flatMap(q => QZ[q].list.map((_, i) => [q, i]))).slice(0, n);
const QUIZ = [
  { id: 'full', t: 'Full quiz', d: 'Six circuits from the whole course', ids: () => ({ wr: [part('kirchhoff', 'resistors', 'star'), part('nodal', 'supernode'), part('mesh', 'supermesh'), part('superposition', 'source'), part('thevenin', 'norton', 'maxpower'), part('opamp', 'opamp2')] }) },
  { id: 'words', t: 'Definitions quiz', d: 'Eight definitions and statements from the lectures', ids: () => ({ wr: shuf(Object.keys(DEFQ)).slice(0, 8) }) },
  ...MAIN.map((g, i) => i ? { id: g.id, t: g.t, d: `${Math.min(5, gitems(g).length)} questions from ${g.src}`, ids: () => ({ wr: some(g, 5) }) }
    : { id: g.id, t: g.t, d: 'Ten quick questions and three problems from Sheet 1 and the lecture', ids: () => ({ qk: quick(10), wr: some(g, 3) }) }),
];
const itemOf = id => ITEMS[id] || DEFQ[id], top = id => DEFQ[id] ? 2 : 5;
const total = x => x.wr.reduce((a, id) => a + top(id), 0) + x.qk.length;
const keyOK = (q, i) => { const Q = QZ[q], x = Q.list[i]; return Q.qz === 'tf' ? 1 - x[1] : x[2]; };
const got = x => Object.values(x.m).reduce((a, b) => a + b, 0) + x.qk.filter(([q, i], n) => x.qa[n] === keyOK(q, i)).length;
const newExam = q => ({ q, qk: [], ...QUIZ.find(x => x.id === q).ids(), qa: {}, m: {}, done: false, vs: null, best: S.best?.[q] || null });
const full = () => exam && exam.done && Object.keys(exam.m).length === exam.wr.length;
function settle() {                                                              // when every question has its mark: keep the best score
  if (!full()) return; const n = got(exam), t = total(exam), b = exam.best;
  (S.best ??= {})[exam.q] = b && b[0] / b[1] >= n / t ? b : [n, t]; 
}
function challenge(s) {                                                          // #vs~quiz~got~total~questions
  const [, q, a, b, ids = ''] = s.split('~'), wr = [], qk = [];
  for (const x of ids.split('.')) { const [k, i] = x.split(':'); if (QZ[k] && !QZ[k].def && QZ[k].list[i]) qk.push([k, +i]); else if (itemOf(x)) wr.push(x); }
  if (!QUIZ.some(x => x.id === q) || !(wr.length + qk.length)) return;
  exam = { q, wr, qk, qa: {}, m: {}, done: false, vs: [+a || 0, +b || 0], best: S.best?.[q] || null };
}
const quizzes = () => {
  if (exam) return quizPage();
  const row = x => { const b = S.best?.[x.id]; return `<li><a href="#quiz-${x.id}"><span>${x.t}<small>${x.d.replace(/ & /g, '\u00a0&\u00a0')}</small></span><b>${b ? `${b[0]} of ${b[1]}` : ''}</b></a></li>`; };
  const bad = Object.keys(S.pr).filter(id => S.pr[id] === 0 && ITEMS[id]).length;
  return `<h1>Quizzes</h1><p class="lead">Every question is from your files, with new ones each time. Solve on paper, then mark yourself.</p>
  <div class="btns"><a class="btn" href="#quiz-full">Start the full quiz</a><a class="btn alt" href="#random">One random question</a>${bad ? `<a class="btn alt" href="#my-mistakes">My mistakes: ${bad}</a>` : ''}</div>
  <ol class="rows">${QUIZ.map(row).join('')}</ol>`;
};
const quizPage = () => {
  const x = exam, Q = QUIZ.find(a => a.id === x.q), left = x.wr.length - Object.keys(x.m).length, n = got(x), t = total(x);
  const vs = x.vs ? `<p class="vs">${full() ? (n / t > x.vs[0] / x.vs[1] ? `<b>You won.</b> You got ${n}, your friend got ${x.vs[0]}.` : n / t === x.vs[0] / x.vs[1] ? `<b>It is a draw.</b> You both got ${n}.` : `<b>Your friend won.</b> They got ${x.vs[0]}, you got ${n}.`) : `<b>A friend sent you this quiz.</b> They got ${x.vs[0]} of ${x.vs[1]}. Can you beat that?`}</p>` : '';
  const quick = x.qk.length ? `<section class="item qz"><div class="t"><h3>Quick questions</h3><p class="src">1 mark each</p></div><ol>${x.qk.map(([q, i], k) => { const b = QZ[q], e = b.list[i], a = keyOK(q, i), o = b.qz === 'tf' ? ['True', 'False'] : e[1]; return `<li><b>${k + 1}.</b> ${b.id === 'q-match' ? 'The unit of ' + e[0].toLowerCase() + ' is:' : M(e[0])}<div class="op4">${o.map((s, m) => `<button type="button" data-qk="${k}:${m}"${x.done ? ` disabled class="${m === a ? 'right' : x.qa[k] === m ? 'wrong' : ''}"` : ` aria-pressed="${x.qa[k] === m}"`}>${s}</button>`).join('')}</div></li>`; }).join('')}</ol></section>` : '';
  return `<h1>${Q.t}</h1>${vs}${x.done ? `<p class="score" role="status"><b>${n}</b> of ${t}${left ? ` so far. ${left} still to mark` : ''}</p>` : `<p class="src">${t} marks. Solve on paper first.</p>`}${quick}
  ${x.wr.map((id, i) => { const b = itemOf(id), m = top(id); return `<article class="item"><div class="t"><h3>Question ${i + 1}</h3><p class="src">${x.done ? `${b.src}. <a href="#${b.les}">Open the lesson</a>` : `${m} marks`}</p></div><div class="b"><p class="q">${b.t.includes('$') ? M(b.t) + '<br>' : ''}${M(b.q)}</p>${fig(b)}${x.done ? `${paper(b.sol)}<fieldset class="mk"><legend>Marks out of ${m}</legend>${Array.from({ length: m + 1 }, (_, k) => `<button type="button" class="alt" data-mk="${i}:${k}" aria-pressed="${x.m[i] === k}">${k}</button>`).join('')}</fieldset>` : ''}</div></article>`; }).join('')}
  <div class="btns">${x.done ? `${full() ? '<button type="button" data-x="send">Challenge a friend</button>' : ''}<button type="button" class="alt" data-x="again">New questions</button>` : '<button type="button" data-x="done">Finish and show the solutions</button>'}<button type="button" class="alt" data-x="quit">All quizzes</button></div>`;
};
let one = '';
const random = () => {
  const all = Object.values(ITEMS).filter(b => b.k === 'pr'), rest = all.filter(b => S.pr[b.id] !== 1 && b.id !== one), b = rnd(rest.length ? rest : all); one = b.id;
  return `<h1>Random question</h1><p class="src">${GRP(b.les).t}</p>${prHTML(b)}<div class="btns"><button type="button" data-x="rand">Another one</button><a class="btn alt" href="#${b.les}">Open the lesson</a></div>`;
};
const useful = () => `<h2 style="margin-top:34px">Also useful</h2><div class="btns">${MORE.map(([id, t]) => `<a class="btn alt" href="#${id}">${t}</a>`).join('')}</div>`;
const revision = () => `<h1>Revision sheet</h1><p>The formulas you need, in the order of the lessons.</p>` + FORMULAS.map(f => `<section class="rv"><h2><a href="#${f[0]}">${f[1]}</a></h2>${M(f[2])}</section>`).join('') + useful();

/* ---------- which method ---------- */
const METH = ['Series and parallel', 'Star-delta', 'Nodal analysis', 'Supernode', 'Mesh analysis', 'Supermesh', 'Source transformation', 'Thevenin'];
const opts = i => { const a = METHODS[i][2], k = METH.indexOf(a), near = { Supernode: 'Nodal analysis', Supermesh: 'Mesh analysis', 'Nodal analysis': 'Supernode', 'Mesh analysis': 'Supermesh', 'Star-delta': 'Series and parallel', 'Series and parallel': 'Star-delta', Thevenin: 'Superposition', 'Source transformation': 'Star-delta' }[a]; const o = [a, near, METH[(k + 3) % 8] === near ? METH[(k + 4) % 8] : METH[(k + 3) % 8]]; return o.map((x, n) => o[(n + i) % 3]); };
const which = () => `<h1>Which method?</h1><p>Look at the sources first. They decide the method.</p>
<table class="tb"><thead><tr><th>You see</th><th>Use</th></tr></thead><tbody>${[['One source, resistors only', 'Series and parallel, then dividers', 'resistors'], ['A bridge, nothing in series or parallel', 'Star-delta', 'star'], ['Current sources, or “find the node voltages”', 'Nodal', 'nodal'], ['Voltage source between two nodes, not the ground', 'Supernode', 'supernode'], ['Voltage sources, or “find the mesh currents”', 'Mesh', 'mesh'], ['Current source shared by two meshes', 'Supermesh', 'supermesh'], ['“Use superposition”', 'One source at a time', 'superposition'], ['Sources with their own series or parallel resistor', 'Source transformation', 'source'], ['Load that changes, terminals a-b, “maximum power”', 'Thevenin or Norton', 'thevenin']].map(x => `<tr><td>${x[0]}</td><td><a href="#${x[2]}">${x[1]}</a></td></tr>`).join('')}</tbody></table>
<h2 style="margin-top:34px">Try it</h2>${METHODS.map((m, i) => `<section class="item qz" data-me="${i}"><p class="q">${M(m[1])}</p><figure>${cir(m[0], '', 'Circuit')}</figure><div class="op4">${opts(i).map(o => `<button type="button" data-m="${o}">${o}</button>`).join('')}</div><p class="ans" role="status" hidden></p></section>`).join('')}`;

/* ---------- circuit lab ---------- */
const keysOf = id => /\?rl/.test(CK[id]) ? ['rl'] : [];
const LAB = (() => { const o = {}; Object.values(ITEMS).forEach(b => { if (!b.c) return; const id = b.c.split(/[: ]/)[0]; if (o[id]) return; const C = ck(id, keysOf(id)); if (!C.el.some(e => e.k === 'V' || e.k === 'I') || C.el.some(e => e.k === 'B') || !solve(C)) return; o[id] = `${b.src.split(/, (?=Sheet)/).pop()}: ${b.t}`; }); return o; })();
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
  let h = `<figure><div class="cw">${toNote(C, { off: lab.off, x: keys })}${draw(C, { e: [e.n], bright: 1, off: lab.off, x: [...keys, 'n0'] }, { tap: 1, flow: R || undefined, alt: 'The circuit. Choose an element below or tap it.' })}</div><figcaption>Tap an element. Green arrows show the real direction of the current.</figcaption></figure>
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
document.addEventListener('toggle', e => { if (e.target.matches?.('details.det') && e.target.open) fit(e.target); }, true);
function fit(root = document) {
  $$('li.full', root).forEach(l => l.classList.remove('full'));
  $$('.eq', root).forEach(e => { const k = e.firstElementChild; if (!k || !e.clientWidth) return; k.style.fontSize = ''; const c = getComputedStyle(e), wide = () => e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), li = e.closest('li'); let W = wide(); if (k.scrollWidth > W && li?.nextElementSibling?.matches('.why')) { li.classList.add('full'); W = wide(); }      // a long line keeps its full width, its Why button goes below
    const r = W / k.scrollWidth; if (r < 1) k.style.fontSize = Math.max(.68, r * .985) + 'em'; e.classList.toggle('long', k.scrollWidth > W + 1); });
  $$('.im', root).forEach(e => { e.style.fontSize = ''; e.classList.remove('long'); const w = e.parentElement.closest('p,li,td,h2,h3,button,label,legend,summary,span:not(.im),div')?.clientWidth || 0; const n = e.firstElementChild?.getBoundingClientRect().width || 0; if (w && n > w) { e.style.fontSize = Math.max(.68, w / n * .97) + 'em'; if (e.firstElementChild.getBoundingClientRect().width > w + 1) e.classList.add('long'); } });
}
const PAGES = { home, revision, calculator: () => M(CALC), symbols: () => `<h1>Symbols</h1>${M(SYM.page())}`, sheets, which, lab: labPage, 'slide-mistakes': slide, 'my-mistakes': mine, quiz: quizzes, random };
/* the pins at the top of a page. They take the shape of the lesson, or your percentage */
const deck = document.createElement('div'); deck.className = 'deck'; deck.innerHTML = '<canvas aria-hidden="true"></canvas>';
$('#main').append(deck); const band = Pins(deck.firstChild, { band: 1, high: 1, pitch: 52, center: () => [0, .02, .96, .84] });
function bandTo(id, m) {
  const pc = exam && id === 'quiz' && full() ? Math.round(100 * got(exam) / total(exam)) + '%' : '', n = LES[id] ? GRP(id).id : id === 'home' ? 'circuits1' : id === 'quiz' && exam ? pc || (MAIN.some(g => g.id === exam.q) ? exam.q : 'circuits1') : '';
  if (!n || !band.ok) return; deck.classList.toggle('tall', id === 'home'); $('.in', m).prepend(deck); band.show(n);
}
document.addEventListener('pointerover', e => { const a = e.target.closest?.('[data-pin]'); if (a && e.pointerType === 'mouse') band.show(a.dataset.pin); });
document.addEventListener('focusin', e => { const a = e.target.closest?.('[data-pin]'); if (a) band.show(a.dataset.pin); });
function show(keep) {
  let id = location.hash.slice(1) || 'home', jump = null;
  if (id.startsWith('go-') && ITEMS[id.slice(3)]) { jump = id.slice(3); id = ITEMS[jump].les; }
  if (id === 'mock-exam') id = 'quiz';
  if (id.startsWith('quiz-') || id.startsWith('vs~')) { const q = id.slice(5); if (id[0] === 'v') challenge(decodeURIComponent(id)); else if (QUIZ.some(x => x.id === q) && (exam?.q !== q || exam.done)) exam = newExam(q); id = 'quiz'; history.replaceState(null, '', '#quiz'); save(); }
  if (!PAGES[id] && !LES[id]) id = 'home';
  if (LES[id]) { S.last = id; save(); }
  const m = $('#main'); m.innerHTML = id === 'home' ? home() : `<div class="in">${PAGES[id] ? PAGES[id]() : lesson(LES[id])}</div>`;
  $$('.cf[data-c]', m).forEach(e => e.insertAdjacentHTML('afterbegin', cir(e.dataset.c, '', 'Circuit')));
  $$('[data-curve]', m).forEach(curve);
  if (id === 'lab') { if (!LAB[lab.c]) lab = { ...lab, c: 'l78ex1', ov: {}, off: [], el: 'R1' }; $('#lc').value = lab.c; labDraw(); }
  $$('[data-gen]', m).forEach(b => fillGen(b, b.dataset.gen));
  const P = $('.pills', m);                                        // jump buttons to the parts of this lesson
  if (P) { const T = [['.rule', 'Rules'], ['.how', 'How to solve'], ['.item[id]:not([data-pr])', 'Solved examples'], ['[data-pr]', 'Questions'], ['.qz:not(.df)', 'Quick questions'], ['.df', 'Definitions']].filter(([q]) => $(q, m)); P.innerHTML = T.map(([q, t], i) => `<button type="button" data-to="${i}">${t}</button>`).join(''); P._t = T.map(([q]) => $(q, m)); }
  bandTo(id, m); side(id); closeMenu(); fit(m);
  if (jump) { const e = $('#i-' + jump); e.classList.add('hit'); e.scrollIntoView(); if (ITEMS[jump].k === 'pr') reveal(e, true); }
  else if (!keep) { scrollTo(0, 0); }
}
const closeMenu = () => { document.body.classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
function reveal(card, all) {
  const b = ITEMS[card.dataset.pr], sol = $('.sol', card);
  if (!sol.firstChild) { sol.innerHTML = paper(b.sol); $$('li', sol).forEach(l => { l.hidden = true; }); }
  for (const l of $$('li[hidden]', sol)) { l.hidden = false; if (!all && !l.matches('.say,.cir,.why')) { const w = l.nextElementSibling; if (w?.matches('.why')) w.hidden = false; break; } }
  const L = $$('li:not(.why)', sol), N = L.filter(l => !l.hidden).length; $('.st span', sol).textContent = N < L.length ? `line ${N} of ${L.length}` : '';
  const end = !$('li[hidden]', sol);
  if (end) $('.btns', card).innerHTML = `<button type="button" data-a="got">I got it</button><button type="button" data-a="not" class="alt">Not yet</button><button type="button" data-a="hide" class="alt">Hide</button>`;
  fit(card);
}

/* ---------- buttons ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'menu') { const o = document.body.classList.toggle('open'); b.setAttribute('aria-expanded', o); return; }
  if (b.id === 'look') { STUDY.next(); look(); band.look(); return; }
  const card = b.closest('[data-pr]'), box = b.closest('[data-gen]'), D = b.dataset;
  if (D.a && card) {
    if (D.a === 'next') reveal(card); else if (D.a === 'all') reveal(card, true);
    else { if (D.a !== 'hide') { mark(card.dataset.pr, D.a === 'got' ? 1 : 0); side(location.hash.slice(1).replace(/^go-.*/, m => ITEMS[m.slice(3)]?.les) || 'home'); }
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
  else if (D.o || 'sh' in D) {
    const li = b.closest('li'), Q = QZ[b.closest('[data-qz]').dataset.qz], x = Q.list[li.dataset.i];
    if ('sh' in D) { const t = document.createElement('p'); t.className = 'ans ok'; t.innerHTML = Q.def ? M(x[1]) : `<b>${M(x[1])}</b>`; b.replaceWith(t); fit(li); return; }
    const a = Q.qz === 'tf' ? 1 - x[1] : x[2], ok = +D.o === a; $$('button', li).forEach((y, n) => { y.classList.toggle('right', n === a); y.classList.toggle('wrong', n === +D.o && !ok); });
    const t = $('.ans', li); t.hidden = false; t.className = 'ans ' + (ok ? 'ok' : 'no'); t.textContent = (ok ? 'Right. ' : 'Wrong. ') + (x[2] && Q.qz === 'tf' ? x[2] : '');
  }
  else if (D.m) { const s = b.closest('[data-me]'), m = METHODS[s.dataset.me], ok = D.m === m[2]; $$('button', s).forEach(y => { y.classList.toggle('right', y.dataset.m === m[2]); y.classList.toggle('wrong', y === b && !ok); }); const t = $('.ans', s); t.hidden = false; t.innerHTML = `<b class="${ok ? 'ok' : 'no'}">${ok ? 'Right.' : m[2] + '.'}</b> ${M(m[3])}`; fit(s); }
  else if (D.l === 'eq') eqSolve();
  else if (D.l === 'off') { lab.off = lab.off.includes(lab.el) ? lab.off.filter(x => x !== lab.el) : [...lab.off, lab.el]; labDraw(); }
  else if (D.l === 'reset') { lab.ov = {}; lab.off = []; labDraw(); }
  else if (D.to) b.parentElement._t[D.to].scrollIntoView();
  else if (D.reset) { const l = LES[D.reset]; prs(l).forEach(p => delete S.pr[p.id]); save(); show(); }
  else if (D.ok) { mark(D.ok, S.pr[D.ok] === 1 ? null : 1); const y = S.pr[D.ok] === 1; b.classList.toggle('alt', !y); b.setAttribute('aria-pressed', y); b.textContent = y ? 'Got it' : 'I got it'; side(ITEMS[D.ok].les); }
  else if (D.qk) { const [k, m] = D.qk.split(':'); exam.qa[k] = +m; save(); $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if (D.x === 'done') { exam.done = true; settle(); save(); show(); } else if (D.x === 'again') { exam = newExam(exam.q); save(); show(); } else if (D.x === 'quit') { exam = null; save(); show(); } else if (D.x === 'rand') show();
  else if (D.x === 'send') { const n = got(exam), t = total(exam), u = location.href.split('#')[0] + `#vs~${exam.q}~${n}~${t}~${[...exam.qk.map(k => k.join(':')), ...exam.wr].join('.')}`; STUDY.send(`I got ${n} of ${t} in ${QUIZ.find(x => x.id === exam.q).t}, Circuits 1. Can you beat me?`, u); }
  else if (D.mk) { const [i, n] = D.mk.split(':'), id = exam.wr[i]; exam.m[i] = +n; if (ITEMS[id]) { if (+n === 5) mark(id, 1); else if (S.pr[id] !== 1) mark(id, 0); } settle(); save(); const y = scrollY; show(true); scrollTo(0, y); }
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
function look() { STUDY.look($('#look')); }
document.fonts?.ready.then(() => { fit(); });
document.fonts?.addEventListener?.('loadingdone', () => fit());   // a font that comes late makes lines wider
addEventListener('hashchange', () => show());
document.addEventListener('toggle', e => { if (e.target.matches?.('.gens') && e.target.open) fit(e.target); }, true);

{ const x = S.exam; if (x?.wr && QUIZ.some(q => q.id === x.q) && x.wr.every(itemOf)) exam = x; }       // a quiz you did not finish
look(); show(); if (S.last) tell();
}
