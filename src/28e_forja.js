/* =====================================================================
   MÓDULO 28e — FORJA: o desenho das seis armas. A lâmina sai da mão em +z,
   o fio corta para −y e a grossura fica em x
   ===================================================================== */
/** Lâmina de um fio. S: { z, e: do meio ao fio, d: do meio ao dorso, t: grossura, c: curva } */
function gume(m, H, S, F = 'fio', K = 'aco', D = 'acoE') {
  const P = (q, y, x) => [H[0] + x, H[1] + (q.c || 0) + y, H[2] + q.z];
  for (let i = 0; i < S.length - 1; i++) { const a = S[i], b = S[i + 1]; for (const s of [-1, 1]) { m.quad(P(a, -a.e, 0), P(b, -b.e, 0), P(b, -b.e * .42, s * b.t), P(a, -a.e * .42, s * a.t), T_(F)); m.quad(P(a, -a.e * .42, s * a.t), P(b, -b.e * .42, s * b.t), P(b, b.d * .55, s * b.t), P(a, a.d * .55, s * a.t), T_(K)); m.quad(P(a, a.d * .55, s * a.t), P(b, b.d * .55, s * b.t), P(b, b.d, s * b.t * .6), P(a, a.d, s * a.t * .6), T_(D)); } m.quad(P(a, a.d, -a.t * .6), P(b, b.d, -b.t * .6), P(b, b.d, b.t * .6), P(a, a.d, a.t * .6), T_(D)); }
}
/** Lâmina de dois fios com miolo escuro. S: { z, w, t } */
function gume2(m, H, S, F = 'fio', K = 'acoE') { const P = (q, y, x) => [H[0] + x, H[1] + y, H[2] + q.z]; for (let i = 0; i < S.length - 1; i++) { const a = S[i], b = S[i + 1]; for (const s of [-1, 1]) { for (const l of [-1, 1]) m.quad(P(a, l * a.w, 0), P(b, l * b.w, 0), P(b, l * b.w * .5, s * b.t), P(a, l * a.w * .5, s * a.t), T_(F)); m.quad(P(a, -a.w * .5, s * a.t), P(b, -b.w * .5, s * b.t), P(b, b.w * .5, s * b.t), P(a, a.w * .5, s * a.t), T_(K)); } } }
/** Cabo enrolado: faixas de cor do começo ao fim */
function cabo(m, H, z0, z1, r, L, n, ex = 1) { for (let i = 0; i < n; i++) { const a = lerp(z0, z1, i / n), b = lerp(z0, z1, (i + 1) / n), c = T_(L[i % L.length]); m.tubo([{ p: V3.add(H, [0, 0, a]), r, ex, m: c }, { p: V3.add(H, [0, 0, b]), r, ex, m: c }], 7); } }
/** Disco em pé, de frente para x */
function medalha(m, C, r, t, cor, N = 10) { const P = (i, k, x) => [C[0] + x, C[1] + Math.cos(i / N * TAU) * k, C[2] + Math.sin(i / N * TAU) * k]; for (let i = 0; i < N; i++) { for (const s of [-1, 1]) m.tri([C[0] + s * t, C[1], C[2]], P(i, r, s * t * .7), P(i + 1, r, s * t * .7), T_(cor)); m.quad(P(i, r, -t * .7), P(i + 1, r, -t * .7), P(i + 1, r, t * .7), P(i, r, t * .7), T_(cor)); } }
/** Estrela de n pontas, em pé, dos dois lados */
function estrela3(m, C, r, r2, x, cor, n = 5, g = 0) { const q = (i, s) => { const a = g + i / (n * 2) * TAU, k = i & 1 ? r2 : r; return [C[0] + s * x, C[1] + Math.sin(a) * k, C[2] + Math.cos(a) * k]; }; for (const s of [-1, 1]) for (let i = 0; i < n * 2; i++) m.tri([C[0] + s * (x + .012), C[1], C[2]], q(i, s), q(i + 1, s), T_(cor)); }
/* ---- o facão do avô: folha larga de roça, cabo de pau com rebite e um pano amarrado ---- */
const facaoVelho = pecaFacao;
function facaoNovo(m, f, H) {
  f.ponta = V3.add(H, [0, -.05, 1.04]); gume(m, H, [{ z: .09, e: .05, d: .04, t: .026 }, { z: .3, e: .062, d: .044, t: .028 }, { z: .56, e: .092, d: .05, t: .028 }, { z: .78, e: .126, d: .048, t: .026 }, { z: .92, e: .128, d: .02, t: .022 }, { z: 1.02, e: .1, d: -.03, t: .015 }, { z: 1.07, e: .072, d: -.066, t: .004 }]);
  for (const s of [-1, 1]) m.quad([H[0] + s * .031, H[1] + .022, H[2] + .2], [H[0] + s * .031, H[1] + .022, H[2] + .66], [H[0] + s * .031, H[1] + .006, H[2] + .66], [H[0] + s * .031, H[1] + .006, H[2] + .2], T_('ferro'));
  m.caixa(V3.add(H, [0, 0, .075]), [.036, .062, .022], T_('ouro')); m.caixa(V3.add(H, [0, .002, -.05]), [.032, .046, .115], T_('madeira')); m.caixa(V3.add(H, [0, -.016, -.18]), [.034, .066, .03], T_('madeira')); for (const z of [-.12, -.03, .02]) for (const s of [-1, 1]) m.bola(V3.add(H, [s * .032, 0, z]), [.01, .015, .015], T_('ouro'), { n: 5, k: 3 }); cabo(m, H, .098, .15, .05, ['rubro'], 1, .75);
  f.nos = [[MAR, V3.add(H, [0, .05, .12])], [MAR, V3.add(H, [0, .05, .13])]]; f.corN = ['rubro', 'ouro'];
}
pecaFacao = function (m, f, H, c = {}) { if (c.oco || c.lampada) return facaoVelho(m, f, H, c); facaoNovo(m, f, H); };
/* ---- as espadas dos embaixadores: sabres curvos, copo dourado e fita trançada, uma de cada cordão ---- */
function sabre(m, h, A, B) {
  gume(m, h, [{ z: .1, e: .034, d: .03, t: .02 }, { z: .34, e: .042, d: .03, t: .021, c: -.012 }, { z: .6, e: .05, d: .03, t: .02, c: -.006 }, { z: .84, e: .052, d: .022, t: .017, c: .03 }, { z: 1, e: .036, d: .008, t: .011, c: .074 }, { z: 1.1, e: .003, d: .003, t: .003, c: .112 }]); cabo(m, h, .13, .4, .044, [A, B], 5, .62);
  m.tubo([{ p: V3.add(h, [0, 0, .085]), r: .092, ex: .7, m: T_('ouro') }, { p: V3.add(h, [0, 0, .112]), r: .075, ex: .7, m: T_('ouro') }], 9); cabo(m, h, -.13, .08, .029, [A, 'breu'], 6); m.tubo([[0, -.07, .09], [0, -.135, .02], [0, -.135, -.08], [0, -.03, -.16]].map(p => ({ p: V3.add(h, p), r: .02, m: T_('ouro') })), 5); m.bola(V3.add(h, [0, 0, -.165]), [.04, .042, .036], T_('ouro'), { n: 7, k: 4 }); for (const s of [-1, 1]) m.bola(V3.add(h, [s * .058, 0, .1]), [.018, .034, .02], T_('risco'), { n: 6, k: 3 });
}
FEITIO.espadas = function (m, f, H, J) { const L = V3.add(J[MAL], [.058, -.004, .01]); f.maoE = L; f.pontaE = V3.add(L, [0, .06, 1.06]); f.ponta = V3.add(H, [0, .06, 1.06]); m.osso(MAR); sabre(m, H, 'rubro', 'ouro'); m.osso(MAL); sabre(m, L, 'anil', 'aceso'); f.nos = [[MAR, V3.add(H, [0, 0, -.19])], [MAL, V3.add(L, [0, 0, -.19])], [MAR, V3.add(H, [0, .05, .1])], [MAL, V3.add(L, [0, .05, .1])]]; f.corN = ['rubro', 'anil', 'ouro', 'mata']; };
/* ---- a maça: a cabeça do boi de folguedo, de chifre enfeitado e gola de chita ---- */
FEITIO.boi = function (m, f, H) {
  const p = (x, y, z) => V3.add(H, [x, y, z]); f.ponta = p(0, -.1, 1.2); cabo(m, H, -.52, -.42, .042, ['ouro'], 1); cabo(m, H, -.42, .7, .034, ['madeira'], 1); cabo(m, H, -.1, .56, .039, ['rubro', 'lona', 'anil', 'lona', 'ouro', 'lona', 'mata', 'lona'], 11);
  // gola de chita em duas camadas
  for (const [z0, z1, r0, r1, L] of [[.93, .66, .09, .235, ['rubro', 'rosa']], [.96, .78, .09, .2, ['ouro', 'mata', 'anil']]]) { m.tubo([{ p: p(0, 0, z0), r: r0, m: j => T_(L[j % L.length]) }, { p: p(0, 0, lerp(z0, z1, .55)), r: lerp(r0, r1, .75), m: j => T_(L[j % L.length]) }, { p: p(0, 0, z1), r: r1, m: T_('ouro') }, { p: p(0, 0, z1 - .025), r: r1 * 1.02, m: T_('ouro') }], 12, { tampa: 0 }); }
  const C = p(0, 0, 1.1), q = (x, y, z) => V3.add(C, [x, y, z]); m.bola(C, [.155, .17, .165], T_('lona'), { n: 10, k: 7 }); m.tubo([{ p: q(0, -.06, -.01), r: .135, m: T_('lona') }, { p: q(0, -.2, -.035), r: .112, m: T_('lona') }, { p: q(0, -.3, -.045), r: .098, m: T_('lona') }], 9); m.bola(q(0, -.315, -.045), [.105, .06, .088], T_('focinho'), { n: 9, k: 5 });
  for (const s of [-1, 1]) {
    m.bola(q(s * .045, -.37, -.03), [.018, .014, .02], T_('tinta'), { n: 5, k: 3 }); m.bola(q(s * .118, -.1, .055), [.04, .05, .048], T_('branco'), { n: 7, k: 4 }); m.bola(q(s * .142, -.118, .058), [.024, .032, .034], T_('tinta'), { n: 6, k: 4 }); m.bola(q(s * .2, .03, .02), [.09, .03, .05], T_('couro'), { n: 7, k: 4 }); m.bola(q(s * .08, .02, .08), [.075, .1, .06], T_('couro'), { n: 6, k: 4 });
    m.tubo([{ p: q(s * .1, .02, .12), r: .058, m: T_('ouro') }, { p: q(s * .15, .015, .15), r: .056, m: T_('osso') }, { p: q(s * .28, -.01, .2), r: .05, m: T_('osso') }, { p: q(s * .39, -.09, .28), r: .036, m: T_('osso') }, { p: q(s * .39, -.2, .38), r: .014, m: T_('ouro') }], 7); m.bola(q(s * .388, -.215, .392), .036, T_('ouro'), { n: 6, k: 4 });
  }
  estrelaTopo(m, q(0, -.12, .15), .085, 'ouro'); m.bola(q(0, -.12, .165), [.032, .032, .016], T_('risco'), { n: 6, k: 3 }); for (let i = 0; i < 5; i++) { const x = (i - 2) * .062; m.bola(q(x, .075 - Math.abs(i - 2) * .012, .165 - Math.abs(i - 2) * .02), [.045, .045, .04], T_(['rosa', 'ouro', 'rubro', 'aceso', 'laranja'][i]), { n: 6, k: 4 }); }
  f.nos = [[MAR, p(.12, .1, .7)], [MAR, p(-.12, .1, .7)], [MAR, p(0, .16, .7)]]; f.corN = ['rubro', 'mata', 'ouro'];
};
function estrelaTopo(m, C, r, cor) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, b = (i + 1) / 8 * TAU, k = i & 1 ? .5 : 1, l = i & 1 ? 1 : .5; m.tri([C[0], C[1], C[2] + .02], [C[0] + Math.sin(a) * r * k, C[1] + Math.cos(a) * r * k, C[2] - .01], [C[0] + Math.sin(b) * r * l, C[1] + Math.cos(b) * r * l, C[2] - .01], T_(cor)); } }
/* ---- o pandeiro: aro pintado, couro com estrela e platinela de verdade ---- */
FEITIO.disco = function (m, C, R = .33) {
  const N = 18, P = (i, r, x) => [C[0] + x, C[1] + Math.cos(i / N * TAU) * r, C[2] + Math.sin(i / N * TAU) * r]; for (let i = 0; i < N; i++) { const vao = i % 3 === 1; m.quad(P(i, R, -.062), P(i + 1, R, -.062), P(i + 1, R, -.035), P(i, R, -.035), T_('ouro')); m.quad(P(i, R, .035), P(i + 1, R, .035), P(i + 1, R, .062), P(i, R, .062), T_('ouro')); m.quad(P(i, R * (vao ? .93 : 1), -.035), P(i + 1, R * (vao ? .93 : 1), -.035), P(i + 1, R * (vao ? .93 : 1), .035), P(i, R * (vao ? .93 : 1), .035), T_(vao ? 'breu' : 'rubro')); for (const s of [-1, 1]) { const x = s * .058; m.quad(P(i, R, x), P(i + 1, R, x), P(i + 1, R * .88, x), P(i, R * .88, x), T_('rubro')); m.quad(P(i, R * .88, x), P(i + 1, R * .88, x), P(i + 1, R * .8, x), P(i, R * .8, x), T_('ouro')); m.tri([C[0] + x, C[1], C[2]], P(i, R * .8, x), P(i + 1, R * .8, x), T_('lona')); } if (vao) for (const x of [-.017, .017]) { const c = P(i + .5, R + .012, x); m.bola(c, [.011, .046, .046], T_('fio'), { n: 7, k: 4 }); } }
  estrela3(m, C, R * .62, R * .27, .062, 'anil'); medalha(m, C, R * .17, .08, 'ouro', 8);
};
FEITIO.pandeiro = function (m, f, H) { const C = V3.add(H, [0, 0, .3]); f.ponta = V3.add(H, [0, 0, .64]); FEITIO.disco(m, C); f.nos = [[MAR, V3.add(C, [0, 0, .33])], [MAR, V3.add(C, [0, .25, .22])], [MAR, V3.add(C, [0, -.25, .22])], [MAR, V3.add(C, [0, .33, 0])]]; f.corN = ['rubro', 'ouro', 'mata', 'anil']; };
/* ---- o estandarte: pau de fita, sol com espelho e o pano das três cores ---- */
const PANO_FESTA = ['ggggggggg', 'rrrwgwbbb', 'rrrgggbbb', 'rrggeggbb', 'rrrgggbbb', 'rrrwgwbbb', 'rrrwwwbbb', 'ggggggggg', 'o.o.o.o.o'], CORPANO = { g: 'ouro', r: 'rubro', w: 'lona', b: 'anil', e: 'risco', o: 'ouro' };
FEITIO.estandarte = function (m, f, H) {
  const p = (x, y, z) => V3.add(H, [x, y, z]); f.ponta = p(0, 0, 1.52); m.tubo([{ p: p(0, 0, -.82), r: .012, m: T_('aco') }, { p: p(0, 0, -.68), r: .036, m: T_('ouro') }, { p: p(0, 0, -.62), r: .036, m: T_('ouro') }], 7); cabo(m, H, -.62, 1.16, .034, ['rubro', 'lona', 'anil', 'lona'], 17); m.tubo([{ p: p(0, -.5, 1.08), r: .027, m: T_('ouro') }, { p: p(0, .5, 1.08), r: .027, m: T_('ouro') }], 6); for (const s of [-1, 1]) m.bola(p(0, s * .52, 1.08), .052, T_('rubro'), { n: 7, k: 4 });
  const S = p(0, 0, 1.32); estrela3(m, S, .2, .115, .012, 'ouro', 8); medalha(m, S, .105, .034, 'rubro', 10); medalha(m, S, .07, .046, 'risco', 8); m.tubo([{ p: p(0, 0, 1.44), r: .034, ex: .5, m: T_('fio') }, { p: p(0, 0, 1.64), r: .003, m: T_('fio') }], 5);
  f.pano = [MAR, p(0, 0, 1.06), p(0, .46, 1.06), p(0, -.46, 1.06)]; f.nos = [[MAR, p(0, .52, 1.05)], [MAR, p(0, -.52, 1.05)], [MAR, p(0, .52, 1.04)], [MAR, p(0, -.52, 1.04)]]; f.corN = ['rubro', 'anil', 'ouro', 'mata'];
  if (f.solta) PANO_FESTA.forEach((l, i) => [...l].forEach((c, j) => { if (c === '.') return; const y = k => -.44 + k / 9 * .88, z = k => 1.06 - k * .1, x = (a, b) => H[0] + Math.sin(a * 1.1 + b * .5) * .035; m.quad([x(i, j), H[1] + y(j), H[2] + z(i)], [x(i, j + 1), H[1] + y(j + 1), H[2] + z(i)], [x(i + 1, j + 1), H[1] + y(j + 1), H[2] + z(i + 1)], [x(i + 1, j), H[1] + y(j), H[2] + z(i + 1)], T_(CORPANO[c])); }));
};
/* ---- a espada do mestre: a guarda é a igreja do chapéu, a folha carrega os espelhos ---- */
FEITIO.mestre = function (m, f, H) {
  const p = (x, y, z) => V3.add(H, [x, y, z]); f.ponta = p(0, 0, 1.5); cabo(m, H, -.25, .05, .034, ['rubro', 'ouro'], 7); m.bola(p(0, 0, -.29), [.058, .06, .05], T_('ouro'), { n: 8, k: 5 }); for (const s of [-1, 1]) m.bola(p(s * .048, 0, -.29), [.02, .036, .032], T_('risco'), { n: 6, k: 3 });
  gume2(m, H, [{ z: .3, w: .088, t: .034 }, { z: .62, w: .092, t: .034 }, { z: 1.08, w: .112, t: .032 }, { z: 1.3, w: .09, t: .024 }, { z: 1.52, w: .003, t: .003 }]); for (const [z, r] of [[.56, .062], [.76, .054], [.94, .047], [1.1, .04]]) { medalha(m, p(0, 0, z), r, .042, 'ouro', 9); medalha(m, p(0, 0, z), r * .66, .054, 'risco', 7); }
  // a igreja
  m.caixa(p(0, 0, .075), [.07, .27, .026], T_('ouro')); m.caixa(p(0, 0, .19), [.058, .12, .1], T_('cal')); for (const s of [-1, 1]) { m.caixa(p(s * .06, 0, .15), [.006, .035, .055], T_('anil')); m.bola(p(s * .06, 0, .245), [.012, .028, .028], T_('risco'), { n: 6, k: 3 }); } m.tubo([{ p: p(0, 0, .285), r: .13, ex: .6, m: T_('rubro') }, { p: p(0, 0, .4), r: .02, m: T_('rubro') }], 4);
  for (const s of [-1, 1]) { m.caixa(p(0, s * .19, .2), [.052, .052, .12], T_('rubro')); m.caixa(p(0, s * .19, .31), [.058, .058, .016], T_('ouro')); m.tubo([{ p: p(0, s * .19, .32), r: .07, m: T_('ouro') }, { p: p(0, s * .19, .45), r: .003, m: T_('ouro') }], 4); for (const l of [-1, 1]) m.bola(p(l * .054, s * .19, .21), [.012, .026, .036], T_('lampada'), { n: 6, k: 3 }); m.bola(p(0, s * .285, .075), .04, T_('ouro'), { n: 6, k: 4 }); }
  f.nos = [[MAR, p(0, 0, -.33)], [MAR, p(0, .3, .07)], [MAR, p(0, -.3, .07)], [MAR, p(0, .3, .06)], [MAR, p(0, -.3, .06)]]; f.corN = ['ouro', 'rubro', 'anil', 'mata', 'rosa'];
};
/** Arma sem dono: em pé, com o pano parado */
ArmaSolta.get = function (k) { return this.c[k] || (this.c[k] = (() => { const m = new Molde(), f = { solta: 1 }; if (k === 'espadas') { sabre(m, [-.13, -.06, 0], 'rubro', 'ouro'); sabre(m, [.13, .06, 0], 'anil', 'aceso'); } else if (k === 'facao') facaoNovo(m, f, [0, 0, 0]); else FEITIO[k](m, f, [0, 0, 0], Figura.get('caio').J); const v = m.v; for (let i = 0; i < v.length; i += 11) { for (const o of [0, 3]) { const x = v[i + o], y = v[i + o + 1], z = v[i + o + 2]; v[i + o] = y; v[i + o + 1] = z; v[i + o + 2] = x; } v[i + 8] = v[i + 9] = 0; v[i + 10] = 1; } return Cena3.malha(new Float32Array(v)); })()); };
