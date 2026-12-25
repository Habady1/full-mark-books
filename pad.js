/* The note pad: a small sheet beside the page for drawing, writing and building circuits. It can be moved and stretched, it keeps its place and size when the page is zoomed, and everything stays on this device */
const PAD = (() => {
  if (typeof STUDY === 'undefined' || typeof DRAG === 'undefined') return null;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, NS = 'http://www.w3.org/2000/svg', svg = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const I = d => `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    sel: '<path d="M6 3l12 9.5-6 .8 3.3 6-2.6 1.4-3.2-6L6 18.500Z"/>', pen: '<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5 4 20Z"/>', line: '<path d="M5 19 19 5"/><circle cx="5" cy="19" r="1.5"/><circle cx="19" cy="5" r="1.5"/>', text: '<path d="M5 7V5h14v2M12 5v14M9.5 19h5"/>', rub: '<path d="m4 15 9.5-9.5a2 2 0 0 1 2.8 0l3.2 3.2a2 2 0 0 1 0 2.8L12 19H8l-4-4ZM8.5 10.5l6 6M12 19h8"/>', undo: '<path d="M8 5 4 9l4 4"/><path d="M4 9h10a5.5 5.5 0 0 1 0 11h-3"/>', redo: '<path d="m16 5 4 4-4 4"/><path d="M20 9H10a5.5 5.5 0 0 0 0 11h3"/>',
    kit: '<path d="M2 7h4l1-3 2.5 6 2.5-6 2.5 6L16 4l1 3h5"/><circle cx="12" cy="17.5" r="4"/><path d="M2 17.500h6M16 17.500h6"/>',
    R: '<path d="M1 12h4l1.5-4 3 8 3-8 3 8 1.5-4H23"/>', V: '<circle cx="12" cy="12" r="8"/><path d="M12 1v3M12 20v3M12 7v4M10 9h4M10 15.500h4"/>', I: '<circle cx="12" cy="12" r="8"/><path d="M12 1v3M12 20v3M12 16V8M9.5 10.5 12 8l2.5 2.5"/>', E: '<path d="M12 2l9 10-9 10L3 12Z"/><path d="M12 7v4M10 9h4M10 15.500h4"/>', G: '<path d="M12 2l9 10-9 10L3 12Z"/><path d="M12 16V8M9.5 10.5 12 8l2.5 2.5"/>', W: '<path d="M3 17V8h18v9"/>', GND: '<path d="M12 3v9M4 12h16M7 16h10M10 20h4"/>', D: '<path d="M2 12h20"/><circle cx="12" cy="12" r="3.5" fill="currentColor"/>', A: '<path d="M3 12h17M14 6l6 6-6 6"/>', P: '<path d="M12 3v7M8.5 6.500h7M8.5 18h7"/>', M: '<path d="M7 18.500a8 8 0 1 1 10 0M17 13.500v5h5"/>', O: '<path d="M4 3v18l17-9ZM7.5 8.500h3M7.5 15.500h3M9 14v3"/>'
  };
  /* the parts: name, what the label looks like, its unit, and the length when you only click */
  const KIT = { R: ['Resistor', '4 Ω', 'Ω', 96], V: ['Voltage source', '10 V', 'V', 96], I: ['Current source', '2 A', 'A', 96], E: ['Dependent voltage source', '2 i_x', '', 96], G: ['Dependent current source', '3 i_x', '', 96], W: ['Wire', '', '', 96], GND: ['Ground'], D: ['Node', 'A'], A: ['Current arrow', 'i_1', '', 48], P: ['Voltage + and −', 'v_o', '', 72], M: ['Mesh current', 'I_1'], O: ['Op amp'] };
  const INK = { ink: 'var(--ink)', blue: 'var(--pad-b)', red: 'var(--pad-r)', green: 'var(--pad-g)' }, MAX = 1.5e6, GR = 24;
  let D = STUDY.json('pad', {}); if (!Array.isArray(D.p) || !D.p.length) D = { p: [[]], i: 0 }; D.i = Math.max(0, Math.min(D.p.length - 1, D.i | 0));
  let tool = 'pen', ink = 'ink', PS = { w: 2.5, s: 4, ...STUDY.json('padpen', {}) }, back = [], forth = [], size = 0, sel = [], clip = [], edit = null, now = null;
  const page = () => D.p[D.i], save = () => { const s = JSON.stringify(D); size = s.length; try { localStorage.setItem('study.pad', s); } catch { STUDY.toast('No space left for notes on this device'); } };

  /* ---------- the frame around the pad: the part of the page you can see now. When you zoom, it shrinks back, so the pad stays where it is at its normal size ---------- */
  const host = el('div', 'padhost'), VV = window.visualViewport; let k = 1, Z = 1, dpr = devicePixelRatio, wide0 = innerWidth;
  try { const [z, d] = JSON.parse(sessionStorage.getItem('study.padzoom')); if (Math.abs(d - dpr) < .01 && z > .2 && z < 8) Z = z; } catch { /* not zoomed */ }
  const zoomed = () => { const q = devicePixelRatio / dpr; if (Math.abs(q - 1) < .01) { wide0 = innerWidth; return; } if (Math.abs(wide0 / innerWidth / q - 1) < .06) Z *= q; if (Math.abs(Z - 1) < .02) Z = 1; dpr = devicePixelRatio; wide0 = innerWidth; try { sessionStorage.setItem('study.padzoom', JSON.stringify([Z, dpr])); } catch { /* full */ } };   // Ctrl and +: the page has fewer, bigger pixels. A move to another screen is not a zoom
  const HW = () => host.offsetWidth, HH = () => host.offsetHeight, loc = (x, y) => { const r = host.getBoundingClientRect(); return [(x - r.left) / k, (y - r.top) / k]; }, rect = e => { const r = e.getBoundingClientRect(), [left, top] = loc(r.left, r.top), width = r.width / k, height = r.height / k; return { left, top, width, height, right: left + width, bottom: top + height }; };
  const frame = () => { zoomed(); const s = VV?.scale || 1; k = 1 / (s * Z); Object.assign(host.style, { left: (VV?.offsetLeft || 0) + 'px', top: (VV?.offsetTop || 0) + 'px', width: (VV?.width ?? innerWidth) / k + 'px', height: (VV?.height ?? innerHeight) / k + 'px', transform: Math.abs(k - 1) < .001 ? 'none' : `scale(${k})` }); };

  /* ---------- the parts of the pad ---------- */
  const tab = el('button', 'padtab'), box = el('section', 'pad'), top = el('div', 'padtop'), bar = el('div', 'padbar'), kit = el('div', 'padbar padkit'), pens = el('div', 'padbar padpens'), body = el('div', 'padbody'), sheet = svg('svg', { class: 'padsheet' }), num = el('span', 'padnum'), acts = el('div', 'padacts'), many = el('span');
  tab.type = 'button'; tab.innerHTML = I(IC.pen) + '<span>Notes</span>'; tab.setAttribute('aria-expanded', 'false'); box.hidden = true; box.setAttribute('aria-label', 'Note pad'); body.append(sheet);
  const but = (x, name, f, c) => { const b = el('button', c); b.type = 'button'; if (IC[x]) b.innerHTML = I(IC[x]); else b.textContent = x; b.title = name; b.setAttribute('aria-label', name); b.onclick = f; return b; };
  const T = {}, C = {}, swap = d => { done(); D.i = d; back = []; forth = []; sel = []; save(); body.scrollTo(0, 0); draw(); }, pickTool = t => { done(); tool = t; if (t !== 'sel') sel = []; draw(); };
  const prev = but('‹', 'Page before', () => swap(D.i - 1)), next = but('›', 'Next page', () => { if (D.i === D.p.length - 1) { if (!page().length) return; D.p.push([]); } swap(D.i + 1); });
  const wipe = but('Clear', 'Clear this page', () => { done(); if (page().length) { change([]); STUDY.toast('Cleared. Undo brings it back'); } });
  top.append(el('b', '', 'Notes'), wipe, prev, num, next, but('Close', 'Close the note pad', () => show(false), 'padx'));
  for (const [t, n] of [['sel', 'Select and move'], ['pen', 'Draw'], ['line', 'Straight line'], ['text', 'Write'], ['rub', 'Rub out']]) bar.append(T[t] = but(t, n, () => pickTool(t)));
  const kitB = but('kit', 'Circuit parts', () => { kit.hidden = !kit.hidden; STUDY.set('padkit', kit.hidden ? '0' : '1'); if (kit.hidden && KIT[tool]) pickTool('pen'); paint(); }); bar.append(kitB); kit.hidden = (STUDY.get('padkit') || (/circuits1/.test(location.pathname) ? '1' : '0')) !== '1';
  for (const c in INK) { C[c] = but('', { ink: 'Dark', blue: 'Blue', red: 'Red', green: 'Green' }[c], () => { ink = c; if (tool === 'rub') tool = 'pen'; if (edit) edit.a.style.color = INK[c]; else if (sel.length) { const S = sel.map(o => ({ ...o, c })); change(page().map(o => sel.includes(o) ? S[sel.indexOf(o)] : o), S); } paint(); }, 'padc'); C[c].style.setProperty('--c', INK[c]); C[c].onpointerdown = e => { if (edit) e.preventDefault(); }; bar.append(C[c]); }
  const thick = but('', 'Size and smoothness', () => { const on = pens.hidden; STUDY.set('padpens', on ? '1' : '0'); paint(); }, 'padw'), undo = but('undo', 'Undo', () => step(back, forth)), redo = but('redo', 'Redo', () => step(forth, back)); thick.append(el('i')); bar.append(thick, undo, redo);
  /* two sliders for the pen: how thick, and how much a shaky mouse line is made smooth */
  for (const [key, n, lo, hi, st] of [['w', 'Size', 1, 24, .5], ['s', 'Smooth', 0, 12, 1]]) {
    const l = el('label', '', n), r = el('input'), o = el('output'); Object.assign(r, { type: 'range', min: lo, max: hi, step: st, value: PS[key] }); o.textContent = PS[key]; r.setAttribute('aria-label', key === 'w' ? 'Pen size' : 'Smoothness of the line');
    r.oninput = () => { PS[key] = +r.value; o.textContent = r.value; paint(); }; r.onchange = () => { STUDY.set('padpen', JSON.stringify(PS)); if (key === 'w' && sel.some(q => q.p)) { const S = sel.map(q => q.p ? { ...q, w: PS.w } : q); change(page().map(q => sel.includes(q) ? S[sel.indexOf(q)] : q), S); } }; l.append(r, o); pens.append(l);
  }
  for (const p in KIT) kit.append(T[p] = but(p, KIT[p][0], () => pickTool(p)));
  acts.append(many, but('Copy', 'Copy the selected things', () => twice()), but('Turn', 'Turn a quarter', () => turn()), but('Delete', 'Delete the selected things', () => gone(), 'padx')); acts.hidden = true;
  box.append(top, bar, pens, kit, body, acts); for (const g of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) { const h = el('div', 'grip g-' + g); h.dataset.g = g; box.append(h); } host.append(tab, box); document.body.append(host); frame();
  const room4 = { w: HW, h: HH, rect, at: loc }, spot = DRAG(box, 'pad', '.padtop', room4), spot2 = DRAG(tab, 'padtab', '.padtab', room4);

  function paint() {
    for (const t in T) T[t].setAttribute('aria-pressed', t === tool); for (const c in C) C[c].setAttribute('aria-pressed', c === ink && tool !== 'rub'); thick.style.setProperty('--w', Math.min(20, PS.w * 1.3) + 'px'); pens.hidden = (STUDY.get('padpens') || (HW() > 620 ? '1' : '0')) !== '1'; thick.setAttribute('aria-expanded', !pens.hidden); undo.disabled = !back.length; redo.disabled = !forth.length; prev.disabled = !D.i; next.textContent = D.i === D.p.length - 1 ? '+' : '›'; next.title = D.i === D.p.length - 1 ? 'New page' : 'Next page'; next.setAttribute('aria-label', next.title); next.disabled = D.i === D.p.length - 1 && !page().length; num.textContent = `${D.i + 1} of ${D.p.length}`; sheet.dataset.tool = tool;
    kitB.setAttribute('aria-expanded', !kit.hidden); acts.hidden = !sel.length || !!edit; many.textContent = sel.length > 1 ? `${sel.length} selected` : 'Selected';
  }

  /* ---------- how each thing looks ---------- */
  const path = p => { let d = `M${p[0]} ${p[1]}`; if (p.length === 2) return d + 'h.01'; if (p.length === 4) return d + `L${p[2]} ${p[3]}`; for (let i = 2; i < p.length - 2; i += 2) d += `Q${p[i]} ${p[i + 1]} ${(p[i] + p[i + 2]) / 2} ${(p[i + 1] + p[i + 3]) / 2}`; return d + `L${p.at(-2)} ${p.at(-1)}`; };
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const label = s => { let h = '', dy = 0; for (const m of s.replace(/(^|[^A-Za-z_{])([VIRvi])(\d+|[osxLNT])(?![A-Za-z0-9])/g, '$1$2_$3').matchAll(/_\{([^}]*)\}|_(\w+)|([^_]+|_)/g)) { const q = m[1] ?? m[2]; if (q !== undefined) { h += `<tspan class="sb" dy="${5 - dy}">${esc(q)}</tspan>`; dy = 5; } else { h += `<tspan${dy ? ` dy="${-dy}"` : ''}>${esc(m[3])}</tspan>`; dy = 0; } } return h; };   // V1, v_o and I_{sc} get a small low letter
  const geo = o => { const [ax, ay] = o.a, [bx, by] = o.b, len = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / len, uy = (by - ay) / len, c = (o.f || .5) * len; return { ax, ay, len, ux, uy, c, mx: ax + ux * c, my: ay + uy * c, vert: Math.abs(uy) > Math.abs(ux), diag: Math.abs(ux) > .1 && Math.abs(uy) > .1 }; };
  const lpos = o => {                                                                       // where the label goes: x, y and how it is lined up
    if (!o.b) { const [x, y] = o.a; if (o.k === 'M' || o.k === 'L') return [x, y + 6, 'middle']; const q = { t: [0, -12, 'middle'], b: [0, 24, 'middle'], l: [-12, 6, 'end'], r: [12, 6, 'start'], tl: [-8, -8, 'end'], tr: [8, -8, 'start'], bl: [-8, 20, 'end'], br: [8, 20, 'start'] }[o.s || 'tl']; return [x + q[0], y + q[1], q[2]]; }
    const g = geo(o), s = o.s || (g.vert ? 'r' : 't'), w = (/[RB]/.test(o.k) ? 17 : o.k === 'A' ? 11 : 28) + (g.diag ? 5 : 0); if (o.k === 'P') return [g.mx, g.my + 6, 'middle']; return s === 'r' ? [g.mx + w, g.my + 6, 'start'] : s === 'l' ? [g.mx - w, g.my + 6, 'end'] : s === 't' ? [g.mx, g.my - w, 'middle'] : [g.mx, g.my + w + 14, 'middle'];
  };
  const txt = (x, y, s, an = 'middle') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}">${s}</text>`;
  function part(o) {
    const e = svg('g', { class: 'pt' }); e.style.color = INK[o.c] || INK.ink; let h = '';
    if (o.b) {
      const g = geo(o), rot = `transform="translate(${g.ax} ${g.ay}) rotate(${(Math.atan2(g.uy, g.ux) * 180 / Math.PI).toFixed(2)})"`, { c, len } = g, r = Math.min(/[RB]/.test(o.k) ? 28 : 21, Math.max(6, len / 2 - 3)); let d = '';
      if (o.k === 'W') d = `M0 0H${len}`; else if (o.k === 'A') d = `M0 0H${len - 4}`; else if (o.k !== 'P') d = `M0 0H${c - r}M${c + r} 0H${len}`;
      if (o.k === 'R') { const q = r / 6; d += `M${c - r} 0`; for (let i = 0; i < 6; i++) d += `l${q / 2} ${i % 2 ? 9 : -9}l${q} ${i % 2 ? -18 : 18}l${q / 2} ${i % 2 ? 9 : -9}`; } if (o.k === 'B') d += `M${c - r} -10h${2 * r}v20h${-2 * r}Z`;
      if (o.k === 'V' || o.k === 'I') d += `M${c - r} 0a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0`; if (o.k === 'E' || o.k === 'G') d += `M${c - r - 3} 0L${c} ${-r - 3}L${c + r + 3} 0L${c} ${r + 3}Z`; if (o.k === 'I' || o.k === 'G') d += `M${c - 11} 0H${c + 6}`;
      if (d) h += `<path ${rot} d="${d}"/>`; if (o.k === 'I' || o.k === 'G') h += `<path class="hd" ${rot} d="M${c + 14} 0l-11 -6v12Z"/>`; if (o.k === 'A') h += `<path class="hd" ${rot} d="M${len} 0l-13 -7v14Z"/>`;
      if (o.k === 'V' || o.k === 'E') for (const [s, z] of [['+', -1], ['−', 1]]) h += txt(g.mx + z * g.ux * 10, g.my + z * g.uy * 10 + 6, s); if (o.k === 'P') h += txt(o.a[0], o.a[1] + 6, '+') + txt(o.b[0], o.b[1] + 6, '−');
    } else {
      const [x, y] = o.a; if (o.k === 'GND') h = `<path d="M${x} ${y}v14m-14 0h28m-23 7h18m-13 7h8"/>`; if (o.k === 'D') h = `<circle class="${o.o ? 'op' : 'hd'}" cx="${x}" cy="${y}" r="${o.o ? 5.5 : 4.5}"/>`; if (o.k === 'M') h = `<path d="M${x - 17} ${y + 15}a23 23 0 1 1 34 0"/><path class="hd" d="M${x + 10} ${y + 22}l0 -13l11 6Z"/>`;
      if (o.k === 'O') h = `<path d="M${x} ${y - 48}L${x + 86} ${y}L${x} ${y + 48}Z"/>` + txt(x + 13, y + (o.u ? -18 : 30), '+') + txt(x + 13, y + (o.u ? 30 : -18), '−');
    }
    if (o.v) { const [x, y, an] = lpos(o); h += txt(x, y, label(o.v), an); } e.innerHTML = h; return e;
  }
  const shape = o => { if (o.k) return part(o); if (o.p) { const e = svg('path', { d: path(o.p), 'stroke-width': o.w }); e.style.stroke = INK[o.c] || INK.ink; return e; } const e = svg('text', { x: o.x, y: o.y + 18 }); e.style.fill = INK[o.c] || INK.ink; o.t.split('\n').forEach((l, i) => { const s = svg('tspan', { x: o.x, dy: i ? 26 : 0 }); s.textContent = l || ' '; e.append(s); }); return e; };
  const bounds = o => { if (o.p) { const X = o.p.filter((_, i) => !(i % 2)), Y = o.p.filter((_, i) => i % 2); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; } if (o.t !== undefined) { const L = o.t.split('\n'); return [o.x, o.y, o.x + 11 * Math.max(2, ...L.map(l => l.length)), o.y + 26 * L.length]; } let [x, y] = o.a, [X, Y] = o.b || o.a, r = o.k === 'M' ? 24 : o.b ? /[WP]/.test(o.k) ? 6 : 14 : 8, B = [Math.min(x, X) - r, Math.min(y, Y) - r, Math.max(x, X) + r, Math.max(y, Y) + r]; if (o.k === 'O') B = [x, y - 48, x + 86, y + 48]; if (o.k === 'GND') B = [x - 14, y, x + 14, y + 30]; if (o.v) { const [u, v, an] = lpos(o), w = o.v.length * 10; B = [Math.min(B[0], an === 'start' ? u : an === 'end' ? u - w : u - w / 2), Math.min(B[1], v - 16), Math.max(B[2], an === 'start' ? u + w : an === 'end' ? u : u + w / 2), Math.max(B[3], v + 6)]; } return B; };
  const around = L => L.map(bounds).reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])], [1e9, 1e9, 0, 0]);
  const fit = () => { if (box.hidden) return; const [, , x, y] = around(page()); sheet.setAttribute('width', Math.max(body.clientWidth, x + 24)); sheet.setAttribute('height', Math.max(body.clientHeight, y + 220)); };   // there is always empty paper below
  /* dots where three or more wires meet, and the frame around what is selected */
  function over() {
    const g = svg('g', { class: 'over' }), n = {}, P = page().filter(o => o.k && o.b && o.k !== 'A' && o.k !== 'P'), key = p => p.map(Math.round).join(); let h = '';
    for (const o of P) for (const p of [o.a, o.b]) (n[key(p)] ??= { p, d: 0 }).d++;
    for (const q in n) { const { p } = n[q]; let d = n[q].d; for (const o of P) if (o.k === 'W' && key(o.a) !== q && key(o.b) !== q && dist(p[0], p[1], ...o.a, ...o.b) < 1) d += 2; if (d > 2) h += `<circle class="dot" cx="${p[0]}" cy="${p[1]}" r="4"/>`; }
    if (sel.length) { const [x, y, X, Y] = around(sel); h += `<rect x="${x - 6}" y="${y - 6}" width="${X - x + 12}" height="${Y - y + 12}" rx="10"/>`; if (sel.length === 1 && sel[0].b) for (const p of [sel[0].a, sel[0].b]) h += `<circle class="end" cx="${p[0]}" cy="${p[1]}" r="7"/>`; } g.innerHTML = h; return g;
  }
  function draw() { sel = sel.filter(o => page().includes(o)); sheet.replaceChildren(...page().map(shape), over()); fit(); paint(); }
  function change(L, S = []) { back.push(page()); if (back.length > 60) back.shift(); forth = []; D.p[D.i] = L; sel = S; save(); draw(); }
  function step(a, b) { done(); if (!a.length) return; b.push(page()); D.p[D.i] = a.pop(); sel = []; save(); draw(); }

  /* ---------- select: move, copy, turn, delete ---------- */
  const move = (o, dx, dy) => o.p ? { ...o, p: o.p.map((v, i) => v + (i % 2 ? dy : dx)) } : o.k ? { ...o, a: [o.a[0] + dx, o.a[1] + dy], ...(o.b ? { b: [o.b[0] + dx, o.b[1] + dy] } : {}) } : { ...o, x: o.x + dx, y: o.y + dy };
  const paste = (L, dx, dy) => { if (!L.length || full()) return; const S = L.map(o => move(o, dx, dy)); tool = 'sel'; change([...page(), ...S], S); return S; }, twice = () => paste(sel, GR, GR), gone = () => { if (sel.length) change(page().filter(o => !sel.includes(o))); };
  function turn() {
    if (!sel.length) return; const B = around(sel.map(o => o.k ? { ...o, v: '' } : o)), r = v => Math.round(v / 12) * 12, cx = r((B[0] + B[2]) / 2), cy = r((B[1] + B[3]) / 2), q = (x, y) => [cx - (y - cy), cy + (x - cx)], SD = { t: 'r', r: 'b', b: 'l', l: 't', tl: 'tr', tr: 'br', br: 'bl', bl: 'tl' };
    let S = sel.map(o => o.p ? { ...o, p: o.p.map((_, i) => i % 2 ? 0 : q(o.p[i], o.p[i + 1])).filter(Boolean).flat() } : o.k ? { ...o, a: q(...o.a), ...(o.b ? { b: q(...o.b) } : {}), ...(o.s ? { s: SD[o.s] } : {}) } : { ...o, x: q(o.x, o.y)[0], y: q(o.x, o.y)[1] }); const N = S.map(o => o.k ? { ...o, v: '' } : o).map(bounds), up = v => Math.max(0, Math.ceil(-v / GR) * GR), dx = up(Math.min(...N.map(b => b[0]))), dy = up(Math.min(...N.map(b => b[1]))); if (dx || dy) S = S.map(o => move(o, dx, dy)); change(page().map(o => sel.includes(o) ? S[sel.indexOf(o)] : o), S);
  }

  /* ---------- writing: click a place and type. A label is written the same way, beside its part ---------- */
  function type(x, y, v, small, hint, end) {
    const a = el('textarea', 'padedit'); a.rows = 1; a.value = v; a.placeholder = hint; a.setAttribute('aria-label', small ? 'Label' : 'Your note'); Object.assign(a.style, { left: x + 'px', top: y + 'px', color: INK[ink] }); const grow = () => { a.style.width = '40px'; a.style.height = '26px'; a.style.width = Math.max(small ? 76 : 120, a.scrollWidth + 14) + 'px'; a.style.height = a.scrollHeight + 'px'; };
    a.oninput = grow; a.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape' || (small && e.key === 'Enter')) { e.preventDefault(); done(); box.focus({ preventScroll: true }); } }; a.onblur = () => done(); body.append(a); edit = { a, end }; grow(); a.focus({ preventScroll: !!small }); if (small) a.select(); paint();
  }
  function done() { if (!edit) return; const { a, end } = edit, t = a.value.replace(/\s+$/, ''); edit = null; a.remove(); end(t); }
  const hide = o => { const e = sheet.children[page().indexOf(o)]; if (e) e.style.opacity = 0; };
  function write(x, y, old) {
    if (old) { ink = old.c; hide(old); }
    type(x, y, old ? old.t : '', false, '', t => { if (t === (old?.t ?? '') && (!old || old.c === ink)) { draw(); return; } if (full()) return; const L = page().filter(o => o !== old); if (t) L.push({ t, x, y, c: ink }); change(L); });
  }
  function name(o, fresh) {
    const K = KIT[o.k]; if (!K?.[1] && o.k !== 'L' && o.k !== 'B') return; ink = o.c; const [x, y, an] = lpos(o); type(Math.max(4, an === 'start' ? x : an === 'end' ? x - 80 : x - 38), Math.max(4, y - 19), o.v || '', true, K?.[1] || '', t => {
      t = t.trim(); const m = t.replace(',', '.').match(/^([-−]?\d*\.?\d+)\s*([kKmMµu]?)$/); if (m && K?.[2]) t = `${m[1].replace('-', '−')} ${m[2].replace('K', 'k').replace('u', 'µ')}${K[2]}`; if (t === (o.v || '') && o.c === ink) { draw(); return; } const q = { ...o, v: t, c: ink }, L = page().map(z => z === o ? q : z); if (fresh) { D.p[D.i] = L; save(); draw(); } else change(L, [q]);   // 4 becomes 4 Ω
    });
  }
  const full = () => { if (size < MAX) return false; STUDY.toast('The note pad is full. Clear a page first'); draw(); return true; };

  /* ---------- the mouse and the fingers. Two fingers move the sheet; with a real pen one finger moves it too ---------- */
  let pen = false; const P = new Map(), at = e => { const r = sheet.getBoundingClientRect(); return [Math.max(0, Math.round((e.clientX - r.left) / k * 10) / 10), Math.max(0, Math.round((e.clientY - r.top) / k * 10) / 10)]; };
  function dist(x, y, ax, ay, bx, by) { const q = (bx - ax) ** 2 + (by - ay) ** 2, t = q ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / q)) : 0; return Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y); }
  const inside = (B, x, y, d) => x > B[0] - d && y > B[1] - d && x < B[2] + d && y < B[3] + d;
  const near = (o, x, y, d) => {
    if (o.t !== undefined) return inside(bounds(o), x, y, 5); if (o.k) { if (o.v) { const [u, v, an] = lpos(o), w = o.v.length * 10; if (inside([an === 'start' ? u : an === 'end' ? u - w : u - w / 2, v - 15, an === 'start' ? u + w : an === 'end' ? u : u + w / 2, v + 5], x, y, 2)) return true; } if (!o.b) return inside(bounds({ ...o, v: '' }), x, y, 3); const g = geo(o); return dist(x, y, ...o.a, ...o.b) < d || (!/[WAP]/.test(o.k) && Math.hypot(x - g.mx, y - g.my) < 23); }
    for (let i = 0; i < o.p.length; i += 2) if (dist(x, y, o.p[i], o.p[i + 1], o.p[i + 2] ?? o.p[i], o.p[i + 3] ?? o.p[i + 1]) < d + o.w / 2) return true; return false;
  };
  const find = (x, y, d = 8) => page().findLast(o => o.k !== 'W' && near(o, x, y, d)) || page().findLast(o => near(o, x, y, d));
  const snap = (x, y, not) => { let b = null, m = 13; for (const o of page()) if (o.k && o !== not) for (const p of [o.a, o.b]) if (p) { const d = Math.hypot(p[0] - x, p[1] - y); if (d < m) { m = d; b = p; } } return b ? [...b] : [Math.round(x / GR) * GR, Math.round(y / GR) * GR]; };   // to the end of another part, or to the squares
  const reach = (a, x, y, not) => { const q = snap(x, y, not); if (Math.abs(y - a[1]) < .4 * Math.abs(x - a[0])) return [q[0], a[1]]; if (Math.abs(x - a[0]) < .4 * Math.abs(y - a[1])) return [a[0], q[1]]; return q; };
  const pull2 = (t, a, x, y) => { const L = KIT[t][3], far = Math.hypot(x - a[0], y - a[1]) > 15; if (!far) return t === 'P' ? [a[0], a[1] + L] : [a[0] + L, a[1]]; const b = reach(a, x, y), d = Math.hypot(b[0] - a[0], b[1] - a[1]), m = /[RVIEG]/.test(t) ? 48 : 24; return d >= m ? b : Math.abs(x - a[0]) > Math.abs(y - a[1]) ? [a[0] + Math.sign(x - a[0]) * m, a[1]] : [a[0], a[1] + Math.sign(y - a[1]) * m]; };
  sheet.addEventListener('pointerdown', e => {
    if (e.button) return; if (e.pointerType === 'pen') pen = true; P.set(e.pointerId, [e.clientX, e.clientY]); try { sheet.setPointerCapture(e.pointerId); } catch { /* gone already */ }
    if (P.size > 1 || (pen && e.pointerType === 'touch')) { if (now) draw(); now = { pan: true }; return; } e.preventDefault(); if (edit) { done(); if (tool === 'text') { now = null; return; } } const [x, y] = at(e);
    if (tool === 'sel') {
      if (sel.length === 1 && sel[0].b) for (const h of ['a', 'b']) if (Math.hypot(sel[0][h][0] - x, sel[0][h][1] - y) < 12) { now = { h, o: sel[0] }; return; }
      const o = find(x, y); if (o && e.shiftKey) sel = sel.includes(o) ? sel.filter(q => q !== o) : [...sel, o]; else if (o && !sel.includes(o)) sel = [o]; now = o || (sel.length > 1 && inside(around(sel), x, y, 4)) ? { mv: true, x, y, dx: 0, dy: 0, none: !o } : { ar: [x, y], old: e.shiftKey ? sel : [] }; if (now.ar) sel = now.old; draw(); return;
    }
    if (tool === 'text') { now = { o: page().findLast(o => o.t !== undefined && near(o, x, y, 6)), x, y, dx: 0, dy: 0 }; return; } if (tool === 'rub') { now = { L: page() }; rub(x, y); return; } if (full()) return;
    if (KIT[tool]) { const a = snap(x, y), o = { k: tool, a, c: ink }; if (KIT[tool][3]) o.b = pull2(tool, a, x, y); if (tool === 'M') o.a = [x, y]; if (tool === 'P') o.a = [Math.round(x / 6) * 6, Math.round(y / 6) * 6]; if (tool === 'O') o.u = 0; if (o.b && tool === 'P') o.b = pull2('P', o.a, x, y); now = { o, s: o.a, e: shape(o) }; sheet.append(now.e); return; }
    const o = { p: [x, y], w: PS.w, c: ink }; now = { o, e: shape(o), raw: [[x, y]] }; sheet.append(now.e);
  });
  /* the mouse line in steps of 1.5, then every point becomes the middle of its neighbours. The two ends stay exactly where you put them */
  const walk = (R, x, y) => { const [u, v] = R.at(-1), d = Math.hypot(x - u, y - v), n = Math.floor(d / 1.5); for (let i = 1; i <= n; i++) R.push([u + (x - u) * i * 1.5 / d, v + (y - v) * i * 1.5 / d]); };
  const smooth = R => {
    let A = R; for (let t = 0; t < 2 && PS.s; t++) { const X = [0], Y = [0]; for (const [x, y] of A) { X.push(X.at(-1) + x); Y.push(Y.at(-1) + y); } A = A.map((_, i) => { const n = Math.min(PS.s, i, A.length - 1 - i), c = 2 * n + 1; return [(X[i + n + 1] - X[i - n]) / c, (Y[i + n + 1] - Y[i - n]) / c]; }); }
    const p = []; A.forEach(([x, y], i) => { if (!(i % 2) || i === A.length - 1) p.push(Math.round(x * 10) / 10, Math.round(y * 10) / 10); }); return p;
  };
  const rub = (x, y) => { const L = now.L.filter(o => !near(o, x, y, 9)); if (L.length === now.L.length) return; now.L = L; sheet.replaceChildren(...L.map(shape)); };
  sheet.addEventListener('pointermove', e => {
    const was = P.get(e.pointerId); if (!was || !now) return; P.set(e.pointerId, [e.clientX, e.clientY]); if (now.pan) { body.scrollBy((was[0] - e.clientX) / P.size / k, (was[1] - e.clientY) / P.size / k); return; } const [x, y] = at(e);
    if (tool === 'sel') {
      if (now.h) { const o = now.o, far = o[now.h === 'a' ? 'b' : 'a'], q = reach(far, x, y, o); if (Math.hypot(q[0] - far[0], q[1] - far[1]) < 24) return; now.n = { ...o, [now.h]: q }; const i = page().indexOf(o); sheet.children[i].replaceWith(shape(now.n)); return; }
      if (now.mv) { let dx = x - now.x, dy = y - now.y; if (!now.go && Math.hypot(dx, dy) < 5) return; now.go = true; if (sel.some(o => o.k)) { dx = Math.round(dx / 12) * 12; dy = Math.round(dy / 12) * 12; } now.dx = dx; now.dy = dy; const s = `translate(${dx} ${dy})`; for (const o of sel) sheet.children[page().indexOf(o)].setAttribute('transform', s); sheet.querySelectorAll('.over rect, .over .end').forEach(q => q.setAttribute('transform', s)); return; }
      const [u, v] = now.ar, B = [Math.min(u, x), Math.min(v, y), Math.max(u, x), Math.max(v, y)]; now.e ||= sheet.appendChild(svg('rect', { class: 'area', rx: 6 })); for (const [n, w] of [['x', B[0]], ['y', B[1]], ['width', B[2] - B[0]], ['height', B[3] - B[1]]]) now.e.setAttribute(n, w); now.B = B; return;
    }
    if (tool === 'text') { now.dx = x - now.x; now.dy = y - now.y; if (now.o && Math.hypot(now.dx, now.dy) > 5) { now.go = true; sheet.children[page().indexOf(now.o)].setAttribute('transform', `translate(${now.dx} ${now.dy})`); } return; }
    if (tool === 'rub') { rub(x, y); return; }
    if (KIT[tool]) { const o = now.o; if (o.b) o.b = pull2(tool, o.a, x, y); else o.a = tool === 'M' ? [x, y] : snap(x, y); const n = shape(o); now.e.replaceWith(n); now.e = n; return; }
    const p = now.o.p; if (tool === 'line') { let [u, v] = [x, y]; if (Math.abs(u - p[0]) < 9) u = p[0]; else if (Math.abs(v - p[1]) < 9) v = p[1]; p.length = 2; p.push(u, v); } else { for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) walk(now.raw, ...at(q)); now.o.p = smooth(now.raw); } now.e.setAttribute('d', path(now.o.p));
  });
  let last = [0, 0, 0]; const end = e => {
    if (!P.delete(e.pointerId) || !now) return; const n = now; if (n.pan) { if (!P.size) now = null; return; } now = null; if (e.type === 'pointercancel') { draw(); return; }
    if (tool === 'sel') {
      if (n.h) { if (n.n) change(page().map(o => o === n.o ? n.n : o), [n.n]); return; }
      if (n.mv) { if (n.go && (n.dx || n.dy)) { const B = around(sel), dx = Math.max(-B[0], n.dx), dy = Math.max(-B[1], n.dy), g = sel.some(o => o.k) ? 12 : 1, S = sel.map(o => move(o, Math.ceil(dx / g) * g, Math.ceil(dy / g) * g)); change(page().map(o => sel.includes(o) ? S[sel.indexOf(o)] : o), S); } else { if (n.none && !n.go) sel = []; draw(); const t = Date.now(); if (!n.go && !n.none && t - last[0] < 450 && Math.hypot(n.x - last[1], n.y - last[2]) < 8) { last = [0, 0, 0]; retype(n.x, n.y); } else last = [t, n.x, n.y]; } return; }
      if (n.B) { const B = n.B, hit = page().filter(o => { const q = bounds(o.k ? { ...o, v: '' } : o), cx = (q[0] + q[2]) / 2, cy = (q[1] + q[3]) / 2; return cx > B[0] && cx < B[2] && cy > B[1] && cy < B[3]; }); sel = [...new Set([...n.old, ...hit])]; } draw(); return;
    }
    if (tool === 'text') { if (n.go) change(page().map(o => o === n.o ? { ...o, x: Math.max(0, o.x + n.dx), y: Math.max(0, o.y + n.dy) } : o)); else if (n.o) write(n.o.x, n.o.y, n.o); else write(n.x, Math.max(0, n.y - 13)); return; }
    if (tool === 'rub') { if (n.L !== page()) change(n.L); else draw(); return; } change([...page(), n.o]); if (n.o.k) name(n.o, true);
  };
  sheet.addEventListener('pointerup', end); sheet.addEventListener('pointercancel', end);
  const retype = (x, y) => { const o = find(x, y); if (!o) return; if (o.t !== undefined) write(o.x, o.y, o); else if (o.k) { hide(o); name(o); if (!edit) draw(); } };   // two quick clicks change the words or the value

  /* ---------- open, close, stretch ---------- */
  function show(on) { done(); box.hidden = !on; tab.hidden = on; host.style.zIndex = on ? 21 : 19; tab.setAttribute('aria-expanded', on); document.documentElement.toggleAttribute('data-pad', on); STUDY.set('padon', on ? '1' : ''); if (on) draw(); }
  const LW = 270, LH = 250, room = () => { const d = STUDY.json('padsize', null); if (d) { box.style.width = Math.max(LW, Math.min(HW() - 16, d[0])) + 'px'; box.style.height = Math.max(Math.min(LH, HH() - 16), Math.min(HH() - 16, d[1])) + 'px'; } }, again = () => { frame(); room(); spot.put(); spot2.put(); };
  room(); spot.put(); spot2.put(); addEventListener('resize', again); addEventListener('pageshow', again); VV?.addEventListener('resize', again); VV?.addEventListener('scroll', again); addEventListener('scroll', () => { if (VV && VV.scale > 1) frame(); }, { passive: true });
  let pull = null; box.addEventListener('pointerdown', e => { const g = e.target.dataset?.g; if (!g || e.button) return; e.preventDefault(); done(); const [x, y] = loc(e.clientX, e.clientY); pull = { g, x, y, r: rect(box) }; spot.hold(true); e.target.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e => { if (!pull) return; const { g, r } = pull, [x, y] = loc(e.clientX, e.clientY), dx = x - pull.x, dy = y - pull.y; let l = r.left, t = r.top, R = r.right, b = r.bottom; if (g.includes('w')) l = Math.max(4, Math.min(R - LW, l + dx)); if (g.includes('e')) R = Math.min(HW() - 4, Math.max(l + LW, R + dx)); if (g.includes('n')) t = Math.max(4, Math.min(b - LH, t + dy)); if (g.includes('s')) b = Math.min(HH() - 4, Math.max(t + LH, b + dy)); Object.assign(box.style, { left: l + 'px', top: t + 'px', right: 'auto', bottom: 'auto', width: R - l + 'px', height: b - t + 'px' }); });
  const let_go = () => { if (!pull) return; pull = null; STUDY.set('padsize', JSON.stringify([box.offsetWidth, box.offsetHeight])); spot.hold(false); }; box.addEventListener('pointerup', let_go); box.addEventListener('pointercancel', let_go);
  tab.onclick = () => show(true); new ResizeObserver(fit).observe(body); box.tabIndex = -1; sheet.addEventListener('pointerup', () => { if (!edit) box.focus({ preventScroll: true }); });
  box.addEventListener('keydown', e => {
    const c = e.ctrlKey || e.metaKey, q = e.key.toLowerCase(), hit = () => e.preventDefault(); e.stopPropagation();
    if (c && (q === 'z' || q === 'y')) { hit(); if (q === 'y' || e.shiftKey) step(forth, back); else step(back, forth); } else if (c && q === 'a') { hit(); tool = 'sel'; sel = [...page()]; draw(); } else if (c && (q === 'c' || q === 'x') && sel.length) { hit(); clip = sel; if (q === 'x') gone(); } else if (c && q === 'v' && clip.length) { hit(); clip = paste(clip, GR, GR) || clip; }
    else if ((q === 'delete' || q === 'backspace') && sel.length) { hit(); gone(); } else if (q === 'escape' && (sel.length || KIT[tool])) { hit(); pickTool('sel'); sel = []; draw(); }
  });
  addEventListener('pagehide', done); addEventListener('storage', e => { if (e.key !== 'study.pad' || now || edit) return; try { const d = JSON.parse(e.newValue); if (Array.isArray(d?.p) && d.p.length) { D = d; back = []; forth = []; draw(); } } catch { /* not a pad */ } });
  size = JSON.stringify(D).length; paint(); if (STUDY.get('padon') === '1') show(true);

  /* put a ready drawing (a circuit from the lesson) on the sheet, under what is already there, selected so it can be moved or deleted at once */
  const put = L => { show(true); if (!L.length) return; const B = around(L), y = page().length ? Math.ceil(around(page())[3] / GR) * GR + GR : GR, S = paste(L.map(o => ({ ...o, c: o.c || 'ink' })), Math.ceil((30 - B[0]) / GR) * GR, y + Math.ceil(-B[1] / GR) * GR); if (S) { body.scrollTo({ top: Math.max(0, y - 30), left: 0 }); box.focus({ preventScroll: true }); STUDY.toast('Copied to your notes'); } };
  return { show, put };
})();
