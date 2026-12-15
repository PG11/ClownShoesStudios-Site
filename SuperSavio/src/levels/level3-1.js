// LEVEL 3-1: ROOFTOP RHYMES  (World 3: Beat Block)
//
// Over the rooftops at sunset. Same layout rules as level 1-1. Here '#' is a
// rooftop, '-' a fire-escape walkway, 'H' an air-con unit (solid) and '^'
// broken glass. Gaps between the buildings are a long way down!
//
// ENEMIES:  X  Boombox Bruiser (walks, blasts sound rings)
//           M  MC (walks, shouts short crackling bursts)
//           K  Breakdancer (headspins at you: can't be stomped mid-spin)
//           Y  Beatboxer (ambles about: shockwaves up close, rings further out)
//           G  Tagger (sprays a cloud of paint that hangs in the air)
// SCENERY:  l  street lamp   h  fire hydrant

export default {
  id: '3-1',
  title: 'ROOFTOP RHYMES',
  world: 'BEAT BLOCK',
  theme: 'rap',
  music: 'rap',
  chunks: [
    // --- Start on the first roof
    [
      '...........o.o.o',
      '..........=?=5=',
      '',
      '',
      '',
      '..P..h........X',
      '##############################',
    ],
    // --- Roof hop with a walkway
    [
      '...o.o.o',
      '..........................?',
      '..-----',
      '',
      '..................HH',
      '.........M........HH......G',
      '....##########################',
    ],
    // --- Conveyor belts: the last one's against you
    [
      '........?3?.....oo',
      '',
      '',
      '',
      '',
      '..h........................X',
      '######>>>>>>..>>>>..<<<<<<######',
    ],
    // --- Breakdancer on a long roof
    [
      '..............o.o.o',
      '.............-----',
      '',
      '',
      '......K...........^^......l',
      '##############################',
    ],
    // --- A ladder of walkways over a big gap, with an extra life up top
    [
      '.............1',
      '',
      '',
      '',
      '............o.o.o',
      '...........-----',
      '',
      '......----.........----',
      '',
      '..Y',
      '#######...........############',
    ],
    // --- Wrecking balls
    {
      rows: [
        '..............?',
        '',
        '',
        '',
        '',
        '..h...........^^.............l',
        '################################',
      ],
      things: [
        { t: 'swing', x: 8, y: 3, len: 8.5, angle: 42, time: 3.4 },
        { t: 'swing', x: 22, y: 3, len: 8.5, angle: 42, time: 3.4, phase: 0.4 },
      ],
    },
    // --- Window-cleaners' lifts over the street
    {
      rows: [
        '........o....o....o',
        '',
        '',
        '',
        '',
        '..h.......................G',
        '######................########',
      ],
      things: [
        { t: 'move', x: 7, y: 13, w: 3, dy: -4, time: 5 },
        { t: 'move', x: 12, y: 13, w: 3, dy: -4, time: 5, phase: 0.5 },
        { t: 'move', x: 17, y: 13, w: 3, dy: -4, time: 5 },
      ],
    },
    // --- Checkpoint
    [
      '............o.o.o',
      '',
      '',
      '.....C......h',
      '##############################',
    ],
    // --- The double jump boots. Keep them across the rooftops for the door
    {
      rows: [
        '...............ooo',
        '..............-----',
        '',
        '',
        '...........................2',
        '',
        '...........o.o',
        '',
        '..l...............h..............h',
        '####################################',
      ],
    },
    // --- Stacked air-con units and a crew
    [
      '.........o.o.o',
      '',
      '........HHHHHH',
      '',
      '..........G.........M',
      '.....HH............====',
      '..K..HH............====...Y',
      '#########....#################',
    ],
    // --- The giant record, then a loose vent cover
    {
      rows: [
        '............ooo',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '..h......................l',
        '#######................#######',
      ],
      things: [
        { t: 'wheel', x: 13, y: 9.5, r: 4, n: 4, w: 3, time: 11 },
        { t: 'crumble', x: 20, y: 12, w: 2 },
      ],
    },
    // --- Second checkpoint, then a headwind between the towers
    {
      rows: [
        '.........oo.......oo',
        '',
        '',
        '',
        '..C.....................h',
        '########....#####....###########',
      ],
      things: [{ t: 'wind', x: 6, y: 0, w: 18, h: 14, force: -35 }],
    },
    // --- Live cables on the roof, and the stage door on the water tank
    {
      rows: [
        '.................=======',
        '',
        '..???',
        '',
        '',
        '',
        '',
        '..h...u....u....u.......M',
        '##############################',
      ],
      things: [{ t: 'door', x: 20, y: 5, to: 'bonus' }],
    },
    // --- High Voltage! The whole crew in a row
    [
      '.....4',
      '',
      '',
      '',
      '..l..........X....K....Y....G...l',
      '####################################',
    ],
    // --- Last roof and the finish flag
    [
      '...........o.o.o',
      '',
      '..........-----',
      '',
      '..X...........K........h..F.......l',
      '##########################################',
    ],
  ],
  rooms: {
    bonus: [
      {
        rows: [
          '.........................ooo',
          '................ooo.....-----',
          '.......ooo.....-----',
          '......-----',
          '',
          '............5.5......1',
          '',
          '',
          '.......ooooooooooooooooooo',
          '..h',
          '######>>>>>>>>>>>>>>>>>>##########',
        ],
        things: [{ t: 'door', x: 30, y: 13, to: 'exit' }],
      },
    ],
  },
};
