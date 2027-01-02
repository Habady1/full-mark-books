/* Keeps a copy of the site on the device so it opens without internet. With internet you always get the newest version. */
const NAME = 'full-mark-books';
const FILES = ['./', 'home.css', 'shared.css', 'home.js', 'study.js', 'pins.js', 'pick.js', 'timer.js', 'server.js', 'screen.js', 'padkits.js', 'pad.js', 'calls.js', 'chat.js', 'exam.js', 'subjects.js', 'refs.js', 'icon.svg', 'icon-192.png', 'manifest.webmanifest',
  ...['', 'style.css', 'gens.js', 'content1.js', 'content2.js', 'symbols.js', 'answers.js', 'exams.js', 'scope.js', 'figs.js', 'app.js'].map(f => 'math3/' + f),
  ...['', 'style.css', 'engine.js', 'circuits.js', 'content1.js', 'content2.js', 'symbols.js', 'gens.js', 'gens2.js', 'app.js'].map(f => 'circuits1/' + f),
  ...['', 'style.css', 'core.js', 'l1.js', 'l2.js', 'l3.js', 'l4.js', 'l5.js', 'exams.js', 'gens.js', 'draw.js', 'final.js', 'app.js'].map(f => 'ai/' + f),
  ...['', 'style.css', 'rtl.css', 'lessons.js', 'exams.js', 'app.js'].map(f => 'rights/' + f),
  ...['', 'style.css', 'content1.js', 'content2.js', 'examples.js', 'exams.js', 'app.js'].map(f => 'measure/' + f)];
const K = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/';
const WEB = [K + 'katex.min.js', K + 'katex.min.css', ...['Main-Regular', 'Main-Bold', 'Main-Italic', 'Math-Italic', 'AMS-Regular', 'Size1-Regular', 'Size2-Regular', 'Size3-Regular', 'Size4-Regular'].map(f => `${K}fonts/KaTeX_${f}.woff2`), 'https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&display=swap', 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => Promise.allSettled([...FILES, ...WEB].map(u => c.add(u))))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.pathname.endsWith('.mp3')) return;   // sound goes straight to the browser, so that skipping forward works
  const own = u.origin === location.origin; if (!own && !/jsdelivr\.net$|googleapis\.com$|gstatic\.com$/.test(u.hostname)) return;
  const key = own ? u.origin + u.pathname : e.request.url;
  e.respondWith((async () => {
    const c = await caches.open(NAME), had = await c.match(key, { ignoreVary: true });
    if (had && !own) return had;                                                // libraries and fonts never change
    try { const r = await (own ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request)); if (r.redirected && e.request.mode === 'navigate') return Response.redirect(r.url); if (r.ok) c.put(key, r.clone()); return r; } catch (x) { if (had) return had; throw x; }
  })());
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(L => { const c = L.find(x => x.url === e.notification.data) || L[0]; return c ? c.focus() : self.clients.openWindow(e.notification.data || './'); })); });
