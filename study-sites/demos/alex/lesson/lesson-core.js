/* LESSON CORE. Shared by every student and every subject. No subject, interest or colours in here.
   It keeps the answers, decides what is secure, picks what comes back and when, and counts time. */
(function (root) {
  const num = s => { const m = String(s).replace(/[−–]/g, '-').replace(/[,\s]/g, '').match(/^-?\d*\.?\d+/); return m ? parseFloat(m[0]) : NaN; };
  const STEPS = ['warm', 'learn', 'watch', 'practise', 'exam', 'final', 'finish'];
  const LEVEL = { again: 0, nearly: 1, none: 2, got: 3, kept: 4 };
  const DAY = 864e5;

  function create({ lesson, student, store, now = () => Date.now() }) {
    const words = ((student.lessons || {})[lesson.id]) || {};
    // The student file may retell a question in their own world. It can never change the answer.
    const dress = q => ({ ...q, ask: (words.ask || {})[q.id] || q.ask });
    const L = { ...lesson, warm: lesson.warm.map(dress), learn: lesson.learn.map(c => ({ ...c, other: (words.other || {})[c.id] || c.other, check: dress(c.check) })),
      practise: dress(lesson.practise), exam: dress(lesson.exam), final: lesson.final.map(dress), comeback: lesson.comeback.map(dress) };
    const screens = [...L.warm.map((q, i) => ['warm', i]), ...L.learn.map((c, i) => ['learn', i]), ['watch', 0], ['practise', 0], ['exam', 0], ...L.final.map((q, i) => ['final', i]), ['finish', 0]]
      .map(([step, i]) => ({ step, i }));
    const key = 'lesson-' + student.id + '-' + lesson.id;
    const fresh = () => ({ at: 0, ans: {}, log: [], hints: 0, other: 0, secs: 0, shown: 0, exam: { text: '', first: null, last: null }, finished: null, days: [], back: null });
    let s = fresh();
    try { const o = JSON.parse(store.getItem(key)); if (o && o.ans && o.exam) s = { ...s, ...o }; } catch (e) {}
    const save = () => { try { store.setItem(key, JSON.stringify(s)); } catch (e) {} };

    function mark(q, given) {
      if (q.type === 'choice') return Number(given) === q.answer;
      if (q.type === 'order') return given.length === q.answer.length && given.every((g, i) => g === q.answer[i]);
      const v = num(given); return isNaN(v) ? null : Math.abs(v - q.answer) <= (q.tolerance ?? Math.abs(q.answer) * .005) + 1e-9;
    }
    function skill(id) {
      if (id === 'exam') { const { first, last } = s.exam; if (!last) return 'none'; const full = L.exam.points.length, n = last.ticks.length;
        return first.ticks.length === full ? 'got' : n >= full / 2 ? 'nearly' : 'again'; }
      const l = s.log.filter(x => x.skill === id), z = l[l.length - 1];
      return !z ? 'none' : !z.ok ? 'again' : z.back ? 'kept' : z.sure === 'guess' || l.some(x => !x.ok) ? 'nearly' : 'got';
    }
    const skills = () => Object.keys(L.skills).map(id => ({ id, ...L.skills[id], state: skill(id) }));
    const weakest = () => skills().sort((a, b) => LEVEL[a.state] - LEVEL[b.state]);
    return {
      L, screens, STEPS, state: s0 => s, save, mark, skill, skills, weakest,
      // Only the first try counts. Later tries are for learning.
      answer(q, given, { sure = null, back = false } = {}) {
        const ok = mark(q, given); if (ok === null) return { ok: null };
        if (back || !s.ans[q.id]) { s.log.push({ q: q.id, skill: q.skill, ok, sure, back, at: now() }); if (!back) s.ans[q.id] = { given, ok, sure, solved: ok }; }
        else if (ok) s.ans[q.id].solved = true;
        save(); return { ok };
      },
      go(n) { s.at = Math.max(0, Math.min(screens.length - 1, n)); save(); return screens[s.at]; },
      first: step => screens.findIndex(x => x.step === step),
      markExam(ticks) { const r = { text: s.exam.text, ticks: [...ticks] }; if (!s.exam.first) s.exam.first = r; s.exam.last = r; save(); return r; },
      missed: () => L.final.filter(q => !s.ans[q.id]).length + (s.exam.last ? 0 : 1),
      finish() { if (!s.finished && !this.missed()) { s.finished = now(); save(); } return s.finished; },
      comeback() { const w = weakest().map(x => L.comeback.find(q => q.skill === x.id)).filter(Boolean); return w.slice(0, 3); },
      dates() { const from = s.finished || now(), soon = skills().some(x => x.state === 'again') ? 1 : 3; return (s.back ? [7, 28] : [soon, 7, 28]).map(d => new Date(from + d * DAY)); },
      tick(n) { s.secs += n; save(); },
      reset() { s = fresh(); save(); }
    };
  }
  root.LessonCore = { create, num, STEPS };
  if (typeof module !== 'undefined') module.exports = root.LessonCore;
})(typeof window !== 'undefined' ? window : globalThis);
