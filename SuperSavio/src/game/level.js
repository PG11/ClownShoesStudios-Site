// Turns ASCII level chunks into a tile grid + entity spawn list, and does
// tile collision for anything that moves.

import { TILE } from '../config.js';
import { TILE_TYPES } from './tiles.js';

export const ROWS = 17; // 272 px tall
const GROUND_ROW = 14; // the last row written in each chunk

// Characters that are entities (spawned objects), not tiles.
const ENTITY_CHARS = {
  P: 'player',
  o: 'pick',
  w: 'outlaw',
  b: 'banjo',
  k: 'cactus',
  z: 'brawler',
  r: 'redneck',
  t: 'tumbleweed',
  B: 'boss',
  // World 2 (jazz)
  S: 'sax',
  T: 'trumpet',
  Q: 'bass',
  D: 'drummer',
  V: 'crooner',
  // World 3 (rap)
  X: 'boombox',
  M: 'mc',
  K: 'breaker',
  Y: 'beatboxer',
  G: 'tagger',
  // city decor
  l: 'lamppost',
  h: 'hydrant',
  C: 'checkpoint',
  F: 'flag',
  f: 'fence',
  c: 'cactusDecor',
  s: 'sign',
  // power-ups floating in the open (inside blocks they're the digits 1-4)
  L: 'life',
  N: 'boots',
  I: 'health',
  O: 'volt',
  // gadgets that just need a spot on the ground
  j: 'drum',
  u: 'vent',
};
const GADGET_CHARS = new Set(['drum', 'vent']);

// A chunk is a list of rows, or { rows, things } if it has moving parts (see
// gadgets.js). Rows can stop short: the rest is sky. The main level comes
// first, then any bonus rooms (def.rooms), each walled off from the last.
export function parseLevel(def) {
  const grid = [];
  for (let r = 0; r < ROWS; r++) grid.push([]);
  const spawns = [];
  const things = [];
  const zones = [];
  let col0 = 0;
  const addChunk = (chunk) => {
    // Chunks list rows from the top down to the ground row (row 14). Pad the top.
    const rows = [...(chunk.rows || chunk)];
    for (const t of chunk.things || []) things.push({ ...t, col: col0 + t.x });
    while (rows.length < GROUND_ROW + 1) rows.unshift('');
    if (rows.length > GROUND_ROW + 1) throw new Error(`Chunk has too many rows (${rows.length})`);
    const width = Math.max(...rows.map((r) => r.length));
    for (let r = 0; r <= GROUND_ROW; r++) {
      for (let c = 0; c < width; c++) {
        const ch = rows[r][c] || '.';
        const ent = ENTITY_CHARS[ch];
        if (GADGET_CHARS.has(ent)) {
          things.push({ t: ent, col: col0 + c, y: r, phase: (c * 0.29) % 1 });
          grid[r][col0 + c] = '.';
        } else if (ent) {
          spawns.push({ type: ent, col: col0 + c, row: r });
          grid[r][col0 + c] = '.';
        } else {
          grid[r][col0 + c] = ch === ' ' ? '.' : ch;
        }
      }
    }
    // Fill the two rows under the ground row with dirt wherever there's ground.
    for (let c = 0; c < width; c++) {
      const g = grid[GROUND_ROW][col0 + c];
      const fill = g === '.' || g === '^' || g === '-' ? '.' : '#';
      for (let r = GROUND_ROW + 1; r < ROWS; r++) grid[r][col0 + c] = fill;
    }
    col0 += width;
  };
  const addZone = (name, chunks, bg) => {
    const left = col0 * TILE;
    chunks.forEach(addChunk);
    zones.push({ name, left, right: col0 * TILE, bg });
  };
  const addWall = () => {
    for (let r = 0; r < ROWS; r++) grid[r][col0] = '#';
    col0++;
  };
  addZone('main', def.chunks, def.background || def.theme || 'country');
  for (const [name, chunks] of Object.entries(def.rooms || {})) {
    addWall();
    addZone(name, chunks, 'backstage');
  }
  return new Level(def, grid, spawns, col0, things, zones);
}

export class Level {
  constructor(def, grid, spawns, cols, things, zones) {
    this.things = things;
    this.zones = zones;
    this.def = def;
    this.grid = grid;
    this.spawns = spawns;
    this.cols = cols;
    this.rows = ROWS;
    this.width = zones[0].right; // the main level, without the bonus rooms
    this.height = ROWS * TILE;
    this.bumps = []; // blocks currently bouncing after being hit
  }

  tile(tx, ty) {
    if (ty < 0 || ty >= this.rows || tx < 0 || tx >= this.cols) return '.';
    return this.grid[ty][tx];
  }

  set(tx, ty, ch) {
    this.grid[ty][tx] = ch;
  }

  solidAt(tx, ty) {
    if (tx < 0 || tx >= this.cols) return true; // level edges are walls
    if (ty < 0 || ty >= this.rows) return false;
    const t = TILE_TYPES[this.grid[ty][tx]];
    return !!(t && t.solid);
  }

  oneWayAt(tx, ty) {
    const t = TILE_TYPES[this.tile(tx, ty)];
    return !!(t && t.oneWay);
  }

  // Push a body sideways (wind, belts, platforms), stopping at walls.
  nudge(b, dx) {
    const { vx, vy } = b;
    b.vx = dx;
    b.vy = 0;
    this.move(b, 1);
    b.vx = vx;
    b.vy = vy;
  }

  // Is there something to stand on just below this point? (for enemy edge checks)
  groundBelow(x, y) {
    const tx = Math.floor(x / TILE);
    const ty = Math.floor(y / TILE);
    return this.solidAt(tx, ty) || this.oneWayAt(tx, ty);
  }

  // Move a body {x,y,w,h,vx,vy} by its velocity, resolving tile collisions.
  // Returns {hitLeft, hitRight, landed, headTiles}.
  move(b, dt) {
    const res = { hitLeft: false, hitRight: false, landed: false, headTiles: [] };
    // --- horizontal
    b.x += b.vx * dt;
    const top = Math.floor(b.y / TILE);
    const bottom = Math.floor((b.y + b.h - 0.01) / TILE);
    if (b.vx > 0) {
      const tx = Math.floor((b.x + b.w - 0.01) / TILE);
      for (let ty = top; ty <= bottom; ty++) {
        if (this.solidAt(tx, ty)) {
          b.x = tx * TILE - b.w;
          res.hitRight = true;
          break;
        }
      }
    } else if (b.vx < 0) {
      const tx = Math.floor(b.x / TILE);
      for (let ty = top; ty <= bottom; ty++) {
        if (this.solidAt(tx, ty)) {
          b.x = (tx + 1) * TILE;
          res.hitLeft = true;
          break;
        }
      }
    }
    if (res.hitLeft || res.hitRight) b.vx = 0;

    // --- vertical
    const prevBottom = b.y + b.h;
    b.y += b.vy * dt;
    const left = Math.floor(b.x / TILE);
    const right = Math.floor((b.x + b.w - 0.01) / TILE);
    if (b.vy > 0) {
      const ty = Math.floor((b.y + b.h - 0.01) / TILE);
      for (let tx = left; tx <= right; tx++) {
        const oneWay = !b.dropThrough && this.oneWayAt(tx, ty) && prevBottom <= ty * TILE + 0.5;
        if (this.solidAt(tx, ty) || oneWay) {
          b.y = ty * TILE - b.h;
          b.vy = 0;
          res.landed = true;
          break;
        }
      }
    } else if (b.vy < 0) {
      const ty = Math.floor(b.y / TILE);
      for (let tx = left; tx <= right; tx++) {
        if (this.solidAt(tx, ty)) res.headTiles.push({ tx, ty });
      }
      if (res.headTiles.length) {
        b.y = (ty + 1) * TILE;
        b.vy = 0;
        // Most-overlapped tile first, so the block you're "under" is the one hit.
        const cx = b.x + b.w / 2;
        res.headTiles.sort((a, c) => Math.abs((a.tx + 0.5) * TILE - cx) - Math.abs((c.tx + 0.5) * TILE - cx));
      }
    }
    return res;
  }

  // Does this box touch a hazard tile? (Cactus hurts in its lower 11px.)
  touchesHazard(b) {
    const l = Math.floor(b.x / TILE), r = Math.floor((b.x + b.w - 0.01) / TILE);
    const t = Math.floor(b.y / TILE), btm = Math.floor((b.y + b.h - 0.01) / TILE);
    for (let ty = t; ty <= btm; ty++)
      for (let tx = l; tx <= r; tx++) {
        const type = TILE_TYPES[this.tile(tx, ty)];
        if (type && type.hurt) {
          const hx = tx * TILE + 2, hy = ty * TILE + 5;
          if (b.x < hx + 12 && b.x + b.w > hx && b.y < hy + 11 && b.y + b.h > hy) return true;
        }
      }
    return false;
  }

  update(dt) {
    for (const bump of this.bumps) bump.t += dt;
    this.bumps = this.bumps.filter((b) => b.t < 0.2);
  }

  bumpOffset(tx, ty) {
    const b = this.bumps.find((b) => b.tx === tx && b.ty === ty);
    if (!b) return 0;
    return -Math.round(Math.sin((b.t / 0.2) * Math.PI) * 5);
  }

  draw(ctx, art, camX, time) {
    const c0 = Math.max(0, Math.floor(camX / TILE));
    const c1 = Math.min(this.cols - 1, Math.floor((camX + 480) / TILE));
    const ampFrame = Math.floor(time * 6) % 4;
    for (let ty = 0; ty < this.rows; ty++) {
      for (let tx = c0; tx <= c1; tx++) {
        const ch = this.grid[ty][tx];
        if (ch === '.') continue;
        let img;
        if (ch === '#') {
          const above = this.tile(tx, ty - 1);
          const covered = above === '#' || above === 'H';
          const v = (tx * 7 + ty * 3) % 3;
          img = covered ? art.dirt[v] : art.grass[v];
        } else if (ch === '?' || (ch >= '1' && ch <= '5')) {
          img = art['?'][ampFrame];
        } else if (ch === '<' || ch === '>') {
          const f = Math.floor(time * 10) % 8;
          img = (ch === '>' ? art.belt : art.beltLeft)[f];
        } else {
          img = art[ch];
        }
        if (!img) continue;
        const dy = this.bumpOffset(tx, ty);
        ctx.drawImage(img, Math.round(tx * TILE - camX), ty * TILE + dy);
      }
    }
  }
}
