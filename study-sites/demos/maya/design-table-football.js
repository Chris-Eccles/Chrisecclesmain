/* DESIGN: table football. Draws the pages for this look. Marking and progress all go through StudyCore. */
{
const $ = i => document.getElementById(i), S = STUDENT, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let store = null; try { store = localStorage; } catch (e) {}
const app = StudyCore.create({ course: COURSE, student: S, store });
for (const k in S.colours) document.documentElement.style.setProperty('--' + k, S.colours[k]);
const paperOf = id => COURSE.papers.find(p => p.topics.includes(id));
const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
const pic = (t, on, big) => `<img src="img/${t.id}_${on}${big ? '' : '-s'}.webp" alt="${on || !big ? `${t.role}, number ${t.id}${on ? ' in team kit' : ', not painted yet'}` : ''}"`;
const res = t => { const s = app.score(t.id), st = app.status(t.id), b = app.best(t.id); return st === 'done' ? `${b[0]}–${b[1]}` : st === 'started' && s.asked < s.total ? `${s.right}–${s.wrong}` : b ? `${b[0]}–${b[1]}` : ''; };
const state = t => app.status(t.id) === 'done' ? 'Won' : app.current(t.id) > 0 ? 'Match in progress' : app.best(t.id) ? 'Lost, play again' : 'To play';
const SPOTS = {"wide":{"1":[59.4,12.76,9.2,20.17,"left:150%;top:60%"],"2":[82.05,25.43,7.05,23.19],"3":[38.45,23.79,7.8,24.83,"left:22%"],"4":[43.75,41.38,11.6,26.81],"5":[58.4,27.84,11.2,23.02],"6":[73.8,41.29,8.7,26.9],"7":[57.25,61.55,14.65,28.28]},"tall":{"1":[41.85,11.61,16.3,19.52,"left:150%;top:58%"],"2":[69.54,25.16,12.04,19.76],"3":[17.41,23.71,13.43,21.21],"4":[19.26,48.63,19.72,22.5],"5":[40.19,30.08,19.63,19.27],"6":[62.13,48.63,15.0,22.5],"7":[37.78,72.74,24.91,22.5,"left:72%"]}}; // where each player stands in the team pictures, in %
let cur = null, back = 0, fresh = null;

function home() {
  const small = matchMedia('(max-width:560px)').matches, sc = small ? 'tall' : 'wide', nx = app.next(), n = app.finished();
  $('pitch').innerHTML = `<img src="img/${sc}_0.webp" alt="Seven table football players on a green pitch in front of a goal">` + app.topics.map(t => {
    const b = SPOTS[sc][t.id], d = app.status(t.id) === 'done';
    return `<a href="#t${t.id}" class="${d ? 'done' : ''}${fresh === t.id ? ' new' : ''}${nx && nx.id === t.id ? ' now' : ''}" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%" aria-label="${t.name}: ${state(t)}"><img src="img/${sc}-${t.id}.webp" alt=""><span${b[4] ? ` style="${b[4]}"` : ''}>${t.short}</span></a>`; }).join('');
  fresh = null;
  $('tally').textContent = n === 7 ? 'All seven are in kit. Replay any match to keep sharp.' : `${words[n]} ${n === 1 ? 'is' : 'are'} in kit. Win a topic’s match to paint the next one.`;
  $('go').href = nx ? '#t' + nx.id : '#squad'; $('go').textContent = nx ? `Play ${nx.name.toLowerCase()}` : 'See the squad';
  $('shelf').innerHTML = app.topics.map(t => `<a href="#t${t.id}"><div class="card">${pic(t, app.status(t.id) === 'done' ? 1 : 0)} loading="lazy"></div><div class="big"><span>${t.name}</span><b>${res(t)}</b></div><small>${t.id}, ${t.role.toLowerCase()}. ${state(t)}</small></a>`).join('');
  $('halves').innerHTML = COURSE.papers.map((p, i) => `<div><h3>${i ? 'Second' : 'First'} half: ${p.name}</h3><p>${p.time}, ${p.marks} marks, ${p.share} of the GCSE</p>${p.topics.map(id => { const t = app.by(id), r = res(t); return `<a href="#t${id}"><i>${id}</i><span>${t.name}</span>${r ? `<span class="sc">${r}</span>` : `<span class="sc no${nx && nx.id === id ? ' k' : ''}">${nx && nx.id === id ? 'Next match' : 'To play'}</span>`}</a>`; }).join('')}</div>`).join('');
}
const step = d => $('shelf').scrollBy({ left: d * $('shelf').firstElementChild.offsetWidth * 2, behavior: still ? 'auto' : 'smooth' });
$('prev').onclick = () => step(-1); $('nextb').onclick = () => step(1);
$('shelf').onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); } };
$('reset').onclick = () => { app.reset(); home(); scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); };
matchMedia('(max-width:560px)').onchange = () => cur || home();

function topic(t) {
  const d = app.status(t.id) === 'done';
  $('topic').innerHTML = `<section class="intro"><div class="shot${d ? ' done' : ''}">${pic(t, 0, 1)}>${pic(t, 1, 1).replace('<img', '<img class="kit"')}></div>
   <div class="words"><span class="meta">Number ${t.id}, ${t.role.toLowerCase()}. ${paperOf(t.id).name}</span><h1>${t.name}</h1><p>${t.story}</p><a class="btn" href="#t${t.id}" data-to="${LESSONS[t.id] ? 'lesson' : 'match'}">${LESSONS[t.id] ? 'Start with a drill' : 'Go to the match'}</a></div></section>
   <section><h2>Team talk</h2><ul class="know">${t.know.map(k => `<li>${k}</li>`).join('')}</ul></section>${LESSONS[t.id] ? LESSONS[t.id].html : ''}
   <section id="match" aria-label="Match: three questions"><div class="board"><span>${S.name}</span><b id="sc"></b><span>${t.short}</span></div><div class="q" id="q"></div></section>`;
  $('topic').querySelector('[data-to]').onclick = e => { e.preventDefault(); $(e.target.dataset.to).scrollIntoView(); };
  if (LESSONS[t.id]) LESSONS[t.id].run();
  play(t);
}
const board = t => { const s = app.score(t.id); $('sc').textContent = `${s.right}–${s.wrong}`; };
const toMatch = () => { const y = $('match').getBoundingClientRect().top; if (y < 0 || y > 120) $('match').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); };

function play(t, move) {
  board(t); const i = app.current(t.id), box = $('q'); if (i < 0) return whistle(t);
  const q = t.questions[i];
  box.className = 'q'; box.innerHTML = `<span class="meta">Question ${i + 1} of ${t.questions.length}</span><h3 tabindex="-1">${q.ask}</h3><div id="ans"></div><div class="why" id="why" role="status"></div>`;
  const a = $('ans');
  if (q.type === 'choice') { a.className = 'opts'; a.innerHTML = q.options.map((o, k) => `<button data-k="${k}">${o}</button>`).join('');
    a.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const k = +b.dataset.k, r = app.answer(t.id, k);
      for (const x of a.children) { x.disabled = true; const n = +x.dataset.k; if (n === q.answer) { x.className = 'yes'; x.innerHTML += '<em>Right answer</em>'; } else if (n === k) { x.className = 'nope'; x.innerHTML += '<em>Your answer</em>'; } } after(t, r); }; }
  if (q.type === 'order') { const got = []; a.className = 'opts ord'; a.innerHTML = q.options.map((o, k) => `<button data-k="${k}">${o}</button>`).join('');
    $('why').innerHTML = '<span>Tap them in order. Tap one again to undo it.</span>';
    a.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const k = +b.dataset.k, at = got.indexOf(k); at < 0 ? got.push(k) : got.splice(at);
      for (const x of a.children) { const n = got.indexOf(+x.dataset.k); if (n < 0) delete x.dataset.n; else x.dataset.n = n + 1; }
      if (got.length === q.options.length) { const r = app.answer(t.id, got); [...a.children].forEach(x => { x.disabled = true; const k = +x.dataset.k, right = q.answer.indexOf(k), ok = got[right] === k; x.className = ok ? 'yes' : 'nope'; if (!ok) x.innerHTML += `<em>Should be ${right + 1}</em>`; }); after(t, r); } }; }
  if (q.type === 'number') { a.innerHTML = `<form class="num"><label for="n">Answer in ${q.unit === '%' ? 'percent' : q.unit === 's' ? 'seconds' : q.unit}<input id="n" inputmode="decimal" autocomplete="off"></label><button class="btn">Shoot</button></form>`;
    a.firstChild.onsubmit = e => { e.preventDefault(); const r = app.answer(t.id, $('n').value); if (r.ok === null) { $('why').textContent = 'Type a number first.'; return; } $('n').blur(); $('n').disabled = true; a.querySelector('.btn').remove(); after(t, r); }; }
  if (move) { box.querySelector('h3').focus({ preventScroll: true }); toMatch(); }
}
function after(t, r) {
  board(t);
  $('why').innerHTML = `<strong>${r.ok ? 'Goal' : 'They score'}</strong>${r.q.why}<br><button class="btn" id="nx">${r.finished ? 'Final whistle' : 'Next question'}</button>`;
  $('nx').onclick = () => r.finished ? whistle(t, r) : play(t, true);
  const b = $('nx').getBoundingClientRect(); if (b.bottom > innerHeight) $('nx').scrollIntoView({ block: 'end', behavior: still ? 'auto' : 'smooth' });
}
function whistle(t, r) {
  const s = app.score(t.id), won = s.right >= app.passMark, nx = app.next(t.id), box = $('q'); board(t);
  box.className = 'q full'; box.innerHTML = `<div class="big" tabindex="-1">${won ? 'You win' : 'You lose'} ${s.right}–${s.wrong}</div><p>${won ? (r && r.justDone ? `Number ${t.id} is in kit. ${app.finished() === 7 ? 'That’s the whole team.' : `${7 - app.finished()} still to paint.`}` : `Number ${t.id} keeps the shirt.`) : 'You need two goals to paint this player. Read the team talk again, then have another go.'}</p>
   <div class="acts">${won ? `<a class="btn" href="${r && r.justDone ? '#top' : nx ? '#t' + nx.id : '#squad'}">${r && r.justDone ? 'See the team' : nx ? `Play ${nx.name.toLowerCase()}` : 'See the squad'}</a>` : ''}<button class="${won ? 'link' : 'btn'}" id="again">Play again</button></div>`;
  $('again').onclick = () => { app.replay(t.id); play(t, true); };
  if (!r) return;
  if (r.justDone) { fresh = t.id; const p = $('topic').querySelector('.shot'); p.classList.add('done', 'new'); }
  box.firstChild.focus({ preventScroll: true }); toMatch(); home();
  if (r.justDone) fresh = t.id;
}

/* One full lesson, for topic 5 */
const LESSONS = { 5: { html: `
 <section class="lesson" id="lesson"><div class="two"><div><h2>Cut out the pass</h2><p>Tap the pitch the moment the ball moves. Five goes, then a mean. The required practical on reaction time works the same way, often with a dropped ruler.</p><p id="mean" role="status">Your times will show under the pitch.</p></div>
 <div><button id="drill"><span id="call">Tap to start</span><i></i></button><ol id="times">${'<li></li>'.repeat(5)}</ol></div></div></section>
 <section class="arc"><div class="two"><div><h2>A reflex is five quick passes</h2><p id="step" role="status">Cutting out a pass takes thought, so the signal goes through your brain. A reflex skips that part. Play the move to see each pass.</p><div class="acts"><button class="btn" id="pass">Play the move</button></div></div>
 <svg viewBox="0 0 360 330" role="img" aria-label="Reflex arc drawn as a passing move: receptor, sensory neurone, relay neurone in the spinal cord, motor neurone, effector. The brain sits off to one side."><g fill="none" stroke="#fff" opacity=".45" stroke-width="3"><rect x="10" y="10" width="340" height="310"/></g>
 <path d="M62 270L92 165L180 92L268 165L298 270" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 7"/><path d="M194 80L266 48" fill="none" stroke="var(--spark)" stroke-width="3" stroke-dasharray="3 7"/>
 <g id="nodes"><circle class="n" cx="62" cy="270" r="17"/><circle class="n" cx="92" cy="165" r="17"/><circle class="n" cx="180" cy="92" r="17"/><circle class="n" cx="268" cy="165" r="17"/><circle class="n" cx="298" cy="270" r="17"/></g><circle cx="284" cy="44" r="17" fill="var(--spark)"/>
 <g><text x="66" y="306">Receptor</text><text x="43" y="162">Sensory</text><text x="43" y="178">neurone</text><text x="110" y="88">Relay neurone</text><text x="317" y="162">Motor</text><text x="317" y="178">neurone</text><text x="292" y="306">Effector</text><text x="326" y="49">Brain</text></g>
 <g id="bal" style="transform:translate(62px,270px)"><circle r="10" fill="#fff"/><circle r="4" fill="#1b1130"/></g></svg></div></section>
 <section><h2>Set piece: 4 marks</h2><div class="paper" id="paper"><h3>A player steps on a sharp stud with a bare foot. Explain how a reflex action moves the foot away.</h3>
 <blockquote><mark>Receptors in the skin detect the sharp stud.</mark> <mark>An impulse goes along a sensory neurone to the spinal cord.</mark> It then goes to the leg <mark>through a motor neurone</mark> and the foot moves.</blockquote>
 <div class="acts"><button class="btn" id="markit">Show sample marking</button></div><div id="fb" hidden><p style="margin:0 0 14px"><span class="tag">Sample</span> The answer and marking were written for this demo. No AI is connected yet.</p>
 <ul class="marks"><li><b>1</b><span>Receptor detects the stimulus.</span></li><li><b>1</b><span>Impulse travels along the sensory neurone to the spinal cord.</span></li><li><b>1</b><span>Motor neurone carries the impulse away from the spinal cord.</span></li><li><b>0</b><span>Missing: the effector is a muscle, and it contracts to pull the foot away.</span></li></ul><h3>3 out of 4</h3><p>To get the last mark, name the effector and say what it does. “The foot moves” only describes the result.</p></div></div></section>`,
 run() {
  const d = $('drill'), call = $('call'), li = [...$('times').children]; let phase = 'idle', t0 = 0, timer, T = [];
  const reset = msg => { clearTimeout(timer); d.classList.remove('go'); phase = 'idle'; call.textContent = msg; };
  const start = () => { if (T.length === 5) { T = []; li.forEach(l => { l.textContent = ''; l.className = ''; }); $('mean').textContent = 'New set. Five more goes.'; }
    d.classList.remove('go'); phase = 'wait'; call.textContent = 'Wait for the pass'; timer = setTimeout(() => { if (!d.isConnected) return; requestAnimationFrame(() => { d.classList.add('go'); call.textContent = 'Now'; phase = 'go'; requestAnimationFrame(n => t0 = n); t0 = performance.now(); }); }, 1300 + Math.random() * 2200); };
  const hit = ts => {
    if (phase === 'idle') return start();
    if (phase === 'wait') return reset('Too early. Tap to retry');
    const ms = Math.round(ts - t0); if (ms < 80) return reset('Too early. Tap to retry');
    li[T.length].textContent = (ms / 1000).toFixed(2); li[T.length].className = 'in'; T.push(ms); phase = 'idle';
    if (T.length < 5) call.textContent = `${(ms / 1000).toFixed(2)} s. Tap for the next`; else { call.textContent = 'Tap to go again'; const m = T.reduce((a, b) => a + b) / 5, slow = Math.max(...T), rest = (T.reduce((a, b) => a + b) - slow) / 4;
      $('mean').textContent = `Your mean is ${(m / 1000).toFixed(2)} s. ` + (slow > rest * 1.6 ? `${(slow / 1000).toFixed(2)} s looks like an anomaly. Without it, the mean is ${(rest / 1000).toFixed(2)} s.` : 'No obvious anomalies. Taking a mean of repeats makes the result more reliable than one go.') + ' Your screen adds a small delay.'; } };
  d.onpointerdown = e => { if (e.button) return; hit(e.timeStamp); };
  d.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); hit(e.timeStamp); } };
  const N = [...$('nodes').children], P = ['Receptors in the skin detect the stimulus, such as a sharp stud.', 'The sensory neurone carries an electrical impulse to the spinal cord.', 'At a synapse, a chemical crosses the gap to the relay neurone in the spinal cord. The conscious part of the brain isn’t involved.', 'After another synapse, the motor neurone carries the impulse out to the muscle.', 'The effector, a muscle, contracts and pulls the foot away.'];
  let k = -1; const at = i => { N.forEach((c, j) => c.classList.toggle('on', j <= i)); const c = N[Math.max(i, 0)]; $('bal').style.transform = `translate(${c.getAttribute('cx')}px,${c.getAttribute('cy')}px)`; };
  $('pass').onclick = () => { k = k === 4 ? 0 : k + 1; at(k); $('step').textContent = P[k]; $('pass').textContent = k === 4 ? 'Play it again' : 'Next pass'; };
  $('markit').onclick = () => { $('fb').hidden = false; $('paper').classList.add('marked'); $('markit').parentNode.remove(); };
 } } };

function route() {
  const h = location.hash.slice(1), m = /^t([1-9])$/.exec(h), t = m && app.by(m[1]), id = t ? t.id : null;
  if (id === cur) { if (!t && $(h)) $(h).scrollIntoView(); else if (h === 'top') scrollTo({ top: 0 }); return; }
  if (!cur && t) back = scrollY; const was = cur; cur = id;
  $('home').hidden = !!t; $('topic').hidden = !t; document.title = t ? `${t.name} | Maya's Seven` : "Maya's Seven";
  if (t) { topic(t); scrollTo({ top: 0, behavior: 'instant' }); }
  else { $('topic').innerHTML = ''; home(); const el = h && h !== 'top' && $(h); if (el) el.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: h === 'top' || !was ? 0 : back, behavior: 'instant' }); }
}
addEventListener('hashchange', route); home(); if (location.hash) route();
}
