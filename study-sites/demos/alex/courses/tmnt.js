/* COURSE FILE: City & Guilds T Level, Maintenance, Installation and Repair pathway (8712). Sits on top of the shared core (tcore.js).
   Section 1 follows the published project tasks. Section 2 follows the national outline content for the pathway. Section 3 follows the specialism's five assessment themes.
   The numbering is ours. The specialism is one of five: mechanical, mechatronic, electrical and electronic, control and instrumentation, or light and electric vehicles. */
{ const A = 'https://www.cityandguilds.com/-/media/productdocuments/engineering/mechanical/', E = A + '8730/assessment-materials/employer-set-project-exemplars/maintenance-installation-and-repair-for-engineering-manufacturing/';
const PROJ = [['A grade example, 2025', 'A real project that got an A', E + '8730-033-esp-a-grade-exemplar-summer-2025-v1-0-pdf.pdf'], ['E grade example, 2025', 'Compare it with the A grade one', E + '8730-033-esp-e-grade-exemplar-summer-2025-v1-0-pdf.pdf'], ['Marking grid, summer 2026', 'What each mark is given for', A + '8730/assessment-materials/2026_summer/8730-033-maintenance-installation-and-repair-esp/8730-033-mir-esp-summer-2026-marking-grid-v1-0-pdf.pdf'], ['Examiners’ report, summer 2026', 'What people did well and badly', A + '8730/assessment-materials/2026_summer/8730-core-reports/8730-12-core-report---summer-2026-v1-0-pdf.pdf']];
const SPEC = [['Maintenance specification and content', 'City & Guilds 8712, version 1.5', A + '8730/centre-documents/maintenance-installation-and-repair-for-engineering-manufacturing-8712/mir-t-level-technical-qualification-specification-v1-5-pdf.pdf']];
(window.COURSES ||= {}).tmnt = { icon: 'setup', subject: 'Maintenance', level: 'T Level', board: 'City & Guilds', code: '8712', ours: true,
  papers: [{ name: 'Employer-set project', time: '12 h 30 min', marks: 90, share: '30% of the core', covers: 'Research (3 h), report (4 h), plan (3 h) and present (2 h 30 min).' }, { name: 'Occupational specialism', time: '22 hours', marks: 90, share: 'Its own grade', covers: 'A practical assignment marked on five themes. Graded Pass, Merit or Distinction.' }],
  examNote: 'Both the project and the specialism run between March and May. Your college sets the exact days.',
  practice: [['Practise a project task against the clock', '']],
  official: t => t.section.ref === '1' ? [PROJ[0], PROJ[3]] : SPEC,
  guides: { papers: { text: '<p>Put the two graded examples side by side. In 2026, examiners said many people drew sketches where the brief asked for a schematic, and left out the critical path.</p>', links: [...PROJ, ...SPEC] } } };
COURSES.tmnt.list = `
# 1 Employer-set project
1.1 Research: finding and referencing sources
1.2 Research: comparing ways to maintain equipment
1.3 Report: explaining and justifying choices
1.4 Report: drawing engineering schematics
1.5 Plan: milestones and critical path
1.6 Plan: tools, equipment and resources
1.7 Present: talking to your audience
# 2 Maintenance knowledge
2.1 Maintaining and repairing
2.2 Installing and configuring
2.3 Decommissioning
# 3 Occupational specialism
3.1 Health and safety on the job
3.2 Planning and preparation
3.3 Systems and components
3.4 Working with faults
3.5 Reviewing and reporting
`; }
