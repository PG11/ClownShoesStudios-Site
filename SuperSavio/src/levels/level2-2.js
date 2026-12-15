// LEVEL 2-2: THE CLOCKWORK CLUB  (World 2: Smoky Lounge City, boss level)
//
// In through the workings of the great clock to where Maestro Mechano, the
// piano robot bandleader, guards the Amp of Power. His stage (the last 30
// columns) has a giant keyboard for a floor: keys light up, then blast
// whoever's standing on them. Two lifts run up and down to get you off it.
//   B  the boss (Maestro Mechano)

export default {
  id: '2-2',
  title: 'THE CLOCKWORK CLUB',
  world: 'SMOKY LOUNGE CITY',
  theme: 'jazz',
  background: 'club',
  music: 'jazz',
  boss: 'pianobot',
  bossMusic: 'jazzboss',
  artefact: 'amp',
  chunks: [
    // --- The back door, with steam pipes
    [
      '',
      '',
      '',
      '',
      '........=2=',
      '',
      '',
      '',
      '..P..........u...u............V',
      '####################################',
    ],
    // --- Up through the clockwork: a lift, a gear, and a lift back down
    {
      rows: [
        '................oooo',
        '',
        '...........##',
        '...........##',
        '...........##',
        '...........##',
        '...........##',
        '...........##..............##',
        '...........##..............##',
        '######.....##..............############',
      ],
      things: [
        { t: 'move', x: 7, y: 13, w: 3, dy: -6.5, time: 6 },
        { t: 'wheel', x: 20, y: 10, r: 4, n: 4, w: 3, time: 12 },
      ],
    },
    // --- Checkpoint by the stage door, under a mirror ball. Still got the
    //     boots? An extra life up high
    {
      rows: [
        '..oLo',
        '.-----',
        '',
        '',
        '................3',
        '',
        '',
        '',
        '..C',
        '########################',
      ],
      things: [{ t: 'swing', x: 15, y: 4, len: 7.5, angle: 45, time: 3.4 }],
    },
    // --- The stage: keyboard floor and two lifts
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
        '...........................B.#',
        '##############################',
      ],
      things: [
        { t: 'piano', x: 1, y: 14, n: 7, w: 4 },
        { t: 'move', x: 4, y: 11, w: 4, dy: -5, time: 7 },
        { t: 'move', x: 22, y: 11, w: 4, dy: -5, time: 7, phase: 0.5 },
      ],
    },
  ],
};
