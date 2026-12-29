/* Blind search: lessons blind (DFS and BFS), limits (depth limits, comparison, repeated states), ucs (uniform cost). */
{
graph('l3s3', { n: { A: [3.4, 0], B: [1.9, 1.3], C: [3.4, 1.3], D: [5, 1.3], E: [0.95, 2.5], F: [2.7, 2.5], G: [4.3, 2.5], H: [0, 3.7], I: [1.8, 3.7], J: [3.4, 3.7] },
  e: ['A>B', 'A>C', 'A>D', 'B>E', 'B>F', 'C>F', 'C>G', 'E>H', 'E>I', 'F>J'], goal: 'G' });
graph('l3dir', { n: { A: [0, 1.1], B: [1.05, 0.1], C: [1.05, 2.1], D: [2.6, 0], E: [2.6, 2], F: [4.1, 0], G: [4.1, 2], H: [5.05, 0.9] },
  e: ['A>B', 'A>C', 'C>B', 'C>E', 'C>F', 'D>B', 'D>E', 'D>G', 'E>G', 'F>D', 'F>H', 'G>H'] });
graph('l3q1', { n: { S: [0, 1.3], A: [1.4, 0], B: [1.2, 2.6], C: [2.9, 1.4], D: [3, 3.1], G: [4.6, 1.6] },
  e: ['S-A 5', 'S-B 2', 'A-G 5', 'B-C 2', 'B-D 1', 'C-G 2', 'D-G 5'], goal: 'G' });
tree('l3t15', '1(2(4(8,9),5(10,11)),3(6(12,13),7(14,15)))', { goal: '13', dir: 1 });
tree('l3t7', '0(1(3,4),2(5,6))');
tree('l3q2', 'A(B(E(K(S),L(T)),F(M)),C(G(N),H(O,P(U))),D(I(Q),J(R)))', { goal: 'J' });
tree('l52', 'A(B(E(I),F(J,K(O,P))),C(G(L(R))),D(H(M,N(S))))', { goal: 'R', dir: 1 });
graph('l3wb', { n: { S: [3.3, 0], A: [2.2, 0.9], B2: [3.3, 1.1, 'B'], D: [4.5, 1.1], B: [1.2, 1.8], G1: [2.4, 2], A2: [0.4, 2.8, 'A'], C: [1.4, 2.8], F: [0.8, 3.8], G2: [1.7, 3.9], S2: [2.6, 3.7, 'S'],
  D2: [0.4, 4.8, 'D'], G3: [1.5, 4.9], C2: [0, 5.9, 'C'], E: [0.9, 5.9], S3: [1.8, 5.9, 'S'], G4: [2.6, 6.8, 'G3'] },
  e: ['S-A', 'S-B2', 'S-D', 'A-B', 'A-G1', 'B-A2', 'B-C', 'C-F', 'C-G2', 'C-S2', 'F-D2', 'F-G3', 'D2-C2', 'D2-E', 'D2-S3', 'E-G4'], goal: 'G4' });
graph('l3bi', { n: { s: [0, 1.5, 'S'], a: [0.9, 0.7, ' '], b: [0.9, 2.3, ' '], c: [1.8, 0, ' '], d: [1.8, 1, ' '], e: [1.8, 2, ' '], f: [1.8, 3, ' '],
  j: [3, 0, ' '], k: [3, 1, ' '], l: [3, 2, ' '], m: [3, 3, ' '], h: [3.9, 0.7, ' '], i: [3.9, 2.3, ' '], g: [4.8, 1.5, 'G'] },
  e: ['s>a', 's>b', 'a>c', 'a>d', 'b>e', 'b>f', 'j>h', 'k>h', 'l>i', 'm>i', 'h>g', 'i>g'] });
graph('l3u60', { n: { S: [0, 1.3], A: [2, 0], B: [2, 1.3], C: [2, 2.6], G: [4, 1.3] }, e: ['S-A 1', 'S-B 5', 'S-C 15', 'A-G 10', 'B-G 5', 'C-G 5'], goal: 'G' });
tree('l3u60t', 'S#0(1=A#1(10=G1:G#11),5=B#5(5=G2:G#10),15=C#15)', { goal: 'G1,G2', dir: 1 });
graph('l3u61', { n: { 6: [0, 0.6], 5: [2.8, 0], 3: [2.05, 2.1], 4: [4.6, 1.5], 1: [0.3, 4.2], 2: [2.8, 4.6], z: [4.9, -0.25, ' '] },
  e: ['6-5 9', '6-1 14', '6-3 2', '5-4 6', '3-4 11', '1-3 9', '3-2 10', '1-2 7', '2-4 15'], goal: '5' });
graph('l3q4', { n: { B: [0.2, 0], D: [2.6, 0], F: [4.6, 0], C: [1.5, 1.6], G: [4.2, 2], A: [0, 3.2], E: [2.9, 3.2], y: [-0.15, 1, ' '], z: [4.9, -0.25, ' '] },
  e: ['A-B 4', 'A-C 3', 'A-E 7', 'B-C 6', 'B-D 5', 'C-D 11', 'C-E 8', 'D-F 2', 'D-E 2', 'D-G 10', 'G-F 3', 'E-G 5'], goal: 'F' });

/* ---------- 1. DFS and BFS ---------- */
LESSONS.push({ id: 'blind', t: 'BFS and DFS', src: 'Lecture 5 & 6, Sheets 3 and 4', body: [
r`<p class="lead">Two searches, one table. The only difference is where you put the new children: at the front (DFS) or at the end (BFS).</p>
<div class="rule"><h3>Blind and heuristic</h3><p><b>Blind</b> strategies do not use any of the information in a state. Other names: uninformed, exhaustive, brute-force.</p><p><b>Heuristic</b> strategies use the information in a state to say that one node is “more promising” than another. Other name: informed.</p>
<h3>The blind strategies</h3><table class="tb"><thead><tr><th>Step cost = 1</th><th>Step cost = $c(\text{action})\ge\varepsilon>0$</th></tr></thead><tbody>
<tr><td>Breadth-First (BFS)<br>Bidirectional<br>Depth-First (DFS)<br>Depth-Limited<br>Iterative Deepening</td><td>Uniform-Cost (UCS)</td></tr></tbody></table></div>
<div class="rule"><h3>The words in the table</h3><ul><li><b>X</b> is the node you take now.</li><li><b>open</b> holds the nodes that are waiting. The lecture calls it <b>FRINGE</b> or <b>frontier</b>.</li><li><b>closed</b> holds the nodes that are finished. The newest is written first.</li><li><b>Expand X</b> means: write the children of X in open.</li></ul></div>
<div class="rule"><h3>DFS and BFS side by side</h3><table class="tb"><thead><tr><th></th><th>DFS</th><th>BFS</th></tr></thead><tbody>
<tr><td>New children go</td><td>at the <b>front</b> of open</td><td>at the <b>end</b> of open</td></tr>
<tr><td>open is a</td><td><b>stack</b><br>last in, first out</td><td><b>queue</b><br>first in, first out</td></tr>
<tr><td>It moves</td><td>down one branch first</td><td>level by level</td></tr></tbody></table></div>
<div class="how"><h3>How to solve: DFS</h3><ol><li>Draw the columns <b>Iteration #, X, open, closed</b>.</li><li>Row 0: X is -, open is [start], closed is [ ].</li><li>Take the <b>first</b> node of open. Write it under X.</li><li>Is X the goal? Write “X is the goal” and <b>stop</b>.</li><li>If not, put X at the front of closed.</li><li>Find the children of X from left to right. Leave out a child that is already in open or in closed.</li><li>Put the new children at the <b>front</b> of open. The old nodes stay behind them.</li><li>Do steps 3 to 7 again. If open is empty, there is no solution.</li><li>Path: start at the goal and go back. Ask each time “who put this node in open?”</li></ol></div>
<div class="how"><h3>How to solve: BFS</h3><ol><li>Draw the same columns and the same row 0.</li><li>Take the <b>first</b> node of open. Write it under X.</li><li>Is X the goal? Write “X is the goal” and <b>stop</b>.</li><li>If not, put X at the front of closed.</li><li>Find the children of X. Leave out a child that is already in open or in closed.</li><li>Put the new children at the <b>end</b> of open. The old nodes stay before them.</li><li>Do steps 2 to 6 again. If open is empty, there is no solution.</li><li>Path: go back from the goal, the same as in DFS.</li></ol></div>
<div class="warn"><b>Careful.</b> You stop when the goal is <b>X</b>, not when it first appears in open. In both searches you always take X from the front. Only the place of the new children changes.</div>
<h2>Solved examples</h2>`,
ex('l3-s3dfs', 'Depth first search', 'Sheet 3, page 1, and Lecture 5 & 6, slide 35', r`Apply the depth first search algorithm on the following graph, where the start state is (A) and the desired goal state is (G). Show the successive values of open and closed, and the traversed path.`, r`
@@ l3s3
|| <small>Iteration #</small>:1.45 | X:.5 | open:1.55 | closed:2.15
| 0 | - | [A] | [ ] ~ open=A
| 1 | A | [BCD] | [A] ~ cur=A open=B,C,D
? B, C and D are the children of A. B is first, so B is the next X.
| 2 | B | [EFCD] | [BA] ~ cur=B open=E,F,C,D closed=A
? E and F are the children of B. DFS puts them at the front, before C and D.
| 3 | E | [HIFCD] | [EBA] ~ cur=E open=H,I,F,C,D closed=B,A
| 4 | H | [IFCD] | [HEBA] ~ cur=H open=I,F,C,D closed=E,B,A
? H has no children. The next X is I.
| 5 | I | [FCD] | [IHEBA] ~ cur=I open=F,C,D closed=H,E,B,A
| 6 | F | [JCD] | [FIHEBA] ~ cur=F open=J,C,D closed=I,H,E,B,A
| 7 | J | [CD] | [JFIHEBA] ~ cur=J open=C,D closed=F,I,H,E,B,A
| 8 | C | [GD] | [CJFIHEBA] ~ cur=C open=G,D closed=J,F,I,H,E,B,A
? The children of C are F and G. F is already in closed, so only G enters open.
| 9 | G | G is the goal | ~ cur=G closed=C,J,F,I,H,E,B,A path=A,C,G
! Traversed path: A → C → G
? G is X now, and G is the goal. Stop. D stays in open and is never visited.<br>Go back from the goal: C put G in open, and A put C in open.<br>The path has only the nodes from A to G, not all visited nodes. The doctor writes it backwards: [GCA] is A, C, G.`, 'l3s3'),
ex('l3-s3bfs', 'Breadth first search', 'Sheet 3, page 3', r`Apply the breadth first search algorithm on the following graph, where the start state is (A) and the desired goal state is (G). Show the successive values of open and closed, and the traversed path.`, r`
@@ l3s3
|| <small>Iteration #</small>:1.45 | X:.5 | open:1.55 | closed:2.15
| 0 | - | [A] | [ ] ~ open=A
| 1 | A | [BCD] | [A] ~ cur=A open=B,C,D
| 2 | B | [CDEF] | [BA] ~ cur=B open=C,D,E,F closed=A
? E and F are the children of B. BFS puts them at the end, after C and D.
| 3 | C | [DEFG] | [CBA] ~ cur=C open=D,E,F,G closed=B,A
? The children of C are F and G. F is already in open, so only G is added.
| 4 | D | [EFG] | [DCBA] ~ cur=D open=E,F,G closed=C,B,A
? D has no children.
| 5 | E | [FGHI] | [EDCBA] ~ cur=E open=F,G,H,I closed=D,C,B,A
| 6 | F | [GHIJ] | [FEDCBA] ~ cur=F open=G,H,I,J closed=E,D,C,B,A
| 7 | G | G is the goal | ~ cur=G closed=F,E,D,C,B,A path=A,C,G
! Traversed path: A → C → G
? G is the first node of open, so G is X. It is the goal. Stop.<br>Go back from the goal: C put G in open, and A put C in open.<br>The path has only the nodes from A to G, not all visited nodes. The doctor writes it backwards: [GCA] is A, C, G.`, 'l3s3'),
ex('l3-t15dfs', 'FRINGE steps, depth-first', 'Lecture 5 & 6, slides 23 to 34', r`The start is node 1 and the goal is node 13. New nodes are inserted at the front of the FRINGE. Write the FRINGE at every step.`, r`
@@ l3t15
|| Node taken:1 | FRINGE:3
| - | (1) ~ open=1
| 1 | (2, 3) ~ cur=1 open=2,3
? 2 and 3 are the children of 1.
| 2 | (4, 5, 3) ~ cur=2 open=4,5,3 closed=1
? The children of 2 are 4 and 5. They go at the front, before 3.
| 4 | (8, 9, 5, 3) ~ cur=4 open=8,9,5,3 closed=2,1
| 8 | (9, 5, 3) ~ cur=8 open=9,5,3 closed=4,2,1
? 8 has no children. The next node is 9.
| 9 | (5, 3) ~ cur=9 open=5,3 closed=8,4,2,1
| 5 | (10, 11, 3) ~ cur=5 open=10,11,3 closed=9,8,4,2,1
| 10 | (11, 3) ~ cur=10 open=11,3 closed=5,9,8,4,2,1
| 11 | (3) ~ cur=11 open=3 closed=10,5,9,8,4,2,1
| 3 | (6, 7) ~ cur=3 open=6,7 closed=11,10,5,9,8,4,2,1
? The left side is finished. The search goes to node 3 and its children 6 and 7.
| 6 | (12, 13, 7) ~ cur=6 open=12,13,7 closed=3,11,10,5,9,8,4,2,1
| 12 | (13, 7) ~ cur=12 open=13,7 closed=6,3,11,10,5,9,8,4,2,1
| 13 | 13 is the goal ~ cur=13 closed=12,6,3,11,10,5,9,8,4,2,1 path=1,3,6,13
! Path: 1 → 3 → 6 → 13`, 'l3t15'),
ex('l3-t15bfs', 'FRINGE steps, breadth-first', 'Lecture 5 & 6, slides 37 to 49', r`The same tree. The start is node 1 and the goal is node 13. New nodes are inserted at the end of the FRINGE. Write the FRINGE at every step.`, r`
@@ l3t15
|| Node taken:1 | FRINGE:3
| - | (1) ~ open=1
| 1 | (2, 3) ~ cur=1 open=2,3
| 2 | (3, 4, 5) ~ cur=2 open=3,4,5 closed=1
? The children of 2 are 4 and 5. They go at the end, after 3.
| 3 | (4, 5, 6, 7) ~ cur=3 open=4,5,6,7 closed=2,1
? 3 entered before 4, so it is taken first. A level is finished before the next one.
| 4 | (5, 6, 7, 8, 9) ~ cur=4 open=5,6,7,8,9 closed=3,2,1
| 5 | (6, 7, 8, 9, 10, 11) ~ cur=5 open=6,7,8,9,10,11 closed=4,3,2,1
| 6 | (7, 8, 9, 10, 11, 12, 13) ~ cur=6 open=7,8,9,10,11,12,13 closed=5,4,3,2,1
? 13 is in the FRINGE, but stop only when it is taken.
| 7 | (8, 9, 10, 11, 12, 13, 14, 15) ~ cur=7 open=8,9,10,11,12,13,14,15 closed=6,5,4,3,2,1
| 8 | (9, 10, 11, 12, 13, 14, 15) ~ cur=8 open=9,10,11,12,13,14,15 closed=7,6,5,4,3,2,1
? 8 has no children. The FRINGE only gets shorter from here.
| 9 | (10, 11, 12, 13, 14, 15) ~ cur=9 open=10,11,12,13,14,15 closed=8,7,6,5,4,3,2,1
| 10 | (11, 12, 13, 14, 15) ~ cur=10 open=11,12,13,14,15 closed=9,8,7,6,5,4,3,2,1
| 11 | (12, 13, 14, 15) ~ cur=11 open=12,13,14,15 closed=10,9,8,7,6,5,4,3,2,1
| 12 | (13, 14, 15) ~ cur=12 open=13,14,15 closed=11,10,9,8,7,6,5,4,3,2,1
| 13 | 13 is the goal ~ cur=13 closed=12,11,10,9,8,7,6,5,4,3,2,1 path=1,3,6,13
! Path: 1 → 3 → 6 → 13`, 'l3t15'),
r`<h2>Questions</h2>`,
pr('l3-s50', 'Which data structure?', 'Lecture 5 & 6, slide 50', r`(1) In Depth-First Search, the FRINGE (frontier) is implemented using a … (data-structure)?<br>(2) In Breadth-First Search, the FRINGE (frontier) is implemented using a … (data-structure)?<br>(3) The slide draws arrows on this tree for the two searches. Write the order of the nodes.`, r`
DFS uses a <b>stack</b>.
? The newest nodes are at the front: last in, first out.
BFS uses a <b>queue</b>.
? The oldest nodes are at the front: first in, first out.
BFS order: 0 → 1 → 2 → 3 → 4 → 5 → 6
DFS order: 0 → 1 → 3 → 4 → 2 → 5 → 6
! DFS: stack. BFS: queue.`, 'l3t7'),
pr('l3-dbfs', 'Directed graph, BFS', 'Sheet 3, page 4', r`For this directed graph write the BFS <b>Visiting Order</b> and the <b>Queue</b>. (The sheet does not write a start or a goal. We start at A, because no arrow enters A, and we visit every node.)`, r`
@@ l3dir
|| X:.5 | Queue:1.4 | Visiting Order:2.2
| - | [A] | - ~ open=A
| A | [BC] | A ~ cur=A open=B,C
| B | [C] | A B ~ cur=B open=C closed=A
? B has no arrow going out. Nothing is added.
| C | [EF] | A B C ~ cur=C open=E,F closed=B,A
? C goes to B, E and F. B is already visited, so only E and F are added.
| E | [FG] | A B C E ~ cur=E open=F,G closed=C,B,A
| F | [GDH] | A B C E F ~ cur=F open=G,D,H closed=E,C,B,A
? F goes to D and H. G is already in the queue, so they go after it.
| G | [DH] | A B C E F G ~ cur=G open=D,H closed=F,E,C,B,A
? G goes to H. H is already in the queue, so nothing is added.
| D | [H] | A B C E F G D ~ cur=D open=H closed=G,F,E,C,B,A
| H | [ ] | A B C E F G D H ~ cur=H closed=D,G,F,E,C,B,A
! BFS Visiting Order: A, B, C, E, F, G, D, H
? The queue is empty, so every node is visited.`, 'l3dir'),
pr('l3-ddfs', 'Directed graph, DFS', 'Sheet 3, page 4', r`For the same directed graph write the DFS <b>Visiting Order</b> and the list of waiting nodes at every step. Start at A. (The sheet writes “Queue” for this list too. In DFS new nodes enter at the front.)`, r`
@@ l3dir
|| X:.5 | Queue:1.4 | Visiting Order:2.2
| - | [A] | - ~ open=A
| A | [BC] | A ~ cur=A open=B,C
| B | [C] | A B ~ cur=B open=C closed=A
| C | [EF] | A B C ~ cur=C open=E,F closed=B,A
? C goes to B, E and F. B is already visited, so only E and F enter.
| E | [GF] | A B C E ~ cur=E open=G,F closed=C,B,A
? G is the child of E. It enters at the front, so G comes before F.
| G | [HF] | A B C E G ~ cur=G open=H,F closed=E,C,B,A
| H | [F] | A B C E G H ~ cur=H open=F closed=G,E,C,B,A
? H has no arrow going out. The next node is F, which waited since C.
| F | [D] | A B C E G H F ~ cur=F open=D closed=H,G,E,C,B,A
? F goes to D and H. H is already visited, so only D enters.
| D | [ ] | A B C E G H F D ~ cur=D closed=F,H,G,E,C,B,A
! DFS Visiting Order: A, B, C, E, G, H, F, D
? D goes to B, E and G. All are already visited, so nothing enters and the list is empty.`, 'l3dir'),
pr('l3-s4q1', 'BFS on a graph with costs', 'Sheet 4, Q1', r`BFS. Start: S. Goal: G. Find the path using BFS, in “alphabetical order”.`, r`
@@ l3q1
|| <small>Iteration #</small>:1.45 | X:.5 | open:1.55 | closed:2.15
| 0 | - | [S] | [ ] ~ open=S
| 1 | S | [AB] | [S] ~ cur=S open=A,B
? S is joined to A and B. Alphabetical order puts A before B.
| 2 | A | [BG] | [AS] ~ cur=A open=B,G closed=S
? A is joined to S and G. S is already in closed, so only G is added.
| 3 | B | [GCD] | [BAS] ~ cur=B open=G,C,D closed=A,S
? B is joined to S, C and D. S is in closed. C and D go at the end, after G.
| 4 | G | G is the goal | ~ cur=G closed=B,A,S path=S,A,G
! Path: S → A → G
? G is the first node of open, so G is X. It is the goal. Stop.<br>Go back from the goal: A put G in open, and S put A in open.<br>BFS does not look at the numbers on the lines. It finds the path with the fewest steps, here 2 steps. The cheapest path needs <a href="#ucs">uniform cost</a>.`, 'l3q1'),
pr('l3-s4q2d', 'DFS on a big tree', 'Sheet 4, Q2', r`Start: A. Goal: J. Find the solution path using DFS.`, r`
@@ l3q2
|| <small>Iteration #</small>:1.45 | X:.5 | open:1.2 | closed:2.5
| 0 | - | [A] | [ ] ~ open=A
| 1 | A | [BCD] | [A] ~ cur=A open=B,C,D
| 2 | B | [EFCD] | [BA] ~ cur=B open=E,F,C,D closed=A
? E and F go at the front, before C and D.
| 3 | E | [KLFCD] | [EBA] ~ cur=E open=K,L,F,C,D closed=B,A
| 4 | K | [SLFCD] | [KEBA] ~ cur=K open=S,L,F,C,D closed=E,B,A
? S is the child of K. DFS goes down to the end of the branch first.
| 5 | S | [LFCD] | [SKEBA] ~ cur=S open=L,F,C,D closed=K,E,B,A
| 6 | L | [TFCD] | [LSKEBA] ~ cur=L open=T,F,C,D closed=S,K,E,B,A
| 7 | T | [FCD] | [TLSKEBA] ~ cur=T open=F,C,D closed=L,S,K,E,B,A
| 8 | F | [MCD] | [FTLSKEBA] ~ cur=F open=M,C,D closed=T,L,S,K,E,B,A
| 9 | M | [CD] | [MFTLSKEBA] ~ cur=M open=C,D closed=F,T,L,S,K,E,B,A
? M is the child of F. After M all nodes under B are finished, so C is next.
| 10 | C | [GHD] | [CMFTLSKEBA] ~ cur=C open=G,H,D closed=M,F,T,L,S,K,E,B,A
| 11 | G | [NHD] | [GCMFTLSKEBA] ~ cur=G open=N,H,D closed=C,M,F,T,L,S,K,E,B,A
| 12 | N | [HD] | [NGCMFTLSKEBA] ~ cur=N open=H,D closed=G,C,M,F,T,L,S,K,E,B,A
? N has no children, so go to H, the other child of C.
| 13 | H | [OPD] | [HNGCMFTLSKEBA] ~ cur=H open=O,P,D closed=N,G,C,M,F,T,L,S,K,E,B,A
| 14 | O | [PD] | [OHNGCMFTLSKEBA] ~ cur=O open=P,D closed=H,N,G,C,M,F,T,L,S,K,E,B,A
| 15 | P | [UD] | [POHNGCMFTLSKEBA] ~ cur=P open=U,D closed=O,H,N,G,C,M,F,T,L,S,K,E,B,A
| 16 | U | [D] | [UPOHNGCMFTLSKEBA] ~ cur=U open=D closed=P,O,H,N,G,C,M,F,T,L,S,K,E,B,A
| 17 | D | [IJ] | [DUPOHNGCMFTLSKEBA] ~ cur=D open=I,J closed=U,P,O,H,N,G,C,M,F,T,L,S,K,E,B,A
? All nodes under C are finished. The children of D are I and J.
| 18 | I | [QJ] | [IDUPOHNGCMFTLSKEBA] ~ cur=I open=Q,J closed=D,U,P,O,H,N,G,C,M,F,T,L,S,K,E,B,A
? Q is the child of I. It goes before J, so J must wait.
| 19 | Q | [J] | [QIDUPOHNGCMFTLSKEBA] ~ cur=Q open=J closed=I,D,U,P,O,H,N,G,C,M,F,T,L,S,K,E,B,A
| 20 | J | J is the goal | ~ cur=J closed=Q,I,D,U,P,O,H,N,G,C,M,F,T,L,S,K,E,B,A path=A,D,J
! Solution path: A → D → J
? J is X now, and J is the goal. Stop. R is never made.<br>Go back from the goal: D put J in open, and A put D in open.`, 'l3q2'),
pr('l3-s4q2b', 'BFS on the same tree', 'Sheet 4, Q2', r`Start: A. Goal: J. Find the solution path using BFS.`, r`
@@ l3q2
|| <small>Iteration #</small>:1.45 | X:.5 | open:1.85 | closed:1.85
| 0 | - | [A] | [ ] ~ open=A
| 1 | A | [BCD] | [A] ~ cur=A open=B,C,D
| 2 | B | [CDEF] | [BA] ~ cur=B open=C,D,E,F closed=A
? E and F go at the end, after C and D.
| 3 | C | [DEFGH] | [CBA] ~ cur=C open=D,E,F,G,H closed=B,A
| 4 | D | [EFGHIJ] | [DCBA] ~ cur=D open=E,F,G,H,I,J closed=C,B,A
? J is in open now, but we do not stop. E, F, G, H and I entered before it.
| 5 | E | [FGHIJKL] | [EDCBA] ~ cur=E open=F,G,H,I,J,K,L closed=D,C,B,A
? K and L are the children of E. They go at the end, after J.
| 6 | F | [GHIJKLM] | [FEDCBA] ~ cur=F open=G,H,I,J,K,L,M closed=E,D,C,B,A
| 7 | G | [HIJKLMN] | [GFEDCBA] ~ cur=G open=H,I,J,K,L,M,N closed=F,E,D,C,B,A
| 8 | H | [IJKLMNOP] | [HGFEDCBA] ~ cur=H open=I,J,K,L,M,N,O,P closed=G,F,E,D,C,B,A
| 9 | I | [JKLMNOPQ] | [IHGFEDCBA] ~ cur=I open=J,K,L,M,N,O,P,Q closed=H,G,F,E,D,C,B,A
| 10 | J | J is the goal | ~ cur=J closed=I,H,G,F,E,D,C,B,A path=A,D,J
! Solution path: A → D → J
? J is the first node of open, so J is X. It is the goal. Stop.<br>Go back from the goal: D put J in open, and A put D in open.<br>The path is the same as in DFS. BFS needs 10 iterations here and DFS needs 20.`, 'l3q2'),
r`<h2>Quick questions</h2>`,
{ qz: 'tf', id: 'l3-tf1', t: 'True or false', src: 'Lecture 5 & 6', list: [
  [r`Blind strategies use the information contained in a state.`, 0, 'Blind strategies do not use any of it. Heuristic strategies do.'],
  [r`Brute-force search is another name for blind search.`, 1],
  [r`In DFS new nodes are inserted at the end of the FRINGE.`, 0, 'In DFS they are inserted at the front.'],
  [r`BFS uses a queue.`, 1],
  [r`We stop when the goal is taken from the FRINGE.`, 1],
  [r`Uniform-Cost Search is an informed strategy.`, 0, 'It is in the list of blind strategies.'] ] },
{ qz: 'mc', id: 'l3-mc1', t: 'Choose', src: 'Lecture 5 & 6', list: [
  [r`open = [BCD]. B has the children E and F. After B is expanded in DFS, open is`, ['[CDEF]', '[EFCD]', '[CEFD]'], 1, 'DFS puts the new children at the front.'],
  [r`open = [BCD]. B has the children E and F. After B is expanded in BFS, open is`, ['[CDEF]', '[EFCD]', '[EFBCD]'], 0, 'BFS puts the new children at the end.'],
  [r`A child of X is already in closed. What do you do?`, ['Put it at the front of open', 'Put it at the end of open', 'Leave it out'], 2, 'A node that is already in open or closed is not added again.'] ] },
{ qz: 'fill', id: 'd-l3blind', def: 1, t: 'Definitions', src: 'Lecture 5 & 6', list: [
  [r`What is a blind strategy?`, r`A strategy that does not use any of the information contained in a state. Also called uninformed, exhaustive or brute-force.`],
  [r`What is a heuristic strategy?`, r`A strategy that uses information to say that one node is “more promising” than another. Also called informed.`],
  [r`What is the frontier (FRINGE)?`, r`The list of the nodes that are not expanded yet.`],
  [r`What is Depth-First Search?`, r`A blind search where new nodes are inserted at the front of the FRINGE.`],
  [r`What is Breadth-First Search?`, r`A blind search where new nodes are inserted at the end of the FRINGE.`],
  [r`What is the difference between a state and a node?`, r`A state is a representation of the world. A node is a data structure in the search tree. It keeps a pointer to its parent and the path cost.`],
  [r`What is a solution?`, r`A path that ends in the goal state.`],
  [r`Write the tree search algorithm.`, r`1. Put the starting state in the frontier.<br>2. While the frontier is not empty, choose a node by the search strategy and take it off.<br>3. If it is the goal, return the solution.<br>4. Else expand it and add its children to the frontier.`] ] },
{ gen: 'dfs', t: 'Depth first, new tree' }, { gen: 'bfs', t: 'Breadth first, new tree' }
] });
FORMULAS.push(['blind', 'BFS and DFS', r`<ul><li>Columns: <b>Iteration #, X, open, closed</b>. Row 0: -, [start], [ ].</li><li>X is always the <b>first</b> node of open. Then X goes to the front of closed.</li><li><b>DFS</b>: new children at the <b>front</b> of open. Stack.</li><li><b>BFS</b>: new children at the <b>end</b> of open. Queue.</li><li>Leave out a child that is already in open or closed.</li><li>Stop when <b>X</b> is the goal. Go back from the goal to write the path.</li></ul>`]);
FIXES.push(['blind', 'Sheet 3, page 1', r`The drawing has the number 10 beside D, so D looks like the 10th visited node.`, r`The table stops at iteration 9, because G is the goal. D stays in open and is not visited.`]);
FIXES.push(['blind', 'Sheet 3, page 4', r`The word “Queue” is written under DFS too.`, r`In DFS the list is a stack, because new nodes go at the front (slides 23 and 50). In the exam write the title that is on the paper.`]);

/* ---------- 2. depth limits, comparison, repeated states ---------- */
LESSONS.push({ id: 'limits', t: 'Depth limits and comparison', src: 'Lecture 5 & 6', body: [
r`<p class="lead">DFS can go very deep. These strategies put a limit on the depth, or search from two sides.</p>
<div class="rule"><h3>Depth-limited strategy</h3><p>It is depth-first with a <b>depth cutoff $k$</b>. Nodes at depth $k$ are tested, but they are not expanded.</p><p>Three possible outcomes:</p><ol><li><b>Solution</b>: the goal is found.</li><li><b>Failure</b>: there is no solution.</li><li><b>Cutoff</b>: there is no solution within the cutoff.</li></ol></div>
<div class="rule"><h3>Iterative-deepening strategy</h3><p>Repeat for $k=0,1,2,\dots$ :<br>perform depth-first with depth cutoff $k$.</p></div>
<div class="how"><h3>Depth-limited: DFS with a limit $k$</h3><ol><li>Write the depth beside each level. The root is depth 0. Draw a line under depth $k$.</li><li>Write the root in open.</li><li>Take the <b>first</b> node of open. This is X.</li><li>Is X the goal? Write Solution and <b>stop</b>.</li><li>X is <b>above</b> depth $k$? Put its new children at the <b>front</b> of open, from left to right. This is normal DFS.</li><li>X is <b>at</b> depth $k$? Do not write its children. Take the next node. This is the only difference from DFS.</li><li>Do steps 3 to 6 again. Open is empty and there are nodes under the line? Write Cutoff.</li></ol></div>
<div class="how"><h3>Iterative deepening: do it again</h3><ol><li>Do the steps above with $k=0$.</li><li>Cutoff? Add 1 to $k$ and start again from the root, with a new table.</li><li>Solution? Stop. Go back from the goal to write the path.</li></ol></div>
<div class="rule eg"><h3>A small example</h3><p>The start is 0 and the goal is 5. (This example is not in your files.)</p><figure data-draw="l3t7 cur=5 path=0,2,5"></figure><table class="tb"><thead><tr><th>$k$</th><th>Nodes taken, in order</th><th>Result</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>Cutoff</td></tr><tr><td>1</td><td>0, 1, 2</td><td>Cutoff</td></tr><tr><td>2</td><td>0, 1, 3, 4, 2, 5</td><td><b>Solution</b></td></tr></tbody></table><p>Path: 0 → 2 → 5. Every time it starts again from 0.</p></div>
<div class="warn"><b>Careful.</b> Failure and Cutoff are not the same. Cutoff means the goal may still be deeper.</div>`,
ex('l3-dl1', 'Depth-limited, $k=1$', 'Lecture 5 & 6, slide 52', r`Apply the depth-limited strategy with depth cutoff $k=1$. The start is A and the goal is R (the red node). (The slide has only the tree and the line under depth 1. The table here uses the columns of Sheet 3.)`, r`
@@ l52
|| <small>Iteration #</small>:1.45 | X:.5 | open:1.55 | closed:2.15
| 0 | - | [A] | [ ] ~ open=A off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
| 1 | A | [BCD] | [A] ~ cur=A open=B,C,D off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
? A is at depth 0. This is less than $k=1$, so A is expanded.
| 2 | B | [CD] | [BA] ~ cur=B open=C,D closed=A off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
? B is at depth 1 $=k$. B is tested, but its children E and F are not made.
| 3 | C | [D] | [CBA] ~ cur=C open=D closed=B,A off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
| 4 | D | [ ] | [DCBA] ~ cur=D closed=C,B,A off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
! Outcome: Cutoff (no solution within the cutoff)
? open is empty and R was not found. There are more nodes under depth 1.`, 'l52'),
ex('l3-id', 'Iterative deepening, $k=0$ to $4$', 'Lecture 5 & 6, slide 52', r`Repeat for $k=0$ to $4$: perform depth-first with depth cutoff $k$. The start is A and the goal is R. Show open and closed at every step.<br><small>The slide gives only the tree and “Repeat for k = 0 to 4”. It has no solution, so the tables here use the columns of Sheet 3.</small>`, r`
<b>k = 0</b>
@@ l52 open=A off=B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,R,S
|| <small>Iteration #</small>:1.35 | X:.5 | open:1.5 | closed:2.4
| 0 | - | [A] | [ ] ~ open=A off=B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,R,S
| 1 | A | [ ] | [A] ~ cur=A off=B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,R,S
? A is at depth 0, and $k=0$. So A is tested, but its children are not written.
<b>Cutoff</b>
? open is empty and R was not found, but there are nodes under the limit. So $k$ becomes 1, and we start again from A.
<b>k = 1</b>
@@ l52 open=A off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
|| <small>Iteration #</small>:1.35 | X:.5 | open:1.5 | closed:2.4
| 0 | - | [A] | [ ] ~ open=A off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
| 1 | A | [BCD] | [A] ~ cur=A open=B,C,D off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
? A is at depth 0. This is less than $k=1$, so B, C and D are written.
| 2 | B | [CD] | [BA] ~ cur=B open=C,D closed=A off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
? B is at depth 1 $=k$. It is not the goal, and its children E and F are not written.
| 3 | C | [D] | [CBA] ~ cur=C open=D closed=B,A off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
| 4 | D | [ ] | [DCBA] ~ cur=D closed=C,B,A off=E,F,G,H,I,J,K,L,M,N,O,P,R,S
<b>Cutoff</b>
? open is empty and R was not found, but there are nodes under the limit. So $k$ becomes 2, and we start again from A.
<b>k = 2</b>
@@ l52 open=A off=I,J,K,L,M,N,O,P,R,S
|| <small>Iteration #</small>:1.35 | X:.5 | open:1.5 | closed:2.4
| 0 | - | [A] | [ ] ~ open=A off=I,J,K,L,M,N,O,P,R,S
| 1 | A | [BCD] | [A] ~ cur=A open=B,C,D off=I,J,K,L,M,N,O,P,R,S
? Start again from A. Nothing stays from the table before.
| 2 | B | [EFCD] | [BA] ~ cur=B open=E,F,C,D closed=A off=I,J,K,L,M,N,O,P,R,S
? Now $k=2$, so B is above the limit. E and F go to the <b>front</b>, the same as in DFS.
| 3 | E | [FCD] | [EBA] ~ cur=E open=F,C,D closed=B,A off=I,J,K,L,M,N,O,P,R,S
? E is at depth 2 $=k$. Its child I is not written.
| 4 | F | [CD] | [FEBA] ~ cur=F open=C,D closed=E,B,A off=I,J,K,L,M,N,O,P,R,S
| 5 | C | [GD] | [CFEBA] ~ cur=C open=G,D closed=F,E,B,A off=I,J,K,L,M,N,O,P,R,S
| 6 | G | [D] | [GCFEBA] ~ cur=G open=D closed=C,F,E,B,A off=I,J,K,L,M,N,O,P,R,S
| 7 | D | [H] | [DGCFEBA] ~ cur=D open=H closed=G,C,F,E,B,A off=I,J,K,L,M,N,O,P,R,S
| 8 | H | [ ] | [HDGCFEBA] ~ cur=H closed=D,G,C,F,E,B,A off=I,J,K,L,M,N,O,P,R,S
<b>Cutoff</b>
? open is empty and R was not found, but there are nodes under the limit. So $k$ becomes 3, and we start again from A.
<b>k = 3</b>
@@ l52 open=A off=O,P,R,S
|| <small>Iteration #</small>:1.35 | X:.5 | open:1.5 | closed:2.4
| 0 | - | [A] | [ ] ~ open=A off=O,P,R,S
| 1 | A | [BCD] | [A] ~ cur=A open=B,C,D off=O,P,R,S
| 2 | B | [EFCD] | [BA] ~ cur=B open=E,F,C,D closed=A off=O,P,R,S
| 3 | E | [IFCD] | [EBA] ~ cur=E open=I,F,C,D closed=B,A off=O,P,R,S
? E is at depth 2, above the limit now. I goes to the front.
| 4 | I | [FCD] | [IEBA] ~ cur=I open=F,C,D closed=E,B,A off=O,P,R,S
| 5 | F | [JKCD] | [FIEBA] ~ cur=F open=J,K,C,D closed=I,E,B,A off=O,P,R,S
| 6 | J | [KCD] | [JFIEBA] ~ cur=J open=K,C,D closed=F,I,E,B,A off=O,P,R,S
| 7 | K | [CD] | [KJFIEBA] ~ cur=K open=C,D closed=J,F,I,E,B,A off=O,P,R,S
? K is at depth 3 $=k$. O and P are not written.
| 8 | C | [GD] | [CKJFIEBA] ~ cur=C open=G,D closed=K,J,F,I,E,B,A off=O,P,R,S
| 9 | G | [LD] | [GCKJFIEBA] ~ cur=G open=L,D closed=C,K,J,F,I,E,B,A off=O,P,R,S
| 10 | L | [D] | [LGCKJFIEBA] ~ cur=L open=D closed=G,C,K,J,F,I,E,B,A off=O,P,R,S
? L is at depth 3 $=k$. Its child is R, the goal, but R is under the limit. So it is not found yet.
| 11 | D | [H] | [DLGCKJFIEBA] ~ cur=D open=H closed=L,G,C,K,J,F,I,E,B,A off=O,P,R,S
| 12 | H | [MN] | [HDLGCKJFIEBA] ~ cur=H open=M,N closed=D,L,G,C,K,J,F,I,E,B,A off=O,P,R,S
| 13 | M | [N] | [MHDLGCKJFIEBA] ~ cur=M open=N closed=H,D,L,G,C,K,J,F,I,E,B,A off=O,P,R,S
| 14 | N | [ ] | [NMHDLGCKJFIEBA] ~ cur=N closed=M,H,D,L,G,C,K,J,F,I,E,B,A off=O,P,R,S
<b>Cutoff</b>
? open is empty and R was not found, but there are nodes under the limit. So $k$ becomes 4, and we start again from A.
<b>k = 4</b>
@@ l52 open=A
|| <small>Iteration #</small>:1.35 | X:.5 | open:1.5 | closed:2.4
| 0 | - | [A] | [ ] ~ open=A
| 1 | A | [BCD] | [A] ~ cur=A open=B,C,D
| 2 | B | [EFCD] | [BA] ~ cur=B open=E,F,C,D closed=A
| 3 | E | [IFCD] | [EBA] ~ cur=E open=I,F,C,D closed=B,A
| 4 | I | [FCD] | [IEBA] ~ cur=I open=F,C,D closed=E,B,A
| 5 | F | [JKCD] | [FIEBA] ~ cur=F open=J,K,C,D closed=I,E,B,A
| 6 | J | [KCD] | [JFIEBA] ~ cur=J open=K,C,D closed=F,I,E,B,A
| 7 | K | [OPCD] | [KJFIEBA] ~ cur=K open=O,P,C,D closed=J,F,I,E,B,A
? K is at depth 3, above the limit now. O and P go to the front.
| 8 | O | [PCD] | [OKJFIEBA] ~ cur=O open=P,C,D closed=K,J,F,I,E,B,A
| 9 | P | [CD] | [POKJFIEBA] ~ cur=P open=C,D closed=O,K,J,F,I,E,B,A
| 10 | C | [GD] | [CPOKJFIEBA] ~ cur=C open=G,D closed=P,O,K,J,F,I,E,B,A
| 11 | G | [LD] | [GCPOKJFIEBA] ~ cur=G open=L,D closed=C,P,O,K,J,F,I,E,B,A
| 12 | L | [RD] | [LGCPOKJFIEBA] ~ cur=L open=R,D closed=G,C,P,O,K,J,F,I,E,B,A
? L is at depth 3, so its child R is written now. R is first in open.
| 13 | R | R is the goal | ~ cur=R open=D closed=L,G,C,P,O,K,J,F,I,E,B,A path=A,C,G,L,R
! Solution at $k=4$. Path: A → C → G → L → R
? R is X now, and R is the goal. <b>Solution</b>. D stays in open and is never visited.<br>Go back from the goal: L put R in open, G put L, C put G, and A put C.`, 'l52'),
r`<h2>Which search is better?</h2>
<div class="rule"><h3>Comparison</h3><table class="tb"><thead><tr><th>Search</th><th>What the lecture says</th></tr></thead><tbody>
<tr><td>Breadth-first</td><td>Guarantees the shortest solution.<br>High space complexity.</td></tr>
<tr><td>Depth-first</td><td>Low space complexity.<br>It may search well below the solution depth.</td></tr>
<tr><td>Iterative deepening</td><td>Guarantees the shortest solution.<br>Best performance in terms of orders of complexity.</td></tr></tbody></table><p>Shortest means the fewest steps. If the steps have different costs, the shortest path may not be the cheapest one.</p></div>
<div class="rule"><h3>Complexity</h3><p>Take the state space as a tree.</p><ul><li>$b$ is the branching: the number of children of each node.</li><li>$d$ is the depth of the solution.</li></ul>$$\text{number of nodes at level } d = b^d$$<p>One search from the start to the goal has complexity $O(b^d)$.</p></div>
<div class="rule"><h3>Bidirectional search</h3><p>It runs two searches at the same time:</p><ul><li>one <b>forward</b> from the initial state,</li><li>one <b>backward</b> from the goal.</li></ul><p>They stop when the two meet. Each one goes only half of the way. In the drawing S is the start and G is the goal.</p><figure data-draw="l3bi closed=s,a,b,c,d,e,f open=g,h,i,j,k,l,m"></figure>$$\text{Time}\sim b^{d/2}+b^{d/2}\lt b^d$$<p>Each search has complexity $O(b^{d/2})$, so in many cases it is faster.</p></div>`,
ex('l3-cx', 'How many nodes?', 'Lecture 5 & 6, slides 23, 55 and 56', r`(1) In the tree with nodes 1 to 15, how many nodes are at level 3? (Node 1 is at level 0.) (2) Take $b=10$ and $d=6$ (these two numbers are not in your files). Compare one search with bidirectional search.`, r`
Every node has 2 children, so $b=2$.
= b^d=2^3=8
? These are the nodes 8 to 15. Count them in the drawing: 8 nodes.
One search:
= b^d=10^6=1\,000\,000
Bidirectional search:
= b^{d/2}+b^{d/2}=10^3+10^3=2000
? Half of the depth is $d/2=3$, and there are two searches, so we add them.
! 8 nodes at level 3. Bidirectional search is much faster: 2000 against 1 000 000.`, 'l3t15'),
r`<h2>Repeated states</h2>
<div class="rule"><h3>How often does a state come back?</h3><table class="tb"><thead><tr><th>Repeated states</th><th>Problem</th><th>Search tree</th></tr></thead><tbody>
<tr><td>No</td><td>8-queens</td><td>-</td></tr>
<tr><td>Few</td><td>assembly planning</td><td>finite</td></tr>
<tr><td>Many</td><td>8-puzzle and robot navigation</td><td>infinite</td></tr></tbody></table></div>
<div class="rule"><h3>Avoiding repeated states</h3><p>You must compare the state descriptions.</p><p><b>Breadth-first</b><br>Keep track of all generated states. If the state of a new node already exists, discard the node.</p><p><b>Depth-first, solution 1</b><br>Keep track of the states in the <b>current path</b> only. If the state of a new node is already in the path, discard the node.</p><p><b>Depth-first, solution 2</b><br>Keep track of <b>all</b> states generated so far. If the state of a new node was already generated, discard the node.</p></div>`,
ex('l3-wb', 'Depth-first with crossed nodes', 'Lecture 5 & 6, slide 36', r`This is the tree on the whiteboard photo. The start is S, and G is the goal. G1, G2 and G3 are all the goal, reached by different paths. Why are some lines crossed, and what path does depth-first find? (The photo has only the tree. The FRINGE lists are added here.)`, r`
@@ l3wb
|| Node taken:1 | FRINGE:3
| - | (S) ~ open=S cut=B-A2,C-S2,D2-C2,D2-S3
| S | (A, B, D) ~ cur=S open=A,B2,D cut=B-A2,C-S2,D2-C2,D2-S3
| A | (B, G1, B, D) ~ cur=A open=B,G1,B2,D closed=S cut=B-A2,C-S2,D2-C2,D2-S3
? The first B is the child of A, the second B is the child of S.<br>This photo compares only with the current path. In the Sheet 3 table you leave the second one out.
| B | (C, G1, B, D) ~ cur=B open=C,G1,B2,D closed=S,A cut=B-A2,C-S2,D2-C2,D2-S3
? B also leads to A. A is already in the path, so it is crossed.
| C | (F, G2, G1, B, D) ~ cur=C open=F,G2,G1,B2,D closed=S,A,B cut=B-A2,C-S2,D2-C2,D2-S3
| F | (D, G3, G2, G1, B, D) ~ cur=F open=D2,G3,G2,G1,B2,D closed=S,A,B,C cut=B-A2,C-S2,D2-C2,D2-S3
| D | (E, G3, G2, G1, B, D) ~ cur=D2 open=E,G3,G2,G1,B2,D closed=S,A,B,C,F cut=B-A2,C-S2,D2-C2,D2-S3
? D also leads to C and S. Both are already in the path, so they are crossed.
| E | (G3, G3, G2, G1, B, D) ~ cur=E open=G4,G3,G2,G1,B2,D closed=S,A,B,C,F,D2 cut=B-A2,C-S2,D2-C2,D2-S3
| G3 | G3 is the goal ~ cur=G4 closed=S,A,B,C,F,D2,E path=S,A,B,C,F,D2,E,G4 cut=B-A2,C-S2,D2-C2,D2-S3
A crossed line means a repeated state in the current path. This is solution 1.
G1 is much nearer to S, so depth-first did not find the shortest path.
! Path: S → A → B → C → F → D → E → G3`, 'l3wb'),
r`<h2>Quick questions</h2>`,
{ qz: 'tf', id: 'l3-tf2', t: 'True or false', src: 'Lecture 5 & 6', list: [
  [r`Breadth-first has low space complexity.`, 0, 'Breadth-first has high space complexity. Depth-first has low.'],
  [r`Iterative deepening guarantees the shortest solution.`, 1],
  [r`Depth-first may search well below the solution depth.`, 1],
  [r`Cutoff means that the problem has no solution at all.`, 0, 'It means no solution within the cutoff. The goal may be deeper.'],
  [r`Bidirectional search starts both searches from the initial state.`, 0, 'One goes forward from the initial state and one goes backward from the goal.'],
  [r`The 8-puzzle has many repeated states.`, 1] ] },
{ qz: 'fill', id: 'l3-w', t: 'Answer in words', src: 'Lecture 5 & 6', list: [
  [r`What are the three outcomes of the depth-limited strategy?`, r`Solution, failure (no solution), cutoff (no solution within the cutoff).`],
  [r`Why is bidirectional search faster?`, r`Each search goes only to depth $\frac{d}{2}$. The sum $b^{d/2}+b^{d/2}$ is much less than $b^d$.`],
  [r`Which strategies guarantee the shortest solution?`, r`Breadth-first and iterative deepening.`],
  [r`How does depth-first avoid repeated states?`, r`Solution 1: compare the new state with the states in the current path.<br>Solution 2: compare it with all states generated so far.<br>If it already exists, discard the node.`] ] },
{ qz: 'fill', id: 'd-l3limits', def: 1, t: 'Definitions', src: 'Lecture 5 & 6', list: [
  [r`What is the depth-limited strategy?`, r`Depth-first with a depth cutoff $k$. $k$ is the maximal depth, so the search does not go below it.`],
  [r`What is the iterative-deepening strategy?`, r`Repeat for $k=0,1,2,\dots$: perform depth-first with depth cutoff $k$.`],
  [r`What is bidirectional search?`, r`A graph search that finds a shortest path with two searches at the same time: one forward from the initial state and one backward from the goal. It stops when the two meet.`],
  [r`What is the branching $b$?`, r`The number of children of each node, when it is the same for all nodes (uniform).`],
  [r`What is a repeated state?`, r`A state that is generated again, so it appears in more than one node of the search tree.`] ] }
] });
FORMULAS.push(['limits', 'Depth limits and comparison', r`<ul><li><b>Depth-limited</b>: DFS with cutoff $k$. Outcomes: solution, failure, cutoff.</li><li><b>Iterative deepening</b>: depth-limited for $k=0,1,2,\dots$</li><li>BFS: shortest solution, high space.</li><li>DFS: low space, may go below the solution depth.</li><li>Iterative deepening: shortest solution, best in orders of complexity.</li></ul>$$\text{nodes at level } d=b^d\qquad \text{bidirectional: } b^{d/2}+b^{d/2}\lt b^d$$`]);

/* ---------- 3. uniform cost ---------- */
LESSONS.push({ id: 'ucs', t: 'Uniform cost search', src: 'Lecture 5 & 6, Sheet 4', body: [
r`<p class="lead">BFS finds the fewest steps. Uniform cost finds the <b>cheapest</b> path. The list is always sorted by cost.</p>
<div class="rule"><h3>Uniform-cost strategy</h3><ul><li>Each step has some cost $\ge\varepsilon>0$.</li><li>The cost of the path to a node $N$ is</li></ul>$$g(N)=\sum \text{costs of all steps}$$<ul><li>The queue FRINGE is sorted in <b>increasing cost</b>.</li><li>The goal is to make a solution path of <b>minimal cost</b>.</li></ul><p>The doctor writes the node and its cost together: <b>B5</b> means node B with $g(B)=5$.</p></div>
<div class="how"><h3>How to solve</h3><ol><li>First list: Nodes List = (S0). The start costs 0.</li><li>Take the <b>first</b> node of the list. It has the smallest cost. This node is X.</li><li>Is X the goal? <b>Stop</b>.</li><li>If not, look at every node joined to X. New cost = cost of X + cost on the line.</li><li>Do not add a node that was X before.</li><li>The node is already in the list? Keep the <b>smaller</b> cost and drop the bigger one.</li><li>Sort the list from the smallest cost to the biggest. Write the new list and X in one row.</li><li>Do steps 2 to 7 again.</li><li>Path: go back from the goal. Ask “which node gave this cost?”</li></ol></div>
<div class="warn"><b>Careful.</b> Do not stop when the goal enters the list. Stop when the goal is <b>first</b> and you take it. A cheaper path may come later, as in slide 60.</div>
<div class="warn"><b>Two ways to write the list.</b> Slide 60 keeps the two goals G10 and G11 in the list. Slide 61 crosses out the bigger cost of a node. The answer is the same. When a node is repeated, take the smaller cost.</div>
<h2>Solved examples</h2>`,
ex('l3-u60', 'Uniform cost on a small graph', 'Lecture 5 & 6, slide 60', r`Find the path of minimal cost from S to G. Write the Nodes List at every step.`, r`
@@ l3u60t
|| Step:.6 | Expanded node:1.1 | Nodes List:2 | Closed list:1.7
| 0 | start | (S0) | - ~ open=S hide=A,B,C,G1,G2
| 1 | S | (A1, B5, C15) | S ~ cur=S open=A,B,C hide=G1,G2
? The slide writes only the column Nodes List, beside the tree. The other columns show which node you opened.<br>1, 5 and 15 are the costs on the lines from S. The smallest is first.
| 2 | A | (B5, G11, C15) | S, A ~ cur=A open=B,G1,C closed=S hide=G2
? Take A, the first in the list. G comes from A: 1 + 10 = 11.
| 3 | B | (G10, G11, C15) | S, A, B ~ cur=B open=G2,G1,C closed=S,A
? Take B, the first in the list. G comes from B: 5 + 5 = 10. The slide keeps G10 and G11, because they are two different nodes in the tree. G11 is never taken, so (G10, C15) gives the same answer.
| 4 | G | G is the goal, stop | S, A, B, G ~ cur=G2 closed=S,A,B path=S,B,G2
? G10 is first in the list now, and it is the goal. So stop.
<b>The tree:</b>
@ l3u60t path=S,B,G2
? The number beside each node is its cost from the start. The slide draws this tree beside the lists.
! Path: S → B → G, cost 10`, 'l3u60'),
ex('l3-u61', 'Uniform cost on a graph with numbers', 'Lecture 5 & 6, slide 61', r`Find the shortest path from node 1 to node 5. (The nodes are numbers here, so the cost is written between brackets: 3(9) means node 3 with cost 9. The slide shows the costs in yellow boxes on the graph, and here we also write the Nodes List as in slide 60.)`, r`
@@ l3u61 hide=z
|| Step:.6 | Expanded node:1.1 | Nodes List:2 | Closed list:1.7
| 0 | start | 1(0) | - ~ open=1 note=1:0 hide=z
| 1 | 1 | 2(7), 3(9), 6(14) | 1 ~ cur=1 open=2,3,6 note=1:0,2:7,3:9,6:14 hide=z
| 2 | 2 | 3(9), 6(14), 4(22) | 1, 2 ~ cur=2 open=3,6,4 closed=1 note=1:0,2:7,3:9,6:14,4:22 hide=z
? Node 4: 7 + 15 = 22.<br>Node 3: 7 + 10 = 17. This is more than 9, so 17 is crossed out.
| 3 | 3 | 6(11), 4(20) | 1, 2, 3 ~ cur=3 open=6,4 closed=1,2 note=1:0,2:7,3:9,6:11,4:20 hide=z
? Node 6: 9 + 2 = 11, less than 14.<br>Node 4: 9 + 11 = 20, less than 22.<br>Both get the new cost.
| 4 | 6 | 4(20), 5(20) | 1, 2, 3, 6 ~ cur=6 open=4,5 closed=1,2,3 note=1:0,2:7,3:9,6:11,4:20,5:20 hide=z
? Node 5: 11 + 9 = 20. Node 4 also has 20 and it entered first, so take 4.
| 5 | 4 | 5(20) | 1, 2, 3, 6, 4 ~ cur=4 open=5 closed=1,2,3,6 note=1:0,2:7,3:9,6:11,4:20,5:20 hide=z
? Node 5: 20 + 6 = 26. This is more than 20, so 20 stays.
| 6 | 5 | 5 is the goal, stop | 1, 2, 3, 6, 4, 5 ~ cur=5 closed=1,2,3,6,4 path=1,3,6,5 note=1:0,2:7,3:9,6:11,4:20,5:20 hide=z
! Path: 1 → 3 → 6 → 5, cost 20
? Go back from 5: the cost 20 came from 6, 11 came from 3, and 9 came from 1.`, 'l3u61 hide=z'),
r`<h2>Questions</h2>`,
pr('l3-s4q4', 'Shortest path using UCS', 'Sheet 4, Q4', r`Start A. Goal F. Find the shortest path using UCS.`, r`
@@ l3q4 hide=y,z
|| Step:.6 | Expanded node:1.1 | Nodes List:2 | Closed list:1.7
| 0 | start | (A0) | - ~ open=A note=A:0 hide=y,z
| 1 | A | (C3, B4, E7) | A ~ cur=A open=C,B,E note=A:0,B:4,C:3,E:7 hide=y,z
? C has the smallest cost, so C is first.
| 2 | C | (B4, E7, D14) | A, C ~ cur=C open=B,E,D closed=A note=A:0,B:4,C:3,E:7,D:14 hide=y,z
? D: 3 + 11 = 14.<br>B: 3 + 6 = 9 and E: 3 + 8 = 11 are bigger than before, so B4 and E7 stay.
| 3 | B | (E7, D9) | A, C, B ~ cur=B open=E,D closed=A,C note=A:0,B:4,C:3,E:7,D:9 hide=y,z
? D: 4 + 5 = 9. It is less than 14, so D9 takes its place.
| 4 | E | (D9, G12) | A, C, B, E ~ cur=E open=D,G closed=A,C,B note=A:0,B:4,C:3,E:7,D:9,G:12 hide=y,z
? G: 7 + 5 = 12.<br>D: 7 + 2 = 9, the same as before.
| 5 | D | (F11, G12) | A, C, B, E, D ~ cur=D open=F,G closed=A,C,B,E note=A:0,B:4,C:3,E:7,D:9,G:12,F:11 hide=y,z
? F: 9 + 2 = 11.<br>G: 9 + 10 = 19, bigger than 12, so G12 stays.
| 6 | F | F is the goal, stop | A, C, B, E, D, F ~ cur=F closed=A,C,B,E,D path=A,B,D,F note=A:0,B:4,C:3,E:7,D:9,G:12,F:11 hide=y,z
! Shortest path: A → B → D → F, cost 11
? Go back from F: 11 came from D, 9 came from B, and 4 came from A.<br>A → E → D → F also costs 7 + 2 + 2 = 11. We write the first one, because D9 came from B first.`, 'l3q4 hide=y,z'),
r`<h2>Quick questions</h2>`,
{ qz: 'tf', id: 'l3-tf3', t: 'True or false', src: 'Lecture 5 & 6', list: [
  [r`In uniform cost the FRINGE is sorted in increasing cost.`, 1],
  [r`$g(N)$ is the cost of the last step only.`, 0, r`$g(N)$ is the sum of the costs of all steps from the start to N.`],
  [r`We stop when the goal enters the list for the first time.`, 0, 'We stop when the goal is taken from the front of the list.'],
  [r`Uniform cost is a blind strategy.`, 1] ] },
{ qz: 'mc', id: 'l3-mc3', t: 'Choose', src: 'Lecture 5 & 6', list: [
  [r`Nodes List = (B5, G11, C15). Which node is taken next?`, ['G, because it is the goal', 'B, because it has the smallest cost', 'C, because it is last'], 1, 'The list is sorted, so the first node has the smallest cost.'],
  [r`D14 is in the list. A new path gives D the cost 9. What do you write?`, ['D9', 'D14', 'D23'], 0, 'Keep the smaller cost.'] ] },
{ qz: 'fill', id: 'd-l3ucs', def: 1, t: 'Definitions', src: 'Lecture 5 & 6', list: [
  [r`What is Uniform-Cost Search?`, r`A blind search where the FRINGE is sorted in increasing path cost. It finds a solution path of minimal cost.`],
  [r`What is $g(N)$?`, r`The cost of the path from the start to the node $N$. It is the sum of the costs of all steps.`] ] },
{ gen: 'ucs', t: 'Uniform cost, new numbers' }
] });
FORMULAS.push(['ucs', 'Uniform cost search', r`$$g(N)=\sum \text{costs of all steps}$$<ul><li>Write <b>Nodes List = (S0)</b>, then (A1, B5, C15) and so on. Always sorted, smallest first.</li><li>Take the first node. New cost = its cost + the cost on the line.</li><li>Repeated node: keep the smaller cost.</li><li>Stop when the goal is <b>taken</b>, not when it enters the list.</li></ul>`]);
}
