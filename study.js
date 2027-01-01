/* Shared by the home page and every subject. Everything is kept in this browser only. */
const STUDY = {
  get(k) { try { return localStorage.getItem('study.' + k) || ''; } catch { return ''; } },
  set(k, v) { try { localStorage.setItem('study.' + k, v); } catch { /* storage may be off */ } },
  json(k, d) { try { return JSON.parse(this.get(k)) || d; } catch { return d; } },

  /* brightness of the site, from bright to dark: [name, paper, behind it]. New visitors, and anyone who had a colour that is gone, get dim. Dusk and night count as dark too */
  looks: { light: ['Light', '#ffffff', '#e6edf7'], dusk: ['Dim', '#4c587a', '#3f4963'], dark: ['Dark', '#141d3d', '#0a1128'], night: ['Black', '#1d1e20', '#121212'] },
  get mode() { const m = this.get('mode'); return this.looks[m] ? m : 'dusk'; },
  set mode(m) { this.set('mode', m); },
  look(b) {
    const m = this.mode, r = document.documentElement; for (const k of ['dusk', 'night']) r.toggleAttribute('data-' + k, k === m);
    r.toggleAttribute('data-dark', ['dusk', 'dark', 'night'].includes(m));
    if (b) { b.textContent = 'Brightness'; b.title = 'Change the brightness'; b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-label', `Brightness: ${this.looks[m][0]}. Press to change`); }
  },
  /* the button opens the list. Picking one presses the button again, so that every page redraws */
  next() {
    if (this.pick) { this.mode = this.pick; this.pick = ''; return; }
    const b = document.querySelector('#look'), old = document.querySelector('.looks'); if (old) { old.remove(); return; }
    const d = document.createElement('div'), r = b.getBoundingClientRect(); d.className = 'looks'; d.setAttribute('role', 'menu'); d.setAttribute('aria-label', 'Brightness');
    d.innerHTML = Object.entries(this.looks).map(([k, [n, p, c]]) => `<button type="button" role="menuitemradio" aria-checked="${k === this.mode}" data-mode="${k}"><i style="background: linear-gradient(135deg, ${p} 50%, ${c} 50%)"></i>${n}</button>`).join('');
    d.style.top = r.bottom + 8 + 'px'; d.style.left = Math.max(8, Math.min(innerWidth - 198, r.right - 190)) + 'px'; document.body.append(d);
    const shut = e => { if (e.type === 'keydown' ? e.key !== 'Escape' : e.target === b) return; const x = e.target.closest?.('[data-mode]'); document.removeEventListener('click', shut, true); document.removeEventListener('keydown', shut, true); d.remove(); if (x) { e.stopPropagation(); this.pick = x.dataset.mode; b.click(); } };
    document.addEventListener('click', shut, true); document.addEventListener('keydown', shut, true);
  },

  /* progress for the home page: { done, total, last, lastT } */
  report(id, o) { this.set('done.' + id, JSON.stringify(o)); },
  read(id) { return this.json('done.' + id, null); },
  pct(o) { return !o || !o.total || !o.done ? 0 : o.done >= o.total ? 100 : Math.min(99, Math.max(1, Math.round(100 * o.done / o.total))); },

  /* small message at the bottom, and sending a link */
  toast(t) {
    let e = document.querySelector('.toast'); if (!e) { e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); document.body.append(e); }
    e.textContent = t; e.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.remove('on'), 2600);
  },
  async send(text, url) {
    try { if (navigator.share) { await navigator.share({ text, url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text + ' ' + url); this.toast('Link copied. Paste it to your friend'); } catch { prompt('Copy this link', url); }
  },
  /* the symbols of a subject: groups of [symbol, how to say it, what it means]. box(lesson) has the symbols of that lesson, box() has all of them */
  symbols(L, show = s => s, top = '') {
    const rows = g => `<table class="tb sym"><tbody>${g[2].map(s => `<tr><td>${show(s[0])}</td><td><b>${s[1]}</b>${s[2]}</td></tr>`).join('')}</tbody></table>`, note = g => g[3] ? `<p class="src">${g[3]}</p>` : '';
    return {
      box(id) { const G = L.filter(g => !id || g[0].split(' ').includes(id)); return G.length ? `<details class="xtra syms"><summary>What do the symbols mean?</summary>${G.map(g => (G.length > 1 ? `<h3>${g[1]}</h3>${note(g)}` : '') + rows(g)).join('')}${id ? '<p><a href="#symbols">All the symbols</a></p>' : ''}</details>` : ''; },
      page: () => `<p>What each one is called and what it means.</p>${top}${L.map(g => `<h2>${g[1]}</h2>${note(g)}${rows(g)}`).join('')}`
    };
  },
  why: h => `<li class="why"><button type="button" class="wq" aria-expanded="false"><i>Why</i>?</button><div hidden>${h}</div></li>`     // the explanation of the line above, closed until it is asked for
};
document.addEventListener('click', e => { const b = e.target.closest?.('.wq'); if (!b) return; const li = b.parentNode, on = li.classList.toggle('open'); b.nextElementSibling.hidden = !on; b.setAttribute('aria-expanded', on); });
STUDY.look();
if (STUDY.get('out') === 'locked') document.documentElement.toggleAttribute('data-gone', true);       // a locked visitor gets an empty 404 page, see chat.js
else if ((STUDY.get('out') === 'wait' || !STUDY.get('me'))) document.documentElement.toggleAttribute('data-wait', true);   // new, or not let in yet: only the box is shown, see chat.js
/* a tab that stays open while the site is updated: it notices when you come back to it, and loads the new version when you open the next page */
{
  const v = +document.currentScript.src.match(/v=(\d+)/)?.[1]; let t = Date.now(), old = false;
  document.addEventListener('visibilitychange', async () => {
    if (!v || old || document.hidden || Date.now() - t < 6e4) return; t = Date.now();
    try { old = +(await (await fetch(location.pathname, { cache: 'no-cache' })).text()).match(/study\.js\?v=(\d+)/)?.[1] > v; } catch { /* offline */ }
  });
  addEventListener('hashchange', () => { if (old && !document.querySelector('.callbar:not([hidden])')) location.reload(); });
}
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register(new URL('sw.js', document.querySelector('script[src*="study.js"]').src)).catch(() => {}));
