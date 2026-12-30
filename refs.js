/* Reference / المرجع, on the home page: the lectures, sections, sheets and old exams each subject is made from.
   To add one: put it under the subject's id. exams = [name, doctor, page]. */
const REFS = {
  math3: {
    lec: 'Lectures 1 to 7, Lecture 9', sec: 'Sections 1 to 7', note: 'and the doctor’s written explanation',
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
  },
  rights: {
    lec: 'The 11 lecture files and the full course file (نهائي المقرر)',
    voice: 'Declarations, League of Nations and the United Nations, categories of rights',
    exams: [['2024 / 2025', 'Dr Hamed Elshimy', '2025'], ['2023 / 2024', 'Dr Hamed Elshimy', '2024'], ['2022 / 2023', 'Dr Hamed Elshimy', '2023'], ['2021 / 2022', 'Dr Hamed Elshimy', '2022'], ['2020 / 2021', 'Dr Hamed Elshimy', '2021']]
  },
  measure: {
    lec: 'Lectures 1 to 10',
    sheets: [['Sheet 1', 'Errors and statistics'], ['Sheet 2', 'PMMC'], ['Sheet 3', 'DC ammeter'], ['Sheet 4', 'DC voltmeter'], ['Sheet 5', 'AC bridges']],
    exams: [['Final, December 2025', 'Dr Mohamed Mounir', 'dec25'], ['Final, August 2025', 'Dr Mohamed Mounir', 'aug25'], ['Final, January 2025', 'Dr Mohamed Mounir', 'jan25'], ['Midterm, November 2025', 'Dr Mohamed Mounir', 'nov25'], ['Midterm, July 2025', 'Dr Mohamed Mounir', 'jul25'], ['Midterm, November 2024', 'Dr Mohamed Mounir', 'nov24']]
  }
};
const REF = {
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.6C10 5 7 4.4 3.5 4.6v13.6c3.5-.2 6.5.4 8.5 2 2-1.6 5-2.2 8.5-2V4.6C17 4.4 14 5 12 6.6zM12 6.6v13.6"/></svg>',
  open(id) {
    let d = this.box;
    if (!d) {
      d = this.box = document.createElement('dialog'); d.className = 'timer refs'; d.setAttribute('aria-label', 'Reference'); document.body.append(d);
      d.addEventListener('click', e => { const b = e.target.closest('[data-ref]'); if (b) { this.show(b.dataset.ref); d.querySelector(`[data-ref="${b.dataset.ref}"]`).focus(); } else if (e.target === d || e.target.closest('[data-close]')) d.close(); });
    }
    this.show(id); d.showModal(); d.scrollTop = 0; d.focus();
  },
  show(id) {
    const r = REFS[id], s = SUBJECTS.find(x => x.id === id), h = (en, ar) => `<h3>${en}<span lang="ar" dir="rtl">${ar}</span></h3>`;
    this.box.innerHTML = `<header><i>${this.book}</i><h2>Reference<span lang="ar" dir="rtl">المرجع</span></h2></header>
    <p class="ar" lang="ar" dir="rtl">كل حاجة هنا من محاضرات الدكتور والسكاشن والشيتات والامتحانات القديمة.</p>
    <div class="pick">${SUBJECTS.filter(x => REFS[x.id]).map(x => `<button type="button" data-ref="${x.id}" aria-pressed="${x.id === id}">${x.t}</button>`).join('')}</div>
    ${h('Lectures', 'المحاضرات')}<p>${r.lec}${r.note ? ', ' + r.note : ''}</p>
    ${r.sec ? h('Sections', 'السكاشن') + `<p>${r.sec}</p>` : ''}
    ${r.voice ? h('The doctor’s voice notes', 'الفويسات') + `<p>${r.voice}</p>` : ''}
    ${r.sheets ? h('Sheets', 'الشيتات') + `<ul class="sh">${r.sheets.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul>` : ''}
    ${r.exams ? h('Old exams', 'امتحانات قديمة') + `<ul class="ex">${r.exams.map(([a, b, x]) => `<li><a href="${s.folder}/#real-${x}"><span><b>${a}</b>${b}</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></li>`).join('')}</ul>` : ''}
    <button type="button" class="wide go" data-close>Close</button>`;
  }
};
