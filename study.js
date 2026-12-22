/* Shared by the home page and every subject. Everything is kept in this browser only. */
const STUDY = {
  get(k) { try { return localStorage.getItem('study.' + k) || ''; } catch { return ''; } },
  set(k, v) { try { localStorage.setItem('study.' + k, v); } catch { /* storage may be off */ } },
  json(k, d) { try { return JSON.parse(this.get(k)) || d; } catch { return d; } },

  /* colour of the site: '' is light, then soft, then dark */
  get mode() { return this.get('mode'); },
  set mode(m) { this.set('mode', m); },
  look(b) {
    const m = this.mode, r = document.documentElement; r.toggleAttribute('data-dark', m === 'dark'); r.toggleAttribute('data-soft', m === 'soft');
    if (b) { b.textContent = { '': 'Light', soft: 'Soft', dark: 'Dark' }[m] || 'Light'; b.title = 'Change the colour'; b.setAttribute('aria-label', `Colour: ${b.textContent}. Press to change`); }
  },
  next() { this.mode = { '': 'soft', soft: 'dark', dark: '' }[this.mode] ?? ''; },

  /* progress for the home page: { done, total, last, lastT } */
  report(id, o) { this.set('done.' + id, JSON.stringify(o)); },
  read(id) { return this.json('done.' + id, null); },
  pct(o) { return !o || !o.total || !o.done ? 0 : o.done >= o.total ? 100 : Math.min(99, Math.max(1, Math.round(100 * o.done / o.total))); },

  /* days and streak. days = { '2026-12-22': 5 } */
  day(back = 0) { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - back); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; },
  tick(id) {                                                                    // one more question done today, the same one counts once
    const d = this.day(), t = this.json('today', {}), ids = t.d === d ? t.ids : []; if (!ids.includes(id)) ids.push(id);
    const days = this.json('days', {}); days[d] = ids.length; this.set('today', JSON.stringify({ d, ids })); this.set('days', JSON.stringify(days)); return ids.length;
  },
  streak() { const D = this.json('days', {}); let i = D[this.day()] ? 0 : 1, n = 0; while (D[this.day(i)]) { n++; i++; } return n; },

  /* small message at the bottom, paper confetti, and sending a link */
  toast(t) {
    let e = document.querySelector('.toast'); if (!e) { e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); document.body.append(e); }
    e.textContent = t; e.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.remove('on'), 2600);
  },
  party() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const b = document.createElement('div'); b.className = 'party'; b.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 46; i++) { const s = document.createElement('i'); s.style.cssText = `left:${Math.random() * 100}%;--x:${Math.random() * 160 - 80}px;--r:${Math.random() * 900 - 450}deg;animation-delay:${Math.random() * .5}s;animation-duration:${1.9 + Math.random() * 1.3}s;background:var(${['--blue', '--blue3', '--hi2', '--lamp'][i % 4]})`; b.append(s); }
    document.body.append(b); setTimeout(() => b.remove(), 4200);
  },
  async send(text, url) {
    try { if (navigator.share) { await navigator.share({ text, url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text + ' ' + url); this.toast('Link copied. Paste it to your friend'); } catch { prompt('Copy this link', url); }
  }
};
STUDY.look();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register(new URL('sw.js', document.querySelector('script[src*="study.js"]').src)).catch(() => {}));
