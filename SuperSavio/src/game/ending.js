// The ending. The camera climbs Mount Riffmore (a rock Mount Olympus: carved
// speakers, a glowing bolt and lava in the cracks) through a lightning storm.
// At the summit, each Sacred Artefact comes down on a bolt of lightning onto its
// altar. Then Markio and Davos rock out on the summit while the credits roll.
//
// Everything is timed from the start of the scene (this.t, in seconds).
// To watch it from the browser console:  app.showEnding()

import { makeCanvas, rng } from '../engine/pixelart.js';
import { drawText } from '../engine/font.js';
import { drawMetal } from './lettering.js';
import { ARTEFACTS } from './artefacts.js';
import { POSES } from './stage.js';
import { Effects } from './effects.js';

const W = 480, H = 272;
const RISE = 360; // how far the camera climbs
const SUMMIT = 236; // where the brothers and the altars stand, once at the top
const PAN = [1.2, 8.2]; // seconds: the climb starts and ends
// order = when it comes home: the cap, the axe, then the amp in the middle
const ALTARS = [
  { x: 110, art: 'cap', beam: '#ff9040', order: 0, line: 'THE CAP OF ROCK HAS BEEN RETURNED!' },
  { x: 240, art: 'amp', beam: '#60c0ff', order: 2, line: 'THE AMP OF POWER IS ONCE MORE SET TO 11!' },
  { x: 370, art: 'axe', beam: '#ff5060', order: 1, line: 'THE SACRED AXE SHREDS ONCE MORE!' },
];
const AMP = ALTARS[1];
const ROUND = 12, LEAP = 8; // beats: rock out, then leap and turn round (at beat 10)
const RESTORE_AT = 9, RESTORE_GAP = 3.4; // each artefact comes down on a bolt
const ROCK_AT = RESTORE_AT + 3 * RESTORE_GAP + 0.4; // then the brothers rock out
const CREDITS_AT = ROCK_AT + 3;
const SCROLL = 15; // credits, pixels a second
const BAND = [14, 150]; // the strip of sky the credits roll up through
const BROTHERS = { markio: 184, davos: 296 };

// [text, size, metal] or a number for a gap
const CREDITS = [
  ['INSPIRED BY THE REAL LIFE SUPER SAVIO BROTHERS:', 9, 'steel'],
  ['MARK AND DAVE', 20, 'fire'],
  44,
  ['DEVELOPED BY:', 9, 'steel'],
  ['CLAUDE AND CLOWN SHOES PHIL', 16, 'fire'],
  44,
  ['WITH SPECIAL THANKS TO:', 9, 'steel'],
  ['WHISKY AND BEER', 18, 'fire'],
  70,
  ['MARKIO AND DAVOS WILL RETURN IN:', 10, 'blue'],
  ['SUPER MARKIO KART!', 30, 'red'],
];
const FINAL_Y = 52; // where the last line stops

const ease = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k));

function poly(ctx, col, pts) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (const [x, y] of pts) ctx.lineTo(x, y);
  ctx.fill();
}
function box(ctx, col, x, y, w, h) {
  ctx.fillStyle = col;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
function disc(ctx, col, x, y, r) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// ---------------------------------------------------------------------------
// The mountain, painted once: sky, far peaks, the rock itself, the marble
// summit with two columns, and a sea of cloud round its feet.
// ---------------------------------------------------------------------------
function buildMountain() {
  const [c, ctx] = makeCanvas(W, H + RISE);
  const r = rng(1987);
  const sky = ctx.createLinearGradient(0, 0, 0, H + RISE);
  sky.addColorStop(0, '#06030e');
  sky.addColorStop(0.45, '#1c1030');
  sky.addColorStop(1, '#3a2048');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H + RISE);

  // far peaks
  for (const [base, col, n] of [[470, '#1e1430', 7], [520, '#2a1c3c', 5]]) {
    const pts = [[0, H + RISE]];
    for (let i = 0; i <= n; i++) pts.push([(i / n) * W, base - 40 - r() * 90 + (i % 2) * 50]);
    pts.push([W, H + RISE]);
    poly(ctx, col, pts);
  }

  // the mountain's outline: the summit, then jagged flanks down to the clouds
  const left = [[58, SUMMIT], [48, 262], [54, 292], [40, 340], [46, 384], [30, 440], [36, 500], [20, 560], [12, H + RISE]];
  const right = [[422, SUMMIT], [434, 266], [428, 300], [444, 350], [438, 392], [454, 450], [448, 510], [462, 570], [470, H + RISE]];
  const outline = [...left, ...right.reverse()];
  ctx.save();
  poly(ctx, '#3a2e44', outline);
  ctx.clip();
  // light from the left: facets, strata and scree
  for (let i = 0; i < 260; i++) {
    const x = r() * W, y = SUMMIT + r() * (H + RISE - SUMMIT), s = 6 + r() * 22;
    const lit = x < 240 ? r() < 0.6 : r() < 0.3;
    poly(ctx, lit ? '#4c3e58' : '#2a2034', [[x, y], [x + s, y + s * 0.4], [x + s * 0.3, y + s], [x - s * 0.4, y + s * 0.6]]);
  }
  for (let i = 0; i < 140; i++) box(ctx, r() < 0.5 ? '#5a4a66' : '#1c1426', r() * W, SUMMIT + 10 + r() * (H + RISE), 3 + r() * 16, 1);
  // two great speakers carved into the rock
  for (const [x, y, s] of [[140, 380, 34], [340, 410, 30]]) {
    box(ctx, '#1e1628', x - s - 6, y - s - 6, s * 2 + 12, s * 2 + 12);
    box(ctx, '#56466a', x - s - 6, y - s - 6, s * 2 + 12, 2);
    for (const [k, col] of [[1, '#120c1a'], [0.86, '#3c3048'], [0.7, '#1a1222'], [0.36, '#4c3e5c'], [0.22, '#2a2034']]) disc(ctx, col, x, y, s * k);
  }
  // a bolt carved in the face, glowing
  const bolt = [[232, 290], [262, 290], [246, 330], [270, 330], [222, 410], [236, 352], [214, 352]];
  poly(ctx, '#ffb020', bolt.map(([x, y]) => [x + 2, y + 2]));
  poly(ctx, '#ffe070', bolt);
  // lava in the cracks
  for (let i = 0; i < 9; i++) {
    let x = 30 + r() * 420, y = SUMMIT + 30 + r() * 300;
    ctx.strokeStyle = 'rgba(255,90,20,0.35)';
    ctx.lineWidth = 3;
    const pts = [[x, y]];
    for (let k = 0; k < 6; k++) pts.push([(x += (r() - 0.5) * 18), (y += 6 + r() * 10)]);
    for (const [w, col] of [[3, 'rgba(255,90,20,0.35)'], [1, '#ffb040']]) {
      ctx.lineWidth = w;
      ctx.strokeStyle = col;
      ctx.beginPath();
      pts.forEach(([px, py], k) => (k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
      ctx.stroke();
    }
  }
  ctx.restore();
  // ridge highlight down the lit side
  ctx.strokeStyle = '#6c5a80';
  ctx.lineWidth = 1;
  ctx.beginPath();
  left.forEach(([x, y], k) => (k ? ctx.lineTo(x + 1, y) : ctx.moveTo(x + 1, y)));
  ctx.stroke();

  // the marble summit
  box(ctx, '#2a2034', 56, SUMMIT + 6, 368, 4);
  box(ctx, '#cfc6d8', 58, SUMMIT, 364, 7);
  box(ctx, '#f0eaf4', 58, SUMMIT, 364, 1);
  for (let x = 58; x < 422; x += 26) box(ctx, '#a89cb4', x, SUMMIT + 1, 1, 6);
  // columns: one whole, one broken
  for (const [x, top, broken] of [[78, 128, false], [402, 168, true]]) {
    box(ctx, '#a89cb4', x - 10, SUMMIT - 6, 20, 6); // base
    box(ctx, '#d8d0e2', x - 7, top, 14, SUMMIT - 6 - top);
    for (let k = -5; k <= 5; k += 3) box(ctx, k < 0 ? '#eee8f4' : '#b0a4bc', x + k, top, 1, SUMMIT - 6 - top); // fluting
    if (broken) {
      poly(ctx, '#d8d0e2', [[x - 7, top], [x - 3, top - 7], [x + 1, top - 2], [x + 5, top - 9], [x + 7, top]]);
      box(ctx, '#cfc6d8', x + 12, SUMMIT - 8, 12, 8); // the piece that fell
    } else {
      box(ctx, '#ffd040', x - 11, top - 6, 22, 6); // capital, with a bolt on it
      box(ctx, '#b07a10', x - 11, top - 1, 22, 1);
      poly(ctx, '#7a4a00', [[x - 1, top - 5], [x + 3, top - 5], [x + 1, top - 3], [x + 3, top - 3], [x - 2, top], [x - 1, top - 2], [x - 3, top - 2]]);
    }
  }
  // the altars
  for (const a of ALTARS) {
    box(ctx, '#8c809a', a.x - 17, SUMMIT - 4, 34, 4);
    box(ctx, '#c8bed4', a.x - 11, SUMMIT - 20, 22, 16);
    box(ctx, '#e8e2f0', a.x - 11, SUMMIT - 20, 3, 16);
    box(ctx, '#9a8ea8', a.x + 8, SUMMIT - 20, 3, 16);
    box(ctx, '#dcd4e6', a.x - 16, SUMMIT - 24, 32, 4);
    box(ctx, '#f6f2fa', a.x - 16, SUMMIT - 24, 32, 1);
  }

  // a sea of cloud round the mountain's feet
  for (let i = 0; i < 70; i++) {
    const x = r() * W, y = 560 + r() * 70, s = 14 + r() * 24;
    disc(ctx, r() < 0.5 ? '#4a3a5c' : '#3c2e4e', x, y, s);
    disc(ctx, '#5c4a6e', x - s * 0.3, y - s * 0.4, s * 0.5);
  }
  return c;
}

// The storm clouds: a strip twice the width of the screen that drifts along.
// lit = the same clouds lit up from inside, shown when the lightning flashes.
function buildClouds(lit) {
  const [c, ctx] = makeCanvas(W * 2, 70);
  const r = rng(31);
  const [body, under, rim] = lit ? ['#4a4078', '#6a62a0', '#b0b0ee'] : ['#100818', '#1c1230', '#2c2046'];
  const puffs = Array.from({ length: 90 }, () => ({ x: r() * W * 2, y: 6 + r() * 34, s: 8 + r() * 16 }));
  box(ctx, body, 0, 0, W * 2, 18);
  for (const p of puffs) disc(ctx, under, p.x, p.y + p.s * 0.35, p.s); // shading underneath
  for (const p of puffs) {
    disc(ctx, rim, p.x - 1, p.y + p.s * 0.15 + 1, p.s * 0.92);
    disc(ctx, body, p.x, p.y, p.s * 0.92);
  }
  // wrap the ends so the strip tiles
  ctx.drawImage(c, W * 2 - 40, 0, 40, 70, -40, 0, 40, 70);
  return c;
}

// A jagged bolt from the clouds, with a branch or two.
function makeBolt(x0, y0, x1, y1, r = Math.random) {
  const main = [[x0, y0]];
  const n = 9;
  for (let i = 1; i < n; i++) {
    const f = i / n;
    main.push([x0 + (x1 - x0) * f + (r() - 0.5) * 34, y0 + (y1 - y0) * f + (r() - 0.5) * 8]);
  }
  main.push([x1, y1]);
  const branches = [];
  for (let b = 0; b < 2; b++) {
    const from = main[2 + Math.floor(r() * 4)];
    const pts = [from];
    let [x, y] = from;
    for (let k = 0; k < 4; k++) pts.push([(x += (r() - 0.5) * 40), (y += 10 + r() * 12)]);
    branches.push(pts);
  }
  return [main, ...branches];
}

function strokeBolt(ctx, lines, alpha, gold) {
  const layers = gold
    ? [[7, 'rgba(255,190,60,0.35)'], [3, '#fff0a0'], [1, '#ffffff']]
    : [[6, 'rgba(120,170,255,0.35)'], [3, '#c8e0ff'], [1, '#ffffff']];
  ctx.globalAlpha = alpha;
  lines.forEach((pts, k) => {
    for (const [w, col] of layers) {
      ctx.lineWidth = k ? Math.max(1, w - 2) : w;
      ctx.strokeStyle = col;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(Math.round(x), Math.round(y)) : ctx.moveTo(Math.round(x), Math.round(y))));
      ctx.stroke();
    }
  });
  ctx.globalAlpha = 1;
  ctx.lineWidth = 1;
}

export class EndingScene {
  constructor(app) {
    this.app = app;
    this.t = 0;
    app.endingArt = app.endingArt || { mountain: buildMountain(), clouds: buildClouds(false), lit: buildClouds(true) };
    this.art = app.endingArt;
    this.mountain = this.art.mountain;
    this.fx = new Effects();
    this.bolts = []; // { lines, life, gold }
    this.flash = 0;
    this.nextStrike = 2.5;
    this.done = new Set(); // one-off events already fired
    this.sparks = [];
    const r = rng(7);
    this.rain = Array.from({ length: 110 }, () => ({ x: r() * W, y: r() * H, v: 330 + r() * 120 }));
    // lay out the credits
    let y = 0;
    this.credits = [];
    for (const c of CREDITS) {
      if (typeof c === 'number') {
        y += c;
        continue;
      }
      const [text, size, metal] = c;
      this.credits.push({ text, size, metal, y });
      y += size + 10;
    }
    const last = this.credits[this.credits.length - 1];
    this.scrollMax = BAND[1] + last.y - FINAL_Y;
    this.endT = CREDITS_AT + this.scrollMax / SCROLL; // the last line is in place
  }

  // Fire an event once, the first time t passes `at`.
  once(name, at, fn) {
    if (this.t >= at && !this.done.has(name)) {
      this.done.add(name);
      if (!this.skipping) fn();
    }
  }

  strike(x, y, gold) {
    const lines = makeBolt(x + (Math.random() - 0.5) * 60, 0, x, y);
    this.bolts.push({ lines, life: gold ? 0.5 : 0.3, gold });
    this.flash = Math.max(this.flash, gold ? 1 : 0.55);
    this.app.audio.play('thunder');
  }

  update(dt) {
    const { input, audio } = this.app;
    this.t += dt;
    if (input.menu.mute) audio.toggleMusic();
    if (input.menu.go && this.t > 2) {
      if (this.t < this.endT) {
        // skip to the end card
        this.skipping = true;
        this.t = this.endT;
        this.update(0);
        this.skipping = false;
      } else if (this.t > this.endT + 1) {
        audio.play('select');
        this.app.showTitle();
        return;
      }
    }
    const t = this.t;

    // the storm
    this.flash = Math.max(0, this.flash - dt * 3);
    this.bolts = this.bolts.filter((b) => (b.life -= dt) > 0);
    for (const d of this.rain) {
      d.y += d.v * dt;
      d.x -= d.v * 0.25 * dt;
      if (d.y > H) {
        d.y -= H + 10;
        d.x = Math.random() * (W + 60);
      }
    }
    if (t > this.nextStrike) {
      this.nextStrike = t + (t > ROCK_AT ? 1 + Math.random() * 2 : 1.8 + Math.random() * 2.5);
      // into the distance, or onto the mountain's shoulders
      const x = Math.random() < 0.5 ? 20 + Math.random() * 110 : 350 + Math.random() * 110;
      this.strike(x, 120 + Math.random() * 120, false);
    }

    // the artefacts come home
    ALTARS.forEach((a, i) => {
      const at = RESTORE_AT + a.order * RESTORE_GAP;
      this.once('bolt' + i, at, () => {
        this.strike(a.x, SUMMIT - 26, true);
        audio.play('powerup');
        for (let k = 0; k < 30; k++) {
          const ang = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 110;
          this.sparks.push({ x: a.x, y: SUMMIT - 40, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 40, life: 0.6 + Math.random() * 0.5, col: Math.random() < 0.5 ? '#fff0a0' : a.beam });
        }
      });
    });
    this.once('rock', ROCK_AT, () => {
      audio.play('cheer');
      this.strike(240, SUMMIT - 60, true);
    });
    for (const s of this.sparks) {
      s.life -= dt;
      s.vy += 200 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
    }
    this.sparks = this.sparks.filter((s) => s.life > 0);
  }

  camY() {
    return RISE * (1 - ease((this.t - PAN[0]) / (PAN[1] - PAN[0])));
  }

  draw(ctx) {
    const t = this.t, camY = Math.round(this.camY());
    ctx.drawImage(this.mountain, 0, -camY);

    // the storm clouds, lit from inside when the lightning goes
    const drift = Math.floor(t * 9) % (W * 2);
    for (const [img, alpha] of [[this.art.clouds, 1], [this.art.lit, Math.min(1, this.flash * 0.9)]]) {
      if (alpha <= 0) continue;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, -drift, 0);
      ctx.drawImage(img, W * 2 - drift, 0);
    }
    ctx.globalAlpha = 1;

    if (t < 6) {
      ctx.globalAlpha = Math.min(1, Math.max(0, t - 1.5), Math.max(0, 6 - t));
      drawMetal(ctx, 'MOUNT RIFFMORE', 240, 70, { size: 24, metal: 'steel' });
      ctx.globalAlpha = 1;
    }

    const at = (y) => y - camY; // world to screen
    // the altars: a beam of light once their artefact is home, and the artefact
    ALTARS.forEach((a, i) => {
      const since = t - (RESTORE_AT + a.order * RESTORE_GAP);
      if (since < 0) return;
      const pulse = 0.5 + Math.sin(t * 4 + i) * 0.2;
      ctx.globalAlpha = Math.min(1, since * 3) * 0.28 * pulse;
      poly(ctx, a.beam, [[a.x - 9, at(SUMMIT - 24)], [a.x + 9, at(SUMMIT - 24)], [a.x + 3, 0], [a.x - 3, 0]]);
      ctx.globalAlpha = Math.min(1, since * 3) * 0.35;
      disc(ctx, a.beam, a.x, at(SUMMIT - 46), 26);
      ctx.globalAlpha = 1;
      const img = ARTEFACTS[a.art];
      const drop = Math.max(0, 1 - since * 4) * 30; // settles onto the altar
      const bob = Math.round(Math.sin(t * 2.5 + i) * 2);
      ctx.drawImage(img, Math.round(a.x - img.width / 2), Math.round(at(SUMMIT - 26) - img.height - drop + bob));
      if (since < 2.8) {
        ctx.globalAlpha = Math.min(1, since * 3, (2.8 - since) * 2);
        drawMetal(ctx, a.line, 240, 110, { size: 12, metal: 'fire' });
        ctx.globalAlpha = 1;
      }
    });

    this.drawBrothers(ctx, t, camY);

    for (const s of this.sparks) {
      ctx.globalAlpha = Math.min(1, s.life * 2);
      box(ctx, s.col, s.x, at(s.y), 2, 2);
    }
    ctx.globalAlpha = 1;

    // rain, then the lightning on top of everything
    ctx.strokeStyle = 'rgba(160,180,230,0.35)';
    ctx.beginPath();
    for (const d of this.rain) {
      ctx.moveTo(Math.round(d.x), Math.round(d.y));
      ctx.lineTo(Math.round(d.x + 2), Math.round(d.y - 7));
    }
    ctx.stroke();
    for (const b of this.bolts) strokeBolt(ctx, b.lines, Math.min(1, b.life * 6), b.gold);
    if (this.flash > 0) {
      ctx.globalAlpha = this.flash * 0.28;
      box(ctx, '#dce4ff', 0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    this.drawCredits(ctx, t);
    if (t < 1) {
      ctx.globalAlpha = 1 - t;
      box(ctx, '#000', 0, 0, W, H);
      ctx.globalAlpha = 1;
    }
  }

  // Before the show they watch the altars; then they rock out, Markio with
  // lightning and Davos lobbing cheese. Every so often they leap and turn
  // round, from facing each other to back to back and back again.
  drawBrothers(ctx, t, camY) {
    const { BEAT, idle, leap, lob, strum } = POSES;
    const feet = SUMMIT - camY;
    for (const name of ['markio', 'davos']) {
      const s = this.app.sprites[name], x = BROTHERS[name];
      const towards = name === 'markio'; // facing right, towards the middle
      let pose = idle(s, t + (name === 'davos' ? 0.3 : 0)), flip = !towards;
      // a little hop each time an artefact comes home
      for (let i = 0; i < 3; i++) {
        const k = (t - (RESTORE_AT + i * RESTORE_GAP) - 0.15) / 0.6;
        if (k >= 0 && k < 1) pose = leap(s, k);
      }
      let section = -1;
      if (t >= ROCK_AT) {
        const beat = (t - ROCK_AT) / BEAT, cycle = beat % ROUND;
        const facingIn = (Math.floor(beat / ROUND) + (cycle >= LEAP + 2 ? 1 : 0)) % 2 === 0;
        flip = facingIn ? !towards : towards;
        if (cycle < LEAP) {
          section = cycle * BEAT;
          pose = name === 'markio' ? strum(s, section) : lob(s, section);
        } else pose = leap(s, (cycle - LEAP) / (ROUND - LEAP));
      }
      const img = s.anims[pose.name][flip ? 'left' : 'right'][pose.i];
      const ax = flip ? s.frameWidth - s.anchorX : s.anchorX;
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = '#000';
      ctx.fillRect(x - 14, feet, 28, 2);
      ctx.globalAlpha = 1;
      ctx.drawImage(img, Math.round(x - ax), Math.round(feet + 1 - s.anchorY - pose.up));
      if (name === 'markio' && pose.zap) {
        if (flip) {
          // facing out: lightning up into the clouds, off to the upper left,
          // clear of the credits
          for (const [dx, top] of [[-150, 22], [-120, 4], [-90, 30]]) {
            this.fx.drawZigzag(ctx, x - 10, feet - 30, x + dx + Math.sin(t * 17 + dx) * 14, top, 9, 10, false, 1.4);
          }
        } else {
          // facing in: he plays straight into the Amp of Power, which glows
          const ay = feet - 50;
          ctx.globalAlpha = 0.3 + Math.sin(t * 30) * 0.1;
          disc(ctx, '#a0e0ff', AMP.x, ay, 30);
          ctx.globalAlpha = 1;
          for (let k = 0; k < 2; k++) this.fx.drawZigzag(ctx, x + 10, feet - 30, AMP.x - 14, ay + (k ? 8 : -8), 5, 8, false, 1.2);
        }
      }
      if (name === 'davos' && section >= 0) this.cheese(ctx, section, x, feet, flip ? -1 : 1);
    }
  }

  // Cheese lobbed high off the summit (dir 1 = to the right), out over the
  // storm, or over Markio's head when they face each other.
  cheese(ctx, at, x0, feet, dir) {
    const { THROW } = POSES;
    for (let i = 0; i < 12; i++) {
      const k = (at - (i + 0.6) * THROW) / 1.1;
      if (k < 0 || k >= 1) continue;
      const reach = 60 + ((i * 53) % 110);
      const x = x0 + dir * (14 + reach * k), y = feet - 34 - Math.sin(k * Math.PI) * 70 + k * k * 120;
      box(ctx, '#6a3c08', x - 4, y - 3, 8, 7);
      box(ctx, '#ffd040', x - 3, y - 2, 6, 5);
      box(ctx, '#a86810', x - 1, y, 1, 1);
    }
  }

  drawCredits(ctx, t) {
    if (t < CREDITS_AT) return;
    const shift = Math.min(this.scrollMax, (t - CREDITS_AT) * SCROLL);
    const [top, bottom] = BAND, fade = 22;
    for (const c of this.credits) {
      const y = bottom + c.y - shift;
      if (y > bottom || y + c.size < top - 10) continue;
      const last = c === this.credits[this.credits.length - 1] || c === this.credits[this.credits.length - 2];
      ctx.globalAlpha = Math.max(0, Math.min(1, (bottom - y) / fade, last ? 1 : (y - top) / fade));
      drawMetal(ctx, c.text, 240, y, { size: c.size, metal: c.metal, maxWidth: 440 });
    }
    ctx.globalAlpha = 1;
    if (t > this.endT + 1 && Math.floor(t * 2) % 2 === 0) {
      drawText(ctx, this.app.input.touching ? 'TAP TO CONTINUE' : 'PRESS ENTER', 470, 262, { color: '#e0d0f0', shadow: '#000', align: 'right' });
    }
  }
}
