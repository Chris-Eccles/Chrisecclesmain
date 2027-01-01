/* COURSE FILE: City & Guilds T Level Technical Qualification in Engineering and Manufacturing, core (8730). Specification v1.5, March 2026.
   Shared by every engineering T Level: design, maintenance and manufacturing. Outcome and section numbers are the specification's own.
   4.1 and 8.1 are big, so they're split with letters. The letters are ours. */
{ const M = 'https://www.cityandguilds.com/-/media/', A = M + 'productdocuments/engineering/mechanical/8730/assessment-materials/';
const PAPERS = { 1: { past: [
    ['Summer 2026', A + '2026_summer/8730-031-paper-1/8730-031-paper-1-summer-2026-past-paper-v1-0-pdf.pdf', A + '2026_summer/8730-031-paper-1/8730-031-paper-1-summer-2026-mark-scheme-v1-0-pdf.pdf'],
    ['Autumn 2025', A + '2025_autumn/8730-031_paper_1/8730-031_paper_1_autumn_2025_past_paper_v1-0-pdf.pdf', A + '2025_autumn/8730-031_paper_1/8730-031_paper_1_autumn_2025_mark_scheme_v1-0-pdf.pdf'],
    ['Summer 2025', A + '2025_summer/8730-031_paper_1/8730-031_paper_1_summer_2025_past_paper_v1-0-pdf.pdf', A + '2025_summer/8730-031_paper_1/8730-031_paper_1_summer_2025_mark_scheme_v1-0-pdf.pdf'],
    ['Autumn 2024', A + '2024_autumn/8730-031_paper_1/8730-031_paper_1_autumn_2024_past_paper_v1-0-pdf.pdf', A + '2024_autumn/8730-031_paper_1/8730-031_paper_1_autumn_2024_mark_scheme_v1-0-pdf.pdf'],
    ['Summer 2024', A + '2024-summer/8730-031-paper-1/8730-031-paper-1-summer-2024-past-paper-v1-0-pdf.pdf', A + '2024-summer/8730-031-paper-1/8730-031-paper-1-summer-2024-mark-scheme-v1-0-pdf.pdf'],
    ['Autumn 2023', A + '2023_autumn/8730-031_paper_1/8730-031_paper_1_autumn_2023_past_paper_v1-pdf.pdf', A + '2023_autumn/8730-031_paper_1/8730-031_paper_1_autumn_2023_mark_scheme_v1-pdf.pdf'],
    ['Summer 2023', A + '2023-summer/8730-031-paper-1/8730-031-paper-1-summer-2023-past-paper-v1-pdf.pdf', A + '2023-summer/8730-031-paper-1/8730-031_paper_1_summer_2023_mark_scheme_v1,-d-,pdf.pdf']] },
  2: { past: [
    ['Summer 2026', A + '2026_summer/8730-032-paper-2/8730-032-paper-2-summer-2026-past-paper-v1-0-pdf.pdf', A + '2026_summer/8730-032-paper-2/8730-032-paper-2-summer-2026-mark-scheme-v1-0-pdf.pdf'],
    ['Autumn 2025', A + '2025_autumn/8730-032_paper_2/8730-032_paper_2_autumn_2025_past_paper_v1-0-pdf.pdf', A + '2025_autumn/8730-032_paper_2/8730-032_paper_2_autumn_2025_mark_scheme_v1-0-pdf.pdf'],
    ['Summer 2025', A + '2025_summer/8730-032_paper_2/8730-032_paper_2_summer_2025_past_paper_v1-0-pdf.pdf', A + '2025_summer/8730-032_paper_2/8730-032_paper_2_summer_2025_mark_scheme_v1-0-pdf.pdf'],
    ['Autumn 2024', A + '2024_autumn/8730-032_paper_2/8730-032_paper_2_autumn_2024_past_paper_v1-0-pdf.pdf', A + '2024_autumn/8730-032_paper_2/8730-032_paper_2_autumn_2024_mark_scheme_v1-0-pdf.pdf'],
    ['Summer 2024', A + '2024-summer/8730-032-paper-2/8730-032_paper_2_summer_2024_past_paper_v1-0-pdf.pdf', A + '2024-summer/8730-032-paper-2/8730-032_paper_2_summer_2024_mark_scheme_v1-0-pdf.pdf'],
    ['Autumn 2023', A + '2023_autumn/8730-032_paper_2/8730-032_paper_2_autumn_2023_past_paper_v1-pdf.pdf', A + '2023_autumn/8730-032_paper_2/8730-032_paper_2_autumn_2023_mark_scheme_v1-pdf.pdf'],
    ['Summer 2023', A + '2023-summer/8730-032-paper-2/8730-032_paper_2_summer_2023_past_paper_v1,-d-,pdf.pdf', A + '2023-summer/8730-032-paper-2/8730-032-paper-2-summer-2023-mark-scheme-v1,-d-,pdf.pdf']] } };
const SHEET = A + '2026_summer/8730-031-paper-1/8730-031-june26-formula-sheet-pdf.pdf', paper = o => o >= 4 && o <= 9 ? 1 : 2;
(window.COURSES ||= {}).tcore = {
  icon: 'cog', subject: 'Engineering core', level: 'T Level', board: 'City & Guilds', code: '8730',
  papers: [
    { name: 'Paper 1', time: '2 h 30 min', marks: 100, share: '35%', covers: 'Outcomes 4 to 9: maths, science, materials, mechanical, electrical and mechatronics.' },
    { name: 'Paper 2', time: '2 h 30 min', marks: 100, share: '35%', covers: 'Outcomes 1 to 3 and 10 to 17: working in the industry, drawings, control, quality, safety and business.' },
    { name: 'Employer-set project', time: 'Set by your pathway', marks: 90, share: '30%', covers: 'See Design and Maintenance. The core is graded A* to E.' }],
  practice: [['Paper 1 practice: maths, science and circuits', ''], ['Paper 2 practice: industry, quality and safety', '']],
  first: ['tcore-8-1b', 'tcore-12-4'],
  // Official pages for one topic. We link to them and never copy them
  official: t => { const o = parseInt(t.ref), n = String(o).padStart(2, '0'), p = paper(o); return [
    [`City & Guilds teaching pack: ${t.section.title}`, 'Outcome ' + o + '. Downloads as a zip, so it’s easier on a computer', M + `cityandguilds-site/documents/t-levels/resources/8712-8713-8714-engineering-core-300-uko-${n}-zip.zip`],
    [`Paper ${p}, summer 2026`, 'This outcome is examined on Paper ' + p, PAPERS[p].past[0][1]], ['Mark scheme', 'Check your answers', PAPERS[p].past[0][2]]]; },
  guides: {
    papers: { text: '<p>Paper 1 comes with a formula sheet, and you can use a calculator. Do one section at a time to begin with, then a whole paper against the clock.</p>', past: [['Paper 1', PAPERS[1].past], ['Paper 2', PAPERS[2].past]], links: [
      ['Paper 1 formula sheet', 'You get this in the exam', SHEET], ['Exam guide', 'How the papers are built and marked', A + 'exam-guide-and-support/8730-em-t-level-exam-guide-v1-0-pdf.pdf'],
      ['Examiners’ report, summer 2026', 'What people got right and wrong', A + '2026_summer/8730-core-reports/8730-14-core-report---summer-2026-v1-0-pdf.pdf'],
      ['All core papers and reports', 'The full list on the City & Guilds site', 'https://www.cityandguilds.com/qualifications-and-apprenticeships/engineering/mechanical/8730-t-level-technical-qualification-in-engineering-and-manufacturing-core'],
      ['T Level resources page', 'Teaching packs, planners and sample textbook chapters', 'https://www.cityandguilds.com/tlevels/resources']] },
    long: { title: 'The 12-mark questions', small: 'How they’re marked and how to plan one', html: `<p class="lead">These are marked in four bands. More facts won’t lift you to the top band. Weighing things up will.</p><div class="papers"><div class="card"><h2>1 to 3</h2><p>Basic points, not much structure.</p></div><div class="card"><h2>4 to 6</h2><p>Some points are explained.</p></div><div class="card"><h2>7 to 9</h2><p>A range of points, analysed and in a clear order.</p></div><div class="card"><h2>10 to 12</h2><p>Detailed, tied to the situation, with a conclusion you can back up.</p></div></div><ol class="howto"><li><b>Pick out the situation.</b> Who, where, what’s being made or fixed? Use those details in every paragraph.</li><li><b>Plan three points,</b> each with a “because” and a “so”.</li><li><b>Give the other side.</b> Say what each choice costs, or when it wouldn’t work.</li><li><b>Finish with a decision.</b> Name your choice and the strongest reason for it.</li></ol>` },
    skills: { title: 'Units, prefixes and command words', small: 'Small things that lose marks', html: `<div class="split"><div class="card"><h2>Prefixes</h2><table><tr><th>Prefix</th><th>Means</th><th>Example</th></tr><tr><td>M, mega</td><td>× 1,000,000</td><td>2 MPa = 2,000,000 Pa</td></tr><tr><td>k, kilo</td><td>× 1,000</td><td>4.7 kΩ = 4,700 Ω</td></tr><tr><td>m, milli</td><td>÷ 1,000</td><td>5 mA = 0.005 A</td></tr><tr><td>µ, micro</td><td>÷ 1,000,000</td><td>10 µF = 0.00001 F</td></tr></table><p>Convert everything to base units before you use a formula.</p></div><div class="card"><h2>Command words</h2><table><tr><td><b>State</b></td><td>A short fact. No reason needed.</td></tr><tr><td><b>Describe</b></td><td>What it’s like, or what happens, in order.</td></tr><tr><td><b>Explain</b></td><td>A point, then why. Usually a mark for each.</td></tr><tr><td><b>Calculate</b></td><td>Show the formula, the numbers, the answer and the unit.</td></tr><tr><td><b>Discuss, evaluate</b></td><td>Both sides, then a decision you can back up.</td></tr></table></div></div>` } }
};
COURSES.tcore.list = `
# 1 Working in engineering and manufacturing
1.1 Design principles and methods
1.2 Maintenance, repair and installation
1.3 Manufacturing, processing and control
# 2 Past, present and future
2.1 Sectors of the industry
2.2 Advances that changed engineering
2.3 Innovation and emerging trends
# 3 Engineering representations
3.1 Drawings and what they tell you
3.2 Dimensions and tolerances
# 4 Essential mathematics
4.1a Arithmetic, standard form and ratio
4.1b Rearranging, simultaneous and quadratic equations
4.1c Indices and logarithms
4.1d Sequences and series
4.1e Matrices and determinants
4.1f Areas and volumes
4.1g Graphs and charts
4.1h Differentiation
4.1i Integration
4.1j Pythagoras, trigonometry and radians
4.1k Sine rule, cosine rule and trig graphs
4.1l Vectors and coordinates
4.1m Statistics and probability
4.2 Decimal, binary and hexadecimal
# 5 Essential science
5.1 Units of measurement
5.2 Vector and coordinate measuring systems
5.3 Scientific methods and research
5.4 Measuring equipment and techniques
5.5 Chemical composition and behaviour
5.6 Forces and motion
5.7 Fluid dynamics
5.8 Thermodynamics
# 6 Materials and their properties
6.1 Physical and mechanical properties
6.2 Types of material and their structure
6.3 How processing changes materials
6.4 Heat and surface treatments
6.5 Why materials fail, and how to stop it
6.6 Testing materials
# 7 Mechanical principles
7.1 Motion, mechanics and beams
7.2 Forces and energy
# 8 Electrical and electronic principles
8.1a Ohm’s law and power
8.1b Series, parallel and combined circuits
8.1c Kirchhoff’s laws
8.1d AC, DC and phasor diagrams
8.1e Protecting circuits
8.1f Semiconductors
8.1g Analogue and digital signals
# 9 Mechatronics
9.1 Parts of a mechatronic system
9.2 Programmable logic controllers
9.3 Hydraulics and pneumatics
# 10 Control systems
10.1 Control system theory
10.2 Sensors and actuators
# 11 Quality management
11.1 Standards, assurance and control
11.2 Standard operating procedures
# 12 Health and safety
12.1 Health and safety law
12.2 Why safe working matters
12.3 Who is responsible for safety
12.4 Risk assessment and controls
12.5 Safety in specific jobs
12.6 Environmental law and practice
# 13 Business, commercial and financial awareness
13.1 Commercial operations and markets
13.2 Business practices
13.3 Finance and economics
# 14 Professional responsibilities
14.1 Professional conduct
14.2 CPD and professional recognition
14.3 Human factors
# 15 Stock and asset management
15.1 Stock and inventory
15.2 Looking after assets
# 16 Continuous improvement
16.1 Continuous improvement in practice
# 17 Project management
17.1 Principles of project management
17.2 Roles in a project
17.3 Planning and controlling a project
`; }
