/* Chat, who is online, and the owner page. Nobody signs in: you type a name once. The rules live in server/setup.sql. */
const CHAT = (() => {
  if (!SERVER.url || !SERVER.key || !document.querySelector('#chat')) return null;
  const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js';
  const btn = document.querySelector('#chat'), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const but = (x, f, c) => { const b = el('button', c, x); b.type = 'button'; b.onclick = f; return b; };
  let db = null, me = null, people = [], msgs = new Map(), room = null, view = 'list', urls = new Map(), sending = false, more = {}, wait = 0, on = false, ch = null, groups = [], gok = false, pick = null, pend = [];
  const read = STUDY.json('read', {}), box = el('section', 'chat'), gate = el('dialog', 'timer gate'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Chat'); box.hidden = true; document.body.append(box, gate);
  gate.addEventListener('cancel', e => { if (!gate.dataset.ok) e.preventDefault(); });
  /* until you are let in, nothing of the page is shown and the box cannot be closed. study.js sets the same thing before the page is drawn */
  const root = document.documentElement, hold = on => root.toggleAttribute('data-wait', on); gate.addEventListener('close', () => { if (root.hasAttribute('data-wait')) gate.showModal(); });
  const lost = () => { if (!root.hasAttribute('data-wait')) return; gate.replaceChildren(el('h2', '', 'Could not connect'), el('p', '', 'Check your internet. This page tries again by itself.')); if (!gate.open) gate.showModal(); setTimeout(() => location.reload(), 15000); };
  const device = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? (/Mobile/.test(u) ? 'Android phone' : 'Android tablet') : /Windows/.test(u) ? 'Windows PC' : /Macintosh/.test(u) ? 'Mac' : /CrOS/.test(u) ? 'Chromebook' : 'Linux PC'; };
  const online = p => p.id === me?.id || Date.now() - new Date(p.seen_at) < 8e4;
  const ago = t => { const m = Math.round((Date.now() - new Date(t)) / 6e4); return m < 2 ? 'just now' : m < 60 ? `${m} minutes ago` : m < 120 ? '1 hour ago' : m < 1440 ? `${Math.round(m / 60)} hours ago` : m < 2880 ? 'yesterday' : `${Math.round(m / 1440)} days ago`; };
  const clock = t => { const d = new Date(t), h = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); return d.toDateString() === new Date().toDateString() ? h : d.toLocaleDateString([], { day: 'numeric', month: 'short' }) + ', ' + h; };
  const G = r => groups.find(g => g.id === r), inG = g => g.people.includes(me.id), roomOf = m => m.group_id ? m.group_id : !m.to_id ? 'all' : m.sender === me.id ? m.to_id : m.sender, inRoom = r => [...msgs.values()].filter(m => roomOf(m) === r).sort((a, b) => a.id - b.id), unread = r => inRoom(r).filter(m => m.sender !== me.id && m.id > (read[r] || 0)).length;
  const who = id => people.find(p => p.id === id)?.name || 'Someone', call = async (f, a) => { const { data, error } = await db.rpc(f, a); if (error) throw error; return data; };
  const seen = r => { const L = inRoom(r), n = L.at(-1)?.id; if (n && n > (read[r] || 0)) { read[r] = n; STUDY.set('read', JSON.stringify(read)); } badge(); };
  const badge = () => { if (!me) return; const n = ['all', ...groups.filter(inG).map(g => g.id), ...people.map(p => p.id)].reduce((a, r) => a + unread(r), 0); btn.textContent = n ? `Chat ${n > 99 ? '99+' : n}` : 'Chat'; btn.classList.toggle('on', n > 0); };

  const again = () => { if (box.hidden) return; if (view === 'room') { strip(); box.querySelector('.say textarea')?.oninput?.(); } else if (view === 'list' || (view === 'owner' && me.owner)) draw(); }, tools = { db: () => db, me: () => me, who, el, but, toast: t => STUDY.toast(t), draw: again };
  const note = async t => { if (!document.hidden || !('Notification' in window) || Notification.permission !== 'granted') return; const o = { body: 'Full mark books', tag: 'chat', renotify: true, icon: new URL('icon-192.png', ROOT).href, data: location.href }; try { const r = await navigator.serviceWorker?.getRegistration(); if (r) await r.showNotification(t, o); else new Notification(t, o); } catch { /* the sound is enough */ } };
  const cal = CALLS({ ...tools, people: () => people, online, note, poll: () => scr.check(), screens: () => scr }), scr = SCREENS({ ...tools, calls: () => cal }), voice = VOICE(tools);
  const top = () => { const g = G(room), d = g ? el('div', 'strip') : scr.strip(room), b = g && !inG(g) ? null : cal.button(room, g && (() => g.people.filter(id => id !== me.id && people.some(p => p.id === id && online(p))))), m = cal.mic(); if (b) d.prepend(b); if (m) d.append(m); d.querySelectorAll('button').forEach(b => { const t = b.textContent; b.insertAdjacentHTML('afterbegin', ICON[/call/i.test(t) ? 'call' : /mic$/.test(t) ? 'mic' : /^Stop/.test(t) ? 'stop' : /^Share/.test(t) ? 'share' : 'see']); }); return d; }, strip = () => { const o = box.querySelector('.strip'); if (o) o.replaceWith(top()); };

  /* ---------- a new version of the site: the page refreshes by itself. In a call it joins again by itself, see resume in calls.js ---------- */
  const V = +document.querySelector('script[src*="chat.js?v="]')?.src.split('v=')[1] || 0; let touched = Date.now(), newest = V; for (const t of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(t, () => { touched = Date.now(); }, { passive: true, capture: true });
  const look = async () => { try { const r = await fetch(`${location.pathname}?r=${Date.now()}`, { cache: 'no-store' }); if (r.ok) newest = +/chat\.js\?v=(\d+)/.exec(await r.text())?.[1] || V; } catch { /* offline */ } };
  const renew = () => {
    if (!V || newest <= V || sessionStorage.getItem('renewed') === `${newest}`) return; if (scr.mine() || document.querySelector('dialog[open]') || box.querySelector('.rec') || pend.length || (!box.hidden && view === 'make') || [...document.querySelectorAll('textarea')].some(x => x.value)) return;   // never in the middle of something
    if (!document.hidden && !(cal.cur && Date.now() - touched > 15000)) return; sessionStorage.setItem('renewed', newest); sessionStorage.setItem('at', JSON.stringify([location.href, scrollY])); location.reload();
  };
  if (V) { setInterval(() => { look().then(renew); }, 60000 + Math.random() * 15000); setInterval(renew, 4000); document.addEventListener('visibilitychange', () => { if (!document.hidden) look(); }); }
  addEventListener('load', () => { let o; try { o = JSON.parse(sessionStorage.getItem('at')); } catch { /* none */ } sessionStorage.removeItem('at'); if (o?.[0] === location.href) setTimeout(() => scrollTo(0, o[1]), 350); });

  /* ---------- coming in ---------- */
  function ask(note = '', change) {
    gate.replaceChildren(); if (change) gate.dataset.ok = 1; else { delete gate.dataset.ok; hold(true); } const f = el('form'), i = el('input'), p = el('p', 'bad', note), go = el('button', 'go wide', change ? 'Save' : 'Continue'); go.type = 'submit'; i.maxLength = 24; i.required = true; i.autocomplete = 'nickname'; i.value = me?.name || ''; i.setAttribute('aria-label', 'Your name'); p.setAttribute('role', 'alert');
    f.append(el('h2', '', 'What’s your name?'), i, p, go); if (change) f.append(but('Cancel', () => gate.close(), 'flat')); f.onsubmit = async e => { e.preventDefault(); const n = i.value.trim(); if (!n) return; go.disabled = true; p.textContent = ''; try { if (!await enter(n)) p.textContent = 'Someone has this name. Try another one.'; else if (me.slow) { me = null; p.textContent = 'You can’t come in right now. Try again later.'; } else if (!stop()) { gate.close(); draw(); if (!change) start(); } } catch { p.textContent = 'Could not connect. Try again.'; } go.disabled = false; };
    gate.append(f); if (!gate.open) gate.showModal(); i.focus();
  }
  async function enter(n) {
    const { data } = await db.auth.getSession(); if (!data.session) { const { error } = await db.auth.signInAnonymously(); if (error) throw error; }
    let r = await call('enter', { p_name: n, p_device: device() }); if (r.taken) return false; if (r.slow) { me = r; return true; } if (r.locked) r = { ...me, locked: true }; me = r; STUDY.set('me', n); return true;
  }
  function stop() {                                                             // locked: every page is a 404. New and not let in yet: wait
    const s = me?.locked ? 'locked' : me && !me.allowed ? 'wait' : ''; STUDY.set('out', s); hold(s === 'wait'); if (!s) return false; if (on) { scr.off(); cal.off(); } box.hidden = true; clearTimeout(wait); wait = setTimeout(retry, 8000);
    if (s === 'locked') { if (gate.open) gate.close(); TIMER.stop(); document.documentElement.toggleAttribute('data-gone', true); document.title = '404 Not Found'; if (!document.querySelector('.gone')) { const g = el('div', 'gone'); g.append(el('h1', '', '404'), el('p', '', 'Page not found')); document.body.append(g); } return true; }
    delete gate.dataset.ok; gate.replaceChildren(el('h2', '', `Hi ${me.name || ''}`.trim()), el('p', '', 'You can come in once you are accepted. This page opens by itself.')); if (!gate.open) gate.showModal(); return true;
  }
  async function retry() { const was = me?.locked; try { me = await call('beat') || (was && STUDY.get('me') ? await call('enter', { p_name: STUDY.get('me'), p_device: device() }) : me); if (me.slow) me = { locked: true }; if (me.taken) { STUDY.set('out', ''); location.reload(); return; } if (!stop()) { if (was) { location.reload(); return; } gate.close(); start(); } } catch { wait = setTimeout(retry, 15000); } }

  function notice() {                                                           // a line from the owner at the top of every page
    const t = me?.notice || '', o = document.querySelector('.notice'); if (!t || STUDY.get('notice') === t) { o?.remove(); return; } if (o?.dataset.t === t) return; o?.remove();
    const d = el('div', 'notice'), x = but('×', () => { STUDY.set('notice', t); d.remove(); }); d.dataset.t = t; d.setAttribute('role', 'status'); x.setAttribute('aria-label', 'Close'); d.append(el('p', '', t), x); document.body.append(d);
  }

  /* ---------- keeping up to date ---------- */
  async function start() {
    btn.hidden = false; notice(); if (on) return; on = true; await load(); if (location.hash === '#owner') { open('owner'); }
    ch = db.channel('messages').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, e => add([e.new], true)).subscribe(); scr.check().then(() => { if (scr.ok) cal.begin(); if (scr.ok) db.channel('signals').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'signals', filter: `to_id=eq.${me.id}` }, e => scr.on(e.new)).subscribe(); });
    let k = 0; setInterval(() => { k++; if (document.hidden) { if (cal.cur && k % 6 === 0) pulse(); if (k % 5 === 0) { fresh(); if (scr.ok) scr.check(); if (cal.ok) cal.sync(); } return; } if (k % 6 === 0) pulse(); if (!box.hidden || k % 4 === 0) fresh(); if (scr.ok && (!box.hidden || k % 2 === 0)) { scr.check(); if (cal.ok) cal.sync(); } }, 4000); document.addEventListener('visibilitychange', () => { if (!document.hidden) { pulse(); fresh(); } });
  }
  const PEOPLE = 'id,name,device,seen_at';
  async function regroup() {                                                    // the groups you are in. The owner of the site gets all of them. Without server/part3.sql there are none, and nothing of them is shown
    try { groups = await call('my_groups') || []; gok = true; } catch { return; }
    if ((view === 'room' && box.dataset.group === room && !G(room)) || (view === 'group' && !G(room)) || (view === 'make' && pick?.g && !G(pick.g))) { view = 'list'; room = null; draw(); STUDY.toast('You are not in this group any more'); }
  }
  async function load() { const [a, b] = await Promise.all([db.from('people').select(PEOPLE).order('seen_at', { ascending: false }).limit(500), db.from('messages').select('*').order('id', { ascending: false }).limit(200), regroup()]); people = a.data || people; if (b.data) msgs = new Map(b.data.map(m => [m.id, m])); if (!STUDY.get('read')) { read.all = Math.max(0, ...inRoom('all').map(m => m.id)); STUDY.set('read', JSON.stringify(read)); } draw(); }
  async function pulse() { try { const r = await call('beat'); if (r) { const o = me.owner, v = me.v; me = r; if (stop()) return; notice(); if (v !== undefined && v !== me.v) await load(); if (view === 'room' && !box.hidden && box.dataset.shut !== shut(room)) chatRoom(); if (o !== me.owner && !box.hidden && view !== 'room') draw(); } else { location.reload(); return; } const { data } = await db.from('people').select(PEOPLE).order('seen_at', { ascending: false }).limit(500); if (gok) await regroup(); if (data) { people = data; if (view === 'list' && !box.hidden) draw(); else badge(); if (view === 'owner' && !box.hidden && !box.contains(document.activeElement?.closest('input'))) draw(); } } catch { /* offline, try again later */ } }
  async function fresh() { const top = Math.max(0, ...msgs.keys()), { data } = await db.from('messages').select('*').gt('id', top).order('id').limit(200); if (data?.length) add(data, true); }
  const says = m => `${who(m.sender)}${G(m.group_id) ? ` in ${G(m.group_id).name}` : ''}: ${m.body.slice(0, 60) || (m.audio ? 'sent a voice message' : 'sent a picture')}`;
  async function add(L, say) {
    const N = L.filter(m => !msgs.has(m.id)); if (!N.length) return; N.forEach(m => msgs.set(m.id, m)); if (N.some(x => !people.some(p => p.id === x.sender))) await pulse(); if (gok && N.some(x => x.group_id && (!G(x.group_id) || /^(Added|Removed|Left) /.test(x.body)))) await regroup();
    const m = N.findLast(x => x.sender !== me.id && !(G(x.group_id) && !inG(G(x.group_id))));                       // no sound for a group the owner only looks at
    if (say && m && (box.hidden || view !== 'room' || room !== roomOf(m))) STUDY.toast(says(m)); if (say && m && SOUND.first('m' + m.id)) { SOUND.ping(); note(says(m)); } if (view === 'room') { if (N.some(x => roomOf(x) === room)) lines(); if (!box.hidden) seen(room); } else draw(); badge();
  }

  /* ---------- the window ---------- */
  const head = (t, back, more) => { const h = el('header'); if (back) { const b = but('Back', back === true ? () => { view = 'list'; room = null; draw(); } : back, 'pl'); h.append(b); } h.append(el('h2', '', t), ...(more ? [more] : []), but('Close', close, 'pl')); return h; };
  function open(v) { if (v) view = v; box.hidden = false; btn.setAttribute('aria-expanded', 'true'); draw(); (box.querySelector('textarea') || box.querySelector('button'))?.focus({ preventScroll: true }); }
  function close() { voice.drop(); box.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus({ preventScroll: true }); }
  function draw() { badge(); if (view !== 'room') voice.drop(); if (box.hidden || !me) return; if (view === 'room') { chatRoom(); return; } if (view === 'make') { makePage(); return; } const y = box.querySelector('.sc')?.scrollTop || 0; if (view === 'owner') ownerPage(y); else if (view === 'group') groupPage(y); else list(y); }
  const row = (name, small, dot, n, f) => { const b = but('', f, 'who'), s = el('span', '', name); if (small) s.append(el('small', '', small)); b.append(el('i', dot ? 'dot live' : 'dot'), s); if (n) b.append(el('b', '', n)); return b; };
  function list(y) {
    const sc = el('div', 'sc'), P = people.filter(p => p.id !== me.id), count = g => `${g.people.length} ${g.people.length === 1 ? 'person' : 'people'}`, last = p => inRoom(p.id).at(-1)?.id || 0; P.sort((a, b) => online(b) - online(a) || last(b) - last(a) || a.name.localeCompare(b.name)); const go = r => () => { room = r; view = 'room'; draw(); }, L = P.filter(online), O = P.filter(p => !online(p));
    sc.append(row('Everyone', cal.count() ? `Call on now, ${cal.count()} in it` : `${L.length + 1} online now`, true, unread('all'), go('all'))); if (gok) { sc.append(el('h3', '', 'Groups')); const rows = (M, quiet) => M.sort((a, b) => last(b) - last(a)).forEach(g => sc.append(row(g.name, count(g), g.people.some(id => id !== me.id && L.some(p => p.id === id)), quiet ? 0 : unread(g.id), go(g.id)))), other = groups.filter(g => !inG(g)); rows(groups.filter(inG)); sc.append(but('New group', () => { pick = { name: '', ids: new Set() }; view = 'make'; draw(); }, 'newg')); if (other.length) { sc.append(el('h3', '', 'Groups you are not in')); rows(other, true); } } if (L.length) sc.append(el('h3', '', 'Online')); L.forEach(p => sc.append(row(p.name, scr.sharing(p.id) ? `${p.device}, sharing their screen` : p.device, true, unread(p.id), go(p.id)))); if (O.length) sc.append(el('h3', '', 'Offline')); O.forEach(p => sc.append(row(p.name, `Last here ${ago(p.seen_at)}`, false, unread(p.id), go(p.id))));
    if (!P.length) sc.append(el('p', 'none', 'Nobody else is here yet. Send them the link.')); const f = el('footer'); f.append(but(`You are ${me.name}. Change name`, () => ask('', true), 'pl'), but(SOUND.on ? 'Sound: on' : 'Sound: off', async () => { SOUND.on = !SOUND.on; SOUND.ping(); draw(); if (SOUND.on && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {}); }, 'pl')); if (me.owner) f.append(but('Owner page', () => { view = 'owner'; draw(); }, 'pl')); box.replaceChildren(head('Chat'), sc, f); sc.scrollTop = y;
  }
  /* a new group, or more people for one that is there (pick.g) */
  function makePage() {
    const old = box.querySelector('.mk'); if (old) { old.fill(); return; } const g = G(pick.g), f = el('form', 'mk'), i = el('input'), sc = el('div', 'sc'), go = el('button', 'go wide', g ? 'Add' : 'Create group'); let was; go.type = 'submit';
    const ready = () => { go.disabled = g ? !pick.ids.size : !i.value.trim(); }; if (!g) { i.maxLength = 40; i.placeholder = 'Group name'; i.setAttribute('aria-label', 'Group name'); i.autocomplete = 'off'; i.value = pick.name; i.oninput = () => { pick.name = i.value; ready(); }; f.append(i); }
    f.fill = () => {                                                            // again when somebody comes in or goes, without touching the name you are writing
      const P = people.filter(p => p.id !== me.id && !G(pick.g)?.people.includes(p.id)).sort((a, b) => online(b) - online(a) || a.name.localeCompare(b.name)), n = P.map(p => p.id + online(p)).join(), at = sc.contains(document.activeElement) ? document.activeElement.dataset.id : ''; if (n === was) return; was = n; sc.replaceChildren();
      if (P.length) sc.append(el('h3', '', 'Who do you want to add?')); else sc.append(el('p', 'none', g ? 'Everyone is already in this group.' : 'Nobody else is here yet. You can add people later.'));
      P.forEach(p => { const b = row(p.name, online(p) ? 'Online' : `Last here ${ago(p.seen_at)}`, online(p), 0, () => { if (!pick.ids.delete(p.id)) pick.ids.add(p.id); b.setAttribute('aria-pressed', pick.ids.has(p.id)); ready(); }); b.append(el('em', 'tick')); b.dataset.id = p.id; b.setAttribute('aria-pressed', pick.ids.has(p.id)); sc.append(b); if (at === p.id) b.focus(); });
    }; f.fill();
    f.onsubmit = async e => {
      e.preventDefault(); if (go.disabled) return; go.disabled = true; const ids = [...pick.ids]; let id = pick.g;
      try { if (id) await call('group_add', { p_group: id, p_people: ids }); else id = await call('group_make', { p_name: i.value, p_people: ids }); await regroup(); await fresh(); room = id; view = 'room'; pick = null; draw(); }
      catch (x) { STUDY.toast(/slow down/.test(x.message) ? 'Too many groups. Wait a minute' : 'Could not save it. Try again'); go.disabled = false; }
    };
    f.append(sc, go); box.replaceChildren(head(g ? 'Add people' : 'New group', g ? () => { view = 'group'; draw(); } : true), f); ready(); if (!g) i.focus({ preventScroll: true });
  }
  function groupPage(y) {
    const g = G(room), sc = el('div', 'sc'), boss = g.boss === me.id || me.owner, d = el('div', 'acts gacts'), out = async (f, a) => { try { if (!await call(f, a)) throw 0; } catch { STUDY.toast('Could not change it. Try again'); } await regroup(); if (view !== 'room') draw(); };
    const gone = f => () => { const id = room; view = 'list'; room = null; out(...f(id)); };
    d.append(but('Add people', () => { pick = { g: g.id, ids: new Set() }; view = 'make'; draw(); }, 'go')); if (inG(g)) d.append(but('Leave', () => sure(`Leave ${g.name}?`, 'You will not see its messages any more.', 'Leave', gone(id => ['group_out', { p_group: id, p_person: me.id }]))));
    if (boss) d.append(but('Delete group', () => sure(`Delete ${g.name}?`, 'The group and all its messages are deleted for everyone.', 'Delete', gone(id => ['group_end', { p_group: id }])))); sc.append(d);
    g.people.forEach(id => {
      const p = people.find(x => x.id === id), l = el('div', 'adm'), s = el('span', '', id === me.id ? `${me.name} (you)` : who(id)), on = id === me.id || !!(p && online(p)); s.append(el('small', '', on ? 'Online' : p ? `Last here ${ago(p.seen_at)}` : '')); if (id === g.boss) s.append(el('small', '', 'Manages this group')); l.append(el('i', on ? 'dot live' : 'dot'), s);
      if (boss && id !== me.id) l.append(but('Remove', () => sure(`Remove ${who(id)}?`, 'They will not see this group any more.', 'Remove', () => out('group_out', { p_group: g.id, p_person: id })))); sc.append(l);
    });
    sc.append(el('p', 'none', me.owner ? 'As the owner of the site you can see every group.' : 'The people here and the owner of the site can see this group.'));
    box.replaceChildren(head(g.name, () => { view = 'room'; draw(); }), sc); sc.scrollTop = y;
  }
  /* the owner of the site reads a group from outside. To write in it, join it */
  const shut = r => G(r) && !inG(G(r)) ? 'join' : me.owner ? '' : me.muted ? 'muted' : r === 'all' && me.paused ? 'paused' : '';      // why you cannot write here
  const shutBar = r => { const d = el('div', 'say joing'), far = new Date(me.muted) - Date.now() > 864e5 * 365; d.append(el('p', 'none', shut(r) === 'paused' ? 'This chat is paused for now.' : far ? 'You are muted. You can read but not write.' : `You are muted until ${clock(me.muted)}.`)); return d; };
  const joinBar = g => { const d = el('div', 'say joing'), b = but('Join to write', async () => { b.disabled = true; try { if (!await call('group_add', { p_group: g.id, p_people: [me.id] })) throw 0; } catch { STUDY.toast('Could not join. Try again'); } await regroup(); await fresh(); if (view === 'room' && room === g.id) draw(); }, 'go wide'); d.append(b); return d; };
  function sure(t, p, yes, f) { const d = el('dialog', 'timer'), r = el('div', 'row'); d.setAttribute('aria-label', t); r.append(but(yes, () => { d.close(); f(); }, 'go'), but('Cancel', () => d.close())); d.append(el('h2', '', t), el('p', '', p), r); d.onclose = () => d.remove(); document.body.append(d); d.showModal(); }

  function chatRoom() {
    if (box.dataset.room === room && box.querySelector('.say') && box.dataset.shut === shut(room)) { lines(); strip(); return; } voice.drop(); clear(); const r = room, g = G(r); box.dataset.room = r; box.dataset.shut = shut(r); box.dataset.group = g ? r : ''; const p = people.find(x => x.id === room), sc = el('div', 'sc talk'), f = el('form', 'say'), t = el('textarea'), pic = el('input'), pb = but('Picture', () => pic.click(), 'pl'), go = el('button', 'go', 'Send'), vb = but('Voice', () => voice.record(f, (b, x, n) => speak(b, x, n, r)), 'pl'); go.type = 'submit'; pic.type = 'file'; pic.accept = 'image/*'; pic.hidden = pic.multiple = true; t.rows = 1; t.maxLength = 2000; t.placeholder = 'Message'; t.setAttribute('aria-label', 'Message');
    const grow = () => { const v = voice.can && cal.ok && !t.value.trim() && !pend.length; vb.hidden = !v; go.hidden = v; t.style.height = 'auto'; t.style.height = Math.min(140, t.scrollHeight + 3) + 'px'; }; t.oninput = grow; t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !matchMedia('(pointer: coarse)').matches) { e.preventDefault(); f.requestSubmit(); } };
    /* a picture waits here until you press Send or Enter. What you typed goes under the last one */
    const tray = el('div', 'tray'), show = () => { tray.replaceChildren(...pend.map(o => { const d = el('div'), i = el('img'), x = but('×', () => { drop(o); show(); t.focus(); }); i.src = o.u; i.alt = 'Picture to send'; x.setAttribute('aria-label', 'Remove this picture'); d.append(i, x); return d; })); tray.hidden = !pend.length; t.placeholder = pend.length ? 'Add a message' : 'Message'; grow(); };
    const stage = async L => {
      for (const x of L.filter(x => x.type.startsWith('image/'))) { if (pend.length > 5) { STUDY.toast('6 pictures at a time'); break; } try { const b = await shrink(x); if (!f.isConnected) return; pend.push({ b, u: URL.createObjectURL(b) }); show(); } catch { STUDY.toast('Could not open this picture'); } }
      if (!matchMedia('(pointer: coarse)').matches) t.focus();
    };
    f.onsubmit = async e => {
      e.preventDefault(); const x = t.value.trim(), pics = [...pend]; if (!(x || pics.length) || sending || go.disabled) return; go.disabled = true; let ok = true;
      if (!pics.length) ok = await send({ body: x }, r);
      else { go.textContent = 'Sending'; for (const o of pics) { const end = o === pics.at(-1); try { ok = await send({ image: await upload(o.b, o.b.type === 'image/gif' ? 'gif' : 'jpg'), ...(end && x ? { body: x } : {}) }, r); } catch { ok = false; STUDY.toast('Could not send it. Try again'); } if (!ok) break; drop(o); if (f.isConnected) show(); } }
      go.disabled = false; go.textContent = 'Send'; if (ok && t.value.trim() === x) t.value = ''; grow(); if (f.isConnected) t.focus();
    };
    pic.onchange = () => { stage([...pic.files]); pic.value = ''; }; t.onpaste = e => { const L = [...e.clipboardData.files]; if (L.some(x => x.type.startsWith('image/'))) { e.preventDefault(); stage(L); } };
    f.append(pic, pb, t, vb, go); box.replaceChildren(head(r === 'all' ? 'Everyone' : g?.name || p?.name || 'Chat', true, g && but('People', () => { view = 'group'; draw(); }, 'pl')), top(), sc, tray, f); show(); if (shut(r) === 'join') f.replaceWith(joinBar(g)); else if (shut(r)) f.replaceWith(shutBar(r)); lines(true); seen(r); if (inRoom(r).length < 30 && !more[r]) older().then(() => { if (room === r) seen(r); });
  }
  const drop = o => { URL.revokeObjectURL(o.u); pend = pend.filter(x => x !== o); }, clear = () => pend.forEach(drop);
  function lines(jump) {
    const sc = box.querySelector('.talk'); if (!sc) return; const L = inRoom(room), low = jump || sc.scrollHeight - sc.scrollTop - sc.clientHeight < 90, old = sc.scrollHeight - sc.scrollTop, F = [];
    if (L.length >= 30 && !more[room]) F.push(but('Older messages', older, 'pl old')); if (!L.length) F.push(el('p', 'none', 'No messages yet.')); let was = null;
    for (const m of L) { const mine = m.sender === me.id, d = el('div', mine ? 'msg mine' : 'msg'); if (!mine && (room === 'all' || G(room)) && was !== m.sender) d.append(el('b', '', who(m.sender))); was = m.sender; if (m.image) { const i = el('img'); i.alt = 'Picture'; i.onload = () => { if (low) sc.scrollTop = sc.scrollHeight; }; link(m.image).then(u => { if (u) i.src = u; }); i.onclick = () => big(i.src); d.append(i); } if (m.audio) d.append(voice.player(m, link)); if (m.body) d.append(el('p', '', m.body));
      const s = el('small', '', clock(m.created_at)); if (mine || (me.owner && (room === 'all' || G(room)))) s.append(but('Delete', async () => { const { error } = await db.from('messages').delete().eq('id', m.id); if (error) { STUDY.toast('Could not delete it. Try again'); return; } msgs.delete(m.id); lines(); })); d.append(s); F.push(d); }
    sc.replaceChildren(...F); sc.scrollTop = low ? sc.scrollHeight : sc.scrollHeight - old;
  }
  async function older() {
    const r = room, first = inRoom(r)[0]?.id; let q = db.from('messages').select('*').order('id', { ascending: false }).limit(60); if (first) q = q.lt('id', first);
    if (G(r)) q = q.eq('group_id', r); else if (r === 'all') { q = q.is('to_id', null); if (gok) q = q.is('group_id', null); } else q = q.or(`and(sender.eq.${me.id},to_id.eq.${r}),and(sender.eq.${r},to_id.eq.${me.id})`);
    const { data } = await q; if (!data) return; if (data.length < 60) more[r] = true; data.forEach(m => msgs.set(m.id, m)); if (room === r) lines();
  }
  async function link(path) { const h = urls.get(path); if (h && h.t > Date.now()) return h.u; const { data } = await db.storage.from('chat').createSignedUrl(path, 3600); if (data) urls.set(path, { u: data.signedUrl, t: Date.now() + 33e5 }); return data?.signedUrl; }
  function big(u) { const d = el('dialog', 'big-pic'), i = el('img'); i.src = u; i.alt = 'Picture'; d.append(i, but('Close', () => d.close())); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove(); document.body.append(d); d.showModal(); }
  async function send(o, r) { sending = true; try { const { data, error } = await db.from('messages').insert({ ...o, ...(G(r) ? { group_id: r } : { to_id: r === 'all' ? null : r }) }).select().single(); if (error) { STUDY.toast(/slow down/.test(error.message) ? 'Too many messages. Wait a moment' : /muted/.test(error.message) ? 'You are muted' : /paused/.test(error.message) ? 'This chat is paused' : 'Could not send it. Try again'); pulse(); return false; } add([data]); if (room === r) lines(true); return true; } catch { STUDY.toast('Could not send it. Try again'); return false; } finally { sending = false; } }
  const upload = async (b, ext) => { const id = [...crypto.getRandomValues(new Uint8Array(12))].map(x => x.toString(16).padStart(2, '0')).join(''), path = `${me.id}/${id}.${ext}`, { error } = await db.storage.from('chat').upload(path, b, { contentType: b.type }); if (error) throw error; return path; };
  async function speak(b, ext, secs, r) { try { if (b.size > 2e6) throw 0; return await send({ audio: await upload(b, ext), secs }, r); } catch { STUDY.toast('Could not send it. Try again'); return false; } }
  async function shrink(f) {                                                    // at most 1600 wide and 2 MB
    if (f.type === 'image/gif' && f.size <= 2e6) return f; const m = await createImageBitmap(f), k = Math.min(1, 1600 / Math.max(m.width, m.height)), c = document.createElement('canvas'); c.width = m.width * k; c.height = m.height * k; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(m, 0, 0, c.width, c.height); let b;
    for (const q of [.85, .65, .4]) { b = await new Promise(r => c.toBlob(r, 'image/jpeg', q)); if (b.size < 2e6) break; } return b;
  }

  /* ---------- owner ---------- */
  async function ownerPage(y = 0) {
    if (!me.owner) { const sc = el('div', 'sc'), f = el('form', 'code'), i = el('input'), p = el('p', 'bad'), go = el('button', 'go wide', 'Open'); go.type = 'submit'; i.type = 'password'; i.autocomplete = 'current-password'; i.setAttribute('aria-label', 'Owner code'); p.setAttribute('role', 'alert'); f.append(el('h3', '', 'Owner code'), i, p, go); f.onsubmit = async e => { e.preventDefault(); go.disabled = true; try { if (await call('claim_owner', { p_code: i.value })) { me = await call('beat'); draw(); return; } p.textContent = 'That is not the code.'; } catch { p.textContent = 'Could not connect. Try again.'; } go.disabled = false; }; sc.append(f); box.replaceChildren(head('Owner page', true), sc); return; }
    let A, w, X; try { [A, w, X] = await Promise.all([call('everyone'), call('approve_new', { p_on: null }), call('owner_more').catch(() => null)]); } catch { STUDY.toast('Could not connect. Try again'); return; } if (view !== 'owner') return;   // X is empty until the newest file from server/ was run
    const sc = el('div', 'sc'), again = () => ownerPage(sc.scrollTop), act = async (f, a, ok) => { let r; try { r = await call(f, a); if (r === 'no' || r === false) throw 0; if (r === 'taken') STUDY.toast('Someone has this name'); else if (ok) STUDY.toast(ok); } catch { STUDY.toast('Could not change it. Try again'); } if (view === 'owner') again(); return r; };
    const sw = (on, t, f) => { const b = but(`${t}: ${on ? 'on' : 'off'}`, f, 'sw'); b.setAttribute('aria-pressed', !!on); return b; }, nets = p => X?.people[p.id] || [], mine = n => X.mine.includes(n), ban = n => X.bans.some(b => b.net === n), on = n => A.filter(p => nets(p).includes(n));
    const line = p => {
      const d = el('div', 'adm'), s = el('span', '', p.name + (p.id === me.id ? ' (you)' : '')), m = X?.muted[p.id], u = X?.until[p.id], till = t => new Date(t) - Date.now() > 864e5 * 365 ? '' : ` until ${clock(t)}`; s.append(el('small', '', p.device), el('small', '', online(p) ? 'Online now' : `Last here ${ago(p.seen_at)}`), el('small', '', `First came ${clock(p.created_at)}`));
      if (nets(p).length) s.append(el('small', '', `IP ${nets(p).slice(0, 3).join(', ')}`)); if (p.locked) s.append(el('small', 'mark', `Locked${u ? till(u) : ''}`)); if (m) s.append(el('small', 'mark', `Muted${till(m)}`));
      d.append(el('i', online(p) && !p.locked ? 'dot live' : 'dot'), s); if (p.owner) return d; const w = el('div', 'acts'), set = (l, a) => () => act('set_person', { p_id: p.id, p_locked: l, p_allowed: a });
      if (!p.allowed && !p.locked) w.append(but('Let in', set(false, true), 'go')); else if (p.locked) w.append(but('Unlock', set(false, true))); else if (!X) w.append(but('Lock', set(true, true)));
      if (X) w.append(but('Options', () => options(p, m))); else if (scr.ok) w.append(but('Remove', () => remove(p, again))); if (scr.ok && p.allowed && !p.locked && online(p)) w.append(scr.sharing(p.id) ? but('Open chat to watch', () => { room = p.id; view = 'room'; draw(); }) : scr.ask(p.id)); s.append(w); return d;
    };
    const options = (p, m) => {                                                  // everything you can do to one person
      const d = el('dialog', 'timer opts'), go = (t, f, c) => but(t, () => { d.close(); f(); }, c), part = (t, ...b) => { const r = el('div', 'row'); r.append(...b); d.append(el('h3', '', t), r); }, my = (what, arg, ok) => () => act('owner_do', { p_id: p.id, p_what: what, p_arg: arg }, ok), ip = nets(p).find(n => !mine(n) && !ban(n)); d.setAttribute('aria-label', p.name); d.append(el('h2', '', p.name));
      part('Mute: can read, can’t write, call or share', ...(m ? [go('Unmute', my('unmute', '', 'They can write again'))] : [['10 minutes', '10'], ['1 hour', '60'], ['1 day', '1440'], ['Until I end it', '']].map(([t, a]) => go(t, my('mute', a, `${p.name} is muted`)))));
      if (!p.locked) part('Lock: the site is closed for them', ...[['1 hour', '60'], ['1 day', '1440'], ['Until I end it', '']].map(([t, a]) => go(t, my('lock', a, `${p.name} is locked`))));
      part('More', go('Change name', () => write('Change name', p.name, 24, v => act('owner_do', { p_id: p.id, p_what: 'name', p_arg: v }))), go('Delete all messages', () => sure(`Delete all messages from ${p.name}?`, 'Everywhere, also in groups and private chats. You can’t undo it.', 'Delete', my('wipe', '', 'Messages deleted'))), go('Remove', () => remove(p, again)), ...(ip ? [go('Ban IP', () => banIP(ip))] : []));
      d.append(but('Close', () => d.close(), 'flat')); pop(d);
    };
    const banIP = n => {
      const d = el('dialog', 'timer opts'), P = on(n).filter(p => !p.owner), ids = new Set(P.map(p => p.id)), r = el('div', 'row'), L = el('div', 'chat pickers'); d.setAttribute('aria-label', 'Ban this IP'); d.append(el('h2', '', `Ban ${n}?`), el('p', '', 'Nobody can make a new profile from it. The ticked profiles are locked too. If a friend uses the same Wi-Fi, untick them and they stay.'));
      P.forEach(p => { const b = row(p.name, online(p) ? 'Online' : `Last here ${ago(p.seen_at)}`, online(p), 0, () => { if (!ids.delete(p.id)) ids.add(p.id); b.setAttribute('aria-pressed', ids.has(p.id)); }); b.append(el('em', 'tick')); b.setAttribute('aria-pressed', true); L.append(b); });
      r.append(but('Ban', async () => { d.close(); const x = await act('net_ban', { p_net: n, p_people: [...ids] }); if (x === 'ok') STUDY.toast('Banned'); else if (x === 'yours') STUDY.toast('You use this IP too, so only the profiles are locked'); }, 'go'), but('Cancel', () => d.close())); d.append(L, r); pop(d);
    };
    const wait = A.filter(p => !p.allowed && !p.locked), rest = A.filter(p => p.allowed || p.locked), done = new Set();
    sc.append(sw(w, 'New people wait for you', async () => { try { await call('approve_new', { p_on: !w }); } catch { /* shown again below */ } again(); }));
    if (X) { const t = el('div', 'acts'); sc.append(sw(X.paused, 'Pause the Everyone chat', () => act('owner_site', { p_what: 'pause', p_arg: X.paused ? '0' : '1' })), t); t.append(but(X.notice ? 'Change announcement' : 'Announcement', () => write('Announcement', X.notice, 200, v => act('owner_site', { p_what: 'notice', p_arg: v }, v ? 'Everyone will see it' : 'Announcement removed'), 'It shows at the top of every page. Leave it empty to remove it.')), but('Clear the Everyone chat', () => sure('Clear the Everyone chat?', 'All its messages are deleted. Groups and private chats stay.', 'Clear', () => act('owner_site', { p_what: 'clear', p_arg: '' }, 'The chat is empty')))); if (X.notice) sc.append(el('p', 'none', `Showing now: ${X.notice}`)); }
    if (wait.length) sc.append(el('h3', '', 'Waiting for you'), ...wait.map(line)); sc.append(el('h3', '', `${A.filter(online).length} online, ${A.length} in total`));
    if (X) [...new Set(rest.flatMap(nets))].map(n => [n, on(n).filter(p => rest.includes(p)), X.made[n] || 0]).filter(([, P, k]) => P.length > 1 || k > 2).sort((a, b) => Math.max(b[2], b[1].length) - Math.max(a[2], a[1].length)).forEach(([n, P, k]) => {      // many profiles from one IP: together, the most first
      const Q = P.filter(p => !done.has(p.id)); if (!Q.length) return; Q.forEach(p => done.add(p.id)); const g = el('div', 'same'), h = el('div', 'adm'), t = el('span', '', `${Math.max(k, P.length)} profiles from one IP`); t.append(el('small', '', n)); if (k > P.length) t.append(el('small', '', `${k} made in the last 30 days, ${P.length} here now`)); h.append(t); if (mine(n)) t.append(el('small', '', 'You use this IP too')); else if (ban(n)) t.append(el('small', 'mark', 'Banned')); else h.append(but('Ban IP', () => banIP(n), 'go')); g.append(h, ...Q.map(line)); sc.append(g);
    });
    sc.append(...rest.filter(p => !done.has(p.id)).map(line));
    if (X?.bans.length) sc.append(el('h3', '', 'Banned IPs'), ...X.bans.map(b => { const d = el('div', 'adm'), s = el('span', '', b.net); s.append(el('small', '', `Since ${clock(b.at)}`)); if (b.names) s.append(el('small', '', `Locked with it: ${b.names}`)); d.append(s, but('Unban', () => act('net_free', { p_net: b.net }, 'Unbanned. Locked profiles stay locked until you unlock them'))); return d; }));
    box.replaceChildren(head('Owner page', true), sc); sc.scrollTop = y;
  }
  const pop = d => { d.onclose = () => d.remove(); document.body.append(d); d.showModal(); };
  function write(t, v, max, f, info) { const d = el('dialog', 'timer gate2'), q = el('form'), i = el('input'), r = el('div', 'row'), go = el('button', 'go', 'Save'); go.type = 'submit'; i.maxLength = max; i.value = v || ''; i.setAttribute('aria-label', t); q.onsubmit = e => { e.preventDefault(); const x = i.value.trim(); if (!x && !info) return; d.close(); f(x); }; r.append(go, but('Cancel', () => d.close())); d.setAttribute('aria-label', t); q.append(el('h2', '', t)); if (info) q.append(el('p', '', info)); q.append(i, r); d.append(q); pop(d); i.select(); }
  function remove(p, then) { sure(`Remove ${p.name}?`, 'Their name and all their messages are deleted. They can come back with a new name. To keep them out, lock them and leave them in the list.', 'Remove', async () => { try { await call('remove_person', { p_id: p.id }); for (const [k, m] of msgs) if (m.sender === p.id || m.to_id === p.id) msgs.delete(k); people = people.filter(x => x.id !== p.id); } catch { STUDY.toast('Could not remove them. Try again'); } then(); }); }

  btn.onclick = () => { if (box.hidden) open(); else close(); }; addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden && !document.querySelector('dialog[open]')) close(); }); addEventListener('hashchange', () => { if (location.hash === '#owner' && on) open('owner'); });
  if (STUDY.get('out') === 'locked') { me = { locked: true }; stop(); }
  const s = document.createElement('script'); s.src = LIB; s.onload = async () => {
    db = supabase.createClient(SERVER.url, SERVER.key, { auth: { storageKey: 'study.chat' } }); const n = STUDY.get('me');
    try { const { data } = await db.auth.getSession(); if (n && data.session) { me = await call('beat'); if (me) { if (!stop()) start(); return; } if (STUDY.get('out') === 'locked') { me = { locked: true }; return; } }
      if (!data.session) { const { error } = await db.rpc('beat'); if (error && error.code !== '42501') { lost(); return; } }       // setup.sql is not in yet, or no connection: no chat
      ask(); if (n) gate.querySelector('input').value = n; } catch { lost(); /* no connection: the books still open for those who are in */ }
  }; s.onerror = lost; document.head.append(s);
  return { open };
})();
