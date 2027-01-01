/* COURSE FILE: City & Guilds T Level, Design and Development pathway (8714). Sits on top of the shared core (tcore.js).
   Section 1 follows the published project tasks. Section 2 follows the national outline content for the pathway. Section 3 follows the sample specialism assignment.
   The numbering is ours. The specialism is one of four: mechanical, electrical and electronic, control and instrumentation, or structural. */
{ const A = 'https://www.cityandguilds.com/-/media/productdocuments/engineering/mechanical/', E = A + '8730/assessment-materials/employer-set-project-exemplars/design-and-development-for-engineering-and-manufacturing/', S = A + '8730/assessment-materials/sample-employer-set-project/design-and-development-for-engineering-and-manufacturing/';
const PROJ = [['Sample project for students', 'What a project brief looks like', S + 'dd-employer-set-project-sample-candidate-pack-v2-0-pdf.pdf'], ['A grade example, 2025', 'A real project that got an A', E + '8730-035-esp-a-grade-exemplar-summer-2025-v1-0-pdf.pdf'], ['E grade example, 2025', 'Compare it with the A grade one', E + '8730-035-esp-e-grade-exemplar-summer-2025-v1-0-pdf.pdf'], ['Marking grid, summer 2026', 'What each mark is given for', A + '8730/assessment-materials/2026_summer/8730-035-design-and-development-esp/8730035-dd-esp-summer-2026-marking-grid-v10-pdf.pdf']];
const SPEC = [['Design specification and content', 'City & Guilds 8714, version 1.5', A + '8714/centre_documents/dd-t-level-technical-qualification-specification-v15-pdf.pdf']], OS = [['Sample assignment (mechanical)', 'What the specialism asks you to do', A + '8714/assessment-materials/8714-31-mechanical-engineering/sample-assessments/dd-practical-assignment-mechanical-engineering-candidate-pack-sample-v3-0-pdf.pdf'], ['Examiners’ report, summer 2026 (mechanical)', 'What people did well and badly', A + '8714/assessment-materials/8714-31-mechanical-engineering/2026-summer/8714-321_dd_mechanical_occupational_specialism_report_summer_2026_v1-0-pdf.pdf'], ['Every specialism', 'Samples and reports for all four', 'https://www.cityandguilds.com/qualifications-and-apprenticeships/engineering/mechanical/8714-t-level-technical-qualification-in-design-and-development-for-engineering-and-manufacturing']];
(window.COURSES ||= {}).tdes = { icon: 'pen', subject: 'Design', level: 'T Level', board: 'City & Guilds', code: '8714', ours: true,
  papers: [{ name: 'Employer-set project', time: '18 h 30 min', marks: 90, share: '30% of the core', covers: 'Research (3 h), design (8 h), plan (5 h) and present (2 h 30 min).' }, { name: 'Occupational specialism', time: '34 hours', marks: 90, share: 'Its own grade', covers: 'Design, make and test, peer review, then evaluate. Graded Pass, Merit or Distinction.' }],
  examNote: 'Both the project and the specialism run between March and May. Your college sets the exact days.',
  practice: [['Practise a project task against the clock', '']],
  official: t => t.section.ref === '1' ? PROJ.slice(0, 2) : t.section.ref === '3' ? OS : SPEC,
  guides: { papers: { text: '<p>Read the sample brief first, then put the two graded examples side by side. Look for where the A grade one gives a reason and the other only describes.</p>', links: [...PROJ, ...OS, ...SPEC] } } };
COURSES.tdes.list = `
# 1 Employer-set project
1.1 Research: reading the brief and finding sources
1.2 Research: comparing materials and technology
1.3 Design: sketching and labelling ideas
1.4 Design: calculations and assumptions
1.5 Design: CAD drawings with dimensions
1.6 Plan: stages, resources and critical path
1.7 Plan: safety, standards and waste
1.8 Present: explaining your design
# 2 Design knowledge
2.1 What the customer or client needs
2.2 Principles of design
2.3 The design process
2.4 Designing for a purpose
2.5 Communicating a design
# 3 Occupational specialism
3.1 Writing a design specification
3.2 Justifying materials and components
3.3 Drawings and virtual models
3.4 Making and testing a prototype
3.5 Peer review
3.6 Evaluation and revision control
`; }
