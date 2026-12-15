// LEVEL 1-1: DUSTY TRAIL  (World 1: Honky-Tonk Plains)
//
// Each chunk is a block of rows that sit side by side. The LAST row of every
// chunk is the ground line (row 14 of 17); two rows of dirt are added under it
// automatically. Missing rows at the top are filled with sky, and rows can
// stop short: the longest one sets the chunk's width.
// The screen is 30 tiles wide and Markio is just over 2 tiles tall.
//
// LEGEND
//   .  sky / empty          #  ground            =  wooden crate (solid)
//   H  hay bale (solid)     ?  amp block (hit from below for a pick)
//   -  plank (jump up through it, stand on top)  ^  cactus (ouch!)
//   o  guitar pick          P  player start      C  checkpoint
//   F  finish flag          t  Tumbleweed
//   i  slippery ground      < >  conveyor belt
//   AMP BLOCKS WITH SOMETHING INSIDE (they look the same as '?'):
//             1  extra life      2  double jump boots    3  health
//             4  High Voltage    5  jackpot (hit it again and again)
//   THE SAME THINGS FLOATING IN THE OPEN:  L life  N boots  I health  O volt
//   GADGETS:  j  bass drum (bounces you high)   u  vent (geyser/steam/sparks)
//   ENEMIES:  w  Cowboy Outlaw (walks, shoots)     b  Banjo Picker (throws notes)
//             k  Cactus Desperado (can't be stomped) z  Saloon Brawler (charges)
//             r  Moonshine Redneck (throws exploding jugs)
//   SCENERY:  f  fence   c  tall cactus   s  wooden sign
//
// A chunk can also be { rows, things }. `things` are the moving parts, with x
// in tiles from the chunk's left edge and y as a row number. They're all
// described in docs/GAME_DESIGN.md and src/game/gadgets.js.
//
// `rooms` are bonus areas: a door with to: 'name' leads in, to: 'exit' leads
// back out. tools/check-levels.js makes sure every level can be finished and
// that the doors really do need the double jump.

export default {
  id: '1-1',
  title: 'DUSTY TRAIL',
  world: 'HONKY-TONK PLAINS',
  music: 'level',
  chunks: [
    // --- Start: a gentle intro with amp blocks to try
    [
      '............o.o.o',
      '',
      '............=?=?=',
      '',
      '',
      '',
      '..P..s..ff.......c..w',
      '########################',
    ],
    // --- First pit, and a jackpot block
    [
      '....o.o',
      '',
      '.....5',
      '',
      '.........................o',
      '........................HH',
      '.....w..................HH',
      '##########....##########HH####',
    ],
    // --- Planks over a gap, and the first Banjo Picker
    [
      '..........o.o.o',
      '.........-----',
      '',
      '....o.o...............o.o',
      '...-----.............=?==',
      '',
      '',
      '........................b',
      '#####.....####################',
    ],
    // --- The first moving platform
    {
      rows: [
        '.......o...o...o',
        '',
        '',
        '..s..................ff',
        '######..........##############',
      ],
      things: [{ t: 'move', x: 6, y: 13, w: 3, dx: 7, time: 5 }],
    },
    // --- Cactus valley: a Cactus Desperado (shoot it, don't stomp it!) and a
    //     tumbleweed. There's an extra life up above the crates.
    [
      '...............1',
      '',
      '',
      '',
      '..............o.o',
      '.............=====',
      '',
      '',
      '..c.....................ff',
      '....k.....^^.......^^.......t',
      '##############################',
    ],
    // --- Geysers: wait for them to die down
    [
      '.............?3?',
      '',
      '',
      '',
      '',
      '..s..u.....u...u......w...ff',
      '##############################',
    ],
    // --- The rickety bridge: don't hang about
    {
      rows: [
        '........o....o...o',
        '',
        '',
        '..s....................c',
        '######..............##########',
      ],
      things: [
        { t: 'crumble', x: 7, y: 13, w: 3 },
        { t: 'crumble', x: 12, y: 13, w: 3 },
        { t: 'crumble', x: 17, y: 13, w: 2 },
      ],
    },
    // --- Checkpoint, a Saloon Brawler, and a hill
    [
      '.........................o',
      '',
      '.......................####',
      '.....................######',
      '...................########',
      '.................##########',
      '..C...........z.###########.b',
      '##############################',
    ],
    // --- The double jump boots. Keep them (don't get hit!) for the backstage
    //     door near the end
    {
      rows: [
        '...........................',
        '..............ooo',
        '.............-----',
        '',
        '',
        '....2',
        '',
        '..................o.o',
        '',
        '..s.....ff...................c',
        '####################################',
      ],
    },
    // --- Gusty canyon: the wind's behind you, so mind you don't overshoot
    {
      rows: [
        '........ooo.....ooo',
        '',
        '',
        '..s....................ff',
        '#######.....###.....##########',
      ],
      things: [{ t: 'wind', x: 4, y: 0, w: 20, h: 14, force: 40 }],
    },
    // --- Bounce on the drum to get up the cliff
    [
      '..................o.o.o',
      '.................r',
      '...............########',
      '...............########',
      '...............########',
      '...............########',
      '...............########',
      '...............########',
      '..s........j...########...w',
      '##############################',
    ],
    // --- Gaps and amps, with a Moonshine Redneck
    [
      '.o.o.o',
      '',
      '=?=?=',
      '',
      '',
      '....................---',
      '',
      '..........................r',
      '...w',
      '########...####....###########',
    ],
    // --- The big wagon wheel
    {
      rows: [
        '..............ooo',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '..s......................f',
        '########..............########',
      ],
      things: [{ t: 'wheel', x: 15, y: 10, r: 3.5, n: 4, w: 3, time: 11 }],
    },
    // --- The hay-bale hideout
    [
      '.............b',
      '...........HHHHH',
      '',
      '.......o.o..............t',
      '......HHHH',
      '',
      '.....................w....k',
      '..t',
      '##############################',
    ],
    // --- Second checkpoint, then a lift up the cliff and a swinging anvil
    {
      rows: [
        '.................o.o.o',
        '',
        '...............########',
        '...............########',
        '...............########',
        '...............########',
        '...............########',
        '...............########',
        '..C............########',
        '########.......###################',
      ],
      things: [
        { t: 'move', x: 9.5, y: 13, w: 4, dy: -6.5, time: 6 },
        { t: 'swing', x: 28, y: 4, len: 7.5, angle: 45, time: 3.4 },
      ],
    },
    // --- High Voltage! Run straight through the lot of them. Still got the
    //     boots? The backstage door is up on the ledge.
    {
      rows: [
        '.......................=======',
        '',
        '',
        '.....4',
        '',
        '',
        '',
        '.............w....b....z...t',
        '####################################',
      ],
      things: [{ t: 'door', x: 25, y: 5, to: 'bonus' }],
    },
    // --- Final stairs and the finish flag
    [
      '.........#',
      '........##',
      '.......###',
      '......####.......F..........ff',
      '..########',
      '##########################################',
    ],
  ],
  rooms: {
    // Backstage: help yourself
    bonus: [
      {
        rows: [
          '..........ooooooo',
          '',
          '..........-------',
          '',
          '',
          '......5.5...........?1?',
          '',
          '',
          '.......ooooooooooooooooooo',
          '..s',
          '##################################',
        ],
        things: [{ t: 'door', x: 30, y: 13, to: 'exit' }],
      },
    ],
  },
};
