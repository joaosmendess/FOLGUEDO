/* =====================================================================
   MÓDULO 5I — GENTE EM PIXEL
   Os moradores no mesmo desenho do Caio: um ponto por pixel, cabeça feita à
   mão, roupa sobre o esqueleto. Andar e correr usam o movimento capturado.
   ===================================================================== */
const GP = {
  escura: ramp('341619 5a2b27 7c4333 9f5f40 c98a5e'), morena: PX.pele, clara: ramp('5a3030 8f5143 bd7a5b dda27a f7cfa6'), pardo: ramp('452026 73402f 9d6243 c4895c e8b98a'), palida: ramp('5a5078 8f86ac c0b8cc e2dce0 fbf6f2'),
  rosa: ramp('5a1444 98265e d83f86 f774ae ffc2dc'), laranja: ramp('5a2110 96401a d4681f f59a3c ffcf7e'), roxo: ramp('24123f 40246c 66409c 8f66c8 bf9cec'), verde: ramp('0c3020 1b5636 338a4c 63bb66 a8e39a'), mata: ramp('06303a 0c5a60 159088 3fc4a8 a4f0cf'), cinza: ramp('545068 7c7890 aaa6b8 d6d3da fbfaf6'), palha: ramp('5c3c1c 8f6428 c99a40 ebc868 fdeea8'), caqui: ramp('2c2a20 4a4634 6e694c 948e68 bcb68e'), breu: ramp('0f0a22 1d1540 33265e 4f3f86 7a68b4')
};
const VESTE = {
  marlene: { k: .97, pele: GP.escura, top: PX.ouro, bot: PX.azul, pe: GP.rosa, manga: .34, fem: 1, cab: PX.cab, cor: GP.rosa },
  tonho: { k: .72, pele: GP.morena, top: PX.rubro, bot: GP.mata, pe: GP.cinza, manga: .34, calca: .5, cab: PX.cab, prop: 'bola', cor: PX.rubro },
  zefinha: { k: .9, g: 1.22, pele: GP.escura, top: GP.mata, bot: GP.rosa, pe: PX.couro, manga: .5, saia: .8, avental: 1, fem: 1, velha: 1, cab: GP.laranja, prop: 'panela', cor: GP.laranja },
  biu: { k: .97, pele: GP.morena, top: GP.cinza, bot: GP.caqui, pe: PX.couro, manga: .5, calca: .62, velha: 1, cab: GP.cinza, prop: 'remo', cor: GP.palha },
  julia: { k: .95, pele: GP.pardo, top: GP.roxo, bot: GP.caqui, pe: PX.couro, manga: .75, fem: 1, cab: ramp('2a1520 4a2a28 74452f a06a3e cf9a5c'), longo: 1, prop: 'caderno', cor: GP.roxo },
  mestre: { k: .96, g: 1.06, pele: GP.escura, top: GP.rosa, bot: PX.azul, pe: PX.couro, manga: .9, capa: PX.ouro, velha: 1, cab: GP.cinza, cor: PX.ouro },
  moca: { k: .95, pele: GP.palida, top: GP.breu, bot: GP.breu, pe: GP.breu, manga: .9, saia: .97, capa: GP.breu, fem: 1, cab: GP.breu, cor: GP.breu },
  lindalva: { k: .95, g: 1.06, pele: GP.pardo, top: GP.laranja, bot: GP.mata, pe: PX.couro, manga: .4, saia: .84, fem: 1, cab: PX.cab, prop: 'pandeiro', cor: GP.mata },
  cicero: { k: .98, g: 1.06, pele: GP.clara, top: GP.verde, bot: GP.caqui, pe: PX.couro, manga: .4, cab: ramp('2a1520 4a2a28 74452f a06a3e cf9a5c'), prop: 'pandeiro', barba: 1, cor: GP.verde }
};
VESTE.vo = { k: .97, pele: GP.morena, top: GP.cinza, bot: GP.caqui, pe: PX.couro, manga: .5, velha: 1, cab: GP.cinza, capa: PX.rubro, cor: PX.rubro };
/** Alto da cabeça, 20 colunas; o rosto entra logo abaixo, na coluna 3 */
const TOPO = {
  marlene: ['....hhh.............', '...hHIHh............', '...hHHHHh...........', '....hHHh............', '.....hhhhhHHh.......', '.....hhHHiIHHh......', '....hHHHiIIHHHh.....', '...hHHHHiIHHHHHh....', '...hHHHHHHHHHHHh....', '...rrRRRRRRRQQQ.....', '...hrrRRRRRRRQQ.....', '...hHhHhhsHhSsh.....'],
  tonho: ['....................', '.......hhHHh........', '.....hhHHiIHHh......', '....hHHHiIHHHHh.....', '...hHHHHHHHHHHHh....', '...hHHhHHHHhHHHh....', '...hHHHhHHhhHhhH....', '...hhHhHhhsHhSsh....'],
  zefinha: ['.......hHHHh........', '.....hHHHiiHHh......', '....hHHHiiiiiHh.....', '...hHHHHiiIiiHHh....', '...hHHHHHiiiHHHh....', '..hHHHHHHHHHHHHh....', 'hHHhHHHhhHHHhhh.....', 'iHhhHHhdsssssss.....'],
  biu: ['......pPPPPp........', '.....pPPPQQPp.......', '.....pPPPQQPp.......', '.....rrrrRRRR.......', '.ppPPPPPPQQQQPPpp...', 'pPPPPPPPQQQQQQPPPp..', '..pppppppppppppp....', '...hHhddddddddd.....', '...HHhdsdsssss......'],
  julia: ['.......hhHHhh.......', '.....hHHHiiIHHh.....', '....hHHHHiIIHHHh....', '...hHHHHHHiIHHHHh...', '...hHHHHHHHHHHHHh...', '..hHHHHhhHHHHhhHh...', '..hHHHhdddHhddsh....', '..hHHHhdsssssss.....'],
  mestre: ['.........y..........', '.........Y..........', '........yYY.........', '........rRQ.........', '...y....wWX....y....', '...R...rRRRQ...R....', '..wWX..wcXX..wWX....', '..wcX.wWcXXX.wcX....', '..yYYYYYYYYYYYYy....', '..aeAaeAAeAAeAAa....', '..yyyYYYYYYYYYyy....', '...hHhddddddddd.....'],
  moca: ['......hHHHHh........', '....hHHHiiHHHh......', '...hHHHiiiiHHHh.....', '..hHHHHHiiHHHHHh....', '..hHHHhhhhhhHHHH....', '..hHHhnnnnnnnhHH....', '..hHhnnnnnnnnnhH....', '..hHhnnNNnNNnnh.....'],
  lindalva: ['......hhHHHHh.......', '....hHHHiIIHHHh.....', '...hHHHiIIIHHHHh....', '..hHHHHHiIHHHHHHh...', '..hHHfFHHHHHHHHHh...', '.hHHfFyFHHHHHHHHh...', '.hHHHfFHHHHhHHhHH...', '.hHHHHhhHhhhshhsh...', '.hHHHhHdsssssss.....'],
  cicero: ['......rRRRRr........', '....rRRRRQQQRr......', '...rRRRRRQQQQRr.....', '...rRRRRRRQQQRR.....', '...rrRRRRRRRRRRRRR..', '...hrrrrrrrrrrrrrrr.', '...hHhhddddddddd....', '...hHhdhsssssss.....']
};
TOPO.vo = TOPO.biu;
/** Rosto: sete linhas de 14; muda olho e boca conforme o humor */
const rostoG = (mood, X) => {
  const fala = mood === 'talk' || mood === 'shout', medo = mood === 'scared' || mood === 'hurt', ri = mood === 'joy', fecha = mood === 'blink' || mood === 'sleep', L = fecha ? ['ssssss', 'hhshhs'] : ri ? ['ssssss', 'kkskks'] : medo ? ['wwswws', 'wkswks'] : ['wkswks', 'wkswks'], B = ri ? ['swwws', 'smmms'] : fala ? ['smmms', 'smmss'] : medo ? ['ssmms', 'ssmms'] : X.fem ? ['ssMMs', 'sssdd'] : ['ssddd', 'sssss'];
  const R = ['hHhhdhsssssss.', 'hHhdSd' + L[0] + '..', '.hhdsd' + L[1] + '..', '.hhhdsssssssS.', '..hhdsss' + B[0].slice(0, 4) + 'd.', '....ddss' + B[1].slice(0, 3) + 'd..', '.....ddsss....']; if (X.velha) { R[0] = 'hHhhdhddsdds..'; }
  if (X === VESTE.biu || X === VESTE.mestre || X === VESTE.vo) { R[3] = '.hhbbdsssssS..'; R[4] = '..hbBBbBBBBBb.'; R[5] = fala || ri ? '...bBBBmmmBb..' : '...bBBBBBBBb..'; R[6] = '....bBBBBBb...'; if (X === VESTE.mestre) R.push('.....bBBBb....', '......bBb.....'); }
  if (X.barba) { R[4] = '..hhddds' + (fala || ri ? 'mmm' : 'ddd') + 'dd.'; R[5] = '....ddddddd...'; } return R;
};
/** Cabeça completa, com giro */
function cabecaG(M, x, y, a, id, mood, t = 0) {
  const X = VESTE[id], T = TOPO[id], P = X.pele, C = X.cab, F = id === 'biu' ? GP.palha : null, fx = id === 'marlene' ? GP.rosa : id === 'cicero' ? GP.laranja : PX.rubro, K = { h: C[0], H: C[1], i: C[2], I: C[3], s: P[3], S: P[4], d: P[2], n: hex('#0c0718'), N: P[1], k: hex('#1a0c1c'), w: hex('#fff6e8'), m: hex('#6a1c30'), M: PX.rubro[3], r: fx[1], R: fx[2], Q: fx[3], b: GP.cinza[2], B: GP.cinza[4], p: GP.palha[1], P: GP.palha[2], y: PX.ouro[2], Y: PX.ouro[3], a: PX.azul[1], A: PX.azul[2], e: ELP.H[4], W: PX.pano[3], X: PX.pano[4], c: PX.azul[1], f: GP.rosa[2], F: GP.rosa[3] };
  if (id === 'biu' || id === 'vo') K.Q = GP.palha[3]; if (id === 'zefinha' || id === 'moca') { K.h = C[1]; K.H = C[2]; K.i = C[3]; K.I = C[4]; if (id === 'moca') { K.h = C[0]; K.H = C[2]; } } if (X.velha && id !== 'zefinha') { K.h = GP.cinza[1]; K.H = GP.cinza[3]; }
  const R = rostoG(mood, X).map(l => (id === 'lindalva' ? 'hHH' : id === 'julia' ? '.hH' : id === 'moca' ? '.hH' : '...') + l + '...'); if (id === 'julia') { for (const j of [1, 2]) R[j] = R[j]; }
  M.carimbo([...T, ...R], K, x, y, 9.5, T.length + .5, a);
}
/** Meio corpo para a moldura do diálogo */
const bustoG = (id, mood) => sprF(`bg:${id}:${mood}`, () => { const M = new Mini(34, 40, 15, 22), X = VESTE[id], g = X.g || 1; if (X.longo) M.tubo([[-5, 0, 3], [-6, 9, 3.4], [-5, 16, 3]], X.cab); if (X.capa) M.tubo([[-6, 10, 4], [-8, 20, 5]], X.capa); M.tubo([[-6 * g, 14, 3.4], [5 * g, 14, 3.4]], X.top); M.tubo([[0, 14, 6 * g], [0, 22, 6.4 * g]], X.top); M.tubo([[-.5, 6, 2.2], [0, 9.6, 2.4]], X.pele, { b: 1 }); if (X.avental) M.tubo([[1, 15, 3.4], [1, 22, 3.6]], GP.cinza, { b: 3 }); if (id === 'mestre') for (let i = 0; i < 4; i++) M.p(3, 11 + i * 2, PX.ouro[3]); cabecaG(M, 0, 0, 0, id, mood); return M.borda(PXBORDA).spr(); });
function corpoG(M, O, o) {
  const { id, X, L, clipe, t } = o, z = O.z, [hip, ch, nk, hd, As, Ae, Ah, Bs, Be, Bh, ao, ak, aa, ah, at, bo, bk, ba, bh, bt] = O.P, q = X.k / .95, g = (X.g || 1) * q, tr = O.tr, C = (u, v) => { const w = turn2(u * q, v * q, tr); return [ch[0] + w[0], ch[1] + w[1]]; }, esc = r => LG.get(r) || LG.set(r, LONGE(r)).get(r);
  const perna = (h, j, a, H, T1, lg) => { const f = r => lg ? esc(r) : r, lim = X.calca || .93; M.tubo([[h[0], h[1], 2.05 * g], [j[0], j[1], 1.7 * q], [a[0], a[1], 1.3 * q]], u => u < lim ? f(X.bot) : f(X.pele), { b: 2 }); M.tubo([[H[0], H[1] - .2, 1.05 * q], [T1[0], T1[1] - .1, .95 * q]], f(X.pe), { b: 2 }); };
  const braco = (s, e, h, lg) => { const f = r => lg ? esc(r) : r; M.tubo([[s[0], s[1], 1.75 * q], [e[0], e[1], 1.35 * q], [h[0], h[1], 1.1 * q]], u => u < X.manga ? f(X.top) : f(X.pele)); M.tubo([[h[0], h[1], 1.25 * q], [h[0] + .1, h[1], 1.25 * q]], f(X.pele), { b: 3 }); };
  if (X.capa) capaG(M, L[1], X.capa, q, id); if (X.longo) { const w = O.w || 0; M.tubo([[hd[0] - 4.6, hd[1] + 1, 2.6], [hd[0] - 5.4 - w * 1.5, hd[1] + 6, 2.7], [hd[0] - 5 - w * 3, hd[1] + 11 - Math.abs(w) * 2, 1.7]], X.cab); }
  braco(Bs, Be, Bh, 1); if (clipe === 'glow') { const [x, y] = Bh, w = Math.sin(t * .08) * .8; M.linha([x, y], [x + w * .4, y + 2], PX.aco[2]); for (let j = 0; j < 7; j++) for (let i = -2; i <= 2; i++) M.p(x + w + i, y + 2 + j, j === 0 || j === 6 ? PX.couro[1] : Math.abs(i) === 2 ? PX.couro[2] : (i + j) & 1 ? hex('#fff3b0') : hex('#ffd45e')); }
  perna(bo, bk, ba, bh, bt, 1); perna(ao, ak, aa, ah, at, 0);
  if (X.saia) saiaG(M, hip, [(aa[0] + ba[0]) / 2, Math.max(aa[1], ba[1])], Math.abs(aa[0] - ba[0]), X, g, id);
  M.tubo([[hip[0], hip[1] + .2, 2.4 * g], [lerp(hip[0], ch[0], .5), lerp(hip[1], ch[1], .5), 2.45 * g], [ch[0], ch[1], 2.95 * g], [...C(0, -1.2), 2.3 * g]], u => u < .14 && !X.saia ? X.bot : u < .22 && !X.saia ? PX.couro : X.top);
  if (X.avental) M.tubo([[lerp(hip[0], ch[0], .75) + 1.3, lerp(hip[1], ch[1], .75), 1.6], [hip[0] + 1.6, hip[1] + 1, 2.2], [hip[0] + 1.8, hip[1] + 6 * q, 2.3]], GP.cinza, { b: 3 }); if (id === 'marlene') { const p = C(.9, .4); for (const [a, b] of [[0, -1], [-1, 0], [0, 0], [1, 0], [0, 1]]) M.p(p[0] + a, p[1] + b, GP.rosa[3]); } if (id === 'mestre') for (let i = 0; i < 4; i++) { const p = C(1.8, -1 + i * 2); M.p(p[0], p[1], PX.ouro[4]); } if (id === 'cicero' || id === 'biu') for (let i = 0; i < 3; i++) { const p = C(1.6, -.6 + i * 2); M.p(p[0], p[1], X.top[id === 'biu' ? 1 : 4]); }
  M.tubo([[...nk, 1.25 * q], [lerp(nk[0], hd[0], .5), lerp(nk[1], hd[1], .5), 1.25 * q]], X.pele, { b: 1 }); cabecaG(M, hd[0], hd[1], O.hr, id, z.mood || 'ok', t);
  const [x, y] = Ah, anda = clipe === 'walk' || clipe === 'fuga' || clipe === 'glow' && X.prop !== 'remo', p = anda || clipe === 'joy' && X.prop !== 'pandeiro' ? null : X.prop;
  if (p === 'bola') { const v = y - 1 - (clipe === 'idle' ? z.bola || 0 : 0); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 11) M.p(x + 2 + i, v + j, i * i + j * j < 2 || (i + j) % 4 === 0 && i * i + j * j > 6 ? PX.azul[1] : PX.pano[j < 0 ? 4 : 3]); }
  if (p === 'panela') { for (let j = 0; j < 5; j++) for (let i = -5; i <= 5; i++) if (Math.abs(i) < 5.6 - j * .8) M.p(x + 3 + i, y - 1 + j, j === 0 ? GP.laranja[4] : GP.laranja[i > 1 ? 1 : 2]); for (let i = 0; i < 4; i++) M.p(x + i * 2, y - 2 - Math.max(0, Math.sin(t * .1 + i)), i & 1 ? GP.palha[4] : PX.rubro[3]); }
  if (p === 'remo') { const e = Math.max(aa[1], ba[1]) + 1; M.linha([x + 1, e], [x + 1, y - 16], PX.couro[3]); M.linha([x + 2, e], [x + 2, y - 14], PX.couro[2]); for (let j = 0; j < 7; j++) for (let i = -1; i < 3; i++) if (j || i > -1 && i < 2) M.p(x + 1 + i, y - 21 + j, PX.couro[i > 0 ? 4 : 3]); }
  if (p === 'caderno') { for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) M.p(x + i - 1, y - 5 + j, i === 0 ? GP.roxo[2] : j % 2 && i > 1 && i < 5 ? GP.cinza[2] : PX.pano[4]); }
  if (p === 'pandeiro') { const r = 4, X0 = x + 2, Y0 = y - 1; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d < r + .4) M.p(X0 + i, Y0 + j, d > 2.8 ? ((Math.atan2(j, i) + t * .12) * 2.6 | 0) & 1 ? PX.ouro[4] : PX.couro[2] : GP.palha[j < 0 ? 4 : 3]); } }
  braco(As, Ae, Ah, 0);
}
/** Saia: fileiras de pano reto, com pregas e barra */
function saiaG(M, hip, pe, passo, X, g, id) {
  const y1 = lerp(hip[1], pe[1], X.saia), n = Math.max(4, Math.round(y1 - hip[1] + 1)); for (let j = 0; j <= n; j++) { const u = j / n, cx = lerp(hip[0], pe[0], u * .75), w = (2.5 + 2.3 * Math.pow(u, .7)) * g + Math.min(2.4, passo * .16) * u, y = hip[1] - 1 + j, barra = id !== 'moca' && j === n - 1, R = barra ? PX.ouro : X.bot; for (let i = -Math.floor(w); i <= w; i++) { if (j === n && (Math.round(i + 20) & 1)) continue; const v = i / w, dob = Math.sin(v * 5.2 + u * 1.2); M.p(cx + i, y, R[clamp(Math.round(2 + v * .9 + dob * .75 - (v < -.7 ? 1 : 0)), 0, 4)]); } }
}
/** Capa: faixa larga que segue o fio, de ponta reta e franjada */
function capaG(M, L, R, q, id) {
  const n = L.length - 1, N = 26; for (let k = 0; k <= N; k++) { const u = k / N, f = u * n, i = Math.min(n - 1, Math.floor(f)), a = L[i], b = L[i + 1], x = lerp(a[0], b[0], f - i), y = lerp(a[1], b[1], f - i), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = (1.6 + 2.5 * u) * q; for (let j = -w; j <= w; j += .5) { if (k === N && Math.round(j) & 1) continue; const v = j / w, dob = Math.sin(v * 4 + u * 2), ponto = id === 'mestre' && u > .2 && u < .84 && (Math.round(u * 13) + Math.round(j)) % 4 === 0; M.p(x + nx * j, y + ny * j, u > .86 && id === 'mestre' ? PX.rubro[v > 0 ? 3 : 2] : ponto ? PX.azul[3] : R[clamp(Math.round(2 + dob - (v < -.6 ? 1 : 0)), 0, 4)]); } }
}
const LG = new Map(), FIOG = [{ n: 7, seg: 2.5, at: [-1.6, -2.2], ph: 0, g: .09 }, { n: 7, seg: 2.4, at: [-.6, -2.4], ph: 1.2, g: .11 }];
GENTE.talk.dur = 84; { const f = GENTE.fuga.fn; GENTE.fuga.fn = (u, id) => f((u + { tonho: .3, zefinha: .55, cicero: .15, marlene: .8, julia: .45, lindalva: .7, biu: .2 }[id] || 0) % 1, id); }
Object.assign(Folk, {
  poses: {}, spec: id => ({ ...PXK, k: VESTE[id].k, w: PXK.w }),
  quadros(id, st) { const C = GENTE[st], k = id + st; return this.poses[k] || (this.poses[k] = assar(this.spec(id), { ...C, fn: u => C.fn(u, id) }, VESTE[id].capa ? FIOG : [])); },
  get(id, st, f = 0) { const C = GENTE[st] || GENTE.idle; f = ((f % C.n) + C.n) % C.n; return sprF(`gp:${id}:${st}:${f}`, () => { const q = this.quadros(id, st)[f], M = this.telaS || (this.telaS = new Mini(112, 100, 54, 76)); M.limpa(); corpoG(M, osso(q.z, q.J, true), { id, X: VESTE[id], L: q.L, clipe: st, t: f / C.n * C.dur }); return M.borda(PXBORDA).spr(); }); },
  /** Ao vivo: um movimento derrete no outro. p guarda a memória do ator */
  vivo(g, p, id, st, t, x, y, fl) {
    if (p.viva && p.viva.st === st && p.viva.k >= 10 && p.viva.fl === fl) { const C = GENTE[st]; p.viva.O = null; const F = Math.floor(t / C.dur * C.n); p.viva.q = [st, F]; return this.get(id, st, F).draw(g, x, y, fl); }
    const C = GENTE[st], q = this.quadros(id, st)[((Math.floor(t / C.dur * C.n) % C.n) + C.n) % C.n], N = osso(q.z, q.J, true), A = p.viva || (p.viva = { k: 9, d: 1 }); if (A.st !== st || A.fl !== fl) { const V = !A.O && A.q ? this.quadros(id, A.q[0])[((A.q[1] % GENTE[A.q[0]].n) + GENTE[A.q[0]].n) % GENTE[A.q[0]].n] : null; A.de = A.fl === fl ? A.O || V && osso(V.z, V.J, true) : null; A.k = 0; A.d = 10; A.st = st; A.fl = fl; } A.k++; const u = clamp(A.k / A.d, 0, 1), O = u < 1 && A.de ? junta(A.de, N, macio(u)) : N; A.O = O; O.w = st === 'fuga' ? 1 : st === 'walk' ? .4 : 0;
    const M = this.telaV || (this.telaV = new Mini(112, 100, 54, 76)); M.limpa(); corpoG(M, O, { id, X: VESTE[id], L: q.L, clipe: st, t }); const c = M.borda(PXBORDA).pinta(); g.save(); g.translate(Math.round(x), Math.round(y)); if (fl) g.scale(-1, 1); g.drawImage(c, -M.ox, -M.oy); g.restore();
  }
});
