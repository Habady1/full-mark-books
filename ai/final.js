/* The final, solving only: the topics that are solved on paper, with no definitions, in the order of the lectures. was: it came in the quiz.
   les: the lesson its steps come from, rule: boxes of that lesson to show too, q: questions, gen: new numbers, trap: what loses marks */
const FINAL = [
  { id: 'back', t: 'Backtracking', les: 'back', q: ['bk-57', 's4-3'], gen: ['backtrack'],
    trap: ['New children go to the <b>front</b> of NSL.', 'No new children? The node goes to DE. Take it out of SL and NSL.'] },
  { id: 'blind', t: 'BFS and DFS', les: 'blind', q: ['l3-s3dfs', 'l3-s3bfs', 'l3-dbfs', 'l3-ddfs', 'l3-s4q1', 'l3-s4q2d', 'l3-s4q2b', 'x25-5'], gen: ['dfs', 'bfs'],
    trap: ['DFS: new children at the <b>front</b>. BFS: new children at the <b>end</b>.', 'Do not write a child that is already in open or closed.', 'Stop when the goal is <b>X</b>, not when it enters open.'] },
  { id: 'deep', t: 'Iterative deepening', les: 'limits', rule: ['Depth-limited strategy'], q: ['l3-dl1', 'l3-id', 'x25-4'], gen: [],
    trap: ['Start from the root again for every k.', 'Do not open the children of a node at depth k.'] },
  { id: 'ucs', t: 'Uniform cost', les: 'ucs', q: ['l3-u60', 'l3-u61', 'l3-s4q4', 'x25-1', 'x25-2'], gen: ['ucs'],
    trap: ['Add <b>all</b> the costs from the start, not only the last line.', 'The same node twice? Keep the smaller cost.', 'Stop when the goal is <b>taken</b>. A cheaper path may still come before that.'] },
  { id: 'best', t: 'Best-first search', les: 'best', was: 1, q: ['s5-b1', 's5-b2', 'be-astar'], gen: ['best'],
    trap: ['Choose by <b>h</b> only, the number beside the node. Do not add the numbers on the lines, unless the question says $f=g+h$.', 'Sort Open again in every row, the smallest h first.', 'Stop when the goal is <b>X</b>, not when it enters Open.'] },
  { id: 'puzzle', t: '8-puzzle', les: 'puzzle', was: 1, rule: ['Three heuristics for one board'], q: ['pz-64', 'pz-65', 'pz-68', 'pz-69', 'pz-70', 'x25-6'], gen: ['puzzle'],
    trap: ['Never count the empty square.', 'Compare with the <b>goal in the question</b>. It is not always 1 to 8 in order.', 'Do not draw the board you came from again.', 'If the question uses $f=g+h$, g is the number of moves from the start.'] },
  { id: 'hill', t: 'Hill climbing', les: 'hill', rule: ['Two kinds of hill climbing in Sheet 5'], q: ['s5-h1', 's5-h1b', 's5-h2'], gen: [],
    trap: ['Go only to a child that is <b>better</b> than the current state.', 'Never go back to an old node. There is no Open list.', 'No better child? Stop and write “local maximum”.'] },
  { id: 'minimax', t: 'Minimax', les: 'minimax', q: ['mm-5', 'mm-6', 'mm-9', 'mm-13'], gen: ['minimax'],
    trap: ['Write MAX and MIN beside the levels <b>first</b>.', 'Start from the leaves and go up, never from the top.', 'Write the path too, not only the value of the root.'] },
  { id: 'alphabeta', t: 'Alpha-beta', les: 'alphabeta', rule: ['When to cut'], q: ['ab-13', 'ab-12', 'ab-9'], gen: ['alphabeta'],
    trap: ['Go from left to right, one leaf at a time.', 'Equal numbers also cut.', 'Write the list of the pruned nodes at the end.'] },
];
