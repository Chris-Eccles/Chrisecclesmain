/* The lessons in this demo. Marks and minutes for each worksheet. */
{ const R = {
  'gm-a17': [44, 45],
  'gm-r9': [47, 45],
  'gm-g20': [39, 45],
  'gm-p8': [38, 45],
  'tcore-7-1': [42, 45],
  'tcore-8-1b': [45, 45],
  'tcore-12-4': [43, 45],
  'tdes-1-6': [43, 45],
 };
window.LESSONS = {}; window.WORKSHEETS ||= {}; for (const id in R) { LESSONS[id] = 'lesson/lesson.html'; WORKSHEETS[id] ||= { marks: R[id][0], minutes: R[id][1] }; } }
