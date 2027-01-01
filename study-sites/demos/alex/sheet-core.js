/* WORKSHEET CORE. Shared by every worksheet. Works out marks and keeps answers. It doesn't draw anything. */
(function (root) {
  const num = s => { const m = String(s).replace(/[−–]/g, '-').replace(/[,\s]/g, '').match(/^-?\d*\.?\d+/); return m ? parseFloat(m[0]) : NaN; };
  const gaps = q => [...q.text.matchAll(/\{(.+?)\}/g)].map(m => m[1]);
  const worth = q => q.marks || { sort: () => q.items.length, gaps: () => gaps(q).length, choice: () => 1, number: () => 1, fix: () => 2, examiner: () => 1 + q.comments.filter(c => c[1]).length, written: () => q.points.length, set: () => q.parts.reduce((a, p) => a + worth(p), 0) }[q.type]();
  const leaves = part => part.questions.flatMap(q => q.type === 'set' ? q.parts : [q]);
  // Returns marks, or null when the answer can't be read yet
  function mark(q, g) {
    if (q.type === 'choice') return +(g === q.answer) * worth(q);
    if (q.type === 'number') { const v = num(g); return isNaN(v) ? null : +(Math.abs(v - q.answer) <= (q.tolerance ?? 0) + 1e-9) * worth(q); }
    if (q.type === 'sort') return q.items.filter((x, i) => g[i] === x[1]).length;
    if (q.type === 'gaps') return gaps(q).filter((x, i) => g[i] === x).length;
    if (q.type === 'fix') return +(g.spot === q.wrong) + +(g.fix === q.answer);
    if (q.type === 'examiner') return +(g.mark === q.mark) + g.picks.filter(i => q.comments[i][1]).length;
    if (q.type === 'written') return g.ticks.length;
  }
  function create({ sheet, id, words = {}, customer, store }) {
    const dress = q => ({ ...q, ask: words[q.id] || q.ask, ...(q.parts ? { parts: q.parts.map(dress) } : {}) });
    const parts = sheet.parts.map(p => ({ ...p, questions: p.questions.map(dress) })), all = parts.flatMap(leaves), key = `sheet-${customer}-${id}`;
    const fresh = () => ({ ans: {}, text: {}, pick: {}, follow: null, fin: null }); let s = fresh();
    try { const o = JSON.parse(store.getItem(key)); if (o && o.ans) s = { ...s, ...o }; } catch (e) {}
    const save = () => { try { store.setItem(key, JSON.stringify(s)); } catch (e) {} };
    const sum = l => ({ got: l.reduce((a, q) => a + (s.ans[q.id]?.m || 0), 0), of: l.reduce((a, q) => a + worth(q), 0), left: l.filter(q => !s.ans[q.id]).length });
    return { parts, all, worth, sum, save, state: () => s, part: p => sum(leaves(p)), total: () => sum(all),
      percent() { const t = sum(all); return Math.round(t.got / t.of * 100); },
      selfMarked: () => all.filter(q => q.type === 'written' && s.ans[q.id] && s.ans[q.id].by === 'self').reduce((a, q) => a + s.ans[q.id].m, 0),
      // Quick questions count once. A written answer can be improved and marked one more time.
      answer(q, g, by = 'site') { const was = s.ans[q.id], n = (was?.n || 0) + 1; if (was && (q.type !== 'written' || n > 2)) return was; const m = mark(q, g); if (m === null) return null; s.ans[q.id] = { g, m, by, n, ...(was ? { first: was.m } : {}) }; save(); return s.ans[q.id]; },
      // One thing to fix: the written question that lost the biggest share of its marks
      gap() { return all.filter(q => q.follow && s.ans[q.id] && s.ans[q.id].m < worth(q)).sort((a, b) => s.ans[a.id].m / worth(a) - s.ans[b.id].m / worth(b))[0] || null; },
      finish() { s.fin = Date.now(); save(); }, reset() { s = fresh(); save(); }, restore(o) { s = o; save(); } };
  }
  root.SheetCore = { create, mark, worth, gaps, leaves, num }; if (typeof module !== 'undefined') module.exports = root.SheetCore;
})(typeof window !== 'undefined' ? window : globalThis);
