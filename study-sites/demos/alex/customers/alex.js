/* CUSTOMER FILE for the public demo. Alex is invented. */
(window.CUSTOMERS ||= {}).alex = {
  id: 'alex', name: 'Alex', site: 'Alex’s Flight Deck', headline: 'Maths and engineering, planned to exam day.',
  look: 'flight', colour: '#f9a45c', pictures: 'yard',
  subjects: ['gm', 'tcore', 'tdes'],
  tier: 'F',
  core: '2027',
  days: [], sample: {},
  study: { Mon: ['tcore'], Tue: ['gm'], Wed: [], Thu: ['gm', 'tcore'], Fri: [], Sat: ['tdes'], Sun: ['gm'] },
  words: {                                                // questions retold in space. The numbers and answers never change
    'gm-r9': { c3: 'After 20% off, a model starship kit costs £52. What did it cost before?', c4: 'The graph shows how much electricity a space station’s workshop used each month.', a5: 'A fuel tank gets bigger. Mark this answer, then pick the two comments that explain your mark.' },
    'tcore-8-1b': { a1: 'Three warning lamps on a cockpit panel can be wired in series or in parallel. Explain what happens to the other lamps if one fails, for each type of circuit.' },
    'tcore-12-4': { c3: 'A spacecraft assembly hall recorded near misses each month. A new guard was fitted at the end of month 3.' } },
  lessonWords: {                                          // "Explain it another way", told with ships and stations
    'gm-r9': { other: { l1: 'A ship leaves with a full tank, 100%. Strap on an extra tank a fifth of the size and you have 120%, or 1.2 tanks.', l3: 'Losing 5 crew matters a lot on a 10-person shuttle and hardly at all on a 500-person station. Dividing by the original shows how big the change really is.' } },
    'gm-a17': { other: { l3: 'Two cargo ships balance. One carries five x and the other carries three. Unload three x from each and they still balance, with x left on one ship only.' } },
    'tcore-8-1b': { other: { l2: 'Think of one corridor on a ship with two narrow hatches, one after the other. The whole crew has to squeeze through both, so each hatch slows things down.', l3: 'Open a second hatch next to the first and the crew gets out faster, even if it’s a narrow one. More ways through means less resistance.' } },
    'tcore-12-4': { other: { l1: 'An asteroid is a hazard. If it’s a million miles away, the risk is tiny. If you’re flying straight at it, the risk is high. Same asteroid.', l3: 'There’s a hole in the hangar floor. Fill it in. Or use another hangar. Or put a fence round it. Or put up a sign. Or hand out helmets.' } } }
};
