/* =====================================================================
   MÓDULO 4E — CRIATURAS: movimentos
   O corpo inteiro estica, achata e inclina em torno do chão, e cada
   ataque tem preparo, golpe e volta.
   ===================================================================== */
/** Figura elástica: aplica escala, inclinação e giro às formas antes de desenhar */
class Mola extends Fig {
  molde(z) { const sy = z.sy ?? 1; this.m = [(z.sx ?? (1 / Math.sqrt(sy))), sy, z.sh || 0, z.dy || 0, z.dx || 0, z.rr || 0, z.pr ?? 8]; return this; }
  F(x, y) { const m = this.m; if (!m) return [x, y]; let X = x * m[0] - y * m[2], Y = y * m[1]; if (m[5]) { const c = Math.cos(m[5]), s = Math.sin(m[5]), v = Y + m[6]; [X, Y] = [X * c - v * s, X * s + v * c - m[6]]; } return [X + m[4], Y + m[3]]; }
  I(x, y) { const m = this.m; if (!m) return [x, y]; let X = x - m[4], Y = y - m[3]; if (m[5]) { const c = Math.cos(-m[5]), s = Math.sin(-m[5]), v = Y + m[6]; [X, Y] = [X * c - v * s, X * s + v * c - m[6]]; } Y /= m[1]; return [(X + Y * m[1] * 0 + Y * m[2]) / m[0], Y]; }
  fora(fn) { const m = this.m; this.m = null; fn(); this.m = m; return this; }
  q(x, y, c) { const p = this.F(x, y); return super.q(p[0], p[1], c); }
  g(x, y) { const p = this.F(x, y); return super.g(p[0], p[1]); }
  ball(x, y, a, b, r, clip) { if (!this.m) return super.ball(x, y, a, b, r, clip); const p = this.F(x, y), cl = clip && ((i, j) => { const q = this.I(i, j); return clip(q[0], q[1]); }); return this.fora(() => super.ball(p[0], p[1], a * this.k0(0), b * this.k0(1), r, cl)); }
  k0(i) { return this.mm ? this.mm[i] : 1; }
  tube(pts, r, o) { if (!this.m) return super.tube(pts, r, o); const P = pts.map(([x, y, q]) => [...this.F(x, y), q]); return this.fora(() => super.tube(P, r, o)); }
  shape(pts, r, o = {}) { if (!this.m) return super.shape(pts, r, o); const P = pts.map(([x, y]) => this.F(x, y)); return this.fora(() => super.shape(P, r, o)); }
  poly(pts, fn) { if (!this.m) return super.poly(pts, fn); const P = pts.map(([x, y]) => this.F(x, y)), I = this.m && ((x, y) => this.I2(x, y)), m = this.m, f = typeof fn === 'function' ? (x, y) => { const s = this.m; this.m = m; const q = this.I(x, y); this.m = s; return fn(q[0], q[1]); } : fn; return this.fora(() => super.poly(P, f)); }
  line(a, b, c, d, k) { if (!this.m) return super.line(a, b, c, d, k); const p = this.F(a, b), q = this.F(c, d); return this.fora(() => super.line(p[0], p[1], q[0], q[1], k)); }
  rect(x, y, w, h, c) { if (!this.m) return super.rect(x, y, w, h, c); const p = this.F(x + w / 2, y + h / 2); return this.fora(() => super.rect(p[0] - w / 2, p[1] - h / 2, w, h, c)); }
  box(x, y, w, h, c) { if (!this.m) return super.box(x, y, w, h, c); const p = this.F(x + w / 2, y + h / 2); return this.fora(() => super.box(p[0] - w / 2, p[1] - h / 2, w, h, c)); }
}
{ const s0 = soft; soft = function (P, prims, o) { if (!P.m) return s0(P, prims, o); const Q = prims.map(q => ({ ...q, p: q.p.map(a => { const b = P.F(a[0], a[1]); return [b[0], b[1], a[2], a[3]]; }), m: typeof q.m === 'function' ? (t, x, y) => { const b = P.I(x, y); return q.m(t, b[0], b[1]); } : q.m })); return s0(P, Q, o); }; }
const Z0 = { t: null, reach: 0, up: 0, duck: 0, lean: 0, bob: 0, s: 0, thr: 9, arms: 0, guard: 0, sy: 1, sh: 0, dy: 0, dx: 0, rr: 0, tonto: 0, mood: 'ok' };
const kz = (K, t) => { let i = 0; while (i < K.length - 2 && K[i + 1].t <= t) i++; const a = K[i], b = K[i + 1], q = [K[Math.max(0, i - 1)], a, b, K[Math.min(K.length - 1, i + 2)]], u = clamp((t - a.t) / (b.t - a.t), 0, 1), o = { ...Z0 }; for (const k of Object.keys(Z0)) { const v = q.map(e => e[k] ?? Z0[k]); o[k] = typeof v[1] === 'number' && typeof v[2] === 'number' ? mixv(...v, u, a.t - q[0].t, b.t - a.t, q[3].t - b.t) : v[1]; } if (o.thr > 2.2) o.thr = 9; o.t = null; if (o.arms < .5) o.arms = 0; return o; };
const tiro = (o, R0 = 1) => [{ t: 0, reach: .55, ...o }, { t: 3, reach: .2, lean: -1, sy: .93, sh: -.05, ...o }, { t: 5, reach: 1.3, lean: 1.6, sy: 1.06, sh: .12, ...o }, { t: 9, reach: .85, lean: .4, sy: .98, sh: -.03, ...o }, { t: 16, reach: .55, ...o }];
const corre = (u, o = {}) => ({ ...Z0, t: u * TAU, lean: 1.3, sy: 1 + Math.abs(Math.sin(u * TAU)) * .07 - .035, sh: .05 + S1(u * 2) * .03, bob: S1(u * 2) * .5, ...o });
/** n quadros, dur em tiques; fn(u) contínua ou k = poses-chave */
const BICHO = {
  idle: { n: 12, dur: 60, loop: 1, fn: u => ({ ...Z0, bob: .5 + S1(u) * .5, sy: 1 + S1(u) * .03, sh: S1(u - .15) * .025, up: S1(u) > .9 ? .2 : 0 }) },
  run: { n: 12, dur: 20, loop: 1, fn: u => corre(u) },
  aim: { n: 10, dur: 40, loop: 1, fn: u => ({ ...Z0, reach: .55 + S1(u) * .05, bob: S1(u) * .5, sy: 1 + S1(u) * .025 }) },
  fire: { n: 8, dur: 16, k: tiro({}) }, up: { n: 8, dur: 16, k: tiro({ up: 1 }) }, kneel: { n: 8, dur: 40, loop: 1, fn: u => ({ ...Z0, duck: .5, reach: .5, bob: S1(u) * .5 }) }, kfire: { n: 8, dur: 16, k: tiro({ duck: .5 }) },
  guard: { n: 12, dur: 48, loop: 1, fn: u => ({ ...Z0, t: u * TAU, guard: 1, bob: S1(u * 2) * .4, sh: S1(u * 2) * .02 }) },
  stab: { n: 12, dur: 40, k: [{ t: 0 }, { t: 9, s: -2.4, lean: -1.6, sy: .84, sh: -.1, reach: -.6, guard: 1 }, { t: 17, s: -3, lean: -2, sy: .82, sh: -.13, reach: -.8, guard: 1 }, { t: 19.5, s: 6.6, lean: 3.6, sy: .94, sh: .24, reach: 1.5, dy: -1.6, guard: 1 }, { t: 24, s: 5, lean: 3, sy: .9, sh: .16, reach: 1.3, guard: 1 }, { t: 32, s: 1, lean: 1, sy: 1.04, reach: .4 }, { t: 40 }] },
  throw: { n: 14, dur: 42, k: [{ t: 0, thr: 0 }, { t: 9, thr: 0, lean: -.6, sy: .9, sh: -.06 }, { t: 20, thr: 1, lean: -1.8, sy: .92, sh: -.14 }, { t: 25, thr: 1, lean: -1.4, sy: 1.08, sh: -.1 }, { t: 28, thr: 2, lean: 2, sy: 1.02, sh: .16 }, { t: 33, thr: 2, lean: 1.4, sy: .94, sh: .1 }, { t: 42, thr: 2, lean: 0 }] },
  scared: { n: 8, dur: 16, loop: 1, fn: u => ({ ...Z0, mood: 'scared', arms: 1, bob: S1(u) * 1.2, sy: 1.08 + S1(u * 2) * .04, sh: -.06 + S1(u * 4) * .03 }) },
  flee: { n: 12, dur: 18, loop: 1, fn: u => corre(u, { mood: 'scared', arms: 1, lean: 1.8, sh: .1 + S1(u) * .05 }) },
  laugh: { n: 10, dur: 30, loop: 1, fn: u => ({ ...Z0, mood: 'joy', bob: Math.abs(S1(u)) * 1.6, lean: -1 - Math.abs(S1(u)) * .6, sy: .97 + Math.abs(S1(u * 1)) * .08, sh: -.08 + S1(u) * .03 }) },
  duck: { n: 10, dur: 70, loop: 1, fn: u => ({ ...Z0, duck: 1 - Math.pow(Math.max(0, S1(u)), 3) * .25, bob: S1(u) * .3, sy: 1 + S1(u) * .02 }) },
  trip: { n: 12, dur: 48, loop: 1, fn: u => ({ ...Z0, duck: .7, mood: 'scared', arms: 0, lean: S1(u) * 1.2, sh: S1(u) * .13, sy: .9 + C1(u * 2) * .03, tonto: 1 + u }) },
  dor: { n: 6, dur: 12, k: [{ t: 0, mood: 'scared', lean: -2.4, sh: -.26, sy: .92, dy: 0 }, { t: 3, mood: 'scared', lean: -2.8, sh: -.3, sy: .84, dx: -1 }, { t: 7, mood: 'scared', lean: -.6, sh: .06, sy: 1.08 }, { t: 12, mood: 'ok' }] },
  morte: { n: 9, dur: 27, k: [{ t: 0, mood: 'scared', arms: 1, lean: -2, sh: -.2, sy: 1.1 }, { t: 6, mood: 'scared', arms: 1, rr: -.5, dy: -5, dx: -3, sy: 1.12 }, { t: 14, mood: 'scared', arms: 0, rr: -1.2, dy: -2, dx: -7, sy: 1 }, { t: 18, mood: 'joy', arms: 0, rr: -1.45, dy: 1, dx: -8, sy: .9 }, { t: 27, mood: 'joy', arms: 0, rr: -1.5, dy: 2, dx: -8, sy: .8 }] }
};
BICHO.burn = BICHO.flee;
Object.assign(Trooper, {
  clip: BICHO, em(tp, a, t) { const C = BICHO[a]; return this.get(tp, a, Math.floor(t / C.dur * C.n)); },
  pose(a, f) { const C = BICHO[a] || BICHO.idle; return C.fn ? C.fn(f / C.n) : kz(C.k, f / Math.max(1, C.n - 1) * C.dur); },
  build(type, a, f) {
    const P = new Mola(100, 84, 50, 72), z = this.pose(a, f); if (a === 'morte' && (type === 'runner' || type === 'shield')) { z.rr *= -.12; z.sy = clamp(1.1 - f * .08, .45, 1.1); z.dy = Math.min(0, z.dy); } P.mm = [clamp(1 / Math.sqrt(z.sy), .8, 1.25), clamp(z.sy, .6, 1.2)]; P.molde(z); this[type](P, z); P.m = null; if (z.tonto) for (let i = 0; i < 3; i++) { const b = (z.tonto + i / 3) * TAU, y = -TALTO[type] - 5 + Math.sin(b) * 1.8; P.part(() => starArt(P, Math.cos(b) * 7 + z.lean, y, 1.7, R.yellow), { sh: 0, line: .3 }); } if (a === 'morte') { let b = 0; for (let i = P.d.length - 1; i >= 0; i--) if (P.d[i]) { b = Math.floor(i / P.w); break; } const u = b - P.oy; if (u > 0) { P.d.copyWithin(0, u * P.w); P.d.fill(0, P.d.length - u * P.w); } } if (a === 'burn') P.recolor(c => mixc(c, R.fire[3], .5)); return P.outline(.78);
  },
  get(type, a, f = 0) { const C = BICHO[a] || BICHO.idle; f = C.loop ? ((f % C.n) + C.n) % C.n : clamp(f, 0, C.n - 1); return spr(`t:${type}:${a}:${f}`, () => this.build(type, a, f)); }
});
const TALTO = { soldier: 21, runner: 14, grenadier: 30, gunner: 27, sniper: 22, shield: 21 };
/* ---------- VISAGEM ---------- */
const VULTO = {
  idle: { n: 12, dur: 60, loop: 1, fn: u => ({ L: S1(u) * .6, h1: [7, -13 + S1(u)], h2: [9, -19 - S1(u)], a0: .8 }) },
  run: { n: 12, dur: 36, loop: 1, fn: u => ({ L: 5 + S1(u) * .6, h1: [9.6, -13 + S1(u) * 1.6], h2: [11, -19 - S1(u) * 1.6], a0: .5 }) },
  leap: { n: 8, dur: 30, loop: 1, fn: u => ({ L: 3, h1: [4 + S1(u), -27 + C1(u)], h2: [8 + S1(u), -30 - C1(u)], a0: -1.2 }) },
  slash: { n: 14, dur: 41, k: [{ t: 0, L: 0, h1: [7, -13], h2: [9, -19], a0: .8 }, { t: 9, L: -2.4, h1: [-8, -30], h2: [5, -16], a0: -2.4 }, { t: 17, L: -3.4, h1: [-10, -31], h2: [4, -14], a0: -2.7 }, { t: 20, L: 7, h1: [15, -22], h2: [2, -14], a0: -.4, g: 1 }, { t: 24, L: 8.4, h1: [13, -8], h2: [0, -13], a0: 1.1, g: 1 }, { t: 32, L: 5, h1: [8, -7], h2: [6, -15], a0: 1.3 }, { t: 41, L: 0, h1: [7, -13], h2: [9, -19], a0: .8 }] },
  shoot: { n: 8, dur: 26, loop: 1, fn: u => ({ L: 1 - Math.max(0, S1(u)) * 1.6, h1: [12 + S1(u) * 1.2, -20], h2: [9 + S1(u), -17], a0: 0, orb: 2.6 + S1(u) }) },
  aberto: { n: 12, dur: 60, loop: 1, fn: u => ({ L: 6 + S1(u) * 1.6, h1: [9, -5 + S1(u) * .6], h2: [11, -7], a0: 1.5, baixo: 6 }) }
};
Object.assign(Specter, {
  clip: VULTO, em(a, t) { const C = VULTO[a]; return this.get(a, Math.floor(t / C.dur * C.n)); },
  pose(a, t) { const C = VULTO[a]; if (C.fn) return C.fn(t / C.dur); let i = 0; while (i < C.k.length - 2 && C.k[i + 1].t <= t) i++; const K = C.k, q = [K[Math.max(0, i - 1)], K[i], K[i + 1], K[Math.min(K.length - 1, i + 2)]], u = clamp((t - q[1].t) / (q[2].t - q[1].t), 0, 1), M = f => mixv(...q.map(f), u, q[1].t - q[0].t, q[2].t - q[1].t, q[3].t - q[2].t); return { L: M(e => e.L), a0: M(e => e.a0), h1: [M(e => e.h1[0]), M(e => e.h1[1])], h2: [M(e => e.h2[0]), M(e => e.h2[1])], g: q[1].g }; },
  get(anim, f = 0) {
    const Cl = VULTO[anim]; f = Cl.loop ? ((f % Cl.n) + Cl.n) % Cl.n : clamp(f, 0, Cl.n - 1); return spr(`vs:${anim}:${f}`, () => {
      const T0 = Cl.loop ? f / Cl.n * Cl.dur : f / (Cl.n - 1) * Cl.dur, z = this.pose(anim, T0), P = new Fig(104, 84, 50, 74), C = R.breu, t = f / Cl.n * TAU, { L, h1, h2, a0 } = z, bx = z.baixo || 0, b = Math.sin(t) * .8 + bx, hd = [L + .6 + bx * .3, -27 + b + bx * .4], tail = [], vento = anim === 'run' ? 7 : anim === 'leap' ? 3 : Math.max(0, L) * .7;
      for (let i = 0; i < 5; i++) { const u = i / 4, x = -6 + u * 11; tail.push({ p: curve([[L * .5 + x * .4, -14 + b, 3, .3], [x * .8 - L * .4 - vento * .3, -8 + bx * .3, 2.4, .3], [x - vento * 1.2 + Math.sin(t + i * 1.6) * 1.8, -2.6 + Math.cos(t + i * 1.3) * 1.5 - (i & 1) * 1.6, .5, .2]], 5), m: C }); }
      const arm = (x, y, H, dim, g) => { const w = Math.sin(t + x) * .8; soft(P, [{ p: curve([[x, y, 2.2, .5], [(x + H[0]) / 2 - .6, (y + H[1]) / 2 + 2, 2.6, 1.1], [H[0], H[1], 1.9, 1.5]], 6), m: C, e: .2 }, { p: curve([[(x + H[0]) / 2, (y + H[1]) / 2 + 2, 2, .8], [(x + H[0]) / 2 - .4 - vento * .4 + w, (y + H[1]) / 2 + 6, .5, .8]], 4), m: C }], { dim }); soft(P, [-.5, 0, .5].map(o => ({ p: curve([[H[0], H[1], 1, 1.8], [H[0] + Math.cos(g + o) * 3, H[1] + Math.sin(g + o) * 3, .75, 1.8], [H[0] + Math.cos(g + o * .5) * 6, H[1] + Math.sin(g + o * .5) * 6, .25, 1.8]], 4), m: R.bone, e: .1 })), { dim, k: .4 }); };
      arm(L + 2, -20 + b, h2, .32, anim === 'slash' ? .8 : a0); soft(P, [...tail, { p: curve([[L * .5, -12 + b, 4.2, .5], [L * .8, -18 + b, 3.6, .6], [L + bx * .2, -22 + b * 1.2, 2.6, .5]], 5), m: C }, { p: curve([[hd[0] - 5.4 - vento * .4, hd[1] + 2.4 + Math.sin(t) * .5, .8], [hd[0] - 3, hd[1] - 1.6, 2.8], [hd[0], hd[1] - 1, 4.8, .8]], 5), m: C }]); P.ball(hd[0] + 1.4, hd[1] + .2, 3.4, 3.8, C[0]); P.part(() => P.shape([[hd[0] - .6, hd[1] - 2.4], [hd[0] + 2.4, hd[1] - 3], [hd[0] + 4.6, hd[1] - 1], [hd[0] + 3.8, hd[1] + 2], [hd[0] + 2, hd[1] + 3.4], [hd[0], hd[1] + 1.4]], R.bone, { r: 2 }), { sh: 0, line: 0 }); for (const a of [.9, 3.2]) { P.ball(hd[0] + a, hd[1] - .3, 1, 1.3, INK); P.ball(hd[0] + a, hd[1] - .2, .5, .7, R.volt[4]); P.line(hd[0] + a, hd[1] + 1.1, hd[0] + a, hd[1] + 2.2, R.volt[3]); }
      for (let i = 0; i < 7; i++) { const x = -5 + hash2(i, 3) * 10 + L * .4, y = -6 - hash2(i, 5) * 14; if (P.g(x, y)) P.q(x, y, (i + f) % 3 ? C[5] : R.volt[4]); } arm(L - 2, -19 + b, h1, 0, a0); if (z.orb) { const r = z.orb; P.ball(h1[0] + 6, h1[1], r, r, R.volt.slice(1)); P.ball(h1[0] + 6, h1[1], r * .45, r * .45, R.white[4]); } P.outline(.7);
      if (z.g) for (const o of [-3, 0, 3]) { const A = []; for (let q = 0; q <= 8; q++) { const e = this.pose(anim, Math.max(17, T0 - q * .55)); A.push([e.h1[0], e.h1[1] + o, Math.cos(e.a0) * 7, Math.sin(e.a0) * 7]); } for (let q = 0; q < 8; q++) for (let m = 0; m < 16; m++) { const u = m / 16, x = lerp(A[q][0] + A[q][2], A[q + 1][0] + A[q + 1][2], u), y = lerp(A[q][1] + A[q][3], A[q + 1][1] + A[q + 1][3], u), w = 1.3 - (q + u) * .15; for (let e = 0; e < w; e += .5) if (!P.g(x + e, y)) P.q(x + e, y, [R.white[4], R.volt[4], R.volt[3], R.volt[2]][Math.min(3, (q + u) / 2 | 0)]); } } return P;
    });
  }
});
/* ---------- MORCEGO: bate a asa com peso ---------- */
DroneArt = f => { const N = 10; f = ((f % N) + N) % N; return spr(`drn:${f}`, () => {
  const P = new Fig(64, 52, 32, 26), p = f / N, w = -Math.cos(p * TAU) * 7.4, d = -Math.cos((p - .13) * TAU) * 8.6, by = Math.cos(p * TAU) * -1.3; for (const s of [1, -1]) { P.part(() => P.shape([[s * 2, -2 + by], [s * 7, -5.4 + w * .55 + by], [s * 12.6, -4 + w + by], [s * (16 - Math.abs(d) * .25), 1 + d + by], [s * 11.6, 1.4 + (w + d) * .3 + by], [s * 10, 4.6 + w * .5 + by], [s * 7, 1.6 + w * .15 + by], [s * 4.8, 5 + w * .1 + by], [s * 2, 3 + by]], R.oco, { r: 2, fold: 1.4 }), { dim: s > 0 ? .25 : 0, sh: .2, line: .4 }); P.line(s * 3, -1.4 + by, s * 7, -4.4 + w * .55 + by, R.oco[4]); P.line(s * 7, -4.4 + w * .55 + by, s * 12.6, -3 + w + by, R.oco[4]); }
  soft(P, [{ p: [[0, 1.6 + by, 3.4, .4], [.6, -1.6 + by, 3.6, .6]], m: R.breu }, { p: curve([[-1.6, -4 + by, 1.4], [-2.8, -7.6 + by * 1.6, .4]], 3), m: R.breu }, { p: curve([[2.6, -4 + by, 1.4], [3.4, -7.6 + by * 1.6, .4]], 3), m: R.breu }, { p: [[-1.4, 4.4 + by, .7], [-1.8, 6 + by * .5, .4]], m: R.breu }, { p: [[1.4, 4.4 + by, .7], [1.4, 6 + by * .5, .4]], m: R.breu }]); glowEye(P, 0, -1.8 + by, 1, R.fire.slice(1)); glowEye(P, 2.8, -1.8 + by, .85, R.fire.slice(1)); P.q(.8, .6 + by, R.white[4]); P.q(2.4, .6 + by, R.white[4]); return P.outline(.76); }); };
/** Criatura desabando antes de sumir */
class Cai { constructor(e, dir) { Object.assign(this, { cx: e.cx, by: e.by, type: e.type, f: dir ? -dir : e.f, t: 0, x: e.x, y: e.y, w: e.w, h: e.h, enfeite: 1 }); } update() { if (++this.t > 34) this.dead = true; } draw(g, cx, cy) { g.globalAlpha = Math.min(1, (36 - this.t) / 12); Trooper.get(this.type, 'morte', Math.floor(this.t / 3)).draw(g, this.cx - cx, this.by - cy, this.f < 0, this.t < 3); g.globalAlpha = 1; } }
