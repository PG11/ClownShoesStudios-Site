// Keyboard, gamepad and touch input, mapped per player.
// Call input.update() once per simulation step, then read input.players[i].

// Markio: arrow keys to move, Up to jump, Space to attack (hold to charge).
const MARKIO_KEYS = {
  left: ['ArrowLeft'],
  right: ['ArrowRight'],
  down: ['ArrowDown'],
  jump: ['ArrowUp'],
  attack: ['Space'],
};

// Davos (co-op on one keyboard): A/D to move, W to jump, F to attack.
const DAVOS_KEYS = {
  left: ['KeyA'],
  right: ['KeyD'],
  down: ['KeyS'],
  jump: ['KeyW'],
  attack: ['KeyF'],
};

const SOLO = MARKIO_KEYS;
const COOP = [MARKIO_KEYS, DAVOS_KEYS];

// Gamepad (standard layout, e.g. Xbox / PlayStation / Switch Pro):
//   D-pad or left stick = move, A / Cross = jump,
//   X / Square or B / Circle or right bumper = attack, Start = pause.

const MENU = {
  up: ['ArrowUp', 'KeyW'],
  down: ['ArrowDown', 'KeyS'],
  left: ['ArrowLeft', 'KeyA'],
  right: ['ArrowRight', 'KeyD'],
  back: ['Escape', 'Backspace'],
  confirm: ['Enter', 'Space'],
  pause: ['Escape', 'KeyP', 'Enter'],
  mute: ['KeyM'],
};

const BUTTONS = ['left', 'right', 'down', 'jump', 'attack'];

function blankState() {
  const s = {};
  for (const b of BUTTONS) {
    s[b] = false;
    s[b + 'Pressed'] = false;
    s[b + 'Released'] = false;
  }
  s.dropPressed = false; // touch only: one button to drop through a plank
  return s;
}

export class Input {
  constructor(touch) {
    this.touch = touch;
    this.tap = null; // where the game was tapped or clicked, for menus
    this.down = new Set();
    this.tapped = new Set(); // keys pressed since the last update (catches very quick taps)
    this.coop = false;
    this.players = [blankState(), blankState()];
    this.menu = {};
    this.prevMenu = {};
    this.anyKeyPressed = false;
    this._sawKey = false;
    window.addEventListener('keydown', (e) => {
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
      if (!e.repeat) this._sawKey = true;
      this.down.add(e.code);
      this.tapped.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.down.delete(e.code));
    window.addEventListener('pointerdown', () => (this._sawKey = true));
    window.addEventListener('blur', () => this.down.clear());
  }

  // Is the player using touch at the moment? (Changes what the screens say.)
  get touching() {
    return this.touch.mode;
  }

  _keys(list) {
    return list.some((k) => this.down.has(k) || this.tapped.has(k));
  }

  _pad(index) {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const live = [...pads].filter((p) => p && p.connected);
    const pad = live[index];
    if (!pad) return null;
    const b = (i) => !!(pad.buttons[i] && pad.buttons[i].pressed);
    const ax = pad.axes[0] || 0;
    const ay = pad.axes[1] || 0;
    return {
      left: b(14) || ax < -0.4,
      right: b(15) || ax > 0.4,
      down: b(13) || ay > 0.5,
      up: b(12) || ay < -0.5,
      jump: b(0),
      attack: b(1) || b(2) || b(5) || b(7),
      start: b(9) || b(8),
      back: b(1), // B / Circle, in menus
    };
  }

  update() {
    const maps = this.coop ? COOP : [SOLO, null];
    for (let i = 0; i < 2; i++) {
      const prev = this.players[i];
      const now = blankState();
      const map = maps[i];
      const pad = this._pad(i);
      for (const btn of BUTTONS) {
        let held = map ? this._keys(map[btn]) : false;
        if (i === 0 && this.touch.pressed(btn)) held = true;
        if (pad && pad[btn]) {
          held = true;
          this.touch.mode = false;
        }
        // In solo, any connected gamepad drives Markio.
        if (!this.coop && i === 0 && !pad) {
          const p2 = this._pad(1);
          if (p2 && p2[btn]) held = true;
        }
        now[btn] = held;
        now[btn + 'Pressed'] = held && !prev[btn];
        now[btn + 'Released'] = !held && prev[btn];
      }
      if (i === 0) now.dropPressed = this.touch.tapped.has('drop');
      this.players[i] = now;
    }

    // Menu buttons (any player).
    const pad0 = this._pad(0) || {};
    const pad1 = this._pad(1) || {};
    const held = {
      up: this._keys(MENU.up) || pad0.up || pad1.up,
      down: this._keys(MENU.down) || pad0.down || pad1.down,
      left: this._keys(MENU.left) || pad0.left || pad1.left,
      right: this._keys(MENU.right) || pad0.right || pad1.right,
      back: this._keys(MENU.back) || pad0.back || pad1.back,
      confirm: this._keys(MENU.confirm) || pad0.jump || pad1.jump || pad0.start || pad1.start,
      pause: this._keys(MENU.pause) || pad0.start || pad1.start || this.touch.pressed('pause'),
      mute: this._keys(MENU.mute),
    };
    this.menu = {};
    for (const k of Object.keys(held)) this.menu[k] = !!held[k] && !this.prevMenu[k];
    this.prevMenu = held;
    this.anyKeyPressed = this._sawKey;
    this._sawKey = false;
    this.tapped.clear();
    this.tap = this.touch.tap;
    this.menu.go = this.menu.confirm || !!this.tap; // "press Enter", or a tap anywhere
    this.touch.clear();
  }
}
