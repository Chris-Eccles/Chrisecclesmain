/* COURSE FILE: Pearson Edexcel GCSE (9-1) Mathematics (1MA1). Written once, reused by every customer who takes it.
   Lines starting # are sections. Every other line is one topic. [H] = Higher tier only. References are the specification's own. Close ones are taught together. */
(window.COURSES ||= {}).gm = {
  icon: 'calc', subject: 'Maths', level: 'GCSE', board: 'Edexcel', code: '1MA1', tiers: true,
  papers: [
    { name: 'Paper 1', time: '1 h 30 min', marks: 80, share: '33⅓%', covers: 'No calculator. Any topic can come up.' },
    { name: 'Paper 2', time: '1 h 30 min', marks: 80, share: '33⅓%', covers: 'Calculator. Any topic can come up.' },
    { name: 'Paper 3', time: '1 h 30 min', marks: 80, share: '33⅓%', covers: 'Calculator. Any topic can come up.' }],
  examNote: 'All three papers have to be at the same tier. Every paper comes with a formulae sheet in 2027.',
  practice: [['Past paper practice, no calculator', '2027-05-14'], ['Past paper practice with a calculator', '2027-06-14']],
  first: ['gm-r9', 'gm-a17'],
  guides: {
    papers: { links: [
      ['Edexcel GCSE Maths page', 'The specification, and the way in to past papers', 'https://qualifications.pearson.com/en/qualifications/edexcel-gcses/mathematics-2015.html'],
      ['Foundation formulae sheet', 'The 2026 sheet, to practise with', 'https://qualifications.pearson.com/content/dam/pdf/GCSE/mathematics/2015/exam-materials/2026-exam-aid-foundation.pdf']],
      text: '<p>Do Paper 1 without a calculator and Papers 2 and 3 with one. Mark it with the mark scheme, then put your score on the topics you dropped marks on.</p>' },
    skills: { title: 'What you’re given and what to learn', small: 'The formulae sheet, and what isn’t on it', html: `<div class="split"><div class="card"><h2>On the sheet</h2><ul class="ticks"><li>Area of a trapezium</li><li>Volume of a prism</li><li>Area and circumference of a circle</li><li>Pythagoras’ theorem</li><li>Sin, cos and tan in a right-angled triangle</li><li>Compound interest</li><li>P(A or B)</li></ul></div><div class="card"><h2>Learn these</h2><ul class="ticks"><li>Area of a triangle: half of base times height</li><li>Speed = distance ÷ time</li><li>Density = mass ÷ volume</li><li>Percentage change = change ÷ original × 100</li><li>Angles in a triangle add up to 180°, in a quadrilateral 360°</li><li>Straight lines: y = mx + c</li><li>Exact values of sin, cos and tan for 0°, 30°, 45°, 60° and 90°</li></ul></div></div>` },
    long: { title: 'Getting every mark', small: 'Method marks, units and checking', html: `<ol class="howto"><li><b>Write the calculation, then the answer.</b> A right method can earn marks even if the last number is wrong.</li><li><b>Underline what’s being asked.</b> “How much more” and “how much” need different answers.</li><li><b>Keep your calculator’s full number.</b> Round once, at the end, and only as far as you’re told.</li><li><b>Check it makes sense.</b> A sale price should be lower. A person isn’t 17 metres tall.</li><li><b>Finish with a sentence</b> when the question says decide, show or explain. The numbers alone don’t answer it.</li><li><b>Never leave a gap.</b> There’s no penalty for a wrong try.</li></ol>` } }
};
COURSES.gm.list = `
# 1 Number
N1 Ordering numbers
N2 The four operations
N3 Order of operations and inverses
N4 Factors, multiples and primes
N5 Listing outcomes in order
N6,N7 Powers, roots and index laws
N8 Exact answers with fractions and π
N9 Standard form
N10 Fractions and decimals
N11 Fractions in ratio problems
N12 Fractions and percentages of amounts
N13 Units and compound measures
N14 Estimating
N15,N16 Rounding and error intervals
# 2 Algebra
A1,A3 Algebra notation and words
A2 Substituting into formulae
A4 Expanding, factorising and simplifying
A5 Rearranging formulae
A6 Equations, identities and arguments
A7 Function machines
A8 Coordinates
A9,A10 Straight-line graphs
A11 Quadratic graphs
A12 Recognising graphs
A13 Moving and reflecting graphs [H]
A14 Real-life graphs
A15 Gradients and areas under graphs [H]
A16 Equation of a circle [H]
A17 Solving linear equations
A18 Solving quadratic equations
A19 Simultaneous equations
A20 Iteration [H]
A21 Writing your own equations
A22 Inequalities
A23 Making sequences
A24 Special sequences
A25 The nth term
# 3 Ratio, proportion and rates of change
R1 Converting units
R2 Scale drawings and maps
R3 One number as a fraction of another
R4 Writing and simplifying ratios
R5 Sharing in a ratio
R6 Ratios as fractions
R7,R8 Proportion
R9 Percentages and percentage change
R10 Direct and inverse proportion
R11 Speed, density and pressure
R12 Comparing lengths, areas and volumes
R13,R14 Proportion equations and graphs
R15 Rates of change at a point [H]
R16 Growth, decay and compound interest
# 4 Geometry and measures
G1 Shape words and diagrams
G2 Constructions and loci
G3 Angle rules
G4 Triangles and quadrilaterals
G5 Congruent triangles
G6 Using angle facts to explain
G7 Transformations
G8 Combining transformations [H]
G9 Parts of a circle
G10 Circle theorems [H]
G11 Shapes on a grid
G12 3D shapes
G13 Plans and elevations
G14,G15 Measuring, maps and bearings
G16 Area, and volume of prisms
G17 Circles, spheres, cones and pyramids
G18 Arcs and sectors
G19 Similar shapes
G20 Pythagoras and trigonometry
G21 Exact trig values
G22 Sine and cosine rules [H]
G23 Area of a triangle using sine [H]
G24,G25 Vectors
# 5 Probability
P1 Frequency trees and tables
P2 Fairness and expected results
P3 Relative frequency
P4 Probabilities that add up to 1
P5 Sample size
P6,P7 Listing outcomes and Venn diagrams
P8 Tree diagrams
P9 Conditional probability [H]
# 6 Statistics
S1 Samples
S2 Charts and tables
S3 Histograms and cumulative frequency [H]
S4,S5 Averages and range
S6 Scatter graphs
`;
