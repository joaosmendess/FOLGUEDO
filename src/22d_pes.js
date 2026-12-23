/* =====================================================================
   MÓDULO 22d — PÉS NO CHÃO: a passada acompanha a velocidade real, o pé de
   apoio trava onde pisou, o joelho é calculado e a bacia cede no degrau
   ===================================================================== */
/** Quanto a perna varre de verdade em um ciclo de cada clipe (medido por passada.py) */
const VARRE = { anda: 1.11, corre: 4.73, dispara: 4.95, zumbi: 1.1, re: .95, ladoE: 4.4, ladoD: 4.4 };
Object.assign(PASSADA, { anda: 1.3, corre: 3.15, dispara: 3.95, re: 1.2, ladoE: 2.45, ladoD: 2.45 });
const Pes = {
  liga: 1, P: [[CXL, CNL, PEL_, DEL], [CXR, CNR, PER_, DER]], HR: .104,
  novo() { return { on: 0, l: [0, 0, 0], of: [0, 0, 0], gy: 0, gl: 0, u: 1, alto: 0, ant: null, ch: 0 }; },
  /** gira o osso j do boneco pela matriz R (3×3 em linha), com a junta em m */
  gira(b, j, R, m, J) { const B = j * 12, r = b.b, a = J[j]; for (let c = 0; c < 3; c++) { const x = r[B + c], y = r[B + 4 + c], z = r[B + 8 + c]; r[B + c] = R[0] * x + R[1] * y + R[2] * z; r[B + 4 + c] = R[3] * x + R[4] * y + R[5] * z; r[B + 8 + c] = R[6] * x + R[7] * y + R[8] * z; } for (let l = 0; l < 3; l++) { const o = B + l * 4; r[o + 3] = m[l] - r[o] * a[0] - r[o + 1] * a[1] - r[o + 2] * a[2]; } b.M[j] = m; },
  /** menor giro que leva a direção u até v (as duas de tamanho 1) */
  leva(u, v) { const c = V3.dot(u, v), w = V3.cr(u, v), k = 1 / (1 + Math.max(-.98, c)), [x, y, z] = w; return [c + k * x * x, k * x * y - z, k * x * z + y, k * x * y + z, c + k * y * y, k * y * z - x, k * x * z - y, k * y * z + x, c + k * z * z]; },
  eixo(e, a) { const [x, y, z] = e, c = Math.cos(a), s = Math.sin(a), t = 1 - c; return [c + t * x * x, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, c + t * y * y, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, c + t * z * z]; },
  /** começa um passinho: sai de onde está, sobe e pousa no lugar novo */
  passo(f, w, e, gd, S, dur) { f.u = 0; f.dur = clamp(dur * .7 + e / S * .17, dur * .8, .27); f.ini = [w[0] + f.of[0], 0, w[2] + f.of[2]]; f.go = gd; f.alto = clamp(e * .42 + Math.abs(gd) * .07, .025, .15) * S; },
  /** finca a perna da frente (na direção x, z) por t segundos */
  planta(b, x, z, t) { const E = b.pe; if (!E || E.k < .5 || !E.f[0].at || !E.f[1].at) return; const p = E.f.map(f => (f.at[0] - b.x) * x + (f.at[2] - b.z) * z), i = p[0] > p[1] ? 0 : 1, f = E.f[i], a = b.M[this.P[i][2]], d = V3.sub(b.M[this.P[i][3]], a), c = Math.cos(b.g), s = Math.sin(b.g), av = clamp(.3 * b.esc - p[i], 0, .26); f.l = [...f.at]; f.la = [f.at[0] + x * av, 0, f.at[2] + z * av]; f.hy = a[1]; f.gy = Math.atan2(c * d[0] + s * d[2], -s * d[0] + c * d[2]); f.on = 1; f.dedo = 0; f.fixo = t; },
  /** em que ponto do ciclo cada pé sai do chão; serve para arrancar com o pé certo */
  saida() { if (this.sd !== undefined) return this.sd; const b = new Boneco(Figura.get('caio')), m = Mov.get('corre'), N = 48, T = []; for (let i = 0; i < N; i++) { b.amostra('corre', i / N * m.d, b.q, b.pel); b.resolve(); T.push(b.M[DEL][1]); } const mn = Math.min(...T); let u = 0; for (let i = 0; i < N; i++) if (T[i] < mn + .03 && T[(i + 1) % N] >= mn + .03) u = (i + 1) / N; return this.sd = u - Compasso.get('corre'); },
  /** para que lado a lâmina varre neste golpe: +1, -1 ou perto de 0 na estocada */
  sentido(G, f) { if (!G || !f || !f.ponta) return 0; if (G.sent !== undefined) return G.sent; const b = new Boneco(f), d = Mov.get(G.c); let u, s = 0; for (let i = 0; i <= 12; i++) { b.amostra(G.c, Math.min(d.d, lerp(G.h[0], G.h[1], i / 12)), b.q, b.pel); b.resolve(); const m = b.M[MAR], p = b.ponto(MAR, f.ponta), a = Math.atan2(p[0], p[2]); if (u !== undefined) s += difAng(u, a); u = a; } return G.sent = Math.abs(s) < .5 ? 0 : Math.sign(s); },
  /** chamado ao fim de cada quadro do esqueleto */
  resolve(b, dt) {
    const E = b.pe || (b.pe = { f: [this.novo(), this.novo()], k: 0, cai: 0, x: b.x, z: b.z, g: b.g }), M = b.M, J = b.J, S = b.esc, quer = this.liga && (b.semPe ? 0 : M[0][1] > (b.golpeia ? .2 : .3) ? 1 : 0);
    if (Math.hypot(b.x - E.x, b.z - E.z) > .9 || !b.vivo) { E.f = [this.novo(), this.novo()]; E.k = quer; E.cai = 0; } const vx = (b.x - E.x) / (dt || 1), vz = (b.z - E.z) / (dt || 1), vb = Math.hypot(vx, vz); if (b.carona && dt > 0) { /* vai no barco: o chão anda junto */ const mx = b.x - E.x, mz = b.z - E.z; for (const f of E.f) { for (const p of [f.l, f.la, f.ini, f.ant, f.at]) if (p) { p[0] += mx; p[2] += mz; } if (f.lt) { f.lt[0] += mx; f.lt[1] += mz; } } } if (dt > 0) { E.x = b.x; E.z = b.z; E.k = clamp(E.k + (quer > E.k ? dt * 9 : quer < E.k ? -dt * 14 : 0), 0, 1); }
    if (E.k <= 0) { for (const f of E.f) { f.on = 0; f.of = [0, 0, 0]; f.gl = 0; f.ant = null; f.u = 1; } return; }
    const c = Math.cos(b.g), s = Math.sin(b.g), ey = S * (b.sy || 1), ex = S / Math.sqrt(b.sy || 1), mundo = p => [c * ex * p[0] + s * ex * p[2] + b.x, ey * p[1] + b.y, -s * ex * p[0] + c * ex * p[2] + b.z], local = p => { const X = p[0] - b.x, Z = p[2] - b.z; return [(c * X - s * Z) / ex, (p[1] - b.y) / ey, (s * X + c * Z) / ex]; };
    const W = b.warp, alvo = [], lim = (b.peLim || .2) * S; let falta = 0;
    for (let i = 0; i < 2; i++) {
      const [H, , A, D] = this.P[i], f = E.f[i], o = E.f[1 - i], a = [...M[A]], d = V3.sub(M[D], M[A]); if (W && W[0] !== 1) { const h = M[H], q = ((a[0] - h[0]) * W[1] + (a[2] - h[2] - .02) * W[2]) * (W[0] - 1); a[0] += q * W[1]; a[2] += q * W[2]; }
      const w = mundo(a), gA = Math.atan2(c * d[0] + s * d[2], -s * d[0] + c * d[2]), v = f.ant && dt > 0 ? Math.hypot(w[0] - f.ant[0], w[2] - f.ant[2]) / dt : 0; f.ant = w; const baixo = Math.min(a[1] - this.HR, a[1] + d[1] - .015), chao = b.carona ? 0 : clamp((this.solo ? this.solo(w[0], w[2]) : 0) - b.y, -.34, .34);
      if (dt > 0) {
        f.ch += (chao - f.ch) * Math.min(1, dt * 16); const perto = baixo < (f.on ? .075 : .045), calmo = v < Math.max(1.3, vb * .95) + (b.golpeia ? 3 : 0);
        const pt = mundo([a[0] + d[0], 0, a[2] + d[2]]), calc = a[1] > this.HR + .03 && a[1] + d[1] < .07; if (f.on && calc && !f.dedo) { f.dedo = 1; f.lt = [pt[0] + f.of[0], pt[2] + f.of[2]]; } if (f.on && f.dedo) { f.l[0] = w[0] + f.lt[0] - pt[0]; f.l[2] = w[2] + f.lt[1] - pt[2]; }
        if (!f.on && perto && calmo && f.u >= 1) { f.on = 1; f.dedo = 0; f.l = [w[0] + f.of[0], 0, w[2] + f.of[2]]; f.gy = gA + f.gl; }
        if (f.fixo > 0) { /* freada ou meia-volta: esta perna segura o corpo */
          f.fixo -= dt; f.on = 1; for (const q of [0, 2]) f.l[q] += (f.la[q] - f.l[q]) * Math.min(1, dt * 24); f.u = 1; f.hy += (this.HR - f.hy) * Math.min(1, dt * 26); const x = f.l[0] - w[0], z = f.l[2] - w[2], e = Math.hypot(x, z), L = .8 * S, k = e > L ? L / e : 1; f.of = [x * k, 0, z * k]; f.gl = clamp(difAng(gA, f.gy), -1.5, 1.5); if (f.fixo <= 0) { f.on = 0; f.dedo = 0; this.passo(f, w, e * k, f.gl, S, .16); f.alto = Math.max(f.alto, .06 * S); }
        } else if (f.on) {
          const x = f.l[0] - w[0], z = f.l[2] - w[2], e = Math.hypot(x, z), gd = difAng(gA, f.gy), parado = vb < .5, L = parado ? Math.min(lim, .15 * S) : lim;
          if (!perto || e > L || Math.abs(gd) > .75) { const outro = o.u >= 1; const Lm = (b.golpeia ? b.peMax || .42 : .62) * S; if (perto && !outro) { const k = e > Lm ? Lm / e : 1; f.l[0] = w[0] + x * k; f.l[2] = w[2] + z * k; f.of = [x * k, 0, z * k]; f.gl = clamp(gd, -1.2, 1.2); } else if (!perto || outro) { f.on = 0; f.of = [x, 0, z]; f.gl = gd; if (perto && !f.dedo) this.passo(f, w, e, gd, S, b.golpeia ? .13 : .17); } else { f.of = [x, 0, z]; f.gl = gd; } } else { f.of = [x, 0, z]; f.gl = gd; }
        } else if (f.u < 1) { f.u = Math.min(1, f.u + dt / f.dur); const k = 1 - macio(f.u); f.of = [(f.ini[0] - w[0]) * k, 0, (f.ini[2] - w[2]) * k]; f.gl = f.go * k; } else if (v > vb * 1.75 + 5.5 && f.at && a[1] < this.HR + .3) { /* o corpo virou ou trocou de golpe: o pé vai até lá andando, não pula */ const x = f.at[0] - w[0], z = f.at[2] - w[2]; f.of = [x, 0, z]; this.passo(f, w, Math.hypot(x, z), f.gl, S, .15); f.alto *= clamp(1 - (a[1] - this.HR) * 5, 0, 1); } else { const k = Math.exp(-dt * 15); f.of[0] *= k; f.of[2] *= k; f.gl *= k; }
      }
      f.at = [w[0] + f.of[0], 0, w[2] + f.of[2]]; const sobe = f.u < 1 ? Math.sin(Math.PI * f.u) * f.alto : 0, t = local([w[0] + f.of[0] * E.k, w[1] + sobe * E.k, w[2] + f.of[2] * E.k]); if (f.fixo > 0) t[1] = f.hy; t[1] += f.ch / ey * E.k; const piso = f.ch / ey; t[1] = lerp(t[1], Math.max(t[1], piso + .092), E.k); alvo.push([t, d, f.gl * E.k, piso]);
      const h = M[H], l = V3.len(V3.sub(M[this.P[i][1]], h)) + V3.len(V3.sub(M[A], M[this.P[i][1]])) - .004, r = Math.hypot(t[0] - h[0], t[2] - h[2]), y = r < l ? h[1] - Math.sqrt(l * l - r * r) : h[1] - .2; if (f.on || f.ch < 0) falta = Math.max(falta, Math.min(.13, y > t[1] ? y - t[1] : 0));
    }
    if (dt > 0) E.cai += (falta - E.cai) * Math.min(1, dt * (falta > E.cai ? 20 : 9)); const cai = E.cai * E.k; if (cai > .0005) { for (let j = 0; j < 24; j++) b.b[j * 12 + 7] -= cai; for (let j = 0; j < NO; j++) M[j] = [M[j][0], M[j][1] - cai, M[j][2]]; }
    for (let i = 0; i < 2; i++) {
      const [H, K, A, D] = this.P[i], [t, d, gl, piso] = alvo[i], h = M[H], k = M[K], a = M[A], u1 = V3.sub(k, h), u2 = V3.sub(a, k), L1 = V3.len(u1), L2 = V3.len(u2); let e = V3.sub(t, h), r = V3.len(e); const mx = L1 + L2 - .003; if (r > mx) { e = V3.mul(e, mx / r); r = mx; } if (r < .12) continue; const T = V3.add(h, e), n = V3.mul(e, 1 / r), v0 = V3.sub(a, h), l0 = V3.len(v0) || 1, n0 = V3.mul(v0, 1 / l0); let po = V3.sub(u1, V3.mul(n0, V3.dot(u1, n0))); const pl = V3.len(po), s2 = clamp((pl - .012) / .03, 0, 1); po = V3.add(V3.mul(po, s2 / (pl || 1)), [0, 0, 1 - s2]); po = V3.sub(po, V3.mul(n, V3.dot(po, n))); po = V3.nor(po);
      const x = clamp((L1 * L1 - L2 * L2 + r * r) / (2 * r), -L1, L1), y = Math.sqrt(Math.max(0, L1 * L1 - x * x)), k2 = V3.add(h, V3.add(V3.mul(n, x), V3.mul(po, y))), v1 = V3.mul(V3.sub(k2, h), 1 / L1), v2 = V3.nor(V3.sub(T, k2)); this.gira(b, H, this.leva(V3.mul(u1, 1 / L1), v1), h, J); this.gira(b, K, this.leva(V3.mul(u2, 1 / L2), v2), k2, J);
      /* o pé: guarda para onde apontava e não deixa a ponta entrar no chão */
      let dd = d, R = null; if (Math.abs(gl) > .002) { const cg = Math.cos(gl), sg = Math.sin(gl); R = [cg, 0, sg, 0, 1, 0, -sg, 0, cg]; dd = [cg * d[0] + sg * d[2], d[1], -sg * d[0] + cg * d[2]]; } const ld = V3.len(dd), min = piso + .012 - T[1]; if (dd[1] < min) { const hz = Math.hypot(dd[0], dd[2]) || 1, a0 = Math.asin(clamp(dd[1] / ld, -1, 1)), a1 = Math.asin(clamp(min / ld, -.98, .9)), ax = [dd[2] / hz, 0, -dd[0] / hz], Q = this.eixo(ax, -(a1 - a0) * E.k); dd = [Q[0] * dd[0] + Q[1] * dd[1] + Q[2] * dd[2], Q[3] * dd[0] + Q[4] * dd[1] + Q[5] * dd[2], Q[6] * dd[0] + Q[7] * dd[1] + Q[8] * dd[2]]; if (R) { const X = []; for (let l = 0; l < 3; l++) for (let m = 0; m < 3; m++) X.push(Q[l * 3] * R[m] + Q[l * 3 + 1] * R[3 + m] + Q[l * 3 + 2] * R[6 + m]); R = X; } else R = Q; }
      const I = R || [1, 0, 0, 0, 1, 0, 0, 0, 1]; this.gira(b, A, I, T, J); this.gira(b, D, I, V3.add(T, dd), J);
    }
  }
};
{ const B = Boneco.prototype, V = { passo: B.passo, resolve: B.resolve };
  B.passo = function (dt) { this.dtPe = dt; this.comPe = 1; try { V.passo.call(this, dt); } finally { this.comPe = 0; } };
  B.resolve = function () { V.resolve.call(this); if (!this.comPe || this.inerte) return; Pes.resolve(this, this.dtPe); Rosto.osso(this); };
}
/** Quando o pé manda e quando ele voa: no rolamento, no salto e deitado não há apoio */
const Gente3Pe = {
  /** Sente a pancada pelo lado de onde ela veio: q = ângulo do golpe em relação à frente do corpo */
  sente(q, k, torce = 1) {
    const am = Math.abs(q), s = Math.sign(q) || 1; this.b.tranco(-Math.cos(q) * k, -Math.sin(q) * k * .85, Math.sin(q) * k * .8 * torce, -1.6);
    this.trop = am > 2.05 ? 1 : 0; this.giraS = am > .7 && am <= 2.05 ? -s * Math.sin(am) * 6.5 : 0; return this.trop;
  },
  /** Enquanto cambaleia: de costas, corre dois passos para não cair; de lado, o corpo roda */
  cambaleia(dt) {
    if (this.giraS) { this.g += this.giraS * dt; this.giraS *= Math.exp(-dt * 11); if (Math.abs(this.giraS) < .2) this.giraS = 0; }
    if (this.trop) { this.velA = 1; this.pisa(dt, Math.hypot(this.vx, this.vz), { parado: 'guarda0', f: .12 }); }
  },
  /** arranca com o pé que está atrás */
  arranca() { const E = this.b.pe; if (!E || !E.f[0].at || !E.f[1].at) return; const v = Math.hypot(this.vx, this.vz) || 1, x = this.vx / v, z = this.vz / v, l = E.f.map(f => (f.at[0] - this.x) * x + (f.at[2] - this.z) * z); this.fase = ((Pes.saida() + (l[0] < l[1] ? 0 : .5) - .03) % 1 + 1) % 1; },
  peso3(dt) {
    const b = this.b, a = this.act, G = this.G, s = this.st || ''; const voa = a === 'rola' || a === 'desvia' || a === 'morto' || a === 'rede' || a === 'saiRede' || a === 'ergue' || this.sentou || this.semPe || (Math.abs(this.h0 || 0) > .02 && !b.carona) || (a === 'golpe' && G.voo && this.at > G.voo[0] - .04 && this.at < G.voo[1]) || /^(morre|sumir|entra)$/.test(s);
    b.semPe = voa ? 1 : 0; b.golpeia = a === 'golpe' || a === 'arte' || /^(ataque|prep)$/.test(s) ? 1 : 0; const chao = a === 'golpe' && G.chao; b.peMax = chao ? .3 : .42; b.peLim = chao ? .2 : b.golpeia ? .32 : /leva|quebrado/.test(a || s) ? .3 : .2;
    const W = b.loco && b.warpA ? b.warpA : [1, 0, 1], w = b.warp || (b.warp = [1, 0, 1]), k = dt > 0 ? Math.min(1, dt * 14) : 1; for (let i = 0; i < 3; i++) w[i] += (W[i] - w[i]) * k;
  }
};
Pes.solo = (x, z) => Praca.altura(x, z);
