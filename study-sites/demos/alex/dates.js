/* EXAM DATES. Maths: Pearson’s summer 2027 GCSE timetable. Engineering days are estimates until college gives the real ones. Where aim has two values, the first is for core exams in year 1 and the second for year 2. */
window.EXAMS = {
  gm: [{ id: 'gm1', name: 'Maths Paper 1', date: '2027-05-14', note: 'Morning, 1 h 30 min. No calculator' }, { id: 'gm2', name: 'Maths Paper 2', date: '2027-05-27', note: 'Morning, 1 h 30 min. Calculator' }, { id: 'gm3', name: 'Maths Paper 3', date: '2027-06-14', note: 'Morning, 1 h 30 min. Calculator' }],
  tcore: [{ id: 'tc1', name: 'Engineering core Paper 1', aim: ['2027-06-01', '2028-06-01'], note: 'Usually early June' }, { id: 'tc2', name: 'Engineering core Paper 2', aim: ['2027-06-08', '2028-06-08'], note: 'Usually a week after Paper 1' }],
  tdes: [{ id: 'td1', name: 'Design project starts', aim: ['2027-04-12', '2028-04-10'], note: 'The employer-set project. Usually April', soft: 1 }, { id: 'td2', name: 'Design specialism starts', aim: '2028-03-20', note: 'The practical part, in year 2. Usually late March to May', soft: 1 }],
  tmnt: [{ id: 'tm1', name: 'Maintenance project starts', aim: ['2027-04-12', '2028-04-10'], note: 'The employer-set project. Usually April', soft: 1 }, { id: 'tm2', name: 'Maintenance specialism starts', aim: '2028-03-20', note: 'The practical part, in year 2. Usually late March to May', soft: 1 }]
};
// The groups the countdowns are shown in, so one exam is never mistaken for another
window.EXAM_GROUPS = [{ name: 'Maths GCSE', when: 'summer 2027', subjects: ['gm'] }, { name: 'Engineering T Level', when: 'core exams summer 2027', subjects: ['tcore', 'tdes', 'tmnt'] }];
/* Subjects learned in stages. sections = parts of the course list. A stage ends two weeks before its exam, or on `by`. Topics are spread evenly, with practice in between.
   Year 1 core: project skills first, then a break for exams and summer, then the specialism from September.
   Year 2 core: the specialism first, then project skills after Christmas. */
{ const P = (n, e1, e2) => [[{ name: 'Project skills', sections: ['1'], exam: e1 }, { name: 'Specialism', sections: ['2', '3'], from: '2027-09-06', exam: e2, practice: n }],
  [{ name: 'Specialism', sections: ['2', '3'], by: '2027-12-17', exam: e2, practice: n }, { name: 'Project skills', sections: ['1'], from: '2028-01-03', exam: e1 }]];
window.STAGES = { tdes: P(['Practise a specialism task', 'Go back over an earlier topic'], 'td1', 'td2'), tmnt: P(['Practise a specialism task', 'Go back over an earlier topic'], 'tm1', 'tm2') }; }
