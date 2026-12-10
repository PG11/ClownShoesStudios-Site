// Tile types and their procedurally-drawn 16x16 pixel art (World 1: Honky-Tonk Plains).

import { TILE } from '../config.js';
import { makeCanvas, rng, artToCanvas } from '../engine/pixelart.js';

// Tile behaviour. solid: blocks all sides. oneWay: only from above. hurt: damages.
export const TILE_TYPES = {
  '#': { solid: true },
  '=': { solid: true },
  H: { solid: true },
  '?': { solid: true, bump: true },
  U: { solid: true }, // used amp block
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

export function buildTileArt() {
  return {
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
