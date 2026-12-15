// Markio (and Davos): movement, jumping, attacks, damage, animation.

import { PLAYER as P, TILE } from '../config.js';
import { TILE_TYPES } from './tiles.js';

export class Player {
  constructor(game, index, sprites, x, y) {
    this.game = game;
    this.index = index; // 0 = player 1, 1 = player 2
    this.sprites = sprites;
    // Davos throws cheese (Markio fires lightning)
    this.throwsCheese = sprites.name === 'davos';
    this.size = sprites.size;
    this.w = Math.round(P.width * this.size);
    this.h = Math.round(P.height * this.size);
    this.reset(x, y);
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.onGround = false;
    this.coyote = 0;
    this.jumpBuf = 0;
    this.hp = this.game.maxHp();
    this.invuln = 0;
    this.state = 'normal'; // normal | dead | waiting | flag | victory
    this.stateT = 0;
    this.shootT = -1;
    this.shotCooldown = 0;
    this.chargeT = -1;
    this.charged = false;
    this.blastT = -1;
    this.landT = 0;
    this.anim = 'idle';
    this.animT = 0;
    this.dropT = 0;
    this.dropThrough = false;
    this.ride = null; // the moving platform he's standing on
    this.airJumped = false;
    this.flung = false; // on the way up from a drum
    this.voltT = 0; // High Voltage time left
  }

  get cx() {
    return this.x + this.w / 2;
  }
  get alive() {
    return this.state === 'normal' || this.state === 'flag' || this.state === 'victory';
  }

  update(dt, input) {
    this.animT += dt;
    this.stateT += dt;
    if (this.invuln > 0) this.invuln -= dt;

    if (this.state === 'dead') {
      if (this.stateT > 0.45) {
        this.vy = Math.min(this.vy + P.gravity * dt, P.maxFall);
        this.y += this.vy * dt;
      }
      if (this.stateT > 2.2) this.game.onPlayerDeathDone(this);
      return;
    }
    if (this.state === 'waiting') return;
    if (this.state === 'flag') return this.updateFlag(dt);
    if (this.state === 'victory') {
      this.vy = Math.min(this.vy + P.gravity * dt, P.maxFall);
      this.game.level.move(this, dt);
      return;
    }

    const lvl = this.game.level;

    // --- timers
    this.coyote -= dt;
    this.jumpBuf -= dt;
    this.landT -= dt;
    if (this.voltT > 0) this.voltT -= dt;
    if (this.dropT > 0) {
      this.dropT -= dt;
      this.dropThrough = this.dropT > 0;
    }

    // --- attack: tap = Riff Shot, hold then release = Thunderstruck
    this.shotCooldown -= dt;
    if (input.attackPressed && this.blastT < 0) {
      this.chargeT = 0;
      this.charged = false;
    }
    if (this.chargeT >= 0) {
      if (input.attack) {
        const before = this.chargeT;
        this.chargeT += dt;
        // Davos gets a synth blip; Markio's charging hum is a loop the play scene runs
        if (before < P.chargeShowTime && this.chargeT >= P.chargeShowTime && this.throwsCheese) this.game.audio.play('charge');
        if (!this.charged && this.chargeT >= P.chargeTime) {
          this.charged = true;
          this.game.audio.play('charged');
        }
        if (this.chargeT >= P.chargeShowTime) this.game.effects.chargeSparks(this, this.charged);
      } else {
        if (this.charged) {
          this.blastT = 0;
          this.game.fireBolt(this, true);
        } else if (this.shotCooldown <= 0 && this.game.countShots(this) < P.maxShots) {
          this.shootT = 0;
          this.shotCooldown = P.shotCooldown;
          this.game.fireBolt(this, false);
        }
        this.chargeT = -1;
        this.charged = false;
      }
    }
    if (this.shootT >= 0) {
      this.shootT += dt;
      if (this.shootT > 0.24) this.shootT = -1;
    }
    if (this.blastT >= 0) {
      this.blastT += dt;
      if (this.blastT > 0.4) this.blastT = -1;
    }
    const charging = this.chargeT >= P.chargeShowTime;
    const rooted = this.onGround && this.blastT >= 0;

    // --- horizontal movement
    let dir = 0;
    if (input.left) dir -= 1;
    if (input.right) dir += 1;
    if (rooted) dir = 0;
    if (dir !== 0 && this.blastT < 0) this.facing = dir;
    const under = this.onGround ? this.groundTile() : null;
    const grip = under && under.slick ? 0.22 : 1;
    const accel = (this.onGround ? P.accel : P.airAccel) * (grip < 1 ? 0.5 : 1);
    if (dir !== 0) {
      this.vx += dir * accel * dt;
      if (Math.sign(this.vx) !== dir) this.vx += dir * P.friction * grip * dt; // quick turnaround
      this.vx = Math.max(-P.maxSpeed, Math.min(P.maxSpeed, this.vx));
    } else if (this.onGround) {
      const dec = P.friction * grip * dt;
      this.vx = Math.abs(this.vx) <= dec ? 0 : this.vx - Math.sign(this.vx) * dec;
    }

    // --- jumping
    if (under && under.belt) lvl.nudge(this, under.belt * 50 * dt);
    if (input.jumpPressed) this.jumpBuf = P.jumpBuffer;
    const drop = input.dropPressed || (this.jumpBuf > 0 && input.down);
    if (drop && this.onGround && (this.ride || this.standingOnPlank())) {
      this.dropT = 0.25;
      this.dropThrough = true;
      this.jumpBuf = 0;
      this.onGround = false;
    } else if (this.jumpBuf > 0 && (this.onGround || this.coyote > 0)) {
      this.vy = -P.jumpSpeed;
      this.onGround = false;
      this.coyote = 0;
      this.jumpBuf = 0;
      this.game.audio.play('jump');
    } else if (input.jumpPressed && this.game.session.boots && !this.airJumped && !this.onGround) {
      // double jump
      this.vy = -P.airJumpSpeed;
      this.airJumped = true;
      this.jumpBuf = 0;
      this.animT = 0;
      this.game.audio.play('airjump');
      this.game.effects.sparks(this.cx, this.y + this.h, 8, '#ff6040');
      this.game.effects.dust(this.cx, this.y + this.h);
    }
    if (this.vy >= 0) this.flung = false;
    const g = this.vy < 0 && (input.jump || this.flung) ? P.jumpGravity : P.gravity;
    this.vy = Math.min(this.vy + g * dt, P.maxFall);

    // --- move & collide
    const wasGround = this.onGround;
    const res = this.moveAndRide(dt);
    this.onGround = res.landed;
    if (this.onGround) {
      this.coyote = P.coyoteTime;
      this.airJumped = false;
    }
    if (this.onGround && !wasGround) {
      this.landT = 0.13;
      this.game.effects.dust(this.cx, this.y + this.h);
    }
    if (res.headTiles.length) this.game.bumpBlock(res.headTiles[0].tx, res.headTiles[0].ty, this);

    // keep inside the camera in co-op / don't walk back off-screen
    const cam = this.game.camera;
    const minX = cam.x + 2, maxX = cam.x + 480 - this.w - 2;
    if (this.x < minX) {
      this.x = minX;
      if (this.vx < 0) this.vx = 0;
    }
    if (this.game.players.length > 1 && this.x > maxX) {
      this.x = maxX;
      if (this.vx > 0) this.vx = 0;
    }

    if (lvl.touchesHazard(this)) this.hurt(this.cx + this.facing * 10);
    if (this.y > lvl.height + 20) this.die();

    this.pickAnim(charging);
  }

  // Tile collision, then landing on moving platforms.
  moveAndRide(dt) {
    const prevBottom = this.y + this.h;
    const was = this.ride;
    const res = this.game.level.move(this, dt);
    this.ride = null;
    if (this.vy < 0 || res.landed || this.dropThrough) return res;
    for (const pl of this.game.gadgets.platforms) {
      if (!pl.active || this.x + this.w <= pl.x + 1 || this.x >= pl.x + pl.w - 1) continue;
      if (prevBottom > pl.y - Math.min(0, pl.dy) + 2 || this.y + this.h < pl.y) continue;
      this.y = pl.y - this.h;
      this.vy = 0;
      this.ride = pl;
      res.landed = true;
      if (was !== pl) pl.steppedOn();
      break;
    }
    return res;
  }

  // What kind of tile he's standing on.
  groundTile() {
    if (this.ride) return null;
    return TILE_TYPES[this.game.level.tile(Math.floor(this.cx / TILE), Math.floor((this.y + this.h + 1) / TILE))] || null;
  }

  // Thrown upwards (drums).
  launch(speed) {
    this.vy = -speed;
    this.flung = true; // full height whether or not jump is held
    this.onGround = false;
    this.ride = null;
    this.coyote = 0;
    this.jumpBuf = 0;
    this.airJumped = false;
  }

  standingOnPlank() {
    const ty = Math.floor((this.y + this.h + 1) / TILE);
    const l = Math.floor(this.x / TILE), r = Math.floor((this.x + this.w - 1) / TILE);
    const lvl = this.game.level;
    let plank = false;
    for (let tx = l; tx <= r; tx++) {
      if (lvl.solidAt(tx, ty)) return false;
      if (lvl.oneWayAt(tx, ty)) plank = true;
    }
    return plank;
  }

  pickAnim(charging) {
    let a;
    if (this.blastT >= 0 && this.onGround) a = 'blast';
    else if (!this.onGround) a = this.vy < 0 ? 'rise' : 'fall';
    else if (Math.abs(this.vx) > 8) a = 'walk';
    else if (this.shootT >= 0) a = 'shoot';
    else if (charging) a = 'charge';
    else if (this.landT > 0) a = 'land';
    else a = 'idle';
    this.setAnim(a);
  }

  setAnim(a) {
    if (this.anim !== a) {
      this.anim = a;
      this.animT = 0;
    }
  }

  // Stomped an enemy: bounce.
  bounce(held) {
    this.vy = -(held ? P.stompBounceHeld : P.stompBounce);
    this.onGround = false;
    this.airJumped = false;
    this.coyote = 0;
  }

  hurt(fromX) {
    if (this.invuln > 0 || this.voltT > 0 || this.state !== 'normal') return;
    this.hp -= 1;
    this.game.hud.flashHp(this.index);
    const s = this.game.session;
    if (s.boots) {
      // a hit knocks the double jump boots off (both brothers share them)
      s.boots = false;
      this.game.effects.text('BOOTS LOST!', this.cx, this.y - 12, '#ff6040');
    }
    if (this.hp <= 0) return this.die();
    this.invuln = P.invulnTime;
    this.vy = -240;
    this.vx = (this.cx < fromX ? -1 : 1) * 150;
    this.onGround = false;
    this.game.audio.play('hurt');
    this.game.camera.shake(3, 0.2);
  }

  die() {
    if (this.state === 'dead') return;
    this.state = 'dead';
    this.ride = null;
    this.voltT = 0;
    this.stateT = 0;
    this.hp = 0;
    this.vy = -430;
    this.vx = 0;
    this.shootT = this.chargeT = this.blastT = -1;
    this.charged = false;
    this.setAnim('fall');
    this.game.onPlayerDied(this);
  }

  // Grabbed the finish pole: slide down, then celebrate.
  grabFlag(pole) {
    this.state = 'flag';
    this.stateT = 0;
    this.pole = pole;
    this.vx = 0;
    this.vy = 0;
    this.x = pole.x - this.w + 4;
    this.facing = 1;
    this.shootT = this.chargeT = this.blastT = -1;
    this.charged = false;
    this.setAnim('fall');
  }

  updateFlag(dt) {
    const lvl = this.game.level;
    if (this.stateT < 0.25) return;
    this.vy = 160;
    const res = lvl.move(this, dt);
    if (res.landed) {
      this.state = 'victory';
      this.stateT = 0;
      this.x += this.w + 2;
      this.setAnim('victory');
      this.game.onPlayerReachedFlag(this);
    }
  }

  draw(ctx, camX, coop) {
    if (this.state === 'waiting') return;
    if (this.invuln > 0 && Math.floor(this.invuln * 20) % 2 === 0) return;
    const anim = this.sprites.anims[this.anim] || this.sprites.anims.idle;
    let fps = anim.fps;
    if (this.anim === 'walk') fps = anim.fps * Math.max(0.5, Math.abs(this.vx) / P.maxSpeed);
    let i = Math.floor(this.animT * fps);
    const n = anim.right.length;
    i = anim.loop ? i % n : Math.min(i, n - 1);
    const frame = (this.facing > 0 ? anim.right : anim.left)[i];
    const footX = Math.round(this.cx - camX) + this.sprites.offsetX * this.facing;
    const footY = Math.round(this.y + this.h) + 1;
    const dx = footX - this.sprites.anchorX;
    const dy = footY - this.sprites.anchorY;
    ctx.save();
    const mid = Math.round(26 * this.size);
    if (this.state === 'dead') {
      // spin a little as he falls
      ctx.translate(footX, footY - mid);
      ctx.rotate(Math.min(this.stateT, 0.45) * 3.5 * -this.facing);
      ctx.drawImage(frame, -this.sprites.anchorX, -this.sprites.anchorY + mid);
    } else {
      const charging = this.chargeT >= P.chargeShowTime;
      if (this.voltT > 0) this.game.effects.drawVolt(ctx, this, camX);
      if (charging) this.game.effects.drawChargeAura(ctx, this, camX, true);
      ctx.drawImage(frame, dx, dy);
      if (this.charged && Math.floor(this.chargeT * 16) % 2 === 0) {
        ctx.globalAlpha = 0.45;
        ctx.drawImage(this.sprites.whiteFrame(frame), dx, dy);
        ctx.globalAlpha = 1;
      }
      if (charging) this.game.effects.drawChargeAura(ctx, this, camX, false);
    }
    ctx.restore();
    if (coop && this.state !== 'dead') {
      const label = this.index === 0 ? 'P1' : 'P2';
      const col = this.index === 0 ? '#ff5a3c' : '#40c0ff';
      const lx = Math.round(this.cx - camX);
      const ly = Math.round(this.y) - 14;
      this.game.drawLabel(ctx, label, lx, ly, col);
    }
  }
}
