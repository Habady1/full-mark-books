/* Home page: one board of pins for the whole screen. Pick a subject and the pins turn into it. */
{
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const board = Pins($('#pins'), { center: (w, h) => w > 760 ? [.3, .16, .64, .74] : [0, .33, .94, .6] });
const left = s => { const d = STUDY.get('exam.' + s.id); if (!d) return null; const [y, m, a] = d.split('-').map(Number), n = new Date(); return Math.round((new Date(y, m - 1, a, 12) - new Date(n.getFullYear(), n.getMonth(), n.getDate(), 12)) / 864e5); };
const exam = n => n === null ? 'Exam date' : n > 1 ? `Exam in ${n} days` : n === 1 ? 'Exam tomorrow' : n === 0 ? 'Exam today' : 'Exam finished';
let i = Math.max(0, SUBJECTS.findIndex(s => s.id === STUDY.get('at'))), step = 0, timer;

/* the board shows the subject, then how much you finished, then the days left */
const scenes = s => { const n = left(s); return [s.id, ...(NEWS.fresh().length ? ['NEW'] : []), STUDY.pct(STUDY.read(s.id)) + '%', ...(n > 0 ? [`${n}\n${n === 1 ? 'DAY' : 'DAYS'}`] : n === 0 ? ['TODAY'] : [])]; };
const ticking = () => { const s = TIMER.s; return s.phase ? TIMER.clock() : ''; };
const play = k => { clearTimeout(timer); if (k && ticking()) { board.show(ticking()); step = 9; return; } const S = scenes(SUBJECTS[i]); step = k % S.length; board.show(S[step]); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setTimeout(() => play(step + 1), step ? 3800 : ticking() || NEWS.fresh().length ? 3500 : 9000); };
function show() {
  STUDY.look($('#look'));
  const s = SUBJECTS[i], o = STUDY.read(s.id), go = o?.last, n = left(s);
  $('#what').innerHTML = `<h1>${esc(s.t)}</h1><p><b>${STUDY.pct(o)}%</b> ${o?.total ? `${o.done} of ${o.total} questions` : 'Not started'}</p>
  <div class="go"><a class="btn" href="${s.folder}/${go ? '#' + encodeURIComponent(go) : ''}">${go ? 'Continue' : 'Start'}</a>${go ? `<a class="btn alt" href="${s.folder}/">All lessons</a>` : ''}<label class="btn alt date"><span>${exam(n)}</span><input type="date" value="${esc(STUDY.get('exam.' + s.id))}" aria-label="Exam date of ${esc(s.t)}"></label></div>${go ? `<p class="next">Next: ${esc(o.lastT)}</p>` : ''}`;
  $('#subs').innerHTML = SUBJECTS.map((x, k) => `<button type="button" data-i="${k}" aria-pressed="${k === i}">${esc(x.t)}</button>`).join('');
}
const pick = k => { i = (k + SUBJECTS.length) % SUBJECTS.length; STUDY.set('at', SUBJECTS[i].id); show(); play(0); };
$('#subs').onclick = e => { const b = e.target.closest('button'); if (b) { pick(+b.dataset.i); $(`#subs [data-i="${i}"]`).focus({ preventScroll: true }); } };
$('#look').onclick = () => { STUDY.next(); show(); board.look(); board.wave(); };
$('#what').addEventListener('click', e => {
  const d = e.target.closest('.date'); if (d) { const x = d.querySelector('input'); try { x.showPicker(); } catch { x.focus(); } return; }
  const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); clearTimeout(timer); document.body.classList.add('gone'); board.launch(() => { location.href = a.href; });
});
$('#what').addEventListener('change', e => { if (e.target.type === 'date') { STUDY.set('exam.' + SUBJECTS[i].id, e.target.value); show(); play(2); } });
addEventListener('keydown', e => { if (e.target.matches('input')) return; if (e.key === 'ArrowRight') pick(i + 1); if (e.key === 'ArrowLeft') pick(i - 1); });
addEventListener('pageshow', e => { document.body.classList.remove('gone'); if (e.persisted) board.land?.(); show(); play(0); });
addEventListener('storage', show);
addEventListener('timer', () => { if (step === 9 || (ticking() && step)) play(ticking() ? 1 : 0); });          // while the timer runs, the pins are the clock

/* what is new: loud until it is opened once, then only a small word */
NEWS.button(); $('#news').onclick = () => NEWS.open(); addEventListener('news', () => play(0));
addEventListener('storage', e => { if (e.key === 'study.news') NEWS.button(); });

/* put it on the phone or computer like an app */
let ask = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; $('#app').hidden = false; });
addEventListener('appinstalled', () => { $('#app').hidden = true; });
$('#app').onclick = async () => { if (!ask) return; ask.prompt(); await ask.userChoice; ask = null; $('#app').hidden = true; };
}
