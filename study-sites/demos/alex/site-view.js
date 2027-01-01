/* SITE PAGES. Shared by every site. Nothing in here knows whose site it is. */
{
const $ = i => document.getElementById(i), esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), low = s => /^(City)/.test(s) ? s : /^(DNA|EMF|SI|pH|NPK|Newton|Coulomb|Rutherford|Group|The Earth|The Young|The Haber|α|[A-Z]\b)/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
let store = null, role = 'student', last = null; try { store = localStorage; } catch (e) {} // role is 'parent' when a parent link was used
const get = k => { try { return JSON.parse(store.getItem(k)); } catch (e) { return null; } }, put = (k, v) => { try { store.setItem(k, JSON.stringify(v)); } catch (e) {} };
let base = { ...CUSTOMERS }, edits = window.Live ? {} : get('site-edits') || {}, who = Object.keys(CUSTOMERS)[0];
let C, app, P, filter = 'all', find = '';
const LABEL = { todo: 'To do', started: 'Started', again: 'Go over again', done: 'Done' }, MARK = { todo: '', started: '', again: icon('redo'), done: icon('check') };
const long = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
// An object picture sits on a blueprint, with its name and a few labels. A scene fills the frame. Both are decoration, so screen readers skip them
const ph = i => { if (P.plain) return ''; const x = P.set[i % P.set.length], o = P.objects && P.objects[x]; return `<span class="ph ${o ? 'bp' : ''}"><img src="img/${x}.webp" alt="" loading="lazy">${o ? `<svg viewBox="0 0 1050 700" aria-hidden="true"><text class="nm" x="${o.nx || 525}" y="${o.ny || 640}" text-anchor="middle">${o.name}</text>${o.parts.map(([x, y, ...a]) => [525 + (x - 525) * .8, 308 + (y - 350) * .8, ...a]).map(([x1, y1, x2, y2, t]) => `<path d="M${x1} ${y1}L${x2} ${y2}h${x2 < x1 ? -26 : 26}"/><circle cx="${x1}" cy="${y1}" r="7"/><text x="${x2 + (x2 < x1 ? -34 : 34)}" y="${y2 + 12}" text-anchor="${x2 < x1 ? 'end' : 'start'}">${t}</text>`).join('')}</svg>` : ''}</span>`; }; // the plain template has no pictures
const pct = c => c.of ? Math.round(c.done / c.of * 100) : 0;
const bar = c => `<span class="bar"><i style="width:${pct(c)}%"></i></span>`;
const ring = (c, label = 1) => `<span class="ring"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/><circle class="v" cx="20" cy="20" r="17" pathLength="100" stroke-dasharray="${pct(c)} 100" ${pct(c) ? '' : 'visibility="hidden"'}/></svg>${label ? `<b>${pct(c)}%</b>` : ''}</span>`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const pill = st => `<span class="pill ${st}">${MARK[st]}${LABEL[st]}</span>`;
const score = r => r.s != null ? `<span class="score ${r.s < app.PASS ? 'low' : ''}">${r.s}%</span>` : '';

function load() {
  C = { ...base[who], ...(edits[who] || {}) }; app = SiteCore.create({ customer: C, courses: COURSES, store }); P = PICTURES[C.pictures]; Planner.init({ app, customer: C, exams: EXAMS, stages: window.STAGES, store, toast });
  const r = document.documentElement, n = parseInt(C.colour.slice(1), 16), L = [n >> 16, n >> 8 & 255, n & 255].map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), lum = .2126 * L[0] + .7152 * L[1] + .0722 * L[2];
  r.dataset.look = C.look; r.toggleAttribute('data-plain', !!P.plain); r.style.setProperty('--main', C.colour); r.style.setProperty('--on', lum > .19 ? '#141216' : '#fff'); r.style.setProperty('--fill', lum > .5 ? `color-mix(in srgb, ${C.colour} 62%, #111)` : C.colour); r.style.setProperty('--focus', P.focus); r.style.setProperty('--lift', P.lift); document.querySelector('meta[name=theme-color]').content = C.look === 'club' ? C.colour : C.look === 'flight' ? '#0c1a26' : '#ffffff';
  $('logo').textContent = C.site; $('foot').textContent = `${C.site}. ${app.subjects.map(s => `${s.board} ${s.level} ${s.subject} (${s.code})`).join(', ')}.`;
  document.body.dataset.role = role;
  if ($('who')) $('who').innerHTML = role === 'parent' ? '' : 'Your parents can see your scores and which topics you’ve done. They can’t see what you write.';
  if ($('demo')) for (const b of $('demo').querySelectorAll('[data-who]')) b.setAttribute('aria-pressed', b.dataset.who === who);
}

// How the exams work is made from the course file. The others show only when they're written
const GUIDES = { exams: ['How it’s assessed', 'Papers, timings and marks', 'cap'], papers: ['Papers and official resources', 'Past papers, mark schemes and more', 'sheet'], long: ['Long answers', '', 'pen'], skills: ['Exam skills', '', 'sigma'] };
const guide = (s, k) => k === 'exams' ? { t: GUIDES[k][0], d: GUIDES[k][1] } : s.guides && s.guides[k] ? { t: s.guides[k].title || GUIDES[k][0], d: s.guides[k].small || GUIDES[k][1], ...s.guides[k] } : null;
const guideCards = (s, not) => `<div class="guides">${Object.keys(GUIDES).filter(k => k !== not && guide(s, k)).map(k => `<a class="card" href="#guide-${s.key}-${k}">${icon(GUIDES[k][2])}<span><b>${guide(s, k).t}</b><small>${guide(s, k).d}</small></span></a>`).join('')}</div>`;
const ready = t => !!(LESSONS[t.id] && WORKSHEETS[t.id]), full = l => l.filter(ready).length;
const out = l => `<ul class="links2">${l.map(x => `<li><a class="card" href="${x[2]}" target="_blank" rel="noopener"><span><b>${x[0]}</b><small>${x[1]}</small></span>${icon('link')}</a></li>`).join('')}</ul>`;
const subjectCards = () => `<div class="subjects n${Math.min(app.subjects.length, 4)}">${app.subjects.map((s, i) => { const k = app.count(s.topics); return `<a class="card pic" href="#${s.key}">${ph(i) || `<span class="badge">${icon(s.icon)}</span>`}<span class="in"><span><h3>${s.subject}</h3><small>${s.board} ${s.level} (${s.code})</small><small>${k.done} of ${k.of} topics done</small></span>${ring(k)}</span></a>`; }).join('')}</div>`;
const week = () => Planner.week();
const holder = (t, l) => `<div class="hold"><b>${t}</b><ul>${l.map(x => `<li>${icon('layers')}${x}</li>`).join('')}</ul></div>`;
// A topic that isn't written yet. The student can still study it elsewhere and keep their place
const own = (t, s) => `<section class="slim"><div class="card soonbox"><h2>Included in a full site</h2><p>This demo has a few finished lessons to try. A full site covers every topic on the student’s list.</p><div class="acts"><a class="btn line" href="#prep-gm-r9">Try a finished lesson</a><a class="btn" href="/study-sites" target="_top">Tell us about your child</a></div></div></section>`;
const crumb = (h, t) => `<a class="crumb" href="#${h}">${icon('left')}${t}</a>`;

const PAGES = {
  home() { const n = app.queue()[0], c = app.count(app.all), any = c.done > 0 || app.recent(999).length, r = n && app.rec(n.id);
    return `<section class="hero">${P.plain ? '' : `<picture><source media="(max-width:700px)" srcset="img/${P.tall}.webp"><img src="img/${P.wide}.webp" alt="${P.alt}"></picture>`}
     <div class="panel"><div class="words"><h1>${esc(C.headline)}</h1><div class="side"><p class="tot">${bar(c)}<span>${c.done} of ${c.of} topics done</span></p>${Planner.lines().map(l => `<a class="soon" href="#plan">${icon('cal')}<span>${l}</span></a>`).join('')}<a class="soon" href="#parents">${icon('users')}Parent area</a></div></div>
     ${n ? `<div class="next"><small>${any ? 'Next up' : 'Start here'} in ${low(app.subject(n.course).subject)}</small><h2>${n.title}</h2><ul><li class="${r.p ? 'ok' : ''}">${icon(r.p ? 'done' : 'play')}Prep</li><li class="${r.s >= app.PASS ? 'ok' : ''}">${icon('sheet')}Worksheet</li></ul><a class="btn" href="#${n.id}">${any ? 'Carry on' : 'Start this topic'}<small>${ready(n) ? r.p ? 'Worksheet next' : 'Lesson first, about 25 minutes' : 'Included in a full site'}</small></a></div>` : '<div class="next"><h2>Every topic is done</h2><p>Go back over anything you like.</p></div>'}</div></section>
    <section><h2>Subjects</h2>${subjectCards()}</section>
    <section class="tint"><div class="hd"><h2>Coming up</h2><p>From the planner. Unfinished and shaky topics come first.</p></div>${week()}<div class="acts"><a class="btn line" href="#plan">Open the planner</a></div></section>
    <section><h2>Guides</h2>${app.subjects.map(s => `<h3 class="gh">${icon(s.icon)}${s.subject}</h3>${guideCards(s)}`).join('')}</section>
    <section class="band"><div><h2>Parent area</h2><p>See ${esc(C.name)}’s progress, scores, study days kept or missed, and how long is left before the exams.</p></div><a class="btn light" href="#parents">Open the parent page</a></section>`; },
  subjects() { return `<section><h1>Subjects</h1>${subjectCards()}</section>`; },
  plan: () => Planner.page(),
  subject(s) { const k = app.count(s.topics), i = app.subjects.indexOf(s), n = f => s.topics.filter(t => match(t, f)).length;
    return `<section class="top"><div class="words"><p>${s.board} ${s.level} (${s.code})${s.tiers ? `, ${C.tier === 'H' ? 'Higher' : 'Foundation'} tier` : ''}</p><h1>${s.subject}</h1><p class="tot">${bar(k)}<span>${k.done} of ${k.of} topics done</span></p><p class="rdy">${plural(full(s.topics), "lesson")} to try in this demo. A full site covers every topic.</p></div>${ph(i)}</section>
    <section class="list"><div class="tools"><div class="seg" role="group" aria-label="Show">${[['all', 'All'], ['ready', 'Try these'], ['todo', 'To do'], ['again', 'Go over again'], ['done', 'Done']].map(f => `<button data-f="${f[0]}" aria-pressed="${filter === f[0]}">${f[1]}<small>${n(f[0])}</small></button>`).join('')}</div><label class="find">${icon('search')}<input id="find" type="search" placeholder="Find a topic…" aria-label="Find a topic" autocomplete="off" value="${esc(find)}"></label></div><div id="rows"></div></section>
    <section class="tint"><h2>${s.subject} guides</h2>${guideCards(s)}</section>`; },
  topic(t) { const s = app.subject(t.course), r = app.rec(t.id), i = s.topics.indexOf(t), a = s.topics[i - 1], b = s.topics[i + 1], first = !r.p;
    return `<section class="top"><div class="words">${crumb(s.key, s.subject)}<h1>${t.title}</h1><p>${t.section.title}. ${s.ours ? 'Our reference' : `${s.board} reference`} ${t.ref}${t.higher ? ', Higher tier only' : ''}</p>${pill(app.status(t.id))}</div>${ph(t.n)}</section>
    ${ready(t) ? `<section><div class="steps">
     <div class="card ${r.p ? 'ok' : ''}"><span class="badge">${icon(r.p ? 'check' : 'play')}</span><h2>Prep</h2><p>Small steps with a question after each one.</p><small>${icon('clock')}About 25 minutes</small><a class="btn ${first ? '' : 'line'}" href="#prep-${t.id}">${r.p ? 'Look again' : 'Start prep'}</a></div>
     <div class="card ${r.s >= app.PASS ? 'ok' : r.s != null ? 'low' : ''}"><span class="badge">${icon(r.s >= app.PASS ? 'check' : r.s != null ? 'redo' : 'sheet')}</span><h2>Worksheet ${score(r)}</h2><p>${r.s != null && r.s < app.PASS ? 'This one needs another go. Look over the prep first, then try again.' : 'Check, Challenge, Apply, Create. Exam-style questions with marks and feedback.'}</p><small>${icon('clock')}About ${WORKSHEETS[t.id] ? WORKSHEETS[t.id].minutes : 50} minutes</small><a class="btn ${first || r.s >= app.PASS ? 'line' : ''}" href="#sheet-${t.id}">${r.s != null ? 'Try it again' : 'Start worksheet'}</a></div></div></section>` : own(t, s, r)}
    ${s.official ? `<section class="tint"><h2>Official resources</h2><p>These open on the City & Guilds site.</p>${out(s.official(t))}</section>` : ''}
    <nav class="pn" aria-label="Next and previous topics">${a ? `<a class="card" href="#${a.id}">${icon('left')}<span><small>Previous topic</small><b>${a.title}</b></span></a>` : '<i></i>'}${b ? `<a class="card" href="#${b.id}"><span><small>Next topic</small><b>${b.title}</b></span>${icon('right')}</a>` : ''}</nav>`; },
  prep(t) { const src = (C.lessons || {})[t.id] || LESSONS[t.id], done = app.rec(t.id).p;
    return `<section class="slim">${crumb(t.id, t.title)}<h1>Prep</h1><div class="acts"><button class="btn ${done ? 'line' : ''}" data-prep="${done ? '' : 1}">${done ? 'Mark as not done' : `${icon('check')}Mark prep as done`}</button><a class="btn quiet" href="#sheet-${t.id}">Go to the worksheet</a></div></section><iframe name="embed${esc(JSON.stringify({ lesson: t.id, id: C.id, name: C.name, colour: C.colour, look: C.look, on: document.documentElement.style.getPropertyValue('--on'), words: C.lessonWords }))}" title="Lesson: ${t.title}" src="${src}"></iframe>`; },
  sheet(t) { const w = SheetView.head(t.id); return `<section class="slim has">${crumb(t.id, t.title)}<h1>Worksheet</h1><p class="shtop"><span>${icon('sheet')}${w.marks} marks</span><span>${icon('clock')}About ${w.minutes} minutes</span><span>${icon('done')}Saves as you go</span></p></section><div id="sheet"></div>`; },
  guide(s, k) { const g = guide(s, k);
    return `<section class="${k === 'exams' ? 'slim' : 'gpage'}">${crumb(s.key, s.subject)}<h1>${g.t}</h1>${k === 'exams' ? `<p class="lead">${s.board} ${s.level} ${s.subject} (${s.code}).</p><div class="papers">${s.papers.map(p => `<div class="card"><h2>${p.name}</h2><dl><div><dt>Time</dt><dd>${p.time}</dd></div><div><dt>Marks</dt><dd>${p.marks}</dd></div>${p.share ? `<div><dt>Worth</dt><dd>${p.share}</dd></div>` : ''}</dl><p>${p.covers}</p></div>`).join('')}</div>${s.examNote ? `<p class="note2">${s.examNote}</p>` : ''}` : `${g.text || ''}${g.html || ''}${(g.past || []).map(p => `<h2>${p[0]}</h2><ul class="past">${p[1].map(x => `<li><b>${x[0]}</b><a href="${x[1]}" target="_blank" rel="noopener">Paper<span class="vh">, ${p[0]} ${x[0]}</span></a><a href="${x[2]}" target="_blank" rel="noopener">Mark scheme<span class="vh">, ${p[0]} ${x[0]}</span></a></li>`).join('')}</ul>`).join('')}${g.links ? `${g.past ? '<h2>More from City & Guilds</h2>' : ''}${out(g.links)}<p class="note2">These open on the exam board’s own site.</p>` : ''}`}</section><section class="tint"><h2>More ${low(s.subject)} guides</h2>${guideCards(s, k)}</section>`; },
  parents() { const R = app.recent(), c = app.count(app.all), low2 = app.all.filter(t => app.status(t.id) === 'again'), good = R.filter(r => r.s >= app.PASS).sort((a, b) => b.s - a.s).slice(0, 4), N = esc(C.name), sheets = R.filter(r => r.s != null && r.d > Date.now() - 7 * 864e5);
    const res = l => `<ul class="res">${l.map(([t, s, d]) => `<li><a href="#${t.id}"><b>${t.title}</b><small>${d ? d + ', ' : ''}${app.subject(t.course).subject}${app.rec(t.id).self ? ', partly self-marked or typed in' : ''}</small></a><span class="score ${s < app.PASS ? 'low' : ''}">${s}%</span></li>`).join('')}</ul>`;
    const late = R.filter(r => r.s != null).slice(0, 5), when = d => new Date(d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    return `<section class="phead"><p>Parent area</p><h1>${R.length ? `${N} worked on ${plural(R.length, 'topic')} this week.` : `${N} hasn’t started yet this week.`}</h1>${Planner.counts()}</section>
    <section class="stats"><dl><div class="card"><dt>Scores this week</dt><dd>${sheets.length}</dd></div><div class="card"><dt>Average score</dt><dd>${sheets.length ? Math.round(sheets.reduce((a, r) => a + r.s, 0) / sheets.length) + '%' : 'None yet'}</dd></div><div class="card"><dt>Topics done so far</dt><dd>${c.done}<small> of ${c.of}</small></dd></div></dl></section>
    <section><h2>How each subject is going</h2><div class="subs">${app.subjects.map(s => { const k = app.count(s.topics); return `<a href="#${s.key}">${icon(s.icon)}<b>${s.subject}</b>${bar(k)}<span>${k.done} of ${k.of}</span></a>`; }).join('')}</div></section>
    <section><h2>Study days</h2>${Planner.kept()}</section>
    <section class="tint"><div class="split three"><div class="card"><h2>Latest scores</h2>${late.length ? res(late.map(r => [r.t, r.s, when(r.d)])) : '<p class="empty">No scores this week.</p>'}</div><div class="card"><h2>Going well</h2>${good.length ? res(good.map(r => [r.t, r.s])) : '<p class="empty">Scores show up here after the first worksheet or test.</p>'}</div><div class="card"><h2>Needs another go</h2>${low2.length ? `${res(low2.slice(-4).reverse().map(t => [t, app.rec(t.id).s]))}<p>${low2.length > 4 ? `${low2.length} in all. ` : ''}These come back first in the planner.</p>` : '<p class="empty">Nothing right now.</p>'}</div></div></section>
    <section><div class="hd"><h2>Coming up</h2><p>The most useful thing you can do is protect these times, then ask what the topic was about.</p></div>${week()}</section>
    <section class="slim"><p class="note2"><b>This page only works on ${N}’s device.</b> Progress is saved in this browser and isn’t sent anywhere, so on another phone or computer this page will look empty.</p></section>`; },
  setup() { const o = (n, v, t, on, cls = '') => `<label class="opt ${cls}"><input type="${n === 'subjects' || n === 'days' ? 'checkbox' : 'radio'}" name="${n}" value="${v}" ${on ? 'checked' : ''}>${t}</label>`;
    return `<section class="slim"><h1>Settings</h1><p class="lead">For whoever set up this site. Change anything here and the topics and planner follow.</p>
    <form id="set"><fieldset><legend>Maths tier</legend><div class="opts">${o('tier', 'F', 'Foundation', C.tier === 'F')}${o('tier', 'H', 'Higher', C.tier === 'H')}</div></fieldset>
     ${C.subjects.includes('tcore') ? `<fieldset><legend>Engineering core exams</legend><div class="opts">${o('core', '2027', 'Year 1, summer 2027', String(C.core) !== '2028')}${o('core', '2028', 'Year 2, summer 2028', String(C.core) === '2028')}</div><p>Choosing a year moves the project and the topics to fit.</p></fieldset>` : ''}
     <fieldset><legend>Subjects</legend><div class="opts wide">${Object.entries(COURSES).map(([k, c]) => o('subjects', k, `${icon(c.icon)}<span><b>${c.subject}</b><small>${c.board} ${c.level} (${c.code})</small></span>`, C.subjects.includes(k))).join('')}</div></fieldset>
     <div class="save"><a class="btn" href="#home">See the site</a><button type="button" class="btn quiet" id="undo">Put the settings back</button></div></form>
     <h2 class="gap">What’s saved</h2><p>Scores, answers and the planner are saved in this browser, on this device only. Another phone or computer starts empty, and clearing the browser’s data removes them.</p></section>`; }
};

const match = (t, f) => { const s = app.status(t.id); return f === 'all' || f === 'ready' && ready(t) || s === f || f === 'todo' && s === 'started'; };
const open = {}; // which sections are open, for each subject
function rows(s) { const q = find.trim().toLowerCase(), busy = q || filter !== 'all'; let shown = 0;
  open[s.key] ||= new Set([Math.max(0, s.sections.findIndex(x => app.count(x.topics).done < x.topics.length))]);
  $('rows').innerHTML = s.sections.map((x, j) => { const l = x.topics.filter(t => match(t, filter) && (!q || t.title.toLowerCase().includes(q) || t.ref.toLowerCase() === q)); shown += l.length; if (!l.length) return ''; const k = app.count(x.topics);
    return `<details class="sec" data-j="${j}" ${busy || open[s.key].has(j) ? 'open' : ''}><summary>${ring(k, 0)}<span><h2>${x.title}</h2><small>${busy ? plural(l.length, 'topic') + ' shown' : `${k.done} of ${k.of} done`}</small></span>${icon('down')}</summary><ul>${l.map(t => { const st = app.status(t.id), r = app.rec(t.id); return `<li><a class="t" href="#${t.id}"><i class="dot ${st}">${MARK[st]}</i><span><b>${t.title}</b><small>${t.ref}${t.higher ? ', Higher tier' : ''}${ready(t) ? '. Full lesson and worksheet' : ''}<em class="vh">. ${LABEL[st]}</em></small></span>${score(r)}${icon('right')}</a>${ready(t) ? `<span class="quick"><a href="#prep-${t.id}" aria-label="Prep: ${t.title}">${icon(r.p ? 'check' : 'play')}Prep</a><a href="#sheet-${t.id}" aria-label="Worksheet: ${t.title}">${icon(r.s >= app.PASS ? 'check' : 'sheet')}Worksheet</a></span>` : '<span class="nyet">Included in a full site</span>'}</li>`; }).join('')}</ul></details>`; }).join('') + (shown ? '' : `<div class="empty"><b>No topics here</b><p>${q ? 'Try a shorter word, or clear the search.' : 'Nothing in this list right now.'}</p><button class="btn line" data-f="all">Show all topics</button></div>`);
  for (const d of $('rows').querySelectorAll('details')) d.ontoggle = () => { if (!find && filter === 'all') open[s.key][d.open ? 'add' : 'delete'](+d.dataset.j); }; }

function navs(nav) { const S = app.subjects, sub = S.some(s => s.key === nav), few = S.length <= 4, one = S.length === 1 ? S[0].key : 'subjects', cur = on => on ? 'aria-current="page"' : '';
  $('nav').innerHTML = [['home', 'Home'], ...(few ? S.map(s => [s.key, s.subject]) : [['subjects', 'Subjects']]), ['plan', 'Planner'], ['parents', 'Parents']].map(x => `<a href="#${x[0]}" ${cur(x[0] === nav || x[0] === 'subjects' && sub)}>${x[1]}</a>`).join('');
  $('tabs').innerHTML = [['home', 'Home', 'home'], [one, 'Subjects', 'book'], ['plan', 'Planner', 'cal'], ['parents', 'Parents', 'users']].map(x => `<a href="#${x[0]}" ${cur(x[0] === nav || x[1] === 'Subjects' && (sub || nav === 'subjects'))}>${icon(x[2])}${x[1]}</a>`).join(''); }

// A worksheet's questions are only downloaded when it's opened
const fetchSheet = (id, then) => { if (WORKSHEETS[id].parts) return then(); const box = $('sheet'), s = document.createElement('script'); box.innerHTML = '<p class="slim">Loading the worksheet…</p>'; s.src = `worksheets/${id}.js`; s.onload = () => { if (box.isConnected) then(); }; s.onerror = () => { box.innerHTML = '<p class="slim">This worksheet didn’t load. Check the internet connection, then refresh the page.</p>'; }; document.body.append(s); };
let seen = 0, here = null; const spots = {};
function route(e) {
  const h = location.hash.slice(1), m = h.match(/^(prep|sheet|guide)-(.+)$/); let html, nav = h, after;
  if (h === 'main') return $('main').focus();
  if (role === 'parent') { if (!window.Live && ['setup', 'try-student', 'try-parent'].includes(h)) role = 'student', load(); else { html = PAGES.parents() + ''; nav = 'parents'; after = () => $('main').querySelectorAll('a[href^="#"]').forEach(a => { const s = document.createElement('span'); s.className = a.className; s.innerHTML = a.innerHTML; a.replaceWith(s); }); } }
  if (html) {}
  else if (m && m[1] === 'guide') { const [k, g] = m[2].split('-'), s = app.subject(k); if (s && GUIDES[g] && guide(s, g)) html = PAGES.guide(s, g), nav = k; }
  else if (m && app.by(m[2]) && ready(app.by(m[2]))) { const t = app.by(m[2]); html = PAGES[m[1]](t); nav = t.course; if (m[1] === 'sheet') after = () => fetchSheet(t.id, () => SheetView.mount($('sheet'), { id: t.id, title: t.title, customer: C, store: { getItem: k => store.getItem(k), setItem: (k, v) => { store.setItem(k, v); Planner.work(t.course); }, removeItem: k => store.removeItem(k) }, pass: app.PASS,
      onFinish: (s, own, quiet) => { app.score(t.id, s, own); if (!quiet) toast(`${s}% saved.`); }, onReset: undo => { const u = keep(t.id); app.score(t.id, null); toast('Worksheet cleared.', () => { u(); undo(); }); } })); }
  else if (app.by(m ? m[2] : h)) html = PAGES.topic(app.by(m ? m[2] : h)), nav = app.by(m ? m[2] : h).course;
  else if (app.subject(h)) { if (e && here !== h) filter = 'all', find = ''; html = PAGES.subject(app.subject(h)); after = () => rows(app.subject(h)); }
  else if (['parents', 'subjects', 'plan', 'setup'].includes(h)) html = PAGES[h]();
  if (!html) html = PAGES.home(), nav = 'home';
  here = h; $('main').innerHTML = html; $('main').className = 'p-' + (m && role !== 'parent' ? m[1] : nav); after && after(); navs(nav);
  document.title = $('main').querySelector('h1').textContent.replace(/\.$/, '') + ' | ' + C.site;
}
// Going back returns you to where you were. Going forward starts at the top.
function change() { let back = null; try { back = history.state && history.state.n; if (back == null) history.replaceState({ n: ++seen }, ''); } catch (e) {}
  const y = back != null ? spots[location.hash] || 0 : 0, go = () => { route(1); scrollTo({ top: y, behavior: 'instant' }); };
  document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches ? (v => { v.ready.catch(() => {}); v.finished.catch(() => {}); })(document.startViewTransition(go)) : go(); }
// The lesson runs in its own frame. When an answer is saved there, today counts as a study day for that subject
addEventListener('storage', e => { const m = location.hash.match(/^#prep-(.+)$/), a = v => { try { return JSON.stringify(JSON.parse(v).ans || {}); } catch (x) { return '{}'; } }; if (m && app.by(m[1]) && e.newValue && a(e.newValue) !== a(e.oldValue)) Planner.work(app.by(m[1]).course); });
let tick; addEventListener('scroll', () => { clearTimeout(tick); const h = location.hash; tick = setTimeout(() => { if (h === location.hash) spots[h] = scrollY; }, 80); }, { passive: true });

let gone; function toast(text, undo) { const t = $('toast'); t.innerHTML = `${icon('done')}<span>${text}</span>${undo ? '<button>Undo</button>' : ''}`; t.className = 'show'; clearTimeout(gone); const hide = () => t.className = ''; gone = setTimeout(hide, 6000); if (undo) t.querySelector('button').onclick = () => { undo(); hide(); route(); }; }
const keep = id => { const was = app.rec(id), copy = Object.keys(was).length ? { ...was } : null; return () => app.put(id, copy); };

function change1(o) { edits[who] = { ...(edits[who] || {}), ...o }; put('site-edits', edits); load(); navs('setup'); }
$('main').onclick = e => { const b = e.target.closest('button'), d = b && b.dataset; if (!d) return; const id = location.hash.replace(/^#(prep-|sheet-)?/, '');
  if (d.try) { role = d.try; load(); location.hash = role === 'parent' ? 'parents' : 'home'; return; }
  if (d.dev) return d.dev === 'leave' ? Live.leave() : Live.another($('newdev'));
  if (d.f) { filter = d.f; if (b.closest('.empty')) find = $('find').value = ''; $('main').querySelectorAll('.seg [data-f]').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === filter)); rows(app.subject(location.hash.slice(1))); }
  if ('prep' in d) { const u = keep(id); app.prep(id, !!d.prep); if (d.prep) { Planner.work(app.by(id).course); location.hash = id; toast('Prep done. Worksheet next.', u); } else { route(); toast('Prep marked as not done.', u); } }
  if (d.clear) { const u = keep(id); app.score(id, null); route(); toast('Score cleared.', u); }
  if (d.col) { $('f-col').value = d.col; change1({ colour: d.col }); $('main').querySelectorAll('.sw').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  if (b.id === 'undo') { const was = edits[who]; delete edits[who]; put('site-edits', edits); load(); route(); toast(`${esc(C.name)}’s settings are back to the start.`, was && (() => { edits[who] = was; put('site-edits', edits); load(); })); } };
$('main').oninput = e => { const t = e.target; if (t.id === 'find') { find = t.value; rows(app.subject(location.hash.slice(1))); } if (t.id === 'mk') { $('mo').textContent = t.value + '%'; t.style.setProperty('--v', t.value + '%'); }
  if (t.form && t.form.id === 'set') { if (t.name === 'name' && C.name && t.value && $('f-site').value.includes(C.name)) $('f-site').value = $('f-site').value.replace(C.name, t.value);
    const f = new FormData(t.form), o = {}; for (const k of ['name', 'site', 'headline', 'look', 'colour', 'pictures', 'tier', 'core']) if (f.get(k)) o[k] = f.get(k); o.subjects = f.getAll('subjects'); o.days = f.getAll('days'); if (!o.subjects.length) { t.checked = true; o.subjects = [t.value]; toast('A site needs at least one subject.'); }
    delete o.days; if (t.name === 'colour') $('main').querySelectorAll('.sw').forEach(x => x.setAttribute('aria-pressed', x.dataset.col === t.value)); change1(o); } };
$('main').onsubmit = e => { e.preventDefault(); if (e.target.id === 'sc') { const id = location.hash.slice(1), s = +$('mk').value, u = keep(id); app.score(id, s, 1); Planner.work(app.by(id).course); route(); toast(s < app.PASS ? `${s}% saved. It’ll come back in the planner.` : `${s}% saved.`, u); } };
if ($('demo')) $('demo').onclick = e => { const w = e.target.dataset.who; if (!w) return; who = w; role = 'student'; put('site-who', w); for (const k in open) delete open[k]; load(); if (['#setup', '#home', ''].includes(location.hash)) { route(1); scrollTo(0, 0); } else location.hash = 'home'; };
const boot = () => { addEventListener('hashchange', change); load(); route(1); try { history.replaceState({ n: ++seen }, ''); } catch (e) {} };
if (window.Live) Live.start(o => { base = { [o.customer.id]: o.customer }; who = o.customer.id; store = o.store; role = o.role; last = o.last; boot();
  return d => { last = d.last; if (/^(TEXTAREA|INPUT)$/.test(document.activeElement.tagName)) return; const y = scrollY; load(); route(); scrollTo({ top: y, behavior: 'instant' }); }; }); // work done on another device has arrived
else {
{ const k = location.hash.replace(/^#(prep|sheet|guide)-/, '').replace('#', '').split('-')[0]; if (COURSES[k] && !({ ...base[who], ...(edits[who] || {}) }).subjects.includes(k)) who = Object.keys(base).find(w => base[w].subjects.includes(k)) || who; } // a link to a topic opens a site that has it
boot(); }
}
