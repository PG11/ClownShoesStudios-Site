// Enemies, projectiles, collectibles and level objects for World 1.

import { TILE, SCORE, PLAYER } from '../config.js';
import { artToCanvas, flipCanvas, tintCanvas, makeCanvas, loadImage } from '../engine/pixelart.js';

// ---------------------------------------------------------------------------
// Pixel art
// ---------------------------------------------------------------------------
const PAL = {
  k: '#1a0f0a', // outline
  h: '#c8893c', // hat
  H: '#5a2a10', // hat band
  d: '#2a2a2a', // dark hat
  s: '#f0b888', // skin
  r: '#c8283c', // shirt red
  w: '#f4f0e0', // white
  y: '#ffd040', // gold
  j: '#3858a8', // jeans
  B: '#6a3a1a', // boots
  R: '#d02828', // bandana
  v: '#3a5a2a', // vest
  c: '#7a4a1a', // banjo rim
  m: '#f4e8c8', // banjo skin
  n: '#5a3a1a', // banjo neck
};

const NOTE = ['...kk...', '...kwk..', '...k.wk.', '...k..k.', '...k....', '.kkk....', 'kwwk....', '.kk.....'];
const PICK = ['..kkkk..', '.kyyyyk.', 'kyywyyyk', 'kywyyyyk', 'kyyyyyyk', '.kyyyyk.', '.kyyyyk.', '..kyyk..', '..kyyk..', '...kk...'];

function sprite(rows, pal = PAL) {
  const right = artToCanvas(rows, pal);
  return { right, left: flipCanvas(right), white: tintCanvas(right, '#fff') };
}

let ART = null;
export function buildEntityArt() {
  ART = {
    note: sprite(NOTE, { k: '#2a1040', w: '#c080ff' }),
    pick: sprite(PICK, { k: '#5a1a08', y: '#ff9a20', w: '#fff0a0' }),
    pickRed: sprite(PICK, { k: '#3a0808', y: '#e02828', w: '#ffa0a0' }),
    fence: artToCanvas(
      [
        '.kk......kk.....',
        'kbbk....kbbk....',
        'kbbkkkkkkbbkkkkk',
        'kbbBBBBBBbbBBBBB',
        'kbbkkkkkkbbkkkkk',
        'kbbk....kbbk....',
        'kbbkkkkkkbbkkkkk',
        'kbbBBBBBBbbBBBBB',
        'kbbkkkkkkbbkkkkk',
        'kbbk....kbbk....',
        'kbbk....kbbk....',
        'kbbk....kbbk....',
      ],
      { k: '#4a2810', b: '#a87040', B: '#c89058' }
    ),
    cactus: artToCanvas(
      [
        '......kkk.......',
        '.....kgGgk......',
        '.....kgGgk......',
        '.....kgGgk......',
        '.....kgGgk...k..',
        '.....kgGgk..kgk.',
        '.k...kgGgk..kgk.',
        'kgk..kgGgk..kgk.',
        'kgk..kgGgk..kgk.',
        'kgk..kgGgkkkkgk.',
        'kgk..kgGggggggk.',
        'kgkkkkgGgkkkkk..',
        'kggggggGgk......',
        '.kkkkkgGgk......',
        '.....kgGgk......',
        '.....kgGgk......',
        '.....kgGgk......',
        '.....kgGgk......',
        '.....kgGgk......',
        '.....kgGgk......',
        '.....kgGgk......',
        '....kkgGgkk.....',
      ],
      { k: '#1d3a14', g: '#3f8a2c', G: '#66b844' }
    ),
    sign: artToCanvas(
      [
        'kkkkkkkkkkkkkkkk',
        'kbbbbbbbbbbbbbbk',
        'kbbbbbbbbbywbbbk',
        'kbbyyyyyyyyywbbk',
        'kbbyyyyyyyyyywbk',
        'kbbyyyyyyyyywbbk',
        'kbbbbbbbbbywbbbk',
        'kbbbbbbbbbbbbbbk',
        'kkkkkkkkkkkkkkkk',
        '......kbbk......',
        '......kbbk......',
        '......kbbk......',
        '......kbbk......',
        '......kbbk......',
        '......kbbk......',
        '......kbbk......',
      ],
      { k: '#3a1f10', b: '#b07840', y: '#ffd040', w: '#fff8c0' }
    ),
  };
  return ART;
}

function overlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
export { overlap };

// ---------------------------------------------------------------------------
// Enemy sprites from the Country Enemies sheet (made by npm run sprites)
// ---------------------------------------------------------------------------
let ENEMY_SPR = null;
let enemySize = 1;
// A hitbox size or shot position measured on a full-size enemy -> game pixels.
export const sized = (px) => Math.round(px * enemySize);
export async function loadEnemySprites() {
  const manifest = await (await fetch('sprites/enemies.json')).json();
  ENEMY_SPR = {};
  enemySize = manifest.size || 1;
  for (const [name, info] of Object.entries(manifest.enemies)) {
    const img = await loadImage(`sprites/${info.file}`);
    const { frameWidth: fw, frameHeight: fh } = info;
    const poses = { anchorX: info.anchorX, anchorY: info.anchorY, anims: info.anims || {} };
    info.frames.forEach((pose, i) => {
      const [c, ctx] = makeCanvas(fw, fh);
      ctx.drawImage(img, i * fw, 0, fw, fh, 0, 0, fw, fh);
      poses[pose] = { right: c, left: flipCanvas(c), white: tintCanvas(c, '#fff') };
    });
    ENEMY_SPR[name] = poses;
  }
}

// ---------------------------------------------------------------------------
// Enemy base
// ---------------------------------------------------------------------------
export class Enemy {
  constructor(game, x, y, w, h) {
    this.game = game;
    this.w = w;
    this.h = h;
    this.x = x + (TILE - w) / 2;
    this.y = y + TILE - h;
    this.vx = 0;
    this.vy = 0;
    this.facing = -1;
    this.dead = false; // fully gone, remove
    this.dying = null; // 'squash' | 'knock'
    this.dyingT = 0;
    this.active = false;
    this.stompable = true;
    this.lastHitId = -1;
    this.flashT = 0;
    this.hitsLeft = 1; // tougher enemies take more than one hit
    this.armour = null; // see hit()
    this.reelT = 0; // reeling from a hit: can't hurt or be hurt
    this.t = 0;
    // sprite-sheet enemies
    this.kind = null; // row name in enemies.json
    this.pose = 'idle';
    this.downPose = 'hurt'; // shown when stomped
    this.hurtPose = 'hurt'; // shown when knocked flying
  }
  get cx() {
    return this.x + this.w / 2;
  }
  get harmful() {
    return !this.dying && this.active && !(this.reelT > 0);
  }

  update(dt) {
    this.t += dt;
    if (this.flashT > 0) this.flashT -= dt;
    if (this.reelT > 0) this.reelT -= dt;
    if (this.dying) {
      this.dyingT += dt;
      if (this.dying === 'knock') {
        this.vy += 1200 * dt;
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        if (this.y > this.game.level.height + 40) this.dead = true;
      } else if (this.dyingT > 0.7) this.dead = true;
      return;
    }
    const cam = this.game.camera;
    if (!this.active) {
      if (this.x < cam.x + 480 + 32 && this.x + this.w > cam.x - 32) this.active = true;
      else return;
    }
    if (this.y > this.game.level.height + 40) this.dead = true;
    this.think(dt);
  }

  think() {}

  // Gravity + walking with turn-around at walls and ledges.
  walk(dt, speed) {
    const lvl = this.game.level;
    this.vx = this.facing * speed;
    this.vy = Math.min(this.vy + 1400 * dt, 500);
    const res = lvl.move(this, dt);
    if (res.hitLeft || res.hitRight) this.facing *= -1;
    else if (res.landed && speed > 0) {
      const aheadX = this.facing > 0 ? this.x + this.w + 1 : this.x - 1;
      if (!lvl.groundBelow(aheadX, this.y + this.h + 2)) {
        this.facing *= -1;
        return 'edge';
      }
    }
    return res;
  }

  // Standing still (gravity only).
  stand(dt) {
    this.vx = 0;
    this.vy = Math.min(this.vy + 1400 * dt, 500);
    this.game.level.move(this, dt);
  }

  // Is a player in front of us, within range and roughly level?
  playerAhead(range, maxDy = 30) {
    const p = this.game.nearestPlayer(this.cx);
    if (!p) return null;
    const dx = p.cx - this.cx;
    const dy = p.y + p.h - (this.y + this.h);
    if (Math.abs(dx) > range || Math.abs(dy) > maxDy) return null;
    return Math.sign(dx) === this.facing ? p : null;
  }

  facePlayer() {
    const p = this.game.nearestPlayer(this.cx);
    if (p) this.facing = p.cx < this.cx ? -1 : 1;
    return p;
  }

  // Every attack on an enemy comes through here. how: 'stomp', 'shot', 'big'
  // (a charged shot), 'bump' (from under a block) or 'volt'. dir: the way the
  // shot was going. Returns false if it bounced off.
  hit(how, dir, player) {
    if (how !== 'volt') {
      const shot = how === 'shot' || how === 'big';
      const shielded = this.armour === 'front' && shot && dir === -this.facing;
      if (shielded || (this.armour === 'light' && how === 'shot')) {
        this.game.audio.play('block');
        this.game.effects.sparks(this.cx - dir * 6, this.y + this.h / 2, 6, '#ffffff');
        return false;
      }
      this.hitsLeft -= how === 'big' ? 2 : 1;
      if (this.hitsLeft > 0) {
        this.reel(how === 'stomp' ? (player && player.cx < this.cx ? 1 : -1) : dir, player);
        return true;
      }
    }
    if (how === 'stomp') this.stomp(player);
    else this.zap(dir, player, { big: how === 'big' }); // bosses take more from a charged shot
    return true;
  }

  // Hurt but not out: flash, stagger back a step, and catch his breath.
  reel(dir, player) {
    this.flashT = 0.2;
    this.reelT = 0.5;
    this.game.level.nudge(this, dir * 8);
    this.game.audio.play(player && player.throwsCheese ? 'splat' : 'stomp');
    this.game.effects.sparks(this.cx, this.y + this.h / 3, 8, '#ffd040');
    this.game.addScore(SCORE.stomp / 2, this.cx, this.y, player);
  }

  stomp(player) {
    this.dying = 'squash';
    this.dyingT = 0;
    this.game.audio.play('stomp');
    this.game.addScore(SCORE.stomp, this.cx, this.y, player);
  }

  zap(dir, player) {
    this.dying = 'knock';
    this.dyingT = 0;
    this.vx = dir * 90;
    this.vy = -320;
    this.flashT = 0.15;
    const cheese = player && player.throwsCheese;
    this.game.audio.play(cheese ? 'splat' : 'zap');
    this.game.effects.sparks(this.cx, this.y + this.h / 2, 10, cheese ? '#ffd040' : '#80e0ff');
    this.game.addScore(SCORE.zap, this.cx, this.y, player);
  }

  // The current frame of a smooth animation, or null if this enemy doesn't
  // have it. Puppet walks (tools/puppet-walk.js) have a `stride`: they step by
  // distance covered, so the feet stay put on the ground. Others
  // (tools/enemy-anims.js) run on time.
  animPose(name, t, speed = 1) {
    const a = ENEMY_SPR[this.kind].anims[name];
    if (a && a.stride) {
      const dt = Math.max(0, t - (this.stepT ?? t));
      let loops = Math.abs(this.x - (this.stepX ?? this.x)) / a.stride;
      // only the steps just taken: not time spent standing, or being moved
      if (dt > 0.1) loops = 0;
      loops = Math.min(loops, dt * (a.maxLoops || 4));
      this.steps = ((this.steps || 0) + loops) % 1;
      this.stepT = t;
      this.stepX = this.x;
      return name + '_' + (Math.floor(this.steps * a.count) % a.count);
    }
    return a ? name + '_' + (Math.floor(t * a.fps * speed) % a.count) : null;
  }

  // Draw a pose from the enemy sheet with the feet at the bottom-centre of the hitbox.
  drawPose(ctx, camX) {
    const set = ENEMY_SPR[this.kind];
    let pose = this.pose;
    if (this.dying === 'squash') pose = this.downPose;
    if (this.dying === 'knock') pose = this.hurtPose;
    const spr = set[pose] || set.idle;
    const img = this.flashT > 0 ? spr.white : this.facing > 0 ? spr.right : spr.left;
    const fx = Math.round(this.cx - camX);
    const fy = Math.round(this.y + this.h) + 1;
    if (this.dying === 'knock') {
      ctx.save();
      ctx.translate(fx, fy - 20);
      ctx.rotate(this.dyingT * 8 * Math.sign(this.vx || 1));
      ctx.drawImage(img, -set.anchorX, -set.anchorY + 20);
      ctx.restore();
      return;
    }
    if (this.dying === 'squash' && this.dyingT > 0.4 && Math.floor(this.dyingT * 16) % 2) return; // blink out
    ctx.drawImage(img, fx - set.anchorX, fy - set.anchorY);
  }

  draw(ctx, camX) {
    this.drawPose(ctx, camX);
  }
}

// COWBOY OUTLAW ('w'): walks back and forth. If you're in front of him he
// stops, quick-draws and fires a slow bullet. Stomp him or shoot him.
export class Outlaw extends Enemy {
  constructor(game, x, y) {
    super(game, x, y, sized(18), sized(38));
    this.kind = 'outlaw';
    this.downPose = 'defeated';
    this.state = 'walk';
    this.stateT = 0;
    this.cooldown = 1.5 + Math.random() * 1.5;
  }
  think(dt) {
    this.stateT += dt;
    this.cooldown -= dt;
    if (this.state === 'walk') {
      this.walk(dt, 30);
      this.pose = this.animPose('walk', this.t) || (Math.floor(this.t * 5) % 2 ? 'walk1' : 'walk2');
      if (this.cooldown <= 0 && this.playerAhead(200)) this.setState('draw');
    } else if (this.state === 'draw') {
      this.stand(dt);
      this.pose = 'draw';
      if (this.stateT > 0.5) {
        this.setState('shoot');
        this.game.spawn(new Bullet(this.game, this.cx + this.facing * sized(22), this.y + sized(15), this.facing));
        this.game.audio.play('gunshot');
      }
    } else if (this.state === 'shoot') {
      this.stand(dt);
      this.pose = 'shoot';
      if (this.stateT > 0.35) {
        this.setState('walk');
        this.cooldown = 3.5;
      }
    }
  }
  setState(s) {
    this.state = s;
    this.stateT = 0;
  }
}

// BANJO PICKER ('b'): stays put, faces you and lobs music notes.
export class BanjoPicker extends Enemy {
  constructor(game, x, y) {
    super(game, x, y, sized(18), sized(38));
    this.kind = 'banjo';
    this.throwT = 1.2;
    this.strumT = 0;
  }
  think(dt) {
    const target = this.game.nearestPlayer(this.cx);
    this.throwT -= dt;
    this.strumT -= dt;
    if (this.strumT > 0) {
      this.stand(dt);
      this.pose = 'notes';
    } else {
      // strolls up and down, strumming as he goes
      this.walk(dt, 16);
      this.pose = this.animPose('walk', this.t) || (Math.floor(this.t * 3) % 2 ? 'idle' : 'strum');
    }
    if (!target) return;
    const dist = Math.abs(target.cx - this.cx);
    if (this.throwT <= 0 && dist < 260) {
      this.facePlayer();
      this.throwT = 2.3;
      this.strumT = 0.35;
      const vx = this.facing * Math.min(150, 60 + dist * 0.45);
      this.game.spawn(new Note(this.game, this.cx + this.facing * sized(14), this.y + sized(14), vx, -230));
      this.game.audio.play('throw');
    }
  }
}

// CACTUS DESPERADO ('k'): a slow waddler. Far too prickly to stomp: shoot it!
export class CactusDesperado extends Enemy {
  constructor(game, x, y) {
    super(game, x, y, sized(20), sized(36));
    this.kind = 'cactus';
    this.stompable = false;
    this.hurtPose = 'hurt';
  }
  think(dt) {
    this.walk(dt, 18);
    this.pose = this.animPose('walk', this.t, 0.8) || (Math.floor(this.t * 3) % 2 ? 'waddle1' : 'waddle2');
  }
}

// SALOON BRAWLER ('z'): strolls about; when you're near he folds his arms
// and squares up, and when you get close he charges at you. He stops at walls and ledges, gets his breath back,
// and goes again.
export class SaloonBrawler extends Enemy {
  constructor(game, x, y) {
    super(game, x, y, sized(20), sized(38));
    this.kind = 'brawler';
    this.downPose = 'ko';
    this.hitsLeft = 3; // a charged shot counts as two
    this.state = 'idle';
    this.stateT = 0;
  }
  think(dt) {
    this.stateT += dt;
    if (this.state === 'idle') {
      const near = this.game.nearestPlayer(this.cx);
      if (near && Math.abs(near.cx - this.cx) < 240) {
        this.stand(dt);
        this.pose = 'idle';
        this.facePlayer();
      } else {
        this.walk(dt, 22);
        this.pose = this.animPose('walk', this.t) || 'idle';
      }
      if (near && this.stateT > 0.8 && this.playerAhead(170, 40)) this.setState('windup');
    } else if (this.state === 'windup') {
      this.stand(dt);
      this.pose = 'charge1';
      if (Math.floor(this.stateT * 20) % 2) this.x += 0.5 * (Math.random() < 0.5 ? -1 : 1); // shake
      if (this.stateT > 0.45) {
        this.setState('charge');
        this.game.audio.play('grunt');
      }
    } else if (this.state === 'charge') {
      const res = this.walk(dt, 150);
      this.pose = this.animPose('run', this.t) || (Math.floor(this.t * 10) % 2 ? 'charge1' : 'charge2');
      if (Math.random() < 0.3) this.game.effects.dust(this.cx, this.y + this.h);
      const stopped = res === 'edge' || (res && (res.hitLeft || res.hitRight));
      if (stopped) this.facing *= -1; // walk() turned him; face the way he was going
      if (stopped || this.stateT > 1.6) this.setState('rest');
    } else if (this.state === 'rest') {
      this.stand(dt);
      this.pose = 'idle';
      if (this.stateT > 1.2) this.setState('idle');
    }
  }
  setState(s) {
    this.state = s;
    this.stateT = 0;
  }
  // Hit but still standing: he turns on whoever did it, and comes straight back.
  reel(dir, player) {
    super.reel(dir, player);
    if (player) this.facing = player.cx < this.cx ? -1 : 1;
    this.setState('windup');
  }
}

// MOONSHINE REDNECK ('r'): lights a jug of moonshine and lobs it at you. It
// explodes where it lands, so keep moving!
export class MoonshineRedneck extends Enemy {
  constructor(game, x, y) {
    super(game, x, y, sized(20), sized(38));
    this.kind = 'redneck';
    this.state = 'idle';
    this.stateT = 0;
    this.cooldown = 1.5;
  }
  think(dt) {
    this.stateT += dt;
    this.cooldown -= dt;
    let p;
    if (this.state === 'idle') {
      // strolls about between throws
      p = this.game.nearestPlayer(this.cx);
      this.walk(dt, 16);
      this.pose = this.animPose('walk', this.t) || 'idle';
    } else {
      this.stand(dt);
      p = this.facePlayer();
    }
    if (this.state === 'idle') {
      if (p && this.cooldown <= 0 && Math.abs(p.cx - this.cx) < 240) {
        this.facePlayer();
        this.setState('wick');
        this.game.audio.play('fuse');
      }
    } else if (this.state === 'wick') {
      this.pose = 'wick';
      if (this.stateT > 0.6) {
        this.setState('throw');
        const dist = p ? p.cx - this.cx : this.facing * 120;
        // time the arc to land near the player
        const flight = 0.9;
        this.game.spawn(new Bottle(this.game, this.cx + this.facing * sized(10), this.y + sized(8), dist / flight, -330));
        this.game.audio.play('throw');
      }
    } else if (this.state === 'throw') {
      this.pose = 'throw';
      if (this.stateT > 0.35) this.setState('laugh');
    } else if (this.state === 'laugh') {
      this.pose = Math.floor(this.stateT * 6) % 2 ? 'laugh' : 'idle';
      if (this.stateT > 0.8) {
        this.setState('idle');
        this.cooldown = 2.2;
      }
    }
  }
  setState(s) {
    this.state = s;
    this.stateT = 0;
  }
}

// Rolls and bounces along the ground. Too prickly to stomp: zap it!
export class Tumbleweed extends Enemy {
  constructor(game, x, y) {
    super(game, x, y, 16, 16);
    this.stompable = false;
    this.spin = 0;
  }
  think(dt) {
    const lvl = this.game.level;
    this.vx = this.facing * 75;
    this.vy = Math.min(this.vy + 900 * dt, 400);
    const res = lvl.move(this, dt);
    if (res.landed) this.vy = -170 - Math.random() * 60;
    if (res.hitLeft || res.hitRight) this.facing *= -1;
    this.spin += this.facing * dt * 9;
  }
  draw(ctx, camX) {
    const x = Math.round(this.cx - camX);
    const y = Math.round(this.y + this.h / 2);
    ctx.save();
    ctx.translate(x, y);
    if (this.dying === 'knock') ctx.globalAlpha = 0.7;
    ctx.rotate(this.spin);
    const cols = this.flashT > 0 ? ['#fff', '#fff'] : ['#8a5a28', '#c89050'];
    for (let i = 0; i < 9; i++) {
      ctx.strokeStyle = cols[i % 2];
      ctx.beginPath();
      const a = (i / 9) * Math.PI * 2;
      ctx.ellipse(0, 0, 8, 3 + (i % 3), a, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Projectiles
// ---------------------------------------------------------------------------
export class Note {
  constructor(game, x, y, vx, vy) {
    Object.assign(this, { game, x: x - 4, y: y - 4, vx, vy, w: 8, h: 8, dead: false, t: 0 });
    this.enemyShot = true;
  }
  get cx() {
    return this.x + 4;
  }
  update(dt) {
    this.t += dt;
    this.vy += 420 * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    const lvl = this.game.level;
    if (lvl.solidAt(Math.floor(this.cx / TILE), Math.floor((this.y + 4) / TILE)) || this.t > 4) {
      this.dead = true;
      this.game.effects.sparks(this.cx, this.y + 4, 4, '#c080ff');
    }
  }
  draw(ctx, camX) {
    const wob = Math.round(Math.sin(this.t * 14) * 1);
    ctx.drawImage(ART.note.right, Math.round(this.x - camX), Math.round(this.y) + wob);
  }
}

// Outlaw's bullet: flies straight, slowly enough to jump over.
export class Bullet {
  constructor(game, x, y, dir) {
    Object.assign(this, { game, x: x - 4, y: y - 1, dir, w: 8, h: 3, dead: false, t: 0 });
    this.enemyShot = true;
  }
  get cx() {
    return this.x + 4;
  }
  update(dt) {
    this.t += dt;
    this.x += this.dir * 165 * dt;
    const lvl = this.game.level;
    if (lvl.solidAt(Math.floor(this.cx / TILE), Math.floor(this.y / TILE)) || this.t > 3) {
      this.dead = true;
      this.game.effects.sparks(this.cx, this.y, 4, '#ffd040');
    }
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), y = Math.round(this.y);
    ctx.fillStyle = '#ff9020';
    ctx.fillRect(x - this.dir * 4, y, 6, 3);
    ctx.fillStyle = '#ffe070';
    ctx.fillRect(x, y, 7, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + (this.dir > 0 ? 5 : 0), y + 1, 2, 1);
  }
}

// Redneck's flaming moonshine jug: arcs through the air and explodes on landing.
export class Bottle {
  constructor(game, x, y, vx, vy) {
    Object.assign(this, { game, x: x - 4, y: y - 5, vx, vy, w: 8, h: 10, dead: false, t: 0 });
    this.enemyShot = true;
  }
  get cx() {
    return this.x + 4;
  }
  update(dt) {
    this.t += dt;
    this.vy += 700 * dt;
    const lvl = this.game.level;
    const res = lvl.move(this, dt);
    if (res.landed || res.hitLeft || res.hitRight || res.headTiles.length || this.t > 4) this.explode();
    if (Math.random() < 0.6) this.game.effects.parts.push({ x: this.cx, y: this.y, vx: 0, vy: -30, life: 0.3, t: 0, size: 2, color: Math.random() < 0.5 ? '#ffb020' : '#ff6010', grav: 0 });
  }
  explode() {
    if (this.dead) return;
    this.dead = true;
    this.game.spawn(new Explosion(this.game, this.cx, this.y + this.h));
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX), y = Math.round(this.y);
    ctx.save();
    ctx.translate(x + 4, y + 5);
    ctx.rotate(this.t * 10);
    ctx.fillStyle = '#3a2410';
    ctx.fillRect(-4, -3, 8, 8);
    ctx.fillStyle = '#d8c8a0';
    ctx.fillRect(-3, -2, 6, 6);
    ctx.fillStyle = '#8a5a28';
    ctx.fillRect(-2, -5, 4, 3);
    ctx.fillStyle = '#ffb020';
    ctx.fillRect(-1, -7, 2, 2);
    ctx.restore();
  }
}

// A fiery blast. Hurts for a moment; can't be shot away.
export class Explosion {
  constructor(game, x, groundY) {
    this.game = game;
    this.w = sized(40);
    this.h = sized(36);
    this.x = x - this.w / 2;
    this.y = groundY - this.h;
    this.t = 0;
    this.dead = false;
    this.enemyShot = true;
    this.persistent = true; // doesn't vanish when it touches a player
    game.audio.play('explode');
    game.camera.shake(3, 0.25);
    game.effects.sparks(x, groundY - 12, 14, '#ffb020');
  }
  get cx() {
    return this.x + this.w / 2;
  }
  get harmful() {
    return this.t < 0.3;
  }
  update(dt) {
    this.t += dt;
    if (this.t > 0.5) this.dead = true;
  }
  draw(ctx, camX) {
    const spr = ENEMY_SPR.redneck.explosion;
    const s = Math.min(1, 0.5 + this.t * 4);
    ctx.globalAlpha = this.t > 0.35 ? 1 - (this.t - 0.35) / 0.15 : 1;
    const w = spr.right.width * s, h = spr.right.height * s;
    ctx.drawImage(spr.right, Math.round(this.cx - camX - w / 2), Math.round(this.y + this.h + 3 - h * (ENEMY_SPR.redneck.anchorY / spr.right.height)), w, h);
    ctx.globalAlpha = 1;
  }
}

// Player lightning shots.
//   Riff Shot (big=false): tap attack. Stops at the first enemy or object it hits.
//   Thunderstruck (big=true): charged. Larger, and blasts through every enemy in its path.
let boltCounter = 0;
export class Bolt {
  constructor(game, player, big) {
    this.game = game;
    this.owner = player;
    this.big = big;
    this.pierce = big;
    this.dir = player.facing;
    this.w = big ? 44 : 18;
    this.h = big ? 30 : 10;
    this.speed = big ? PLAYER.boltSpeed : PLAYER.shotSpeed;
    this.life = big ? 1.2 : PLAYER.shotRange;
    this.x = player.facing > 0 ? player.x + player.w - 4 : player.x - this.w + 4;
    this.y = player.y + Math.round(22 * player.size) - this.h / 2 - (big ? 1 : 0); // guitar height
    this.t = 0;
    this.dead = false;
    this.id = 'bolt' + ++boltCounter;
    this.playerShot = true;
  }
  get cx() {
    return this.x + this.w / 2;
  }
  get cy() {
    return this.y + this.h / 2;
  }
  // Called when a Riff Shot hits something: fizzle out with sparks.
  burst() {
    this.dead = true;
    this.game.effects.sparks(this.dir > 0 ? this.x + this.w : this.x, this.cy, this.big ? 16 : 7, this.big ? '#fff0a0' : '#a0f0ff');
  }
  update(dt) {
    this.t += dt;
    this.x += this.dir * this.speed * dt;
    const lvl = this.game.level;
    const tx = Math.floor((this.dir > 0 ? this.x + this.w : this.x) / TILE);
    if (lvl.solidAt(tx, Math.floor(this.cy / TILE)) || this.t > this.life) this.burst();
    if (this.big && Math.random() < 0.5) this.game.effects.sparks(this.cx, this.cy, 1, '#fff0a0');
  }
  draw(ctx, camX) {
    const fx = this.game.effects;
    const head = (this.dir > 0 ? this.x + this.w : this.x) - camX;
    const tail = (this.dir > 0 ? this.x : this.x + this.w) - camX;
    const cy = this.cy;
    // fade in the tail as it leaves the guitar
    if (this.big) {
      for (let i = 0; i < 3; i++) {
        fx.drawZigzag(ctx, tail, cy + (i - 1) * 7, head, cy + (Math.random() - 0.5) * 6, 7, 8, i === 1, 1.5);
      }
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#ffe060';
      ctx.beginPath();
      ctx.arc(Math.round(head), cy, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.7 + Math.random() * 0.3;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(Math.round(head), cy, 9, 0, Math.PI * 2);
      ctx.fill();
    } else {
      fx.drawZigzag(ctx, tail, cy, head, cy, 4, 4);
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = '#60c0ff';
      ctx.beginPath();
      ctx.arc(Math.round(head), cy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.8 + Math.random() * 0.2;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(Math.round(head), cy, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

// Davos's cheese.
//   small: a spinning wedge, lobbed forward. Stops at the first thing it hits.
//   big (charged): a whole cheese wheel. It lands, then rolls along the
//   ground bowling over every enemy in its path.
const WEDGE = [
  '......kk..',
  '....kkyyk.',
  '..kkyyyyyk',
  'kkyyoyyyyk',
  'kyyyyyyoyk',
  'kyoyyyyyyk',
  'kyyyyyoyyk',
  'kkkkkkkkkk',
];
let wedgeArt = null;
export class Cheese {
  constructor(game, player, big) {
    if (!wedgeArt) wedgeArt = artToCanvas(WEDGE, { k: '#8a5a10', y: '#ffd040', o: '#d89a28' });
    this.game = game;
    this.owner = player;
    this.big = big;
    this.pierce = big;
    this.dir = player.facing;
    this.w = big ? 22 : 10;
    this.h = big ? 22 : 8;
    this.x = player.facing > 0 ? player.x + player.w - 2 : player.x - this.w + 2;
    this.y = player.y + Math.round((big ? 19 : 18) * player.size) - this.h / 2;
    this.vx = this.dir * (big ? 190 : 270) + player.vx * 0.3;
    this.vy = big ? -220 : -60; // wedges fly flat, so they don't sail over short enemies
    this.grav = big ? 900 : 280;
    this.life = big ? 2.6 : 1.3;
    this.spin = 0;
    this.rolling = false;
    this.t = 0;
    this.dead = false;
    this.id = 'cheese' + ++boltCounter;
    this.playerShot = true;
  }
  get cx() {
    return this.x + this.w / 2;
  }
  get cy() {
    return this.y + this.h / 2;
  }
  burst() {
    this.dead = true;
    this.game.effects.sparks(this.cx, this.cy, this.big ? 18 : 8, '#ffd040');
    this.game.effects.sparks(this.cx, this.cy, this.big ? 8 : 3, '#d89a28');
  }
  update(dt) {
    this.t += dt;
    const lvl = this.game.level;
    this.vy = Math.min(this.vy + this.grav * dt, 500);
    const res = lvl.move(this, dt);
    this.spin += this.dir * dt * (this.big ? 9 : 16);
    if (res.hitLeft || res.hitRight || res.headTiles.length) return this.burst();
    if (res.landed) {
      if (!this.big) return this.burst();
      // big wheel: bounce a little, then roll
      this.rolling = true;
      this.vy = -Math.min(160, Math.abs(this.vy) * 0.4);
      if (this.vy > -40) this.vy = 0;
      this.game.audio.play('thud');
    }
    if (this.big) this.vx = this.dir * (this.rolling ? 230 : 190);
    if (this.t > this.life || this.y > lvl.height) this.burst();
  }
  draw(ctx, camX) {
    const x = Math.round(this.cx - camX);
    const y = Math.round(this.cy);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(this.spin);
    if (this.big) {
      const r = 11;
      ctx.fillStyle = '#8a5a10';
      ctx.beginPath();
      ctx.arc(0, 0, r, 0.35, Math.PI * 2 - 0.35);
      ctx.lineTo(0, 0);
      ctx.fill();
      ctx.fillStyle = '#e8a030'; // rind
      ctx.beginPath();
      ctx.arc(0, 0, r - 1, 0.4, Math.PI * 2 - 0.4);
      ctx.lineTo(0, 0);
      ctx.fill();
      ctx.fillStyle = '#ffd040';
      ctx.beginPath();
      ctx.arc(0, 0, r - 3, 0.45, Math.PI * 2 - 0.45);
      ctx.lineTo(0, 0);
      ctx.fill();
      ctx.fillStyle = '#d89a28'; // holes
      for (const [hx, hy, hr] of [[-4, -3, 2], [2, -6, 1.5], [-2, 4, 1.5], [-6, 2, 1]]) {
        ctx.beginPath();
        ctx.arc(hx, hy, hr, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.drawImage(wedgeArt, -5, -4);
    }
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// Collectibles & level objects
// ---------------------------------------------------------------------------
export class Pick {
  constructor(game, x, y, popping = false) {
    Object.assign(this, { game, x: x + 4, y: y + 3, w: 8, h: 10, dead: false, t: Math.random() * 3 });
    this.popping = popping;
    this.vy = popping ? -300 : 0;
    this.startY = this.y;
  }
  get cx() {
    return this.x + 4;
  }
  update(dt) {
    this.t += dt;
    if (this.popping) {
      this.vy += 900 * dt;
      this.y += this.vy * dt;
      if (this.vy > 0 && this.y >= this.startY - 18) {
        this.dead = true;
        this.game.effects.sparkle(this.cx, this.y + 5);
      }
    }
  }
  draw(ctx, camX) {
    const scale = Math.abs(Math.cos(this.t * 3));
    const w = Math.max(1, Math.round(8 * scale));
    const img = ART.pick.right;
    ctx.drawImage(img, Math.round(this.x + 4 - w / 2 - camX), Math.round(this.y), w, 10);
  }
}

export class Checkpoint {
  constructor(game, x, y) {
    Object.assign(this, { game, x: x + 4, y: y - 32, w: 10, h: 48, on: false, t: 0, dead: false });
    this.spawnX = x;
    this.spawnY = y;
  }
  update(dt) {
    this.t += dt;
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX);
    const y = Math.round(this.y);
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(x + 1, y, 3, this.h);
    ctx.fillStyle = '#b0a090';
    ctx.fillRect(x + 2, y, 1, this.h);
    ctx.fillStyle = this.on ? '#ffd040' : '#888';
    ctx.fillRect(x, y - 3, 5, 4);
    // flag
    const wave = this.on ? Math.round(Math.sin(this.t * 8)) : 0;
    ctx.fillStyle = this.on ? '#e02828' : '#6a6a6a';
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 1);
    ctx.lineTo(x + 18, y + 6 + wave);
    ctx.lineTo(x + 4, y + 12);
    ctx.fill();
    if (this.on) {
      ctx.fillStyle = '#ffd040';
      ctx.fillRect(x + 8, y + 5, 2, 3);
      ctx.fillRect(x + 7, y + 7, 2, 2);
    }
  }
}

export class FlagPole {
  constructor(game, x, y) {
    // y = top of the tile the flag char sits on (feet level - 16)
    this.game = game;
    this.base = y + TILE; // ground
    this.top = this.base - 9 * TILE;
    this.x = x + TILE / 2 - 1;
    this.w = 4;
    this.y = this.top;
    this.h = this.base - this.top;
    this.flagY = this.top + 6;
    this.taken = false;
    this.dead = false;
    this.t = 0;
  }
  update(dt) {
    this.t += dt;
    if (this.taken && this.flagY < this.base - 28) this.flagY += 150 * dt;
  }
  draw(ctx, camX) {
    const x = Math.round(this.x - camX);
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(x - 1, this.top, 5, this.h);
    ctx.fillStyle = '#d8d8e0';
    ctx.fillRect(x, this.top, 3, this.h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, this.top, 1, this.h);
    // gold ball
    ctx.fillStyle = '#5a3a08';
    ctx.fillRect(x - 3, this.top - 7, 9, 8);
    ctx.fillStyle = '#ffd040';
    ctx.fillRect(x - 2, this.top - 6, 7, 6);
    ctx.fillStyle = '#fff6b0';
    ctx.fillRect(x - 1, this.top - 5, 2, 2);
    // banner: black with a red lightning bolt
    const fy = Math.round(this.flagY);
    const wave = Math.round(Math.sin(this.t * 6) * 1.5);
    ctx.fillStyle = '#111';
    ctx.fillRect(x - 22, fy, 22, 16 + wave);
    ctx.fillStyle = '#e02828';
    ctx.fillRect(x - 21, fy + 1, 20, 1);
    ctx.fillRect(x - 21, fy + 14 + wave, 20, 1);
    ctx.fillStyle = '#ffd040';
    for (const [px, py, pw] of [[-10, 3, 3], [-12, 5, 3], [-14, 7, 6], [-11, 9, 3], [-13, 11, 2]]) {
      ctx.fillRect(x + px, fy + py, pw, 2);
    }
    // base block
    ctx.fillStyle = '#3a1f10';
    ctx.fillRect(x - 6, this.base - 6, 15, 6);
    ctx.fillStyle = '#b8743c';
    ctx.fillRect(x - 5, this.base - 5, 13, 4);
  }
}

// Scenery (no collision).
export class Decor {
  constructor(game, kind, x, y) {
    this.kind = kind;
    this.x = x;
    this.y = y + TILE; // ground line
    this.dead = false;
  }
  update() {}
  draw(ctx, camX) {
    if (!CITY_DECOR.lamppost) { CITY_DECOR.lamppost = makeLamppost(); CITY_DECOR.hydrant = makeHydrant(); }
    const img = CITY_DECOR[this.kind] || (this.kind === 'fence' ? ART.fence : this.kind === 'sign' ? ART.sign : ART.cactus);
    ctx.drawImage(img, Math.round(this.x - camX), this.y - img.height);
  }
}

// City scenery for Worlds 2 and 3.
const CITY_DECOR = { fence: null, sign: null, cactus: null };

function makeLamppost() {
  const [c, ctx] = makeCanvas(20, 72);
  ctx.fillStyle = 'rgba(255,220,140,0.18)'; // glow
  ctx.beginPath();
  ctx.arc(10, 8, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1820';
  ctx.fillRect(9, 10, 3, 60); // pole
  ctx.fillRect(6, 66, 9, 6); // base
  ctx.fillRect(5, 4, 11, 3); // lamp hood
  ctx.fillStyle = '#ffe8a0';
  ctx.fillRect(7, 7, 7, 4); // light
  ctx.fillStyle = '#3a3848';
  ctx.fillRect(10, 10, 1, 56);
  return c;
}

function makeHydrant() {
  return artToCanvas(
    [
      '....kkk....',
      '...krrrk...',
      '..krRrrrk..',
      '.kkkkkkkkk.',
      'kkrRrrrrrkk',
      'kRkrRrrrkrk',
      'kkkrRrrrkkk',
      '..krRrrrk..',
      '..krRrrrk..',
      '..krRrrrk..',
      '.kkkkkkkkk.',
      '.kkkkkkkkk.',
    ],
    { k: '#200808', r: '#c02818', R: '#ff6040' }
  );
}
