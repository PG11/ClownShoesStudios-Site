// World 2 (Jazz) and World 3 (Rap) enemies, from the magenta sprite sheets.
//
// They all share one class, Musician, driven by a small config: how fast it
// walks (0 = stands still and faces you), and its attacks. Each attack has a
// range, a wind-up pose, a firing pose, and what it fires. Like the Country
// enemies, one hit or one stomp beats them (unless the config says otherwise).

import { TILE } from '../config.js';
import { Enemy, sized } from './entities.js';
import { Shockwave } from './boss.js';

// ---------------------------------------------------------------------------
// Enemy configs
// ---------------------------------------------------------------------------
// attack fields:
//   min, max   horizontal distance to the player it's used at (must be in front,
//              unless both: true, when it turns round to fire)
//   windup     pose + seconds before firing;  fire: pose + seconds after
//   cooldown   seconds before any attack again
//   shoot      what it fires (see SHOTS below)
//   armour     'front': shots from the front bounce off.  'light': only charged
//              shots hurt (stomps still work)
//   sound      played as it fires. Attacks without one are silent, waiting for a
//              recording: see docs/SFX_LIST.md
export const MUSICIANS = {
  // --- World 2: Smoky Lounge City
  sax: {
    w: 18, h: 40, walk: 26,
    attacks: [{ min: 0, max: 210, windup: ['play', 0.45], fire: ['notes', 0.45], cooldown: 2.6, shoot: 'noteWave', sound: 'throw' }],
  },
  trumpet: {
    w: 18, h: 40, walk: 16,
    attacks: [{ min: 0, max: 250, both: true, windup: ['raise', 0.5], fire: ['rings', 0.35], cooldown: 2.4, shoot: 'ring', sound: 'trumpet' }],
  },
  bass: {
    w: 22, h: 40, walk: 22,
    armour: 'front', // the bass is a shield: shoot him from behind, or stomp him
    attacks: [{ min: 0, max: 80, both: true, windup: ['lift', 0.55], fire: ['smash', 0.45], cooldown: 2.6, shoot: 'quake' }],
  },
  drummer: {
    w: 20, h: 40, walk: 18,
    attacks: [{ min: 0, max: 240, both: true, windup: ['drum', 0.35], fire: ['cymbal', 0.35], cooldown: 2.8, shoot: 'cymbal', sound: 'throw' }],
  },
  crooner: {
    w: 18, h: 42, walk: 24,
    attacks: [{ min: 0, max: 130, windup: ['lean', 0.4], fire: ['sing', 0.5], cooldown: 2.2, shoot: 'croon', sound: 'croon' }],
  },
  // --- World 3: Beat Block
  boombox: {
    w: 20, h: 40, walk: 24,
    attacks: [{ min: 0, max: 230, windup: ['aim', 0.45], fire: ['blast', 0.4], cooldown: 2.6, shoot: 'ring', sound: 'boombox' }],
  },
  mc: {
    w: 18, h: 40, walk: 30,
    attacks: [{ min: 0, max: 160, windup: ['hype', 0.4], fire: ['shout', 0.35], cooldown: 2.0, shoot: 'shout', sound: 'mcshout' }],
  },
  breaker: {
    w: 20, h: 38, walk: 40,
    armour: 'light', // too quick for a Riff Shot or cheese wedge: stomp him, or use a charged shot
    // spins at you on his head: too fast to stomp while spinning
    spin: { min: 0, max: 170, speed: 150, time: 1.3, rest: 1.0, poses: ['headspin', 'handstand'] },
  },
  beatboxer: {
    w: 18, h: 40, walk: 16,
    attacks: [
      { min: 0, max: 90, both: true, windup: ['crouch', 0.5], fire: ['quake', 0.45], cooldown: 2.6, shoot: 'quake' },
      { min: 90, max: 230, windup: ['crouch', 0.4], fire: ['beat', 0.4], cooldown: 2.6, shoot: 'ring', sound: 'beat' },
    ],
  },
  tagger: {
    w: 18, h: 40, walk: 22,
    attacks: [{ min: 0, max: 100, windup: ['spray', 0.35], fire: ['cloud', 0.6], cooldown: 2.6, shoot: 'paint', sound: 'fuse' }],
  },
};

// What each attack spawns. e = the enemy (facing the player).
const SHOTS = {
  noteWave: (e) => e.game.spawn(new NoteWave(e.game, e.cx + e.facing * sized(16), e.y + sized(14), e.facing)),
  ring: (e) => e.game.spawn(new SoundRing(e.game, e.cx + e.facing * sized(18), e.y + sized(14), e.facing, 160, 1.8)),
  croon: (e) => e.game.spawn(new SoundRing(e.game, e.cx + e.facing * sized(16), e.y + sized(14), e.facing, 130, 0.7)),
  quake: (e) => {
    e.game.spawn(new Shockwave(e.game, e.cx - 14, e.y + e.h, -1, 130));
    e.game.spawn(new Shockwave(e.game, e.cx + 14, e.y + e.h, 1, 130));
    e.game.audio.play('quake');
    e.game.camera.shake(2, 0.2);
  },
  cymbal: (e) => e.game.spawn(new Cymbal(e.game, e, e.cx + e.facing * sized(16), e.y + sized(16), e.facing)),
  shout: (e) => e.game.spawn(new ShoutBolt(e.game, e.cx + e.facing * sized(16), e.y + sized(12), e.facing)),
  paint: (e) => e.game.spawn(new PaintCloud(e.game, e.cx + e.facing * sized(22), e.y + sized(14), e.facing)),
};

// ---------------------------------------------------------------------------
// The enemy
// ---------------------------------------------------------------------------
export class Musician extends Enemy {
  constructor(game, x, y, kind) {
    const cfg = MUSICIANS[kind];
    super(game, x, y, sized(cfg.w), sized(cfg.h));
    this.kind = kind;
    this.cfg = cfg;
    this.downPose = 'defeated';
    this.hurtPose = 'hurt';
    this.state = 'move';
    this.stateT = 0;
    this.cooldown = 1 + Math.random() * 1.5;
    this.attack = null;
    this.armour = cfg.armour || null;
  }

  get stompable() {
    return this.state !== 'spin';
  }
  set stompable(v) {}

  setState(s) {
    this.state = s;
    this.stateT = 0;
  }

  // Pick an attack that fits where the nearest player is.
  chooseAttack() {
    const p = this.game.nearestPlayer(this.cx);
    if (!p || !this.cfg.attacks) return null;
    const dx = p.cx - this.cx;
    const dy = p.y + p.h - (this.y + this.h);
    if (Math.abs(dy) > 60) return null;
    for (const a of this.cfg.attacks) {
      const d = Math.abs(dx);
      if (d < a.min || d > a.max) continue;
      if (!a.both && Math.sign(dx) !== this.facing && this.cfg.walk > 0) continue;
      return a;
    }
    return null;
  }

  think(dt) {
    this.stateT += dt;
    this.cooldown -= dt;
    const cfg = this.cfg;

    if (this.state === 'move') {
      if (cfg.walk > 0) {
        this.walk(dt, cfg.walk);
        this.pose = this.animPose('walk', this.t) || (Math.floor(this.t * 5) % 2 ? 'walk1' : 'walk2');
      } else {
        this.stand(dt);
        this.facePlayer();
        const idle = cfg.idle || ['idle'];
        this.pose = idle[Math.floor(this.t * 3) % idle.length];
      }
      if (this.cooldown <= 0) {
        if (cfg.spin) {
          const p = this.playerAhead(cfg.spin.max, 40);
          if (p) {
            this.setState('spin');
            this.game.audio.play('spin');
          }
        } else {
          const a = this.chooseAttack();
          if (a) {
            this.attack = a;
            if (a.both) this.facePlayer();
            this.setState('windup');
          }
        }
      }
    } else if (this.state === 'windup') {
      this.stand(dt);
      this.pose = this.attack.windup[0];
      if (this.stateT >= this.attack.windup[1]) {
        SHOTS[this.attack.shoot](this);
        if (this.attack.sound) this.game.audio.play(this.attack.sound);
        this.setState('fire');
      }
    } else if (this.state === 'fire') {
      this.stand(dt);
      this.pose = this.attack.fire[0];
      if (this.stateT >= this.attack.fire[1]) {
        this.cooldown = this.attack.cooldown;
        this.setState('move');
      }
    } else if (this.state === 'spin') {
      const s = cfg.spin;
      const res = this.walk(dt, s.speed);
      this.pose = s.poses[Math.floor(this.t * 12) % s.poses.length];
      if (Math.random() < 0.4) this.game.effects.dust(this.cx, this.y + this.h);
      if (this.stateT > s.time || res === 'edge' || (res && (res.hitLeft || res.hitRight))) {
        this.cooldown = s.rest + 1.2;
        this.setState('rest');
      }
    } else if (this.state === 'rest') {
      this.stand(dt);
      this.pose = 'idle';
      if (this.stateT > cfg.spin.rest) this.setState('move');
    }
  }
}

// ---------------------------------------------------------------------------
// Projectiles. All are enemy shots; the ones marked persistent can't be shot
// down and don't vanish when they hit you.
// ---------------------------------------------------------------------------

// A music note gliding along in a wave (sax).
export class NoteWave {
  constructor(game, x, y, dir) {
    Object.assign(this, { game, x: x - 5, y0: y - 5, y: y - 5, dir, w: 10, h: 10, t: 0, dead: false });
    this.enemyShot = true;
  }
  get cx() {
    return this.x + 5;
  }
  update(dt) {
    this.t += dt;
    this.x += this.dir * 110 * dt;
    this.y = this.y0 + Math.sin(this.t * 7) * 12;
    if (this.t > 3.2 || this.game.level.solidAt(Math.floor(this.cx / TILE), Math.floor((this.y + 5) / TILE))) this.dead = true;
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), y = Math.round(this.y);
    ctx.fillStyle = '#3a2208';
    ctx.fillRect(x + 1, y + 5, 6, 5);
    ctx.fillRect(x + 6, y - 1, 2, 9);
    ctx.fillStyle = '#ffd040';
    ctx.fillRect(x + 2, y + 6, 4, 3);
    ctx.fillRect(x + 6, y, 1, 7);
    ctx.fillRect(x + 7, y, 3, 2);
  }
}

// A ring of sound flying straight (trumpet, boombox, beatboxer).
export class SoundRing {
  constructor(game, x, y, dir, speed, life) {
    Object.assign(this, { game, x: x - 4, y: y - 9, dir, speed, life, w: 8, h: 18, t: 0, dead: false });
    this.enemyShot = true;
  }
  get cx() {
    return this.x + 4;
  }
  update(dt) {
    this.t += dt;
    this.x += this.dir * this.speed * dt;
    if (this.t > this.life || this.game.level.solidAt(Math.floor(this.cx / TILE), Math.floor((this.y + 9) / TILE))) this.dead = true;
  }
  draw(ctx, camX) {
    const x = Math.round(this.x + 4 - camX), y = Math.round(this.y + 9);
    const fade = this.t > this.life - 0.2 ? (this.life - this.t) / 0.2 : 1;
    ctx.globalAlpha = Math.max(0, fade);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ff80e0';
    ctx.beginPath();
    ctx.ellipse(x, y, 3, 9, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(x - this.dir * 4, y, 2, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// A spinning cymbal: flies out, then curves back to the drummer.
export class Cymbal {
  constructor(game, owner, x, y, dir) {
    Object.assign(this, { game, owner, x: x - 7, y: y - 3, dir, w: 14, h: 6, t: 0, dead: false });
    this.vx = dir * 200;
    this.enemyShot = true;
  }
  get cx() {
    return this.x + 7;
  }
  update(dt) {
    this.t += dt;
    this.vx -= this.dir * 260 * dt; // slows, then comes back
    this.x += this.vx * dt;
    const o = this.owner;
    const back = Math.sign(this.vx) !== this.dir;
    if (this.t > 3 || (back && (o.dead || o.dying || Math.abs(this.cx - o.cx) < 10))) this.dead = true;
  }
  draw(ctx, camX) {
    const x = Math.round(this.cx - camX), y = Math.round(this.y + 3);
    const w = Math.max(2, Math.round(7 * Math.abs(Math.cos(this.t * 14))));
    ctx.fillStyle = '#7a5a10';
    ctx.fillRect(x - w - 1, y - 2, w * 2 + 2, 4);
    ctx.fillStyle = '#ffd040';
    ctx.fillRect(x - w, y - 1, w * 2, 2);
    ctx.fillStyle = '#fff6b0';
    ctx.fillRect(x - 1, y - 1, 2, 1);
  }
}

// A crackling burst of noise from the MC: short range, fast.
export class ShoutBolt {
  constructor(game, x, y, dir) {
    Object.assign(this, { game, x: x - 8, y: y - 5, dir, w: 16, h: 10, t: 0, dead: false });
    this.enemyShot = true;
  }
  get cx() {
    return this.x + 8;
  }
  update(dt) {
    this.t += dt;
    this.x += this.dir * 210 * dt;
    if (this.t > 0.7) this.dead = true;
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), y = Math.round(this.y + 5);
    ctx.strokeStyle = '#ffe040';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 4; i++) {
      const px = x + i * 4, py = y + (i % 2 ? -4 : 4) * (Math.random() < 0.5 ? 1 : 0.6);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.lineWidth = 1;
  }
}

// A cloud of spray paint that hangs in the air for a moment.
export class PaintCloud {
  constructor(game, x, y, dir) {
    Object.assign(this, { game, x: x - 14, y: y - 10, dir, w: 28, h: 20, t: 0, dead: false });
    this.enemyShot = true;
    this.persistent = true;
    this.cols = ['#ff4fa0', '#40d0ff', '#ffe040', '#60ff80'];
  }
  get cx() {
    return this.x + 14;
  }
  get harmful() {
    return this.t < 1.1;
  }
  update(dt) {
    this.t += dt;
    this.x += this.dir * 30 * dt;
    if (this.t > 1.4) this.dead = true;
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), y = Math.round(this.y);
    ctx.globalAlpha = this.t > 1.1 ? Math.max(0, (1.4 - this.t) / 0.3) : 0.85;
    for (let i = 0; i < 7; i++) {
      const a = i * 1.7 + this.t * 2;
      const r = 5 + (i % 3) * 2 + this.t * 3;
      ctx.fillStyle = this.cols[i % 4];
      ctx.beginPath();
      ctx.arc(x + 14 + Math.cos(a) * 7, y + 10 + Math.sin(a) * 5, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
