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
  const KEY = { sel: 'A', pen: 'P', line: 'L', text: 'T', rub: 'E', R: 'R', V: 'V', I: 'I', E: 'Shift V', G: 'Shift I', W: 'W', GND: 'G', D: 'N', A: 'C', P: 'U', M: 'M', O: 'O' }, BYKEY = Object.fromEntries(Object.entries(KEY).map(([t, q]) => [q.toLowerCase(), t]));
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
  const keysB = but('Keys', 'Keyboard and mouse shortcuts', () => { list.hidden = !list.hidden; keysB.setAttribute('aria-expanded', !list.hidden); }), list = el('div', 'padkeys'), menu = el('div', 'padmenu'); list.hidden = menu.hidden = true;
  top.append(el('b', '', 'Notes'), keysB, wipe, prev, num, next, but('Close', 'Close the note pad', () => show(false), 'padx'));
  for (const [t, n] of [['sel', 'Select and move'], ['pen', 'Draw'], ['line', 'Straight line'], ['text', 'Write'], ['rub', 'Rub out']]) { bar.append(T[t] = but(t, n, () => pickTool(t))); T[t].title = `${n} (${KEY[t]})`; }
  const kitB = but('kit', 'Circuit parts', () => { kit.hidden = !kit.hidden; STUDY.set('padkit', kit.hidden ? '0' : '1'); if (kit.hidden && KIT[tool]) pickTool('pen'); paint(); }); bar.append(kitB); kit.hidden = (STUDY.get('padkit') || (/circuits1/.test(location.pathname) ? '1' : '0')) !== '1';
  for (const c in INK) { C[c] = but('', { ink: 'Dark', blue: 'Blue', red: 'Red', green: 'Green' }[c], () => { ink = c; if (tool === 'rub') tool = 'pen'; if (edit) edit.a.style.color = INK[c]; else if (sel.length) { const S = sel.map(o => ({ ...o, c })); change(page().map(o => sel.includes(o) ? S[sel.indexOf(o)] : o), S); } paint(); }, 'padc'); C[c].style.setProperty('--c', INK[c]); C[c].onpointerdown = e => { if (edit) e.preventDefault(); }; bar.append(C[c]); }
  const thick = but('', 'Size and smoothness', () => { const on = pens.hidden; STUDY.set('padpens', on ? '1' : '0'); paint(); }, 'padw'), undo = but('undo', 'Undo', () => step(back, forth)), redo = but('redo', 'Redo', () => step(forth, back)); thick.append(el('i')); bar.append(thick, undo, redo);
  /* two sliders for the pen: how thick, and how much a shaky mouse line is made smooth */
  for (const [key, n, lo, hi, st] of [['w', 'Size', 1, 24, .5], ['s', 'Smooth', 0, 12, 1]]) {
    const l = el('label', '', n), r = el('input'), o = el('output'); Object.assign(r, { type: 'range', min: lo, max: hi, step: st, value: PS[key] }); o.textContent = PS[key]; r.setAttribute('aria-label', key === 'w' ? 'Pen size' : 'Smoothness of the line');
    r.oninput = () => { PS[key] = +r.value; o.textContent = r.value; paint(); }; r.onchange = () => { STUDY.set('padpen', JSON.stringify(PS)); if (key === 'w' && sel.some(q => q.p)) { const S = sel.map(q => q.p ? { ...q, w: PS.w } : q); change(page().map(q => sel.includes(q) ? S[sel.indexOf(q)] : q), S); } }; l.append(r, o); pens.append(l);
  }
  for (const p in KIT) { kit.append(T[p] = but(p, KIT[p][0], () => pickTool(p))); T[p].title = `${KIT[p][0]} (${KEY[p]})`; }
  const valB = but('Value', 'Write or change the value', () => { if (sel.length === 1) retype1(sel[0]); }); const trB = but('Transform', 'Source transformation', () => transform()), flB = but('Flip', 'Turn the + and − or the arrow around', () => flip()), chB = but('Change', 'Change into another part', () => { into.hidden = !into.hidden; chB.setAttribute('aria-expanded', !into.hidden); }), into = el('div', 'padinto'), said = el('div', 'padsay'); said.setAttribute('role', 'status'); for (const p of ['R', 'V', 'I', 'E', 'G', 'W']) into.append(but(p, 'Change into: ' + KIT[p][0].toLowerCase(), () => become(p)));
  acts.append(said, into, many, valB, trB, chB, flB, but('Copy', 'Copy the selected things', () => twice()), but('Turn', 'Turn a quarter', () => turn()), but('Delete', 'Delete the selected things', () => gone(), 'padx')); acts.hidden = true;
  list.innerHTML = [['On the keyboard', [['A', 'Arrow: select and move'], ['P', 'Pen'], ['L', 'Straight line'], ['T', 'Write'], ['E', 'Rubber'], ['R', 'Resistor'], ['V', 'Voltage source'], ['I', 'Current source'], ['Shift V, Shift I', 'Dependent sources'], ['W', 'Wire'], ['G', 'Ground'], ['N', 'Node'], ['C', 'Current arrow'], ['U', '+ v −'], ['M', 'Mesh current'], ['O', 'Op amp']]],
    ['On a selected part', [['0 to 9', 'Type its number'], ['Enter', 'Write its value'], ['Space', 'Turn'], ['F', 'Flip + and −, or the arrow'], ['Q', 'Source transformation'], ['B', 'Change into another part'], ['Arrows', 'Move a little. With Shift, more'], ['Delete', 'Remove'], ['Ctrl C, Ctrl V', 'Copy and paste'], ['Ctrl Z, Ctrl Y', 'Undo and redo'], ['Ctrl A', 'Select all'], ['Esc', 'Stop'], ['[ and ]', 'Thinner or thicker pen']]],
    ['With the mouse', [['Drop on a branch', 'The part joins that branch, above or below the source'], ['Drag along a branch', 'The part slides, and can pass the others'], ['Alt and drag', 'Move without joining'], ['Ctrl and drag', 'Drag out a copy'], ['+ on a loose end', 'Click: choose what comes next. Drag: draw a line and choose what it is'], ['Right click on a part', 'Everything you can do with it'], ['Right click on the paper', 'Put a part right there'], ['Middle click', 'Remove'], ['Double click', 'Change the value']]]].map(([h, L]) => `<h4>${h}</h4><dl>${L.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`).join('');
  box.append(top, bar, pens, kit, body, acts, list, menu); for (const g of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) { const h = el('div', 'grip g-' + g); h.dataset.g = g; box.append(h); } host.append(tab, box); document.body.append(host); frame();
  const room4 = { w: HW, h: HH, rect, at: loc }, spot = DRAG(box, 'pad', '.padtop', room4), spot2 = DRAG(tab, 'padtab', '.padtab', room4);

  function paint() {
    for (const t in T) T[t].setAttribute('aria-pressed', t === tool); for (const c in C) C[c].setAttribute('aria-pressed', c === ink && tool !== 'rub'); thick.style.setProperty('--w', Math.min(20, PS.w * 1.3) + 'px'); pens.hidden = (STUDY.get('padpens') || (HW() > 620 ? '1' : '0')) !== '1'; thick.setAttribute('aria-expanded', !pens.hidden); undo.disabled = !back.length; redo.disabled = !forth.length; prev.disabled = !D.i; next.textContent = D.i === D.p.length - 1 ? '+' : '›'; next.title = D.i === D.p.length - 1 ? 'New page' : 'Next page'; next.setAttribute('aria-label', next.title); next.disabled = D.i === D.p.length - 1 && !page().length; num.textContent = `${D.i + 1} of ${D.p.length}`; sheet.dataset.tool = tool;
    kitB.setAttribute('aria-expanded', !kit.hidden); acts.hidden = !sel.length || !!edit; said.hidden = true; valB.hidden = !(sel.length === 1 && can(sel[0])); many.textContent = sel.length > 1 ? `${sel.length} selected` : ''; trB.hidden = !(sel.length < 3 && sel.filter(o => SRC.test(o.k)).length === 1 && sel.every(o => SRC.test(o.k) || o.k === 'R')); flB.hidden = !sel.some(o => /^[VIEGAP]$/.test(o.k)); chB.hidden = !(sel.length && sel.every(o => /^[RVIEGW]$/.test(o.k) || o.p?.length === 4)); if (chB.hidden || !sel.length) into.hidden = true; chB.setAttribute('aria-expanded', !into.hidden);
  }

  const SRC = /^[VIEG]$/, can = o => o.t !== undefined || !!KIT[o.k]?.[1] || /^[LB]$/.test(o.k || ''), retype1 = (o, ch) => { if (o.t !== undefined) write(o.x, o.y, o); else value(o); if (ch && edit) { edit.a.value = ch; edit.a.oninput(); edit.a.setSelectionRange(9, 9); } };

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
      const g = geo(o), rot = `transform="translate(${g.ax} ${g.ay}) rotate(${(Math.atan2(g.uy, g.ux) * 180 / Math.PI).toFixed(2)})"`, { c, len } = g, r = Math.min(/[RB]/.test(o.k) ? 28 : 21, Math.max(6, Math.min(c, len - c) - 2)); let d = '';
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
  const tips = o => o.b ? [o.a, o.b] : o.p?.length === 4 ? [[o.p[0], o.p[1]], [o.p[2], o.p[3]]] : [];
  function over(L = page(), S = sel, quiet) {
    const g = svg('g', { class: 'over' }), n = {}, P = L.filter(o => o.k && o.b && o.k !== 'A' && o.k !== 'P'), key = p => p.map(Math.round).join(); let h = '';
    for (const o of P) for (const p of [o.a, o.b]) (n[key(p)] ??= { p, d: 0 }).d++;
    for (const q in n) { const { p } = n[q]; let d = n[q].d; for (const o of P) if (o.k === 'W' && key(o.a) !== q && key(o.b) !== q && dist(p[0], p[1], ...o.a, ...o.b) < 1) d += 2; if (d > 2) h += `<circle class="dot" cx="${p[0]}" cy="${p[1]}" r="4"/>`; }
    if (tool === 'sel' && !quiet) for (const [x, y] of loose(L)) h += `<g class="plus"><circle cx="${x}" cy="${y}" r="8"/><path d="M${x - 4} ${y}h8M${x} ${y - 4}v8"/></g>`;
    if (S.length) { const [x, y, X, Y] = around(S); h += `<rect x="${x - 6}" y="${y - 6}" width="${X - x + 12}" height="${Y - y + 12}" rx="10"/>`; if (S.length === 1) for (const p of tips(S[0])) if (S[0].p || quiet || !loose(L).some(q => same(p, q))) h += `<circle class="end" cx="${p[0]}" cy="${p[1]}" r="7"/>`; } g.innerHTML = h; return g;
  }
  function draw() { sel = sel.filter(o => page().includes(o)); sheet.replaceChildren(...page().map(shape), over()); fit(); paint(); }
  function change(L, S = []) { back.push(page()); if (back.length > 60) back.shift(); forth = []; D.p[D.i] = L; sel = S; save(); draw(); }
  function step(a, b) { done(); if (!a.length) return; b.push(page()); D.p[D.i] = a.pop(); sel = []; save(); draw(); }

  /* ---------- select: move, copy, turn, delete ---------- */
  const move = (o, dx, dy) => o.p ? { ...o, p: o.p.map((v, i) => v + (i % 2 ? dy : dx)) } : o.k ? { ...o, a: [o.a[0] + dx, o.a[1] + dy], ...(o.b ? { b: [o.b[0] + dx, o.b[1] + dy] } : {}) } : { ...o, x: o.x + dx, y: o.y + dy };
  const paste = (L, dx, dy) => { if (!L.length || full()) return; const S = L.map(o => move(o, dx, dy)); tool = 'sel'; change([...page(), ...S], S); return S; }, twice = () => paste(sel, GR, GR), gone = () => { if (sel.length) change(page().filter(o => !sel.includes(o))); };
  function turn() {
    if (!sel.length) return; const B = around(sel.map(o => o.k ? { ...o, v: '' } : o)), cx = (B[0] + B[2]) / 2, cy = (B[1] + B[3]) / 2, q = (x, y) => [cx - (y - cy), cy + (x - cx)], SD = { t: 'r', r: 'b', b: 'l', l: 't', tl: 'tr', tr: 'br', br: 'bl', bl: 'tl' };
    let S = sel.map(o => o.p ? { ...o, p: o.p.map((_, i) => i % 2 ? 0 : q(o.p[i], o.p[i + 1])).filter(Boolean).flat() } : o.k ? { ...o, a: q(...o.a), ...(o.b ? { b: q(...o.b) } : {}), ...(o.s ? { s: SD[o.s] } : {}) } : { ...o, x: q(o.x, o.y)[0], y: q(o.x, o.y)[1] }); const N = S.map(o => o.k ? { ...o, v: '' } : o).map(bounds), up = v => Math.max(0, Math.ceil(-v / GR) * GR), dx = up(Math.min(...N.map(b => b[0]))), dy = up(Math.min(...N.map(b => b[1]))); if (dx || dy) S = S.map(o => move(o, dx, dy)); change(page().map(o => sel.includes(o) ? S[sel.indexOf(o)] : o), S);
  }

  /* ---------- change a part into another one, turn it around, and the source transformation ---------- */
  const swapIn = (m, S) => change(page().map(o => m.has(o) ? m.get(o) : o), S || sel.map(o => m.get(o) || o)), other = o => ({ ...o, a: o.b, b: o.a, ...(o.f ? { f: 1 - o.f } : {}) });
  const flip = () => { const m = new Map(sel.filter(o => /^[VIEGAP]$/.test(o.k)).map(o => [o, other(o)])); if (m.size) swapIn(m); };
  function become(t) {
    const m = new Map(sel.filter(o => o.k !== t).map(o => { if (o.p) return [o, { k: t, a: [o.p[0], o.p[1]], b: [o.p[2], o.p[3]], c: o.c }]; const n = { ...(/[VE]/.test(o.k) && /[IG]/.test(t) || /[IG]/.test(o.k) && /[VE]/.test(t) ? other(o) : o), k: t }, q = String(o.v || '').match(/^([-−]?[\d.]+)\s*([kmMµ]?)(Ω|V|A)$/); if (t === 'W') { delete n.v; delete n.f; } else if (q) n.v = KIT[t][2] ? `${q[1]} ${q[2]}${KIT[t][2]}` : q[1]; return [o, n]; })); into.hidden = true; if (m.size) swapIn(m); else paint();   // the arrow of a current source points to where the + was
  }
  const same = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 2, on = (w, p) => dist(p[0], p[1], ...w.a, ...w.b) < 1.5, pins = o => o.k === 'O' ? [[o.a[0], o.a[1] - 24], [o.a[0], o.a[1] + 24], [o.a[0] + 86, o.a[1]]] : o.b ? [o.a, o.b] : [o.a], wired = L => L.filter(o => o.k && !/^[APML]$/.test(o.k));
  /* which ends are joined: the same number means the same node */
  function nodes(L) {
    const P = wired(L).flatMap(o => pins(o).map(p => ({ o, p }))), up = P.map((_, i) => i), top = i => up[i] === i ? i : (up[i] = top(up[i])), G = P.findIndex(q => q.o.k === 'GND'); P.forEach((q, i) => { for (let j = 0; j < i; j++) if (same(q.p, P[j].p)) up[top(i)] = top(j); if (G >= 0 && q.o.k === 'GND') up[top(i)] = top(G); });
    for (const w of L) if (w.k === 'W') { const a = P.findIndex(q => q.o === w); P.forEach((q, i) => { if (on(w, q.p)) up[top(i)] = top(a); }); } return { at: p => { const i = P.findIndex(q => same(q.p, p)); return i < 0 ? -1 : top(i); }, count: n => P.filter((q, i) => top(i) === n && q.o.k !== 'W' && !(q.o.k === 'D' && !q.o.o)).length };
  }
  const MU = { k: 1e3, m: 1e-3, M: 1e6, 'µ': 1e-6 }, read = v => { const m = String(v || '').replace('−', '-').match(/^(-?\d*\.?\d+)\s*([kmMµ]?)\s*(?:Ω|V|A)?$/); return m ? m[1] * (MU[m[2]] || 1) : NaN; }, nice = x => String(+x.toPrecision(4)).replace('-', '−'), unit = (x, u) => u === 'A' && x && Math.abs(x) < .1 ? nice(x * 1e3) + ' mA' : nice(x) + ' ' + u;
  function result(v, r, toI, dep) {                                                       // I = V ÷ R or V = I × R, also for 2i_x and for letters
    if (!v || !r) return ''; const R = read(r), S = read(v), f = x => toI ? x / R : x * R, u = toI ? 'A' : 'V'; if (R && !isNaN(S)) return dep ? nice(f(S)) : unit(f(S), u); const m = String(v).replace('−', '-').match(/^(-?\d*\.?\d*)\s*([A-Za-z].*)$/); if (dep && R && m) { const x = nice(f(m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1])); return (x === '1' ? '' : x === '−1' ? '−' : x + ' ') + m[2]; } return `${v} ${toI ? '÷' : '×'} ${r}`;
  }
  const tell = t => { said.textContent = t; said.hidden = false; };
  function transform() {
    const S = sel.find(o => SRC.test(o.k)), pickR = sel.find(o => o.k === 'R'), L = page(); if (!S) return; const toI = /[VE]/.test(S.k), dep = /[EG]/.test(S.k), N = nodes(L), A = N.at(S.a), B = N.at(S.b), mid = r => { const q = [N.at(r.a), N.at(r.b)]; return [A, B].find((n, i) => q.includes(n) && !q.includes(i ? A : B) && N.count(n) === 2); };
    const c = o => [(o.a[0] + o.b[0]) / 2, (o.a[1] + o.b[1]) / 2], far = r => Math.hypot(c(r)[0] - c(S)[0], c(r)[1] - c(S)[1]), fits = L.filter(o => o.k === 'R' && (toI ? mid(o) !== undefined : (N.at(o.a) === A && N.at(o.b) === B) || (N.at(o.a) === B && N.at(o.b) === A))).sort((a, b) => far(a) - far(b)), r = pickR ? fits.find(o => o === pickR) : fits[0];
    if (!r) { tell(toI ? 'It needs a resistor in series with this source, with nothing between them' : 'It needs a resistor in parallel with this source, joined at both ends'); return; }
    const v = result(S.v, r.v, toI, dep), n = { ...other(S), k: toI ? dep ? 'G' : 'I' : dep ? 'E' : 'V', v }, say = v && !isNaN(read(S.v)) && !isNaN(read(r.v)) ? toI ? `I = V ÷ R = ${v}. R stays ${r.v}, now in parallel` : `V = I × R = ${v}. R stays ${r.v}, now in series` : toI ? 'I = V ÷ R. R is now in parallel' : 'V = I × R. R is now in series'; let R, M;
    if (toI) {
      /* the resistor becomes a wire, and stands beside the source */
      const m = N.at(S.a) === mid(r) ? S.a : S.b, p = m === S.a ? S.b : S.a, len = Math.hypot(m[0] - p[0], m[1] - p[1]), end = N.at(r.a) === mid(r) ? r.b : r.a; let u = [-(m[1] - p[1]) / len, (m[0] - p[0]) / len], d = (end[0] - m[0]) * u[0] + (end[1] - m[1]) * u[1]; if (Math.abs(d) < 20) { d = 0; if (u[0] < -.1 || (Math.abs(u[0]) <= .1 && u[1] < 0)) u = u.map(x => -x); } else if (d < 0) { u = u.map(x => -x); d = -d; }
      const off = !d || d >= 130 ? 84 : Math.max(48, d * .65), q = x => [x[0] + u[0] * off, x[1] + u[1] * off], hz = Math.abs(u[0]) > Math.abs(u[1]), side = hz ? u[0] > 0 ? 'r' : 'l' : u[1] > 0 ? 'b' : 't'; n.s = { r: 'l', l: 'r', b: 't', t: 'b' }[side]; R = { k: 'R', a: q(m), b: q(p), v: r.v, c: r.c, s: side }; const W = { k: 'W', a: r.a, b: r.b, c: r.c }; M = L.map(o => o === S ? n : o === r ? W : o);
      for (const x of [m, p]) { let at = x; const to = q(x); for (let i = 0; i < 40 && !same(at, to); i++) { let best = at, D = Math.hypot(to[0] - at[0], to[1] - at[1]); for (const w of M) if (w.k === 'W' && on(w, at)) for (const e of [w.a, w.b, to]) if (on(w, e) && dist(e[0], e[1], ...at, ...to) < 1) { const g = Math.hypot(to[0] - e[0], to[1] - e[1]); if (g < D - .5) { D = g; best = e; } } if (best === at) break; at = best; } if (!same(at, to)) M.push({ k: 'W', a: [...at], b: to, c: S.c }); }   // only the piece of wire that is missing
      M.push(R);
    } else {
      /* the resistor leaves its place, with the loose wires it had, and goes in line with the source */
      M = L.filter(o => o !== r); const touch = (p, not) => wired(M).filter(o => o !== not && (o.k === 'W' ? on(o, p) : pins(o).some(x => same(x, p)))); for (let p of [r.a, r.b]) for (let i = 0; i < 20; i++) { const w = touch(p); if (w.length !== 1 || w[0].k !== 'W' || !(same(w[0].a, p) || same(w[0].b, p))) break; p = same(w[0].a, p) ? w[0].b : w[0].a; M = M.filter(o => o !== w[0]); }
      let best = null; for (const s of [n.a, n.b]) { let at = s, was = S; for (let i = 0; i < 20; i++) { const w = touch(at, was); if (w.length !== 1 || w[0].k !== 'W' || !(same(w[0].a, at) || same(w[0].b, at))) break; const W = w[0], e = same(W.a, at) ? W.b : W.a, far = x => Math.hypot(x[0] - at[0], x[1] - at[1]); let T = e; for (const o of wired(M)) if (o !== W) for (const x of pins(o)) if (on(W, x) && far(x) > 3 && far(x) < far(T) - 2) T = x; if (far(T) >= 60 && far(T) > (best?.d || 0) * 1.3) best = { W, at, T, e, d: far(T) }; if (T !== e) break; at = e; was = W; } }
      if (best) { R = { k: 'R', a: best.at, b: best.T, v: r.v, c: r.c }; M = M.flatMap(o => o === S ? [n] : o === best.W ? same(best.T, best.e) ? [R] : [R, { ...o, a: best.T, b: best.e }] : [o]); }
      else { const len = Math.hypot(n.b[0] - n.a[0], n.b[1] - n.a[1]); if (len < 76) { tell('There is no room. Make the source longer first'); return; } const h = c(n); R = { k: 'R', a: h, b: n.b, v: r.v, c: r.c, ...(n.s ? { s: n.s } : {}) }; n.b = h; delete n.f; M = M.flatMap(o => o === S ? [n, R] : [o]); }
    }
    const e = around(M), dx = Math.max(0, 10 - e[0]), dy = Math.max(0, 10 - e[1]), K = new Map(M.map(o => [o, dx || dy ? move(o, dx, dy) : o])); change([...K.values()], [K.get(n), K.get(R)]); tell(say);   // nothing may end outside the paper
  }

  /* ---------- a branch is a straight run of wires and parts. A part that is dropped on it joins it in series, where it was dropped, and can slide along it ---------- */
  const COMP = /^[RVIEGB]$/, LINE = /^[RVIEGBW]$/, mid2 = o => { const g = geo(o); return [g.mx, g.my]; }, touchers = (L, q, not = []) => wired(L).filter(o => !not.includes(o) && (o.k === 'W' ? on(o, q) : pins(o).some(x => same(x, q)))), loose = L => { const W = wired(L); return W.flatMap(o => o.b || o.k === 'O' ? pins(o).filter(p => touchers(W, p, [o]).length === 0) : []); };
  function lane(L, h, p) {
    let u = [h.b[0] - h.a[0], h.b[1] - h.a[1]]; const len = Math.hypot(...u) || 1; u = u.map(v => v / len); if (u[0] + u[1] < -.01) u = u.map(v => -v); const t = q => (q[0] - h.a[0]) * u[0] + (q[1] - h.a[1]) * u[1], at = c => [h.a[0] + u[0] * c, h.a[1] + u[1] * c], use = new Map(), all = wired(L);
    const span = (o, q) => { let lo = Math.min(t(o.a), t(o.b)), hi = Math.max(t(o.a), t(o.b)); const l0 = lo, h0 = hi; if (o.k === 'W') for (const x of all) if (x !== o) for (const y of pins(x)) if (on(o, y)) { const c = t(y); if (c > l0 + 2 && c < h0 - 2) { if (c <= q) lo = Math.max(lo, c); else hi = Math.min(hi, c); } } use.set(o, [l0, h0]); return [lo, hi, l0, h0]; };
    let [lo, hi, l0, h0] = span(h, t(p)); const grow = s => { let cur = h, e = s > 0 ? hi : lo, whole = s > 0 ? hi === h0 : lo === l0; for (let i = 0; i < 40 && whole; i++) { const w = touchers(all, at(e), [cur]); if (w.length !== 1 || !LINE.test(w[0].k) || use.has(w[0])) break; const o = w[0], far = same(o.a, at(e)) ? o.b : same(o.b, at(e)) ? o.a : null; if (!far || (t(far) - e) * s < 2 || Math.hypot(at(t(far))[0] - far[0], at(t(far))[1] - far[1]) > 1.5) break; const r = span(o, e + s); whole = s > 0 ? r[1] === r[3] : r[0] === r[2]; e = s > 0 ? r[1] : r[0]; cur = o; } return e; };
    hi = grow(1); lo = grow(-1); const own = [...use.keys()], ends = [lo, hi].map(e => touchers(all, at(e), own).length + own.filter(o => o.k === 'W' && t(o.a) !== e && t(o.b) !== e && Math.min(t(o.a), t(o.b)) < e - 2 && Math.max(t(o.a), t(o.b)) > e + 2).length); return { lo, hi, u, t, at, use, ends, comps: own.filter(o => COMP.test(o.k)).map(o => ({ o, c: t(mid2(o)) })) };
  }
  function build(L, N, items) {                                                            // the branch again, with these parts in this order. Parts that are too close make room
    const M = L.filter(o => !N.use.has(o)), made = new Map(), n = items.length; let { lo, hi } = N; for (const [o, [l, h]] of N.use) if (o.k === 'W') { if (l < lo - 2) M.push({ ...o, a: N.at(l), b: N.at(lo) }); if (h > hi + 2) M.push({ ...o, a: N.at(hi), b: N.at(h) }); }
    if (!n) { M.push({ k: 'W', a: N.at(lo), b: N.at(hi), c: 'ink' }); return { M, made }; } if (hi - lo < n * 76 && !N.ends[1]) hi = lo + n * 76; else if (hi - lo < n * 76 && !N.ends[0]) lo = hi - n * 76; if ((hi - lo) / n < 36) return null;
    const S = [...items].sort((a, b) => a.c - b.c), g = Math.min(66, (hi - lo) / n); let at = lo - g / 2; for (const q of S) q.z = at = Math.max(q.c, at + g); at = hi + g / 2; for (const q of [...S].reverse()) q.z = at = Math.min(q.z, at - g);
    S.forEach((q, i) => { const s0 = i ? (S[i - 1].z + q.z) / 2 : lo, s1 = i < n - 1 ? (q.z + S[i + 1].z) / 2 : hi, v = [q.o.b[0] - q.o.a[0], q.o.b[1] - q.o.a[1]], d = v[0] * N.u[0] + v[1] * N.u[1], side = Math.abs(d) < .4 * Math.hypot(...v), fwd = side ? v[0] + v[1] >= 0 : d > 0, f = fwd ? (q.z - s0) / (s1 - s0) : (s1 - q.z) / (s1 - s0), o = { ...q.o, a: N.at(fwd ? s0 : s1), b: N.at(fwd ? s1 : s0) }; delete o.f; if (Math.abs(f - .5) > .004) o.f = f; if (side) delete o.s; made.set(q.o, o); M.push(o); }); return { M, made };
  }
  function drop(L, o, c, reach2 = 18, edge = 4) {                                          // is there a branch under this place?
    let h = null, m = reach2; for (const q of L) if (q !== o && LINE.test(q.k || '')) { const d = dist(c[0], c[1], ...q.a, ...q.b); if (d < m) { m = d; h = q; } } if (!h) return null; const N = lane(L, h, c), t = N.t(c); if (t < N.lo + edge || t > N.hi - edge) return null; const B = build(L, N, [...N.comps, { o, c: t }]); return B && [B.M, B.made.get(o)];
  }
  /* picking a part up: what stays behind when it leaves its branch */
  function lift(o, L, fresh) {
    const c = mid2(o), P = { o, c, L, stay: L, join: L }; if (fresh) return P; const bare = L.filter(q => q !== o); P.stay = P.join = bare; if (!COMP.test(o.k)) return { ...P, plain: true };
    const N = lane(L, o, c), rest = N.comps.filter(q => q.o !== o), [p, q] = N.ends; if (rest.length) { const B = build(L, N, rest); if (B) P.stay = P.join = B.M; } else if (p && q) { const B = build(L, N, p === 1 || q === 1 ? [] : [{ o, c: N.t(c) }]); if (B) P.join = B.M.filter(x => x !== B.made.get(o)); }   // in series a wire takes its place, a whole parallel branch goes away
    if (rest.length || (p && q)) P.N = N; P.rest = rest; return P;
  }
  function plan(P, dx, dy, free) {
    const { o } = P, c = [P.c[0] + dx, P.c[1] + dy]; if (!free && !P.plain) { if (P.N) { const t = P.N.t(c), q = P.N.at(t); if (Math.hypot(q[0] - c[0], q[1] - c[1]) < 20 && t > P.N.lo - 12 && t < P.N.hi + 12) { const B = build(P.L, P.N, [...P.rest, { o, c: t }]); if (B) return [B.M, B.made.get(o)]; } } const D = drop(P.join, o, c); if (D) return D; }
    const [u, v] = free ? [0, 0] : pullTo([o.a, o.b].map(([a, b]) => [a + dx, b + dy]), ends(P.stay), 10, 5), n = move(o, dx + u, dy + v); return [[...P.stay, n], n];
  }
  const shift0 = (L, S) => { const e = around(S), dx = Math.max(0, 4 - e[0]), dy = Math.max(0, 4 - e[1]); if (!dx && !dy) return [L, S]; const K = new Map(S.map(o => [o, move(o, dx, dy)])); return [L.map(o => K.get(o) || o), S.map(o => K.get(o))]; };

  /* ---------- put a part at a place, or on a loose end ---------- */
  function place(t, x, y) {
    if (full()) return; done(); tool = 'sel'; const L = KIT[t][3], o = { k: t, a: [x, y], c: ink }; if (L) { if (t === 'P') { o.a = [x, y - L / 2]; o.b = [x, y + L / 2]; } else { o.a = [x - L / 2, y]; o.b = [x + L / 2, y]; } } if (t === 'O') o.u = 0; const D = COMP.test(t) && drop(page(), o, [x, y], 14, 14), [M, S] = D ? [D[0], [D[1]]] : shift0([...page(), o], [o]); change(M, S); name(S[0], true);
  }
  function extend(t, q) {
    if (full()) return; done(); tool = 'sel'; const o = touchers(page(), q)[0] || page().find(z => tips(z).some(p => same(p, q))), T = o ? tips(o) : [], e = T.length ? same(T[0], q) ? T[1] : T[0] : [q[0] - 1, q[1]], len = Math.hypot(q[0] - e[0], q[1] - e[1]) || 1, L = KIT[t][3] || 0; let d = [(q[0] - e[0]) / len, (q[1] - e[1]) / len]; if (q[0] + d[0] * L < 12 || q[1] + d[1] * L < 12) d = Math.abs(d[0]) > Math.abs(d[1]) ? [0, 1] : [1, 0]; const n = { k: t, a: [...q], c: ink }; if (L) n.b = reach(q, q[0] + d[0] * L, q[1] + d[1] * L); if (t === 'O') n.u = 0; change([...page(), n], [n]); name(n, true);
  }
  let picks = null; const shut = () => { menu.hidden = true; picks = null; };
  function open(x, y, title, L, grid) {                                                     // a small menu at the mouse. Its keys work too
    menu.replaceChildren(el('b', '', title)); menu.classList.toggle('grid', !!grid); picks = {}; for (const [ic, n, key, f] of L) { const b = but(IC[ic] ? ic : n, n, () => { shut(); f(); }); if (!grid) b.append(el('kbd', '', key)); b.title = key ? `${n} (${key})` : n; menu.append(b); if (key) picks[key.toLowerCase()] = () => { shut(); f(); }; } menu.hidden = false; const [bx, by] = loc(x, y), r = rect(box); menu.style.left = Math.max(6, Math.min(r.width - menu.offsetWidth - 8, bx - r.left)) + 'px'; menu.style.top = Math.max(6, Math.min(r.height - menu.offsetHeight - 8, by - r.top)) + 'px';
  }
  const asPart = (L, f) => L.map(t => [t, KIT[t][0], KEY[t], () => f(t)]), deeds = () => [can(sel[0]) && sel.length === 1 && ['Value', 'Value', 'Enter', () => retype1(sel[0])], !trB.hidden && ['Transform', 'Transform', 'Q', transform], !chB.hidden && ['Change', 'Change', 'B', () => { into.hidden = false; chB.setAttribute('aria-expanded', true); }], !flB.hidden && ['Flip', 'Flip', 'F', flip], ['Turn', 'Turn', 'Space', turn], ['Copy', 'Copy', '', twice], ['Delete', 'Delete', 'Delete', gone]].filter(Boolean);
  sheet.addEventListener('contextmenu', e => { e.preventDefault(); done(); shut(); const [x, y] = at(e), o = find(x, y); if (o) { if (!sel.includes(o)) sel = [o]; tool = 'sel'; draw(); open(e.clientX, e.clientY, sel.length > 1 ? `${sel.length} selected` : KIT[o.k]?.[0] || 'Selected', deeds()); } else open(e.clientX, e.clientY, 'Put here', asPart(Object.keys(KIT), t => place(t, x, y)), true); });
  sheet.addEventListener('auxclick', e => { if (e.button !== 1) return; e.preventDefault(); const [x, y] = at(e), o = find(x, y); if (o) change(page().filter(q => q !== o)); });
  sheet.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); }); box.addEventListener('pointerdown', e => { if (!menu.contains(e.target)) shut(); }, true); body.addEventListener('scroll', shut);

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
      t = t.trim(); const m = t.replace(',', '.').match(/^([-−]?\d*\.?\d+)\s*([kKmMµu]?)$/); if (m && K?.[2]) t = `${m[1].replace('-', '−')} ${m[2].replace('K', 'k').replace('u', 'µ')}${K[2]}`; if (t === (o.v || '') && o.c === ink) { draw(); return; } const q = { ...o, v: t, c: ink }, L = page().map(z => z === o ? q : z); if (fresh) { D.p[D.i] = L; if (tool === 'sel') sel = [q]; save(); draw(); } else change(L, [q]);   // 4 becomes 4 Ω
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
  /* nothing jumps from square to square. A part follows the mouse, and it only clicks into place close to the end of another part, or in line with one */
  const ends = L => L.flatMap(o => o.k ? o.b ? [o.a, o.b] : [o.a] : []), pullTo = (M, E, far, line) => { let b = null, m = far, dx = 0, dy = 0, u = line, v = line; for (const [x, y] of M) for (const [X, Y] of E) { const d = Math.hypot(X - x, Y - y); if (d < m) { m = d; b = [X - x, Y - y]; } if (Math.abs(X - x) < u) { u = Math.abs(X - x); dx = X - x; } if (Math.abs(Y - y) < v) { v = Math.abs(Y - y); dy = Y - y; } } return b || [dx, dy]; };
  const snap = (x, y, not) => { const [dx, dy] = pullTo([[x, y]], ends(page().filter(o => o !== not)), 12, 6); return [x + dx, y + dy]; };
  const reach = (a, x, y, not) => { const q = snap(x, y, not); if (Math.abs(y - a[1]) < .2 * Math.abs(x - a[0])) return [q[0], a[1]]; if (Math.abs(x - a[0]) < .2 * Math.abs(y - a[1])) return [a[0], q[1]]; return q; };   // nearly level or upright becomes exactly straight
  const pull2 = (t, a, x, y) => { const b = reach(a, x, y), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, m = /[RVIEG]/.test(t) ? 48 : 20; return d >= m ? b : [a[0] + (b[0] - a[0]) * m / d, a[1] + (b[1] - a[1]) * m / d]; }, usual = (t, a) => t === 'P' ? [a[0], a[1] + KIT.P[3]] : [a[0] + KIT[t][3], a[1]];
  /* a part that is already there and can have a value: its middle or its label is under the mouse */
  const named = (x, y) => page().findLast(o => o.k && (KIT[o.k]?.[1] || /[LB]/.test(o.k)) && near(o, x, y, 0) && (!o.b || Math.hypot(x - geo(o).mx, y - geo(o).my) < 26 || dist(x, y, ...o.a, ...o.b) > 9)), value = o => { hide(o); name(o); };
  sheet.addEventListener('pointerdown', e => {
    if (e.button) return; if (e.pointerType === 'pen') pen = true; P.set(e.pointerId, [e.clientX, e.clientY]); try { sheet.setPointerCapture(e.pointerId); } catch { /* gone already */ }
    if (P.size > 1 || (pen && e.pointerType === 'touch')) { if (now) draw(); now = { pan: true }; return; } e.preventDefault(); if (edit) { done(); if (tool === 'text') { now = null; return; } } const [x, y] = at(e);
    if (tool === 'sel') {
      const tip = loose(page()).find(q => Math.hypot(q[0] - x, q[1] - y) < 11); if (sel.length === 1) for (const [i, q] of tips(sel[0]).entries()) if (Math.hypot(q[0] - x, q[1] - y) < 12) { now = { h: 'ab'[i], o: sel[0], x, y, q }; return; }
      if (tip) { now = { tip, x, y }; return; }
      const o = find(x, y); if (o && e.shiftKey) sel = sel.includes(o) ? sel.filter(q => q !== o) : [...sel, o]; else if (o && !sel.includes(o)) sel = [o]; now = o || (sel.length > 1 && inside(around(sel), x, y, 4)) ? { mv: true, x, y, dx: 0, dy: 0, none: !o } : { ar: [x, y], old: e.shiftKey ? sel : [] }; if (now.ar) sel = now.old; draw(); return;
    }
    if (tool === 'text') { now = { o: page().findLast(o => o.t !== undefined && near(o, x, y, 6)), v: named(x, y), x, y, dx: 0, dy: 0 }; return; } if (tool === 'rub') { now = { L: page() }; rub(x, y); return; } if (full()) return;
    if (KIT[tool]) { const o = { k: tool, a: /[MP]/.test(tool) ? [x, y] : snap(x, y), c: ink }; if (KIT[tool][3]) o.b = usual(tool, o.a); if (tool === 'O') o.u = 0; now = { o, x, y, old: named(x, y), e: shape(o) }; now.e.style.opacity = 0; sheet.append(now.e); return; }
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
      if ((now.h || now.tip) && !now.go) { if (Math.hypot(x - now.x, y - now.y) < 5) return; now.go = true; }
      if (now.tip) { const b = reach(now.tip, x, y); if (Math.hypot(b[0] - now.tip[0], b[1] - now.tip[1]) < 14) return; now.n = { k: 'W', a: [...now.tip], b, c: ink }; const g = shape(now.n); if (now.e) now.e.replaceWith(g); else sheet.append(g); now.e = g; return; }
      if (now.h) { const o = now.o, T = tips(o), far = T[now.h === 'a' ? 1 : 0], q = reach(far, x, y, o); if (Math.hypot(q[0] - far[0], q[1] - far[1]) < 24) return; now.n = o.p ? { ...o, p: now.h === 'a' ? [...q, ...far] : [...far, ...q] } : { ...o, [now.h]: q }; const i = page().indexOf(o); sheet.children[i].replaceWith(shape(now.n)); return; }
      if (now.mv) { let dx = x - now.x, dy = y - now.y; if (!now.go) { if (Math.hypot(dx, dy) < 5) return; now.go = true; if (e.ctrlKey || e.metaKey) { const S = sel.map(o => move(o, 0, 0)); change([...page(), ...S], S); now.made = true; } if (sel.length === 1 && sel[0].b) now.P = lift(sel[0], now.made ? page().filter(o => o !== sel[0]) : page(), now.made); }
        if (now.P) { const [M, n] = plan(now.P, dx, dy, e.altKey); now.M = M; now.n = n; sheet.replaceChildren(...M.map(shape), over(M, [n], true)); return; } if (sel.some(o => o.k)) { const [u, v] = pullTo(ends(sel).map(([a, b]) => [a + dx, b + dy]), ends(page().filter(o => !sel.includes(o))), 10, 5); dx += u; dy += v; } now.dx = dx; now.dy = dy; const s = `translate(${dx} ${dy})`; for (const o of sel) sheet.children[page().indexOf(o)].setAttribute('transform', s); sheet.querySelectorAll('.over rect, .over .end').forEach(q => q.setAttribute('transform', s)); sheet.querySelectorAll('.over .dot').forEach(q => q.remove()); return; }
      const [u, v] = now.ar, B = [Math.min(u, x), Math.min(v, y), Math.max(u, x), Math.max(v, y)]; now.e ||= sheet.appendChild(svg('rect', { class: 'area', rx: 6 })); for (const [n, w] of [['x', B[0]], ['y', B[1]], ['width', B[2] - B[0]], ['height', B[3] - B[1]]]) now.e.setAttribute(n, w); now.B = B; return;
    }
    if (tool === 'text') { now.dx = x - now.x; now.dy = y - now.y; if (now.o && Math.hypot(now.dx, now.dy) > 5) { now.go = true; sheet.children[page().indexOf(now.o)].setAttribute('transform', `translate(${now.dx} ${now.dy})`); } return; }
    if (tool === 'rub') { rub(x, y); return; }
    if (KIT[tool]) { const o = now.o; if (!now.go && Math.hypot(x - now.x, y - now.y) < 5) return; if (!now.go && now.old?.b && now.old.k !== 'P' && Math.hypot(...mid2(now.old).map((v, i) => v - [now.x, now.y][i])) < 24) { tool = 'sel'; sel = [now.old]; now = { mv: true, x: now.x, y: now.y, dx: 0, dy: 0 }; draw(); return; } now.go = true; if (o.b) o.b = pull2(tool, o.a, x, y); else o.a = tool === 'M' ? [x, y] : snap(x, y); const n = shape(o); now.e.replaceWith(n); now.e = n; return; }
    const p = now.o.p; if (tool === 'line') { let [u, v] = [x, y]; if (Math.abs(u - p[0]) < 9) u = p[0]; else if (Math.abs(v - p[1]) < 9) v = p[1]; p.length = 2; p.push(u, v); } else { for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) walk(now.raw, ...at(q)); now.o.p = smooth(now.raw); } now.e.setAttribute('d', path(now.o.p));
  });
  let last = [0, 0, 0]; const end = e => {
    if (!P.delete(e.pointerId) || !now) return; const n = now; if (n.pan) { if (!P.size) now = null; return; } now = null; if (e.type === 'pointercancel') { draw(); return; }
    if (tool === 'sel') {
      if (n.h && n.n) { change(page().map(o => o === n.o ? n.n : o), [n.n]); return; }
      const two = ['W', 'R', 'V', 'I', 'E', 'G']; if ((n.tip || n.h) && !n.go) { const q = n.tip || n.q, r = [e.clientX + 14, e.clientY + 10]; if (touchers(page(), q).length < 2) open(...r, 'What comes next?', asPart([...two, 'GND', 'D', 'O'], t => extend(t, q)), true); return; }
      if (n.tip) { if (!n.n) { draw(); return; } change([...page(), n.n], [n.n]); open(e.clientX + 14, e.clientY + 10, 'What is this line?', asPart(two, t => { const o = sel[0]; if (!o || t === 'W') return; become(t); name(sel[0], true); }), true); return; }
      if (n.h) return; if (n.P) { if (n.go && n.M) { const [M, S] = shift0(n.M, [n.n]); change(M, S); } else draw(); return; }
      if (n.mv) { if (n.go && (n.dx || n.dy)) { const B = around(sel), dx = Math.max(-B[0], n.dx), dy = Math.max(-B[1], n.dy), S = sel.map(o => move(o, dx, dy)); change(page().map(o => sel.includes(o) ? S[sel.indexOf(o)] : o), S); } else { if (n.none && !n.go) sel = []; draw(); const t = Date.now(); if (!n.go && !n.none && t - last[0] < 450 && Math.hypot(n.x - last[1], n.y - last[2]) < 8) { last = [0, 0, 0]; retype(n.x, n.y); } else last = [t, n.x, n.y]; } return; }
      if (n.B) { const B = n.B, hit = page().filter(o => { const q = bounds(o.k ? { ...o, v: '' } : o), cx = (q[0] + q[2]) / 2, cy = (q[1] + q[3]) / 2; return cx > B[0] && cx < B[2] && cy > B[1] && cy < B[3]; }); sel = [...new Set([...n.old, ...hit])]; } draw(); return;
    }
    if (tool === 'text') { if (n.go) change(page().map(o => o === n.o ? { ...o, x: Math.max(0, o.x + n.dx), y: Math.max(0, o.y + n.dy) } : o)); else if (n.o) write(n.o.x, n.o.y, n.o); else if (n.v) value(n.v); else write(n.x, Math.max(0, n.y - 13)); return; }
    if (tool === 'rub') { if (n.L !== page()) change(n.L); else draw(); return; } if (n.o.k && n.old && !n.go) { draw(); value(n.old); return; } if (COMP.test(n.o.k) && !n.go) { const D = drop(page(), n.o, [n.x, n.y], 11, 14); if (D) { change(D[0]); name(D[1], true); return; } } change([...page(), n.o]); if (n.o.k) name(n.o, true);
  };
  sheet.addEventListener('pointerup', end); sheet.addEventListener('pointercancel', end);
  const retype = (x, y) => { const o = find(x, y); if (!o) return; if (o.t !== undefined) write(o.x, o.y, o); else if (o.k) { value(o); if (!edit) draw(); } };   // two quick clicks change the words or the value

  /* ---------- open, close, stretch ---------- */
  function show(on) { done(); box.hidden = !on; tab.hidden = on; host.style.zIndex = on ? 21 : 19; tab.setAttribute('aria-expanded', on); document.documentElement.toggleAttribute('data-pad', on); STUDY.set('padon', on ? '1' : ''); if (on) draw(); }
  const LW = 270, LH = 250, room = () => { const d = STUDY.json('padsize', null); if (d) { box.style.width = Math.max(LW, Math.min(HW() - 16, d[0])) + 'px'; box.style.height = Math.max(Math.min(LH, HH() - 16), Math.min(HH() - 16, d[1])) + 'px'; } }, again = () => { frame(); room(); spot.put(); spot2.put(); };
  room(); spot.put(); spot2.put(); addEventListener('resize', again); addEventListener('pageshow', again); VV?.addEventListener('resize', again); VV?.addEventListener('scroll', again); addEventListener('scroll', () => { if (VV && VV.scale > 1) frame(); }, { passive: true });
  let pull = null; box.addEventListener('pointerdown', e => { const g = e.target.dataset?.g; if (!g || e.button) return; e.preventDefault(); done(); const [x, y] = loc(e.clientX, e.clientY); pull = { g, x, y, r: rect(box) }; spot.hold(true); e.target.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e => { if (!pull) return; const { g, r } = pull, [x, y] = loc(e.clientX, e.clientY), dx = x - pull.x, dy = y - pull.y; let l = r.left, t = r.top, R = r.right, b = r.bottom; if (g.includes('w')) l = Math.max(4, Math.min(R - LW, l + dx)); if (g.includes('e')) R = Math.min(HW() - 4, Math.max(l + LW, R + dx)); if (g.includes('n')) t = Math.max(4, Math.min(b - LH, t + dy)); if (g.includes('s')) b = Math.min(HH() - 4, Math.max(t + LH, b + dy)); Object.assign(box.style, { left: l + 'px', top: t + 'px', right: 'auto', bottom: 'auto', width: R - l + 'px', height: b - t + 'px' }); });
  const let_go = () => { if (!pull) return; pull = null; STUDY.set('padsize', JSON.stringify([box.offsetWidth, box.offsetHeight])); spot.hold(false); }; box.addEventListener('pointerup', let_go); box.addEventListener('pointercancel', let_go);
  tab.onclick = () => show(true); new ResizeObserver(fit).observe(body); box.tabIndex = -1; sheet.addEventListener('pointerup', () => { if (!edit) box.focus({ preventScroll: true }); });
  function key(e) {                                                                         // true when the pad used the key
    const c = e.ctrlKey || e.metaKey, q = e.key.toLowerCase(), one = sel.length === 1 && can(sel[0]), M = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[q], slide = e.target.matches?.('input');
    if (picks && !c && !e.altKey) { const f = picks[(e.shiftKey && q.length === 1 && q !== '?' ? 'shift ' : '') + (q === ' ' ? 'space' : q)]; if (f) { f(); return true; } if (q === 'escape') { shut(); return true; } }
    if (c) { if (q === 'z' || q === 'y') { if (q === 'y' || e.shiftKey) step(forth, back); else step(back, forth); } else if (q === 'a') { tool = 'sel'; sel = [...page()]; draw(); } else if ((q === 'c' || q === 'x') && sel.length) { clip = sel; if (q === 'x') gone(); } else if (q === 'v' && clip.length) clip = paste(clip, GR, GR) || clip; else if (q === 'd' && sel.length) twice(); else return false; return true; }
    if (e.altKey) return false; if (q === 'escape') { if (!list.hidden) keysB.click(); else if (sel.length || tool !== 'sel') { pickTool('sel'); sel = []; draw(); } else return false; return true; }
    if (q === '?') { keysB.click(); return true; } if (q === '[' || q === ']') { PS.w = Math.max(1, Math.min(24, PS.w + (q === ']' ? 1 : -1))); const r = pens.querySelector('input'); r.value = PS.w; r.oninput(); r.onchange(); return true; }
    if (sel.length && !slide) { if (q === 'delete' || q === 'backspace') { gone(); return true; } if (q === ' ') { turn(); return true; } if (M) { const g = e.shiftKey ? 24 : 4, dx = M[0] * g, dy = M[1] * g, B = around(sel); if (B[0] + dx >= 0 && B[1] + dy >= 0) { const m = new Map(sel.map(o => [o, move(o, dx, dy)])); swapIn(m); } return true; } }
    if (sel.length) { if (q === 'f') { flip(); return true; } if (q === 'q' && !trB.hidden) { transform(); return true; } if (q === 'b' && !chB.hidden) { chB.click(); return true; } if (one && q === 'enter') { retype1(sel[0]); return true; } if (one && sel[0].k && /^[\d.\-−]$/.test(q)) { retype1(sel[0], e.key); return true; } }
    const t = BYKEY[(e.shiftKey ? 'shift ' : '') + q]; if (!t) return false; if (KIT[t] && kit.hidden) { kit.hidden = false; STUDY.set('padkit', '1'); } pickTool(t); return true;
  }
  box.addEventListener('keydown', e => { e.stopPropagation(); if (key(e)) e.preventDefault(); }); box.addEventListener('click', e => { if (e.detail && !edit && e.target.closest('button')) box.focus({ preventScroll: true }); });   // so Space and Enter work on the drawing, not on the last button
  let hover = false; box.addEventListener('pointerenter', () => { hover = true; }); box.addEventListener('pointerleave', () => { hover = false; });
  addEventListener('keydown', e => { if (!hover || box.hidden || edit || box.contains(e.target) || document.querySelector('dialog[open]') || e.target.closest?.('input, textarea, select, [contenteditable]') || ((e.ctrlKey || e.metaKey) && !getSelection().isCollapsed)) return; if (key(e)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);   // with the mouse over the pad the keys work without clicking it first
  addEventListener('pagehide', done); addEventListener('storage', e => { if (e.key !== 'study.pad' || now || edit) return; try { const d = JSON.parse(e.newValue); if (Array.isArray(d?.p) && d.p.length) { D = d; back = []; forth = []; draw(); } } catch { /* not a pad */ } });
  size = JSON.stringify(D).length; paint(); if (STUDY.get('padon') === '1') show(true);

  /* put a ready drawing (a circuit from the lesson) on the sheet, under what is already there, selected so it can be moved or deleted at once */
  const put = L => { show(true); if (!L.length) return; const B = around(L), y = page().length ? Math.ceil(around(page())[3] / GR) * GR + GR : GR, S = paste(L.map(o => ({ ...o, c: o.c || 'ink' })), Math.ceil((30 - B[0]) / GR) * GR, y + Math.ceil(-B[1] / GR) * GR); if (S) { body.scrollTo({ top: Math.max(0, y - 30), left: 0 }); box.focus({ preventScroll: true }); STUDY.toast('Copied to your notes'); } };
  return { show, put };
})();
