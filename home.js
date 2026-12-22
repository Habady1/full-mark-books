/* Home page: greeting, streak, exam dates, one card for each subject, and the moving graph paper. */
{
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LEN = 2 * Math.PI * 42, plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/* ---------- greeting and streak ---------- */
const hello = () => {
  const h = new Date().getHours(), n = STUDY.get('name'); return (h < 5 ? 'Still awake' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening') + (n ? `, ${esc(n)}` : '') + (h < 5 ? '?' : '');
};
const week = () => {
  const D = STUDY.json('days', {}), s = STUDY.streak(), t = D[STUDY.day()] || 0;
  const dots = [6, 5, 4, 3, 2, 1, 0].map(i => { const n = D[STUDY.day(i)] || 0, d = new Date(); d.setDate(d.getDate() - i); return `<li class="${n ? 'on' : ''}${i ? '' : ' now'}" title="${plural(n, 'question')}"><i></i>${d.toLocaleDateString('en', { weekday: 'short' }).slice(0, 2)}</li>`; }).join('');
  return `<div><b>${s ? (s === 1 ? '1 day in a row' : `${s} days in a row`) : 'Start your streak'}</b><span>${t ? `${plural(t, 'question')} done today` : s ? 'Do one question today to keep it' : 'One question a day is enough'}</span></div><ol aria-label="The last seven days">${dots}</ol>`;
};

/* ---------- subject cards ---------- */
const left = s => { const d = STUDY.get('exam.' + s.id); if (!d) return null; const [y, m, a] = d.split('-').map(Number), n = new Date(); return Math.round((new Date(y, m - 1, a, 12) - new Date(n.getFullYear(), n.getMonth(), n.getDate(), 12)) / 864e5); };
const exam = s => { const n = left(s); return n === null ? 'Set exam date' : n > 1 ? `Exam in ${n} days` : n === 1 ? 'Exam tomorrow' : n === 0 ? 'Exam today. Good luck' : 'Exam finished'; };
const card = s => {
  const o = STUDY.read(s.id), n = STUDY.pct(o), go = o?.last, d = left(s);
  return `<article class="card">
    <div class="ring" role="img" aria-label="${n}% complete"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/>${n ? `<circle class="on" cx="50" cy="50" r="42" stroke-dasharray="${LEN * n / 100} ${LEN}"/>` : ''}</svg><b>${n}%</b></div>
    <div><h2>${esc(s.t)}</h2><p>${esc(s.d)}</p>
    <p class="count">${n === 100 ? 'Finished. All ' + o.total + ' questions done' : o ? `${o.done} of ${o.total} questions done` : 'Not started yet'}</p></div>
    <div class="btns"><a class="btn" href="${s.folder}/${go ? '#' + encodeURIComponent(go) : ''}">${go ? 'Continue: ' + esc(o.lastT) : 'Start ' + esc(s.t)}</a>${go ? `<a class="btn alt" href="${s.folder}/">All lessons</a>` : ''}
    <label class="date${d !== null && d >= 0 && d < 8 ? ' soon' : ''}"><span>${exam(s)}</span><input type="date" data-exam="${s.id}" value="${esc(STUDY.get('exam.' + s.id))}" aria-label="Exam date of ${esc(s.t)}"></label></div>
  </article>`;
};
const show = () => {
  STUDY.look($('#look')); $('#hi').innerHTML = hello(); $('#week').innerHTML = week(); $('#who').hidden = !!STUDY.get('name') || !!STUDY.get('noname');
  $('#list').innerHTML = SUBJECTS.map(card).join('');
};
$('#look').onclick = () => { STUDY.next(); show(); };
$('#who').onsubmit = e => { e.preventDefault(); const v = $('#name').value.trim().slice(0, 24); STUDY.set(v ? 'name' : 'noname', v || '1'); show(); };
$('#hi').onclick = () => { STUDY.set('noname', ''); $('#name').value = STUDY.get('name'); $('#who').hidden = false; $('#name').focus(); };
$('#rand').onclick = () => { const L = SUBJECTS.filter(s => STUDY.pct(STUDY.read(s.id)) < 100), P = L.length ? L : SUBJECTS; location.href = P[Math.floor(Math.random() * P.length)].folder + '/#random'; };
$('#list').addEventListener('click', e => { const i = e.target.closest('.date')?.querySelector('input'); if (i) try { i.showPicker(); } catch { i.focus(); } });
$('#list').addEventListener('change', e => { const D = e.target.dataset; if (D.exam) { STUDY.set('exam.' + D.exam, e.target.value); show(); } });
addEventListener('pageshow', show);          // also runs when you come back with the Back button
addEventListener('storage', show);           // a subject open in another tab
show();

/* ---------- install like an app ---------- */
let ask = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; $('#app').hidden = false; });
addEventListener('appinstalled', () => { $('#app').hidden = true; });
$('#app').onclick = async () => { if (!ask) return; ask.prompt(); await ask.userChoice; ask = null; $('#app').hidden = true; };
if (/iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone) $('#ios').hidden = false;

/* ---------- moving graph paper: a wave with a ball on it. It bends to your finger or mouse ---------- */
const cv = $('#wave'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let W = 0, H = 0, px = -999, py = 0, pull = 0, want = 0, t = 0, last = 0, seen = true;
const size = () => { const r = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); draw(); };
const Y = (x, k) => { const b = H * .62 + Math.sin(x / 150 + t * .5 + k * 1.7) * H * .13 + Math.sin(x / 62 - t * .35 + k) * H * .05, d = (x - px) / 120; return b + (py - b) * pull * Math.exp(-d * d) * (1 - k * .35); };
function draw() {
  const c = getComputedStyle(document.documentElement), v = n => c.getPropertyValue(n).trim(); g.clearRect(0, 0, W, H);
  [[2, '--blue3', .55], [1, '--blue3', 1], [0, '--blue', 1]].forEach(([k, col, a]) => { g.beginPath(); for (let x = -4; x <= W + 4; x += 4) g.lineTo(x, Y(x, k)); g.strokeStyle = v(col); g.globalAlpha = a; g.lineWidth = k ? 2 : 3; g.stroke(); });
  g.globalAlpha = 1; const x = ((t * 34) % (W + 60)) - 30, y = Y(x, 0), s = Math.atan2(Y(x + 3, 0) - Y(x - 3, 0), 6);
  g.beginPath(); g.arc(x + Math.sin(s) * 12, y - Math.cos(s) * 12, 10, 0, 7); g.fillStyle = v('--lamp'); g.fill(); g.lineWidth = 2.5; g.strokeStyle = v('--paper'); g.stroke();
}
function run(n) { const d = Math.min(.05, (n - last) / 1000); last = n; t += d; pull += (want - pull) * Math.min(1, d * 7); draw(); if (seen && !document.hidden) requestAnimationFrame(run); else last = 0; }
const go = () => { if (!calm) requestAnimationFrame(n => { last = n; run(n); }); };
addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); want = e.clientY < r.bottom + 40 && e.clientY > r.top ? 1 : 0; if (want) { px = e.clientX - r.left; py = Math.max(12, Math.min(H - 8, e.clientY - r.top)); } }, { passive: true });
addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') want = 0; }); document.documentElement.addEventListener('pointerleave', () => { want = 0; });
new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) go(); }).observe(cv);
document.addEventListener('visibilitychange', () => { if (!document.hidden && seen) go(); });
addEventListener('resize', size); size(); t = 4; if (calm) draw(); else go();
}
