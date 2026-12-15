// Super Savio Brothers — boot, asset loading and the main loop.

import { VIEW_W, VIEW_H, STEP, START_LIVES } from './config.js';
import { Input } from './engine/input.js';
import { EndingScene } from './game/ending.js';
import { Touch } from './engine/touch.js';
import { Audio } from './engine/audio.js';
import { loadPlayers } from './engine/sprites.js';
import { drawText } from './engine/font.js';
import { buildTileArt, buildThemeTiles } from './game/tiles.js';
import { buildEntityArt, loadEnemySprites } from './game/entities.js';
import { Background } from './game/background.js';
import { PlayScene } from './game/play.js';
import { TitleScene, SelectScene, StoryScene, LevelClearScene } from './game/scenes.js';
import { Stage } from './game/stage.js';
import { prepareLogo } from './game/logo.js';
import level1_1 from './levels/level1-1.js';
import level1_2 from './levels/level1-2.js';
import level2_1 from './levels/level2-1.js';
import level2_2 from './levels/level2-2.js';
import level3_1 from './levels/level3-1.js';
import level3_2 from './levels/level3-2.js';

const LEVELS = [level1_1, level1_2, level2_1, level2_2, level3_1, level3_2];

// For testing: ?level=2-1 starts a new game on that level.
const START_LEVEL = LEVELS.find((l) => l.id === new URLSearchParams(location.search).get('level')) || LEVELS[0];

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const touch = new Touch(canvas);

// Scale the canvas to fill the window while keeping chunky pixels. Phones have
// no room to spare, so there it fills the screen exactly.
function fit() {
  document.body.classList.toggle('touch', touch.mode);
  const s = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  const scale = s >= 2 && !touch.mode ? Math.floor(s) : s;
  canvas.style.width = Math.floor(VIEW_W * scale) + 'px';
  canvas.style.height = Math.floor(VIEW_H * scale) + 'px';
}
window.addEventListener('resize', fit);
if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
fit();

const app = {
  ctx,
  input: new Input(touch),
  audio: new Audio(),
  scene: null,
  backgrounds: {},

  // Backgrounds are drawn the first time a level needs them.
  background(name) {
    return (this.backgrounds[name] = this.backgrounds[name] || new Background(name));
  },

  // lightsOut: wait in the dark for a key press, because the browser won't let
  // the music start without one.
  showTitle(lightsOut = false) {
    this.audio.stopLoops();
    this.input.coop = false;
    this.scene = new TitleScene(this, lightsOut);
    if (!lightsOut) this.audio.playMusic('title');
  },
  showSelect() {
    this.scene = new SelectScene(this);
  },
  // hero: who a lone player is playing as, 'markio' or 'davos'
  showStory(coop, hero = 'markio') {
    this.audio.playMusic('intro');
    this.scene = new StoryScene(this, coop, hero);
  },
  startGame(coop, hero = 'markio') {
    this.input.coop = coop;
    const session = { coop, hero, score: 0, picks: 0, lives: START_LIVES, checkpoint: null };
    this.startLevel(START_LEVEL, session);
  },
  startLevel(levelDef, session) {
    this.audio.stopMusic();
    this.audio.stopLoops();
    this.scene = new PlayScene(this, levelDef, session);
  },
  showLevelClear(levelDef, session) {
    this.audio.stopLoops();
    this.audio.stopMusic();
    this.scene = new LevelClearScene(this, levelDef, session);
  },
  // All three artefacts back: the ending and credits.
  showEnding() {
    this.audio.stopLoops();
    this.input.coop = false;
    this.audio.playMusic('intro');
    this.scene = new EndingScene(this);
  },
  isLastLevel(levelDef) {
    return LEVELS.indexOf(levelDef) === LEVELS.length - 1;
  },
  afterLevel(levelDef, session) {
    const next = LEVELS[LEVELS.indexOf(levelDef) + 1];
    session.checkpoint = null;
    if (next) this.startLevel(next, session);
    else this.showEnding();
  },
};
window.app = app; // handy for debugging in the browser console

// Debug/testing: run the simulation forward by `seconds` immediately.
app.advance = (seconds) => {
  for (let t = 0; t < seconds; t += STEP) {
    app.input.update();
    app.scene.update(STEP);
  }
  app.scene.draw(ctx);
};

async function boot() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawText(ctx, 'LOADING...', VIEW_W / 2, VIEW_H / 2, { color: '#ffd040', align: 'center' });
  const soundAllowed = app.audio.canPlay();
  app.sprites = await loadPlayers();
  app.tileArt = buildTileArt();
  app.tileSets = { country: app.tileArt, jazz: buildThemeTiles('jazz'), rap: buildThemeTiles('rap') };
  buildEntityArt();
  await loadEnemySprites();
  app.stage = new Stage(app);
  prepareLogo();
  // ?ending jumps straight to the ending and credits.
  if (new URLSearchParams(location.search).has('ending')) {
    if (await soundAllowed) app.showEnding();
    else {
      // the browser wants a click or key press before it plays music
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      drawText(ctx, 'CLICK OR PRESS A KEY FOR THE ENDING', VIEW_W / 2, VIEW_H / 2, { color: '#ffd040', align: 'center' });
      app.scene = { update() {}, draw() {} };
      const go = () => {
        for (const type of ['keydown', 'pointerdown']) window.removeEventListener(type, go);
        setTimeout(() => app.showEnding());
      };
      for (const type of ['keydown', 'pointerdown']) window.addEventListener(type, go);
    }
  }
  else app.showTitle(!(await soundAllowed));
  // Sound has to be switched on from inside a real key press or click.
  for (const type of ['keydown', 'pointerdown', 'touchend']) window.addEventListener(type, () => app.audio.unlock());
  window.addEventListener('touchend', () => app.audio.prime());
  // Switching away on a phone: pause the game and the music.
  document.addEventListener('visibilitychange', () => {
    if (!touch.mode) return;
    if (document.hidden) {
      if (app.scene.playing) app.scene.paused = true;
      touch.release();
      app.audio.sleep();
    } else app.audio.unlock();
  });

  let touchWas = touch.mode;
  let last = performance.now();
  let acc = 0;
  function frame(now) {
    acc += Math.min(0.25, (now - last) / 1000);
    last = now;
    while (acc >= STEP) {
      app.input.update();
      app.scene.update(STEP);
      acc -= STEP;
    }
    ctx.imageSmoothingEnabled = false;
    app.scene.draw(ctx);
    touch.show(!!app.scene.playing, app.scene.session && app.scene.session.hero);
    if (touch.mode !== touchWas) fit();
    touchWas = touch.mode;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

boot().catch((e) => {
  console.error(e);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawText(ctx, 'ERROR: ' + e.message, 10, 120, { color: '#ff4040' });
});
