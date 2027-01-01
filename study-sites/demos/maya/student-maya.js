/* STUDENT FILE. This is what changes for each customer: name, course, colours, interest, wording and pictures. */
(function (root) {
  const student = {
    id: 'maya', name: 'Maya', course: 'aqa-gcse-biology', design: 'table-football',
    colours: { main: '#ff5a26', second: '#c4b1ff', ink: '#1b1130', ground: '#16884a', spark: '#ffe04a' },
    passMark: 2, startAt: '5',
    // Made-up progress, so the demo opens part way through a season
    startingProgress: { 1: { now: [true, true, true], done: true, best: [3, 0] }, 2: { now: [true, false, true], done: true, best: [2, 1] }, 4: { now: [true, true, true], done: true, best: [3, 0] } },
    topics: {
      1: { look: { role: 'Goalkeeper', event: 'The save' }, story: 'A save starts inside muscle cells. Thousands of them shorten together to throw a keeper across the goal, and every one needs energy to do it.', ask: ['A keeper dives. In which part of each muscle cell does most aerobic respiration happen?', , 'After the match Maya drinks a lot of plain water, and blood plasma becomes more dilute than the inside of the cells. Which way does water move overall?'] },
      2: { look: { role: 'Right back', event: 'The overlap' }, story: 'Up the wing, back again, all match. A full back can only keep that up because the heart, lungs and blood vessels work together as one system.', ask: [, 'Mid-match, 4800 ml of blood flows through an artery in 4 minutes. What is the rate of blood flow?'] },
      3: { look: { role: 'Left back', event: 'The defence' }, story: 'Your body defends like a good back line. Skin and mucus stop most attackers early, and white blood cells deal with whatever gets through.', ask: [, , 'Half the team has flu. Why won’t antibiotics cure it?'] },
      4: { look: { role: 'Holding midfield', event: 'The last ten minutes' }, story: 'Heavy legs in the 80th minute are chemistry. When oxygen can’t reach the muscles fast enough, they switch to a quicker, less efficient way to release energy.', ask: ['It’s the last sprint of the match and Maya’s muscles are short of oxygen. What do they make?', 'Maya’s heart rate goes from 70 beats per minute on the bench to 154 on the pitch. What is the percentage increase?', 'The whistle has gone. Why does Maya keep breathing hard?'] },
      5: { look: { role: 'Centre back', event: 'The interception' }, story: 'To cut out a pass you have to see it, decide and move. All of that happens in about a quarter of a second, and you can measure yours below.', ask: [, 'Maya’s times in the interception drill are 0.24 s, 0.26 s, 0.52 s and 0.25 s. Leave out the anomaly. What is the mean?', 'Maya’s body temperature rises during a match. What helps cool it down?'] },
      6: { look: { role: 'Attacking midfield', event: 'The family trait' }, story: 'Some of what makes a player is passed down and some is practised. Telling the two apart is most of this topic.', ask: [, 'A keeper has an extra finger. Polydactyly is caused by a dominant allele, P. The keeper is Pp and the other parent is pp. What is the percentage chance that their child has it?', 'What decides how fast a winger can sprint?'] },
      7: { look: { role: 'Striker', event: 'The pitch itself' }, story: 'A grass pitch is a habitat. There are producers under your boots, consumers in the soil, and daisies the groundskeeper would rather you didn’t count.', ask: ['You’re counting daisies on a pitch. Why should the quadrats be placed at random?', 'Ten 1 m² quadrats contain 24 daisies in total. The pitch is 5000 m². Estimate the number of daisies.', 'What is the grass on the pitch called in a food chain?'] }
    }
  };
  root.STUDENT = student; if (typeof module !== 'undefined') module.exports = student;
})(typeof window !== 'undefined' ? window : globalThis);
