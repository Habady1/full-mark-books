/* What the site shows of Math 3: the topics that Sections 1 to 8 cover, with every question on them from the lectures, sections and sheets. The other topics stay in content1.js, content2.js and exams.js and are only switched off here.
   To bring something back: take its lesson, question or exam question out of the lists below. */
{
  const LESSON = ['limits', 'linear'], PRACTICE = ['linear'];           // whole lessons, and practice with new numbers
  const ITEM = ['d-lev'];                                                        // single questions: level curves
  const MORE = ['e139-7', 'e139-9', 'x2', 'x3', 'x5', 'x14-2i', 'x14-4', 'x14-5', 'x14-6', 'x14-7', 'c1', 'c2', 'm4', 'i64'];      // printed in Lectures 2 to 6, but not in the doctor's handwritten explanations, a section or a sheet. They go in a closed box and do not count
  const EXAM_Q = ['x-lim1', 's2-2', 's2-8', 'x-slope', 'x-tank', 'x-hom1', 'x-hom2', 'x-lin1', 'x-lin2', 'x-lin3', 'x-2nd1', 'x-2nd2', 'x-2nd3', 'x-uc1', 'x-vp1', 'x-ps'];
  const cut = (a, f) => a.splice(0, a.length, ...a.filter(f)), item = b => !!b && typeof b === 'object' && !b.gen;
  cut(LESSONS, l => !LESSON.includes(l.id));
  LESSONS.forEach(l => {
    l.more = l.body.filter(b => MORE.includes(b.id)); l.more.forEach(b => { b.last = 1; }); cut(l.body, b => !MORE.includes(b.id));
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
