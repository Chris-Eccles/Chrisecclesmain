/* COURSE FILE. Written once, reused by every student on AQA GCSE Biology (8461). No football in here. */
(function (root) {
  const C = (ask, options, answer, why) => ({ type: 'choice', ask, options, answer, why });
  const N = (ask, unit, answer, why, tolerance) => ({ type: 'number', ask, unit, answer, why, tolerance });
  const O = (ask, options, answer, why) => ({ type: 'order', ask, options, answer, why });
  const course = {
    id: 'aqa-gcse-biology', name: 'AQA GCSE Biology (8461)',
    papers: [
      { name: 'Paper 1', topics: ['1', '2', '3', '4'], time: '1 h 45 min', marks: 100, share: '50%' },
      { name: 'Paper 2', topics: ['5', '6', '7'], time: '1 h 45 min', marks: 100, share: '50%' }],
    topics: [
      { id: '1', name: 'Cell biology', short: 'Cells', know: ['Animal cells have a nucleus, cytoplasm, cell membrane, mitochondria and ribosomes.', 'Magnification is image size divided by real size, with both in the same unit.', 'Osmosis is water moving from a dilute solution to a more concentrated one through a partially permeable membrane.'],
        questions: [
          C('In which part of a muscle cell does most aerobic respiration happen?', ['Nucleus', 'Ribosomes', 'Mitochondria', 'Cell membrane'], 2, 'Aerobic respiration takes place in mitochondria, so muscle cells are packed with them.'),
          N('A muscle cell is 0.06 mm wide. In a photo it measures 30 mm. What is the magnification?', 'times', 500, '30 ÷ 0.06 = 500, so the photo is 500 times bigger than the cell.'),
          C('Blood plasma becomes more dilute than the inside of the body’s cells. Which way does water move overall?', ['Into the cells', 'Out of the cells', 'It stops moving', 'Only into the nucleus'], 0, 'Water moves by osmosis from the more dilute side to the more concentrated side, so it enters the cells.')] },
      { id: '2', name: 'Organisation', short: 'Organs', know: ['The right side of the heart pumps blood to the lungs. The left side pumps it round the body.', 'Arteries have thick walls, veins have valves, and capillary walls are one cell thick.', 'Rate of blood flow is volume divided by time.'],
        questions: [
          C('Which blood vessel carries blood from the heart to the lungs?', ['Aorta', 'Pulmonary artery', 'Pulmonary vein', 'Vena cava'], 1, 'The pulmonary artery takes blood to the lungs. The pulmonary vein brings it back full of oxygen.'),
          N('4800 ml of blood flows through an artery in 4 minutes. What is the rate of blood flow?', 'ml per minute', 1200, '4800 ÷ 4 = 1200 ml per minute.'),
          C('Why does it help that capillary walls are only one cell thick?', ['They can hold more pressure', 'They stop blood flowing backwards', 'They make red blood cells', 'Substances have a short distance to diffuse'], 3, 'A thin wall means a short diffusion distance, so oxygen and glucose reach the cells quickly.')] },
      { id: '3', name: 'Infection and response', short: 'Infection', know: ['Skin, mucus, cilia and stomach acid are the body’s first defences.', 'White blood cells engulf pathogens, make antibodies and make antitoxins.', 'Antibiotics kill bacteria. They do not kill viruses.'],
        questions: [
          C('A white blood cell surrounds a bacterium and digests it. What is this called?', ['Phagocytosis', 'Vaccination', 'Osmosis', 'Mitosis'], 0, 'Phagocytes engulf and digest pathogens. That is phagocytosis.'),
          C('What does a vaccine do?', ['Kills every pathogen in the body', 'Adds red blood cells', 'Makes white blood cells produce antibodies', 'Blocks the airways to viruses'], 2, 'A vaccine holds a small amount of dead or inactive pathogen. White blood cells respond by making antibodies, and respond faster next time.'),
          C('Someone has flu. Why won’t antibiotics cure it?', ['Flu is caused by a fungus', 'Flu is caused by a virus', 'The dose is always too small', 'Antibiotics only treat pain'], 1, 'Flu is caused by a virus, and antibiotics cannot kill viruses.')] },
      { id: '4', name: 'Bioenergetics', short: 'Energy', know: ['Aerobic respiration: glucose + oxygen → carbon dioxide + water.', 'Anaerobic respiration in muscles: glucose → lactic acid. It transfers much less energy.', 'In exercise, heart rate, breathing rate and breath volume all go up.'],
        questions: [
          C('Muscles are short of oxygen and respire anaerobically. What do they make?', ['Oxygen', 'Ethanol and carbon dioxide', 'Glucose', 'Lactic acid'], 3, 'In muscles, anaerobic respiration turns glucose into lactic acid. Ethanol is made by yeast and plant cells.'),
          N('Heart rate goes from 70 to 154 beats per minute. What is the percentage increase?', '%', 120, 'The rise is 154 − 70 = 84. Then 84 ÷ 70 × 100 = 120%.'),
          C('Why does heavy breathing carry on after hard exercise stops?', ['Extra oxygen is needed to deal with lactic acid', 'The lungs have filled with water', 'Muscles have stopped respiring', 'Carbon dioxide is needed for energy'], 0, 'The body has an oxygen debt. Extra oxygen is needed to react with the lactic acid and remove it.')] },
      { id: '5', name: 'Homeostasis and response', short: 'Control', know: ['Homeostasis keeps conditions inside the body steady, such as temperature, blood glucose and water.', 'Reflex actions are automatic and fast because they do not involve the conscious part of the brain.', 'When you are too hot, you sweat and blood vessels near the skin dilate.'],
        questions: [
          O('Put the reflex arc in order, starting where the stimulus is detected.', ['Motor neurone', 'Receptor', 'Effector', 'Sensory neurone', 'Relay neurone'], [1, 3, 4, 0, 2], 'Receptor, sensory neurone, relay neurone, motor neurone, effector.'),
          N('A student’s reaction times are 0.24 s, 0.26 s, 0.52 s and 0.25 s. Leave out the anomaly. What is the mean?', 's', 0.25, '0.52 s is the anomaly. (0.24 + 0.26 + 0.25) ÷ 3 = 0.25 s.', 0.001),
          C('Body temperature rises during exercise. What helps cool the body?', ['Shivering', 'Blood vessels near the skin constrict', 'Blood vessels near the skin dilate', 'Less sweat is made'], 2, 'Dilated vessels bring more warm blood near the skin, so more energy is transferred to the surroundings.')] },
      { id: '6', name: 'Inheritance, variation and evolution', short: 'Genes', know: ['Body cells have 46 chromosomes in 23 pairs. Egg and sperm cells have half as many.', 'A dominant allele shows with one copy. A recessive allele needs two.', 'Variation comes from genes, the environment, or both together.'],
        questions: [
          C('How many chromosomes are in a human sperm cell?', ['46', '23', '92', '2'], 1, 'Gametes are made by meiosis, which halves the number from 46 to 23.'),
          N('Polydactyly (extra fingers or toes) is caused by a dominant allele, P. One parent is Pp and the other is pp. What is the percentage chance that a child has it?', '%', 50, 'Pp × pp gives Pp, Pp, pp, pp. Two out of four is 50%.'),
          C('What decides how fast someone can sprint?', ['Only their genes', 'Only their training', 'Neither', 'Their genes and their environment'], 3, 'Genes affect things like muscle and height. Training and diet are environment. Both matter.')] },
      { id: '7', name: 'Ecology', short: 'Ecology', know: ['Producers, such as grass, start every food chain by making glucose in photosynthesis.', 'Quadrats are placed at random so the sample is fair.', 'Estimated population is mean per m² multiplied by the total area in m².'],
        questions: [
          C('Why should quadrats be placed at random?', ['To avoid bias', 'To save time', 'To find the most plants', 'To protect the grass'], 0, 'If you choose the spots, you might pick the flowery ones. Random placing avoids that bias.'),
          N('Ten 1 m² quadrats contain 24 daisies in total. The field is 5000 m². Estimate the number of daisies.', 'daisies', 12000, 'The mean is 24 ÷ 10 = 2.4 per m². Then 2.4 × 5000 = 12 000.'),
          C('What is grass called in a food chain?', ['Primary consumer', 'Decomposer', 'Producer', 'Predator'], 2, 'Grass makes its own food by photosynthesis, so it is a producer.')] }]
  };
  root.COURSE = course; if (typeof module !== 'undefined') module.exports = course;
})(typeof window !== 'undefined' ? window : globalThis);
