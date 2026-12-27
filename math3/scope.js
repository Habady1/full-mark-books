/* What the site shows of Math 3: the questions the doctor solved by hand and the ones of Sections 1 to 8. The other questions and topics stay in content1.js, content2.js and exams.js and are only switched off here.
   To bring something back: take its lesson, question or exam question out of the lists below. */
{
  const LESSON = ['limits', 'linear'], PRACTICE = ['linear'];           // whole lessons, and practice with new numbers
  const ITEM = ['d-lev'];                                                        // single questions: level curves
  const ALL = ['separable', 'exact'];                                            // lessons with no explanation file from the doctor yet: every question stays
  const EXAM_Q = ['x-lim1', 's2-2', 's2-8', 'x-slope', 'x-tank', 'x-hom1', 'x-hom2', 'x-lin1', 'x-lin2', 'x-lin3', 'x-2nd1', 'x-2nd2', 'x-2nd3', 'x-uc1', 'x-vp1', 'x-ps'];
  const cut = (a, f) => a.splice(0, a.length, ...a.filter(f)), item = b => !!b && typeof b === 'object' && !b.gen;
  cut(LESSONS, l => !LESSON.includes(l.id));
  LESSONS.forEach(l => {
    cut(l.body, b => !item(b) || ALL.includes(l.id) || b.src.startsWith('The doctor') || /Section \d/.test(b.src));      // only what the doctor solved by hand, and the sections
    cut(l.body, b => typeof b === 'string' ? !/data-not-in-sections/.test(b) : b.gen ? !PRACTICE.includes(b.gen) : !ITEM.includes(b.id));
    cut(l.body, (b, i) => !(typeof b === 'string' && /^\s*(<h[23]>[^<]*<\/h[23]>\s*)+$/.test(b) && !item(l.body[i + 1])));      // a heading with nothing under it
  });
  const left = new Set(LESSONS.flatMap(l => l.body.filter(item).map(b => b.id)));
  cut(PROOFS, id => left.has(id)); cut(FORMULAS, f => !LESSON.includes(f[0])); cut(FIXES, f => !LESSON.includes(f[0]) && !/level curves/.test(f[1])); cut(METHODS, () => false);
  cut(SYMBOLS, g => ![...LESSON, 'exam'].includes(g[0]));
  MAIN.forEach(g => LESSON.forEach(id => delete g.in[id]));
  EXAMS.forEach(x => {
    const n = () => x.q.reduce((a, g) => a + g.length - 2, 0), all = n(); x.q = x.q.map(g => [g[0], g[1], ...g.slice(2).filter(a => !EXAM_Q.includes(a[1]))]).filter(g => g.length > 2);
    if (n() < all) x.note = [x.note, `Only the ${n()} questions on the topics you took are here. The other ${all - n()} are on topics your sections did not cover.`].filter(Boolean).join('<br>');
  });
  cut(XQ, b => !EXAM_Q.includes(b.id) && (typeof b.id !== 'string' || EXAMS.some(x => x.q.some(g => g.slice(2).some(a => a[1] === b.id)))));
}
