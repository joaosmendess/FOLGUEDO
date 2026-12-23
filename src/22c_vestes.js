/* =====================================================================
   MÓDULO 22c — VESTES: figurino modelado no Blender (blender/pecas.py),
   preso ao esqueleto. Cada peça diz a que osso obedece e quanto balança
   ===================================================================== */
const PRENDE = (() => {
  const eixo = [[PEL, .784], [E1, .907], [E2, 1.021], [E3, 1.15], [PES, 1.306]];
  const tronco = y => { if (y <= .784) return [PEL, PEL, 1]; for (let i = 1; i < 5; i++) if (y < eixo[i][1]) { const u = (y - eixo[i - 1][1]) / (eixo[i][1] - eixo[i - 1][1]); return [eixo[i][0], eixo[i - 1][0], clamp(u * 1.6 - .3, 0, 1)]; } return [E3, E3, 1]; };
  const ombros = (x, y) => { const s = x > 0 ? BRL : BRR, k = clamp((Math.abs(x) - .13) / .2, 0, 1) * .5; return k ? [s, E3, k] : y > 1.33 ? [PES, E3, .5] : [E3, E3, 1]; };
  const saia = (x, y, r) => { const u = clamp((.84 - y) / .55, 0, 1), s = clamp(x / (r || .2) * 1.6, -1, 1); return [x > 0 ? CXL : CXR, PEL, u * .66 * (.35 + .65 * Math.abs(s))]; };
  return {
    cabeca: (x, y, z, k) => k > .995 ? [CAB, CAB, 1] : [CAB, E3, k], tronco: (x, y) => tronco(y), gola: ombros, saia: (x, y, z) => y > .84 ? tronco(y) : saia(x, y, Math.hypot(x, z)),
    capa: (x, y, z) => y > 1.2 ? ombros(x, y) : y > .8 ? tronco(y) : saia(x * .6, y, Math.hypot(x, z)), ombro: () => [BRL, E3, .6], canela: () => [CNL, CNL, 1], braco: () => [ANL, ANL, 1], costas: () => [E3, E3, 1], ombro1: (x, y, z, k) => [BRL, E3, .42 * k], braco1: () => [ANL, ANL, 1], pe: (x, y, z) => z > .115 ? [DEL, DEL, 1] : [PEL_, PEL_, 1]
  };
})();
const PRESA = { igreja: 'cabeca', chapeu: 'cabeca', funil: 'cabeca', barretina: 'cabeca', coroa: 'cabeca', couro: 'cabeca', cartola: 'cabeca', gaiola: 'cabeca', mascara: 'cabeca', capuz: 'cabeca', gola: 'gola', xaleP: 'gola', lenco: 'gola', saiaF: 'saia', saiaC: 'saia', saiote: 'saia', saiaP: 'saia', avental: 'saia', casaca: 'saia', capa: 'capa', faixa: 'tronco', peitoral: 'tronco', dragona: 'ombro', bota: 'canela', punho: 'braco', escudo: 'escudo', carga: 'costas', colete: 'tronco', cabaca: 'tronco', cinto: 'saia', ombreira: 'ombro1', fitinhas: 'braco1', barra: 'canela', alpercata: 'pe', cachecol: 'gola', babado: 'gola', saiaL: 'saia', canga: 'saia', turbante: 'cabeca', bone: 'cabeca', chapeuS: 'cabeca', enfeite: 'cabeca', florC: 'cabeca', argolas: 'cabeca', contas: 'tronco', avental2: 'saia', corda: 'tronco', tranca: 'cabeca', tiara: 'cabeca', penca: 'saia', estilingue: 'saia', camisa10: 'tronco' };
/** Veste as peças de c.vs: [nome, tintas de f0, f1..., { y: estica, r: roda, z: fundo, e: tamanho, sem: tinta que some }] */
function vesteBl(m, f, c) {
  const J = f.J, g = c.g || 1, pv = V3.add(J[CAB], [0, .07, 0]);
  for (const [nome, cor = [], o = {}] of c.vs) {
    const q = VESTES[nome], onde = PRESA[nome], raw = b64(q.v), P = new Int16Array(raw), S = new Int8Array(raw), U = new Uint8Array(raw), I = new Uint16Array(b64(q.i)), M = new Uint8Array(b64(q.m)), T = q.t.map(t => T_(/^f\d$/.test(t) ? cor[+t[1] % (cor.length || 1)] || 'lona' : (o.troca && o.troca[t]) || t)), N = U.length / 12;
    const cab = onde === 'cabeca', par = /^(ombro|canela|braco|pe)$/.test(onde), e = o.e || 1, rr = cab ? 1 : onde === 'canela' ? g ** .5 : onde.startsWith('braco') ? g ** .6 : /^(ombro|pe)/.test(onde) ? 1 : g, prende = PRENDE[onde] || (() => [ANL, ANL, 1]);
    const lev = onde === 'gola' ? o.e || 1 : 1; const V = []; for (let i = 0; i < N; i++) {
      let x = P[i * 6] / 5000, y = P[i * 6 + 1] / 5000, z = P[i * 6 + 2] / 5000, nx = S[i * 12 + 6] / 120, ny = S[i * 12 + 7] / 120, nz = S[i * 12 + 8] / 120; const w = U[i * 12 + 9] / 60, k = U[i * 12 + 10] / 120, x0 = x, y0 = y, z0 = z;
      if (cab) { const h = [J[CAB][0], J[CAB][1] + .155, J[CAB][2] + .012]; if (e !== 1) { x = h[0] + (x - h[0]) * e; y = h[1] + (y - h[1]) * e; z = h[2] + (z - h[2]) * e; } if (o.sobe) y += o.sobe * k; const t = -(.5 + (o.inc || 0)) * k, s = Math.sin(t), d = Math.cos(t), Y = y - pv[1], Z = z - pv[2]; y = pv[1] + Y * d - Z * s; z = pv[2] + Y * s + Z * d;[ny, nz] = [ny * d - nz * s, ny * s + nz * d]; }
      else if (onde === 'escudo') { const E = V3.add(J[ANL], [.14, 0, .07]); x = E[0] + x * e; y = E[1] + y * e; z = E[2] + z * e; }
      else if (onde === 'saia' || onde === 'capa') { if (y < .84) { y = .84 + (y - .84) * (o.y || 1); const u = clamp((.84 - y0) / .4, 0, 1), k2 = lerp(1, o.r || 1, u); x *= k2; z *= k2; } x *= rr; z *= rr * (o.z || 1); }
      else if (onde === 'canela') { x = J[CNL][0] + (x - J[CNL][0]) * rr; z *= rr; } else if (onde.startsWith('braco')) { y = J[ANL][1] + (y - J[ANL][1]) * rr; z = J[ANL][2] + (z - J[ANL][2]) * rr; } else if (onde === 'pe') { } else if (onde.startsWith('ombro')) { y += .05 * (g - 1); x += .1 * (g - 1); } else { if (lev !== 1) { x *= lev; z *= lev; y = 1.352 + (y - 1.352) * lev; } y += o.sobe || 0; x *= rr; z *= rr * (o.z || 1); }
      V.push([[x, y, z], V3.nor([nx, ny, nz]), w * (o.w ?? 1), prende(x0, y0, z0, k)]);
    }
    for (const lado of par ? [1, -1] : [1]) for (let i = 0; i < I.length; i += 3) { const mt = T[M[i / 3]]; for (const j of lado > 0 ? [0, 1, 2] : [0, 2, 1]) { const [p, n, w, b] = V[I[i + j]]; if (lado > 0) m.osso(b[0], b[1], b[2]).vt(p, n, mt, w); else { const E = { [BRL]: BRR, [CNL]: CNR, [ANL]: ANR, [PEL_]: PER_, [DEL]: DER }; m.osso(E[b[0]] ?? b[0], E[b[1]] ?? b[1], b[2]).vt([-p[0], p[1], p[2]], [-n[0], n[1], n[2]], mt, w); } } }
  }
  m.w = 0;
}
