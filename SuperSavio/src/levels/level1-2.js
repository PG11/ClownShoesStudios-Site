// LEVEL 1-2: RODEO SHOWDOWN  (World 1: Honky-Tonk Plains, boss level)
//
// Over the canyon on a string of runaway wagons, then into the rodeo ring: the
// last 30 columns (one screen). There's not much room to dodge Big Red, just a
// turning wagon wheel in the middle, and it always brings you back down to his
// level. When you walk in, the gate (the ring's first column) shuts and Buckshot
// Boone and Big Red come for you. Beat him to win back the Cap of Rock. Same legend as level 1-1, plus:
//   B  the boss (Buckshot Boone on Big Red)

export default {
  id: '1-2',
  title: 'RODEO SHOWDOWN',
  world: 'HONKY-TONK PLAINS',
  music: 'level',
  artefact: 'cap',
  arenaBackground: 'rodeo', // the crowd appears in a flash when the gate shuts
  chunks: [
    // --- The trail to the rodeo, and the double jump boots
    [
      '',
      '',
      '',
      '',
      '........=2=',
      '',
      '',
      '',
      '..P..s.......ff..............w..',
      '####################################',
    ],
    // --- Runaway wagons over the canyon
    {
      rows: [
        '........o....o...o....o..o',
        '',
        '',
        '',
        '..s...............................f',
        '#####........................#########',
      ],
      things: [
        { t: 'move', x: 5, y: 12, w: 3, dx: 6, time: 5 },
        { t: 'crumble', x: 16, y: 11, w: 2 },
        { t: 'crumble', x: 20, y: 11, w: 2 },
        { t: 'move', x: 23, y: 12, w: 3, dx: 3, time: 4, phase: 0.5 },
      ],
    },
    // --- Checkpoint outside the ring. Still got the boots? An extra life up high
    [
      '..oLo',
      '.-----',
      '',
      '',
      '...............3',
      '',
      '',
      '',
      '..C........s..ff',
      '####################',
    ],
    // --- The rodeo ring
    {
      rows: [
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.............................#',
        '.f........................B.f#',
        '##############################',
      ],
      things: [{ t: 'wheel', x: 14.5, y: 8.5, r: 4, n: 4, w: 3, time: 14 }],
    },
  ],
};
