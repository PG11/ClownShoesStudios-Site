// Title screen, story intro and level-clear screens.

import { drawText } from '../engine/font.js';
import { drawLogo } from './logo.js';
import { drawMetal } from './lettering.js';
import { ARTEFACTS, ARTEFACT_NAMES } from './artefacts.js';


// When the game first loads, the logo drops in from above and bounces twice.
const DROP = { start: 0.5, fall: 0.45, bounces: [[0.26, 11], [0.16, 3]], from: -118 };
const LANDS = DROP.start + DROP.fall;
const SETTLES = DROP.bounces.reduce((t, [time]) => t + time, LANDS);

// How far the logo is above its resting place at time t.
function logoHeight(t) {
  if (t < LANDS) return DROP.from * (1 - (Math.max(0, t - DROP.start) / DROP.fall) ** 2);
  let at = t - LANDS;
  for (const [time, high] of DROP.bounces) {
    if (at < time) return -high * 4 * (at / time) * (1 - at / time);
    at -= time;
  }
  return 0;
}

// The title screen: on stage, in front of the crowd. If the browser won't play
// music until a key is pressed, it starts with the house lights down.
export class TitleScene {
  constructor(app, lightsOut = false) {
    this.app = app;
    this.t = 0;
    this.lightsOut = lightsOut;
    this.flash = 0;
    this.choice = 0;
    this.options = ['1 PLAYER', '2 PLAYERS (CO-OP)'];
    this.dropping = !app.logoDropped;
  }
  update(dt) {
    const { input, audio } = this.app;
    this.t += dt;
    this.flash = Math.max(0, this.flash - dt * 2);
    if (this.lightsOut) {
      if (!input.anyKeyPressed && !input.menu.confirm && !input.players.some((p) => p.attackPressed || p.jumpPressed)) return;
      // hit the lights!
      this.lightsOut = false;
      this.t = 0;
      this.flash = 1;
      audio.unlock();
      audio.playMusic('title');
      audio.play('cheer');
      return;
    }
    this.app.logoDropped = true;
    if (this.dropping) {
      const hit = (time) => this.t >= time && this.t - dt < time;
      if (hit(LANDS)) {
        audio.play('quake');
        audio.play('clank');
      }
      if (hit(LANDS + DROP.bounces[0][0])) audio.play('thud');
    }
    if (input.menu.mute) audio.toggleMusic();
    if (input.menu.up || input.menu.down || input.menu.left || input.menu.right) {
      this.choice = 1 - this.choice;
      audio.play('select');
    }
    // taps and clicks: straight to whatever was tapped
    const { tap } = input;
    let go = input.menu.confirm;
    if (tap && this.t > 0.3) {
      if (input.touching && tap.y > 232 && tap.x > 380) audio.toggleMusic();
      else if (input.touching) {
        this.choice = 0;
        go = true;
      } else if (tap.y > 232 && tap.y < 252) {
        this.choice = tap.x < 240 ? 0 : 1;
        go = true;
      }
    }
    if (go && this.t > 0.3) {
      audio.play('start');
      if (this.choice === 1) this.app.showStory(true);
      else this.app.showSelect();
    }
  }
  draw(ctx) {
    const { touching } = this.app.input;
    // the stage shakes when the logo lands
    const landed = this.dropping && !this.lightsOut ? this.t - LANDS : 9;
    const shake = landed >= 0 && landed < 0.3 ? Math.round(Math.sin(landed * 70) * 4 * (1 - landed / 0.3)) : 0;
    ctx.save();
    ctx.translate(0, shake);
    this.app.stage.drawShow(ctx, this.t, { lights: this.lightsOut ? 0 : 1, emblem: this.lightsOut });
    ctx.restore();

    if (this.lightsOut) {
      const on = Math.floor(this.t * 1.6) % 2 === 0;
      drawMetal(ctx, touching ? 'TAP THE SCREEN' : 'PRESS ANY KEY', 240, 100, { size: 24, metal: on ? 'fire' : 'dim' });
      drawText(ctx, 'TO BRING UP THE LIGHTS', 240, 134, { color: '#e0d0e0', shadow: '#000', align: 'center' });
      return;
    }
    drawLogo(ctx, 240, 4 + (this.dropping ? Math.round(logoHeight(this.t)) : 0), this.dropping ? this.t - SETTLES : this.t);
    if (landed >= 0 && landed < 0.6) {
      // sparks knocked out from under it
      for (let i = 0; i < 36; i++) {
        const side = (i / 35) * 2 - 1, up = 50 + ((i * 37) % 60);
        const x = 240 + side * (130 + landed * (60 + ((i * 23) % 70))), y = 100 - up * landed + 260 * landed * landed;
        ctx.fillStyle = ['#fff6c0', '#ffc840', '#ff7a20'][i % 3];
        if (landed < 0.3 + (i % 4) * 0.1) ctx.fillRect(Math.round(x), Math.round(y), 2, landed < 0.2 ? 2 : 1);
      }
    }
    if (!this.dropping || this.t >= SETTLES) drawText(ctx, 'HARD ROCK, SHARP CHEESE', 240, 108, { color: '#fff', outline: '#2a0800', align: 'center' });

    if (touching) {
      // two players need a keyboard or gamepads: using either brings back the full menu
      drawMetal(ctx, 'TAP TO ROCK', 240, 240 + Math.round(Math.sin(this.t * 4)), { size: 18 });
      drawMetal(ctx, this.app.audio.musicOn ? 'MUSIC: ON' : 'MUSIC: OFF', 470, 252, { size: 10, metal: 'steel', align: 'right' });
    } else this.options.forEach((opt, i) => {
      const sel = i === this.choice, x = i ? 322 : 150;
      drawText(ctx, opt, x, 242, { color: sel ? '#ffd040' : '#9a8098', shadow: '#000', align: 'center' });
      if (sel && Math.floor(this.t * 4) % 2 === 0) drawText(ctx, '>', x - (i ? 62 : 36), 242, { color: '#ffd040', shadow: '#000' });
    });
    if (!touching) drawText(ctx, 'PRESS ENTER TO ROCK     M: MUSIC ON/OFF', 240, 258, { color: '#c8b0c0', shadow: '#000', align: 'center' });
    if (this.flash) {
      ctx.fillStyle = `rgba(255,244,220,${this.flash})`;
      ctx.fillRect(0, 0, 480, 272);
    }
  }
}

// One player: who do you want to be?
const HEROES = [
  { key: 'markio', name: 'MARKIO', metal: 'red', lines: ['TAP: RIFF SHOT', 'HOLD: THUNDERSTRUCK'] },
  { key: 'davos', name: 'DAVOS', metal: 'blue', lines: ['TAP: CHEESE WEDGE', 'HOLD: CHEESE WHEEL'] },
];

export class SelectScene {
  constructor(app) {
    this.app = app;
    this.t = 0;
    this.choice = app.lastHero === 'davos' ? 1 : 0;
  }
  update(dt) {
    const { input, audio } = this.app;
    this.t += dt;
    if (input.menu.mute) audio.toggleMusic();
    // tap a brother to pick him, and again to start
    const { tap } = input;
    const onBack = tap && tap.y > 232 && tap.x < 100;
    const tapped = tap && !onBack && this.t > 0.3 ? (tap.x < 240 ? 0 : 1) : -1;
    const go = input.menu.confirm || tapped === this.choice;
    const want = input.menu.left || tapped === 0 ? 0 : input.menu.right || tapped === 1 ? 1 : this.choice;
    if (want !== this.choice) {
      this.choice = want;
      audio.play('select');
    }
    if (input.menu.back || onBack) {
      audio.play('select');
      this.app.showTitle();
    } else if (go && this.t > 0.3) {
      audio.play('start');
      this.app.lastHero = HEROES[this.choice].key;
      this.app.showStory(false, this.app.lastHero);
    }
  }
  draw(ctx) {
    const { sprites, stage } = this.app;
    stage.draw(ctx, this.t, {
      band: HEROES.map((h, i) => ({ sprites: sprites[h.key], x: i ? 340 : 140, flip: i === 1, off: i !== this.choice })),
    });
    drawMetal(ctx, 'CHOOSE YOUR ROCKER', 240, 22, { size: 28, maxWidth: 390 });
    HEROES.forEach((h, i) => {
      const sel = i === this.choice, x = i ? 340 : 140;
      drawMetal(ctx, h.name, x, 66 + (sel ? Math.round(Math.sin(this.t * 5)) : 0), { size: 18, metal: sel ? h.metal : 'dim' });
      h.lines.forEach((line, k) => drawMetal(ctx, line, x, 92 + k * 13, { size: 9, metal: sel ? 'steel' : 'dim' }));
    });
    if (this.app.input.touching) {
      drawMetal(ctx, 'TAP TO CHOOSE, TAP AGAIN TO ROCK!', 270, 246, { size: 13, maxWidth: 330 });
      drawMetal(ctx, 'BACK', 12, 246, { size: 13, metal: 'steel', align: 'left' });
      return;
    }
    drawMetal(ctx, 'MOVE: LEFT/RIGHT   JUMP: UP   ATTACK: SPACE (HOLD TO CHARGE)', 240, 241, { size: 9, metal: 'steel', maxWidth: 450 });
    drawMetal(ctx, 'LEFT/RIGHT: CHOOSE   ENTER: ROCK   ESC: BACK   GAMEPADS WELCOME', 240, 257, { size: 9, metal: 'fire', maxWidth: 450 });
  }
}

const STORY = [
  { text: ['LONG AGO, ROCK WAS THE MIGHTIEST', 'SOUND IN ALL THE LAND.'] },
  { text: ['BUT COUNTRY, JAZZ AND RAP GREW', 'JEALOUS OF ITS POWER...'] },
  { text: ['ONE DARK NIGHT THEY STOLE THE THREE', 'SACRED ARTEFACTS OF ROCK:'], icons: true },
  { text: ['NOW THE MUSIC IS FADING.', 'ONLY HERO CAN TAKE THEM BACK!'], hero: true },
];

export class StoryScene {
  constructor(app, coop, hero = 'markio') {
    this.app = app;
    this.coop = coop;
    this.hero = coop ? 'markio' : hero;
    this.page = 0;
    this.t = 0;
  }
  update(dt) {
    const input = this.app.input;
    this.t += dt;
    if (input.menu.mute) this.app.audio.toggleMusic();
    const pageDone = this.t > 0.4;
    if (input.menu.go && pageDone) {
      this.page++;
      this.t = 0;
      this.app.audio.play('select');
      if (this.page >= STORY.length) this.app.startGame(this.coop, this.hero);
    }
  }
  draw(ctx) {
    ctx.fillStyle = '#0a0612';
    ctx.fillRect(0, 0, 480, 272);
    // stars
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = i % 7 === 0 ? '#ffd040' : '#6a6aa0';
      ctx.fillRect((i * 97) % 480, (i * 53) % 150, 1, 1);
    }
    const page = STORY[Math.min(this.page, STORY.length - 1)];
    const chars = Math.floor(this.t * 40);
    let used = 0;
    page.text.forEach((text, i) => {
      const line = text.replace('HERO', this.hero.toUpperCase());
      const shown = line.slice(0, Math.max(0, chars - used));
      used += line.length;
      drawText(ctx, shown, 40, 60 + i * 16, { scale: 1, color: '#fff', shadow: '#402060' });
    });
    if (page.icons) {
      const items = [
        ['axe', 'THE SACRED AXE'],
        ['cap', 'THE CAP OF ROCK'],
        ['amp', 'THE AMP OF POWER'],
      ];
      items.forEach(([k, name], i) => {
        const x = 90 + i * 150;
        const img = ARTEFACTS[k];
        const bob = Math.round(Math.sin(this.t * 3 + i) * 3);
        ctx.drawImage(img, x - img.width, 144 - img.height + bob, img.width * 2, img.height * 2);
        drawText(ctx, name, x, 202, { color: '#ffd040', align: 'center' });
      });
    }
    if (page.hero) {
      const m = this.app.sprites[this.hero];
      const a = m.anims.rockpose;
      const f = a.right[Math.min(a.right.length - 1, Math.floor(this.t * a.fps))];
      ctx.drawImage(f, (this.coop ? 200 : 240) - m.anchorX, 230 - m.anchorY);
      if (this.coop) {
        const d = this.app.sprites.davos;
        const da = d.anims.rockpose; // Davos's own pose (it may have fewer frames than Markio's)
        const fd = da.left[Math.min(da.left.length - 1, Math.floor(this.t * da.fps))];
        ctx.drawImage(fd, 280 - d.anchorX, 230 - d.anchorY);
        drawText(ctx, 'WITH HIS BROTHER DAVOS!', 240, 100, { color: '#40c0ff', align: 'center' });
        // controls for two on one keyboard
        drawText(ctx, 'MARKIO: ARROWS + SPACE     DAVOS: A D, W JUMP, F ATTACK', 240, 120, { color: '#a0a0c0', align: 'center' });
      }
      if (this.t > 1.2) drawMetal(ctx, 'LET THERE BE ROCK!', 240, 234, { size: 20 });
    }
    if (Math.floor(this.t * 2) % 2 === 0) drawText(ctx, this.app.input.touching ? 'TAP TO CONTINUE' : 'PRESS ENTER', 470, 260, { color: '#8080a0', align: 'right' });
  }
}

export class LevelClearScene {
  constructor(app, levelDef, session) {
    this.app = app;
    this.levelDef = levelDef;
    this.session = session;
    this.t = 0;
  }
  update(dt) {
    this.t += dt;
    if (this.t > 1.5 && this.app.input.menu.go) this.app.afterLevel(this.levelDef, this.session);
  }
  draw(ctx) {
    ctx.fillStyle = '#0a0612';
    ctx.fillRect(0, 0, 480, 272);
    drawMetal(ctx, 'LEVEL ' + this.levelDef.id + ' CLEAR!', 240, 40, { size: 36 });
    const { score, picks, lives } = this.session;
    [['SCORE', String(score).padStart(7, '0'), 'steel'], ['PICKS', picks, 'fire'], ['LIVES', lives, 'red']].forEach(([name, value, metal], i) => {
      drawMetal(ctx, name, 222, 102 + i * 25, { size: 16, metal, align: 'right' });
      drawMetal(ctx, String(value), 240, 102 + i * 25, { size: 16, metal, align: 'left' });
    });
    const art = this.levelDef.artefact;
    if (art) {
      const img = ARTEFACTS[art];
      const bob = Math.round(Math.sin(this.t * 3) * 2);
      for (const x of [76, 404]) ctx.drawImage(img, x - img.width, 130 - img.height + bob, img.width * 2, img.height * 2);
      drawMetal(ctx, ARTEFACT_NAMES[art] + ' IS BACK WHERE IT BELONGS!', 240, 184, { size: 12 });
    }
    if (this.app.isLastLevel(this.levelDef)) {
      drawMetal(ctx, 'ALL THREE ARTEFACTS RECOVERED! ROCK IS SAVED!', 240, 203, { size: 11, metal: 'blue' });
      drawMetal(ctx, 'MORE LEVELS COMING SOON... KEEP ROCKING!', 240, 220, { size: 10, metal: 'blue' });
    }
    if (this.t > 1.5 && Math.floor(this.t * 2) % 2 === 0) drawMetal(ctx, this.app.input.touching ? 'TAP TO CONTINUE' : 'PRESS ENTER', 240, 242, { size: 11, metal: 'steel' });
  }
}
