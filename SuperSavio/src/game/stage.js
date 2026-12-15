// The concert stage behind the title and character select screens: a wall of
// amps, a drum riser, a lighting rig with sweeping beams, flame jets, the
// brothers rocking out (the same size as in the levels) and a bouncing crowd.

import { makeCanvas, rng, tintCanvas } from '../engine/pixelart.js';
import { PLAYER as P } from '../config.js';
import { Effects } from './effects.js';

const BEAT = 0.46; // seconds (about 130 bpm)
const FEET = 196; // where the band stands
const BEAMS = ['#ff5040', '#ffb030', '#ff40b0', '#50b0ff', '#ffb030', '#ff5040'];

function box(ctx, col, x, y, w, h) {
  ctx.fillStyle = col;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function disc(ctx, col, x, y, rx, ry = rx) {
  ctx.fillStyle = col;
  for (let dy = -Math.floor(ry); dy <= ry; dy++) {
    const half = Math.round(rx * Math.sqrt(1 - (dy / (ry + 0.5)) ** 2));
    ctx.fillRect(Math.round(x - half), Math.round(y + dy), half * 2, 1);
  }
}

function poly(ctx, col, pts) {
  ctx.fillStyle = col;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.fill();
}

const BOLT = [[8, 0], [-10, 34], [0, 34], [-12, 68], [16, 24], [4, 24], [18, 0]];
const bolt = (ctx, col, x, y, k) => poly(ctx, col, BOLT.map(([px, py]) => [x + px * k, y + py * k]));

// ---- the set: drawn once ----------------------------------------------------
function amp(ctx, x, y) {
  box(ctx, '#07050a', x, y, 44, 42);
  box(ctx, '#1c1822', x + 1, y + 1, 42, 40);
  box(ctx, '#37303e', x + 1, y + 1, 42, 1);
  box(ctx, '#b8882c', x + 4, y + 4, 36, 5); // control panel
  box(ctx, '#f0cc70', x + 4, y + 4, 36, 1);
  for (let i = 0; i < 7; i++) box(ctx, '#140e14', x + 6 + i * 4, y + 6, 2, 2);
  box(ctx, '#ff3828', x + 36, y + 6, 2, 2);
  box(ctx, '#2b2528', x + 4, y + 11, 36, 27); // cloth
  for (let gy = 0; gy < 27; gy++) for (let gx = gy % 2; gx < 36; gx += 2) box(ctx, '#3a3234', x + 4 + gx, y + 11 + gy, 1, 1);
  for (const [sx, sy] of [[13, 18], [31, 18], [13, 31], [31, 31]]) {
    disc(ctx, '#5c5050', x + sx, y + sy, 6);
    disc(ctx, '#141016', x + sx, y + sy, 5);
    disc(ctx, '#2c2630', x + sx - 1, y + sy - 1, 3);
    disc(ctx, '#75697a', x + sx, y + sy, 1);
  }
  box(ctx, '#e8e0d0', x + 17, y + 23, 10, 3); // maker's badge
}

function drumKit(ctx, x, y) {
  box(ctx, '#0a070c', x - 62, y, 124, 24); // riser
  box(ctx, '#4a3c48', x - 62, y, 124, 2);
  for (let k = -58; k < 60; k += 12) {
    box(ctx, '#241c28', x + k, y + 5, 10, 15);
    box(ctx, '#ffb84a', x + k + 4, y + 8, 2, 2);
  }
  for (const [cx, cy, r] of [[-46, -38, 13], [46, -38, 13], [-30, -50, 10], [32, -51, 10]]) {
    box(ctx, '#8a8494', x + cx, y + cy, 1, -cy); // cymbals on stands
    disc(ctx, '#a87c1c', x + cx, y + cy + 1, r, 2);
    disc(ctx, '#f0c850', x + cx - 1, y + cy, r - 1, 1);
  }
  const drum = (dx, dy, w, h) => {
    box(ctx, '#3c0810', x + dx - w / 2 - 1, y + dy - 1, w + 2, h + 2);
    box(ctx, '#a01c28', x + dx - w / 2, y + dy, w, h);
    box(ctx, '#e04c44', x + dx - w / 2 + 2, y + dy, 2, h);
    box(ctx, '#f4ecdc', x + dx - w / 2, y + dy, w, 2);
    box(ctx, '#c8c4d0', x + dx - w / 2, y + dy + h - 2, w, 1);
  };
  drum(-40, -19, 24, 18);
  drum(40, -22, 26, 21);
  drum(-13, -42, 20, 14);
  drum(13, -42, 20, 14);
  disc(ctx, '#3c0810', x, y - 14, 18);
  disc(ctx, '#c8c4d0', x, y - 14, 17);
  disc(ctx, '#a01c28', x, y - 14, 16);
  disc(ctx, '#140c12', x, y - 14, 14);
  bolt(ctx, '#ffd040', x - 2, y - 25, 0.33);
}

function buildSet(emblem) {
  const [c, ctx] = makeCanvas(480, 272);
  const r = rng(12);
  const bands = ['#12081e', '#1a0b28', '#240e32', '#300f38', '#3e103a', '#4c1238'];
  bands.forEach((col, i) => box(ctx, col, 0, i * 34, 480, 35));
  for (let i = 1; i < bands.length; i++) for (let x = 0; x < 480; x += 2) box(ctx, bands[i], x + (i % 2), i * 34 - 2, 1, 1);
  // banner with the bolt on it
  box(ctx, '#1a0712', 150, 14, 180, 170);
  box(ctx, '#6a1420', 152, 14, 176, 168);
  for (let x = 152; x < 328; x += 11) box(ctx, '#5a101c', x, 14, 4, 168); // folds
  if (emblem) {
    disc(ctx, '#82202a', 240, 112, 58);
    bolt(ctx, '#3c0a14', 238, 62, 1.6);
    bolt(ctx, '#c88424', 235, 60, 1.6);
  }
  // curtains
  for (const side of [0, 1]) {
    for (let k = 0; k < 34; k++) {
      const x = side ? 479 - k : k;
      box(ctx, ['#2a0610', '#4a0c1a', '#6e1424', '#8c1c2c', '#6e1424', '#4a0c1a'][Math.floor(k / 2 + (side ? 2 : 0)) % 6], x, 0, 1, 186 - Math.max(0, k - 26));
    }
  }
  // lighting rig
  for (const y of [3, 13]) box(ctx, '#6a6474', 0, y, 480, 2);
  for (let x = 0; x < 480; x += 12) {
    for (let k = 0; k < 10; k++) {
      box(ctx, '#4a4454', x + k * 0.6, 4 + k, 1, 1);
      box(ctx, '#4a4454', x + 12 - k * 0.6, 4 + k, 1, 1);
    }
  }
  // a wall of amps each side
  for (const x0 of [26, 320]) for (let i = 0; i < 3; i++) for (let k = 0; k < 2 + (i === (x0 < 240 ? 0 : 2) ? 1 : 0); k++) amp(ctx, x0 + i * 45, 144 - k * 42);
  drumKit(ctx, 240, 164);
  // boards
  box(ctx, '#2c1a1c', 0, 186, 480, 18);
  for (let x = -60; x < 540; x += 18) poly(ctx, '#3c2626', [[240 + (x - 240) * 0.86, 186], [240 + (x - 240) * 0.86 + 1, 186], [x + 1, 202], [x, 202]]);
  box(ctx, '#543438', 0, 186, 480, 1);
  for (let i = 0; i < 40; i++) box(ctx, '#482c2e', r() * 480, 187 + r() * 14, 4 + r() * 14, 1);
  box(ctx, '#8a8090', 0, 202, 480, 2); // front edge
  box(ctx, '#120a14', 0, 204, 480, 68);
  return c;
}

// Wedge-shaped speakers along the front edge; the band walk behind them.
function monitors(ctx) {
  for (const x of [62, 384]) {
    poly(ctx, '#07050a', [[x, 203], [x + 5, 192], [x + 30, 192], [x + 35, 203]]);
    poly(ctx, '#2a2430', [[x + 2, 202], [x + 6, 194], [x + 29, 194], [x + 33, 202]]);
    for (let k = 8; k < 28; k += 3) box(ctx, '#443c4a', x + k, 196, 2, 4);
  }
}

// ---- the band -----------------------------------------------------------------

const frameAt = (s, name, k) => {
  const n = s.anims[name].right.length;
  return Math.max(0, Math.min(n - 1, Math.floor(k * n)));
};
const idle = (s, t) => ({ name: 'idle', i: Math.floor(t * 14) % s.anims.idle.right.length, up: 0 });
const leap = (s, k) => {
  const name = k < 0.5 ? 'rise' : 'fall';
  return { name, i: frameAt(s, name, (k % 0.5) * 2), up: Math.sin(k * Math.PI) * 15 };
};

// Davos lobs lumps of cheese to the crowd: wind up, throw, again.
const THROW = 0.4; // seconds each
const lob = (s, at) => {
  const k = (at % THROW) / THROW;
  return k < 0.5 ? { name: 'charge', i: frameAt(s, 'charge', k * 2), up: 0 } : { name: 'shoot', i: frameAt(s, 'shoot', k * 2 - 1), up: 0 };
};
// Markio winds up, then lightning flies with every strum.
const strum = (s, at) => (at < 0.3
  ? { name: 'charge', i: frameAt(s, 'charge', at / 0.3), up: 0 }
  : { name: 'blast', i: frameAt(s, 'blast', ((at - 0.3) % 0.55) / 0.5), up: 0, zap: true });

// The same moves, for the ending.
export const POSES = { BEAT, THROW, idle, leap, lob, strum };

// Character select: each brother plays on the spot, jumps, then shows off.
function routine(s, t) {
  const at = t % (14 * BEAT), air = (at - 5 * BEAT) / 0.62, big = at - 10 * BEAT;
  if (air >= 0 && air < 1) return leap(s, air);
  if (s.name === 'davos' && big >= 0) return { ...(big < 2 * THROW ? lob(s, big) : idle(s, t)), lobbing: big, lobs: 2 };
  if (big >= 0 && big < 1.5) return strum(s, big);
  return { ...idle(s, t), up: Math.abs(Math.sin((t / BEAT) * Math.PI)) * 1.5 };
}

// Title screen: the brothers walk up and down their own halves of the stage.
// Every second time they meet in the middle they stop, leap, land back to
// back, and Markio lets the lightning go while Davos feeds the crowd.
const EDGE = 180, MEET = 27, CLOSE = 13; // distances from centre stage
const PACE = 62; // px per second
const PAUSE = 0.8, LEAP = 0.75, TURN = 0.35, PLAY = 3.2, REST = 0.5;
const PLAY_AT = PAUSE + LEAP + TURN, FINALE = PLAY_AT + PLAY + REST;
const LEGS = [[CLOSE, EDGE], [EDGE, MEET], [MEET, EDGE], [EDGE, MEET]];
const legTime = ([a, b]) => Math.abs(b - a) / PACE;
const OPENING = FINALE + LEGS.slice(0, 3).reduce((sum, l) => sum + legTime(l), 0);
const CYCLE = OPENING + legTime(LEGS[3]);

function duet(sprites, t) {
  // the show opens with both walking in from the wings
  const at = (t + OPENING) % CYCLE, play = at - PLAY_AT;
  let from = MEET, out = false, pose;
  if (at < PAUSE) pose = (s) => idle(s, t);
  else if (at < PAUSE + LEAP) {
    const k = (at - PAUSE) / LEAP;
    from = MEET + (CLOSE - MEET) * k;
    pose = (s) => leap(s, k);
  } else if (at < FINALE) {
    from = CLOSE;
    out = true;
    pose = (s) => (play < 0 || play >= PLAY ? idle(s, t) : s.name === 'davos' ? lob(s, play) : strum(s, play));
  } else {
    let left = at - FINALE, i = 0;
    while (i < 3 && left >= legTime(LEGS[i])) left -= legTime(LEGS[i++]);
    const [a, b] = LEGS[i], gone = left * PACE;
    out = b > a;
    from = a + (out ? gone : -gone);
    // the stride matches the ground covered, as it does in the levels
    pose = (s) => ({ name: 'walk', i: Math.floor((gone * s.anims.walk.fps) / P.maxSpeed) % s.anims.walk.right.length, up: 0 });
  }
  const davos = pose(sprites.davos);
  if (play >= 0) Object.assign(davos, { lobbing: play, lobs: Math.round(PLAY / THROW), lobX: 240 + CLOSE });
  return {
    band: [
      { sprites: sprites.markio, x: 240 - from, flip: out, pose: { ...pose(sprites.markio), outward: true } },
      { sprites: sprites.davos, x: 240 + from, flip: !out, pose: davos },
    ],
    burst: play / 0.8,
  };
}

const dim = new Map(); // silhouettes, for whoever's out of the spotlight

export class Stage {
  constructor(app) {
    this.app = app;
    this.set = buildSet(true);
    this.plainSet = buildSet(false);
    this.fx = new Effects();
    const r = rng(77);
    this.crowd = [];
    for (let row = 0; row < 3; row++) {
      for (let x = -6 + row * 5; x < 490; x += 17 + r() * 6) {
        this.crowd.push({ row, x, y: r() * 5, size: 5 + row * 0.9 + r(), ph: r(), arms: r(), hair: r(), lighter: r() < 0.12 });
      }
    }
  }

  // The title screen's show, at time t.
  drawShow(ctx, t, opts) {
    this.draw(ctx, t, { ...opts, ...duet(this.app.sprites, opts.lights ? t : 0) });
  }

  // opts: band = [{ sprites, x, flip, off, pose }] (off = out of the spotlight)
  //       burst = how far through a burst of flames we are, 0 to 1
  //       lights = 0 (house lights down) to 1
  //       emblem = show the bolt on the banner (it would fight with the logo)
  draw(ctx, t, { band, lights = 1, emblem = true, burst = (t % (7 * BEAT)) / 0.8 }) {
    ctx.drawImage(emblem ? this.set : this.plainSet, 0, 0);
    const beat = 1 - ((t / BEAT) % 1);

    // lamps and their beams
    for (let i = 0; i < 6; i++) {
      const x = 30 + i * 84, swing = Math.sin(t * 1.1 + i * 1.8) * 70;
      box(ctx, '#0a070c', x - 5, 14, 10, 8);
      box(ctx, lights > 0.5 ? BEAMS[i] : '#2a2430', x - 3, 20, 6, 3);
      ctx.globalAlpha = (0.1 + beat * 0.08) * lights;
      poly(ctx, BEAMS[i], [[x - 3, 22], [x + 3, 22], [x + swing + 30, 202], [x + swing - 30, 202]]);
      ctx.globalAlpha = 1;
    }

    if (lights > 0.9 && burst >= 0 && burst < 1) for (const x of [170, 310]) this.flame(ctx, x, burst, t);

    for (const p of band) {
      if (p.off) continue;
      ctx.globalAlpha = 0.2 * lights;
      poly(ctx, '#fff0c0', [[p.x - 4, 0], [p.x + 4, 0], [p.x + 30, FEET], [p.x - 30, FEET]]);
      disc(ctx, '#fff0c0', p.x, FEET, 30, 4);
      ctx.globalAlpha = 1;
    }
    for (const p of band) this.performer(ctx, p, t, lights);
    monitors(ctx);

    if (lights < 1) {
      ctx.globalAlpha = 0.8 * (1 - lights);
      box(ctx, '#04020a', 0, 0, 480, 272);
      ctx.globalAlpha = 1;
    }
    this.drawCrowd(ctx, t, lights);
  }

  performer(ctx, p, t, lights) {
    const s = p.sprites, tt = p.off || lights < 0.5 ? 0.1 : t + (s.name === 'davos' ? 3 * BEAT : 0);
    const r = p.pose || routine(s, tt), img = s.anims[r.name][p.flip ? 'left' : 'right'][r.i];
    const ax = p.flip ? s.frameWidth - s.anchorX : s.anchorX;
    const x = Math.round(p.x - ax), y = Math.round(FEET + 1 - s.anchorY - r.up);
    disc(ctx, 'rgba(0,0,0,0.45)', p.x, FEET + 1, 16 - r.up * 0.3, 2);
    ctx.drawImage(img, x, y);
    if (p.off) {
      if (!dim.has(img)) dim.set(img, tintCanvas(img, '#0a0414'));
      ctx.globalAlpha = 0.68;
      ctx.drawImage(dim.get(img), x, y);
      ctx.globalAlpha = 1;
    }
    if (p.off || lights < 0.5) return;
    if (r.zap) {
      // out to both sides, or away from his brother when they're back to back
      const ends = r.outward ? [[-58, -18], [-44, -54], [-6, -66]] : [[-44, -34], [44, -34]];
      for (const [dx, dy] of ends) this.fx.drawZigzag(ctx, p.x + Math.sign(dx) * 8, FEET - 26, p.x + dx, FEET + dy + Math.sin(t * 23 + dx) * 12, 8, 6, false);
    }
    if (r.lobbing >= 0) this.lumps(ctx, r, (r.lobX || p.x), p.flip && !r.lobX ? -1 : 1);
  }

  // Lumps of cheese on their way from Davos to the crowd.
  lumps(ctx, r, x0, dir) {
    for (let i = 0; i < r.lobs; i++) {
      const k = (r.lobbing - (i + 0.6) * THROW) / 0.9;
      if (k < 0 || k >= 1) continue;
      const reach = 34 + ((i * 67) % 150), sx = x0 + dir * 16, sy = FEET - 32;
      const x = Math.round(sx + dir * reach * k), y = Math.round(sy + (222 - sy) * k - Math.sin(k * Math.PI) * 34);
      const a = k * 9 + i, c = Math.cos(a), s = Math.sin(a);
      const turn = (pts) => pts.map(([px, py]) => [x + px * c - py * s, y + px * s + py * c]);
      poly(ctx, '#6a3c08', turn([[-6, 4], [-5, -3], [1, -6], [6, -3], [6, 4], [0, 6]]));
      poly(ctx, '#e8a020', turn([[-5, 3], [-4, -2], [1, -5], [5, -2], [5, 3], [0, 5]]));
      poly(ctx, '#ffdc50', turn([[-4, 1], [-3, -2], [1, -4], [4, -2], [3, 1], [0, 2]]));
      for (const [hx, hy] of turn([[-2, 0], [2, -1], [1, 3]])) box(ctx, '#a86810', hx, hy, 1, 1);
    }
  }

  flame(ctx, x, k, t) {
    const tall = Math.sin(Math.min(1, k * 1.6) * Math.PI * 0.62) * 74 * (1 - k * 0.3);
    box(ctx, '#0a070c', x - 5, FEET - 12, 10, 4);
    for (let i = 0; i < 26; i++) {
      const f = (i / 26 + t * 3) % 1, w = (1 - f) * 9 * (1 - k * 0.5) + 1;
      ctx.globalAlpha = (1 - f * 0.7) * (1 - k * k);
      box(ctx, f < 0.3 ? '#fff4b0' : f < 0.6 ? '#ffb830' : '#f05020', x - w / 2 + Math.sin(i * 5 + t * 18) * 5 * f, FEET - 12 - f * tall, w, 5);
    }
    ctx.globalAlpha = 1;
  }

  drawCrowd(ctx, t, lights) {
    const cols = ['#4a2148', '#301538', '#1a0b24'], rims = ['#ee8a6c', '#b85670', '#6c3458'];
    const party = lights > 0.5;
    for (const p of this.crowd) {
      const hop = party ? Math.abs(Math.sin((t / BEAT + p.ph * 0.35) * Math.PI)) * 5 : Math.sin(t * 2 + p.ph * 6) * 0.6;
      const x = p.x + (party ? Math.sin((t / BEAT / 2 + p.ph) * Math.PI * 2) * 1.5 : 0);
      const y = 213 + p.row * 11 + p.y - hop, s = p.size, col = cols[p.row], rim = party ? rims[p.row] : '#2c2038';
      // arms: one or both up, fists or horns
      if (p.arms > 0.5 || p.lighter) {
        for (const side of p.arms > 0.85 ? [-1, 1] : [p.ph < 0.5 ? -1 : 1]) {
          const hx = x + side * (s + 3), hy = y - 9 - s - (party ? Math.sin((t / BEAT + p.ph) * Math.PI * 2) * 3 : 0);
          poly(ctx, col, [[x + side * (s + 1), y + 8], [x + side * (s - 2), y + 6], [hx - 1, hy + 2], [hx + 2, hy + 2]]);
          box(ctx, col, hx - 1, hy, 4, 4);
          box(ctx, rim, hx - 1, hy, 4, 1);
          if (p.lighter && side === (p.ph < 0.5 ? -1 : 1)) {
            ctx.globalAlpha = 0.25;
            disc(ctx, '#ffb040', hx + 1, hy - 4, 5);
            ctx.globalAlpha = 1;
            box(ctx, '#ffd060', hx, hy - 5 - (Math.floor(t * 9 + p.x) % 2), 2, 4);
          } else if (p.hair > 0.3) {
            box(ctx, rim, hx - 1, hy - 3, 1, 3); // horns
            box(ctx, rim, hx + 2, hy - 3, 1, 3);
          }
        }
      }
      disc(ctx, col, x, y, s);
      if (p.hair > 0.45) box(ctx, col, x - s - 1, y - 1, s * 2 + 2, s + 4); // long hair
      box(ctx, rim, x - s * 0.5, y - s, s, 1); // lit by the stage
      box(ctx, rim, x - s * 0.8, y - s + 1, 1, 2);
      box(ctx, rim, x + s * 0.8, y - s + 1, 1, 2);
      box(ctx, col, x - s - 3, y + s - 1, s * 2 + 6, 60); // shoulders down
    }
    // fade to black along the bottom, where the menu goes
    for (let i = 0; i < 8; i++) {
      ctx.globalAlpha = Math.min(1, 0.2 + i * 0.16);
      box(ctx, '#08040c', 0, 230 + i * 2, 480, i === 7 ? 40 : 2);
    }
    ctx.globalAlpha = 1;
  }
}
