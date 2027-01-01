/* PICTURE SETS. One per interest. "yard" is one connected world: a shipyard, its ships, robots and crew.
   Original designs, rendered for this site with render-scripts/yard.py. */
window.PICTURES = { yard: { name: 'The yard', wide: 'yard-ice', tall: 'yard-ice-tall', alt: 'A mechanic in an orange coat and a small tracked robot beside a parked ship in the snow, with a low sun behind',
  set: ['puck', 'crawler', 'pad', 'bot', 'hangar', 'tug', 'tools', 'walker', 'ice', 'core', 'carrier', 'crystal', 'orbit'].map(x => 'yard-' + x), focus: '50% 60%', lift: '0px',
  // Drawings of one thing. parts: [point x, point y on the picture, label x, label y on the sheet, words], both 1050 by 700
  objects: {
    'yard-puck': { name: 'Star chart', parts: [[700, 250, 800, 150, 'Hologram'], [240, 560, 250, 420, 'Projector']] },
    'yard-crawler': { name: 'Cargo crawler', parts: [[534, 560, 300, 580, 'Tracks'], [875, 298, 860, 130, 'Cab']] },
    'yard-pad': { name: 'Datapad', parts: [[534, 280, 330, 190, 'Readings'], [458, 564, 330, 440, 'Dial'], [648, 35, 730, 130, 'Aerial']] },
    'yard-bot': { name: 'Repair robot', parts: [[696, 93, 770, 200, 'Cameras'], [443, 184, 350, 140, 'Arm joint'], [420, 604, 300, 420, 'Tracks']] },
    'yard-tug': { name: 'Yard tug', parts: [[210, 420, 250, 550, 'Engine'], [700, 289, 760, 130, 'Cockpit'], [997, 451, 800, 530, 'Lights']] },
    'yard-tools': { name: 'Tool kit', parts: [[394, 324, 330, 400, 'Spanner'], [686, 376, 760, 440, 'Torque driver']] },
    'yard-walker': { name: 'Crane walker', parts: [[683, 114, 440, 120, 'Crane'], [656, 262, 790, 340, 'Cab'], [201, 385, 215, 240, 'Leg']] },
    'yard-core': { name: 'Data core', parts: [[520, 52, 690, 100, 'Beacon'], [563, 320, 780, 250, 'Status light'], [481, 411, 290, 330, 'Power line']] },
    'yard-carrier': { name: 'Heavy carrier', parts: [[184, 175, 330, 110, 'Bridge'], [420, 280, 560, 150, 'Cargo deck'], [840, 455, 640, 520, 'Docking arms']] },
    'yard-crystal': { name: 'Crystal samples', parts: [[525, 180, 690, 110, 'Sample'], [330, 590, 270, 440, 'Test stand']] }
  } } };
