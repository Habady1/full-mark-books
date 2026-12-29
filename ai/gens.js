/* Practice with new numbers. Each GENS[name]() makes a new question:
   q = text, draw = drawings it needs, fig = the one shown with the question, f = answers to type, s = solution lines (format in README.md). */
const GENS = (() => {
  const pick = a => a[Math.floor(Math.random() * a.length)], int = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), flip = (p = .5) => Math.random() < p;
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const until = make => { for (;;) { const x = make(); if (x) return x; } };                                                                       // roll again until the question is good
  const and = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1), arrow = p => p.join(' → '), br = a => a.length ? `[${a.join('')}]` : '[ ]';
  const st = o => Object.entries(o).filter(([, v]) => v && v.length).map(([k, v]) => k + '=' + [].concat(v).join(',')).join(' ');
  let made = 0; const name = g => `g-${g}-${++made}`;
  const back = (from, g) => { const p = [g]; while (from[p[0]]) p.unshift(from[p[0]]); return p; };

  /* ---------- graphs: fixed places, random letters, some extra lines ---------- */
  const TREES = [                                                                // from top to bottom, letters go from left to right
    { at: [[3.3, 0], [1.6, 1.3], [3.3, 1.3], [5, 1.3], [.8, 2.6], [2.5, 2.6], [4.2, 2.6], [0, 3.9], [1.6, 3.9], [3.3, 3.9]], e: ['0>1', '0>2', '0>3', '1>4', '1>5', '2>6', '4>7', '4>8', '5>9'], more: ['2>5', '3>6', '6>9'] },
    { at: [[2.4, 0], [1.1, 1.3], [3.7, 1.3], [.4, 2.6], [1.8, 2.6], [3.1, 2.6], [4.5, 2.6], [1, 3.9], [2.5, 3.9], [3.9, 3.9]], e: ['0>1', '0>2', '1>3', '1>4', '2>5', '2>6', '3>7', '5>8', '5>9'], more: ['4>7', '4>8', '6>9'] },
    { at: [[2.6, 0], [.9, 1.3], [2.6, 1.3], [4.3, 1.3], [.1, 2.6], [1.7, 2.6], [3.4, 2.6], [5.1, 2.6], [.9, 3.9], [4.3, 3.9]], e: ['0>1', '0>2', '0>3', '1>4', '1>5', '2>6', '3>7', '5>8', '6>9'], more: ['2>5', '3>6', '4>8', '7>9'] },
    { at: [[2.6, 0], [1.1, 1.3], [4.1, 1.3], [.3, 2.6], [1.9, 2.6], [3.3, 2.6], [4.9, 2.6], [1.1, 3.9], [4.1, 3.9]], e: ['0>1', '0>2', '1>3', '1>4', '2>5', '2>6', '3>7', '6>8'], more: ['4>7', '5>8'] }
  ];
  const WIDE = { at: [[0, 1.2], [1.5, 0], [1.5, 2.4], [3.2, 0], [3.2, 2.4], [4.9, 0], [4.9, 2.4], [6.2, 1.2]], e: ['0>1', '0>2', '1>3', '2>4', '3>5', '4>6', '5>7', '6>7'], any: [['1>2', '2>1', ''], ['3>4', '4>3', ''], ['1>4', '2>3', '4>1', '3>2'], ['3>6', '4>5', '6>3', '5>4', '']] };
  const letters = n => flip(.6) ? [...'ABCDEFGHIJKL'].slice(0, n) : mix([...'ABCDEFGHJKLMNPRSTUW']).slice(0, n).sort();
  function net(small) {
    const wide = !small && flip(.35), L = wide ? WIDE : pick(small ? [TREES[0], TREES[1], TREES[3], TREES[3]] : TREES), n = L.at.length, lt = letters(n), id = wide ? [lt[0], ...mix(lt.slice(1))] : lt;
    const e = [...L.e, ...(L.more || []).filter(() => flip()), ...(L.any || []).map(pick).filter(Boolean)].map(t => t.split('>').map(i => id[i])), kids = Object.fromEntries(id.map(i => [i, []])); e.forEach(([a, b]) => kids[a].push(b)); id.forEach(i => kids[i].sort());
    return { wide, id, kids, start: id[0], goal: pick(id.slice(2)), e, n: Object.fromEntries(id.map((i, k) => [i, L.at[k]])) };
  }
  const netDraw = g => ({ n: g.n, e: g.e.map(([a, b]) => a + '>' + b), goal: g.goal });

  /* ---------- breadth first and depth first ---------- */
  function run(g, deep) {
    let open = [g.start], closed = []; const from = {}, rows = [];
    while (open.length) {
      const x = open[0]; open = open.slice(1); if (x === g.goal) return { rows, closed, open, order: [...rows.map(q => q.x), x], path: back(from, x) };
      closed = [x, ...closed]; const add = g.kids[x].filter(k => !open.includes(k) && !closed.includes(k)), skip = g.kids[x].filter(k => !add.includes(k)); add.forEach(k => { from[k] = x; });
      const old = open; open = deep ? [...add, ...open] : [...open, ...add]; rows.push({ x, add, skip, old, open, closed });
    }
    return null;
  }
  function blind(deep) {
    const { g, R } = until(() => { const g = net(), R = run(g, deep), O = run(g, !deep); return R && O && R.order.length > 4 && R.order.length < 10 && R.path.length > 2 && R.order.join() !== O.order.join() && { g, R }; });
    const d = name(deep ? 'dfs' : 'bfs'), end = deep ? 'front' : 'end', G = g.goal, s = [`@@ ${d} open=${g.start}`, '|| Iteration #:1.6 | X:.5 | open:1.6 | closed:2', `| 0 | - | ${br([g.start])} | [ ] ~ open=${g.start}`]; let skips = 0, leaf = 0;
    R.rows.forEach(({ x, add, skip, old, open, closed }, i) => {
      s.push(`| ${i + 1} | ${x} | ${br(open)} | ${br(closed)} ~ ${st({ cur: x, open, closed: closed.slice(1) })}`);
      if (!i) s.push(`? ${x} is the only node in open, so X = ${x}. Its children ${and(add)} go into open, and ${x} goes into closed.`);
      else if (skip.length && skips < 2) { skips++; s.push(`? ${and(skip)} ${skip.length > 1 ? 'are children' : 'is a child'} of ${x}, but ${skip.length > 1 ? 'they are' : 'it is'} already in ${skip.every(k => old.includes(k)) ? 'open' : skip.every(k => closed.includes(k)) ? 'closed' : 'open or closed'}. We do not add ${skip.length > 1 ? 'them' : 'it'} again.`); }
      else if (i === 1 && add.length) s.push(`? ${x} is taken because it is first in open. ${deep ? 'Depth first' : 'Breadth first'} puts its ${add.length > 1 ? 'children' : 'child'} ${and(add)} at the ${end} of open.`);
      else if (!g.kids[x].length && !leaf++) s.push(`? ${x} has no children, so nothing new goes into open.`);
    });
    const c = R.closed, p = R.path; s.push(`| ${R.order.length} | ${G} | ${G} is the goal | ~ ${st({ cur: G, open: R.open, closed: c, path: p })}`, `? ${G} is first in open and it is the goal, so we stop.`, `Path: go back from ${G}.`, `? ${p.slice(1).reverse().map((n, i, a) => `${n} was added by ${p[p.length - 2 - i]}`).join(', ')}.`, `! Order of X: ${R.order.join(', ')}<br>Path: ${arrow(p)}`);
    return { q: `Apply the ${deep ? 'depth' : 'breadth'} first search algorithm. The start state is (${g.start}) and the goal state is (${G}). Show the values of open and closed, and the path. Take the children in alphabetical order${g.wide ? '' : ' (left to right)'}.`, draw: { [d]: netDraw(g) }, fig: d, f: [{ l: 'Order of X', t: 'order', a: R.order.join('') }, { l: 'Path', t: 'order', a: p.join('') }], s };
  }

  /* ---------- graphs with costs ---------- */
  const COST = [
    { at: [[.2, 2.8], [.2, 0], [1.7, 1.4], [3.2, 0], [3.2, 2.8], [4.8, 1.5], [5.4, 0]], e: ['0-1', '0-2', '0-4', '1-2', '1-3', '2-3', '2-4', '3-4', '3-5', '3-6', '4-5', '5-6'], free: ['1-2', '2-3', '3-5', '3-4'] },
    { at: [[0, 3.1], [2.4, 3.6], [2, 1.9], [0, .9], [4.6, 1.8], [2.5, 0]], e: ['0-1', '0-2', '0-3', '1-2', '1-4', '2-4', '2-3', '3-5', '4-5'], free: ['1-2', '2-4'] },
    { at: [[0, 1.5], [1.6, 0], [1.6, 1.5], [1.6, 3], [3.5, .5], [3.5, 2.5], [5.1, 1.5]], e: ['0-1', '0-2', '0-3', '1-4', '2-4', '2-5', '3-5', '4-6', '5-6', '1-2', '2-3', '4-5'], free: ['1-2', '2-3', '4-5'] },
    { at: [[0, 1.4], [1.4, 0], [1.4, 2.8], [3, 1.4], [4.6, 0], [4.6, 2.8], [6, 1.4]], e: ['0-1', '0-2', '1-3', '2-3', '3-4', '3-5', '1-4', '2-5', '4-6', '5-6', '1-2', '4-5'], free: ['1-2', '4-5'] }
  ];
  const ends = n => { const k = int(0, 2), A = [...'ABCDEFHIJ']; return k ? [k > 1 ? 'S' : 'A', ...mix(A.slice(k > 1 ? 0 : 1, k > 1 ? n - 2 : n - 1)), 'G'] : ['A', ...mix([...'BCDEFGH'].slice(0, n - 2)), 'ABCDEFGHIJ'[n - 1]]; };
  function ucs() {
    const { g, R } = until(() => {
      const L = pick(COST), id = ends(L.at.length), e = L.e.filter(t => !L.free.includes(t) || flip(.7)).map(t => [...t.split('-').map(i => id[i]), int(1, flip(.8) ? 9 : 15)]), S = id[0], G = id.at(-1), near = {}; e.forEach(([a, b, c]) => { (near[a] ||= []).push([b, c]); (near[b] ||= []).push([a, c]); });
      let list = [[S, 0]], hits = 0; const from = {}, taken = [], rows = [];
      for (;;) {
        const [x, c] = list.shift(); if (x === G) { const p = back(from, G); return taken.length > 3 && taken.length < 7 && hits && hits < 4 && p.length > 2 && { g: { S, G, e, n: Object.fromEntries(id.map((i, k) => [i, L.at[k]])) }, R: { rows, cost: c, p, order: [...taken, G], left: list, taken } }; }
        const news = [], better = [], worse = [];
        for (const [y, w] of near[x].sort((a, b) => a[0] < b[0] ? -1 : 1)) { if (taken.includes(y) || y === x) continue; const o = list.find(q => q[0] === y), v = c + w; if (!o) { news.push([y, w, v]); list.push([y, v]); from[y] = x; } else if (v === o[1]) return null; else if (v < o[1]) { better.push([y, w, v, o[1]]); o[1] = v; from[y] = x; hits++; } else { worse.push([y, w, v, o[1]]); hits++; } }
        list = list.map(q => [...q]).sort((a, b) => a[1] - b[1]); if (list.some((q, i) => i && q[1] === list[i - 1][1])) return null;                       // no equal costs in the list
        rows.push({ x, c, news, better, worse, list: list.map(q => [...q]), taken: [...taken] }); taken.push(x);
      }
    });
    const d = name('ucs'), { S, G } = g, show = l => `(${l.map(q => q.join('')).join(', ')})`, s = [`@@ ${d} open=${S}`, '|| Nodes List:1.2 | Closed list:1', `| (${S}0) | - ~ open=${S} note=${S}:0`], cost = { [S]: 0 }, note = () => Object.entries(cost).map(q => q.join(':')); let wait = 0;
    R.rows.forEach(({ x, c, news, better, worse, list, taken }, i) => {
      list.forEach(([y, v]) => { cost[y] = v; }); s.push(`| ${show(list)} | ${[...taken.filter(q => q !== x), x].join(', ')} ~ ${st({ cur: x, open: list.map(q => q[0]), closed: taken, note: note() })}`); const w = [];
      if (!i) w.push(`${S} is the start, its cost is 0. We add its neighbours and sort the list from the smallest cost to the biggest.`);
      if (i === 1) w.push(`${x}${c} is first in the list (the smallest cost), so expand ${x}.` + (news.length ? ` ${news.map(([y, w, v]) => `${y} costs ${c} + ${w} = ${v}`).join(', ')}.` : ''));
      better.forEach(([y, w2, v, o]) => w.push(`${y} was ${o}. Through ${x} it costs ${c} + ${w2} = ${v}, which is cheaper, so ${y}${o} becomes ${y}${v}.`));
      worse.forEach(([y, w2, v, o]) => w.push(`Through ${x}, ${y} costs ${c} + ${w2} = ${v}. ${y}${o} is cheaper, so ${y}${o} stays.`));
      const at = list.findIndex(q => q[0] === G); if (at > 0 && !wait++) w.push(`The goal ${G} is in the list, but it is not the cheapest yet, so we go on.`);
      if (w.length) s.push('? ' + w.join('<br>'));
    });
    s.push(`| ${G} is the goal, stop | ${[...R.taken.filter(q => q !== G), G].join(', ')} ~ ${st({ cur: G, open: R.left.map(q => q[0]), closed: R.taken, path: R.p, note: note() })}`, `? ${G}${R.cost} is now the cheapest in the list, so we take it and stop.`, `Go back from ${G}: ${R.p.slice(1).reverse().map((n, i) => `${n}${cost[n]} came from ${R.p[R.p.length - 2 - i]}`).join(', ')}.`, `! Shortest path: ${arrow(R.p)}, cost ${R.cost}`);
    return { q: `Find the shortest path from ${S} to ${G} using uniform cost search (UCS). If a node is found again, keep only the cheaper one.`, draw: { [d]: { n: g.n, e: g.e.map(([a, b, c]) => `${a}-${b} ${c}`), goal: G } }, fig: d, f: [{ l: 'Nodes in the order you open them', t: 'order', a: R.order.join('') }, { l: 'Path', t: 'order', a: R.p.join('') }, { l: 'Cost', t: 'num', a: R.cost }], s };
  }

  /* ---------- best-first (greedy): the number under a node is h ---------- */
  const HEUR = [
    { at: [[0, 1.6], [1.6, 0], [1.6, 1.6], [1.6, 3.2], [3.4, .7], [3.4, 2.5], [5.1, 1.6]], e: ['0>1', '0>2', '0>3', '1>4', '2>4', '2>5', '3>5', '4>6', '5>6'], free: ['2>4', '2>5'], ex: [] },
    { at: [[0, 1.6], [1.5, 0], [1.5, 1.6], [1.5, 3.2], [3.1, .8], [3.1, 2.4], [4.7, 0], [4.7, 3.2], [6, 1.6]], e: ['0>1', '0>2', '0>3', '1>6', '1>4', '2>4', '2>5', '3>5', '3>7', '4>6', '4>8', '5>8', '5>7', '6>8', '7>8'], free: ['1>4', '1>6', '3>5', '4>6', '5>7', '4>8', '5>8'] },
    { at: [[0, 1.5], [1.6, 0], [1.6, 3], [3.2, 1.5], [4.6, 0], [4.6, 3], [6, 1.5]], e: ['0>1', '0>2', '1>3', '2>3', '1>4', '2>5', '3>4', '3>5', '3>6', '4>6', '5>6'], free: ['3>4', '3>5', '1>4', '2>5', '3>6'] }
  ];
  function best() {
    const long = pick([5, 5, 6, 6, 7]), { g, R } = until(() => {
      const L = pick(HEUR), n = L.at.length, id = ends(n), S = id[0], G = id.at(-1), e = L.e.filter(t => !L.free.includes(t) || flip(.75)).map(t => [...t.split('>').map(i => id[i]), int(1, 9)]), kids = Object.fromEntries(id.map(i => [i, []])); e.forEach(([a, b, c]) => kids[a].push([b, c])); id.forEach(i => kids[i].sort((a, b) => a[0] < b[0] ? -1 : 1));
      const far = i => L.at[n - 1][0] - L.at[i][0] + Math.random() * 8, h = { [G]: 0 }; let last = 0; id.slice(0, -1).map((i, k) => [i, far(k)]).sort((a, b) => a[1] - b[1]).forEach(([i]) => { h[i] = last += flip(.7) ? 1 : 2; });     // smaller near the goal, every h is different: no ties
      if (id.some(i => i !== G && !kids[i].length)) return null; let open = [S], closed = []; const from = {}, rows = [];
      for (;;) {
        const x = open[0]; open = open.slice(1); if (!x) return null; if (x === G) { const p = back(from, G), cost = p.slice(1).map((y, i) => kids[p[i]].find(q => q[0] === y)[1]); return rows.length + 1 === long && p.length > 2 && p.length <= rows.length && { g: { S, G, e, h, n: Object.fromEntries(id.map((i, k) => [i, [...L.at[k], i, 'h=' + h[i]]])) }, R: { rows, open, closed, p, cost, order: [...rows.map(q => q.x), G] } }; }
        closed = [x, ...closed]; const add = kids[x].map(q => q[0]).filter(k => !open.includes(k) && !closed.includes(k)), skip = kids[x].map(q => q[0]).filter(k => !add.includes(k)), old = open; add.forEach(k => { from[k] = x; }); open = [...open, ...add].sort((a, b) => h[a] - h[b]); rows.push({ x, add, skip, old, open, closed });
      }
    });
    const d = name('best'), { S, G, h } = g, show = l => l.map(i => i + h[i]).join(', '), s = ['f(N) = h(N)', `@@ ${d} open=${S}`, '|| Open:1 | Close:1'], total = R.cost.reduce((a, b) => a + b); let jump = 0;
    R.order.forEach((x, i) => {
      const b = R.rows[i - 1], open = b ? b.open : [S], closed = b ? b.closed : [], w = []; s.push(`| ${show(open)} | ${show(closed)} ~ ${st({ cur: x, open: open.slice(1), closed, path: x === G ? R.p : '' })}`);
      if (!i) w.push(`${S} is the start, so it is the first in Open.`);
      else if (i === 1) w.push(`The children of ${S} (${b.add.map(k => k + h[k]).join(', ')}) go into Open, sorted by h. ${x} has the smallest h, so ${x} is first.`);
      else if (x === G) w.push(`The goal has h = 0, so it is first in Open. ${G} is the goal, so we stop.`);
      else if (!b.add.includes(x) && !jump++) w.push(`${x} was in Open from before. Now it has the smallest h (h = ${h[x]}), so the search goes back to it.`);
      if (b && b.skip.length) w.push(`${and(b.skip)} ${b.skip.length > 1 ? 'are children' : 'is a child'} of ${b.x}, but ${b.skip.length > 1 ? 'they are' : 'it is'} already in ${b.skip.every(k => b.old.includes(k)) ? 'Open' : b.skip.every(k => b.closed.includes(k)) ? 'Close' : 'Open or Close'}, so we do not add ${b.skip.length > 1 ? 'them' : 'it'} again.`);
      if (w.length) s.push('? ' + w.join('<br>'));
    });
    s.push(`Go back from ${G}: ${R.p.slice(1).reverse().map((n, i) => `${n} was added by ${R.p[R.p.length - 2 - i]}`).join(', ')}.`, `! Path: ${arrow(R.p)}, cost = ${total}`, `? The cost is the sum of the numbers on the lines of the path: ${R.cost.join(' + ')} = ${total}. The search itself looks only at h.`);
    return { q: `Using Best First Search (greedy, ordered by h), find the path from ${S} to the goal ${G}. Fill the Open and Close table. The number under each node is h(n), the numbers on the lines are costs.`, draw: { [d]: { n: g.n, e: g.e.map(([a, b, c]) => `${a}>${b} ${c}`), goal: G } }, fig: d, f: [{ l: 'Nodes in the order you open them', t: 'order', a: R.order.join('') }, { l: 'Path', t: 'order', a: R.p.join('') }, { l: 'Cost of the path', t: 'num', a: total }], s };
  }

  /* ---------- 8-puzzle ---------- */
  const GOAL = '1238_4765', rows3 = b => b.replace(/(...)(?=.)/g, '$1/'), off = b => [...b].filter((v, i) => v !== '_' && v !== GOAL[i]).sort();
  const moves = b => { const i = b.indexOf('_'), y = Math.floor(i / 3), x = i % 3; return [[0, 1, 'up'], [0, -1, 'down'], [1, 0, 'left'], [-1, 0, 'right']].filter(([a, c]) => x + a >= 0 && x + a < 3 && y + c >= 0 && y + c < 3).map(([a, c, to]) => { const j = i + a + 3 * c, t = b[j], q = [...b]; q[i] = t; q[j] = '_'; const n = q.join(''); return { t, to, b: n, h: off(n).length, say: `Tile ${t} ${to}` }; }); };
  const marks = b => off(b).map(t => 't' + t);
  function puzzle() {
    const { b, S } = until(() => {
      const n = int(2, 3); let b = GOAL, last = ''; for (let i = 0; i < n; i++) { const m = pick(moves(b).filter(q => q.b !== last)); last = b; b = m.b; } if (off(b).length !== n) return null;
      const S = []; let c = b; while (c !== GOAL) { const M = moves(c), k = Math.min(...M.map(m => m.h)), B = M.filter(m => m.h === k); if (B.length > 1 || k >= off(c).length) return null; S.push({ from: c, M, m: B[0] }); c = B[0].b; } return S.length === n && { b, S };
    });
    const list = b => { const o = off(b); return o.length ? `${o.length > 1 ? 'tiles' : 'tile'} ${and(o)} ${o.length > 1 ? 'are' : 'is'} out of place` : 'every tile is in its place'; }, h0 = off(b).length, t = name('puzzletree'), P = [b, ...S.map(q => q.m.b)], K = S.map((q, i) => q.M.filter(m => m.b !== P[i - 1]));       // K = the children that are drawn, never the board before
    const id = (i, m) => m === S[i].m ? 'p' + (i + 1) : `c${i}_${K[i].indexOf(m)}`, node = i => i < S.length ? `(${K[i].map(m => `${id(i, m)}:${rows3(m.b)}#h = ${m.h}${m === S[i].m ? node(i + 1) : ''}`).join(',')})` : '', shown = i => ['p0', ...K.slice(0, i + 1).flatMap((k, j) => k.map(m => id(j, m)))].join(',');
    const s = ['<b>Step 1.</b> Compare the start state with the goal state. The marked tiles are out of place.', `% ${rows3(b)};Start;h = ${h0};${marks(b).join(',')} | ${rows3(GOAL)};Goal;h = 0;goal`, `? h is the number of tiles out of place: ${list(b)}, so h = ${h0}. The empty square is not counted.`];
    S.forEach(({ from, m }, i) => {
      const rest = K[i].filter(q => q !== m).map(q => id(i, q)).join(','); s.push(`<b>Step ${i + 2}.</b> ${i ? 'Go on from the smallest h.' : 'Slide every tile that touches the empty square.'} Draw the new boards below, with an arrow to each one.`, `@ ${t} show=${shown(i)}${rest ? ' new=' + rest : ''} best=${id(i, m)}`);
      s.push(`? From left to right: ${K[i].map(q => `${q.say.replace('Tile', 'tile')} (h = ${q.h})`).join(', ')}. ${m.h ? `The smallest is ${m.h}, and it is smaller than ${off(from).length}, so go on from it.` : 'h = 0 is the goal, so stop.'}${i ? ' The board before is not drawn again.' : ''}`);
    });
    s.push('<b>The finished drawing:</b>', `@ ${t} path=${P.map((_, i) => 'p' + i).join(',')}`, `! h of the start = ${h0}<br>Moves: ${S.map(q => q.m.say.replace('Tile', 'tile')).join(', ')}<br>Number of moves = ${S.length}`);
    const o = S[0].M; return { q: `Solve this 8-puzzle. The left board is the start state, the right board is the goal state. h is the number of tiles out of place. Find h for the start state and for each child, and always choose the child with the smallest h.`, draw: { [t]: { tree: `p0:${rows3(b)}#h = ${h0}${node(0)}`, boards: 1, goal: 'p' + S.length } }, board: `${rows3(b)};Start | ${rows3(GOAL)};Goal`, f: [{ l: 'h of the start state', t: 'num', a: h0 }, { l: 'Best first move', t: 'pick', o: o.map(q => q.say), a: o.indexOf(S[0].m) }, { l: 'h of the best child', t: 'num', a: S[0].m.h }, { l: 'Moves to the goal', t: 'num', a: S.length }], s };
  }

  /* ---------- game trees: MAX, MIN, MAX, then the leaves ---------- */
  const GAME = [[[2, 2], [2, 2]], [[2, 2], [2, 2], [2, 2]], [[2, 2], [2, 2, 2]], [[3, 2], [2, 3]], [[2, 2], [2, 2, 2], [2, 2]], [[2, 3], [3, 2]]], LEV = ['MAX', 'MIN', 'MAX'];
  function game(top) {                                                           // names: A, then the MIN row, then the MAX row, then the leaves
    const T = pick(GAME), L = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], root = { id: L.shift() }; root.kids = T.map(() => ({ id: L.shift() })); root.kids.forEach((m, i) => { m.kids = T[i].map(() => ({ id: L.shift() })); });
    root.kids.forEach((m, i) => m.kids.forEach((x, j) => { const v = mix([...Array(top + 1).keys()]).slice(0, T[i][j]); x.kids = v.map(v => ({ id: L.shift(), v })); })); return root;
  }
  const treeText = (n, names) => n.kids ? `${n.id}(${n.kids.map(k => treeText(k, names)).join(',')})` : `${n.id}:${n.v}` + (names ? '#' + n.id : '');
  function minimax() {
    const { root, V, win } = until(() => { const root = game(9), V = {}, val = (n, up) => V[n.id] = n.kids ? Math[up ? 'max' : 'min'](...n.kids.map(k => val(k, !up))) : n.v; val(root, true); const W = root.kids.filter(k => V[k.id] === V.A); return W.length === 1 && new Set(root.kids.map(k => V[k.id])).size > 1 && { root, V, win: W[0].id }; });
    const d = name('minimax'), mins = root.kids, maxs = mins.flatMap(m => m.kids), s = [`@@ ${d}`, '|| Level:2 | Node:2 | Children:3 | Value:2'], done = [];
    const row = (n, l, why) => { done.push(`${n.id}:${V[n.id]}`); s.push(`| ${l} | ${n.id} | ${n.kids.map(k => V[k.id]).join(', ')} | ${V[n.id]} ~ ${st({ cur: n.id, val: done, path: n.id === 'A' ? ['A', win] : '' })}`); if (why) s.push('? ' + why); };
    maxs.forEach((n, i) => row(n, 'MAX', !i && `Start from the leaves and go up. ${n.id} is a MAX node, so it takes the biggest child: max(${n.kids.map(k => k.v).join(', ')}) = ${V[n.id]}.`));
    mins.forEach((n, i) => row(n, 'MIN', !i && `${n.id} is a MIN node, so it takes the smallest child: min(${n.kids.map(k => V[k.id]).join(', ')}) = ${V[n.id]}. These numbers are the values of ${and(n.kids.map(k => k.id))}.`));
    row(root, 'MAX', `A is the root and it is MAX: max(${mins.map(k => V[k.id]).join(', ')}) = ${V.A}. This value came from ${win}, so MAX moves to ${win}.`); s.push(`! Value of the root A = ${V.A}<br>Best move for MAX: ${win}`);
    return { q: 'Apply the minimax algorithm to this game tree. Squares are MAX nodes and circles are MIN nodes. Find the value of every node and the best move for MAX.', draw: { [d]: { tree: treeText(root), levels: LEV } }, fig: d, f: [...mins.map(m => ({ l: `Value of ${m.id}`, t: 'num', a: V[m.id] })), { l: 'Value of the root A', t: 'num', a: V.A }, { l: 'Best move for MAX', t: 'pick', o: mins.map(m => m.id), a: mins.findIndex(m => m.id === win) }], s };
  }
  function alphabeta() {                                                         // one row for every MAX node that is visited
    const { root, R } = until(() => {
      const root = game(9), rows = [], val = {}, cut = [], gone = []; let alpha = -Infinity, tie = false, deep = 0; const names = l => `${l.length > 1 ? 'leaves' : 'leaf'} ${and(l.map(q => q.id))}`;
      root.kids.forEach((m, i) => {
        const end = i === root.kids.length - 1; let beta = Infinity;
        for (const [j, x] of m.kids.entries()) {
          let v = -Infinity, dead = [], off = ''; const seen = [], put = [], why = [], last = j === m.kids.length - 1, set = (n, sign, w) => { val[n] = (sign === '=' ? '' : sign) + w; put.push(`${n} ${sign} ${w}`); };
          for (const [k, l] of x.kids.entries()) { v = Math.max(v, l.v); seen.push(l.v); if (v === beta) tie = true; if (v >= beta) { dead = x.kids.slice(k + 1); break; } }
          set(x.id, dead.length ? '≥' : '=', v);
          if (dead.length) { dead.forEach(l => { cut.push(x.id + '-' + l.id); gone.push(l.id); }); off = dead.map(l => l.id).join(', '); why.push(`Compare ${x.id} ≥ ${v} with ${m.id} ≤ ${beta} above it. ${v} is bigger than ${beta}. ${m.id} is MIN and already has ${beta}, so it never chooses ${x.id}. We do not look at ${names(dead)}.`); }
          else if (!i && !j) why.push(`${x.id} is MAX: the biggest of ${and(seen)} is ${v}. Its parent ${m.id} is MIN. It has ${v} now and can only go down, so we write ≤ ${v}.`);
          else if (v > beta) why.push(`${m.id} is MIN, so it keeps the smaller value ${beta}.`);
          beta = Math.min(beta, v); if (beta === alpha) tie = true; const kill = beta <= alpha && !last;
          if (last) set(m.id, '=', beta); else if (v === beta) set(m.id, '≤', beta);
          if (kill) { deep++; const D = m.kids.slice(j + 1), under = D.flatMap(k => k.kids); D.forEach(k => cut.push(m.id + '-' + k.id)); gone.push(...under.map(l => l.id)); off = D.map(k => `${k.id} (${k.kids.map(l => l.id).join(', ')})`).join(', '); why.push(`Compare ${m.id} ≤ ${beta} with A ≥ ${alpha} above it. ${beta} is smaller than ${alpha}. A is MAX and already has ${alpha}, so it never chooses ${m.id}. We do not look at ${and(D.map(k => k.id))} and the leaves below.`); }
          if (last || kill) { if (end) { why.push(beta > alpha ? `${m.id} is bigger than ${alpha}, so A takes ${beta}.` : `A keeps ${alpha}, the biggest value.`); set('A', '=', Math.max(alpha, beta)); } else if (beta > alpha) { why.push(i ? `${m.id} is bigger than ${alpha}, so A goes up to ${beta}.` : `A is MAX. It has ${beta} now and can only go up, so we write ≥ ${beta}.`); set('A', '≥', beta); } alpha = Math.max(alpha, beta); }
          rows.push({ x: x.id, look: seen, put, off, why, val: { ...val }, cut: [...cut] }); if (kill) break;
        }
      });
      return !tie && gone.length > 1 && (deep || flip(.35)) && { root, R: { rows, gone, v: alpha } };
    });
    const tight = t => t.replace(/ ([=≥≤]) /g, '\u00a0$1\u00a0'), d = name('alphabeta'), gone = R.gone, s = [`@@ ${d}`, '|| Look at:2 | Write next to the node:4 | Cut:2'];
    R.rows.forEach(q => { s.push(`| ${q.look.length > 1 ? 'leaves' : 'leaf'} ${q.look.join(', ')} | ${tight(q.put.join(', '))} | ${q.off || '-'} ~ ${st({ cur: q.x, val: Object.entries(q.val).map(([k, v]) => k + ':' + v), cut: q.cut })}`); if (q.why.length) s.push('? ' + tight(q.why.join('<br>'))); });
    s.push(`! Value of the root A = ${R.v}<br>Leaves not looked at: ${gone.join(', ')}`);
    return { q: 'Apply alpha-beta pruning to this game tree, from left to right. Squares are MAX nodes and circles are MIN nodes. The letter under each leaf is its name. Find the value of the root and the leaves that we do not look at.', draw: { [d]: { tree: treeText(root, true), levels: LEV } }, fig: d, f: [{ l: 'Value of the root A', t: 'num', a: R.v }, { l: 'Leaves not looked at (letters, left to right)', t: 'order', a: gone.join('') }], s };
  }

  /* ---------- backtracking: CS, SL, NSL, DE ---------- */
  function walk(g) {
    let CS = g.start, SL = [CS], NSL = [CS], DE = [], it = 0; const rows = [], put = (n, why) => rows.push({ n, CS, SL: [...SL], NSL: [...NSL], DE: [...DE], why }); put(it, '');
    while (NSL.length) {
      if (CS === g.goal) return { rows, SL, DE };
      const add = g.kids[CS].filter(k => ![...DE, ...SL, ...NSL].includes(k)), skip = g.kids[CS].filter(k => !add.includes(k)), was = CS;
      if (add.length) { NSL = [...add, ...NSL]; CS = NSL[0]; SL = [CS, ...SL]; put(++it, { add, skip, was }); }
      else { while (SL.length && CS === SL[0]) { DE = [CS, ...DE]; const gone = CS; SL = SL.slice(1); NSL = NSL.slice(1); CS = NSL[0]; if (!CS) return null; put('', { gone, skip: gone === was ? skip : [], leaf: !g.kids[gone].length }); } SL = [CS, ...SL]; put(++it, { step: CS }); }
    }
    return null;
  }
  function backtrack() {
    const { g, R } = until(() => { const g = net(true), R = walk(g); return R && R.rows.length > 7 && R.rows.length < 15 && R.DE.length > 1 && R.DE.length < 7 && R.SL.length > 2 && R.rows.some(q => q.why.gone && !q.why.leaf) && { g, R }; });
    const d = name('backtrack'), G = g.goal, p = [...R.SL].reverse(), s = [`@@ ${d} cur=${g.start}`, '|| Iteration #:2 | CS:1 | SL:2 | NSL:3 | DE:2.6'], did = {};
    R.rows.forEach(({ n, CS, SL, NSL, DE, why }) => {
      s.push(`| ${n} | ${CS} | ${br(SL)} | ${br(NSL)} | ${br(DE)} ~ ${st({ cur: CS, open: NSL.filter(k => !SL.includes(k) && k !== CS), closed: DE, path: [...SL].reverse() })}`); const once = (k, t) => { if (!did[k]) { did[k] = 1; s.push('? ' + t); } };
      if (why.add) once('add', `${why.was} has children ${and(why.add)}. They go to the front of NSL. The first one, ${CS}, is the new CS and it goes into SL.`);
      if (why.gone && why.skip.length) once('skip', `The ${why.skip.length > 1 ? 'children' : 'child'} ${and(why.skip)} of ${why.gone} ${why.skip.length > 1 ? 'are' : 'is'} already in a list, so ${why.gone} has no new children. It goes to DE.`);
      else if (why.gone && why.leaf) once('leaf', `${why.gone} has no children, so it is a dead end. We remove it from SL and NSL and put it in DE. The new CS is the first in NSL, ${CS}.`);
      else if (why.gone) once('up', `All children of ${why.gone} are finished, so ${why.gone} is a dead end too and goes to DE.`);
      if (why.add && why.skip.length) once('skip2', `${and(why.skip)} ${why.skip.length > 1 ? 'are' : 'is'} also a child of ${why.was}, but ${why.skip.length > 1 ? 'they are' : 'it is'} already in a list, so we do not add ${why.skip.length > 1 ? 'them' : 'it'} again.`.replace('are also a child', 'are also children'));
      if (why.step) once('step', `${CS} is a new node (it is not first in SL), so we put it in SL and go on from it.`);
    });
    const z = R.rows.at(-1); s.push(`| ${z.n + 1} | ${G} | goal | | ~ ${st({ cur: G, open: z.NSL.filter(k => !z.SL.includes(k)), closed: z.DE, path: p })}`, `? CS = ${G} is the goal, so we stop. SL holds the path, the newest node is first. Read it from the end.`, `! ${G} is the goal, Path = ${br(R.SL)}, so the path is ${arrow(p)}<br>DE = ${br(R.DE)}`);
    return { q: `Apply the backtrack search algorithm. The start state is (${g.start}) and the goal state is (${G}). Show the values of SL, NSL and DE, and the path. Take the children in alphabetical order (left to right).`, draw: { [d]: netDraw(g) }, fig: d, f: [{ l: 'Path from start to goal', t: 'order', a: p.join('') }, { l: 'DE at the end (newest first, like the table)', t: 'order', a: R.DE.join('') }], s };
  }

  /* ---------- hill climbing: go to the best child, only if it is better. Sometimes it gets stuck ---------- */
  function hill() {
    const want = flip(.6), { g, path, ok } = until(() => {
      const L = pick(TREES), id = letters(L.at.length), kids = Object.fromEntries(id.map(i => [i, []])), e = L.e.map(t => t.split('>').map(i => id[i])); e.forEach(([a, b]) => kids[a].push(b)); id.forEach(i => kids[i].sort());
      const low = id.filter((i, k) => !kids[i].length && L.at[k][1] > 3), G = pick(low), h = Object.fromEntries(id.map((i, k) => [i, i === G ? 0 : Math.max(1, 12 - Math.round(L.at[k][1] * 2) + int(-4, 2))])), path = [id[0]];
      for (;;) { const x = path.at(-1); if (x === G) break; const K = [...kids[x]].sort((a, b) => h[a] - h[b]); if (!K.length || (K[1] && h[K[0]] === h[K[1]]) || h[K[0]] === h[x]) return null; if (h[K[0]] > h[x]) break; path.push(K[0]); }
      const ok = path.at(-1) === G; return ok === want && path.length > (ok ? 3 : 2) && { g: { id, kids, e, h, G, n: Object.fromEntries(id.map((i, k) => [i, [...L.at[k], i, 'h=' + h[i]]])) }, path, ok };
    });
    const d = name('hill'), { kids, h, G } = g, w = i => i + h[i], s = [`@@ ${d} cur=${path[0]}`, '|| Current state:3 | Children:4 | Best child:3'];
    path.forEach((x, i) => {
      const next = path[i + 1], K = kids[x]; if (x === G) { s.push(`| ${w(x)} | goal, stop |  ~ ${st({ cur: x, path })}`); return; }
      const best = [...K].sort((a, b) => h[a] - h[b])[0]; s.push(`| ${w(x)} | ${K.map(w).join(', ')} | ${next ? w(next) : 'none is better, stop'} ~ ${st({ cur: x, open: K, closed: path.slice(0, i), path: path.slice(0, i + 1) })}`);
      if (!next) s.push(`? The best child is ${w(best)}. ${h[best]} is not lower than ${h[x]}, so do not move. There is no Open list, so you cannot go back.`); else if (!i) s.push(`? ${next} has the lowest h of the children, and ${h[next]} is lower than ${h[x]}. So move to ${next}. The other children are forgotten.`);
    });
    s.push(ok ? `! Final path: ${arrow(path)}` : `! Path: ${arrow(path)}<br>It stops at ${path.at(-1)}: local maximum, the goal ${G} is not reached`);
    return { q: `Apply hill climbing from ${path[0]} to the goal ${G}. At every step move to the best child, only if it is better than the current state. The number under each node is h, and a lower h is better.`, draw: { [d]: { n: g.n, e: g.e.map(([a, b]) => a + '>' + b), goal: G } }, fig: d, f: [{ l: 'Path (all the nodes you stand on)', t: 'order', a: path.join('') }, { l: 'How does it end?', t: 'pick', o: ['It reaches the goal', 'It stops at a local maximum'], a: ok ? 0 : 1 }], s };
  }

  return { hill, bfs: () => blind(false), dfs: () => blind(true), ucs, best, puzzle, minimax, alphabeta, backtrack };
})();
if (typeof module !== 'undefined') module.exports = { GENS };
