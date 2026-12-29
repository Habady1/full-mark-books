/* Real final exams of AI 1, every question solved. The papers are in ../exams/.
   XQ = the questions (same line format as the lessons, les = the lesson it belongs to). EXAMS = the papers: q is a list of [title, page, [label, question], …]. */
const XQ = [];
const xq = (id, les, t, q, sol, fig) => XQ.push({ k: 'pr', id, les, t, q, sol, fig, src: 'Final exam' });

/* ---------- January 2025 ---------- */
graph('x25a', { n: { J: [.95, 0], G: [3.1, 0], E: [2.3, .75], B: [1.55, 1.6], F: [2.85, 1.6], H: [4.1, 1.15], C: [.2, 2.75], A: [1.55, 2.75], D: [2.85, 2.75] },
  e: ['J>G 4', 'H>G 3', 'B>E 2', 'B>F 3', 'F>D 2', 'D>H 4', 'A>B 2', 'A>C 3', 'A>D 4', 'C>J 7'], goal: 'G' });
tree('x25at', 'A(2=B(2=E,3=F(2=D2:D(4=H2:H(3=G2:G)))),3=C(7=J(4=G1:G)),4=D(4=H(3=G)))', { goal: 'G,G1,G2', dir: 1 });
xq('x25-1', 'ucs', 'Graph, tree and best path', r`The start is A and the goal is G. (a) Redraw the graph as a tree. (b) What are the possible paths from A to G? (c) What is the optimal path according to cost?`, r`
<b>(a) The tree</b>
@ x25at
? Start from A. Under every node draw the nodes that its arrows go to.<br>D is drawn two times, because you can reach it from A and from F. In a tree every node has one parent, so it is copied with what is under it.
<b>(b) The possible paths</b>
? Follow every branch that ends at G and add the costs.
|| Path:2.2 | Cost:1.6
| A → C → J → G | 3 + 7 + 4 = 14 ~ path=A,C,J,G1
| A → D → H → G | 4 + 4 + 3 = 11 ~ path=A,D,H,G
| A → B → F → D → H → G | 2 + 3 + 2 + 4 + 3 = 14 ~ path=A,B,F,D2,H2,G2
? E has no arrow going out, so A → B → E stops there. It is not a path to G.
<b>(c) The optimal path</b>
? It is the one with the smallest cost.
! A → D → H → G, cost 11
+++ See the path on the tree
@ x25at path=A,D,H,G`, 'x25a');
graph('x25b', { n: { S: [0, 1.35, 'S', ''], A: [1.2, 0], B: [.9, 2.7], C: [2.8, .75], D: [2.45, 2.15], G: [4.6, .35] }, e: ['S>A 2', 'S>B 3', 'S>D 5', 'A>C 4', 'B>D 4', 'C>G 2', 'C>D 1', 'D>G 5'], goal: 'G' });
xq('x25-2', 'ucs', 'Priority queue, least cost first', r`Trace the path from the start node to the goal node (G). Use a priority queue (least cost first). Pop the element with the least cost. If two elements have the same cost, use alphabetic order. (S is the start node.)`, r`
@@ x25b
|| Step:.6 | Expanded node:1.1 | Nodes List:2 | Closed list:1.7
| 0 | start | (S0) | - ~ open=S note=S:0
| 1 | S | (A2, B3, D5) | S ~ cur=S open=A,B,D note=S:0,A:2,B:3,D:5
? 2, 3 and 5 are the costs on the arrows from S. The smallest is first.
| 2 | A | (B3, D5, C6) | S, A ~ cur=A open=B,D,C closed=S note=S:0,A:2,B:3,D:5,C:6
? C: 2 + 4 = 6.
| 3 | B | (D5, C6) | S, A, B ~ cur=B open=D,C closed=S,A note=S:0,A:2,B:3,D:5,C:6
? D from B: 3 + 4 = 7. This is more than 5, so D5 stays.
| 4 | D | (C6, G10) | S, A, B, D ~ cur=D open=C,G closed=S,A,B note=S:0,A:2,B:3,D:5,C:6,G:10
? G: 5 + 5 = 10. Do not stop yet. G is in the list, but it is not first.
| 5 | C | (G8) | S, A, B, D, C ~ cur=C open=G closed=S,A,B,D note=S:0,A:2,B:3,D:5,C:6,G:8
? G from C: 6 + 2 = 8, less than 10, so G8 takes its place.<br>D from C: 6 + 1 = 7, but D is already closed.
| 6 | G | G is the goal, stop | S, A, B, D, C, G ~ cur=G closed=S,A,B,D,C path=S,A,C,G note=S:0,A:2,B:3,D:5,C:6,G:8
! Path: start → A → C → G, cost 8
? Go back from G: 8 came from C, 6 came from A, and 2 came from S.`, 'x25b');
xq('x25-3a', 'peas', 'The letters of PEAS', r`In the context of PEAS, what does each character { P, E, A, S } stand for?`, r`
|| Letter:.7 | It stands for:3
| P | Performance measure
| E | Environment
| A | Actuators
| S | Sensors
! Performance measure, Environment, Actuators, Sensors`);
xq('x25-3b', 'peas', 'PEAS of a self-driving car', r`Specify the PEAS framework for an intelligent self-driving car agent.`, r`
|| PEAS:5 | Self-driving car:7
| Perfor&shy;mance measure | Safe, fast, legal, comfortable trip
? This is what makes a trip good. It is not only “arrive”.
| Environ&shy;ment | Roads, other traffic, pedestrians
| Actuators | Steering wheel, accelerator, brake, signal, horn
? All of these do something to the car or to the people around it.
| Sensors | Cameras, LIDAR, speedometer, GPS, odometer, engine sensors
? All of these bring information in.
! The table is the answer. It is the taxi of Lecture 2 without the customers.`);
XQ.push({ qz: 'mc', id: 'x25-3c', t: 'Choose', src: 'Final exam', list: [[r`We can improve the performance of agents with the help of:`, ['Learning', 'Perceiving', 'Observing', 'None of these'], 0, 'An agent that learns gets better from its experience. Perceiving only brings information in.']] });
graph('x25c', { n: { S: [2.7, 0], A: [1.4, 1.35], B: [2.7, 1.35], C: [4, 1.35], D: [.2, 2.7], E: [1.4, 2.7], G: [2.7, 2.7], F: [4, 2.7], H: [.2, 4] }, e: ['S>A 5', 'S>B 2', 'S>C 4', 'A>D 9', 'A>E 4', 'B>G 6', 'C>F 2', 'E>G 6', 'F>G 1', 'D>H 7'], goal: 'G' });
xq('x25-4', 'limits', 'Iterative deepening', r`Use the iterative search algorithm to reach from the start node S to the goal node G. Show the contents of the frontier in each step.`, r`
<b>k = 0</b>
? This is iterative deepening: depth-first with cutoff $k=0$, then $k=1$, then $k=2$, until the goal is found. Every time it starts again from S.
|| Node taken:1.2 | FRINGE:2
| - | (S)
| S | ( ) Cutoff
? S is at depth 0 and the cutoff is 0. So S is tested, but its children are not added.
<b>k = 1</b>
@@ x25c open=S off=D,E,G,F,H
|| Node taken:1.2 | FRINGE:2
| - | (S) ~ open=S off=D,E,G,F,H
| S | (A, B, C) ~ cur=S open=A,B,C off=D,E,G,F,H
| A | (B, C) ~ cur=A open=B,C closed=S off=D,E,G,F,H
? A is at depth 1, the cutoff. Test it, but do not add its children.
| B | (C) ~ cur=B open=C closed=S,A off=D,E,G,F,H
| C | ( ) Cutoff ~ cur=C closed=S,A,B off=D,E,G,F,H
<b>k = 2</b>
@@ x25c open=S off=H
|| Node taken:1.2 | FRINGE:2
| - | (S) ~ open=S off=H
| S | (A, B, C) ~ cur=S open=A,B,C off=H
| A | (D, E, B, C) ~ cur=A open=D,E,B,C closed=S off=H
? The children of A go to the <b>front</b>, because this is depth-first.
| D | (E, B, C) ~ cur=D open=E,B,C closed=S,A off=H
? D is at depth 2, the cutoff. So H is not added.
| E | (B, C) ~ cur=E open=B,C closed=S,A,D off=H
? E also has an arrow to G, but E is at the cutoff. So this G is not added.
| B | (G, C) ~ cur=B open=G,C closed=S,A,D,E off=H
| G | Solution ~ cur=G open=C closed=S,A,D,E,B off=H path=S,B,G
! Path: S → B → G, found at k = 2
? The costs on the arrows are not used here. S → B → G costs 2 + 6 = 8. The cheapest path is S → C → F → G = 7, but only uniform cost looks for it.`, 'x25c');
graph('x25d', { n: { A: [0, 0], C: [0, 1.4], B: [1.6, 1.4], D: [1.6, 2.8], G: [3.2, 2.8] }, e: ['A>C 1', 'A>B 3', 'C>B 1', 'C>D 3', 'B>D 1', 'B>G 3', 'D>G 1'], goal: 'G' });
xq('x25-5', 'blind', 'Frontiers of DFS and BFS', r`For each of the following algorithms, show the sequence of frontiers and give the path found (start C and goal G): (a) Depth-first search, (b) Breadth-first search.`, r`
<b>(a) Depth-first search</b>
? New nodes go to the front. A is not used, because no arrow goes to it from C.
@@ x25d off=A
|| Node taken:1.2 | FRINGE:2
| - | (C) ~ open=C off=A
| C | (B, D) ~ cur=C open=B,D off=A
| B | (G, D) ~ cur=B open=G,D closed=C off=A
? B goes to D and G. D is already in the FRINGE, so add only G, at the front.
| G | Goal ~ cur=G open=D closed=C,B off=A path=C,B,G
! DFS path: C → B → G
<b>(b) Breadth-first search</b>
? New nodes go to the end.
@@ x25d off=A
|| Node taken:1.2 | FRINGE:2
| - | (C) ~ open=C off=A
| C | (B, D) ~ cur=C open=B,D off=A
| B | (D, G) ~ cur=B open=D,G closed=C off=A
? D is already in the FRINGE, so add only G, at the end.
| D | (G) ~ cur=D open=G closed=C,B off=A
? D goes to G, and G is already in the FRINGE.
| G | Goal ~ cur=G closed=C,B,D off=A path=C,B,G
! BFS path: C → B → G
? The path is the same, because B added G in both of them. Only the order of the FRINGE is different.`, 'x25d');
tree('x25e', 'a:123/8_4/765#3(l:123/_84/765#4,u:1_3/824/765#4,r:123/84_/765#3,d:123/864/7_5#2(d1:123/864/_75#3,d2:123/864/75_#1(goal:123/86_/754#0)))', { boards: 1, goal: 'goal' });
xq('x25-6', 'puzzle', '8-puzzle, state search graph', r`Consider the start and goal state space of the following 8 puzzle. What is the state search graph to get the goal?<figure data-board="123/8_4/765;Start | 123/86_/754;Goal"></figure>`, r`
h = number of misplaced tiles
@ x25e path=a,d,d2,goal
? Draw one tree. The number under every board is h. Mark the path to the goal, here it is green.
! The goal is reached in 3 moves: 6 up, 5 left, 4 down
? The question does not ask for h. It only shows which board to open next, so you do not draw all the boards.
+++ How to draw it, step by step
<b>Step 1.</b> Draw the start board.
@ x25e show=a
? Compare it with the goal. 4, 5 and 6 are not in their place, so h = 3.
<b>Step 2.</b> The empty square touches 8, 2, 4 and 6. Slide each one into it. Draw the four new boards below.
@ x25e show=a,l,u,r,d new=l,u,r,d best=d
? The board where 6 went up has 6 in its place. Only 4 and 5 are left, so h = 2. This is the smallest.
<b>Step 3.</b> Go on from the board with 2. Now 7 or 5 can move.
@ x25e show=a,l,u,r,d,d1,d2 new=d1,d2 best=d2
? 6 can also go back down, but that is the start again. Leave it out.
<b>Step 4.</b> Go on from the board with 1. Move 4 down.
@ x25e new=goal path=a,d,d2,goal
? h = 0: every tile is in its place. This is the goal, so stop.`);

/* ---------- January 2024: the paper has no answers on it, these are worked out here ---------- */
const NF = ' <small>Not in your lecture files.</small>';
XQ.push({ qz: 'mc', id: 'x24-1', t: 'Choose the correct answer', src: 'Final exam', list: [
  [r`… is the field of study that gives the computer the ability to learn without being explicitly programmed.`, ['Artificial intelligence', 'Machine learning', 'Supervised learning', 'Unsupervised learning'], 1, 'This is the definition of machine learning.'],
  [r`What is the main task of inference when we deal with an AI problem?`, ['Estimating the parameters of the model', 'Answering question about the model', 'Identifying what complexity do we need to keep', 'All of the above'], 1, 'Modeling builds the model, learning finds its parameters, inference asks it questions.' + NF],
  [r`Which Machine learning techniques can be categorized into:`, ['Supervised learning and unsupervised learning', 'Reinforcement learning, supervised learning, unsupervised learning', 'Modeling, Learning, and Inference', 'None of the above'], 1, 'There are three types of machine learning. The first choice leaves out reinforcement.'],
  [r`… is generally known as an entity that perceives and acts.`, ['Agent', 'Sensor', 'Machine learning', 'Self-driving Car'], 0, 'It perceives with sensors and acts with actuators.'],
  [r`… is about exploring the environment with an agent that aims to maximize its defined reward.`, ['Self-supervised learning', 'Supervised learning', 'Unsupervised learning', 'Reinforcement learning'], 3, 'The word reward always means reinforcement learning.'],
  [r`What is key challenge in modeling an AI problem?`, ['Identifying what complexity do we need to keep', 'Estimating the parameters of the model', 'Answering question about the model', 'All of the above'], 0, 'A model is simpler than the real world. You choose what to keep. Parameters are learning, and answering is inference.' + NF],
  [r`… is this process of turning an abstract model family that we can easily write down into a concrete model of the world that we can query. It essentially needs data.`, ['Inference', 'Modeling', 'Learning', 'None of the above'], 2, 'The key words are “needs data”. Data gives the parameters.' + NF],
  [r`… is an example of a larger problem known as the “alignment problem”`, ['Reward hacking', 'Machine learning', 'Inverse reinforcement learning', 'Inference'], 0, 'The agent gets a high reward in a way that we did not want.' + NF],
  [r`… refers to machine learning using multiple layers of simple, adjustable computing elements.`, ['Reward hacking', 'Machine learning', 'Deep learning', 'Alignment problem'], 2, 'The key words are “multiple layers”.'],
  [r`… is the process of approximating real-world problems using formal mathematical objects, such as graphs.`, ['Inference', 'Modeling', 'Learning', 'None of the above'], 1, 'Real world to mathematics is modeling.' + NF],
  [r`… refers to the potential discrepancy between what we ask our algorithms to optimize and what we actually want them to do for us.`, ['Machine learning', 'Inference', 'Alignment problem', 'Modeling'], 2, 'What we ask and what we want are not aligned.' + NF],
  [r`Which of the following games can be considered variable-based AI models?`, ['Chess', 'Pac-man', 'Sudoku', 'Both Chess & Pac-Man'], 2, 'In Sudoku every empty square is a variable, and the rules are constraints. Chess and Pac-man are states with moves.' + NF],
  [r`Which of the following is a hardware tuned for AI applications?`, ['GPU', 'TPU', 'WSE', 'All of the above'], 3, 'GPU: graphics processing unit. TPU: tensor processing unit. WSE: wafer scale engine.' + NF],
  [r`AI can be viewed as …`, ['AGI (Artificial General Intelligence)', 'Augmented Intelligence', 'Both AGI & Augmented Intelligence', 'None of the above'], 2, 'One view: a machine that can do everything a person can. The other view: a machine that helps people.' + NF],
  [r`In BFS, the fringe is implemented as …`, ['stack', 'queue', 'dictionary', 'tuple'], 1, 'First in, first out. DFS uses a stack.'],
  [r`Which of the following is considered distance measure between cities:`, ['Cross-entropy', 'Manhattan', 'Euclidean', '(b) and (c)'], 3, 'Euclidean is the straight line. Manhattan is along the streets, horizontal plus vertical.' + NF],
  [r`A search problem contains …`, ['state space', 'successor function', 'start state', 'All of the above'], 3, 'It also has a goal test.'],
  [r`Which of the following contains nodes and edges?`, ['Graph', 'Dictionary', 'Tuple', 'List'], 0, 'The nodes are the states and the edges are the moves.'],
  [r`Which of the following algorithms finds an optimal solution in uninformed search problem?`, ['DFS', 'BFS', 'Iterative deepening', 'Greedy search'], 1, 'BFS finds the shortest solution when every step has the same cost. Careful: iterative deepening does too, so this question has two good choices. BFS is the usual answer.'],
  [r`… is a function that estimates how close a state is to a goal and is designed for a particular search problem.`, ['Cross entropy', 'Euclidean', 'Loss', 'Heuristic'], 3, 'This is h(N).'],
  [r`Which of the following certainly finds the optimal solution in an informed search space when its cost estimation is admissible?`, ['DFS', 'A*', 'UCS', 'Greedy'], 1, 'A* is best-first with f = g + h. Admissible means h is never bigger than the real cost. The name A* and the word admissible are not in your lecture files.'],
  [r`Which of the following search algorithms, processes all nodes with cost less than cheapest solution?`, ['DFS', 'A*', 'UCS', 'Greedy'], 2, 'UCS always takes the smallest cost. So before it takes the goal, it has taken every cheaper node.'],
  [r`Which of the following always represent state-based models?`, ['Bayesian networks', 'reflex models', 'Constraint satisfaction problems', 'adversarial games'], 3, 'A game is states and moves, like the minimax tree. Bayesian networks and constraint problems use variables.' + NF],
  [r`Which of the following is a large language models LLMs?`, ['Self-driving car', 'Sudoku', 'ChatGPT', 'Pac-man'], 2, 'It is trained on text and writes text.' + NF],
  [r`Which of the following can be a supervised learning task?`, ['Recognizing hand-written digit', 'Clustering similar data examples', 'Exploring an environment with an agent that aims to maximize its defined reward', 'All of above'], 0, 'Every picture has its correct digit as a label. Clustering is unsupervised, and reward is reinforcement.']
] });
XQ.push({ qz: 'tf', id: 'x24-2', t: 'True or false', src: 'Final exam', list: [
  [r`Diagnosing a new human disease that has not shown yet is considered a machine learning problem.`, 0, 'Machine learning needs data. A disease that has not appeared yet has no data.'],
  [r`Rational agent cannot act in uncertain environment.`, 0, 'It can. It chooses the action with the best <b>expected</b> result.'],
  [r`Inverse reinforcement learning specifies a reward function after observing human behavior.`, 1, 'Normal reinforcement learning starts from the reward. The inverse finds the reward from the behavior.' + NF],
  [r`While trees can have cycles, graphs do not have cycles.`, 0, 'It is the opposite. Graphs can have cycles and trees cannot.'],
  [r`Inputs x and the corresponding targets y are essentially needed for unsupervised learning.`, 0, 'That is supervised learning. Unsupervised learning has only x.'],
  [r`The search state includes every last detail of the environment.`, 0, 'It keeps only the details needed to solve the problem. The one with every detail is the world state.'],
  [r`Compared to reflex agent, planning agent requires designing more complex loss function.`, 0, 'What it needs is a model of the world, to see the result of its actions before it acts.'],
  [r`Artificial Intelligence is the science of making machines that act like people.`, 1, 'This is one of the four definitions, the Turing Test approach.'],
  [r`Simplex agent can be considered a planning agent.`, 0, '“Simplex” here means the simple reflex agent. It uses only the current state and does not plan.'],
  [r`Unlike A*, UCS search algorithm expands mainly towards the goal.`, 0, 'It is the opposite. UCS has no h, so it expands in all directions. A* goes towards the goal.'],
  [r`A heuristic function becomes admissible if it is always lower than the true cost function to a nearest goal.`, 1, 'Admissible means that h is never bigger than the real cost. It may also be equal.' + NF],
  [r`In DFS search algorithm, the fringe is implemented as a LIFO stack.`, 1, 'Last in, first out.'],
  [r`When we transform a state space graph into a search tree, the tree may expand to infinite structure.`, 1, 'If the graph has a cycle, the same states come again and again in the tree.'],
  [r`BFS search algorithm expands the deepest node first.`, 0, 'That is DFS. BFS expands the shallowest node first.'],
  [r`In search problems, the goal test can be true for more than one state.`, 1, 'Example: in tic-tac-toe there are many winning boards.']
] });

const EXAMS = [
  { id: 'jan25', t: 'January 2025', by: 'Dr Ahmed Shehata and Dr Ehab Elrafaai', d: 'AI 1, communications, 40 marks, 3 hours', f: 'ai-jan-2025', n: 2, q: [
    ['Question 1, 6 marks', 1, ['1', 'x25-1']], ['Question 2, 6 marks', 1, ['2', 'x25-2']], ['Question 3, 9 marks', 1, ['a', 'x25-3a'], ['b', 'x25-3b'], ['c', 'x25-3c']],
    ['Question 4, 6 marks', 2, ['4', 'x25-4']], ['Question 5, 6 marks', 2, ['5', 'x25-5']], ['Question 6, 7 marks', 2, ['6', 'x25-6']]] },
  { id: 'jan24', t: 'January 2024', by: 'Dr Mohamed Azzam', d: 'AI 1, communications, 40 marks, 3 hours', f: 'ai-jan-2024', n: 5, note: 'The paper has no answers printed on it. I worked these out, and the reason is under every one.', q: [
    ['Question 1, 25 marks', 2, ['1', 'x24-1']], ['Question 2, 15 marks', 5, ['2', 'x24-2']]] }
];
const METHODS = [];

/* what to type for every question. t: order (letters in order) | num | word (any of the words) */
const order = (l, a, hint = 'A B C') => ({ l, t: 'order', a, hint }), anum = (l, a) => ({ l, t: 'num', a });
const ASK = {
  'x25-1': [anum('(b) How many paths go from A to G?', 3), order('(c) The optimal path', 'ADHG'), anum('Its cost', 11)],
  'x25-2': [order('The path from S to G', 'SACG'), anum('Its cost', 8)],
  'x25-3a': [['P', /perform/], ['E', /environ/], ['A', /actuat/], ['S', /sens/]].map(([l, a]) => ({ l, t: 'word', a })),
  'x25-4': [order('The path that it finds', 'SBG'), anum('The goal is found at $k=$', 2)],
  'x25-5': [order('(a) The path of depth-first search', 'CBG'), order('(b) The path of breadth-first search', 'CBG')],
  'x25-6': [order('The tiles that you move, in order', '654', '1 2 3')]
};
const TYPE = { num: 'a number' }, KEYS = {}, readAsk = () => '';
const checkAsk = (f, v) => {
  v = String(v ?? '').trim(); if (!v) return null; if (f.t === 'word') return f.a.test(v.toLowerCase());
  if (f.t === 'num') { const n = parseFloat(v.replace(/[^\d.-]/g, '')); return isFinite(n) ? n === f.a : null; }
  return v.toUpperCase().replace('START', 'S').replace(/[^A-Z0-9]/g, '') === f.a;
};
