/* What's new, on the home page. Newest first. To tell people about something: add a block on top with a new id.
   Until a visitor opens the window, the home page shows the newest title and the pins write NEW. go = where the button leads (may be left out). */
const UPDATES = [
  { id: 'real-exams', day: '23 December', t: 'Real exams', d: '10 final exams with every question solved: 8 for Math 3 and 2 for AI. You can also open the real PDF of each one.', go: [['math3/#real', 'Math 3 exams'], ['ai/#real', 'AI exams']] },
  { id: 'why', day: '23 December', t: 'The Why? button', d: 'Explanations stay closed until you press Why? beside a step.' },
  { id: 'trees', day: '23 December', t: 'Drawn puzzles in AI', d: 'The 8-puzzle and the games are drawn as trees from top to bottom, the way you draw them on paper.', go: [['ai/#puzzle', 'Open the 8-puzzle']] },
  { id: 'calls', day: '22 December', t: 'Calls and voice messages', d: 'The chat has calls, group calls, voice messages and a message sound.' },
  { id: 'ai', day: '22 December', t: 'New subject: AI', d: 'Six lessons with drawings, quizzes and practice with new numbers.', go: [['ai/', 'Open AI']] }
];
const NEWS = {
  seen: () => STUDY.json('news', []),
  fresh() { const s = this.seen(); return UPDATES.filter(u => !s.includes(u.id)); },                 // what this visitor did not see yet
  button() {
    const f = this.fresh(), b = document.querySelector('#news'); b.classList.toggle('hot', !!f.length);
    b.innerHTML = f.length ? `<i>New</i><span>${f[0].t}${f.length > 1 ? `<small> and ${f.length - 1} more</small>` : ''}</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>` : 'What’s new';
  },
  open() {
    const f = this.fresh().map(u => u.id); let d = this.box;
    if (!d) { d = this.box = document.createElement('dialog'); d.className = 'timer newsbox'; d.setAttribute('aria-label', 'What is new'); document.body.append(d); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); }
    d.innerHTML = `<h2>What’s new</h2><ol>${UPDATES.map(u => `<li${f.includes(u.id) ? ' class="hot"' : ''}><h3>${u.t}${f.includes(u.id) ? '<i>New</i>' : ''}</h3><small>${u.day}</small><p>${u.d}</p>${u.go ? `<div class="acts">${u.go.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>` : ''}</li>`).join('')}</ol><button type="button" class="wide go" data-close>Close</button>`;
    d.showModal(); d.scrollTop = 0; d.focus(); STUDY.set('news', JSON.stringify(UPDATES.map(u => u.id))); this.button(); dispatchEvent(new Event('news'));
  }
};
