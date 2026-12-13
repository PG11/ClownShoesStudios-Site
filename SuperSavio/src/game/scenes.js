// Title screen, story intro and level-clear screens.

import { drawText } from '../engine/font.js';
import { ARTEFACTS, ARTEFACT_NAMES } from './artefacts.js';

const TITLE_GRADIENT = ['#fff6a0', '#ffe060', '#ffc030', '#ff9a20', '#ff6a10', '#e03a10', '#b01a08'];

// The three sacred artefacts, as little icons.

function drawLogo(ctx, t) {
  const bob = Math.round(Math.sin(t * 2) * 2);
  drawText(ctx, 'SUPER SAVIO', 240, 26 + bob, { scale: 4, align: 'center', gradient: TITLE_GRADIENT, outline: '#2a0800' });
  drawText(ctx, 'BROTHERS', 240, 62 + bob, { scale: 4, align: 'center', gradient: TITLE_GRADIENT, outline: '#2a0800' });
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

export class TitleScene {
  constructor(app) {
    this.app = app;
    this.t = 0;
    this.choice = 0;
    this.options = ['1 PLAYER', '2 PLAYERS (CO-OP)'];
  }
  update(dt) {
    const { input, audio } = this.app;
    this.t += dt;
    if (input.anyKeyPressed || input.menu.confirm) {
      audio.unlock();
      audio.playMusic('title');
    }
    if (input.menu.mute) audio.toggleMusic();
    if (input.menu.up || input.menu.down) {
      this.choice = 1 - this.choice;
      audio.play('select');
    }
    if (input.menu.confirm && this.t > 0.3) {
      audio.play('start');
      this.app.showStory(this.choice === 1);
    }
  }
  draw(ctx) {
    const app = this.app;
    app.background('country').draw(ctx, this.t * 30, this.t);
    // ground strip
    for (let x = 0; x < 480; x += 16) {
      ctx.drawImage(app.tileArt.grass[(x / 16) % 3], x, 224);
      ctx.drawImage(app.tileArt.dirt[(x / 16) % 3], x, 240);
      ctx.drawImage(app.tileArt.dirt[(x / 16 + 1) % 3], x, 256);
    }
    drawLogo(ctx, this.t);
    drawText(ctx, 'THE QUEST FOR THE SACRED ROCK', 240, 98, { color: '#fff', shadow: '#401000', align: 'center' });

    ctx.fillStyle = 'rgba(20,8,30,0.55)';
    ctx.fillRect(52, 122, 376, 92);
    this.options.forEach((opt, i) => {
      const sel = i === this.choice;
      const y = 130 + i * 16;
      drawText(ctx, opt, 240, y, { scale: 1, color: sel ? '#ffd040' : '#c0a0a0', shadow: '#000', align: 'center' });
      if (sel && Math.floor(this.t * 4) % 2 === 0) drawText(ctx, '>', 240 - 70, y, { color: '#ffd040', shadow: '#000' });
    });
    drawText(ctx, 'PRESS ENTER TO ROCK', 240, 172, { color: Math.floor(this.t * 2) % 2 ? '#fff' : '#ffd040', shadow: '#000', align: 'center' });
    const help = this.choice === 0
      ? 'MOVE: LEFT/RIGHT   JUMP: UP   ATTACK: SPACE (HOLD TO CHARGE)'
      : 'MARKIO: ARROWS + SPACE     DAVOS: A D, W JUMP, F ATTACK';
    drawText(ctx, help, 240, 192, { color: '#fff', shadow: '#000', align: 'center' });
    drawText(ctx, 'GAMEPADS SUPPORTED   M: MUSIC ON/OFF', 240, 204, { color: '#e0c0a0', shadow: '#000', align: 'center' });

    // Markio and Davos rocking out
    const m = app.sprites.markio;
    const d = app.sprites.davos;
    const fm = m.anims.idle.right[Math.floor(this.t * 12) % m.anims.idle.right.length];
    ctx.drawImage(fm, 40 - m.anchorX, 225 - m.anchorY);
    if (this.choice === 1) {
      const fd = d.anims.idle.left[Math.floor(this.t * 12 + 5) % d.anims.idle.left.length];
      ctx.drawImage(fd, 440 - d.anchorX, 225 - d.anchorY);
    }

  }
}

const STORY = [
  { text: ['LONG AGO, ROCK WAS THE MIGHTIEST', 'SOUND IN ALL THE LAND.'] },
  { text: ['BUT COUNTRY, JAZZ AND RAP GREW', 'JEALOUS OF ITS POWER...'] },
  { text: ['ONE DARK NIGHT THEY STOLE THE THREE', 'SACRED ARTEFACTS OF ROCK:'], icons: true },
  { text: ['NOW THE MUSIC IS FADING.', 'ONLY MARKIO CAN TAKE THEM BACK!'], hero: true },
];

export class StoryScene {
  constructor(app, coop) {
    this.app = app;
    this.coop = coop;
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
      if (this.page >= STORY.length) this.app.startGame(this.coop);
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
    page.text.forEach((line, i) => {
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
      const m = this.app.sprites.markio;
      const a = m.anims.rockpose;
      const f = a.right[Math.min(a.right.length - 1, Math.floor(this.t * a.fps))];
      ctx.drawImage(f, (this.coop ? 200 : 240) - m.anchorX, 230 - m.anchorY);
      if (this.coop) {
        const d = this.app.sprites.davos;
        const da = d.anims.rockpose; // Davos's own pose (it may have fewer frames than Markio's)
        const fd = da.left[Math.min(da.left.length - 1, Math.floor(this.t * da.fps))];
        ctx.drawImage(fd, 280 - d.anchorX, 230 - d.anchorY);
        drawText(ctx, 'WITH HIS BROTHER DAVOS!', 240, 100, { color: '#40c0ff', align: 'center' });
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
