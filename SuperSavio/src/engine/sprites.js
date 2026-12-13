// Loads the character sprite sheets made by tools/build-sprites.js and slices
// them into frames (plus mirrored copies for facing left).

import { loadImage, makeCanvas, flipCanvas, tintCanvas } from './pixelart.js';

// Which source frames make up each in-game animation, per character.
// sheet = source folder (walk / jump / strike). Either from..to (1-based frame
// numbers as in the file names) or an explicit frames: [..] list.
export const CHARACTER_ANIMS = {
  markio: {
    offsetX: 4, // nudge so his body (not the guitar) sits over the hitbox
    anims: {
      idle: { sheet: 'strike', from: 1, to: 20, fps: 12, loop: true },
      walk: { sheet: 'walk', from: 29, to: 50, fps: 34, loop: true },
      rise: { sheet: 'jump', from: 25, to: 31, fps: 22, loop: false },
      fall: { sheet: 'jump', from: 34, to: 38, fps: 14, loop: false },
      land: { sheet: 'jump', from: 40, to: 43, fps: 30, loop: false },
      shoot: { sheet: 'strike', from: 26, to: 34, fps: 40, loop: false },
      charge: { sheet: 'strike', from: 21, to: 24, fps: 14, loop: false },
      blast: { sheet: 'strike', from: 36, to: 50, fps: 36, loop: false },
      victory: { sheet: 'jump', from: 1, to: 61, fps: 26, loop: false },
      rockpose: { sheet: 'jump', from: 10, to: 17, fps: 20, loop: false },
    },
  },
  davos: {
    offsetX: 0,
    // Walk: his source walk starts from standing and speeds up into a run, so
    // the loop uses only the steady stride at the end (frames 36-55 are one
    // full two-step cycle; frame 56 matches 36).
    // Jump sheet: crouch 5-9, take-off 10-12, rising 13-20 (cheese overhead),
    // top 21-25, falling 26-31, landing 32-36, cheese raised and thrust
    // forward 37-48, then a settled side-on stand 49-61.
    anims: {
      idle: { sheet: 'jump', frames: [49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52, 51, 50], fps: 12, loop: true },
      walk: { sheet: 'walk', from: 36, to: 55, fps: 38, loop: true },
      rise: { sheet: 'jump', from: 12, to: 20, fps: 22, loop: false },
      fall: { sheet: 'jump', from: 26, to: 31, fps: 14, loop: false },
      land: { sheet: 'jump', from: 32, to: 36, fps: 30, loop: false },
      shoot: { sheet: 'jump', from: 41, to: 48, fps: 40, loop: false },
      charge: { sheet: 'jump', from: 37, to: 41, fps: 14, loop: false },
      blast: { sheet: 'jump', from: 42, to: 48, fps: 24, loop: false },
      victory: { sheet: 'jump', from: 1, to: 61, fps: 26, loop: false },
      rockpose: { sheet: 'jump', from: 13, to: 20, fps: 20, loop: false },
    },
  },
};

// Placeholder look for Davos until his own sprites exist: same frames, with
// green jeans and a lighter shirt print.
function recolorDavos(src) {
  const [c, ctx] = makeCanvas(src.width, src.height);
  ctx.drawImage(src, 0, 0);
  const img = ctx.getImageData(0, 0, c.width, c.height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const r = d[i], g = d[i + 1], b = d[i + 2];
    if (b > r + 8 && b >= g - 4) {
      // denim -> khaki cargo trousers
      const L = (r + g + b) / 3;
      d[i] = Math.min(255, L * 1.7 + 20);
      d[i + 1] = Math.min(255, L * 1.4 + 14);
      d[i + 2] = Math.min(255, L * 0.7);
    } else if (r > 120 && g < 90 && b < 80 && r > g * 1.8) {
      // red shirt print / guitar -> electric blue
      d[i] = g * 0.6;
      d[i + 1] = Math.min(255, r * 0.55);
      d[i + 2] = Math.min(255, r * 1.1);
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export async function loadCharacter(name, recolor = null, animSet = name) {
  const res = await fetch(`sprites/${name}.json`);
  if (!res.ok) throw new Error(`No sprites for ${name}`);
  const manifest = await res.json();
  const { frameWidth: fw, frameHeight: fh } = manifest;
  const sheets = {};
  for (const [key, info] of Object.entries(manifest.anims)) {
    let img = await loadImage(`sprites/${info.file}`);
    if (recolor) img = recolor(img);
    const right = [];
    const left = [];
    const flash = [];
    for (let i = 0; i < info.frames; i++) {
      const [c, ctx] = makeCanvas(fw, fh);
      ctx.drawImage(img, i * fw, 0, fw, fh, 0, 0, fw, fh);
      right.push(c);
      left.push(flipCanvas(c));
      flash.push(null); // made on demand
    }
    sheets[key] = { right, left, flash };
  }
  const anims = {};
  const set = CHARACTER_ANIMS[animSet];
  for (const [key, a] of Object.entries(set.anims)) {
    const sheet = sheets[a.sheet];
    if (!sheet) continue;
    const idx = [];
    if (a.frames) a.frames.forEach((f) => idx.push(f - 1));
    else for (let f = a.from; f <= a.to; f++) idx.push(f - 1);
    anims[key] = { ...a, right: idx.map((i) => sheet.right[i]), left: idx.map((i) => sheet.left[i]) };
  }
  return {
    name,
    size: manifest.size || 1,
    anchorX: manifest.anchorX,
    anchorY: manifest.anchorY,
    frameWidth: fw,
    frameHeight: fh,
    offsetX: Math.round(set.offsetX * (manifest.size || 1)),
    anims,
    whiteFrame(canvas) {
      if (!canvas._white) canvas._white = tintCanvas(canvas, '#fff');
      return canvas._white;
    },
  };
}

export async function loadPlayers() {
  const markio = await loadCharacter('markio');
  let davos;
  try {
    davos = await loadCharacter('davos');
  } catch {
    davos = await loadCharacter('markio', recolorDavos, 'markio');
    davos.placeholder = true;
  }
  return { markio, davos };
}
