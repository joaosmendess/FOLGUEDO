/* =====================================================================
   MÓDULO 22b — CABEÇA: rosto com queixo, olhos que piscam, cachos e faixa
   ===================================================================== */
/** Superfície fechada em volta: fn(a, b) → ponto; a dá a volta, b vai de cima (0) a baixo (1). A normal sai da própria forma */
function forma(m, N, K, fn, mt, o = {}) {
  const e = .012, no = (a, b) => { const B = clamp(b, .02, .98), n = V3.nor(V3.cr(V3.sub(fn(a, B + e), fn(a, B - e)), V3.sub(fn(a + e, B), fn(a - e, B)))); return o.vira ? V3.mul(n, -1) : n; }, M = typeof mt === 'function' ? mt : () => mt;
  for (let j = 0; j < K; j++) for (let i = 0; i < N; i++) { const a = i / N, b = j / K, c = (i + 1) / N, d = (j + 1) / K, t = M((a + c) / 2, (b + d) / 2); if (t < 0) continue; for (const [u, v] of [[a, b], [c, d], [c, b], [a, b], [a, d], [c, d]]) m.vt(fn(u, v), no(u, v), t); }
}
const OLHO = 22, TUFO = 23, RC = .188;
/** Ponto da pele do rosto, do centro da cabeça. x: lado, y: altura, volta z */
function pele3(a, b, k = 1) {
  const A = a * TAU, B = b * Math.PI, s = Math.sin(B); let x = Math.sin(A) * s, y = Math.cos(B), z = Math.cos(A) * s; const f = Math.max(0, z), ba = Math.max(0, -y);
  x *= 1 - .34 * ba ** 1.6 - .05 * f; if (z < 0) z *= 1 - .16 * ba; else z = z * (1 - .05 * ba) + .07 * ba * f; y *= y < 0 ? 1.04 + .1 * f : 1;
  return [x * RC * .93 * k, y * RC * 1.06 * k, z * RC * .97 * k];
}
/** Profundidade do rosto num ponto de frente */
function frente(x, y) { let m = 0, d = 9; for (let i = -9; i <= 9; i++) for (let j = 4; j < 28; j++) { const p = pele3(i / 48, j / 30), q = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (q < d) { d = q; m = p[2]; } } return m; }
/** Risco chato colado no rosto: do ponto a ao b, com grossura e altura da pele */
function risco(m, h, a, b, g, t, z = .006, gb = g) { const P = (x, y, k) => V3.add(h, [x, y, frente(x, y) + k]), d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]) || 1, n = [-d[1] / l, d[0] / l]; const A = P(a[0] - n[0] * g, a[1] - n[1] * g, z), B = P(b[0] - n[0] * gb, b[1] - n[1] * gb, z), C = P(b[0] + n[0] * gb, b[1] + n[1] * gb, z), D = P(a[0] + n[0] * g, a[1] + n[1] * g, z); m.quad(A, B, C, D, t); m.quad(D, C, B, A, t); }
/** O rosto pega luz como o braço: normal puxada para cima e sem a sombra dura do cabelo */
function clareia(m, de) { for (let i = de; i < m.n; i++) { const o = i * 11, v = m.v, f = clamp(v[o + 5] * 1.4, 0, 1) * .3, n = V3.nor([v[o + 3] - f * .12, v[o + 4] + f, v[o + 5]]); v[o + 3] = n[0]; v[o + 4] = n[1]; v[o + 5] = n[2]; v[o + 7] = -.004; } }
function rosto(m, h, c) {
  const pele = T_(c.pele || 'pele'), som = T_(c.pele === 'peleE' ? 'cabelo' : 'peleE'), pelo = T_(c.barba || c.sobr || c.cab || (c.cabelo === 'crespo' ? 'cacho' : 'cabelo')), fem = c.fem; m.osso(CAB);
  { const n0 = m.n; forma(m, 14, 10, (a, b) => V3.add(h, pele3(a, b)), pele); clareia(m, n0); }
  // nariz
  const n1 = m.n, zN = frente(0, -.03); m.tubo([{ p: V3.add(h, [0, .022, zN - .012]), r: .011, m: pele }, { p: V3.add(h, [0, -.022, zN + .012]), r: .02, ey: 1, m: pele }, { p: V3.add(h, [0, -.042, zN + .008]), r: .025, m: pele }], 6); for (const s of [-1, 1]) m.bola(V3.add(h, [s * .02, -.04, zN + .003]), [.014, .012, .015], pele, { n: 5, k: 3 });
  clareia(m, n1);
  // orelhas
  for (const s of [-1, 1]) { m.bola(V3.add(h, [s * RC * .92, -.012, -.012]), [.02, .045, .032], pele, { n: 6, k: 4 }); m.bola(V3.add(h, [s * RC * 1.0, -.01, -.006]), [.01, .026, .016], som, { n: 5, k: 3 }); }
  if (c.brinco) m.bola(V3.add(h, [RC * .99, -.058, .002]), .015, T_('ouro'), { n: 5, k: 3 });
  // olhos: branco, íris e cílio no osso que pisca
  m.osso(OLHO); for (const s of [-1, 1]) { const x = s * .068, y = .004; risco(m, h, [x - s * .034, y], [x + s * .036, y + .003], .028, T_('olhoB'), .007, .024); risco(m, h, [x - s * .02, y - .001], [x + s * .014, y - .001], .027, T_('tinta'), .011); risco(m, h, [x - s * .038, y + .029], [x + s * .044, y + .028], fem ? .0085 : .0065, T_('tinta'), .012, fem ? .012 : .0075); }
  // sobrancelhas e boca
  m.osso(CAB); for (const s of [-1, 1]) risco(m, h, [s * .03, c.firme ? .051 : .062], [s * .11, c.firme ? .063 : .055], fem ? .006 : .0095, pelo, .012, fem ? .005 : .0065);
  risco(m, h, [-.034, -.096], [.036, -.093], .0055, som, .006); risco(m, h, [-.02, -.112], [.02, -.112], .006, T_(c.pele === 'peleE' ? 'pele' : 'peleC'), .004);
}
/** Couro cabeludo: cobre de cima até a linha do cabelo. li(a) = altura da linha em cada volta */
function couro(m, h, t, k, li) { forma(m, 18, 9, (a, b) => { const A = ((a % 1) + 1) % 1, p = pele3(a, lerp(0, li(A), b), k); return V3.add(h, p); }, t); }
const linha = (fr, la, nu) => a => { const c = Math.cos(a * TAU), s = Math.abs(Math.sin(a * TAU)); return c > 0 ? lerp(la, fr, macio(clamp((c - .25) / .4, 0, 1))) : lerp(la, nu, macio(clamp(-c * 1.4, 0, 1))); };
/** Um cacho: gominho torto, com o osso do topo para balançar */
function cacho(m, p, r, t, w, s) { m.osso(TUFO, CAB, w).bola(p, [r, r * .92, r], t, { n: 6, k: 4, jit: .3, s: s * 3 }); }
/** Cabelo do Caio: lado raspado, cachos altos e a franja caindo de um lado */
function cachos(m, h) {
  const E = T_('cacho'), L = T_('cachoL'); m.osso(CAB); couro(m, h, T_('raspado'), 1.025, linha(.3, .52, .66)); couro(m, h, E, 1.06, linha(.27, .34, .46));
  const P = []; for (let i = 0; i < 24; i++) { const u = (i + .5) / 24, el = Math.acos(1 - u * .66), az = i * 2.39996, r = .046 + hash2(i, 3) * .02, x = Math.sin(el) * Math.sin(az), y = Math.cos(el), z = Math.sin(el) * Math.cos(az) - .06; if (z > .5 && y < .72) continue; const k = 1 + hash2(i, 9) * .09; P.push([[x * RC * k * .96, y * RC * 1.1 * k + .012 + Math.max(0, z) * .035, z * RC * k], r, i]); }
  P.forEach(([p, r, i]) => cacho(m, V3.add(h, p), r, hash2(i, 5) > .74 && p[1] > .1 ? L : E, .35 + .65 * clamp(p[1] / .2, 0, 1), i));
  [[-.082, .158, .098, .038, 0], [-.036, .182, .11, .044, 0], [.018, .19, .116, .047, 1], [.068, .176, .108, .045, 0], [.104, .146, .09, .036, 0], [.074, .14, .142, .026, 1], [.096, .112, .15, .019, 0]].forEach(([x, y, z, r, l], i) => cacho(m, V3.add(h, [x, y, z]), r, l ? L : E, .9, 40 + i));
}
/** Cabelos dos moradores e o lenço */
function curtinho(m, h, t) { m.osso(CAB); couro(m, h, t, 1.05, linha(.31, .5, .64)); for (let i = 0; i < 30; i++) { const u = (i + .5) / 30, el = Math.acos(1 - u * .7), az = i * 2.39996, z = Math.sin(el) * Math.cos(az); if (z > .66 && Math.cos(el) < .66) continue; m.osso(CAB).bola(V3.add(h, [Math.sin(el) * Math.sin(az) * RC * .97, Math.cos(el) * RC * 1.09, z * RC - .008]), .036 + hash2(i, 4) * .01, t, { n: 5, k: 3, jit: .25, s: i }); } }
function coque3(m, h, t) { m.osso(CAB); couro(m, h, t, 1.075, linha(.29, .5, .68)); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = i ? .052 : 0; cacho(m, V3.add(h, [Math.cos(a) * r, .235 + (i % 3) * .026, -.075 + Math.sin(a) * r]), .05, t, .5, i); } for (const s of [-1, 1]) for (let k = 0; k < 2; k++) cacho(m, V3.add(h, [s * (RC * .93 - k * .004), .045 - k * .05, .07 - k * .01]), .019 - k * .003, t, .4, 9 + k); }
function lenco3(m, h, t) { m.osso(CAB); couro(m, h, t, 1.11, linha(.29, .56, .72)); m.bola(V3.add(h, [0, -.03, -.19]), [.05, .045, .04], t, { n: 6, k: 4 }); for (const s of [-1, 1]) m.tubo([{ p: V3.add(h, [s * .015, -.04, -.2]), r: .024, m: t }, { p: V3.add(h, [s * .06, -.12, -.215]), r: .03, m: t, o: [CAB, E3, .6] }], 5); }
/** Faixa na testa, um pouco mais baixa atrás, com o nó */
function faixa3(m, h, t, k = 1.075, y0 = .082, y1 = .03) {
  m.osso(CAB); const N = 16, P = (i, d, q) => { const a = i / N * TAU, y = lerp(y1, y0, .5 + .5 * Math.cos(a)) + d, s = Math.sqrt(Math.max(.1, 1 - (y / (RC * 1.06)) ** 2)); return V3.add(h, [Math.sin(a) * RC * .93 * k * q * s, y, Math.cos(a) * RC * .97 * k * q * s]); };
  for (let i = 0; i < N; i++) { const L = [[-.021, .97], [-.015, 1.02], [.015, 1.02], [.021, .97]]; for (let j = 0; j < 3; j++) m.quad(P(i, ...L[j]), P(i + 1, ...L[j]), P(i + 1, ...L[j + 1]), P(i, ...L[j + 1]), t); }
  m.bola(V3.add(h, [0, y1, -RC * 1.05]), [.034, .026, .024], t, { n: 6, k: 4 });
}
/** Pálpebra e cabelo solto: dois ossos a mais, presos na cabeça */
const Rosto = {
  passo(b, dt) {
    if (dt > 0) { b.pis = (b.pis ?? rnd(.5, 4)) - dt; if (b.pis < -.13) b.pis = rnd(1.6, 5.2) * (Math.random() < .16 ? .06 : 1); const q = b.dorme || /^(morre|morto|deitado)/.test(b.nome || '') ? .1 : b.pis < 0 ? .12 : 1; b.olho = lerp(b.olho ?? 1, q, 1 - Math.exp(-dt * 38)); }
    const M = b.M[CAB], c = Math.cos(b.g), s = Math.sin(b.g), w = [b.x + (M[0] * c + M[2] * s) * b.esc, b.y + M[1] * b.esc, b.z + (-M[0] * s + M[2] * c) * b.esc], L = b.cL || (b.cL = [0, 0, 0]), V = b.cV || (b.cV = [0, 0, 0]);
    if (dt > 0 && b.cw) { const h = Math.min(dt, .033); for (let i = 0; i < 3; i++) { const d = w[i] - b.cw[i]; if (Math.abs(d) > .6) { L[i] = V[i] = 0; continue; } L[i] -= d * .34; V[i] += (-L[i] * 330 - V[i] * 15) * h; L[i] = clamp(L[i] + V[i] * h, -.045, .045); } } if (dt > 0) b.cw = w;
  },
  osso(b) {
    const B = b.b, o = CAB * 12, e = OLHO * 12, t = TUFO * 12, k = b.olho ?? 1, y = b.f.olhoY, u = b.f.olhoU || [0, 1, 0]; if (!y) { for (let i = 0; i < 12; i++) B[e + i] = B[t + i] = B[o + i]; return; }
    /* aperta o olho ao longo do eixo u da cabeça, em volta do ponto y */
    const q = k - 1, S = [[1 + q * u[0] * u[0], q * u[0] * u[1], q * u[0] * u[2]], [q * u[1] * u[0], 1 + q * u[1] * u[1], q * u[1] * u[2]], [q * u[2] * u[0], q * u[2] * u[1], 1 + q * u[2] * u[2]]], T = [0, 1, 2].map(i => y[i] - (S[i][0] * y[0] + S[i][1] * y[1] + S[i][2] * y[2])), L = b.cL || [0, 0, 0], c = Math.cos(b.g), s = Math.sin(b.g), d = [(L[0] * c - L[2] * s) / b.esc, L[1] / b.esc, (L[0] * s + L[2] * c) / b.esc];
    for (let r = 0; r < 3; r++) { const a = B[o + r * 4], f = B[o + r * 4 + 1], g = B[o + r * 4 + 2], h = B[o + r * 4 + 3]; for (let i = 0; i < 3; i++) B[e + r * 4 + i] = a * S[0][i] + f * S[1][i] + g * S[2][i]; B[e + r * 4 + 3] = a * T[0] + f * T[1] + g * T[2] + h; B[t + r * 4] = a; B[t + r * 4 + 1] = f; B[t + r * 4 + 2] = g; B[t + r * 4 + 3] = h + d[r]; }
  }
};
