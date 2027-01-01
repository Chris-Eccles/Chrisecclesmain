/* PLAIN LESSON. No interest wording. The site passes in the student's name, colour and style through the frame's name. */
{ let o = {}; try { o = JSON.parse(window.name.replace(/^embed/, '')) || {}; } catch (e) {}
  const E = document.documentElement, main = /^#[0-9a-f]{6}$/i.test(o.colour) ? o.colour : '#343b44';
  if (/^embed/.test(window.name)) { E.classList.add('embed'); if (!location.hash) location.replace('#lesson'); }
  E.dataset.look = ['club', 'flight'].includes(o.look) ? o.look : 'studio'; E.style.setProperty('--on', o.on === '#141216' ? '#141216' : '#ffffff'); E.style.setProperty('--fill', o.on === '#141216' ? `color-mix(in srgb, ${main} 62%, #111)` : main);
  window.STUDENT = { lessons: o.words || {}, id: 'base-' + (/^[a-z]+$/.test(o.id) ? o.id : 'plain'), name: String(o.name || 'Alex').slice(0, 30), colours: { main },
    steps: { warm: 'Warm up', learn: 'Learn', watch: 'Watch one', practise: 'Practise', exam: 'Exam question', final: 'Final check', finish: 'Finish' } }; }
