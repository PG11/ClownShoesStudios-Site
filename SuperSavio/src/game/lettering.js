// Forged metal lettering, for the logo and the big text on menus and cards.
//
// Every character is an outline on a 10 x 14 grid. Text is drawn at four times
// the game's resolution with bevelled edges and solid sides, then shrunk.

import { makeCanvas, rng } from '../engine/pixelart.js';

export const SS = 4; // working scale

// Each character: its width, its outline, and any holes or extra pieces.
const BOWL = [[3.4, 3.2], [6, 3.2], [6.6, 3.8], [6.6, 5.4], [6, 6], [3.4, 6]];
const RING = [[3.4, 4], [4, 3.4], [6, 3.4], [6.6, 4], [6.6, 10], [6, 10.6], [4, 10.6], [3.4, 10]];
const ROUND = [[2, 0], [8, 0], [10, 2], [10, 12], [8, 14], [2, 14], [0, 12], [0, 2]];
const EYE = [[3.9, 3.1], [6.1, 3.1], [6.6, 3.6], [6.6, 5], [6.1, 5.5], [3.9, 5.5], [3.4, 5], [3.4, 3.6]];
const SIX = [
  [[9.8, -0.6], [9, 3.4], [4, 3.4], [3.4, 4], [3.4, 5.5], [8, 5.5], [10, 7.4], [10, 12], [8, 14], [2, 14], [0, 12], [0, 2], [2, 0], [8.4, 0]],
  [[3.4, 8.6], [6, 8.6], [6.6, 9.1], [6.6, 10.2], [6, 10.8], [4, 10.8], [3.4, 10.2]],
];
export const LETTERS = {
  A: [11, [[5.5, -1.4], [7.4, 1], [11.5, 14.8], [7.7, 14], [7, 11.2], [4, 11.2], [3.3, 14], [-0.5, 14.8], [3.6, 1]], [[5.5, 4.2], [6.4, 8.3], [4.6, 8.3]]],
  B: [10, [[-0.7, -0.7], [1, 0], [8, 0], [9.8, 1.8], [9.8, 5.3], [8.5, 6.9], [10, 8.5], [10, 12], [8, 14], [1, 14], [-0.7, 14.7], [0, 12.8], [0, 1.2]], [[3.4, 3], [6, 3], [6.5, 3.5], [6.5, 5], [6, 5.5], [3.4, 5.5]], [[3.4, 8.4], [6.2, 8.4], [6.7, 8.9], [6.7, 10.5], [6.2, 11], [3.4, 11]]],
  C: [9.8, [[10.5, -0.8], [9.3, 3.7], [4, 3.4], [3.4, 4], [3.4, 10], [4, 10.6], [9.3, 10.3], [10.5, 14.8], [9, 14], [2, 14], [0, 12], [0, 2], [2, 0], [9, 0]]],
  D: [10, [[-0.7, -0.7], [1, 0], [7.4, 0], [10, 2.6], [10, 11.4], [7.4, 14], [1, 14], [-0.7, 14.7], [0, 12.8], [0, 1.2]], [[3.4, 3.3], [5.8, 3.3], [6.6, 4.1], [6.6, 9.9], [5.8, 10.7], [3.4, 10.7]]],
  E: [9.4, [[-0.7, -0.7], [1, 0], [8.4, 0], [10, -0.8], [8.8, 3.6], [8, 3.3], [3.4, 3.3], [3.4, 5.5], [7, 5.5], [8.3, 4.8], [7.7, 7], [8.3, 9.1], [7, 8.4], [3.4, 8.4], [3.4, 10.7], [8, 10.7], [8.8, 10.4], [10, 14.8], [8.4, 14], [2, 14], [0, 12], [0, 1.2]]],
  F: [9, [[-0.7, -0.7], [1, 0], [8.4, 0], [10, -0.8], [8.8, 3.6], [8, 3.3], [3.4, 3.3], [3.4, 5.7], [7, 5.7], [8.3, 5], [7.7, 7.2], [8.3, 9.3], [7, 8.6], [3.4, 8.6], [3.4, 13], [1.7, 15.2], [0, 13], [0, 1.2]]],
  G: [10, [[10.6, -0.8], [9.4, 3.7], [4, 3.4], [3.4, 4], [3.4, 10], [4, 10.6], [6.6, 10.6], [6.6, 9.3], [5, 9.3], [5.7, 6.4], [10, 6.4], [10, 12], [8, 14], [2, 14], [0, 12], [0, 2], [2, 0], [9, 0]]],
  H: [10, [[-0.6, -0.7], [3.4, 0.3], [3.4, 5.5], [6.6, 5.5], [6.6, 0.3], [10.6, -0.7], [10, 1.2], [10, 12.8], [10.6, 14.7], [6.6, 13.8], [6.6, 8.6], [3.4, 8.6], [3.4, 13.8], [-0.6, 14.7], [0, 12.8], [0, 1.2]]],
  I: [3.8, [[-0.7, -0.7], [0.4, 0], [3.4, 0], [4.5, -0.7], [3.7, 1.4], [3.7, 12.6], [4.5, 14.7], [3.4, 14], [0.4, 14], [-0.7, 14.7], [0.1, 12.6], [0.1, 1.4]]],
  J: [9, [[4.2, -0.7], [5.8, 0], [8, 0], [9.7, -0.7], [9, 1.2], [9, 12], [7, 14], [2, 14], [0, 12], [-0.4, 8.4], [3.4, 9.4], [3.4, 10], [4, 10.6], [5, 10.6], [5.6, 10], [5.6, 3.3], [4.4, 3.6]]],
  K: [10, [[-0.6, -0.7], [3.4, 0.3], [3.4, 5.2], [6.2, 0.2], [10.8, -0.7], [6.9, 6.8], [11, 15], [7.2, 14], [4.4, 8.9], [3.4, 10.2], [3.4, 13.8], [-0.6, 14.7], [0, 12.8], [0, 1.2]]],
  L: [8.8, [[-0.6, -0.7], [3.4, 0.3], [3.4, 10.7], [7.2, 10.7], [8.4, 9.9], [9.6, 14.8], [8, 14], [2, 14], [0, 12], [0, 1.2]]],
  M: [13, [[-0.7, -0.7], [3.2, 0], [6.5, 5.6], [9.8, 0], [13.7, -0.7], [13, 1.2], [13, 12.8], [13.7, 14.7], [9.7, 13.8], [9.7, 6.4], [6.5, 11.6], [3.3, 6.4], [3.3, 13.8], [-0.7, 14.7], [0, 12.8], [0, 1.2]]],
  N: [10.6, [[-0.7, -0.7], [3, 0], [7.3, 7.2], [7.3, 0.3], [11.3, -0.7], [10.6, 1.2], [10.6, 13], [9.6, 15], [7.6, 13.8], [3.3, 6.8], [3.3, 13.8], [-0.7, 14.7], [0, 12.8], [0, 1.2]]],
  O: [10, ROUND, RING],
  P: [10, [[-0.7, -0.7], [1, 0], [8, 0], [10, 2], [10, 7.2], [8, 9.2], [3.4, 9.2], [3.4, 13], [1.7, 15.2], [0, 13], [0, 1.2]], BOWL],
  Q: [10, [[2, 0], [8, 0], [10, 2], [10, 11], [11.2, 15], [8, 14], [2, 14], [0, 12], [0, 2]], RING],
  R: [10, [[-0.7, -0.7], [1, 0], [8, 0], [10, 2], [10, 6.8], [8.4, 8.5], [11, 15], [7.3, 14], [4.9, 9.1], [3.4, 9.1], [3.4, 13], [1.7, 15.2], [0, 13], [0, 1.2]], BOWL],
  S: [10, [[10.7, -0.8], [9.5, 3.7], [4, 3.4], [3.4, 4], [3.4, 5], [4, 5.5], [8.4, 5.5], [10, 7.2], [10, 12], [8, 14], [1, 14], [-0.7, 14.8], [0.5, 10.3], [6, 10.6], [6.6, 10], [6.6, 9], [6, 8.5], [1.6, 8.5], [0, 6.8], [0, 2], [2, 0], [9, 0]]],
  T: [10, [[-0.8, -0.8], [1, 0], [9, 0], [10.8, -0.8], [9.7, 4.2], [8.6, 3.3], [6.7, 3.3], [6.7, 13], [5, 15.4], [3.3, 13], [3.3, 3.3], [1.4, 3.3], [0.3, 4.2]]],
  U: [10, [[-0.6, -0.7], [3.4, 0.3], [3.4, 10], [4, 10.6], [6, 10.6], [6.6, 10], [6.6, 0.3], [10.6, -0.7], [10, 1.2], [10, 12], [8, 14], [2, 14], [0, 12], [0, 1.2]]],
  V: [11, [[-0.6, -0.7], [3.5, 0.2], [5.5, 9], [7.5, 0.2], [11.6, -0.7], [7.3, 13], [5.5, 15.6], [3.7, 13]]],
  W: [14, [[-0.6, -0.7], [3.4, 0.2], [4.5, 8.6], [5.7, 3], [8.3, 3], [9.5, 8.6], [10.6, 0.2], [14.6, -0.7], [11.6, 13.4], [10, 15.2], [8.4, 13.4], [7, 7.6], [5.6, 13.4], [4, 15.2], [2.4, 13.4]]],
  X: [10.6, [[-0.7, -0.7], [3.6, 0.2], [5.3, 4], [7, 0.2], [11.3, -0.7], [7.5, 7], [11.3, 14.7], [7, 13.8], [5.3, 10], [3.6, 13.8], [-0.7, 14.7], [3.1, 7]]],
  Y: [10.6, [[-0.7, -0.7], [3.6, 0.2], [5.3, 4.8], [7, 0.2], [11.3, -0.7], [7, 8.4], [7, 13], [5.3, 15.2], [3.6, 13], [3.6, 8.4]]],
  Z: [10, [[-0.5, -0.8], [1, 0], [10, 0], [10, 3.2], [4.6, 10.7], [8.6, 10.7], [10.2, 9.8], [10.6, 14.8], [9, 14], [0, 14], [0, 10.8], [5.4, 3.3], [1.6, 3.3], [-0.2, 4.2]]],
  0: [10, ROUND, RING],
  1: [6, [[2.4, 0], [5.8, -0.7], [5.8, 12.6], [6.6, 14.7], [1.6, 14.7], [2.4, 12.6], [2.4, 4], [-0.3, 4.8], [0.2, 2]]],
  2: [10, [[-0.4, 4.4], [0, 2], [2, 0], [8, 0], [10, 2], [10, 6.6], [8.4, 8.5], [4, 8.5], [3.4, 9.2], [3.4, 10.7], [8.6, 10.7], [10.1, 9.9], [10.6, 14.8], [9, 14], [0, 14], [0, 7.6], [1.8, 5.5], [6, 5.5], [6.6, 5], [6.6, 3.8], [6, 3.3], [3.8, 3.3]]],
  3: [10, [[-0.5, -0.7], [1, 0], [8, 0], [10, 2], [10, 5.4], [8.6, 6.9], [10, 8.5], [10, 12], [8, 14], [1, 14], [-0.5, 14.7], [0.3, 10.6], [6, 10.6], [6.6, 10], [6.6, 9], [6, 8.5], [2.6, 8.5], [2.6, 5.5], [6, 5.5], [6.6, 5], [6.6, 3.9], [6, 3.4], [0.3, 3.4]]],
  4: [10, [[-0.4, -0.7], [3.4, 0.2], [3.4, 5.8], [6.6, 5.8], [6.6, 0.2], [10.4, -0.7], [10, 1.2], [10, 13], [8.3, 15.2], [6.6, 13], [6.6, 9.1], [2, 9.1], [0, 7.1], [0, 1.2]]],
  5: [10, [[10.5, -0.8], [9.6, 3.6], [3.4, 3.4], [3.4, 5.3], [8, 5.3], [10, 7.2], [10, 12], [8, 14], [1, 14], [-0.6, 14.7], [0.4, 10.4], [6, 10.6], [6.6, 10], [6.6, 9], [6, 8.5], [0, 8.5], [0, 0], [9, 0]]],
  6: [10, ...SIX],
  7: [10, [[-0.6, -0.8], [1, 0], [10, 0], [10, 3], [5.8, 12.8], [3.2, 15], [2.2, 12.8], [6.2, 3.4], [1.4, 3.4], [-0.2, 4.3]]],
  8: [10, [[2, 0], [8, 0], [10, 2], [10, 5.4], [8.7, 7], [10, 8.6], [10, 12], [8, 14], [2, 14], [0, 12], [0, 8.6], [1.3, 7], [0, 5.4], [0, 2]], EYE, EYE.map(([x, y]) => [x, y + 5.4])],
  9: [10, ...SIX.map((ring) => ring.map(([x, y]) => [10 - x, 14 - y]))],
  '-': [6, [[0.2, 5.4], [6.2, 5.2], [5.8, 8.8], [-0.2, 8.9]]],
  '!': [3.8, [[-0.4, -0.7], [4.2, -0.7], [3.4, 8.8], [0.4, 8.8]], [[0.2, 10.6], [3.6, 10.6], [3.6, 14], [0.2, 14]]],
  '.': [3.4, [[0, 10.6], [3.4, 10.6], [3.4, 14], [0, 14]]],
  ',': [3.4, [[0, 10.6], [3.4, 10.6], [3.4, 13.4], [0.8, 17], [0, 14]]],
  "'": [3.4, [[0, -0.5], [3.4, -0.5], [2, 5]]],
  ':': [3.4, [[0, 2.6], [3.4, 2.6], [3.4, 6], [0, 6]], [[0, 9.2], [3.4, 9.2], [3.4, 12.6], [0, 12.6]]],
  '/': [7, [[4.2, -0.6], [7.4, -0.6], [2.8, 14.6], [-0.4, 14.6]]],
  '(': [5, [[5, -0.8], [3.4, 3.4], [3.4, 10.6], [5, 14.8], [2, 13.4], [0, 10.6], [0, 3.4], [2, 0.6]]],
  ')': [5, [[0, -0.8], [1.6, 3.4], [1.6, 10.6], [0, 14.8], [3, 13.4], [5, 10.6], [5, 3.4], [3, 0.6]]],
  '+': [9, [[2.9, 2.6], [6.1, 2.6], [6.1, 5.6], [9, 5.6], [9, 8.6], [6.1, 8.6], [6.1, 11.6], [2.9, 11.6], [2.9, 8.6], [0, 8.6], [0, 5.6], [2.9, 5.6]]],
  ' ': [5.5],
};
const KERN = { AV: -2.6, VI: -0.5, VO: -0.8, LT: -1.5, LY: -1.5, TA: -1.2, TO: -0.6, RT: -0.6, KO: -0.4, AY: -1.8, YA: -1.8, WA: -1.4 };
const GAP = 1.15;

// Set a line of text from x = 0: its pieces, and how wide it came out.
export function setLine(text) {
  const placed = [];
  let x = 0;
  [...text.toUpperCase()].forEach((ch, i) => {
    const shape = LETTERS[ch] || LETTERS[' '];
    x += KERN[text[i - 1] + ch] || 0;
    if (shape.length > 1) placed.push([ch, x]);
    x += shape[0] + GAP;
  });
  return { placed, width: x - GAP };
}

export function trace(ctx, shapes, dx = 0, dy = 0) {
  ctx.beginPath();
  for (const rings of shapes) {
    for (const ring of rings) {
      ring.forEach(([x, y], i) => (i ? ctx.lineTo(x + dx, y + dy) : ctx.moveTo(x + dx, y + dy)));
      ctx.closePath();
    }
  }
}

// How far each covered pixel is from the edge of its shape (in pixels).
function edgeDistance(alpha, w, h) {
  const FAR = 1e9, n = Math.max(w, h);
  const out = new Float32Array(w * h);
  for (let i = 0; i < out.length; i++) out[i] = alpha[i * 4 + 3] > 127 ? FAR : 0;
  const f = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
  const pass = (start, step, len) => {
    for (let i = 0; i < len; i++) f[i] = out[start + i * step];
    let k = 0;
    v[0] = 0;
    z[0] = -Infinity;
    z[1] = Infinity;
    for (let q = 1; q < len; q++) {
      let s;
      do {
        s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * (q - v[k]));
      } while (s <= z[k] && --k > -1);
      k++;
      v[k] = q;
      z[k] = s;
      z[k + 1] = Infinity;
    }
    k = 0;
    for (let q = 0; q < len; q++) {
      while (z[k + 1] < q) k++;
      out[start + q * step] = (q - v[k]) ** 2 + f[v[k]];
    }
  };
  for (let x = 0; x < w; x++) pass(x, w, h);
  for (let y = 0; y < h; y++) pass(y * w, 1, w);
  for (let i = 0; i < out.length; i++) out[i] = Math.sqrt(out[i]);
  return out;
}

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export function ramp(stops) {
  const s = stops.map(([at, c]) => [at, hex(c)]);
  return (v) => {
    let i = 1;
    while (i < s.length - 1 && v > s[i][0]) i++;
    const [a, ca] = s[i - 1], [b, cb] = s[i], k = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return ca.map((c, j) => c + (cb[j] - c) * k);
  };
}

// The metals: face colours top to bottom, the dark side of the bevel, the
// solid sides (front to back) and the outline.
export const METALS = {
  // polished gold reflecting a fire: bright sky, a hard horizon, then flames
  fire: {
    face: ramp([[0, '#fffbe0'], [0.16, '#ffec90'], [0.34, '#ffc23c'], [0.47, '#f08a1c'], [0.52, '#a83208'], [0.56, '#d8480c'], [0.72, '#ff8a1c'], [0.86, '#ffc640'], [1, '#fff0a0']]),
    shade: [74, 10, 10], sides: ramp([[0, '#b4300e'], [0.4, '#7c1a0c'], [1, '#380810']]), edge: '#160408',
  },
  electric: {
    face: ramp([[0, '#ffffff'], [0.3, '#f0fcff'], [0.55, '#a8e4ff'], [0.8, '#58b4ff'], [1, '#d8f4ff']]),
    shade: [30, 84, 190], sides: ramp([[0, '#2c6cc8'], [1, '#14205c']]), edge: '#0a0620',
  },
  steel: {
    face: ramp([[0, '#ffffff'], [0.3, '#e4e8f4'], [0.48, '#a8b0c8'], [0.53, '#667090'], [0.6, '#8c96b4'], [0.85, '#d8deee'], [1, '#ffffff']]),
    shade: [44, 42, 74], sides: ramp([[0, '#585c84'], [1, '#22203c']]), edge: '#0c0a18',
  },
  red: {
    face: ramp([[0, '#fff0d8'], [0.2, '#ffb890'], [0.46, '#ff6a40'], [0.52, '#b02414'], [0.6, '#d83a1c'], [0.85, '#ff7c48'], [1, '#ffc8a0']]),
    shade: [80, 8, 16], sides: ramp([[0, '#982014'], [1, '#380812']]), edge: '#180408',
  },
  blue: {
    face: ramp([[0, '#ffffff'], [0.2, '#b8ecff'], [0.46, '#50c4ff'], [0.52, '#1464b4'], [0.6, '#2484d8'], [0.85, '#64ccff'], [1, '#d0f4ff']]),
    shade: [10, 40, 110], sides: ramp([[0, '#1c58a8'], [1, '#0c1c50']]), edge: '#060a20',
  },
  dim: {
    face: ramp([[0, '#a094ac'], [0.46, '#72667e'], [0.52, '#463c52'], [1, '#85788f']]),
    shade: [34, 26, 44], sides: ramp([[0, '#352c42'], [1, '#1a1426']]), edge: '#0c0812',
  },
};

// Paint the front of some shapes on a w x h canvas (at the working scale): a
// bevel round the edge lit from the top left, and the coloured face inside it.
// span(x, y) gives the top and bottom of the letter at that point.
export function paintFace(w, h, shapes, metal, span, bevelPx, seed = 5) {
  const [c, ctx] = makeCanvas(w * SS, h * SS);
  const W = w * SS, H = h * SS, bevel = bevelPx * SS;
  ctx.scale(SS, SS);
  ctx.fillStyle = '#fff';
  trace(ctx, shapes);
  ctx.fill('evenodd');
  const img = ctx.getImageData(0, 0, W, H), d = img.data;
  const dist = edgeDistance(d, W, H);
  const r = rng(seed), grain = Float32Array.from({ length: 997 }, () => r() - 0.5);
  for (let y = 2; y < H - 2; y++) {
    for (let x = 2; x < W - 2; x++) {
      const i = y * W + x, e = dist[i];
      if (e <= 0) continue;
      const gx = x / SS, gy = y / SS, [top, bottom] = span(gx, gy);
      // the horizon is ragged, like flames
      const lick = Math.sin(gx * 0.55) * 0.022 + Math.sin(gx * 1.31 + 2) * 0.018 + Math.sin(gx * 0.17 + 1) * 0.02;
      let v = (gy - top) / (bottom - top) + lick;
      let light = 0;
      if (e < bevel) {
        const nx = dist[i + 2] - dist[i - 2], ny = dist[i + 2 * W] - dist[i - 2 * W];
        light = (nx * 0.5 + ny * 0.86) / (Math.hypot(nx, ny) || 1); // 1 = facing the light
        v = v * 0.5 + 0.2;
      }
      let [R, G, B] = metal.face(Math.max(0, Math.min(1, v)));
      if (e < bevel) {
        const amt = light > 0 ? light * 0.78 : -light * 0.72, to = light > 0 ? [255, 252, 226] : metal.shade;
        R += (to[0] - R) * amt;
        G += (to[1] - G) * amt;
        B += (to[2] - B) * amt;
      } else {
        const groove = e < bevel + bevelPx * SS * 0.35 ? 0.68 : 1; // dark line inside the bevel
        const g = groove * (1 + grain[(y * 31 + (x >> 4)) % 997] * 0.13); // brushed
        R *= g;
        G *= g;
        B *= g;
      }
      d[i * 4] = R;
      d[i * 4 + 1] = G;
      d[i * 4 + 2] = B;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// The outline, shadow and solid sides that go behind a face. ctx is scaled.
export function paintSides(ctx, shapes, metal, depth, outline = 4) {
  ctx.lineJoin = 'miter';
  ctx.miterLimit = 3;
  for (const [width, col] of [[outline * 2.75, 'rgba(8,2,8,0.16)'], [outline * 2, 'rgba(8,2,8,0.28)'], [outline, metal.edge]]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = width;
    const step = width === outline ? 0.5 : depth;
    for (let k = 0; k <= depth; k += step) {
      trace(ctx, shapes, 0, k);
      ctx.stroke();
    }
  }
  // darker towards the back
  for (let k = depth; k > 0; k -= 0.25) {
    ctx.fillStyle = `rgb(${metal.sides(k / depth).map(Math.round).join()})`;
    trace(ctx, shapes, 0, k);
    ctx.fill('evenodd');
  }
}

// Shrink from the working scale, in steps to keep the edges smooth.
export function shrink(src) {
  for (let s = SS / 2; s >= 1; s /= 2) {
    const [c, g] = makeCanvas(src.width / 2, src.height / 2);
    g.imageSmoothingEnabled = true;
    g.drawImage(src, 0, 0, c.width, c.height);
    src = c;
  }
  return src;
}

// ---- lines of text -------------------------------------------------------------
const PAD = 7;
const made = new Map();

function metalLine(text, size, metal, maxWidth) {
  const key = [text, size, metal, maxWidth].join('|');
  if (made.has(key)) return made.get(key);
  const { placed, width } = setLine(text);
  const ky = size / 14, kx = Math.min(ky * 1.15, maxWidth / width);
  const w = Math.ceil(width * kx) + PAD * 2, h = Math.ceil(size) + PAD * 2;
  const shapes = placed.map(([ch, at]) => LETTERS[ch].slice(1).map((ring) => ring.map(([x, y]) => [PAD + (at + x) * kx, PAD + y * ky])));
  const [big, ctx] = makeCanvas(w * SS, h * SS);
  ctx.scale(SS, SS);
  paintSides(ctx, shapes, METALS[metal], Math.max(1, size * 0.1), Math.max(2, Math.min(4, size * 0.12)));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(paintFace(w, h, shapes, METALS[metal], () => [PAD, PAD + size], Math.max(0.7, size * 0.055)), 0, 0);
  const line = shrink(big);
  if (made.size > 80) made.clear(); // scores change; don't keep every one
  made.set(key, line);
  return line;
}

// Draw metal text with the top of its capitals at y. size = height in pixels.
export function drawMetal(ctx, text, x, y, { size = 20, metal = 'fire', align = 'center', maxWidth = 440 } = {}) {
  const line = metalLine(text, size, metal, maxWidth);
  const left = align === 'center' ? x - line.width / 2 : align === 'right' ? x - line.width + PAD : x - PAD;
  ctx.drawImage(line, Math.round(left), Math.round(y - PAD));
}
