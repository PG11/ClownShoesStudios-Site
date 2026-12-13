// Particles, lightning arcs and floating score text.

import { drawText } from '../engine/font.js';
import { PLAYER } from '../config.js';

export class Effects {
  constructor() {
    this.parts = [];
    this.texts = [];
  }

  clear() {
    this.parts.length = 0;
    this.texts.length = 0;
  }

  dust(x, y) {
    for (let i = 0; i < 6; i++) {
      this.parts.push({
        x: x + (Math.random() - 0.5) * 14, y: y - 1,
        vx: (Math.random() - 0.5) * 60, vy: -Math.random() * 30,
        life: 0.35, t: 0, size: 2, color: '#e8d0a0', grav: 0,
      });
    }
  }

  sparks(x, y, n = 8, color = '#ffe060') {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 60 + Math.random() * 140;
      this.parts.push({
        x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40,
        life: 0.3 + Math.random() * 0.3, t: 0, size: 2, color, grav: 500,
      });
    }
  }

  sparkle(x, y) {
    this.sparks(x, y, 6, '#fff6a0');
  }

  chargeSparks(player, charged) {
    if (player.throwsCheese) {
      // cheese crumbs drifting up
      if (Math.random() < (charged ? 0.7 : 0.35)) {
        this.parts.push({
          x: player.cx + (Math.random() - 0.5) * 30, y: player.y + player.h - Math.random() * 20,
          vx: (Math.random() - 0.5) * 20, vy: -40 - Math.random() * 40,
          life: 0.5, t: 0, size: 2, color: Math.random() < 0.5 ? '#ffd040' : '#e8a030', grav: 0,
        });
      }
      return;
    }
    if (Math.random() < (charged ? 0.8 : 0.4)) {
      const a = Math.random() * Math.PI * 2;
      const r = (charged ? 22 : 16) * player.size;
      const cx = player.cx;
      const cy = player.y + player.h / 2;
      this.parts.push({
        x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r,
        vx: -Math.cos(a) * 80, vy: -Math.sin(a) * 80,
        life: 0.25, t: 0, size: charged ? 2 : 1, color: charged ? '#ffffff' : '#80e0ff', grav: 0,
      });
    }
  }

  text(str, x, y, color = '#fff') {
    this.texts.push({ str: String(str), x, y, t: 0, life: 0.8, color });
  }

  update(dt) {
    for (const p of this.parts) {
      p.t += dt;
      p.vy += p.grav * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    this.parts = this.parts.filter((p) => p.t < p.life);
    for (const t of this.texts) {
      t.t += dt;
      t.y -= 30 * dt;
    }
    this.texts = this.texts.filter((t) => t.t < t.life);
  }

  // A jagged lightning line from (x1,y1) to (x2,y2).
  drawZigzag(ctx, x1, y1, x2, y2, segs = 6, jitter = 4, gold = false, width = 1) {
    const pts = [[x1, y1]];
    for (let i = 1; i < segs; i++) {
      const f = i / segs;
      pts.push([x1 + (x2 - x1) * f + (Math.random() - 0.5) * jitter, y1 + (y2 - y1) * f + (Math.random() - 0.5) * jitter * 2]);
    }
    pts.push([x2, y2]);
    const layers = gold
      ? [[4, 'rgba(255,200,60,0.55)'], [2, '#fff0a0'], [1, '#ffffff']]
      : [[4, 'rgba(60,160,255,0.55)'], [2, '#a0f0ff'], [1, '#ffffff']];
    for (const [w, col] of layers) {
      ctx.strokeStyle = col;
      ctx.lineWidth = w * width;
      ctx.beginPath();
      ctx.moveTo(Math.round(pts[0][0]), Math.round(pts[0][1]));
      for (const [x, y] of pts) ctx.lineTo(Math.round(x), Math.round(y));
      ctx.stroke();
    }
    ctx.lineWidth = 1;
  }

  // Electricity crackling around a charging player. Drawn twice: a glow behind
  // the sprite (behind=true) and arcs in front of it.
  drawChargeAura(ctx, p, camX, behind) {
    const show = PLAYER.chargeShowTime;
    const full = PLAYER.chargeTime;
    const k = Math.max(0, Math.min(1, (p.chargeT - show) / (full - show)));
    const cx = p.cx - camX;
    const cy = p.y + p.h / 2 - 2;
    const rx = (16 + 8 * k) * p.size;
    const ry = (28 + 6 * k) * p.size;
    if (p.throwsCheese) return this.drawCheeseAura(ctx, p, cx, cy, rx, ry, k, behind);
    if (behind) {
      const pulse = 0.5 + 0.5 * Math.sin(p.chargeT * (p.charged ? 30 : 14));
      ctx.globalAlpha = (0.15 + 0.25 * k) * (0.7 + 0.3 * pulse);
      ctx.fillStyle = p.charged ? '#fff6b0' : '#60c0ff';
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      return;
    }
    // jagged arcs between random points on the ellipse
    const n = 1 + Math.round(4 * k) + (p.charged ? 2 : 0);
    for (let i = 0; i < n; i++) {
      const a1 = Math.random() * Math.PI * 2;
      const a2 = a1 + 0.6 + Math.random() * 1.2;
      this.drawZigzag(
        ctx,
        cx + Math.cos(a1) * rx, cy + Math.sin(a1) * ry,
        cx + Math.cos(a2) * rx, cy + Math.sin(a2) * ry,
        4, 6, p.charged
      );
    }
  }

  // High Voltage: a steady golden glow with sparks, fading as it runs out.
  drawVolt(ctx, p, camX) {
    const cx = p.cx - camX, cy = p.y + p.h / 2, k = Math.min(1, p.voltT / 2);
    const rx = 19 * p.size, ry = 32 * p.size;
    ctx.globalAlpha = 0.45 * k;
    ctx.fillStyle = '#ffd030';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx + Math.sin(p.voltT * 6) * 2, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    for (let i = 0; i < 1 + Math.round(2 * k); i++) {
      const a = Math.random() * Math.PI * 2, b = a + 0.9;
      this.drawZigzag(ctx, cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, cx + Math.cos(b) * rx, cy + Math.sin(b) * ry, 4, 5, true);
    }
  }

  // Davos's version: a warm golden glow with cheese chunks orbiting him.
  drawCheeseAura(ctx, p, cx, cy, rx, ry, k, behind) {
    if (behind) {
      const pulse = 0.5 + 0.5 * Math.sin(p.chargeT * (p.charged ? 24 : 10));
      ctx.globalAlpha = (0.18 + 0.27 * k) * (0.7 + 0.3 * pulse);
      ctx.fillStyle = p.charged ? '#fff2a0' : '#ffb830';
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      return;
    }
    const n = 2 + Math.round(4 * k);
    const speed = p.charged ? 9 : 4 + 4 * k;
    for (let i = 0; i < n; i++) {
      const a = p.chargeT * speed + (i / n) * Math.PI * 2;
      const x = Math.round(cx + Math.cos(a) * rx);
      const y = Math.round(cy + Math.sin(a) * ry * 0.9);
      // only the chunks passing in front are drawn here (back ones are hidden by Davos)
      // a little cheese wedge with a hole in it
      ctx.fillStyle = '#8a5a10';
      ctx.fillRect(x - 4, y - 3, 8, 6);
      ctx.fillStyle = p.charged && i % 2 ? '#fff6b0' : '#ffd040';
      ctx.fillRect(x - 3, y - 2, 6, 4);
      ctx.fillStyle = '#d89a28';
      ctx.fillRect(x - 1 + (i % 2), y - 1, 2, 2);
    }
  }

  draw(ctx, camX) {
    for (const p of this.parts) {
      ctx.globalAlpha = Math.max(0, 1 - p.t / p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x - camX), Math.round(p.y), p.size, p.size);
    }
    ctx.globalAlpha = 1;
    for (const t of this.texts) {
      drawText(ctx, t.str, t.x - camX, t.y, { color: t.color, shadow: true, align: 'center' });
    }
  }
}
