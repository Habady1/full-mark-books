/* Heuristic search: best-first, 8-puzzle, hill climbing (Lecture 5 & 6 from slide 62, Sheet 5). */
{
  // one puzzle board for a "%" line; the tiles that are not on their goal place are marked by the program
  const GOAL = '123/8_4/765';
  const B = (rows, title = '', cap = '', fl = '', goal = GOAL) => `${rows};${title};${cap};` + [...[...rows].map((c, i) => /\d/.test(c) && goal[i] !== c ? 't' + c : ''), fl].filter(Boolean).join(',');

  /* ================= Best-first ================= */
  tree('sb1', 'A#h=5(5=B#h=4(4=E#h=3(1=G#h=0),2=C1:C#h=1(4=F1:F#h=3)),6=C#h=5(4=F#h=3),4=D#h=3(3=C2:C#h=2(4=F2:F#h=3),6=I#h=5))', { goal: 'G', dir: 1 });
  graph('sb2', { n: { S: [0, 1.1, 'S5'], A: [2, 0, 'A3'], B: [1.2, 2.1, 'B4'], C: [3, 1.4, 'C2'], D: [2.5, 2.9, 'D5'], G: [4.6, 1.1, 'G0'] }, e: ['S>A 5', 'S>B 2', 'A>G 5', 'B>C 2', 'B>D 1', 'C>G 2', 'D>G 5'], goal: 'G' });

  LESSONS.push({ id: 'best', t: 'Best-first search', src: 'Lecture 5 & 6, Sheet 5', body: [
r`<p class="lead">Blind search does not know which node is near the goal. Heuristic search gives every node a number, and opens the most promising node first.</p>
<div class="rule"><h3>The two functions</h3><table class="tb"><tbody>
<tr><td>$h(N)$</td><td>Heuristic function: an estimate of the cost of the cheapest path from N to the goal.</td></tr>
<tr><td>$g(N)$</td><td>The cost of the best path found so far from the initial node to N.</td></tr>
<tr><td>$f(N)$</td><td>Evaluation function: the number used to order the nodes in open. The smallest comes first.</td></tr></tbody></table>
<h3>Two choices for f</h3><p>$f(N)=h(N)$ is <b>greedy best-first</b>. It looks only forward, to the goal. The costs on the lines are not used.</p><p>$f(N)=g(N)+h(N)$ looks back at the cost paid and forward to the goal. Many books call it A*. That name is not in your files.</p></div>
<div class="rule"><h3>Best-first search uses two lists</h3><ul><li><b>Open</b>: the current edge of the search. It is sorted, so it is a priority queue.</li><li><b>Close</b>: the states already visited.</li><li>The best state may come from any level of the tree, not only from the last one.</li></ul></div>
<div class="how"><h3>How to fill the Open and Close table</h3><ol>
<li>Row 1: write the start with its h in Open. Close is empty.</li>
<li>Take the first node in Open. Call it X.</li>
<li>If X is the goal, stop.</li>
<li>New row: move X to the front of Close, and add the children of X to Open.</li>
<li>Sort Open from the smallest h to the largest. Go back to step 2.</li>
<li>Write the path: start from the goal and go back to the parent each time.</li></ol></div>
<div class="warn"><b>Careful.</b> The order you open the nodes is not the path. Close shows every node that was opened. The path has only the nodes from the start to the goal.</div>`,
ex('be-66', 'Robot: straight-line distance', 'Lecture 5 & 6, slide 66', r`A robot is at point N and must go to the green goal. Write a heuristic h(N).
<svg viewBox="-26 -8 246 150" style="display:block;width:100%;max-width:430px;margin:10px auto 0" role="img" aria-label="Grid with two walls, robot N and the goal"><g fill="none" stroke="currentColor"><path stroke-opacity=".2" d="${Array.from({ length: 19 }, (_, i) => `M${i * 10 + 10},0V120`).join('')}${Array.from({ length: 11 }, (_, i) => `M0,${i * 10 + 10}H200`).join('')}"/><rect width="200" height="120" stroke-width="1.6"/></g>
<path fill="currentColor" fill-opacity=".28" stroke="currentColor" d="M37.5,20L30,30L50,50L40,60V80H70V30ZM160,30H170V90H120V80H160Z"/>
<path fill="none" stroke="var(--blue)" stroke-width="1.6" d="M0,20H150V120"/><path stroke="var(--red)" stroke-width="2" d="M150,20L190,80"/>
<circle cx="150" cy="20" r="3.6" fill="var(--blue)"/><circle cx="190" cy="80" r="3.6" fill="var(--ok)"/>
<g fill="currentColor" font-size="9" font-weight="600"><text x="154" y="14">N</text><text x="177" y="93">goal</text><text x="-20" y="23">Y<tspan font-size="6" dy="2">N</tspan></text><text x="146" y="131">X<tspan font-size="6" dy="2">N</tspan></text><text x="178" y="50">h(N)</text></g></svg>`, r`
The heuristic is the straight-line distance from N to the goal.
= h(N)=\sqrt{(X_g-X_N)^2+(Y_g-Y_N)^2}
? It is a right triangle: one side is the difference in X, the other is the difference in Y. h is the long side.
Count the squares in the picture: N is at (15, 10) and the goal is at (19, 4).
= h(N)=\sqrt{(19-15)^2+(4-10)^2}
= h(N)=\sqrt{16+36}=\sqrt{52}
! $h(N)\approx 7.2$ squares
? The numbers are counted from the picture. The real path is longer, because the wall is in the way. h is only an estimate.`),
r`<h2>Sheet 5, Best First Search</h2>`,
pr('s5-b1', 'Greedy search on a tree', 'Sheet 5, Best First, Question 1', r`Using Best First Search, find the path from A to the goal G. Fill the Open and Close table. (The sheet also asks for a column X: it is only the first node in Open.) The number beside each node is h(n); the numbers on the lines are edge costs.<figure data-draw="sb1"></figure>`, r`
f(N) = h(N)
@@ sb1 cur=A
|| Open:1 | Close:1
| A5 |  ~ cur=A
? The letter C is written on three circles and F on three circles. Each circle is its own node, so the number tells you which one it is: C5, C1 or C2.
| D3, B4, C5 | A5 ~ cur=D open=B,C closed=A
? Sort the children by h: D3, B4, C5.<br>The edge costs 5, 6 and 4 are not used, because greedy means $f=h$.
| C2, B4, C5, I5 | D3, A5 ~ cur=C2 open=B,C,I closed=A,D
? This C2 is the child of D. 2 is smaller than 4, so it goes in front of B4.
| F3, B4, C5, I5 | C2, D3, A5 ~ cur=F2 open=B,C,I closed=A,D,C2
| B4, C5, I5 | F3, C2, D3, A5 ~ cur=B open=C,I closed=A,D,C2,F2
? F has no children. B4 is now first in Open, so go back up to it.
| C1, E3, C5, I5 | B4, F3, C2, D3, A5 ~ cur=C1 open=E,C,I closed=A,D,C2,F2,B
| E3, F3, C5, I5 | C1, B4, F3, C2, D3, A5 ~ cur=E open=F1,C,I closed=A,D,C2,F2,B,C1
? E and F both have 3. Your files give no rule for a tie, so take the first letter in the alphabet: E.
| G0, F3, C5, I5 | E3, C1, B4, F3, C2, D3, A5 ~ cur=G open=F1,C,I closed=A,D,C2,F2,B,C1,E path=A,B,E,G
G is the goal, stop.
! Path: A → B → E → G, cost = 10
? Go back from G to its parent each time: G came from E, E from B, B from A.<br>Add the edge costs on the path: 5, 4 and 1.`),
pr('s5-b2', 'Greedy search on a graph', 'Sheet 5, Best First, Question 2', r`Using Best First Search (greedy, ordered by h), find the path from A to the goal G. Fill the Open and Close table. (The sheet also asks for a column X: it is only the first node in Open.) The number beside each node is h(n); the numbers on the lines are edge costs.<br><b>Note.</b> The text says “from A”, but the yellow start circle in the drawing is S. So the solution starts at S.<br>Here the h of each node is written inside its circle, after the letter.<figure data-draw="sb2"></figure>`, r`
f(N) = h(N)
@@ sb2 cur=S
|| Open:1 | Close:1
| S5 |  ~ cur=S
| A3, B4 | S5 ~ cur=A open=B closed=S
? 3 is smaller than 4, so A is first. Greedy does not look at the edge costs.
| G0, B4 | A3, S5 ~ cur=G open=B closed=S,A path=S,A,G
? The goal has h = 0, so it goes to the front of Open.
G is the goal, stop.
! Path: S → A → G, cost = 10
? If you must start from A, as the text says: A3, then G0. The path is A → G with cost 5.`),
ex('be-astar', 'The same graph with f = g + h', 'Lecture 5 & 6, slide 67, on the graph of Sheet 5 (not asked in the sheet)', r`Take the graph of Question 2 again. Order Open by $f(N)=g(N)+h(N)$ and compare the answer with greedy. The number after each letter in the drawing is h.<figure data-draw="sb2"></figure>`, r`
f(N) = g(N) + h(N)
@@ sb2 cur=S
|| Open:1 | Close:1
| S5 |  ~ cur=S
| B6, A8 | S5 ~ cur=B open=A closed=S
? Now the number is g + h.<br>B: 2 + 4 = 6.<br>A: 5 + 3 = 8.
| C6, A8, D8 | B6, S5 ~ cur=C open=A,D closed=S,B
? g is counted from the start S.<br>C: 4 + 2 = 6.<br>D: 3 + 5 = 8.
| G6, A8, D8 | C6, B6, S5 ~ cur=G open=A,D closed=S,B,C path=S,B,C,G
? G: 6 + 0 = 6. At the goal f is the real cost of the path.
Greedy: S → A → G, cost = 10. With g + h the path is cheaper.
? Greedy did not see that S → A → G is expensive, because it looks only at h.
! Path: S → B → C → G, cost = 6`),
{ qz: 'tf', id: 'be-tf', t: 'True or false', src: 'Lecture 5 & 6, slides 63 to 74 (not questions of the doctor)', list: [
  [r`In best-first search the open list is sorted.`, 1], [r`Greedy best-first uses $f(N)=g(N)+h(N)$.`, 0, r`Greedy uses $f(N)=h(N)$ only.`],
  [r`$g(N)$ is the cost from N to the goal.`, 0, r`$g(N)$ is the cost from the initial node to N. The estimate from N to the goal is $h(N)$.`],
  [r`The node with the smallest f is opened first.`, 1], [r`The best state is always on the deepest level.`, 0, 'It may be from any level of the state space.'],
  [r`A heuristic always gives the optimal solution.`, 0, 'It does not guarantee an optimal solution, but it can come close most of the time (Lecture 4).'], [r`The value of h at the goal is 0.`, 1]] },
{ qz: 'fill', id: 'd-best', def: 1, t: 'Definitions', src: 'Lecture 4, Lecture 5 & 6', list: [
  ['What is a heuristic?', 'A strategy for selectively exploring the search space. It uses knowledge about the problem to guide the search along lines that will probably succeed.'],
  ['What is the difference between blind and heuristic strategies?', 'Blind (uninformed, exhaustive, brute-force) strategies do not use any information contained in a state. Heuristic (informed) strategies use information to say that one node is more promising than another.'],
  [r`What is the heuristic function $h(N)$?`, 'A function that estimates the cost of the cheapest path from node N to the goal node.'],
  [r`What is the evaluation function $f(N)$?`, 'A function that gives every node N a real number. The number depends on the state in N. The nodes in the fringe are put in order of increasing f(N).'],
  [r`What is $g(N)$?`, 'The cost of the best path found so far between the initial node and N.'],
  ['What is greedy best-first search?', r`Best-first search with $f(N)=h(N)$.`],
  ['What are open and closed in best-first search?', 'Open keeps the current edge of the search, sorted by the heuristic (a priority queue). Closed records the states already visited.'],
  ['Does a heuristic guarantee the optimal solution?', 'No. It can come close most of the time.']] },
{ gen: 'best', t: 'Best-first, new numbers' },
  ] });

  /* ================= 8-puzzle ================= */
  // the boards of slides 68 to 70 and 76, each with its two h values: [board, misplaced, sum of distances]
  const Z = { a: ['283/164/7_5', 4, 5], b: ['283/164/_75', 5, 6], c: ['283/1_4/765', 3, 4], d: ['283/164/75_', 5, 6], e: ['283/_14/765', 3, 5], f: ['2_3/184/765', 3, 3], g: ['283/14_/765', 4, 5],
    e1: ['_83/214/765', 3, 6], e2: ['283/714/_65', 4, 6], e3: ['8_3/214/765', 3, 5], e4: ['83_/214/765', 4, 6], f1: ['_23/184/765', 2, 2], f2: ['23_/184/765', 4, 4], k: ['123/_84/765', 1, 1], k2: ['123/784/_65', 2, 2], goal: [GOAL, 0, 0] };
  const T = { a: 'b c d', c: 'e f g', e: 'e1 e2', e1: 'e3', e3: 'e4', f: 'f1 f2', f1: 'k', k: 'k2 goal' };
  const mk = (note, stop = '') => { const go = (id, g) => `${id}:${Z[id][0]}#${note(id, g)}` + (T[id] && !stop.split(' ').includes(id) ? `(${T[id].split(' ').map(k => go(k, g + 1)).join(',')})` : ''); return go('a', 0); };
  const seat = Object.fromEntries([...GOAL.replace(/\D/g, '')].map(t => [t, GOAL.split('/').flatMap((q, y) => [...q].map((v, x) => [v, x, y])).find(q => q[0] === t).slice(1)]));
  const off = id => Z[id][0].split('/').flatMap((q, y) => [...q].map((v, x) => /\d/.test(v) && Math.abs(seat[v][0] - x) + Math.abs(seat[v][1] - y) ? [v, Math.abs(seat[v][0] - x) + Math.abs(seat[v][1] - y)] : 0)).filter(Boolean);
  const bad = id => off(id).map(q => q[0]).join(', '), far = id => off(id).map(q => `tile ${q[0]}: ${q[1]}`).join(', ');        // the tiles out of place, and how far each one is
  tree('pz68', mk(id => Z[id][1]), { boards: 1, colour: 1, goal: 'goal' });
  tree('pz69', mk((id, g) => g + '+' + Z[id][1], 'e1'), { boards: 1, colour: 1, goal: 'goal' });
  tree('pz70', mk(id => Z[id][2], 'e'), { boards: 1, colour: 1, goal: 'goal' });
  const nt = (id, g) => `${id}:${Z[id][0]}#f[${id}]=${g + Z[id][1]}`;
  tree('pz76', `${nt('a', 0)}(${nt('b', 1)},${nt('c', 1)}(${nt('e', 2)},${nt('f', 2)}(goal:${GOAL}#Goal),${nt('g', 2)}),${nt('d', 1)})`, { boards: 1, goal: 'goal', dash: 'b,d,e,g', at: { goal: 5 }, lv: [0, 1, 2, 2.66, 3.02, 3.6], heads: [0, 1, 2, 3, 4, 5].map(g => `g(n)=${g}`) });
  tree('pz75', `a:${Z.a[0]}(b:${Z.b[0]},c:${Z.c[0]},d:${Z.d[0]})`, { boards: 1, gap: 40, rows: [['Tiles out~of place', { b: 5, c: 3, d: 5 }], ['Sum of distance~of place', { b: 6, c: 4, d: 6 }], ['2x direct tile~reversals', { b: 0, c: 0, d: 0 }]] });
  tree('ttt71', 's:___/___/___(a:x__/___/___(a1:xo_/___/___,a2:x_o/___/___,a3:x__/__o/___,a4:x__/___/__o,a5:x__/_o_/___),b:___/_x_/___(b1:o__/_x_/___,b2:_o_/_x_/___),c:_x_/___/___(c1:ox_/___/___,c2:_x_/o__/___,c3:_x_/___/o__,c4:_x_/___/_o_,c5:_x_/_o_/___))', { boards: 1, cell: 14, gap: 10 });
  tree('ttt72', 's:___/___/___(a:x__/___/___#3,b:___/_x_/___#4(b1:o__/_x_/___(p1:o__/xx_/___#3,p2:o__/_x_/x__#4,p3:o__/_x_/_x_#4,p4:o__/_x_/__x#5),b2:_o_/_x_/___(q1:_o_/_x_/x__#5,q2:_o_/xx_/___#4,q3:_o_/_x_/_x_#4,q4:xo_/_x_/___#3)),c:_x_/___/___#2)', { boards: 1, round: 1, cell: 16, gap: 13, dash: 'a,c,p1,p2,p3,q2,q3,q4' });

  LESSONS.push({ id: 'puzzle', t: '8-puzzle heuristics', src: 'Lecture 5 & 6', body: [
r`<p class="lead">The board has 8 tiles and one empty place. A move slides one tile into the empty place. The number h says how far a board is from the goal.</p>
<div class="rule"><h3>Three heuristics for one board</h3><table class="tb"><thead><tr><th>Name on the slides</th><th>How to count it</th></tr></thead><tbody>
<tr><td><b>Tiles out of place</b> (misplaced tiles)</td><td>Count the tiles that are not on their goal place.</td></tr>
<tr><td><b>Sum of distances</b></td><td>For each tile count the moves (left, right, up, down) to its goal place. Add them.</td></tr>
<tr><td><b>2x the number of direct tile reversals</b></td><td>Count the pairs of neighbour tiles that must change places with each other. Multiply by 2.</td></tr></tbody></table>
<p>Slide 75 gives only the name of the third one. How to count it is not in your files. It is the usual meaning of the name.</p>
<p>Here the marked tiles are out of place. There are 4, so h = 4.</p><figure data-board="${B(Z.a[0], 'Board', 'h = 4')} | ${GOAL};Goal;h = 0;goal"></figure></div>
<div class="how"><h3>How to solve a puzzle question</h3><ol>
<li>Draw <b>one tree of boards</b>, not a table. The start board is at the top. The empty square is black.</li>
<li>Find the empty square. Every tile that touches it can slide into it. Each slide is one new board.</li>
<li>Draw the new boards in a row below, with an arrow to each one. Do not draw the board you came from again.</li>
<li>Write the number under every board: h, or g + h if the question uses $f=g+h$. Here g is the number of moves from the start, so it is the row of the tree.</li>
<li>Go on from the board with the smallest number. Stop when h = 0. That board is the goal.</li></ol></div>
<div class="warn"><b>Careful.</b> Never count the empty place. Only the tiles 1 to 8 are counted.</div>`,
ex('pz-64', 'Count the misplaced tiles', 'Lecture 5 & 6, slide 64', r`Find h(N) = number of misplaced tiles.<figure data-board="5_8/421/736;N | 123/456/78_;goal"></figure>`, r`
Misplaced tiles: 5, 8, 2, 1, 3, 6
? Compare the two boards place by place. 4 and 7 are already in their place. The empty place is not a tile.
! h(N) = 6
+++ See it on the boards
% ${B('5_8/421/736', 'N', 'h = 6', '', '123/456/78_')} | 123/456/78_;goal;h = 0;goal`),
ex('pz-65', 'Sum of the distances', 'Lecture 5 & 6, slide 65', r`Find h(N) = sum of the distances of every tile to its goal position.<figure data-board="5_8/421/736;N | 123/456/78_;goal"></figure>`, r`
= h(N)=2+3+0+1+3+0+3+1
? Take the tiles in the order of the board N, row by row. Count the moves of each tile to its goal place.<br>5: 1 down, 1 right = 2. &nbsp; 8: 2 down, 1 left = 3. &nbsp; 4: already there = 0.<br>2: 1 up = 1. &nbsp; 1: 1 up, 2 left = 3. &nbsp; 7: already there = 0.<br>3: 2 up, 1 right = 3. &nbsp; 6: 1 up = 1.<br>A tile never moves on the diagonal.
! h(N) = 13
? It is larger than 6, because it also counts how far each tile is.
+++ See it on the boards
The small number in the corner is the distance of the tile.
% 5_8/421/736;N;;d52,d83,d40,d21,d13,d70,d33,d61 | 123/456/78_;goal;;goal`),
ex('pz-75', 'The table with the three heuristics', 'Lecture 5 & 6, slide 75', r`Find the three heuristic values for every child of this board.<figure data-board="283/164/7_5;Start | 123/8_4/765;Goal"></figure>`, r`
This is the drawing of the slide. The three numbers of every board stand below it.
@ pz75
? The empty square touches 7, 6 and 5, so one of these three can move.
Left board. Out of place: ${bad('b')}. That is 5 tiles.
? Tile 8 needs 2 moves, the other four need 1 move each. The sum is 6.
Middle board. Out of place: ${bad('c')}. That is 3 tiles.
? Tile 8 needs 2 moves, 2 and 1 need 1 move each. The sum is 4.
Right board. Out of place: ${bad('d')}. That is 5 tiles.
? Tile 8 needs 2 moves, the other four need 1 move each. The sum is 6.
The last row is 0 for all three boards.
? A direct reversal is two neighbour tiles in each other’s place. No board here has one.
! The middle board is the best: 3 tiles out of place, sum 4`),
ex('pz-rev', 'When is the third heuristic not 0?', 'Lecture 5 & 6, slide 75 (this board is not in your files)', r`On slide 75 the third column is always 0. Find the third heuristic, 2x the number of direct tile reversals, for this other board.<figure data-board="213/8_4/765;Board | 123/8_4/765;Goal"></figure>`, r`
% ${B('213/8_4/765', 'Board', '2, 1')} | 123/8_4/765;Goal;1, 2;goal
? 1 and 2 are neighbours and each one is in the place of the other. This is one direct reversal.
= 2\times 1=2
! The value is 2`),
r`<h2>The puzzle trees of the lecture</h2><p>Every answer here is <b>one drawing</b>. First you see the finished drawing. Then the same drawing grows step by step, so you can draw it with it.</p><p>The colours are the colours of the slides. The slides have no numbers on the tiles. The numbers here come from the boards of slide 75, which are the same boards.</p>`,
ex('pz-68', 'Greedy with misplaced tiles', 'Lecture 5 & 6, slide 68', r`Solve the 8-puzzle by greedy best-first search. $f(N)=h(N)$ = number of misplaced tiles.<figure data-board="283/164/7_5;Start | 123/8_4/765;Goal"></figure>`, r`
f(N) = h(N) = number of misplaced tiles
@ pz68 path=a,c,f,f1,k,goal
? Draw one tree. The number under every board is h. Mark the path to the goal, here it is green.
! The goal is reached in 5 moves: 6 down, 8 down, 2 right, 1 up, 8 left
+++ How to draw it, step by step
<b>Step 1.</b> Draw the start board. Write 4 under it.
@ pz68 show=a
? These tiles are not in their goal place: ${bad('a')}. So h = 4.
<b>Step 2.</b> The empty square touches 7, 6 and 5. Slide each one into it. Draw the three new boards below.
@ pz68 show=a,b,c,d new=b,d best=c
? Tiles out of place:<br>Left board: ${bad('b')}, so 5.<br>Middle board: ${bad('c')}, so 3.<br>Right board: ${bad('d')}, so 5.<br>Go on from the smallest, 3.
<b>Step 3.</b> Draw the new boards of the board with 3.
@ pz68 show=a,b,c,d,e,f,g new=g best=e,f
? Two boards have 3. The slide opens both. Start with the left one.
<b>Step 4.</b> Go down from the left board with 3.
@ pz68 show=a,b,c,d,e,f,g,e1,e2,e3,e4 new=e1,e2,e3,e4
? h goes up to 4, so this branch stops. (One more board with 3 is not on the slide. See “Mistakes in the slides”.)
<b>Step 5.</b> Go back to the other board with 3.
@ pz68 show=a,b,c,d,e,f,g,e1,e2,e3,e4,f1,f2 new=f2 best=f1
? 2 is now the smallest number.
<b>Step 6.</b> Go on from 2, then from 1, until h = 0.
@ pz68 new=k2 path=a,c,f,f1,k,goal
? h = 0: every tile is in its place. This is the goal, so stop.`),
ex('pz-69', 'The same puzzle with g + h', 'Lecture 5 & 6, slide 69', r`Solve the same puzzle with $f(N)=g(N)+h(N)$, where h(N) = number of misplaced tiles.<figure data-board="283/164/7_5;Start | 123/8_4/765;Goal"></figure>`, r`
f(N) = g(N) + h(N), and h = number of misplaced tiles
@ pz69 path=a,c,f,f1,k,goal
? Draw one tree. Under every board write g+h. Mark the path to the goal, here it is green.
! The goal is reached in 5 moves: 6 down, 8 down, 2 right, 1 up, 8 left
? The last board has 5+0: g = 5 moves and h = 0.
+++ How to draw it, step by step
<b>Step 1.</b> Draw the start board. Write 0+4 under it.
@ pz69 show=a
? g = 0, because there are no moves yet.<br>h = 4, these tiles are out of place: ${bad('a')}.
<b>Step 2.</b> Draw the three new boards. All of them have g = 1.
@ pz69 show=a,b,c,d new=b,d best=c
? g goes up by 1 in every row. 1+3 = 4 is the smallest.
<b>Step 3.</b> Draw the new boards of 1+3. Now g = 2.
@ pz69 show=a,b,c,d,e,f,g new=g best=e,f
? Two boards have 2+3 = 5. The slide opens both.
<b>Step 4.</b> Open the left one.
@ pz69 show=a,b,c,d,e,f,g,e1,e2 new=e1,e2
? 3+3 = 6 and 3+4 = 7, but the other board still has 5. So leave this branch.
<b>Step 5.</b> Open the other board with 5.
@ pz69 show=a,b,c,d,e,f,g,e1,e2,f1,f2 new=f2 best=f1
<b>Step 6.</b> Go on from the board with 5 every time: 3+2, then 4+1, then 5+0.
@ pz69 new=k2 path=a,c,f,f1,k,goal`),
ex('pz-70', 'Greedy with the sum of distances', 'Lecture 5 & 6, slide 70', r`Solve the same puzzle with $f(N)=h(N)=\sum$ distances of tiles to goal.<figure data-board="283/164/7_5;Start | 123/8_4/765;Goal"></figure>`, r`
f(N) = h(N) = sum of the distances of the tiles
@ pz70 path=a,c,f,f1,k,goal
? The white boards on the slide are never opened here. You do not have to draw them. Draw one tree. The number under every board is h. Mark the path to the goal, here it is green.
! The goal is reached in 5 moves: 6 down, 8 down, 2 right, 1 up, 8 left
? With this h no wrong board is opened.
+++ How to draw it, step by step
<b>Step 1.</b> Draw the start board. Write 5 under it.
@ pz70 show=a
? Count the moves of every tile to its goal place:<br>${far('a')}. The sum is 5.
<b>Step 2.</b> Draw the three new boards.
@ pz70 show=a,b,c,d new=b,d best=c
? Middle board: ${far('c')}. The sum is 4, the smallest.
<b>Step 3.</b> Draw the new boards of 4.
@ pz70 show=a,b,c,d,e,f,g new=e,g best=f
? Left board: ${far('e')}. The sum is 5.<br>Middle board: ${far('f')}. The sum is 3.<br>There is no tie now, so open only the middle one.
<b>Step 4.</b> Draw the new boards of 3.
@ pz70 show=a,b,c,d,e,f,g,f1,f2 new=f2 best=f1
<b>Step 5.</b> Go on from 2, then from 1, until the number is 0.
@ pz70 new=k2 path=a,c,f,f1,k,goal`),
r`<div class="rule"><h3>Compare the three trees</h3><table class="tb"><thead><tr><th>f(N)</th><th>Boards opened before the goal</th><th>Moves</th></tr></thead><tbody>
<tr><td>h = misplaced tiles</td><td>8</td><td>5</td></tr><tr><td>g + h, h = misplaced tiles</td><td>6</td><td>5</td></tr><tr><td>h = sum of distances</td><td>5</td><td>5</td></tr></tbody></table><p>The numbers are counted from the trees on slides 68, 69 and 70. A better heuristic opens fewer boards.</p></div>`,
ex('pz-76', 'The tree with f(a) to f(g)', 'Lecture 5 & 6, slide 76', r`Solve the 8-puzzle with $f(n)=h(n)+g(n)$. h is the number of tiles out of place. Name the boards a, b, c, … and write f under each one.<figure data-board="283/164/7_5;Start | 123/8_4/765;Goal"></figure>`, r`
<b>Draw this.</b> A normal arrow goes to the board you continue with. A dashed arrow goes to a board you leave. Write the g(n) levels at the side.
@ pz76 best=c,f
<b>Step 1.</b> Draw the start board a at the level g(n) = 0.
@ pz76 show=a
? Out of place: ${bad('a')}. So f(a) = 4 + 0 = 4.
<b>Step 2.</b> Draw b, c and d at the level g(n) = 1.
@ pz76 show=a,b,c,d new=b,d best=c
? f(b) = 5 + 1 = 6.<br>f(c) = 3 + 1 = 4.<br>f(d) = 5 + 1 = 6.<br>c is the smallest, so its arrow is not dashed.
<b>Step 3.</b> Draw e, f and g at the level g(n) = 2.
@ pz76 show=a,b,c,d,e,f,g new=e,g best=f
? f(e) = 3 + 2 = 5.<br>f(f) = 3 + 2 = 5.<br>f(g) = 4 + 2 = 6.<br>Go on from f, because the next board after f still has 5. After e you get 6 and 7.
<b>Step 4.</b> Draw one long arrow from f to the goal at the level g(n) = 5.
@ pz76 best=f,goal
? The slide leaves out the boards at g(n) = 3 and g(n) = 4. They are in the drawing of slide 69.
! f(a)=4, f(b)=6, f(c)=4, f(d)=6, f(e)=5, f(f)=5, f(g)=6. Path: a → c → f → … → Goal in 5 moves`),
r`<h2>Tic-tac-toe: make the tree smaller</h2><div class="rule"><ul><li><b>Symmetry reduction</b>: boards that are the same after you turn or mirror them are drawn only once.</li><li><b>Heuristic reduction</b>: give every board a number and go on only from the best one.</li></ul></div>`,
ex('pz-71', 'Symmetry reduction', 'Lecture 5 & 6, slide 71', r`Draw the first two levels of tic-tac-toe with symmetry reduction.`, r`
<b>Draw this.</b>
@ ttt71
<b>Step 1.</b> Draw the empty board. Below it draw only 3 boards: X in a corner, X in the centre, X on a side.
@ ttt71 show=s,a,b,c new=a,b,c
? When you turn the paper, all 4 corners are the same board, and all 4 sides too. So 9 boards become 3.
<b>Step 2.</b> X is in the corner. O has 5 different places.
@ ttt71 show=s,a,b,c,a1,a2,a3,a4,a5 new=a1,a2,a3,a4,a5
<b>Step 3.</b> X is in the centre. O has 2 different places.
@ ttt71 show=s,a,b,c,a1,a2,a3,a4,a5,b1,b2 new=b1,b2
? Around the centre there are only corners and sides, so 2 boards are enough.
<b>Step 4.</b> X is on the side. O has 5 different places.
@ ttt71 new=c1,c2,c3,c4,c5
! Level 1 has 3 boards, not 9. Level 2 has 5 + 2 + 5 = 12 boards, not 72
? 9 places for X, then 8 places left for O.`),
ex('pz-72', 'Heuristic reduction', 'Lecture 5 & 6, slide 72', r`Draw the tic-tac-toe tree with heuristic reduction. Give every board a value and go on only from the best one.`, r`
<b>Draw this.</b> The value stands in a circle under the board. A normal arrow goes to the board that is used. A dashed arrow goes to a board that is left out.
@ ttt72 best=b,p4,q1
<b>The value</b> is the number of lines where X can still win: lines that have an X and no O.
% x__/___/___;corner;3 lines;r0,c0,x1 | ___/_x_/___;centre;4 lines;r1,c1,x1,x2,best | _x_/___/___;side;2 lines;r0,c1
? The slide draws these lines only for the centre. It does not write the rule in words.
<b>Step 1.</b> Draw the empty board and the 3 boards of X with 3, 4 and 2.
@ ttt72 show=s,a,b,c new=a,c best=b
? 4 is the largest, so go on from the centre. The other two arrows are dashed.
<b>Step 2.</b> O answers. There are 2 different boards: O in a corner and O on a side.
@ ttt72 show=s,a,b,c,b1,b2 new=b1,b2
? The other corners and sides are the same boards when you turn the paper.
<b>Step 3.</b> X plays again after O in the corner. Draw 4 boards and count the lines.
@ ttt72 show=s,a,b,c,b1,b2,p1,p2,p3,p4 new=p1,p2,p3 best=p4
<b>Step 4.</b> X plays again after O on the side. Draw 4 boards and count the lines.
@ ttt72 new=q2,q3,q4 best=q1
? The slide writes 3 under the last board, but counting its lines gives 4. The best is 5 both ways, so the answer does not change.
! X plays the centre (4). Then X plays a corner with value 5 in both cases`),
{ qz: 'tf', id: 'pz-tf', t: 'True or false', src: 'Lecture 5 & 6, slides 64 to 76 (not questions of the doctor)', list: [
  ['The empty place is counted as a misplaced tile.', 0, 'Only the tiles 1 to 8 are counted.'], ['When h = 0 the board is the goal.', 1],
  ['The sum of distances can be smaller than the number of misplaced tiles.', 0, 'Every misplaced tile needs at least 1 move, so the sum is equal or larger.'],
  [r`In $f=g+h$ for the 8-puzzle, g is the number of moves from the start.`, 1], ['The empty place in the centre gives 4 moves.', 1], ['With symmetry, the first move of tic-tac-toe has 9 different boards.', 0, 'It has 3: corner, centre and side.']] },
{ qz: 'fill', id: 'd-puzzle', def: 1, t: 'Definitions', src: 'Lecture 5 & 6', list: [
  ['Write three heuristics for the 8-puzzle.', '1. Tiles out of place. 2. Sum of distances of the tiles to their places. 3. 2x the number of direct tile reversals.'],
  ['What is the number of misplaced tiles?', 'The number of tiles that are not on their goal position. The empty place is not counted.'],
  ['What is the sum of distances?', 'The sum of the moves that every tile needs to reach its goal position.'],
  ['What is symmetry reduction?', 'Draw only one board from all the boards that are the same by turning or mirroring. In tic-tac-toe 9 first moves become 3.'],
  ['What is heuristic reduction?', 'Give each board a heuristic value and go on only from the best one.']] },
{ gen: 'puzzle', t: '8-puzzle, new boards' },
  ] });

  /* ================= Hill climbing ================= */
  graph('sh1', { n: { A: [2.2, 0, 'A9'], B: [0.7, 1.2, 'B10'], C: [2.2, 1.2, 'C8'], D: [3.5, 1.2, 'D4'], E: [0, 2.4, 'E8'], F: [1.6, 2.4, 'F8'], G: [2.9, 2.4, 'G5'], K: [4.5, 2.3, 'K'], H: [3.7, 3.4, 'H4'] }, e: ['A-B', 'A-C', 'A-D', 'B-E', 'C-F', 'C-G', 'D-K', 'G-H', 'H-K'], goal: 'K' });
  const S5 = ['123/86_/754', '123/8_6/754', '12_/863/754', '123/864/75_', '123/864/7_5', '123/864/_75', GOAL];
  tree('sh2', `s:${S5[0]}#h = 3(l:${S5[1]}#h = 3,m:${S5[2]}#h = 4,r:${S5[3]}#h = 2(t:${S5[4]}#h = 1(u:${S5[5]}#h = 2,z:${S5[6]}#h = 0)))`, { boards: 1, goal: 'z' });

  LESSONS.push({ id: 'hill', t: 'Hill climbing', src: 'Lecture 5 & 6, Sheet 5', body: [
r`<p class="lead">Hill climbing looks only at the children of the current state, moves to the best one, and forgets all the others.</p>
<div class="rule"><h3>The strategy</h3><ul><li>Expand the current state and evaluate its children.</li><li>The best child is selected for the next step.</li><li>Stop at a state that is better than any of its children.</li><li>It keeps no open or closed lists, and it does not backtrack.</li></ul>
<p>In Sheet 5 <b>a lower h is better</b>, and h = 0 means the goal. “Up the hill” means to a better state.</p></div>
<div class="rule"><h3>Two kinds of hill climbing in Sheet 5</h3><table class="tb"><thead><tr><th>Name</th><th>Which child?</th></tr></thead><tbody>
<tr><td><b>Simple</b> (Question 1)</td><td>Look at the children from left to right. Take the <b>first</b> one that is better than the current state.</td></tr>
<tr><td><b>Steepest-ascent</b> (Question 2)</td><td>Look at <b>all</b> the children. Take the <b>best</b> one, but only if it is better than the current state.</td></tr></tbody></table>
<p>The meaning of “simple” is not written in your files. It is the usual meaning of the name. Your files explain only steepest-ascent. Ask the doctor which one is wanted in Question 1. Both answers are solved below.</p></div>
<div class="how"><h3>How to solve</h3><ol><li>Make a table: Current state, Children, Best child. (The sheet asks for each step but gives no table for hill climbing. These column names are not in your files.)</li><li>Write the start with its h, then all its children with their h.</li><li>Choose the child. It must have a smaller h than the current state.</li><li>That child is the current state of the next row.</li><li>Stop at the goal. If no child is better, stop and write “local maximum”.</li></ol></div>
<div class="rule"><h3>Local maximum</h3><p>A state that is not the goal, but no child is better than it. Hill climbing stops there and fails.</p>
<svg viewBox="0 0 300 138" style="display:block;width:100%;max-width:420px;margin:6px auto 0" role="img" aria-label="Two hills: a low local maximum and the higher global maximum"><path d="M6,116C40,112 54,52 88,52C120,52 122,96 150,96C184,96 186,22 222,22C258,22 262,112 294,116" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="88" cy="52" r="5" fill="var(--red)"/><circle cx="222" cy="22" r="5" fill="var(--ok)"/><g fill="currentColor" font-size="12" font-weight="600" text-anchor="middle"><text x="88" y="38">local maximum</text><text x="222" y="12">global maximum</text><text x="28" y="134">start</text></g></svg>
<p>Hill climbing works well when the evaluation function gives enough information to tell a local maximum from the global maximum.</p></div>
<div class="warn"><b>Difference from best-first.</b> Best-first keeps the other children in Open and can go back to them. Hill climbing cannot go back.</div>`,
r`<h2>Sheet 5, Hill Climbing</h2>`,
pr('s5-h1', 'Simple hill climbing on a tree', 'Sheet 5, Hill Climbing, Question 1', r`Given the search tree in the figure, apply the Simple Hill Climbing algorithm starting from A to reach the goal K. Each node is labeled with its heuristic value. Show each step of the algorithm and give the final path.<figure data-draw="sh1"></figure>`, r`
@@ sh1 cur=A
|| Current state:3 | Children:4 | First better child:3
| A9 | B10, C8, D4 | C8 ~ cur=A open=B,C,D
? Look from left to right.<br>B has 10, not lower than 9, so leave it.<br>C has 8, lower than 9, so move to C at once. Do not look at D.
| C8 | F8, G5 | G5 ~ cur=C open=F,G closed=A path=A,C
? F also has 8. Equal is not better, so F is not taken.
| G5 | H4 | H4 ~ cur=G open=H closed=A,C path=A,C,G
| H4 | K0 | K0 ~ cur=H open=K closed=A,C,G path=A,C,G,H
? K is the goal, so its h is 0.
| K0 | goal, stop |  ~ cur=K path=A,C,G,H,K
! Final path: A → C → G → H → K`),
pr('s5-h1b', 'The same tree with steepest-ascent', 'Sheet 5, Question 1 with the rule in the Objective', r`The Objective of Sheet 5 says that hill climbing moves to the best neighbor, only if it is better than the current node. Solve Question 1 with this rule.<figure data-draw="sh1"></figure>`, r`
@@ sh1 cur=A
|| Current state:3 | Children:4 | Best child:3
| A9 | B10, C8, D4 | D4 ~ cur=A open=B,C,D
? Compare all three children. D has the lowest h, 4, and it is lower than 9. Move to D.
| D4 | K0 | K0 ~ cur=D open=K closed=A path=A,D
| K0 | goal, stop |  ~ cur=K path=A,D,K
! Final path: A → D → K`),
{ gen: 'hill', t: 'Hill climbing, new tree' },
pr('s5-h2', 'Steepest-ascent on the 8-puzzle', 'Sheet 5, Hill Climbing, Question 2', r`Given the initial state of an 8-puzzle problem and the final state to be reached, find the most cost effective path to reach the final state from the initial state using the Hill Climbing algorithm.<figure data-board="123/86_/754;Initial state | 123/8_4/765;Final state"></figure>`, r`
h = number of tiles out of place
@ sh2 path=s,r,t,z
? The sheet does not say which h to use. This one is from slide 64. Draw one tree. The number under every board is h. Mark the path to the goal, here it is green.
! 4 up, 5 right, 6 down. The path cost is 3 moves
? Three tiles are out of place and one move fixes only one tile. So 3 moves is the smallest.
+++ How to draw it, step by step
<b>Step 1.</b> Compare the initial state with the final state. Write h under it.
% ${B(S5[0], 'Initial state', 'h = 3')} | ${GOAL};Final state;h = 0;goal
? 6, 5 and 4 are not in their final place, so h = 3.
<b>Step 2.</b> The empty square touches 6, 3 and 4. Draw the three children.
@ sh2 show=s,l,m,r new=l,m best=r
? From left to right:<br>6 right, h = 3.<br>3 down, h = 4.<br>4 up, h = 2. Only this one is better than 3.
<b>Step 3.</b> Go on from h = 2. The empty square is in the bottom right corner. The new child is 5 right.
@ sh2 show=s,l,m,r,t best=t
? The other child is the board before. Do not draw it again.
<b>Step 4.</b> Go on from h = 1. Draw 7 right (h = 2) and 6 down (h = 0).
@ sh2 new=u path=s,r,t,z
? h = 0 is the final state, so stop.`),
r`<h2>When hill climbing fails</h2>`,
ex('hi-local', 'A local maximum on the 8-puzzle', 'Lecture 5 & 6, slides 68, 70 and 73 (not a question in your files)', r`Use hill climbing on the puzzle of the lecture. First with h = misplaced tiles, then with h = sum of distances.<figure data-board="283/164/7_5;Start | 123/8_4/765;Goal"></figure>`, r`
<b>First, h = number of misplaced tiles.</b> Draw the children and go to the smallest one.
@ pz68 show=a,b,c,d,e,f,g new=e,f,g best=c
? The children have 3, 3 and 4. Equal is not better (Sheet 5), so hill climbing stops here.
The board is not the goal. This is a local maximum, so hill climbing fails.
<b>Now, h = sum of distances.</b> Draw the same boards with the other number.
@ pz70 show=a,b,c,d,e,f,g new=e,g best=c,f
? The same board now has 4, and one child has 3. So the climb goes on.
@ pz70 path=a,c,f,f1,k,goal
! Misplaced tiles: it stops at h = 3. Sum of distances: it reaches the goal
? This is what slide 73 means by “sufficiently informative”.`),
{ qz: 'tf', id: 'hi-tf', t: 'True or false', src: 'Lecture 5 & 6, slide 73, and Sheet 5 (not questions of the doctor)', list: [
  ['Hill climbing keeps an open list.', 0, 'It keeps no open or closed lists.'], ['Hill climbing can go back to an older node.', 0, 'It does not backtrack.'], ['In Sheet 5 a lower h is better.', 1],
  ['Hill climbing always finds the goal.', 0, 'It fails when it stops at a local maximum.'], ['Steepest-ascent moves to a child that has the same h.', 0, 'The child must be better than the current node.']] },
{ qz: 'fill', id: 'd-hill', def: 1, t: 'Definitions', src: 'Lecture 5 & 6, Sheet 5', list: [
  ['What is the hill climbing strategy?', 'Expand the current state and evaluate its children. The best child is selected for further expansion, until reaching a state that is better than any of its children.'],
  ['How does the lecture describe hill climbing in one sentence?', 'It is the method of blind mountain climbers: go uphill along the steepest possible path until you can go no farther.'],
  ['What is a local maximum?', 'A state that is better than any of its children but is not the goal. Hill climbing stops there and fails.'],
  ['When does hill climbing fail?', 'When the state it reaches is not a goal but just a local maximum.'],
  ['When can hill climbing be used effectively?', 'When the evaluation function is sufficiently informative to distinguish between local and global maximum.'],
  ['How is hill climbing different from best-first search?', 'Hill climbing keeps no open or closed lists and does not backtrack. Best-first keeps an open list sorted by the heuristic, and a closed list.']] },
  ] });

  FORMULAS.push(['best', 'Best-first search', r`<p>$h(N)$: estimate of the cheapest cost from N to the goal.<br>$g(N)$: cost from the start to N.</p><p>Greedy: $f(N)=h(N)$. &nbsp; Other choice: $f(N)=g(N)+h(N)$.</p><p>Table: <b>Open</b> (sorted, smallest first), <b>Close</b> (nodes already opened). Take the first in Open. Stop when it is the goal.</p><p>Straight-line distance: $h(N)=\sqrt{(X_g-X_N)^2+(Y_g-Y_N)^2}$</p>`]);
  FORMULAS.push(['puzzle', '8-puzzle heuristics', r`<ul><li>Tiles out of place: count the wrong tiles, never the empty place.</li><li>Sum of distances: moves left, right, up, down of every tile to its place.</li><li>2x the number of direct tile reversals.</li></ul><p>g = number of moves from the start. Write g + h under every board.</p>`]);
  FORMULAS.push(['hill', 'Hill climbing', r`<p>Table: <b>Current state</b>, <b>Children</b>, <b>Best child</b>. Lower h is better.</p><ul><li>Simple: take the first child that is better.</li><li>Steepest-ascent: compare all the children, take the best one if it is better.</li><li>No open, no closed, no backtracking.</li><li>No better child and not the goal: local maximum, it fails.</li></ul>`]);

  FIXES.push(['best', 'Sheet 5, Best First, Question 2', r`“find the path from A to the goal G”`, r`The yellow start circle in the drawing is S, so the path is found from S to G. From A it is only A → G.`]);
  FIXES.push(['puzzle', 'Lecture 5 & 6, slide 68', r`The board 8_3/214/765 has one new child`, r`It has two. The child 813/2_4/765 is not drawn. It also has h = 3. The path to the goal does not use it.`]);
  FIXES.push(['puzzle', 'Lecture 5 & 6, slide 72', r`The last board (X in the corner and centre, O on the side) has the value 3`, r`Counting the lines that have an X and no O gives 4. The best board, with 5, is the same.`]);
  FIXES.push(['hill', 'Sheet 5, Hill Climbing, Question 1', r`The title says “Simple Hill Climbing”, but the Objective explains steepest-ascent`, r`Simple takes the first better child: A → C → G → H → K. Steepest-ascent takes the best child: A → D → K. Ask the doctor which one is wanted.`]);
}
