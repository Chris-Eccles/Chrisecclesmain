/* LESSON PAGES. Shared by every site. Draws the steps from the lesson file and the parent page from the student's real answers. */
{
const $ = i => document.getElementById(i), S = STUDENT, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let store = null; try { store = localStorage; } catch (e) {}
const app = LessonCore.create({ lesson: LESSON, student: S, store }), L = app.L, st = app.state;
for (const k in S.colours) document.documentElement.style.setProperty('--' + k, S.colours[k]);
const STATE = { none: 'Not tried yet', again: 'Needs another go', nearly: 'Getting there', got: 'Got it today', kept: 'Right in a comeback' };
const SURE = { sure: 'Sure', think: 'Fairly sure', guess: 'Guessing' };
const day = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const pct = () => Math.round(st().at / (app.screens.length - 1) * 100);
const lower = s => s[0].toLowerCase() + s.slice(1);

/* One question. mode 'teach': wrong answers get a reply and another try. mode 'test': say how sure you are, then see the answer. */
function question(box, q, { mode, back, done }) {
  const seen = !back && st().ans[q.id], got = []; let picked = null, tries = 0;
  box.innerHTML = `<h3 tabindex="-1">${q.ask}</h3>${q.pic ? `<div class="pic qp">${q.pic}</div>` : ''}<div class="ans"></div><div class="why" role="status"></div>`;
  const a = box.querySelector('.ans'), w = box.querySelector('.why');
  const finish = (ok, extra = '') => { w.innerHTML = `<strong>${ok ? 'That’s right' : 'Not this time'}</strong>${extra}<p>${q.why}</p>`; done(ok); };
  const settle = ok => { // show the final state
    if (q.type === 'choice') for (const b of a.children) { b.disabled = true; const n = +b.dataset.k; if (n === q.answer) { b.className = 'yes'; b.insertAdjacentHTML('beforeend', '<em>Right answer</em>'); } else if (!ok && n === picked) { b.className = 'nope'; b.insertAdjacentHTML('beforeend', '<em>Your answer</em>'); } }
    if (q.type === 'order') { a.innerHTML = q.answer.map((k, i) => `<button disabled class="yes" data-n="${i + 1}">${q.options[k]}</button>`).join(''); }
    if (q.type === 'number') a.querySelector('input').disabled = true, a.querySelector('.btn')?.remove(); };
  const commit = (given, sure) => {
    const r = app.answer(q, given, { sure, back }); if (r.ok === null) { w.innerHTML = '<p>Type a number first.</p>'; return; }
    if (r.ok || mode === 'test') { settle(r.ok); finish(r.ok, !r.ok && q.no && q.no[picked] ? `<p>${q.no[picked]}</p>` : ''); return; }
    tries++;
    if (q.type === 'choice') { const b = a.children[picked]; b.disabled = true; b.className = 'nope'; w.innerHTML = `<strong>Not quite</strong><p>${q.no[picked]}</p><p>Have another go.</p>`; }
    if (q.type === 'order') { const n = given.filter((g, i) => g === q.answer[i]).length; got.length = 0; paint(); w.innerHTML = `<strong>Not quite</strong><p>${n === 0 ? 'None of them were' : n === 1 ? 'One was' : n + ' were'} in the right place. ${st().hints ? 'Try again.' : 'Try again, or ask for a hint.'}</p>`; }
  };
  const ready = given => { // in a test, ask how sure before showing anything
    if (mode !== 'test') return commit(given);
    w.innerHTML = `<p><b>How sure are you?</b></p><div class="sure">${Object.keys(SURE).map(k => `<button data-s="${k}">${SURE[k]}</button>`).join('')}</div>`;
    w.querySelector('.sure').onclick = e => e.target.dataset.s && commit(given, e.target.dataset.s);
  };
  const paint = () => { for (const b of a.children) { const n = got.indexOf(+b.dataset.k); if (n < 0) delete b.dataset.n; else b.dataset.n = n + 1; } };
  if (q.type === 'number') {
    a.innerHTML = `<form class="num"><label for="n">Answer in ${q.unit}<input id="n" inputmode="decimal" autocomplete="off"></label><button class="btn">Check</button></form>`;
    a.firstChild.onsubmit = e => { e.preventDefault(); const v = $('n').value; if (isNaN(LessonCore.num(v))) { w.innerHTML = '<p>Type a number first.</p>'; return; } $('n').blur(); ready(v); };
    if (seen) $('n').value = seen.given;
  } else {
    a.className = 'ans opts' + (q.type === 'order' ? ' ord' : ''); a.innerHTML = q.options.map((o, k) => `<button data-k="${k}">${o}</button>`).join('');
    if (q.type === 'order') w.innerHTML = '<p>Tap them in order. Tap one again to undo it.</p>';
    a.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const k = +b.dataset.k;
      if (q.type === 'choice') { picked = k; if (mode === 'test') for (const x of a.children) x.classList.toggle('on', x === b); return ready(k); }
      const at = got.indexOf(k); at < 0 ? got.push(k) : got.splice(at); paint(); w.innerHTML = '<p>Tap them in order. Tap one again to undo it.</p>'; if (got.length === q.options.length) ready([...got]); };
  }
  if (seen && (seen.solved || mode === 'test')) { picked = +seen.given; settle(seen.ok); finish(seen.solved, ''); }
}

const nextBtn = (t = 'Next') => `<div class="acts foot"><button class="btn" id="nx" hidden>${t}</button></div>`;
const allow = () => { const b = $('nx'); b.hidden = false; b.onclick = () => move(st().at + 1); const r = b.getBoundingClientRect(); if (r.bottom > innerHeight) b.scrollIntoView({ block: 'end', behavior: still ? 'auto' : 'smooth' }); };

// The explainer video, if this lesson has one. Nothing shows when it doesn't
const film = i => { const u = x => /^https:/.test(x) ? x : '../' + x; return [].concat((window.VIDEOS || {})[L.id] || []).filter(v => (v.at || 0) === i).map(v => `<figure class="film"><video controls playsinline preload="none" ${v.poster ? `poster="${u(v.poster)}"` : ''}><source src="${u(v.src)}">${v.captions ? `<track kind="captions" srclang="en-GB" label="English" src="${u(v.captions)}" default>` : ''}</video><figcaption>${esc(v.title || 'Watch this first')}${v.secs ? `, ${v.secs < 90 ? v.secs + ' seconds' : Math.round(v.secs / 60) + ' minutes'}` : ''}</figcaption></figure>`).join(''); };
const DRAW = {
  warm(box, i) { const q = L.warm[i];
    box.innerHTML = `<div class="one"><h2>${i ? 'And one more from before' : 'First, something you’ve already done'}</h2><p class="lead">From ${lower(q.from)}. ${q.use}</p><div class="q"></div>${nextBtn()}</div>`;
    question(box.querySelector('.q'), q, { mode: 'teach', done: allow }); },
  learn(box, i) { const c = L.learn[i];
    box.innerHTML = `${film(i)}<div class="two"><div><h2>${c.title}</h2>${c.text.map(t => `<p class="lead">${t}</p>`).join('')}<button class="link" id="other" aria-expanded="false">Explain it another way</button><p class="otherway" id="ow" hidden>${c.other}</p></div><div class="pic">${c.pic[0] === '<' ? c.pic : PICTURES[c.pic]()}</div></div><div class="one"><div class="q"></div>${nextBtn()}</div>`;
    $('other').onclick = () => { const o = $('ow').hidden; $('ow').hidden = !o; $('other').setAttribute('aria-expanded', o); if (o) { st().other++; app.save(); } };
    question(box.querySelector('.q'), c.check, { mode: 'teach', done: allow }); },
  watch(box) { const W = L.watch;
    box.innerHTML = `<div class="one"><h2>Watch a full-mark answer being built</h2><p class="exq">${W.ask} <b>${W.marks} marks</b></p>${W.pic ? `<div class="pic qp">${W.pic}</div>` : ''}<p class="lead"><b>How to think about it.</b> ${W.think}</p><ol class="lines"></ol><div class="acts"><button class="btn" id="more">Show the first line</button></div>${nextBtn()}</div>`;
    const show = () => { const n = st().shown; box.querySelector('.lines').innerHTML = W.lines.slice(0, n).map(l => `<li><b>${l[0]}</b><span>${l[1]}</span></li>`).join(''); $('more').textContent = n ? 'Show the next line' : 'Show the first line'; if (n === W.lines.length) { $('more').parentNode.hidden = true; allow(); } };
    $('more').onclick = () => { st().shown++; app.save(); show(); }; show(); },
  practise(box) { const q = L.practise; let n = 0;
    box.innerHTML = `<div class="one"><h2>Your turn, with help</h2><div class="q"></div><div class="hint"><ul id="hints"></ul><button class="link" id="hint">I’m stuck, give me a hint</button></div>${nextBtn()}</div>`;
    $('hint').onclick = () => { $('hints').insertAdjacentHTML('beforeend', `<li>${q.hints[n++]}</li>`); st().hints++; app.save(); $('hint').textContent = 'Give me another hint'; if (n === q.hints.length) $('hint').hidden = true; };
    question(box.querySelector('.q'), q, { mode: 'teach', done: () => { $('hint').hidden = true; allow(); } }); },
  exam(box) { const E = L.exam, x = st().exam;
    box.innerHTML = `<div class="one"><h2>Now an exam question, on your own</h2><p class="exq">${E.ask} <b>${E.marks} marks</b></p>${E.pic ? `<div class="pic qp">${E.pic}</div>` : ''}<label for="txt">Your answer</label><textarea id="txt" rows="7" placeholder="${L.placeholder || 'Write as you would on the paper'}"></textarea><div class="acts"><button class="btn" id="mk">Mark my answer</button></div><div id="fb" role="status"></div>${nextBtn()}</div>`;
    const t = $('txt'); t.value = x.text; t.oninput = () => { x.text = t.value; app.save(); };
    const result = r => { const n = r.ticks.length, miss = E.points.map((p, i) => i).filter(i => !r.ticks.includes(i));
      $('res').innerHTML = `<strong class="big">${n} out of ${E.marks}</strong>${miss.length ? `<p>To get the next mark: ${lower(E.points[miss[0]][0])}. Add it to your answer above, then mark it again.</p>` : '<p>Every point is there. That’s a full answer.</p>'}${x.first && x.first !== r && x.first.ticks.length < n ? `<p>You’ve gone from ${x.first.ticks.length} to ${n}.</p>` : ''}`; allow(); };
    const marking = keep => { const found = E.words.filter(w => w[1].test(t.value)).map(w => w[0]), not = E.words.filter(w => !w[1].test(t.value)).map(w => w[0]);
      $('fb').innerHTML = `<div class="sheet"><h3>Check your answer</h3><p>Read it again. Tick a box only if it’s really there. Each tick is a mark.</p>${E.points.map((p, i) => `<label class="tick"><input type="checkbox" id="k${i}" ${keep && keep.ticks.includes(i) ? 'checked' : ''}><span><b>${p[2] || p[0]}</b>${p[1]}</span></label>`).join('')}<p class="spot">${found.length ? `Key words found: ${found.join(', ')}. ` : ''}${not.length ? `Not found: ${not.join(', ')}. ` : ''}This only looks for words, so you decide if they make sense.</p><button class="btn" id="add">Add up my marks</button><div id="res"></div></div>`;
      $('add').onclick = () => result(app.markExam(E.points.map((p, i) => i).filter(i => $('k' + i).checked)));
      if (keep) result(keep); };
    $('mk').onclick = () => { if (t.value.trim().length < 15) { $('fb').innerHTML = '<p>Write at least one sentence first. A rough try is fine.</p>'; return; } marking(null); $('fb').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); };
    if (x.last) marking(x.last); },
  final(box, i) { box.innerHTML = `<div class="one"><h2>${i ? `Question ${i + 1} of ${L.final.length}` : 'No notes, no hints'}</h2>${i ? '' : '<p class="lead">Four questions. Say how sure you are each time, because a lucky guess needs another look.</p>'}<div class="q"></div>${nextBtn(i === L.final.length - 1 ? 'See how you did' : 'Next question')}</div>`;
    question(box.querySelector('.q'), L.final[i], { mode: 'test', done: allow }); },
  finish(box) { const m = app.missed(); app.finish(); const D = app.dates(), B = app.comeback(), right = L.final.filter(q => (st().ans[q.id] || {}).ok).length;
    box.innerHTML = `<div class="two"><div><h2>${m ? 'Nearly there' : `Lesson done. ${right} out of ${L.final.length} in the ${lower(S.steps.final)}.`}</h2><p class="lead">${m ? 'Some of this lesson hasn’t been tried yet. Tap a step at the top to go back to it.' : 'Here’s what stuck, and what’s coming back so you don’t forget it.'}</p>${skillList(app.skills())}</div>
     <div><div class="slab"><h3>When it comes back</h3><ol class="dates">${D.map((d, k) => `<li><b>${day(d)}</b><span>${['Three quick questions, weakest parts first', 'A few more, mixed with other topics', 'One last check'][k + 3 - D.length]}</span></li>`).join('')}</ol>${st().back ? `<p>First comeback done, ${st().back.right} out of ${st().back.of}.</p>` : m ? '' : '<button class="btn" id="cb">Try the first one now</button>'}</div>
     <div class="slab two2"><h3>Which days will you study?</h3><p>Pick them now and it’s easier to stick to. ${esc(S.name)}’s parents see this too.</p><div class="days">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<button data-d="${d}" aria-pressed="${st().days.includes(d)}">${d}</button>`).join('')}</div></div></div></div>
     <div class="one" id="back"></div><div class="one"><div class="acts"><a class="btn" href="#parents">See what a parent sees</a><button class="link" id="reset">Start this lesson again</button></div></div>`;
    box.querySelector('.days').onclick = e => { const d = e.target.dataset.d; if (!d) return; const l = st().days, k = l.indexOf(d); k < 0 ? l.push(d) : l.splice(k, 1); e.target.setAttribute('aria-pressed', k < 0); app.save(); };
    $('reset').onclick = () => { app.reset(); location.hash = 'topic'; };
    if ($('cb')) $('cb').onclick = () => { let k = 0, ok = 0; const go = () => { const h = $('back'); if (k === B.length) { st().back = { right: ok, of: B.length }; app.save(); draw(); scrollTo({ top: 0 }); return; }
      h.innerHTML = `<h2>Comeback, ${k + 1} of ${B.length}</h2><div class="q"></div><div class="acts"><button class="btn" id="bn" hidden>${k === B.length - 1 ? 'Finish' : 'Next'}</button></div>`;
      question(h.querySelector('.q'), B[k], { mode: 'test', back: true, done: r => { if (r) ok++; k++; $('bn').hidden = false; $('bn').onclick = go; $('bn').scrollIntoView({ block: 'nearest' }); } }); h.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); }; go(); }; }
};
const skillList = l => `<ul class="skills">${l.map(x => `<li class="${x.state}"><span>${x.name}</span><b>${STATE[x.state]}</b></li>`).join('')}</ul>`;

function draw() {
  const { step, i } = app.screens[st().at], box = $('stage');
  $('steps').innerHTML = app.STEPS.map(k => { const f = app.first(k), here = k === step, past = app.STEPS.indexOf(k) < app.STEPS.indexOf(step); return `<button data-go="${f}" class="${here ? 'here' : past ? 'past' : ''}" ${here ? 'aria-current="step"' : ''}>${S.steps[k]}</button>`; }).join('');
  $('bar').style.width = pct() + '%'; $('prev').hidden = !st().at;
  DRAW[step](box, i); $('steps').querySelector('.here').scrollIntoView({ block: 'nearest', inline: 'center' });
}
function move(n) { app.go(n); draw(); scrollTo({ top: 0, behavior: 'instant' }); const h = $('stage').querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); }
$('steps').onclick = e => e.target.dataset.go && move(+e.target.dataset.go);
$('prev').onclick = () => move(st().at - 1);

function topic() { const done = st().finished, on = st().at > 0 && !done;
  $('shot').className = 'shot' + (done ? ' done' : ''); $('start').textContent = done ? 'Open the lesson' : on ? 'Carry on' : 'Start the lesson';
  $('today').textContent = L.title; $('mins').textContent = `About ${L.minutes} minutes`; $('goal').textContent = 'By the end you’ll be able to ' + L.goal; }

/* The parent page. Before the lesson is finished it shows an example, made by running the same rules on made-up answers. */
function example() { let t = Date.now() - 26 * 6e4; const e = LessonCore.create({ lesson: LESSON, student: { ...S, id: 'example' }, store: null, now: () => t });
  const wrong = q => q.type === 'choice' ? (q.answer + 1) % 4 : null, A = (q, ok, sure) => { if (!ok) e.answer(q, wrong(q), { sure }); if (ok || !sure) e.answer(q, q.answer, { sure }); };
  L.warm.forEach(q => A(q, true)); L.learn.forEach(c => A(c.check, c.check.skill !== 'synapse')); A(L.practise, true);
  L.final.forEach(q => A(q, q.skill !== 'fast', q.skill === 'fast' ? 'think' : 'sure'));
  const s = e.state(); s.hints = 1; s.other = 2; s.secs = 1320; s.days = ['Mon', 'Wed', 'Sat']; s.exam.text = L.exam.sample; e.markExam(L.exam.points.map((_, i) => i).slice(0, -1)); s.exam.text = (L.exam.full || L.exam.sample); e.markExam(L.exam.points.map((_, i) => i)); e.finish(); return e; }
function parents() {
  const real = !!st().finished, e = real ? app : example(), s = e.state(), K = e.skills(), W = e.weakest(), n = f => K.filter(x => f.includes(x.state)).length, ask = W[0], ag = K.filter(x => x.state === 'again'), x = s.exam, F = L.final.filter(q => (s.ans[q.id] || {}).ok).length;
  const mins = Math.max(1, Math.round(s.secs / 60)), N = esc(S.name);
  $('parents').innerHTML = `<section class="phead"><p class="tag">${real ? 'From the lesson just finished on this device' : 'Example, with made-up answers. Finish the lesson to see real ones'}</p>
    <h1>${ag.length ? `${N} finished today’s lesson. ${ag.length === 1 ? 'One part needs' : ['', '', 'Two', 'Three', 'Four', 'Five', 'Six'][ag.length] + ' parts need'} another go.` : `${N} finished today’s lesson with nothing left stuck.`}</h1>
    <dl><div><dt>Time spent working</dt><dd>${mins} min</dd></div><div><dt>Final check, no notes</dt><dd>${F} of ${L.final.length}</dd></div><div><dt>Hints used</dt><dd>${s.hints}</dd></div><div><dt>Exam answer, self-marked</dt><dd>${x.first.ticks.length === x.last.ticks.length ? '' : x.first.ticks.length + ' to '}${x.last.ticks.length} of ${L.exam.marks}</dd></div></dl></section>
   <section class="cols"><div><h2>What ${N} can do now</h2><p>${L.title}, from ${lower(L.topic)}. ${L.course}.</p>${skillList(K)}</div>
    <div class="askcard"><h2>One question to ask tonight</h2><blockquote>${ask.ask}</blockquote><p><b>Listen for:</b> ${ask.listen}</p><p>You don’t need to know any ${L.subject || 'of it'}. ${ask.state === 'got' || ask.state === 'kept' ? 'Explaining it out loud is good practice.' : `This is the part ${N} found hardest, so explaining it helps.`}</p></div></section>
   <section class="work"><h2>${N}’s own words</h2><p class="exq">${L.exam.ask}</p><div class="drafts"><figure><figcaption>First try, ${x.first.ticks.length} of ${L.exam.marks}</figcaption><p>${esc(x.first.text)}</p></figure>${x.last.text !== x.first.text ? `<figure><figcaption>After checking it, ${x.last.ticks.length} of ${L.exam.marks}</figcaption><p>${esc(x.last.text)}</p></figure>` : ''}</div></section>
   <section class="cols"><div><h2>What happens next</h2><ol class="dates">${e.dates().map((d, i) => `<li><b>${day(d)}</b><span>${i || s.back ? 'A short check, so it isn’t forgotten' : `Three questions, starting with ${lower(W.find(w => w.id !== 'exam').name)}`}</span></li>`).join('')}</ol></div>
    <div><h2>How you can help</h2><ul class="plain"><li><b>Protect the time.</b> ${s.days.length ? `${N} picked ${s.days.join(', ')}.` : `${N} hasn’t picked study days yet. Choose two or three together.`}</li><li><b>Ask the question above.</b> Two minutes is plenty.</li><li><b>Don’t give the answers.</b> The site has hints for that. If something still needs another go after a comeback, ask ${N}’s teacher about it.</li></ul></div></section>
   <section class="how"><h2>What a good tutor does, and how the lesson does it</h2><div class="pairs">${[['Checks what you remember first', 'Starts with questions from earlier topics that today’s lesson needs.'], ['Explains it, then checks you’ve got it', 'Small ideas, one at a time, each with a question straight after.'], ['Explains it another way', S.lessons && S.lessons[L.id] ? `A second explanation, built from what ${N} is into.` : 'A second explanation, using something from everyday life.'], ['Spots why you got it wrong', 'Each wrong choice has its own reply, then another go.'], ['Shows you how it’s done', 'A full-mark answer built line by line, with the reason for each mark.'], ['Helps less as you improve', 'Hints first, then an exam question alone, then a check with no notes.'], ['Remembers what you struggled with', 'Weak parts come back first, a few days later and again after that.']].map(p => `<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div></section>
   <section class="why2"><div><h2>Why it works this way</h2><p>A review of ten study methods gave its top rating to just two: testing yourself, and spreading practice out over time. Rereading and highlighting were rated low. <a href="https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html">Read the summary</a></p><p>Planning, checking and reviewing your own work has strong evidence behind it in schools. That’s why ${N} says how sure each answer is and marks the exam answer. <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/metacognition-and-self-regulation">See the evidence</a></p></div><div><h2>What it can’t do</h2><p>It can’t make ${N} sit down and start, and it doesn’t replace school. It hasn’t been tested in a study of its own, so there’s no grade promise here.</p><p>What you get is a clear plan, honest feedback, and a way to see whether the work is being done.</p></div></section>`;
}

function route() { const h = location.hash.slice(1), v = ['lesson', 'parents'].includes(h) ? h : 'topic';
  for (const k of ['topic', 'lesson', 'parents']) { $(k).hidden = k !== v; document.querySelector(`nav [href="#${k}"]`)?.toggleAttribute('aria-current', k === v); }
  ({ topic, lesson: draw, parents })[v](); scrollTo({ top: 0, behavior: 'instant' }); }
addEventListener('hashchange', route); route();

// Counts only time when the lesson is open and being used
let last = Date.now(); for (const k of ['pointerdown', 'keydown', 'scroll']) addEventListener(k, () => last = Date.now(), { passive: true });
setInterval(() => { if (!$('lesson').hidden && !document.hidden && !st().finished && Date.now() - last < 12e4) app.tick(5); }, 5000);
}
