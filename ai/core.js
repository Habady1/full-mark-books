/* AI: the lists that the lesson files fill, and the short names they use. How to write a lesson is in README.md of the site. */
const r = String.raw;
const LESSONS = [], FORMULAS = [], FIXES = [], DRAW = {};
const ex = (id, t, src, q, sol, fig) => ({ k: 'ex', id, t, src, q, sol, fig });  // worked example, open
const pr = (id, t, src, q, sol, fig) => ({ k: 'pr', id, t, src, q, sol, fig });  // solve on paper, solution hidden
const tree = (name, text, o = {}) => { DRAW[name] = { tree: text, ...o }; };
const graph = (name, o) => { DRAW[name] = o; };
const MAIN = [
  { id: 'a1', t: 'Introduction to AI', src: 'Lecture 1', in: { intro: 'Introduction' } },
  { id: 'a2', t: 'Agents and learning', src: 'Lecture 2, Sheets 1 and 2', in: { peas: 'Agents and PEAS', env: 'Environments', ml: 'Learning and data' } },
  { id: 'a3', t: 'State space search', src: 'Lecture 4, Sheets 3 and 4', in: { space: 'Search problems', back: 'Backtracking' } },
  { id: 'a4', t: 'Blind search', src: 'Lecture 5 & 6, Sheets 3 and 4', in: { blind: 'BFS and DFS', limits: 'Depth limits', ucs: 'Uniform cost' } },
  { id: 'a5', t: 'Heuristic search', src: 'Lecture 5 & 6, Sheet 5', in: { best: 'Best-first', puzzle: '8-puzzle', hill: 'Hill climbing' } },
  { id: 'a6', t: 'Game playing', src: 'Lecture 8', in: { minimax: 'Minimax', alphabeta: 'Alpha-beta' } }
];
