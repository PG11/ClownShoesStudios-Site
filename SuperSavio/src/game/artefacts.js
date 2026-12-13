// Pixel art for the three Sacred Artefacts of Rock (story screens, boss drops).
//
// Each one is painted by a function that's asked for the colour of every pixel
// in turn (null = empty), then given a dark outline. Drawn at the game's own
// pixel size during play, and at double size on the story and clear screens.

import { makeCanvas } from '../engine/pixelart.js';

export const ARTEFACT_NAMES = {
  axe: 'THE SACRED AXE',
  cap: 'THE CAP OF ROCK',
  amp: 'THE AMP OF POWER',
};

function paint(w, h, colourAt, outline = '#12060a') {
  const [c, ctx] = makeCanvas(w, h);
  const px = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px.push(colourAt(x, y));
  const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h && px[y * w + x];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const col = at(x, y) || ((at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1)) && outline);
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return c;
}

// Pick a tone (0 = darkest, 1 = brightest), mixing neighbours in a chequer.
function shade(tones, v, x, y) {
  const t = Math.max(0, Math.min(0.999, v)) * (tones.length - 1);
  const i = Math.floor(t), f = t - i;
  return tones[f > 0.66 || (f > 0.33 && (x + y) % 2) ? i + 1 : i];
}

// ---------------------------------------------------------------------------
// THE SACRED AXE: a cherry red double-horned guitar, leaning at 45 degrees.
// u runs from the bottom of the body (0) up to the headstock, v across it.
// ---------------------------------------------------------------------------
const CHERRY = ['#4a0810', '#7a0e18', '#a81820', '#d42c2c', '#f45a48'];
const BODY = [[0, 4], [1, 7], [3, 9.6], [6, 10.6], [9, 9.8], [12, 8], [15, 7.6], [18, 8.8], [21, 9.6], [23, 9], [25, 7.6], [26, 6.6]];

function bodyWidth(u) {
  if (u < 0 || u > 26) return 0;
  const i = BODY.findIndex(([bu]) => bu >= u);
  if (!i) return BODY[0][1];
  const [u0, w0] = BODY[i - 1], [u1, w1] = BODY[i];
  return w0 + ((w1 - w0) * (u - u0)) / (u1 - u0);
}

const axe = paint(50, 50, (x, y) => {
  const dx = x - 10.5, dy = 39.5 - y;
  const u = (dx + dy) * Math.SQRT1_2 + 8, v = (dx - dy) * Math.SQRT1_2;
  const a = Math.abs(v);

  // headstock, with a winged top and six pegs
  if (u > 47.5 && u < 56) {
    const half = 2.4 + (u - 47.5) * 0.16;
    if (a < half) return a < 0.8 && u > 50 && u < 54 ? '#ffd040' : v < -half + 1.1 ? '#4a3c40' : '#241a1e';
    if (a < half + 2 && (u - 48) % 2.7 < 1.5) return v < 0 ? '#fff4c8' : '#c8a860';
  }
  // neck: bound edges, frets and pearl dots
  if (u > 19.5 && u <= 47.5 && a < 1.9) {
    if (u > 46.6) return '#f8f0d8'; // nut
    const fret = (u - 19.5) % 3.4;
    if (fret < 0.75) return '#d8d0c0';
    if (a > 1.35) return v < 0 ? '#e8d0a0' : '#a88858';
    return a < 0.8 && fret > 1.5 && fret < 2.6 && Math.floor((u - 19.5) / 3.4) % 2 ? '#f4f4ff' : '#3c2018';
  }
  // body, with the cutaways either side of the neck
  const w = bodyWidth(u);
  if (a >= w || (u > 20.5 && a < 1.9 + (u - 20.5) * 0.75)) return null;
  // metalwork
  if (a < 3.2 && u > 16.6 && u < 19.2) return a > 2.4 || u < 17.2 ? '#8a8a98' : Math.round(v * 2) % 2 ? '#f4f4fc' : '#c0c0d0';
  if (a < 3.2 && u > 10.8 && u < 13.4) return a > 2.4 || u < 11.4 ? '#8a8a98' : Math.round(v * 2) % 2 ? '#f4f4fc' : '#c0c0d0';
  if (a < 3.2 && u > 7.6 && u < 9) return '#ffe080'; // bridge
  if (a < 2.6 && u > 3.8 && u < 5.2) return '#c89838'; // tailpiece
  if (a < 1.7 && u > 5.2 && u < 19.5) return Math.abs(a - 1) < 0.35 ? '#e8e0d0' : '#2c1418'; // strings
  // knobs
  for (const [ku, kv] of [[3.4, 6], [6.6, 7], [9.4, 5.6]]) {
    const d = Math.hypot(u - ku, v - kv);
    if (d < 1.5) return d < 0.7 ? '#fff0b0' : '#c89030';
  }
  // black scratchplate, edged in white, on the treble side and round the neck
  if (u > 9.5 && u < 21.5 && v > 1.5 && v < w - 2.4) return v > w - 3.3 || u < 10.4 ? '#f0e8e0' : '#1c1418';
  if (u > 15 && u < 21.5 && v < -1.5 && v > -w + 2.6) return v < -w + 3.5 || u < 15.9 ? '#f0e8e0' : '#1c1418';
  // cherry finish: a bright bevel on the lit edge, dark on the other
  if (v < -w + 1.5) return '#ff8a6c';
  if (v > w - 1.5 || u < 1) return CHERRY[0];
  return shade(CHERRY, 0.62 - v * 0.045 - Math.abs(u - 13) * 0.008, x, y);
});

// ---------------------------------------------------------------------------
// THE CAP OF ROCK: a velvet school cap with gold piping and a big gold A.
// ---------------------------------------------------------------------------
const VELVET = ['#2c0610', '#4c0c1c', '#701428', '#962034', '#bc3844'];
const LETTER_A = [
  '.....AA.....',
  '....AAAA....',
  '....AAAA....',
  '...AAAAAA...',
  '...AA..AA...',
  '..AAA..AAA..',
  '..AAAAAAAA..',
  '..AAAAAAAA..',
  '.AAA....AAA.',
  '.AAA....AAA.',
  'AAAA....AAAA',
];

const cap = paint(46, 34, (x, y) => {
  const cx = x - 22.5;
  // button on top
  if (Math.hypot(cx, (y - 3) * 1.3) < 2.6) return cx < 0 && y < 3 ? '#fff0a8' : '#d89c28';

  // the letter, with its own drop shadow
  const lx = x - 17, ly = y - 10;
  const inA = (i, j) => LETTER_A[j] && LETTER_A[j][i] === 'A';
  if (inA(lx, ly)) return !inA(lx - 1, ly) || !inA(lx, ly - 1) ? '#fff6b8' : ly < 5 ? '#ffd840' : ly < 8 ? '#f8b820' : '#e09010';
  if (inA(lx - 1, ly - 1) || inA(lx, ly - 1) || inA(lx - 1, ly)) return '#260410';

  // peak: a curved brim, stitched, with a gold edge
  const top = 24 - (cx / 19) ** 2 * 2.5, bottom = 31.5 - (cx / 21) ** 2 * 8;
  if (Math.abs(cx) < 21 && y >= top && y <= bottom) {
    if (y > bottom - 1.2) return cx < -4 ? '#ffe070' : cx < 10 ? '#e0a830' : '#a87018';
    if (y < top + 1) return '#1c040c'; // shadow where it meets the cap
    if (Math.abs(y - (bottom - 3)) < 0.5 && x % 3) return '#a83848';
    return shade(VELVET, 0.6 - cx * 0.013 - (y - top) * 0.03, x, y);
  }
  // crown: a dome in panels
  const k = (cx / 19) ** 2 + ((y - 24) / 20) ** 2;
  if (y > 24 || k > 1) return null;
  if (y > 22.2 - (cx / 19) ** 2 * 2.5) return cx < -4 ? '#f0c048' : cx < 10 ? '#c89028' : '#946014'; // gold band
  const across = cx / (19 * Math.sqrt(Math.max(0.02, 1 - ((y - 24) / 20) ** 2)));
  for (const seam of [-0.62, 0.62]) if (Math.abs(across - seam) * 19 < 0.55) return seam < 0 ? '#e0a830' : '#a87018';
  const light = 1.02 - Math.hypot(cx + 9, y - 9) * 0.036 - (k > 0.86 ? 0.15 : 0);
  return shade(VELVET, light, x, y);
});

// ---------------------------------------------------------------------------
// THE AMP OF POWER: a valve head on top of a speaker cabinet. It goes to 11.
// ---------------------------------------------------------------------------
const LEATHER = ['#0e0c12', '#1c1a22', '#2c2a34'];
const TWO_ELEVENS = ['.1..1', '11.11', '.1..1', '.1..1', '.1..1'];

const amp = paint(42, 49, (x, y) => {
  if (y < 3) return (y === 1 && x > 14 && x < 27) || (y === 2 && (x === 14 || x === 15 || x === 26 || x === 27)) ? '#8a8494' : null; // handle
  if (y > 45) return y < 48 && ((x > 4 && x < 10) || (x > 31 && x < 37)) ? '#3a3844' : null; // feet
  if (x < 1 || x > 40) return null;
  const head = y < 19;
  if (y === 19) return x > 2 && x < 39 ? '#08060a' : null; // gap between the two
  const top = head ? 3 : 20, bottom = head ? 18 : 45;

  // brass corners
  const ex = Math.min(x - 1, 40 - x), ey = Math.min(y - top, bottom - y);
  if (ex + ey < 4 && ex < 3 && ey < 3) return ex + ey < 1 ? '#fff0b0' : ex + ey < 3 ? '#e0b048' : '#987020';
  // leather edge, lit along the top
  if (ex < 2 || ey < 2) return ey === 0 && y === top ? '#4c4858' : shade(LEATHER, 0.7 - ((x * 7 + y * 13) % 5) * 0.14, x, y);
  if (ex === 2 || ey === 2) return '#f0e8d0'; // white piping

  if (head) {
    if (y < 11) {
      // badge strip: black cloth, a gold bolt, a red power lamp
      const bolt = { 6: [21, 23], 7: [20, 22], 8: [19, 23], 9: [20, 21], 10: [19, 20] }[y];
      if (bolt && x >= bolt[0] && x <= bolt[1]) return '#ffd840';
      if (x >= 34 && x <= 36 && y >= 7 && y <= 9) return x === 34 && y === 7 ? '#ffe0d0' : '#ff3020';
      return (x + y) % 2 ? '#24202a' : '#1a1620';
    }
    // gold control panel: six knobs
    const kx = (x - 4) % 6, ky = y - 12;
    if (kx >= 0 && kx < 4 && ky >= 0 && ky < 4 && !((kx === 0 || kx === 3) && (ky === 0 || ky === 3))) {
      if (kx === 2 && ky === 0) return '#ffffff'; // every one of them turned right up
      return kx === 1 && ky === 1 ? '#5a5060' : '#16101a';
    }
    return y === 11 ? '#fff0a8' : y === 16 ? '#a87820' : (x + y) % 5 ? '#e0b048' : '#f0cc70';
  }

  // "11" plate in the middle of the cabinet
  const px = x - 18, py = y - 30;
  if (px >= -2 && px < 7 && py >= -2 && py < 7) {
    if (TWO_ELEVENS[py] && TWO_ELEVENS[py][px] === '1') return '#ff4020';
    return px === -2 || px === 6 || py === -2 || py === 6 ? '#e0b048' : '#140c10';
  }
  // four speakers showing through woven cloth
  const sx = x < 20.5 ? 10.5 : 30.5, sy = y < 32.5 ? 27.5 : 37.5;
  const dx = x - sx, dy = y - sy, d = Math.hypot(dx, dy);
  if (d < 1.6) return dx < 0 && dy < 0 ? '#f0ecf4' : '#a8a0b4'; // dust cap
  if (d < 3.8) return shade(['#16121a', '#2a2430', '#453c4c'], 0.5 + (dx + dy) * 0.11, x, y); // cone
  if (d < 4.9) return dx + dy < 0 ? '#b8a890' : '#6c6054'; // rim
  return (x + y) % 2 ? '#4a4038' : (x * 3 + y) % 7 ? '#2e2824' : '#5c5044';
});

export const ARTEFACTS = { axe, cap, amp };
