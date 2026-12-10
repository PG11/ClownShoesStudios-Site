// Pixel art for the three Sacred Artefacts of Rock (story screens, boss drops).

import { artToCanvas } from '../engine/pixelart.js';

export const ARTEFACT_NAMES = {
  axe: 'THE SACRED AXE',
  cap: 'THE CAP OF ROCK',
  amp: 'THE AMP OF POWER',
};

export const ARTEFACTS = {
  axe: artToCanvas(
    [
      '..............kk',
      '.............kwk',
      '............kwk.',
      '...........kwk..',
      '..........kwk...',
      '.........kwk....',
      '..kk....kwk.....',
      '.krrk..kwk......',
      'krrrrkkwk.......',
      'krrrrrkkk.......',
      '.krrwwrrrk......',
      '..krwwrrrrk.....',
      '.krrrrrrrrk.....',
      'krrrrkrrrk......',
      'krrrk.kkk.......',
      '.kkk............',
    ],
    { k: '#1a0a0a', r: '#c02020', w: '#f0f0f0' }
  ),
  cap: artToCanvas(
    [
      '................',
      '................',
      '.....kkkkkk.....',
      '...kkmmmmmmkk...',
      '..kmmmmymmmmmk..',
      '.kmmmmyyymmmmmk.',
      '.kmmmmmymmmmmmk.',
      '.kmmmmmmmmmmmmk.',
      '.kkkkkkkkkkkkkk.',
      '.kbbbbbbbbbbbbbbk',
      '..kkkkkkkkkkkkkk',
    ],
    { k: '#100a0a', m: '#5a1a2a', y: '#ffd040', b: '#2a0a14' }
  ),
  amp: artToCanvas(
    [
      'kkkkkkkkkkkkkkkk',
      'kyyyyyyyyyyyyyyk',
      'kykkykkykkykkyyk',
      'kyyyyyyyyyyyyyyk',
      'kggggggggggggggk',
      'kgGgGgGgGgGgGggk',
      'kggggggggggggggk',
      'kgGgGgGgGgGgGggk',
      'kggggggggggggggk',
      'kgGgGgGgGgGgGggk',
      'kggggggggggggggk',
      'kkkkkkkkkkkkkkkk',
      '.kk..........kk.',
    ],
    { k: '#0a0a0a', y: '#d0a050', g: '#2a2a2a', G: '#4a4a4a' }
  ),
};
