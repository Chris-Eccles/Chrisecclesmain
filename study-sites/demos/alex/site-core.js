/* SITE CORE. Shared by every site. Turns a customer file plus course files into subjects, topics, progress and a weekly plan. */
(function (root) {
  const DAY = 864e5, WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], PASS = 60;
  function parse(key, c, tier) {
    const sections = [];
    for (const line of c.list.trim().split('\n')) {
      const m = line.match(/^(#\s*)?(\S+)\s+(.+?)(\s*\[H\])?$/); if (!m) throw Error('Bad line in ' + key + ': ' + line);
      if (m[1]) sections.push({ ref: m[2], title: m[3], topics: [] });
      else if (!(m[4] && c.tiers && tier === 'F')) sections[sections.length - 1].topics.push({ id: key + '-' + m[2].toLowerCase().replace(/[^a-z0-9]+/g, '-'), ref: m[2], title: m[3], higher: !!m[4], course: key });
    }
    const topics = sections.flatMap((s, i) => s.topics.map(t => Object.assign(t, { section: s, n: i })));
    return { key, ...c, sections, topics };
  }
  function create({ customer, courses, store, now = () => Date.now() }) {
    const subjects = customer.subjects.filter(k => courses[k]).map(k => parse(k, courses[k], customer.tier)), all = subjects.flatMap(s => s.topics), by = id => all.find(t => t.id === id);
    const key = 'site-' + customer.id;
    const sample = () => { const o = {}; for (const s of subjects) s.topics.slice(0, (customer.sample || {})[s.key] || 0).forEach((t, i, l) => { const at = now() - (l.length - i) * 2.3 * DAY; o[t.id] = i === l.length - 1 ? { p: at } : { p: at, s: i % 9 === 7 || i === l.length - 3 ? 40 + (i * 5) % 18 : 66 + (i * 7) % 30, d: at + 36e5 }; }); return o; };
    let st = sample(); try { const o = JSON.parse(store.getItem(key)); if (o && typeof o === 'object') st = o; } catch (e) {}
    const save = () => { try { store.setItem(key, JSON.stringify(st)); } catch (e) {} };
    const status = id => { // a topic with no lesson here yet counts as done from its score alone
      const r = st[id] || {}; return r.s != null && r.s < PASS ? 'again' : r.s != null && (r.p || !(root.WORKSHEETS || {})[id]) ? 'done' : r.p || r.s != null ? 'started' : 'todo'; };
    const count = l => ({ done: l.filter(t => status(t.id) === 'done').length, of: l.length });
    // What to do next: finish what's started, then repeat what went badly, then new topics, taking turns between subjects
    const queue = () => { const pick = f => all.filter(t => status(t.id) === f), fresh = subjects.map(s => { const F = s.first || [], l = s.topics.filter(t => status(t.id) === 'todo'); return [...l.filter(t => F.includes(t.id)), ...l.filter(t => !F.includes(t.id))]; }), mix = []; for (let i = 0; fresh.some(l => l[i]); i++) for (const l of fresh) if (l[i]) mix.push(l[i]); return [...pick('started'), ...pick('again'), ...mix]; };
    return { customer, subjects, all, by, status, count, queue, PASS, rec: id => st[id] || {}, subject: k => subjects.find(s => s.key === k),
      prep(id, on = true) { const r = st[id] || (st[id] = {}); if (on) r.p = now(); else delete r.p; save(); },
      score(id, s, self = 0) { const r = st[id] || (st[id] = {}); if (s == null) { delete r.s; delete r.d; delete r.self; } else { r.s = s; r.d = now(); r.self = self; } save(); },
      put(id, r) { if (r) st[id] = r; else delete st[id]; save(); },
      recent(days = 7) { const from = now() - days * DAY; return all.map(t => ({ t, ...(st[t.id] || {}) })).filter(r => (r.d || r.p || 0) > from).sort((a, b) => (b.d || b.p) - (a.d || a.p)); },
      reset() { st = sample(); try { store.removeItem(key); } catch (e) {} } };
  }
  root.SiteCore = { create, parse, PASS }; if (typeof module !== 'undefined') module.exports = root.SiteCore;
})(typeof window !== 'undefined' ? window : globalThis);
