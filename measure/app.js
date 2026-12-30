/* Electrical Measurements: pages, typed answers, saved marks and buttons. The words are in content1.js and content2.js, the exams in exams.js. */
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const KEY = 'measurebook', LES = Object.fromEntries(LESSONS.map(l => [l.id, l])), Q = Object.values(BANK), PAPERS = [...EXAMS, PRED];
let S = { pr: {}, a: {}, last: '', best: null, only: 'all' };                      // pr[id] = 1 he can solve it / 0 not yet, a[id] = what he typed
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage may be off */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage may be off */ } tell(); };
const MACROS = { '\\V': '\\,\\text{V}', '\\A': '\\,\\text{A}', '\\W': '\\,\\text{W}', '\\Om': '\\,\\Omega', '\\kO': '\\,\\text{k}\\Omega', '\\mA': '\\,\\text{mA}', '\\uA': '\\,\\mu\\text{A}', '\\mV': '\\,\\text{mV}', '\\uF': '\\,\\mu\\text{F}' };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tex = (t, block) => { try { return katex.renderToString((block ? '' : '\\displaystyle ') + t, { displayMode: !!block, macros: { ...MACROS }, throwOnError: false, strict: 'ignore' }); } catch { return `<code>${esc(t)}</code>`; } };
const M = s => String(s).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (m, a, b) => a ? `<div class="eq"><div>${tex(a, 1)}</div></div>` : `<span class="im">${tex(b)}</span>`);
const eq = t => `<div class="eq"><div>${tex(t, 1)}</div></div>`;
const lines = s => s.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => { const k = l.slice(0, 2), t = l.slice(2);
  return k === '? ' ? STUDY.why(M(t)) : k === '# ' ? `<li class="say">${esc(t)}</li>` : k === '- ' ? `<li class="pt">${M(t)}</li>` : k === '< ' ? `<li class="pic">${M(t)}</li>` : k === '! ' ? `<li class="fin">${eq(t)}</li>` : `<li>${eq(l)}</li>`; }).join('');

const inLes = id => Q.filter(b => b.les === id), knows = L => L.filter(b => S.pr[b.id] === 1).length, pct = L => STUDY.pct({ done: knows(L), total: L.length });
const ids = x => x.q.flatMap(g => g[2]), CAME = {}; for (const x of EXAMS) for (const [n, m, L] of x.q) for (const id of L) (CAME[id] ||= []).push({ x, n, m });
const times = id => CAME[id]?.length || 0, TOPS = Q.filter(b => times(b.id)).sort((a, b) => times(b.id) - times(a.id) || LES[a.les].n - LES[b.les].n);
const tell = () => STUDY.report('measure', { done: knows(Q), total: Q.length, last: S.last, lastT: LES[S.last]?.t || '' });
const TOP = [['real', 'Real exams'], ['predicted', 'Predicted exam'], ['laws', 'Laws'], ['sheets', 'Sheets'], ['quiz', 'Quick quiz']];

/* ---------- a question ---------- */
const from = b => `${times(b.id) ? `<p class="from"><b>From exam:</b> ${CAME[b.id].map(c => `<a href="#real-${c.x.id}">${c.x.s}, Q${c.n}</a>`).join('')}</p>` : ''}`;
const state = id => S.pr[id] === 1 ? '<b class="ok">I can solve it</b>' : S.pr[id] === 0 ? '<b class="no">Not yet</b>' : '';
const btns = b => `${b.f ? '<button type="button" data-k="check">Check my answer</button>' : ''}<button type="button" data-k="next"${b.f ? ' class="alt"' : ''}>Show next line</button><button type="button" data-k="all" class="alt">Show the solution</button>`;
const fields = b => !b.f ? '' : `<div class="flds">${b.f.map((f, i) => `<div class="fld"><label for="${b.id}-${i}">${M(f[0])}</label><input type="text" id="${b.id}-${i}" data-b="${i}" value="${esc(S.a[b.id]?.[i])}" autocomplete="off" spellcheck="false" inputmode="text" enterkeyhint="done"></div>`).join('')}</div>`;
const pic = n => `<figure class="ph"><img src="fig/${n}.webp" alt="The figure of this question" loading="lazy"></figure>`;
const card = (id, top) => { const b = BANK[id]; return `<article class="item${times(id) ? ' ex' : ''}" id="i-${id}" data-q="${id}"><div class="t"><h3>${M(b.t)}</h3><p class="src">${top || b.src} <span class="xst">${state(id)}</span></p></div>${from(b)}<div class="b"><p class="q">${M(b.q)}</p>${b.fig ? pic(b.fig) : ''}${fields(b)}<p class="msg" role="status"></p><div class="sol"></div><div class="btns">${btns(b)}</div></div></article>`; };
function reveal(c, all) {
  const b = BANK[c.dataset.q], s = $('.sol', c);
  if (!s.firstChild) { s.innerHTML = `<div class="sbox"><div class="st">What you write in the exam<span></span></div><ol class="paper">${lines(b.s)}</ol></div>`; $$('.paper > li', s).forEach(l => { l.hidden = true; }); }
  for (const l of $$('.paper > li[hidden]', s)) { l.hidden = false; if (!all && !l.matches('.say,.why')) { const w = l.nextElementSibling; if (w?.matches('.why')) w.hidden = false; break; } }
  const L = $$('.paper > li:not(.why)', s), n = L.filter(l => !l.hidden).length; $('.st span', s).textContent = n < L.length ? `line ${n} of ${L.length}` : '';
  if (!$('.paper > li[hidden]', s)) $('.btns', c).innerHTML = '<button type="button" data-k="yes">I can solve it</button><button type="button" data-k="no" class="alt">Not yet</button><button type="button" data-k="hide" class="alt">Hide the solution</button>';
  fit(c);
}
const mark = (id, v) => { S.pr[id] = v; save(); $$(`[data-q="${id}"] .xst`).forEach(e => { e.innerHTML = state(id); }); side(now); const p = $('.score b'), x = PAPERS.find(x => now === (x === PRED ? 'predicted' : 'real-' + x.id)); if (p && x) p.textContent = got(x); };
/* a typed number: 1.5, 1,5, 3/4, 2.2x10^-3, 4.7e-3, with or without its unit after it */
function read(t) {
  t = String(t ?? '').trim().toLowerCase().replace(/[−–]/g, '-').replace(/^±/, '').replace(/(\d),(\d{3})(?!\d)/g, '$1$2').replace(/,/g, '.').replace(/\s*(?:x|×|\*)\s*10\s*\^?\s*\(?\s*([+-]?\d+)\)?/, 'e$1');
  const m = t.match(/^([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*(?:\/\s*(\d*\.?\d+(?:e[+-]?\d+)?))?\s*[a-zµμω°%²/ ]*$/); return m ? +m[1] / (m[2] ? +m[2] : 1) : NaN;
}
const right = (f, v) => { const [, a, tol = .015, any] = f, near = x => Math.abs(x - a) <= Math.max(Math.abs(a) * tol, a ? 0 : 1e-9) + 1e-12; return near(v) || (!!any && near(Math.abs(v))); };
const unit = (f, v) => f[1] && v && [3, -3, 6, -6].some(p => right(f, v * 10 ** p));           // the digits are right, the unit is not
const typed = c => $$('[data-b]', c).map(i => i.value);
function check(c) {
  const id = c.dataset.q, b = BANK[id], I = $$('[data-b]', c), V = typed(c), m = $('.msg', c), say = (k, t) => { m.className = 'msg ' + k; m.textContent = t; }; S.a[id] = V;
  const r = b.f.map((f, i) => V[i].trim() ? (Number.isNaN(read(V[i])) ? null : right(f, read(V[i]))) : undefined);
  I.forEach((e, i) => { e.parentElement.classList.toggle('right', r[i] === true); e.parentElement.classList.toggle('wrong', r[i] === false || r[i] === null); });
  if (r.every(x => x === undefined)) { save(); return say('', 'Type your answer first.'); }
  if (r.every(x => x === true)) { mark(id, 1); return say('ok', 'Right.'); }
  if (r.includes(null)) { save(); return say('no', 'Type numbers only, like 1.5 or 2.2x10^-3.'); }
  if (r.includes(false)) { mark(id, 0); const u = b.f.some((f, i) => r[i] === false && unit(f, read(V[i]))); return say('no', u ? 'The digits are right, but look at the unit.' : r.length > 1 ? 'Not yet. Look at the red ones, or show the next line.' : 'Not yet. Try again, or show the next line.'); }
  save(); say('ok', 'Right so far. Fill in the rest.');
}

/* ---------- pages ---------- */
const row = (href, t, small, r) => `<li><a href="#${href}"><span>${t}${small ? `<small>${small}</small>` : ''}</span><b>${r ?? ''}</b></a></li>`, plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const home = () => { const to = LES[S.last] ? S.last : LESSONS[0].id;
  return `<h1>Electrical Measurements</h1><p class="lead">Dr Mohamed Mounir. <b>${knows(Q)}</b> of ${Q.length} questions solved.</p><div class="btns"><a class="btn" href="#${to}">${LES[S.last] ? 'Continue' : 'Start'}</a>${TOP.map(([id, t]) => `<a class="btn alt" href="#${id}">${t}</a>`).join('')}</div>
  <p class="soon">Short on time? <a href="#came">Solve only the ${TOPS.length} questions that came in his exams</a>.</p>
  <ol class="rows">${LESSONS.map(l => row(l.id, l.t, `${inLes(l.id).length} questions, ${inLes(l.id).filter(b => times(b.id)).length} from exams`, pct(inLes(l.id)) + '%')).join('')}</ol>`; };
const lesson = l => { const L = inLes(l.id), E = L.filter(b => times(b.id)), nx = LESSONS[l.n], only = S.only === 'ex' && E.length;
  return `<h1>${l.t}</h1><p class="src">Lecture ${l.n}. <a href="#q">Go to the questions</a></p>${l.body.map(M).join('')}
  <h2 id="q">Questions</h2><div class="pick only" role="group" aria-label="Which questions"><button type="button" data-only="all" aria-pressed="${!only}">All ${L.length}</button><button type="button" data-only="ex" aria-pressed="${!!only}">From exams: ${E.length}</button></div>
  <div class="list">${(only ? E : L).map(b => card(b.id)).join('')}</div><nav class="pn" aria-label="Next">${nx ? `<a class="btn" href="#${nx.id}">Next: ${nx.t}</a>` : '<a class="btn" href="#real">Real exams</a>'}<a class="btn alt" href="#laws">Laws</a></nav>`; };
const got = x => ids(x).filter(id => S.pr[id] === 1).length;
const real = () => `<h1>Real exams</h1><p class="lead">All six exams of Dr Mohamed Mounir, solved with the method of his lectures.</p>${['Final', 'Midterm'].map(k => `<h2>${k}s</h2><ol class="rows">${EXAMS.filter(x => x.kind === k).map(x => row('real-' + x.id, x.t, x.d, `${got(x)} of ${ids(x).length}`)).join('')}</ol>`).join('')}
  <h2>What comes again and again</h2><p>Study from the top.</p><table class="tb rep"><tbody>${TOPS.map(b => `<tr><td><a href="#go-${b.id}">${M(b.t)}</a><small>${LES[b.les].t}</small></td><td><b>${times(b.id)} of 6</b><small>${CAME[b.id].map(c => c.x.s).join(', ')}</small></td></tr>`).join('')}</tbody></table>`;
const came = () => `<h1>Only what came in the exams</h1><p class="lead">${TOPS.length} questions from his six exams. The most repeated is first.</p><div class="list">${TOPS.map(b => card(b.id, times(b.id) > 1 ? `Came ${times(b.id)} times` : 'Came once')).join('')}</div><nav class="pn"><a class="btn" href="#predicted">Predicted exam</a></nav>`;
const body = x => x.q.map(([n, m, L]) => `<h2 class="qn">Question ${n} <small class="src">${m} marks</small></h2>${L.map(id => card(id, `Lecture ${LES[BANK[id].les].n}, ${LES[BANK[id].les].t}`)).join('')}`).join('');
const paper = x => `<h1>${x.t}</h1><p class="src">${x.d}${x.id === 'dec25' ? '. The paper has no Question 4, it goes from 3 to 5' : ''}</p><div class="btns"><button type="button" class="alt" data-view="${x.id}">See the original paper</button></div><p class="score"><b>${got(x)}</b> of ${ids(x).length} solved</p><div class="list">${body(x)}</div><nav class="pn"><a class="btn alt" href="#real">All the exams</a></nav>`;
const predicted = () => `<h1>Predicted exam</h1><p class="lead">My guess, from what repeats in his six exams. It is not an official paper, and the real one can be different.</p><p class="src">${PRED.d}</p><p class="score"><b>${got(PRED)}</b> of ${ids(PRED).length} solved</p><div class="list">${body(PRED)}<h2 class="qn">If he changes a question, these are the closest</h2>${PRED.swap.map(id => card(id)).join('')}</div>`;
const laws = () => `<h1>Laws</h1><p class="lead">Every law of the ten lectures on one page, for the last night.</p><div class="lw">${LESSONS.map(l => { const B = l.body.filter(h => h.includes('$$') || /^<section class="(how|tip|rule"><h3>Laws)/.test(h)); return `<h2><a href="#${l.id}">${l.n}. ${l.t}</a></h2>${B.map(M).join('')}`; }).join('')}</div>`;
const sheets = () => `<h1>Sheets</h1><p class="lead">The five sheets, every question solved.</p>${SHEETS.map(([t, d, L]) => `<h2>${t} <small class="src">${d}</small></h2><ol class="rows">${L.map(id => { const b = BANK[id], n = b.src.split(/\. (?=Sheet)|, (?=Sheet)/).find(s => s.startsWith(t))?.slice(t.length + 2) || ''; return row('go-' + id, M(b.t), n + (times(id) ? '. From exam: ' + CAME[id].map(c => c.x.s).join(', ') : ''), S.pr[id] === 1 ? 'Solved' : ''); }).join('')}</ol>`).join('')}`;

/* ---------- quick quiz: 10 short questions, choose ---------- */
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let Z = null; const newQuiz = () => { Z = { L: shuf(QUIZ).slice(0, 10).map(([les, q, o]) => ({ les, q, a: o[0], o: shuf(o) })), p: {} }; };
const quiz = () => { if (!Z) newQuiz(); const n = Object.keys(Z.p).length, ok = Z.L.filter((x, i) => x.o[Z.p[i]] === x.a).length;
  return `<h1>Quick quiz</h1><p class="lead">10 short questions from the ten lectures.${S.best !== null ? ` Your best is <b>${S.best} of 10</b>.` : ''}</p>${n === 10 ? `<p class="score" role="status"><b>${ok}</b> of 10</p>` : ''}<section class="item qz"><ol>${Z.L.map((x, i) => `<li><p><b>${i + 1}.</b> ${M(x.q)}</p><div class="op4">${x.o.map((o, k) => `<button type="button" data-z="${i}" data-v="${k}"${i in Z.p ? ` disabled class="${o === x.a ? 'right' : k === Z.p[i] ? 'wrong' : ''}"` : ''}>${M(o)}</button>`).join('')}</div>${i in Z.p && x.o[Z.p[i]] !== x.a ? `<p class="src"><a href="#${x.les}">Read it again: ${LES[x.les].t}</a></p>` : ''}</li>`).join('')}</ol></section><div class="btns"><button type="button" data-new${n < 10 ? ' class="alt"' : ''}>New questions</button><a class="btn alt" href="#laws">Laws</a></div>`; };

/* ---------- the real paper: photos drawn on the page, only to look at ---------- */
function view(x) {
  const d = document.createElement('dialog'), no = e => e.preventDefault(); d.className = 'rpaper'; d.setAttribute('aria-label', `The original paper, ${x.t}`);
  d.innerHTML = `<header><h2>${x.t}<small>Dr Mohamed Mounir</small></h2><button type="button" class="alt" data-close>Close</button></header>${Array.from({ length: x.pages }, (_, i) => `<canvas role="img" aria-label="Page ${i + 1}" width="1062" height="1500"></canvas><p class="src">Page ${i + 1} of ${x.pages}</p>`).join('')}`;
  d.addEventListener('contextmenu', no); d.addEventListener('dragstart', no); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); d.addEventListener('close', () => d.remove());
  document.body.append(d); d.showModal(); d.scrollTop = 0;
  $$('canvas', d).forEach((cv, i) => { const m = new Image(); m.onload = () => { cv.width = m.naturalWidth; cv.height = m.naturalHeight; cv.getContext('2d').drawImage(m, 0, 0); }; m.onerror = () => { cv.nextElementSibling.textContent = 'The photo did not load. Check the internet and open it again.'; }; m.src = `../exams/measure-${x.id}-${i + 1}.webp`; });
}

/* ---------- show a page ---------- */
const PAGES = { home, real, came, predicted, laws, sheets, quiz }; let now = 'home';
const deck = document.createElement('div'); deck.className = 'deck'; deck.innerHTML = '<canvas aria-hidden="true"></canvas>'; $('#main').append(deck);
const band = Pins(deck.firstChild, { band: 1, high: 1, pitch: 52, center: () => [0, .02, .96, .84] });
/* long formulas: first a little smaller, then that line scrolls by itself */
function fit(root = document) {
  $$('li.full', root).forEach(l => l.classList.remove('full'));
  $$('.eq', root).forEach(e => { const k = e.firstElementChild; if (!k || !e.clientWidth) return; k.style.fontSize = ''; const c = getComputedStyle(e), wide = () => e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), li = e.closest('li'); let W = wide(); if (k.scrollWidth > W && li?.nextElementSibling?.matches('.why')) { li.classList.add('full'); W = wide(); }
    const r = W / k.scrollWidth; if (r < 1) k.style.fontSize = Math.max(.68, r * .985) + 'em'; e.classList.toggle('long', k.scrollWidth > W + 1); });
  $$('.im', root).forEach(e => { e.style.fontSize = ''; e.classList.remove('long'); const w = e.parentElement.closest('p,li,td,h2,h3,button,label,span:not(.im),div')?.clientWidth || 0, n = e.firstElementChild?.getBoundingClientRect().width || 0; if (w && n > w) { e.style.fontSize = Math.max(.68, w / n * .97) + 'em'; if (e.firstElementChild.getBoundingClientRect().width > w + 1) e.classList.add('long'); } });
}
function side(id) {
  const cur = id.startsWith('real') ? 'real' : id, at = x => x ? ' aria-current="page"' : '', more = TOP.map(([k, t]) => `<a href="#${k}"${at(k === cur)}>${t}</a>`).join('');
  $('#side').innerHTML = LESSONS.map(l => `<a href="#${l.id}"${at(l.id === cur)}><span>${l.n}. ${l.t}</span><b>${pct(inLes(l.id))}%</b></a>`).join('') + `<div class="more">${more}</div>`; $('.links').innerHTML = more;
}
function show(keep) {
  let id = location.hash.slice(1) || 'home', jump = '';
  if (id === 'q') { history.replaceState(null, '', '#' + now); $('#q')?.scrollIntoView(); return; }
  if (id.startsWith('go-') && BANK[id.slice(3)]) { jump = id.slice(3); id = BANK[jump].les; if (S.only === 'ex' && !times(jump)) S.only = 'all'; }
  const x = EXAMS.find(e => 'real-' + e.id === id); if (!x && !LES[id] && !PAGES[id]) id = id.startsWith('real') ? 'real' : 'home'; now = id;
  if (LES[id]) { S.last = id; save(); }
  const m = $('#main'); m.innerHTML = `<div class="in">${x ? paper(x) : LES[id] ? lesson(LES[id]) : PAGES[id]()}</div>`;
  const pin = LES[id]?.pin || (id === 'home' || id === 'real' ? 'measure' : ''); if (pin && band.ok) { deck.classList.toggle('tall', id === 'home'); $('.in', m).prepend(deck); band.show(pin); }
  side(id); shut(); fit(m); if (jump) { const e = $('#i-' + jump); e.classList.add('hit'); e.scrollIntoView(); } else if (keep !== true) scrollTo(0, 0);
}
const shut = () => { document.body.classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const D = b.dataset, c = b.closest('[data-q]');
  if (b.id === 'menu') { const o = document.body.classList.toggle('open'); b.setAttribute('aria-expanded', o); }
  else if (b.id === 'look') { STUDY.next(); STUDY.look($('#look')); band.look(); }
  else if (c && D.k === 'check') check(c);
  else if (c && D.k === 'next') reveal(c); else if (c && D.k === 'all') reveal(c, true);
  else if (c && D.k) { const id = c.dataset.q; if (D.k !== 'hide') { mark(id, D.k === 'yes' ? 1 : 0); if (D.k === 'yes') band.wave?.(0, 0, 1.2); } $('.sol', c).replaceChildren(); $('.btns', c).innerHTML = btns(BANK[id]); $('.msg', c).textContent = ''; if (c.getBoundingClientRect().top < 60) c.scrollIntoView(); }
  else if (D.only) { S.only = D.only; save(); show(true); $('#q').scrollIntoView(); }
  else if (D.view) view(EXAMS.find(x => x.id === D.view));
  else if (D.z) { Z.p[D.z] = +D.v; const n = Object.keys(Z.p).length; if (n === 10) { S.best = Math.max(S.best ?? 0, Z.L.filter((x, i) => x.o[Z.p[i]] === x.a).length); save(); show(); } else { const x = Z.L[D.z]; $$('button', b.parentElement).forEach(o => { o.disabled = true; o.classList.toggle('right', x.o[o.dataset.v] === x.a); o.classList.toggle('wrong', o === b && x.o[D.v] !== x.a); }); } }
  else if ('new' in D) { newQuiz(); show(); }
});
document.addEventListener('input', e => { const c = e.target.matches?.('[data-b]') && e.target.closest('[data-q]'); if (!c) return; e.target.parentElement.classList.remove('right', 'wrong'); S.a[c.dataset.q] = typed(c); save(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches?.('[data-b]')) { e.preventDefault(); check(e.target.closest('[data-q]')); } if (e.key === 'Escape') shut(); });
$('#main').addEventListener('click', () => { if (document.body.classList.contains('open')) shut(); });
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => fit($('#main')), 150); }); document.fonts?.ready.then(() => fit($('#main')));
addEventListener('hashchange', () => show()); STUDY.look($('#look')); show(); tell();
}
