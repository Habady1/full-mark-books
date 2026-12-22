/* AI, lessons 'space' (search problems) and 'back' (backtracking): Lecture 4, Sheet 4 question 3. */
{
/* ---------- drawings ---------- */
// the vacuum world graph of slide 24: eight pictures, the actions L, R and S on the arrows
const room = (x, y, n, at, dirt) => `<g class="nd"><rect class="bd" x="${x}" y="${y}" width="50" height="58" rx="6"/><rect class="bd" x="${x + 50}" y="${y}" width="50" height="58" rx="6"/>`
  + [0, 1].map(i => dirt.includes('AB'[i]) ? [[12, 48], [21, 51], [30, 48], [38, 51]].map(([a, b]) => `<circle class="dt" cx="${x + i * 50 + a}" cy="${y + b}" r="3.4"/>`).join('') : '').join('')
  + `<g transform="translate(${x + 25 + at * 50},${y + 25})"><circle class="rb" r="14"/><circle class="re" cx="-5" cy="-3" r="2.4"/><circle class="re" cx="5" cy="-3" r="2.4"/><path class="rl" d="M-5,5h10"/></g></g><text class="ct" x="${x + 9}" y="${y - 12}">${n}</text>`;
const arr = (x, y, a) => `<path class="hd" transform="translate(${x},${y}) rotate(${a})" d="M0,0L-11,-5.5L-11,5.5Z"/>`;
const say = (x, y, t) => `<text class="ct" style="font-size:21px" x="${x}" y="${y}">${t}</text>`;
const pair = (x, y, n, dirt, sl, sr) => room(x, y, n, 0, dirt) + room(x + 146, y, n + 1, 1, dirt)
  + `<path class="ed" d="M${x + 100},${y + 16}h42"/>` + arr(x + 145, y + 16, 0) + say(x + 123, y + 1, 'R') + `<path class="ed" d="M${x + 146},${y + 42}h-42"/>` + arr(x + 101, y + 42, 180) + say(x + 123, y + 59, 'L')
  + `<path class="ed" d="M${x},${y + 12}C${x - 34},${y + 2} ${x - 34},${y + 56} ${x - 5},${y + 47}"/>` + arr(x - 1, y + 46, -14) + say(x - 34, y + 29, 'L')
  + `<path class="ed" d="M${x + 246},${y + 12}C${x + 280},${y + 2} ${x + 280},${y + 56} ${x + 251},${y + 47}"/>` + arr(x + 247, y + 46, 194) + say(x + 280, y + 29, 'R')
  + [sl && x + 30, sr && x + 160].filter(Boolean).map(a => `<path class="ed" d="M${a},${y + 58}C${a - 12},${y + 90} ${a + 40},${y + 90} ${a + 29},${y + 63}"/>` + arr(a + 28, y + 60, 250) + say(a + 14, y + 97, 'S')).join('');
const go = (x, y1, y2, ty) => `<path class="ed" d="M${x},${y1}V${y2 + (y1 < y2 ? -4 : 4)}"/>` + arr(x, y2, y1 < y2 ? 90 : -90) + say(x + 14, ty, 'S');
const VAC = `<svg class="dr" viewBox="0 0 385 570" style="--w:385px" role="img" aria-label="State space graph of the vacuum world, eight states">`
  + go(120, 88, 169, 128) + go(266, 228, 309, 268) + go(120, 450, 369, 410) + `<path class="ed" d="M280,88C292,122 365,104 365,170V372C365,432 296,404 282,444"/>` + arr(280, 449, 108) + say(352, 270, 'S')
  + pair(50, 30, 1, 'AB') + pair(50, 170, 3, 'B', 1, 0) + pair(50, 310, 7, '', 1, 1) + pair(50, 450, 5, 'A', 0, 1) + '</svg>';

// Konigsberg: two banks, two islands, seven bridges (slide 21)
const KON = `<svg class="dr" viewBox="0 0 380 300" style="--w:380px" role="img" aria-label="Konigsberg bridges as a graph with seven lines">`
  + ['M190,28C120,40 80,90 72,140', 'M190,28C190,80 130,130 80,146', 'M190,28C260,40 300,90 308,140', 'M190,272C120,260 80,210 72,160', 'M190,272C190,220 130,170 80,154', 'M190,272C260,260 300,210 308,160', 'M72,150H308'].map(d => `<path class="ed" d="${d}"/>`).join('')
  + [[190, 28, 'R1'], [72, 150, 'I1'], [308, 150, 'I2'], [190, 272, 'R2']].map(([x, y, t]) => `<g class="nd"><circle cx="${x}" cy="${y}" r="19"/><text x="${x}" y="${y}" style="font-size:15px">${t}</text></g>`).join('')
  + [[98, 72, 2], [168, 96, 3], [284, 72, 4], [98, 228, 5], [168, 204, 6], [284, 228, 7], [215, 139, 1]].map(([x, y, t]) => `<text class="ct" x="${x}" y="${y}">${t}</text>`).join('') + '</svg>';

const city = { A: [0, 1.9, 'A', 'Arad'], Z: [.28, .95, 'Z', 'Zerind'], O: [.9, 0, 'O', 'Oradea'], S: [1.9, 2.1, 'S', 'Sibiu'], F: [4.45, 2.1, 'F', 'Fagaras'], T: [0, 3.1, 'T', 'Timisoara'], L: [.95, 3.9, 'L', 'Lugoj'], M: [.95, 4.9, 'M', 'Mehadia'], D: [.95, 5.9, 'D', 'Dobreta'], R: [2.35, 3.1, 'R', 'Rimnicu V.'], P: [3.3, 4.1, 'P', 'Pitesti'], C: [2.05, 5.9, 'C', 'Craiova'], B: [4.5, 5.3, 'B', 'Bucharest'] };
graph('sp-rom', { n: city, e: ['A-Z 75', 'Z-O 71', 'O-S 151', 'A-S 140', 'A-T 118', 'T-L 111', 'L-M 70', 'M-D 75', 'D-C 120', 'C-R 146', 'C-P 138', 'S-F 99', 'S-R 80', 'R-P 97', 'P-B 101', 'F-B 211'], goal: 'B' });
graph('sp-romtree', { n: { A: [2.9, 0, 'A', 'Arad'], S: [1.5, 1.6, 'S', 'Sibiu'], T: [3.2, 1.6, 'T', 'Timisoara'], Z: [4.3, 1.6, 'Z', 'Zerind'], A2: [0, 3.2, 'A', 'Arad'], F: [.95, 3.2, 'F', 'Fagaras'], O: [1.9, 3.2, 'O', 'Oradea'], R: [3, 3.2, 'R', 'Rimnicu V.'] }, e: ['A-S', 'A-T', 'A-Z', 'S-A2', 'S-F', 'S-O', 'S-R'] });
tree('sp-car', '1(2(yes=5,no=6(yes=7,no=8(yes=9,no=10))),3,4)');
graph('sp-tsp', { n: { A: [2, 0], B: [4, 1.4], C: [3.2, 3.5], D: [.8, 3.5], E: [0, 1.4] }, e: ['A-B', 'B-C', 'C-D', 'D-E', 'E-A', 'A-C', 'A-D', 'B-D', 'B-E', 'C-E'] });
tree('sp-family', 'You(P1:P(G1:G,G2:G),P2:P(G3:G,G4:John))', {});

graph('bk-g', { n: { A: [3.4, 0], B: [2, 1.4], C: [3.6, 1.4], D: [5, 1.4], E: [1, 2.7], F: [2.8, 2.7], G: [4.4, 2.7], H: [.2, 4], I: [1.7, 4], J: [3.5, 4] }, e: ['A>B', 'A>C', 'A>D', 'B>E', 'B>F', 'C>F', 'C>G', 'E>H', 'E>I', 'F>J'], goal: 'G' });
graph('bk-55', { n: { n1: [2.14, 0, 1], n2: [.92, 1.2, 2], n9: [3.36, 1.2, 9], n3: [.31, 2.3, 3], n6: [1.53, 2.3, 6], n10: [2.75, 2.3, 10], o2: [3.97, 2.3, ''], n4: [0, 3.4, 4, 'dead'], n5: [.61, 3.4, 5, 'dead'], n7: [1.22, 3.4, 7, 'dead'], n8: [1.83, 3.4, 8, 'dead'], n11: [2.44, 3.4, 11, 'goal'], o1: [3.05, 3.4, ''], o3: [3.66, 3.4, ''], o4: [4.27, 3.4, ''] }, e: ['n1-n2', 'n1-n9', 'n2-n3', 'n2-n6', 'n3-n4', 'n3-n5', 'n6-n7', 'n6-n8', 'n9-n10', 'n9-o2', 'n10-n11', 'n10-o1', 'o2-o3', 'o2-o4'], goal: 'n11' });
tree('bk-csp', 's:start(A1:A=1(B11:B=1#A > B,B12:B=2#A > B,B13:B=3#A > B),A2:A=2(B21:B=1(C1:C=1#B ≠ C,C2:C=2#A ≠ C,C3:C=3#goal)))', { goal: 'C3' });
tree('bk-csp3', 'A3:A=3(B1:B=1(C1:C=1#B ≠ C,C2:C=2#goal,C3:C=3#A ≠ C),B2:B=2(D1:C=1#goal,D2:C=2#B ≠ C,D3:C=3#A ≠ C),B3:B=3#A > B)', { goal: 'C2,D1' });
graph('bk-mc', { n: { a: [0, 0, '331'], b: [1.5, 0, '310'], c: [3, 0, '321'], d: [4.5, 0, '300'], e: [4.5, 1.4, '311'], f: [3, 1.4, '110'], g: [1.5, 1.4, '221'], h: [0, 1.4, '020'], i: [0, 2.8, '031'], j: [1.5, 2.8, '010'], k: [3, 2.8, '021'], l: [4.5, 2.8, '000'] }, e: ['a>b CC', 'b>c C', 'c>d CC', 'd>e C', 'e>f MM', 'f>g MC', 'g>h MM', 'h>i C', 'i>j CC', 'j>k C', 'k>l CC'], goal: 'l' });
graph('bk-mc2', { n: { s: [2.1, 0, '331'], a: [0, 1.7, '230'], b: [1.05, 1.7, '130'], c: [2.1, 1.7, '320'], d: [3.15, 1.7, '310'], e: [4.2, 1.7, '220'], g: [3.15, 3.2, '321'] }, e: ['s>a M', 's>b MM', 's>c C', 's>d CC', 's>e MC', 'd>g C', 'e>g M'] });
graph('bk-farm', { n: { a: [0, 0, 1, 'EEEE'], b: [1.35, 0, 2, 'WEWE'], c: [2.7, 0, 3, 'EEWE'], d: [3.7, 1.3, 4, 'WWWE'], e: [3.7, 2.6, 5, 'EWEE'], i: [1.6, 1.3, 9, 'WEWW'], j: [1.6, 2.6, 10, 'EEEW'], f: [2.7, 3.9, 6, 'WWEW'], g: [1.35, 3.9, 7, 'EWEW'], h: [0, 3.9, 8, 'WWWW'] }, e: ['a>b R', 'b>c F', 'c>d D', 'd>e R', 'e>f L', 'c>i L', 'i>j R', 'j>f D', 'f>g F', 'g>h R'], goal: 'h' });
graph('bk-farm2', { n: { s: [1.65, 0, 1, 'EEEE'], x: [0, 1.8, 'x', 'F: WEEE'], y: [1.1, 1.8, 'x', 'D: WWEE'], z: [2.2, 1.8, 'x', 'L: WEEW'], b: [3.3, 1.8, 2, 'WEWE'], c: [3.3, 3.2, 3, 'EEWE'] }, e: ['s>x', 's>y', 's>z', 's>b R', 'b>c F'] });

/* ---------- lesson 1: search problems ---------- */
LESSONS.push({ id: 'space', t: 'Search problems', src: 'Lecture 4', body: [
r`<p class="lead">Many problems are solved the same way: start in one state, try actions, and stop at the goal. This lesson shows how to write any problem in this form.</p>
<div class="rule"><h3>Two types of agents</h3><table class="tb"><thead><tr><th>Reflex agent</th><th>Planning agent</th></tr></thead><tbody>
<tr><td>Sees how the world <b>is</b></td><td>Sees how the world <b>would be</b></td></tr>
<tr><td>Acts from the current percept</td><td>Acts from the consequences of its actions</td></tr>
<tr><td>Does not think about the future</td><td>Must have a model of the world</td></tr>
<tr><td></td><td>Must formulate a goal</td></tr></tbody></table></div>
<div class="rule"><h3>When do we use search?</h3><p>For a <b>goal-based agent</b> in an environment that is <b>fully observable, deterministic, discrete and known</b>.<br>The agent must find a sequence of actions that reaches the goal.</p><p>The <b>performance measure</b> has two parts: reaching the goal, and how expensive the path to the goal is.</p></div>
<div class="rule"><h3>Search problem components</h3><table class="tb"><tbody>
<tr><td><b>Initial state</b></td><td>where you start</td></tr>
<tr><td><b>Actions</b></td><td>what you can do</td></tr>
<tr><td><b>Transition model</b></td><td>the state you get after an action</td></tr>
<tr><td><b>Goal state</b></td><td>where you want to be</td></tr>
<tr><td><b>Path cost</b></td><td>sum of the step costs, never negative</td></tr></tbody></table>
<p>A <b>solution</b> is a path from the initial state to the goal state.<br>The <b>optimal solution</b> is the one with the lowest path cost.</p></div>
<div class="rule"><h3>State space as four things: [N, A, S, GD]</h3><table class="tb"><tbody>
<tr><td><b>N</b></td><td>the nodes: all the states</td></tr>
<tr><td><b>A</b></td><td>the arcs between nodes: the steps</td></tr>
<tr><td><b>S</b></td><td>the start state(s), not empty</td></tr>
<tr><td><b>GD</b></td><td>the goal state(s), not empty</td></tr></tbody></table>
<p>The goal is described by a property of the <b>state</b> (three X in a row) or by a property of the <b>path</b> (the cheapest tour).</p></div>
<div class="how"><h3>How to write a problem as a search</h3><ol><li>Choose what a state is. Keep only what changes.</li><li>Write the initial state and the goal state.</li><li>Write the actions, and when each one is allowed.</li><li>Write what each action does (transition model).</li><li>Write the cost of one step.</li></ol></div>`,

ex('sp-rom', 'Romania', 'Lecture 4, slide 18', r`You are on vacation in Romania, now in Arad. Your flight leaves tomorrow from Bucharest. Write the search problem and find the optimal solution.`, r`
@ sp-rom cur=A
? The letter in a circle is the first letter of the city. The cities after Bucharest are on the slide. They are not needed for this trip.
<b>Initial state:</b> Arad
<b>Actions:</b> go from one city to another
<b>Transition model:</b> if you go from city A to city B, you end up in city B
<b>Goal state:</b> Bucharest
<b>Path cost:</b> sum of the edge costs (total distance)
<b>State space:</b> all the cities of the map. The cities are the nodes and the roads are the links.
? Slide 19 asks this. From Arad you can reach every city on the map, so every city is a state.
|| Path:3 | Path cost:1
| Arad, Sibiu, Fagaras, Bucharest | 450
? 140 + 99 + 211. These are the numbers on the roads of the map.
| Arad, Sibiu, Rimnicu Vilcea, Pitesti, Bucharest | 418
? 140 + 80 + 97 + 101. This path has more cities but it is shorter.
@ sp-rom path=A,S,R,P,B
! Optimal solution: Arad, Sibiu, Rimnicu Vilcea, Pitesti, Bucharest. Path cost = 418`),

ex('sp-vac', 'Vacuum world', 'Lecture 4, slides 23 and 24', r`Write the states, the actions and the transition model of the vacuum world. How many states are possible? What if there are n locations?`, r`
<b>States:</b> agent location and dirt location
<b>Actions:</b> Left (L), Right (R), Suck (S)
= 2\times 2\times 2=8\ \text{states}
? The robot is in A or B (2). Room A is dirty or clean (2). Room B is dirty or clean (2).
= n\times 2^n\ \text{states for } n \text{ locations}
? The robot has n places. Each of the n rooms is dirty or clean. So the state space grows exponentially.
<b>Transition model</b> (the state space graph of slide 24):
<figure>VACUUM</figure>
? The arrow shows the action. L in the left room and R in the right room change nothing, so the arrow comes back to the same state. S in a clean room also changes nothing.
The same graph as a table (the numbers are only names for the pictures):
|| State:1 | L:1 | R:1 | S:1
| 1 | 1 | 2 | 3
? In state 1 the robot is in A and both rooms are dirty. S cleans room A only, so we get state 3.
| 2 | 1 | 2 | 6
| 3 | 3 | 4 | 3
| 4 | 3 | 4 | 8
| 5 | 5 | 6 | 7
| 6 | 5 | 6 | 6
| 7 | 7 | 8 | 7
| 8 | 7 | 8 | 8
The goal is that both rooms are clean (the slide does not write a goal). A solution from state 1 is S, R, S:
% vac:A,dA,dB;1;start > vac:A,dB;3;after S
% vac:B,dB;4;after R > vac:B;8;after S;goal
! 2 rooms: 8 states. n rooms: $n\times 2^n$ states. Goal states: 7 and 8`.replace('VACUUM', VAC)),

ex('sp-8p', 'The 8-puzzle', 'Lecture 4, slide 25', r`Write the 8-puzzle as a search problem and show the states you can reach with one move from the start state.`, r`
% 724/5_6/831;Start state | _12/345/678;Goal state;;goal
<b>States:</b> locations of the tiles
<b>Actions:</b> move the blank left, right, up, down
<b>Path cost:</b> 1 per move
The states after one move:
% 724/_56/831;left;5 moved;t5 | 724/56_/831;right;6 moved;t6
% 7_4/526/831;up;2 moved;t2 | 724/536/8_1;down;3 moved;t3
? The blank is in the middle, so all four moves are possible. In a corner only two are possible.
= \frac{9!}{2}=181440\ \text{states}
? 9! is the number of ways to put 8 tiles and one blank in 9 places. Only half of them can be reached by moves (the reason for the half is not in your files).
! 8-puzzle: 181,440 states. 15-puzzle: about 10 trillion. 24-puzzle: about $10^{25}$`),

ex('sp-ttt', 'Tic-tac-toe', 'Lecture 4, slides 8 and 27', r`Write tic-tac-toe as [N, A, S, GD]. Draw the first moves.`, r`
<b>N:</b> all the different configurations of X and O that the game can have
<b>A:</b> legal moves, by placing an X or an O in an unused location
<b>S:</b> an empty board
<b>GD:</b> a board with three X in a row, column or diagonal
<div class="bos"><span class="bo"><svg viewBox="0 0 82 82" width="82" role="img" aria-label="Empty board"><rect class="bd" x="2" y="2" width="78" height="78" rx="8"/><path class="gl" d="M29,7v68M53,7v68M7,29h68M7,53h68"/></svg></span></div>
X has 9 possible first moves:
% x__/___/___;;;small | _x_/___/___;;;small | __x/___/___;;;small
% ___/x__/___;;;small | ___/_x_/___;;;best,small | ___/__x/___;;;small
% ___/___/x__;;;small | ___/___/_x_;;;small | ___/___/__x;;;small
X played in the middle. Now O has 8 possible moves:
% o__/_x_/___;;;small | _o_/_x_/___;;;small | __o/_x_/___;;;small
% ___/ox_/___;;;small | ___/_xo/___;;;small | ___/_x_/o__;;;small
% ___/_x_/_o_;;;small | ___/_x_/__o;;;small
? One place is used by X, so 8 places are left for O.
= 9!=362880\ \text{paths}
? 9 choices, then 8, then 7, until 1.
! The arcs are directed and there are no cycles, so the graph is a directed acyclic graph (DAG)
? A played X or O is never removed, so you can never go back to an old board.`),

ex('sp-tsp', 'Traveling salesperson', 'Lecture 4, slide 28', r`A salesperson has five cities to visit and then must return home. Write it as [N, A, S, GD] and find how many paths there are.`, r`
<b>N:</b> the 5 cities
<b>A:</b> the roads, each with a weight: the cost of traveling between the two cities
<b>S:</b> the home city
<b>GD:</b> an entire path that is a complete circuit with minimum cost
? Here the goal is a property of the path, not of one city.
@ sp-tsp cur=A path=A,B,C,D,E,A
? This is one possible circuit from home A. The slide has no drawing and no costs, so this is only an example.
= (n-1)!=(5-1)!=4!=24
? The home city is fixed. Only the order of the other 4 cities can change.
! $(n-1)!$ different paths. For 5 cities: 24 paths`),

ex('sp-robot', 'Robot motion planning', 'Lecture 4, slide 26', r`Write robot motion planning as a search problem.`, r`
<b>States:</b> real-valued joint parameters (angles, displacements)
<b>Actions:</b> continuous motions of the robot joints
<b>Goal state:</b> the configuration in which the object is grasped
! <b>Path cost:</b> time to execute, smoothness of the path, etc.
? Here the states and actions are continuous numbers, not a list like in the 8-puzzle.`),

ex('sp-car', 'Mechanical fault diagnosing', 'Lecture 4, slide 9', r`Show how finding a fault in a car is a search in a state space.`, r`
@ sp-car path=1,2,6,8,10
|| Node:1.3 | State:3 | Ask:3
| 1 | Start | What is the problem?
| 2 | Engine trouble | Does the car start?
| 3, 4 | Transmission, brakes | …
| 5 | Engine starts | …
| 6 | Engine won’t start | Will the engine turn over?
| 7 | Turn over | …
| 8 | Won’t turn over | Do the lights come on?
| 9 | Battery ok | 
| 10 | Battery dead | 
? Every answer takes you to a new state. The marked path is: engine trouble, no, no, no.
! The leaves are the diagnoses, for example "battery dead"`),

r`<h2>How search works</h2>
<div class="rule"><h3>Basic idea</h3><ul><li>Begin at the start state.</li><li><b>Expand</b> it: make a list of all its successor states.</li><li>Keep a <b>frontier</b>: the list of states that are not expanded yet.</li><li>At each step pick a state from the frontier and expand it.</li><li>Keep going until you reach a goal state.</li><li>Try to expand as few states as possible.</li></ul></div>
<div class="rule"><h3>Search tree (the “what if” tree)</h3><p>The root is the starting state. The children of a node are its successor states. A path is a sequence of actions. A solution is a path that ends in the goal state.</p><p><b>State:</b> a representation of the world.<br><b>Node:</b> a data structure in the search tree. It keeps a pointer to its parent and the path cost.</p></div>
<div class="how"><h3>Tree search algorithm</h3><ol><li>Initialize the frontier using the starting state.</li><li>While the frontier is not empty, choose a frontier node according to the search strategy and take it off the frontier.</li><li>If the node contains the goal state, return the solution.</li><li>Else expand the node and add its children to the frontier.</li></ol></div>
<div class="rule"><h3>Repeated states</h3><ul><li>When you expand a node, add its state to the <b>explored set</b>.</li><li>Never put an explored state on the frontier again.</li><li>If a state is already on the frontier with a <b>higher</b> path cost, replace it with the new node.</li></ul></div>`,

ex('sp-tree', 'Tree search on the Romania map', 'Lecture 4, slides 50 to 52', r`Start: Arad. Goal: Bucharest. Show the first steps of tree search.`, r`
@@ sp-romtree cur=A hide=S,T,Z,A2,F,O,R
|| Step:1.3 | Expand:2 | Frontier:5
| 0 | - | Arad ~ open=A hide=S,T,Z,A2,F,O,R
| 1 | Arad | Sibiu, Timisoara, Zerind ~ cur=A open=S,T,Z hide=A2,F,O,R
? These three cities have a road from Arad on the map.
| 2 | Sibiu | Arad, Fagaras, Oradea, Rimnicu Vilcea, Timisoara, Zerind ~ closed=A cur=S open=A2,F,O,R,T,Z
? Arad comes again because you can drive back. It is a repeated state. With an explored set, Arad is not added.
! The next node on the slide is Rimnicu Vilcea. The slides stop here
? The search strategy chooses the node. The small numbers on the slides (393 = 140 + 253) belong to the <a href="#best">best-first</a> lesson.`),

r`<h2>Data-driven or goal-driven</h2>
<div class="rule"><h3>The two directions</h3><p><b>Data-driven search (forward chaining):</b> start from the given data and go toward a goal.<br><b>Goal-driven search (backward chaining):</b> start from the goal and go back to the facts or data.</p>
<table class="tb"><thead><tr><th>Use data-driven if</th><th>Use goal-driven if</th></tr></thead><tbody>
<tr><td>The data are given in the problem</td><td>The goal is given, or easy to formulate</td></tr>
<tr><td>There are few ways to use the facts</td><td>Many rules can produce new facts</td></tr>
<tr><td>There are many possible goals</td><td>The data are not given, you must collect them</td></tr>
<tr><td>It is difficult to form a goal</td><td></td></tr></tbody></table></div>
<div class="rule"><h3>Heuristics</h3><ul><li>Humans do not search the entire state space. They try only what experience showed to be effective.</li><li>A <b>heuristic</b> is a strategy for selectively exploring the search space.</li><li>It uses knowledge about the problem and guides the search to where success is likely.</li><li>It does <b>not</b> guarantee an optimal solution, but it comes close most of the time.</li></ul></div>
<h2>Exercises of the lecture</h2>`,

pr('sp-e1', 'Planning agent and reflex agent', 'Lecture 4, slide 12', r`Describe briefly the difference between a planning agent and a reflex agent.`, r`
<b>Reflex agent:</b> it considers how the world is. It chooses the action from the current percept only. It does not consider the future consequences.
<b>Planning agent:</b> it considers how the world would be. It decides from the consequences of its actions. It needs a model of the world and a goal.
! Reflex: acts on now. Planning: thinks about the result first, then acts`),

pr('sp-e2', 'Examples of heuristics', 'Lecture 4, slide 12', r`Give examples of heuristics that human beings employ in any domain.`, r`
<b>Chess:</b> the player considers only a few alternative moves, not all of them.
<b>Medicine:</b> the physician evaluates only several possible diagnoses.
<b>Mathematics:</b> the mathematician chooses a strategy that worked before for a similar proof.
<b>Driving:</b> take the road that points toward the city you want.
? The first three persons are on slide 7. The driving example is not in your files. Any rule from experience is a correct answer.
! A heuristic is a rule from experience that makes the search smaller`),

pr('sp-e3', 'Königsberg bridges and the Euler tour', 'Lecture 4, slides 21 and 31', r`Describe using drawing the Königsberg problem “Euler tour”.`, r`
The city has 2 riverbanks and 2 islands. They are connected by 7 bridges.
<b>Problem:</b> can you walk through the city and cross every bridge exactly once?
Draw each piece of land as a node and each bridge as a line:
<figure>KONIG</figure>
? R1 and R2 are riverbank 1 and 2. I1 and I2 are island 1 and 2. The numbers 1 to 7 are the bridge numbers of the slide.
|| Node:2.6 | Bridges:3 | How many:2.2
| Riverbank 1 | 2, 3, 4 | 3 (odd)
| Riverbank 2 | 5, 6, 7 | 3 (odd)
| Island 1 | 1, 2, 3, 5, 6 | 5 (odd)
| Island 2 | 1, 4, 7 | 3 (odd)
Every time you enter a node you must leave it by another bridge. So bridges are used in pairs.
? Only the first and the last node of the walk may have an odd number of bridges. Here all four are odd. This rule is Euler’s answer. It is not written in your files.
! The walk is impossible. The Königsberg graph has no Euler tour`.replace('KONIG', KON)),

pr('sp-e4a', 'Cousin with a known ancestor', 'Lecture 4, slide 31, (a)', r`You have met a person who claims to be your distant cousin, with a common ancestor named John Doe. You would like to verify her claim. Is goal-driven or data-driven search preferable? Justify.`, r`
The goal is given in the problem: John Doe is an ancestor of you both.
Start from this claim and look for the facts that prove it: your parents, their parents, until John Doe. Then do the same for her.
@ sp-family path=G4,P2,You
? Every person has only 2 parents, but John Doe can have very many descendants. So going back from you, and then from her, has few branches.
The other data (parents, birth papers) are not given. You must collect them.
! Goal-driven search
? Slide 30: goal-driven is right if the goal is given and the data must be acquired by the problem solver.`),

pr('sp-e4b', 'Cousin with an unknown ancestor', 'Lecture 4, slide 31, (b)', r`Another person claims to be your distant cousin. He does not know the common ancestor’s name but knows that it was no more than eight generations back. You would like to either find this ancestor or determine that she did not exist. Which search is preferable? Justify.`, r`
No goal is given. We do not know the name of the ancestor.
There are many possible goals: any ancestor in the last 8 generations.
= 2^8=256\ \text{ancestors in generation } 8
? Every person has 2 parents, so each generation back has twice as many people.
Start from the known data (you and him), go back one generation at a time, and compare the two lists.
? The limit of 8 generations makes the search stop. If no name is in both lists, she did not exist.
! Data-driven search
? Slide 30: data-driven is right if there are many potential goals and it is difficult to form a goal.`),

pr('sp-e4c', 'Theorem prover', 'Lecture 4, slide 31, (c)', r`A theorem prover for plane geometry. Which search is preferable? Justify.`, r`
The goal is given: it is the theorem we want to prove.
There are many rules of geometry. From the start they produce a large number of facts, and most of them do not help.
Start from the theorem, and look for the rules that give it, until you reach known facts.
! Goal-driven search
? Slide 30: goal-driven is right if the goal is given and many rules produce new facts.`),

{ qz: 'tf', id: 'sp-tf', t: 'True or false', src: 'Lecture 4, extra practice', list: [
  ['A reflex agent considers the future consequences of its actions.', 0, 'A planning agent does. A reflex agent uses only the current percept.'],
  ['The optimal solution has the lowest path cost.', 1],
  ['In [N, A, S, GD], the letter A means the agent.', 0, 'A is the set of arcs between nodes.'],
  ['A heuristic always finds the optimal solution.', 0, 'It does not guarantee it, but it can come close most of the time.'],
  ['Data-driven search is also called forward chaining.', 1],
  ['The state space of tic-tac-toe has cycles.', 0, 'It is a directed acyclic graph.'],
  ['The frontier holds the states that are not expanded yet.', 1],
  ['If many goals are possible, goal-driven search is suggested.', 0, 'Data-driven search is suggested.']] },

{ qz: 'fill', id: 'd-space', def: 1, t: 'Definitions', src: 'Lecture 4, slides 10 to 35', list: [
  ['State space', 'The set of all states that can be reached from the initial state by any sequence of actions.'],
  ['State space graph', 'A graph where the nodes are the states and the links between the nodes are the actions.'],
  ['Exhaustive search', 'Searching the entire state space.'],
  ['Heuristics', 'Judgmental rules that limit the search to the parts of the state space that seem promising. They do not guarantee an optimal solution.'],
  ['Frontier', 'The list of states that are not expanded yet.'],
  ['Transition model', 'It says what state results from performing a given action in each state.'],
  ['Solution path', 'A path through the graph from a node in S to a node in GD.'],
  ['Data-driven search', 'Start from the given data and search toward a goal (forward chaining).'],
  ['Goal-driven search', 'Start from a goal state and search back to the facts or data (backward chaining).']] },
{ qz: 'fill', id: 'd-graph', def: 1, t: 'Graph words', src: 'Lecture 4, slides 20 and 31 (the slides explain only the word graph, the other meanings are not in your files)', list: [
  ['Graph', 'A set of nodes and links that connect them.'],
  ['Labeled graph', 'A graph with a name or a number on its nodes or links.'],
  ['Directed graph', 'A graph where the links have a direction (arrows).'],
  ['Path', 'A sequence of nodes where each node is linked to the next one.'],
  ['Rooted graph', 'A graph with one node (the root) that has a path to every other node.'],
  ['Tree', 'A graph where there is only one path between any two nodes. It has no cycles.'],
  ['Parent and child', 'If a link goes from A to B, then A is the parent and B is the child.'],
  ['Sibling', 'Nodes that have the same parent.'],
  ['Ancestor', 'Any node on the path from the root to this node: the parent, its parent, and so on.'],
  ['Descendant', 'Any node below this node: its children, their children, and so on.']] },
] });

/* ---------- lesson 2: backtracking ---------- */
const fit = t => t.replace(/\[[A-Z]{3,}\](?= [|~])/g, '<span style="font-size:clamp(11px,3.05vw,1em)">$&</span>');  // long lists stay on one line on a phone
LESSONS.push({ id: 'back', t: 'Backtracking', src: 'Lecture 4, Sheet 4', body: [
r`<p class="lead">Backtracking goes down one path. If the path is dead, it goes back to the last node that still has a child to try.</p>
<div class="rule"><h3>What it does</h3><p>“Backtracking is a technique for systematically trying all paths through a state space.” It begins at the start state and follows a path until:</p><ul><li>it finds a <b>goal</b>: quit and return the solution path, or</li><li>it finds a <b>dead end</b>: go back to the most recent unexamined node and continue there.</li></ul></div>
<figure data-draw="bk-55 path=n1,n9,n10,n11 closed=n2,n3,n4,n5,n6,n7,n8 off=o1,o2,o3,o4"></figure><p>This is the tree of slide 55. The numbers show the order of the visits. The empty nodes are never visited, because the goal is found first.</p>
<div class="rule"><h3>The four columns</h3><table class="tb"><tbody>
<tr><td><b>CS</b></td><td>Current State</td><td>the state we look at now</td></tr>
<tr><td><b>SL</b></td><td>State List</td><td>the states in the current path. At the goal, SL is the solution path</td></tr>
<tr><td><b>NSL</b></td><td>New State List</td><td>the nodes waiting for evaluation</td></tr>
<tr><td><b>DE</b></td><td>Dead Ends</td><td>the states whose descendants have no goal</td></tr></tbody></table></div>
<div class="how"><h3>How to solve</h3><ol>
<li>First row: CS = start, SL = [start], NSL = [start], DE = [ ].</li>
<li>If CS is the goal, stop. SL is the path.</li>
<li>Look at the children of CS. Leave out every node that is already in SL, NSL or DE.</li>
<li><b>Children are left:</b> write them at the front of NSL. The new CS is the first in NSL. Write it at the front of SL. This row gets a number.</li>
<li><b>No children are left (dead end):</b> write CS at the front of DE. Delete it from SL and from NSL. The new CS is the first in NSL. This row gets no number.</li>
<li>If the new CS is also the first in SL, all its children failed. Do step 5 again.</li>
<li>If it is not, write it at the front of SL. This row gets a number.</li>
<li>If NSL becomes empty, there is no solution (FAIL).</li></ol></div>
<div class="warn"><b>Careful.</b> A new node goes to the <b>front</b> (left) of every list. The nodes of SL stay in NSL until they are dead. Read SL from right to left to get the path from the start.</div>
<div class="rule"><h3>The algorithm (slide 58)</h3><p>SL := [Start]; NSL := [Start]; DE := [ ]; CS := Start</p><p><b>while</b> NSL is not empty <b>do</b></p><ul><li><b>if</b> CS = goal <b>then</b> return (SL)</li><li><b>if</b> CS has no children (do not count nodes already on DE, SL and NSL) <b>then</b><ul><li><b>while</b> SL is not empty and CS = the first element of SL <b>do</b><ul><li>add CS to DE</li><li>remove the first element from SL</li><li>remove the first element from NSL</li><li>CS := first element of NSL</li></ul></li><li>add CS to SL</li></ul></li><li><b>else</b><ul><li>place the children of CS on NSL (except nodes on DE, SL or NSL)</li><li>CS := first element of NSL</li><li>add CS to SL</li></ul></li></ul><p>return FAIL</p><p>The first line is corrected here. See the mistakes in the files.</p></div>`,

ex('bk-57', 'Backtrack search on the graph of the lecture', 'Lecture 4, slide 57', r`Apply the backtrack search algorithm on the following graph, where the start state is A and the desired goal state is G. Show the successive values of SL, NSL, DE, and the traversed path.`, fit(r`
@@ bk-g cur=A
|| <span style="font-size:clamp(9.5px,2.65vw,.85em)">Iteration #</span>:1.62 | CS:.83 | SL:1.47 | NSL:2.35 | DE:1.86
| 0 | A | [A] | [A] | [ ] ~ cur=A
| 1 | B | [BA] | [BCDA] | [ ] ~ cur=B open=C,D path=A,B
? B, C, D are the children of A. They go to the front of NSL. B is first, so it is the new CS.
| 2 | E | [EBA] | [EFBCDA] | [ ] ~ cur=E open=F,C,D path=A,B,E
| 3 | H | [HEBA] | [HIEFBCDA] | [ ] ~ cur=H open=I,F,C,D path=A,B,E,H
|  | I | [EBA] | [IEFBCDA] | [H] ~ cur=I open=F,C,D closed=H path=A,B,E
? H has no children, so it is a dead end. H goes to DE and is deleted from SL and NSL. Now I is first in NSL.
| 4 | I | [IEBA] | [IEFBCDA] | [H] ~ cur=I open=F,C,D closed=H path=A,B,E,I
? I is not the first in SL (E is). So I is a new node, and it is added to SL.
|  | E | [EBA] | [EFBCDA] | [IH] ~ cur=E open=F,C,D closed=I,H path=A,B,E
|  | F | [BA] | [FBCDA] | [EIH] ~ cur=F open=C,D closed=E,I,H path=A,B
? E came back as CS and it is the first in SL. Its children H and I are both in DE, so E is dead too.
| 5 | F | [FBA] | [FBCDA] | [EIH] ~ cur=F open=C,D closed=E,I,H path=A,B,F
| 6 | J | [JFBA] | [JFBCDA] | [EIH] ~ cur=J open=C,D closed=E,I,H path=A,B,F,J
|  | F | [FBA] | [FBCDA] | [JEIH] ~ cur=F open=C,D closed=J,E,I,H path=A,B,F
|  | B | [BA] | [BCDA] | [FJEIH] ~ cur=B open=C,D closed=F,J,E,I,H path=A,B
|  | C | [A] | [CDA] | [BFJEIH] ~ cur=C open=D closed=B,F,J,E,I,H
? J is dead, then F, then B. All of B’s children failed. The next node in NSL is C.
| 7 | C | [CA] | [CDA] | [BFJEIH] ~ cur=C open=D closed=B,F,J,E,I,H path=A,C
| 8 | G | [GCA] | [GCDA] | [BFJEIH] ~ cur=G open=D closed=B,F,J,E,I,H path=A,C,G
? The children of C are F and G. F is in DE, so only G is added.
| 9 | G | goal, Path = [GCA] | | ~ cur=G open=D closed=B,F,J,E,I,H path=A,C,G
! G is the goal, Path = [GCA], so the path is A → C → G`)),

r`<div class="rule"><h3>Backtracking and depth-first search</h3><p>Sheet 3 uses the same graph for <a href="#blind">DFS</a>. Both visit the nodes in the same order: A, B, E, H, I, F, J, C, G.</p><table class="tb"><thead><tr><th>Backtracking</th><th>DFS in Sheet 3</th></tr></thead><tbody><tr><td>Columns CS, SL, NSL, DE</td><td>Columns X, open, closed</td></tr><tr><td>SL holds the current path</td><td>No list holds the path</td></tr><tr><td>NSL still holds the nodes of the path</td><td>open holds only the waiting nodes</td></tr></tbody></table></div>`,

pr('s4-3', 'Constraint satisfaction problem', 'Sheet 4, Q3', r`$A=\{1,2,3\}$, $B=\{1,2,3\}$, $C=\{1,2,3\}$.<br>Constraints: $A>B$, $B\ne C$, $A\ne C$.<br>Solve this constraint satisfaction problem using the suitable algorithm.<br><small>There is no lecture about constraint satisfaction in your files. The answer uses backtracking from Lecture 4.</small>`, r`
<b>Suitable algorithm:</b> backtracking. Give a value to A, then B, then C. If a constraint is broken, go back and try the next value.
? Values are tried in the order 1, 2, 3 (our choice, the sheet gives no order). A constraint is checked when both of its letters have a value.
@@ bk-csp cur=s hide=A1,A2
|| A:1 | B:1 | C:1 | Check:4
| 1 | 1 | - | A > B is broken ~ path=s,A1 cut=A1-B11 hide=B12,B13,A2
| 1 | 2 | - | A > B is broken ~ path=s,A1 cut=A1-B11,A1-B12 hide=B13,A2
| 1 | 3 | - | A > B is broken, go back to A ~ cut=s-A1,A1-B11,A1-B12,A1-B13 hide=A2
? B has no more values. No number in the list is smaller than 1, so A = 1 is a dead end.
| 2 | 1 | 1 | B ≠ C is broken ~ path=s,A2,B21 cut=s-A1,A1-B11,A1-B12,A1-B13,B21-C1 hide=C2,C3
? A = 2 and B = 1 is allowed because 2 > 1. So we go down to C.
| 2 | 1 | 2 | A ≠ C is broken ~ path=s,A2,B21 cut=s-A1,A1-B11,A1-B12,A1-B13,B21-C1,B21-C2 hide=C3
| 2 | 1 | 3 | all constraints are true ~ path=s,A2,B21,C3 cut=s-A1,A1-B11,A1-B12,A1-B13,B21-C1,B21-C2
! A = 2, B = 1, C = 3
If the question asks for <b>all</b> solutions, continue. With A = 2, the values B = 2 and B = 3 break A > B. Then try A = 3:
@ bk-csp3 cut=B1-C1,B1-C3,B2-D2,B2-D3,A3-B3
? The word under a cut node is the constraint that is broken.
|| A | B | C
| 2 | 1 | 3
| 3 | 1 | 2
| 3 | 2 | 1
! All solutions (A, B, C): (2, 1, 3), (3, 1, 2), (3, 2, 1)
? Quick check (this method is not in your files): A > B means that A cannot be 1 and B cannot be 3. So A is 2 or 3, and B is 1 or 2.`),

r`<h2>Exercises of the lecture</h2><p>For each problem the doctor asks four things: a representation of the state, the initial and final states, the operators with their conditions, and the first two levels of the graph.</p>`,

pr('bk-mc', 'Missionaries and cannibals', 'Lecture 4, slides 59 and 60, Problem 1', r`Three cannibals and three missionaries come to a crocodile infested river. There is a boat on their side that can be used by either one or two persons. If cannibals outnumber the missionaries at any time, the cannibals eat the missionaries. How can they use the boat to cross the river so that all missionaries survive? Formalize the problem in terms of state-space search.`, r`
<b>1. State:</b> [M, C, B]
? M = missionaries on the start side. C = cannibals on the start side. B = 1 if the boat is on the start side, 0 if not. The other side is what is left from 3 and 3.
<b>2. Initial state:</b> [3, 3, 1]
<b>Final state:</b> [0, 0, 0]
<b>3. Operators:</b> the boat takes M, MM, C, CC or MC to the other side.
? One or two persons can use the boat, so there are only these 5 choices.
<b>Conditions:</b> the persons must be on the side of the boat. On each side the missionaries are 0, or not fewer than the cannibals.
<b>4. First two levels</b> (331 means [3, 3, 1]):
@ bk-mc2 cut=s-a,s-b
? If M or MM crosses (230 and 130), more cannibals than missionaries are left on the start side. These two are cut. From 310 one C comes back, and from 220 one M comes back. Both give the same state 321. From 320 the only move goes back to 331, so it has no new child.
<b>Solution</b>, 11 crossings:
@@ bk-mc cur=a
|| #:1 | Boat:2 | Start side:2.6 | Other side:2.6 | State:1.6
| 0 | - | MMM CCC | - | 331 ~ cur=a
| 1 | CC → | MMM C | CC | 310 ~ cur=b path=a,b
| 2 | ← C | MMM CC | C | 321 ~ cur=c path=a,b,c
? Somebody must bring the boat back. One C is enough.
| 3 | CC → | MMM | CCC | 300 ~ cur=d path=a,b,c,d
| 4 | ← C | MMM C | CC | 311 ~ cur=e path=a,b,c,d,e
| 5 | MM → | M C | MM CC | 110 ~ cur=f path=a,b,c,d,e,f
| 6 | ← MC | MM CC | M C | 221 ~ cur=g path=a,b,c,d,e,f,g
? This is the difficult step. One M and one C come back together, so both sides stay equal and safe.
| 7 | MM → | CC | MMM C | 020 ~ cur=h path=a,b,c,d,e,f,g,h
| 8 | ← C | CCC | MMM | 031 ~ cur=i path=a,b,c,d,e,f,g,h,i
? All missionaries are across. Now only cannibals use the boat.
| 9 | CC → | C | MMM CC | 010 ~ cur=j path=a,b,c,d,e,f,g,h,i,j
| 10 | ← C | CC | MMM C | 021 ~ cur=k path=a,b,c,d,e,f,g,h,i,j,k
| 11 | CC → | - | MMM CCC | 000 ~ cur=l path=a,b,c,d,e,f,g,h,i,j,k,l
! Everybody crosses in 11 crossings, and no missionary is eaten
? There are 4 shortest solutions. The first step can be MC, and step 10 can bring back M. All have 11 crossings.`),

pr('bk-farm', 'Farmer, dog, rabbit and lettuce', 'Lecture 4, slides 59 and 60, Problem 2', r`A farmer with his dog, rabbit and lettuce come to the east side of a river they wish to cross. There is a boat at the river’s edge, but only the farmer can row. The boat can only hold two things (including the rower) at any one time. If the dog is ever left alone with the rabbit, the dog will eat it. If the rabbit is ever left alone with the lettuce, the rabbit will eat it. How can the farmer get across the river so that all four arrive safely on the other side?`, r`
<b>1. State:</b> [F, D, R, L]
? Farmer, Dog, Rabbit, Lettuce. Each one is E (east) or W (west).
<b>2. Initial state:</b> [E, E, E, E]
<b>Final state:</b> [W, W, W, W]
<b>3. Operators:</b> the farmer crosses alone (F), with the dog (D), with the rabbit (R) or with the lettuce (L).
<b>Conditions:</b> the thing he takes must be on his side. After the crossing, D and R are not together without F, and R and L are not together without F.
<b>4. First two levels:</b>
@ bk-farm2 cut=s-x,s-y,s-z
? Only R is safe first. Taking D leaves R with L. Taking L leaves D with R. Crossing alone leaves D, R and L together. In the second level F comes back alone.
<b>Solution</b>, 7 crossings:
@@ bk-farm cur=a
|| #:1 | Boat:2 | East:2.2 | West:2.2 | State:2.6
| 0 | - | F D R L | - | EEEE ~ cur=a
| 1 | F, R → | D L | F R | WEWE ~ cur=b path=a,b
| 2 | ← F | F D L | R | EEWE ~ cur=c path=a,b,c
| 3 | F, D → | L | F D R | WWWE ~ cur=d path=a,b,c,d
| 4 | ← F, R | F R L | D | EWEE ~ cur=e path=a,b,c,d,e
? He brings the rabbit back. If he leaves it in the west, the dog eats it.
| 5 | F, L → | R | F D L | WWEW ~ cur=f path=a,b,c,d,e,f
| 6 | ← F | F R | D L | EWEW ~ cur=g path=a,b,c,d,e,f,g
? The dog does not eat lettuce, so D and L can stay together.
| 7 | F, R → | - | F D R L | WWWW ~ cur=h path=a,b,c,d,e,f,g,h
! Rabbit over, back alone, dog over, rabbit back, lettuce over, back alone, rabbit over
? There is one more solution with 7 crossings: take the lettuce in step 3 and the dog in step 5 (nodes 9 and 10 in the drawing).`),

{ qz: 'tf', id: 'bk-tf', t: 'True or false', src: 'Lecture 4, extra practice', list: [
  ['SL holds the states of the current path.', 1],
  ['NSL holds the dead ends.', 0, 'NSL holds the nodes waiting for evaluation. DE holds the dead ends.'],
  ['When the goal is found, SL contains the solution path.', 1],
  ['A node that is not the goal and has no children goes to DE.', 1],
  ['A child that is already in DE is added to NSL again.', 0, 'Nodes in SL, NSL or DE are not added.'],
  ['At a dead end, CS is deleted from SL and from NSL.', 1]] },
{ qz: 'fill', id: 'd-back', def: 1, t: 'Definitions', src: 'Lecture 4, slides 54 to 56', list: [
  ['Backtracking', 'A technique for systematically trying all paths through a state space.'],
  ['Dead end', 'A state whose descendants do not contain a goal node.'],
  ['State List (SL)', 'The states in the current path being tried. If the goal is found, it contains the solution path.'],
  ['New State List (NSL)', 'The nodes waiting for evaluation.'],
  ['Dead Ends (DE)', 'The states whose descendants have failed to contain a goal node.'],
  ['Current State (CS)', 'The state currently under consideration.']] },
{ gen: 'backtrack', t: 'Backtracking, new graph' },
] });

/* ---------- revision sheet and mistakes in the files ---------- */
FORMULAS.push(['space', 'Search problems', r`<p><b>Components:</b> initial state, actions, transition model, goal state, path cost.</p><p><b>State space:</b> [N, A, S, GD] = nodes, arcs, start states, goal states.</p><p><b>Sizes:</b> vacuum world $n\times 2^n$ (2 rooms: 8). 8-puzzle $\frac{9!}{2}=181440$. Tic-tac-toe $9!$ paths. Traveling salesperson $(n-1)!$ paths.</p><p><b>Data-driven</b> (forward): data given, many goals, hard to form a goal.<br><b>Goal-driven</b> (backward): goal given, many rules, data not given.</p><p><b>Repeated states:</b> keep an explored set. Replace a frontier node if the new path is cheaper.</p>`]);
FORMULAS.push(['back', 'Backtracking', r`<p><b>CS</b> current state, <b>SL</b> current path, <b>NSL</b> waiting nodes, <b>DE</b> dead ends.</p><p><b>Start:</b> CS = A, SL = [A], NSL = [A], DE = [ ].</p><p><b>New children:</b> put them at the front of NSL. CS = first of NSL. Add CS to the front of SL.</p><p><b>No new children:</b> CS goes to DE, delete it from SL and NSL, CS = first of NSL. If CS is the first of SL too, repeat.</p><p><b>Goal:</b> SL is the path, read from right to left.</p>`]);
FIXES.push(
  ['back', 'Lecture 4, slide 58', r`DE := Start`, r`DE := [ ]. The table on slide 57 starts with an empty DE.`],
  ['back', 'Lecture 4, slide 58', r`The first line gives no value to CS`, r`Add CS := Start. The algorithm tests CS in its first step, and row 0 of the table has CS = A.`],
  ['back', 'Lecture 4, slide 57', r`Show the successive values of SE, NSL, DE`, r`SL, NSL, DE. The table has the column SL.`]);
}
