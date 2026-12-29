/* Pages, saved progress and buttons. */
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const KEY = 'aibook';
let S = { pr: {}, gen: {}, last: '', best: {}, exam: null };   // pr[id]=1 got it / 0 not yet, gen[lesson]=[right, tried], best[quiz]=[marks, of]
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage may be off */ }
const save = () => { S.exam = exam; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage may be off */ } tell(); };
let exam = null;
const MACROS = { '\\arraystretch': '1.2' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tex = (t, block) => { try { return katex.renderToString((block ? '' : '\\displaystyle ') + t, { displayMode: !!block, macros: { ...MACROS }, throwOnError: false, strict: 'ignore' }); } catch { return `<code>${esc(t)}</code>`; } };
const M = s => String(s).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g, (m, a, b) => a ? `<div class="eq"><div>${tex(a, 1)}</div></div>` : `<span class="im">${tex(b)}</span>`);
/* a drawing that cannot be made must not break the page */
const pic = (n, st, alt) => { try { const s = Draw.svg(n, st, alt), w = / sh"/.test(s) && +s.match(/--w:(\d+)/)[1] > 385; return `<div class="dw">${s}</div>${w ? '<small class="swipe">Swipe the drawing sideways to see all of it</small>' : ''}`; } catch (e) { console.error(e.message); return ''; } };
const bos = t => { try { return Draw.boards(t); } catch (e) { console.error(e.message); return ''; } };
const cols = h => h.replace(/^\|\|\s*/, '').split(/\s\|\s?/).map(c => { const m = c.trim().match(/^(.*?)(?::([\d.]+))?$/); return [m[1].trim(), +(m[2] || 1)]; });
const cell = t => M(t.trim()).replace(/(^|[^\w>&;])-(?=\d)/g, '$1−') || '&nbsp;';
const row = t => {                                                               // "G is the goal" goes over the empty cells after it
  const c = t.split(/\s\|(?=\s|$)/).map(x => x.trim()); let n = 0; while (!c.at(-1 - n)) n++;
  const wide = n && /goal/.test(c.at(-1 - n)) ? n : 0; return c.slice(0, c.length - wide).map((x, i, a) => `<span${wide && i === a.length - 1 ? ` style="grid-column:span ${wide + 1}"` : ''}>${cell(x)}</span>`).join('');
};
/* A solution is only what you write on paper. "? " is for you, and what comes after "+++ title" is closed help: how to get it. */
const lines = s => {
  if (!Array.isArray(s)) s = s.trim().split('\n'); const cut = s.findIndex(l => l.startsWith('+++ '));
  if (cut >= 0) return lines(s.slice(0, cut)) + `<li class="help"><details class="xtra"><summary>${s[cut].slice(4)}<small>Only for you</small></summary><ol class="paper">${lines(s.slice(cut + 1))}</ol></details></li>`;
  let g = 'minmax(0,1fr)'; const L = (Array.isArray(s) ? s : s.trim().split('\n')).map(l => l.trim()).filter(Boolean);
  return L.map((l, i) => {
    const rest = l.slice(2).trim(), more = () => { let k = i + 1; while (L[k]?.startsWith('? ')) k++; return /^\|(?!\|)/.test(L[k] || ''); };
    if (l.startsWith('? ')) return STUDY.why(M(rest));
    if (l.startsWith('! ')) return `<li class="fin"><div>${M(rest)}</div></li>`;
    if (l.startsWith('= ')) return `<li><div class="eq"><div>${tex(rest, 1)}</div></div></li>`;
    if (l.startsWith('% ')) return `<li class="pic">${bos(rest)}</li>`;
    if (l.startsWith('@@ ')) { const [n, ...q] = l.slice(3).trim().split(' '); return `<li class="live" data-live="${n}" data-s="${esc(q.join(' '))}">${pic(n, q.join(' '))}<small>Only for you: tap a row to see it on the drawing</small></li>`; }
    if (l.startsWith('@ ')) { const [n, ...q] = rest.split(' '); return `<li class="pic">${pic(n, q.join(' '), 'The drawing at this step')}</li>`; }
    if (l.startsWith('||')) { const c = cols(l); g = c.map(x => `minmax(0,${x[1]}fr)`).join(' '); return `<li class="tr th" style="--g:${g}">${c.map(x => `<span>${M(x[0])}</span>`).join('')}</li>`; }
    if (l.startsWith('|')) { const [t, st] = l.slice(1).split(/\s~\s/); return `<li class="tr${more() ? '' : ' end'}" style="--g:${g}"${st ? ` data-s="${esc(st.trim())}"` : ''}>${row(t)}</li>`; }
    return `<li class="ln">${M(l)}</li>`;
  }).join('');
};
function lit(li) {                                                               // the drawing on top follows this row
  const ol = li.closest('ol'); let b = li; while (b && !b.matches('.live')) b = b.previousElementSibling; if (!b) return;
  ol.querySelectorAll('.tr.sel').forEach(x => x.classList.remove('sel')); li.classList.add('sel'); b.firstElementChild.outerHTML = pic(b.dataset.live, li.dataset.s);
}

const LES = Object.fromEntries(LESSONS.map(l => [l.id, l])), ITEMS = {};
LESSONS.forEach(l => l.body.forEach(b => { if (b.k) ITEMS[b.id] = { ...b, les: l.id }; }));
/* In a lesson these are solved examples and the drawing starts the solution. When the solution is hidden (quiz, final) the question must show it. */
Object.entries({ 'sp-rom': 'sp-rom', 'sp-tree': 'sp-rom', 'bk-57': 'bk-g', 'mm-5': 'g5', 'mm-6': 'g6', 'mm-9': 'g9', 'ab-13': 'g13', 'ab-12': 'g12' }).forEach(([id, n]) => { ITEMS[id].fig = n; });
ITEMS['sp-8p'].q += '<figure data-board="724/5_6/831;Start | _12/345/678;Goal"></figure>';
XQ.forEach(b => { if (b.k) ITEMS[b.id] = { ...b, real: 1, src: 'Final exam: ' + EXAMS.filter(x => x.q.some(g => g.slice(2).some(q => q[1] === b.id))).map(x => x.t).join(', ') }; });   // the real exams do not count in the percentages
const GRP = id => MAIN.find(g => id in g.in);
const prs = l => l.body.filter(b => b.k === 'pr' || b.k === 'ex');                // every example and question of your files
const gitems = g => Object.keys(g.in).flatMap(id => prs(LES[id]));
const count = p => ({ done: p.filter(b => S.pr[b.id] === 1).length, total: p.length });
const score = g => STUDY.pct(count(gitems(g)));
function tell() {                                                                // what the home page shows for this subject
  STUDY.report('ai', { ...count(LESSONS.flatMap(prs)), last: LES[S.last] ? S.last : '', lastT: LES[S.last] ? GRP(S.last).t : '' });
}
function mark(id, v) {                                                           // 1 got it, 0 not yet, null no mark
  const g = GRP(ITEMS[id].les), was = S.pr[id], b4 = score(g);
  if (v === null) delete S.pr[id]; else S.pr[id] = v; save();
  if (v !== 1 || was === 1) return;
  band.wave(0, 0, 1.3); if (b4 < 100 && score(g) === 100) STUDY.toast(`${g.t}: 100%`);
}
const TOP = [['final', 'Final: solving only'], ['real', 'Real exams'], ['quiz', 'Quizzes'], ['revision', 'Revision sheet'], ['slide-mistakes', 'Slide mistakes']];
const MORE = [['sheets', 'Find by sheet or lecture'], ['my-mistakes', 'My mistakes']];
const plain = s => s.replace(/\$[^$]*\$/g, '').trim();

/* ---------- side list ---------- */
const at = (id, cur) => cur === id ? ' aria-current="page"' : '';
function side(cur) {
  if (cur.startsWith('real')) cur = 'real'; if (cur.startsWith('final')) cur = 'final';
  const G = LES[cur] && GRP(cur), more = TOP.map(([id, t]) => `<a href="#${id}"${at(id, cur)}>${t}</a>`).join('');
  $('#side').innerHTML = MAIN.map(g => `<a href="#${Object.keys(g.in)[0]}"${G === g ? ' aria-current="page"' : ''}><span>${g.t}</span><b>${score(g)}%</b></a>`).join('') + `<div class="more">${more}</div>`;
  $('.links').innerHTML = more;
}

/* ---------- pieces ---------- */
const fig = b => b.fig ? `<figure>${pic(...(([n, ...q]) => [n, q.join(' ')])(b.fig.split(' ')), 'Drawing of this question')}</figure>` : '';
const paper = s => `<div class="sbox"><div class="st">Solution<span></span></div><ol class="paper">${lines(s)}</ol></div>`;
const card = (b, attr, right, body) => `<article class="item" ${attr}><div class="t"><h3>${M(b.t)}</h3><p class="src">${right}</p></div><div class="b"><p class="q">${M(b.q)}</p>${fig(b)}${body}</div></article>`;
const got1 = b => S.pr[b.id] === 1;
const exHTML = b => card(b, `id="i-${b.id}"`, b.src, paper(b.sol) + `<div class="btns"><button type="button" class="${got1(b) ? '' : 'alt'}" data-ok="${b.id}" aria-pressed="${got1(b)}">${got1(b) ? 'Got it' : 'I got it'}</button></div>`);
const prHTML = b => card(b, `id="i-${b.id}" data-pr="${b.id}"`, `${b.src}${S.pr[b.id] === 1 ? ' <b class="ok">Got it</b>' : S.pr[b.id] === 0 ? ' <b class="no">Not yet</b>' : ''}`,
  `<div class="sol"></div><div class="btns"><button type="button" data-a="next">Show next line</button><button type="button" data-a="all" class="alt">Show the solution</button></div>`);
function genHTML(id, t) {
  return `<section class="gen" data-gen="${id}"><div class="t"><h2>${t}</h2><p class="src">New numbers every time</p></div><div class="b gb"></div></section>`;
}
const inp = (id, l, k, i, hint) => `<div class="fld${k === 'e' ? ' eqf' : ''}" data-${k}="${i}"><label for="${id}">${M(l)}</label><input type="text" id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"${hint ? ` placeholder="${hint}"` : ''}><span class="read" aria-live="polite"></span></div>`;
function fillGen(box, id) {
  const p = GENS[id](); box._p = p; box._done = false; Object.assign(DRAW, p.draw || {});
  $('.gb', box).innerHTML = `<p class="q">${M(p.q)}</p>${p.fig ? `<figure>${pic(p.fig)}</figure>` : p.board ? `<figure>${bos(p.board)}</figure>` : ''}`
    + p.f.map((f, i) => f.t === 'pick' ? `<div class="fld" data-f="${i}"><p style="margin:0 0 6px">${M(f.l)}</p><div class="pick">${f.o.map((o, n) => `<button type="button" data-pick="${n}" aria-pressed="false">${o}</button>`).join('')}</div></div>` : inp(`${id}-${i}`, f.l, 'f', i, f.t === 'order' ? 'A B C' : '')).join('')
    + `<p class="msg" role="status"></p><div class="btns"><button type="button" data-g="check">Check my answer</button><button type="button" data-g="sol" class="alt">Show the solution</button><button type="button" data-g="new" class="alt">Another question</button></div><div class="sol"></div>`;
  fit(box);
}
/* the practice makers write how to get it. Here it becomes what you write, with the rest closed under it */
function exact(id, s, fig) {
  s = [...s]; const e = s.findLastIndex(l => l.startsWith('! ')), end = [s[e], ...s.slice(e + 1)];
  if (id === 'puzzle') { const k = s.indexOf('<b>The finished drawing:</b>'); return [s[k + 1], ...end, '+++ How to draw it, step by step', ...s.slice(0, k)]; }
  if (id === 'minimax' || id === 'alphabeta') { const st = s.findLast(l => /^\|(?!\|)/.test(l)).split(/\s~\s/)[1].replace(/cur=\S+/, ''); return [`@ ${fig} ${st}`, ...end, '+++ How to fill it, step by step', ...s.slice(0, e)]; }
  const k = s.findIndex(l => /^(Path: go back|Go back) from/.test(l)); if (k < 0) return s;
  const w = s.slice(k, e).map(l => l.replace(/^\? /, '')), n = s[e + 1]?.startsWith('? ') ? s[e + 1].slice(2) : ''; return [...s.slice(0, k), s[e], '? ' + [...w, n].filter(Boolean).join('<br>'), ...s.slice(e + (n ? 2 : 1))];
}
const clean = v => v.toUpperCase().replace(/[^A-Z0-9]/g, '');                      // A -> B -> C, "a b c" and ABC are the same
const right = (f, v) => { if (!v.trim()) return null; if (f.t === 'num') { const n = parseFloat(v.replace(/[−–]/g, '-').replace(/[^\d.-]/g, '')); return isFinite(n) ? n === f.a : null; } return clean(v) === clean(String(f.a)); };
const answers = box => $$('[data-f]', box).map(el => { const f = box._p.f[el.dataset.f]; if (f.t === 'pick') { const b = $('[aria-pressed=true]', el); return { el, v: b ? +b.dataset.pick === f.a : null }; } const v = $('input', el).value; return { el, v: right(f, v), raw: v }; });

/* quick questions */
const qzHTML = b => `<section class="item qz${b.def ? ' df' : ''}" data-qz="${b.id}"><div class="t"><h2>${b.t}</h2><p class="src">${b.src}</p></div><ol>${b.list.map((x, i) => { const o = b.qz === 'tf' ? ['True', 'False'] : b.qz === 'mc' ? x[1] : null; return `<li data-i="${i}"><b>${i + 1}.</b> ${M(x[0])}${o ? `<div class="op4">${o.map((t, n) => `<button type="button" data-o="${n}">${M(t)}</button>`).join('')}</div><p class="ans" role="status" hidden></p>` : ` <br><button type="button" class="alt sh" data-sh>Show</button>`}</li>`; }).join('')}</ol></section>`;
const QZ = {}; LESSONS.forEach(l => l.body.forEach(b => { if (b.qz) QZ[b.id] = b; }));

/* ---------- pages ---------- */
const home = () => {
  const cur = LES[S.last] && GRP(S.last), g = cur || MAIN.find(x => score(x) < 100) || MAIN[0], to = cur ? S.last : Object.keys(g.in)[0], c = count(LESSONS.flatMap(prs));
  return `<div class="in"><h1>Artificial Intelligence</h1><p class="lead"><b>${STUDY.pct(c)}%</b> ${c.done} of ${c.total} questions</p>
  <div class="btns"><a class="btn" href="#${to}">${cur ? 'Continue' : 'Start'}</a><a class="btn" href="#final">Final: solving only</a><a class="btn alt" href="#real">Real exams</a><a class="btn alt" href="#quiz">Quizzes</a><a class="btn alt" href="#random">Random question</a></div>
  <ol class="rows">${MAIN.map(x => `<li><a href="#${Object.keys(x.in)[0]}" data-pin="${x.id}"><span>${x.t}</span><b>${score(x)}%</b></a></li>`).join('')}</ol></div>`;
};
const lesson = l => {
  const g = GRP(l.id), T = Object.entries(g.in), n = T.findIndex(([id]) => id === l.id), next = T[n + 1], after = MAIN[MAIN.indexOf(g) + 1];
  const gens = l.body.filter(x => x.gen), body = l.body.filter(x => !x.gen);
  return `<h1>${g.t}</h1><p class="src">${g.src}</p>`
    + (T.length > 1 ? `<nav class="tabs" aria-label="Parts of this lesson">${T.map(([id, t]) => `<a href="#${id}"${id === l.id ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>` : '') + `<div class="pills"></div>`
    + body.map(x => typeof x === 'string' ? M(x) : x.qz ? qzHTML(x) : x.k === 'ex' ? exHTML(x) : prHTML(x)).join('')
    + (gens.length ? `<details class="xtra gens"><summary>Extra practice with new numbers</summary><p class="src">The same kinds of questions, but the numbers are not from your files. It does not count in your percentage.</p>${gens.map(x => genHTML(x.gen, x.t)).join('')}</details>` : '')
    + `<nav class="pn" aria-label="Next">${next ? `<a class="btn" href="#${next[0]}">Next: ${next[1]}</a>` : `<a class="btn" href="#quiz-${g.id}">Quiz on this lesson</a>${after ? `<a class="btn alt" href="#${Object.keys(after.in)[0]}">Next lesson: ${after.t}</a>` : ''}`}</nav>
    <p><button type="button" class="alt" data-reset="${l.id}">Clear my marks here</button></p>`;
};
/* ---------- the final, solving only: see final.js ---------- */
const FIN = Object.fromEntries(FINAL.map(x => ['final-' + x.id, x])), fcount = x => count(x.q.map(id => ITEMS[id]));
const final = () => {
  const c = count(FINAL.flatMap(x => x.q).map(id => ITEMS[id])), row = x => { const n = fcount(x); return `<li><a href="#final-${x.id}"><span>${x.t}${x.was ? '<small>It was in the quiz</small>' : ''}</span><b>${n.done} of ${n.total}</b></a></li>`; };
  return `<h1>Final: solving only</h1><p class="lead">Only the questions you solve on paper. No definitions. <b>${c.done}</b> of ${c.total} done.</p>
  <p>The solution is exactly what you write in the exam. The “?” buttons are only for you.</p>
  <div class="btns"><a class="btn" href="#final-${(FINAL.find(x => fcount(x).done < x.q.length) || FINAL[0]).id}">${c.done ? 'Continue' : 'Start'}</a><a class="btn alt" href="#final-exam">Practice exam</a></div>
  <ol class="rows">${FINAL.map(row).join('')}<li><a href="#final-agents"><span>Agents and environments<small>Quick revision of Lectures 1 and 2</small></span><b></b></a></li></ol>`;
};
const agentsPage = () => `<h1>Agents and environments</h1><p class="lead">Lectures 1 and 2 on one page, to read once before the exam.</p>${M(AGENTS.box)}<h2>Test yourself</h2>${AGENTS.quiz.map(id => qzHTML(QZ[id])).join('')}<nav class="pn" aria-label="Next"><a class="btn" href="#final">Back to the topics</a><a class="btn alt" href="#peas">Lesson: Agents and PEAS</a><a class="btn alt" href="#env">Lesson: Environments</a></nav>`;
const finalPage = x => {
  const d = document.createElement('div'); d.innerHTML = LES[x.les].body.filter(b => typeof b === 'string').join('');
  const box = $$('.rule, .how', d).filter(e => e.matches('.how') || x.rule?.includes($('h3', e)?.textContent)).map(e => e.outerHTML).join(''), next = FINAL[FINAL.indexOf(x) + 1];
  return `<h1>${x.t}</h1><p class="src">Final: solving only${x.was ? '. It was in the quiz' : ''}</p>
  <nav class="tabs" aria-label="Topics of the final">${FINAL.map(y => `<a href="#final-${y.id}"${y === x ? ' aria-current="page"' : ''}>${y.t}</a>`).join('')}</nav><p class="lead">${M(x.say)}</p><div class="pills"></div>
  ${M(box)}<div class="warn trap"><h3>What loses marks</h3><ul>${x.trap.map(t => `<li>${M(t)}</li>`).join('')}</ul></div>
  ${x.q.map(id => prHTML(ITEMS[id])).join('')}${x.gen.map(g => genHTML(g, 'More practice: ' + LES[x.les].body.find(b => b.gen === g).t)).join('')}
  <nav class="pn" aria-label="Next">${next ? `<a class="btn" href="#final-${next.id}">Next: ${next.t}</a>` : '<a class="btn" href="#final-exam">Practice exam</a>'}<a class="btn alt" href="#${x.les}">Open the full lesson</a></nav>`;
};
/* The practice exam: one new question from every topic of the final. It is kept in S.fx, so a refresh loses nothing.
   v = the answers of every question, done = the solutions are shown, best = your best percentage */
const FX = [['back', 'backtrack'], ['blind', 'dfs', 'bfs'], ['ucs', 'ucs'], ['best', 'best'], ['puzzle', 'puzzle'], ['hill', 'hill'], ['minimax', 'minimax'], ['alphabeta', 'alphabeta']];
const fxNew = () => { S.fx = { q: FX.map(([t, ...g]) => { const id = rnd(g); return { t, g: id, p: GENS[id](), v: [] }; }), done: false, best: S.fx?.best ?? null }; save(); };
const fxOK = (f, v) => f.t === 'pick' ? v === f.a : right(f, String(v ?? '')) === true || (f.a === '' && /^(none|no|-|0)$/i.test(String(v ?? '').trim()));
const fxPart = x => x.p.f.filter((f, i) => fxOK(f, x.v[i])).length / x.p.f.length, fxScore = () => Math.round(100 * S.fx.q.reduce((a, x) => a + fxPart(x), 0) / S.fx.q.length);
const fxPage = () => {
  if (!S.fx?.q) fxNew(); const E = S.fx, D = E.done, n = D ? fxScore() : 0, weak = E.q.filter(x => fxPart(x) < 1), T = x => FIN['final-' + x.t].t;
  const fld = (x, k) => (f, i) => {
    const v = x.v[i], ok = fxOK(f, v), c = D ? (ok ? ' right' : ' wrong') : '', a = D && !ok ? `<p class="fa">Answer: <b>${f.t === 'pick' ? f.o[f.a] : f.t === 'order' ? [...String(f.a)].join(', ') || 'none' : f.a}</b></p>` : '', id = `fx-${k}-${i}`;
    return f.t === 'pick' ? `<div class="fld${c}" data-fi="${i}"><p style="margin:0 0 6px">${M(f.l)}</p><div class="pick">${f.o.map((o, m) => `<button type="button" data-fp="${m}" aria-pressed="${v === m}"${D ? ' disabled' : ''}>${o}</button>`).join('')}</div>${a}</div>`
      : `<div class="fld${c}" data-fi="${i}"><label for="${id}">${M(f.l)}</label><input type="text" id="${id}" value="${esc(String(v ?? ''))}" autocomplete="off" autocapitalize="off" spellcheck="false"${f.t === 'order' ? ' placeholder="A B C"' : ''}${D ? ' readonly' : ''}>${a}</div>`;
  };
  const Q = (x, k) => {
    const p = x.p, g = fxPart(x); Object.assign(DRAW, p.draw || {});
    return `<article class="item" data-fx="${k}"><div class="t"><h2>Question ${k + 1}</h2><p class="src">${T(x)}${D ? (g === 1 ? ' <b class="ok">all right</b>' : ` <b class="no">${p.f.filter((f, i) => fxOK(f, x.v[i])).length} of ${p.f.length} right</b>`) : ''}</p></div><div class="b"><p class="q">${M(p.q)}</p><figure>${p.fig ? pic(p.fig) : bos(p.board)}</figure>${p.f.map(fld(x, k)).join('')}${D ? paper(exact(x.g, p.s, p.fig)) + (g < 1 ? `<div class="btns"><a class="btn alt" href="#final-${x.t}">Study ${T(x)} again</a></div>` : '') : ''}</div></article>`;
  };
  return `<h1>Practice exam</h1>${D ? `<p class="score" role="status"><b>${n}%</b> ${n > 75 ? 'You are above 75%' : 'Aim for more than 75%'}</p>${weak.length ? `<p>Study again: ${weak.map(x => `<a href="#final-${x.t}">${T(x)}</a>`).join(', ')}.</p>` : '<p>Everything is right.</p>'}`
    : `<p class="lead">One new question from every topic. Solve on paper, then type only the results.</p>${E.best !== null ? `<p class="src">Your best: ${E.best}%</p>` : ''}`}
  ${E.q.map(Q).join('')}<div class="btns">${D ? '<button type="button" data-fxa="new">New practice exam</button>' : '<button type="button" data-fxa="done">Finish and show the solutions</button><button type="button" class="alt" data-fxa="new">Change the questions</button>'}<a class="btn alt" href="#final">Back to the topics</a></div>`;
};
document.addEventListener('input', e => { const q = e.target.closest('[data-fx]'); if (q) { S.fx.q[q.dataset.fx].v[e.target.closest('[data-fi]').dataset.fi] = e.target.value; save(); } });
document.addEventListener('click', e => {
  const b = e.target.closest('button[data-fp],button[data-fxa]'); if (!b) return; const D = b.dataset;
  if (D.fp) { S.fx.q[b.closest('[data-fx]').dataset.fx].v[b.closest('[data-fi]').dataset.fi] = +D.fp; save(); $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
  if (D.fxa === 'done') { S.fx.done = true; S.fx.best = Math.max(S.fx.best ?? 0, fxScore()); save(); } else fxNew(); show();
});
const srcKeys = () => {
  const g = {};
  [...Object.values(ITEMS), ...Object.values(QZ).map(b => ({ src: b.src, q0: 1 }))].forEach(b => { const t = b.src.match(/(Lecture|Sheet) \d+( & \d+)?/g) || []; [...new Set(t)].forEach(k => { g[k] ||= []; if (!b.q0) g[k].push(b); }); });
  return Object.entries(g).sort(([a], [b]) => { const f = s => (s[0] === 'L') * 100 + parseInt(s.match(/\d+/)[0]); return f(a) - f(b); });
};
const ref = (b, k) => { const m = b.src.split(/, (?=Lecture|Sheet)/).find(s => s.startsWith(k)); return m && m !== k ? m.slice(k.length).replace(/^[,\s]+/, '') : ''; };
const quickOf = k => LESSONS.flatMap(l => l.body.filter(b => b.qz && b.src.split(/, (?=Lecture|Sheet)/).some(s => s === k || s.startsWith(k + ','))).map(b => `<a class="row" href="#${l.id}"><span><small>${b.def ? 'Definitions' : 'Quick questions'}</small>${b.t}</span></a>`)).join('');
const sheets = () => {
  return `<h1>Find by sheet or lecture</h1><p>Tap a question to open its solution. Lectures 3 and 7 are not in this book yet.</p>` + srcKeys().map(([k, v]) => {
    if (k.startsWith('Sheet')) v = [...v].sort((a, b) => ref(a, k).localeCompare(ref(b, k), 'en', { numeric: true }));
    return `<details class="xtra"><summary>${k}</summary>${quickOf(k)}${v.map(b => `<a class="row" href="#go-${b.id}"><span>${ref(b, k) ? `<small>${ref(b, k)}</small>` : ''}${b.t}</span></a>`).join('')}</details>`;
  }).join('');
};
const slide = () => `<h1>Mistakes in the slides</h1><p>These lines in your files are wrong or do not match the drawing next to them.</p>` + FIXES.map(f => `<article class="item"><div class="t"><h3>${f[1]}</h3><a href="#${f[0]}">Open the lesson</a></div><div class="b"><p><b class="no">Written:</b> ${M(f[2])}</p><p><b class="ok">Correct:</b> ${M(f[3])}</p></div></article>`).join('')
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
const DEFQ = {}; LESSONS.forEach(l => l.body.forEach(b => { if (b.def && b.qz === 'fill') b.list.forEach((x, i) => { DEFQ[`${b.id}:${i}`] = { t: '', q: x[0], sol: '! ' + x[1], src: b.src, les: l.id }; }); }));
const QK = Object.values(QZ).filter(b => b.qz === 'tf' || b.qz === 'mc').map(b => b.id), lesOf = {}; LESSONS.forEach(l => l.body.forEach(b => { if (b.qz) lesOf[b.id] = l.id; }));
XQ.forEach(b => { if (b.qz) QZ[b.id] = b; });                                    // after QK, so the quizzes do not take them
const part = (...ls) => rnd(ls.flatMap(l => prs(LES[l])).map(b => b.id));
const quick = (n, g) => shuf(QK.filter(q => !g || lesOf[q] in g.in).flatMap(q => QZ[q].list.map((_, i) => [q, i]))).slice(0, n);
const defs = g => Object.keys(DEFQ).filter(k => DEFQ[k].les in g.in);
const mix = g => { const q = quick(5, g), n = Math.min(5, gitems(g).length); return { qk: q, wr: [...some(g, q.length ? 4 : n), ...shuf(defs(g)).slice(0, n < 5 ? 3 : 0)] }; };
const QUIZ = [
  { id: 'full', t: 'Full quiz', d: 'Ten quick questions and one question from every lesson', ids: () => ({ qk: quick(10), wr: MAIN.slice(1).map(g => part(...Object.keys(g.in))) }) },
  { id: 'final', t: 'Final: solving only', d: 'Best-first, 8-puzzle and three more, no definitions', ids: () => ({ wr: [...FINAL.filter(x => x.was), ...shuf(FINAL.filter(x => !x.was)).slice(0, 3)].sort((a, b) => FINAL.indexOf(a) - FINAL.indexOf(b)).map(x => rnd(x.q)) }) },
  { id: 'words', t: 'Definitions quiz', d: 'Eight definitions from the lectures', ids: () => ({ wr: shuf(Object.keys(DEFQ)).slice(0, 8) }) },
  ...MAIN.map(g => ({ id: g.id, t: g.t, d: `Questions from ${g.src}`, ids: () => mix(g) })),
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
  const quick = x.qk.length ? `<section class="item qz"><div class="t"><h3>Quick questions</h3><p class="src">1 mark each</p></div><ol>${x.qk.map(([q, i], k) => { const b = QZ[q], e = b.list[i], a = keyOK(q, i), o = b.qz === 'tf' ? ['True', 'False'] : e[1]; return `<li><b>${k + 1}.</b> ${M(e[0])}<div class="op4">${o.map((s, m) => `<button type="button" data-qk="${k}:${m}"${x.done ? ` disabled class="${m === a ? 'right' : x.qa[k] === m ? 'wrong' : ''}"` : ` aria-pressed="${x.qa[k] === m}"`}>${M(s)}</button>`).join('')}</div></li>`; }).join('')}</ol></section>` : '';
  return `<h1>${Q.t}</h1>${vs}${x.done ? `<p class="score" role="status"><b>${n}</b> of ${t}${left ? ` so far. ${left} still to mark` : ''}</p>` : `<p class="src">${t} marks. Solve on paper first.</p>`}${quick}
  ${x.wr.map((id, i) => { const b = itemOf(id), m = top(id); return `<article class="item"><div class="t"><h3>Question ${i + 1}</h3><p class="src">${x.done ? `${b.src}. <a href="#${b.les}">Open the lesson</a>` : `${m} marks`}</p></div><div class="b"><p class="q">${b.t.includes('$') ? M(b.t) + '<br>' : ''}${M(b.q)}</p>${fig(b)}${x.done ? `${paper(b.sol)}<fieldset class="mk"><legend>Marks out of ${m}</legend>${Array.from({ length: m + 1 }, (_, k) => `<button type="button" class="alt" data-mk="${i}:${k}" aria-pressed="${x.m[i] === k}">${k}</button>`).join('')}</fieldset>` : ''}</div></article>`; }).join('')}
  <div class="btns">${x.done ? `${full() ? '<button type="button" data-x="send">Challenge a friend</button>' : ''}<button type="button" class="alt" data-x="again">New questions</button>` : '<button type="button" data-x="done">Finish and show the solutions</button>'}<button type="button" class="alt" data-x="quit">All quizzes</button></div>`;
};
let one = '';
const random = () => {
  const all = Object.values(ITEMS).filter(b => b.k === 'pr' && !b.real), rest = all.filter(b => S.pr[b.id] !== 1 && b.id !== one), b = rnd(rest.length ? rest : all); one = b.id;
  return `<h1>Random question</h1><p class="src">${GRP(b.les).t}</p>${prHTML(b)}<div class="btns"><button type="button" data-x="rand">Another one</button><a class="btn alt" href="#${b.les}">Open the lesson</a></div>`;
};
const useful = () => `<h2 style="margin-top:34px">Also useful</h2><div class="btns">${MORE.map(([id, t]) => `<a class="btn alt" href="#${id}">${t}</a>`).join('')}</div>`;
const revision = () => `<h1>Revision sheet</h1><p>The steps and the words to remember, in the order of the lessons.</p>` + FORMULAS.map(f => `<section class="rv"><h2><a href="#${f[0]}">${f[1]}</a></h2>${M(f[2])}</section>`).join('') + useful();

/* ---------- real exams, see ../exam.js ---------- */
const EX = EXAM({ S, save, M, tex, ITEMS, QZ, mark, show: () => show(), qzHTML, fig });

/* ---------- show a page ---------- */
/* Long formulas: first make them a little smaller, then let that line scroll by itself. */
function fit(root = document) {
  $$('li.full', root).forEach(l => l.classList.remove('full'));
  $$('.eq', root).forEach(e => { const k = e.firstElementChild; if (!k || !e.clientWidth) return; k.style.fontSize = ''; const c = getComputedStyle(e), wide = () => e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), li = e.closest('li'); let W = wide(); if (k.scrollWidth > W && li?.nextElementSibling?.matches('.why')) { li.classList.add('full'); W = wide(); }      // a long line keeps its full width, its Why button goes below
    const r = W / k.scrollWidth; if (r < 1) k.style.fontSize = Math.max(.68, r * .985) + 'em'; e.classList.toggle('long', k.scrollWidth > W + 1); });
  $$('.im', root).forEach(e => { e.style.fontSize = ''; e.classList.remove('long'); const w = e.parentElement.closest('p,li,td,h2,h3,button,label,legend,summary,span:not(.im),div')?.clientWidth || 0; const n = e.firstElementChild?.getBoundingClientRect().width || 0; if (w && n > w) { e.style.fontSize = Math.max(.68, w / n * .97) + 'em'; if (e.firstElementChild.getBoundingClientRect().width > w + 1) e.classList.add('long'); } });
}
const PAGES = { home, final, 'final-exam': fxPage, 'final-agents': agentsPage, ...Object.fromEntries(Object.entries(FIN).map(([id, x]) => [id, () => finalPage(x)])), real: EX.list, revision, sheets, 'slide-mistakes': slide, 'my-mistakes': mine, quiz: quizzes, random };
/* the pins at the top of a page. They take the shape of the lesson, or your percentage */
const deck = document.createElement('div'); deck.className = 'deck'; deck.innerHTML = '<canvas aria-hidden="true"></canvas>';
$('#main').append(deck); const band = Pins(deck.firstChild, { band: 1, high: 1, pitch: 52, center: () => [0, .02, .96, .84] });
function bandTo(id, m) {
  const pc = exam && id === 'quiz' && full() ? Math.round(100 * got(exam) / total(exam)) + '%' : '', n = LES[id] ? GRP(id).id : id === 'home' || id === 'real' ? 'ai' : id === 'quiz' && exam ? pc || (MAIN.some(g => g.id === exam.q) ? exam.q : 'ai') : '';
  if (!n || !band.ok) return; deck.classList.toggle('tall', id === 'home'); $('.in', m).prepend(deck); band.show(n);
}
document.addEventListener('pointerover', e => { const a = e.target.closest?.('[data-pin]'); if (a && e.pointerType === 'mouse') band.show(a.dataset.pin); });
document.addEventListener('focusin', e => { const a = e.target.closest?.('[data-pin]'); if (a) band.show(a.dataset.pin); });
function show(keep) {
  let id = location.hash.slice(1) || 'home', jump = null;
  if (id.startsWith('go-') && ITEMS[id.slice(3)]) { jump = id.slice(3); id = ITEMS[jump].real ? 'real-' + EX.came(jump)[0].id : ITEMS[jump].les; }
  if (id === 'mock-exam') id = 'quiz';
  if (id.startsWith('quiz-') || id.startsWith('vs~')) { const q = id.slice(5); if (id[0] === 'v') challenge(decodeURIComponent(id)); else if (QUIZ.some(x => x.id === q) && (exam?.q !== q || exam.done)) exam = newExam(q); id = 'quiz'; history.replaceState(null, '', '#quiz'); save(); }
  const X = EX.find(id); EX.close();
  if (!X && !PAGES[id] && !LES[id]) id = id.startsWith('real') ? 'real' : 'home';
  if (LES[id]) { S.last = id; save(); }
  const m = $('#main'); m.innerHTML = id === 'home' ? home() : `<div class="in">${X ? EX.page(X) : PAGES[id] ? PAGES[id]() : lesson(LES[id])}</div>`;
  $$('[data-draw]', m).forEach(e => { const [n, ...q] = e.dataset.draw.trim().split(' '); e.insertAdjacentHTML('afterbegin', pic(n, q.join(' '))); }); $$('[data-board]', m).forEach(e => e.insertAdjacentHTML('afterbegin', bos(e.dataset.board.replace(/^%\s*/, ''))));
  $$('[data-gen]', m).forEach(b => fillGen(b, b.dataset.gen));
  const P = $('.pills', m);                                        // jump buttons to the parts of this lesson
  if (P && X) { const T = $$('.xq', m); P.innerHTML = T.map((e, i) => `<button type="button" data-to="${i}">${e.textContent.split(',')[0]}</button>`).join(''); P._t = T; }
  else if (P) { const T = [['.rule:not(.eg)', 'Rules'], ['.how', 'How to solve'], ['.eg', 'Example'], ['.trap', 'What loses marks'], ['.item[id]:not([data-pr])', 'Solved examples'], ['[data-pr]', 'Questions'], ['.in > .gen', 'More practice'], ['.qz:not(.df)', 'Quick questions'], ['.df', 'Definitions']].filter(([q]) => $(q, m)); P.innerHTML = T.map(([q, t], i) => `<button type="button" data-to="${i}">${t}</button>`).join(''); P._t = T.map(([q]) => $(q, m)); }
  bandTo(id, m); side(id); closeMenu(); fit(m);
  if (jump) { const e = $('#i-' + jump); e.classList.add('hit'); e.scrollIntoView(); if (ITEMS[jump].k === 'pr') reveal(e, true); }
  else if (!keep) { scrollTo(0, 0); }
  if (X) EX.ready(m);
}
const closeMenu = () => { document.body.classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
function reveal(card, all) {
  const b = ITEMS[card.dataset.pr], sol = $('.sol', card);
  if (!sol.firstChild) { sol.innerHTML = paper(b.sol); $$('li:not(.help, .help *)', sol).forEach(l => { l.hidden = true; }); }
  for (const l of $$('li[hidden]', sol)) { l.hidden = false; if (!all && !l.matches('.say,.pic,.live,.th,.why')) { const w = l.nextElementSibling; if (w?.matches('.why')) w.hidden = false; break; } }
  const now = $$('.tr[data-s]:not([hidden], .help *)', sol).at(-1); if (now && !all) lit(now);
  const L = $$('li:not(.why,.live,.th,.help,.help *)', sol), N = L.filter(l => !l.hidden).length; $('.st span', sol).textContent = N < L.length ? `line ${N} of ${L.length}` : '';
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
    else { if (D.a !== 'hide') { (EX.on(card.dataset.pr) ? EX.set : mark)(card.dataset.pr, D.a === 'got' ? 1 : 0); side(location.hash.slice(1).replace(/^go-.*/, m => ITEMS[m.slice(3)]?.real ? 'real' : ITEMS[m.slice(3)]?.les) || 'home'); }
      const t = document.createElement('div'); t.innerHTML = EX.on(card.dataset.pr) ? EX.card(card.dataset.pr) : prHTML(ITEMS[card.dataset.pr]); const n = t.firstElementChild, y = card.getBoundingClientRect().top; card.replaceWith(n); if (EX.on(card.dataset.pr)) EX.look(n); fit(n); if (y < 60) n.scrollIntoView(); }
  } else if (D.g && box) {
    const p = box._p, id = box.dataset.gen, msg = $('.msg', box);
    if (D.g === 'new') { fillGen(box, id); return; }
    if (D.g === 'sol') { $('.sol', box).innerHTML = paper(exact(id, Array.isArray(p.s) ? p.s : p.s.trim().split('\n'), p.fig)); box._done = true; b.hidden = true; fit(box); return; }
    const r = answers(box); r.forEach(x => { x.el.classList.toggle('right', x.v === true); x.el.classList.toggle('wrong', x.v === false); });
    const bad = r.filter(x => x.v === false).length, none = r.filter(x => x.v === null), good = !bad && !none.length;
    msg.className = 'msg ' + (good ? 'ok' : bad ? 'no' : ''); msg.textContent = good ? 'Right.' : bad ? 'Not right yet. Look at the red ones.' : none.some(x => x.raw?.trim()) ? 'I cannot read one of the numbers.' : r.some(x => x.v) ? 'Good so far. Fill in the rest.' : 'Fill in your answer first.';
    if (!box._done && (good || bad)) { const g = S.gen[id] || [0, 0]; S.gen[id] = [g[0] + (good ? 1 : 0), g[1] + 1]; save(); if (good) { box._done = true; side(location.hash.slice(1)); } }
  }
  else if (D.pick) { $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); b.closest('.fld').classList.remove('right', 'wrong'); }
  else if (D.o || 'sh' in D) {
    const li = b.closest('li'), Q = QZ[b.closest('[data-qz]').dataset.qz], x = Q.list[li.dataset.i];
    if ('sh' in D) { const t = document.createElement('p'); t.className = 'ans ok'; t.innerHTML = Q.def ? M(x[1]) : `<b>${M(x[1])}</b>`; b.replaceWith(t); fit(li); return; }
    const a = Q.qz === 'tf' ? 1 - x[1] : x[2], ok = +D.o === a; $$('button', li).forEach((y, n) => { y.classList.toggle('right', n === a); y.classList.toggle('wrong', n === +D.o && !ok); });
    const t = $('.ans', li); t.hidden = false; t.className = 'ans ' + (ok ? 'ok' : 'no'); t.innerHTML = M((ok ? 'Right. ' : 'Wrong. ') + ((Q.qz === 'tf' ? x[2] : x[3]) || ''));
  }
  else if (D.to) b.parentElement._t[D.to].scrollIntoView();
  else if (D.reset) { const l = LES[D.reset]; prs(l).forEach(p => delete S.pr[p.id]); save(); show(); }
  else if (D.ok) { mark(D.ok, S.pr[D.ok] === 1 ? null : 1); const y = S.pr[D.ok] === 1; b.classList.toggle('alt', !y); b.setAttribute('aria-pressed', y); b.textContent = y ? 'Got it' : 'I got it'; side(ITEMS[D.ok].les); }
  else if (D.qk) { const [k, m] = D.qk.split(':'); exam.qa[k] = +m; save(); $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if (D.x === 'done') { exam.done = true; settle(); save(); show(); } else if (D.x === 'again') { exam = newExam(exam.q); save(); show(); } else if (D.x === 'quit') { exam = null; save(); show(); } else if (D.x === 'rand') show();
  else if (D.x === 'send') { const n = got(exam), t = total(exam), u = location.href.split('#')[0] + `#vs~${exam.q}~${n}~${t}~${[...exam.qk.map(k => k.join(':')), ...exam.wr].join('.')}`; STUDY.send(`I got ${n} of ${t} in ${QUIZ.find(x => x.id === exam.q).t}, Artificial Intelligence. Can you beat me?`, u); }
  else if (D.mk) { const [i, n] = D.mk.split(':'), id = exam.wr[i]; exam.m[i] = +n; if (ITEMS[id]) { if (+n === 5) mark(id, 1); else if (S.pr[id] !== 1) mark(id, 0); } settle(); save(); const y = scrollY; show(true); scrollTo(0, y); }
});
document.addEventListener('input', e => { e.target.closest('[data-gen] .fld')?.classList.remove('right', 'wrong'); });
document.addEventListener('click', e => { const t = e.target.closest?.('.tr[data-s]'); if (t) lit(t); });
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('[data-gen] .fld input')) { e.preventDefault(); $('[data-g="check"]', e.target.closest('[data-gen]')).click(); }
  if (e.key === 'Escape') closeMenu();
});
$('#main').addEventListener('click', () => { if (document.body.classList.contains('open')) closeMenu(); });
let w0 = innerWidth, timer;
addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => { if (innerWidth !== w0) { w0 = innerWidth; fit(); } }, 120); });
function look() { STUDY.look($('#look')); }
document.fonts?.ready.then(() => { fit(); });
document.fonts?.addEventListener?.('loadingdone', () => fit());   // a font that comes late makes lines wider
addEventListener('hashchange', () => show());
document.addEventListener('toggle', e => { if (e.target.matches?.('.gens, .help > details') && e.target.open) fit(e.target); }, true);

{ const x = S.exam; if (x?.wr && QUIZ.some(q => q.id === x.q) && x.wr.every(itemOf)) exam = x; }       // a quiz you did not finish
look(); show(); if (S.last) tell();
}
