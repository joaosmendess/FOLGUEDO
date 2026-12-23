/* =====================================================================
   MÓDULO 28g — PORTE: como cada arma vai na mão durante a corrida. O braço
   é recalculado para a lâmina nunca cruzar o corpo
   ===================================================================== */
/** m = mão a partir do ombro, em braços (para fora, para cima, para a frente); d = para onde a arma aponta;
    y = para onde olha o fio; bal = quanto o braço ainda balança; rot = onde a arma sobe e desce */
const PORTE = {
  facao: { m: [.36, -.66, -.5], d: [.3, -.2, -.93], y: [0, 1, 0], bal: .13, rot: .1 },
  espadas: { m: [.4, -.62, -.5], d: [.36, -.14, -.92], y: [0, 1, 0], bal: .1, rot: .08, duas: 1 },
  boi: { m: [.12, -.42, .5], d: [.17, .62, -.76], y: [0, .7, .7], bal: .04, rot: .05 },
  mestre: { m: [.14, -.44, .48], d: [.2, .6, -.77], y: [0, .7, .7], bal: .04, rot: .05 },
  estandarte: { m: [.42, -.42, .42], d: [.06, .95, -.3], y: [1, 0, 0], bal: .05, rot: .05 },
  lanca: { m: [.4, -.74, -.1], d: [.1, -.06, .99], y: [0, 1, 0], bal: .1, rot: .05 },
  pandeiro: { m: [.5, -.72, -.12], d: [.42, -.88, -.2], y: [0, 0, 1], bal: .16, rot: .12 }
};
const Porte = {
  braco(b, C, k, lado, P, T) {
    const [S, E, H] = C, M = b.M, J = b.J, s = M[S], e = M[E], h = M[H], L1 = V3.len(V3.sub(e, s)), L2 = V3.len(V3.sub(h, e)), L = L1 + L2, sw = clamp((h[2] - s[2] - .1) / .24, -1, 1), q = P.m;
    let t = V3.add(s, [lado * q[0] * L, q[1] * L + Math.abs(sw) * .02, (q[2] + sw * P.bal) * L]); t = V3.add(V3.mix(h, t, k), [lado * k * (1 - k) * L * .9, 0, 0]); let v = V3.sub(t, s), r = V3.len(v); const mx = L * .985; if (r > mx) { v = V3.mul(v, mx / r); r = mx; } if (r < .1) return; t = V3.add(s, v);
    const n = V3.mul(v, 1 / r); let po = V3.mix(V3.nor(V3.sub(e, V3.mix(s, h, .5))), V3.nor([lado * .55, -.1, -1]), k); po = V3.nor(V3.sub(po, V3.mul(n, V3.dot(po, n)))); const x = clamp((L1 * L1 - L2 * L2 + r * r) / (2 * r), -L1, L1), y = Math.sqrt(Math.max(0, L1 * L1 - x * x)), e2 = V3.add(s, V3.add(V3.mul(n, x), V3.mul(po, y)));
    Pes.gira(b, S, Pes.leva(V3.mul(V3.sub(e, s), 1 / L1), V3.mul(V3.sub(e2, s), 1 / L1)), s, J); Pes.gira(b, E, Pes.leva(V3.mul(V3.sub(h, e), 1 / L2), V3.nor(V3.sub(t, e2))), e2, J);
    // a mão: a arma aponta para onde o porte manda; no caminho ela passa por fora do corpo, nunca por dentro
    const B = H * 12, m = b.b, col = i => [m[B + i], m[B + 4 + i], m[B + 8 + i]], u = sw * P.rot, d1 = V3.nor([lado * P.d[0], P.d[1] * Math.cos(u) - P.d[2] * Math.sin(u), P.d[1] * Math.sin(u) + P.d[2] * Math.cos(u)]), v0 = col(2), g = 4.4 * k * (1 - k), d = V3.nor(V3.add(V3.add(V3.mul(v0, (1 - k) ** 2), V3.mul(d1, k * k)), [lado * g, -.25 * g, 0])), y0 = col(1), yy = V3.add(V3.mul(y0, 1 - k), V3.mul([lado * P.y[0], P.y[1], P.y[2]], k * 1.05)), Y = V3.nor(V3.sub(yy, V3.mul(d, V3.dot(yy, d)))), X = V3.cr(Y, d), D = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) D.push(X[i] * m[B + j * 4] + Y[i] * m[B + j * 4 + 1] + d[i] * m[B + j * 4 + 2]);
    Pes.gira(b, H, D, t, J);
  },
  resolve(b) { const p = b.porta; if (!p || p.k < .004) return; const P = PORTE[p.a]; if (!P) return; const k = macio(p.k); this.braco(b, [BRR, ANR, MAR], k, -1, P); if (P.duas) this.braco(b, [BRL, ANL, MAL], k, 1, P); }
};
{ const r = Pes.resolve; Pes.resolve = function (b, dt) { r.call(this, b, dt); if (dt > 0 && b.porta) { const p = b.porta; p.k = clamp(p.k + clamp(p.q - p.k, -dt * 7, dt * 6), 0, 1); } Porte.resolve(b); };
  const liga = (e, a, solta, v) => { const p = e.b.porta || (e.b.porta = { k: 0, q: 0, a }); if (p.a !== a) { p.a = a; p.k = Math.min(p.k, .4); } p.q = solta && v > (p.q ? .8 : 1.2) ? 1 : 0; return p; };
  const c = Caio.prototype.fecha; Caio.prototype.fecha = function (dt) { const p = liga(this, this.ak, (!this.act || this.act === 'volta') && !this.pand && !this.falando && !this.sentou && this.b.loco, Math.hypot(this.vx, this.vz)); if (/golpe|rola|arte/.test(this.act || '')) p.k = Math.max(0, p.k - dt * 14); return c.call(this, dt); };
  /** Quem corre atrás do Caio também leva a arma do lado */
  const JEITO = { brincante: 'facao', papangu: 'facao', lanceiro: 'lanca' }, po = Oco3.prototype.posa; Oco3.prototype.posa = function (dt) { const a = JEITO[this.k]; if (a && this.f.ponta) { const p = liga(this, a, /^(vai|cerca|volta|busca)$/.test(this.st || '') && this.b.loco, Math.hypot(this.vx, this.vz) - 1.2); if (/prep|ataque/.test(this.st || '')) p.k = Math.max(0, p.k - dt * 14); } return po.call(this, dt); };
}
