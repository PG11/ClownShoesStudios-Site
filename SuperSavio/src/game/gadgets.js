// Moving parts of a level: platforms that travel, spin or crumble, drums that
// bounce you, steam vents, wind, swinging hazards, backstage doors and the
// power-ups that pop out of amp blocks.
//
// They're listed in a chunk's `things` (see docs/GAME_DESIGN.md, "Level
// format"). x is in tiles from the left of the chunk, y is the row (0 at the
// top of the screen, 14 = ground line).

import { TILE } from '../config.js';
import { artToCanvas, rng } from '../engine/pixelart.js';
import { drawText } from '../engine/font.js';

const boxHit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

// ---------------------------------------------------------------------------
// Platforms. Like planks: jump up through them, stand on top, and they carry
// you along. (player.js does the standing, play.js does the carrying.)
// ---------------------------------------------------------------------------
class Platform {
  constructor(game, x, y, w) {
    Object.assign(this, { game, x, y, w, h: 8, dx: 0, dy: 0, active: true, t: 0 });
  }
  moveTo(x, y) {
    this.dx = x - this.x;
    this.dy = y - this.y;
    this.x = x;
    this.y = y;
  }
  steppedOn() {}
  draw(ctx, camX) {
    drawPlatform(ctx, this.game.theme, Math.round(this.x - camX), Math.round(this.y), this.w);
  }
}

// There and back along a line, easing at each end. time = seconds for a round trip.
class Mover extends Platform {
  constructor(game, x, y, s) {
    super(game, x, y, (s.w || 3) * TILE);
    const time = s.time || 5;
    Object.assign(this, { x0: x, y0: y, ex: (s.dx || 0) * TILE, ey: (s.dy || 0) * TILE, time, t: (s.phase || 0) * time });
  }
  update(dt) {
    this.t += dt;
    const k = (1 - Math.cos((this.t / this.time) * Math.PI * 2)) / 2;
    this.moveTo(this.x0 + this.ex * k, this.y0 + this.ey * k);
  }
  drawBehind(ctx, camX) {
    // the rail it runs on
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    const n = Math.ceil(Math.hypot(this.ex, this.ey) / 8);
    for (let i = 0; i <= n; i++) ctx.fillRect(Math.round(this.x0 + this.w / 2 + (this.ex * i) / n - camX), Math.round(this.y0 + 3 + (this.ey * i) / n), 2, 2);
  }
}

// One seat of a big wheel (wagon wheel, gear or record).
class Seat extends Platform {
  constructor(game, cx, cy, s, i) {
    super(game, cx, cy, (s.w || 3) * TILE);
    Object.assign(this, { cx, cy, r: s.r * TILE, n: s.n || 4, i, time: s.time || 10, hub: i === 0 });
    this.update(0);
    this.dx = this.dy = 0;
  }
  update(dt) {
    this.t += dt;
    const a = (this.t / this.time + this.i / this.n) * Math.PI * 2;
    this.moveTo(this.cx + Math.cos(a) * this.r - this.w / 2, this.cy + Math.sin(a) * this.r);
  }
  drawBehind(ctx, camX) {
    if (this.hub) drawWheel(ctx, this.game.theme, Math.round(this.cx - camX), this.cy + 4, this.r, this.n, (this.t / this.time) * Math.PI * 2);
  }
}

// Shakes when you land on it, then drops. Comes back after a few seconds.
class Crumble extends Platform {
  constructor(game, x, y, s) {
    super(game, x, y, (s.w || 2) * TILE);
    this.y0 = y;
    this.state = 'still';
  }
  steppedOn() {
    if (this.state !== 'still') return;
    this.state = 'shake';
    this.t = 0;
    this.game.audio.play('crumble');
  }
  update(dt) {
    this.t += dt;
    if (this.state === 'shake' && this.t > 0.55) {
      this.state = 'fall';
      this.t = 0;
      this.active = false;
      this.game.effects.dust(this.x + this.w / 2, this.y + 8);
    } else if (this.state === 'fall') {
      this.y += 260 * dt;
      if (this.t > 3) {
        this.state = 'still';
        this.y = this.y0;
        this.active = true;
        this.game.effects.sparkle(this.x + this.w / 2, this.y);
      }
    }
  }
  draw(ctx, camX) {
    if (this.y > 290) return;
    const jig = this.state === 'shake' ? Math.round(Math.sin(this.t * 70)) : 0;
    const x = Math.round(this.x - camX) + jig, y = Math.round(this.y);
    drawPlatform(ctx, this.game.theme, x, y, this.w);
    ctx.fillStyle = 'rgba(10,5,5,0.75)'; // cracks
    for (let i = 5; i < this.w - 3; i += 9) {
      ctx.fillRect(x + i, y + 1, 1, 3);
      ctx.fillRect(x + i + 1, y + 3, 1, 4);
    }
  }
}

const PLAT_COLS = {
  country: { edge: '#3a1f10', body: '#a86a34', top: '#dca460', dark: '#7a4520', stud: '#f0e0c0' },
  jazz: { edge: '#0c0a18', body: '#4a5688', top: '#a8b8f0', dark: '#2c3460', wheel: '#6474b8', stud: '#ffd070' },
  rap: { edge: '#1a1014', body: '#d07020', top: '#ffc060', dark: '#8a4010', stud: '#2a2020' },
};

function drawPlatform(ctx, theme, x, y, w) {
  const c = PLAT_COLS[theme] || PLAT_COLS.country;
  ctx.fillStyle = c.edge;
  ctx.fillRect(x, y, w, 8);
  ctx.fillStyle = c.body;
  ctx.fillRect(x + 1, y + 1, w - 2, 6);
  ctx.fillStyle = c.top;
  ctx.fillRect(x + 1, y + 1, w - 2, 1);
  ctx.fillStyle = c.dark;
  ctx.fillRect(x + 1, y + 6, w - 2, 1);
  for (let i = 8; i < w - 4; i += 8) ctx.fillRect(x + i, y + 2, 1, 4);
  ctx.fillStyle = c.stud;
  ctx.fillRect(x + 3, y + 3, 2, 2);
  ctx.fillRect(x + w - 5, y + 3, 2, 2);
}

function disc(ctx, x, y, r, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawWheel(ctx, theme, cx, cy, r, n, a0) {
  const c = PLAT_COLS[theme] || PLAT_COLS.country;
  if (theme === 'rap') {
    // a giant record
    disc(ctx, cx, cy, r, 'rgba(16,14,20,0.8)');
    ctx.strokeStyle = 'rgba(130,120,140,0.4)';
    ctx.lineWidth = 1;
    for (let k = 14; k < r; k += 7) {
      ctx.beginPath();
      ctx.arc(cx, cy, k, a0, a0 + 4.6);
      ctx.stroke();
    }
    disc(ctx, cx, cy, 10, '#d02840');
  } else {
    ctx.strokeStyle = c.edge;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = c.wheel || c.dark;
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let i = 0; i < n * 2; i++) {
      const a = a0 + (i / (n * 2)) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
      if (theme === 'jazz') {
        // gear teeth
        ctx.fillStyle = c.wheel;
        ctx.fillRect(Math.round(cx + Math.cos(a) * (r + 3)) - 3, Math.round(cy + Math.sin(a) * (r + 3)) - 3, 6, 6);
      }
    }
  }
  ctx.fillStyle = c.edge;
  ctx.fillRect(cx - 4, cy - 4, 8, 8);
  ctx.fillStyle = c.stud;
  ctx.fillRect(cx - 2, cy - 2, 4, 4);
  ctx.lineWidth = 1;
}

// ---------------------------------------------------------------------------
// Things that act on the player
// ---------------------------------------------------------------------------

// A bass drum on its side: land on it and you're flung into the air.
export const DRUM_SPEED = 540;
class Drum {
  constructor(game, x, y) {
    Object.assign(this, { game, x: x - 2, y: y + 4, w: 20, h: 12, t: 9 });
  }
  update(dt) {
    this.t += dt;
  }
  touch(p) {
    if (p.vy < 0 || p.y + p.h > this.y + 10 || !boxHit(p, { x: this.x, y: this.y - 2, w: this.w, h: 10 })) return;
    p.y = this.y - p.h;
    p.launch(DRUM_SPEED);
    this.t = 0;
    this.game.audio.play('drum');
    this.game.effects.dust(p.cx, this.y);
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX);
    const dip = this.t < 0.25 ? Math.round(Math.sin((this.t / 0.25) * Math.PI) * 4) : 0;
    const y = this.y + dip, h = this.h - dip;
    ctx.fillStyle = '#14080a';
    ctx.fillRect(x, y, 20, h);
    ctx.fillStyle = '#c02030';
    ctx.fillRect(x + 1, y + 3, 18, h - 4);
    ctx.fillStyle = '#f4ecd8'; // skin
    ctx.fillRect(x + 1, y + 1, 18, 2);
    ctx.fillStyle = '#ffd040';
    for (let i = 3; i < 19; i += 5) ctx.fillRect(x + i, y + 3, 1, h - 4);
  }
}

// A jet that fires on a timer. Country: geyser. Jazz: street steam. Rap: a
// sparking cable. It rumbles first, so you can see it coming.
const VENT = { rest: 1.7, warn: 0.6, fire: 0.9 };
class Vent {
  constructor(game, x, y, s) {
    const cycle = VENT.rest + VENT.warn + VENT.fire;
    Object.assign(this, { game, x: x + 3, base: y + TILE, w: 10, h: (s.h || 3) * TILE, t: (s.phase || 0) * cycle, cycle });
    this.y = this.base - this.h;
  }
  get state() {
    const t = this.t % this.cycle;
    return t < VENT.rest ? 'rest' : t < VENT.rest + VENT.warn ? 'warn' : 'fire';
  }
  update(dt) {
    const was = this.state;
    this.t += dt;
    const cam = this.game.camera.x;
    if (was === 'warn' && this.state === 'fire' && this.x > cam - 20 && this.x < cam + 500) this.game.audio.play('steam');
  }
  touch(p) {
    if (this.state === 'fire' && boxHit(p, { x: this.x + 1, y: this.y + 6, w: this.w - 2, h: this.h - 6 })) p.hurt(this.x + 5);
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), b = this.base, theme = this.game.theme, st = this.state;
    ctx.fillStyle = '#101014';
    ctx.fillRect(x - 3, b - 4, 16, 4);
    ctx.fillStyle = theme === 'country' ? '#8a5a34' : theme === 'jazz' ? '#7a84a0' : '#ffd040';
    for (let i = 0; i < 4; i++) ctx.fillRect(x - 2 + i * 4, b - 3, 2, 2);
    if (st === 'rest') return;
    const fire = st === 'fire';
    if (theme === 'rap') {
      this.game.effects.drawZigzag(ctx, x + 5, b - 4, x + (fire ? 5 : 9), fire ? this.y + 4 : b - 14, fire ? 8 : 3, fire ? 8 : 5);
      return;
    }
    const n = fire ? 15 : 4, tall = fire ? this.h : 12;
    for (let i = 0; i < n; i++) {
      const k = (i / n + this.t * 2.2) % 1;
      const r = 3 + k * 5;
      ctx.globalAlpha = (1 - k * 0.65) * (fire ? 0.85 : 0.6);
      ctx.fillStyle = theme === 'country' ? (i % 2 ? '#d8f0ff' : '#9ad0f0') : i % 2 ? '#f0f0ff' : '#c0c4dc';
      ctx.fillRect(Math.round(x + 5 - r / 2 + Math.sin(i * 2.4 + this.t * 9) * 2.5 * k), Math.round(b - 5 - k * tall), Math.round(r), Math.round(r));
    }
    ctx.globalAlpha = 1;
  }
}

// Gusts that push you along (and off ledges): 3 seconds on, 2 off.
class Wind {
  constructor(game, x, y, s) {
    Object.assign(this, { game, x, y, w: s.w * TILE, h: (s.h || 14) * TILE, force: s.force || 50, t: 0, bits: [] });
    const r = rng(Math.round(x) + 7);
    for (let i = 0; i < s.w * 1.4; i++) this.bits.push([r() * this.w, r() * this.h, 0.6 + r() * 0.8, 4 + r() * 12]);
  }
  get strength() {
    const t = this.t % 5;
    return Math.max(0, Math.min(1, t * 2, (3 - t) * 2));
  }
  update(dt) {
    this.t += dt;
  }
  touch(p, dt) {
    if (this.strength > 0 && boxHit(p, this)) this.game.level.nudge(p, this.force * this.strength * (p.onGround ? 0.6 : 1) * dt);
  }
  draw(ctx, camX) {
    const k = this.strength;
    if (!k) return;
    ctx.fillStyle = this.game.theme === 'country' ? '#ffe8b0' : '#e0e8ff';
    for (const [bx, by, sp, len] of this.bits) {
      const go = (this.t * this.force * 5 * sp) % this.w;
      const x = (((bx + go) % this.w) + this.w) % this.w;
      ctx.globalAlpha = Math.max(0, 0.55 * k * Math.min(1, x / 30, (this.w - x) / 30));
      ctx.fillRect(Math.round(this.x + x - camX), Math.round(this.y + by + Math.sin(this.t * 3 + bx) * 3), Math.round(len), 1);
    }
    ctx.globalAlpha = 1;
  }
}

// Something heavy on a chain. Country: an anvil. Jazz: a mirror ball. Rap: a wrecking ball.
class Swing {
  constructor(game, x, y, s) {
    const time = s.time || 3.2;
    Object.assign(this, { game, px: x + 8, py: y, len: (s.len || 5) * TILE, max: ((s.angle || 55) * Math.PI) / 180, time, t: (s.phase || 0) * time, r: 9 });
    this.update(0);
  }
  update(dt) {
    this.t += dt;
    const a = Math.sin((this.t / this.time) * Math.PI * 2) * this.max;
    this.bx = this.px + Math.sin(a) * this.len;
    this.by = this.py + Math.cos(a) * this.len;
  }
  touch(p) {
    const nx = Math.max(p.x, Math.min(this.bx, p.x + p.w)), ny = Math.max(p.y, Math.min(this.by, p.y + p.h));
    if (Math.hypot(this.bx - nx, this.by - ny) < this.r - 2) p.hurt(this.bx);
  }
  draw(ctx, camX) {
    const x0 = this.px - camX, x1 = this.bx - camX;
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = i % 2 ? '#8a8a98' : '#3c3c48';
      ctx.fillRect(Math.round(x0 + ((x1 - x0) * i) / 14) - 1, Math.round(this.py + ((this.by - this.py) * i) / 14) - 1, 3, 3);
    }
    ctx.fillStyle = '#26262e';
    ctx.fillRect(Math.round(x0) - 5, this.py - 4, 11, 5);
    const bx = Math.round(x1), by = Math.round(this.by);
    if (this.game.theme === 'country') {
      ctx.fillStyle = '#14141a';
      ctx.fillRect(bx - 11, by - 8, 22, 7);
      ctx.fillRect(bx - 5, by - 2, 10, 6);
      ctx.fillRect(bx - 9, by + 3, 18, 6);
      ctx.fillStyle = '#6a6e80';
      ctx.fillRect(bx - 10, by - 7, 20, 2);
      ctx.fillStyle = '#44485a';
      ctx.fillRect(bx - 8, by + 4, 16, 2);
      return;
    }
    const mirror = this.game.theme === 'jazz';
    disc(ctx, bx, by, 10, '#101018');
    disc(ctx, bx, by, 9, mirror ? '#8a94c8' : '#4a4a56');
    if (!mirror) {
      ctx.fillStyle = '#7a7a8a';
      ctx.fillRect(bx - 5, by - 5, 4, 3);
      return;
    }
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) {
      if (i * i + j * j > 5) continue;
      ctx.fillStyle = ['#e8f0ff', '#b0b8f0', '#ff90e0', '#80e0ff'][(i * 3 + j * 5 + 40 + Math.floor(this.t * 3)) % 4];
      ctx.fillRect(bx + i * 4 - 1, by + j * 4 - 1, 3, 3);
    }
  }
}

// ---------------------------------------------------------------------------
// Boss arena machinery
// ---------------------------------------------------------------------------

// Maestro Mechano's floor: a giant keyboard. Keys light up, then blast.
class PianoFloor {
  constructor(game, x, y, s) {
    Object.assign(this, { game, x, y, n: s.n, kw: s.w * TILE, t: 0, lit: [] });
  }
  get on() {
    const b = this.game.boss;
    return this.game.bossFight && !b.defeated && b.state !== 'intro' && b.state !== 'wait';
  }
  get blasting() {
    return this.lit.length > 0 && this.t > 1.1;
  }
  update(dt) {
    if (!this.on) {
      this.t = 0;
      this.lit = [];
      return;
    }
    const was = this.blasting, mad = this.game.boss.enraged;
    this.t += dt;
    if (!this.lit.length && this.t > (mad ? 2.2 : 3.2)) {
      // always the key you're on, plus others at random
      const p = this.game.nearestPlayer(this.game.boss.cx);
      const mine = p ? Math.max(0, Math.min(this.n - 1, Math.floor((p.cx - this.x) / this.kw))) : 0;
      const pick = new Set([mine]);
      while (pick.size < (mad ? 3 : 2)) pick.add(Math.floor(Math.random() * this.n));
      this.lit = [...pick];
      this.t = 0;
      this.game.audio.play('select');
    } else if (this.blasting && !was) {
      this.game.audio.play('keyblast');
    } else if (this.lit.length && this.t > 1.9) {
      this.lit = [];
      this.t = 0;
    }
  }
  touch(p) {
    if (!this.blasting) return;
    for (const k of this.lit) if (boxHit(p, { x: this.x + k * this.kw + 4, y: this.y - 34, w: this.kw - 8, h: 34 })) p.hurt(this.x + (k + 0.5) * this.kw);
  }
  draw(ctx, camX) {
    for (let k = 0; k < this.n; k++) {
      const x = Math.round(this.x + k * this.kw - camX), lit = this.lit.includes(k);
      ctx.fillStyle = '#14101c';
      ctx.fillRect(x, this.y, this.kw, 14);
      ctx.fillStyle = lit ? (this.blasting ? '#ffffff' : Math.floor(this.t * 4) % 2 ? '#ffe060' : '#ffb030') : '#ece6d4';
      ctx.fillRect(x + 1, this.y, this.kw - 2, 12);
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(x + 1, this.y + 9, this.kw - 2, 3);
      ctx.fillStyle = '#14101c';
      if (k) ctx.fillRect(x - 6, this.y, 12, 8);
      if (!lit || !this.blasting) continue;
      ctx.globalAlpha = Math.max(0, 1 - (this.t - 1.1) / 0.9);
      for (let i = 0; i < 9; i++) {
        const h = (i * 37 + this.t * 160) % 46;
        ctx.fillStyle = ['#ff80e0', '#80e0ff', '#ffe060'][i % 3];
        const nx = x + 8 + ((i * 29) % (this.kw - 18)), ny = Math.round(this.y - 8 - h);
        ctx.fillRect(nx, ny + 4, 4, 3);
        ctx.fillRect(nx + 3, ny - 2, 1, 7);
        ctx.fillRect(nx + 3, ny - 2, 4, 2);
      }
      ctx.globalAlpha = 1;
    }
  }
}

// DJ Spindeck's floor: every few seconds the belts change direction.
class BeltSwitch {
  constructor(game, x, y, s) {
    Object.assign(this, { game, tx: Math.round(x / TILE), ty: Math.round(y / TILE), n: s.w, t: 0 });
  }
  update(dt) {
    if (!this.game.bossFight || this.game.boss.defeated) return;
    this.t += dt;
    if (this.t < (this.game.boss.enraged ? 4 : 6)) return;
    this.t = 0;
    const lvl = this.game.level;
    for (let i = 0; i < this.n; i++) {
      const ch = lvl.tile(this.tx + i, this.ty);
      if (ch === '<' || ch === '>') lvl.set(this.tx + i, this.ty, ch === '<' ? '>' : '<');
    }
    this.game.audio.play('scratch');
    this.game.effects.text('REWIND!', (this.tx + this.n / 2) * TILE, this.ty * TILE - 60, '#ff80e0');
  }
  draw() {}
}

// ---------------------------------------------------------------------------
// Backstage doors
// ---------------------------------------------------------------------------
class Door {
  constructor(game, x, y, s) {
    Object.assign(this, { game, x: x - 4, y: y + TILE - 38, w: 24, h: 38, to: s.to, used: false, t: 0 });
  }
  update(dt) {
    this.t += dt;
  }
  touch(p) {
    if (this.used || !p.onGround || Math.abs(p.cx - (this.x + 12)) > 9 || !boxHit(p, this)) return;
    this.used = true;
    this.game.enterDoor(this);
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), y = this.y;
    const glow = this.used ? 0 : 0.5 + 0.5 * Math.sin(this.t * 3);
    if (!this.used) {
      ctx.globalAlpha = 0.16 + glow * 0.16;
      ctx.fillStyle = '#ffd040';
      ctx.fillRect(x - 5, y - 4, 34, 42);
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = '#16090c';
    ctx.fillRect(x, y, 24, 38);
    ctx.fillStyle = this.used ? '#3a3438' : '#a01828';
    ctx.fillRect(x + 2, y + 2, 20, 36);
    ctx.fillStyle = this.used ? '#2a262a' : '#701018';
    ctx.fillRect(x + 4, y + 13, 16, 10);
    ctx.fillRect(x + 4, y + 26, 16, 10);
    ctx.fillStyle = this.used ? '#555' : '#ffd040'; // lightning bolt and handle
    [[13, 3, 3], [12, 2, 3], [11, 2, 3], [10, 1, 7], [12, 2, 3], [11, 2, 3], [10, 1, 2]].reduce((top, [bx, h, w]) => (ctx.fillRect(x + bx, y + top, w, h), top + h), 2);
    ctx.fillRect(x + 18, y + 22, 2, 3);
    if (this.used) return;
    ctx.fillStyle = '#100810';
    ctx.fillRect(x - 17, y - 13, 58, 10);
    drawText(ctx, this.to === 'exit' ? 'EXIT' : 'BACKSTAGE', x + 12, y - 11, { color: glow > 0.4 ? '#ffd040' : '#c08020', align: 'center' });
  }
}

// ---------------------------------------------------------------------------
// Power-ups
// ---------------------------------------------------------------------------
export const VOLT_TIME = 9;

const ITEM_ART = {
  life: [
    [
      '....kkkkkk....', '..kkddddddkk..', '.kddDddddDddk.', '.kdDddddddDdk.', 'kddddkkkkddddk', 'kdddkggggkdddk', 'kdddkgkkgkdddk',
      'kdddkgkkgkdddk', 'kdddkggggkdddk', 'kddddkkkkddddk', '.kdDddddddDdk.', '.kddDddddDddk.', '..kkddddddkk..', '....kkkkkk....',
    ],
    { k: '#100808', d: '#28a040', D: '#80f090', g: '#ffd040' },
  ],
  boots: [
    [
      '..kkkkk.......', '..krrrk.......', 'w.krRrk.......', 'wwkrRrk.......', 'wwwrRrk..k....', '.wwrRrkkkkk...', '..krRrrrrrrk..',
      '..krrRRRRRrrk.', '..krrrrrrrrrrk', '..kkkkkkkkkkkk', '..kyykyykyykyk', '...kk.kk.kk.k.',
    ],
    { k: '#100808', r: '#c02030', R: '#ff6060', w: '#ffffff', y: '#ffd040' },
  ],
  health: [
    [
      '..kkk....kkk..', '.krrrk..krrrk.', 'krwwrrkkrrrrrk', 'krwrrrrrrryrrk', 'krrrrrrrryyrrk', 'krrrrrrryyrrrk', '.krrrrryyyyyk.',
      '.krrrrrryyyrk.', '..krrrryyrrk..', '...krryyrrk...', '....krrrrk....', '.....krrk.....', '......kk......',
    ],
    { k: '#200408', r: '#e02838', w: '#ffc0c0', y: '#ffe060' },
  ],
  volt: [
    [
      '.......kkkk...', '......kyyk....', '.....kywk.....', '....kywyk.....', '...kywyk......', '..kywyykkkk...', '.kywwyyyyyk...',
      '.kkkkyywyk....', '....kywyk.....', '...kywyk......', '...kyyk.......', '..kyyk........', '..kyk.........', '..kk..........',
    ],
    { k: '#402000', y: '#ffd020', w: '#ffffff' },
  ],
};
const icons = {};
export function itemIcon(kind) {
  if (!icons[kind]) icons[kind] = artToCanvas(...ITEM_ART[kind]);
  return icons[kind];
}

const ITEM_TEXT = { life: 'EXTRA LIFE!', boots: 'DOUBLE JUMP!', health: 'RECHARGED!', volt: 'HIGH VOLTAGE!' };

// Out of a block: pops up, hangs for a moment, then flies to whoever hit it.
// Placed in a level: just floats there.
export class PowerUp {
  constructor(game, kind, x, y, owner = null) {
    Object.assign(this, { game, kind, x: x + 1, y, y0: y, w: 14, h: 14, owner, t: 0, dead: false });
  }
  get cx() {
    return this.x + 7;
  }
  update(dt) {
    this.t += dt;
    if (!this.owner) {
      this.y = this.y0 + Math.sin(this.t * 3) * 3;
      return;
    }
    if (this.t < 0.6) {
      this.y = this.y0 - Math.sin((this.t / 0.6) * Math.PI * 0.5) * 22;
      return;
    }
    const p = this.owner.state === 'normal' ? this.owner : this.game.nearestPlayer(this.cx);
    if (!p) return;
    const dx = p.cx - this.cx, dy = p.y + p.h / 2 - (this.y + 7), d = Math.hypot(dx, dy) || 1;
    const sp = Math.min(d, (60 + (this.t - 0.6) * 260) * dt);
    this.x += (dx / d) * sp;
    this.y += (dy / d) * sp;
  }
  collect(player) {
    if (this.owner && this.t < 0.45) return; // let everyone see what it is
    this.dead = true;
    const g = this.game;
    g.effects.sparks(this.cx, this.y + 7, 14, '#ffe060');
    g.effects.text(ITEM_TEXT[this.kind], this.cx, this.y - 12, '#ffd040');
    g.audio.play(this.kind === 'life' ? 'oneup' : 'powerup');
    g.addScore(500);
    if (this.kind === 'life') g.session.lives += 1;
    if (this.kind === 'health') player.hp = Math.min(g.maxHp(), player.hp + 2);
    if (this.kind === 'volt') player.voltT = VOLT_TIME;
    if (this.kind === 'boots') g.session.boots = true; // both brothers get them
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), y = Math.round(this.y);
    ctx.globalAlpha = 0.2 + 0.12 * Math.sin(this.t * 5);
    disc(ctx, x + 7, y + 7, 12, '#fff0a0');
    ctx.globalAlpha = 1;
    ctx.drawImage(itemIcon(this.kind), x, y);
  }
}

// ---------------------------------------------------------------------------
// All the gadgets of one level
// ---------------------------------------------------------------------------
const KINDS = { drum: Drum, vent: Vent, wind: Wind, swing: Swing, door: Door, piano: PianoFloor, belts: BeltSwitch };
const behind = (o) => o instanceof Door || o instanceof Wind;

export class Gadgets {
  constructor(game, things) {
    this.platforms = [];
    this.others = [];
    for (const s of things) {
      const x = s.col * TILE, y = s.y * TILE;
      if (s.t === 'move') this.platforms.push(new Mover(game, x, y, s));
      else if (s.t === 'crumble') this.platforms.push(new Crumble(game, x, y, s));
      else if (s.t === 'wheel') for (let i = 0; i < (s.n || 4); i++) this.platforms.push(new Seat(game, x, y, s, i));
      else if (KINDS[s.t]) this.others.push(new KINDS[s.t](game, x, y, s));
      else throw new Error('Unknown thing in level: ' + s.t);
    }
  }
  update(dt, players) {
    for (const p of this.platforms) p.update(dt);
    for (const o of this.others) o.update(dt);
    for (const p of players) {
      if (p.state !== 'normal') continue;
      for (const o of this.others) if (o.touch) o.touch(p, dt);
    }
  }
  drawBehind(ctx, camX) {
    for (const p of this.platforms) if (p.drawBehind) p.drawBehind(ctx, camX);
    for (const o of this.others) if (behind(o)) o.draw(ctx, camX);
  }
  draw(ctx, camX) {
    for (const p of this.platforms) if (p.x < camX + 490 && p.x + p.w > camX - 10) p.draw(ctx, camX);
    for (const o of this.others) if (!behind(o)) o.draw(ctx, camX);
  }
}
