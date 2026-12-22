/* Lecture 8: minimax and alpha-beta. The rows of the live game trees are made by play(), the Nim boxes by nim(). */
{
const PAD = '\u200b'.repeat(4); // an invisible label: it only makes the tree wider, so the node names have room
const MM = ['MAX', 'MIN', 'MAX', 'MIN', 'MAX'];
tree('g5', 'R(A(A1:8,A2:2),B(B1:5,B2:6))', { levels: MM });
tree('g6', 'R(A(A1(A11(x1:10,x2:+∞),A12(x3:5)),A2(A21(x4:-10))),B(B1(B11(x5:7,x6:5),B12(x7:-∞)),B2(B21(x8:-7,x9:-5))))', { levels: MM });
tree('g8', 'nr(na(na1(na11(x1:5,x2: ),na12(x3: ,x4: ,x5: )),na2(na21(x6: ))),nb(nb1(nb11(x7: ),nb12(x8: ,x9: )),nb2(nb21(x10: ))),nc(nc1(nc11(x11: )),nc2(nc21(x12: ,x13: ),nc22(x14: ))))', { levels: MM });
tree('g9', 'R(A(A1(x1:2,x2:3),A2(x3:5,x4:9)),B(B1(x5:0),B2(x6:7,x7:4)),C(C1(x8:2,x9:1),C2(x10:5,x11:6)))', { levels: MM });
tree('g12', 'R:' + PAD + '(A(A1(D1(x1:5,x2:6),D2(x3:7,x4:4,x5:5)),A2(D3(x6:3))),B(B1(D4(x7:6),D5(x8:6,x9:9)),B2(D6(x10:7))),C(C1(D7(x11:5)),C2(D8(x12:9,x13:8),D9(x14:6))))', { levels: MM });
tree('g13', 'R(A(A1(x1:4,x2:3),A2(x3:6,x4:2)),B(B1(x5:2,x6:1),B2(x7:9,x8:5),B3(x9:3,x10:1)),C(C1(x11:5,x12:4),C2(x13:7,x14:5)))', { levels: MM });

/* rows: [cells, values 'A:4,B:5', nodes in focus, cut lines, why]. Values and cuts stay on the drawing in the next rows. */
const tie = s => s.replace(/ ([=≥≤]) /g, '\u00a0$1\u00a0');   // keep "A = 4" on one line
const play = (name, head, rows, path) => {
  const v = {}, cut = [], st = cur => [Object.keys(v).length && 'val=' + Object.entries(v).map(e => e.join(':')).join(','), cut.length && 'cut=' + cut.join(','), cur].filter(Boolean).join(' ');
  return [`@@ ${name}`, '|| ' + head, ...rows.flatMap(([cells, val, cur, c, why]) => {
    if (val) val.split(',').forEach(x => { const [a, b] = x.split(':'); v[a] = b; }); if (c) cut.push(...c.split(','));
    return [`| ${tie(cells)} ~ ${st(cur && 'cur=' + cur)}`, ...(why ? ['? ' + tie(why)] : [])];
  }), `@ ${name} ${st('path=' + path)}`].join('\n');
};
const UP = 'Level:2 | Rule:3 | Values, left to right:4', AB = 'Look at:2 | Write next to the node:4 | Cut:2';

/* Nim 7 like the slide: name in the box, value at its right, solid lines between the 1 boxes */
const NIM = { '7': [195, 0], '6-1': [105, 1], '5-2': [205, 1], '4-3': [305, 1], '5-1-1': [82, 2], '4-2-1': [168, 2], '3-2-2': [254, 2], '3-3-1': [340, 2], '4-1-1-1': [110, 3], '3-2-1-1': [212, 3], '2-2-2-1': [314, 3], '3-1-1-1-1': [130, 4], '2-2-1-1-1': [250, 4], '2-1-1-1-1-1': [190, 5] };
const NE = { '7': ['6-1', '5-2', '4-3'], '6-1': ['5-1-1', '4-2-1'], '5-2': ['4-2-1', '3-2-2'], '4-3': ['4-2-1', '3-3-1'], '5-1-1': ['4-1-1-1', '3-2-1-1'], '4-2-1': ['3-2-1-1'], '3-2-2': ['2-2-2-1'], '3-3-1': ['3-2-1-1'], '4-1-1-1': ['3-1-1-1-1'], '3-2-1-1': ['2-2-1-1-1'], '3-1-1-1-1': ['2-1-1-1-1-1'] };
const NV = { '7': 1, '6-1': 1, '5-2': 1, '4-3': 1, '5-1-1': 0, '4-2-1': 1, '3-2-2': 0, '3-3-1': 1, '4-1-1-1': 0, '3-2-1-1': 1, '2-2-2-1': 0, '3-1-1-1-1': 0, '2-2-1-1-1': 1, '2-1-1-1-1-1': 0 };
const nim = (show, path = []) => {
  const w = s => Math.max(34, s.length * 6.3 + 14), Y = d => d * 58; let h = '';
  for (const a in NE) for (const b of NE[a]) {
    const [x1, d] = NIM[a], [x2] = NIM[b], y1 = Y(d) + 13, y2 = Y(d + 1) - 15, l = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / l, uy = (y2 - y1) / l, k = path.indexOf(a), p = k >= 0 && path[k + 1] === b ? ' path' : '', on = NV[a] && NV[b];
    h += `<path class="ed${p}"${show === 'all' && !on ? ' stroke-dasharray="4 4"' : ''} d="M${x1},${y1}L${(x2 - ux * 4).toFixed(1)},${(y2 - uy * 4).toFixed(1)}"/><path class="hd${p}" d="M${x2},${y2}L${(x2 - ux * 9 - uy * 4.5).toFixed(1)},${(y2 - uy * 9 + ux * 4.5).toFixed(1)}L${(x2 - ux * 9 + uy * 4.5).toFixed(1)},${(y2 - uy * 9 - ux * 4.5).toFixed(1)}Z"/>`;
  }
  for (const s in NIM) {
    const [x, d] = NIM[s], W = w(s), v = show === 'all' || (show === 'leaf' && !NE[s]) ? NV[s] : '';
    h += `<g class="nd${path.includes(s) ? ' path' : ''}"><rect x="${x - W / 2}" y="${Y(d) - 13}" width="${W}" height="26" rx="6"/><text x="${x}" y="${Y(d)}" style="font-size:12px">${s}</text>${v === '' ? '' : `<text x="${x + W / 2 + 8}" y="${Y(d) - 8}" style="font-size:15px;fill:var(--${v ? 'ok' : 'red'});paint-order:stroke;stroke:var(--paper);stroke-width:4px">${v}</text>`}</g>`;
  }
  for (let d = 0; d < 6; d++) h += `<text class="lv" x="0" y="${Y(d)}">${d % 2 ? 'MAX' : 'MIN'}</text>`;
  return `<svg class="dr" viewBox="-4 -22 390 336" style="--w:350px" role="img" aria-label="Nim tree with 7 coins">${h}</svg>`;
};

LESSONS.push({ id: 'minimax', t: 'Minimax', src: 'Lecture 8', body: [
r`<p class="lead">Two players play against each other. <b>MAX</b> wants the biggest value. <b>MIN</b> wants the smallest value. Minimax finds the best move for the player at the root.</p>
<div class="rule"><h3>The rules</h3><table class="tb"><thead><tr><th>Node</th><th>Its value</th></tr></thead><tbody>
<tr><td>Leaf (last row)</td><td>given: the terminal value</td></tr>
<tr><td><b>MAX</b> parent</td><td>the <b>maximum</b> of its children</td></tr>
<tr><td><b>MIN</b> parent</td><td>the <b>minimum</b> of its children</td></tr></tbody></table>
<p>Win or lose game: a leaf is <b>1</b> if MAX wins and <b>0</b> if MIN wins.</p></div>
<div class="how"><h3>How to solve</h3><ol><li>Write MAX or MIN next to each level, in the order of playing.</li><li>Start from the leaves and go <b>up</b>, one level at a time.</li><li>At a MIN level write the smallest child. At a MAX level write the biggest child.</li><li>At the root, choose the child that has the same value as the root.</li><li>Answer: the tree with a value in every node, the value of the root, and the path.</li></ol></div>
<div class="warn"><b>Careful.</b> Read the level name, not the shape. Slide 6 draws MAX as circles and slide 12 draws MAX as squares. In this book MAX is always a square and MIN is always a circle.<br>The small letters next to the nodes (R for the root, A, B1) are only names we add, so we can talk about a node.</div>`,

ex('mm-5', 'The first small tree', 'Lecture 8, slide 5', r`The root is MAX. The leaves are 8, 2, 5, 6. Find the minimax value of the root.`, play('g5', UP, [
  ['MIN | smallest child | 2, 5', 'A:2,B:5', 'A,B', '', r`A has the children 8 and 2. It is MIN's turn there, and MIN picks the smaller one, so A is 2. B has 5 and 6, so B is 5.`],
  ['MAX | biggest child | 5', 'R:5', 'R', '', r`The root is MAX. Its children are now 2 and 5, and MAX picks the bigger one.`],
], 'R,B,B1') + r`
! Root value = 5. MAX plays the right move (B), then MIN plays 5.
? MAX does not go left to reach 8. In A it is MIN's turn, and MIN would play 2.`, ''),

ex('mm-6', 'Minimax tree with 5 levels', 'Lecture 8, slide 6', r`The levels are 0 (max), 1 (min), 2 (max), 3 (min), 4 (max). The leaves are 10, +∞, 5, −10, 7, 5, −∞, −7, −5. Fill the tree and find the move of MAX.`, play('g6', UP, [
  ['3 (min) | smallest child | 10, 5, −10, 5, −∞, −7', 'A11:10,A12:5,A21:-10,B11:5,B12:-inf,B21:-7', 'A11,A12,A21,B11,B12,B21', '', r`We start just above the leaves. The first node has 10 and +∞, and the smaller is 10. The last node has −7 and −5, and −7 is smaller. A node with one child just takes the value of that child.`],
  ['2 (max) | biggest child | 10, −10, 5, −7', 'A1:10,A2:-10,B1:5,B2:-7', 'A1,A2,B1,B2', '', r`A1 has the children 10 and 5, so it is 10. B1 has 5 and −∞, so it is 5.`],
  ['1 (min) | smallest child | −10, −7', 'A:-10,B:-7', 'A,B', '', r`A has 10 and −10, and MIN takes −10. B has 5 and −7, and MIN takes −7.`],
  ['0 (max) | biggest child | −7', 'R:-7', 'R', '', r`−7 is bigger than −10, so the −7 comes from the right side.`],
], 'R,B,B2,B21,x8') + r`
! Root value = −7. MAX moves to the right (B). The path is −7, −7, −7, −7, leaf −7.`, ''),

r`<div class="rule"><h3>Nim (splitting stacks)</h3><ul><li>Start with one stack of 7 coins. Slide 7 lets <b>MIN</b> play first.</li><li>One move: split one stack into two stacks that are <b>not equal</b>.</li><li>A player who cannot move loses.</li></ul><p>These rules are not written in your files. They are read from the drawing on slide 7.</p></div>`,

ex('mm-7', 'Exhaustive minimax for Nim with 7', 'Lecture 8, slide 7', r`Draw the full tree of Nim that starts with 7. MIN plays first. Give each node 0 or 1. Who wins?`, r`
Draw all the moves. Write MIN and MAX in turn, starting with MIN.
? From 7 the unequal splits are 6-1, 5-2 and 4-3. A stack of 2 or 1 cannot be split, because 2 gives only the equal split 1-1.
${nim('')}
Give the leaves their value: 1 if MAX wins, 0 if MIN wins.
${nim('leaf')}
? Look at whose turn it is at the leaf. In 2-2-1-1-1 it is MIN's turn and MIN cannot move, so MAX wins: 1. In 2-2-2-1 and 2-1-1-1-1-1 it is MAX's turn and MAX cannot move, so MIN wins: 0.
Now go up. MAX takes the maximum, MIN takes the minimum.
|| Level:2 | Node:3 | Children:3 | Value:2
| MIN | 3-1-1-1-1 | 0 | 0
| MAX | 4-1-1-1 | 0 | 0
| MAX | 3-2-1-1 | 1 | 1
| MIN | 5-1-1 | 0, 1 | 0
? 5-1-1 can become 4-1-1-1 (value 0) or 3-2-1-1 (value 1). It is MIN's turn, so it takes 0.
| MIN | 4-2-1 | 1 | 1
| MIN | 3-2-2 | 0 | 0
| MIN | 3-3-1 | 1 | 1
| MAX | 6-1 | 0, 1 | 1
? 6-1 can become 5-1-1 (value 0) or 4-2-1 (value 1). It is MAX's turn, so it takes 1.
| MAX | 5-2 | 1, 0 | 1
| MAX | 4-3 | 1, 1 | 1
| MIN | 7 | 1, 1, 1 | 1
? The root is MIN and wants 0, but all three children are 1.
${nim('all', ['7', '6-1', '4-2-1', '3-2-1-1', '2-2-1-1-1'])}
? Dashed lines touch a node with value 0. MAX always moves along a solid line. The thick path is one example game.
! The root is 1, so MAX wins, for every first move of MIN.`, ''),

r`<div class="rule"><h3>Fixed ply depth</h3><ul><li>One <b>ply</b> is one move of one player, so one level down in the tree.</li><li><b>Exhaustive</b> minimax goes down to the end of the game, like Nim 7.</li><li>Minimax to a <b>fixed ply depth</b> stops after a fixed number of plies.</li><li>The last states get a number from an <b>evaluation function</b>: how good this state is for the player.</li><li>Then the values go up with the same MAX and MIN rules.</li></ul></div>
<figure data-draw="g8 path=nr,na,na1,na11,x1"></figure>
<p>Slide 8: a game tree of 4 plies. Player, opponent, player, opponent. The evaluation function gives 5 to the first leaf. The other values are not written on the slide.</p>`,

ex('mm-9', 'Minimax to a fixed ply depth', 'Lecture 8, slide 9', r`The levels are MAX, MIN, MAX, MIN. The values of the last level are 2, 3, 5, 9, 0, 7, 4, 2, 1, 5, 6. Fill the tree and show the path.`, play('g9', UP, [
  ['MAX | biggest child | 3, 9, 0, 7, 2, 6', 'A1:3,A2:9,B1:0,B2:7,C1:2,C2:6', 'A1,A2,B1,B2,C1,C2', '', r`The numbers under the last row come from the evaluation function. The level above them is MAX, so 2 and 3 give 3, and 5 and 9 give 9. The 0 is alone, so its parent is 0.`],
  ['MIN | smallest child | 3, 0, 2', 'A:3,B:0,C:2', 'A,B,C', '', r`A has 3 and 9, B has 0 and 7, C has 2 and 6. MIN takes the smaller one each time.`],
  ['MAX | biggest child | 3', 'R:3', 'R', '', r`3 is the biggest of 3, 0 and 2, so MAX moves to the left (A).`],
], 'R,A,A1,x2') + r`
! Root value = 3. Path: root 3, MIN 3, MAX 3, leaf 3.`, ''),

pr('mm-13', 'Minimax on the big tree', 'Lecture 8, tree of slide 13 (this question is not in your files)', r`Fill this tree with minimax only, with no pruning. The leaves are 4, 3, 6, 2, 2, 1, 9, 5, 3, 1, 5, 4, 7, 5. You solve the same tree again in <a href="#alphabeta">Alpha-beta</a>.`, play('g13', UP, [
  ['MAX | biggest child | 4, 6, 2, 9, 3, 5, 7', 'A1:4,A2:6,B1:2,B2:9,B3:3,C1:5,C2:7', 'A1,A2,B1,B2,B3,C1,C2', '', r`Take the leaves two by two: 4 and 3 give 4, 6 and 2 give 6, and so on.`],
  ['MIN | smallest child | 4, 2, 5', 'A:4,B:2,C:5', 'A,B,C', '', r`B has three children: 2, 9 and 3. The smallest is 2.`],
  ['MAX | biggest child | 5', 'R:5', 'R', '', r`5 is the biggest of 4, 2 and 5.`],
], 'R,C,C1,x11') + r`
! Root value = 5. Path: root, C, C1, leaf 5.`, 'g13'),

pr('mm-n', 'Nim: a good and a bad move', 'Lecture 8, tree of slide 7 (this question is not in your files)', r`MIN plays 7 to 5-2. Now it is MAX's turn. Which move wins for MAX? What happens after the other move?`, r`
MAX can move to 4-2-1 (value 1) or to 3-2-2 (value 0).
MAX must choose 4-2-1.
? MAX takes the maximum, and 1 means MAX wins.
Then: 4-2-1, MIN plays 3-2-1-1, MAX plays 2-2-1-1-1. MIN cannot move, so MAX wins.
${nim('all', ['7', '5-2', '4-2-1', '3-2-1-1', '2-2-1-1-1'])}
After the bad move: 3-2-2, MIN plays 2-2-2-1. MAX cannot move, so MIN wins.
! The right move is 4-2-1. The move 3-2-2 loses.`, ''),

{ qz: 'tf', id: 'mm-tf', t: 'True or false', src: 'Lecture 8, made from slides 4 to 9', list: [
  [r`A MAX parent node takes the maximum of its children.`, 1],
  [r`MIN tries to make the value as big as possible.`, 0, r`MIN tries to minimize the chance of MAX to win, so it takes the smallest value.`],
  [r`A leaf value of 0 means a win for MIN.`, 1],
  [r`The values go from the root down to the leaves.`, 0, r`They go from the leaves up to the root.`],
  [r`In Nim with 7, when MIN plays first, MAX can always win.`, 1],
  [r`In a fixed ply depth, the last states get a value from an evaluation function.`, 1] ] },
{ qz: 'mc', id: 'mm-mc', t: 'Choose', src: 'Lecture 8, made from slides 4 to 9', list: [
  [r`A MIN node has the children 9, 0 and 7. Its value is`, ['9', '0', '7'], 1, r`MIN takes the smallest child.`],
  [r`The main difficulty in a two-person game is`, ['drawing the tree', 'the actions of the opponent', 'the size of the goal'], 1, r`Slide 4: you must account for the actions of the opponent.`],
  [r`A leaf of a win or lose game has the value 1. This means`, ['MIN wins', 'nobody wins', 'MAX wins'], 2, r`0 is a win for MIN and 1 is a win for MAX.`] ] },
{ qz: 'fill', id: 'd-mm', def: 1, t: 'Definitions', src: 'Lecture 8, slides 4 to 9', list: [
  [r`What is adversarial search?`, r`Search in two-person games. Both players use the same knowledge of the state space and both try to win.`],
  [r`What is the primary difficulty in two-person games?`, r`Accounting for the actions of the opponent.`],
  [r`Name the two heuristic pruning procedures for two-person games.`, r`Minimax procedure and alpha-beta procedure.`],
  [r`Who are MAX and MIN?`, r`The two opponents. MAX tries to maximize his chance to win. MIN tries to minimize the chance of MAX to win.`],
  [r`Write the steps of the minimax procedure.`, r`1. Label each level MIN or MAX in the order of playing.<br>2. Give each leaf 0 (win for MIN) or 1 (win for MAX).<br>3. A MAX parent takes the maximum of its children.<br>4. A MIN parent takes the minimum of its children.<br>5. Use these values to choose a move.`],
  [r`What are terminal values and minimax values?`, r`Terminal values are the values of the leaves. They are part of the game. Minimax values are the values of the other nodes. They are computed from the children, going up.`],
  [r`What is minimax to a fixed ply depth?`, r`Minimax that stops after a fixed number of moves (plies). An evaluation function gives the last states their values.`] ] },
{ gen: 'minimax', t: 'Minimax, new numbers' },
] });

LESSONS.push({ id: 'alphabeta', t: 'Alpha-beta pruning', src: 'Lecture 8', body: [
r`<p class="lead">Alpha-beta gives the <b>same move</b> as <a href="#minimax">minimax</a>, but it looks at fewer nodes. It cuts (prunes) the branches that cannot change the final answer.</p>
<div class="rule"><h3>α and β</h3><table class="tb"><thead><tr><th>Name</th><th>Belongs to</th><th>Changes</th></tr></thead><tbody>
<tr><td><b>α</b>: MAX's best option on the path to the root</td><td>MAX nodes. Write <b>≥</b></td><td>can never <b>decrease</b></td></tr>
<tr><td><b>β</b>: MIN's best option on the path to the root</td><td>MIN nodes. Write <b>≤</b></td><td>can never <b>increase</b></td></tr></tbody></table>
<ul><li><b>≥ 4</b> at a MAX node: it has 4 already, so α = 4. It ends with 4 or more.</li><li><b>≤ 4</b> at a MIN node: it has 4 already, so β = 4. It ends with 4 or less.</li><li><b>= 4</b>: its value is final.</li><li>A node that is stopped early by a cut keeps its ≥ or ≤.</li></ul></div>
<div class="rule"><h3>When to cut</h3><p>Compare a node with the nodes of the other player <b>above</b> it, up to the root.</p><ul><li><b>At a MAX node:</b> stop if its ≥ number is bigger than or equal to the ≤ number of a MIN node above.</li><li><b>At a MIN node:</b> stop if its ≤ number is smaller than or equal to the ≥ number of a MAX node above.</li></ul><p>In short: cut when $\alpha\ge\beta$. Then the rest of the children of this node are pruned.</p></div>
<div class="how"><h3>How to solve</h3><ol><li>Write MAX and MIN next to the levels.</li><li>Go depth-first, from left to right, down to the first leaf.</li><li>After each leaf, write ≥ at the MAX parent or ≤ at the MIN parent.</li><li>Before the next child, compare with the nodes above. If the cut rule is true, cross the lines of the other children.</li><li>When no child of a node is left to look at, write = and give its value to its parent. A node that was cut keeps ≥ or ≤.</li><li>Answer: the tree with the values, the path chosen, and the list of pruned nodes.</li></ol></div>
<div class="warn"><b>Careful.</b><ul><li>Equal numbers also cut. Slide 12 cuts the 9 with 6 against 6.</li><li>If you cut a node, everything below it is cut too.</li><li>Slide 11 says "for MIN nodes, the maximum is backed up to their parent". It means: from a group of MIN nodes, their MAX parent takes the maximum. It is the same rule as in minimax.</li></ul></div>`,

ex('ab-13', 'Alpha-beta example, step by step', 'Lecture 8, slides 13 to 25', r`The levels are MAX, MIN, MAX, then the leaves 4, 3, 6, 2, 2, 1, 9, 5, 3, 1, 5, 4, 7, 5. Use alpha-beta from left to right. Which nodes are never explored?`, play('g13', AB, [
  ['leaf 4 | A1 ≥ 4 | ', 'A1:≥4', 'A1,x1', '', r`Go down on the left to the first leaf. A1 is MAX and it has 4 now. Another child can only make it bigger, so we write ≥ 4.`],
  ['leaf 3 | A1 = 4, A ≤ 4 | ', 'A1:4,A:≤4', 'A,x2', '', r`A1 has no more children, so it is exactly 4. Its parent A is MIN. A has 4 now and can only go down, so we write ≤ 4.`],
  ['leaf 6 | A2 ≥ 6 | ', 'A2:≥6', 'A2,x3', ''],
  ['cut | A = 4, root ≥ 4 | leaf 2', 'A:4,R:≥4', 'A2', 'A2-x4', r`Compare A2 ≥ 6 with A ≤ 4 above it. 6 is bigger than 4. A2 gives 6 or more, and MIN at A already has 4, so MIN never chooses A2. The leaf 2 is not needed.`],
  ['leaf 2 | B1 ≥ 2 | ', 'B1:≥2', 'B1,x5', ''],
  ['leaf 1 | B1 = 2, B ≤ 2 | ', 'B1:2,B:≤2', 'B,x6', ''],
  ['cut | root stays ≥ 4 | B2 (9, 5) and B3 (3, 1)', '', 'B', 'B-B2,B-B3', r`Compare B ≤ 2 with the root ≥ 4. 2 is smaller than 4. B gives 2 or less, and MAX at the root already has 4, so MAX never chooses B. All the other children of B are cut.`],
  ['leaf 5 | C1 ≥ 5 | ', 'C1:≥5', 'C1,x11', ''],
  ['leaf 4 | C1 = 5, C ≤ 5 | ', 'C1:5,C:≤5', 'C,x12', '', r`No cut here. Compare C ≤ 5 with the root ≥ 4. 5 is bigger than 4, so C can still be better for MAX.`],
  ['leaf 7 | C2 ≥ 7 | ', 'C2:≥7', 'C2,x13', ''],
  ['cut | C = 5, root = 5 | leaf 5 (the last)', 'C:5,R:5', 'C2', 'C2-x14', r`Compare C2 ≥ 7 with C ≤ 5 above it. 7 is bigger than 5, so MIN at C keeps 5 and never chooses C2. The root had 4 and now gets 5. α went up from 4 to 5.`],
], 'R,C,C1,x11') + r`
? This is the final figure of slide 25. The slide marks the pruned nodes with big circles and says "nodes that were never explored".
Pruned: leaf 2 under A2, node B2 with 9 and 5, node B3 with 3 and 1, the last leaf 5 under C2.
! Root value = 5. Path: root, C, C1, leaf 5. Never explored: 8 nodes (6 leaves and 2 MAX nodes).
? Minimax with no pruning also gives 5, so the cuts did not change the answer.`, ''),

ex('ab-12', 'Alpha-beta illustration', 'Lecture 8, slide 12', r`The levels are MAX, MIN, MAX, MIN, then the leaves 5, 6, 7, 4, 5, 3, 6, 6, 9, 7, 5, 9, 8, 6. Which subtrees do not need to be explored?`, play('g12', AB, [
  ['leaf 5 | D1 ≤ 5 | ', 'D1:≤5', 'D1,x1', '', r`Here the level above the leaves is MIN. D1 has 5 now and can only go down, so we write ≤ 5.`],
  ['leaf 6 | D1 = 5, A1 ≥ 5 | ', 'D1:5,A1:≥5', 'A1,x2', ''],
  ['leaf 7 | D2 ≤ 7 | ', 'D2:≤7', 'D2,x3', '', r`No cut here. Compare D2 ≤ 7 with A1 ≥ 5. 7 is bigger than 5, so D2 can still help A1.`],
  ['leaf 4 | D2 ≤ 4 | ', 'D2:≤4', 'D2,x4', ''],
  ['cut | A1 = 5, A ≤ 5 | leaf 5 under D2', 'A1:5,A:≤5', 'D2', 'D2-x5', r`Compare D2 ≤ 4 with A1 ≥ 5 above it. 4 is smaller than 5, so MAX at A1 keeps 5 and never chooses D2.`],
  ['leaf 3 | D3 = 3, A2 = 3, A = 3, root ≥ 3 | ', 'D3:3,A2:3,A:3,R:≥3', 'R,x6', '', r`D3 and A2 have only one child, so 3 goes up. A is MIN and takes the smaller of 5 and 3. The root is MAX and now has 3.`],
  ['leaf 6 | D4 = 6, B1 ≥ 6 | ', 'D4:6,B1:≥6', 'B1,x7', ''],
  ['leaf 6 | D5 ≤ 6 | ', 'D5:≤6', 'D5,x8', ''],
  ['cut | B1 = 6, B ≤ 6 | leaf 9', 'B1:6,B:≤6', 'D5', 'D5-x9', r`Compare D5 ≤ 6 with B1 ≥ 6 above it. The numbers are equal. D5 can give 6 or less, so it cannot be better than the 6 that B1 already has. Equal also cuts.`],
  ['leaf 7 | D6 = 7, B2 = 7, B = 6, root ≥ 6 | ', 'D6:7,B2:7,B:6,R:≥6', 'R,x10', '', r`B is MIN and takes the smaller of 6 and 7. The root had 3 and now has 6. α went up.`],
  ['leaf 5 | D7 = 5, C1 = 5, C ≤ 5 | ', 'D7:5,C1:5,C:≤5', 'C,x11', ''],
  ['cut | root = 6 | C2 and all below it', 'R:6', 'C', 'C-C2', r`Compare C ≤ 5 with the root ≥ 6. 5 is smaller than 6, so MAX never chooses C. The node C2 (8 on the slide), its children 8 and 6, and the leaves 9, 8, 6 are not explored.`],
], 'R,B,B1,D4,x7') + r`
? The slide writes 4, 6 and 5 where we write ≤ 4, ≤ 6 and ≤ 5. These nodes were stopped early, so ≤ shows that they were not finished.
Pruned: leaf 5 under D2, leaf 9 under D5, node C2 with all its subtree.
! Root value = 6. Path: root, B, B1, D4, leaf 6.`, ''),

pr('ab-9', 'Alpha-beta on the slide 9 tree', 'Lecture 8, tree of slide 9 (this question is not in your files)', r`Use alpha-beta from left to right. The leaves are 2, 3, 5, 9, 0, 7, 4, 2, 1, 5, 6. Write the pruned nodes.`, play('g9', AB, [
  ['leaf 2 | A1 ≥ 2 | ', 'A1:≥2', 'A1,x1', ''],
  ['leaf 3 | A1 = 3, A ≤ 3 | ', 'A1:3,A:≤3', 'A,x2', '', r`MAX takes the bigger of 2 and 3. α of A1 went up from 2 to 3.`],
  ['leaf 5 | A2 ≥ 5 | ', 'A2:≥5', 'A2,x3', ''],
  ['cut | A = 3, root ≥ 3 | leaf 9', 'A:3,R:≥3', 'A2', 'A2-x4', r`Compare A2 ≥ 5 with A ≤ 3 above it. 5 is bigger than 3, so MIN at A never chooses A2.`],
  ['leaf 0 | B1 = 0, B ≤ 0 | ', 'B1:0,B:≤0', 'B,x5', '', r`B1 has only one child, so it is finished.`],
  ['cut | root stays ≥ 3 | B2 (7, 4)', '', 'B', 'B-B2', r`Compare B ≤ 0 with the root ≥ 3. 0 is smaller than 3, so MAX never chooses B.`],
  ['leaf 2 | C1 ≥ 2 | ', 'C1:≥2', 'C1,x8', ''],
  ['leaf 1 | C1 = 2, C ≤ 2 | ', 'C1:2,C:≤2', 'C,x9', ''],
  ['cut | root = 3 | C2 (5, 6)', 'R:3', 'C', 'C-C2', r`Compare C ≤ 2 with the root ≥ 3. 2 is smaller than 3, so MAX never chooses C.`],
], 'R,A,A1,x2') + r`
Pruned: leaf 9, node B2 with 7 and 4, node C2 with 5 and 6.
! Root value = 3. Path: root, A, A1, leaf 3. It is the same answer as minimax.`, 'g9'),

pr('ab-5', 'A tree with no cut', 'Lecture 8, tree of slide 5 (this question is not in your files)', r`Use alpha-beta from left to right on the leaves 8, 2, 5, 6. Is any node pruned?`, play('g5', AB, [
  ['leaf 8 | A ≤ 8 | ', 'A:≤8', 'A,A1', ''],
  ['leaf 2 | A = 2, root ≥ 2 | ', 'A:2,R:≥2', 'R,A2', ''],
  ['leaf 5 | B ≤ 5 | no cut', 'B:≤5', 'B,B1', '', r`Compare B ≤ 5 with the root ≥ 2. 5 is bigger than 2, so B can still be better for MAX. We must look at the next leaf.`],
  ['leaf 6 | B = 5, root = 5 | ', 'B:5,R:5', 'R,B2', ''],
], 'R,B,B1') + r`
! Root value = 5. Path: root, B, leaf 5. No node is pruned.`, 'g5'),

r`<div class="rule"><h3>Search: what is the issue?</h3><ul><li>Search is an iterative <b>local</b> procedure: it sees only the next states.</li><li>Good heuristics should give some <b>global look-ahead</b>, at a low computational cost.</li></ul></div>
<div class="rule"><h3>Other search techniques</h3><ul><li><b>Steepest descent</b>: like greedy best-first with no search. Always go down. It may get stuck in a <b>local minimum</b>.</li><li><b>Simulated annealing</b></li><li><b>Genetic algorithms</b></li></ul>
<figure><svg class="dr" viewBox="0 0 330 178" style="--w:330px" role="img" aria-label="A curve with a local minimum and a lower global minimum"><path class="ed" d="M12,22C40,22 58,112 96,112S140,58 168,58S214,146 246,146S290,60 316,30"/><circle cx="40" cy="47" r="7" style="fill:var(--red)"/><path class="ed" d="M54,52L74,88" style="stroke:var(--red)"/><path class="hd" d="M76,92L67.500,86.500L75.500,82Z" style="fill:var(--red)"/><circle cx="96" cy="104" r="7" style="fill:var(--red)"/><text x="96" y="130" style="font-size:13px">local minimum</text><text x="96" y="146" style="font-size:12px;font-weight:500">stuck here</text><text x="246" y="164" style="font-size:13px">global minimum</text></svg></figure>
<p>Slide 27 shows this idea on a surface. The ball goes down to the nearest low point and stops, but a lower point exists.</p>
<p>Your files give only the names of the last two. Short meaning, <b>not in your files</b>:</p><ul><li>Simulated annealing sometimes accepts a worse step, so it can leave a local minimum. It does this less and less with time.</li><li>Genetic algorithms keep a group of solutions, mix the good ones and make small random changes.</li></ul></div>`,

pr('ab-29', 'When to use search techniques', 'Lecture 8, slide 29', r`When should we use search techniques? Give the two cases.`, r`
<b>Case 1: the search space is small</b>, and
there is no other available technique, <b>or</b> it is not worth the effort to develop a more efficient technique.
<b>Case 2: the search space is large</b>, and
there is no other available technique, <b>and</b> there exist good heuristics.
? A large space cannot be searched blindly, so good heuristics are needed there.
! Small space: "or". Large space: "and" with good heuristics.`, ''),

{ qz: 'tf', id: 'ab-tf', t: 'True or false', src: 'Lecture 8, made from slides 10 to 29', list: [
  [r`Alpha-beta returns the same move as minimax.`, 1],
  [r`Alpha can decrease during the search.`, 0, r`Alpha belongs to MAX nodes and can never decrease.`],
  [r`Beta belongs to MIN nodes and can never increase.`, 1],
  [r`Alpha-beta explores the tree breadth-first.`, 0, r`It explores depth-first, down to the full ply depth.`],
  [r`Alpha-beta evaluates more nodes than minimax.`, 0, r`It decreases the number of nodes that are evaluated.`],
  [r`Steepest descent may get stuck in a local minimum.`, 1],
  [r`If the search space is large, search is a good choice even with no good heuristics.`, 0, r`For a large space, good heuristics must exist.`] ] },
{ qz: 'mc', id: 'ab-mc', t: 'Choose', src: 'Lecture 8, made from slides 10 to 29', list: [
  [r`A MIN node has ≤ 2 and the root (MAX) has ≥ 4. What do you do?`, ['look at the next child of the MIN node', 'cut the other children of the MIN node', 'cut the root'], 1, r`2 is smaller than 4, so MAX never chooses this MIN node.`],
  [r`A MAX node has ≥ 6 and its MIN parent has ≤ 9. What do you do?`, ['cut the other children', 'look at the next child', 'write = 9'], 1, r`6 is smaller than 9, so the MAX node can still be the smallest for MIN. No cut.`],
  [r`α is`, ["MIN's best option on the path to the root", 'the value of the last leaf', "MAX's best option on the path to the root"], 2, r`β is the one for MIN.`] ] },
{ qz: 'fill', id: 'd-ab', def: 1, t: 'Definitions', src: 'Lecture 8, slides 10 to 29', list: [
  [r`What is alpha-beta pruning?`, r`A search algorithm that decreases the number of nodes that minimax evaluates in its search tree.`],
  [r`Where is it used?`, r`In machine playing of two-player games, such as Tic-tac-toe, Chess and Go.`],
  [r`When does it stop evaluating a move?`, r`When at least one possibility proves that the move is worse than a move examined before.`],
  [r`Does pruning change the answer of minimax?`, r`No. It returns the same move. It only cuts branches that cannot influence the final decision.`],
  [r`What is α?`, r`MAX's best option on the path to the root. It belongs to MAX nodes and can never decrease.`],
  [r`What is β?`, r`MIN's best option on the path to the root. It belongs to MIN nodes and can never increase.`],
  [r`How do values go up in alpha-beta?`, r`The value goes to the parent. Then it is offered to the grandparent, as β if it is a MIN node or as α if it is a MAX node.`],
  [r`What is steepest descent, and what is its problem?`, r`It is like greedy best-first with no search. It may get stuck in a local minimum.`],
  [r`Name two other search techniques.`, r`Simulated annealing and genetic algorithms.`],
  [r`What should good heuristics provide?`, r`Some global look-ahead, at a low computational cost.`] ] },
{ gen: 'alphabeta', t: 'Alpha-beta, new numbers' },
] });

FORMULAS.push(['minimax', 'Minimax', r`<ul><li>MAX node = <b>maximum</b> of its children. MIN node = <b>minimum</b> of its children.</li><li>Work from the leaves up to the root.</li><li>Win or lose game: 1 = MAX wins, 0 = MIN wins.</li><li>Fixed ply depth: stop after a fixed number of moves. The evaluation function gives the last values.</li><li>Answer: values in all nodes, root value, path.</li></ul>`]);
FORMULAS.push(['alphabeta', 'Alpha-beta', r`<ul><li>Go depth-first, left to right.</li><li>MAX node: α, write ≥, never decreases. MIN node: β, write ≤, never increases.</li><li>Cut when $\alpha\ge\beta$. Compare with the nodes of the other player above. Equal also cuts.</li><li>MAX node ≥ 6 under MIN ≤ 4: cut. MIN node ≤ 2 under MAX ≥ 4: cut.</li><li>Same move as minimax, fewer nodes.</li><li>Answer: tree with values, path, list of pruned nodes.</li></ul>`]);
}
