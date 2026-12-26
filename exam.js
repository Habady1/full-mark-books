/* The real exams of a subject: the list, one page per paper where you type and check your answers, and the score. Used by math3 and ai.
   EXAM(o) with o = { S, save, M, tex, fit, paint, ITEMS, QZ, qzHTML, mark }. The papers are EXAMS, the fields are ASK (exams.js, answers.js).
   S.xa[paper] = { r: { question: 1 right, 0 wrong }, a: { question: [typed] }, q: { 'choose list:row': picked } } */
const EXAM = o => {
  const { S, M } = o, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let X = null, num = {};                                                        // the open paper, and the letters of its questions
  const all = x => x.q.flatMap(g => g.slice(2).map(a => a[1])), came = id => EXAMS.filter(x => all(x).includes(id));
  const at = x => { S.xa ??= {}; return S.xa[x.id] ??= { r: {}, a: {}, q: {} }; }, was = x => S.xa?.[x.id];
  const right = (q, i, n) => { const Q = o.QZ[q], x = Q.list[i]; return n === (Q.qz === 'tf' ? 1 - x[1] : x[2]); };
  const score = x => {
    const w = was(x) || { r: {}, q: {} }, ids = all(x), n = ids.reduce((t, id) => t + (o.ITEMS[id] ? 1 : o.QZ[id].list.length), 0), P = Object.entries(w.q).map(([k, v]) => { const [q, i] = k.split(':'); return right(q, +i, v); });
    return { n, done: Object.keys(w.r).length + P.length, ok: Object.values(w.r).filter(v => v === 1).length + P.filter(Boolean).length };
  };
  const method = (id, plain) => { const m = METHODS.find(x => x[0] === id); return m ? `<details class="xtra meth"><summary>${plain ? m[1] : 'Show the method'}</summary>${plain ? '' : `<p><b>${m[1]}</b></p>`}${M(m[2])}${plain ? '' : '<p class="src">This method is not in your lecture files.</p>'}</details>` : ''; };

  /* ---------- pages ---------- */
  const list = () => {
    const rows = (h, L, who = 1) => !L.length ? '' : `${h ? `<h2 class="xh">${h}</h2>` : ''}<ol class="rows">${L.map(x => { const s = score(x); return `<li><a href="#real-${x.id}"><span>${x.t}<small>${who ? x.by + '<br>' : ''}${x.d}</small></span><b>${s.done ? `${s.ok} of ${s.n}` : 'Start'}</b></a></li>`; }).join('')}</ol>`, own = EXAMS.filter(x => x.mine);
    return `<h1>Real exams</h1><p class="lead">Solve the final exams here. Type your answer, check it and see your score.</p>` + (own.length ? rows(own[0].by, own, 0) + rows('Other doctors', EXAMS.filter(x => !x.mine)) : rows('', EXAMS))
      + (METHODS.length ? `<h2 class="xh">Methods that are not in your lecture files</h2><p>These exams use them.</p>${METHODS.map(m => method(m[0], 1)).join('')}` : '');
  };
  const bar = () => { const s = score(X); return `<p><b>${s.ok}</b> of ${s.n} right</p><span>${s.done < s.n ? `${s.n - s.done} left` : 'Finished'}</span><i><u style="width:${100 * s.ok / s.n}%"></u></i>`; };
  const field = (f, id, i, v) => f.t === 'pick' ? `<div class="fld" data-xf="${i}"><p>${M(f.l)}</p><div class="pick">${f.o.map((t, n) => `<button type="button" data-xp="${n}" aria-pressed="${v === String(n)}">${t}</button>`).join('')}</div></div>`
    : `<div class="fld" data-xf="${i}"><label for="${id}-${i}">${M(f.l)}</label><input type="text" id="${id}-${i}" value="${esc(v)}" placeholder="${f.hint ? 'like ' + f.hint : TYPE[f.t] || ''}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done"><span class="read" aria-live="polite"></span></div>`;
  const state = v => v === 1 ? '<b class="ok">Right</b>' : v === 0 ? '<b class="no">Not right yet</b>' : '';
  const card = id => {
    const b = o.ITEMS[id], F = ASK[id] || [], w = at(X), c = came(id).length, same = /\$/.test(b.t) && !b.real ? M(b.t) + '<br>' : '';
    return `<article class="item xc" id="i-${id}" data-pr="${id}" data-x-card><div class="t"><h3 data-n="${num[id]}"></h3><p class="src">${c > 1 ? `Came in ${c} exams ` : ''}<span class="xst">${state(w.r[id])}</span></p></div><div class="b"><p class="q">${same}${M(b.q)}</p>${o.fig ? o.fig(b) : ''}
    ${F.length ? F.map((f, i) => field(f, id, i, w.a[id]?.[i] ?? '')).join('') : '<p class="src">Solve this one on paper. Then open the solution and mark yourself.</p>'}<p class="msg" role="status"></p>${method(b.need)}<div class="sol"></div>
    <div class="btns">${F.length ? '<button type="button" data-xk>Check my answer</button>' : ''}<button type="button" data-a="next" class="alt">Show next line</button><button type="button" data-a="all" class="alt">Show the solution</button></div></div></article>`;
  };
  const page = x => {
    X = x; num = {}; const next = EXAMS[EXAMS.indexOf(x) + 1];
    return `<h1>${x.t}</h1><p class="src">${x.by}<br>${x.d}</p><div class="btns"><button type="button" class="alt" data-xv>See the real paper</button></div>${x.note ? `<p class="src">${x.note}</p>` : ''}<div class="pills"></div><div class="xs" role="status">${bar()}</div>`
      + x.q.map(([t, , ...L]) => `<h2 class="xq">${t}</h2>` + L.map(([n, id]) => { if (!o.ITEMS[id]) return o.qzHTML({ ...o.QZ[id], src: '' }); num[id] = n; return card(id); }).join('')).join('')
      + `<div class="btns"><button type="button" class="alt" data-xn>Clear my answers and start again</button></div><nav class="pn" aria-label="Next">${next ? `<a class="btn" href="#real-${next.id}">Next exam: ${next.t}</a>` : ''}<a class="btn alt" href="#real">All real exams</a></nav>`;
  };

  /* ---------- the real paper: photos drawn on the page, only to look at ---------- */
  const view = x => {
    const d = document.createElement('dialog'), no = e => e.preventDefault(); d.className = 'rpaper'; d.setAttribute('aria-label', `The real paper, ${x.t}`);
    d.innerHTML = `<header><h2>${x.t}<small>${x.by}</small></h2><button type="button" class="alt" data-close>Close</button></header>${[...Array(x.n)].map((_, i) => `<canvas role="img" aria-label="Page ${i + 1} of ${x.n}" width="1062" height="1500"></canvas><p class="src">Page ${i + 1} of ${x.n}</p>`).join('')}`;
    d.addEventListener('contextmenu', no); d.addEventListener('dragstart', no); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); d.addEventListener('close', () => d.remove());
    document.body.append(d); d.showModal(); d.scrollTop = 0;
    $$('canvas', d).forEach((c, i) => { const m = new Image(); m.onload = () => { c.width = m.naturalWidth; c.height = m.naturalHeight; c.getContext('2d').drawImage(m, 0, 0); }; m.onerror = () => { c.nextElementSibling.textContent = 'This page did not load. Check your internet and open it again.'; }; m.src = `../exams/${x.f}-${i + 1}.webp`; });
  };

  /* ---------- while you solve ---------- */
  const look = c => { const F = ASK[c.dataset.pr] || []; $$('[data-xf] input', c).forEach(e => { const f = F[e.closest('.fld').dataset.xf], t = /num|expr|dom|ode2?/.test(f.t) && e.value.trim() ? readAsk(e.value) : ''; $('.read', e.parentElement).innerHTML = t ? 'I read: ' + o.tex(t) : ''; }); };
  const typed = c => (ASK[c.dataset.pr] || []).map((f, i) => { const e = $(`[data-xf="${i}"]`, c); return f.t === 'pick' ? $('[aria-pressed=true]', e)?.dataset.xp ?? '' : $('input', e).value; });
  const draw = () => { const b = $('.xs'); if (b && X) b.innerHTML = bar(); };
  const set = (id, v) => { at(X).r[id] = v; o.mark(id, v); const c = $('#i-' + id); if (c) $('.xst', c).innerHTML = state(v); draw(); };
  const check = c => {
    const id = c.dataset.pr, F = ASK[id], V = typed(c), R = F.map((f, i) => checkAsk(f, V[i])), m = $('.msg', c); at(X).a[id] = V;
    $$('[data-xf]', c).forEach((e, i) => { e.classList.toggle('right', R[i] === true); e.classList.toggle('wrong', R[i] === false); });
    const say = R.find(r => typeof r === 'string'), blank = V.some(v => !v.trim()), bad = R.includes(false), good = R.every(r => r === true);
    m.className = 'msg ' + (good ? 'ok' : bad ? 'no' : ''); m.textContent = good ? 'Right.' : bad ? (R.length > 1 ? 'Not right yet. Look at the red ones.' : 'Not right yet. Try again or open the solution.') : say || (blank ? (R.includes(true) ? 'Good so far. Fill in the rest.' : 'Type your answer first.') : 'I cannot read one of the answers. Check the brackets and the letters.');
    if (good) set(id, 1); else if (bad) set(id, 0); else o.save();
  };
  const ready = m => {                                                           // after a paper is drawn: what you chose and typed before
    if (!X) return; for (const [k, v] of Object.entries(at(X).q)) { const [q, i] = k.split(':'); $(`[data-qz="${q}"] [data-i="${i}"] [data-o="${v}"]`, m)?.click(); } $$('.xc', m).forEach(look);
  };
  const keys = document.createElement('div'); keys.className = 'keys';
  keys.addEventListener('pointerdown', e => { const b = e.target.closest('button'), i = keys.parentElement?.querySelector('input'); e.preventDefault(); if (!b || !i) return; const s = b.textContent, [u, v] = [i.selectionStart, i.selectionEnd]; i.setRangeText(s, u, v, 'end'); i.focus(); i.dispatchEvent(new Event('input', { bubbles: true })); });
  document.addEventListener('focusin', e => { const f = e.target.matches?.('[data-x-card] input') && e.target.closest('.fld'); if (!f) return; const t = KEYS[ASK[f.closest('[data-pr]').dataset.pr][f.dataset.xf].t]; if (!t) return; keys.innerHTML = t.map(k => `<button type="button" tabindex="-1">${k}</button>`).join(''); e.target.after(keys); });
  document.addEventListener('input', e => { const c = e.target.closest?.('[data-x-card]'); if (!c || !X) return; e.target.closest('.fld').classList.remove('right', 'wrong'); at(X).a[c.dataset.pr] = typed(c); look(c); o.save(); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches?.('[data-x-card] input')) { e.preventDefault(); check(e.target.closest('[data-x-card]')); } });
  document.addEventListener('click', e => {
    const b = e.target.closest?.('button'); if (!b || !X) return; const c = b.closest('[data-x-card]'), D = b.dataset; if ('xv' in D) { view(X); return; }
    if ('xk' in D) check(c);
    else if (D.xp) { $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); b.closest('.fld').classList.remove('right', 'wrong'); at(X).a[c.dataset.pr] = typed(c); o.save(); }
    else if (D.o && b.closest('[data-qz]')) { at(X).q[b.closest('[data-qz]').dataset.qz + ':' + b.closest('li').dataset.i] = +D.o; o.save(); draw(); }
    else if ('xn' in D) { delete S.xa[X.id]; o.save(); o.show(); }
  });
  return { list, page, ready, card, set, look, came, close() { X = null; }, on: id => !!X && id in num, find: id => EXAMS.find(x => 'real-' + x.id === id), bar: draw };
};
