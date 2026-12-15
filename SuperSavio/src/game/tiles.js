// Tile types and their procedurally-drawn 16x16 pixel art, one set per world theme.

import { TILE } from '../config.js';
import { makeCanvas, rng, artToCanvas, flipCanvas } from '../engine/pixelart.js';

// Tile behaviour. solid: blocks all sides. oneWay: only from above. hurt: damages.
export const TILE_TYPES = {
  '#': { solid: true },
  '=': { solid: true },
  H: { solid: true },
  '?': { solid: true, bump: true },
  // amp blocks that hide something: they look just like '?'
  1: { solid: true }, // extra life
  2: { solid: true }, // double jump boots
  3: { solid: true }, // health
  4: { solid: true }, // High Voltage (nothing can hurt you for a while)
  5: { solid: true }, // jackpot: keep hitting it for more picks
  U: { solid: true }, // used amp block
  i: { solid: true, slick: true }, // slippery
  '<': { solid: true, belt: -1 }, // conveyor belts
  '>': { solid: true, belt: 1 },
  '-': { oneWay: true },
  '^': { hurt: true },
};

function px(ctx, x, y, c) {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, 1, 1);
}

function dirt(ctx, r, top = 0) {
  const cols = ['#9a5a34', '#8c4f2d', '#a8653a', '#7c4428'];
  for (let y = top; y < 16; y++)
    for (let x = 0; x < 16; x++) px(ctx, x, y, cols[Math.floor(r() * r() * 4)]);
  // pebbles
  for (let i = 0; i < 3; i++) {
    const x = Math.floor(r() * 14), y = top + 2 + Math.floor(r() * (13 - top));
    px(ctx, x, y, '#c98b5a');
    px(ctx, x + 1, y, '#5e321d');
  }
}

function makeGrassTop(seed) {
  const [c, ctx] = makeCanvas(TILE, TILE);
  const r = rng(seed);
  dirt(ctx, r, 0);
  const grass = ['#e2c050', '#c9a63c', '#f0d870'];
  for (let x = 0; x < 16; x++) {
    const h = 3 + Math.floor(r() * 3);
    for (let y = 0; y < h; y++) px(ctx, x, y, grass[(x + y) % 3 === 0 ? 2 : y === h - 1 ? 1 : 0]);
    px(ctx, x, h, '#6b3b20');
  }
  // tufts poking up
  for (let i = 0; i < 4; i++) px(ctx, Math.floor(r() * 16), 0, '#fff2a8');
  return c;
}

function makeDirt(seed) {
  const [c, ctx] = makeCanvas(TILE, TILE);
  dirt(ctx, rng(seed));
  return c;
}

function makeCrate() {
  const [c, ctx] = makeCanvas(TILE, TILE);
  ctx.fillStyle = '#3a1f10';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#b8743c';
  ctx.fillRect(1, 1, 14, 14);
  ctx.fillStyle = '#d18f50';
  for (let y = 1; y < 15; y += 5) ctx.fillRect(1, y, 14, 1);
  ctx.fillStyle = '#8a5028';
  for (let y = 5; y < 15; y += 5) ctx.fillRect(1, y, 14, 1);
  // diagonal brace
  ctx.fillStyle = '#7a4520';
  for (let i = 1; i < 15; i++) ctx.fillRect(i, 15 - i, 2, 1);
  // nails
  ctx.fillStyle = '#e8e0d0';
  for (const [x, y] of [[2, 2], [13, 2], [2, 13], [13, 13]]) ctx.fillRect(x, y, 1, 1);
  return c;
}

function makeHay() {
  const [c, ctx] = makeCanvas(TILE, TILE);
  const r = rng(77);
  ctx.fillStyle = '#6e4a12';
  ctx.fillRect(0, 0, 16, 16);
  for (let y = 1; y < 15; y++)
    for (let x = 1; x < 15; x++) px(ctx, x, y, ['#e6c058', '#d4a83c', '#f2d77a', '#c0922c'][Math.floor(r() * 4)]);
  ctx.fillStyle = '#8a2a1a'; // twine
  ctx.fillRect(1, 4, 14, 1);
  ctx.fillRect(1, 11, 14, 1);
  return c;
}

// The amp block: speaker grille + lightning bolt. Hit from below for picks.
function makeAmp(frame) {
  const [c, ctx] = makeCanvas(TILE, TILE);
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#2b2b2b';
  ctx.fillRect(1, 1, 14, 14);
  ctx.fillStyle = '#c8a050';
  ctx.fillRect(1, 1, 14, 3); // control panel
  ctx.fillStyle = '#222';
  for (let x = 3; x < 14; x += 3) ctx.fillRect(x, 2, 1, 1); // knobs
  ctx.fillStyle = '#3d3d3d';
  for (let y = 5; y < 15; y += 2) ctx.fillRect(1, y, 14, 1); // grille
  const glow = ['#ffe14a', '#fff6a8', '#ffb020', '#ffe14a'][frame];
  const bolt = artToCanvas(
    ['...yy', '..yy.', '.yyyy', '...y.', '..y..'],
    { y: glow }
  );
  ctx.drawImage(bolt, 5, 7);
  return c;
}

function makeUsedAmp() {
  const [c, ctx] = makeCanvas(TILE, TILE);
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#4a3a2a';
  ctx.fillRect(1, 1, 14, 14);
  ctx.fillStyle = '#5c4a36';
  for (let y = 3; y < 15; y += 3) ctx.fillRect(1, y, 14, 1);
  return c;
}

function makePlank() {
  const [c, ctx] = makeCanvas(TILE, TILE);
  ctx.fillStyle = '#4a2a12';
  ctx.fillRect(0, 0, 16, 6);
  ctx.fillStyle = '#b07840';
  ctx.fillRect(0, 1, 16, 4);
  ctx.fillStyle = '#d09858';
  ctx.fillRect(0, 1, 16, 1);
  ctx.fillStyle = '#4a2a12';
  ctx.fillRect(7, 1, 1, 4);
  ctx.fillStyle = '#e8e0d0';
  ctx.fillRect(2, 3, 1, 1);
  ctx.fillRect(12, 3, 1, 1);
  return c;
}

// Low spiky cactus: the hazard tile.
function makeCactus() {
  return artToCanvas(
    [
      '................',
      '................',
      '................',
      '.......w........',
      '......kgk.......',
      '..w..kgGgk..w...',
      '.kgk.kgGgk.kgk..',
      '.kgGkkgGgkkgGk..',
      'wkgGgggGgggGgkw.',
      '.kgGgGgGgGgGgk..',
      '.kgGgGgGgGgGgk..',
      'w.kgGgGgGgGgk.w.',
      '..kgGgGgGgGgk...',
      '.kkgggggggggkk..',
      'kdddddddddddddk.',
      'kkkkkkkkkkkkkkk.',
    ],
    { k: '#1d3a14', g: '#3f8a2c', G: '#66b844', w: '#fff8d0', d: '#9a5a34' }
  );
}

// Conveyor belt: 8 frames of chevrons sliding to the right (mirrored for
// belts that run left).
function makeBelt(f) {
  const [c, ctx] = makeCanvas(TILE, TILE);
  ctx.fillStyle = '#141218';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#4a4654';
  ctx.fillRect(0, 1, 16, 7);
  ctx.fillStyle = '#ffc040';
  for (let y = 0; y < 5; y++) for (const o of [0, 8]) for (const wrap of [-16, 0]) ctx.fillRect(((f + o) % 16) + (y < 3 ? y : 4 - y) + wrap, 2 + y, 2, 1);
  ctx.fillStyle = '#8a8494';
  ctx.fillRect(0, 0, 16, 1);
  ctx.fillStyle = '#2c2834';
  ctx.fillRect(2, 10, 5, 5);
  ctx.fillRect(10, 10, 5, 5);
  ctx.fillStyle = '#6a6476';
  ctx.fillRect(3 + (f % 3), 11, 2, 2);
  ctx.fillRect(11 + (f % 3), 11, 2, 2);
  return c;
}
const makeBelts = () => [0, 1, 2, 3, 4, 5, 6, 7].map(makeBelt);

// Slippery ground: standing water with bright reflections.
function makeSlick() {
  const [c, ctx] = makeCanvas(TILE, TILE);
  bricks(ctx, rng(31), 5, ['#33405e', '#2c3854', '#3a4868'], '#141a2c');
  ctx.fillStyle = '#4a88c8';
  ctx.fillRect(0, 0, 16, 5);
  ctx.fillStyle = '#a0e0ff';
  ctx.fillRect(0, 0, 16, 1);
  ctx.fillRect(2, 2, 5, 1);
  ctx.fillRect(10, 3, 4, 1);
  ctx.fillStyle = '#1c2c50';
  ctx.fillRect(0, 5, 16, 1);
  return c;
}

export function buildTileArt() {
  return {
    belt: makeBelts(),
    beltLeft: makeBelts().map(flipCanvas), // the same, sliding left
    i: makeSlick(),
    grass: [makeGrassTop(11), makeGrassTop(23), makeGrassTop(37)],
    dirt: [makeDirt(5), makeDirt(9), makeDirt(13)],
    '=': makeCrate(),
    H: makeHay(),
    '?': [0, 1, 2, 3].map(makeAmp),
    U: makeUsedAmp(),
    '-': makePlank(),
    '^': makeCactus(),
  };
}

// ---------------------------------------------------------------------------
// World 2 (Smoky Lounge City) and World 3 (Beat Block) tile sets. Same tile
// letters and behaviour as World 1, different art.
// ---------------------------------------------------------------------------

function bricks(ctx, r, top, cols, mortar) {
  ctx.fillStyle = mortar;
  ctx.fillRect(0, top, 16, 16 - top);
  for (let row = 0; top + row * 4 < 16; row++) {
    const y = top + row * 4;
    const shift = row % 2 ? 4 : 0;
    for (let x = -shift; x < 16; x += 8) {
      ctx.fillStyle = cols[Math.floor(r() * cols.length)];
      const x0 = Math.max(0, x + 1), x1 = Math.min(16, x + 8);
      if (x1 > x0) ctx.fillRect(x0, y + 1, x1 - x0, 3);
    }
  }
}

function makeStreetTop(seed) {
  // wet cobbled pavement on top of dark brick
  const [c, ctx] = makeCanvas(TILE, TILE);
  const r = rng(seed);
  bricks(ctx, r, 5, ['#4a2a3a', '#553044', '#3e2232'], '#1a1020');
  ctx.fillStyle = '#5a6078';
  ctx.fillRect(0, 0, 16, 5);
  for (let x = 0; x < 16; x += 4) {
    ctx.fillStyle = ['#6c7490', '#626a86', '#767e9a'][Math.floor(r() * 3)];
    ctx.fillRect(x, 1, 3, 3);
  }
  ctx.fillStyle = '#a8b8e0'; // wet highlights
  for (let i = 0; i < 3; i++) ctx.fillRect(Math.floor(r() * 15), 1, 1, 1);
  ctx.fillStyle = '#20182a';
  ctx.fillRect(0, 4, 16, 1);
  return c;
}

function makeBrick(seed, cols, mortar) {
  const [c, ctx] = makeCanvas(TILE, TILE);
  bricks(ctx, rng(seed), 0, cols, mortar);
  return c;
}

function makeRoofTop(seed) {
  // tar rooftop with a concrete ledge
  const [c, ctx] = makeCanvas(TILE, TILE);
  const r = rng(seed);
  concrete(ctx, r, 4);
  ctx.fillStyle = '#b0a8a0';
  ctx.fillRect(0, 0, 16, 4);
  ctx.fillStyle = '#d8d0c8';
  ctx.fillRect(0, 0, 16, 1);
  ctx.fillStyle = '#6a6260';
  ctx.fillRect(0, 3, 16, 1);
  return c;
}

function concrete(ctx, r, top) {
  for (let y = top; y < 16; y++)
    for (let x = 0; x < 16; x++) px(ctx, x, y, ['#6a6470', '#625c68', '#726c78', '#5a5462'][Math.floor(r() * r() * 4)]);
  ctx.fillStyle = '#4a4452';
  if (r() < 0.6) {
    let x = Math.floor(r() * 12), y = top + 2;
    for (let i = 0; i < 6 && y < 16; i++) { ctx.fillRect(x, y, 1, 1); x += r() < 0.5 ? 1 : 0; y++; }
  }
}

function makeConcrete(seed) {
  const [c, ctx] = makeCanvas(TILE, TILE);
  concrete(ctx, rng(seed), 0);
  return c;
}

function makeSpeakerStack() {
  // jazz 'H': a big speaker cabinet
  const [c, ctx] = makeCanvas(TILE, TILE);
  ctx.fillStyle = '#100c14';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#2a2230';
  ctx.fillRect(1, 1, 14, 14);
  ctx.fillStyle = '#3a3044';
  ctx.beginPath();
  ctx.arc(8, 8, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#18121e';
  ctx.beginPath();
  ctx.arc(8, 8, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c8a050';
  for (const [x, y] of [[2, 2], [13, 2], [2, 13], [13, 13]]) ctx.fillRect(x, y, 1, 1);
  return c;
}

function makeAcUnit() {
  // rap 'H': a rooftop air-conditioning unit
  const [c, ctx] = makeCanvas(TILE, TILE);
  ctx.fillStyle = '#2a2a30';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#9aa0a8';
  ctx.fillRect(1, 1, 14, 14);
  ctx.fillStyle = '#7a8088';
  for (let y = 3; y < 14; y += 2) ctx.fillRect(2, y, 12, 1);
  ctx.fillStyle = '#c8ccd2';
  ctx.fillRect(1, 1, 14, 1);
  return c;
}

function makeFireEscape(rail) {
  // a metal grate platform (jump up through it)
  const [c, ctx] = makeCanvas(TILE, TILE);
  ctx.fillStyle = '#18141c';
  ctx.fillRect(0, 0, 16, 5);
  ctx.fillStyle = rail;
  ctx.fillRect(0, 1, 16, 3);
  ctx.fillStyle = '#18141c';
  for (let x = 1; x < 16; x += 3) ctx.fillRect(x, 2, 1, 1);
  ctx.fillStyle = '#ffffff40';
  ctx.fillRect(0, 1, 16, 1);
  return c;
}

function makeGlass() {
  // broken bottle glass: the hazard tile in the city
  return artToCanvas(
    [
      '................',
      '................',
      '................',
      '................',
      '.........w......',
      '........wg......',
      '...w....gGk.....',
      '..wgk..kgGgk....',
      '..gGgk.gGGgk..w.',
      '.kgGGgkgGgGk.wgk',
      '.kgGgGgggGgGkgGk',
      'wgGgGgkgGgGgggGk',
      'kgGgkgGgGgkgGgGk',
      'kkkkkkkkkkkkkkkk',
      '................',
      '................',
    ],
    { k: '#0e1a14', g: '#3a9a6a', G: '#8ae8b8', w: '#ffffff' }
  );
}


export function buildThemeTiles(theme) {
  if (theme === 'jazz') {
    const brickCols = ['#4a2a3a', '#553044', '#3e2232'];
    return {
      belt: makeBelts(),
      beltLeft: makeBelts().map(flipCanvas), // the same, sliding left
      i: makeSlick(),
      grass: [makeStreetTop(11), makeStreetTop(23), makeStreetTop(37)],
      dirt: [makeBrick(5, brickCols, '#1a1020'), makeBrick(9, brickCols, '#1a1020'), makeBrick(13, brickCols, '#1a1020')],
      '=': makeCrate(),
      H: makeSpeakerStack(),
      '?': [0, 1, 2, 3].map((f) => makeAmp(f)),
      U: makeUsedAmp(),
      '-': makeFireEscape('#3a4258'),
      '^': makeGlass(),
    };
  }
  if (theme === 'rap') {
    return {
      belt: makeBelts(),
      beltLeft: makeBelts().map(flipCanvas), // the same, sliding left
      i: makeSlick(),
      grass: [makeRoofTop(11), makeRoofTop(23), makeRoofTop(37)],
      dirt: [makeConcrete(5), makeConcrete(9), makeConcrete(13)],
      '=': makeCrate(),
      H: makeAcUnit(),
      '?': [0, 1, 2, 3].map((f) => makeAmp(f)),
      U: makeUsedAmp(),
      '-': makeFireEscape('#c06020'),
      '^': makeGlass(),
    };
  }
  return buildTileArt();
}
