// BOSSES. Each world's boss guards one of the Sacred Artefacts in a one-screen
// arena at the end of its boss level. They share the Boss class below: health
// bar, getting hit, "mad" below half health, defeat and the artefact drop.
//
// Damage: Riff Shot / cheese wedge 1, Thunderstruck / cheese wheel 3, stomp 3.
//
//   World 1  BUCKSHOT BOONE and his bull BIG RED  (Cap of Rock)
//   World 2  MAESTRO MECHANO, the piano robot     (Amp of Power)
//   World 3  DJ SPINDECK                          (Sacred Axe)

import { TILE } from '../config.js';
import { Enemy, sized } from './entities.js';
import { ARTEFACTS, ARTEFACT_NAMES } from './artefacts.js';
import { SoundRing, Musician } from './musicians.js';

const MAX_HP = 24;
const HIT_INVULN = 0.6;
const STOMP_INVULN = 1.2;

class Boss extends Enemy {
  // opts: kind, name, subtitle, barName, pattern, roar (sound), defeatPose,
  //       noStomp (states where stomping hurts you instead)
  constructor(game, x, y, w, h, opts) {
    super(game, x, y, w, h);
    Object.assign(this, opts);
    this.boss = true;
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
    return !(this.noStomp || []).includes(this.state);
  }
  set stompable(v) {} // the Enemy constructor sets this; ignore it

  startFight() {
    this.setState('intro');
    this.game.audio.play(this.roar);
  }

  setState(s) {
    this.state = s;
    this.stateT = 0;
  }

  nextMove() {
    const move = this.pattern[this.step % this.pattern.length];
    this.step++;
    this.count = 0;
    this.timer = 0;
    this.airborne = false;
    this.groundT = 0;
    this.thrown = false;
    this.startMove(move);
  }

  startMove(move) {
    this.setState(move);
  }

  think(dt) {
    this.stateT += dt;
    if (this.invulnT > 0) this.invulnT -= dt;
    const lvl = this.game.level;

    if (this.defeated) {
      this.vx *= 0.96;
      this.vy = Math.min(this.vy + 1200 * dt, 500);
      lvl.move(this, dt);
      this.pose = this.defeatPose;
      // a few pops of sparks, then the artefact floats down into the middle
      // of the arena (clear of the planks)
      if (this.stateT < 1.4 && Math.random() < 0.25) {
        this.game.effects.sparks(this.x + Math.random() * this.w, this.y + Math.random() * this.h, 6, Math.random() < 0.5 ? '#ffd040' : '#ffffff');
      }
      if (!this.dropped && this.stateT > 1.6) {
        this.dropped = true;
        const a = this.game.arena;
        const key = this.game.levelDef.artefact || 'cap';
        this.game.pickups.push(new ArtefactPickup(this.game, key, a ? (a.left + a.right) / 2 : this.cx, 40));
      }
      return;
    }

    if (this.state === 'wait' || this.state === 'intro') {
      this.stand(dt);
      this.facePlayer();
      this.pose = 'idle';
      if (this.state === 'intro' && this.stateT > 2.0) this.nextMove();
      return;
    }
    if (this.state === 'dazed') {
      this.vx *= 0.9;
      this.vy = Math.min(this.vy + 1400 * dt, 500);
      lvl.move(this, dt);
      this.pose = this.dazedPose;
      if (this.stateT > (this.enraged ? 1.0 : 1.5)) this.nextMove();
      return;
    }
    this.fight(dt, this.enraged);
  }

  // Walk/charge in the facing direction with gravity.
  move(dt, speed) {
    this.vx = this.facing * speed;
    this.vy = Math.min(this.vy + 1400 * dt, 500);
    return this.game.level.move(this, dt);
  }

  // Smack into the arena wall and get dazed.
  crash() {
    this.game.audio.play('quake');
    this.game.camera.shake(4, 0.35);
    this.game.effects.sparks(this.cx + this.facing * (this.w / 2), this.y + sized(20), 10, '#ffffff');
    this.vx = -this.facing * 90;
    this.vy = -220;
    this.setState('dazed');
  }

  shockwaves(speed, spread = 24) {
    this.game.audio.play('quake');
    this.game.camera.shake(3, 0.25);
    this.game.spawn(new Shockwave(this.game, this.cx - spread, this.y + this.h, -1, speed));
    this.game.spawn(new Shockwave(this.game, this.cx + spread, this.y + this.h, 1, speed));
  }

  takeHit(dmg, dir, player, cheese) {
    if (this.defeated || this.state === 'wait' || this.invulnT > 0) return false;
    this.hp = Math.max(0, this.hp - dmg);
    this.invulnT = HIT_INVULN;
    this.flashT = 0.12;
    this.game.audio.play(cheese ? 'splat' : 'zap');
    this.game.effects.sparks(this.cx, this.y + sized(20), 10, cheese ? '#ffd040' : '#80e0ff');
    this.game.addScore(100 * dmg, this.cx, this.y);
    const wasEnraged = this.hp + dmg <= this.maxHp / 2;
    if (this.hp <= 0) this.defeat(player);
    else if (this.enraged && !wasEnraged) {
      this.game.audio.play(this.roar);
      this.game.effects.text(this.madText || "HE'S MAD NOW!", this.cx, this.y - 10, '#ff4040');
    }
    return true;
  }

  zap(dir, player, shot) {
    const big = shot && shot.big;
    this.takeHit(big ? 3 : 1, dir, player, player && player.throwsCheese);
  }

  // A stomp knocks you off sideways, and he can't be stomped again for a bit,
  // so you can't just keep bouncing on his head.
  stomp(player) {
    if (player) player.vx = (player.cx < this.cx ? -1 : 1) * 260;
    if (this.takeHit(3, 0, player, false)) {
      this.game.audio.play('stomp');
      this.invulnT = STOMP_INVULN;
    }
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
        const x = Math.round(this.cx + Math.cos(a) * 14 - camX + this.facing * this.starsX);
        const y = Math.round(this.y - 6 + Math.sin(a) * 4);
        ctx.fillStyle = '#ffe060';
        ctx.fillRect(x - 1, y, 3, 1);
        ctx.fillRect(x, y - 1, 1, 3);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// WORLD 1: BUCKSHOT BOONE AND HIS BULL, BIG RED (level 1-2, Cap of Rock)
//   CHARGE  Big Red paws the ground, then charges across the arena. If he
//           hits the fence he's dazed for a moment: the best time to stomp.
//   LASSO   Boone spins his lasso and flings it at you; it flies out and back.
//   BUCK    Big Red bucks on the spot. Every landing sends shockwaves along
//           the ground in both directions: jump them or stand on a plank.
//           You can't stomp him while he's bucking.
// ---------------------------------------------------------------------------
export class BullRider extends Boss {
  constructor(game, x, y) {
    super(game, x, y, sized(56), sized(58), {
      kind: 'bull',
      name: 'BUCKSHOT BOONE',
      subtitle: 'AND HIS BULL, BIG RED',
      barName: 'BOONE',
      pattern: ['charge', 'lasso', 'charge', 'buck'],
      roar: 'bellow',
      defeatPose: 'crash',
      dazedPose: 'buck',
      starsX: 8,
      noStomp: ['buck'],
    });
  }

  startMove(move) {
    this.setState(move === 'charge' ? 'snort' : move);
  }

  fight(dt, fast) {
    const lvl = this.game.level;
    switch (this.state) {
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
        const res = this.move(dt, fast ? 255 : 205);
        this.pose = this.animPose('run', this.t, fast ? 1.25 : 1) || (Math.floor(this.t * 12) % 2 ? 'gallop1' : 'gallop2');
        if (Math.random() < 0.5) this.game.effects.dust(this.cx - this.facing * 24, this.y + this.h);
        if (res.hitLeft || res.hitRight) this.crash();
        break;
      }

      case 'lasso': {
        this.stand(dt);
        const p = this.facePlayer();
        this.pose = 'lassospin';
        if (!this.thrown && this.stateT > (fast ? 0.7 : 1.0)) {
          this.thrown = true;
          this.game.audio.play('lasso');
          const hx = this.cx + this.facing * sized(10), hy = this.y + sized(6);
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
        this.pose = grounded && this.count >= hopsWanted ? 'idle' : 'buck';
        if (!grounded) break;
        if (this.airborne) {
          // thump! shockwaves both ways
          this.airborne = false;
          this.groundT = 0;
          this.shockwaves(fast ? 185 : 150);
        }
        this.groundT += dt;
        if (this.count < hopsWanted && this.groundT > 0.35) {
          this.count++;
          this.vy = -330;
          this.airborne = true;
          this.game.audio.play('bellow');
        } else if (this.count >= hopsWanted && this.groundT > 0.8) {
          this.nextMove();
        }
        break;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// WORLD 2: MAESTRO MECHANO, the clockwork piano robot (level 2-2, Amp of Power)
//   STOMP   clanks towards you.
//   KEYS    flexes with his hands glowing (and a warning trill), then fires a
//           fan of piano keys low at your feet: jump over them.
//   LEAP    crouches and jumps to where you're standing; the landing sends
//           out shockwaves. Can't be stomped while he's in the air.
//   POUND   pounds the floor: shockwaves both ways, two or three times. Then
//           he overheats for a moment: the best time to hit him.
// ---------------------------------------------------------------------------
// The piano-key volley. windup: seconds of warning before the first volley.
// gap: seconds between volleys when he's overclocked. spread: radians between
// keys. speed: pixels a second. The fan is aimed at your feet, so you can jump
// over it at any distance. (A wider fan leaves gaps too small for Markio to
// get through, so it's harder to dodge, not easier.)
const KEYS = { windup: 0.9, gap: 1.0, spread: 0.12, speed: 140 };

export class PianoBot extends Boss {
  constructor(game, x, y) {
    super(game, x, y, sized(46), sized(72), {
      kind: 'pianobot',
      name: 'MAESTRO MECHANO',
      subtitle: 'THE CLOCKWORK BANDLEADER',
      barName: 'MECHANO',
      pattern: ['stomp', 'keys', 'leap', 'pound'],
      roar: 'clank',
      defeatPose: 'defeated',
      dazedPose: 'hurt',
      starsX: 0,
      madText: 'OVERCLOCKED!',
      noStomp: ['leap'],
    });
  }

  fight(dt, fast) {
    const lvl = this.game.level;
    switch (this.state) {
      case 'stomp': {
        this.facePlayer();
        const res = this.move(dt, fast ? 75 : 50);
        this.pose = this.animPose('walk', this.t, fast ? 1.3 : 0.9) || (Math.floor(this.t * 4) % 2 ? 'walk1' : 'walk2');
        if (Math.floor(this.stateT * 4) !== Math.floor((this.stateT - dt) * 4)) this.game.camera.shake(1, 0.1);
        if (this.stateT > 1.6 || res.hitLeft || res.hitRight) this.nextMove();
        break;
      }

      case 'keys': {
        if (this.stateT <= dt) this.warned = -1;
        this.stand(dt);
        const p = this.facePlayer();
        const volleys = fast ? 2 : 1;
        const { windup, gap, spread, speed } = KEYS;
        this.pose = this.timer > 0 ? 'keys' : 'flex';
        const hx = this.cx + this.facing * sized(26), hy = this.y + sized(30);
        const due = windup + this.count * gap; // when the next volley goes
        if (this.count < volleys) {
          // the warning: a trill as he winds up, and his hands glow
          const warnFrom = this.count ? due - 0.5 : 0;
          if (this.stateT >= warnFrom && this.warned !== this.count) {
            this.warned = this.count;
            this.game.audio.play('keyswarn');
          }
          if (this.stateT >= warnFrom && this.timer <= 0 && Math.random() < 0.6) {
            this.game.effects.sparks(hx, hy, 2, Math.random() < 0.5 ? '#ffe060' : '#ffffff');
          }
        }
        if (this.stateT > due && this.count < volleys) {
          this.count++;
          this.timer = 0.5;
          this.game.audio.play('clank');
          const aim = p ? Math.atan2(p.y + p.h - 2 - hy, Math.abs(p.cx - hx)) : 0; // at the feet
          for (let i = 0; i < 5; i++) {
            const a = aim + (i - 2) * spread;
            this.game.spawn(new PianoKey(this.game, hx, hy, Math.cos(a) * speed * this.facing, Math.sin(a) * speed));
          }
        }
        if (this.timer > 0) this.timer -= dt;
        if (this.stateT > windup + (volleys - 1) * gap + 1.0) this.nextMove();
        break;
      }

      case 'leap': {
        if (!this.airborne) {
          // crouch, then jump at the player
          this.stand(dt);
          const p = this.facePlayer();
          this.pose = 'flex';
          if (this.stateT > (fast ? 0.35 : 0.55)) {
            const tx = p ? p.cx : this.cx;
            this.vy = -520;
            this.leapVx = Math.max(-320, Math.min(320, (tx - this.cx) / 0.74));
            this.airborne = true;
            this.game.audio.play('clank');
          }
          break;
        }
        this.vx = this.leapVx;
        this.vy = Math.min(this.vy + 1400 * dt, 600);
        const res = lvl.move(this, dt);
        this.pose = 'walk2';
        if (res.hitLeft || res.hitRight) this.leapVx = 0;
        if (res.landed && this.vy >= 0 && this.stateT > 0.2) {
          this.shockwaves(fast ? 180 : 150, 26);
          this.setState('landed');
        }
        break;
      }

      case 'landed':
        this.stand(dt);
        this.pose = 'pound';
        if (this.stateT > 0.6) this.nextMove();
        break;

      case 'pound': {
        this.stand(dt);
        this.facePlayer();
        const pounds = fast ? 3 : 2;
        const t = this.stateT - 0.5;
        this.pose = t > 0 && t % 0.6 < 0.3 ? 'pound' : 'flex';
        if (t > this.count * 0.6 && this.count < pounds) {
          this.count++;
          this.shockwaves(fast ? 175 : 145, 26);
        }
        if (t > pounds * 0.6 + 0.2) {
          // overheats: steam, and he's open for a moment
          this.game.effects.sparks(this.cx, this.y + 6, 12, '#e0e0e0');
          this.game.audio.play('fuse');
          this.setState('dazed');
        }
        break;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// WORLD 3: DJ SPINDECK (level 3-2, Sacred Axe)
//   STRUT    walks towards you for a moment.
//   VINYL    throws records that bounce along the floor (you can shoot them).
//   SPIN     spins across the arena; jump over him. He rebounds off the first
//            wall (two walls when he's mad) and only gets dizzy when he hits
//            the next one: the best time to stomp. Can't be stomped mid-spin.
//   SCRATCH  scratches the decks, sending sound rings at two heights: jump
//            the low ones, stay on the ground for the high ones.
//   DROP     "BASS DROP!": leaps over to where you are, hangs in the air (a
//            shadow shows where he'll land), then slams down, sending
//            shockwaves both ways. When he's mad, speakers fall from the sky
//            too, each with a shadow first. Can't be stomped in the air, but
//            he's open for a moment after he lands.
//   HYPE     when he's mad: calls in a hype man (an MC or a Beatboxer) who
//            drops into the arena. Only one at a time.
// ---------------------------------------------------------------------------
export class DJ extends Boss {
  constructor(game, x, y) {
    super(game, x, y, sized(30), sized(66), {
      kind: 'dj',
      name: 'DJ SPINDECK',
      subtitle: 'LORD OF THE TURNTABLES',
      barName: 'SPINDECK',
      pattern: ['vinyl', 'spin', 'drop', 'strut', 'scratch', 'spin', 'drop', 'strut'],
      roar: 'scratch',
      defeatPose: 'defeated',
      dazedPose: 'hurt',
      starsX: 0,
      madText: 'DROP THE BASS!',
      noStomp: ['spin', 'drop'],
    });
    this.hypeT = 0; // time since the last hype man was called
    this.hypes = 0;
  }

  get hypeManHere() {
    const m = this.hypeMan;
    return m && !m.dead && !m.dying;
  }

  // When he's mad, every so often he calls a hype man in before his next move.
  startMove(move) {
    if (this.enraged && !this.hypeManHere && this.hypeT > (this.hypes ? 9 : 0)) {
      this.queued = move;
      this.setState('hype');
      return;
    }
    this.setState(move);
  }

  defeat(player) {
    super.defeat(player);
    // the hype man runs for it
    if (this.hypeManHere) {
      const m = this.hypeMan;
      m.dying = 'knock';
      m.vx = (m.cx < this.cx ? -1 : 1) * 120;
      m.vy = -300;
      this.game.effects.sparks(m.cx, m.y + 10, 10, '#ffffff');
    }
  }

  fight(dt, fast) {
    this.hypeT += dt;
    switch (this.state) {
      case 'hype': {
        this.stand(dt);
        this.facePlayer();
        this.pose = Math.floor(this.stateT * 8) % 2 ? 'hold' : 'scratch';
        if (!this.thrown && this.stateT > 0.5) {
          this.thrown = true;
          this.hypes++;
          this.hypeT = 0;
          this.game.audio.play('mcshout');
          this.game.effects.text(this.hypes % 2 ? 'HYPE MAN, GET IN HERE!' : 'GIVE ME A BEAT!', this.cx, this.y - 10, '#ffd040');
          // he drops in on the far side from you
          const a = this.game.arena, p = this.game.nearestPlayer(this.cx);
          const mid = (a.left + a.right) / 2;
          const x = p && p.cx < mid ? a.right - TILE * 4 : a.left + TILE * 4;
          const m = new Musician(this.game, x, -TILE * 3, this.hypes % 2 ? 'mc' : 'beatboxer');
          m.active = true;
          m.facing = x > mid ? -1 : 1;
          this.hypeMan = m;
          this.game.spawn(m);
        }
        if (this.stateT > 1.2) {
          const move = this.queued;
          this.count = 0;
          this.thrown = false;
          this.setState(move);
        }
        break;
      }

      case 'drop': {
        // crouch, leap over to where you are, hang there, slam down
        const lvl = this.game.level;
        if (!this.airborne) {
          this.stand(dt);
          const p = this.facePlayer();
          this.pose = 'hold';
          if (this.stateT > (fast ? 0.3 : 0.45)) {
            const tx = p ? p.cx : this.cx;
            this.airborne = true;
            this.groundY = this.y + this.h;
            this.vy = -560;
            this.vx = Math.max(-420, Math.min(420, (tx - this.cx) / 0.4));
            this.hangT = 0;
            this.game.audio.play('spin');
            this.game.effects.text('BASS DROP!', this.cx, this.y - 10, '#ff4040');
          }
          break;
        }
        if (this.vy < 0 || this.slamming) {
          this.vy = Math.min(this.vy + (this.slamming ? 3000 : 1400) * dt, this.slamming ? 800 : 500);
          const res = lvl.move(this, dt);
          this.pose = this.slamming ? 'scratch' : 'spin';
          if (this.slamming && res.landed) {
            this.slamming = false;
            this.vx = 0;
            this.shockwaves(fast ? 200 : 165);
            this.game.camera.shake(5, 0.35);
            if (fast) this.dropSpeakers();
            this.setState('land');
          }
          break;
        }
        // hanging at the top
        this.vx = 0;
        this.vy = 0;
        this.hangT += dt;
        this.pose = 'spin';
        this.drawFlip = Math.floor(this.hangT * 14) % 2 ? -1 : 1;
        if (this.hangT > (fast ? 0.3 : 0.45)) {
          this.drawFlip = 1;
          this.slamming = true;
          this.vy = 200;
        }
        break;
      }

      case 'land': {
        // open for a moment after landing
        this.stand(dt);
        this.pose = 'hold';
        if (this.stateT > (fast ? 0.5 : 0.7)) this.nextMove();
        break;
      }

      case 'strut': {
        const p = this.facePlayer();
        const res = this.move(dt, fast ? 75 : 55);
        this.pose = this.animPose('walk', this.t, fast ? 1.3 : 1) || 'walk1';
        const close = p && Math.abs(p.cx - this.cx) < 70;
        if (close || this.stateT > 1.5 || res.hitLeft || res.hitRight) this.nextMove();
        break;
      }

      case 'vinyl': {
        this.stand(dt);
        this.facePlayer();
        const discs = fast ? 4 : 3;
        const t = this.stateT - 0.4;
        this.pose = t > 0 && t % 0.45 < 0.25 ? 'throw' : 'hold';
        if (t > this.count * 0.45 && this.count < discs) {
          this.count++;
          this.game.audio.play('throw');
          this.game.spawn(new Vinyl(this.game, this.cx + this.facing * sized(16), this.y + sized(26), this.facing * (fast ? 200 : 170)));
        }
        if (t > discs * 0.45 + 0.4) this.nextMove();
        break;
      }

      case 'spin': {
        if (this.stateT < 0.5) {
          // wind up
          this.stand(dt);
          this.facePlayer();
          this.dir = this.facing;
          this.pose = 'scratch';
          break;
        }
        if (!this.thrown) {
          this.thrown = true; // (reset by nextMove)
          this.game.audio.play('spin');
        }
        this.facing = this.dir;
        const res = this.move(dt, fast ? 250 : 205);
        this.pose = 'spin';
        // flip back and forth to look like spinning
        this.drawFlip = Math.floor(this.stateT * 14) % 2 ? -1 : 1;
        if (Math.random() < 0.5) this.game.effects.dust(this.cx, this.y + this.h);
        if (res.hitLeft || res.hitRight) {
          if (this.count < (fast ? 2 : 1)) {
            // rebound off the wall and spin back
            this.count++;
            this.dir = -this.dir;
            this.game.audio.play('block');
            this.game.camera.shake(2, 0.15);
            this.game.effects.sparks(this.cx - this.dir * (this.w / 2), this.y + sized(30), 8, '#ffffff');
            break;
          }
          this.drawFlip = 1;
          this.crash();
        }
        break;
      }

      case 'scratch': {
        this.stand(dt);
        const p = this.facePlayer();
        this.pose = 'scratch';
        const rings = fast ? 5 : 4;
        const t = this.stateT - 0.5;
        if (t > this.count * 0.55 && this.count < rings) {
          // alternate low (jump it) and high (stay down)
          const high = this.count % 2 === 1;
          const groundY = this.y + this.h;
          const y = high ? groundY - 62 : groundY - 12;
          this.count++;
          this.game.audio.play('scratch');
          this.game.spawn(new SoundRing(this.game, this.cx + this.facing * sized(16), y, this.facing, fast ? 190 : 160, 3));
        }
        if (t > rings * 0.55 + 0.4) this.nextMove();
        break;
      }
    }
  }

  // Speakers fall out of the storm: one over you, two more elsewhere.
  dropSpeakers() {
    const a = this.game.arena, p = this.game.nearestPlayer(this.cx);
    const groundY = this.y + this.h;
    const xs = [p ? p.cx : (a.left + a.right) / 2];
    for (let tries = 0; xs.length < 3 && tries < 40; tries++) {
      const x = a.left + TILE * 2 + Math.random() * (a.right - a.left - TILE * 4);
      if (xs.every((o) => Math.abs(o - x) > 70)) xs.push(x);
    }
    xs.forEach((x, i) => this.game.spawn(new FallingSpeaker(this.game, x, groundY, 0.75 + i * 0.25)));
  }

  draw(ctx, camX) {
    // shadow under him while he's in the air
    if (this.state === 'drop' && this.airborne) dangerMark(ctx, this.cx - camX, this.groundY, 22, this.stateT);
    if ((this.state === 'spin' || this.state === 'drop') && this.drawFlip === -1) {
      this.facing = -this.facing;
      super.draw(ctx, camX);
      this.facing = -this.facing;
      return;
    }
    super.draw(ctx, camX);
  }
}

// A piano key fired by Maestro Mechano.
export class PianoKey {
  constructor(game, x, y, vx, vy) {
    Object.assign(this, { game, x: x - 5, y: y - 3, vx, vy, w: 10, h: 6, t: 0, dead: false });
    this.enemyShot = true;
    this.black = Math.random() < 0.3;
  }
  get cx() {
    return this.x + 5;
  }
  update(dt) {
    this.t += dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (this.t > 3 || this.game.level.solidAt(Math.floor(this.cx / TILE), Math.floor((this.y + 3) / TILE))) {
      this.dead = true;
      this.game.effects.sparks(this.cx, this.y + 3, 4, '#ffffff');
    }
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), y = Math.round(this.y);
    ctx.save();
    ctx.translate(x + 5, y + 3);
    ctx.rotate(Math.atan2(this.vy, this.vx));
    ctx.fillStyle = '#101010';
    ctx.fillRect(-6, -3, 12, 6);
    ctx.fillStyle = this.black ? '#303030' : '#f4f0e0';
    ctx.fillRect(-5, -2, 10, 4);
    ctx.restore();
  }
}

// A flashing red warning on the floor where something is about to land.
function dangerMark(ctx, x, groundY, r, t) {
  x = Math.round(x);
  const on = Math.floor(t * 10) % 2 === 0;
  ctx.globalAlpha = on ? 0.75 : 0.4;
  ctx.fillStyle = '#ff2020';
  ctx.beginPath();
  ctx.ellipse(x, groundY - 1, r, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = on ? 0.18 : 0.08;
  ctx.fillRect(x - r * 0.6, 0, r * 1.2, groundY - 1);
  ctx.globalAlpha = 1;
}

// A speaker falling out of the sky when DJ Spindeck drops the bass. Its shadow
// grows on the floor first (warn seconds), then it drops and smashes.
export class FallingSpeaker {
  constructor(game, x, groundY, warn) {
    Object.assign(this, { game, w: 20, h: 22, groundY, warn, t: 0, vy: 0, dead: false });
    this.x = x - this.w / 2;
    this.y = -60;
    this.enemyShot = true;
    this.persistent = true; // can't be shot down
  }
  get cx() {
    return this.x + this.w / 2;
  }
  get harmful() {
    return this.t > this.warn && this.y > 0;
  }
  update(dt) {
    this.t += dt;
    if (this.t < this.warn) return;
    this.vy = Math.min(this.vy + 1600 * dt, 700);
    this.y += this.vy * dt;
    if (this.y + this.h >= this.groundY) {
      this.dead = true;
      this.game.audio.play('stomp');
      this.game.camera.shake(2, 0.15);
      this.game.effects.sparks(this.cx, this.groundY - 6, 12, '#c0c0c0');
      this.game.effects.dust(this.cx, this.groundY);
    }
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX);
    dangerMark(ctx, x + 10, this.groundY, 13, this.t);
    if (this.y < -this.h) return;
    const y = Math.round(this.y);
    ctx.fillStyle = '#0c0c10';
    ctx.fillRect(x, y, 20, 22);
    ctx.fillStyle = '#2a2a34';
    ctx.fillRect(x + 1, y + 1, 18, 20);
    for (const [cy, r] of [[6, 4], [15, 5]]) {
      ctx.fillStyle = '#101014';
      ctx.beginPath();
      ctx.arc(x + 10, y + cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5a5a68';
      ctx.fillRect(x + 9, y + cy - 1, 2, 2);
    }
  }
}

// DJ Spindeck's vinyl record: bounces along the floor a few times.
export class Vinyl {
  constructor(game, x, y, vx) {
    Object.assign(this, { game, x: x - 6, y: y - 6, vx, vy: -150, w: 12, h: 12, t: 0, dead: false, bounces: 0 });
    this.enemyShot = true;
  }
  get cx() {
    return this.x + 6;
  }
  update(dt) {
    this.t += dt;
    this.vy = Math.min(this.vy + 700 * dt, 500);
    const res = this.game.level.move(this, dt);
    if (res.landed) {
      this.bounces++;
      this.vy = -260 * Math.pow(0.8, this.bounces);
      if (this.bounces > 4) this.dead = true;
    }
    if (res.hitLeft || res.hitRight || this.t > 4) this.dead = true;
  }
  draw(ctx, camX) {
    const x = Math.round(this.cx - camX), y = Math.round(this.y + 6);
    ctx.fillStyle = '#101014';
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3a3a44';
    ctx.beginPath();
    ctx.arc(x, y, 4, this.t * 12, this.t * 12 + 2);
    ctx.stroke();
    ctx.fillStyle = Math.floor(this.t * 10) % 2 ? '#ff4040' : '#ffd040';
    ctx.fillRect(x - 1, y - 1, 3, 3);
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
      const hx = this.boss.cx + this.boss.facing * sized(10), hy = this.boss.y + sized(6);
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
    const hx = Math.round(b.cx + b.facing * sized(10) - camX), hy = Math.round(b.y + sized(6));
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
    this.w = this.img.width;
    this.h = this.img.height;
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
    ctx.ellipse(x + this.w / 2, y + this.h / 2, this.w * 0.65, this.h * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.drawImage(this.img, x, y);
  }
}
