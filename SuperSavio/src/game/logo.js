// The SUPER SAVIO BROTHERS logo: the metal lettering bent into shape, and
// split by a lightning bolt.

import { makeCanvas } from '../engine/pixelart.js';
import { LETTERS, METALS, SS, setLine, paintFace, paintSides, shrink } from './lettering.js';

const W = 440, H = 108; // size in game pixels
const BOLT = [[9, 0], [1.5, 8.2], [5.4, 7.6], [0, 17.5], [11, 6], [6.6, 6.4], [13.4, 0]];

// The two lines. top/bottom give the edges of the letters at u = -1 to 1
// across the logo: the first line grows towards its ends, round the second.
const LINES = [
  { text: 'SUPER|SAVIO', width: 404, top: (u) => 16 - 7 * u * u, bottom: (u) => 53 + 15 * u ** 4 },
  { text: 'BROTHERS', width: 268, top: (u) => 62 + 3 * u * u, bottom: (u) => 95 - 9 * u * u },
];

function layOut() {
  const letters = [];
  let boltX = 0;
  for (const line of LINES) {
    // the bolt stands in the gap where the line is split
    const parts = line.text.split('|').map(setLine), gap = 5.2;
    const placed = [];
    let x = 0;
    parts.forEach((part, i) => {
      if (i) x += gap + 1.15;
      for (const [ch, at] of part.placed) placed.push([ch, x + at]);
      x += part.width;
    });
    const k = line.width / x, left = (W - line.width) / 2;
    if (parts.length > 1) boltX = left + (parts[0].width + 1.15 + gap / 2) * k;
    for (const [ch, at] of placed) {
      letters.push(LETTERS[ch].slice(1).map((ring) => ring.map(([px, py]) => {
        const X = left + (at + px) * k, u = (X - W / 2) / (W / 2);
        return [X, line.top(u) + (py / 14) * (line.bottom(u) - line.top(u))];
      })));
    }
  }
  return { letters, bolt: [[BOLT.map(([px, py]) => [boltX + (px - 6.7) * 2.3, 3 + py * 3.45])]] };
}

function build() {
  const { letters, bolt } = layOut();
  const face = paintFace(W, H, letters, METALS.fire, (x, y) => {
    const u = (x - W / 2) / (W / 2), second = Math.abs(x - W / 2) < 139 && y > 58;
    const line = LINES[second ? 1 : 0];
    return [line.top(u), line.bottom(u)];
  }, 2.3, 5);
  const boltFace = paintFace(W, H, bolt, METALS.electric, () => [3, 63], 2.3, 9);
  const [big, ctx] = makeCanvas(W * SS, H * SS);
  const [faces, fctx] = makeCanvas(W * SS, H * SS);
  for (const [shapes, metal, depth, front] of [[letters, METALS.fire, 4.5, face], [bolt, METALS.electric, 3, boltFace]]) {
    ctx.save();
    ctx.scale(SS, SS);
    paintSides(ctx, shapes, metal, depth);
    ctx.restore();
    ctx.drawImage(front, 0, 0);
    fctx.drawImage(front, 0, 0);
  }
  return { logo: shrink(big), mask: shrink(faces) };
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
