// The in-level game: owns the level, players, enemies, camera and rules.

import { TILE, VIEW_W, PLAYER as PCONF, SCORE, PICKS_PER_LIFE } from '../config.js';
import { parseLevel, ROWS } from './level.js';
import { Player } from './player.js';
import { Effects } from './effects.js';
import { Hud } from './hud.js';
import {
  Outlaw, BanjoPicker, CactusDesperado, SaloonBrawler, MoonshineRedneck, Tumbleweed, Pick, Checkpoint, FlagPole, Decor, Bolt, Cheese, overlap,
} from './entities.js';
import { BullRider } from './boss.js';
import { drawText } from '../engine/font.js';

class Camera {
  constructor() {
    this.x = 0;
    this.shakeT = 0;
    this.shakeAmt = 0;
  }
  shake(amount, time) {
    this.shakeAmt = amount;
    this.shakeT = time;
  }
  get offsetY() {
    return this.shakeT > 0 ? Math.round((Math.random() - 0.5) * 2 * this.shakeAmt) : 0;
  }
}

export class PlayScene {
  constructor(app, levelDef, session) {
    this.app = app;
    this.audio = app.audio;
    this.levelDef = levelDef;
    this.session = session;
    this.effects = new Effects();
    this.hud = new Hud(this);
    this.camera = new Camera();
    this.time = 0;
    this.phase = 'intro'; // intro | play | clear | gameover
    this.phaseT = 0;
    this.paused = false;
    this.build();
  }

  maxHp() {
    return PCONF.maxHp;
  }

  build() {
    const lvl = (this.level = parseLevel(this.levelDef));
    this.entities = [];
    this.pickups = [];
    this.shots = [];
    this.scenery = [];
    let start = { x: 2 * TILE, y: 13 * TILE };
    const groundTop = (col, row) => {
      for (let r = row; r < ROWS; r++) if (lvl.solidAt(col, r) || lvl.oneWayAt(col, r)) return r * TILE;
      return (row + 1) * TILE;
    };
    for (const s of lvl.spawns) {
      const x = s.col * TILE;
      const feetY = groundTop(s.col, s.row); // y of the ground under it
      const y = feetY - TILE; // top of the tile it stands in
      switch (s.type) {
        case 'player': start = { x, y: feetY }; break;
        case 'pick': this.pickups.push(new Pick(this, x, s.row * TILE)); break;
        case 'outlaw': this.entities.push(new Outlaw(this, x, y)); break;
        case 'banjo': this.entities.push(new BanjoPicker(this, x, y)); break;
        case 'cactus': this.entities.push(new CactusDesperado(this, x, y)); break;
        case 'brawler': this.entities.push(new SaloonBrawler(this, x, y)); break;
        case 'redneck': this.entities.push(new MoonshineRedneck(this, x, y)); break;
        case 'boss': this.boss = new BullRider(this, x, y); this.entities.push(this.boss); break;
        case 'tumbleweed': this.entities.push(new Tumbleweed(this, x, s.row * TILE)); break;
        case 'checkpoint': {
          const cp = new Checkpoint(this, x, y);
          cp.index = this.scenery.length;
          if (this.session.checkpoint && this.session.checkpoint.index === cp.index) cp.on = true;
          this.scenery.push(cp);
          break;
        }
        case 'flag': this.flag = new FlagPole(this, x, y); this.scenery.push(this.flag); break;
        case 'fence': case 'cactusDecor': case 'sign':
          this.scenery.unshift(new Decor(this, s.type === 'cactusDecor' ? 'cactus' : s.type, x, y));
          break;
      }
    }
    const cp = this.session.checkpoint;
    const spawn = cp ? { x: cp.x, y: cp.y } : start;
    this.players = [];
    const count = this.session.coop ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const sprites = i === 0 ? this.app.sprites.markio : this.app.sprites.davos;
      const p = new Player(this, i, sprites, spawn.x + i * 22, spawn.y - PCONF.height);
      this.players.push(p);
    }
    this.camera.x = Math.max(0, Math.min(lvl.width - VIEW_W, spawn.x - 160));

    // Boss levels end in a one-screen arena (the last 30 columns). Its left
    // column is a gate that shuts once you're inside.
    this.camLock = null;
    this.bossFight = false;
    if (this.boss) this.arena = { left: lvl.width - VIEW_W, gateCol: lvl.cols - VIEW_W / TILE };
  }

  startBossFight() {
    const { left, gateCol } = this.arena;
    this.bossFight = true;
    this.bossBannerT = 0;
    this.camLock = left;
    // the gate drops shut behind you
    for (let r = 8; r <= 13; r++) this.level.set(gateCol, r, '=');
    this.effects.dust(left + 8, 14 * TILE);
    this.audio.play('quake');
    this.camera.shake(3, 0.3);
    // in co-op, pull a brother who's lagging behind into the arena
    for (const p of this.players) {
      if (p.alive && p.x < left + TILE * 1.5) {
        p.x = left + TILE * 2;
        p.y = 10 * TILE;
        p.vx = 0;
        this.effects.sparkle(p.cx, p.y + 20);
      }
    }
    this.audio.stopMusic();
    this.audio.playMusic('boss');
    this.boss.startFight();
  }

  onBossDefeated() {
    this.bossBeaten = true;
  }

  onArtefactCollected(art, player) {
    this.artefact = art;
    this.addScore(5000, art.cx, art.y, player);
    this.effects.sparks(art.cx, art.y + 8, 20, '#ffd040');
    player.state = 'victory';
    player.vx = 0;
    player.setAnim('victory');
    this.onPlayerReachedFlag(player);
  }

  // ---- API used by players & entities ---------------------------------------
  spawn(obj) {
    if (obj.playerShot || obj.enemyShot) this.shots.push(obj);
    else this.entities.push(obj);
  }

  nearestPlayer(x) {
    let best = null;
    for (const p of this.players) {
      if (p.state !== 'normal') continue;
      if (!best || Math.abs(p.cx - x) < Math.abs(best.cx - x)) best = p;
    }
    return best;
  }

  addScore(n, x, y) {
    this.session.score += n;
    if (x !== undefined) this.effects.text(n, x, y - 4, '#fff');
  }

  addPick(x, y) {
    this.session.picks += 1;
    this.addScore(SCORE.pick);
    this.audio.play('pick');
    if (this.session.picks >= PICKS_PER_LIFE) {
      this.session.picks -= PICKS_PER_LIFE;
      this.session.lives += 1;
      this.audio.play('oneup');
      this.effects.text('1UP', x, y - 10, '#60ff60');
    }
  }

  bumpBlock(tx, ty, player) {
    const lvl = this.level;
    const ch = lvl.tile(tx, ty);
    lvl.bumps.push({ tx, ty, t: 0 });
    if (ch === '?') {
      lvl.set(tx, ty, 'U');
      this.pickups.push(new Pick(this, tx * TILE, (ty - 1) * TILE, true));
      this.addPick(tx * TILE + 8, ty * TILE);
      this.addScore(SCORE.block);
    }
    this.audio.play('bump');
    // knock out enemies standing on the block
    for (const e of this.entities) {
      if (!e.harmful) continue;
      const onTop = Math.abs(e.y + e.h - ty * TILE) < 3 && e.x + e.w > tx * TILE && e.x < (tx + 1) * TILE;
      if (onTop) e.zap(e.cx < player.cx ? -1 : 1, player);
    }
  }

  // Markio fires lightning; Davos throws cheese.
  fireBolt(player, big) {
    if (player.throwsCheese) {
      this.shots.push(new Cheese(this, player, big));
      this.audio.play(big ? 'cheesebig' : 'cheese');
      return;
    }
    this.shots.push(new Bolt(this, player, big));
    if (big) {
      this.audio.play('bolt');
      this.camera.shake(2, 0.25);
    } else {
      this.audio.play('shot');
    }
  }

  countShots(player) {
    return this.shots.filter((s) => s.owner === player && !s.big && !s.dead).length;
  }

  onPlayerDied(p) {
    this.audio.play('die');
    if (this.players.every((q) => q.state === 'dead' || q.state === 'waiting')) this.audio.stopMusic();
  }

  onPlayerDeathDone(p) {
    const others = this.players.filter((q) => q !== p && q.state === 'normal');
    if (others.length && this.session.lives > 0) {
      // Co-op: drop back in next to your brother.
      this.session.lives -= 1;
      const buddy = others[0];
      p.reset(buddy.x, Math.max(0, buddy.y - 60));
      p.invuln = 2;
      return;
    }
    if (others.length) {
      p.state = 'waiting';
      return;
    }
    p.state = 'waiting';
    if (this.players.some((q) => q.state === 'dead')) return; // wait for the other's animation
    this.session.lives -= 1;
    if (this.session.lives > 0) {
      this.app.startLevel(this.levelDef, this.session);
    } else {
      this.phase = 'gameover';
      this.phaseT = 0;
      this.audio.stopMusic();
    }
  }

  onPlayerReachedFlag() {
    if (this.phase === 'clear') return;
    this.phase = 'clear';
    this.phaseT = 0;
    this.audio.play('clear');
    // the other brother joins the party
    for (const q of this.players) {
      if (q.state === 'normal') {
        q.state = 'victory';
        q.setAnim('rockpose');
        q.vx = 0;
      }
    }
  }

  drawLabel(ctx, label, x, y, col) {
    drawText(ctx, label, x, y - 2, { color: col, outline: '#000', align: 'center' });
    ctx.fillStyle = col;
    ctx.fillRect(x - 2, y + 6, 5, 1);
    ctx.fillRect(x - 1, y + 7, 3, 1);
    ctx.fillRect(x, y + 8, 1, 1);
  }

  // ---- update ----------------------------------------------------------------
  update(dt) {
    const input = this.app.input;
    this.phaseT += dt;
    if (input.menu.mute) this.audio.toggleMusic();

    if (this.phase === 'intro') {
      if (this.phaseT > 2.0 || (this.phaseT > 0.4 && input.menu.confirm)) {
        this.phase = 'play';
        this.phaseT = 0;
        this.audio.playMusic(this.levelDef.music);
      }
      return;
    }
    if (this.phase === 'gameover') {
      if (this.phaseT > 1.5 && input.menu.confirm) this.app.showTitle();
      return;
    }
    if (this.phase === 'play' && input.menu.pause) {
      this.paused = !this.paused;
      this.audio.play('pause');
    }
    if (this.paused) {
      this.audio.stopLoops();
      if (input.down.has('KeyQ')) {
        this.paused = false;
        this.app.showTitle();
      }
      return;
    }

    this.time += dt;
    if (this.camera.shakeT > 0) this.camera.shakeT -= dt;
    this.level.update(dt);

    this.players.forEach((p, i) => {
      const prevVy = p.vy;
      p.update(dt, input.players[i]);
      p.prevVy = prevVy;
    });
    for (const e of this.entities) e.update(dt);
    for (const s of this.shots) s.update(dt);
    for (const k of this.pickups) k.update(dt);
    for (const s of this.scenery) s.update(dt);
    this.effects.update(dt);
    this.hud.update(dt);

    this.collide();

    // Markio's charging hum plays for as long as he's charging
    for (const p of this.players) {
      const humming = p.state === 'normal' && !p.throwsCheese && p.chargeT >= PCONF.chargeShowTime;
      this.audio.setLoop('charge' + p.index, humming ? 'markioCharge' : null);
    }

    this.entities = this.entities.filter((e) => !e.dead);
    this.shots = this.shots.filter((s) => !s.dead);
    this.pickups = this.pickups.filter((s) => !s.dead);

    if (this.boss && !this.bossFight && this.players.some((p) => p.state === 'normal' && p.x > this.arena.left + TILE * 3)) {
      this.startBossFight();
    }
    if (this.bossBannerT !== undefined) this.bossBannerT += dt;

    this.updateCamera(dt);

    if (this.phase === 'clear' && this.phaseT > 5.5) {
      this.app.showLevelClear(this.levelDef, this.session);
    }
  }

  collide() {
    for (const p of this.players) {
      if (p.state !== 'normal') continue;

      for (const e of this.entities) {
        if (!e.harmful) continue;
        if (!overlap(p, e)) continue;
        const feet = p.y + p.h;
        const falling = p.prevVy > 0 || p.vy > 0;
        if (e.stompable && falling && feet - e.y < 12) {
          e.stomp(p);
          p.bounce(this.app.input.players[p.index].jump);
          p.y = e.y - p.h;
        } else {
          p.hurt(e.cx);
        }
      }

      for (const s of this.shots) {
        if (s.dead) continue;
        if (s.enemyShot) {
          if (s.persistent ? s.harmful && overlap(p, s) : overlap(p, s)) {
            if (s.explode) s.explode(); // moonshine jugs blow up on contact
            else if (!s.persistent) s.dead = true;
            p.hurt(s.cx);
          }
        }
      }

      for (const k of this.pickups) {
        if (k.collect && !k.dead && overlap(p, k)) {
          k.collect(p);
          continue;
        }
        if (!k.popping && !k.dead && overlap(p, k)) {
          k.dead = true;
          this.addPick(k.cx, k.y);
          this.effects.sparkle(k.cx, k.y + 5);
        }
      }

      for (const s of this.scenery) {
        if (s instanceof Checkpoint && !s.on && overlap(p, s)) {
          s.on = true;
          this.session.checkpoint = { index: s.index, x: s.spawnX, y: s.spawnY + TILE };
          this.audio.play('checkpoint');
          this.effects.sparks(s.x + 10, s.y + 6, 12, '#ffd040');
          this.effects.text('CHECKPOINT!', s.x + 5, s.y - 12, '#ffd040');
        }
      }

      const f = this.flag;
      if (f && !f.taken && overlap(p, { x: f.x - 2, y: f.top - 8, w: f.w + 4, h: f.h + 8 })) {
        f.taken = true;
        const heightFrac = Math.max(0, Math.min(1, (f.base - (p.y + p.h)) / (f.base - f.top)));
        const bonus = Math.max(100, Math.round((heightFrac * SCORE.flagMax) / 100) * 100);
        this.addScore(bonus, f.x, p.y);
        this.audio.stopMusic();
        this.audio.play('flag');
        p.grabFlag(f);
      }
    }

    // Player bolts vs enemies and enemy notes. A Riff Shot stops at the first
    // thing it hits; a Thunderstruck bolt keeps going through everything.
    for (const s of this.shots) {
      if (!s.playerShot || s.dead) continue;
      for (const e of this.entities) {
        if (s.dead) break;
        if (e.harmful && e.lastHitId !== s.id && overlap(s, e)) {
          e.lastHitId = s.id;
          e.zap(s.dir, s.owner, s);
          if (!s.pierce) s.burst();
        }
      }
      for (const n of this.shots) {
        if (s.dead) break;
        if (n.enemyShot && !n.persistent && !n.dead && overlap(s, n)) {
          n.dead = true;
          this.effects.sparks(n.cx, n.y + 4, 6, '#c080ff');
          this.addScore(10, n.cx, n.y);
          if (!s.pierce) s.burst();
        }
      }
    }
  }

  updateCamera(dt) {
    const lvl = this.level;
    const live = this.players.filter((p) => p.state === 'normal' || p.state === 'flag' || p.state === 'victory');
    if (!live.length) return;
    const minX = Math.min(...live.map((p) => p.x));
    const maxX = Math.max(...live.map((p) => p.x + p.w));
    let target;
    if (live.length === 1) {
      const p = live[0];
      target = p.cx - VIEW_W * 0.4 + p.facing * 20;
    } else {
      target = (minX + maxX) / 2 - VIEW_W / 2;
    }
    target = Math.max(0, Math.min(lvl.width - VIEW_W, target));
    if (this.camLock !== null) target = this.camLock;
    const diff = target - this.camera.x;
    this.camera.x += diff * Math.min(1, dt * 6);
    if (Math.abs(diff) < 0.3) this.camera.x = target;
  }

  // ---- draw -------------------------------------------------------------------
  draw(ctx) {
    const camX = Math.round(this.camera.x);
    const shakeY = this.camera.offsetY;
    this.app.background.draw(ctx, camX, this.time);
    ctx.save();
    ctx.translate(0, shakeY);
    for (const s of this.scenery) s.draw(ctx, camX);
    this.level.draw(ctx, this.app.tileArt, camX, this.time);
    for (const k of this.pickups) k.draw(ctx, camX);
    for (const e of this.entities) e.draw(ctx, camX);
    const coop = this.players.length > 1;
    for (const p of this.players) p.draw(ctx, camX, coop);
    for (const s of this.shots) s.draw(ctx, camX);
    this.effects.draw(ctx, camX);
    ctx.restore();
    this.hud.draw(ctx);
    if (this.bossFight) this.drawBossBar(ctx);

    if (this.phase === 'intro') this.drawIntroCard(ctx);
    if (this.phase === 'gameover') this.drawCenterCard(ctx, 'GAME OVER', 'PRESS ENTER', '#ff4040');
    if (this.paused) {
      this.drawCenterCard(ctx, 'PAUSED', 'ESC: RESUME   M: MUSIC   Q: QUIT', '#ffd040');
    }
    if (this.phase === 'clear' && this.phaseT > 1.0) {
      drawText(ctx, 'ROCK ON!', 240, 70, { scale: 3, color: '#ffd040', outline: '#401000', align: 'center' });
      if (this.artefact) {
        drawText(ctx, 'YOU GOT ' + this.artefact.name + '!', 240, 100, { scale: 1, color: '#fff', outline: '#000', align: 'center' });
      }
    }
  }

  drawBossBar(ctx) {
    const b = this.boss;
    // name banner when the fight starts
    const t = this.bossBannerT;
    if (t < 2.6 && !b.defeated) {
      const a = Math.min(1, t * 3, (2.6 - t) * 3);
      ctx.globalAlpha = a;
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(0, 70, 480, 50);
      drawText(ctx, b.name, 240, 78, { scale: 3, color: '#ff6040', outline: '#200000', align: 'center' });
      drawText(ctx, 'AND HIS BULL, BIG RED', 240, 104, { color: '#ffd040', shadow: true, align: 'center' });
      ctx.globalAlpha = 1;
    }
    // health bar along the bottom
    const w = 200, x0 = 240 - w / 2, y0 = 258;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(x0 - 62, y0 - 3, w + 66, 12);
    drawText(ctx, 'BOONE', x0 - 58, y0, { color: '#ff6040', shadow: true });
    ctx.fillStyle = '#300808';
    ctx.fillRect(x0, y0, w, 6);
    const frac = b.hp / b.maxHp;
    ctx.fillStyle = b.flashT > 0 ? '#ffffff' : b.enraged ? '#ff3020' : '#ffb020';
    ctx.fillRect(x0, y0, Math.round(w * frac), 6);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(x0, y0, Math.round(w * frac), 2);
  }

  drawCenterCard(ctx, title, sub, color) {
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(0, 100, 480, 70);
    drawText(ctx, title, 240, 112, { scale: 3, color, outline: '#000', align: 'center' });
    drawText(ctx, sub, 240, 150, { color: '#fff', shadow: true, align: 'center' });
  }

  drawIntroCard(ctx) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, 480, 272);
    drawText(ctx, 'WORLD ' + this.levelDef.id, 240, 80, { scale: 2, color: '#fff', align: 'center' });
    drawText(ctx, this.levelDef.world, 240, 104, { color: '#ffd040', align: 'center' });
    drawText(ctx, this.levelDef.title, 240, 122, { scale: 2, color: '#ff6040', align: 'center' });
    const m = this.app.sprites.markio;
    const frame = m.anims.idle.right[Math.floor(this.phaseT * 12) % m.anims.idle.right.length];
    ctx.drawImage(frame, 200 - m.anchorX, 210 - m.anchorY);
    drawText(ctx, 'x ' + this.session.lives, 236, 186, { scale: 2, color: '#fff', align: 'left' });
  }
}
