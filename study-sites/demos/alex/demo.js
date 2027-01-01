/* DEMO ONLY. Gives the invented student some believable progress, and shows the bar that says it's a demo.
   The made-up progress is laid out backwards from today, so the demo never looks out of date. It starts again each day, or when "Start again" is pressed. */
{
  const ENQUIRE = "/study-sites"; // web address of the page for asking about a site. Empty hides the button
  const C = CUSTOMERS.alex, { iso, WD } = PlanCore, DONE = { gm: 40, tcore: 24, tdes: 8 }, LOW = [9, 17, 31], BACK = 14;
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const fill = () => { const now = new Date(), today = iso(now), ago = n => { const d = new Date(now); d.setDate(d.getDate() - n); d.setHours(18, 10, 0, 0); return d; }, log = {}, did = {}, slots = {};
    for (let n = 1, seen = 0; n < 400; n++) { const d = ago(n); (C.study[WD[d.getDay()]] || []).forEach(k => { seen++; const off = n <= BACK && (seen === 4 ? 'missed' : seen === 8 ? 'moved' : ''); if (n <= BACK) { (log[iso(d)] ||= []).push(off === 'moved' ? k + '!' : k); if (!off) (did[iso(d)] ||= []).push(k); } if (!off) (slots[k] ||= []).push(+d); }); }
    const work = {}; for (const k in DONE) { const T = SiteCore.parse(k, COURSES[k], C.tier).sections.flatMap(s => s.topics).slice(0, DONE[k]), L = slots[k]; T.forEach((t, i) => { const back = T.length - 1 - i, at = L[back], s = LOW.includes(i) ? 42 + i % 3 * 5 : 66 + (i * 7 + k.length * 5) % 31; work[t.id] = { p: at - 36e5, s, d: at } ; }); }
    work['tcore-8-1b'] = { p: +ago(1) };
    for (const k of Object.keys(localStorage)) if (/alex|^site-edits$/.test(k)) localStorage.removeItem(k);
    localStorage.setItem('site-alex', JSON.stringify(work)); localStorage.setItem('plan-alex', JSON.stringify({ study: C.study, dates: {}, skips: [], events: [], log, did, seen: today })); localStorage.setItem('demo-day', today); };
  try { if (read('demo-day') !== iso(new Date())) fill(); } catch (e) { C.sample = DONE; } // no saving allowed here: fall back to a plain sample
  const b = document.createElement('aside'); b.id = 'demobar'; b.setAttribute('aria-label', 'About this demo');
  b.innerHTML = `<p><b>This is a demo.</b> Alex is invented, and so are the scores. Try anything you like.</p><nav aria-label="Try these">${ENQUIRE ? `<a class="ask" href="${ENQUIRE}" target="_top">Tell us about your child</a>` : ''}<a href="#prep-gm-r9">Try a lesson</a><a href="#sheet-gm-r9">Try a worksheet</a><a href="#plan">See the planner</a><a href="#parents">See what parents see</a><button type="button">Start again</button></nav>`;
  document.querySelector('header').before(b);
  b.querySelector('button').onclick = () => { try { fill(); } catch (e) {} location.hash = 'home'; location.reload(); };
}
