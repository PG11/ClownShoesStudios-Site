// A 5x7 pixel font. Each glyph is 7 rows; each row is one base-32 digit whose
// 5 bits are the pixels (16 = leftmost).

const G = {
  A: 'ehhvhhh', B: 'uhhuhhu', C: 'ehggghe', D: 'uhhhhhu', E: 'vgguggv', F: 'vgguggg',
  G: 'ehgnhhf', H: 'hhhvhhh', I: 'e44444e', J: '72222ic', K: 'hikokih', L: 'ggggggv',
  M: 'hrllhhh', N: 'hpljhhh', O: 'ehhhhhe', P: 'uhhuggg', Q: 'ehhhlid', R: 'uhhukih',
  S: 'fgge11u', T: 'v444444', U: 'hhhhhhe', V: 'hhhhha4', W: 'hhhllla', X: 'hha4ahh',
  Y: 'hha4444', Z: 'v1248gv',
  0: 'ehjlphe', 1: '4c4444e', 2: 'eh1248v', 3: 'u11e11u', 4: '26aiv22', 5: 'vgu11he',
  6: '68guhhe', 7: 'v124888', 8: 'ehhehhe', 9: 'ehhf12c',
  ' ': '0000000', '.': '00000cc', ',': '0000c48', '!': '4444404', '?': 'eh12404',
  ':': '0cc0cc0', '-': '000e000', "'": '4480000', '/': '112488g', '(': '2488842',
  ')': '8422248', '&': 'cik8lid', '+': '044v440', '>': '8421248', '<': '248g842',
  '"': 'aa00000', '%': 'pp248jj', '*': '0al4la0',
};

const GLYPHS = {};
for (const [ch, rows] of Object.entries(G)) {
  GLYPHS[ch] = [...rows].map((c) => parseInt(c, 32));
}

export const CHAR_W = 6; // 5 px glyph + 1 px spacing
export const CHAR_H = 7;

export function textWidth(str, scale = 1) {
  return str.length * CHAR_W * scale - scale;
}

// Draw text. opts: { color, shadow, scale, align: 'left'|'center'|'right' }
export function drawText(ctx, str, x, y, opts = {}) {
  const scale = opts.scale || 1;
  const color = opts.color || '#fff';
  str = String(str).toUpperCase();
  if (opts.align === 'center') x -= Math.floor(textWidth(str, scale) / 2);
  else if (opts.align === 'right') x -= textWidth(str, scale);
  x = Math.round(x);
  y = Math.round(y);
  if (opts.shadow) {
    const sh = opts.shadow === true ? '#000' : opts.shadow;
    drawRaw(ctx, str, x + scale, y + scale, scale, sh);
  }
  if (opts.outline) {
    for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      drawRaw(ctx, str, x + dx * scale, y + dy * scale, scale, opts.outline);
    }
  }
  drawRaw(ctx, str, x, y, scale, color, opts.gradient);
}

function drawRaw(ctx, str, x, y, scale, color, gradient) {
  for (let i = 0; i < str.length; i++) {
    const g = GLYPHS[str[i]] || GLYPHS['?'];
    for (let r = 0; r < 7; r++) {
      const bits = g[r];
      if (!bits) continue;
      ctx.fillStyle = gradient ? gradient[Math.min(gradient.length - 1, r)] : color;
      for (let c = 0; c < 5; c++) {
        if (bits & (16 >> c)) ctx.fillRect(x + (i * CHAR_W + c) * scale, y + r * scale, scale, scale);
      }
    }
  }
}
