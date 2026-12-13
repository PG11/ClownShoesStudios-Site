// On-screen controls for phones and tablets, and taps for the menus.
//
// Buttons are page elements laid over the game. Each finger is tracked on its
// own, so you can run, jump and charge at the same time, and a thumb can slide
// from one arrow to the other without lifting.

const ICONS = {
  left: '<path d="M38 12 18 32l20 20z"/>',
  right: '<path d="M26 12l20 20-20 20z"/>',
  drop: '<path d="M12 24h40L32 46z"/><path d="M12 12h40v6H12z"/>',
  jump: '<path d="M32 10 54 36H42v18H22V36H10z"/>',
  attack: '<path class="bolt" d="M38 4 14 36h14l-6 24 28-36H35z"/><path class="cheese" d="M6 44V32L44 12c8 3 13 10 14 20v12z"/><g class="cheese hole"><circle cx="20" cy="38" r="4"/><circle cx="36" cy="28" r="5"/><circle cx="46" cy="39" r="3"/></g>',
  pause: '<path d="M16 12h12v40H16zM36 12h12v40H36z"/>',
  full: '<path d="M8 8h18v7H15v11H8zM38 8h18v18h-7V15H38zM8 38h7v11h11v7H8zM49 38h7v18H38v-7h11z"/>',
};

const STYLE = `
  #touch { position: fixed; inset: 0; pointer-events: none; z-index: 2; --u: clamp(54px, 17vmin, 92px);
    --l: max(10px, env(safe-area-inset-left)); --r: max(10px, env(safe-area-inset-right));
    --b: max(12px, env(safe-area-inset-bottom)); --t: max(8px, env(safe-area-inset-top)); }
  #touch div { position: absolute; width: var(--u); height: var(--u); border-radius: 50%; box-sizing: border-box;
    background: rgba(30, 14, 20, 0.5); border: 2px solid rgba(255, 190, 80, 0.55); display: none; }
  #touch svg { width: 100%; height: 100%; padding: 22%; box-sizing: border-box; fill: rgba(255, 224, 150, 0.9); display: block; }
  #touch.play div, #touch.menus .full { display: block; }
  #touch.play .full, #touch .full.no { display: none; }
  #touch div.on { background: rgba(255, 140, 30, 0.65); border-color: #ffe080; }
  #touch .left { left: var(--l); bottom: var(--b); }
  #touch .right { left: calc(var(--l) + var(--u) * 1.12); bottom: var(--b); }
  #touch .drop { left: calc(var(--l) + var(--u) * 0.68); bottom: calc(var(--b) + var(--u) * 1.08); width: calc(var(--u) * 0.76); height: calc(var(--u) * 0.76); }
  #touch .jump { right: var(--r); bottom: calc(var(--b) + var(--u) * 0.55); width: calc(var(--u) * 1.15); height: calc(var(--u) * 1.15); }
  #touch .attack { right: calc(var(--r) + var(--u) * 1.15); bottom: var(--b); width: calc(var(--u) * 1.15); height: calc(var(--u) * 1.15); }
  #touch .pause, #touch .full { right: var(--r); top: max(var(--t), 9vh); width: 44px; height: 44px; } /* clear of the health bolts */
  #touch .cheese, #touch.davos .bolt { display: none; }
  #touch.davos .cheese { display: inline; }
  #touch .hole { fill: rgba(140, 80, 10, 0.9); }
  #touch p { display: none; position: absolute; left: 0; right: 0; bottom: 14%; margin: 0; text-align: center;
    font: 600 15px system-ui, sans-serif; color: #e8b860; }
  @media (orientation: portrait) {
    #touch.play .left, #touch.play .right, #touch.play .attack { margin-bottom: 9vh; }
    #touch.play .drop, #touch.play .jump { margin-bottom: 9vh; }
    #touch .pause, #touch .full { top: auto; bottom: var(--b); right: calc(50% - 22px); }
    #touch.menus p { display: block; }
  }
`;

const SLIDES = ['left', 'right', 'drop']; // the left thumb can slide between these

export class Touch {
  constructor(canvas) {
    this.canvas = canvas;
    this.mode = window.matchMedia('(pointer: coarse)').matches; // last used: touch, or keys and pads
    this.held = new Set();
    this.tapped = new Set(); // pressed since the last read, however briefly
    this.tap = null; // a tap on the game itself, in game pixels
    this.fingers = new Map(); // pointer id -> button
    this.playing = false;

    document.head.append(Object.assign(document.createElement('style'), { textContent: STYLE }));
    this.el = Object.assign(document.createElement('div'), { id: 'touch' });
    this.buttons = {};
    for (const [name, icon] of Object.entries(ICONS)) {
      const b = document.createElement('div');
      b.className = name;
      b.innerHTML = `<svg viewBox="0 0 64 64">${icon}</svg>`;
      this.buttons[name] = b;
      this.el.append(b);
    }
    this.el.append(Object.assign(document.createElement('p'), { textContent: 'Turn your phone sideways for a bigger picture' }));
    if (!document.fullscreenEnabled) this.buttons.full.classList.add('no'); // iPhones can't
    document.body.append(this.el);

    window.addEventListener('pointerdown', (e) => this._down(e));
    window.addEventListener('pointermove', (e) => this._move(e));
    for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, (e) => this._up(e));
    window.addEventListener('blur', () => this.release());
    window.addEventListener('keydown', () => (this.mode = false));
    // no scrolling, zooming, or long-press menus
    for (const type of ['touchstart', 'touchmove', 'gesturestart', 'contextmenu']) {
      document.addEventListener(type, (e) => this.mode && e.preventDefault(), { passive: false });
    }
  }

  // Which button is at this point? Generous: thumbs aren't precise.
  _at(x, y, among) {
    let best = null, near = Infinity;
    for (const name of among) {
      const r = this.buttons[name].getBoundingClientRect();
      if (!r.width) continue; // hidden
      const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) / (r.width / 2);
      if (d < 1.45 && d < near) [best, near] = [name, d];
    }
    return best;
  }

  _down(e) {
    if (e.pointerType === 'touch') this.mode = true;
    const name = this.mode && this._at(e.clientX, e.clientY, Object.keys(this.buttons));
    if (name) {
      this.fingers.set(e.pointerId, name);
      this.tapped.add(name);
      this._refresh();
      return;
    }
    const r = this.canvas.getBoundingClientRect();
    this.tap = { x: ((e.clientX - r.left) / r.width) * 480, y: ((e.clientY - r.top) / r.height) * 272 };
  }

  _move(e) {
    const was = this.fingers.get(e.pointerId);
    if (!SLIDES.includes(was)) return;
    const now = this._at(e.clientX, e.clientY, SLIDES);
    if (!now || now === was) return; // strayed off the edge: keep going
    this.fingers.set(e.pointerId, now);
    this.tapped.add(now);
    this._refresh();
  }

  _up(e) {
    const was = this.fingers.get(e.pointerId);
    this.fingers.delete(e.pointerId);
    this._refresh();
    if (was === 'full' && e.type === 'pointerup') {
      document.documentElement.requestFullscreen({ navigationUI: 'hide' })
        .then(() => window.screen.orientation.lock('landscape'))
        .catch(() => {}); // not everything can lock
    }
  }

  _refresh() {
    this.held = new Set(this.fingers.values());
    for (const [name, b] of Object.entries(this.buttons)) b.classList.toggle('on', this.held.has(name));
  }

  release() {
    this.fingers.clear();
    this._refresh();
  }

  pressed(name) {
    return this.held.has(name) || this.tapped.has(name);
  }

  // Once per step, after everything has been read.
  clear() {
    this.tapped.clear();
    this.tap = null;
  }

  // playing: show the controls. hero: whose attack goes on the button.
  show(playing, hero) {
    const key = `${this.mode}${playing}${hero}${!!document.fullscreenElement}`;
    if (key === this.shown) return;
    this.shown = key;
    if (playing !== this.playing) this.release();
    this.playing = playing;
    this.el.className = this.mode ? `${playing ? 'play' : 'menus'} ${hero || ''}` : '';
    this.buttons.full.style.visibility = document.fullscreenElement ? 'hidden' : '';
  }
}
