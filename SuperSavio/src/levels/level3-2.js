// LEVEL 3-2: SPINDECK SHOWDOWN  (World 3: Beat Block, boss level)
//
// Across the roofs to the block party, where DJ Spindeck guards the Sacred
// Axe. His dance floor (the last 30 columns) is two conveyor belts that he
// rewinds every few seconds, with a lighting rig gliding to and fro above it
// and a loose speaker in each corner.
//   B  the boss (DJ Spindeck)

export default {
  id: '3-2',
  title: 'SPINDECK SHOWDOWN',
  world: 'BEAT BLOCK',
  theme: 'rap',
  background: 'party',
  music: 'rap',
  boss: 'dj',
  bossMusic: 'rapboss',
  artefact: 'axe',
  chunks: [
    // --- Roof run, with live cables
    [
      '',
      '',
      '',
      '',
      '........=2=',
      '',
      '',
      '',
      '..P..h.......u...u............M',
      '####################################',
    ],
    // --- Water-tower hop: loose planks, with a wrecking ball swinging over
    {
      rows: [
        '........o...o...o...o',
        '',
        '',
        '',
        '..h',
        '######<<<<...............>>>>#####',
      ],
      things: [
        { t: 'crumble', x: 11, y: 13, w: 2 },
        { t: 'crumble', x: 15, y: 12, w: 2 },
        { t: 'crumble', x: 19, y: 12, w: 2 },
        { t: 'crumble', x: 22.5, y: 13, w: 2 },
        { t: 'swing', x: 30, y: 3, len: 8.5, angle: 42, time: 3.4 },
      ],
    },
    // --- Checkpoint. Still got the boots? An extra life up high
    [
      '..oLo',
      '.-----',
      '',
      '',
      '...............3',
      '',
      '',
      '',
      '..C........h......l',
      '####################',
    ],
    // --- The dance floor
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
        '#>>>>>>>>>>>>>><<<<<<<<<<<<<<#',
      ],
      things: [
        { t: 'belts', x: 1, y: 14, w: 28 },
        { t: 'move', x: 5, y: 9, w: 4, dx: 16, time: 9 },
        { t: 'crumble', x: 2, y: 10, w: 3 },
        { t: 'crumble', x: 25, y: 10, w: 3 },
      ],
    },
  ],
};
