/* Sharing a screen, straight from one browser to another. The browser always asks the person first. Used by chat.js */
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };       // how two browsers find each other, also used by calls.js
const GATHERED = pc => new Promise(r => { if (pc.iceGatheringState === 'complete') return r(); const t = setTimeout(r, 2500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); r(); } }); });
/* The backup way between two people, for networks that block the straight one: through the realtime server, locked with a key that only these two have.
   The room name and the key travel in the private notes. say(kind, bytes) sends, got(kind, bytes) receives. Used by calls.js */
const B64 = { to: u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }, of: s => Uint8Array.from(atob(s), c => c.charCodeAt(0)) };
const LINK = {
  make: () => ({ t: 'r-' + [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''), s: B64.to(crypto.getRandomValues(new Uint8Array(32))) }),
  ok: r => /^r-[0-9a-f]{32}$/.test(r?.t) && /^[\w+/]{43}=$/.test(r?.s),
  open(db, r, got) {
    const key = crypto.subtle.importKey('raw', B64.of(r.s), 'AES-GCM', false, ['encrypt', 'decrypt']), ch = db.channel(r.t, { config: { broadcast: { self: false } } }); let up = false, off = false, out = Promise.resolve(), inn = out;
    ch.on('broadcast', { event: 'x' }, m => { inn = inn.then(async () => { if (off) return; const b = B64.of(m.payload.d), t = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, await key, b.subarray(12))); if (!off) got(t[0], t.subarray(1)); }).catch(() => { }); }).subscribe(s => { up = s === 'SUBSCRIBED'; });
    return { say(kind, u) { if (!up || off) return; out = out.then(async () => { const t = new Uint8Array(u.length + 1), iv = crypto.getRandomValues(new Uint8Array(12)); t[0] = kind; t.set(u, 1); const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key, t)), b = new Uint8Array(12 + c.length); b.set(iv); b.set(c, 12); if (up && !off) ch.send({ type: 'broadcast', event: 'x', payload: { d: B64.to(b) } }); }).catch(() => { }); }, close() { off = true; db.removeChannel(ch); } };
  }
};
/* Drag a floating thing (the call card, the sharing bar) anywhere. It stays there on every page. Used by calls.js too */
function DRAG(e, key, by, room) {                                            // by = the part to hold, or anywhere that is not a button. room = the frame it lives in, or the whole window
  const Q = room || { w: () => innerWidth, h: () => innerHeight, rect: x => x.getBoundingClientRect(), at: (x, y) => [x, y] }, K = 'pos.' + key, fit = (v, size, all) => Math.max(8, Math.min(all - size - 8, v)); let o = null, from = null, on = false, end = 0; try { o = JSON.parse(localStorage.getItem(K)); } catch { /* none */ }
  const set = (l, t, r, b) => { Object.assign(e.style, { left: l, top: t, right: r, bottom: b, transform: 'none' }); }, px = v => v + 'px';
  const put = () => { if (!o || on || !e.offsetWidth) return; const x = px(fit(o.x, e.offsetWidth, Q.w())), y = px(fit(o.y, e.offsetHeight, Q.h())); set(o.r ? 'auto' : x, o.b ? 'auto' : y, o.r ? x : 'auto', o.b ? y : 'auto'); };   // kept from the nearest corner, so it never leaves the screen
  const keep = () => { const q = Q.rect(e), W = Q.w(), H = Q.h(), r = q.left + q.width / 2 > W / 2, b = q.top + q.height / 2 > H / 2; o = { r, b, x: r ? W - q.right : q.left, y: b ? H - q.bottom : q.top }; put(); try { localStorage.setItem(K, JSON.stringify(o)); } catch { /* full */ } }, stop = () => { from = null; if (!on) return; on = false; end = Date.now(); e.classList.remove('drag'); keep(); };
  e.addEventListener('pointerdown', v => { const t = v.target; if (v.button || !v.isPrimary || (by ? !t.closest(by) || (t.closest('button') && t.closest('button') !== e) : !t.closest('.mini') && (t.closest('button, input') || (v.pointerType !== 'mouse' && !t.closest('.top2, .sharing'))))) return; const q = Q.rect(e), [x, y] = Q.at(v.clientX, v.clientY); from = { x, y, l: q.left, t: q.top }; });
  addEventListener('pointermove', v => { if (!from || !v.isPrimary) return; if (!v.buttons) { stop(); return; } const [x, y] = Q.at(v.clientX, v.clientY), dx = x - from.x, dy = y - from.y; if (!on && Math.hypot(dx, dy) < 6) return; on = true; e.classList.add('drag'); set(px(fit(from.l + dx, e.offsetWidth, Q.w())), px(fit(from.t + dy, e.offsetHeight, Q.h())), 'auto', 'auto'); });
  addEventListener('pointerup', stop); addEventListener('pointercancel', stop); addEventListener('resize', put); new ResizeObserver(put).observe(e);
  e.addEventListener('click', v => { if (Date.now() - end < 80) { v.stopPropagation(); v.preventDefault(); } }, true);                   // letting go of the pill does not open it
  return { put, hold(v) { from = null; on = v; if (!v) keep(); } };
}
const SCREENS = K => {
  const can = !!navigator.mediaDevices?.getDisplayMedia, { el, but } = K, MAXV = 8;
  let ok = false, live = [], mine = null, to = null, beat = 0, watch = null, busy = 0; const peers = new Map(), done = new Set();
  const send = (id, kind, data = '') => K.db().from('signals').insert({ to_id: id, kind, data }).then(r => { if (r.error) throw r.error; });
  const quiet = p => p.catch(() => {});
  const bar = el('div', 'sharing'); bar.hidden = true; bar.setAttribute('role', 'status'); document.body.append(bar); DRAG(bar, 'share');
  const showBar = () => { bar.hidden = !mine; if (mine) bar.replaceChildren(el('span', '', `${to ? K.who(to) : 'Everyone'} can see your screen${to ? '' : `. ${peers.size} watching`}`), but('Stop', stop)); };

  /* ---------- showing my screen ---------- */
  async function share(r) {
    if (!can) { K.toast('Sharing works from a computer. A phone can only watch'); return; } let s; try { s = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 12, max: 20 } }, audio: false }); } catch { return; }
    if (mine) await stop(); const { error } = await K.db().from('screens').upsert({ to_id: r === 'all' ? null : r, seen_at: new Date().toISOString() }, { onConflict: 'sender' }); if (error) { s.getTracks().forEach(t => t.stop()); K.toast('Could not share. Try again'); return; }
    mine = s; to = r === 'all' ? null : r; const t = s.getVideoTracks()[0]; t.contentHint = 'detail'; t.addEventListener('ended', () => { if (mine === s) stop(); }); clearInterval(beat); beat = setInterval(() => quiet(Promise.resolve(K.db().from('screens').update({ seen_at: new Date().toISOString() }).eq('sender', K.me().id))), 15000); showBar(); K.draw(); fast();
  }
  async function stop() {
    if (!mine) return; mine.getTracks().forEach(t => t.stop()); mine = null; clearInterval(beat); for (const [id, pc] of peers) { pc.close(); quiet(send(id, 'end')); } peers.clear(); showBar(); K.draw(); await quiet(Promise.resolve(K.db().from('screens').delete().eq('sender', K.me().id)));
  }
  async function offer(id) {
    if (!mine || (to && to !== id) || (!peers.has(id) && peers.size >= MAXV)) { quiet(send(id, 'end')); return; } peers.get(id)?.close(); const pc = new RTCPeerConnection(ICE); peers.set(id, pc); mine.getTracks().forEach(t => pc.addTrack(t, mine));
    pc.onconnectionstatechange = () => { if (['failed', 'closed'].includes(pc.connectionState) && peers.get(id) === pc) { pc.close(); peers.delete(id); showBar(); } }; await pc.setLocalDescription(await pc.createOffer()); await GATHERED(pc); await send(id, 'offer', JSON.stringify(pc.localDescription)); showBar();
  }

  /* ---------- watching ---------- */
  async function look(id) {
    leave(); const d = el('dialog', 'screen'), v = el('video'), h = el('header'), n = el('p', '', 'Connecting'); v.autoplay = true; v.playsInline = true; v.muted = true; h.append(el('h2', '', `${K.who(id)}’s screen`)); if (v.requestFullscreen) h.append(but('Full screen', () => v.requestFullscreen().catch(() => {}))); h.append(but('Close', () => d.close())); d.append(h, v, n); d.onclose = leave; document.body.append(d); d.showModal();
    const w = watch = { id, d, v, n, pc: null }; w.t = setTimeout(() => { if (watch === w && !v.videoWidth) n.textContent = 'Could not connect. One of the two networks blocks it. Try another Wi-Fi.'; }, 22000); try { await send(id, 'want'); fast(); } catch { n.textContent = 'Could not connect. Try again.'; }
  }
  function leave() { const w = watch; if (!w) return; watch = null; clearTimeout(w.t); if (w.pc) { w.pc.close(); quiet(send(w.id, 'bye')); } if (w.d.open) w.d.close(); w.d.remove(); }
  async function answer(id, data) {
    const w = watch; if (!w || w.id !== id) return; w.pc?.close(); const pc = w.pc = new RTCPeerConnection(ICE); pc.ontrack = e => { w.v.srcObject = e.streams[0]; w.v.play().catch(() => {}); }; w.v.onresize = () => { if (w.v.videoWidth) w.n.hidden = true; };
    pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' && watch === w) { w.n.hidden = false; w.n.textContent = 'The connection was lost.'; } }; await pc.setRemoteDescription(JSON.parse(data)); await pc.setLocalDescription(await pc.createAnswer()); await GATHERED(pc); await send(id, 'answer', JSON.stringify(pc.localDescription));
  }

  /* ---------- being asked ---------- */
  function asked(id) {
    if (document.querySelector('.asked')) return; const d = el('dialog', 'timer asked'), r = el('div', 'row'), end = x => { d.close(); if (x) quiet(send(id, 'no')); }; d.setAttribute('aria-label', 'Share your screen');
    r.append(...(can ? [but('Share', () => { d.close(); share(id); }, 'go'), but('No', () => end(true))] : [but('OK', () => end(true), 'go')])); d.append(el('h2', '', `${K.who(id)} asks to see your screen`), el('p', '', can ? 'You choose what to show, and you can stop any time.' : 'A phone cannot share its screen from a website. It works from a computer.'), r); d.oncancel = () => quiet(send(id, 'no')); d.onclose = () => d.remove(); document.body.append(d); d.showModal();
  }
  async function on(s) {
    if (s.kind[0] === 'c') { K.calls().on(s); return; }                         // call, c-hi, c-offer, c-answer
    if (done.has(s.id)) return; done.add(s.id); quiet(Promise.resolve(K.db().from('signals').delete().eq('id', s.id))); if (Date.now() - new Date(s.created_at) > 9e4) return; const id = s.sender;
    try {
      if (s.kind === 'want') await offer(id); else if (s.kind === 'offer') await answer(id, s.data); else if (s.kind === 'answer') await peers.get(id)?.setRemoteDescription(JSON.parse(s.data)); else if (s.kind === 'ask') asked(id); else if (s.kind === 'no') K.toast(`${K.who(id)} said no`);
      else if (s.kind === 'bye') { peers.get(id)?.close(); peers.delete(id); showBar(); } else if (s.kind === 'end' && watch?.id === id) { watch.pc?.close(); watch.pc = null; watch.v.srcObject = null; watch.n.hidden = false; watch.n.textContent = 'They stopped sharing.'; }
    } catch { /* that connection did not work, the other side can try again */ }
  }
  async function check() {
    if (busy) return; busy = 1; try { const [a, b] = await Promise.all([K.db().from('screens').select('sender,to_id,seen_at'), K.db().from('signals').select('id,sender,kind,data,created_at').order('id').limit(50)]); const was = ok + JSON.stringify(live.map(x => x.sender)); ok = !a.error && !b.error; if (ok) { live = a.data.filter(x => x.sender !== K.me().id && Date.now() - new Date(x.seen_at) < 5e4); for (const s of b.data) on(s); } if (was !== ok + JSON.stringify(live.map(x => x.sender))) K.draw(); } catch { /* offline */ } busy = 0;
  }
  let q = 0; const fast = () => { clearInterval(q); q = setInterval(() => { if (!mine && !watch) { clearInterval(q); return; } check(); }, 1500); };   // while a screen is on, look more often
  addEventListener('beforeunload', e => { if (mine) e.preventDefault(); }); addEventListener('pagehide', () => { if (mine) mine.getTracks().forEach(t => t.stop()); });

  return {
    check, on, stop, off() { stop(); leave(); document.querySelector('.asked')?.close(); }, get ok() { return ok; }, sharing: id => live.some(x => x.sender === id),
    watch: look, share, shares: () => live, mine: () => !!mine, can,
    strip(r) {                                                                  // the buttons at the top of a chat
      const d = el('div', 'strip'); if (!ok) return d; live.filter(x => (r === 'all' ? !x.to_id : x.sender === r)).forEach(x => d.append(but(`Watch ${r === 'all' ? K.who(x.sender) + '’s' : 'their'} screen`, () => look(x.sender), 'go')));
      if (mine && (to || 'all') === r) d.append(but('Stop sharing', stop)); else if (can) d.append(but('Share my screen', () => share(r))); if (r !== 'all' && K.me().owner && !live.some(x => x.sender === r)) d.append(ask(r)); return d;
    }, ask
  };
  function ask(id) { return but('Ask to see their screen', async e => { const b = e.currentTarget; b.disabled = true; try { await send(id, 'ask'); K.toast(`Asked ${K.who(id)}. Watch appears in your chat when they share`); fast(); } catch { K.toast('Could not ask. Try again'); } setTimeout(() => { b.disabled = false; }, 6000); }); }
};
