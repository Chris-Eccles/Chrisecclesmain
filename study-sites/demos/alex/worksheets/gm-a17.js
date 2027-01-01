/* WORKSHEET: Edexcel GCSE Maths A17, solving linear equations. Written for this site, not copied from past papers. */
(window.WORKSHEETS ||= {})['gm-a17'] = {
  minutes: 45,
  parts: [
    { name: 'Check', about: 'Quick questions on the basics. No notes.', questions: [
      { id: 'k1', type: 'sort', label: 'Sort it', ask: 'Which of these can you solve?', groups: ['Equation', 'Expression'], items: [['3x + 5', 1], ['3x + 5 = 20', 0], ['4 = y ÷ 2', 0], ['7 − 2y', 1], ['5(a + 1)', 1]], why: 'An equation has an equals sign, so you can solve it. An expression doesn’t.' },
      { id: 'k2', type: 'gaps', label: 'Fill the gaps', ask: 'Use four of the six words.', text: 'To solve 4x + 7 = 31, first {subtract} 7 from both sides, so 4x = {24}. Then {divide} both sides by 4, so x = {6}.', extra: ['38', 'add'], why: 'Undo the + 7 first, then the × 4. Check: 4 × 6 + 7 = 31.' },
      { id: 'k3', type: 'choice', label: 'Choose the best', ask: 'Which is a correct first step for 5(x − 2) = 35?', options: ['Subtract 2 from both sides', 'Divide both sides by 5', 'Add 2 to both sides', 'Multiply both sides by 5'], answer: 1, why: 'Dividing by 5 gives x − 2 = 7. You could also expand the bracket. The 2 is inside the bracket, so you can’t move it yet.' },
      { id: 'k4', type: 'choice', label: 'Links back', from: 'Negative numbers', ask: 'What is −3 − 5?', options: ['2', '−2', '8', '−8'], answer: 3, why: 'Start at −3 and go down 5 more, to −8.' }] },
    { name: 'Challenge', about: 'Equations, a graph and a mistake to fix.', questions: [
      { id: 'c1', type: 'number', label: 'Solve', marks: 2, ask: 'Solve 3x − 4 = 17.', unit: 'x', answer: 7, tolerance: 0, why: 'Add 4: 3x = 21. Divide by 3: x = 7.' },
      { id: 'c2', type: 'number', label: 'Solve', marks: 3, ask: 'Solve 2(3x + 1) = 26.', unit: 'x', answer: 4, tolerance: 0, why: 'Expand: 6x + 2 = 26. Subtract 2: 6x = 24. So x = 4.' },
      { id: 'c3', type: 'number', label: 'Solve', marks: 3, ask: 'Solve 7x − 5 = 3x + 19.', unit: 'x', answer: 6, tolerance: 0, why: 'Subtract 3x: 4x − 5 = 19. Add 5: 4x = 24. So x = 6.' },
      { id: 'c4', type: 'number', label: 'Solve', marks: 2, ask: 'Solve x/4 + 3 = 10.', unit: 'x', answer: 28, tolerance: 0, why: 'Subtract 3: x/4 = 7. Multiply by 4: x = 28.' },
      { id: 'c5', type: 'set', label: 'Read the graph', ask: 'This is the graph of y = 2x + 1.',
        graph: { x: 'x', y: 'y', dp: 0, points: [[0, 1], [1, 3], [2, 5], [3, 7], [4, 9], [5, 11]], xs: [0, 1, 2, 3, 4, 5], ys: [0, 3, 6, 9, 12] },
        parts: [
          { id: 'c5a', type: 'number', ask: 'What is y when x = 3?', unit: 'y', answer: 7, tolerance: .2, why: '2 × 3 + 1 = 7.' },
          { id: 'c5b', type: 'number', ask: 'Use the graph to solve 2x + 1 = 9.', unit: 'x', answer: 4, tolerance: .1, why: 'Go across from y = 9 to the line, then down to x = 4.' },
          { id: 'c5c', type: 'choice', ask: 'How would the graph show the solution of 2x + 1 = 5?', options: ['The y value where x is 5', 'The x value where y is 5', 'The point where the line starts', 'The steepness of the line'], answer: 1, why: 'The left side, 2x + 1, is y. So find where y is 5 and read off x.' }] },
      { id: 'c6', type: 'fix', label: 'Find it and fix it', ask: 'One line of this working is wrong. Tap it, then choose the fix.', bits: ['5x + 3 = 2x + 18', '3x + 3 = 18', '3x = 21'], wrong: 2, fixes: ['3x = 6', '3x = 54', '3x = 15'], answer: 2, why: 'Subtract 3 from both sides: 18 − 3 = 15. So x = 5.' }] },
    { name: 'Apply', about: 'Exam-style questions. Show your working as you would on the paper.', questions: [
      { id: 'a1', type: 'written', label: 'Exam question', ask: 'Solve 4(x + 3) = 2x + 26. Show your working.', lines: 5,
        points: [['Expands to 4x + 12', /4x\s*\+\s*12/, 'Did you expand the bracket to get 4x + 12?'], ['Collects terms to get 2x = 14', /2x\s*=\s*14/, 'Does your answer include 2x = 14?'], ['x = 7', /\bx\s*=\s*7/, 'Did you write x = 7?']],
        model: '4x + 12 = 2x + 26. Subtract 2x: 2x + 12 = 26. Subtract 12: 2x = 14. x = 7.',
        follow: { ask: 'Solve 3(x + 2) = x + 12. Write one step on each line.', points: ['Did you expand to 3x + 6?', 'Does your answer include x = 3?'] } },
      { id: 'a2', type: 'written', label: 'Exam question', ask: 'A rectangle is x cm wide and (2x + 3) cm long. Its perimeter is 36 cm. Work out the length.', lines: 6,
        points: [['An expression for the perimeter, such as 6x + 6', /6x\s*\+\s*6|2\(2x\s*\+\s*3\)\s*\+\s*2x/, 'Did you write the perimeter using x, such as 6x + 6?'], ['Makes it equal to 36', /=\s*36/, 'Did you make it equal to 36?'], ['x = 5', /\bx\s*=\s*5/, 'Does your answer include x = 5?'], ['Length is 13 cm', /13/, 'Did you go on to find the length, 13 cm?']],
        model: 'Perimeter = 2(2x + 3) + 2x = 6x + 6. 6x + 6 = 36. 6x = 30, so x = 5. Length = 2 × 5 + 3 = 13 cm.',
        follow: { ask: 'A square has sides of (x + 1) cm and a perimeter of 24 cm. Write an equation and find x.', points: ['Did you write 4(x + 1) = 24, or 4x + 4 = 24?', 'Does your answer include x = 5?'] } },
      { id: 'a3', type: 'written', label: 'Exam question', ask: 'Two angles on a straight line are (3x + 10)° and (2x + 20)°. Work out the bigger angle.', lines: 6,
        points: [['Uses angles on a straight line adding to 180°', /180/, 'Did you use 180°, for angles on a straight line?'], ['5x + 30 = 180', /5x\s*\+\s*30/, 'Does your answer include 5x + 30?'], ['x = 30', /\bx\s*=\s*30/, 'Did you write x = 30?'], ['The bigger angle is 100°', /100/, 'Did you work out both angles and choose 100°?']],
        model: 'Angles on a straight line add up to 180°. 3x + 10 + 2x + 20 = 180, so 5x + 30 = 180. 5x = 150 and x = 30. The angles are 100° and 80°, so the bigger one is 100°.',
        follow: { ask: 'The angles in a triangle are x°, 2x° and 60°. Write an equation and find x.', points: ['Did you make the three angles add up to 180?', 'Does your answer include x = 40?'] } },
      { id: 'a4', type: 'examiner', label: 'Be the examiner', ask: 'Mark this answer, then pick the two comments that explain your mark.', original: 'Solve 6x − 5 = 2x + 11.', of: 3,
        candidate: '8x = 16, so x = 2', scheme: ['Collects the x terms to get 4x', 'Collects the numbers to get 16', 'Gets x = 4'], mark: 1,
        comments: [['The numbers are collected correctly to make 16', 1], ['It should have divided 8 by 16', 0], ['It adds 2x when it should subtract it', 1], ['You can’t have x on both sides', 0]], why: 'One mark for the 16. The x terms should give 6x − 2x = 4x, so x = 4.' }] },
    { name: 'Create', about: 'Make something of your own.', questions: [
      { id: 'r1', type: 'written', label: 'Create', ask: 'Pick one.', lines: 7, choose: [
        { name: 'Write a puzzle', ask: 'Write a “think of a number” puzzle that makes an equation with x on both sides. Solve it too.', points: ['Did you write the puzzle in words?', 'Does your equation include x on both sides?', 'Did you solve it, showing each step?', 'Did you check your answer in the equation?'] },
        { name: 'Teach a friend', ask: 'Explain how to solve 5x − 2 = 3x + 8 to someone who missed the lesson.', points: ['Did you say why you do the same thing to both sides?', 'Did you deal with the x terms first?', 'Does your answer include x = 5?', 'Did you show how to check it?'] }], points: [0, 0, 0, 0] }] }]
};
