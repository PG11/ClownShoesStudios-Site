// On-screen score, picks, lives and health.

import { drawText } from '../engine/font.js';
import { artToCanvas } from '../engine/pixelart.js';
import { itemIcon, VOLT_TIME } from './gadgets.js';

const BOLT = artToCanvas(
  ['..kkk', '.kyyk', 'kyyk.', 'kyyyk', '.kyyk', '.kyk.', 'kyk..', 'kk...'],
  { k: '#401000', y: '#ffd040' }
);
const BOLT_EMPTY = artToCanvas(
  ['..kkk', '.kyyk', 'kyyk.', 'kyyyk', '.kyyk', '.kyk.', 'kyk..', 'kk...'],
  { k: '#202020', y: '#505050' }
);
const PICK = artToCanvas(
  ['.kkkk.', 'kyywyk', 'kywyyk', 'kyyyyk', '.kyyk.', '.kyyk.', '..kk..'],
  { k: '#5a1a08', y: '#ff9a20', w: '#fff0a0' }
);

export class Hud {
  constructor(game) {
    this.game = game;
    this.hpFlash = [0, 0];
  }
  flashHp(i) {
    this.hpFlash[i] = 0.6;
  }
  update(dt) {
    this.hpFlash = this.hpFlash.map((t) => Math.max(0, t - dt));
  }
  draw(ctx) {
    const g = this.game;
    const s = g.session;
    // top bar background
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(0, 0, 480, 20);

    const solo = g.players[0].sprites.name;
    drawText(ctx, g.players.length > 1 ? 'MARKIO & DAVOS' : solo, 6, 3, { color: solo === 'davos' ? '#40c0ff' : '#ff6040', shadow: true });
    drawText(ctx, String(s.score).padStart(7, '0'), 6, 12, { color: '#fff', shadow: true });

    ctx.drawImage(PICK, 150, 5);
    drawText(ctx, 'x' + String(s.picks).padStart(2, '0'), 160, 6, { color: '#ffd040', shadow: true });

    // power-ups
    if (s.boots) ctx.drawImage(itemIcon('boots'), 188, 4);
    g.players.forEach((p, i) => {
      if (p.voltT <= 0) return;
      ctx.fillStyle = '#402000';
      ctx.fillRect(352, 5 + i * 8, 42, 5);
      ctx.fillStyle = '#ffd020';
      ctx.fillRect(353, 6 + i * 8, Math.round((40 * p.voltT) / VOLT_TIME), 3);
    });

    drawText(ctx, 'WORLD', 230, 3, { color: '#ffd040', shadow: true, align: 'center' });
    drawText(ctx, g.levelDef.id, 230, 12, { color: '#fff', shadow: true, align: 'center' });

    drawText(ctx, 'LIVES', 300, 3, { color: '#ffd040', shadow: true });
    drawText(ctx, 'x' + s.lives, 306, 12, { color: '#fff', shadow: true });

    // health bolts per player
    g.players.forEach((p, i) => {
      const x0 = 474 - g.maxHp() * 8;
      const y0 = 2 + i * 9;
      if (g.players.length > 1) drawText(ctx, i ? 'P2' : 'P1', x0 - 16, y0 + 1, { color: i ? '#40c0ff' : '#ff6040', shadow: true });
      const flash = this.hpFlash[i] > 0 && Math.floor(this.hpFlash[i] * 12) % 2 === 0;
      for (let h = 0; h < g.maxHp(); h++) {
        ctx.drawImage(h < p.hp && !flash ? BOLT : BOLT_EMPTY, x0 + h * 8, y0);
      }
    });
  }
}
