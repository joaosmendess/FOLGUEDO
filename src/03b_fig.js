/* =====================================================================
   MÓDULO 3B — FIGURAS EM ALTA DEFINIÇÃO
   Mesmas coordenadas do mundo, com o dobro de pixels por eixo. Cada peça
   do corpo é uma forma "inflada" com volume, linha de contato e sombra
   projetada sobre o que está atrás dela.
   ===================================================================== */
const RIMC = hex('#8f7be8'), DIMC = hex('#170d2c');
class Fig extends Pix {
  constructor(w, h, ox = 0, oy = 0) { super(w * 2, h * 2, ox * 2, oy * 2); this.hd = 2; this.L = null; }
  set(X, Y, c) { if (X < 0 || Y < 0 || X >= this.w || Y >= this.h) return; if (this.L) { const b = this.B; if (X < b[0]) b[0] = X; if (X > b[1]) b[1] = X; if (Y < b[2]) b[2] = Y; if (Y > b[3]) b[3] = Y; this.L[Y * this.w + X] = c; } else this.d[Y * this.w + X] = c; }
  q(x, y, c) { this.set(Math.floor(x * 2 + this.ox), Math.floor(y * 2 + this.oy), c); return this; }
  p(x, y, c) { const X = Math.floor(x) * 2 + this.ox, Y = Math.floor(y) * 2 + this.oy; this.set(X, Y, c); this.set(X + 1, Y, c); this.set(X, Y + 1, c); this.set(X + 1, Y + 1, c); return this; }
  g(x, y) { const X = Math.floor(x * 2 + this.ox), Y = Math.floor(y * 2 + this.oy); return X >= 0 && Y >= 0 && X < this.w && Y < this.h ? (this.L || this.d)[Y * this.w + X] : 0; }
  rect(x, y, w, h, c) { const X = Math.round(x * 2 + this.ox), Y = Math.round(y * 2 + this.oy); for (let j = 0; j < Math.round(h * 2); j++) for (let i = 0; i < Math.round(w * 2); i++) this.set(X + i, Y + j, c); return this; }
  box(x, y, w, h, r) {
    const X = Math.round(x * 2 + this.ox), Y = Math.round(y * 2 + this.oy), W = Math.round(w * 2), H = Math.round(h * 2), n = r.length;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let k = 2.6 - (j / H) * 1 - (i / W) * .7; if (j < 1) k = n - 1; else if (j >= H - 2) k = 0; else if (i < 1) k = 3; else if (i >= W - 2) k = 1; this.set(X + i, Y + j, r[clamp(Math.round(k), 0, n - 1)]); } return this;
  }
  line(x0, y0, x1, y1, c) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2)); for (let i = 0; i <= n; i++) this.q(lerp(x0, x1, i / n), lerp(y0, y1, i / n), c); return this; }
  each(x0, y0, x1, y1, f) { const a = Math.floor(x0 * 2 + this.ox), b = Math.ceil(x1 * 2 + this.ox), c = Math.floor(y0 * 2 + this.oy), d = Math.ceil(y1 * 2 + this.oy); for (let Y = c; Y <= d; Y++) for (let X = a; X <= b; X++) { const v = f((X + .5 - this.ox) / 2, (Y + .5 - this.oy) / 2); if (v) this.set(X, Y, v); } return this; }
  shade(nx, ny, r, x, y, add = 0, rim = 1) {
    const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), l = -nx * .44 - ny * .62 + nz * .62, n = r.length, i = clamp(Math.floor((l * .56 + .3) * n + add), 0, n - 1);
    return rim && nx > .62 && ny > -.45 && nz < .62 ? mixc(r[Math.min(n - 1, i + 1)], RIMC, .38) : r[i];
  }
  ball(cx, cy, rx, ry, r, clip) { return this.each(cx - rx, cy - ry, cx + rx, cy + ry, (x, y) => { const nx = (x - cx) / rx, ny = (y - cy) / ry; if (nx * nx + ny * ny > 1 || (clip && !clip(x, y))) return 0; return typeof r === 'number' ? r : this.shade(nx, ny, r, x, y); }); }
  limb(x0, y0, x1, y1, r0, r1, r) { return this.tube([[x0, y0, r0], [x1, y1, r1]], r); }
  /** Tubo por vários pontos [x,y,raio]: membros com músculo de verdade */
  tube(pts, r, o = {}) {
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y, q] of pts) { a = Math.min(a, x - q); b = Math.min(b, y - q); c = Math.max(c, x + q); d = Math.max(d, y + q); }
    return this.each(a, b, c, d, (x, y) => {
      let best = 0, nx, ny; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0, r0] = pts[i], [x1, y1, r1] = pts[i + 1], dx = x1 - x0, dy = y1 - y0, t = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1e-6), 0, 1), qx = x - x0 - dx * t, qy = y - y0 - dy * t, rr = lerp(r0, r1, t), h = 1 - (qx * qx + qy * qy) / (rr * rr); if (h > best) { best = h; nx = qx / rr; ny = qy / rr; } }
      if (!best) return 0; if (typeof r === 'number') return r; return this.shade(nx, ny, r, x, y, o.fold ? (vnoise(x / 2 + 9, y / 1.7 + 5) - .5) * o.fold : 0);
    });
  }
  /** Forma fechada, suave (ou dura), inflada até a altura o.r */
  shape(pts, r, o = {}) {
    let C = pts; if (!o.hard) { C = []; const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n], d = pts[(i + 2) % n]; for (let k = 0; k < 6; k++) { const t = k / 6, u = t * t, v = u * t; C.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * v))); } } }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of C) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const X0 = Math.floor(x0 * 2 + this.ox) - 1, Y0 = Math.floor(y0 * 2 + this.oy) - 1, W = Math.ceil((x1 - x0) * 2) + 4, H = Math.ceil((y1 - y0) * 2) + 4, D = new Float32Array(W * H);
    for (let j = 0; j < H; j++) { const y = (Y0 + j + .5 - this.oy) / 2, xs = []; for (let i = 0, k = C.length - 1; i < C.length; k = i++) { const [ax, ay] = C[i], [bx, by] = C[k]; if ((ay > y) !== (by > y)) xs.push((bx - ax) * (y - ay) / (by - ay) + ax); } xs.sort((a, b) => a - b); for (let s = 0; s + 1 < xs.length; s += 2) for (let i = Math.max(0, Math.ceil(xs[s] * 2 + this.ox - X0 - .5)); i < W && (X0 + i + .5 - this.ox) / 2 < xs[s + 1]; i++) D[j * W + i] = 1e3; }
    const at = (i, j) => i < 0 || j < 0 || i >= W || j >= H ? 0 : D[j * W + i], S = 1.4142;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (D[j * W + i]) D[j * W + i] = Math.min(D[j * W + i], at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + S, at(i + 1, j - 1) + S);
    for (let j = H - 1; j >= 0; j--) for (let i = W - 1; i >= 0; i--) if (D[j * W + i]) D[j * W + i] = Math.min(D[j * W + i], at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + S, at(i - 1, j + 1) + S);
    const Q = (o.r || 5) * 2, h = (i, j) => { const d = Math.min(at(i, j), Q); return Math.sqrt(d * (2 * Q - d)); };
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      if (!D[j * W + i]) continue; const x = (X0 + i + .5 - this.ox) / 2, y = (Y0 + j + .5 - this.oy) / 2; if (o.clip && !o.clip(x, y)) continue; if (typeof r === 'number') { this.set(X0 + i, Y0 + j, r); continue; }
      const gx = (h(i - 1, j) - h(i + 1, j)) * .5 + (h(i - 2, j) - h(i + 2, j)) * .25, gy = (h(i, j - 1) - h(i, j + 1)) * .5 + (h(i, j - 2) - h(i, j + 2)) * .25, m = 1 / Math.hypot(gx, gy, 1.5); let add = o.fold ? (vnoise(x / (o.fx || 1.5) + 20, y / (o.fy || 5) + 7) - .5) * o.fold : 0; if (o.add) add += o.add(x, y);
      this.set(X0 + i, Y0 + j, this.shade(gx * m, gy * m, r, x, y, add, o.rim ?? 1));
    } return this;
  }
  /** Peça separada: linha de contato + sombra sobre as peças de trás */
  part(fn, o = {}) {
    const up = this.L, ub = this.B, w = this.w, h = this.h, lv = this.lv = (this.lv || 0) + 1, pool = Fig.pool[lv] && Fig.pool[lv].length >= w * h ? Fig.pool[lv] : (Fig.pool[lv] = new Uint32Array(Math.max(w * h, 60000)));
    const L = this.L = pool, b = this.B = [1e9, -1, 1e9, -1]; fn(); this.L = up; this.B = ub; this.lv = lv - 1; if (b[1] < 0) return this; const D = up || this.d, line = o.line ?? .6, sh = o.sh ?? .3, dim = o.dim === true ? .42 : o.dim || 0, X0 = Math.max(0, b[0] - 1), X1 = Math.min(w - 1, b[1] + 3), Y0 = Math.max(0, b[2] - 1), Y1 = Math.min(h - 1, b[3] + 4);
    if (sh) for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const i = y * w + x; if (L[i] || !D[i]) continue; if ((y > 2 && x > 1 && L[i - 3 * w - 2]) || (y > 1 && x > 0 && L[i - 2 * w - 1])) D[i] = mixc(D[i], INK, sh); }
    if (line) for (let y = b[2]; y <= b[3]; y++) for (let x = b[0]; x <= b[1]; x++) { const i = y * w + x; if (!L[i]) continue; if (x > 0 && D[i - 1] && !L[i - 1]) D[i - 1] = mixc(D[i - 1], INK, line); if (x < w - 1 && D[i + 1] && !L[i + 1]) D[i + 1] = mixc(D[i + 1], INK, line); if (y > 0 && D[i - w] && !L[i - w]) D[i - w] = mixc(D[i - w], INK, line); if (y < h - 1 && D[i + w] && !L[i + w]) D[i + w] = mixc(D[i + w], INK, line); }
    for (let y = b[2]; y <= b[3]; y++) for (let x = b[0]; x <= b[1]; x++) { const i = y * w + x; if (L[i]) { D[i] = dim ? mixc(L[i], DIMC, dim) : L[i]; L[i] = 0; } }
    if (up) { ub[0] = Math.min(ub[0], b[0]); ub[1] = Math.max(ub[1], b[1]); ub[2] = Math.min(ub[2], b[2]); ub[3] = Math.max(ub[3], b[3]); } return this;
  }
  poly(pts, fn) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return this.each(a, b, c, d, (px, py) => { let k = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) k = !k; } return k ? (typeof fn === 'function' ? fn(px, py) : fn) : 0; }); }
  outline(k = .9) { super.outline(k); return this; }
  blit(o, dx, dy) { for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) { const c = o.d[y * o.w + x]; if (c) this.set(Math.round(x + dx * 2 - o.ox + this.ox), Math.round(y + dy * 2 - o.oy + this.oy), c); } return this; }
  rot(a, w = this.w / 2, h = this.h / 2, ox = w / 2 | 0, oy = h / 2 | 0, cx = 0, cy = 0) { const o = new Fig(w, h, ox, oy), c = Math.cos(-a), s = Math.sin(-a); for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) { const px = (x + .5) / 2 - ox, py = (y + .5) / 2 - oy; o.d[y * o.w + x] = this.g(px * c - py * s + cx, px * s + py * c + cy); } return o; }
}
Fig.pool = [];
