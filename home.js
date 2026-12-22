/* Home page: one card for each subject, with the progress saved in this browser. */
{
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LEN = 2 * Math.PI * 42;
const card = s => {
  const o = STUDY.read(s.id), n = STUDY.pct(o), go = o?.last;
  return `<article class="card">
    <div class="ring" role="img" aria-label="${n}% complete"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/>${n ? `<circle class="on" cx="50" cy="50" r="42" stroke-dasharray="${LEN * n / 100} ${LEN}"/>` : ''}</svg><b>${n}%</b></div>
    <div><h2>${esc(s.t)}</h2><p>${esc(s.d)}</p>
    <p class="count">${n === 100 ? 'Finished. All ' + o.total + ' questions done' : o ? `${o.done} of ${o.total} questions done` : 'Not started yet'}</p></div>
    <div class="btns"><a class="btn" href="${s.folder}/${go ? '#' + encodeURIComponent(go) : ''}">${go ? 'Continue: ' + esc(o.lastT) : 'Start ' + esc(s.t)}</a>${go ? `<a class="btn alt" href="${s.folder}/">All lessons</a>` : ''}</div>
  </article>`;
};
const show = () => {
  document.documentElement.toggleAttribute('data-dark', STUDY.mode === 'dark');
  $('#look').textContent = STUDY.mode === 'dark' ? 'Light' : 'Dark';
  $('#list').innerHTML = SUBJECTS.map(card).join('');
};
$('#look').onclick = () => { STUDY.mode = STUDY.mode === 'dark' ? '' : 'dark'; show(); };
addEventListener('pageshow', show);          // also runs when you come back with the Back button
addEventListener('storage', show);           // a subject open in another tab
show();
}
