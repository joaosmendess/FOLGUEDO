/* =====================================================================
   MÓDULO 3C — CORPOS FLUIDOS
   Cada corpo é um único campo contínuo: braços, pernas e tronco se fundem
   sem emenda, e a luz corre pela figura inteira de uma vez.
   ===================================================================== */
/** Curva suave por pontos [x,y,raio,z] */
function curve(pts, n = 5) {
  const o = [], L = pts.length, g = i => pts[clamp(i, 0, L - 1)]; for (let i = 0; i < L - 1; i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); for (let k = 0; k < n; k++) { const t = k / n, u = t * t, v = u * t, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * v); o.push([f(0), f(1), lerp(b[2], c[2], t), lerp(b[3] || 0, c[3] || 0, t)]); } } const e = pts[L - 1]; o.push([e[0], e[1], e[2], e[3] || 0]); return o;
}
/** prims: {p:pontos, m:rampa ou t=>rampa, e:t a partir do qual há linha de contato} */
let soft = function (P, prims, o = {}) {
  const K = o.k ?? 1.3; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of prims) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y, r] of q.p) { a = Math.min(a, x - r); b = Math.min(b, y - r); c = Math.max(c, x + r); d = Math.max(d, y + r); } q.b = [a - 1.5, b - 1.5, c + 1.5, d + 1.5]; x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, c); y1 = Math.max(y1, d); }
  const X0 = Math.floor(x0 * 2 + P.ox) - 2, Y0 = Math.floor(y0 * 2 + P.oy) - 2, W = Math.ceil((x1 - x0) * 2) + 5, H = Math.ceil((y1 - y0) * 2) + 5, F = new Float32Array(W * H).fill(-99), M = new Array(W * H), E = new Uint8Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = (X0 + i + .5 - P.ox) / 2, y = (Y0 + j + .5 - P.oy) / 2; let sd = 1e9, sum = 0, hb = -1e9, mb = null, tb = 0, nd = 1e9, nz = 0, nm = null, nt = 0;
    for (const q of prims) {
      const b = q.b; if (x < b[0] || y < b[1] || x > b[2] || y > b[3]) continue; const p = q.p, n = p.length - 1; let s = 1e9, d = 0, r = 1, z = 0, t = 0; if (!n) { d = Math.hypot(x - p[0][0], y - p[0][1]); r = p[0][2]; z = p[0][3] || 0; s = d - r; }
      for (let k = 0; k < n; k++) { const a = p[k], c = p[k + 1], dx = c[0] - a[0], dy = c[1] - a[1], u = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1e-6), 0, 1), qx = x - a[0] - dx * u, qy = y - a[1] - dy * u, R0 = a[2] + (c[2] - a[2]) * u, D = Math.sqrt(qx * qx + qy * qy); if (D - R0 < s) { s = D - R0; d = D; r = R0; z = (a[3] || 0) + ((c[3] || 0) - (a[3] || 0)) * u; t = (k + u) / n; } }
      if (s < nd) { nd = s; nz = z; nm = q; nt = t; } const h0 = Math.max(K - Math.abs(sd - s), 0) / K; sd = Math.min(sd, s) - h0 * h0 * K * .25; if (s < 0) { const h = z + Math.sqrt(Math.max(0, r * r - d * d)); sum += Math.exp(h * 1.7); if (h > hb) { hb = h; mb = q; tb = t; } }
    }
    if (sd >= 0) continue; const k = j * W + i; if (!mb) { mb = nm; tb = nt; F[k] = nz + .1; } else F[k] = Math.log(sum) / 1.7; M[k] = typeof mb.m === 'function' ? mb.m(tb, x, y) : mb.m; E[k] = mb.e !== undefined && tb > mb.e ? 1 : 0;
  }
  const D = P.L || P.d, at = (i, j, c) => { const v = i < 0 || j < 0 || i >= W || j >= H ? -99 : F[j * W + i]; return v < -50 ? c - .9 : v; }, dim = o.dim || 0, put = [];
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { // contato e sombra sobre o que está atrás
    const k = j * W + i; if (!E[k] || F[k] < -50) continue; for (const [a, b, q] of [[-1, 0, .5], [1, 0, .5], [0, -1, .42], [0, 1, .5], [1, 2, .22], [0, 2, .2]]) { const u = i + a, v = j + b; if (u >= 0 && v >= 0 && u < W && v < H && F[v * W + u] > -50) continue; const X = X0 + u, Y = Y0 + v; if (X < 0 || Y < 0 || X >= P.w || Y >= P.h) continue; const n = Y * P.w + X; if (D[n]) put.push([n, q]); }
  }
  const seen = new Map(); for (const [n, q] of put) seen.set(n, Math.max(seen.get(n) || 0, q)); for (const [n, q] of seen) D[n] = mixc(D[n], INK, q);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const k = j * W + i, c = F[k]; if (c < -50) continue; const g = (a, b) => at(i + a, j + b, c), gx = (g(-1, 0) - g(1, 0)) * .5 + (g(-1, -1) - g(1, -1) + g(-1, 1) - g(1, 1)) * .25 + (g(-2, 0) - g(2, 0)) * .2, gy = (g(0, -1) - g(0, 1)) * .5 + (g(-1, -1) - g(-1, 1) + g(1, -1) - g(1, 1)) * .25 + (g(0, -2) - g(0, 2)) * .2, m = 1 / Math.sqrt(gx * gx + gy * gy + 1.1);
    const l = (-gx * .46 - gy * .66) * m + .6 * m, R0 = M[k], n = R0.length, base = n - 3; let q = l > .84 ? base + 1 : l > .3 ? base : l > -.12 ? base - 1 : base - 2; q = clamp(q, 0, n - 1); let col = R0[q]; if (gx * m > .72 && gy * m > -.3 && !dim) col = mixc(R0[Math.min(n - 1, q + 1)], RIMC, .3); P.set(X0 + i, Y0 + j, dim ? mixc(col, DIMC, dim) : col);
  }
  return P;
};
