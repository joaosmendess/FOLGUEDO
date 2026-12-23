/* =====================================================================
   MÓDULO 3 — PIXEL ART: buffer de pixels com primitivas sombreadas,
   contorno seletivo, sprites com cache e fonte bitmap própria
   ===================================================================== */
const hex = s => { const n = parseInt(s.slice(1), 16); return (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0; };
const rgb = (r, g, b) => (0xff000000 | (clamp(b | 0, 0, 255) << 16) | (clamp(g | 0, 0, 255) << 8) | clamp(r | 0, 0, 255)) >>> 0;
const mixc = (a, b, t) => rgb(lerp(a & 255, b & 255, t), lerp(a >> 8 & 255, b >> 8 & 255, t), lerp(a >> 16 & 255, b >> 16 & 255, t));
const css = c => `rgb(${c & 255},${c >> 8 & 255},${c >> 16 & 255})`;
const ramp = s => s.split(' ').map(x => hex('#' + x));
/** Rampas de cor (escuro → claro), com deslocamento de matiz nas sombras */
const R = {
  skin: ramp('6e2f33 a8553f d98a5b f3b981 ffdca8'), navy: ramp('151a45 22307a 2f50b0 4a7fd6 8cbcf2'), ginger: ramp('5e1a1c 9c3318 d9611c f59331 ffc75e'),
  yellow: ramp('6b3a16 a8691c dfa127 fbd348 fff3a0'), khaki: ramp('4a3428 7a5c3c ab8a55 d2b87c f0dfae'), leather: ramp('27121c 45211f 6b3527 945131 c27d48'),
  boot: ramp('1c1218 38211f 5b372a 85543a b17c52'), steel: ramp('23263a 454b63 737d94 a9b4c4 e6eef4'), gun: ramp('14131f 2a2b3c 474a60 6f748c a9b0c4'),
  plum: ramp('2a1238 4f1f56 7f2f6c b04a7d dd7d96'), violet: ramp('1e1436 382259 573684 7d55ae ab8ad4'), olive: ramp('1d2616 38451f 5b6a2a 87943d bcc268'),
  red: ramp('3d0c1c 74151f b32a28 e25338 ff9460'), green: ramp('0e2b26 17503a 2a7d3f 57ac45 a5d95a'), teal: ramp('0e2540 175160 25827e 4cb79a 9be6b8'),
  white: ramp('4d5478 8a94b4 c2cbdd ebf0f5 ffffff'), rust: ramp('2a1420 54242a 8a402f bd6638 e39a55'), iron: ramp('1a1626 312b3f 514a5c 7b7480 aaa5a6'),
  wood: ramp('2f1820 5a3126 8a5432 b98045 e0b069'), sand: ramp('5b3a35 93633f c79651 e8c274 fbe8ab'), fire: ramp('5a1220 b0261c ef5a1a ffa72b ffe45e fffbe0'),
  stone: ramp('23253a 3f4358 636a7c 8f98a2 c4ccc8'), leaf: ramp('0c2a2a 134a37 23703a 4c9a3c 93c84c'), glass: ramp('123c5c 1c6f93 38abc4 8be4e6 f0ffff'),
  smoke: ramp('1d1826 352d3c 57495a 837580 b5aaad')
};
const INK = hex('#0d0a18');

class Pix {
  constructor(w, h, ox = 0, oy = 0) { this.w = w; this.h = h; this.ox = ox; this.oy = oy; this.d = new Uint32Array(w * h); }
  p(x, y, c) { x = Math.floor(x + this.ox); y = Math.floor(y + this.oy); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  g(x, y) { x = Math.floor(x + this.ox); y = Math.floor(y + this.oy); return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.p(x + i, y + j, c); return this; }
  box(x, y, w, h, r) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      let k = 2; if (j === 0) k = 4; else if (j === h - 1) k = 0; else if (i === 0) k = 3; else if (i === w - 1) k = 1;
      this.p(x + i, y + j, r[k]);
    } return this;
  }
  line(x0, y0, x1, y1, c) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
    for (; ;) { this.p(x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
    return this;
  }
  shade(nx, ny, r, x, y) { // luz vinda do alto-esquerda, com leve pontilhado
    const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), l = -nx * .42 - ny * .68 + nz * .55;
    return r[clamp(Math.floor((l * .52 + .46) * r.length + (bayer(x, y) - .5) * .35), 0, r.length - 1)];
  }
  ball(cx, cy, rx, ry, r, clip) {
    const X0 = Math.floor(cx - rx - 1), X1 = Math.ceil(cx + rx + 1), Y0 = Math.floor(cy - ry - 1), Y1 = Math.ceil(cy + ry + 1);
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
      const nx = (x + .5 - cx) / rx, ny = (y + .5 - cy) / ry; if (nx * nx + ny * ny > 1) continue; if (clip && !clip(x, y)) continue;
      this.p(x, y, typeof r === 'number' ? r : this.shade(nx, ny, r, x, y));
    } return this;
  }
  limb(x0, y0, x1, y1, r0, r1, r) {
    const m = Math.max(r0, r1) + 1, dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1e-6;
    for (let y = Math.floor(Math.min(y0, y1) - m); y <= Math.max(y0, y1) + m; y++) for (let x = Math.floor(Math.min(x0, x1) - m); x <= Math.max(x0, x1) + m; x++) {
      const px = x + .5 - x0, py = y + .5 - y0, t = clamp((px * dx + py * dy) / L, 0, 1), qx = px - dx * t, qy = py - dy * t, rr = lerp(r0, r1, t);
      if (qx * qx + qy * qy > rr * rr) continue; this.p(x, y, typeof r === 'number' ? r : this.shade(qx / rr, qy / rr, r, x, y));
    } return this;
  }
  /** Polígono; fn pode ser cor ou função (x,y)->cor */
  poly(pts, fn) {
    let y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; for (const [x, y] of pts) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
    for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) {
      let c = false; const px = x + .5, py = y + .5;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c; }
      if (c) this.p(x, y, typeof fn === 'function' ? fn(x, y) : fn);
    } return this;
  }
  /** Contorno seletivo: escurece a cor vizinha em vez de usar preto puro */
  outline(k = .82) {
    const s = this.d.slice(), w = this.w, h = this.h;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (s[i]) continue;
      const n = (y < h - 1 && s[i + w]) || (y > 0 && s[i - w]) || (x < w - 1 && s[i + 1]) || (x > 0 && s[i - 1]); if (n) this.d[i] = mixc(n, INK, k);
    } return this;
  }
  blit(o, dx, dy) { for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) { const c = o.d[y * o.w + x]; if (c) this.p(x + dx - o.ox, y + dy - o.oy, c); } return this; }
  /** Rotação em 90°/ângulo livre com amostragem 3x (preserva traços finos) */
  rot(a, w = this.w, h = this.h, ox = w / 2 | 0, oy = h / 2 | 0, cx = 0, cy = 0) {
    const o = new Pix(w, h, ox, oy), c = Math.cos(-a), s = Math.sin(-a);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const px = x - ox + .5, py = y - oy + .5; o.d[y * w + x] = this.g(px * c - py * s + cx, px * s + py * c + cy); }
    return o;
  }
  recolor(f) { for (let i = 0; i < this.d.length; i++) if (this.d[i]) this.d[i] = f(this.d[i], i % this.w, i / this.w | 0); return this; }
  canvas() {
    const c = document.createElement('canvas'); c.width = this.w; c.height = this.h;
    const im = new ImageData(new Uint8ClampedArray(this.d.buffer.slice(0)), this.w, this.h); c.getContext('2d').putImageData(im, 0, 0); return c;
  }
  spr() { return new Sprite(this); }
}

class Sprite {
  constructor(p) { if (p.hd === 2) p = miudo(p); this.p = p; this.w = p.w; this.h = p.h; this.ox = p.ox; this.oy = p.oy; this.hd = p.hd || 1; this.v = [p.canvas(), null, null, null]; }
  get(f, wh) {
    const i = (f ? 1 : 0) | (wh ? 2 : 0); if (this.v[i]) return this.v[i];
    const q = new Pix(this.w, this.h), W = this.w; for (let k = 0; k < q.d.length; k++) { const y = k / W | 0, x = k % W, c = this.p.d[y * W + (f ? W - 1 - x : x)]; q.d[k] = c ? (wh ? 0xffffffff : c) : 0; }
    return this.v[i] = q.canvas();
  }
  draw(g, x, y, f, wh) { if (this.hd > 1) { const k = this.hd, sm = Sprite.soft; if (sm) g.imageSmoothingEnabled = true; g.drawImage(this.get(f, wh), Math.round(x) - (f ? this.w - this.ox : this.ox) / k, Math.round(y) - this.oy / k, this.w / k, this.h / k); if (sm) g.imageSmoothingEnabled = false; return; } g.drawImage(this.get(f, wh), Math.round(x) - (f ? this.w - this.ox : this.ox), Math.round(y) - this.oy); }
}
/** Cache global de sprites: a arte é gerada sob demanda na primeira vez */
const SPR = new Map();
const spr = (key, make) => { let s = SPR.get(key); if (!s) { const p = make(); s = p instanceof Sprite ? p : p.spr(); SPR.set(key, s); } return s; };

/* ---------- fonte bitmap 5x7 (cada caractere = uma linha em base 32) ---------- */
const FONT = {
  A: 'ehhvhhh', B: 'uhhuhhu', C: 'ehggghe', D: 'uhhhhhu', E: 'vgguggv', F: 'vgguggg', G: 'ehgnhhf', H: 'hhhvhhh', I: 'e44444e', J: '72222ic', K: 'hikokih', L: 'ggggggv', M: 'hrllhhh', N: 'hhpljhh', O: 'ehhhhhe', P: 'uhhuggg', Q: 'ehhhlid', R: 'uhhukih', S: 'fgge11u', T: 'v444444', U: 'hhhhhhe', V: 'hhhhha4', W: 'hhhllla', X: 'hha4ahh', Y: 'hhha444', Z: 'v1248gv',
  0: 'ehjlphe', 1: '4c4444e', 2: 'eh1248v', 3: 'v2421he', 4: '26aiv22', 5: 'vgu11he', 6: '68guhhe', 7: 'v124888', 8: 'ehhehhe', 9: 'ehhf12c',
  '!': '4444404', '?': 'eh12404', '.': '00000cc', ',': '0000cc8', ':': '0cc0cc0', '-': '000e000', '+': '044v440', '/': '01248g0', '(': '2488842', ')': '8422248', "'": 'cc80000', '"': 'aa00000', '%': 'op248j3', '×': '00a4a00', '=': '00v0v00', '>': '8421248', '<': '248g842', '[': 'e88888e', ']': 'e22222e', '_': '000000v', '#': 'aavavaa', '∞': '00alla0', '♥': '0avve40', '→': '042v240', '←': '048v840', '↑': '4el4444', '↓': '4444le4', '·': '0004000', '*': '0a4v4a0'
};
const ACC = { Á: 'A/', À: 'A`', Â: 'A^', Ã: 'A~', É: 'E/', Ê: 'E^', Í: 'I/', Ó: 'O/', Ô: 'O^', Õ: 'O~', Ú: 'U/', Ç: 'C,' };
const Font = {
  sheets: new Map(), glyphs: Object.keys(FONT).concat(Object.keys(ACC)),
  bits(ch) { // devolve lista de pixels [x,y]; acentos ocupam as linhas -2 e -1
    const a = ACC[ch], b = FONT[a ? a[0] : ch], o = []; if (!b) return o;
    for (let y = 0; y < 7; y++) { const v = parseInt(b[y], 32); for (let x = 0; x < 5; x++) if (v & (16 >> x)) o.push([x, y]); }
    const m = a && { '/': [[3, -3], [2, -2]], '`': [[1, -3], [2, -2]], '^': [[2, -3], [1, -2], [3, -2]], '~': [[1, -3], [2, -3], [3, -2], [4, -3], [0, -2]], ',': [[2, 7], [1, 8]] }[a[1]]; if (m) o.push(...m); return o;
  },
  sheet(color) {
    let s = this.sheets.get(color); if (s) return s; s = document.createElement('canvas'); s.width = this.glyphs.length * 6; s.height = 13; const g = s.getContext('2d'); g.fillStyle = color;
    this.glyphs.forEach((ch, i) => this.bits(ch).forEach(([x, y]) => g.fillRect(i * 6 + x, y + 3, 1, 1))); this.sheets.set(color, s); return s;
  },
  width: (s, k = 1) => (String(s).length * 6 - 1) * k,
  draw(g, s, x, y, color = '#fff', o = {}) {
    s = String(s).toUpperCase(); const k = o.scale || 1; if (o.align === 'c') x -= this.width(s, k) / 2; else if (o.align === 'r') x -= this.width(s, k); x = Math.round(x); y = Math.round(y);
    const run = (c, dx, dy) => { const im = this.sheet(c); for (let i = 0; i < s.length; i++) { const n = this.idx(s[i]); if (n >= 0) g.drawImage(im, n * 6, 0, 5, 13, x + dx + i * 6 * k, y + dy - 3 * k, 5 * k, 13 * k); } };
    const sh = o.shadow === undefined ? '#0d0a18' : o.shadow; if (sh) { if (o.outline) for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [1, 2], [0, 2]]) run(sh, a, b); else run(sh, k, k); }
    run(color, 0, 0);
  },
  idx(ch) { if (!this.im) { this.im = {}; this.glyphs.forEach((c, i) => this.im[c] = i); } return ch in this.im ? this.im[ch] : -1; },
  /** Letreiro grande com extrusão, gradiente e contorno — usado no logotipo */
  logo(text, k, r, ext) {
    const w = this.width(text, k) + 12, h = 13 * k + 14, P = new Pix(w, h, 5, 4 * k + 2), px = []; [...text].forEach((ch, i) => this.bits(ch).forEach(([x, y]) => px.push([x + i * 6, y])));
    for (let e = 6; e >= 1; e--) px.forEach(([x, y]) => P.rect(x * k + (e >> 1), y * k + e, k, k, ext[e > 4 ? 0 : e > 2 ? 1 : 2]));
    px.forEach(([x, y]) => { for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) { const v = (y * k + j + 2 * k) / (9 * k); P.p(x * k + i, y * k + j, r[clamp(Math.floor((1 - v) * r.length + (bayer(i + x * k, j + y * k) - .5) * .8), 0, r.length - 1)]); } });
    px.forEach(([x, y]) => { if (!px.some(q => q[0] === x && q[1] === y - 1)) P.rect(x * k, y * k, k, 1, r[r.length - 1]); });
    P.outline(1); return P.outline(1);
  }
};
