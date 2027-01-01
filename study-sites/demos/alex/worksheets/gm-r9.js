/* WORKSHEET: Edexcel GCSE Maths R9, percentages and percentage change. Written for this site, not copied from past papers. */
(window.WORKSHEETS ||= {})['gm-r9'] = {
  minutes: 45,
  parts: [
    { name: 'Check', about: 'Quick questions on the basics. No notes.', questions: [
      { id: 'k1', type: 'sort', label: 'Sort it', ask: 'Does each multiplier make an amount bigger or smaller?', groups: ['Increase', 'Decrease'], items: [['× 1.2', 0], ['× 0.8', 1], ['× 1.05', 0], ['× 0.65', 1], ['× 0.97', 1], ['× 1.175', 0]], why: 'More than 1 is an increase. Less than 1 is a decrease. × 0.97 takes off 3%.' },
      { id: 'k2', type: 'gaps', label: 'Fill the gaps', ask: 'Use four of the six words.', text: 'To find a percentage change, divide the {change} by the {original} amount, then multiply by {100}. The multiplier for an 8% increase is {1.08}.', extra: ['1.8', 'new'], why: 'Always divide by the original amount. An 8% increase leaves you with 108%, which is 1.08.' },
      { id: 'k3', type: 'choice', label: 'Choose the best', ask: 'Which calculation reduces £60 by 15%?', options: ['60 × 0.15', '60 × 1.15', '60 × 0.85', '60 − 15'], answer: 2, why: 'Taking off 15% leaves 85%, so multiply by 0.85. 60 × 0.15 only finds the part you take off.' },
      { id: 'k4', type: 'choice', label: 'Links back', from: 'Fractions', ask: 'What is 35% as a fraction in its simplest form?', options: ['7/20', '35/10', '3/5', '7/10'], answer: 0, why: '35% is 35/100. Divide the top and bottom by 5 to get 7/20.' }] },
    { name: 'Challenge', about: 'Numbers, graphs and mistakes to fix.', questions: [
      { id: 'c1', type: 'number', label: 'Calculate', marks: 2, ask: 'Increase £240 by 15%.', unit: 'pounds', answer: 276, tolerance: .001, why: '240 × 1.15 = 276.' },
      { id: 'c2', type: 'number', label: 'Calculate', marks: 2, ask: 'A price drops from £80 to £68. What is the percentage decrease?', unit: '%', answer: 15, tolerance: .001, why: 'The change is £12. 12 ÷ 80 × 100 = 15%.' },
      { id: 'c3', type: 'number', label: 'Calculate', marks: 3, ask: 'After 20% off, a drill costs £52. What did it cost before?', unit: 'pounds', answer: 65, tolerance: .001, why: '£52 is 80% of the first price. 52 ÷ 0.8 = 65.' },
      { id: 'c4', type: 'set', label: 'Read the graph', ask: 'The graph shows how much electricity a workshop used each month.', note: 'Results made up for this question.',
        graph: { x: 'Month', y: 'Electricity (kWh)', dp: 0, points: [[1, 400], [2, 360], [3, 420], [4, 300], [5, 330]], xs: [1, 2, 3, 4, 5], ys: [250, 300, 350, 400, 450] },
        parts: [
          { id: 'c4a', type: 'number', ask: 'How much was used in month 3?', unit: 'kWh', answer: 420, tolerance: 5, why: 'Go up from month 3 to the line, then across. It’s just under halfway between 400 and 450.' },
          { id: 'c4b', type: 'number', ask: 'What was the percentage decrease from month 1 to month 2?', unit: '%', answer: 10, tolerance: .01, why: 'It fell by 40. 40 ÷ 400 × 100 = 10%.' },
          { id: 'c4c', type: 'choice', ask: 'Between which months was the biggest percentage fall?', options: ['1 and 2', '2 and 3', '3 and 4', '4 and 5'], answer: 2, why: 'It fell from 420 to 300, which is about 29%.' },
          { id: 'c4d', type: 'choice', ask: 'What happened from month 4 to month 5?', options: ['Down 10%', 'Up 30%', 'Up 9%', 'Up 10%'], answer: 3, why: 'It went up by 30. 30 ÷ 300 × 100 = 10%.' }] },
      { id: 'c5', type: 'fix', label: 'Find it and fix it', ask: 'One part of this is wrong. Tap it, then choose the fix.', bits: ['To increase £60 by 5%,', 'multiply by', '1.5', 'to get the new price'], wrong: 2, fixes: ['1.05', '0.05', '0.95'], answer: 0, why: '1.5 would add 50%. A 5% increase leaves 105%, which is 1.05.' },
      { id: 'c6', type: 'fix', label: 'Find it and fix it', ask: 'A price goes up from £50 to £60. One step is wrong. Tap it, then choose the fix.', bits: ['The change is £10,', 'so divide 10 by 60', 'and multiply by 100'], wrong: 1, fixes: ['so divide 60 by 10', 'so divide 10 by 50', 'so divide 50 by 60'], answer: 1, why: 'Divide by the original price, £50. The increase is 20%.' }] },
    { name: 'Apply', about: 'Exam-style questions. Show your working as you would on the paper.', questions: [
      { id: 'a1', type: 'written', label: 'Exam question', ask: 'Shop A sells a laptop for £450 plus 20% VAT. Shop B sells the same laptop for £530, with VAT included. Which shop is cheaper, and by how much?', lines: 5,
        points: [['A method for adding 20%, such as × 1.2', /1\.2|0\.2|20\s*%/, 'Did you write a method for adding 20%, such as × 1.2?'], ['£540 for shop A', /540/, 'Does your answer include £540 for shop A?'], ['Shop B, by £10', /\bB\b[^.]*10|10[^.]*\bB\b/, 'Did you say that shop B is cheaper, and by £10?']],
        model: 'Shop A: 450 × 1.2 = £540. Shop B is £530. 540 − 530 = 10. Shop B is cheaper by £10.',
        follow: { ask: 'A phone costs £300 plus 20% VAT. Write the working and the full price.', points: ['Did you write a method for adding 20%?', 'Does your answer include £360?'] } },
      { id: 'a2', type: 'written', label: 'Exam question', ask: 'An apprentice’s pay goes up from £12.00 to £12.90 an hour. Work out the percentage increase.', lines: 4,
        points: [['Finds the change, 0.90', /0?\.90?\b|90p/, 'Did you write the change, 0.90?'], ['Divides by the original, 12', /(÷|\/|divided by)\s*£?12/, 'Did you divide by 12, the original pay?'], ['7.5%', /7\.5/, 'Does your answer include 7.5%?']],
        model: '12.90 − 12.00 = 0.90. 0.90 ÷ 12 × 100 = 7.5%.',
        follow: { ask: 'A height goes from 160 cm to 168 cm. Write the fraction you’d use, then the percentage increase.', points: ['Did you put 8 over 160?', 'Does your answer include 5%?'] } },
      { id: 'a3', type: 'written', label: 'Exam question', ask: '£800 is invested for 4 years at 3% simple interest a year. Work out the total at the end.', lines: 4,
        points: [['Interest for one year is £24', /24/, 'Does your answer include £24 for one year’s interest?'], ['Interest for four years is £96', /96/, 'Did you multiply by 4 to get £96?'], ['Total of £896', /896/, 'Does your answer include the total, £896?']],
        model: '3% of 800 = £24 a year. 24 × 4 = £96. 800 + 96 = £896.',
        follow: { ask: '£500 is invested for 2 years at 4% simple interest. Write each step to the total.', points: ['Did you find £20 for one year?', 'Did you add the interest to £500 to get £540?'] } },
      { id: 'a4', type: 'written', label: 'Exam question', ask: 'In a sale, everything is reduced by 30%. A jacket is £84 in the sale. Jo says, “Add 30% back on, so it was £109.20.” Explain why Jo is wrong and work out the original price.', lines: 6,
        points: [['The 30% was taken from the original price, not the sale price', /original/i, 'Did you say that the 30% came off the original price, not the sale price?'], ['The sale price is 70% of the original', /70\s*%|0\.7/, 'Does your answer include that the sale price is 70% of the original?'], ['84 ÷ 0.7', /84\s*(÷|\/|divided by)\s*(0?\.70?|70)/, 'Did you write 84 ÷ 0.7?'], ['£120', /120/, 'Does your answer include £120?']],
        model: 'The 30% was taken off the original price, so adding 30% of the sale price doesn’t undo it. The sale price is 70% of the original. 84 ÷ 0.7 = £120.',
        follow: { ask: 'A price after 10% off is £45. Write what percentage £45 is, then find the original.', points: ['Did you say that £45 is 90% of the original?', 'Does your answer include £50?'] } },
      { id: 'a5', type: 'examiner', label: 'Be the examiner', ask: 'Mark this answer, then pick the two comments that explain your mark.', original: 'A tank holds 40 litres. A bigger one holds 52 litres. Work out the percentage increase.', of: 3,
        candidate: '52 − 40 = 12. 12 ÷ 52 × 100 = 23.1%', scheme: ['Finds the change, 12', 'Divides the change by 40', 'Gets 30%'], mark: 1,
        comments: [['The change is right, so it earns a mark', 1], ['It should have added 40 and 52', 0], ['It divides by the new amount instead of the original', 1], ['It didn’t need to multiply by 100', 0]], why: 'One mark for the 12. Dividing by 52 loses the other two. It should be 12 ÷ 40 × 100 = 30%.' }] },
    { name: 'Create', about: 'Make something of your own.', questions: [
      { id: 'r1', type: 'written', label: 'Create', ask: 'Pick one.', lines: 7, choose: [
        { name: 'Write an exam question', ask: 'Write a 3-mark question about finding an original price, with its mark scheme.', points: ['Did you give the price after the change, and not the original?', 'Does your mark scheme include three separate marks?', 'Did you work it out yourself to check it?', 'Does your answer come out as a sensible price?'] },
        { name: 'Teach a friend', ask: 'Explain why 20% off followed by 20% more doesn’t get you back to the start. Use a real price.', points: ['Did you pick a starting price?', 'Did you show the price after 20% off?', 'Did you show the price after adding 20%?', 'Did you say why the two 20%s are different amounts?'] }], points: [0, 0, 0, 0] }] }]
};
