/* Drawings of the AI book: search trees, graphs, game trees and puzzle boards. DRAW[name] is filled by tree() and graph() in the lesson files.
   A state is text such as "cur=B open=C,D closed=A path=A,B hide=X cut=B-E val=B:3 note=B:α=3 off=X". */
const Draw = (() => {
  const E = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = s => s === 'inf' ? '∞' : s === '-inf' ? '−∞' : String(s).replace(/(^|[\s,(=:])-(?=\d|∞)/g, '$1−');
  const isB = s => /^[^/\s]{3}\/[^/\s]{3}\/[^/\s]{3}$/.test(s);

  /* A(4=B:label#note(C,D),E) */
  function parse(s) {
    let i = 0; const N = {}, L = [], ed = [];
    const till = q => { let o = ''; while (i < s.length && !q.includes(s[i])) o += s[i++]; return o.trim(); };
    const node = (d, up) => {
      let id = till(':#(),='), c = ''; if (s[i] === '=') { i++; c = id; id = till(':#(),'); }
      if (!/^\w+$/.test(id)) throw Error(`tree: "${id}" is not an id, at ${i} in ${s.slice(0, 60)}`); if (N[id]) throw Error(`tree: ${id} twice`);
      const n = N[id] = { id, d, up, kids: [], label: id, note: '' }; if (s[i] === ':') { i++; n.label = till('#(),'); n.own = 1; } if (s[i] === '#') { i++; n.note = till('(),'); }
      if (up) ed.push([up, id, c]);
      if (s[i] === '(') { do { i++; n.kids.push(node(d + 1, id)); } while (s[i] === ','); if (s[i] !== ')') throw Error('tree: ) missing in ' + s.slice(0, 60)); i++; }
      if (!n.kids.length) { n.x = L.length; L.push(n); } else n.x = (N[n.kids[0]].x + N[n.kids.at(-1)].x) / 2;
      return id;
    };
    s = s.trim(); node(0, ''); if (i < s.length) throw Error('tree: text left over: ' + s.slice(i, i + 30));
    return { N, ed };
  }
  const memo = {};
  function shape(D) {                                                            // nodes with their places, and the lines
    if (D.tree) {
      const { N, ed } = parse(D.tree), V = Object.values(N), B = V.some(n => isB(n.label)), note = V.some(n => n.note) || D.notes, wide = Math.max(...V.map(n => isB(n.label) ? 0 : String(n.label).length));
      const X = B ? 78 : Math.max(D.levels ? 32 : ed.some(q => q[2]) ? 58 : 46, wide * 9 + (D.levels ? 8 : 14)), Y = B ? 116 : note ? 90 : 68, l = D.levels ? 62 : 0;
      V.forEach(n => { n.px = l + n.x * X; n.py = n.d * Y; }); return { N, ed: ed.map(([a, b, c]) => ({ a, b, c, dir: D.dir })), B };
    }
    const N = {}; for (const id in D.n) { const [x, y, label = id, note = ''] = D.n[id]; N[id] = { id, label, note, px: x * 64, py: y * 64, kids: [] }; }
    return { N, ed: (D.e || []).map(t => { const m = t.match(/^(\w+)([->])(\w+)(?:\s+(.+))?$/); if (!m || !N[m[1]] || !N[m[3]]) throw Error('graph: line "' + t + '"'); return { a: m[1], b: m[3], c: m[4] || '', dir: m[2] === '>' }; }), B: Object.values(N).some(n => isB(String(n.label))) };
  }
  function state(s, N) {
    const S = { val: {}, note: {}, cut: [], path: [] }, C = {};
    for (const t of String(s || '').trim().split(/\s+/).filter(Boolean)) {
      const k = t.indexOf('='), key = t.slice(0, k), v = t.slice(k + 1); if (k < 1) throw Error('state: ' + t); if (!v) continue;
      const need = id => { if (!N[id]) throw Error(`state: no node "${id}" in ${t}`); return id; };
      if (key === 'val' || key === 'note') v.split(',').forEach(x => { const j = x.indexOf(':'); S[key][need(x.slice(0, j))] = x.slice(j + 1).replace(/_/g, ' '); });
      else if (key === 'cut') v.split(',').forEach(x => { const [a, b] = x.split('-'); need(a); need(b); S.cut.push(a + '-' + b); const dim = id => { (C[id] ||= new Set()).add('dim'); N[id].kids.forEach(dim); }; dim(b); });
      else if (key === 'path') S.path = v.split(',').map(need);
      else if (['cur', 'open', 'closed', 'off', 'hide'].includes(key)) v.split(',').forEach(x => { const go = id => { (C[id] ||= new Set()).add(key); if (key === 'hide') N[id].kids.forEach(go); }; go(need(x)); });
      else throw Error('state: ' + key);
    }
    S.path.forEach(id => (C[id] ||= new Set()).add('path')); S.C = C; return S;
  }

  /* ---------- boards ---------- */
  function cells(rows, x, y, c, fl = [], cls = '') {
    const R = rows.split('/'), hl = fl.filter(f => /^t./.test(f)).map(f => f[1]);
    let h = `<rect class="bd ${cls}" x="${x - 3}" y="${y - 3}" width="${3 * c + 6}" height="${3 * c + 6}" rx="${c * .22 + 3}"/>`;
    R.forEach((q, j) => [...q].forEach((v, i) => { if (v === '_') return; const X = x + i * c, Y = y + j * c, xo = /[xo]/i.test(v);
      h += (xo ? '' : `<rect class="tl${hl.includes(v) ? ' hl' : ''}" x="${X + 1.5}" y="${Y + 1.5}" width="${c - 3}" height="${c - 3}" rx="${c * .2}"/>`) + `<text class="${xo ? 'xo ' + v.toLowerCase() : hl.includes(v) ? 'tt hl' : 'tt'}" x="${X + c / 2}" y="${Y + c / 2}" style="font-size:${c * (xo ? .72 : .56)}px">${xo ? v.toUpperCase() : E(v)}</text>`; }));
    if (/[xo]/i.test(rows) || rows === '___/___/___') for (const k of [1, 2]) h += `<path class="gl" d="M${x + k * c},${y + 2}v${3 * c - 4}M${x + 2},${y + k * c}h${3 * c - 4}"/>`;
    return h;
  }
  function vac(t) {                                                              // two rooms, the robot and the dirt
    const p = t.slice(4).split(',').map(s => s.trim()), at = p[0] === 'B' ? 1 : 0;
    return `<svg class="vc" viewBox="0 0 150 86" width="150" role="img" aria-label="Robot in room ${p[0]}, ${[p.includes('dA') && 'dirt in A', p.includes('dB') && 'dirt in B'].filter(Boolean).join(', ') || 'both rooms clean'}">` + [0, 1].map(i => `<rect class="bd" x="${3 + i * 72}" y="3" width="72" height="80" rx="9"/><text class="rm" x="${12 + i * 72}" y="17">${'AB'[i]}</text>` + (p.includes('dAdB'.slice(i * 2, i * 2 + 2)) ? [[20, 70], [31, 74], [42, 69], [52, 74], [37, 66]].map(([x, y]) => `<circle class="dt" cx="${x + i * 72}" cy="${y}" r="3.4"/>`).join('') : '')).join('')
      + `<g transform="translate(${39 + at * 72},38)"><circle class="rb" r="16"/><circle class="re" cx="-5" cy="-3" r="2.6"/><circle class="re" cx="5" cy="-3" r="2.6"/><path class="rl" d="M-6,5h12"/></g></svg>`;
  }
  function boards(line) {
    const T = line.trim().split(/\s+([|>])\s+/), out = [];
    T.forEach((t, i) => {
      if (i % 2) { if (t === '>') out.push('<span class="ar" aria-hidden="true"><svg viewBox="0 0 34 16" width="34"><path d="M1,8H31M25,2l7,6l-7,6"/></svg></span>'); return; }
      const [rows, title = '', cap = '', f = ''] = t.split(';').map(s => s.trim()), fl = f.split(',').map(s => s.trim()).filter(Boolean);
      if (!isB(rows) && !rows.startsWith('vac:')) throw Error('board: ' + rows);
      const c = fl.includes('small') ? 24 : 34, w = 3 * c + 8;
      out.push(`<span class="bo ${fl.filter(x => /^(best|goal|bad)$/.test(x)).join(' ')}">${title ? `<b>${num(E(title))}</b>` : ''}${rows.startsWith('vac:') ? vac(rows) : `<svg viewBox="0 0 ${w} ${w}" width="${w}" role="img" aria-label="Board ${E(rows.replace(/_/g, 'empty '))}">${cells(rows, 4, 4, c, fl)}</svg>`}${cap ? `<i>${num(E(cap))}</i>` : ''}</span>`);
    });
    return `<div class="bos">${out.join('')}</div>`;
  }

  /* ---------- trees and graphs ---------- */
  const R = 17, Q = 20;
  function svg(name, st = '', alt = '') {
    const D = DRAW[name]; if (!D) throw Error('no drawing called ' + name);
    const G = memo[name]?.D === D ? memo[name].G : (memo[name] = { D, G: shape(D) }).G, { N, ed } = G, S = state(st, N), C = id => [...(S.C[id] || [])], goal = String(D.goal || '').split(',').map(s => s.trim()), V = Object.values(N);
    goal.filter(Boolean).forEach(g => { if (!N[g]) throw Error(`${name}: goal ${g}`); });
    const box = n => isB(String(n.label)), lv = n => D.levels && n.kids.length ? D.levels[n.d] : '', leaf = n => D.levels && !n.kids.length;
    const rim = (n, ux, uy) => box(n) ? Math.min(33 / Math.max(Math.abs(ux), .01), 33 / Math.max(Math.abs(uy), .01)) : leaf(n) ? 13 : lv(n) === 'MAX' ? Math.min(R / Math.max(Math.abs(ux), .01), R / Math.max(Math.abs(uy), .01)) : R + (goal.includes(n.id) ? 4 : 0);
    let L = '', T = '', K = '';
    for (const { a, b, c, dir } of ed) {
      const A = N[a], B = N[b], low = D.tree && (S.note[a] ?? A.note) ? (box(A) ? 53 : 37) : 0, ay = A.py + low, l = Math.hypot(B.px - A.px, B.py - ay) || 1, ux = (B.px - A.px) / l, uy = (B.py - ay) / l, p = low ? 0 : rim(A, ux, uy), q = rim(B, ux, uy) + (dir ? 2 : 0), x1 = A.px + ux * p, y1 = ay + uy * p, x2 = B.px - ux * q, y2 = B.py - uy * q;
      const i = S.path.findIndex((id, k) => k && ((S.path[k - 1] === a && id === b) || (!dir && S.path[k - 1] === b && id === a))), cl = [i > 0 && 'path', S.cut.includes(a + '-' + b) && 'cut', (C(b).includes('hide') || C(a).includes('hide')) && 'hide', (C(b).includes('dim') || C(b).includes('off') || C(a).includes('off')) && 'dim'].filter(Boolean).join(' ');
      L += `<path class="ed ${cl}" d="M${x1.toFixed(1)},${y1.toFixed(1)}L${x2.toFixed(1)},${y2.toFixed(1)}"/>`; if (dir) L += `<path class="hd ${cl}" d="M${x2},${y2}L${x2 - ux * 9 - uy * 4.5},${y2 - uy * 9 + ux * 4.5}L${x2 - ux * 9 + uy * 4.5},${y2 - uy * 9 - ux * 4.5}Z"/>`;
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; if (c) { // the number stands beside its line: outside in a tree, above in a graph
        let ex = -uy, ey = ux; if (D.tree ? (ux < -.05 ? ex > 0 : ex < 0) : (ey > .02 || (Math.abs(ey) <= .02 && ex < 0))) { ex = -ex; ey = -ey; } const far = 11 + Math.abs(ex) * (String(c).length - 1) * 4, nx = ex * far, ny = ey * far; T += `<text class="ct ${cl}" x="${mx + nx}" y="${my + ny}">${num(E(c))}</text>`; }
      if (S.cut.includes(a + '-' + b)) { const mx = c ? x1 + (x2 - x1) * .8 : (x1 + x2) / 2, my = c ? y1 + (y2 - y1) * .8 : (y1 + y2) / 2; K += `<path class="xx" d="M${mx - 7},${my - 5}L${mx + 7},${my + 5}M${mx - 7},${my + 5}L${mx + 7},${my - 5}"/>`; }
    }
    let far = [0, 0, 0];                                                          // room for the notes: left, right, top
    const spot = n => {                                                          // a free side of the circle for its note
      const A = ed.filter(q => q.a === n.id || q.b === n.id).map(q => { const m = N[q.a === n.id ? q.b : q.a]; return Math.atan2(m.py - n.py, m.px - n.px); }), free = t => Math.min(9, ...A.map(a => Math.abs(Math.atan2(Math.sin(a - t), Math.cos(a - t)))));
      const [, dx, dy, an] = [[Math.PI / 2, 0, 30, 'middle'], [-Math.PI / 2, 0, -29, 'middle'], [0, 24, 0, 'start'], [Math.PI, -24, 0, 'end']].map((q, i) => [free(q[0]) - i * .01, ...q.slice(1)]).sort((a, b) => b[0] - a[0])[0];
      const len = [...String(S.note[n.id] ?? n.note)].reduce((t, q) => t + (/[WM]/.test(q) ? 13 : /[A-Z]/.test(q) ? 9.8 : 7.6), 0); if (an === 'end') far[0] = Math.max(far[0], len); if (an === 'start') far[1] = Math.max(far[1], len); if (dy < 0) far[2] = 16;
      return `x="${n.px + dx}" y="${n.py + dy}" style="text-anchor:${an}"`;
    };
    let P = '';
    for (const n of V) {
      const id = n.id, c = C(id), k = ['nd', ...c, goal.includes(id) && 'goal', leaf(n) && 'leaf'].filter(Boolean).join(' '), v = S.val[id], label = v ?? (lv(n) && !n.own ? '' : n.label), note = S.note[id] ?? n.note, x = n.px, y = n.py;
      const t = num(E(label)), fs = t.length > 3 ? 12.5 : t.length > 2 ? 14 : 16;
      P += `<g class="${k}" data-n="${id}">` + (box(n) ? cells(n.label, x - 30, y - 30, 20, [], c.join(' ')) : (leaf(n) ? `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" rx="7"/>` : lv(n) === 'MAX' ? `<rect x="${x - R}" y="${y - R}" width="${2 * R}" height="${2 * R}" rx="6"/>` : `${goal.includes(id) ? `<circle class="g2c" cx="${x}" cy="${y}" r="${R + 4}"/>` : ''}<circle cx="${x}" cy="${y}" r="${R}"/>`) + `<text x="${x}" y="${y}" style="font-size:${fs}px">${t}</text>`)
        + (lv(n) && /^[A-Z]\d?$/.test(id) ? `<text class="nm" x="${x - R - 9}" y="${y - 10}">${id}</text>` : '') + (note ? `<text class="nt" ${D.tree ? `x="${x}" y="${y + (box(n) ? 45 : leaf(n) ? 22 : 29)}"` : spot(n)}>${num(E(note))}</text>` : '') + '</g>';
    }
    if (D.levels) { const y = {}; V.forEach(n => { if (n.kids.length) y[n.d] = n.py; }); for (const d in y) P += `<text class="lv" x="0" y="${y[d]}">${D.levels[d] || ''}</text>`; }
    const xs = V.map(n => n.px), ys = V.map(n => n.py), m = G.B ? 40 : 25, x0 = D.levels ? Math.min(-4, Math.min(...xs) - m) : Math.min(...xs) - m - far[0], x1 = Math.max(...xs) + m + (D.tree ? 0 : Math.max(far[1], V.some(n => n.note) ? 14 : 0)), y0 = Math.min(...ys) - m - far[2], y1 = Math.max(...ys) + (G.B ? 54 : 37), w = x1 - x0, h = y1 - y0;
    return `<svg class="dr${G.B ? ' big' : ''}${D.tree ? '' : ' gr'}" viewBox="${x0} ${y0} ${w} ${h}" style="--w:${Math.round(w)}px" role="img" aria-label="${E(alt || (D.tree ? 'Search tree' : 'Graph'))}">${L}${K}${P}${T}</svg>`;
  }
  return { svg, boards };
})();
if (typeof module !== 'undefined') module.exports = { Draw };
