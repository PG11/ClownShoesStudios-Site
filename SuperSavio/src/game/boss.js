// WORLD 1 BOSS: BUCKSHOT BOONE AND HIS BULL, BIG RED.
//
// Boone guards the Cap of Rock in a fenced rodeo arena. He cycles through:
//   CHARGE  Big Red paws the ground, then charges across the arena. If he
//           hits the fence he's dazed for a moment: the best time to stomp.
//   LASSO   Boone spins his lasso and flings it at you; it flies out and back.
//   BUCK    Big Red bucks on the spot. Every landing sends shockwaves along
//           the ground in both directions: jump them or stand on a plank.
// Below half health he gets faster and angrier.
//
// Damage: Riff Shot / cheese wedge 1, Thunderstruck / cheese wheel 3, stomp 3.
// You can't stomp him while he's bucking.

import { TILE } from '../config.js';
import { Enemy } from './entities.js';
import { ARTEFACTS, ARTEFACT_NAMES } from './artefacts.js';

const MAX_HP = 24;
const HIT_INVULN = 0.6;
const PATTERN = ['charge', 'lasso', 'charge', 'buck'];

export class BullRider extends Enemy {
  constructor(game, x, y) {
    super(game, x, y, 56, 58);
    this.kind = 'bull';
    this.boss = true;
    this.name = 'BUCKSHOT BOONE';
    this.hp = MAX_HP;
    this.maxHp = MAX_HP;
    this.state = 'wait'; // until the arena gate shuts
    this.stateT = 0;
    this.step = 0;
    this.invulnT = 0;
    this.defeated = false;
    this.facing = -1;
  }

  get enraged() {
    return this.hp <= this.maxHp / 2;
  }
  get harmful() {
    return this.active && !this.defeated;
  }
  get stompable() {
    return this.state !== 'buck';
  }
  set stompable(v) {} // the Enemy constructor sets this; ignore it

  startFight() {
    this.setState('intro');
    this.game.audio.play('bellow');
  }

  setState(s) {
    this.state = s;
    this.stateT = 0;
  }

  nextMove() {
    const move = PATTERN[this.step % PATTERN.length];
    this.step++;
    this.setState(move === 'charge' ? 'snort' : move);
    this.hops = 0;
    this.airborne = false;
    this.groundT = 0;
    this.thrown = false;
  }

  think(dt) {
    this.stateT += dt;
    if (this.invulnT > 0) this.invulnT -= dt;
    const fast = this.enraged;
    const lvl = this.game.level;

    if (this.defeated) {
      this.vx *= 0.96;
      this.vy = Math.min(this.vy + 1200 * dt, 500);
      lvl.move(this, dt);
      this.pose = 'crash';
      // a few pops of sparks, then the Cap of Rock floats down into the
      // middle of the arena (clear of the planks)
      if (this.stateT < 1.4 && Math.random() < 0.25) {
        this.game.effects.sparks(this.x + Math.random() * this.w, this.y + Math.random() * this.h, 6, Math.random() < 0.5 ? '#ffd040' : '#ffffff');
      }
      if (!this.dropped && this.stateT > 1.6) {
        this.dropped = true;
        const a = this.game.arena;
        this.game.pickups.push(new ArtefactPickup(this.game, 'cap', a ? a.left + 240 : this.cx, 40));
      }
      return;
    }

    switch (this.state) {
      case 'wait':
      case 'intro':
        this.stand(dt);
        this.facePlayer();
        this.pose = 'idle';
        if (this.state === 'intro' && this.stateT > 2.0) this.nextMove();
        break;

      case 'snort': {
        // paw the ground, then charge
        this.stand(dt);
        this.facePlayer();
        this.pose = Math.floor(this.stateT * 6) % 2 ? 'idle' : 'gallop1';
        if (Math.random() < 0.3) this.game.effects.dust(this.cx - this.facing * 20, this.y + this.h);
        if (this.stateT > (fast ? 0.55 : 0.9)) {
          this.setState('charge');
          this.game.audio.play('bellow');
        }
        break;
      }

      case 'charge': {
        const lvlRes = this.move(dt, fast ? 255 : 205);
        this.pose = Math.floor(this.t * 12) % 2 ? 'gallop1' : 'gallop2';
        if (Math.random() < 0.5) this.game.effects.dust(this.cx - this.facing * 24, this.y + this.h);
        if (lvlRes.hitLeft || lvlRes.hitRight) {
          // smack into the fence
          this.game.audio.play('quake');
          this.game.camera.shake(4, 0.35);
          this.game.effects.sparks(this.cx + this.facing * 28, this.y + 20, 10, '#ffffff');
          this.vx = -this.facing * 90;
          this.vy = -220;
          this.setState('dazed');
        }
        break;
      }

      case 'dazed':
        this.vx *= 0.9;
        this.vy = Math.min(this.vy + 1400 * dt, 500);
        lvl.move(this, dt);
        this.pose = 'buck';
        if (this.stateT > (fast ? 1.0 : 1.5)) this.nextMove();
        break;

      case 'lasso': {
        this.stand(dt);
        const p = this.facePlayer();
        this.pose = 'lassospin';
        if (!this.thrown && this.stateT > (fast ? 0.7 : 1.0)) {
          this.thrown = true;
          this.game.audio.play('lasso');
          const hx = this.cx + this.facing * 10, hy = this.y + 6;
          const tx = p ? p.cx : hx + this.facing * 200;
          const ty = p ? p.y + p.h / 2 : hy + 20;
          this.game.spawn(new Lasso(this.game, this, hx, hy, tx, ty, fast ? 300 : 250));
        }
        if (this.stateT > 2.4) this.nextMove();
        break;
      }

      case 'buck': {
        this.vx = 0;
        this.vy = Math.min(this.vy + 1400 * dt, 600);
        const grounded = lvl.move(this, dt).landed;
        const hopsWanted = fast ? 3 : 2;
        this.pose = grounded && this.hops >= hopsWanted ? 'idle' : 'buck';
        if (!grounded) break;
        if (this.airborne) {
          // thump! shockwaves both ways
          this.airborne = false;
          this.groundT = 0;
          this.game.audio.play('quake');
          this.game.camera.shake(3, 0.25);
          this.game.spawn(new Shockwave(this.game, this.cx - 24, this.y + this.h, -1, fast ? 185 : 150));
          this.game.spawn(new Shockwave(this.game, this.cx + 24, this.y + this.h, 1, fast ? 185 : 150));
        }
        this.groundT += dt;
        if (this.hops < hopsWanted && this.groundT > 0.35) {
          this.hops++;
          this.vy = -330;
          this.airborne = true;
          this.game.audio.play('bellow');
        } else if (this.hops >= hopsWanted && this.groundT > 0.8) {
          this.nextMove();
        }
        break;
      }
    }
  }

  move(dt, speed) {
    this.vx = this.facing * speed;
    this.vy = Math.min(this.vy + 1400 * dt, 500);
    return this.game.level.move(this, dt);
  }

  takeHit(dmg, dir, player, cheese) {
    if (this.defeated || this.state === 'wait' || this.invulnT > 0) return false;
    this.hp = Math.max(0, this.hp - dmg);
    this.invulnT = HIT_INVULN;
    this.flashT = 0.12;
    this.game.audio.play(cheese ? 'splat' : 'zap');
    this.game.effects.sparks(this.cx, this.y + 20, 10, cheese ? '#ffd040' : '#80e0ff');
    this.game.addScore(100 * dmg, this.cx, this.y);
    const wasEnraged = this.hp + dmg <= this.maxHp / 2;
    if (this.hp <= 0) this.defeat(player);
    else if (this.enraged && !wasEnraged) {
      this.game.audio.play('bellow');
      this.game.effects.text('HE\'S MAD NOW!', this.cx, this.y - 10, '#ff4040');
    }
    return true;
  }

  zap(dir, player, shot) {
    const big = shot && shot.big;
    this.takeHit(big ? 3 : 1, dir, player, player && player.throwsCheese);
  }

  stomp(player) {
    if (this.takeHit(3, 0, player, false)) this.game.audio.play('stomp');
  }

  defeat(player) {
    this.defeated = true;
    this.setState('down');
    this.vy = -260;
    this.vx = 0;
    this.game.audio.stopMusic();
    this.game.audio.play('bossdie');
    this.game.camera.shake(5, 0.6);
    this.game.addScore(5000, this.cx, this.y - 10, player);
    // clear the arena of his attacks
    for (const s of this.game.shots) if (s.enemyShot) s.dead = true;
    this.game.onBossDefeated(this);
  }

  draw(ctx, camX) {
    if (this.invulnT > 0 && !this.flashT && Math.floor(this.invulnT * 30) % 2) return;
    this.drawPose(ctx, camX);
    // dizzy stars
    if (this.state === 'dazed') {
      for (let i = 0; i < 3; i++) {
        const a = this.stateT * 6 + (i * Math.PI * 2) / 3;
        const x = Math.round(this.cx + Math.cos(a) * 14 - camX + this.facing * 8);
        const y = Math.round(this.y - 6 + Math.sin(a) * 4);
        ctx.fillStyle = '#ffe060';
        ctx.fillRect(x - 1, y, 3, 1);
        ctx.fillRect(x, y - 1, 1, 3);
      }
    }
  }
}

// Boone's lasso: flies out towards where you were, then reels back in.
export class Lasso {
  constructor(game, boss, x, y, tx, ty, speed) {
    this.game = game;
    this.boss = boss;
    this.w = 22;
    this.h = 14;
    this.x = x - this.w / 2;
    this.y = y - this.h / 2;
    const dx = tx - x, dy = ty - y;
    const d = Math.hypot(dx, dy) || 1;
    this.vx = (dx / d) * speed;
    this.vy = (dy / d) * speed;
    this.speed = speed;
    this.t = 0;
    this.dead = false;
    this.enemyShot = true;
    this.persistent = true; // can't be shot down, and doesn't vanish on a hit
    this.harmful = true;
  }
  get cx() {
    return this.x + this.w / 2;
  }
  update(dt) {
    this.t += dt;
    const out = 0.85;
    if (this.t > out) {
      // reel back in towards Boone's hand
      const hx = this.boss.cx + this.boss.facing * 10, hy = this.boss.y + 6;
      const dx = hx - this.cx, dy = hy - (this.y + this.h / 2);
      const d = Math.hypot(dx, dy);
      if (d < 12 || this.t > 3) this.dead = true;
      const sp = this.speed * 1.2;
      this.vx = (dx / (d || 1)) * sp;
      this.vy = (dy / (d || 1)) * sp;
    }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }
  draw(ctx, camX) {
    const b = this.boss;
    const hx = Math.round(b.cx + b.facing * 10 - camX), hy = Math.round(b.y + 6);
    const lx = Math.round(this.cx - camX), ly = Math.round(this.y + this.h / 2);
    // rope
    ctx.strokeStyle = '#c8a060';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 0.5, hy + 0.5);
    ctx.quadraticCurveTo((hx + lx) / 2, Math.max(hy, ly) + 10, lx + 0.5, ly + 0.5);
    ctx.stroke();
    // loop
    ctx.strokeStyle = '#5a3a18';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(lx, ly, 10, 6, Math.sin(this.t * 12) * 0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#e0c080';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

// A ripple of dirt racing along the ground from Big Red's hooves.
export class Shockwave {
  constructor(game, x, groundY, dir, speed) {
    this.game = game;
    this.w = 14;
    this.h = 12;
    this.x = x - this.w / 2;
    this.y = groundY - this.h;
    this.dir = dir;
    this.speed = speed;
    this.t = 0;
    this.dead = false;
    this.enemyShot = true;
    this.persistent = true;
    this.harmful = true;
  }
  get cx() {
    return this.x + this.w / 2;
  }
  update(dt) {
    this.t += dt;
    this.x += this.dir * this.speed * dt;
    const lvl = this.game.level;
    const ahead = this.dir > 0 ? this.x + this.w : this.x;
    const feetRow = Math.floor((this.y + this.h + 1) / TILE);
    if (lvl.solidAt(Math.floor(ahead / TILE), feetRow - 1) || !lvl.solidAt(Math.floor(this.cx / TILE), feetRow) || this.t > 4) {
      this.dead = true;
      this.game.effects.dust(this.cx, this.y + this.h);
      return;
    }
    if (Math.random() < 0.5) this.game.effects.dust(this.cx - this.dir * 6, this.y + this.h);
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), y = Math.round(this.y + this.h);
    const bob = Math.floor(this.t * 20) % 2;
    ctx.fillStyle = '#6a4020';
    ctx.fillRect(x + 1, y - 8 - bob, 4, 8 + bob);
    ctx.fillRect(x + 5, y - 12 + bob, 4, 12 - bob);
    ctx.fillRect(x + 9, y - 7 - bob, 4, 7 + bob);
    ctx.fillStyle = '#c89050';
    ctx.fillRect(x + 2, y - 7 - bob, 2, 2);
    ctx.fillRect(x + 6, y - 11 + bob, 2, 2);
    ctx.fillRect(x + 10, y - 6 - bob, 2, 2);
  }
}

// A Sacred Artefact dropped by a boss. Floats down; grab it to win the world.
export class ArtefactPickup {
  constructor(game, key, x, y) {
    this.game = game;
    this.key = key;
    this.name = ARTEFACT_NAMES[key];
    this.img = ARTEFACTS[key];
    this.w = this.img.width * 2;
    this.h = this.img.height * 2;
    this.x = x - this.w / 2;
    this.y = y - this.h;
    this.vx = 0;
    this.vy = 0;
    this.t = 0;
    this.dead = false;
    this.landed = false;
    game.audio.play('oneup');
    game.effects.sparkle(x, y);
  }
  get cx() {
    return this.x + this.w / 2;
  }
  update(dt) {
    this.t += dt;
    if (!this.landed) {
      this.vy = Math.min(this.vy + 300 * dt, 70); // drifts down gently
      const res = this.game.level.move(this, dt);
      if (res.landed) this.landed = true;
    }
    if (Math.random() < 0.15) this.game.effects.sparkle(this.x + Math.random() * this.w, this.y + Math.random() * this.h);
  }
  collect(player) {
    this.dead = true;
    this.game.onArtefactCollected(this, player);
  }
  draw(ctx, camX) {
    const bob = this.landed ? Math.round(Math.sin(this.t * 4) * 2) - 2 : 0;
    const x = Math.round(this.x - camX), y = Math.round(this.y + bob);
    // glow
    ctx.globalAlpha = 0.25 + 0.15 * Math.sin(this.t * 6);
    ctx.fillStyle = '#ffe080';
    ctx.beginPath();
    ctx.ellipse(x + this.w / 2, y + this.h / 2, this.w * 0.8, this.h * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.drawImage(this.img, x, y, this.w, this.h);
  }
}
