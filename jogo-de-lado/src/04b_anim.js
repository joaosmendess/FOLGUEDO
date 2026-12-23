/* =====================================================================
   MÓDULO 4B — ANIMAÇÃO
   Cada movimento é um clipe: poses-chave com tempo próprio, ligadas por
   curvas, e amostradas em vários quadros. Fitas, capa e cabelo são
   simulados ao longo do clipe, então atrasam e balançam de verdade.
   Medidas: braço = [ombro, cotovelo] em radianos (0 = para baixo,
   PI/2 = para a frente, PI = para cima); pé = [x, y, inclinação].
   ===================================================================== */
const BASE = { x: 0, y: -12.9, l: .04, c: 0, tw: 0, ht: 0, h: 0, hx: 0, hy: 0, a: [2, 0, 0], b: [-2.3, 0, 0], A: [-.16, .3], B: [.22, .4], w: 1.2, bl: 1, r: 0, orb: 0, cup: 0, sk: 0, br: 0 };
const mixv = (a, b, c, d, t, h0, h1, h2) => { // Hermite com tangentes pelo tempo das chaves
  const m1 = h0 ? (c - a) / (h0 + h1) * h1 : 0, m2 = h2 ? (d - b) / (h1 + h2) * h1 : 0, u = t * t, v = u * t; return (2 * v - 3 * u + 1) * b + (v - 2 * u + t) * m1 * .8 + (3 * u - 2 * v) * c + (v - u) * m2 * .8; };
/** Pose no instante t (em tiques) */
function tween(K, t, loop, dur) {
  const n = K.length, at = i => loop ? { k: K[((i % n) + n) % n], t: K[((i % n) + n) % n].t + Math.floor(i / n) * dur } : { k: K[clamp(i, 0, n - 1)], t: K[clamp(i, 0, n - 1)].t }; let i = 0; while (i < n - 1 && K[i + 1].t <= t) i++; if (!loop && i >= n - 1) i = Math.max(0, n - 2);
  const q = [at(i - 1), at(i), at(i + 1), at(i + 2)], h = [q[1].t - q[0].t, q[2].t - q[1].t || 1, q[3].t - q[2].t], u = clamp((t - q[1].t) / h[1], 0, 1), o = {}, g = (j, k) => q[j].k[k] ?? BASE[k];
  for (const k of new Set([...Object.keys(BASE), ...q.flatMap(z => Object.keys(z.k))])) { if (k === 't') continue; const v = [0, 1, 2, 3].map(j => g(j, k)); if (Array.isArray(v[1])) o[k] = v[1].map((_, e) => mixv(v[0][e], v[1][e], v[2][e], v[3][e], u, h[0], h[1], h[2])); else if (typeof v[1] === 'number' && typeof v[2] === 'number') o[k] = mixv(v[0] ?? v[1], v[1], v[2], v[3] ?? v[2], u, h[0], h[1], h[2]); else o[k] = v[1]; }
  return o;
}
const turn2 = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };
/** Esqueleto: devolve as juntas já posicionadas no mundo */
function bones(S, z) {
  const k = S.k || 1, w = S.w || 1, L = (S.L || 6.3) * k, U = (S.al || 1) * 5 * k, hx = z.x; let hy = z.y * k + (z.dy || 0);
  if (S.alto && !z.r && !z.gnd) { const Y = -hy / k; if (Y > 10) hy = -(Y + (Y - 10) * .5) * k; for (const [[fx, fy, an = 0], o] of [[z.a, -.6 + z.ht * .9], [z.b, .9 - z.ht * .9]]) { if (fy < -.25) continue; const q = turn2(-2.1 * k, -1.35 * k, an), dx = fx * k + .9 * k + q[0] - hx - o * k, m = 2 * L - .22; hy = Math.max(hy, fy * k - .55 + q[1] - Math.sqrt(Math.max(1, m * m - dx * dx))); } }
  const up = (d, a) => [Math.sin(a) * d, -Math.cos(a) * d], add = (p, q) => [p[0] + q[0], p[1] + q[1]];
  const ch = add([hx, hy], add(up(6.6 * k + z.br, z.l), [z.c * .4, 0])), nk = add(ch, up(2.3 * k, z.l + z.c * .12)), ta = z.l * .45 + z.h, hd = add(add(nk, up(S.hd ?? 4.1, ta)), [.5 + z.hx, z.hy]);
  const C = (u, v) => add(ch, turn2(u, v, z.l)), sA = C((-1.7 + z.tw * 1.7) * w, -.7 * k), sB = C((1.9 - z.tw * 1.7) * w, -.8 * k), arm = (s, [a, e], m = 1) => { const el = [s[0] + Math.sin(a) * U * m, s[1] + Math.cos(a) * U * m], h = [el[0] + Math.sin(a + e) * U * m, el[1] + Math.cos(a + e) * U * m]; return { s, e: el, h, th: a + e }; };
  const ikarm = (s, h) => { const q = [hx + h[0] * k, hy + h[1] * k], dx = q[0] - s[0], dy = q[1] - s[1], d = Math.hypot(dx, dy), m = Math.min(1, (2 * U - .1) / (d || 1)), H = [s[0] + dx * m, s[1] + dy * m], e = ik(s[0], s[1], H[0], H[1], U, U, h[2] ?? -1); return { s, e, h: H, th: Math.atan2(H[0] - e[0], H[1] - e[1]) }; };
  const leg = (x, [fx, fy, an = 0]) => { const o = [hx + x, hy], an2 = turn2(-2.1 * k, -1.35 * k, an), ball = [fx * k + .9 * k, fy * k - .55]; let ak = add(ball, an2); const dx = ak[0] - o[0], dy = ak[1] - o[1], d = Math.hypot(dx, dy), M = 2 * L - .08; if (d > M) { const n = [o[0] + dx * M / d, o[1] + dy * M / d]; ball[0] += n[0] - ak[0]; ball[1] += n[1] - ak[1]; ak = n; } const kn = ik(o[0], o[1], ak[0], ak[1], L, L, 1); return { o, kn, ak, heel: add(ak, turn2(-.7 * k, .75 * k, an)), toe: add(ball, turn2(1.5 * k, .05, an)) }; };
  const J = { hip: [hx, hy], ch, nk, hd, A: z.HA ? ikarm(sA, z.HA) : arm(sA, z.A, z.am ?? 1), B: z.HB ? ikarm(sB, z.HB) : arm(sB, z.B, z.bm ?? 1), a: leg((-.6 + z.ht * .9) * k, z.a), b: leg((.9 - z.ht * .9) * k, z.b), hr: ta + z.r, tr: z.l + z.r, k, w };
  const all = [J.hip, ch, nk, hd, ...['A', 'B'].flatMap(q => [J[q].s, J[q].e, J[q].h]), ...['a', 'b'].flatMap(q => [J[q].o, J[q].kn, J[q].ak, J[q].heel, J[q].toe])], uniq = [...new Set(all)];
  if (z.r) { const c = [hx + (z.px || 0), hy - (z.py ?? 3.4) * k]; for (const p of uniq) { const q = turn2(p[0] - c[0], p[1] - c[1], z.r); p[0] = c[0] + q[0]; p[1] = c[1] + q[1]; } J.A.th -= z.r; J.B.th -= z.r; }
  if (z.gnd) { let m = -1e9; for (const p of uniq) m = Math.max(m, p[1] + (p === hd ? S.rc || 5.4 : p === J.hip ? 2.4 : p === ch ? 2.8 : .9)); for (const p of uniq) p[1] -= m * z.gnd; }
  return J;
}
/** Desenha a pessoa a partir das juntas. o: {back, mid, head, held, near, far} */
function rig(P, S, z, J, o = {}) {
  const { k, w } = J, sk = S.skin, dk = r => r.map(c => mixc(c, DIMC, .3)), mid2 = (p, q, a = 0, b = 0) => [(p[0] + q[0]) / 2 + a, (p[1] + q[1]) / 2 + b];
  const leg = (g, zz, d) => { const D = r => d ? dk(r) : r, m = split(D(S.bot), S.leg ?? .52, D(S.shin || sk), .92, D(S.shoe), 1), c = mid2(g.kn, g.ak), nx = g.ak[1] - g.kn[1], ny = -(g.ak[0] - g.kn[0]), n = Math.hypot(nx, ny) || 1; return [{ p: curve([[...g.o, 2.4 * w * k, zz], [...mid2(g.o, g.kn), 2.1 * w * k, zz], [...g.kn, 1.6 * w * k, zz + .25], [c[0] - nx / n * .4, c[1] - ny / n * .4, 1.55 * w * k, zz], [...g.ak, 1.1 * k, zz]], 5), m }, { p: curve([[...g.heel, 1.1 * k, zz + .2], [(g.heel[0] + g.toe[0]) / 2, (g.heel[1] + g.toe[1]) / 2 - .25, 1.15 * k, zz + .3], [...g.toe, .95 * k, zz + .2]], 3), m: D(S.shoe) }]; };
  const arm = (g, dim) => { const r = (S.arm || 1) * k; soft(P, [{ p: curve([[...g.s, 1.8 * r, .3], [...mid2(g.s, g.e), 1.5 * r, 1], [...g.e, 1.25 * r, 1.4], [...mid2(g.e, g.h), 1.2 * r, 1.6], [...g.h, 1 * r, 1.8]], 5), m: split(S.top, S.sleeve ?? .38, S.fore || sk, .86, sk, 1), e: .3 }, { p: [[...g.h, 1.4 * r, 2]], m: sk, e: -1 }], { dim }); };
  const at = { ...J, hx: J.hip[0], hy: J.hip[1], T: (u, v) => { const q = turn2(u, v, J.tr); return [J.ch[0] + q[0], J.ch[1] + q[1]]; } }, hd = () => o.head(P, J.hd[0], J.hd[1], { ...z, rot: J.hr }), swap = z.beh > .5;
  if (o.back) o.back(P, at); if (swap) { if (o.held) o.held(P, J.A.h, at); arm(J.A, .22); } arm(J.B, .26); if (o.far) o.far(P, at, J.B.h);
  const [cx, cy] = J.ch, s = Math.sin(J.tr), c = -Math.cos(J.tr), sp = mid2(J.hip, J.ch, -c * z.c * -.5 - .1, 0), bd = [...leg(J.b, -1.6, true), ...leg(J.a, .5), { p: curve([[J.hip[0], J.hip[1], 2.65 * w * k, .4], [...sp, 2.35 * w * k * (S.fem ? .9 : 1), .5], [cx - s * .5, cy - c * .5, 2.8 * w * k, .6], [cx + s * k, cy + c * k, 2.3 * w * k, .4]], 5), m: (t, x, y) => (x - J.hip[0]) * s + (y - J.hip[1]) * c < 1.1 * k ? S.bot : S.top }, { p: [[cx + s * 1.4 * k, cy + c * 1.4 * k, 1.35 * k, .2], [J.nk[0] + (J.hd[0] - J.nk[0]) * .3, J.nk[1] + (J.hd[1] - J.nk[1]) * .3, 1.25 * k, .2]], m: sk }];
  soft(P, bd); if (S.skirt) saia(P, S.skirt, z, J); if (o.mid) o.mid(P, at); if (!z.armOver) hd(); if (!swap) { if (o.held) o.held(P, J.A.h, at); arm(J.A, 0); if (o.near) o.near(P, J.A.h, at); } if (z.armOver) hd(); return at;
}
/** Saia: acompanha joelhos e balança com atraso */
function saia(P, s, z, J) {
  const k = J.k, [x, y] = J.hip, lw = s.w || 4.6, by = Math.min(-1.1, y + s.l * k), n = z.sk || 0, kx = Math.max(J.a.kn[0], J.b.kn[0]) - x, bx = Math.min(J.a.kn[0], J.b.kn[0], J.a.ak[0], J.b.ak[0]) - x, R0 = Math.max(lw, kx + 2.2), L0 = Math.max(lw, -bx + 1.6);
  P.part(() => P.shape([[x - 2.4, y - 2.4], [x + 2.6, y - 2.4], [x + 3.4, y + .4], [x + R0 + n * 1.2, by - .8], [x + R0 * .4 + n, by + .5], [x - L0 * .3 + n * .6, by], [x - L0 - .3 + n * 1.2, by - .1], [x - 3.2, y + .4]], s.r, { r: 3, fold: 2.2, fx: .9, fy: 9, rim: 0 }), { sh: .15, line: .35 }); if (s.trim) for (let i = -L0; i < R0; i += .5) if (P.g(x + i + n, by - 1.2)) P.q(x + i + n, by - 1.2, s.trim[(i * 2 & 1) + 3]);
}
/** Fio simulado (fita, capa): ns nós presos à âncora */
class Fio {
  constructor(n, seg, o = {}) { this.n = n; this.seg = seg; this.o = o; this.p = null; }
  step(ax, ay, wx, wy, t) {
    const o = this.o; if (!this.p) { this.p = []; for (let i = 0; i < this.n; i++) { const x = ax - i * this.seg * .4, y = ay + i * this.seg * .9; this.p.push([x, y, x, y]); } } const p = this.p; for (let i = 1; i < this.n; i++) { const q = p[i], vx = (q[0] - q[2]) * .86, vy = (q[1] - q[3]) * .86; q[2] = q[0]; q[3] = q[1]; q[0] += vx + wx * .1 + Math.sin(t * .13 + i * .8 + (o.ph || 0)) * (.012 + Math.abs(wx) * .035); q[1] += vy + (o.g ?? .1) + wy * .1 + Math.cos(t * .21 + i * .9 + (o.ph || 0)) * Math.abs(wx) * .04; }
    p[0][0] = ax; p[0][1] = ay; for (let r = 0; r < 5; r++) for (let i = 1; i < this.n; i++) { const a = p[i - 1], b = p[i], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1e-3, m = (d - this.seg) / d; if (i === 1) { b[0] -= dx * m; b[1] -= dy * m; } else { a[0] += dx * m * .5; a[1] += dy * m * .5; b[0] -= dx * m * .5; b[1] -= dy * m * .5; } if (b[1] > -.6) b[1] = -.6; }
  }
  get pts() { return this.p.map(q => [q[0], q[1]]); }
}
/** Prepara um clipe: amostra as poses e grava o estado das partes soltas em cada quadro */
function assar(S, C, fios) {
  const dur = C.dur, n = C.n, F = [], pose = t => C.fn ? { ...BASE, ...C.fn(t / dur) } : tween(C.keys, t, C.loop, dur), V = C.v || [0, 0]; const L = fios.map(f => new Fio(f.n, f.seg, f)); let hs = [0, 0, 0, 0], ph = null; const trail = [], warm = C.loop ? Math.max(dur * 3, 70) : 50, step = (z, t) => {
    const J = bones(S, z), v = typeof V === 'function' ? V(clamp(t / dur, 0, 1)) : V; L.forEach((f, i) => { const q = turn2(fios[i].at[0] * (S.k || 1), fios[i].at[1] * (S.k || 1), J.tr); f.step(J.ch[0] + q[0], J.ch[1] + q[1], -v[0], -v[1], t + 1e3); });
    if (!ph) ph = [...J.hd]; const ax = -(J.hd[0] - ph[0]) - v[0] * .22, ay = -(J.hd[1] - ph[1]) - v[1] * .2; ph = [...J.hd]; hs[2] = (hs[2] + (ax * 1.1 - hs[0]) * .28) * .72; hs[3] = (hs[3] + (ay * .9 - hs[1]) * .28) * .72; hs[0] += hs[2]; hs[1] += hs[3]; return J; };
  const sub = Math.max(1, Math.ceil(dur / n)), total = C.loop ? dur : dur; for (let t = -warm; t < 0; t++) step(pose(C.loop ? ((t % dur) + dur) % dur : 0), t); let last = -1;
  for (let i = 0; i < n; i++) { const t = C.loop ? i / n * total : i / Math.max(1, n - 1) * total; for (let q = last + 1; q <= Math.floor(t); q++) step(pose(q), q); last = Math.floor(t); const z = pose(t), J = bones(S, z); z.wind = clamp(-hs[0], -1.6, 1.8); z.hsw = clamp(hs[1], -1, 1.2); if (S.skirt) z.sk += clamp(hs[0] * 1.1, -2, 2); F.push({ z, J, L: L.map(f => f.pts), t }); }
  if (C.fio) for (let i = 0; i < n; i++) { const A = []; for (let q = 0; q <= 10; q++) { const t = Math.max(0, F[i].t - q * C.fio / 10), z = { ...pose(t), livre: 1 }, J = bones(S, z); A.push(ponta(z, J, C.len || 15)); } F[i].T = A; }
  return F;
}
/** Direção da lâmina e pontos da base e da ponta */
const lamina = (z, J, len = 0) => { const th = J.A.th + z.w, d = [Math.sin(th), Math.cos(th)]; if (len && z.y > -99 && J.A.h[1] + d[1] * len * z.bl > .4 && !z.livre) { d[1] = clamp((.4 - J.A.h[1]) / (len * z.bl), -1, 1); d[0] = (d[0] < 0 ? -1 : 1) * Math.sqrt(1 - d[1] * d[1]); } return d; };
const ponta = (z, J, len) => { if (z.bd) { const d = z.bd; return [J.A.h[0], J.A.h[1], d[0] * len, d[1] * len, z.hot || 0]; } const d = lamina(z, J, len); return [J.A.h[0], J.A.h[1], d[0] * len * z.bl, d[1] * len * z.bl, z.hot || 0]; };
/** Rastro do golpe: a área que a lâmina varreu, mais fina e escura para trás */
function rastro(P, T, C = [R.white[4], R.glass[4], R.volt[3], R.volt[2], R.oco[4]]) {
  for (let i = T.length - 2; i >= 0; i--) { const a = T[i], b = T[i + 1], h = Math.min(a[4], 1), f = i / (T.length - 1); if (h < .2) continue; const d = Math.hypot(a[0] + a[2] - b[0] - b[2], a[1] + a[3] - b[1] - b[3]), n = Math.max(2, Math.ceil(d * 3.2)); if (d < .35) continue; for (let q = 0; q < n; q++) { const u = q / n, g = f + u / (T.length - 1), r0 = .45 + g * .55; for (let m = r0; m < 1.26 - g * .1; m += .3 / Math.max(8, Math.hypot(b[2], b[3]))) { const x = lerp(a[0] + a[2] * m, b[0] + b[2] * m, u), y = lerp(a[1] + a[3] * m, b[1] + b[3] * m, u), e = (1.26 - g * .1 - m) / (1.26 - r0 + .001); P.q(x, y, C[clamp(Math.floor(e * 3.2 + g * 2.6), 0, 4)]); } } }
}
