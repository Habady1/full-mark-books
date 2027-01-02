/* Human Rights: pages, saved marks and buttons. The words are in lessons.js, the questions in exams.js. */
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const KEY = 'rightsbook', LES = Object.fromEntries(LESSONS.map(l => [l.id, l])), Q = Object.values(BANK);
let S = { pr: {}, a: {}, last: '', best: null, z: [] };                                 // pr[id] = 1 he knows it / 0 not yet, a[id] = what he typed. In an exam the id starts with the page, so every paper opens empty. z = quiz questions he got wrong
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* storage may be off */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage may be off */ } tell(); };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const R = s => s.replace(/\[\[([\s\S]+?)\]\]/g, '<span class="rd">$1</span>'), idOf = q => Array.isArray(q) ? q[0] : q;
const inLes = ids => Q.filter(b => ids.includes(b.les)), pct = L => STUDY.pct({ done: L.filter(b => S.pr[b.id] === 1).length, total: L.length }), of = (n, t) => `${n} من ${t}`;
const papers = id => EXAMS.filter(x => x.q.some(g => g[2].some(q => idOf(q) === id))), grp = id => MAIN.find(g => g.includes(id)), name = g => LES[g[0]].t;
const K = id => now === 'predicted' || now.startsWith('real-') ? `${now}:${id}` : id;
const about = id => Math.max(0, ...TOPICS.filter(t => t[1].includes(id)).map(t => new Set(t[1].flatMap(papers)).size));   // in how many exams its topic came
const tell = () => STUDY.report('rights', { done: Q.filter(b => S.pr[b.id] === 1).length, total: Q.length, last: S.last, lastT: LES[S.last]?.t || '' });
const TOP = [['plan', 'ابدأ هنا'], ['learn', 'الحفظ'], ['real', 'امتحانات الدكتور'], ['predicted', 'امتحان متوقع'], ['said', 'الدكتور قال إيه'], ['quiz', 'اختبار سريع'], ['again', 'اللي لسه']];

/* ---------- pieces ---------- */
const box = (s, i) => `<section class="rule" id="b-${i}"><div class="hd"><h3>${R(s.t)}</h3>${s.at ? `<span class="at">احفظ: ${s.at}</span>` : ''}</div>${R(s.h)}${s.tip ? `<p class="xam"><b>للامتحان:</b> ${s.tip}</p>` : ''}${s.easy ? `<div class="easy"><button type="button" data-easy aria-expanded="false">يعني إيه؟</button><p hidden>${s.easy}</p></div>` : ''}</section>`;
const blanks = (b, text) => { let i = -1; return text.replace(/___/g, () => { i++; const a = b.a[i]; return a.long ? `<textarea data-b="${i}" rows="3" placeholder="اكتب التعريف هنا" aria-label="التعريف" spellcheck="false">${esc(S.a[K(b.id)]?.[i])}</textarea>` : `<input type="text"${/^\d+$/.test(a[0]) ? ' class="yr" inputmode="numeric"' : ''} data-b="${i}" value="${esc(S.a[K(b.id)]?.[i])}" aria-label="الفراغ ${i + 1}" autocomplete="off" spellcheck="false" enterkeyhint="done">`; }); };
const state = id => S.pr[K(id)] === 1 ? '<b class="ok">حافظها</b>' : S.pr[K(id)] === 0 ? '<b class="no">لسه</b>' : '';
const btns = b => `${b.a ? '<button type="button" data-k="check">صحّح إجابتي</button><button type="button" data-k="all" class="alt">وريني الإجابة</button>' : '<button type="button" data-k="next">وريني نقطة نقطة</button><button type="button" data-k="all" class="alt">وريني الإجابة كلها</button>'}`;
const card = (q, t) => {
  const id = idOf(q), b = BANK[id], n = papers(id).length, T = about(id), text = Array.isArray(q) ? q[1] : b.q;
  return `<article class="item" id="i-${id}" data-q="${id}"><div class="t"><h3>${t || (b.a ? 'أكمل' : 'اكتب')}</h3><p class="src">${n ? `<span class="came">جه في ${n === 1 ? 'امتحان واحد' : n === 2 ? 'امتحانين' : n + ' امتحانات'}${T > n ? `، وموضوعه جه في ${of(T, EXAMS.length)}` : ''}</span>` : `سؤال تدريب${T ? `، موضوعه جه في <span class="came">${of(T, EXAMS.length)}</span>` : ' من السلايدات'}`} <span class="xst">${state(id)}</span></p></div><div class="b"><p class="q">${b.a ? blanks(b, text) : text}</p><p class="msg" role="status"></p><div class="sol"></div><div class="btns">${btns(b)}</div></div></article>`;
};
/* hard words: ask(html) puts a dotted line under each one, the first time only. seen = the ones that already have it */
const TK = '[\\u064b-\\u0652]*', FORM = new Map(WORDS.flatMap(([f, m]) => f.split('، ').map(x => [x, m]))), bare = t => t.replace(/[\u064b-\u0652]/g, '').replace(/\s+/g, ' ');
const HARD = new RegExp(`(?<![\\u0621-\\u0652])([وفبلك]?)(${[...FORM.keys()].sort((a, b) => b.length - a.length).map(f => [...f].map(c => c === ' ' ? '\\s+' : c + TK).join('')).join('|')})(?![\\u0621-\\u0652])`, 'g');
const ask = (h, seen = new Set()) => h.split(/(<[^>]+>)/).map(t => t[0] === '<' ? t : t.replace(HARD, (a, p, w) => { const k = bare(w), m = FORM.get(k); if (seen.has(m)) return a; seen.add(m); return `<span class="hw" role="button" tabindex="0" data-w="${m}">${a}</span>`; })).join('');
/* the meaning is in a small bubble over the word: with the mouse on it, or after a press, which keeps it open */
{
  const B = document.createElement('div'); B.className = 'hm'; B.id = 'hm'; B.setAttribute('role', 'tooltip'); let on = null, kept = false;
  const shut = () => { if (on) { on.removeAttribute('aria-describedby'); B.remove(); } on = null; kept = false; }, at = e => e.target.closest?.('.hw');
  const open = (w, x) => { if (on !== w) { shut(); on = w; B.textContent = w.dataset.w; document.body.append(B); w.setAttribute('aria-describedby', 'hm'); }
    const R = [...w.getClientRects()], r = R.find(q => x >= q.left && x <= q.right) || R[0], b = B.getBoundingClientRect(), up = r.top - b.height - 8; B.style.left = Math.max(8, Math.min(document.documentElement.clientWidth - b.width - 8, r.left + r.width / 2 - b.width / 2)) + 'px'; B.style.top = (up > 64 ? up : r.bottom + 8) + 'px'; };
  addEventListener('pointerover', e => { if (e.pointerType !== 'mouse' || kept) return; const w = at(e); if (w) open(w, e.clientX); else shut(); });
  addEventListener('click', e => { const w = at(e); if (!w || (kept && on === w)) return shut(); open(w, e.clientX); kept = true; });
  addEventListener('keydown', e => { if (e.key === 'Escape') shut(); else if (e.key === 'Enter' && at(e)) { open(at(e)); kept = true; } });
  addEventListener('scroll', shut, { passive: true }); addEventListener('hashchange', shut);
}
const solHTML = (b, seen) => { let h = b.h; if (b.a) { const A = answers(b); h = A.length > 1 ? `<ol>${A.map(a => `<li><b>${a}</b></li>`).join('')}</ol>` : `<p><b>${A[0]}</b></p>`; const more = {}; b.a.forEach((a, i) => { if (a.any) (more[a.any.map(x => x[0]).filter(x => !A.includes(x)).join('، ')] ||= []).push(i); }); const M = Object.entries(more); h += M.map(([t, I]) => `<p class="nt">وينفع كمان${M.length > 1 ? ` مكان رقم ${I[0] + 1}` : ''}: ${t}.</p>`).join(''); } return `<div class="sbox"><div class="st">اللي تكتبه في الامتحان</div><div class="bd">${ask(h, seen)}${b.note ? `<p class="nt">${b.note}</p>` : ''}</div></div>`; };
const parts = s => $$('.bd > h4, .bd > p, .bd > ol > li, .bd > ul > li, .bd tr', s);
function reveal(c, all) {
  const b = BANK[c.dataset.q], s = $('.sol', c); if (!s.firstChild) { s.innerHTML = solHTML(b); parts(s).forEach(x => { x.hidden = true; }); }
  for (const x of $$('[hidden]', s)) { x.hidden = false; if (!all && x.tagName !== 'H4') break; }
  if (!$('[hidden]', s)) $('.btns', c).innerHTML = '<button type="button" data-k="yes">حافظها</button><button type="button" data-k="no" class="alt">لسه</button><button type="button" data-k="hide" class="alt">خبّي الإجابة</button>';
}
const mark = (id, v) => { S.pr[id] = S.pr[K(id)] = v; save(); $$(`[data-q="${id}"] .xst`).forEach(e => { e.innerHTML = state(id); }); side(now); const p = $('.score b'); if (p && PAPER()) p.textContent = got(PAPER()); if (v === 1) band.wave?.(0, 0, 1.2); };

/* ---------- pages ---------- */
/* everything in the order to study it. Only the next one is open, with its answer. "I know it" closes it and opens the one after */
const STEPS = PLAN.flatMap(g => g[2].map(x => x[0])), left = () => STEPS.filter(id => S.pr[id] !== 1), knew = () => STEPS.length - left().length;
const plan = () => { const nx = left()[0]; let n = 0;
  return `<h1>ابدأ هنا</h1><p class="lead">امشي بالترتيب من فوق لتحت. احفظ الإجابة، والكلمة الصعبة تحتها نقط: حط الماوس عليها أو دوس عليها يظهر معناها. دوس «حفظته» يفتح لك اللي بعده.</p><section class="rule"><div class="hd"><h3>المادة كلها في حكاية</h3></div><ol>${STORY.map(x => `<li>${x}</li>`).join('')}</ol><p class="src">الحكاية و«يعني» كلامي عشان تفهم، مش اللي تكتبه في الامتحان.</p></section><p class="score"><b>${knew()}</b> من ${STEPS.length} حفظتهم</p>
  ${PLAN.map(([t, d, L], i) => `<h2>${i + 1}. ${t}</h2><p class="src">${d}</p>${L.map(([id, name]) => { const b = BANK[id], seen = new Set(); n++; return `<details class="step${S.pr[id] === 1 ? ' done' : ''}" data-s="${id}"${id === nx ? ' open' : ''}><summary><i>${S.pr[id] === 1 ? '✓' : n}</i><span>${name}</span></summary><p class="q">${ask(b.q.replace(/___/g, '……'), seen)}</p>${TALES.includes(id) ? `<div class="say"><b>اسمعها كحكاية</b><audio controls preload="none" src="voice/${id}.mp3" aria-label="${name}، حكاية"></audio></div>` : ''}${solHTML(b, seen)}<div class="idea"><p><b>يعني:</b> ${IDEA[id]}</p></div><div class="btns"><button type="button" data-knew="${id}">${S.pr[id] === 1 ? 'مش فاكره، رجّعه' : 'حفظته، اللي بعده'}</button><a class="btn alt" href="#${b.les}">شرحه في الدرس</a></div></details>`; }).join('')}`).join('')}
  ${nx ? '' : '<p class="lead"><b>خلصتهم كلهم.</b> جرّب نفسك دلوقتي.</p>'}<nav class="pn"><a class="btn${nx ? ' alt' : ''}" href="#predicted">امتحان متوقع</a><a class="btn alt" href="#real">امتحانات الدكتور</a></nav>`; };
const toStep = () => { const e = $('.step[open]'); if (e && knew()) e.scrollIntoView(); };
const row = (href, t, small, right) => `<li><a href="#${href}"><span>${t}${small ? `<small>${small}</small>` : ''}</span><b>${right ?? ''}</b></a></li>`;
const home = () => { const to = LES[S.last] ? S.last : 'concept', d = Q.filter(b => S.pr[b.id] === 1).length;
  return `<h1>حقوق الإنسان</h1><p class="lead">أ.د. حامد الشيمي. <b>${of(d, Q.length)}</b> سؤال حافظهم.</p><div class="btns"><a class="btn" href="#plan">${knew() ? `كمّل بالترتيب: ${of(knew(), STEPS.length)}` : 'ابدأ هنا بالترتيب'}</a>${LES[S.last] ? `<a class="btn alt" href="#${to}">آخر درس فتحته</a>` : ''}${TOP.slice(1).map(([id, t]) => `<a class="btn alt" href="#${id}">${t}</a>`).join('')}</div>
  <ol class="rows">${MAIN.map(g => row(g[0], name(g), g.length > 1 ? 'المدنية، السياسية، الاقتصادية، البيئية' : '', pct(inLes(g)) + '%')).join('')}</ol>`; };
const lesson = l => { const g = grp(l.id), i = g.indexOf(l.id), nx = g[i + 1] || MAIN[MAIN.indexOf(g) + 1]?.[0], L = inLes([l.id]);
  return `<h1>${l.t}</h1><p class="src">${l.src}. الكلام الأحمر أحمر في سلايدات الدكتور.</p>${g.length > 1 ? `<nav class="tabs" aria-label="أجزاء الدرس">${g.map(id => `<a href="#${id}"${id === l.id ? ' aria-current="page"' : ''}>${LES[id].part}</a>`).join('')}</nav>` : ''}${l.body.length > 5 ? `<nav class="chips" aria-label="في الدرس ده">${l.body.map((s, i) => `<button type="button" class="alt" data-to="b-${i}">${s.t.replace(/\[\[|\]\]/g, '').replace(/:.*/, '').replace(/ \d{4}$/, '')}</button>`).join('')}<button type="button" class="alt" data-to="qs">الأسئلة</button></nav>` : ''}${l.body.map(box).join('')}
  ${L.length ? `<h2 id="qs">الأسئلة</h2>${L.map(b => card(b.id)).join('')}` : ''}<nav class="pn" aria-label="التالي">${nx ? `<a class="btn" href="#${nx}">التالي: ${LES[nx].t}</a>` : '<a class="btn" href="#real">امتحانات الدكتور</a>'}<a class="btn alt" href="#learn">الحفظ</a></nav>`; };
const learn = () => `<h1>الحفظ</h1><p class="lead">كل تاريخ واسم ورقم لازم تحفظه، في صفحة واحدة.</p><div class="btns"><button type="button" data-cover>خبّي الإجابات واختبر نفسي</button><a class="btn alt" href="#quiz">اختبار سريع</a></div>
  ${FACTS.map(([t, L]) => `<h2>${t}</h2><table class="tb fx"><tbody>${L.map(([q, a, les]) => `<tr><td>${q}</td><td><button type="button" class="cv" data-a="${esc(a)}" aria-expanded="true">${a}</button></td></tr>`).join('')}</tbody></table>`).join('')}
  <h2>القوايم</h2>${LISTS.map(([t, les, L]) => `<section class="rule ls"><div class="hd"><h3>${t}</h3><a href="#${les}">افتح الدرس</a></div><ol>${L.map(a => `<li><button type="button" class="cv" data-a="${esc(a)}" aria-expanded="true">${a}</button></li>`).join('')}</ol></section>`).join('')}
  <h2>أرقام الدكتور المختلفة عن كتب التاريخ</h2><p>اكتب رقم الدكتور في الامتحان، لأنه كاتب عليه «يحفظ». العمود التاني للعلم بس.</p><div class="scr"><table class="tb"><thead><tr><th></th><th>في سلايد الدكتور</th><th>في كتب التاريخ</th></tr></thead><tbody><tr><td>مواد المجنا كارتا</td><td><b>93</b></td><td>63</td></tr><tr><td>إعلان فرنسا</td><td><b>1798</b></td><td>1789</td></tr><tr><td>إعلان الحق في التنمية</td><td><b>1946</b></td><td>1986</td></tr></tbody></table></div>`;
const PAPER = () => now === 'predicted' ? PRED : EXAMS.find(x => 'real-' + x.id === now), got = x => x.q.flatMap(g => g[2]).filter(q => S.pr[`${x === PRED ? 'predicted' : 'real-' + x.id}:${idOf(q)}`] === 1).length, all = x => x.q.flatMap(g => g[2]).length;
const real = () => { const T = TOPICS.map(([t, ids]) => [t, ids[0], new Set(ids.flatMap(papers)).size]).sort((a, b) => b[2] - a[2]);
  return `<h1>امتحانات الدكتور</h1><p class="lead">ست امتحانات قديمة لـ أ.د. حامد الشيمي، محلولة بكلامه.</p><ol class="rows">${EXAMS.map(x => row('real-' + x.id, `<bdi dir="ltr">${x.t}</bdi>`, x.d, of(got(x), all(x)))).join('')}</ol>
  <h2>اللي بيتكرر</h2><p>ابدأ مذاكرة من فوق.</p><table class="tb rep"><tbody>${T.map(([t, id, n]) => `<tr><td><a href="#go-${id}">${t}</a></td><td><b>${of(n, EXAMS.length)}</b></td></tr>`).join('')}</tbody></table>`; };
const REDO = '<button type="button" class="alt" data-redo>ابدأ من جديد</button>';
const paper = x => `<h1>امتحان <bdi dir="ltr">${x.t}</bdi></h1><p class="src">${x.d}</p><div class="btns"><button type="button" class="alt" data-view="${x.id}">صورة الورقة الأصلية</button>${REDO}</div><p class="score"><b>${got(x)}</b> من ${all(x)} حافظهم</p>${x.q.map(([t, m, L, pre]) => `<h2>${t} <small class="src">[${m} درجة]</small></h2>${pre ? `<p class="pre">${pre}</p>` : ''}${L.map(q => card(q)).join('')}`).join('')}<nav class="pn"><a class="btn alt" href="#real">كل الامتحانات</a></nav>`;
const predicted = () => `<h1>امتحان متوقع</h1><p class="lead">ده توقعي أنا من الست امتحانات. آخر امتحانين (2025 و2026) تقريبًا نفس الورقة، والأسئلة اللي الدكتور بعتها قريبة منهم جدًا، فمشيت عليهم. مش ورقة رسمية، والامتحان ممكن يجي مختلف.</p><p class="src">40 درجة، سؤالين، ساعتين.</p><div class="btns">${REDO}</div><p class="score"><b>${got(PRED)}</b> من ${all(PRED)} حافظهم</p>${PRED.q.map(([t, m, L]) => `<h2>${t} <small class="src">[${m} درجة]</small></h2>${L.map(q => card(q)).join('')}`).join('')}<h2>لو غيّر سؤال، دول الأقرب</h2>${PRED.swap.map(q => card(q)).join('')}`;
const SAID = [
  ['رسالته قبل الامتحان', 'plan', ['«الامتحان سؤال أكمل وسؤال مقالي». «نفس نمط الامتحانات السابقة».', 'ملف المقرر هو المرفوع باسم «نهائي المقرر». واللي قبله هو نفسه، بس على أجزاء بحسب المحاضرات.', 'بعت 17 سؤال من امتحانات سابقة، وقال: «ممكن تلاقي فيها أسئلة مكررة». كلهم محلولين هنا، وأول حاجة في «ابدأ هنا».', 'وقال كمان: «ما قلتش إنها هي الامتحان بتاع السنة دي، لكن نفس النمط». يعني ماتعتمدش عليهم لوحدهم.']],
  ['فويس الإعلانات الحقوقية', 'decl', ['المطلوب من كل إعلان: اسمه، تاريخه، بلده، وبنوده الحقوقية.', 'التاريخ السياسي وقصة كل إعلان مش مطلوبين.', 'شكل السؤال: «من الإعلانات الحقوقية التي كانت في العصر الوسيط ... و...»، أو «اذكر البنود الحقوقية لكذا».', 'احفظ نقطتين أو تلاتة من بنود كل إعلان على الأقل.', 'المادة «مادة درجات» بس شغالة على الحفظ، فاحفظ أول بأول.']],
  ['فويس عصبة الأمم والأمم المتحدة', 'league', ['المطلوب: التعريف، نشأت إمتى وفين، مين دعا ليها، وأقصى عدد أعضاء.', 'كانط، وكتابه «السلام الدائم»، وسنة 1795. وبعده ويلسون وباريس 1919.', 'ماتخلطش بين العصبة (58) والأمم المتحدة (193).', 'أهداف الأمم المتحدة هي نفس أهداف العصبة.', '<b>أهم القرارات:</b> لو السؤال عن العصبة أو عن الأمم المتحدة، الإجابة هي هي.', 'لازم تعرف تقيّم دور المنظمة.']],
  ['فويس فئات حقوق الإنسان', 'groups', ['السؤال هنا غالبًا «أكمل» أو «اختار».', 'اعرف كل جيل اسمه إيه، ونماذجه، وخصائصه.', 'ماتكتبش النماذج مكان الخصائص، ولا الخصائص مكان النماذج.', 'ركز على الكلام اللي بالأحمر.', 'فصل الدستور المصري ماشرحوش، وقال إنه اتغطى من التكليفات، وإنه هيرفع حاجة عنه على المنصة. بص على المنصة قبل الامتحان.']]
];
const said = () => `<h1>الدكتور قال إيه</h1><p class="lead">رسالته على الواتساب، وملخص التلات فويسات: إيه المطلوب، وشكل السؤال.</p>${SAID.map(([t, id, L]) => `<section class="rule"><div class="hd"><h3>${t}</h3><a href="#${id}">${id === 'plan' ? 'ابدأ بيها' : 'افتح الدرس'}</a></div><ul>${L.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}
  <section class="rule"><div class="hd"><h3>وفي السلايدات</h3></div><ul><li>علامة @ معناها احفظ. هنا مكتوبة «احفظ» جنب عنوان كل جزء.</li><li>في الإسلام: 17 حقًا، تختار منها ثلاثة فقط.</li><li>المقرر بيخلص عند «أهم نماذج» الحقوق البيئية والتنمية، والباقي للقراءة.</li></ul></section>`;

/* ---------- quick quiz: 10 facts, choose ---------- */
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let Z = null; const WHAT = { 'السنة': 'إمتى؟', 'الرقم': 'كام؟', 'الاسم': 'مين أو إيه؟', 'الجيل': 'أي جيل؟' };
const newQuiz = () => { const F = shuf(FACTS.flatMap(([t, L]) => L.map(f => [t, ...f]))), miss = F.filter(f => S.z.includes(f[0] + f[1])).slice(0, 5); Z = { L: shuf([...miss, ...F.filter(f => !miss.includes(f))].slice(0, 10)).map(([t, q, a, les, w]) => ({ t, q, a, les, o: shuf([a, ...w]) })), p: {} }; };
const quiz = () => { if (!Z) newQuiz(); const n = Object.keys(Z.p).length, ok = Z.L.filter((x, i) => Z.p[i] === x.a).length;
  return `<h1>اختبار سريع</h1><p class="lead">10 أسئلة من المطلوب حفظه.${S.best !== null ? ` أحسن نتيجة ليك <b>${of(S.best, 10)}</b>.` : ''}</p>${n === 10 ? `<p class="score" role="status"><b>${ok}</b> من 10</p>` : ''}<section class="item qz"><ol>${Z.L.map((x, i) => `<li><p><b class="n">${i + 1}</b>${x.q}: ${WHAT[x.t]}</p><div class="op4">${x.o.map(o => `<button type="button" data-z="${i}" data-v="${esc(o)}"${i in Z.p ? ` disabled class="${o === x.a ? 'right' : o === Z.p[i] ? 'wrong' : ''}"` : ''}>${o}</button>`).join('')}</div></li>`).join('')}</ol></section><div class="btns"><button type="button" data-new${n < 10 ? ' class="alt"' : ''}>أسئلة جديدة</button><a class="btn alt" href="#learn">راجع الحفظ</a></div>`; };

/* what is left: the questions he marked "not yet" and the quiz mistakes */
const again = () => { const L = Q.filter(b => S.pr[b.id] === 0), F = FACTS.flatMap(([t, X]) => X.filter(f => S.z.includes(t + f[0])));
  return `<h1>اللي لسه</h1><p class="lead">${L.length || F.length ? 'الأسئلة اللي علمت عليها «لسه»، وغلطات الاختبار السريع. لما تحفظ واحد بيتشال من هنا.' : 'مفيش حاجة هنا دلوقتي. لما تعلم على سؤال «لسه» أو تغلط في الاختبار السريع، هتلاقيه هنا.'}</p>
  ${F.length ? `<h2>غلطات الاختبار السريع</h2><p>دوس على العلامة عشان تشوف الإجابة.</p><table class="tb fx"><tbody>${F.map(([q, a]) => `<tr><td>${q}</td><td><button type="button" class="cv" data-a="${esc(a)}" aria-expanded="false">؟</button></td></tr>`).join('')}</tbody></table>` : ''}${L.length ? `<h2>الأسئلة</h2>${L.map(b => card(b.id)).join('')}` : ''}<nav class="pn"><a class="btn" href="#quiz">اختبار سريع</a><a class="btn alt" href="#learn">الحفظ</a></nav>`; };

/* ---------- the real paper: a photo drawn on the page, only to look at ---------- */
function view(x) {
  const d = document.createElement('dialog'), no = e => e.preventDefault(); d.className = 'rpaper'; d.dir = 'rtl'; d.setAttribute('aria-label', `الورقة الأصلية، ${x.t}`);
  d.innerHTML = `<header><h2>امتحان <bdi dir="ltr">${x.t}</bdi><small>أ.د. حامد الشيمي</small></h2><button type="button" class="alt" data-close>اقفل</button></header><canvas role="img" aria-label="صورة الورقة" width="1062" height="1500"></canvas><p class="src"></p>`;
  d.addEventListener('contextmenu', no); d.addEventListener('dragstart', no); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); d.addEventListener('close', () => d.remove());
  document.body.append(d); d.showModal(); d.scrollTop = 0; const cv = $('canvas', d), m = new Image(); m.onload = () => { cv.width = m.naturalWidth; cv.height = m.naturalHeight; cv.getContext('2d').drawImage(m, 0, 0); }; m.onerror = () => { $('.src', d).textContent = 'الصورة ماحملتش. شوف النت وافتحها تاني.'; }; m.src = `../exams/${x.f}-1.webp`;
}

/* ---------- show a page ---------- */
const PAGES = { home, plan, learn, real, predicted, said, quiz, again }; let now = 'home';
const deck = document.createElement('div'); deck.className = 'deck'; deck.innerHTML = '<canvas aria-hidden="true"></canvas>'; $('#main').append(deck);
const band = Pins(deck.firstChild, { band: 1, high: 1, pitch: 52, center: () => [0, .02, .96, .84] });
function side(id) {
  const cur = id.startsWith('real') ? 'real' : id, at = x => x ? ' aria-current="page"' : '', more = TOP.map(([k, t]) => `<a href="#${k}"${at(k === cur)}>${t}</a>`).join('');
  $('#side').innerHTML = `<a class="first" href="#plan"${at(cur === 'plan')}><span>ابدأ هنا بالترتيب</span><b>${knew()}/${STEPS.length}</b></a>` + MAIN.map(g => `<a href="#${g[0]}"${at(g.includes(cur))}><span>${name(g)}</span><b>${pct(inLes(g))}%</b></a>`).join('') + `<div class="more">${more}</div>`; $('.links').innerHTML = more;
}
function show(keep) {
  let id = location.hash.slice(1) || 'home', jump = ''; if (id.startsWith('go-') && BANK[id.slice(3)]) { jump = id.slice(3); id = BANK[jump].les; }
  const x = EXAMS.find(e => 'real-' + e.id === id); if (!x && !LES[id] && !PAGES[id]) id = id.startsWith('real') ? 'real' : 'home'; now = id;
  if (LES[id]) { S.last = id; save(); }
  const m = $('#main'); m.innerHTML = `<div class="in">${x ? paper(x) : LES[id] ? lesson(LES[id]) : PAGES[id]()}</div>`;
  const pin = LES[id]?.pin || (id === 'home' || id === 'real' ? 'rights' : x ? x.id : ''); if (pin && band.ok) { deck.classList.toggle('tall', id === 'home'); $('.in', m).prepend(deck); band.show(pin); }
  side(id); shut(); if (jump) { const e = $('#i-' + jump); e.classList.add('hit'); e.scrollIntoView({ block: 'center' }); } else if (keep !== true) { scrollTo(0, 0); if (id === 'plan') toStep(); }
}
const shut = () => { document.body.classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); };
const typed = c => { const V = []; $$('[data-b]', c).forEach(i => { V[i.dataset.b] = i.value; }); return V; };
function check(c) {
  const id = c.dataset.q, b = BANK[id], V = typed(c), r = checkC(b, V), I = $$('[data-b]', c), m = $('.msg', c), one = r.filter(x => x !== undefined), D = b.a.map((a, i) => a.long && fix(V[i]) ? a.keys.filter(k => !k[1].test(fix(V[i]))).map(k => k[0]) : null).find(Boolean); S.a[K(id)] = V;
  const dt = !D ? '' : D.length ? ` ناقص في التعريف: ${D.join('، ')}.` : ' كل الكلمات المهمة في التعريف موجودة.';
  if (!one.length) { save(); m.className = 'msg ' + (!D ? '' : D.length ? 'no' : 'ok'); m.textContent = dt.trim() || 'اكتب التعريف الأول، أو شوف الإجابة.'; if (D) reveal(c, true); return; }
  I.forEach(i => { const v = r[i.dataset.b]; i.classList.toggle('right', v === true); i.classList.toggle('wrong', v === false); });
  const bad = one.includes(false), good = one.every(x => x === true), lg = b.a.some(a => a.long); m.className = 'msg ' + (good ? 'ok' : bad ? 'no' : '');
  m.textContent = good ? 'صح.' + dt : bad ? 'لسه. بص على الأحمر.' + dt : one.includes(true) ? 'تمام لحد دلوقتي. كمّل الباقي.' : 'اكتب إجابتك الأول.';
  if (good) { if (lg) reveal(c, true); else mark(id, 1); } else if (bad) mark(id, 0); else save();
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const D = b.dataset, c = b.closest('[data-q]');
  if (b.id === 'menu') { const o = document.body.classList.toggle('open'); b.setAttribute('aria-expanded', o); }
  else if (b.id === 'look') { STUDY.next(); STUDY.look($('#look')); band.look(); }
  else if ('easy' in D) { const p = b.nextElementSibling; p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); }
  else if (c && D.k === 'check') check(c);
  else if (c && D.k === 'next') reveal(c); else if (c && D.k === 'all') reveal(c, true);
  else if (c && D.k) { const id = c.dataset.q; if (D.k !== 'hide') mark(id, D.k === 'yes' ? 1 : 0); $('.sol', c).replaceChildren(); $('.btns', c).innerHTML = btns(BANK[id]); $('.msg', c).textContent = ''; if (c.getBoundingClientRect().top < 60) c.scrollIntoView({ block: 'center' }); }
  else if (D.knew) { const v = S.pr[D.knew] === 1 ? 0 : 1; S.pr[D.knew] = v; save(); show(true); if (v) { const e = $('.step[open]'); if (e) e.scrollIntoView(); else scrollTo(0, 0); } else { $(`[data-s="${D.knew}"]`).open = true; } }
  else if (D.to) $('#' + D.to).scrollIntoView();
  else if ('redo' in D) { for (const o of [S.a, S.pr]) for (const k of Object.keys(o)) if (k.startsWith(now + ':')) delete o[k]; save(); show(); }
  else if ('cover' in D) { const on = b.classList.toggle('alt'); b.textContent = on ? 'اظهر كل الإجابات' : 'خبّي الإجابات واختبر نفسي'; $$('.cv').forEach(x => { x.textContent = on ? '؟' : x.dataset.a; x.setAttribute('aria-expanded', !on); }); }
  else if (b.matches('.cv')) { b.textContent = D.a; b.setAttribute('aria-expanded', 'true'); }
  else if (D.view) view(EXAMS.find(x => x.id === D.view));
  else if (D.z) { Z.p[D.z] = D.v; const f = Z.L[D.z], k = f.t + f.q; S.z = S.z.filter(x => x !== k); if (D.v !== f.a) S.z.push(k); save(); if (Object.keys(Z.p).length === 10) { S.best = Math.max(S.best ?? 0, Z.L.filter((x, i) => Z.p[i] === x.a).length); save(); show(); } else { const x = Z.L[D.z]; $$('button', b.parentElement).forEach(o => { o.disabled = true; o.classList.toggle('right', o.dataset.v === x.a); o.classList.toggle('wrong', o === b && D.v !== x.a); }); } }
  else if ('new' in D) { newQuiz(); show(); }
});
document.addEventListener('input', e => { const c = e.target.matches?.('[data-b]') && e.target.closest('[data-q]'); if (!c) return; e.target.classList.remove('right', 'wrong'); S.a[K(c.dataset.q)] = typed(c); save(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches?.('[data-b]')) { e.preventDefault(); check(e.target.closest('[data-q]')); } if (e.key === 'Escape') shut(); });
$('#main').addEventListener('click', () => { if (document.body.classList.contains('open')) shut(); });
addEventListener('hashchange', () => show()); STUDY.look($('#look')); show(); tell();
}
/* one story at a time */
document.addEventListener('play', e => { for (const a of $$('audio')) if (a !== e.target) a.pause(); }, true);
