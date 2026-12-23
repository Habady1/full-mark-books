/* Shared by the home page and every subject. Everything is kept in this browser only. */
const STUDY = {
  get(k) { try { return localStorage.getItem('study.' + k) || ''; } catch { return ''; } },
  set(k, v) { try { localStorage.setItem('study.' + k, v); } catch { /* storage may be off */ } },
  json(k, d) { try { return JSON.parse(this.get(k)) || d; } catch { return d; } },

  /* colour of the site: light, soft (slate, for new visitors) or dark */
  get mode() { return this.get('mode') || 'soft'; },
  set mode(m) { this.set('mode', m); },
  look(b) {
    const m = this.mode, r = document.documentElement; r.toggleAttribute('data-dark', m === 'dark'); r.toggleAttribute('data-soft', m === 'soft');
    if (b) { b.textContent = { light: 'Light', soft: 'Soft', dark: 'Dark' }[m] || 'Soft'; b.title = 'Change the colour'; b.setAttribute('aria-label', `Colour: ${b.textContent}. Press to change`); }
  },
  next() { this.mode = { light: 'soft', soft: 'dark', dark: 'light' }[this.mode] || 'soft'; },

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
  why: h => `<li class="why"><button type="button" class="wq" aria-expanded="false"><i>Why</i>?</button><div hidden>${h}</div></li>`     // the explanation of the line above, closed until it is asked for
};
document.addEventListener('click', e => { const b = e.target.closest?.('.wq'); if (!b) return; const li = b.parentNode, on = li.classList.toggle('open'); b.nextElementSibling.hidden = !on; b.setAttribute('aria-expanded', on); });
STUDY.look();
if (STUDY.get('out') === 'locked') document.documentElement.toggleAttribute('data-gone', true);       // a locked visitor gets an empty 404 page, see chat.js
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register(new URL('sw.js', document.querySelector('script[src*="study.js"]').src)).catch(() => {}));
