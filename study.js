/* Shared by the home page and every subject: progress for the home page, and one light or dark choice for the whole site.
   Everything is kept in this browser only. */
const STUDY = {
  get(k) { try { return localStorage.getItem('study.' + k) || ''; } catch { return ''; } },
  set(k, v) { try { localStorage.setItem('study.' + k, v); } catch { /* storage may be off */ } },
  get mode() { return this.get('mode'); },
  set mode(m) { this.set('mode', m); },
  report(id, o) { this.set('done.' + id, JSON.stringify(o)); },                 // o = { done, total, last, lastT }
  read(id) { try { return JSON.parse(this.get('done.' + id)) || null; } catch { return null; } },
  pct(o) { return !o || !o.total || !o.done ? 0 : o.done >= o.total ? 100 : Math.min(99, Math.max(1, Math.round(100 * o.done / o.total))); }
};
document.documentElement.toggleAttribute('data-dark', STUDY.mode === 'dark');
