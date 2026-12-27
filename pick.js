/* Selecting equations with the mouse. KaTeX builds an equation from many small boxes in a strange order, so the browser highlights the wrong pieces. Here the parts between the start of the drag and the mouse are highlighted:
   one letter, the top of a fraction, a whole fraction, or more. Copy gives clean text, like ∂u/∂x = 2x/(x²+y²) − 1/x. Without a mouse (keyboard, touch, triple click) an equation is selected whole. */
(() => {
  const $$ = (n, s) => [...n.querySelectorAll(s)], box = n => (n?.nodeType === 1 ? n : n?.parentElement)?.closest('.katex');
  let drag = null, wait = 0, on = [], parts = new Map();                          // parts: equation → the pieces of it that are selected
  const range = () => { const s = getSelection(); return s.rangeCount && !s.isCollapsed ? s.getRangeAt(0) : null; };
  const touched = r => { const k = box(r.commonAncestorContainer), c = r.commonAncestorContainer; return k ? [k] : c.querySelectorAll ? $$(c, '.katex').filter(x => r.intersectsNode(x)) : []; };

  /* ---------- which pieces ---------- */
  const ink = n => [...n.childNodes].some(t => t.nodeType === 3 && t.data.replace(/[\u200b\s]/g, ''));
  const leaves = n => (ink(n) ? [n] : []).concat($$(n, '*').filter(x => ink(x)));
  const near = (k, x, y) => {                                                     // the letter closest to the mouse
    let best = null, d = 1e9;
    for (const n of leaves(k.querySelector('.katex-html'))) { const r = n.getBoundingClientRect(), v = Math.hypot(Math.max(0, r.left - x, x - r.right), Math.max(0, Math.abs(y - (r.top + r.bottom) / 2) - r.height * .2)); if (v < d) { d = v; best = n; } }
    return best;
  };
  const kids = m => m.matches('.katex-html') ? [...m.children].flatMap(b => b.matches('.base') ? [...b.children] : [b]) : [...m.children];
  const cells = t => $$(t, '.vlist > span').filter(c => c.closest('.mtable') === t && c.parentElement.closest('.mtable > *')?.className.startsWith('col-align') && !c.parentElement.closest('.mfrac, .msupsub, .sqrt')?.closest('.mtable > *'));
  function between(a, b) {                                                       // everything from letter a to letter b, never half of a fraction that was crossed
    let m = a; while (!m.contains(b)) m = m.parentElement;
    if (m === a) return [a];
    const t = m.closest('.mtable');
    if (t && (m === t || !cells(t).some(c => c.contains(m)))) {                  // a matrix: the block of cells between them
      const C = cells(t), A = C.find(c => c.contains(a)), B = C.find(c => c.contains(b));
      if (A && B) { const p = A.getBoundingClientRect(), q = B.getBoundingClientRect(), mid = n => { const r = n.getBoundingClientRect(); return [(r.left + r.right) / 2, (r.top + r.bottom) / 2]; }, [x1, y1] = mid(A), [x2, y2] = mid(B);
        return C.filter(c => { const [x, y] = mid(c), w = Math.max(p.width, q.width) / 2, h = 6; return x > Math.min(x1, x2) - w && x < Math.max(x1, x2) + w && y > Math.min(y1, y2) - h && y < Math.max(y1, y2) + h; }); }
    }
    const up = m.closest('.base, .mfrac, .msupsub, .sqrt, .op-limits, .vlist > span'); if (/\bvlist/.test(m.className) && up) return [up.matches('.mfrac') ? up.parentElement : up];
    if (m.matches('.base')) m = m.parentElement;
    const L = kids(m), i = L.findIndex(c => c.contains(a)), j = L.findIndex(c => c.contains(b));
    return L.slice(Math.min(i, j), Math.max(i, j) + 1);
  }

  /* ---------- the drag ---------- */
  const at = (x, y) => { const k = box(document.elementFromPoint(x, y)); if (k) return k; const c = document.caretPositionFromPoint?.(x, y)?.offsetNode ?? document.caretRangeFromPoint?.(x, y)?.startContainer; return box(c); };
  const spot = (x, y) => { const k = at(x, y); if (!k) return { x, y }; const L = k.querySelector('.katex-html'), r = L.getBoundingClientRect(); return { x, y, k, n: near(k, x, y), left: x < r.left - 3, right: x > (L.lastElementChild?.getBoundingClientRect().right ?? r.right) + 3 }; };
  addEventListener('pointerdown', e => { if (e.button) return; drag = e.pointerType === 'mouse' && e.detail < 3 && !e.target.closest?.('button, input, textarea, .pad') ? { a: spot(e.clientX, e.clientY), down: 1 } : null; ask(); }, true);
  addEventListener('mousedown', e => { if (!e.button && e.detail > 2) { drag = null; ask(); } else if (!e.button && e.detail === 2 && drag?.a.k) { drag.b = drag.a; ask(); } }, true);      // double click: one letter, triple click: the equation
  addEventListener('pointermove', e => { if (!drag?.down) return; if (!(e.buttons & 1)) { drag.down = 0; return; } if (drag.b || Math.hypot(e.clientX - drag.a.x, e.clientY - drag.a.y) > 3) { drag.b = { x: e.clientX, y: e.clientY }; drag.fresh = 1; ask(); } }, true);
  addEventListener('pointerup', () => { if (drag) drag.down = 0; }, true);
  addEventListener('keydown', e => { if (drag && (e.shiftKey || (e.key.toLowerCase() === 'a' && (e.ctrlKey || e.metaKey)))) { drag = null; ask(); } if (e.key === 'Escape' && drag) { drag = null; getSelection().removeAllRanges(); ask(); } }, true);
  const ask = () => { wait ||= requestAnimationFrame(paint); };
  document.addEventListener('selectionchange', ask);

  function choose() {
    const out = new Map(), r = range(), whole = () => { if (r) touched(r).forEach(k => out.set(k, null)); return out; };
    if (!drag) return whole(); if (!drag.b) return out;
    if (drag.fresh) { drag.b = spot(drag.b.x, drag.b.y); drag.fresh = 0; }
    const { a, b } = drag;
    if (a.k) { const q = a.k.getBoundingClientRect(), row = a.k.closest('.katex-display') && b.y > q.top - 4 && b.y < q.bottom + 4; if (b.k === a.k || row) return out.set(a.k, between(a.n, b.k === a.k ? b.n : near(a.k, b.x, b.y))); }
    whole(); const s = getSelection(); if (!r) return out;
    const fwd = r.startContainer === s.anchorNode && r.startOffset === s.anchorOffset, edge = (p, first) => {      // the first and the last equation of a longer drag
      if (!p.k || !p.n) return; const L = leaves(p.k.querySelector('.katex-html'));
      if (first ? p.right : p.left) out.delete(p.k); else out.set(p.k, between(p.n, first ? L.at(-1) : L[0]));
    };
    edge(a, fwd); edge(b, !fwd); return out;
  }
  function paint() {
    wait = 0; const now = choose(); on.forEach(n => n.remove()); on = []; document.querySelectorAll('.pk').forEach(n => n.classList.remove('pk')); parts = now;
    const B = [];
    for (const [k, P] of now) {
      const h = k.querySelector('.katex-html'); if (!h) continue; const L = P || kids(h), q = { k, h, x1: 1e9, y1: 1e9, x2: -1e9, y2: -1e9 };
      for (const n of L) { n.classList.add('pk'); for (const g of [...leaves(n), ...$$(n, '.frac-line, svg')]) { const r = (g.localName === 'svg' ? g.parentElement : g).getBoundingClientRect(); if (!r.width) continue; q.x1 = Math.min(q.x1, r.left); q.y1 = Math.min(q.y1, r.top); q.x2 = Math.max(q.x2, r.right); q.y2 = Math.max(q.y2, r.bottom); } }
      if (q.x2 < q.x1) continue; B.push(q);
      const w = k.parentElement; if (P || !w.matches('.im')) continue;      // selected together with the words around it: as tall as the line of text
      const r = w.getBoundingClientRect(), l = (parseFloat(getComputedStyle(w).lineHeight) || r.height) / 2, near = [w.previousSibling, w.nextSibling].flatMap(t => { if (t?.nodeType !== 3) return []; const g = document.createRange(); g.selectNodeContents(t); return [...g.getClientRects()]; }).find(t => t.height && t.top < r.bottom && t.bottom > r.top) || r, m = (near.top + near.bottom) / 2;
      q.p = w.parentElement; q.x1 = r.left; q.x2 = r.right; q.y1 = Math.floor(Math.min(q.y1, r.top, m - l) + .1); q.y2 = Math.ceil(Math.max(q.y2, r.bottom, m + l) - .1);
    }
    const T = B.filter(q => q.p), H = T.map(q => { const S = T.filter(z => z.p === q.p && (z.y1 + z.y2) / 2 < q.y2 && (z.y1 + z.y2) / 2 > q.y1 || z === q || (z.p === q.p && (q.y1 + q.y2) / 2 < z.y2 && (q.y1 + q.y2) / 2 > z.y1)); return [Math.min(...S.map(z => z.y1)), Math.max(...S.map(z => z.y2))]; }); T.forEach((q, i) => { [q.y1, q.y2] = H[i]; });
    for (const { h, p, x1, y1, x2, y2 } of B) {
      const o = h.getBoundingClientRect(), z = o.width / h.offsetWidth || 1, i = document.createElement('i'), e = p ? 0 : 1; i.className = p ? 'pickbox line' : 'pickbox'; i.style.cssText = `left:${(x1 - o.left) / z - e}px;top:${(y1 - o.top) / z}px;width:${(x2 - x1) / z + 2 * e}px;height:${(y2 - y1) / z}px`; h.append(i); on.push(i);
    }
  }

  /* ---------- copy ---------- */
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '−': '⁻', '-': '⁻', n: 'ⁿ' };
  const whole = s => /^\([^()]*\)[⁰-⁹²³¹]*$/.test(s), wrap = s => /^[\p{L}\d.∂]?$|^[\d.]+$|^[∂d]\p{L}$/u.test(s) || whole(s) ? s : `(${s})`;
  const top = s => /[\s+−\-=]/.test(s) && !whole(s) ? `(${s})` : s;
  const up = s => s && [...s].every(c => SUP[c]) ? [...s].map(c => SUP[c]).join('') : '^' + wrap(s);
  function say(n) {                                                              // the text of one MathML node
    const c = [...n.children], t = i => say(c[i]).trim(), all = () => c.map(say).join('');
    switch (n.localName) {
      case 'annotation': return '';
      case 'mfrac': { const q = `${top(t(0))}/${wrap(t(1))}`, x = n.nextElementSibling; return x && !/^(mo|mspace|mtext)$/.test(x.localName) ? `(${q})` : q; }
      case 'msqrt': return `√${wrap(all().trim())}`;
      case 'mroot': return `${up(t(1))}√${wrap(t(0))}`;
      case 'msup': return t(0) + up(t(1));
      case 'msub': case 'munder': return `${t(0)}_${wrap(t(1))}`;
      case 'msubsup': case 'munderover': return t(0) === '∫' ? `∫[${t(1)} to ${t(2)}] ` : `${t(0)}_${wrap(t(1))}${up(t(2))}`;
      case 'mtable': return c.map(say).join('; ');
      case 'mtr': return c.map(x => say(x).trim()).join(', ');
      case 'mspace': return ' ';
      case 'mo': { const s = n.textContent.replace(/[\u2061-\u2064]/g, ''); return /^[=<>≤≥≠→⇒≅+]$/.test(s) || (s === '−' && n.previousElementSibling && !/[=(<>≤≥≠→⇒]$/.test(n.previousElementSibling.textContent.trim())) ? ` ${s} ` : s || ' '; }
      default: return c.length ? all() : n.textContent.replace(/\u00a0/g, ' ');
    }
  }
  const words = k => { const m = k.querySelector('math'); return m ? say(m).replace(/\s+/g, ' ').trim() : k.textContent; };
  const rows = n => [...n.querySelector('.vlist').children].map(c => [c.getBoundingClientRect(), c]).sort((p, q) => p[0].top + p[0].bottom - q[0].top - q[0].bottom).map(p => p[1]);
  const list = L => L.map((c, i) => { const s = piece(c), x = L.slice(i + 1).find(n => !n.matches('.mspace, .strut')); return s && [...c.children].some(f => f.matches('.mfrac')) && x?.matches('.mord, .mop, .minner, .mopen') ? `(${s})` : s; }).join('');
  function piece(n) {                                                            // the text of one piece of the drawn equation
    const c = n.classList, tidy = s => s.replace(/\u200b/g, '').replace(/\u00a0/g, ' ');
    if (n.matches('.strut, .pstrut, .vlist-s, .nulldelimiter, .pickbox, svg')) return '';
    if (c.contains('mspace')) return n.getBoundingClientRect().width > 1 ? ' ' : '';
    if (c.contains('mfrac')) { const [t, b] = rows(n).filter(r => !r.querySelector(':scope > .frac-line')).map(r => piece(r).trim()); return b === undefined ? t : `${top(t)}/${wrap(b)}`; }
    if (c.contains('msupsub')) { const R = rows(n).map(r => piece(r).trim()), low = n.querySelector('.vlist-t').classList.contains('vlist-t2'); return R.length > 1 && n.previousElementSibling?.textContent.includes('∫') ? `[${R[1]} to ${R[0]}] ` : R.length > 1 ? `_${wrap(R[1])}${up(R[0])}` : low ? `_${wrap(R[0])}` : up(R[0]); }
    if (c.contains('sqrt')) return `√${wrap(piece([...n.querySelector('.vlist').children].find(r => !r.querySelector(':scope > .hide-tail'))).trim())}`;
    if (c.contains('op-limits')) { const R = rows(n), m = R.find(r => r.querySelector('.mop')) || R[0]; return R.length > 1 ? `${piece(m).trim()}_(${R.filter(r => r !== m).map(r => piece(r).trim()).join(', ')}) ` : piece(m); }
    if (c.contains('mtable')) return grid(cells(n));
    if (c.contains('delimsizing') && (c.contains('mult') || n.querySelector('.vlist'))) { const g = tidy(n.textContent).trim()[0]; return { '⎛': '(', '⎝': '(', '⎜': '(', '⎞': ')', '⎠': ')', '⎟': ')', '⎡': '[', '⎣': '[', '⎢': '[', '⎤': ']', '⎦': ']', '⎥': ']', '⎧': '{', '⎩': '{', '⎨': '{' }[g] || '|'; }
    if (c.contains('mrel') && n.querySelector('.rlap')) return ' ≠ ';
    const s = ink(n) ? tidy([...n.childNodes].map(t => t.nodeType === 3 ? t.data : piece(t)).join('')) : list([...n.children]);
    return c.contains('mrel') || c.contains('mbin') ? ` ${s.trim()} ` : c.contains('mop') && /\w$/.test(s) ? s + ' ' : s;
  }
  const grid = C => { const R = []; C.map(c => [c, c.getBoundingClientRect()]).sort((p, q) => p[1].top - q[1].top).forEach(([c, r]) => { const l = R.at(-1); if (l && Math.abs(l.y - r.top) < 6) l.c.push([r.left, c]); else R.push({ y: r.top, c: [[r.left, c]] }); }); return R.map(l => l.c.sort((p, q) => p[0] - q[0]).map(p => piece(p[1]).trim()).join(', ')).join('; '); };
  const said = L => (L.length > 1 && L[0].matches('.mtable .vlist > span') && L[0].parentElement.closest('.mtable') && !L[0].parentElement.closest('.mfrac, .msupsub') ? grid(L) : list(L)).replace(/\s+/g, ' ').trim();
  document.addEventListener('copy', e => {
    if (e.target.closest?.('input, textarea, [contenteditable]')) return;
    const put = t => { e.clipboardData.setData('text/plain', t); e.preventDefault(); }, K = [...parts];
    if (K.length === 1 && K[0][1] && (box(getSelection().focusNode) === K[0][0] || !range() || (drag?.b && drag.a.k === K[0][0] && box(range()?.commonAncestorContainer) === K[0][0]))) return put(said(K[0][1]));
    let r = range(); if (!r || !touched(r).length) return;
    r = r.cloneRange(); const a = box(r.startContainer), z = box(r.endContainer); if (a) r.setStartBefore(a); if (z) r.setEndAfter(z);
    const T = $$(document, '.katex').filter(k => r.intersectsNode(k)).map((k, i) => { k.dataset.pk = i; return !parts.has(k) && (k === a || k === z) ? '' : parts.get(k) ? said(parts.get(k)) : words(k); });
    const f = r.cloneContents(); $$(document, '[data-pk]').forEach(k => delete k.dataset.pk); $$(f, '[hidden], details:not([open]) > :not(summary)').forEach(b => b.remove()); $$(f, '.katex').forEach(k => k.replaceWith(T[k.dataset.pk] ?? words(k)));      // what is still closed is not copied
    $$(f, 'button').forEach(b => b.remove()); $$(f, 'li, p, .eq, h1, h2, h3, h4, br, tr, summary').forEach(b => b.after('\n'));
    const d = document.createElement('div'); d.append(f); put(d.textContent.replace(/[ \t]+/g, ' ').replace(/ *\n[\s]*/g, '\n').trim());
  });
})();
