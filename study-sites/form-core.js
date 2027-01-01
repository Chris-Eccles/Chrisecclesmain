/* QUESTIONNAIRE CORE. Shared by the form (index.html) and by answers-to-settings.js.
   The labels in message() are read back by parse(), so change them in both places or neither. */
(function (root) {
  const SUBJECTS = {
    'GCSE': ['Maths', 'English Language', 'English Literature', 'Combined Science', 'Biology', 'Chemistry', 'Physics', 'Computer Science', 'Geography', 'History', 'Religious Studies', 'French', 'Spanish', 'German', 'Business', 'Economics', 'Psychology', 'Sociology', 'Design and Technology', 'Food Preparation and Nutrition', 'Art and Design', 'Drama', 'Music', 'Media Studies', 'Physical Education', 'Statistics', 'Citizenship'],
    'A level': ['Maths', 'Further Maths', 'Biology', 'Chemistry', 'Physics', 'Environmental Science', 'Computer Science', 'English Language', 'English Literature', 'Geography', 'History', 'Religious Studies', 'French', 'Spanish', 'German', 'Business', 'Economics', 'Accounting', 'Psychology', 'Sociology', 'Politics', 'Law', 'Philosophy', 'Design and Technology', 'Art and Design', 'Drama and Theatre', 'Music', 'Media Studies', 'Film Studies', 'Physical Education'] };
  const TIERED = /^(Maths|Statistics|Combined Science|Biology|Chemistry|Physics|French|Spanish|German)$/;
  const BOARDS = ['AQA', 'Edexcel', 'OCR', 'Eduqas', 'WJEC', 'CCEA', 'Another', 'Not sure'], TESTS = ['GL Assessment', 'ISEB', 'CSSE', 'FSCE', 'Another', 'Not sure'];
  const PAPERS = ['English', 'Maths', 'Verbal reasoning', 'Non-verbal reasoning'];
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const FEELS = { 'Sleek and professional': 'studio', 'Calm and simple': 'studio', 'Bold and sporty': 'club', 'Fun and playful': 'club' };
  // Courses that already exist in site-template/courses/
  const READY = [['bio', 'GCSE', 'Biology', 'AQA'], ['chem', 'GCSE', 'Chemistry', 'AQA'], ['maths', 'A level', 'Maths', 'AQA'], ['phys', 'A level', 'Physics', 'AQA']];
  const one = s => String(s ?? '').replace(/\s*\n+\s*/g, ' / ').trim();
  const isTiered = s => s.level === 'GCSE' && TIERED.test(s.subject || '');
  const subjectName = s => s.level === '11+' ? '11+' : s.subject === 'other' || s.level === 'Other' ? one(s.other) : one(s.subject);

  function message(a) {
    const out = [`Answers for ${one(a.name)}’s site`], add = (l, v) => { v = one(Array.isArray(v) ? v.join(', ') : v); if (v) out.push(`${l}: ${v}`); }, head = t => out.push('', `*${t}*`);
    head('Student'); add('First name', a.name); add('Year', a.year); add('Exams', a.exams);
    a.subjects.forEach((s, i) => { head(`Subject ${i + 1}`); add('Subject', subjectName(s)); add('Level', s.level === 'Other' ? s.otherLevel || 'Other' : s.level);
      add(s.level === '11+' ? 'Test' : 'Exam board', s.board === 'Another' ? s.boardOther || 'Another' : s.board); if (s.level === '11+') add('Papers', s.papers); if (isTiered(s)) add('Tier', s.tier);
      add('Course code', s.code); add('Options', s.options); add('Working at', s.now); add('Aiming for', s.aim); add('Finds hard', s.hard); add('Confident in', s.good); });
    head('Using the site'); add('Study days', DAYS.filter(d => a.days.includes(d))); add('Time each day', a.time); add('Devices', a.devices); add('Easier to read', a.ease); add('Anything else that helps', a.easeNote);
    head('The look'); add('Site name', a.site); add('Main colour', a.colour); add('Avoid colours', a.avoid); add('Feel', a.feel);
    a.likes.forEach((l, i) => add(`Interest ${i + 1}`, l.what && one(l.what) + (one(l.more) ? ` (${one(l.more)})` : ''))); add('Future', a.future); add('Likes the look of', a.love); add('Please don’t', a.dont);
    head('Links and permission'); add('Links go to', a.contact); add('Student’s link', a.who === 'adult' ? '' : a.studentLink === 'direct' ? a.studentContact : 'Same place');
    add('Who sees progress', a.who === 'adult' ? a.adultShare || 'Only the student' : a.viewers); if (a.who !== 'adult') add('Student is happy with that', a.happy);
    add('Agreed by', a.agree ? (a.who === 'adult' ? 'Student aged 18 or over' : 'Parent or guardian') : ''); add('Agreed on', a.agree ? a.date : '');
    return out.join('\n');
  }

  function parse(text) {
    const a = { subjects: [] }; let to = a;
    for (const raw of String(text).split(/\r?\n/)) { const line = raw.replace(/\u200e|\u200f/g, '').trim(), h = line.match(/^\*?(Student|Subject \d+|Using the site|The look|Links and permission)\*?$/);
      if (h) { if (h[1].startsWith('Subject')) a.subjects.push(to = {}); else to = a; continue; }
      const m = line.match(/^([^:]{2,30}): (.+)$/); if (m) to[m[1].replace(/'/g, '’')] = m[2]; }
    return a;
  }

  /* Turns answers into the template's customer settings. todo = what a person still has to do. */
  function settings(a) {
    const todo = [], subjects = [], name = (a['First name'] || '').slice(0, 30), id = name.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '') || 'student';
    a.subjects.forEach(s => { const r = READY.find(r => r[1] === s.Level && r[2] === s.Subject && r[3] === s['Exam board']);
      if (r) subjects.push(r[0]); else todo.push(`Add a course file for ${s.Subject}${s.Level === s.Subject ? '' : `, ${s.Level}`} (${s['Exam board'] || s.Test || 'board not given'}${s['Course code'] ? ' ' + s['Course code'] : ''}).`);
      if (/^(Not sure|Another)$/.test(s['Exam board'] || s.Test || 'Not sure')) todo.push(`Ask which exam board or test ${s.Subject} is.`);
      if (s.Tier === 'Not sure') todo.push(`Ask which tier ${s.Subject} is.`); });
    const tiers = [...new Set(a.subjects.map(s => s.Tier).filter(t => /^(Higher|Foundation)$/.test(t)))]; if (tiers.length > 1) todo.push('Tiers differ between subjects. The template has one tier per site, so the settings use Higher and need splitting.');
    const likes = [1, 2, 3].map(i => a['Interest ' + i]).filter(Boolean), first = likes[0] || '';
    const pictures = /architect|building/i.test(first) ? 'buildings' : /football/i.test(first) && !/american/i.test(first) ? 'football' : 'none';
    if (pictures === 'none') todo.push(first ? `Make a picture set for: ${first}. Until then the site has no pictures.` : 'No interest given, so the site has no pictures.');
    if (a['Easier to read']) todo.push(`Reading help asked for: ${a['Easier to read']}. The template has no setting for this yet.`);
    const days = (a['Study days'] || '').split(', ').filter(d => DAYS.includes(d)); if (!days.length) todo.push('No study days given, so the weekly plan uses Tue, Thu and Sun.');
    if (a['Student is happy with that'] && a['Student is happy with that'] !== 'Yes') todo.push('Don’t send the parent link yet. The student hasn’t said they’re happy with it.');
    if (!a['Agreed by']) todo.push('No permission in these answers. Get it before building.');
    const site = (a['Site name'] || '').slice(0, 40) || `${name}’s study site`; todo.push('Write a headline. The settings use the plain one.');
    return { id, todo, customer: { id, name, site, headline: 'Every topic, in one place.', look: FEELS[a.Feel] || 'studio', colour: ((a['Main colour'] || '').match(/#[0-9a-f]{6}\b/i) || ['#343b44'])[0].toLowerCase(), pictures, subjects, tier: tiers.length === 1 && tiers[0] === 'Foundation' ? 'F' : 'H', days: days.length ? days : ['Tue', 'Thu', 'Sun'] } };
  }
  const api = { SUBJECTS, BOARDS, TESTS, PAPERS, DAYS, FEELS, isTiered, subjectName, message, parse, settings };
  root.FORM = api; if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
