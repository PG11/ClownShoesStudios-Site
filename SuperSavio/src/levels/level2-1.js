// LEVEL 2-1: BLUE NOTE BOULEVARD  (World 2: Smoky Lounge City)
//
// A rainy night on the jazz club strip. Same layout rules as level 1-1. In the
// city the tiles look different but work the same: '#' is the street, '-' a
// fire-escape grate (jump up through it), 'H' a speaker cabinet (solid) and
// '^' broken bottle glass (ouch!). 'i' is a puddle: slippery.
//
// ENEMIES:  S  Sax Man (strolls, blows notes that wave up and down)
//           T  Trumpeter (marches slowly, fires sound rings)
//           Q  Double Bass Brute (smashes the floor: shockwaves both ways)
//           D  Drummer (marches slowly, throws cymbals that fly out and come back)
//           V  Crooner (strolls, sings short-range rings)
// SCENERY:  l  street lamp   h  fire hydrant

export default {
  id: '2-1',
  title: 'BLUE NOTE BOULEVARD',
  world: 'SMOKY LOUNGE CITY',
  theme: 'jazz',
  music: 'jazz',
  chunks: [
    // --- Start: the club strip
    [
      '..........o.o.o',
      '.........=?=?=',
      '',
      '',
      '',
      '..P..l.......S.......l....h',
      '##############################',
    ],
    // --- A trumpeter on the crates, broken glass on the pavement
    [
      '......................o.o',
      '.....................-----',
      '',
      '...........T',
      '..........====',
      '..........====',
      '..l.......====....^^...V..l',
      '##############################',
    ],
    // --- Puddles and steam
    [
      '............?5?',
      '',
      '',
      '',
      '',
      '..l.......u.....u....^^....h',
      '#####iiiiii###iiiiii##########',
    ],
    // --- Fire escapes over a gap, with an extra life up top
    [
      '............1',
      '',
      '',
      '',
      '...........o.o.o',
      '..........-----',
      '',
      '.....-----.........-----',
      '',
      '..h',
      '########..........############',
    ],
    // --- Window lifts, up and over the rooftops
    {
      rows: [
        '.............o.o.o.o',
        '................T',
        '............#########',
        '............#########',
        '............#########',
        '............#########',
        '............#########',
        '............#########',
        '..l.........#########.......l',
        '######......#########.....####',
      ],
      things: [
        { t: 'move', x: 7, y: 13, w: 4, dy: -6.5, time: 6 },
        { t: 'move', x: 22, y: 7, w: 3, dy: 6, time: 6 },
      ],
    },
    // --- The band's out on the street
    [
      '.....o.o.o.........?',
      '',
      '',
      '.....................HH',
      '..Q.........D.....l..HH....S',
      '##############################',
    ],
    // --- Checkpoint under the lamp
    [
      '............o.o.o',
      '',
      '',
      '.....C.......h.......l',
      '##############################',
    ],
    // --- The double jump boots. Keep them for the stage door near the end
    {
      rows: [
        '...............ooo',
        '..............-----',
        '',
        '',
        '....2',
        '',
        '...................o.o',
        '',
        '..l.............h............l',
        '####################################',
      ],
    },
    // --- Mirror balls: ride under the first, dash under the second
    {
      rows: [
        '........o..o..o..........3',
        '',
        '',
        '',
        '',
        '..l',
        '######............##################',
      ],
      things: [
        { t: 'move', x: 6, y: 13, w: 3, dx: 9, time: 6 },
        { t: 'swing', x: 12, y: 2, len: 7.4, angle: 40, time: 3 },
        { t: 'swing', x: 29, y: 4, len: 7.5, angle: 45, time: 3.4 },
      ],
    },
    // --- Up on the crates, over the gaps
    [
      '..........o.o.o',
      '.........======',
      '',
      '.....?.?',
      '.................T',
      '................====',
      '..V.............====....D',
      '#####....###########...#######',
    ],
    // --- Clockwork gears turning against each other
    {
      rows: [
        '..........ooo......ooo',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '..h.......................l',
        '#######.................######',
      ],
      things: [
        { t: 'wheel', x: 11.5, y: 10, r: 3, n: 3, w: 3, time: 10 },
        { t: 'wheel', x: 20, y: 10, r: 3, n: 3, w: 3, time: -10 },
      ],
    },
    // --- Second checkpoint, then puddles right up to the edge
    [
      '...........oo......oo',
      '',
      '',
      '.C.........................D',
      '####iiiiii....iiii....##########',
    ],
    // --- High Voltage! The whole band in a row, and the stage door up above
    {
      rows: [
        '.......................=======',
        '',
        '',
        '.....4',
        '',
        '',
        '',
        '..l..........S....V....Q....D...l',
        '####################################',
      ],
      things: [{ t: 'door', x: 25, y: 5, to: 'bonus' }],
    },
    // --- Last stretch and the finish flag
    [
      '..........o.o.o',
      '',
      '.........-----',
      '',
      '..S.......^^......D....l..F........l',
      '##########################################',
    ],
  ],
  rooms: {
    bonus: [
      {
        rows: [
          '......ooooo........ooooo',
          '',
          '......-----........-----',
          '',
          '............5?1?5',
          '',
          '',
          '......ooooo........ooooo',
          '',
          '..l.......................l',
          '##################################',
        ],
        things: [{ t: 'door', x: 30, y: 13, to: 'exit' }],
      },
    ],
  },
};
