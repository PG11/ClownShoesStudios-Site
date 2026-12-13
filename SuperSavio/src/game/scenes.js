// Title screen, story intro and level-clear screens.

import { drawText } from '../engine/font.js';
import { ARTEFACTS, ARTEFACT_NAMES } from './artefacts.js';

const TITLE_GRADIENT = ['#fff6a0', '#ffe060', '#ffc030', '#ff9a20', '#ff6a10', '#e03a10', '#b01a08'];

function drawLogo(ctx, t) {
  const bob = Math.round(Math.sin(t * 2) * 2);
  drawText(ctx, 'SUPER SAVIO', 240, 22 + bob, { scale: 4, align: 'center', gradient: TITLE_GRADIENT, outline: '#2a0800' });
  drawText(ctx, 'BROTHERS', 240, 55 + bob, { scale: 4, align: 'center', gradient: TITLE_GRADIENT, outline: '#2a0800' });
  // lightning bolt accents
  ctx.fillStyle = '#ffffff';
  for (const [x, flip] of [[44, 1], [428, -1]]) {
    const pts = [[0, 0], [6, 0], [2, 8], [8, 8], [-2, 24], [1, 12], [-4, 12]];
    ctx.fillStyle = '#ffd040';
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i ? ctx.lineTo(x + px * flip, 40 + py + bob) : ctx.moveTo(x + px * flip, 40 + py + bob)));
    ctx.fill();
  }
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
    if (input.menu.mute) audio.toggleMusic();
    if (input.menu.up || input.menu.down || input.menu.left || input.menu.right) {
      this.choice = 1 - this.choice;
      audio.play('select');
    }
    if (input.menu.confirm && this.t > 0.3) {
      audio.play('start');
      if (this.choice === 1) this.app.showStory(true);
      else this.app.showSelect();
    }
  }
  draw(ctx) {
    const { sprites, stage } = this.app;
    const both = this.choice === 1;
    const band = [{ sprites: sprites.markio, x: both ? 166 : 240 }];
    if (both) band.push({ sprites: sprites.davos, x: 314, flip: true });
    stage.draw(ctx, this.t, { band, lights: this.lightsOut ? 0 : 1 });

    if (this.lightsOut) {
      const on = Math.floor(this.t * 1.6) % 2 === 0;
      drawText(ctx, 'PRESS ANY KEY', 240, 104, { scale: 3, align: 'center', color: on ? '#ffd040' : '#c07020', outline: '#1a0800' });
      drawText(ctx, 'TO BRING UP THE LIGHTS', 240, 134, { color: '#e0d0e0', shadow: '#000', align: 'center' });
      return;
    }
    drawLogo(ctx, this.t);
    drawText(ctx, 'HEAVY METAL, SHARP CHEESE', 240, 92, { color: '#fff', outline: '#2a0800', align: 'center' });

    this.options.forEach((opt, i) => {
      const sel = i === this.choice, x = i ? 322 : 150;
      drawText(ctx, opt, x, 242, { color: sel ? '#ffd040' : '#9a8098', shadow: '#000', align: 'center' });
      if (sel && Math.floor(this.t * 4) % 2 === 0) drawText(ctx, '>', x - (i ? 62 : 36), 242, { color: '#ffd040', shadow: '#000' });
    });
    drawText(ctx, 'PRESS ENTER TO ROCK     M: MUSIC ON/OFF', 240, 258, { color: '#c8b0c0', shadow: '#000', align: 'center' });
    if (this.flash) {
      ctx.fillStyle = `rgba(255,244,220,${this.flash})`;
      ctx.fillRect(0, 0, 480, 272);
    }
  }
}

// One player: who do you want to be?
const HEROES = [
  { key: 'markio', name: 'MARKIO', color: '#ff6040', lines: ['TAP: RIFF SHOT', 'HOLD: THUNDERSTRUCK'] },
  { key: 'davos', name: 'DAVOS', color: '#40c0ff', lines: ['TAP: CHEESE WEDGE', 'HOLD: CHEESE WHEEL'] },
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
    const want = input.menu.left ? 0 : input.menu.right ? 1 : this.choice;
    if (want !== this.choice) {
      this.choice = want;
      audio.play('select');
    }
    if (input.menu.back) {
      audio.play('select');
      this.app.showTitle();
    } else if (input.menu.confirm && this.t > 0.3) {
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
    drawText(ctx, 'CHOOSE YOUR ROCKER', 240, 28, { scale: 3, align: 'center', gradient: TITLE_GRADIENT, outline: '#2a0800' });
    HEROES.forEach((h, i) => {
      const sel = i === this.choice, x = i ? 340 : 140;
      drawText(ctx, h.name, x, 60 + (sel ? Math.round(Math.sin(this.t * 5)) : 0), { scale: 2, align: 'center', color: sel ? h.color : '#7a6880', outline: '#100610' });
      h.lines.forEach((line, k) => drawText(ctx, line, x, 79 + k * 10, { align: 'center', color: sel ? '#fff' : '#7a6880', outline: '#100610' }));
    });
    drawText(ctx, 'MOVE: LEFT/RIGHT   JUMP: UP   ATTACK: SPACE (HOLD TO CHARGE)', 240, 244, { color: '#fff', shadow: '#000', align: 'center' });
    drawText(ctx, 'LEFT/RIGHT: CHOOSE   ENTER: ROCK   ESC: BACK   GAMEPADS WELCOME', 240, 258, { color: '#c8b0c0', shadow: '#000', align: 'center' });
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
    if (input.menu.confirm && pageDone) {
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
      if (this.t > 1.2) drawText(ctx, 'LET THERE BE ROCK!', 240, 240, { scale: 2, color: '#ff6040', outline: '#000', align: 'center' });
    }
    if (Math.floor(this.t * 2) % 2 === 0) drawText(ctx, 'PRESS ENTER', 470, 260, { color: '#8080a0', align: 'right' });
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
    if (this.t > 1.5 && this.app.input.menu.confirm) this.app.afterLevel(this.levelDef, this.session);
  }
  draw(ctx) {
    ctx.fillStyle = '#0a0612';
    ctx.fillRect(0, 0, 480, 272);
    drawText(ctx, 'LEVEL ' + this.levelDef.id + ' CLEAR!', 240, 50, { scale: 3, align: 'center', gradient: TITLE_GRADIENT, outline: '#2a0800' });
    drawText(ctx, 'SCORE  ' + String(this.session.score).padStart(7, '0'), 240, 110, { scale: 2, color: '#fff', align: 'center' });
    drawText(ctx, 'PICKS  ' + this.session.picks, 240, 134, { scale: 2, color: '#ffd040', align: 'center' });
    drawText(ctx, 'LIVES  ' + this.session.lives, 240, 158, { scale: 2, color: '#ff6040', align: 'center' });
    const art = this.levelDef.artefact;
    if (art) {
      const img = ARTEFACTS[art];
      const bob = Math.round(Math.sin(this.t * 3) * 2);
      for (const x of [76, 404]) ctx.drawImage(img, x - img.width, 130 - img.height + bob, img.width * 2, img.height * 2);
      drawText(ctx, ARTEFACT_NAMES[art] + ' IS BACK WHERE IT BELONGS!', 240, 188, { color: '#ffd040', align: 'center' });
    }
    if (this.app.isLastLevel(this.levelDef)) {
      drawText(ctx, 'ALL THREE ARTEFACTS RECOVERED! ROCK IS SAVED!', 240, 204, { color: '#80e0ff', align: 'center' });
      drawText(ctx, 'MORE LEVELS COMING SOON... KEEP ROCKING!', 240, 218, { color: '#80e0ff', align: 'center' });
    }
    if (this.t > 1.5 && Math.floor(this.t * 2) % 2 === 0) drawText(ctx, 'PRESS ENTER', 240, 240, { color: '#fff', align: 'center' });
  }
}
