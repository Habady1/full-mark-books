/* The note pad: a small sheet beside the page for drawing and writing. It can be moved and stretched, and everything stays on this device */
const PAD = (() => {
  if (typeof STUDY === 'undefined' || typeof DRAG === 'undefined') return null;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, NS = 'http://www.w3.org/2000/svg', svg = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const I = d => `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = { pen: '<path d="M4 20l1-4.500L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5 4 20Z"/>', line: '<path d="M5 19 19 5"/><circle cx="5" cy="19" r="1.5"/><circle cx="19" cy="5" r="1.5"/>', text: '<path d="M5 7V5h14v2M12 5v14M9.5 19h5"/>', rub: '<path d="m4 15 9.5-9.500a2 2 0 0 1 2.8 0l3.2 3.200a2 2 0 0 1 0 2.800L12 19H8l-4-4ZM8.5 10.500l6 6M12 19h8"/>', undo: '<path d="M8 5 4 9l4 4"/><path d="M4 9h10a5.5 5.5 0 0 1 0 11h-3"/>', redo: '<path d="m16 5 4 4-4 4"/><path d="M20 9H10a5.5 5.5 0 0 0 0 11h3"/>' };
  const INK = { ink: 'var(--ink)', blue: 'var(--pad-b)', red: 'var(--pad-r)', green: 'var(--pad-g)' }, W = [2, 3.5, 6], MAX = 1.5e6;
  let D = STUDY.json('pad', {}); if (!Array.isArray(D.p) || !D.p.length) D = { p: [[]], i: 0 }; D.i = Math.max(0, Math.min(D.p.length - 1, D.i | 0));
  let tool = 'pen', ink = 'ink', wide = 0, back = [], forth = [], size = 0;
  const page = () => D.p[D.i], save = () => { const s = JSON.stringify(D); size = s.length; try { localStorage.setItem('study.pad', s); } catch { STUDY.toast('No space left for notes on this device'); } };

  /* ---------- the parts ---------- */
  const tab = el('button', 'padtab'), box = el('section', 'pad'), top = el('div', 'padtop'), bar = el('div', 'padbar'), body = el('div', 'padbody'), sheet = svg('svg', { class: 'padsheet' }), num = el('span', 'padnum');
  tab.type = 'button'; tab.innerHTML = I(IC.pen) + '<span>Notes</span>'; tab.setAttribute('aria-expanded', 'false'); box.hidden = true; box.setAttribute('aria-label', 'Note pad'); body.append(sheet);
  const but = (x, name, f, c) => { const b = el('button', c); b.type = 'button'; if (IC[x]) b.innerHTML = I(IC[x]); else b.textContent = x; b.title = name; b.setAttribute('aria-label', name); b.onclick = f; return b; };
  const T = {}, C = {}, swap = d => { done(); D.i = d; back = []; forth = []; save(); body.scrollTo(0, 0); draw(); };
  const prev = but('‹', 'Page before', () => swap(D.i - 1)), next = but('›', 'Next page', () => { if (D.i === D.p.length - 1) { if (!page().length) return; D.p.push([]); } swap(D.i + 1); });
  top.append(el('b', '', 'Notes'), prev, num, next, but('Close', 'Close the note pad', () => show(false), 'padx'));
  for (const [k, n] of [['pen', 'Draw'], ['line', 'Straight line'], ['text', 'Write'], ['rub', 'Rub out']]) bar.append(T[k] = but(k, n, () => { done(); tool = k; paint(); }));
  for (const k in INK) { C[k] = but('', { ink: 'Dark', blue: 'Blue', red: 'Red', green: 'Green' }[k], () => { ink = k; if (tool === 'rub') tool = 'pen'; if (edit) edit.a.style.color = INK[k]; paint(); }, 'padc'); C[k].style.setProperty('--c', INK[k]); C[k].onpointerdown = e => { if (edit) e.preventDefault(); }; bar.append(C[k]); }
  const thick = but('', 'How thick', () => { wide = (wide + 1) % 3; paint(); }, 'padw'), undo = but('undo', 'Undo', () => step(back, forth)), redo = but('redo', 'Redo', () => step(forth, back)), wipe = but('Clear', 'Clear this page', () => { done(); if (page().length) { change([]); STUDY.toast('Cleared. Undo brings it back'); } }, 'padt'); thick.append(el('i')); bar.append(thick, undo, redo, wipe);
  box.append(top, bar, body); for (const g of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) { const h = el('div', 'grip g-' + g); h.dataset.g = g; box.append(h); } document.body.append(tab, box);
  const spot = DRAG(box, 'pad', '.padtop'); DRAG(tab, 'padtab', '.padtab');

  function paint() {
    for (const k in T) T[k].setAttribute('aria-pressed', k === tool); for (const k in C) C[k].setAttribute('aria-pressed', k === ink && tool !== 'rub'); thick.style.setProperty('--w', W[wide] * 1.6 + 'px'); undo.disabled = !back.length; redo.disabled = !forth.length; prev.disabled = !D.i; next.textContent = D.i === D.p.length - 1 ? '+' : '›'; next.title = D.i === D.p.length - 1 ? 'New page' : 'Next page'; next.setAttribute('aria-label', next.title); next.disabled = D.i === D.p.length - 1 && !page().length; num.textContent = `${D.i + 1} of ${D.p.length}`; sheet.dataset.tool = tool;
  }
  const path = p => { let d = `M${p[0]} ${p[1]}`; if (p.length === 2) return d + 'h.01'; if (p.length === 4) return d + `L${p[2]} ${p[3]}`; for (let i = 2; i < p.length - 2; i += 2) d += `Q${p[i]} ${p[i + 1]} ${(p[i] + p[i + 2]) / 2} ${(p[i + 1] + p[i + 3]) / 2}`; return d + `L${p.at(-2)} ${p.at(-1)}`; };
  const shape = o => { if (o.p) { const e = svg('path', { d: path(o.p), 'stroke-width': o.w }); e.style.stroke = INK[o.c] || INK.ink; return e; } const e = svg('text', { x: o.x, y: o.y + 18 }); e.style.fill = INK[o.c] || INK.ink; o.t.split('\n').forEach((l, i) => { const s = svg('tspan', { x: o.x, dy: i ? 26 : 0 }); s.textContent = l || ' '; e.append(s); }); return e; };
  const far = () => { let x = 0, y = 0; for (const o of page()) if (o.p) for (let i = 0; i < o.p.length; i += 2) { x = Math.max(x, o.p[i]); y = Math.max(y, o.p[i + 1]); } else { const L = o.t.split('\n'); x = Math.max(x, o.x + 11 * Math.max(...L.map(l => l.length))); y = Math.max(y, o.y + 26 * L.length); } return [x, y]; };
  const fit = () => { if (box.hidden) return; const [x, y] = far(); sheet.setAttribute('width', Math.max(body.clientWidth, x + 16)); sheet.setAttribute('height', Math.max(body.clientHeight, y + 220)); };   // there is always empty paper below
  function draw() { sheet.replaceChildren(...page().map(shape)); fit(); paint(); }
  function change(L) { back.push(page()); if (back.length > 60) back.shift(); forth = []; D.p[D.i] = L; save(); draw(); }
  function step(a, b) { done(); if (!a.length) return; b.push(page()); D.p[D.i] = a.pop(); save(); draw(); }

  /* ---------- writing: click a place and type. Click words to change them, drag them to move them ---------- */
  let edit = null;
  function write(x, y, old) {
    const a = el('textarea', 'padedit'); a.rows = 1; a.value = old ? old.t : ''; if (old) ink = old.c; a.setAttribute('aria-label', 'Your note'); Object.assign(a.style, { left: x + 'px', top: y + 'px', color: INK[ink] }); const grow = () => { a.style.width = '40px'; a.style.height = '26px'; a.style.width = Math.max(120, a.scrollWidth + 14) + 'px'; a.style.height = a.scrollHeight + 'px'; };
    a.oninput = grow; a.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') done(); }; a.onblur = () => done(); body.append(a); edit = { a, x, y, old }; if (old) sheet.children[page().indexOf(old)].style.opacity = 0; grow(); a.focus(); paint();
  }
  function done() { if (!edit) return; const { a, x, y, old } = edit, t = a.value.replace(/\s+$/, ''); edit = null; a.remove(); if (t === (old?.t ?? '') && (!old || old.c === ink)) { draw(); return; } if (full()) return; const L = page().filter(o => o !== old); if (t) L.push({ t, x, y, c: ink }); change(L); }
  const full = () => { if (size < MAX) return false; STUDY.toast('The note pad is full. Clear a page first'); draw(); return true; };

  /* ---------- drawing. Two fingers move the sheet; with a real pen one finger moves it too ---------- */
  let now = null, pen = false; const P = new Map(), at = e => { const r = sheet.getBoundingClientRect(); return [Math.max(0, Math.round((e.clientX - r.left) * 10) / 10), Math.max(0, Math.round((e.clientY - r.top) * 10) / 10)]; };
  const near = (o, x, y, d) => { if (o.t !== undefined) { const L = o.t.split('\n'); return x > o.x - 6 && y > o.y - 4 && y < o.y + 26 * L.length + 4 && x < o.x + 11 * Math.max(3, ...L.map(l => l.length)) + 6; } for (let i = 0; i < o.p.length; i += 2) { const ax = o.p[i], ay = o.p[i + 1], bx = o.p[i + 2] ?? ax, by = o.p[i + 3] ?? ay, q = (bx - ax) ** 2 + (by - ay) ** 2, k = q ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / q)) : 0; if (Math.hypot(ax + k * (bx - ax) - x, ay + k * (by - ay) - y) < d + o.w / 2) return true; } return false; };
  sheet.addEventListener('pointerdown', e => {
    if (e.button) return; if (e.pointerType === 'pen') pen = true; P.set(e.pointerId, [e.clientX, e.clientY]); try { sheet.setPointerCapture(e.pointerId); } catch { /* gone already */ }
    if (P.size > 1 || (pen && e.pointerType === 'touch')) { now?.e?.remove(); if (now) draw(); now = { pan: true }; return; } e.preventDefault(); if (edit) { done(); if (tool === 'text') { now = null; return; } } const [x, y] = at(e);
    if (tool === 'text') { now = { o: page().findLast(o => o.t !== undefined && near(o, x, y, 6)), x, y, dx: 0, dy: 0 }; return; } if (tool === 'rub') { now = { L: page() }; rub(x, y); return; } if (full()) return;
    const o = { p: [x, y], w: W[wide], c: ink }; now = { o, e: shape(o) }; sheet.append(now.e);
  });
  const rub = (x, y) => { const L = now.L.filter(o => !near(o, x, y, 9)); if (L.length === now.L.length) return; now.L = L; sheet.replaceChildren(...L.map(shape)); };
  sheet.addEventListener('pointermove', e => {
    const was = P.get(e.pointerId); if (!was || !now) return; P.set(e.pointerId, [e.clientX, e.clientY]); if (now.pan) { body.scrollBy((was[0] - e.clientX) / P.size, (was[1] - e.clientY) / P.size); return; }
    const [x, y] = at(e); if (tool === 'text') { now.dx = x - now.x; now.dy = y - now.y; if (now.o && Math.hypot(now.dx, now.dy) > 5) { now.go = true; sheet.children[page().indexOf(now.o)].setAttribute('transform', `translate(${now.dx} ${now.dy})`); } return; }
    if (tool === 'rub') { rub(x, y); return; } const p = now.o.p; if (tool === 'line') { let [u, v] = [x, y]; if (Math.abs(u - p[0]) < 9) u = p[0]; else if (Math.abs(v - p[1]) < 9) v = p[1]; p.length = 2; p.push(u, v); } else for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const [u, v] = at(q); if (Math.hypot(u - p.at(-2), v - p.at(-1)) > 1.5) p.push(u, v); } now.e.setAttribute('d', path(p));
  });
  const end = e => {
    if (!P.delete(e.pointerId) || !now) return; const n = now; if (n.pan) { if (!P.size) now = null; return; } now = null; if (e.type === 'pointercancel') { draw(); return; }
    if (tool === 'text') { if (n.go) change(page().map(o => o === n.o ? { ...o, x: Math.max(0, o.x + n.dx), y: Math.max(0, o.y + n.dy) } : o)); else if (n.o) write(n.o.x, n.o.y, n.o); else write(n.x, Math.max(0, n.y - 13)); return; }
    if (tool === 'rub') { if (n.L !== page()) change(n.L); return; } change([...page(), n.o]);
  };
  sheet.addEventListener('pointerup', end); sheet.addEventListener('pointercancel', end);

  /* ---------- open, close, stretch ---------- */
  function show(on) { done(); box.hidden = !on; tab.hidden = on; tab.setAttribute('aria-expanded', on); STUDY.set('padon', on ? '1' : ''); if (on) { box.style.zIndex = ''; draw(); } }
  const dims = STUDY.json('padsize', null), room = (w, h) => { box.style.width = Math.max(270, Math.min(innerWidth - 16, w)) + 'px'; box.style.height = Math.max(230, Math.min(innerHeight - 16, h)) + 'px'; }; if (dims) room(dims[0], dims[1]); addEventListener('resize', () => { const d = STUDY.json('padsize', null); if (d) room(d[0], d[1]); });
  let pull = null; box.addEventListener('pointerdown', e => { const g = e.target.dataset?.g; if (!g || e.button) return; e.preventDefault(); done(); const r = box.getBoundingClientRect(); pull = { g, x: e.clientX, y: e.clientY, r }; spot.hold(true); e.target.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e => { if (!pull) return; const { g, r } = pull, dx = e.clientX - pull.x, dy = e.clientY - pull.y; let l = r.left, t = r.top, R = r.right, b = r.bottom; if (g.includes('w')) l = Math.max(4, Math.min(R - 270, l + dx)); if (g.includes('e')) R = Math.min(innerWidth - 4, Math.max(l + 270, R + dx)); if (g.includes('n')) t = Math.max(4, Math.min(b - 230, t + dy)); if (g.includes('s')) b = Math.min(innerHeight - 4, Math.max(t + 230, b + dy)); Object.assign(box.style, { left: l + 'px', top: t + 'px', right: 'auto', bottom: 'auto', width: R - l + 'px', height: b - t + 'px' }); });
  const let_go = () => { if (!pull) return; pull = null; STUDY.set('padsize', JSON.stringify([box.offsetWidth, box.offsetHeight])); spot.hold(false); }; box.addEventListener('pointerup', let_go); box.addEventListener('pointercancel', let_go);
  tab.onclick = () => show(true); box.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && /^[zy]$/i.test(e.key)) { e.preventDefault(); if (e.key.toLowerCase() === 'y' || e.shiftKey) step(forth, back); else step(back, forth); } e.stopPropagation(); }); new ResizeObserver(fit).observe(body); box.tabIndex = -1; sheet.addEventListener('pointerup', () => { if (!edit) box.focus({ preventScroll: true }); });
  addEventListener('pagehide', done); addEventListener('storage', e => { if (e.key !== 'study.pad' || now || edit) return; try { const d = JSON.parse(e.newValue); if (Array.isArray(d?.p) && d.p.length) { D = d; back = []; forth = []; draw(); } } catch { /* not a pad */ } });
  size = JSON.stringify(D).length; paint(); if (STUDY.get('padon') === '1') show(true); return { show };
})();
