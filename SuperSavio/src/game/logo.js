// The SUPER SAVIO BROTHERS logo: forged metal letters with bevelled edges, a
// fiery face and solid sides, split by a lightning bolt.
//
// Every letter is an outline on a 10 x 14 grid. The whole logo is bent into
// shape, lit at four times the game's resolution, then shrunk to fit.

import { makeCanvas, rng } from '../engine/pixelart.js';

const W = 440, H = 108, SS = 4; // size in game pixels, and working scale

// Each letter: its width, its outline, and any holes.
const BOWL = [[3.4, 3.2], [6, 3.2], [6.6, 3.8], [6.6, 5.4], [6, 6], [3.4, 6]];
const LETTERS = {
  S: [10, [[10.7, -0.8], [9.5, 3.7], [4, 3.4], [3.4, 4], [3.4, 5], [4, 5.5], [8.4, 5.5], [10, 7.2], [10, 12], [8, 14], [1, 14], [-0.7, 14.8], [0.5, 10.3], [6, 10.6], [6.6, 10], [6.6, 9], [6, 8.5], [1.6, 8.5], [0, 6.8], [0, 2], [2, 0], [9, 0]]],
  U: [10, [[-0.6, -0.7], [3.4, 0.3], [3.4, 10], [4, 10.6], [6, 10.6], [6.6, 10], [6.6, 0.3], [10.6, -0.7], [10, 1.2], [10, 12], [8, 14], [2, 14], [0, 12], [0, 1.2]]],
  P: [10, [[-0.7, -0.7], [1, 0], [8, 0], [10, 2], [10, 7.2], [8, 9.2], [3.4, 9.2], [3.4, 13], [1.7, 15.2], [0, 13], [0, 1.2]], BOWL],
  E: [9.4, [[-0.7, -0.7], [1, 0], [8.4, 0], [10, -0.8], [8.8, 3.6], [8, 3.3], [3.4, 3.3], [3.4, 5.5], [7, 5.5], [8.3, 4.8], [7.7, 7], [8.3, 9.1], [7, 8.4], [3.4, 8.4], [3.4, 10.7], [8, 10.7], [8.8, 10.4], [10, 14.8], [8.4, 14], [2, 14], [0, 12], [0, 1.2]]],
  R: [10, [[-0.7, -0.7], [1, 0], [8, 0], [10, 2], [10, 6.8], [8.4, 8.5], [11, 15], [7.3, 14], [4.9, 9.1], [3.4, 9.1], [3.4, 13], [1.7, 15.2], [0, 13], [0, 1.2]], BOWL],
  A: [11, [[5.5, -1.4], [7.4, 1], [11.5, 14.8], [7.7, 14], [7, 11.2], [4, 11.2], [3.3, 14], [-0.5, 14.8], [3.6, 1]], [[5.5, 4.2], [6.4, 8.3], [4.6, 8.3]]],
  V: [11, [[-0.6, -0.7], [3.5, 0.2], [5.5, 9], [7.5, 0.2], [11.6, -0.7], [7.3, 13], [5.5, 15.6], [3.7, 13]]],
  I: [3.8, [[-0.7, -0.7], [0.4, 0], [3.4, 0], [4.5, -0.7], [3.7, 1.4], [3.7, 12.6], [4.5, 14.7], [3.4, 14], [0.4, 14], [-0.7, 14.7], [0.1, 12.6], [0.1, 1.4]]],
  O: [10, [[2, 0], [8, 0], [10, 2], [10, 12], [8, 14], [2, 14], [0, 12], [0, 2]], [[3.4, 4], [4, 3.4], [6, 3.4], [6.6, 4], [6.6, 10], [6, 10.6], [4, 10.6], [3.4, 10]]],
  B: [10, [[-0.7, -0.7], [1, 0], [8, 0], [9.8, 1.8], [9.8, 5.3], [8.5, 6.9], [10, 8.5], [10, 12], [8, 14], [1, 14], [-0.7, 14.7], [0, 12.8], [0, 1.2]], [[3.4, 3], [6, 3], [6.5, 3.5], [6.5, 5], [6, 5.5], [3.4, 5.5]], [[3.4, 8.4], [6.2, 8.4], [6.7, 8.9], [6.7, 10.5], [6.2, 11], [3.4, 11]]],
  T: [10, [[-0.8, -0.8], [1, 0], [9, 0], [10.8, -0.8], [9.7, 4.2], [8.6, 3.3], [6.7, 3.3], [6.7, 13], [5, 15.4], [3.3, 13], [3.3, 3.3], [1.4, 3.3], [0.3, 4.2]]],
  H: [10, [[-0.6, -0.7], [3.4, 0.3], [3.4, 5.5], [6.6, 5.5], [6.6, 0.3], [10.6, -0.7], [10, 1.2], [10, 12.8], [10.6, 14.7], [6.6, 13.8], [6.6, 8.6], [3.4, 8.6], [3.4, 13.8], [-0.6, 14.7], [0, 12.8], [0, 1.2]]],
};
const KERN = { AV: -2.6, VI: -0.5 };
const BOLT = [[9, 0], [1.5, 8.2], [5.4, 7.6], [0, 17.5], [11, 6], [6.6, 6.4], [13.4, 0]];

// The two lines. top/bottom give the edges of the letters at u = -1 to 1
// across the logo: the first line grows towards its ends, round the second.
const LINES = [
  { text: 'SUPER|SAVIO', width: 404, top: (u) => 16 - 7 * u * u, bottom: (u) => 53 + 15 * u ** 4 },
  { text: 'BROTHERS', width: 268, top: (u) => 62 + 3 * u * u, bottom: (u) => 95 - 9 * u * u },
];

function layOut() {
  const letters = [];
  let bolt = null;
  for (const line of LINES) {
    const placed = [];
    let x = 0;
    [...line.text].forEach((ch, i) => {
      if (ch === '|') {
        bolt = { x: x + 2.6, line };
        x += 5.2;
        return;
      }
      x += KERN[line.text[i - 1] + ch] || 0;
      placed.push([ch, x]);
      x += LETTERS[ch][0] + 1.15;
    });
    const k = line.width / (x - 1.15), left = (W - line.width) / 2;
    for (const [ch, at] of placed) {
      letters.push(LETTERS[ch].slice(1).map((ring) => ring.map(([px, py]) => {
        const X = left + (at + px) * k, u = (X - W / 2) / (W / 2);
        return [X, line.top(u) + (py / 14) * (line.bottom(u) - line.top(u))];
      })));
    }
    if (bolt && bolt.line === line) bolt.x = left + bolt.x * k;
  }
  return { letters, bolt: [BOLT.map(([px, py]) => [bolt.x + (px - 6.7) * 2.3, 3 + py * 3.45])] };
}

function trace(ctx, shapes, dx = 0, dy = 0) {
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
function ramp(stops) {
  const s = stops.map(([at, c]) => [at, hex(c)]);
  return (v) => {
    let i = 1;
    while (i < s.length - 1 && v > s[i][0]) i++;
    const [a, ca] = s[i - 1], [b, cb] = s[i], k = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return ca.map((c, j) => c + (cb[j] - c) * k);
  };
}

// Polished metal reflecting a fire: bright sky, a hard horizon, then flames.
const FIRE = ramp([[0, '#fffbe0'], [0.16, '#ffec90'], [0.34, '#ffc23c'], [0.47, '#f08a1c'], [0.52, '#a83208'], [0.56, '#d8480c'], [0.72, '#ff8a1c'], [0.86, '#ffc640'], [1, '#fff0a0']]);
const ELECTRIC = ramp([[0, '#ffffff'], [0.3, '#f0fcff'], [0.55, '#a8e4ff'], [0.8, '#58b4ff'], [1, '#d8f4ff']]);
const BEVEL = 2.3 * SS;

// Paint the front of some shapes: a bevel round the edge lit from the top
// left, and the coloured face inside it.
function paintFace(shapes, colour, span, shade, seed) {
  const w = W * SS, h = H * SS;
  const [c, ctx] = makeCanvas(w, h);
  ctx.scale(SS, SS);
  ctx.fillStyle = '#fff';
  trace(ctx, shapes);
  ctx.fill('evenodd');
  const img = ctx.getImageData(0, 0, w, h), d = img.data;
  const dist = edgeDistance(d, w, h);
  const r = rng(seed), grain = Float32Array.from({ length: 997 }, () => r() - 0.5);
  for (let y = 2; y < h - 2; y++) {
    for (let x = 2; x < w - 2; x++) {
      const i = y * w + x, e = dist[i];
      if (e <= 0) continue;
      const gx = x / SS, gy = y / SS, [top, bottom] = span(gx, gy);
      // the horizon is ragged, like flames
      const lick = Math.sin(gx * 0.55) * 0.022 + Math.sin(gx * 1.31 + 2) * 0.018 + Math.sin(gx * 0.17 + 1) * 0.02;
      let v = (gy - top) / (bottom - top) + lick;
      let light = 0;
      if (e < BEVEL) {
        let nx = dist[i + 2] - dist[i - 2], ny = dist[i + 2 * w] - dist[i - 2 * w];
        const len = Math.hypot(nx, ny) || 1;
        light = (nx * 0.5 + ny * 0.86) / len; // 1 = facing the light
        v = v * 0.5 + 0.2;
      }
      let [R, G, B] = colour(Math.max(0, Math.min(1, v)));
      if (e < BEVEL) {
        const amt = light > 0 ? light * 0.78 : -light * 0.72, to = light > 0 ? [255, 252, 226] : shade;
        R += (to[0] - R) * amt;
        G += (to[1] - G) * amt;
        B += (to[2] - B) * amt;
      } else {
        const groove = e < BEVEL + SS * 0.8 ? 0.68 : 1; // dark line inside the bevel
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

function build() {
  const { letters, bolt } = layOut();
  const [big, ctx] = makeCanvas(W * SS, H * SS);
  ctx.scale(SS, SS);
  ctx.lineJoin = 'miter';
  ctx.miterLimit = 3;

  const solid = (shapes, depth, sides, edge) => {
    // soft shadow and a dark outline round everything
    for (const [width, col] of [[11, 'rgba(8,2,8,0.16)'], [8, 'rgba(8,2,8,0.28)'], [4, edge]]) {
      ctx.strokeStyle = ctx.fillStyle = col;
      ctx.lineWidth = width;
      const step = width === 4 ? 0.5 : depth;
      for (let k = 0; k <= depth; k += step) {
        trace(ctx, shapes, 0, k);
        ctx.stroke();
      }
    }
    // the sides of the letters, darker towards the back
    for (let k = depth; k > 0; k -= 0.25) {
      const c = sides(k / depth);
      ctx.fillStyle = `rgb(${c.map(Math.round).join()})`;
      trace(ctx, shapes, 0, k);
      ctx.fill('evenodd');
    }
  };
  const put = (c) => {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(c, 0, 0);
    ctx.restore();
  };

  const face = paintFace(letters, FIRE, (x, y) => {
    const u = (x - W / 2) / (W / 2), second = Math.abs(x - W / 2) < 139 && y > 58;
    const line = LINES[second ? 1 : 0];
    return [line.top(u), line.bottom(u)];
  }, [74, 10, 10], 5);
  const boltFace = paintFace([bolt], ELECTRIC, () => [3, 63], [30, 84, 190], 9);
  solid(letters, 4.5, ramp([[0, '#b4300e'], [0.4, '#7c1a0c'], [1, '#380810']]), '#160408');
  put(face);
  solid([bolt], 3, ramp([[0, '#2c6cc8'], [1, '#14205c']]), '#0a0620');
  put(boltFace);

  // shrink, in two steps to keep the edges smooth
  const shrink = (src) => {
    for (let s = SS / 2; s >= 1; s /= 2) {
      const [c, g] = makeCanvas(W * s, H * s);
      g.imageSmoothingEnabled = true;
      g.drawImage(src, 0, 0, W * s, H * s);
      src = c;
    }
    return src;
  };
  const faces = makeCanvas(W * SS, H * SS);
  faces[1].drawImage(face, 0, 0);
  faces[1].drawImage(boltFace, 0, 0);
  return { logo: shrink(big), mask: shrink(faces[0]) };
}

let art = null;
let glint = null;

export function prepareLogo() {
  art = art || build();
}

// Draw the logo with its middle at x and its top at y. A glint of light runs
// across it every few seconds.
export function drawLogo(ctx, x, y, t) {
  prepareLogo();
  const left = Math.round(x - W / 2);
  ctx.drawImage(art.logo, left, y);
  const at = (t % 4.5) / 1.1;
  if (at >= 1) return;
  glint = glint || makeCanvas(W, H);
  const [c, g] = glint, gx = -40 + at * (W + 110);
  g.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, W, H);
  for (const [off, w, a] of [[0, 26, 0.3], [6, 14, 0.45], [32, 4, 0.4]]) {
    g.fillStyle = `rgba(255,255,255,${a})`;
    g.beginPath();
    g.moveTo(gx + off, 0);
    g.lineTo(gx + off + w, 0);
    g.lineTo(gx + off + w - 44, H);
    g.lineTo(gx + off - 44, H);
    g.fill();
  }
  g.globalCompositeOperation = 'destination-in';
  g.drawImage(art.mask, 0, 0);
  ctx.drawImage(c, left, y);
}
