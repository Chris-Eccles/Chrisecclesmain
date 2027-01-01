/* SHARED CORE. The same file runs every student's site. It knows nothing about
   biology, football or colours: it joins a course to a student, marks answers,
   keeps the score and decides when a topic is finished. */
(function (root) {
  const num = s => { const m = String(s).replace(/[−–]/g, '-').replace(/[,\s]/g, '').match(/^-?\d*\.?\d+/); return m ? parseFloat(m[0]) : NaN; };

  function create({ course, student, store }) {
    // Course gives the facts and questions. Student settings may retell a question in their own world, never change its answer.
    const topics = course.topics.map(t => {
      const s = (student.topics || {})[t.id] || {};
      return { ...t, ...(s.look || {}), story: s.story || t.story || '', questions: t.questions.map((q, i) => ({ ...q, ask: (s.ask || [])[i] || q.ask })) };
    });
    const by = id => topics.find(t => t.id === String(id));
    const passMark = student.passMark || 1;
    const key = 'study-' + student.id;
    const fresh = () => JSON.parse(JSON.stringify(student.startingProgress || {}));
    let state = fresh();
    try { const s = JSON.parse(store.getItem(key)); if (s && typeof s === 'object') state = s; } catch (e) {}
    const save = () => { try { store.setItem(key, JSON.stringify(state)); } catch (e) {} };
    const row = id => state[id] || (state[id] = { now: [], done: false, best: null });

    function mark(q, given) {
      if (q.type === 'choice') return Number(given) === q.answer;
      if (q.type === 'order') return Array.isArray(given) && given.length === q.answer.length && given.every((g, i) => g === q.answer[i]);
      const v = num(given); if (isNaN(v)) return null;                       // not a number: ask again, no mark lost
      return Math.abs(v - q.answer) <= (q.tolerance ?? Math.abs(q.answer) * 0.005) + 1e-9;
    }
    function score(id) { const n = (state[id] || {}).now || []; return { right: n.filter(Boolean).length, wrong: n.filter(x => !x).length, asked: n.length, total: by(id).questions.length }; }
    return {
      topics, by, mark, score, course, student, passMark,
      status(id) { const r = state[id]; return r && r.done ? 'done' : r && r.now.length ? 'started' : 'todo'; },
      best(id) { return (state[id] || {}).best; },
      current(id) { const n = score(id).asked; return n < by(id).questions.length ? n : -1; },
      answer(id, given) {
        const i = this.current(id); if (i < 0) return null;
        const q = by(id).questions[i], ok = mark(q, given); if (ok === null) return { ok: null };
        const r = row(id), was = r.done; r.now.push(ok);
        const s = score(id), finished = s.asked === s.total, won = finished && s.right >= passMark;
        if (finished && (!r.best || s.right > r.best[0])) r.best = [s.right, s.wrong];
        if (won) r.done = true;
        save(); return { ok, q, finished, won, justDone: won && !was };
      },
      replay(id) { row(id).now = []; save(); },
      reset() { state = fresh(); save(); },
      finished: () => topics.filter(t => (state[t.id] || {}).done).length,
      next(after) { const i = after ? topics.indexOf(by(after)) + 1 : 0, l = [...topics.slice(i), ...topics.slice(0, i)].filter(t => t.id !== after && !(state[t.id] || {}).done); return l.find(t => !after && (state[t.id] || {}).now?.length) || (after ? l[0] : l.find(t => t.id === student.startAt) || l[0]) || null; }
    };
  }
  root.StudyCore = { create, num };
  if (typeof module !== 'undefined') module.exports = root.StudyCore;
})(typeof window !== 'undefined' ? window : globalThis);
