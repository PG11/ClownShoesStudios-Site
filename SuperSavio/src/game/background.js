// Parallax backgrounds. Each one is a sky plus several layers that scroll at
// different speeds; the layers are drawn once into strips that tile sideways.
// Anything that moves (birds, blinking lights, rain, crowds) is drawn live in
// `back` (behind the layers) or in a layer's own `live` function.
//
//   country    prairie sunset            (levels 1-1 and the title screen)
//   rodeo      the rodeo grounds         (level 1-2)
//   jazz       rainy city night          (level 2-1)
//   club       inside the great clock    (level 2-2)
//   rap        rooftops at dusk          (level 3-1)
//   party      block party by night      (level 3-2)
//   backstage  all the bonus rooms

import { makeCanvas, rng } from '../engine/pixelart.js';
import { drawText } from '../engine/font.js';

const W = 512;
const H = 272;

// ---- helpers --------------------------------------------------------------

function box(ctx, col, x, y, w, h) {
  ctx.fillStyle = col;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function disc(ctx, col, x, y, r) {
  ctx.fillStyle = col;
  for (let dy = -r; dy <= r; dy++) {
    const half = Math.round(Math.sqrt(r * r - dy * dy));
    ctx.fillRect(Math.round(x - half), Math.round(y + dy), half * 2, 1);
  }
}

function poly(ctx, col, pts) {
  ctx.fillStyle = col;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.fill();
}

// A strip that tiles without a seam: everything is drawn twice, the second
// time one strip-width to the left, so shapes can run off the right edge.
// `draw` gets a fresh random generator each time, so both copies match.
function strip(seed, draw) {
  const [c, ctx] = makeCanvas(W, H);
  draw(ctx, rng(seed));
  ctx.translate(-W, 0);
  draw(ctx, rng(seed));
  return c;
}

// A 16-bit style sky: bands of colour, dithered where they meet.
function sky(bands, seed, stars = 0, starCol = '#ffffff') {
  const [c, ctx] = makeCanvas(480, H);
  const bh = 206 / bands.length;
  bands.forEach((col, i) => box(ctx, col, 0, i * bh, 480, i === bands.length - 1 ? H : bh + 1));
  for (let i = 1; i < bands.length; i++) {
    const y = Math.round(i * bh);
    for (let x = 0; x < 480; x += 2) {
      box(ctx, bands[i], x, y - 2, 1, 1);
      box(ctx, bands[i], x + 1, y - 1, 1, 1);
      if (x % 4 === 0) box(ctx, bands[i], x, y - 4, 1, 1);
      box(ctx, bands[i - 1], x, y + 1, 1, 1);
      if (x % 4 === 0) box(ctx, bands[i - 1], x + 2, y + 3, 1, 1);
    }
  }
  const r = rng(seed);
  for (let i = 0; i < stars; i++) {
    ctx.globalAlpha = 0.3 + r() * 0.6;
    box(ctx, starCol, r() * 480, r() * 120, 1, 1);
  }
  ctx.globalAlpha = 1;
  return c;
}

// Height of a rolling line at x; only whole waves, so it tiles.
const roll = (x, base, parts) => parts.reduce((y, [amp, waves, ph]) => y + Math.sin((x / W) * Math.PI * 2 * waves + ph) * amp, base);

// Fill everything below a rolling line, with a lit edge and some texture.
function land(ctx, r, base, parts, cols) {
  for (let x = 0; x < W; x++) {
    const y = Math.round(roll(x, base, parts));
    box(ctx, cols.body, x, y, 1, H - y);
    box(ctx, cols.lit, x, y, 1, 2);
    if (cols.mid && (x + y) % 2) box(ctx, cols.lit, x, y + 3, 1, 1);
  }
  for (let i = 0; i < (cols.tufts || 0); i++) {
    const x = r() * W, y = roll(x, base, parts) + 5 + r() * 50;
    box(ctx, cols.dark, x, y, 2 + r() * 7, 1);
    if (r() < 0.4) box(ctx, cols.lit, x, y - 1, 2, 1);
  }
}

// ---------------------------------------------------------------------------
// WORLD 1: prairie
// ---------------------------------------------------------------------------
const PRAIRIE = ['#28307c', '#35429a', '#5154ac', '#7c5caa', '#ac649e', '#d8708a', '#f08a6c', '#fcae60', '#ffd078', '#ffe6a0'];

function cloudStrip(seed, n, top, span, cols) {
  return strip(seed, (out, r) => {
    for (let i = 0; i < n; i++) {
      const [cloud, ctx] = makeCanvas(160, 60); // each on its own, so they can overlap
      const px = Math.round(r() * W), py = Math.round(top + r() * span) - 35, cx = 30, cy = 35;
      const puffs = 4 + Math.floor(r() * 5), s = 0.6 + r() * 0.7;
      const blobs = [];
      for (let j = 0; j < puffs; j++) blobs.push([cx + j * 11 * s, cy - Math.sin(((j + 0.5) / puffs) * Math.PI) * 9 * s + r() * 2, Math.round((6 + r() * 5) * s)]);
      for (const [x, y, rad] of blobs) disc(ctx, cols[0], x, y + 2, rad);
      for (const [x, y, rad] of blobs) disc(ctx, cols[1], x - 1, y, rad - 1);
      for (const [x, y, rad] of blobs) disc(ctx, cols[2], x - 2, y - 2, Math.max(1, rad - 4));
      // flat bottom with a soft, broken edge
      const right = blobs[blobs.length - 1][0];
      ctx.clearRect(Math.round(cx - 20), Math.round(cy + 5), Math.round(right - cx + 40), 14);
      box(ctx, cols[0], cx - 7 * s, cy + 3, right - cx + 14 * s, 2);
      for (let k = 0; k < 4; k++) box(ctx, cols[0], cx + r() * (right - cx), cy + 6 + r() * 4, 8 + r() * 12, 1);
      out.drawImage(cloud, px, py);
    }
  });
}

// Far-off buttes: hazy, flat colour.
const farButtes = () => strip(33, (ctx, r) => {
  for (let x = 0; x < W - 30; x += 46 + r() * 50) {
    const w = 26 + r() * 46, h = 14 + r() * 26;
    poly(ctx, '#b4648c', [[x, 200], [x + 7, 196 - h], [x + w - 7, 196 - h], [x + w, 200]]);
    box(ctx, '#cc7a92', x + 7, 196 - h, w - 14, 1);
  }
  box(ctx, '#b4648c', 0, 196, W, 76);
});

// Nearer mesas: layers of rock, a lit side, a shaded side and rubble.
const mesas = () => strip(3, (ctx, r) => {
  box(ctx, '#86405e', 0, 198, W, 74);
  for (let x = 0; x < W - 40; ) {
    const w = 46 + r() * 74, h = 34 + r() * 46, slope = 7 + r() * 8, top = 200 - h;
    poly(ctx, '#984a68', [[x, 200], [x + slope, top], [x + w - slope, top], [x + w, 200]]);
    poly(ctx, '#7a3a58', [[x + w * 0.66, 200], [x + w * 0.7, top], [x + w - slope, top], [x + w, 200]]); // shaded side
    box(ctx, '#e08a74', x + slope, top, w - slope * 2, 2); // sunlit rim
    box(ctx, '#c06a6c', x + slope, top + 2, w - slope * 2, 2);
    for (let y = top + 9; y < 196; y += 7 + r() * 5) {
      const k = (y - top) / h, l = x + slope * (1 - k), rr = x + w - slope * (1 - k);
      box(ctx, '#86405e', l + 1, y, rr - l - 2, 1);
      box(ctx, '#b05a6c', l + 1, y + 1, (rr - l) * 0.6, 1);
    }
    for (let i = 0; i < 6; i++) box(ctx, '#7a3a58', x + slope + 3 + r() * (w - slope * 2 - 8), top + 4 + r() * h * 0.5, 1, 6 + r() * 16); // cracks
    // a lone spire beside some of them
    if (r() < 0.5) {
      const sx = x + w + 5, sh = 20 + r() * 22;
      poly(ctx, '#984a68', [[sx, 200], [sx + 3, 200 - sh], [sx + 8, 200 - sh], [sx + 12, 200]]);
      box(ctx, '#e08a74', sx + 3, 200 - sh, 5, 2);
      box(ctx, '#7a3a58', sx + 7, 202 - sh, 2, sh);
    }
    for (let i = 0; i < 12; i++) box(ctx, r() < 0.5 ? '#984a68' : '#6e3450', x - 4 + r() * (w + 8), 198 + r() * 5, 2 + r() * 3, 2);
    x += w + 14 + r() * 40;
  }
});

function barn(ctx, x, y) {
  box(ctx, '#6e3028', x, y - 22, 34, 22);
  poly(ctx, '#4a2420', [[x - 4, y - 21], [x + 3, y - 33], [x + 17, y - 40], [x + 31, y - 33], [x + 38, y - 21]]);
  poly(ctx, '#6e3028', [[x + 2, y - 21], [x + 7, y - 31], [x + 17, y - 36], [x + 27, y - 31], [x + 32, y - 21]]);
  for (let i = 3; i < 34; i += 4) box(ctx, '#5c2822', x + i, y - 24, 1, 24);
  box(ctx, '#d8a080', x + 11, y - 16, 12, 16);
  box(ctx, '#5c2822', x + 12, y - 15, 10, 15);
  ctx.strokeStyle = '#d8a080';
  ctx.strokeRect(x + 12.5, y - 14.5, 9, 14);
  poly(ctx, '#d8a080', [[x + 12, y - 15], [x + 13, y - 15], [x + 22, y], [x + 21, y]]);
  box(ctx, '#ffd070', x + 14, y - 29, 6, 5); // hayloft light
}

function cactus(ctx, x, y, s, col, lit) {
  box(ctx, col, x, y - 20 * s, 4 * s, 20 * s);
  box(ctx, col, x - 6 * s, y - 12 * s, 6 * s, 3 * s);
  box(ctx, col, x - 6 * s, y - 17 * s, 3 * s, 6 * s);
  box(ctx, col, x + 4 * s, y - 9 * s, 5 * s, 3 * s);
  box(ctx, col, x + 7 * s, y - 15 * s, 3 * s, 7 * s);
  box(ctx, lit, x, y - 20 * s, 1, 20 * s);
}

const HILLS = [[9, 2, 0.4], [4, 5, 1]];
const hills = () => strip(8, (ctx, r) => {
  // a ridge of pines behind
  for (let x = 0; x < W; x += 5 + r() * 9) {
    const h = 8 + r() * 12, y = roll(x, 203, HILLS) + 3;
    for (let k = 0; k < h; k += 2) box(ctx, '#8a4a44', x - k / 3.4, y - h + k, (k / 3.4) * 2 + 1, 2);
  }
  land(ctx, r, 203, HILLS, { body: '#ac6a44', lit: '#dc985c', dark: '#965a3a', tufts: 90, mid: true });
  // ploughed fields
  for (const [fx, fw] of [[20, 60], [250, 70], [410, 70]]) {
    for (let i = 0; i < 9; i++) for (let x = fx + i * 2; x < fx + fw - i; x += 1) if ((x + i) % 3) box(ctx, '#c8844e', x, roll(x, 214 + i * 5, HILLS), 1, 1);
  }
  barn(ctx, 92, roll(108, 205, HILLS));
  // grain silo
  const sy = roll(138, 205, HILLS);
  box(ctx, '#946858', 134, sy - 34, 11, 34);
  box(ctx, '#b88a70', 135, sy - 34, 3, 34);
  disc(ctx, '#7a5048', 139.5, sy - 34, 5);
  for (let y = sy - 28; y < sy; y += 6) box(ctx, '#7a5048', 134, y, 11, 1);
  // windmill tower (the blades are live)
  const wy = roll(331, 206, HILLS);
  for (let y = 0; y < 40; y++) {
    const half = 1 + y / 9;
    box(ctx, '#643830', 331 - half, wy - 40 + y, 1, 1);
    box(ctx, '#643830', 331 + half, wy - 40 + y, 1, 1);
    if (y % 8 === 0) box(ctx, '#643830', 331 - half, wy - 40 + y, half * 2, 1);
  }
  // telegraph poles
  for (const x of [190, 235, 280]) {
    const y = roll(x, 205, HILLS);
    box(ctx, '#643830', x, y - 30, 2, 31);
    box(ctx, '#643830', x - 5, y - 27, 12, 1);
    for (let k = 0; k < 45 && x < 280; k++) box(ctx, '#7c4a40', x + k, y - 27 + Math.sin((k / 45) * Math.PI) * 5 + (k / 45) * (roll(x + 45, 205, HILLS) - y), 1, 1);
  }
  // cattle
  for (const x of [45, 58, 270, 440, 462, 478]) {
    const y = roll(x, 217, HILLS);
    box(ctx, '#5c342c', x, y - 6, 9, 4);
    box(ctx, '#5c342c', x + 8, y - 8, 4, 3);
    for (const l of [0, 2, 6, 8]) box(ctx, '#5c342c', x + l, y - 2, 1, 3);
    box(ctx, '#e8c0a0', x + 3, y - 6, 2, 2);
  }
});

// Right behind the action: scrub, cacti, rocks and a split-rail fence.
const SCRUB = [[4, 3, 0], [2, 7, 2]];
const scrub = () => strip(52, (ctx, r) => {
  land(ctx, r, 219, SCRUB, { body: '#8a4e38', lit: '#b87048', dark: '#74402e', tufts: 70 });
  for (let x = 130; x < 300; x += 17) {
    const y = roll(x, 219, SCRUB);
    box(ctx, '#5c3226', x, y - 13, 3, 15);
    box(ctx, '#a4684a', x, y - 13, 1, 13);
    for (const h of [10, 5]) if (r() < 0.85) box(ctx, '#6e3e2e', x + 2, y - h, 16, 2);
  }
  for (const [x, s] of [[40, 1.4], [96, 0.9], [345, 1.6], [430, 1]]) cactus(ctx, x, roll(x, 221, SCRUB), s, '#54462e', '#86713e');
  for (let i = 0; i < 16; i++) {
    const x = r() * W, y = roll(x, 220, SCRUB), w = 5 + r() * 9;
    disc(ctx, '#6a3c30', x, y, Math.round(w / 2)); // rocks and bushes
    box(ctx, '#9c604a', x - w / 4, y - w / 2 + 1, w / 2, 1);
  }
});

function bigSun(ctx, x, y, r, cols) {
  ctx.globalAlpha = 0.16;
  disc(ctx, cols[0], x, y, r + 16);
  ctx.globalAlpha = 0.3;
  disc(ctx, cols[0], x, y, r + 7);
  ctx.globalAlpha = 1;
  disc(ctx, cols[0], x, y, r);
  for (let i = 0; i < 6; i++) box(ctx, cols[1], x - r, y + 2 + i * 4, r * 2, 1 + i * 0.4);
}

function birds(ctx, time, col) {
  for (let i = 0; i < 5; i++) {
    const x = ((time * 14 + i * 13 + (i > 2 ? 190 : 0)) % 560) - 40, y = 48 + i * 6 + Math.sin(time + i) * 3 + (i > 2 ? 22 : 0);
    const up = Math.sin(time * 7 + i * 2) > 0 ? -2 : 1;
    box(ctx, col, x, y, 2, 1);
    box(ctx, col, x - 3, y + up, 3, 1);
    box(ctx, col, x + 2, y + up, 3, 1);
  }
}

function blades(ctx, off, time) {
  // the windmill on the hills layer
  const cx = 331 - off, cy = Math.round(roll(331, 206, HILLS)) - 41;
  for (let i = 0; i < 8; i++) {
    const a = time * 0.9 + (i * Math.PI) / 4;
    for (let k = 2; k < 12; k++) box(ctx, k > 5 ? '#8a5040' : '#643830', cx + Math.cos(a) * k, cy + Math.sin(a) * k, k > 5 ? 2 : 1, k > 5 ? 2 : 1);
  }
}

// ---- rodeo grounds ----------------------------------------------------------
const BUNTING = ['#c83848', '#e8d8b0', '#4058a0'];

// The grandstand: rows of people (they bob about, see `crowd`), a roof with
// flags, bunting and painted boards along the front.
const stand = () => strip(61, (ctx, r) => {
  box(ctx, '#4a2834', 0, 138, W, 84);
  for (let row = 0; row < 4; row++) {
    box(ctx, '#63343a', 0, 154 + row * 15, W, 3);
    box(ctx, '#3a1e2a', 0, 157 + row * 15, W, 2);
  }
  box(ctx, '#7a3038', 0, 128, W, 8);
  for (let x = 0; x < W; x += 16) box(ctx, '#d8b890', x, 128, 8, 8);
  box(ctx, '#3a1e2a', 0, 136, W, 3);
  for (let x = 0; x < W; x += 64) {
    box(ctx, '#82503c', x, 132, 4, 90); // posts
    box(ctx, '#b07850', x, 132, 1, 90);
    box(ctx, '#82503c', x + 1, 104, 2, 26); // flagpole
  }
  for (let x = 0; x < W; x += 8) {
    const y = 139 + Math.sin(((x % 64) / 64) * Math.PI) * 9;
    poly(ctx, BUNTING[(x / 8) % 3], [[x, y], [x + 7, y], [x + 3.5, y + 7]]);
  }
  box(ctx, '#7c4630', 0, 214, W, 58);
  box(ctx, '#b4704a', 0, 214, W, 2);
  for (let x = 0; x < W; x += 32) {
    box(ctx, '#5a3024', x, 216, 1, 56);
    // boards painted with stars
    const star = [];
    for (let i = 0; i < 10; i++) star.push([x + 16 + Math.sin((i * Math.PI) / 5) * (i % 2 ? 3 : 8), 230 - Math.cos((i * Math.PI) / 5) * (i % 2 ? 3 : 8)]);
    poly(ctx, r() < 0.5 ? '#c89058' : '#9c5c40', star);
  }
});

const crowdCols = { country: ['#8a4a50', '#5a5484', '#a87850', '#6a6a50', '#94605c'], rap: ['#4a3468', '#683058', '#304a70', '#5a2a48', '#3c3c62'] };
function crowd(ctx, off, time, opts) {
  for (let row = 0; row < opts.rows; row++) {
    for (let i = 0; i < Math.floor(W / 12); i++) {
      const id = i * 7 + row * 13;
      const x = ((i * 12 + (row % 2) * 6 - off) % W + W) % W - 12;
      if (x > 482) continue;
      const jump = Math.max(0, Math.sin(time * opts.speed + id * 1.7)) * opts.hop;
      const y = opts.y + row * opts.gap - jump;
      box(ctx, opts.cols[id % 5], x, y, 8, 9);
      box(ctx, opts.skin[id % 3], x + 2, y - 5, 4, 5);
      if (id % 3 === 0) {
        box(ctx, opts.hat, x, y - 5, 8, 1);
        box(ctx, opts.hat, x + 2, y - 8, 4, 3);
      }
      if (jump > opts.hop * 0.6) {
        box(ctx, opts.skin[id % 3], x - 1, y - 5, 2, 6); // arms up
        box(ctx, opts.skin[id % 3], x + 7, y - 5, 2, 6);
      }
    }
  }
}

function flags(ctx, off, time) {
  for (let i = 0; i < 9; i++) {
    const x = i * 64 + 3 - (off % 64);
    for (let k = 0; k < 16; k++) box(ctx, BUNTING[i % 3 === 1 ? 1 : 0], x + k, 105 + Math.sin(time * 5 + k * 0.5 + i) * 1.6, 1, 9);
  }
}

// ---------------------------------------------------------------------------
// Cities (worlds 2 and 3)
// ---------------------------------------------------------------------------

// A row of buildings with windows, ledges, rooftop clutter and (if `detail`)
// fire escapes, awnings and neon.
function skyline(seed, o) {
  return strip(seed, (ctx, r) => {
    for (let x = 0; x < W - o.minW * 0.6; ) {
      const w = Math.round(o.minW + r() * (o.maxW - o.minW)), h = Math.round(o.minH + r() * (o.maxH - o.minH)), top = o.base - h;
      const body = o.bodies[Math.floor(r() * o.bodies.length)];
      box(ctx, body, x, top, w, H - top);
      box(ctx, o.shade, x + w - 5, top, 5, H - top);
      box(ctx, o.edge, x, top, w, 2);
      box(ctx, o.edge, x, top, 1, H - top);
      if (r() < 0.6) {
        box(ctx, body, x + 5, top - 5, w - 12, 5); // set-back top storey
        box(ctx, o.edge, x + 5, top - 5, w - 12, 1);
      }
      const kind = r(); // rooftop clutter
      if (kind < 0.28) {
        const tx = x + 6 + r() * Math.max(1, w - 26);
        box(ctx, o.shade, tx, top - 22, 14, 13); // water tank
        poly(ctx, o.edge, [[tx - 1, top - 22], [tx + 7, top - 29], [tx + 15, top - 22]]);
        for (const l of [1, 12]) box(ctx, o.shade, tx + l, top - 9, 1, 9);
        for (let y = top - 20; y < top - 10; y += 4) box(ctx, o.edge, tx, y, 14, 1);
      } else if (kind < 0.5) {
        box(ctx, o.shade, x + w / 2, top - 24, 1, 24); // aerial
        for (const y of [22, 18, 14]) box(ctx, o.shade, x + w / 2 - 4, top - y, 9, 1);
      } else if (kind < 0.75) {
        for (let k = 0; k < 2; k++) box(ctx, o.shade, x + 6 + k * 12, top - 6, 8, 6); // vents
      }
      const step = o.step;
      for (let wy = top + 7; wy < o.base + 6; wy += step + 1) {
        if (o.detail && r() < 0.2) box(ctx, o.shade, x + 1, wy - 3, w - 6, 1); // ledge
        for (let wx = x + 5; wx < x + w - 8; wx += step) {
          const lit = r() < o.lit;
          box(ctx, lit ? o.windows[Math.floor(r() * o.windows.length)] : o.dark, wx, wy, o.ww, o.wh);
          if (lit && o.ww > 2 && r() < 0.4) box(ctx, body, wx + 1, wy + 1, 1, o.wh - 1); // curtains, people
        }
      }
      if (o.detail) {
        if (r() < 0.45 && w > 40) {
          const fx = x + 8 + r() * (w - 38); // fire escape
          for (let y = top + 16; y < o.base - 8; y += 18) {
            box(ctx, o.iron, fx, y, 22, 1);
            for (let k = 0; k < 22; k += 3) box(ctx, o.iron, fx + k, y - 4, 1, 4);
            for (let k = 0; k < 16; k++) box(ctx, o.iron, fx + 3 + k, y + k, 2, 1);
          }
        }
        if (o.neon && r() < 0.75) neon(ctx, r, x + 6, top + 12 + r() * 14, w, o.neon);
      }
      x += w + r() * o.gap;
    }
  });
}

function neon(ctx, r, x, y, w, cols) {
  const col = cols[Math.floor(r() * cols.length)], kind = Math.floor(r() * 3);
  if (kind === 0) {
    // tall sign with stacked bars of "lettering"
    box(ctx, '#0e0818', x, y, 13, 46);
    ctx.globalAlpha = 0.25;
    box(ctx, col, x - 3, y - 3, 19, 52);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col;
    ctx.strokeRect(Math.round(x) + 1.5, Math.round(y) + 1.5, 10, 43);
    for (let k = 0; k < 5; k++) {
      box(ctx, '#fff0ff', x + 4, y + 5 + k * 8, 5, 1);
      box(ctx, col, x + 4 + (k % 2) * 4, y + 5 + k * 8, 1, 5);
      if (k % 2) box(ctx, col, x + 4, y + 9 + k * 8, 5, 1);
    }
  } else if (kind === 1 && w > 44) {
    // cocktail glass
    ctx.globalAlpha = 0.2;
    disc(ctx, col, x + 14, y + 12, 17);
    ctx.globalAlpha = 1;
    for (let k = 0; k < 9; k++) {
      box(ctx, col, x + 5 + k, y + 3 + k, 2, 1);
      box(ctx, col, x + 22 - k, y + 3 + k, 2, 1);
    }
    box(ctx, col, x + 4, y + 2, 21, 1);
    box(ctx, col, x + 14, y + 12, 1, 9);
    box(ctx, col, x + 9, y + 21, 11, 1);
    disc(ctx, '#60ff90', x + 18, y + 5, 2);
  } else if (w > 44) {
    // a note
    ctx.globalAlpha = 0.2;
    disc(ctx, col, x + 13, y + 11, 16);
    ctx.globalAlpha = 1;
    disc(ctx, col, x + 7, y + 19, 3);
    disc(ctx, col, x + 19, y + 17, 3);
    box(ctx, col, x + 9, y + 3, 2, 16);
    box(ctx, col, x + 21, y + 1, 2, 16);
    poly(ctx, col, [[x + 9, y + 3], [x + 23, y], [x + 23, y + 4], [x + 9, y + 7]]);
  }
}

// Street level in the jazz city: shopfronts, awnings, lit doorways.
const shopfronts = () => strip(71, (ctx, r) => {
  const awn = [['#7a2848', '#b8a0b0'], ['#284878', '#a0b0c0'], ['#2e5c50', '#a0c0b0'], ['#70481e', '#c8b090']];
  for (let x = 0; x < W - 20; x += 64) {
    box(ctx, r() < 0.5 ? '#231834' : '#1c1a38', x, 160, 64, 112);
    box(ctx, '#3a2c50', x, 160, 64, 2);
    box(ctx, '#120c20', x + 62, 160, 2, 112);
    for (let y = 166; y < 182; y += 4) for (let k = (y / 4) % 2 ? 0 : 4; k < 60; k += 8) box(ctx, '#2c2040', x + k, y, 7, 1);
    const [a, b] = awn[Math.floor(r() * 4)];
    for (let k = 0; k < 52; k += 4) {
      box(ctx, (k / 4) % 2 ? a : b, x + 5 + k, 184, 4, 8);
      disc(ctx, (k / 4) % 2 ? a : b, x + 7 + k, 192, 2);
    }
    box(ctx, '#0e0a18', x + 5, 196, 52, 40);
    const glow = r() < 0.75;
    box(ctx, glow ? '#c88438' : '#2a2444', x + 8, 198, 27, 22); // window
    if (glow) {
      box(ctx, '#e8b058', x + 8, 198, 27, 8);
      const px = x + 12 + r() * 8; // someone at a table, and a lamp
      disc(ctx, '#5a3020', px, 209, 3);
      box(ctx, '#5a3020', px - 4, 212, 9, 8);
      box(ctx, '#5a3020', px + 8, 214, 9, 2);
      box(ctx, '#fff0b0', px + 11, 209, 4, 3);
    }
    box(ctx, '#0e0a18', x + 21, 198, 1, 22);
    box(ctx, '#4a2030', x + 40, 198, 14, 38); // door
    box(ctx, glow ? '#e8b058' : '#2a2444', x + 43, 202, 8, 10);
    box(ctx, '#e0b050', x + 51, 217, 1, 2);
  }
});

function rain(ctx, time) {
  ctx.fillStyle = 'rgba(160,170,230,0.4)';
  for (let i = 0; i < 80; i++) {
    const deep = i % 3;
    const x = ((i * 73 - time * (30 + deep * 20)) % 500 + 500) % 500 - 10;
    const y = (i * 131 + time * (420 + deep * 120)) % 290 - 18;
    ctx.fillRect(Math.round(x), Math.round(y), 1, 4 + deep * 2);
  }
}

function moon(ctx, x, y, r) {
  ctx.globalAlpha = 0.1;
  disc(ctx, '#d8d4ff', x, y, r + 18);
  disc(ctx, '#d8d4ff', x, y, r + 8);
  ctx.globalAlpha = 1;
  disc(ctx, '#dcd8f4', x, y, r);
  disc(ctx, '#bcb6dc', x - 6, y - 3, 4);
  disc(ctx, '#bcb6dc', x + 7, y + 6, 3);
  disc(ctx, '#c8c2e4', x + 4, y - 9, 2);
}

// ---- inside the clock -------------------------------------------------------
function gear(ctx, x, y, r, teeth, a0, body, lit, hole) {
  for (let i = 0; i < teeth; i++) {
    const a = a0 + (i / teeth) * Math.PI * 2;
    const c = Math.cos(a), s = Math.sin(a), w = (r * 2.2) / teeth;
    poly(ctx, body, [[x + c * (r - 2) - s * w, y + s * (r - 2) + c * w], [x + c * (r + 5) - s * w * 0.6, y + s * (r + 5) + c * w * 0.6], [x + c * (r + 5) + s * w * 0.6, y + s * (r + 5) - c * w * 0.6], [x + c * (r - 2) + s * w, y + s * (r - 2) - c * w]]);
  }
  disc(ctx, body, x, y, r);
  disc(ctx, lit, x, y, r - 4);
  disc(ctx, body, x, y, r - 6);
  for (let i = 0; i < 5; i++) {
    const a = a0 + (i / 5) * Math.PI * 2;
    disc(ctx, hole, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, Math.max(2, Math.round(r * 0.17)));
  }
  disc(ctx, lit, x, y, Math.max(2, Math.round(r * 0.16)));
}

const clockWall = () => strip(81, (ctx, r) => {
  for (let y = 0; y < H; y += 8) {
    for (let x = (y / 8) % 2 ? 0 : 10; x < W; x += 20) {
      box(ctx, ['#1c1830', '#1f1a36', '#191529'][Math.floor(r() * 3)], x, y, 19, 7);
    }
  }
  // arched windows with the moonlit city outside
  for (let x = 30; x < W; x += 128) {
    disc(ctx, '#0e0a1c', x + 24, 70, 25);
    box(ctx, '#0e0a1c', x - 1, 70, 50, 92);
    disc(ctx, '#2c3468', x + 24, 70, 22);
    box(ctx, '#2c3468', x + 2, 70, 44, 88);
    for (let k = 0; k < 44; k += 9) {
      const h = 14 + r() * 38;
      box(ctx, '#1c1c44', x + 2 + k, 158 - h, 8, h);
      for (let w = 0; w < 3; w++) if (r() < 0.6) box(ctx, '#e0b060', x + 4 + k + (w % 2) * 3, 162 - h + w * 6, 1, 2);
    }
    for (let k = 1; k < 4; k++) box(ctx, '#0e0a1c', x + 2 + k * 11, 48, 1, 110);
    for (let y = 70; y < 158; y += 22) box(ctx, '#0e0a1c', x + 2, y, 44, 1);
    box(ctx, '#3c3458', x - 3, 162, 54, 4);
  }
});

const pipes = () => strip(82, (ctx, r) => {
  // brass organ pipes, girders and dials
  for (let x = 96; x < W; x += 128) {
    for (let k = 0; k < 7; k++) {
      const h = 60 + Math.sin(((k + 0.5) / 7) * Math.PI) * 50, px = x + k * 8;
      box(ctx, '#6a4a28', px, 214 - h, 7, h + 58);
      box(ctx, '#a8803c', px + 1, 214 - h, 2, h + 58);
      box(ctx, '#3c2818', px + 2, 202 - h * 0.2, 3, 5);
      box(ctx, '#c8a050', px, 214 - h, 7, 2);
    }
    box(ctx, '#4a2c20', x - 4, 206, 64, 66);
    box(ctx, '#7a4a30', x - 4, 206, 64, 2);
    for (let k = 0; k < 4; k++) {
      disc(ctx, '#c8a050', x + 6 + k * 15, 218, 5);
      disc(ctx, '#e8e0c8', x + 6 + k * 15, 218, 3);
      const a = r() * 6;
      box(ctx, '#b02020', x + 6 + k * 15 + Math.cos(a) * 2, 218 + Math.sin(a) * 2, 2, 1);
    }
  }
  box(ctx, '#2a2440', 0, 30, W, 7);
  box(ctx, '#443a60', 0, 30, W, 1);
  for (let x = 0; x < W; x += 16) box(ctx, '#443a60', x + 7, 33, 2, 2);
});

function clockwork(ctx, off, time) {
  for (let i = -1; i < 5; i++) {
    const x = i * 170 - (off % 170) + 60;
    gear(ctx, x, 96, 30, 14, time * 0.35, '#3c3050', '#54456c', '#1c1830');
    gear(ctx, x + 45, 122, 17, 8, -time * 0.61, '#4a3a38', '#6c5440', '#1c1830');
    gear(ctx, x - 30, 138, 12, 6, -time * 0.85, '#4a3a38', '#6c5440', '#1c1830');
    // pendulum
    const a = Math.sin(time * 1.7 + i) * 0.35, px = x + 100 + Math.sin(a) * 92, py = 37 + Math.cos(a) * 92;
    ctx.strokeStyle = '#6c5440';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 100, 37);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.lineWidth = 1;
    disc(ctx, '#7a5a34', px, py, 9);
    disc(ctx, '#a8803c', px - 1, py - 1, 6);
  }
}

// ---- rap rooftops -------------------------------------------------------------
const graffiti = () => strip(44, (ctx, r) => {
  box(ctx, '#57302e', 0, 180, W, 92);
  for (let y = 183, row = 0; y < H; y += 5, row++) {
    box(ctx, '#452522', 0, y, W, 1);
    for (let x = row % 2 ? 0 : 6; x < W; x += 12) {
      box(ctx, '#452522', x, y, 1, 5);
      if (r() < 0.14) box(ctx, r() < 0.5 ? '#683a34' : '#4c2826', x + 1, y + 1, 11, 4);
    }
  }
  box(ctx, '#7e483c', 0, 177, W, 4);
  box(ctx, '#a8685a', 0, 177, W, 1);
  const cols = ['#c84484', '#3c9cc0', '#d0b040', '#4cb868', '#cc6c34', '#8c5cc4'];
  // big bubble pieces
  for (let i = 0; i < 4; i++) {
    const gx = 14 + i * 128, word = ['BASS', 'DROP', 'BEAT', 'SPIN'][i];
    for (let j = 0; j < 4; j++) {
      const lx = gx + j * 17, ly = 187 + Math.round(r() * 4), c = cols[(i * 2 + (j % 2)) % 6];
      drawText(ctx, word[j], lx + 2, ly + 2, { scale: 3, color: '#18101c', outline: '#18101c' });
      drawText(ctx, word[j], lx, ly, { scale: 3, color: c, outline: '#18101c' });
      if (r() < 0.7) box(ctx, c, lx + 4 + r() * 6, ly + 22, 1, 3 + r() * 8); // drips
    }
  }
  // posters, tags, and a steel door
  for (let i = 0; i < 4; i++) {
    const x = 92 + i * 128;
    box(ctx, '#c8b898', x, 188, 13, 18);
    box(ctx, cols[i], x + 1, 189, 11, 9);
    disc(ctx, '#201420', x + 6, 193, 3);
    for (let k = 0; k < 3; k++) box(ctx, '#584840', x + 2, 200 + k * 2, 9, 1);
    for (let k = 0; k < 12; k++) box(ctx, cols[(i + 2) % 6], x + 17 + k, 199 + Math.sin(k * 1.3) * 3, 1, 2);
  }
  // dusk shadow over the lot, so it stays behind the action
  ctx.globalAlpha = 0.2;
  box(ctx, '#1c0c24', 0, 177, W, 95);
  ctx.globalAlpha = 1;
});

// Nearer rooftops: satellite dishes, washing lines, pigeon lofts.
const roofClutter = () => strip(45, (ctx, r) => {
  for (let x = 0; x < W - 30; ) {
    const w = 70 + r() * 70, top = 166 - r() * 24;
    box(ctx, '#331a30', x, top, w, H - top);
    box(ctx, '#5c3048', x, top, w, 2);
    box(ctx, '#28142a', x + w - 6, top, 6, H - top);
    for (let wy = top + 10; wy < 200; wy += 14) for (let wx = x + 7; wx < x + w - 14; wx += 13) box(ctx, r() < 0.32 ? (r() < 0.5 ? '#ffb850' : '#f08848') : '#211022', wx, wy, 6, 8);
    const dx = x + 12; // dish
    disc(ctx, '#8a6478', dx, top - 8, 6);
    disc(ctx, '#5c3048', dx + 2, top - 9, 4);
    box(ctx, '#28142a', dx - 1, top - 3, 2, 4);
    // washing line
    const lx = x + 28, len = Math.min(44, w - 40);
    if (len > 20) {
      box(ctx, '#28142a', lx, top - 16, 1, 16);
      box(ctx, '#28142a', lx + len, top - 16, 1, 16);
      box(ctx, '#8a6478', lx, top - 15, len, 1);
      for (let k = 3; k < len - 6; k += 9) box(ctx, ['#a04868', '#50709c', '#b08848', '#8a6478'][Math.floor(r() * 4)], lx + k, top - 14, 6, 6 + r() * 4);
    }
    x += w + 6 + r() * 12;
  }
});

function train(ctx, time) {
  // an elevated train every so often, far away
  const x = 520 - ((time * 70) % 1300);
  box(ctx, '#2a1230', 0, 176, 480, 3);
  for (let k = 0; k < 480; k += 40) box(ctx, '#2a1230', k, 178, 3, 30);
  for (let c = 0; c < 4; c++) {
    const cx = x + c * 50;
    box(ctx, '#70384c', cx, 162, 47, 13);
    box(ctx, '#a05a5c', cx, 162, 47, 2);
    for (let k = 0; k < 5; k++) box(ctx, '#ffd080', cx + 4 + k * 9, 166, 6, 4);
  }
}

// ---- block party ----------------------------------------------------------------
const speakers = () => strip(91, (ctx, r) => {
  box(ctx, '#1a1028', 0, 204, W, 68);
  for (let x = 20; x < W; x += 170) {
    for (let k = 0; k < 3; k++) {
      const y = 204 - (k + 1) * 30;
      box(ctx, '#0c0814', x, y, 34, 30);
      box(ctx, '#2a2038', x + 1, y + 1, 32, 28);
      disc(ctx, '#0c0814', x + 17, y + 17, 10);
      disc(ctx, '#4a3c60', x + 17, y + 17, 8);
      disc(ctx, '#0c0814', x + 17, y + 17, 3);
      disc(ctx, '#0c0814', x + 8, y + 6, 3);
      disc(ctx, '#0c0814', x + 26, y + 6, 3);
    }
    box(ctx, '#2a2038', x + 60, 90, 3, 114); // lighting truss
    box(ctx, '#2a2038', x + 70, 90, 3, 114);
    for (let y = 92; y < 204; y += 8) poly(ctx, '#2a2038', [[x + 62, y], [x + 71, y + 7], [x + 71, y + 8], [x + 62, y + 1]]);
  }
  box(ctx, '#2a2038', 0, 84, W, 2);
  box(ctx, '#2a2038', 0, 92, W, 2);
  for (let x = 0; x < W; x += 8) box(ctx, '#2a2038', x, 85, 1, 8);
});

const LIGHTS = ['#ff50b0', '#50d0ff', '#ffe050', '#70ff90'];
function beams(ctx, off, time) {
  for (let i = -1; i < 7; i++) {
    const x = i * 85 - (off % 340) + 85, n = ((i % 4) + 4) % 4, a = Math.sin(time * 1.3 + i * 1.9) * 0.5;
    ctx.globalAlpha = 0.13;
    poly(ctx, LIGHTS[n], [[x - 2, 96], [x + 2, 96], [x + Math.sin(a) * 130 + 20, 215], [x + Math.sin(a) * 130 - 20, 215]]);
    ctx.globalAlpha = 1;
    box(ctx, '#0c0814', x - 4, 92, 8, 6);
    box(ctx, LIGHTS[n], x - 2, 97, 4, 2);
  }
}

// ---- backstage ---------------------------------------------------------------------
const backstageWall = () => strip(95, (ctx, r) => {
  for (let y = 0, row = 0; y < H; y += 9, row++) for (let x = row % 2 ? 0 : 12; x < W; x += 24) box(ctx, ['#2c1c24', '#31202a', '#281a20'][Math.floor(r() * 3)], x, y, 23, 8);
  // gold records and tour posters
  for (let x = 20; x < W; x += 128) {
    box(ctx, '#120a0e', x, 58, 30, 30);
    box(ctx, '#5c4038', x + 1, 59, 28, 28);
    disc(ctx, '#d8a030', x + 15, 73, 11);
    disc(ctx, '#f0c858', x + 13, 71, 6);
    disc(ctx, '#d8a030', x + 15, 73, 5);
    disc(ctx, '#801820', x + 15, 73, 3);
    box(ctx, '#120a0e', x + 62, 50, 34, 46);
    box(ctx, r() < 0.5 ? '#7c2028' : '#28407c', x + 63, 51, 32, 44);
    poly(ctx, '#f0c040', [[x + 82, 54], [x + 70, 72], [x + 78, 72], [x + 74, 88], [x + 89, 68], [x + 81, 68]]);
    box(ctx, '#e8d8c0', x + 67, 90, 24, 2);
  }
  box(ctx, '#1a1014', 0, 200, W, 72);
  box(ctx, '#4a3038', 0, 198, W, 3);
});

const amps = () => strip(96, (ctx, r) => {
  for (let x = 6; x < W - 30; x += 46 + r() * 34) {
    const n = 2 + Math.floor(r() * 2);
    for (let k = 0; k < n; k++) {
      const y = 224 - (k + 1) * 30;
      box(ctx, '#0c080a', x, y, 38, 30);
      box(ctx, '#1e1618', x + 1, y + 1, 36, 28);
      box(ctx, '#40342e', x + 3, y + 8, 32, 19);
      for (let gy = y + 9; gy < y + 26; gy += 2) for (let gx = x + 4 + (gy % 4 ? 1 : 0); gx < x + 34; gx += 3) box(ctx, '#2a201e', gx, gy, 1, 1);
      box(ctx, '#c89838', x + 3, y + 3, 32, 4);
      for (let q = 0; q < 6; q++) box(ctx, '#1a1010', x + 6 + q * 5, y + 4, 2, 2);
      box(ctx, '#e8e0d0', x + 12, y + 14, 14, 3);
    }
    if (r() < 0.5) {
      // a guitar leaning on the stack
      const gx = x + 41;
      box(ctx, '#5a3818', gx + 3, 178, 2, 28);
      box(ctx, '#20100c', gx + 2, 173, 4, 6);
      disc(ctx, '#8c1c24', gx + 4, 208, 6);
      disc(ctx, '#8c1c24', gx + 4, 217, 7);
      box(ctx, '#f0e8d8', gx + 2, 211, 4, 2);
    }
  }
  box(ctx, '#140c10', 0, 224, W, 48);
});

function bulbs(ctx, off, time) {
  for (let i = 0; i < 46; i++) {
    const x = i * 11 - (off % 11), y = 34 + Math.abs(Math.sin(((i + Math.floor(off / 11)) * 11 * Math.PI) / 88)) * 8;
    const on = (i + Math.floor(off / 11) + Math.floor(time * 4)) % 3;
    if (!on) {
      ctx.globalAlpha = 0.25;
      disc(ctx, '#ffd060', x, y, 5);
      ctx.globalAlpha = 1;
    }
    disc(ctx, on ? '#7a5828' : '#fff0b0', x, y, 2);
  }
}

// ---------------------------------------------------------------------------
const NIGHT = ['#05061a', '#090a26', '#0f0e34', '#171242', '#22164e', '#301c58', '#402260', '#502a64'];
const DUSK = ['#22103c', '#381450', '#561c64', '#7e246a', '#aa3066', '#d04a5a', '#ec7250', '#f89a50', '#ffc070'];

const THEMES = {
  country: () => ({
    sky: sky(PRAIRIE, 4, 26),
    back(ctx, time) {
      bigSun(ctx, 360, 152, 24, ['#fff0a8', '#ffc860']);
      birds(ctx, time, '#4a3868');
    },
    layers: [
      { img: cloudStrip(21, 6, 36, 34, ['#b8689c', '#e898a0', '#ffd0b0']), speed: 0.05, drift: 3 },
      { img: cloudStrip(27, 5, 92, 40, ['#e08a88', '#ffb890', '#ffe0b0']), speed: 0.1, drift: 5 },
      { img: farButtes(), speed: 0.14 },
      { img: mesas(), speed: 0.22 },
      { img: hills(), speed: 0.42, live: blades },
      { img: scrub(), speed: 0.66 },
    ],
  }),
  rodeo: () => ({
    sky: sky(PRAIRIE, 4, 26),
    back(ctx, time) {
      bigSun(ctx, 110, 120, 22, ['#fff0a8', '#ffc860']);
      birds(ctx, time, '#4a3868');
    },
    layers: [
      { img: cloudStrip(21, 6, 36, 40, ['#b8689c', '#e898a0', '#ffd0b0']), speed: 0.05, drift: 3 },
      { img: mesas(), speed: 0.18 },
      {
        img: stand(), speed: 0.5,
        live(ctx, off, time) {
          crowd(ctx, off, time, { rows: 4, y: 156, gap: 15, speed: 5, hop: 4, cols: crowdCols.country, skin: ['#c08868', '#8a5a48', '#d09a78'], hat: '#4a2c28' });
          flags(ctx, off, time);
          box(ctx, '#7c4630', 0, 214, 480, 4); // front rail, over their legs
          box(ctx, '#b4704a', 0, 214, 480, 1);
        },
      },
    ],
  }),
  jazz: () => ({
    sky: sky(NIGHT, 6, 70, '#c8d0ff'),
    back(ctx) {
      moon(ctx, 112, 58, 18);
    },
    layers: [
      { img: cloudStrip(23, 7, 40, 70, ['#1c1844', '#262052', '#342a64']), speed: 0.05, drift: 6 },
      { img: skyline(5, { base: 206, minW: 24, maxW: 50, minH: 70, maxH: 136, gap: 3, bodies: ['#191640', '#1c1a46'], shade: '#141236', edge: '#2a2860', dark: '#14123a', windows: ['#4a4a88', '#6a5a90', '#8a7a90'], lit: 0.3, step: 5, ww: 2, wh: 2 }), speed: 0.13 },
      { img: skyline(9, { base: 210, minW: 44, maxW: 80, minH: 56, maxH: 112, gap: 12, bodies: ['#2a1c44', '#30203e', '#24204a'], shade: '#1c1434', edge: '#463462', dark: '#1a1232', windows: ['#e0a850', '#c88840', '#f0d080'], lit: 0.32, step: 9, ww: 4, wh: 5, detail: true, iron: '#141028', neon: ['#ff48b8', '#40d8ff', '#ffd040', '#ff6848'] }), speed: 0.34 },
      { img: shopfronts(), speed: 0.6 },
    ],
    front: rain,
  }),
  club: () => ({
    sky: sky(['#141026', '#181430'], 6),
    layers: [
      { img: clockWall(), speed: 0.2, live: clockwork },
      { img: pipes(), speed: 0.5 },
    ],
  }),
  rap: () => ({
    sky: sky(DUSK, 7, 30),
    back(ctx, time) {
      bigSun(ctx, 384, 134, 30, ['#ffd890', '#ff9a58']);
      birds(ctx, time, '#3a1840');
    },
    layers: [
      { img: cloudStrip(29, 6, 44, 56, ['#80285e', '#b84066', '#ee8064']), speed: 0.05, drift: 4 },
      { img: skyline(13, { base: 204, minW: 26, maxW: 54, minH: 54, maxH: 118, gap: 4, bodies: ['#54204e', '#5a2450'], shade: '#471a46', edge: '#8a3858', dark: '#481a46', windows: ['#c86858', '#a85058'], lit: 0.2, step: 6, ww: 2, wh: 3 }), speed: 0.12, live: (ctx, off, time) => train(ctx, time) },
      { img: skyline(17, { base: 210, minW: 48, maxW: 86, minH: 36, maxH: 74, gap: 12, bodies: ['#3a1838', '#401a36'], shade: '#2c122e', edge: '#6a3048', dark: '#2a102c', windows: ['#ffb850', '#f08848', '#ffd890'], lit: 0.28, step: 10, ww: 4, wh: 5, detail: true, iron: '#220e26' }), speed: 0.28 },
      { img: roofClutter(), speed: 0.42 },
      { img: graffiti(), speed: 0.62 },
    ],
  }),
  party: () => ({
    sky: sky(['#0c0824', '#140a30', '#200e40', '#34124e', '#4e1a5c', '#6c2462'], 8, 80),
    back(ctx) {
      moon(ctx, 390, 46, 14);
    },
    layers: [
      { img: skyline(13, { base: 206, minW: 26, maxW: 54, minH: 60, maxH: 130, gap: 4, bodies: ['#1e1238', '#24143e'], shade: '#180e30', edge: '#3c2058', dark: '#160c2c', windows: ['#ff9a60', '#50b0e0', '#e060b0', '#ffd880'], lit: 0.4, step: 6, ww: 2, wh: 3 }), speed: 0.14 },
      { img: skyline(19, { base: 210, minW: 50, maxW: 90, minH: 30, maxH: 70, gap: 10, bodies: ['#2c163a', '#321838'], shade: '#22102e', edge: '#58305c', dark: '#1e0e28', windows: ['#ffb850', '#f08848', '#70c0e8'], lit: 0.4, step: 10, ww: 4, wh: 5, detail: true, iron: '#180a20', neon: ['#ff50b0', '#50d0ff', '#ffe050'] }), speed: 0.28 },
      {
        img: speakers(), speed: 0.48,
        live(ctx, off, time) {
          beams(ctx, off, time);
          crowd(ctx, off, time, { rows: 2, y: 202, gap: 10, speed: 8, hop: 6, cols: crowdCols.rap, skin: ['#7a5060', '#5c3c50', '#946474'], hat: '#20142c' });
        },
      },
    ],
  }),
  backstage: () => ({
    sky: sky(['#24161c', '#281a20'], 6),
    layers: [
      { img: backstageWall(), speed: 0.3, live: bulbs },
      { img: amps(), speed: 0.55 },
    ],
  }),
};

export class Background {
  constructor(theme = 'country') {
    Object.assign(this, (THEMES[theme] || THEMES.country)());
  }

  draw(ctx, camX, time) {
    ctx.drawImage(this.sky, 0, 0);
    if (this.back) this.back(ctx, time);
    for (const l of this.layers) {
      const off = Math.floor((camX * l.speed + time * (l.drift || 0)) % W);
      for (let x = -off; x < 480; x += W) {
        ctx.drawImage(l.img, x, 0);
        if (l.live === blades) blades(ctx, -x, time);
      }
      if (l.live && l.live !== blades) l.live(ctx, off, time);
    }
    if (this.front) this.front(ctx, time);
  }
}
