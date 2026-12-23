/* =====================================================================
   MÓDULO 5E — OS OCOS: fantasias do folguedo que se levantaram vazias
   Mesmo esqueleto do Caio, então andam e lutam com a mesma fluidez. Dentro
   da roupa não há ninguém: só escuro e dois lumes.
   ===================================================================== */
const PO = {
  palha: ramp('3a2418 6b4726 a2753a d0a45a efd595'), chita: ramp('3a1526 6a2438 963c46 bd6358 dd9880'), anil: ramp('141b33 25325a 3b4d80 6078a8 96aace'), trapo: ramp('2c2632 4a4150 6f6472 988c90 c4b9b0'), roxo: ramp('1e1230 36204e 543270 7a4e96 a880c0'), osso: ramp('4c4048 83726a b8a68e e2d5b4 fdf8e0'), breu: ramp('07040e 0d0818 160e26 221638 33224e'), ferro: ramp('2c2a38 4e4d60 787a8e a5a9b8 d8dce4'), folha: ramp('14281e 23482e 3a6e3e 63994e 9cc46c'), lume: ramp('12405a 1c7f9c 46c6d4 a8f4ec ffffff')
};
const POL = Object.fromEntries(Object.entries(PO).map(([k, r]) => [k, LONGE(r)]));
/* cabeças: n = vazio, e/E = lume dos olhos */
const CABO = {
  brincante: { cx: 8, cy: 9, K: { p: 'palha1', P: 'palha2', q: 'palha3', Q: 'palha4', r: 'chita2', R: 'chita3', b: 'chita1', B: 'chita2' }, M: ['......pPPq......', '.....pPPPqq.....', '.....pPPPPq.....', '.....rrRRRR.....', '.pPPPPPqqqqqqqp.', 'pppPPPPPPqqqqqpp', '..ppnnnnnnnnpp..', '....nnnnnnnn....', '....nnnneenee...', '....nnnnEEnEE...', '....nnnnnnnnn...', '....bbBBBBBb....', '.....bbBBBb.....'] },
  guarda: { cx: 8, cy: 14, K: { v: 'anil1', V: 'anil2', w: 'anil3', y: 'palha2', Y: 'palha4', m: 'lume3', r: 'chita3' }, M: ['.......Y........', '......yYy.......', '.......y........', '......vVw.......', '......vVw.......', '.....vVmVw......', '..y..vVVVw..y...', '..Y.vVVVVVw.Y...', '..vvVVmVVmVww...', '..vVVVVVVVVVw...', '..yYrYyYrYyYY...', '....nnnnnnnn....', '....nnnnnnnn....', '....nnnneenee...', '....nnnnEEnEE...', '....nnnnnnnnn...', '....vVVVVVVv....', '.....vVVVVv.....'] },
  lanceiro: { cx: 8, cy: 9, K: { c: 'folha0', C: 'folha1', D: 'folha2', r: 'chita3', y: 'palha3' }, M: ['.....cCCDc......', '...cCCDDDDDc....', '..cCCDDDDDDDc...', '..cCCDDcnnnnc...', '.cCCDDcnnnnnn...', '.cCCDcnnnnnnnc..', '.cCCDcnnneennee.', '.cCCDcnnnEEnnEE.', '.cCCDcnnnnnnnn..', '.cCCCDcnnnnnnc..', '..cCCCDcccccc...', '..cCrCrCrCrc....', '...cCCCCCCc.....'] },
  papangu: { cx: 8, cy: 9, K: { w: 'osso1', W: 'osso3', S: 'osso4', r: 'chita3', k: 'breu1' }, M: ['..wW......Ww....', '..wWW....WWw....', '..wWWWWWWWWw....', '..wWWWWWSSWWw...', '..wWWWWWWSSWw...', '..wWWWkkkWkkk...', '..wWWWkeeWkee...', '..wWWWkEEWkEE...', '..wWWWWWWWWWw...', '..wWWWrkrkrkr...', '..wwWWWkrkrk....', '...wWWWWWWw.....', '....wwwwww......'] },
  capitao: { cx: 11, cy: 12, K: { c: 'osso2', C: 'osso3', S: 'osso4', d: 'osso1', y: 'palha3', Y: 'palha4', r: 'chita3', k: 'breu0', b: 'roxo1' }, M: ['.S..................S.', '.SC................CS.', '.dSC..............CS..', '..dSC............CSd..', '...dSCC........CCSd...', '....dCSSyYrYyYrSCd....', '......dCSSSSSSSSd.....', '......cCSSSSSSSSC.....', '......cCSnnnSSnnnS....', '......cCSneeSSneeS....', '......cCSnEESSnEES....', '.......cCSnnSSSnnC....', '.......cCCSSSSSSSSC...', '........cCCSSSSSSSS...', '.........cCCSSSSkSk...', '..........cCCSSSSSS...', '......bbbbbkkSkSkS....', '......bbbbbbb.........'] }
};
for (const k in CABO) { const o = CABO[k], K = { n: PO.breu[0], e: PO.lume[3], E: PO.lume[2] }; for (const l in o.K) { const m = o.K[l].match(/([a-z]+)(\d)/); K[l] = PO[m[1]][m[2]]; } o.K = K; }
/** Cada Oco: roupa, arma e medidas */
const TRAJE = {
  brincante: { k: .95, w: .95, casaco: PO.chita, calca: PO.trapo, manga: PO.palha, arma: 'pau', len: 13, franja: PO.palha },
  guarda: { k: 1, w: 1.08, casaco: PO.anil, calca: PO.trapo, manga: PO.anil, arma: 'espada', len: 14, escudo: 1, franja: PO.palha },
  lanceiro: { k: 1.02, w: .92, casaco: PO.folha, calca: PO.trapo, manga: PO.folha, arma: 'lanca', len: 23, capa: PO.folha },
  papangu: { k: .92, w: .9, casaco: PO.roxo, calca: PO.roxo, manga: PO.chita, arma: 'laminas', len: 9, franja: PO.chita },
  capitao: { k: 1.34, w: 1.2, casaco: PO.roxo, calca: PO.breu, manga: PO.ferro, arma: 'montante', len: 25, capa: PO.chita }
};
for (const k in TRAJE) { const o = TRAJE[k]; o.S = { alto: 1, rc: 7.6, k: o.k, w: o.w, L: 6.45, hd: 4.4, al: 1.02, skin: R.moreno }; }
/* ---------- movimentos próprios ---------- */
const pernas = (k, u) => { const z = capta(k, u * CAPTA[k].length, 1); return { a: z.a, b: z.b, y: z.y, ht: z.ht, l: z.l }; };
const LAN = { HA: [2.4, -5.4, 1], HB: [8, -6.6, -1], bd: [.94, -.34] };
const OCL = {
  idle: { n: 48, dur: 96, loop: 1, sw: 1, v: [.3, 0], fn: u => ({ y: -12.2 + S1(u) * .22, x: S1(u - .25) * .3, br: S1(u - .1) * .3, l: .2 + S1(u - .1) * .02, c: .3, h: -.24 + S1(u - .3) * .05, a: [3.6, 0, 0], b: [-3, 0, .08], tw: -.2, A: [-.12 + S1(u - .15) * .05, .22], w: .5, B: [.12 - S1(u - .2) * .05, .3] }) },
  anda: { n: 40, dur: 40, loop: 1, sw: 1, v: [.6, 0], fn: u => ({ ...pernas('walk', u), l: .2, h: -.2, tw: -C1(u) * .3, A: [-.1 - C1(u) * .16, .26], w: .5, B: [.1 + C1(u) * .3, .34] }) },
  cerca: { n: 34, dur: 34, loop: 1, sw: 1, v: [.6, 0], fn: u => { const z = pernas('walk', u); return { ...z, y: z.y + 1.2, l: .16, tw: -.4, A: [-.45 + S1(u) * .06, .75], w: 1, B: [.7, 1.4] }; } },
  corre: { n: 36, dur: 36, loop: 1, sw: 1, v: [1.7, 0], fn: u => { const z = pernas('run', u); return { ...z, tw: -C1(u) * .5, A: [-1 - C1(u) * .2, .4], w: .1, B: [.4 + C1(u) * .6, 1.4], mood: 'shout' }; } },
  lidle: { n: 48, dur: 96, loop: 1, sw: 1, v: [.3, 0], fn: u => ({ ...OCL.idle.fn(u), ...LAN, bd: [.3, -.95], HA: [3.6, -4.6 + S1(u) * .2, 1], HB: [4.8, -8.6 + S1(u) * .2, 1] }) },
  landa: { n: 40, dur: 40, loop: 1, sw: 1, v: [.6, 0], fn: u => ({ ...pernas('walk', u), l: .14, h: -.14, ...LAN, bd: [.4, -.92], HA: [3.6, -4.6, 1], HB: [5.2, -8.4, 1] }) },
  lcerca: { n: 34, dur: 34, loop: 1, sw: 1, v: [.6, 0], fn: u => { const z = pernas('walk', u); return { ...z, y: z.y + 1, l: .22, tw: -.3, ...LAN, bd: [.98, -.2 + S1(u) * .04] }; } },
  lcorre: { n: 36, dur: 36, loop: 1, sw: 1, v: [1.7, 0], fn: u => ({ ...pernas('run', u), ...LAN, bd: [.99, -.1] }) },
  lanca: { n: 41, dur: 40, sw: 1, fio: 0, keys: [{ t: 0, y: -11.8, l: .2, a: [4.4, 0, 0], b: [-3.6, 0, .1], ...LAN }, { t: 10, x: -3, y: -10.4, l: -.04, a: [4.2, 0, -.1], b: [-6, 0, .1], tw: -.9, h: .02, HA: [-4.4, -5.6, 1], HB: [3, -6.2, -1], bd: [1, -.04] }, { t: 16, x: -3.4, y: -10, l: -.08, a: [4.4, -.8, -.2], b: [-6.2, 0, .1], tw: -1, h: .04, HA: [-5.4, -5.6, 1], HB: [2.4, -6.2, -1], bd: [1, -.02] }, { t: 19, x: 4, y: -9.2, l: .5, c: .4, a: [9.4, 0, 0], b: [-7, 0, .9], tw: .9, h: -.22, HA: [6.8, -7, 1], HB: [9.8, -7.4, -1], bd: [1, .02], hot: 1 }, { t: 26, x: 4, y: -9.2, l: .5, c: .4, a: [9.4, 0, 0], b: [-7, 0, .9], tw: .9, h: -.2, HA: [6.4, -6.9, 1], HB: [9.6, -7.3, -1], bd: [1, .02] }, { t: 40, y: -11.8, l: .2, a: [4.4, 0, 0], b: [-3.6, 0, .1], ...LAN }] },
  gua: { n: 34, dur: 34, loop: 1, sw: 1, v: [.5, 0], fn: u => { const z = pernas('walk', u); return { ...z, y: z.y + 1.6, l: .22, h: -.1, tw: .3, A: [-.7, .6], w: .9, B: [1.15, .55] }; } },
  gpara: { n: 24, dur: 60, loop: 1, sw: 1, v: [.3, 0], fn: u => ({ y: -11.4 + S1(u) * .2, l: .2, h: -.1, a: [4.6, 0, 0], b: [-4.2, 0, .14], tw: .3, A: [-.7, .6], w: .9 + S1(u) * .04, B: [1.15, .55 + S1(u) * .03] }) },
  esbarra: { n: 31, dur: 30, sw: 1, v: [1, 0], keys: [{ t: 0, y: -11.4, l: .2, a: [4.6, 0, 0], b: [-4.2, 0, .14], A: [-.7, .6], w: .9, B: [1.15, .55] }, { t: 10, x: -2, y: -10.6, l: -.06, a: [4, -.6, -.1], b: [-5, 0, .1], A: [-.9, .8], w: .9, B: [.6, 1.5], tw: -.6 }, { t: 14, x: 4, y: -10, l: .5, a: [8.4, 0, 0], b: [-6.4, 0, .8], A: [-1, .5], w: .7, B: [1.6, .05], tw: -.9, h: -.2 }, { t: 20, x: 3.8, y: -10, l: .46, a: [8.2, 0, 0], b: [-6.2, 0, .8], A: [-1, .5], w: .7, B: [1.55, .1], tw: -.9, h: -.2 }, { t: 30, y: -11.4, l: .2, a: [4.6, 0, 0], b: [-4.2, 0, .14], A: [-.7, .6], w: .9, B: [1.15, .55] }] },
  salto: { n: 45, dur: 44, sw: 1, fio: 4, v: [1, 0], keys: [{ t: 0, y: -11.8, l: .16, a: [4, 0, 0], b: [-4, 0, .1], A: [-.4, .7], w: .9, B: [.6, 1.2] }, { t: 10, y: -7.6, l: .6, c: 1, a: [4.4, 0, 0], b: [-3.8, 0, .4], A: [-1, .4], w: .4, B: [-.6, .5], h: -.1 }, { t: 15, y: -14, l: .1, a: [2.6, -3, .8], b: [-3.6, -2.6, 1], A: [3, .5], w: .4, B: [2.6, .5], h: .1 }, { t: 22, y: -14, l: -.1, a: [4.4, -6, .4], b: [-2.6, -5.4, 1], A: [3.5, .7], w: .6, B: [3.1, .6], h: .12 }, { t: 27, y: -11, l: .4, a: [5.6, -2, 0], b: [-5, -1.6, .7], A: [2, .2], w: .1, B: [1.6, .3], hot: 1 }, { t: 30, x: 2, y: -7.8, l: .74, c: .9, a: [7.6, 0, 0], b: [-6.4, 0, .9], A: [.8, .1], w: .1, B: [.6, .2], h: -.3, hot: 1 }, { t: 36, x: 2, y: -7.8, l: .74, c: .9, a: [7.6, 0, 0], b: [-6.4, 0, .9], A: [.72, .1], w: .1, B: [.5, .2], h: -.3 }, { t: 44, y: -11.8, l: .16, a: [4, 0, 0], b: [-4, 0, .1], A: [-.4, .7], w: .9, B: [.6, 1.2] }] },
  dor: { n: 17, dur: 16, sw: 1, v: [-1, 0], keys: [{ t: 0, x: -1, y: -11.6, l: -.2, a: [4.6, -.6, -.2], b: [-3.4, 0, 0], A: [.4, .7], w: .4, B: [-.6, .8], h: .3 }, { t: 5, x: -2.6, y: -11, l: -.36, a: [4.6, -.4, -.2], b: [-5, 0, 0], A: [.8, .9], w: .3, B: [-1, .8], h: .4 }, { t: 16, y: -11.8, l: .16, a: [4, 0, 0], b: [-4, 0, .1], A: [-.2, .5], w: .8, B: [.4, .8] }] },
  aberto: { n: 30, dur: 60, loop: 1, sw: 1, fn: u => ({ y: -6.6 + S1(u) * .3, l: .62 + S1(u - .1) * .05, c: 1.2, a: [5, 0, 0], b: [-3.4, 0, .9], A: [.5 + S1(u) * .06, .2], w: -.5, bl: .8, B: [.3, .3], h: -.4 + S1(u - .2) * .08, tw: .2 }) },
  some: { n: 27, dur: 26, sw: 1, v: [0, 0], keys: [{ t: 0, x: -1, y: -11.4, l: -.3, a: [4, 0, 0], b: [-4, 0, 0], A: [.9, .8], w: .4, B: [-1, .7], h: .4 }, { t: 8, x: -1, y: -9, l: -.1, a: [4.4, 0, 0], b: [-3, 0, .6], A: [.5, .4], w: 0, B: [-.4, .4], h: .2 }, { t: 15, y: -5, l: .5, c: 1, a: [5, 0, 0], b: [-3, 0, .9], A: [.3, .2], w: -.3, B: [.2, .2], h: -.4 }, { t: 26, y: -2.6, l: 1.2, c: 2, a: [5.4, 0, 0], b: [-4, 0, 1.2], A: [.9, .1], w: .4, B: [.8, .1], h: .3, gnd: 1 }] }
};
OCL.cai = { ...CLIP.derruba, sw: 1 }; OCL.corte = { ...CLIP.s0 }; OCL.volta = { ...CLIP.s1 }; OCL.talho = { ...CLIP.s3 }; OCL.pesado = { ...CLIP.pesa }; OCL.giro = { ...CLIP.s2 }; OCL.rola = { ...CLIP.roll };
for (const k in OCL) OCL[k].nome = k;
/** Corpo vazio vestido */
function corpoO(M, O, o) {
  const { X, tp, L, hot } = o, z = O.z, [hip, ch, nk, hd, As, Ae, Ah, Bs, Be, Bh, ao, ak, aa, ah, at, bo, bk, ba, bh, bt] = O.P, q0 = X.k / .95, tr = O.tr, cs = Math.cos(tr), sn = Math.sin(tr), C = (u, v) => [ch[0] + (u * cs - v * sn) * q0, ch[1] + (u * sn + v * cs) * q0], esc = r => LO.get(r) || LO.set(r, LONGE(r)).get(r), r = v => v * q0;
  const perna = (h, j, a, H, t, lg) => { const c = lg ? esc(X.calca) : X.calca, b = lg ? POL.breu : PO.breu; M.tubo([[h[0], h[1], r(2)], [j[0], j[1], r(1.7)], [a[0], a[1], r(1.3)]], u => u > .78 ? b : c); M.tubo([[H[0], H[1] - .2, r(1)], [t[0], t[1] - .1, r(.9)]], b, { b: 3 }); };
  const braco = (s, e, h, lg) => { const c = lg ? esc(X.casaco) : X.casaco, m = lg ? esc(X.manga) : X.manga; M.tubo([[s[0], s[1], r(1.85)], [e[0], e[1], r(1.4)], [h[0], h[1], r(1.2)]], u => u < .55 ? c : u > .86 ? PO.breu : m); M.p(h[0], h[1], PO.lume[1]); };
  const arma = (h, dir, m, lg) => { const [x, y] = h, c = Math.cos(dir), s = Math.sin(dir), q = (u, v) => [x + c * u * m - s * v, y + s * u * m + c * v], T = { lx: s * .9 + .1, ly: -c * .9 - .1, cl: .1, es: -.1 }, F = hot ? [PO.lume[1], PO.lume[2], PO.lume[3], PO.lume[4], PO.lume[4]] : PO.ferro, W = PO.palha;
    if (X.arma === 'pau') { M.tubo([[...q(1, 0), .9], [...q(9, 0), 1.2], [...q(13, -.4), 1]], hot ? F : W, T); M.linha(q(-2.4, 0), q(.4, 0), PO.chita[2]); M.linha(q(1.2, -1.6), q(1.2, 1.6), PO.chita[3]); }
    else if (X.arma === 'espada') { M.tubo([[...q(1.6, 0), .9], [...q(10, 0), 1.05], [...q(14, -.6), .5]], F, T); M.linha(q(-2.6, 0), q(.6, 0), PO.breu[3]); M.linha(q(1.2, -1.8), q(1.2, 1.8), PO.palha[3]); }
    else if (X.arma === 'lanca') { M.tubo([[...q(-9, 0), .8], [...q(17, 0), .8]], W, T); M.tubo([[...q(17, 0), 1.5], [...q(20, 0), 1.1], [...q(23, 0), .4]], F, T); for (let i = 0; i < 3; i++) M.linha(q(16, 0), [q(16, 0)[0] - 3 - i + Math.sin(o.t * .14 + i) * .8, q(16, 0)[1] + 3 + i * 1.3], [PO.chita[3], PO.palha[3], PO.lume[2]][i]); }
    else if (X.arma === 'laminas') { M.tubo([[...q(1, 0), .8], [...q(6, .4), .95], [...q(9, 1.6), .4]], lg ? POL.ferro : F, T); M.p(...q(.4, -1), PO.palha[3]); }
    else { M.tubo([[...q(3, 0), 1.7], [...q(17, 0), 2], [...q(22, -.6), 1.8], [...q(25, -2), .5]], F, T); M.linha(q(-6, 0), q(2, 0), PO.breu[3]); M.linha(q(-6, .8), q(2, .8), PO.chita[1]); M.linha(q(2.6, -3.4), q(2.6, 3.4), PO.palha[3]); M.linha(q(3.4, -3.4), q(3.4, 3.4), PO.palha[1]); for (const u of [7, 11, 15]) M.p(...q(u, 0), PO.lume[hot ? 4 : 2]); } };
  if (X.capa) { M.tubo(L[0].map((p, i) => [p[0], p[1], r(1.4 + i * .5)]), esc(X.capa), { lx: 0, ly: -1 }); M.tubo(L[1].map((p, i) => [p[0], p[1], r(1.2 + i * .36)]), X.capa, { lx: .2, ly: -1 }); }
  if (X.arma === 'laminas') arma(Bh, giroA(O.dir, O.dir, 0) - .35, .9, 1); braco(Bs, Be, Bh, 1); perna(bo, bk, ba, bh, bt, 1); perna(ao, ak, aa, ah, at, 0);
  M.tubo([[hip[0], hip[1] + .4, r(2.6)], [lerp(hip[0], ch[0], .5), lerp(hip[1], ch[1], .5), r(2.5)], [ch[0], ch[1], r(3.05)], [...C(0, -1.2), r(2.2)]], (u, s) => u < .16 ? X.manga : u > .3 && u < .38 ? PO.breu : X.casaco);
  // barra desfiada e rasgo por onde se vê o escuro
  const f = X.franja || X.capa; for (let i = -3; i <= 3; i++) { const x = hip[0] + i * q0 * .95, n = 3 + ((i * i + 1) % 3), b = Math.sin(o.t * .09 + i) * .5 - (o.vx || 0) * .5; M.linha([x, hip[1] + r(1.4)], [x + b, hip[1] + r(1.4) + n * q0], f[i & 1 ? 1 : 3]); } { const a = C(.6, 1), b = C(1.6, 3.4); M.linha(a, b, PO.breu[0]); M.linha([a[0] + 1, a[1]], [b[0] + 1, b[1]], PO.breu[1]); M.p(...C(1.4, 2.2), PO.lume[1]); }
  const H = CABO[tp]; M.carimbo(H.M, o.apaga ? { ...H.K, e: PO.breu[2], E: PO.breu[2] } : H.K, hd[0], hd[1] - (q0 > 1.2 ? 1 : 0), H.cx, H.cy, O.hr); if (tp === 'brincante' || tp === 'guarda') for (let i = 0; i < 4; i++) { const c = Math.cos(O.hr), s = Math.sin(O.hr), p = [hd[0] - (5.4 - i * .8) * c + s * 2, hd[1] - (5.4 - i * .8) * s - c * 2]; M.linha(p, [p[0] - 1.2 - (o.vx || 0) * 1.4 + Math.sin(o.t * .12 + i) * .6, p[1] + 5 + i % 2 * 2 - Math.abs(o.vx || 0)], [PO.chita[3], PO.palha[3], PO.lume[2], PO.anil[3]][i]); }
  arma(Ah, O.dir, O.m); if (X.arma === 'lanca' || X.arma === 'montante') M.tubo([[Bh[0], Bh[1], r(1.2)], [Bh[0] + .1, Bh[1], r(1.2)]], PO.breu); braco(As, Ae, Ah, 0);
  if (X.escudo && !o.semEscudo) { const x = Bh[0] + 1, y = Bh[1]; for (let j = -8; j <= 8; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i / 4.6, j / 7.6); if (d < 1) M.p(x + i, y + j, d > .78 ? PO.palha[i + j < 0 ? 4 : 2] : d > .62 ? PO.anil[1] : (i - j + 40) % 9 < 2 ? PO.lume[4] : j < -1 ? PO.lume[2] : PO.anil[3]); } for (const [i, j] of [[0, -7], [0, 7], [-4, 0], [4, 0]]) M.p(x + i, y + j, PO.chita[3]); }
}
const LO = new Map();
const OcoArt = {
  /** Um quadro parado, para as folhas de sprites */
  get(tp, st, f) { return sprF(`oc:${tp}:${st}:${f}`, () => { const C = OCL[st], X = TRAJE[tp], q = this.quadros(tp, st)[f], M = this.telaS || (this.telaS = new Mini(170, 128, 82, 98)); M.limpa(); corpoO(M, osso(q.z, q.J, true), { X, tp, L: X.capa ? q.L.slice(0, 2) : null, hot: q.z.hot > .3, t: f, vx: 0 }); M.borda(PXBORDA); if (q.T && C.fio) luaP(M, q.T, 'V', false); return M.spr(); }); },
  baked: {}, quadros(tp, st) { const k = tp + st; return this.baked[k] || (this.baked[k] = assar(TRAJE[tp].S, { ...OCL[st], len: TRAJE[tp].len + .6 }, FIOP)); },
  /** Desenha ao vivo, misturando a pose anterior com a nova */
  vivo(g, e, st, f, x, y, fl, wh, o = {}) {
    const tp = e.tp, X = TRAJE[tp], C = OCL[st], F = this.quadros(tp, st), q = F[clamp(f | 0, 0, C.n - 1)], N = osso(q.z, q.J, true), A = e.viva || (e.viva = { t: e.t, L: FIOP.slice(0, 2).map(o => new Fio(o.n, o.seg * X.k, o)), f: e.f }), dt = clamp(e.t - A.t, 0, 4); A.t = e.t;
    if (A.st !== st) { A.de = A.O; A.k = 0; A.d = !A.O || A.f !== e.f ? 1 : st === 'dor' ? 2 : /^(anda|cerca|corre|gua|l)/.test(st) ? 10 : 7; A.st = st; } if (A.f !== e.f) { for (const l of A.L) if (l.p) for (const n of l.p) { n[0] = -n[0]; n[2] = -n[2]; } A.f = e.f; } A.k += dt; const u = clamp((A.k + 1) / (A.d + 1), 0, 1), O = u < 1 && A.de ? junta(A.de, N, macio(u)) : N; A.O = O;
    const vx = e.vx * e.f; if (X.capa) for (let s = 0; s < Math.max(dt, A.L[0].p ? 0 : 30); s++) A.L.forEach((l, i) => { const [a, b] = FIOP[i].at, w = turn2(a * X.k, b * X.k, O.tr); l.step(O.P[1][0] + w[0], O.P[1][1] + w[1], -vx - .25, -(e.ground ? 0 : e.vy), e.t + s); });
    const M = this.tela || (this.tela = new Mini(170, 128, 82, 98)), hot = q.z.hot > .3; M.limpa(); corpoO(M, O, { X, tp, L: X.capa ? A.L.map(l => l.pts) : null, hot: hot && !o.semLuz, t: e.t, vx, ...o }); M.borda(PXBORDA); if (q.T && C.fio) luaP(M, q.T, 'V', false); const c = M.pinta(wh); g.save(); g.translate(Math.round(x), Math.round(y)); if (fl) g.scale(-1, 1); if (o.a !== undefined) g.globalAlpha = o.a; g.drawImage(c, -M.ox, -M.oy); g.restore();
  }
};
ELP.V = [PO.lume[0], PO.lume[1], PO.lume[1], PO.lume[2], PO.lume[3]];
/* ---------- os homens da Concessão: terno claro, lâmpada no lugar do rosto ---------- */
{
  const L = { g: PO.palha[1], G: PO.palha[3], L: hex('#ffe9a0'), W: hex('#ffffff'), k: PO.breu[1], y: PO.palha[2], n: PO.breu[0], e: hex('#ffffff'), E: hex('#ffe9a0'), c: PO.osso[2], C: PO.osso[3] };
  CABO.fiscal = { cx: 7, cy: 7, K: L, M: ['.....ggG......', '...gGLLLGg....', '..gGLLWWLGg...', '..gLLWWWWLg...', '..gLLWyWyLg...', '..gGLWWyWLg...', '..gGLLWWLGg...', '...gGLLLGg....', '....kyyyk.....', '....kkkkk.....', '....cCCCc.....'] };
  CABO.lampada = { cx: 8, cy: 14, K: L, M: ['....kkkkkkk.....', '....kkkkkkk.....', '....kkkkkkk.....', '....yyyyyyy.....', '..kkkkkkkkkkk...', '....gGLLLGg.....', '...gGLLWWLGg....', '...gLLWWWWLg....', '...gLWyWWyLg....', '...gLWWyyWLg....', '...gGLLWWLGg....', '....gGLLLGg.....', '.....kyyyk......', '.....kkkkk......', '....cCCCCc......', '....cCkCCc......'] };
  TRAJE.fiscal = { k: 1, w: .98, casaco: PO.osso, calca: PO.trapo, manga: PO.osso, arma: 'espada', len: 14, franja: PO.breu }; TRAJE.lampada = { k: 1.2, w: .92, casaco: PO.osso, calca: PO.breu, manga: PO.osso, arma: 'espada', len: 14, franja: PO.breu };
  for (const k of ['fiscal', 'lampada']) { const o = TRAJE[k]; o.S = { alto: 1, rc: 7.6, k: o.k, w: o.w, L: 6.45, hd: 4.4, al: 1.02, skin: R.moreno }; }
}
