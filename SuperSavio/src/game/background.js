// Parallax prairie-sunset background, drawn once into strips that tile horizontally.

import { makeCanvas, rng } from '../engine/pixelart.js';

const W = 512;

function sky() {
  const [c, ctx] = makeCanvas(1, 272);
  // banded 16-bit style gradient
  const bands = ['#2a3a8a', '#3a4c9e', '#5a5cae', '#8a62a8', '#c06a98', '#e8807a', '#f8a060', '#ffc060', '#ffe08a'];
  const bh = 200 / bands.length;
  bands.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(0, Math.floor(i * bh), 1, Math.ceil(bh) + 1);
  });
  ctx.fillStyle = '#ffe08a';
  ctx.fillRect(0, 200, 1, 72);
  return c;
}

function mesas() {
  const [c, ctx] = makeCanvas(W, 272);
  const r = rng(3);
  const base = 200;
  let x = 0;
  while (x < W) {
    const w = 50 + Math.floor(r() * 80);
    const h = 30 + Math.floor(r() * 50);
    const slope = 6 + Math.floor(r() * 8);
    ctx.fillStyle = '#9a4a6a';
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + slope, base - h);
    ctx.lineTo(x + w - slope, base - h);
    ctx.lineTo(x + w, base);
    ctx.fill();
    // lit top edge + strata
    ctx.fillStyle = '#c86a6a';
    ctx.fillRect(x + slope, base - h, w - slope * 2, 2);
    ctx.fillStyle = '#86405e';
    for (let y = base - h + 8; y < base; y += 9) ctx.fillRect(x + slope, y, w - slope * 2, 1);
    x += w + Math.floor(r() * 40);
  }
  ctx.fillStyle = '#86405e';
  ctx.fillRect(0, base, W, 72);
  return c;
}

function hills() {
  const [c, ctx] = makeCanvas(W, 272);
  const r = rng(8);
  ctx.fillStyle = '#b8784a';
  for (let x = 0; x < W; x++) {
    const y = 205 + Math.sin((x / W) * Math.PI * 4) * 10 + Math.sin((x / W) * Math.PI * 10) * 4;
    ctx.fillRect(x, Math.round(y), 1, 272);
  }
  ctx.fillStyle = '#d0905a';
  for (let x = 0; x < W; x++) {
    const y = 205 + Math.sin((x / W) * Math.PI * 4) * 10 + Math.sin((x / W) * Math.PI * 10) * 4;
    ctx.fillRect(x, Math.round(y), 1, 2);
  }
  // little windmill + barn silhouettes
  const sil = '#7a4434';
  ctx.fillStyle = sil;
  // barn
  ctx.fillRect(90, 186, 26, 20);
  ctx.beginPath();
  ctx.moveTo(86, 187);
  ctx.lineTo(103, 174);
  ctx.lineTo(120, 187);
  ctx.fill();
  // windmill
  // windmill: tapering lattice tower + four blades
  for (let y = 0; y < 40; y++) {
    const half = 1 + Math.floor(y / 10);
    ctx.fillRect(331 - half, 170 + y, half * 2, 1);
  }
  ctx.fillRect(334, 168, 8, 2); // tail vane
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    for (let i = 2; i < 10; i++) ctx.fillRect(330 + dx * i, 168 + dy * i, 2, 2);
  }
  // fence posts
  for (let x = 380; x < 480; x += 12) ctx.fillRect(x, 200 + Math.round(r() * 2), 2, 8);
  return c;
}

function clouds() {
  const [c, ctx] = makeCanvas(W, 120);
  const r = rng(21);
  for (let i = 0; i < 6; i++) {
    const cx = Math.floor(r() * W);
    const cy = 20 + Math.floor(r() * 70);
    const n = 3 + Math.floor(r() * 3);
    for (let j = 0; j < n; j++) {
      const w = 16 + Math.floor(r() * 20);
      const x = cx + j * 12 - n * 6;
      ctx.fillStyle = '#ffd0b0';
      ctx.fillRect(x, cy - 4, w, 6);
      ctx.fillStyle = '#f0a0a0';
      ctx.fillRect(x, cy + 2, w, 3);
    }
  }
  return c;
}

export class Background {
  constructor() {
    this.sky = sky();
    this.layers = [
      { img: clouds(), speed: 0.08, drift: 4, y: 0 },
      { img: mesas(), speed: 0.2, drift: 0, y: 0 },
      { img: hills(), speed: 0.45, drift: 0, y: 0 },
    ];
  }

  draw(ctx, camX, time) {
    ctx.drawImage(this.sky, 0, 0, 480, 272);
    // the sun
    ctx.fillStyle = '#fff0a0';
    ctx.beginPath();
    ctx.arc(360, 150, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd060';
    for (let y = 150; y < 175; y += 5) ctx.fillRect(330, y, 60, 1);
    for (const l of this.layers) {
      const off = Math.floor((camX * l.speed + time * l.drift) % W);
      for (let x = -off; x < 480; x += W) ctx.drawImage(l.img, x, l.y);
    }
  }
}
