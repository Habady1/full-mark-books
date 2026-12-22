/* Study timer for every page. It keeps going when you change page. study -> asks if you want a break -> break -> asks to go back. */
const TIMER = {
  btn: null, box: null, ac: null, wk: null, seen: 0,
  get s() { return { study: 25, rest: 5, phase: '', end: 0, left: 0, ring: '', mute: false, ...STUDY.json('timer', {}) }; },     // phase '' study rest, left > 0 = paused, ring = what just ended
  put(o) { STUDY.set('timer', JSON.stringify({ ...this.s, ...o })); this.arm(); this.draw(); dispatchEvent(new Event('timer')); },
  ms(s = this.s) { return !s.phase ? 0 : s.left || Math.max(0, s.end - Date.now()); },
  clock(ms = this.ms()) { const n = Math.ceil(ms / 1000); return `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`; },
  start(phase, min) { this.unlock(); this.quiet(); this.put({ phase, end: Date.now() + (min || this.s[phase]) * 6e4, left: 0, ring: '' }); this.close(); },
  stop() { this.quiet(); this.put({ phase: '', end: 0, left: 0, ring: '' }); },
  pause() { const s = this.s; if (s.left) this.put({ end: Date.now() + s.left, left: 0 }); else this.put({ left: Math.max(1000, s.end - Date.now()) }); },

  /* sound: the bell is placed on the sound clock ahead of time, so it also rings when this tab is in the background */
  unlock() { try { this.ac ??= new AudioContext(); if (this.ac.state !== 'running') this.ac.resume().then(() => this.arm()).catch(() => {}); } catch { /* no sound here */ } },
  quiet() { this.bells?.forEach(o => { try { o.stop(); } catch { /* already stopped */ } }); this.bells = []; },
  bell(wait) {
    if (this.s.mute) { this.quiet(); return true; } const A = this.ac; if (!A || A.state !== 'running') return false; this.quiet(); const t0 = A.currentTime + Math.max(.03, wait);
    for (let r = 0; r < 2; r++) [523.25, 783.99].forEach((f, i) => { const t = t0 + r * 2.2 + i * .34, v = A.createGain(); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.17, t + .02); v.gain.exponentialRampToValueAtTime(.0005, t + 1.7); v.connect(A.destination); [[1, 1], [2, .12]].forEach(([m, a]) => { const o = A.createOscillator(), g = A.createGain(); o.frequency.value = f * m; g.gain.value = a; o.connect(g); g.connect(v); o.start(t); o.stop(t + 1.8); this.bells.push(o); }); });
    return true;
  },
  arm() {                                                                       // a worker keeps time even when the browser slows this tab down
    const s = this.s, run = s.phase && !s.left; this.wk?.postMessage(0); this.set = false; if (!run) { if (!s.ring) this.quiet(); return; }
    const w = s.end - Date.now(); if (w <= 0) { this.finish(); return; }
    this.set = this.bell(w / 1000);
    if (!this.wk) try { this.wk = new Worker(URL.createObjectURL(new Blob(['let t;onmessage=e=>{clearTimeout(t);if(e.data)t=setTimeout(()=>postMessage(1),e.data)}']))); this.wk.onmessage = () => this.finish(); } catch { /* the one second tick below is enough */ }
    this.wk?.postMessage(w + 20);
  },
  finish() {
    const s = this.s; if (!s.phase || s.left || Date.now() < s.end - 5) return; const late = Date.now() - s.end > 6e4, was = s.phase, rang = this.set; this.set = false;
    STUDY.set('timer', JSON.stringify({ ...s, phase: '', end: 0, left: 0, ring: was }));
    if (!late) { if (!rang) this.bell(0); try { if (!s.mute) navigator.vibrate?.([300, 150, 300]); } catch { /* fine */ } this.note(was); }
    this.draw(); this.open(); dispatchEvent(new Event('timer'));
  },
  async note(was) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return; const s = this.s, t = was === 'study' ? 'Time for a break' : 'Break is over', o = { body: was === 'study' ? `You studied ${s.study} minutes.` : 'Ready to go back?', tag: 'timer', renotify: true, icon: new URL('icon-192.png', ROOT).href, vibrate: [300, 150, 300], data: location.href };
    try { const r = await navigator.serviceWorker?.getRegistration(); if (r) await r.showNotification(t, o); else new Notification(t, o); } catch { /* the bell still rings */ }
  },

  /* the button at the top and its small window */
  draw() {
    const s = this.s, on = s.phase, b = this.btn; if (!b) return; b.textContent = on ? this.clock() : s.ring ? (s.ring === 'study' ? 'Break?' : 'Back?') : 'Timer'; b.classList.toggle('on', !!(on || s.ring)); b.setAttribute('aria-label', on ? `${on === 'study' ? 'Studying' : 'Break'}, ${b.textContent} left` : 'Study timer');
    const base = this.title ??= document.title; document.title = on ? `${b.textContent} ${on === 'study' ? 'Study' : 'Break'}` : s.ring ? (s.ring === 'study' ? 'Time for a break' : 'Break is over') : base;
    const c = this.box?.querySelector('.big'); if (c && on) c.textContent = this.clock();
  },
  view() {
    const MAXM = 300, s = this.s, pick = (k, L) => `<div class="pick" role="group" aria-label="${k === 'study' ? 'Study minutes' : 'Break minutes'}">${L.map(n => `<button type="button" data-t="${k}:${n}" aria-pressed="${s[k] === n}">${n}</button>`).join('')}<label class="own${L.includes(s[k]) ? '' : ' on'}"><input type="number" inputmode="numeric" min="1" max="${MAXM}" placeholder="Custom" data-own="${k}" value="${L.includes(s[k]) ? '' : s[k]}" aria-label="Your own ${k === 'study' ? 'study' : 'break'} minutes"></label></div>`;
    const N = 'Notification' in window, ios = /iPhone|iPad/.test(navigator.userAgent), p = N ? Notification.permission : '';
    const ask = p === 'granted' ? '<p>You get a notification when it ends. Keep the site open.</p>' : p === 'default' ? '<p>Keep the site open until it ends.</p><button type="button" class="flat" data-t="ask">Also send a notification</button>' : `<p>Keep the site open until it ends.${ios && !N ? ' For notifications on iPhone, press Share, then Add to Home Screen, and open it from there.' : p === 'denied' ? ' Notifications are blocked for this site in your browser settings.' : ''}</p>`;
    this.box.innerHTML = s.phase ? `<h2>${s.phase === 'study' ? 'Studying' : 'Break'}${s.left ? ', paused' : ''}</h2><div class="big">${this.clock()}</div><div class="row"><button type="button" class="go" data-t="pause">${s.left ? 'Continue' : 'Pause'}</button><button type="button" data-t="more">5 more minutes</button><button type="button" data-t="stop">Stop</button></div>`
      : s.ring === 'study' ? `<h2>Time for a break</h2><p>You studied ${s.study} minutes.</p><div class="row"><button type="button" class="go" data-t="rest">Take ${s.rest} minutes</button><button type="button" data-t="study">Keep studying</button><button type="button" data-t="stop">Finish</button></div>`
      : s.ring === 'rest' ? `<h2>Break is over</h2><div class="row"><button type="button" class="go" data-t="study">Study ${s.study} minutes</button><button type="button" data-t="snooze">5 more minutes</button><button type="button" data-t="stop">Finish</button></div>`
      : `<h2>Study for</h2>${pick('study', [15, 25, 40, 50])}<h2>Then a break of</h2>${pick('rest', [5, 10, 15])}<button type="button" class="go wide" data-t="study">Start ${s.study} ${s.study === 1 ? 'minute' : 'minutes'}</button><button type="button" class="flat" data-t="mute">${s.mute ? 'Ring is off. Turn it on' : 'Turn the ring off'}</button>${ask}`;
  },
  open() { this.view(); if (!this.box.open) this.box.showModal(); },
  close() { if (this.box?.open) this.box.close(); },
  init() {
    this.btn = document.querySelector('#timer'); if (!this.btn) return; const d = this.box = document.createElement('dialog'); d.className = 'timer'; d.setAttribute('aria-label', 'Study timer'); document.body.append(d);
    this.btn.onclick = () => { this.unlock(); this.open(); };
    d.addEventListener('click', async e => {
      if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) this.close(); return; }
      const k = e.target.closest('[data-t]')?.dataset.t; if (!k) return; this.unlock();
      if (k.includes(':')) { const [a, n] = k.split(':'); this.put({ [a]: +n }); this.view(); d.querySelector(`[data-t="${k}"]`).focus(); }
      else if (k === 'study' || k === 'rest') this.start(k); else if (k === 'snooze') this.start('rest', 5); else if (k === 'pause') { this.pause(); this.view(); }
      else if (k === 'more') { const s = this.s; this.put(s.left ? { left: s.left + 3e5 } : { end: s.end + 3e5 }); this.view(); } else if (k === 'stop') { this.stop(); this.close(); }
      else if (k === 'mute') { this.put({ mute: !this.s.mute }); this.view(); } else if (k === 'ask') { try { await Notification.requestPermission(); } catch { /* not allowed here */ } this.view(); }
    });
    d.addEventListener('input', e => { const k = e.target.dataset.own, n = Math.round(+e.target.value); if (!k || !(n >= 1 && n <= 300)) return; this.put({ [k]: n }); d.querySelectorAll(`[data-t^="${k}:"]`).forEach(b => b.setAttribute('aria-pressed', +b.dataset.t.split(':')[1] === n)); e.target.parentElement.classList.add('on'); const g = d.querySelector('.wide'); if (g) g.textContent = `Start ${this.s.study} ${this.s.study === 1 ? 'minute' : 'minutes'}`; });
    d.addEventListener('focusout', e => { if (e.target.dataset?.own && e.target.value && !(e.target.value >= 1 && e.target.value <= 300)) { e.target.value = Math.min(300, Math.max(1, Math.round(+e.target.value) || 1)); e.target.dispatchEvent(new Event('input', { bubbles: true })); } });
    addEventListener('pointerdown', () => { if (this.s.phase) this.unlock(); }, { passive: true });          // a new page needs one touch before it may ring
    addEventListener('storage', e => { if (e.key === 'study.timer') { if (!this.s.ring) this.quiet(); this.arm(); this.draw(); if (!this.s.ring) this.close(); dispatchEvent(new Event('timer')); } });
    addEventListener('pageshow', () => { this.arm(); this.draw(); }); document.addEventListener('visibilitychange', () => { if (!document.hidden) { this.finish(); this.draw(); } });
    setInterval(() => { const s = this.s; if (s.phase && !s.left) { if (Date.now() >= s.end) this.finish(); else { this.draw(); dispatchEvent(new Event('timer')); } } }, 1000);
    this.arm(); this.draw(); if (this.s.ring) this.open();
  }
};
const ROOT = new URL('.', document.currentScript.src);
TIMER.init();
