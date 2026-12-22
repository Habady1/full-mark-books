/* Pages, saved progress and buttons. */
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const KEY = 'math3book';
let S = { pr: {}, gen: {}, last: '', mode: '' };            // pr[id]=1 got it / 0 not yet, gen[lesson]=[right, tried], mode='dark' or ''
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage may be off */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage may be off */ } tell(); };
let exam = null, draws = [], typing = {};

const MACROS = { '\\pd': '\\frac{\\partial #1}{\\partial #2}', '\\pds': '\\frac{\\partial^2 #1}{\\partial #2^2}', '\\pdm': '\\frac{\\partial^2 #1}{\\partial #2\\,\\partial #3}', '\\dd': '\\frac{d#1}{d#2}', '\\D': 'D_{\\text{test}}', '\\J': 'J\\left(\\frac{#1}{#2}\\right)', '\\R': '\\mathbb{R}', '\\arraystretch': '1.25' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tex = (t, block) => { try { return katex.renderToString((block ? '' : '\\displaystyle ') + t, { displayMode: !!block, macros: { ...MACROS }, throwOnError: false, strict: 'ignore' }); } catch { return `<code>${esc(t)}</code>`; } };
const M = s => String(s).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (m, a, b) => a ? `<div class="eq"><div>${tex(a, 1)}</div></div>` : `<span class="im">${tex(b)}</span>`);
const lines = s => (Array.isArray(s) ? s : s.trim().split('\n')).map(l => l.trim()).filter(Boolean).map(l =>
  l.startsWith('# ') ? `<li class="say">${esc(l.slice(2))}</li>` : l.startsWith('! ') ? `<li class="fin"><div class="eq"><div>${tex(l.slice(2), 1)}</div></div></li>` : `<li><div class="eq"><div>${tex(l, 1)}</div></div></li>`).join('');

const LES = Object.fromEntries(LESSONS.map(l => [l.id, l])), ITEMS = {};
LESSONS.forEach(l => l.body.forEach(b => { if (b.id && b.k !== 'ref') ITEMS[b.id] = { ...b, les: l.id }; }));
const prs = l => l.body.filter(b => b.k === 'pr' || b.k === 'ref');
const score = l => {
  const p = prs(l), g = l.body.some(b => b.gen) ? 1 : 0, total = p.length + g;
  const got = p.filter(b => S.pr[b.id] === 1).length + (g && (S.gen[l.id] || [0])[0] > 0 ? 1 : 0);
  return Math.round(100 * got / total);
};
// what the home page shows for this subject
function tell() {
  const all = {};
  LESSONS.forEach(l => { prs(l).forEach(b => { all[b.id] = S.pr[b.id] === 1; }); if (l.body.some(b => b.gen)) all['gen ' + l.id] = (S.gen[l.id] || [0])[0] > 0; });
  const v = Object.values(all);
  STUDY.report('math3', { done: v.filter(Boolean).length, total: v.length, last: S.last, lastT: LES[S.last]?.t || '' });
}
const TOP = [['mock-exam', 'Practice quiz'], ['revision', 'Revision sheet'], ['rules', 'Rules'], ['sheets', 'Sheets'], ['slide-mistakes', 'Slide mistakes'], ['my-mistakes', 'My mistakes']];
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
const figHTML = f => !f ? '' : f.d === 'lev' ? `<figure><canvas data-lev="0" aria-label="Level curves, circles that get smaller as z grows"></canvas><label class="sl">Move z<input type="range" id="levz" min="0" max="5" step="1" value="0"><output for="levz"></output></label></figure>`
  : f.d ? `<figure><canvas data-dom="${f.d}" role="img" aria-label="${DOMS[f.d].n}"></canvas><figcaption>${DOMS[f.d].n}</figcaption></figure>`
  : f.reg ? `<figure><canvas data-reg="${f.reg}" role="img" aria-label="${REGS[f.reg].n}"></canvas><figcaption>${REGS[f.reg].n}</figcaption></figure>`
  : f.surf ? `<figure><canvas data-surf="1" tabindex="0" role="img" aria-label="The surface with its two minimum points. Arrow keys turn it."></canvas><figcaption>This surface. Drag it to turn it.</figcaption></figure>`
  : f.tree ? `<figure>${treeSVG(f.tree)}</figure>` : '';
const paper = (s, f) => figHTML(f) + `<div class="sbox"><div class="st">Solution<span></span></div><ol class="paper">${lines(s)}</ol></div>`;
const card = (b, attr, right, body) => `<article class="item" ${attr}><div class="t"><h3>${M(b.t)}</h3><p class="src">${right}</p></div><div class="b"><p class="q">${M(b.q)}</p>${body}</div></article>`;
const exHTML = b => card(b, `id="i-${b.id}"`, b.src, paper(b.sol, b.fig));
const prHTML = b => card(b, `id="i-${b.id}" data-pr="${b.id}"`, `${b.src}${S.pr[b.id] === 1 ? ' <b class="ok">Got it</b>' : S.pr[b.id] === 0 ? ' <b class="no">Not yet</b>' : ''}`,
  `<div class="sol"></div><div class="btns"><button type="button" data-a="next">Show next line</button><button type="button" data-a="all" class="alt">Show the solution</button></div>`);
function genHTML(id, t) {
  return `<section class="gen" data-gen="${id}"><div class="t"><h2>Your turn: ${t.toLowerCase()}</h2><p class="src">New numbers every time</p></div><div class="b gb"></div></section>`;
}
const HOW = { num: 'Fractions are fine: 13/6, ln 2', expr: 'Type like 3x^2y + 2, e^(2x), sin(3x)' };
function fillGen(box, id) {
  const p = GENS[id](); p.f = p.f.filter(f => f.t !== 'pick'); box._p = p; box._done = false;   // what is not a number or a formula is written on paper
  $('.gb', box).innerHTML = `<p class="q">${M(p.q)}</p>` + p.f.map((f, i) => `<div class="fld" data-f="${i}"><label for="${id}-${i}">${M(f.l)}</label><input type="text" id="${id}-${i}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"><span class="read" aria-live="polite"></span></div>`).join('')
    + (p.f.length ? `<p class="src">${p.f.find(f => f.h)?.h ? p.f.find(f => f.h).h + '. ' : ''}${p.f.some(f => f.t === 'expr') ? HOW.expr : p.f.some(f => f.t === 'num') ? HOW.num : ''}</p>` : '')
    + `<p class="msg" role="status"></p><div class="btns">${p.f.length ? '<button type="button" data-g="check">Check my answer</button>' : ''}<button type="button" data-g="sol"${p.f.length ? ' class="alt"' : ''}>Show the solution</button><button type="button" data-g="new" class="alt">Another question</button></div><div class="sol"></div>`;
  fit(box);
}
const val = (box, i) => $(`[data-f="${i}"] input`, box).value;

/* ---------- pages ---------- */
const home = () => {
  const next = LES[S.last] || LESSONS.find(l => score(l) < 100) || LESSONS[0];
  const row = l => { const n = score(l); return `<li><a href="#${l.id}"><span>${l.t}</span><small>${n}%</small><small>${l.src}</small><span class="bar"><i style="width:${n}%"></i></span></a></li>`; };
  return `<div class="in"><h1>Math 3 full mark book</h1><p class="lead">Every lecture, section and sheet, solved line by line with your doctor’s symbols.</p>
  <div class="btns"><a class="btn" href="#${next.id}">${S.last ? 'Continue: ' : 'Start: '}${next.t}</a>${next.id === 'proofs' ? '' : '<a class="btn alt" href="#proofs">Prove that questions</a>'}</div>
  <figure style="margin-top:24px"><canvas data-surf="1" tabindex="0" role="img" aria-label="A surface with two minimum points. Arrow keys turn it."></canvas><figcaption>The doctor’s max and min example, <span class="im">${tex('u=x^4+y^4-2x^2+4xy-2y^2')}</span>. Drag it to turn it.</figcaption></figure>
  ${[...new Set(LESSONS.map(l => l.part))].map(p => `<section class="part"><h2>${p}</h2><ul class="chap">${LESSONS.filter(l => l.part === p).map(row).join('')}</ul></section>`).join('')}
  <div class="warn" style="margin-top:34px"><b>Lecture 8 is missing.</b> You sent lectures 1 to 7 and 9. Lecture 7 ends at separation of variables and lecture 9 starts at exact equations, so lecture 8 may hold another type between them. Get it from someone, it is not in this book.</div></div>`;
};
const lesson = l => {
  const i = LESSONS.indexOf(l), a = LESSONS[i - 1], b = LESSONS[i + 1];
  return `<h1>${l.t}</h1><p class="src">From ${l.src.replace(/^All/, 'all')}</p><div class="pills"></div>` + l.body.map(x => typeof x === 'string' ? M(x) : x.gen ? genHTML(x.gen, x.t) : x.k === 'ref' ? prHTML(ITEMS[x.id]) : x.k === 'ex' ? exHTML(x) : prHTML(x)).join('')
    + `<p><button type="button" class="alt" data-reset="${l.id}">Clear my marks here</button></p>
    <nav class="pn" aria-label="Next lesson">${b ? `<a class="btn" href="#${b.id}">Next: ${b.t}</a>` : '<a class="btn" href="#mock-exam">Next: Practice quiz</a>'}${a ? `<a class="btn alt" href="#${a.id}">Back: ${a.t}</a>` : ''}</nav>`;
};
const srcKeys = () => {
  const g = {};
  Object.values(ITEMS).forEach(b => { const t = b.src.match(/(Lecture|Section|Sheet) \d/g) || []; [...new Set(t)].forEach(k => (g[k] ||= []).push(b)); });
  return Object.entries(g).sort(([a], [b]) => { const o = ['Sheet', 'Section', 'Lecture'], f = s => o.findIndex(x => s.startsWith(x)) * 100 + +s.slice(-1); return f(a) - f(b); });
};
const ref = (b, k) => { const m = b.src.split(/, (?=Lecture|Section|Sheet|Dr|Exercise)/).find(s => s.startsWith(k)); return m && m !== k ? m.slice(k.length).replace(/^[,\s]+/, '') : ''; };
const sheets = () => {
  return `<h1>Find by sheet, section or lecture</h1><p>Tap a question to open its solution.</p>` + srcKeys().map(([k, v]) => {
    if (k.startsWith('Sheet')) v = [...v].sort((a, b) => ref(a, k).localeCompare(ref(b, k), 'en', { numeric: true }));
    return `<details class="xtra"${k === 'Sheet 1' ? ' open' : ''}><summary>${k}</summary>${v.map(b => `<a class="row" href="#go-${b.id}"><span>${ref(b, k) ? `<small>${ref(b, k)}</small>` : ''}${M(b.t.includes('$') ? b.t : b.q)}</span></a>`).join('')}</details>`;
  }).join('');
};
const slide = () => `<h1>Mistakes in the slides</h1><p>I worked every problem again. These lines in your files are wrong. Write the corrected one in the exam.</p>` + FIXES.map(f => `<article class="item"><div class="t"><h3>${f[1]}</h3><a href="#${f[0]}">Open the lesson</a></div><div class="b"><p><b class="no">Written:</b> ${M(f[2])}</p><p><b class="ok">Correct:</b> ${M(f[3])}</p></div></article>`).join('')
  + `<div class="warn"><b>If the doctor corrects with the slide answer.</b> Show your steps. With the steps on the paper it is clear where the number comes from. You can also ask about these before the exam.</div>`;
const mine = () => {
  const p = Object.keys(S.pr).filter(id => S.pr[id] === 0 && ITEMS[id]).map(id => ITEMS[id]);
  if (!p.length) return `<h1>My mistakes</h1><p>Nothing here yet. Questions you mark “Not yet” are collected on this page.</p><a class="btn" href="#${LESSONS[0].id}">Start: ${LESSONS[0].t}</a>`;
  return `<h1>My mistakes</h1><p>Solve these again on paper.</p>${p.map(b => prHTML(b)).join('')}`;
};
const newExam = () => {
  const one = ids => ids[Math.floor(Math.random() * ids.length)], isProof = id => LES.proofs.body.some(b => b.id === id);
  const from = (...ls) => ls.flatMap(l => LES[l].body.filter(b => b.id && !b.src.startsWith('Extra') && b.id !== 'e139-9' && !isProof(b.id)).map(b => b.id));
  const course = ls => LES.proofs.body.filter(b => b.k === 'ref' && ls.includes(ITEMS[b.id].les)).map(b => b.id);
  return { wr: [one(course(['partial', 'second'])), one(course(['chain'])), one(course(['jacobian', 'depend'])), one(from('maxmin', 'taylor')), one(from('double', 'triple')), one(from('separable', 'exact', 'linear'))], m: {}, done: false };
};
const mock = () => {
  if (!exam) return `<h1>Practice quiz</h1><p>Three “prove that” questions and three to solve, all from your lectures, sections and sheets. Solve on paper, then compare with the solution and give yourself marks out of 5.</p><p class="src">I do not know the real quiz’s number of questions or marks, this split is mine.</p><button type="button" data-x="start">Start the quiz</button>`;
  const got = Object.values(exam.m), left = exam.wr.length - got.length;
  return `<h1>Practice quiz</h1>${exam.done ? `<p class="score" role="status"><b>${got.reduce((a, b) => a + b, 0)}</b> of ${5 * exam.wr.length}${left ? ` so far. ${left} still to mark` : ''}</p>` : ''}${exam.wr.map((id, i) => { const b = ITEMS[id]; return `<article class="item"><div class="t"><h3>Question ${i + 1}</h3><p class="src">${exam.done ? `${b.src}. <a href="#${b.les}">Open the lesson</a>` : ''}</p></div><div class="b"><p class="q">${b.t.includes('$') ? M(b.t) + '<br>' : ''}${M(b.q)}</p>${exam.done ? `${paper(b.sol, b.fig)}<fieldset class="mk"><legend>Marks out of 5</legend>${[0, 1, 2, 3, 4, 5].map(n => `<button type="button" class="alt" data-mk="${i}:${n}" aria-pressed="${exam.m[i] === n}">${n}</button>`).join('')}</fieldset>` : ''}</div></article>`; }).join('')}
  <div class="btns">${exam.done ? '<button type="button" data-x="start">New quiz</button>' : '<button type="button" data-x="done">Finish and show the solutions</button>'}</div>`;
};
const revision = () => `<h1>Revision sheet</h1><p>The formulas you need, in the order of the lessons.</p>` + FORMULAS.map(f => `<section class="rv"><h2><a href="#${f[0]}">${f[1]}</a></h2>${M(f[2])}</section>`).join('');

/* ---------- show a page ---------- */
/* Long formulas: first make them a little smaller, then let that line scroll by itself. */
function fit(root = document) {
  $$('.eq', root).forEach(e => { const k = e.firstElementChild; if (!k || !e.clientWidth) return; k.style.fontSize = ''; const c = getComputedStyle(e), W = e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), r = W / k.scrollWidth; if (r < 1) k.style.fontSize = Math.max(.68, r * .985) + 'em'; e.classList.toggle('long', k.scrollWidth > W + 1); });
  $$('.im', root).forEach(e => { e.style.fontSize = ''; e.classList.remove('long'); const w = e.parentElement.closest('p,li,td,h2,h3,button,label,legend,summary,span:not(.im),div')?.clientWidth || 0; const n = e.firstElementChild?.getBoundingClientRect().width || 0; if (w && n > w) { e.style.fontSize = Math.max(.68, w / n * .97) + 'em'; if (e.firstElementChild.getBoundingClientRect().width > w + 1) e.classList.add('long'); } });
}
function paint(root) {
  draws = draws.filter(d => d.cv.isConnected);
  const reg = (cv, f) => { if (!draws.some(d => d.cv === cv)) draws.push({ cv, f }); f(); };
  $$('canvas[data-dom]', root).forEach(c => reg(c, () => drawDomain(c, DOMS[c.dataset.dom])));
  $$('canvas[data-reg]', root).forEach(c => reg(c, () => drawRegion(c, REGS[c.dataset.reg])));
  $$('canvas[data-surf]', root).forEach(c => reg(c, surface(c)));
  $$('canvas[data-lev]', root).forEach(c => { const i = $('#levz'), o = $('output', c.parentElement), f = () => { drawLevels(c, +i.value); o.innerHTML = tex(`z=${i.value}:\\quad x^2+y^2=${35 - i.value ** 2}`); }; i.oninput = f; reg(c, f); });
}
const PAGES = { home, rules: () => `<h1>Rules to memorise</h1>${M(RULES)}`, revision, sheets, 'slide-mistakes': slide, 'my-mistakes': mine, 'mock-exam': mock };
function show(keep) {
  let id = location.hash.slice(1) || 'home', jump = null;
  if (id.startsWith('go-') && ITEMS[id.slice(3)]) { jump = id.slice(3); id = ITEMS[jump].les; }
  if (!PAGES[id] && !LES[id]) id = 'home';
  if (LES[id]) { S.last = id; save(); }
  const m = $('#main'); m.innerHTML = id === 'home' ? home() : `<div class="in">${PAGES[id] ? PAGES[id]() : lesson(LES[id])}</div>`;
  $$('[data-tree]', m).forEach(e => { e.innerHTML = treeSVG(e.dataset.tree); });
  $$('[data-gen]', m).forEach(b => fillGen(b, b.dataset.gen));
  const P = $('.pills', m);                                        // jump buttons to the parts of this lesson
  if (P) { const T = [['.rule', 'Rules'], ['.how', 'How to solve'], ['.item:not([data-pr])', 'Solved examples'], ['[data-pr]', 'Questions'], ['.gen', 'Your turn']].filter(([q]) => $(q, m)); P.innerHTML = T.map(([q, t], i) => `<button type="button" data-to="${i}">${t}</button>`).join(''); P._t = T.map(([q]) => $(q, m)); }
  side(id); closeMenu(); fit(m); paint(m);
  if (jump) { const e = $('#i-' + jump); e.classList.add('hit'); e.scrollIntoView(); if (ITEMS[jump].k === 'pr') reveal(e, true); }
  else if (!keep) { scrollTo(0, 0); }
}
const closeMenu = () => { document.body.classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
function reveal(card, all) {
  const b = ITEMS[card.dataset.pr], sol = $('.sol', card);
  if (!sol.firstChild) { sol.innerHTML = paper(b.sol, b.fig); $$('li', sol).forEach(l => { l.hidden = true; }); const f = $('figure', sol); if (f && !all) f.hidden = true; }
  let n = 0;
  for (const l of $$('li[hidden]', sol)) { l.hidden = false; if (!all && !l.classList.contains('say')) break; n++; }
  const L = $$('li', sol), N = L.filter(l => !l.hidden).length; $('.st span', sol).textContent = N < L.length ? `line ${N} of ${L.length}` : '';
  const f = $('figure[hidden]', sol), end = !$('li[hidden]', sol); if (f && end) f.hidden = false;
  if (end) $('.btns', card).innerHTML = `<button type="button" data-a="got">I got it</button><button type="button" data-a="not" class="alt">Not yet</button><button type="button" data-a="hide" class="alt">Hide</button>`;
  fit(card); paint(card);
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
    if (D.g === 'sol') { $('.sol', box).innerHTML = paper(p.s); box._done = true; b.hidden = true; if (!p.f.length) { S.gen[id] = [1, 1]; save(); } fit(box); return; }
    const r = p.f.map((f, i) => checkField(f, val(box, i)));
    $$('[data-f]', box).forEach((el, i) => { el.classList.toggle('right', r[i] === true); el.classList.toggle('wrong', r[i] === false); });
    if (r.includes(null)) { msg.className = 'msg'; msg.textContent = p.f.some((f, i) => r[i] === null && val(box, i).trim()) ? 'I cannot read one of the answers. Check the brackets and the letters.' : 'Fill in every answer first.'; return; }
    const good = r.every(Boolean); msg.className = 'msg ' + (good ? 'ok' : 'no'); msg.textContent = good ? 'Right.' : r.length > 1 ? 'Not right yet. The red ones are wrong.' : 'Not right yet. Try again or show the solution.';
    if (!box._done) { const g = S.gen[id] || [0, 0]; S.gen[id] = [g[0] + (good ? 1 : 0), g[1] + 1]; save(); if (good) { box._done = true; side(id); } }
  }
  else if (D.to) b.parentElement._t[D.to].scrollIntoView();
  else if (D.reset) { const l = LES[D.reset]; prs(l).forEach(p => delete S.pr[p.id]); delete S.gen[l.id]; save(); show(); }
  else if (D.x === 'start') { exam = newExam(); show(); } else if (D.x === 'done') { exam.done = true; show(); }
  else if (D.mk) { const [i, n] = D.mk.split(':'); exam.m[i] = +n; const y = scrollY; show(true); scrollTo(0, y); }
});
document.addEventListener('input', e => {                        // show how a typed answer is read
  const f = e.target.closest('.fld'); if (!f) return;
  const box = f.closest('[data-gen]'), F = box._p.f[f.dataset.f], o = $('.read', f); f.classList.remove('right', 'wrong');
  if (F.t === 'roots') return;
  try { o.innerHTML = 'I read: ' + tex(texMath(parseMath(e.target.value.replace(F.upTo ? /=.*$/ : /^.*=/, '')))); } catch { o.textContent = ''; }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('.fld input')) { e.preventDefault(); $('[data-g="check"]', e.target.closest('[data-gen]')).click(); }
  if (e.key === 'Escape') closeMenu();
});
$('#main').addEventListener('click', () => { if (document.body.classList.contains('open')) closeMenu(); });
let w0 = innerWidth, timer;
addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => { if (innerWidth !== w0) { w0 = innerWidth; fit(); draws.forEach(d => d.f()); } }, 120); });
const redraw = () => requestAnimationFrame(() => draws.forEach(d => d.f()));
function look() { document.documentElement.toggleAttribute('data-dark', S.mode === 'dark'); $('#look').textContent = S.mode === 'dark' ? 'Light' : 'Dark'; redraw(); }
document.fonts?.ready.then(() => { fit(); redraw(); });
addEventListener('hashchange', () => show());

S.mode = STUDY.mode;
look(); show(); if (S.last) tell();
}
