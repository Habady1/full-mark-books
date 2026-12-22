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
  const card = el('section', 'callbar'), box = el('div'); card.hidden = true; card.setAttribute('aria-label', 'Call'); box.hidden = true; document.body.append(card, box); const meId = () => K.me().id, others = c => c.people.filter(p => p.id !== meId()), here = c => c.people.filter(p => p.state === 'in');
  const names = L => { const n = L.map(p => K.who(p.id)); return n.length < 3 ? n.join(' and ') : `${n.slice(0, 2).join(', ')} and ${n.length - 2} more`; };

  /* going in and out */
  async function start(to) {                                                    // to = a person, or 'all'
    if (opening || cur) return; opening = true; TIMER.unlock(); const s = await MIC(); if (s) try { enter(await rpc('call_start', { p_to: to === 'all' ? null : to, p_tab: tab }), s); if (to !== 'all') { cur.to = to; SOUND.tone(); } } catch (e) { s.getTracks().forEach(t => t.stop()); K.toast(/full/.test(e.message) ? 'This call is full' : /slow down/.test(e.message) ? 'Too many calls. Wait a minute' : 'Could not call. Try again'); } opening = false; draw();
  }
  async function join(id, back) {
    if (opening || cur?.id === id) return; opening = true; TIMER.unlock(); const s = await MIC(); if (s) try { if (cur) close(); const r = await rpc('call_join', { p_call: id, p_tab: tab }); if (r !== 'ok') { s.getTracks().forEach(t => t.stop()); if (!back) K.toast(r === 'full' ? 'This call is full' : 'This call is over'); } else { enter(id, s); if (back) { cur.t0 = back.t0; mute(back.mute); } } } catch { s.getTracks().forEach(t => t.stop()); K.toast('Could not join. Try again'); } opening = false; draw(); sync();
  }
  function enter(id, s) { SOUND.stop(); hush(); cur = { id, s, peers: new Map(), t0: 0, muted: false, met: false, gone: 0, adding: false }; cur.tick = setInterval(() => { sync(); K.poll(); }, 2000); cur.talk = setInterval(talk, 250); s.getAudioTracks()[0]?.addEventListener('ended', () => { if (cur?.s === s) K.toast('The microphone stopped. Leave and join again'); }); sync(); }
  function close(t) { const c = cur; if (!c) return; cur = null; clearInterval(c.tick); clearInterval(c.talk); SOUND.stop(); for (const p of c.peers.values()) shut(p); c.s.getTracks().forEach(x => x.stop()); if (t) K.toast(t); draw(); }
  const leave = t => { const id = cur?.id; close(t); if (id) quiet(rpc('call_leave', { p_call: id }).then(sync)); }, mute = m => { if (!cur) return; cur.muted = m; cur.s.getAudioTracks().forEach(t => { t.enabled = !m; }); draw(); };

  /* one straight line to every other person. The smaller id makes the offer, the other one can ask for it */
  const shut = p => { p.pc?.close(); p.a?.remove(); }, live = p => p.pc?.connectionState === 'connected';
  function peer(id, key) {
    const c = cur, old = c.peers.get(id); if (old) shut(old); const pc = new RTCPeerConnection(ICE), a = el('audio'), p = { pc, a, key, at: Date.now(), tries: (old?.tries || 0) + 1, was: old?.was }; a.autoplay = true; a.setAttribute('playsinline', ''); box.append(a); c.peers.set(id, p); c.s.getTracks().forEach(t => pc.addTrack(t, c.s));
    pc.ontrack = e => { a.srcObject = e.streams[0]; const go = () => a.play().catch(() => { K.toast('Tap the page to hear the call'); addEventListener('pointerup', go, { once: true }); }); go(); };
    pc.onconnectionstatechange = () => { if (c !== cur || c.peers.get(id) !== p) return; if (live(p)) { p.tries = 0; p.up = p.was = true; p.down = 0; c.t0 ||= Date.now(); SOUND.stop(); } else if (pc.connectionState === 'failed') { p.at = 0; connect(id); } else if (pc.connectionState === 'disconnected') p.down = Date.now(); draw(); }; return p;
  }
  async function connect(id) {
    const c = cur, p = c.peers.get(id); if (p && (live(p) || (p.at && Date.now() - p.at < 12000 && !(p.down && Date.now() - p.down > 6000)))) return;
    if (meId() > id) { if (!p) c.peers.set(id, { at: Date.now(), tries: 1 }); else { p.at = Date.now(); p.down = 0; p.tries++; } quiet(send(id, 'c-hi')); draw(); return; }
    const key = rand(), n = peer(id, key); draw(); try { await n.pc.setLocalDescription(await n.pc.createOffer()); await GATHERED(n.pc); if (cur === c && c.peers.get(id) === n) await send(id, 'c-offer', { k: key, d: n.pc.localDescription }); } catch { n.at = Date.now() - 9000; }
  }
  async function on(s) {                                                        // notes from the other browsers
    if (done.has(s.id)) return; if (!first.has(s.id)) first.set(s.id, Date.now()); const drop = () => { done.add(s.id); first.delete(s.id); quiet(K.db().from('signals').delete().eq('id', s.id)); };
    if (s.kind === 'call') { drop(); sync(); return; } let o; try { o = JSON.parse(s.data); } catch { drop(); return; } if (!cur || o.c !== cur.id) { if (Date.now() - first.get(s.id) > 2e4) drop(); return; } drop();   // maybe it is for another tab: leave it there for a while
    const c = cur, id = s.sender, inside = () => list.find(x => x.id === c.id)?.people.some(p => p.id === id && p.state === 'in'); if (!inside()) { await sync(true); if (cur !== c || !inside()) return; }     // only people of this call
    try {
      const p = c.peers.get(id); if (s.kind === 'c-hi') { if (meId() < id && !(p && !p.up && Date.now() - p.at < 5000)) { if (p) { p.pc?.close(); p.at = 0; } connect(id); } }
      else if (s.kind === 'c-offer' && meId() > id) { const n = peer(id, o.k); await n.pc.setRemoteDescription(o.d); await n.pc.setLocalDescription(await n.pc.createAnswer()); await GATHERED(n.pc); if (cur === c && c.peers.get(id) === n) await send(id, 'c-answer', { k: o.k, d: n.pc.localDescription }); }
      else if (s.kind === 'c-answer' && p?.key === o.k && p.pc.signalingState === 'have-local-offer') await p.pc.setRemoteDescription(o.d);
    } catch { /* tried again by sync */ }
  }

  /* what is going on, from the server */
  async function sync(wait) {
    if (busy) { again = true; if (wait) await busy; return; } let free; busy = new Promise(r => { free = r; });
    try { const c = cur, L = await rpc('calls_now', { p_call: c?.id ?? null, p_tab: tab }); ok = can; list = L; if (cur === c) look(); } catch (e) { if (e.code === 'PGRST202') ok = false; } busy = false; free(); if (again) { again = false; sync(); }
  }
  function look() {
    if (cur) {
      const c = list.find(x => x.id === cur.id);
      if (!c || c.mine !== 'in') { if (++cur.gone > 1) close('The call is over'); } else if (c.tab !== tab) close('The call moved to another tab');
      else { cur.gone = 0; const O = others(c), I = O.filter(p => p.state === 'in'); if (I.length) { cur.met = true; if (!cur.to || I.length) SOUND.stop(); } for (const [id, p] of cur.peers) if (!I.some(x => x.id === id)) { shut(p); cur.peers.delete(id); } I.forEach(p => connect(p.id)); if (!O.length && !c.open) leave(cur.met ? 'The call is over' : `${cur.to ? K.who(cur.to) : 'They'} did not answer`); }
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
    const st = p => { if (p.state === 'ring') return 'Ringing'; const q = cur.peers.get(p.id); return q && live(q) ? '' : q?.was ? 'Reconnecting' : q?.tries > 3 ? 'Could not connect. Try another Wi-Fi' : 'Connecting'; }, free = cur.adding ? K.people().filter(p => p.id !== meId() && K.online(p) && !O.some(x => x.id === p.id)) : [];
    const n = JSON.stringify([O.map(p => [p.id, K.who(p.id), st(p)]), cur.muted, cur.adding, free.map(p => p.id), c?.open, STUDY.get('callsmall')]); if (n === was) return; was = n; const f = card.contains(document.activeElement) ? document.activeElement.textContent : '';
    const h = el('div', 'top2'), P = el('div', 'ppl'), r = el('div', 'row2'); const small = STUDY.get('callsmall') === '1' && !cur.adding; h.append(el('b', '', small ? (O.length ? names(O) : 'Call') : c?.open ? 'Call for everyone' : O.length > 1 ? 'Group call' : 'Call'), time, but(small ? 'Bigger' : 'Smaller', () => { STUDY.set('callsmall', small ? '' : '1'); cur.adding = false; draw(); }, 'size')); card.classList.toggle('small', small); O.forEach(p => { const s = el('span', '', K.who(p.id)), t = st(p); s.dataset.id = p.id; if (t) s.append(el('small', '', t)); P.append(s); }); if (!O.length) P.append(el('p', '', 'Waiting for the others to join'));
    const m = but(cur.muted ? 'Unmute' : 'Mute', () => mute(!cur.muted), cur.muted ? 'off' : ''), a = but(cur.adding ? 'Done' : 'Add', () => { cur.adding = !cur.adding; draw(); }); r.append(m, a, but('Leave', () => leave(), 'bye')); if (small) a.hidden = true; card.replaceChildren(h, ...(small ? [] : [P]));
    if (cur.adding) { const A = el('div', 'ppl add'); if (free.length) card.append(el('p', '', 'Who do you want to call?')); if (!free.length) A.append(el('p', '', 'Nobody else is online')); free.forEach(p => A.append(but(p.name, async e => { const b = e.currentTarget; b.disabled = true; try { K.toast(await rpc('call_add', { p_call: cur.id, p_person: p.id }) ? `Calling ${p.name}` : 'Wait a moment, then try again'); } catch { K.toast('Could not call. Try again'); } b.disabled = false; sync(); }))); card.append(A); } card.append(r); if (f) [...card.querySelectorAll('button')].find(b => b.textContent === f || (/ute$/.test(f) && b === m) || (/^(Add|Done)$/.test(f) && b === a) || (/er$/.test(f) && b.className === 'size'))?.focus();
  }
  function talk() { if (!cur) return; clock(); for (const [id, p] of cur.peers) { const v = p.pc?.getReceivers()[0]?.getSynchronizationSources?.()[0]?.audioLevel || 0; if (v > .015) p.heard = Date.now(); card.querySelector(`[data-id="${id}"]`)?.classList.toggle('talks', Date.now() - (p.heard || 0) < 500); } }

  /* changing page keeps you in the call: the next page joins again by itself */
  addEventListener('pagehide', () => { SOUND.stop(); if (ask) STUDY.set('rang', ''); if (!cur) return; sessionStorage.setItem('call', JSON.stringify({ id: cur.id, at: Date.now(), t0: cur.t0, mute: cur.muted })); close(); });
  const resume = () => { let o; try { o = JSON.parse(sessionStorage.getItem('call')); } catch { /* none */ } sessionStorage.removeItem('call'); if (o && Date.now() - o.at < 3e4) join(o.id, o); }; addEventListener('pageshow', e => { if (e.persisted && ok) resume(); });
  return {
    on, async begin() { await sync(); if (ok) { K.draw(); resume(); } }, sync, off() { if (cur) leave(); hush(); }, get ok() { return ok; }, get cur() { return cur; }, count: () => { const c = list.find(x => x.open); return c ? here(c).length : 0; },
    button(r) { const c = r === 'all' && list.find(x => x.open); if (!ok || cur) return null; return c ? but(`Join the call (${here(c).length})`, () => join(c.id), 'go') : but(r === 'all' ? 'Call everyone' : 'Call', () => start(r)); }
  };
};
