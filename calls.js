/* The sound for a new message, voice messages, calls and group calls. Used by chat.js. The rules live in server/part2.sql */
const SOUND = {
  L: [], get on() { return STUDY.get('quiet') !== '1'; }, set on(v) { STUDY.set('quiet', v ? '' : '1'); if (!v) this.stop(); },
  first(k, me = '') { const [a, b] = STUDY.get('rang').split('|'); if (a === k && b !== me) return false; STUDY.set('rang', `${k}|${me}`); return true; },     // two open tabs: only one of them makes the sound
  note(f, at, len, vol, keep) {
    const A = TIMER.ac; if (!A || A.state !== 'running') return; const t = A.currentTime + .03 + at, g = A.createGain(), o = A.createOscillator(); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0004, t + len);
    o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + len + .05); if (keep) this.L.push(o);
  },
  ping() { if (this.on) [[659.25, 0], [987.77, .11]].forEach(([f, t]) => this.note(f, t, .5, .15)); },
  ring() { this.stop(); if (this.on) for (let r = 0; r < 45; r += 3) [[523.25, 0], [659.25, .2], [783.99, .4], [659.25, .75], [783.99, .95]].forEach(([f, t]) => this.note(f, r + t, .6, .2, true)); },     // all of it is placed ahead of time, so it also rings in the background
  tone() { this.stop(); if (this.on) for (let r = .4; r < 45; r += 3.4) [0, .45].forEach(t => this.note(415.3, r + t, .4, .06, true)); },               // what you hear while the other phone rings
  stop() { this.L.forEach(o => { try { o.stop(); } catch { /* already over */ } }); this.L = []; }
};
['pointerup', 'keydown', 'touchend'].forEach(e => addEventListener(e, () => { if (!TIMER.ac || TIMER.ac.state !== 'running') TIMER.unlock(); }, { passive: true, capture: true }));     // browsers allow sound only after the first tap on a page
const MIC = async () => {
  try { return await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { STUDY.toast(e.name === 'NotAllowedError' ? 'Allow the microphone for this site, then try again' : 'No microphone found'); return null; }
};
/* The microphone of a call: how loud it is (dB), and everything quieter than the line is cut. It runs on the sound thread, so it also works while the page is in the background */
const GATE = `registerProcessor('gate', class extends AudioWorkletProcessor {
  constructor() { super(); this.t = -100; this.e = 0; this.h = 0; this.g = 0; this.n = 0; this.p = -100; this.i = 0; this.B = new Float32Array(8192); this.port.onmessage = e => { this.t = e.data; }; }
  process([a], [b]) {
    const x = a[0], y = b[0]; if (!y) return true; if (!x) { y.fill(0); return true; }
    let s = 0; for (const v of x) s += v * v; s /= x.length; this.e += (s - this.e) * (s > this.e ? .3 : .045); const db = 10 * Math.log10(this.e + 1e-10);
    if (db >= this.t - (this.h > 0 ? 4 : 0)) this.h = sampleRate * .3; else this.h -= x.length;
    const open = this.h > 0, D = Math.round(sampleRate * .02), up = 1 / (sampleRate * .008), down = 1 / (sampleRate * .08);
    for (let k = 0; k < x.length; k++) { this.B[this.i & 8191] = x[k]; this.g = open ? Math.min(1, this.g + up) : Math.max(0, this.g - down); y[k] = this.B[(this.i - D) & 8191] * this.g; this.i++; }
    this.p = Math.max(this.p, db); this.n += x.length; if (this.n > sampleRate * .045) { this.port.postMessage([this.p, open]); this.n = 0; this.p = -100; } return true;
  }
});
registerProcessor('tap', class extends AudioWorkletProcessor {
  constructor() { super(); this.o = new Uint8Array(2560); this.n = 0; this.a = 0; this.c = 0; this.f = 0; this.k = 0; }
  process([[x]]) {
    const r = 16000 / sampleRate; for (let i = 0; i < 128; i++) {
      const v = x ? x[i] : 0; this.a += v; this.c++; this.f += r; if (this.f < 1) continue; this.f -= 1; const m = Math.max(-1, Math.min(1, this.a / this.c)), q = Math.abs(m); this.a = this.c = 0; this.k = Math.max(this.k, q);
      this.o[this.n++] = Math.round(Math.log(1 + 255 * q) / Math.log(256) * 127) | (m < 0 ? 128 : 0); if (this.n === 2560) { this.port.postMessage([this.o.slice(), this.k]); this.n = 0; this.k = 0; }
    } return true;
  }
});`;
const CUT = { get on() { return STUDY.get('cut') !== 'off'; }, get db() { const v = parseFloat(STUDY.get('cutdb')); return v >= -70 && v <= -10 ? v : -55; } };
const RIG = async raw => {
  if (!raw) return null; const mic = raw.getAudioTracks()[0], R = { raw, mic, out: mic, db: -100, open: true, ok: false, swap: null }; let A, node, clean; const wake = () => { if (A && A.state !== 'running' && A.state !== 'closed') A.resume().catch(() => {}); };
  R.line = () => node?.port.postMessage(CUT.on ? CUT.db : -200); R.mute = m => { mic.enabled = !m; }; R.taps = new Set(); R.ctx = () => A?.state === 'running' ? A : null; R.close = () => { removeEventListener('pointerup', wake, true); R.swap = null; raw.getTracks().forEach(t => t.stop()); clean?.stop(); if (A && A.state !== 'closed') A.close().catch(() => {}); A = null; };
  try {
    A = new AudioContext(); const u = URL.createObjectURL(new Blob([GATE], { type: 'text/javascript' })); try { await A.audioWorklet.addModule(u); } finally { URL.revokeObjectURL(u); }
    const low = A.createBiquadFilter(), dest = A.createMediaStreamDestination(); low.type = 'highpass'; low.frequency.value = 100; node = new AudioWorkletNode(A, 'gate', { channelCount: 1, channelCountMode: 'explicit', outputChannelCount: [1] }); node.port.onmessage = e => { [R.db, R.open] = e.data; }; R.line();
    A.createMediaStreamSource(raw).connect(low); low.connect(node); node.connect(dest); clean = dest.stream.getAudioTracks()[0]; const soft = A.createBiquadFilter(), tap = new AudioWorkletNode(A, 'tap', { numberOfOutputs: 0, channelCount: 1, channelCountMode: 'explicit' }); soft.type = 'lowpass'; soft.frequency.value = 7000; node.connect(soft).connect(tap); tap.port.onmessage = e => { for (const f of R.taps) f(...e.data); };
    const pick = () => { if (!A) return; const on = A.state === 'running', t = on ? clean : mic; R.ok = on; if (R.out !== t) { R.out = t; R.swap?.(t); } }; A.onstatechange = pick; addEventListener('pointerup', wake, true); await Promise.race([A.resume(), new Promise(r => setTimeout(r, 500))]); pick();     // no permission for sound yet: send the plain microphone until the first tap
  } catch { R.ok = false; R.out = mic; }
  return R;
};
const LOUD = db => Math.max(0, Math.min(1, (db + 70) / 60)), DB = v => `${v < 0 ? '−' : ''}${Math.abs(Math.round(v))} dB`;
const ICON = (() => { const s = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`, m = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>', p = 'M6.2 3.8 9 4.4l1.2 3.7-1.9 1.6a12 12 0 0 0 6 6l1.6-1.9 3.7 1.2.6 2.8c-.2 1.5-1.4 2.6-3 2.5C10 20 4 14 3.7 6.8c0-1.6 1-2.8 2.5-3Z', d = '<rect x="3" y="4.5" width="18" height="12" rx="2.5"/><path d="M9 20h6';
  const ear = '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="2"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="2"/>'; return { ear: s(ear), vol: s('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/>'), hush: s('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'), deaf: s(ear + '<path d="M4 3l16 18"/>'), mic: s(m), off: s(m + '<path d="M4 4l16 16"/>'), call: s(`<path d="${p}"/>`), bye: s(`<path d="${p}" transform="rotate(135 12 12)"/>`), add: s('<circle cx="9.5" cy="8" r="3.5"/><path d="M3 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M18.5 7.5v6M15.5 10.5h6"/>'), done: s('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), share: s(d + 'M12 13.5v-6M9.5 9.5 12 7l2.5 2.5"/>'), see: s(d + '"/><circle cx="12" cy="10.5" r="2.2"/>'), stop: s('<rect x="6" y="6" width="12" height="12" rx="2.5"/>') }; })();
const MMSS = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------- voice messages ---------- */
const VOICE = ({ el, but }) => {
  const MAX = 180, type = window.MediaRecorder ? ['audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported(t)) : '', a = new Audio(); let R = null, now = 0, ui = null, asked = false;
  const paint = () => ui?.(); ['timeupdate', 'play', 'pause'].forEach(e => a.addEventListener(e, paint)); a.addEventListener('ended', () => { now = 0; paint(); ui = null; }); a.addEventListener('error', () => { if (now) { now = 0; paint(); STUDY.toast('Could not play this one'); } });
  function drop() { a.pause(); const r = R; R = null; if (!r) return; clearInterval(r.t); if (r.m.state !== 'inactive') r.m.stop(); r.s.getTracks().forEach(t => t.stop()); r.bar.remove(); r.form.hidden = false; }
  async function record(form, send) {                                           // the message box turns into: Cancel, time, Send
    if (R || asked) return; asked = true; a.pause(); const s = await MIC(); asked = false; if (!s) return; if (!form.isConnected || form.closest('[hidden]')) { s.getTracks().forEach(t => t.stop()); return; }
    const m = new MediaRecorder(s, { mimeType: type, audioBitsPerSecond: 32000 }), L = [], bar = el('div', 'say rec'), time = el('span', '', '0:00'), t0 = performance.now(), secs = () => Math.min(MAX, (performance.now() - t0) / 1000); let got = 0; const r = R = { m, s, bar, form };
    const end = new Promise(ok => { m.onstop = ok; }); m.ondataavailable = e => { if (e.data.size) L.push(e.data); }; const halt = () => { if (got) return; got = secs(); clearInterval(r.t); if (m.state !== 'inactive') m.stop(); s.getTracks().forEach(t => t.stop()); };
    const go = but('Send', async () => { halt(); go.disabled = true; await end; if (R !== r) return; if (got < .7) { drop(); STUDY.toast('Too short. Press Voice, talk, then Send'); return; } const kind = type.split(';')[0]; if (await send(new Blob(L, { type: kind }), { 'audio/mp4': 'm4a', 'audio/webm': 'webm', 'audio/ogg': 'ogg' }[kind], Math.max(1, Math.round(got)))) { if (R === r) drop(); } else go.disabled = false; }, 'go');
    r.t = setInterval(() => { time.textContent = MMSS(secs()); if (secs() >= MAX) halt(); }, 200); time.setAttribute('role', 'timer'); bar.append(but('Cancel', drop, 'pl'), el('i', 'reddot'), time, go); form.hidden = true; form.after(bar); m.start(1000); go.focus({ preventScroll: true });
  }
  function player(m, link) {
    const d = el('div', 'voice'), r = el('input'), t = el('span'), b = but('Play', play); r.type = 'range'; r.min = 0; r.max = m.secs; r.step = .1; r.setAttribute('aria-label', 'Place in the voice message'); let u = '', at = 0; const get = async () => { const x = await link(m.audio); if (x) { u = x; at = Date.now(); } return u; }; get();
    const draw = () => { const me = now === m.id, on = me && !a.paused, c = me ? Math.min(m.secs, a.currentTime) : 0; b.textContent = on ? 'Pause' : 'Play'; r.value = c; r.style.setProperty('--at', `${100 * c / m.secs}%`); t.textContent = MMSS(me && c ? c : m.secs); };
    async function play() { if (now === m.id) { if (a.paused) a.play().catch(() => {}); else a.pause(); return; } a.pause(); now = 0; ui?.(); if (!u || Date.now() - at > 32e5) await get(); if (!u) { STUDY.toast('Could not play this one'); return; } now = m.id; ui = draw; a.src = u; if (+r.value) a.currentTime = +r.value; a.play().catch(() => {}); draw(); }
    r.oninput = () => { if (now === m.id) a.currentTime = +r.value; r.style.setProperty('--at', `${100 * r.value / m.secs}%`); }; if (now === m.id) ui = draw; d.append(b, r, t); draw(); return d;
  }
  addEventListener('pagehide', drop); return { can: !!type && !!navigator.mediaDevices?.getUserMedia, record, player, drop, get busy() { return !!R; } };
};

/* ---------- calls ---------- */
const CALLS = K => {
  const { el, but } = K, can = !!navigator.mediaDevices?.getUserMedia && !!window.RTCPeerConnection, rand = () => [...crypto.getRandomValues(new Uint8Array(9))].map(x => x.toString(16).padStart(2, '0')).join(''), tab = rand(), quiet = p => Promise.resolve(p).catch(() => {});
  let ok = false, list = [], cur = null, busy = false, again = false, opening = false, ask = null, sig = ''; const first = new Map(), done = new Set(), no = new Set(), told = new Set(JSON.parse(sessionStorage.getItem('told') || '[]'));
  const rpc = async (f, a) => { const { data, error } = await K.db().rpc(f, a); if (error) throw error; return data; }, send = (to, kind, o) => K.db().from('signals').insert({ to_id: to, kind, data: JSON.stringify({ c: cur?.id, ...o }) }).then(r => { if (r.error) throw r.error; });
  const card = el('section', 'callbar'), box = el('div'); card.hidden = true; card.setAttribute('aria-label', 'Call'); box.hidden = true; document.body.append(card, box); DRAG(card, 'call'); const meId = () => K.me().id, others = c => c.people.filter(p => p.id !== meId()), here = c => c.people.filter(p => p.state === 'in');
  const names = L => { const n = L.map(p => K.who(p.id)); return n.length < 3 ? n.join(' and ') : `${n.slice(0, 2).join(', ')} and ${n.length - 2} more`; };

  /* going in and out */
  async function start(to, also = []) {                                         // to = a person, or 'all'. also = the other people of a group
    if (opening || cur) return; opening = true; TIMER.unlock(); const s = await RIG(await MIC()); if (s) try { enter(await rpc('call_start', { p_to: to === 'all' ? null : to, p_tab: tab }), s); if (to !== 'all') { cur.to = to; SOUND.tone(); also.forEach(p => quiet(rpc('call_add', { p_call: cur.id, p_person: p }))); } } catch (e) { s.close(); K.toast(/full/.test(e.message) ? 'This call is full' : /slow down/.test(e.message) ? 'Too many calls. Wait a minute' : 'Could not call. Try again'); } opening = false; draw();
  }
  async function join(id, back) {
    if (opening || cur?.id === id) return; opening = true; TIMER.unlock(); const s = await RIG(await MIC()); if (s) try { if (cur) close(); const r = await rpc('call_join', { p_call: id, p_tab: tab }); if (r !== 'ok') { s.close(); if (!back) K.toast(r === 'full' ? 'This call is full' : 'This call is over'); } else { enter(id, s); if (back) { cur.t0 = back.t0; mute(back.mute); if (back.deaf) { deafen(true); cur.was = back.was; } } } } catch { s.close(); K.toast('Could not join. Try again'); } opening = false; draw(); sync();
  }
  function enter(id, s) { SOUND.stop(); hush(); cur = { id, s, via: new Map(), peers: new Map(), t0: 0, muted: false, met: false, gone: 0, adding: false }; cur.tick = setInterval(() => { sync(); K.poll(); }, 2000); cur.talk = setInterval(talk, 80); s.swap = t => { for (const p of cur?.peers.values() || []) p.pc?.getSenders()[0]?.replaceTrack(t).catch(() => {}); }; panel.shut(); s.mic.addEventListener('ended', () => { if (cur?.s === s) K.toast('The microphone stopped. Leave and join again'); }); sync(); }
  function close(t) { const c = cur; if (!c) return; cur = null; clearInterval(c.tick); clearInterval(c.talk); SOUND.stop(); for (const p of c.peers.values()) shut(p); for (const w of c.via.values()) { w.link?.close(); w.link = null; } c.s.taps.clear(); c.s.close(); if (t) K.toast(t); draw(); }
  const leave = t => { const id = cur?.id; close(t); if (id) quiet(rpc('call_leave', { p_call: id }).then(sync)); }, mute = m => { if (!cur) return; cur.muted = m; cur.s.mute(m); for (const p of cur.peers.values()) tell(p); draw(); };
  const tell = p => { for (const [id, w] of cur?.via || []) if (cur.peers.get(id) === p) w.state?.(); if (cur && p.ch?.readyState === 'open') p.ch.send(JSON.stringify({ m: cur.muted, d: !!cur.deaf })); };              // the others see that you are muted or deafened
  /* how loud each person is for you: 0 to 200, and off. Kept on this device. Over 100, and on an iPhone, the sound goes through a gain */
  const vol = id => { const v = STUDY.json('vol', {})[id] || {}; return { v: Number.isFinite(v.v) ? Math.max(0, Math.min(200, v.v)) : 100, off: !!v.off }; }, keep = (id, o) => { const L = STUDY.json('vol', {}); L[id] = { ...vol(id), ...o }; STUDY.set('vol', JSON.stringify(L)); hear(id); };
  const fixed = (() => { const a = el('audio'); a.volume = .5; return a.volume !== .5; })();
  function hear(id) {
    const p = cur?.peers.get(id), g = cur?.via.get(id)?.g, { v, off } = vol(id), no = off || !!cur?.deaf || !v; if (g) g.gain.value = no ? 0 : v / 100; if (!p?.a) return; const A = TIMER.ac, up = v > 100 || (fixed && v < 100), gain = up && A?.state === 'running' && p.a.srcObject;
    if (gain && !p.g) { p.g = A.createGain(); A.createMediaStreamSource(p.a.srcObject).connect(p.g).connect(A.destination); } if (p.g) p.g.gain.value = gain && !no ? v / 100 : 0; p.a.volume = Math.min(1, v / 100); p.a.muted = no || !!gain;
  }
  addEventListener('pointerup', () => { if (cur) { TIMER.unlock(); setTimeout(() => { for (const id of cur?.peers.keys() || []) hear(id); }, 200); } });
  const deafen = d => { if (!cur) return; if (d) cur.was = cur.muted; cur.deaf = d; for (const id of cur.peers.keys()) hear(id); mute(d || !!cur.was); };   // you hear nobody and nobody hears you, then back to how it was

  /* one straight line to every other person. The smaller id makes the offer, the other one can ask for it */
  const shut = p => { p.pc?.close(); p.a?.remove(); p.g?.disconnect(); p.g = null; }, live = p => p.pc?.connectionState === 'connected';
  function peer(id, key) {
    const c = cur, old = c.peers.get(id); if (old) shut(old); const pc = new RTCPeerConnection(ICE), a = el('audio'), p = { pc, a, key, at: Date.now(), tries: (old?.tries || 0) + 1, was: old?.was, is: old?.is }; a.autoplay = true; a.setAttribute('playsinline', ''); box.append(a); c.peers.set(id, p); hear(id); p.ch = pc.createDataChannel('state', { negotiated: true, id: 0 }); p.ch.onopen = () => tell(p); p.ch.onmessage = e => { try { const o = JSON.parse(e.data); p.is = o.d === true ? 'Deafened' : o.m === true ? 'Muted' : ''; if (c === cur) draw(); } catch { /* not ours */ } }; pc.addTrack(c.s.out, new MediaStream([c.s.out]));
    pc.ontrack = e => { a.srcObject = e.streams[0]; hear(id); const go = () => a.play().catch(() => { K.toast('Tap the page to hear the call'); addEventListener('pointerup', go, { once: true }); }); go(); };
    pc.onconnectionstatechange = () => { if (c !== cur || c.peers.get(id) !== p) return; if (live(p)) { p.tries = 0; way(id).since = Date.now(); stopvia(way(id)); p.up = p.was = true; p.down = 0; c.t0 ||= Date.now(); SOUND.stop(); } else if (pc.connectionState === 'failed') { p.at = 0; connect(id); } else if (pc.connectionState === 'disconnected') p.down = Date.now(); draw(); }; return p;
  }
  /* the backup way: starts when the straight one is not there after 5 seconds, and stops when it comes */
  const via = id => { const w = cur?.via.get(id); return !!w?.link && Date.now() - w.seen < 9000; }, stopvia = w => { if (!w?.link) return; w.link.close(); w.link = null; cur?.s.taps.delete(w.tap); clearTimeout(w.g?.end); w.g?.disconnect(); w.g = null; w.seen = 0; };
  const TAB = Float32Array.from({ length: 256 }, (_, i) => (i & 128 ? -1 : 1) * (Math.pow(256, (i & 127) / 127) - 1) / 255);
  const way = id => { let w = cur.via.get(id); if (!w) cur.via.set(id, w = { since: Date.now(), seen: 0 }); return w; };
  function backup(id) {
    const c = cur, p = c.peers.get(id); const w = way(id); if (live(p || {})) { w.since = Date.now(); stopvia(w); return; }
    if (w.link || !w.r || Date.now() - w.since < 5000) return; if (!c.s.ctx()) { if (!c.tapme) { c.tapme = true; K.toast('Tap the page to hear the call'); } return; } let next = 0, told = 0; const state = () => { told = Date.now(); w.link?.say(0, new TextEncoder().encode(JSON.stringify({ m: c.muted, d: !!c.deaf }))); }; w.state = state;
    w.link = LINK.open(K.db(), w.r, (kind, u) => {
      if (c !== cur || !w.link) return; const first = !via(id); w.seen = Date.now(); if (first) { c.t0 ||= Date.now(); SOUND.stop(); state(); hear(id); draw(); }
      if (kind === 0) { try { const o = JSON.parse(new TextDecoder().decode(u)), q = c.peers.get(id), is = o.d === true ? 'Deafened' : o.m === true ? 'Muted' : ''; if (q && q.is !== is) { q.is = is; draw(); } } catch { /* not ours */ } return; }
      const A = c.s.ctx(); if (kind !== 1 || !A || u.length !== 2560 || live(c.peers.get(id) || {})) return; if (!w.g) { w.g = A.createGain(); w.g.connect(A.destination); hear(id); }
      const b = A.createBuffer(1, 2560, 16000), f = b.getChannelData(0), n = A.createBufferSource(); let top = 0; for (let i = 0; i < 2560; i++) { f[i] = TAB[u[i]]; top = Math.max(top, Math.abs(f[i])); } if (top > .02) w.heard = Date.now();
      if (next < A.currentTime + .02 || next > A.currentTime + .7) next = A.currentTime + .14; n.buffer = b; n.connect(w.g); n.start(next); next += .16;                 // a little waiting room, and never far behind
    });
    let quietly = 9; w.tap = (u, top) => { if (c !== cur || !w.link) return; if (Date.now() - told > 3000) state(); if (live(c.peers.get(id) || {})) return; quietly = top > .0015 && !c.muted ? 0 : quietly + 1; if (quietly < 3 && via(id)) w.link.say(1, u); }; c.s.taps.add(w.tap);   // silence is not sent
  }
  async function connect(id) {
    const c = cur, p = c.peers.get(id); if (p && (live(p) || (p.at && Date.now() - p.at < (via(id) ? 60000 : 15000) && !(p.down && Date.now() - p.down > 6000)))) return;
    if (meId() > id) { if (!p) c.peers.set(id, { at: Date.now(), tries: 1 }); else { p.at = Date.now(); p.down = 0; p.tries++; } quiet(send(id, 'c-hi')); draw(); return; }
    const key = rand(), n = peer(id, key); way(id).r ||= LINK.make(); draw(); try { await n.pc.setLocalDescription(await n.pc.createOffer()); await GATHERED(n.pc); if (cur === c && c.peers.get(id) === n) await send(id, 'c-offer', { k: key, d: n.pc.localDescription, r: way(id).r }); } catch { n.at = Date.now() - 9000; }
  }
  async function on(s) {                                                        // notes from the other browsers
    if (done.has(s.id)) return; if (!first.has(s.id)) first.set(s.id, Date.now()); const drop = () => { done.add(s.id); first.delete(s.id); quiet(K.db().from('signals').delete().eq('id', s.id)); };
    if (s.kind === 'call') { drop(); sync(); return; } let o; try { o = JSON.parse(s.data); } catch { drop(); return; } if (!cur || o.c !== cur.id) { if (Date.now() - first.get(s.id) > 2e4) drop(); return; } drop();   // maybe it is for another tab: leave it there for a while
    const c = cur, id = s.sender, inside = () => list.find(x => x.id === c.id)?.people.some(p => p.id === id && p.state === 'in'); if (!inside()) { await sync(true); if (cur !== c || !inside()) return; }     // only people of this call
    try {
      const p = c.peers.get(id); if (s.kind === 'c-hi') { if (meId() < id && !(p && !p.up && Date.now() - p.at < 9000)) { if (p) { p.pc?.close(); p.at = 0; } connect(id); } }
      else if (s.kind === 'c-offer' && meId() > id) { const n = peer(id, o.k), w = way(id); if (LINK.ok(o.r) && o.r.t !== w.r?.t) { stopvia(w); w.r = { t: o.r.t, s: o.r.s }; } await n.pc.setRemoteDescription(o.d); await n.pc.setLocalDescription(await n.pc.createAnswer()); await GATHERED(n.pc); if (cur === c && c.peers.get(id) === n) await send(id, 'c-answer', { k: o.k, d: n.pc.localDescription }); }
      else if (s.kind === 'c-answer' && p?.key === o.k && p.pc.signalingState === 'have-local-offer') await p.pc.setRemoteDescription(o.d);
    } catch { /* tried again by sync */ }
  }

  /* what is going on, from the server */
  async function sync(wait) {
    if (busy) { again = true; if (wait) await busy; return; } let free; busy = new Promise(r => { free = r; });
    try { const c = cur, L = await Promise.race([rpc('calls_now', { p_call: c?.id ?? null, p_tab: tab }), new Promise((_, j) => setTimeout(() => j(Error('slow')), 12000))]); ok = can; list = L; if (cur === c) look(); } catch (e) { if (e.code === 'PGRST202') ok = false; } busy = false; free(); if (again) { again = false; sync(); }
  }
  function look() {
    if (cur) {
      const c = list.find(x => x.id === cur.id);
      if (!c || c.mine !== 'in') { if (++cur.gone > 1) close('The call is over'); } else if (c.tab !== tab) close('The call moved to another tab');
      else { cur.gone = 0; const O = others(c), I = O.filter(p => p.state === 'in'); if (I.length) { cur.met = true; if (!cur.to || I.length) SOUND.stop(); } for (const [id, p] of cur.peers) if (!I.some(x => x.id === id)) { shut(p); cur.peers.delete(id); } for (const [id, w] of cur.via) if (!I.some(x => x.id === id)) { stopvia(w); cur.via.delete(id); } I.forEach(p => { connect(p.id); backup(p.id); }); if (!O.length && !c.open) leave(cur.met ? 'The call is over' : `${cur.to ? K.who(cur.to) : 'They'} did not answer`); }
    }
    const r = list.find(x => x.rings && x.id !== cur?.id && !no.has(x.id)); if (ask && ask.id !== r?.id && !ask.open) hush(); if (r && !ask) incoming(r);
    const g = list.find(x => x.open && x.id !== cur?.id); if (ask?.open && ask.id !== g?.id) hush(); if (g && !r && !told.has(g.id)) { told.add(g.id); sessionStorage.setItem('told', JSON.stringify([...told].slice(-20))); if (g.mine !== 'in' && g.age < 90 && g.starter !== meId() && !ask) incoming(g); }
    const n = JSON.stringify(list.map(x => [x.id, x.people])); if (n !== sig) { sig = n; K.draw(); } draw();
  }
  function hush() { if (!ask) return; const a = ask; ask = null; SOUND.stop(); if (a.d.open) a.d.close(); a.d.remove(); }
  function incoming(c) {
    const d = el('dialog', c.open ? 'timer asked note' : 'timer asked'), r = el('div', 'row'), O = here(c).filter(p => p.id !== c.starter), name = K.who(c.starter), end = () => { hush(); if (!c.open) { no.add(c.id); setTimeout(() => no.delete(c.id), 6000); quiet(rpc('call_leave', { p_call: c.id })); } }; ask = { d, id: c.id, open: c.open };
    r.append(but(c.open ? 'Join' : 'Answer', () => { hush(); join(c.id); }, 'go'), but(c.open ? 'Not now' : 'Decline', end)); d.setAttribute('aria-label', 'Call'); d.append(el('h2', '', c.open ? `${name} started a call for everyone` : `${name} is calling`)); if (!c.open && O.length) d.append(el('p', '', `Also in the call: ${names(O)}`)); if (cur) d.append(el('p', '', 'You leave the call you are in.')); d.append(r); d.oncancel = e => { e.preventDefault(); end(); }; document.body.append(d); if (c.open) d.show(); else d.showModal();
    if (c.open) setTimeout(() => { if (ask?.d === d) hush(); }, 20000); if (SOUND.first('c' + c.id, tab)) { if (c.open || cur) SOUND.ping(); else SOUND.ring(); } K.note(c.open ? `${name} started a call for everyone` : `${name} is calling`);
  }

  /* the small card while you are in a call */
  let was = ''; const time = el('span', 'time'), clock = () => { time.textContent = cur?.t0 ? MMSS((Date.now() - cur.t0) / 1000) : ''; };
  function draw() {
    document.documentElement.toggleAttribute('data-call', !!cur); card.hidden = !cur; if (!cur) { was = ''; return; } clock(); const c = list.find(x => x.id === cur.id), O = c ? others(c) : cur.to ? [{ id: cur.to, state: 'ring' }] : [];
    const st = p => { if (p.state === 'ring') return 'Ringing'; const q = cur.peers.get(p.id); return (q && live(q)) || via(p.id) ? '' : q?.was ? 'Reconnecting' : q?.tries > 3 ? 'Could not connect. Try another Wi-Fi' : 'Connecting'; }, free = cur.adding ? K.people().filter(p => p.id !== meId() && K.online(p) && !O.some(x => x.id === p.id)) : [];
    const Sc = K.screens && K.screens(), n = JSON.stringify([O.map(p => [p.id, K.who(p.id), st(p), cur.peers.get(p.id)?.is, vol(p.id).off]), cur.who, cur.muted, cur.deaf, cur.adding, free.map(p => p.id), c?.open, STUDY.get('callsmall'), Sc ? Sc.shares().map(x => [x.sender, x.to_id]) : 0, Sc ? Sc.mine() : 0]); if (n === was || cur.hold) return; was = n; const wasin = document.activeElement?.type === 'range' && card.contains(document.activeElement), f = card.contains(document.activeElement) ? document.activeElement.textContent : '';
    const h = el('div', 'top2'), P = el('div', 'ppl'), r = el('div', 'row2'), small = STUDY.get('callsmall') === '1' && !cur.adding, ic = (b, k) => { b.insertAdjacentHTML('afterbegin', ICON[k]); return b; };
    const face = (tag, id, name, label, t) => { const s = el(tag, 'pp'), a = el('i', 'face', [...name][0]?.toUpperCase() || '?'); a.setAttribute('aria-hidden', 'true'); s.dataset.id = id; s.append(a, el('b', '', label)); if (t) s.append(el('small', '', t)); return s; };
    card.classList.toggle('small', small);
    if (small) { const pill = but('', () => { STUDY.set('callsmall', ''); cur.adding = false; draw(); }, 'mini'); pill.setAttribute('aria-label', `Open call${O.length ? ', ' + names(O) : ''}`); pill.insertAdjacentHTML('afterbegin', ICON.call); pill.append(time, el('em', 'dot')); card.replaceChildren(pill); talk(); document.documentElement.style.setProperty('--callh', `${card.offsetHeight}px`); return; }
    h.append(el('b', '', c?.open ? 'Call for everyone' : O.length > 1 ? 'Group call' : 'Call'), time, but('Smaller', () => { STUDY.set('callsmall', '1'); cur.adding = false; draw(); }, 'size'));
    const you = face('div', 'me', K.me().name || 'You', 'You'); you.classList.add('me'); you.classList.toggle('mut', cur.muted); you.append(el('em')); if (cur.muted) you.firstChild.insertAdjacentHTML('beforeend', `<u>${ICON[cur.deaf ? 'deaf' : 'off']}</u>`);
    O.forEach(p => {
      const s = face('span', p.id, K.who(p.id), K.who(p.id), st(p)), is = cur.peers.get(p.id)?.is, open = cur.who === p.id; P.append(s); if (st(p)) return;
      if (is) { s.append(el('em', 'is', is)); s.firstChild.insertAdjacentHTML('beforeend', `<u>${ICON[is === 'Muted' ? 'off' : 'deaf']}</u>`); }
      const v = el('span', 'vv'); v.innerHTML = ICON[vol(p.id).off ? 'hush' : 'vol']; v.append(el('b', '', vol(p.id).off ? 'Off' : vol(p.id).v + '%')); s.append(v); const b = but('', () => { cur.who = open ? '' : p.id; cur.adding = false; draw(); }, 'hit'); b.setAttribute('aria-label', `Volume of ${K.who(p.id)}`); b.setAttribute('aria-expanded', open); s.append(b); s.classList.toggle('open', open);
    }); P.append(you);
    const V = el('div', 'volbox'), w = cur.who && O.find(p => p.id === cur.who && !st(p)); if (w) {
      const i = el('input'), x = el('b', 'pc', vol(w.id).v + '%'), row = el('div', 'vr'); i.type = 'range'; i.min = 0; i.max = 200; i.step = 5; i.value = vol(w.id).v; i.setAttribute('aria-label', `Volume of ${K.who(w.id)}`); const free = () => { if (cur) { cur.hold = false; draw(); } };
      i.onpointerdown = () => { cur.hold = true; }; i.onpointerup = i.onpointercancel = i.onchange = free; i.oninput = () => { keep(w.id, { v: +i.value, off: false }); x.textContent = i.value + '%'; const t = P.querySelector(`[data-id="${w.id}"] .vv b`); if (t) t.textContent = i.value + '%'; };
      row.append(i, x); V.append(el('p', '', `How loud ${K.who(w.id)} is for you`), row, ic(but(vol(w.id).off ? `Hear ${K.who(w.id)} again` : `Mute ${K.who(w.id)} for me`, () => { keep(w.id, { off: !vol(w.id).off }); draw(); }, vol(w.id).off ? 'off' : ''), vol(w.id).off ? 'vol' : 'hush'));
    }
    const line = but('', () => panel.open(), 'mline'); line.setAttribute('aria-label', 'Microphone settings'); line.innerHTML = `${ICON[cur.muted ? 'off' : 'mic']}<span class="lv"><i></i><u></u></span><span class="n"></span>`;
    const sh = el('div', 'shrow'); if (Sc) { O.forEach(p => { if (Sc.shares().some(x => x.sender === p.id && (!x.to_id || x.to_id === meId()))) sh.append(ic(but(`Watch ${K.who(p.id)}’s screen`, () => Sc.watch(p.id), 'go'), 'see')); }); if (Sc.mine()) sh.append(ic(but('Stop sharing', () => Sc.stop(), 'off'), 'stop')); else if (Sc.can) { const one = !c?.open && O.length === 1; sh.append(ic(but(one ? 'Share my screen' : 'Share my screen with everyone', () => Sc.share(one ? O[0].id : 'all')), 'share')); } }
    const m = ic(but(cur.muted ? 'Unmute' : 'Mute', () => { if (cur.deaf) { cur.was = false; deafen(false); } else mute(!cur.muted); }, cur.muted ? 'off' : ''), cur.muted ? 'off' : 'mic'), q = ic(but(cur.deaf ? 'Undeafen' : 'Deafen', () => deafen(!cur.deaf), cur.deaf ? 'off' : ''), cur.deaf ? 'deaf' : 'ear'), a = ic(but(cur.adding ? 'Done' : 'Add', () => { cur.adding = !cur.adding; cur.who = ''; draw(); }), cur.adding ? 'done' : 'add'); r.append(m, q, a, ic(but('Leave', () => leave(), 'bye'), 'bye')); card.replaceChildren(h, P, ...(V.childElementCount ? [V] : []), line); if (!O.length) line.before(el('p', '', 'Waiting for the others to join'));
    if (cur.adding) { const A = el('div', 'ppl add'); if (free.length) card.append(el('p', '', 'Who do you want to call?')); if (!free.length) A.append(el('p', '', 'Nobody else is online')); free.forEach(p => A.append(but(p.name, async e => { const b = e.currentTarget; b.disabled = true; try { K.toast(await rpc('call_add', { p_call: cur.id, p_person: p.id }) ? `Calling ${p.name}` : 'Wait a moment, then try again'); } catch { K.toast('Could not call. Try again'); } b.disabled = false; sync(); }))); card.append(A); } if (sh.childElementCount) card.append(sh); card.append(r); talk(); document.documentElement.style.setProperty('--callh', `${card.offsetHeight}px`);
    if (wasin) V.querySelector('input')?.focus(); else if (f) [...card.querySelectorAll('button')].find(b => b.textContent === f || (/ute$/.test(f) && b === m) || (/eafen$/.test(f) && b === q) || (/^(Add|Done)$/.test(f) && b === a) || (/er$/.test(f) && b.className === 'size'))?.focus();
  }
  const level = (box, s, muted) => { const v = box?.querySelector('.lv'); if (!v) return; v.style.setProperty('--v', muted ? 0 : LOUD(s.db)); v.style.setProperty('--t', LOUD(CUT.db)); v.classList.toggle('cuts', CUT.on); v.classList.toggle('sent', !muted && s.open && s.db > -65); };
  function talk() {
    if (!cur) return; clock(); const s = cur.s, say = !cur.muted && s.ok && s.open && s.db > Math.max(-55, CUT.on ? CUT.db - 4 : -55), me = card.querySelector('.me'); if (say) cur.said = Date.now(); const on = !cur.muted && Date.now() - (cur.said || 0) < 400;
    const face = (e, on, db) => { if (!e) return; e.classList.toggle('talks', on); e.style.setProperty('--v', on ? LOUD(db).toFixed(2) : 0); }; face(me, on, s.db); const md = card.querySelector('.mini .dot'); if (md) md.classList.toggle('on', on && !cur.muted); if (me) { const t = cur.deaf ? 'Deafened' : cur.muted ? 'Muted' : !s.ok ? 'Mic on' : on ? 'Talking' : 'Quiet', e = me.lastChild; if (e.textContent !== t) e.textContent = t; }
    level(card, s, cur.muted); const n = card.querySelector('.mline .n'), t = cur.muted ? 'Muted' : s.ok ? DB(Math.max(-70, s.db)) : 'Mic'; if (n && Date.now() - (n.at || 0) > 240) { n.at = Date.now(); n.textContent = t; }
    for (const [id, p] of cur.peers) { const v = p.pc?.getReceivers()[0]?.getSynchronizationSources?.()[0]?.audioLevel || 0; if (v > .015) p.heard = Date.now(); p.heard = Math.max(p.heard || 0, cur.via.get(id)?.heard || 0); face(card.querySelector(`[data-id="${id}"]`), Date.now() - (p.heard || 0) < 500, live(p) ? 20 * Math.log10(v + 1e-5) : -25); }
  }

  /* the microphone box: how loud you are in dB, and the line below which nothing is sent. It works before a call too */
  const panel = (() => {
    let d = null, own = null, T = 0, busy = false; const rig = () => cur?.s || own, shut = () => { clearInterval(T); own?.close(); own = null; if (d) { const x = d; d = null; if (x.open) x.close(); x.remove(); } };
    async function open() {
      if (d || busy) return; if (!cur) { busy = true; TIMER.unlock(); own = await RIG(await MIC()); busy = false; if (!own) return; if (cur) { own.close(); own = null; } }
      d = el('dialog', 'timer micbox'); d.setAttribute('aria-label', 'Microphone'); const big = el('b', 'db'), say = el('p', 'st'), wrap = el('div', 'gauge'), lv = el('span', 'lv'), i = el('input'), lab = el('p', 'cutl'), auto = but('Set it for me', learn), tog = but('', () => { STUDY.set('cut', CUT.on ? 'off' : ''); set(); }), r = el('div', 'row'); let test = 0;
      lv.append(el('i'), el('u')); i.type = 'range'; i.min = -70; i.max = -10; i.step = 1; i.value = CUT.db; i.setAttribute('aria-label', 'Cut every sound quieter than this'); wrap.append(lv, i);
      const set = () => { rig()?.line(); i.disabled = !CUT.on; i.setAttribute('aria-valuetext', DB(CUT.db)); lab.textContent = CUT.on ? `Sounds quieter than ${DB(CUT.db)} are not sent. Drag the line to change it.` : 'Every sound is sent.'; tog.textContent = CUT.on ? 'Send every sound' : 'Cut quiet sounds'; };
      i.oninput = () => { STUDY.set('cutdb', i.value); set(); };
      async function learn() {                                                  // listens to the room for 3 seconds and puts the line just above it
        const s = rig(); if (test || !s?.ok) return; if (cur?.muted) { K.toast('Unmute first'); return; } auto.disabled = true; const L = []; test = Date.now() + 3300; while (d && Date.now() < test) { await new Promise(r => setTimeout(r, 50)); if (test - Date.now() < 3000) L.push(s.db); } test = 0; if (!d) return; auto.disabled = false; L.sort((a, b) => a - b); const v = Math.max(-65, Math.min(-22, Math.round(L[Math.floor(L.length * .9)] + 7))); STUDY.set('cut', ''); STUDY.set('cutdb', v); i.value = v; set(); K.toast('Done. Now talk: the bar must pass the line');
      }
      const paint = () => { const s = rig(); if (!d) return; if (!s) { shut(); return; } const m = !!cur?.muted; level(d, s, m); if (Date.now() - (big.at || 0) > 200) { big.at = Date.now(); big.textContent = m ? 'Muted' : s.ok ? DB(Math.max(-70, s.db)) : '—'; const loud = s.db > -65, t = test ? `Stay quiet… ${Math.max(1, Math.ceil((test - Date.now()) / 1000))}` : m ? 'Nobody hears you' : !s.ok ? 'Tap here once to see the level' : s.open && loud ? (cur ? 'The others hear this' : 'The others would hear this') : 'Nothing is sent now'; if (say.textContent !== t) say.textContent = t; d.classList.toggle('hot', !test && !m && s.ok && s.open && loud); } };
      const x = but('Done', shut, 'go'); r.append(auto, tog); d.append(el('h2', '', 'Microphone'), big, say, wrap, lab, r, x); d.oncancel = e => { e.preventDefault(); shut(); }; document.body.append(d); set(); d.showModal(); paint(); T = setInterval(paint, 50);
    }
    addEventListener('pagehide', shut); return { open, shut };
  })();

  /* changing page keeps you in the call: the next page joins again by itself */
  addEventListener('pagehide', () => { SOUND.stop(); if (ask) STUDY.set('rang', ''); if (!cur) return; sessionStorage.setItem('call', JSON.stringify({ id: cur.id, at: Date.now(), t0: cur.t0, mute: cur.muted, deaf: cur.deaf, was: cur.was })); close(); });
  const resume = () => { let o; try { o = JSON.parse(sessionStorage.getItem('call')); } catch { /* none */ } sessionStorage.removeItem('call'); if (o && Date.now() - o.at < 3e4) join(o.id, o); }; addEventListener('pageshow', e => { if (e.persisted && ok) resume(); });
  return {
    on, async begin() { await sync(); if (ok) { K.draw(); resume(); } }, sync, off() { if (cur) leave(); panel.shut(); hush(); }, get ok() { return ok; }, get cur() { return cur; }, count: () => { const c = list.find(x => x.open); return c ? here(c).length : 0; },
    mic: () => ok && !cur ? but('Check my mic', () => panel.open()) : null,
    button(r, group) { const c = r === 'all' && list.find(x => x.open); if (!ok || cur) return null; if (group) return but('Call the group', () => { const L = group().slice(0, 7); if (L.length) start(L[0], L.slice(1)); else K.toast('Nobody else in this group is online'); }); return c ? but(`Join the call (${here(c).length})`, () => join(c.id), 'go') : but(r === 'all' ? 'Call everyone' : 'Call', () => start(r)); }
  };
};
