/* Home page: one board of pins for the whole screen. Pick a subject and the pins turn into it. */
{
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const board = Pins($('#pins'), { center: (w, h) => w > 760 ? [.3, .16, .64, .74] : [0, .33, .94, .6] });
let i = Math.max(0, SUBJECTS.findIndex(s => s.id === STUDY.get('at'))), step = 0, timer;

/* the board shows the subject, then how much you finished */
const scenes = s => [s.id, STUDY.pct(STUDY.read(s.id)) + '%'];
const ticking = () => { const s = TIMER.s; return s.phase ? TIMER.clock() : ''; };
const play = k => { clearTimeout(timer); if (k && ticking()) { board.show(ticking()); step = 9; return; } const S = scenes(SUBJECTS[i]); step = k % S.length; board.show(S[step]); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setTimeout(() => play(step + 1), step ? 3800 : ticking() ? 3500 : 9000); };
function show() {
  STUDY.look($('#look'));
  const s = SUBJECTS[i], o = STUDY.read(s.id), go = o?.last, n = REFS[s.id]?.exams?.length;
  $('#what').innerHTML = `<h1>${esc(s.t)}</h1><p><b>${STUDY.pct(o)}%</b> ${o?.total ? `${o.done} of ${o.total} questions` : 'Not started'}</p>
  <div class="go"><a class="btn" href="${s.folder}/${go ? '#' + encodeURIComponent(go) : ''}">${go ? 'Continue' : 'Start'}</a>${go ? `<a class="btn alt" href="${s.folder}/">All lessons</a>` : ''}</div>
  <div class="cards">${n ? `<a class="card" href="${s.folder}/#real"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8zM14 3v5h5M8.7 14.5l2.3 2.3 4.3-4.6"/></svg></i><span><b>Real exams</b>${n} old finals</span></a>` : ''}<button type="button" class="card" id="ref"><i>${REF.book}</i><span><b>Reference</b><bdi lang="ar">المرجع</bdi></span></button></div>${go ? `<p class="next">Next: ${esc(o.lastT)}</p>` : ''}`;
  $('#subs').innerHTML = SUBJECTS.map((x, k) => `<button type="button" data-i="${k}" aria-pressed="${k === i}">${esc(x.t)}</button>`).join('');
}
const pick = k => { i = (k + SUBJECTS.length) % SUBJECTS.length; STUDY.set('at', SUBJECTS[i].id); show(); play(0); };
$('#subs').onclick = e => { const b = e.target.closest('button'); if (b) { pick(+b.dataset.i); $(`#subs [data-i="${i}"]`).focus({ preventScroll: true }); } };
$('#look').onclick = () => { STUDY.next(); show(); board.look(); board.wave(); };
$('#what').addEventListener('click', e => {
  if (e.target.closest('#ref')) return REF.open(SUBJECTS[i].id);
  const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); clearTimeout(timer); document.body.classList.add('gone'); board.launch(() => { location.href = a.href; });
});
addEventListener('keydown', e => { if (e.target.matches('input')) return; if (e.key === 'ArrowRight') pick(i + 1); if (e.key === 'ArrowLeft') pick(i - 1); });
addEventListener('pageshow', e => { document.body.classList.remove('gone'); if (e.persisted) board.land?.(); show(); play(0); });
addEventListener('storage', show);
addEventListener('timer', () => { if (step === 9 || (ticking() && step)) play(ticking() ? 1 : 0); });          // while the timer runs, the pins are the clock

/* put it on the phone or computer like an app */
let ask = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; $('#app').hidden = false; });
addEventListener('appinstalled', () => { $('#app').hidden = true; });
$('#app').onclick = async () => { if (!ask) return; ask.prompt(); await ask.userChoice; ask = null; $('#app').hidden = true; };
}
