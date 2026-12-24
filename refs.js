/* المرجع, on the home page: the lectures, sections, sheets and old exams each subject is made from.
   To add one: put it under the subject's id. exams = [name, doctor, page]. */
const REFS = {
  math3: {
    lec: 'Lectures 1 to 7, Lecture 9', sec: 'Sections 1 to 7', note: 'شرح الدكتور المكتوب',
    sheets: [['Sheet 1', 'Domain'], ['Sheet 2', 'Limits'], ['Sheet 3', 'Continuity'], ['Sheet 4', 'Partial derivatives']],
    exams: [['January 2025', 'Dr Mahmoud Al Nahhass', 'jan25'], ['January 2024', 'Dr Mahmoud Al Nahhass', 'jan24'], ['Second term 2025', 'Dr Hussein Elmasry and Dr Ahmed Shehata', 'may25']]
  },
  circuits1: {
    lec: 'Lectures 1 to 14',
    sheets: [['Sheet 1', 'Quantities and Ohm’s law'], ['Sheet 3 & 4', 'KCL, KVL, resistors, star and delta'], ['Sheet 5 & 6', 'Nodal analysis and supernode'], ['Sheet 7 & 8', 'Mesh analysis and supermesh'], ['Sheet 9', 'Superposition'], ['Sheet 10', 'Source transformation'], ['Sheet 11 & 12', 'Thevenin, Norton and maximum power'], ['Sheet 13 & 14', 'Op-amps']]
  },
  ai: {
    lec: 'Lectures 1, 2, 4, 5, 6 and 8',
    sheets: [['Sheet 1', 'Agents and PEAS'], ['Sheet 2', 'Environment types'], ['Sheet 3', 'Backtracking, DFS and BFS'], ['Sheet 4', 'BFS, DFS, constraints and uniform cost'], ['Sheet 5', 'Hill climbing and best-first']],
    exams: [['January 2025', 'Dr Ahmed Shehata and Dr Ehab Elrafaai', 'jan25'], ['January 2024', 'Dr Mohamed Azzam', 'jan24']]
  }
};
const REF = {
  open(id) {
    let d = this.box; const en = t => `<bdi dir="ltr">${t}</bdi>`;
    if (!d) { d = this.box = document.createElement('dialog'); d.className = 'timer refs'; d.lang = 'ar'; d.dir = 'rtl'; d.setAttribute('aria-label', 'المرجع'); document.body.append(d); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); }
    d.innerHTML = `<h2>المرجع</h2><p>الموقع معمول من المحاضرات والسكاشن والشيتات وامتحانات الدكاترة القديمة.</p>` + SUBJECTS.filter(s => REFS[s.id]).map(s => {
      const r = REFS[s.id];
      return `<details${s.id === id ? ' open' : ''}><summary>${en(s.t)}</summary><h3>المحاضرات</h3><p>${en(r.lec)}${r.note ? `، و${r.note}` : ''}</p>${r.sec ? `<h3>السكاشن</h3><p>${en(r.sec)}</p>` : ''}<h3>الشيتات</h3><ul dir="ltr">${r.sheets.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>${r.exams ? `<h3>امتحانات قديمة</h3><ul dir="ltr">${r.exams.map(([a, b, x]) => `<li><a href="${s.folder}/#real-${x}">${a}</a><span>${b}</span></li>`).join('')}</ul>` : ''}</details>`;
    }).join('') + `<button type="button" class="wide go" data-close>إغلاق</button>`;
    d.showModal(); d.scrollTop = 0; d.focus();
  }
};
