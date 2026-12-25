/* Chat, who is online, and the owner page. Nobody signs in: you type a name once. The rules live in server/setup.sql. */
const CHAT = (() => {
  if (!SERVER.url || !SERVER.key || !document.querySelector('#chat')) return null;
  const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js';
  const btn = document.querySelector('#chat'), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const but = (x, f, c) => { const b = el('button', c, x); b.type = 'button'; b.onclick = f; return b; };
  let db = null, me = null, people = [], msgs = new Map(), room = null, view = 'list', urls = new Map(), sending = false, more = {}, wait = 0, on = false, ch = null;
  const read = STUDY.json('read', {}), box = el('section', 'chat'), gate = el('dialog', 'timer gate'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Chat'); box.hidden = true; document.body.append(box, gate);
  gate.addEventListener('cancel', e => { if (!gate.dataset.ok) e.preventDefault(); });
  /* until you are let in, nothing of the page is shown and the box cannot be closed. study.js sets the same thing before the page is drawn */
  const root = document.documentElement, hold = on => root.toggleAttribute('data-wait', on); gate.addEventListener('close', () => { if (root.hasAttribute('data-wait')) gate.showModal(); });
  const lost = () => { if (!root.hasAttribute('data-wait')) return; gate.replaceChildren(el('h2', '', 'Could not connect'), el('p', '', 'Check your internet. This page tries again by itself.')); if (!gate.open) gate.showModal(); setTimeout(() => location.reload(), 15000); };
  const device = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? (/Mobile/.test(u) ? 'Android phone' : 'Android tablet') : /Windows/.test(u) ? 'Windows PC' : /Macintosh/.test(u) ? 'Mac' : /CrOS/.test(u) ? 'Chromebook' : 'Linux PC'; };
  const online = p => p.id === me?.id || Date.now() - new Date(p.seen_at) < 8e4;
  const ago = t => { const m = Math.round((Date.now() - new Date(t)) / 6e4); return m < 2 ? 'just now' : m < 60 ? `${m} minutes ago` : m < 120 ? '1 hour ago' : m < 1440 ? `${Math.round(m / 60)} hours ago` : m < 2880 ? 'yesterday' : `${Math.round(m / 1440)} days ago`; };
  const clock = t => { const d = new Date(t), h = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); return d.toDateString() === new Date().toDateString() ? h : d.toLocaleDateString([], { day: 'numeric', month: 'short' }) + ', ' + h; };
  const roomOf = m => !m.to_id ? 'all' : m.sender === me.id ? m.to_id : m.sender, inRoom = r => [...msgs.values()].filter(m => roomOf(m) === r).sort((a, b) => a.id - b.id), unread = r => inRoom(r).filter(m => m.sender !== me.id && m.id > (read[r] || 0)).length;
  const who = id => people.find(p => p.id === id)?.name || 'Someone', call = async (f, a) => { const { data, error } = await db.rpc(f, a); if (error) throw error; return data; };
  const seen = r => { const L = inRoom(r), n = L.at(-1)?.id; if (n && n > (read[r] || 0)) { read[r] = n; STUDY.set('read', JSON.stringify(read)); } badge(); };
  const badge = () => { if (!me) return; const n = ['all', ...people.map(p => p.id)].reduce((a, r) => a + unread(r), 0); btn.textContent = n ? `Chat ${n > 99 ? '99+' : n}` : 'Chat'; btn.classList.toggle('on', n > 0); };

  const again = () => { if (box.hidden) return; if (view === 'room') { strip(); box.querySelector('.say textarea')?.oninput?.(); } else if (view === 'list' || (view === 'owner' && me.owner)) draw(); }, tools = { db: () => db, me: () => me, who, el, but, toast: t => STUDY.toast(t), draw: again };
  const note = async t => { if (!document.hidden || !('Notification' in window) || Notification.permission !== 'granted') return; const o = { body: 'Full mark books', tag: 'chat', renotify: true, icon: new URL('icon-192.png', ROOT).href, data: location.href }; try { const r = await navigator.serviceWorker?.getRegistration(); if (r) await r.showNotification(t, o); else new Notification(t, o); } catch { /* the sound is enough */ } };
  const cal = CALLS({ ...tools, people: () => people, online, note, poll: () => scr.check(), screens: () => scr }), scr = SCREENS({ ...tools, calls: () => cal }), voice = VOICE(tools);
  const top = () => { const d = scr.strip(room), b = cal.button(room), m = cal.mic(); if (b) d.prepend(b); if (m) d.append(m); d.querySelectorAll('button').forEach(b => { const t = b.textContent; b.insertAdjacentHTML('afterbegin', ICON[/call/i.test(t) ? 'call' : /mic$/.test(t) ? 'mic' : /^Stop/.test(t) ? 'stop' : /^Share/.test(t) ? 'share' : 'see']); }); return d; }, strip = () => { const o = box.querySelector('.strip'); if (o) o.replaceWith(top()); };

  /* ---------- a new version of the site: the page refreshes by itself. In a call it joins again by itself, see resume in calls.js ---------- */
  const V = +document.querySelector('script[src*="chat.js?v="]')?.src.split('v=')[1] || 0; let touched = Date.now(), newest = V; for (const t of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(t, () => { touched = Date.now(); }, { passive: true, capture: true });
  const look = async () => { try { const r = await fetch(`${location.pathname}?r=${Date.now()}`, { cache: 'no-store' }); if (r.ok) newest = +/chat\.js\?v=(\d+)/.exec(await r.text())?.[1] || V; } catch { /* offline */ } };
  const renew = () => {
    if (!V || newest <= V || sessionStorage.getItem('renewed') === `${newest}`) return; if (scr.mine() || document.querySelector('dialog[open]') || box.querySelector('.rec') || [...document.querySelectorAll('textarea')].some(x => x.value)) return;   // never in the middle of something
    if (!document.hidden && !(cal.cur && Date.now() - touched > 15000)) return; sessionStorage.setItem('renewed', newest); sessionStorage.setItem('at', JSON.stringify([location.href, scrollY])); location.reload();
  };
  if (V) { setInterval(() => { look().then(renew); }, 60000 + Math.random() * 15000); setInterval(renew, 4000); document.addEventListener('visibilitychange', () => { if (!document.hidden) look(); }); }
  addEventListener('load', () => { let o; try { o = JSON.parse(sessionStorage.getItem('at')); } catch { /* none */ } sessionStorage.removeItem('at'); if (o?.[0] === location.href) setTimeout(() => scrollTo(0, o[1]), 350); });

  /* ---------- coming in ---------- */
  function ask(note = '', change) {
    gate.replaceChildren(); if (change) gate.dataset.ok = 1; else { delete gate.dataset.ok; hold(true); } const f = el('form'), i = el('input'), p = el('p', 'bad', note), go = el('button', 'go wide', change ? 'Save' : 'Continue'); go.type = 'submit'; i.maxLength = 24; i.required = true; i.autocomplete = 'nickname'; i.value = me?.name || ''; i.setAttribute('aria-label', 'Your name'); p.setAttribute('role', 'alert');
    f.append(el('h2', '', 'What’s your name?'), i, p, go); if (change) f.append(but('Cancel', () => gate.close(), 'flat')); f.onsubmit = async e => { e.preventDefault(); const n = i.value.trim(); if (!n) return; go.disabled = true; p.textContent = ''; try { if (!await enter(n)) p.textContent = 'Someone has this name. Try another one.'; else if (!stop()) { gate.close(); draw(); if (!change) start(); } } catch { p.textContent = 'Could not connect. Try again.'; } go.disabled = false; };
    gate.append(f); if (!gate.open) gate.showModal(); i.focus();
  }
  async function enter(n) {
    const { data } = await db.auth.getSession(); if (!data.session) { const { error } = await db.auth.signInAnonymously(); if (error) throw error; }
    let r = await call('enter', { p_name: n, p_device: device() }); if (r.taken) return false; if (r.locked) r = { ...me, locked: true }; me = r; STUDY.set('me', n); return true;
  }
  function stop() {                                                             // locked: every page is a 404. New and not let in yet: wait
    const s = me?.locked ? 'locked' : me && !me.allowed ? 'wait' : ''; STUDY.set('out', s); hold(s === 'wait'); if (!s) return false; if (on) { scr.off(); cal.off(); } box.hidden = true; clearTimeout(wait); wait = setTimeout(retry, 8000);
    if (s === 'locked') { if (gate.open) gate.close(); TIMER.stop(); document.documentElement.toggleAttribute('data-gone', true); document.title = '404 Not Found'; if (!document.querySelector('.gone')) { const g = el('div', 'gone'); g.append(el('h1', '', '404'), el('p', '', 'Page not found')); document.body.append(g); } return true; }
    delete gate.dataset.ok; gate.replaceChildren(el('h2', '', `Hi ${me.name || ''}`.trim()), el('p', '', 'You can come in once you are accepted. This page opens by itself.')); if (!gate.open) gate.showModal(); return true;
  }
  async function retry() { const was = me?.locked; try { me = await call('beat') || me; if (!stop()) { if (was) { location.reload(); return; } gate.close(); start(); } } catch { wait = setTimeout(retry, 15000); } }

  /* ---------- keeping up to date ---------- */
  async function start() {
    btn.hidden = false; if (on) return; on = true; await load(); if (location.hash === '#owner') { open('owner'); }
    ch = db.channel('messages').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, e => add([e.new], true)).subscribe(); scr.check().then(() => { if (scr.ok) cal.begin(); if (scr.ok) db.channel('signals').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'signals', filter: `to_id=eq.${me.id}` }, e => scr.on(e.new)).subscribe(); });
    let k = 0; setInterval(() => { k++; if (document.hidden) { if (cal.cur && k % 6 === 0) pulse(); if (k % 5 === 0) { fresh(); if (scr.ok) scr.check(); if (cal.ok) cal.sync(); } return; } if (k % 6 === 0) pulse(); if (!box.hidden || k % 4 === 0) fresh(); if (scr.ok && (!box.hidden || k % 2 === 0)) { scr.check(); if (cal.ok) cal.sync(); } }, 4000); document.addEventListener('visibilitychange', () => { if (!document.hidden) { pulse(); fresh(); } });
  }
  const PEOPLE = 'id,name,device,seen_at';
  async function load() { const [a, b] = await Promise.all([db.from('people').select(PEOPLE).order('seen_at', { ascending: false }).limit(500), db.from('messages').select('*').order('id', { ascending: false }).limit(200)]); people = a.data || people; if (b.data) msgs = new Map(b.data.map(m => [m.id, m])); if (!STUDY.get('read')) { read.all = Math.max(0, ...inRoom('all').map(m => m.id)); STUDY.set('read', JSON.stringify(read)); } draw(); }
  async function pulse() { try { const r = await call('beat'); if (r) { const o = me.owner; me = r; if (stop()) return; if (o !== me.owner && !box.hidden && view !== 'room') draw(); } else { location.reload(); return; } const { data } = await db.from('people').select(PEOPLE).order('seen_at', { ascending: false }).limit(500); if (data) { people = data; if (view === 'list' && !box.hidden) draw(); else badge(); if (view === 'owner' && !box.hidden && !box.contains(document.activeElement?.closest('input'))) draw(); } } catch { /* offline, try again later */ } }
  async function fresh() { const top = Math.max(0, ...msgs.keys()), { data } = await db.from('messages').select('*').gt('id', top).order('id').limit(200); if (data?.length) add(data, true); }
  const says = m => `${who(m.sender)}: ${m.body.slice(0, 60) || (m.audio ? 'sent a voice message' : 'sent a picture')}`;
  async function add(L, say) {
    const N = L.filter(m => !msgs.has(m.id)); if (!N.length) return; N.forEach(m => msgs.set(m.id, m)); const m = N.findLast(x => x.sender !== me.id); if (N.some(x => !people.some(p => p.id === x.sender))) await pulse();
    if (say && m && (box.hidden || view !== 'room' || room !== roomOf(m))) STUDY.toast(says(m)); if (say && m && SOUND.first('m' + m.id)) { SOUND.ping(); note(says(m)); } if (view === 'room') { if (N.some(x => roomOf(x) === room)) lines(); if (!box.hidden) seen(room); } else draw(); badge();
  }

  /* ---------- the window ---------- */
  const head = (t, back) => { const h = el('header'); if (back) { const b = but('Back', () => { view = 'list'; room = null; draw(); }, 'pl'); h.append(b); } h.append(el('h2', '', t), but('Close', close, 'pl')); return h; };
  function open(v) { if (v) view = v; box.hidden = false; btn.setAttribute('aria-expanded', 'true'); draw(); (box.querySelector('textarea') || box.querySelector('button'))?.focus({ preventScroll: true }); }
  function close() { voice.drop(); box.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus({ preventScroll: true }); }
  function draw() { badge(); if (view !== 'room') voice.drop(); if (box.hidden || !me) return; if (view === 'room') { chatRoom(); return; } const y = box.querySelector('.sc')?.scrollTop || 0; if (view === 'owner') ownerPage(y); else list(y); }
  const row = (name, small, dot, n, f) => { const b = but('', f, 'who'), s = el('span', '', name); if (small) s.append(el('small', '', small)); b.append(el('i', dot ? 'dot live' : 'dot'), s); if (n) b.append(el('b', '', n)); return b; };
  function list(y) {
    const sc = el('div', 'sc'), P = people.filter(p => p.id !== me.id), last = p => inRoom(p.id).at(-1)?.id || 0; P.sort((a, b) => online(b) - online(a) || last(b) - last(a) || a.name.localeCompare(b.name)); const go = r => () => { room = r; view = 'room'; draw(); }, L = P.filter(online), O = P.filter(p => !online(p));
    sc.append(row('Everyone', cal.count() ? `Call on now, ${cal.count()} in it` : `${L.length + 1} online now`, true, unread('all'), go('all'))); if (L.length) sc.append(el('h3', '', 'Online')); L.forEach(p => sc.append(row(p.name, scr.sharing(p.id) ? `${p.device}, sharing their screen` : p.device, true, unread(p.id), go(p.id)))); if (O.length) sc.append(el('h3', '', 'Offline')); O.forEach(p => sc.append(row(p.name, `Last here ${ago(p.seen_at)}`, false, unread(p.id), go(p.id))));
    if (!P.length) sc.append(el('p', 'none', 'Nobody else is here yet. Send them the link.')); const f = el('footer'); f.append(but(`You are ${me.name}. Change name`, () => ask('', true), 'pl'), but(SOUND.on ? 'Sound: on' : 'Sound: off', async () => { SOUND.on = !SOUND.on; SOUND.ping(); draw(); if (SOUND.on && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {}); }, 'pl')); if (me.owner) f.append(but('Owner page', () => { view = 'owner'; draw(); }, 'pl')); box.replaceChildren(head('Chat'), sc, f); sc.scrollTop = y;
  }
  function chatRoom() {
    if (box.dataset.room === room && box.querySelector('.say')) { lines(); strip(); return; } voice.drop(); box.dataset.room = room; const p = people.find(x => x.id === room), sc = el('div', 'sc talk'), f = el('form', 'say'), t = el('textarea'), pic = el('input'), pb = but('Picture', () => pic.click(), 'pl'), go = el('button', 'go', 'Send'), vb = but('Voice', () => voice.record(f, speak), 'pl'); go.type = 'submit'; pic.type = 'file'; pic.accept = 'image/*'; pic.hidden = true; t.rows = 1; t.maxLength = 2000; t.placeholder = 'Message'; t.setAttribute('aria-label', 'Message');
    const grow = () => { const v = voice.can && cal.ok && !t.value.trim(); vb.hidden = !v; go.hidden = v; t.style.height = 'auto'; t.style.height = Math.min(140, t.scrollHeight + 3) + 'px'; }; t.oninput = grow; t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !matchMedia('(pointer: coarse)').matches) { e.preventDefault(); f.requestSubmit(); } };
    f.onsubmit = async e => { e.preventDefault(); const x = t.value.trim(); if (!x || sending) return; if (await send({ body: x })) { t.value = ''; grow(); } t.focus(); }; pic.onchange = () => { if (pic.files[0]) picture(pic.files[0]); pic.value = ''; }; t.onpaste = e => { const i = [...e.clipboardData.files].find(x => x.type.startsWith('image/')); if (i) { e.preventDefault(); picture(i); } };
    f.append(pic, pb, t, vb, go); grow(); box.replaceChildren(head(room === 'all' ? 'Everyone' : p?.name || 'Chat', true), top(), sc, f); lines(true); seen(room);
  }
  function lines(jump) {
    const sc = box.querySelector('.talk'); if (!sc) return; const L = inRoom(room), low = jump || sc.scrollHeight - sc.scrollTop - sc.clientHeight < 90, old = sc.scrollHeight - sc.scrollTop, F = [];
    if (L.length >= 30 && !more[room]) F.push(but('Older messages', older, 'pl old')); if (!L.length) F.push(el('p', 'none', 'No messages yet.')); let was = null;
    for (const m of L) { const mine = m.sender === me.id, d = el('div', mine ? 'msg mine' : 'msg'); if (!mine && room === 'all' && was !== m.sender) d.append(el('b', '', who(m.sender))); was = m.sender; if (m.image) { const i = el('img'); i.alt = 'Picture'; i.onload = () => { if (low) sc.scrollTop = sc.scrollHeight; }; link(m.image).then(u => { if (u) i.src = u; }); i.onclick = () => big(i.src); d.append(i); } if (m.audio) d.append(voice.player(m, link)); if (m.body) d.append(el('p', '', m.body));
      const s = el('small', '', clock(m.created_at)); if (mine || (me.owner && !m.to_id)) s.append(but('Delete', async () => { const { error } = await db.from('messages').delete().eq('id', m.id); if (error) { STUDY.toast('Could not delete it. Try again'); return; } msgs.delete(m.id); lines(); })); d.append(s); F.push(d); }
    sc.replaceChildren(...F); sc.scrollTop = low ? sc.scrollHeight : sc.scrollHeight - old;
  }
  async function older() { const r = room, first = inRoom(r)[0]?.id; let q = db.from('messages').select('*').lt('id', first).order('id', { ascending: false }).limit(60); q = r === 'all' ? q.is('to_id', null) : q.or(`and(sender.eq.${me.id},to_id.eq.${r}),and(sender.eq.${r},to_id.eq.${me.id})`); const { data } = await q; if (!data) return; if (data.length < 60) more[r] = true; data.forEach(m => msgs.set(m.id, m)); lines(); }
  async function link(path) { const h = urls.get(path); if (h && h.t > Date.now()) return h.u; const { data } = await db.storage.from('chat').createSignedUrl(path, 3600); if (data) urls.set(path, { u: data.signedUrl, t: Date.now() + 33e5 }); return data?.signedUrl; }
  function big(u) { const d = el('dialog', 'big-pic'), i = el('img'); i.src = u; i.alt = 'Picture'; d.append(i, but('Close', () => d.close())); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove(); document.body.append(d); d.showModal(); }
  async function send(o) { sending = true; try { const { data, error } = await db.from('messages').insert({ ...o, to_id: room === 'all' ? null : room }).select().single(); if (error) { STUDY.toast(/slow down/.test(error.message) ? 'Too many messages. Wait a moment' : 'Could not send it. Try again'); pulse(); return false; } add([data]); lines(true); return true; } catch { STUDY.toast('Could not send it. Try again'); return false; } finally { sending = false; } }
  const upload = async (b, ext) => { const id = [...crypto.getRandomValues(new Uint8Array(12))].map(x => x.toString(16).padStart(2, '0')).join(''), path = `${me.id}/${id}.${ext}`, { error } = await db.storage.from('chat').upload(path, b, { contentType: b.type }); if (error) throw error; return path; };
  async function speak(b, ext, secs) { try { if (b.size > 2e6) throw 0; return await send({ audio: await upload(b, ext), secs }); } catch { STUDY.toast('Could not send it. Try again'); return false; } }
  async function picture(f) {
    if (sending) return; STUDY.toast('Sending picture'); try { let b = f; if (f.type !== 'image/gif' || f.size > 2e6) { const m = await createImageBitmap(f), k = Math.min(1, 1600 / Math.max(m.width, m.height)), c = document.createElement('canvas'); c.width = m.width * k; c.height = m.height * k; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(m, 0, 0, c.width, c.height); for (const q of [.85, .65, .4]) { b = await new Promise(r => c.toBlob(r, 'image/jpeg', q)); if (b.size < 2e6) break; } }
      await send({ image: await upload(b, b.type === 'image/gif' ? 'gif' : 'jpg') }); } catch { STUDY.toast('Could not send this picture'); }
  }

  /* ---------- owner ---------- */
  async function ownerPage(y = 0) {
    if (!me.owner) { const sc = el('div', 'sc'), f = el('form', 'code'), i = el('input'), p = el('p', 'bad'), go = el('button', 'go wide', 'Open'); go.type = 'submit'; i.type = 'password'; i.autocomplete = 'current-password'; i.setAttribute('aria-label', 'Owner code'); p.setAttribute('role', 'alert'); f.append(el('h3', '', 'Owner code'), i, p, go); f.onsubmit = async e => { e.preventDefault(); go.disabled = true; try { if (await call('claim_owner', { p_code: i.value })) { me = await call('beat'); draw(); return; } p.textContent = 'That is not the code.'; } catch { p.textContent = 'Could not connect. Try again.'; } go.disabled = false; }; sc.append(f); box.replaceChildren(head('Owner page', true), sc); return; }
    let A, w; try { [A, w] = await Promise.all([call('everyone'), call('approve_new', { p_on: null })]); } catch { STUDY.toast('Could not connect. Try again'); return; } if (view !== 'owner') return;
    const sc = el('div', 'sc'), set = (p, l, a) => async () => { try { await call('set_person', { p_id: p.id, p_locked: l, p_allowed: a }); } catch { STUDY.toast('Could not change it. Try again'); } ownerPage(sc.scrollTop); }, W = A.filter(p => !p.allowed && !p.locked), R = A.filter(p => p.allowed || p.locked), sw = but(w ? 'New people wait for you: on' : 'New people wait for you: off', async () => { try { await call('approve_new', { p_on: !w }); } catch { /* shown again below */ } ownerPage(sc.scrollTop); }, 'sw'); sw.setAttribute('aria-pressed', !!w);
    const line = p => { const d = el('div', 'adm'), s = el('span', '', p.name + (p.id === me.id ? ' (you)' : '')); s.append(el('small', '', p.device), el('small', '', online(p) ? 'Online now' : `Last here ${ago(p.seen_at)}`), el('small', '', `First came ${clock(p.created_at)}`)); d.append(el('i', online(p) && !p.locked ? 'dot live' : 'dot'), s); if (p.owner) return d; const w = el('div', 'acts'); w.append(!p.allowed && !p.locked ? but('Let in', set(p, false, true), 'go') : p.locked ? but('Unlock', set(p, false, true)) : but('Lock', set(p, true, true))); if (scr.ok) w.append(but('Remove', () => remove(p, sc))); if (scr.ok && p.allowed && !p.locked && online(p)) w.append(scr.sharing(p.id) ? but('Open chat to watch', () => { room = p.id; view = 'room'; draw(); }) : scr.ask(p.id)); s.append(w); return d; };
    sc.append(sw); if (W.length) sc.append(el('h3', '', 'Waiting for you'), ...W.map(line)); sc.append(el('h3', '', `${A.filter(online).length} online, ${A.length} in total`), ...R.map(line)); box.replaceChildren(head('Owner page', true), sc); sc.scrollTop = y;
  }

  function remove(p, sc) {
    const d = el('dialog', 'timer'), r = el('div', 'row'); d.setAttribute('aria-label', 'Remove'); r.append(but('Remove', async () => { d.close(); try { await call('remove_person', { p_id: p.id }); for (const [k, m] of msgs) if (m.sender === p.id || m.to_id === p.id) msgs.delete(k); people = people.filter(x => x.id !== p.id); } catch { STUDY.toast('Could not remove them. Try again'); } ownerPage(sc.scrollTop); }, 'go'), but('Cancel', () => d.close()));
    d.append(el('h2', '', `Remove ${p.name}?`), el('p', '', 'Their name and all their messages are deleted. They can come back with a new name. To keep them out, use Lock and leave them in the list.'), r); d.onclose = () => d.remove(); document.body.append(d); d.showModal();
  }

  btn.onclick = () => { if (box.hidden) open(); else close(); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden && !document.querySelector('dialog[open]')) close(); }); addEventListener('hashchange', () => { if (location.hash === '#owner' && on) open('owner'); });
  if (STUDY.get('out') === 'locked') { me = { locked: true }; stop(); }
  const s = document.createElement('script'); s.src = LIB; s.onload = async () => {
    db = supabase.createClient(SERVER.url, SERVER.key, { auth: { storageKey: 'study.chat' } }); const n = STUDY.get('me');
    try { const { data } = await db.auth.getSession(); if (n && data.session) { me = await call('beat'); if (me) { if (!stop()) start(); return; } }
      if (!data.session) { const { error } = await db.rpc('beat'); if (error && error.code !== '42501') { lost(); return; } }       // setup.sql is not in yet, or no connection: no chat
      ask(); if (n) gate.querySelector('input').value = n; } catch { lost(); /* no connection: the books still open for those who are in */ }
  }; s.onerror = lost; document.head.append(s);
  return { open };
})();
