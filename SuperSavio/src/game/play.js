// The in-level game: owns the level, players, enemies, camera and rules.

import { TILE, VIEW_W, PLAYER as PCONF, SCORE, PICKS_PER_LIFE } from '../config.js';
import { parseLevel, ROWS } from './level.js';
import { Player } from './player.js';
import { Effects } from './effects.js';
import { Hud } from './hud.js';
import {
  Outlaw, BanjoPicker, CactusDesperado, SaloonBrawler, MoonshineRedneck, Tumbleweed, Pick, Checkpoint, FlagPole, Decor, Bolt, Cheese, overlap,
} from './entities.js';
import { BullRider, PianoBot, DJ } from './boss.js';
import { Musician, MUSICIANS } from './musicians.js';
import { Gadgets, PowerUp } from './gadgets.js';

const BOSSES = { bull: BullRider, pianobot: PianoBot, dj: DJ };
import { drawText } from '../engine/font.js';
import { drawMetal } from './lettering.js';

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

// Tappable buttons on the pause card, left to right.
const PAUSE_MENU = [
  ['RESUME', (g) => (g.paused = false)],
  ['MUSIC', (g) => g.audio.toggleMusic()],
  ['QUIT', (g) => g.quit()],
];

export class PlayScene {
  constructor(app, levelDef, session) {
    this.app = app;
    this.audio = app.audio;
    this.levelDef = levelDef;
    this.theme = levelDef.theme || 'country';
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
    this.gadgets = new Gadgets(this, lvl.things);
    this.zone = lvl.zones[0]; // the main level, or the bonus room you're in
    this.warp = null;
    this.jackpots = {};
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
        case 'life': case 'boots': case 'health': case 'volt': this.pickups.push(new PowerUp(this, s.type, x, s.row * TILE)); break;
        case 'pick': this.pickups.push(new Pick(this, x, s.row * TILE)); break;
        case 'outlaw': this.entities.push(new Outlaw(this, x, y)); break;
        case 'banjo': this.entities.push(new BanjoPicker(this, x, y)); break;
        case 'cactus': this.entities.push(new CactusDesperado(this, x, y)); break;
        case 'brawler': this.entities.push(new SaloonBrawler(this, x, y)); break;
        case 'redneck': this.entities.push(new MoonshineRedneck(this, x, y)); break;
        case 'boss': {
          const Boss = BOSSES[this.levelDef.boss || 'bull'];
          this.boss = new Boss(this, x, y);
          this.entities.push(this.boss);
          break;
        }
        default:
          if (MUSICIANS[s.type]) this.entities.push(new Musician(this, x, y, s.type));
          break;
        case 'tumbleweed': this.entities.push(new Tumbleweed(this, x, s.row * TILE)); break;
        case 'checkpoint': {
          const cp = new Checkpoint(this, x, y);
          cp.index = this.scenery.length;
          if (this.session.checkpoint && this.session.checkpoint.index === cp.index) cp.on = true;
          this.scenery.push(cp);
          break;
        }
        case 'flag': this.flag = new FlagPole(this, x, y); this.scenery.push(this.flag); break;
        case 'fence': case 'cactusDecor': case 'sign': case 'lamppost': case 'hydrant':
          this.scenery.unshift(new Decor(this, s.type === 'cactusDecor' ? 'cactus' : s.type, x, y));
          break;
      }
    }
    const cp = this.session.checkpoint;
    const spawn = cp ? { x: cp.x, y: cp.y } : start;
    this.players = [];
    const count = this.session.coop ? 2 : 1;
    for (let i = 0; i < count; i++) {
      // co-op: Markio and Davos. Solo: whoever was picked.
      const sprites = this.app.sprites[i === 1 ? 'davos' : (!this.session.coop && this.session.hero) || 'markio'];
      const p = new Player(this, i, sprites, spawn.x + i * 22, spawn.y);
      p.y -= p.h; // feet on the ground
      this.players.push(p);
    }
    this.camera.x = Math.max(0, Math.min(lvl.width - VIEW_W, spawn.x - 160));

    // Boss levels end in an arena (the last `arenaCols` columns: one screen
    // unless the level says otherwise). Its left column is a gate that shuts
    // once you're inside.
    this.bossFight = false;
    if (this.boss) {
      const cols = this.levelDef.arenaCols || VIEW_W / TILE;
      this.arena = { left: lvl.width - cols * TILE, right: lvl.width, gateCol: lvl.width / TILE - cols };
    }
  }

  startBossFight() {
    const { left, gateCol } = this.arena;
    this.bossFight = true;
    this.bossBannerT = 0;
    // the camera stays in the arena
    this.zone = { ...this.zone, left, bg: this.levelDef.arenaBackground || this.zone.bg };
    // the gate drops shut behind you
    for (let r = 0; r <= 13; r++) this.level.set(gateCol, r, '=');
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
    this.audio.playMusic(this.levelDef.bossMusic || 'boss');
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
    const item = { 1: 'life', 2: 'boots', 3: 'health', 4: 'volt' }[ch];
    if (item) {
      lvl.set(tx, ty, 'U');
      this.pickups.push(new PowerUp(this, item, tx * TILE, (ty - 1) * TILE, player));
      this.addScore(SCORE.block);
      this.audio.play('charged');
    }
    if (ch === '5') {
      // jackpot: up to 8 picks, if you're quick
      const key = tx + ',' + ty;
      const j = (this.jackpots[key] = this.jackpots[key] || { hits: 0, from: this.time });
      j.hits++;
      this.pickups.push(new Pick(this, tx * TILE, (ty - 1) * TILE, true));
      this.addPick(tx * TILE + 8, ty * TILE);
      if (j.hits >= 8 || this.time - j.from > 5) lvl.set(tx, ty, 'U');
    }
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
      if (onTop) e.hit('bump', e.cx < player.cx ? -1 : 1, player);
    }
  }

  // Through a backstage door: fade out, move everyone, fade in.
  enterDoor(door) {
    if (this.warp) return;
    this.warp = { t: 0, door, done: false };
    this.audio.play('door');
  }

  updateWarp(dt) {
    const w = this.warp;
    w.t += dt;
    if (w.t > 0.45 && !w.done) {
      w.done = true;
      const { door } = w;
      let x, feet;
      if (door.to === 'exit') {
        this.zone = this.level.zones[0];
        ({ x, feet } = this.wayBack);
      } else {
        this.wayBack = { x: door.x + 2, feet: door.y + door.h };
        this.zone = this.level.zones.find((z) => z.name === door.to);
        x = this.zone.left + 3 * TILE;
        feet = 14 * TILE;
      }
      for (const p of this.players) {
        if (p.state !== 'normal') continue;
        Object.assign(p, { x: x + p.index * 6, y: feet - p.h, vx: 0, vy: 0, ride: null, chargeT: -1, charged: false });
        p.invuln = Math.max(p.invuln, 1);
      }
      this.shots = [];
      this.camera.x = this.cameraTarget();
    }
    if (w.t > 0.9) this.warp = null;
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
    this.session.boots = false; // power-ups don't survive a lost life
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

  // Is the player in control? (Touch controls show while this is true.)
  get playing() {
    return this.phase === 'play' && !this.paused;
  }

  quit() {
    this.paused = false;
    this.app.showTitle();
  }

  // ---- update ----------------------------------------------------------------
  update(dt) {
    const input = this.app.input;
    this.phaseT += dt;
    if (input.menu.mute) this.audio.toggleMusic();

    if (this.phase === 'intro') {
      if (this.phaseT > 2.0 || (this.phaseT > 0.4 && input.menu.go)) {
        this.phase = 'play';
        this.phaseT = 0;
        this.audio.playMusic(this.levelDef.music);
      }
      return;
    }
    if (this.phase === 'gameover') {
      if (this.phaseT > 1.5 && input.menu.go) this.app.showTitle();
      return;
    }
    if (this.phase === 'play' && input.menu.pause) {
      this.paused = !this.paused;
      this.audio.play('pause');
    }
    if (this.paused) {
      this.audio.stopLoops();
      if (input.down.has('KeyQ')) this.quit();
      else if (input.touching && input.tap && input.tap.y > 130 && input.tap.y < 190) {
        PAUSE_MENU[Math.max(0, Math.min(2, Math.floor(input.tap.x / 160)))][1](this);
      }
      return;
    }

    if (this.warp) {
      this.updateWarp(dt);
      return;
    }

    this.time += dt;
    if (this.camera.shakeT > 0) this.camera.shakeT -= dt;
    this.level.update(dt);

    // moving platforms carry whoever's on them
    this.gadgets.update(dt, this.players);
    for (const p of this.players) {
      const r = p.ride;
      if (!r || p.state !== 'normal') continue;
      if (!r.active) {
        p.ride = null;
        continue;
      }
      if (r.dx) this.level.nudge(p, r.dx);
      p.y = r.y - p.h;
    }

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
          e.hit('stomp', 0, p);
          p.bounce(this.app.input.players[p.index].jump);
          p.y = e.y - p.h;
        } else if (p.voltT > 0 && !e.boss) {
          e.zap(e.cx < p.cx ? -1 : 1, p); // High Voltage: they get the shock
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
          const took = e.hit(s.big ? 'big' : 'shot', s.dir, s.owner);
          if (!s.pierce || !took) s.burst();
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

  // Where the camera wants to be, or null if there's no one to follow.
  cameraTarget() {
    const live = this.players.filter((p) => p.state === 'normal' || p.state === 'flag' || p.state === 'victory');
    if (!live.length) return null;
    const minX = Math.min(...live.map((p) => p.x));
    const maxX = Math.max(...live.map((p) => p.x + p.w));
    let target;
    if (live.length === 1) {
      const p = live[0];
      target = p.cx - VIEW_W * 0.4 + p.facing * 20;
    } else {
      target = (minX + maxX) / 2 - VIEW_W / 2;
    }
    const { left, right } = this.zone;
    return Math.max(left, Math.min(right - VIEW_W, target));
  }

  updateCamera(dt) {
    const target = this.cameraTarget();
    if (target === null) return;
    const diff = target - this.camera.x;
    this.camera.x += diff * Math.min(1, dt * 6);
    if (Math.abs(diff) < 0.3) this.camera.x = target;
  }

  // ---- draw -------------------------------------------------------------------
  draw(ctx) {
    const camX = Math.round(this.camera.x);
    const shakeY = this.camera.offsetY;
    const theme = this.theme;
    this.app.background(this.zone.bg).draw(ctx, camX, this.time);
    // darkness below ground level, so pits look like pits
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = `rgba(8,4,12,${Math.min(0.96, 0.5 + i * 0.06)})`;
      ctx.fillRect(0, 222 + i * 4 + (i ? 2 : 0), VIEW_W, i ? 4 : 6);
    }
    ctx.save();
    ctx.translate(0, shakeY);
    this.gadgets.drawBehind(ctx, camX);
    for (const s of this.scenery) s.draw(ctx, camX);
    this.level.draw(ctx, this.app.tileSets[theme], camX, this.time);
    this.gadgets.draw(ctx, camX);
    for (const k of this.pickups) k.draw(ctx, camX);
    for (const e of this.entities) e.draw(ctx, camX);
    const coop = this.players.length > 1;
    for (const p of this.players) p.draw(ctx, camX, coop);
    for (const s of this.shots) s.draw(ctx, camX);
    this.effects.draw(ctx, camX);
    ctx.restore();
    if (this.warp) {
      ctx.globalAlpha = Math.max(0, Math.min(1, 1.6 - Math.abs(this.warp.t - 0.45) * 3.6));
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, 480, 272);
      ctx.globalAlpha = 1;
    }
    if (this.bossFight && this.bossBannerT < 0.4) {
      ctx.fillStyle = `rgba(255,255,255,${0.8 - this.bossBannerT * 2})`;
      ctx.fillRect(0, 0, VIEW_W, 272);
    }
    this.hud.draw(ctx);
    if (this.bossFight) this.drawBossBar(ctx);

    if (this.phase === 'intro') this.drawIntroCard(ctx);
    if (this.phase === 'gameover') this.drawCenterCard(ctx, 'GAME OVER', this.app.input.touching ? 'TAP TO CONTINUE' : 'PRESS ENTER', 'red');
    if (this.paused) {
      const tap = this.app.input.touching;
      this.drawCenterCard(ctx, 'PAUSED', tap ? '' : 'ESC: RESUME   M: MUSIC   Q: QUIT', 'fire');
      if (tap) {
        PAUSE_MENU.forEach(([name], i) => {
          ctx.fillStyle = 'rgba(40,14,20,0.9)';
          ctx.fillRect(12 + i * 160, 146, 136, 32);
          drawMetal(ctx, name, 80 + i * 160, 155, { size: 13, metal: 'steel' });
        });
      }
    }
    if (this.phase === 'clear' && this.phaseT > 1.0) {
      drawMetal(ctx, 'ROCK ON!', 240, 56, { size: 34 });
      if (this.artefact) {
        drawMetal(ctx, 'YOU GOT ' + this.artefact.name + '!', 240, 98, { size: 13, metal: 'steel' });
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
      drawMetal(ctx, b.name, 240, 76, { size: 24, metal: 'red' });
      drawMetal(ctx, b.subtitle, 240, 105, { size: 10 });
      ctx.globalAlpha = 1;
    }
    // health bar along the bottom
    const w = 200, x0 = 240 - w / 2, y0 = 258;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(x0 - 62, y0 - 3, w + 66, 12);
    drawText(ctx, b.barName, x0 - 58, y0, { color: '#ff6040', shadow: true });
    ctx.fillStyle = '#300808';
    ctx.fillRect(x0, y0, w, 6);
    const frac = b.hp / b.maxHp;
    ctx.fillStyle = b.flashT > 0 ? '#ffffff' : b.enraged ? '#ff3020' : '#ffb020';
    ctx.fillRect(x0, y0, Math.round(w * frac), 6);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(x0, y0, Math.round(w * frac), 2);
  }

  drawCenterCard(ctx, title, sub, metal) {
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(0, 100, 480, 70);
    drawMetal(ctx, title, 240, 110, { size: 28, metal });
    if (sub) drawMetal(ctx, sub, 240, 149, { size: 10, metal: 'steel' });
  }

  drawIntroCard(ctx) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, 480, 272);
    drawMetal(ctx, 'WORLD ' + this.levelDef.id, 240, 50, { size: 20, metal: 'steel' });
    drawMetal(ctx, this.levelDef.world, 240, 80, { size: 13, metal: 'red' });
    drawMetal(ctx, this.levelDef.title, 240, 106, { size: 30 });
    const m = this.players[0].sprites;
    const frame = m.anims.idle.right[Math.floor(this.phaseT * 12) % m.anims.idle.right.length];
    ctx.drawImage(frame, 200 - m.anchorX, 210 - m.anchorY);
    drawMetal(ctx, 'X ' + this.session.lives, 236, 178, { size: 18, metal: 'steel', align: 'left' });
  }
}
