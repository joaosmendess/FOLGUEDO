/* =====================================================================
   MÓDULO 35 — CINEMA: planos de câmera, atores, legendas e a rachadura
   ===================================================================== */
CLIMA.festa = { cs: [.98, .9, 1.02], ca: [.66, .56, .94], n: .3, a: .42, v: .75 }; AR.festa = [.5, .4, .46, .22, 0, 0];
CLIMA.treme = { cs: [.8, .88, 1.16], ca: [.44, .5, 1], n: .42, a: .33, v: 1.05 }; AR.treme = [.24, .3, .5, .42, 0, 0];
CLIMA.volta = { cs: [1.0, .97, .94], ca: [.68, .72, .98], n: .03, a: .37, v: .8 }; AR.volta = [.8, .84, .88, .42, .5, .5];
/* ---------- gente que só aparece nas cenas ---------- */
FEITIO.pau = function (m, f, H) { f.ponta = [H[0], H[1], H[2] + .86]; cabo(m, H, -.1, .1, .026, ['rubro', 'ouro'], 5); m.tubo([{ p: V3.add(H, [0, 0, .1]), r: .03, m: T_('madeira') }, { p: V3.add(H, [0, 0, .5]), r: .034, m: T_('madeira') }, { p: V3.add(H, [0, 0, .86]), r: .026, m: T_('madeira') }], 6); };
Object.assign(FIG, {
  caio_pau: { ...FIG.caio, arma: 'pau' },
  vo: { k: 1.1, g: 1.04, pele: 'pele', top: 'lona', bot: 'caqui', cinto: 'couro', calca: .9, manga: .5, palha: 1, fitaC: 'rubro', barba: 'grisalho', cab: 'grisalho', cabelo: 'curto', colar: 'rubro', arma: 'pau', pe: 'couro' },
  virgilio: { ...FIG.capitao, k: 1.3, g: 1.08, oco: 0, olho: 0, pele: 'peleE', barba: 'grisalho', cab: 'grisalho', cabelo: 'curto', arma: null },
  mestra: { k: 1.16, pele: 'peleE', top: 'rosa', bot: 'ouro', saia: .86, roda: .3, fitas: ['rosa', 'ouro', 'branco', 'mata'], barra: 'ouro', cabelo: 'coque', faixa: 'ouro', fem: 1, manga: .8, mangaM: 'rosa', colar: 'ouro', fofa: 1 },
  mestreF: { k: 1.2, pele: 'pele', top: 'mata', bot: 'roxo', manga: 1, mangaM: 'roxo', cone: 1, fitas: ['rosa', 'ouro', 'mata', 'laranja'], saia: .4, roda: .14, barba: 'cabelo', cabelo: 'curto', colar: 'ouro' },
  mestreP: { k: 1.18, g: 1.1, pele: 'peleE', top: 'anil', bot: 'branco', manga: 1, mangaM: 'ouro', palha: 1, fitaC: 'ouro', fitas: ['rubro', 'ouro', 'mata', 'anil', 'rosa', 'branco'], saia: .42, roda: .13, cabelo: 'curto', barba: 'grisalho', cab: 'grisalho', colar: 'rubro' },
  mestraL: { k: 1.12, pele: 'pele', top: 'branco', bot: 'anil', saia: .9, roda: .28, fitas: ['anil', 'branco', 'azulC'], barra: 'ouro', lenco: 'branco', fem: 1, manga: .7, mangaM: 'branco', colar: 'azulC' },
  festaA: { k: 1.06, pele: 'peleE', top: 'laranja', bot: 'jeans', manga: .4, cabelo: 'curto', palha: 1, fitaC: 'mata', pe: 'couro' }, festaB: { k: 1.02, pele: 'pele', top: 'mata', bot: 'rosa', saia: .7, roda: .22, fitas: ['rosa', 'laranja', 'branco'], cabelo: 'longo', fem: 1, manga: .4 }, festaC: { k: 1.08, pele: 'peleC', top: 'roxo', bot: 'caqui', manga: .5, cabelo: 'curto', barba: 'cabelo', pe: 'breu' },
  boneco: { k: 1.1, g: 1.1, oco: 1, cabeca: 'lona', olho: 'tinta', pele: 'palha', top: 'caqui', bot: 'anil', manga: .7, mangaM: 'caqui', palha: 1, fitaC: 'rubro', fitas: ['palha', 'ouro', 'palha', 'caqui'], saia: .3, roda: .1, pe: 'palha', colar: 'palha' }
});
FIG.bonecoE = { ...FIG.boneco, escudo: 'madeira' };
for (const k in FIG.virgilio) if (!FIG.virgilio[k]) delete FIG.virgilio[k];
const MESTRES = ['virgilio', 'mestra', 'mestreF', 'mestreP', 'mestraL'];
/* ---------- a rachadura que ficou na praça ---------- */
const Racha = {
  k: 0, foco: 0, P: null,
  monta() {
    const R = RNG(41), V = [[-13.4, 4.6], [-8.2, 3.2], [-4.4, 1.3], [-.2, .2], [2.4, -1.9], [4.2, -5.2], [6.8, -7.6]], L = []; for (let i = 0; i < V.length - 1; i++) { const [a, b] = V[i], [c, d] = V[i + 1], l = Math.hypot(c - a, d - b), n = Math.max(2, Math.round(l / .42)); for (let j = 0; j < n; j++) { const u = j / n, q = (R() - .5) * .5; L.push([a + (c - a) * u - (d - b) / l * q, b + (d - b) * u + (c - a) / l * q, .06 + R() * .13]); } } this.P = L;
    this.R = [[8, 1.9], [15, -2.1], [21, 1.5], [27, -1.6], [34, 1.8], [41, -1.4]].map(([i, s]) => { const q = []; let [x, z] = L[Math.min(i, L.length - 1)], a = Math.atan2(1, s) + R(); for (let j = 0; j < 6; j++) { q.push([x, z, .07 * (1 - j / 6)]); a += (R() - .5) * 1.1; x += Math.cos(a) * .36 * Math.sign(s); z += Math.sin(a) * .3 * Math.sign(s); } return { i, q }; });
  },
  ponta() { const L = this.P, f = clamp(this.k, 0, 1) * (L.length - 1), i = Math.floor(f), a = L[i], b = L[Math.min(L.length - 1, i + 1)]; return [lerp(a[0], b[0], f - i), lerp(a[1], b[1], f - i)]; },
  tira(S, L, n, w, luz) {
    const B = T_('tinta'), E = T_('pedraE'), C = T_('pedra'), G = T_('marco'), lado = i => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    for (let i = 0; i < L.length - 1 && i < n; i++) { const p = L[i], q = L[i + 1], k0 = w * p[2] * clamp((n - i) / 4, 0, 1), k1 = w * q[2] * clamp((n - i - 1) / 4, 0, 1), a = lado(i), b = lado(i + 1), P = (o, d, k, y) => [o[0] + d[0] * k, y, o[1] + d[1] * k]; S.quad(P(p, a, -k0, .03), P(q, b, -k1, .03), P(q, b, k1, .03), P(p, a, k0, .03), B); if (luz) S.quad(P(p, a, -k0 * .3, .034), P(q, b, -k1 * .3, .034), P(q, b, k1 * .3, .034), P(p, a, k0 * .3, .034), G); if (k0 > .03) for (const s of [-1, 1]) S.quad(P(p, a, s * k0, .032), P(q, b, s * k1, .032), P(q, b, s * (k1 + .05), .06), P(p, a, s * (k0 + .05), .06), s > 0 ? E : C); }
  },
  pinta(S, X, Z) { if (this.k <= 0 || Math.abs(X) > 28 || Math.abs(Z) > 26 || Praca.palco) return; if (!this.P) this.monta(); const n = this.k * this.P.length, w = 1 - .14 * (Praca.nomes ? Praca.nomes() : 0); this.tira(S, this.P, n, w, this.luz); for (const r of this.R) if (n > r.i) this.tira(S, r.q, Math.min(6, n - r.i), w); }
};
/* ---------- projetor ---------- */
const COR_FALA = { caio: '#ff9a7a', vo: '#ffd45e', marlene: '#ff8fc8', zefinha: '#ffb264', tonho: '#ff9a7a', biu: '#e8d6a0', lampada: '#fff3b0', virgilio: '#86eed2' };
const Cine = {
  on: null, A: {}, itens: [], luzes: [], veu: 0,
  toca(n, fim, x = {}) {
    const R = CENAS[n], W = Praca; Object.assign(this, { on: { n, R, i: -1, t: 0, T: 0, fim, seg: 0, dica: 3.2 }, A: {}, itens: [], luzes: [], x }); W.dlg = null; W.av = null; W.menu = null; W.mapa = 0; W.lugarT = 0; W.tr = 0; W.dor = 0; W.stop = 0; W.pode = null; W.licao = null; if (R.abre) R.abre(this, W); this.prox();
  },
  prox() { const C = this.on; C.i++; if (C.i >= C.R.planos.length) return this.encerra(); const p = this.p = C.R.planos[C.i]; if (p.se && !p.se(this)) return this.prox(); C.t = 0; C.f = {}; const L = p.l ? (typeof p.l === 'function' ? p.l(this) : p.l) : []; let t = p.l0 ?? .45; this.L = L.map(([w, s]) => { const d = 1.15 + s.length / 17, q = { w, s, a: t, b: t + d }; t += d; return q; }); this.d = Math.max(p.d || 0, L.length ? t + (p.sobra ?? .25) : 0) || 1; if (p.ini) p.ini(this, Praca); this.mira(0); },
  encerra() { const C = this.on; if (!C) return; if (C.R.fecha) C.R.fecha(this, Praca); this.on = null; this.A = {}; this.itens = []; this.luzes = []; Cena3.angulo(); Cena3.zoom = 1; Cena3.flash = 0; this.veu = 1; const p = Praca.p; Praca.cam = { x: p.x, z: p.z }; if (C.fim) C.fim(); },
  /* ---- atores ---- */
  poe(n, k, x, z, g = 0, clipe = 'parado', o = {}) { const e = k === 'caio' ? new Caio(x, z) : new Gente3(k, x, z); if (k === 'caio') { e.ator = 1; if (o.pau) { e.f = Figura.get('caio_pau'); e.b.f = e.f; } } Object.assign(e, { g, y: o.y ?? (Praca.altura(x, z) || 0), h0: o.y, some: o.some || 0, clipe, cv: o.v ?? 1 }); e.b.toca(clipe, { f: .01, v: o.v ?? 1, t: o.t ?? rnd(0, 1), ate: o.ate, de0: 1 }); this.A[n] = e; return e; },
  faz(n, clipe, o = {}) { const e = this.A[n]; if (!e) return; e.clipe = clipe; e.b.toca(clipe, { f: .22, de0: 1, ...o }); return e; },
  vai(n, x, z, v = 1.5, dep = 'parado', gf) { const e = this.A[n]; if (e) e.alvo = { x, z, v, dep, gf }; return e; },
  vira(n, g) { const e = this.A[n]; if (e) e.gq = g; },
  olham(a, b) { const p = this.A[a], q = this.A[b]; if (p && q) p.gq = Math.atan2(q.x - p.x, q.z - p.z); },
  /** Uma vez só, quando o plano passa do instante t */
  em(t, f, k = t) { const C = this.on; if (C && C.t >= t && !C.f[k]) { C.f[k] = 1; f(); } },
  luz(x, y, z, r, c, i) { const l = { x, y, z, r, c, i }; this.luzes.push(l); return l; },
  item(m, x, y, z, g = 0, s = 1) { const q = { m, o: mo(x, y, z, g, s), cl: 2 }; this.itens.push(q); return q; },
  fogo(x, z, y = rnd(4.4, 6), c = pick(['ouro', 'rosa', 'aceso', 'laranja'])) { const W = Praca; for (let i = 0; i < 34; i++) { const a = rnd(0, TAU), b = rnd(-1, 1), v = rnd(1.8, 3.1), r = Math.sqrt(1 - b * b); W.pt({ x, y, z, vx: Math.cos(a) * r * v, vy: b * v + .5, vz: Math.sin(a) * r * v, g: 1.5, a: .965, l: rnd(.7, 1.4), s: rnd(.05, .09), m: T_(i % 5 ? c : 'risco'), some: 1 }); } W.luz(x, 3, z, 9, c === 'aceso' ? [.4, 1, .9] : [1, .7, .5], .55, .6); Sound.play('crack'); },
  /* ---- câmera: [x, z, zoom, inclinação, giro, altura] ---- */
  mira(u) {
    const p = this.p, W = Praca, C = this.on; if (!p || !p.cam) return; const v = q => typeof q === 'function' ? q(this, C.t, u) : q, a = v(p.cam), b = p.ate ? v(p.ate) : a, k = p.reto ? u : macio(u), q = [0, 1, 2, 3, 4, 5].map(i => lerp(a[i] ?? [0, 0, 1, 43, 0, 0][i], b[i] ?? a[i] ?? [0, 0, 1, 43, 0, 0][i], k)); Cena3.angulo(q[3], q[4]); Cena3.zoom = q[2]; const s = Math.sin(q[3] * Math.PI / 180), d = 17 / (31 * q[2]) / Math.max(.34, s), g = q[4] * Math.PI / 180, bx = Math.sin(C.T * .7) * .012 + Math.sin(C.T * 1.9) * .006, bz = Math.cos(C.T * .9) * .012; W.cam = { x: q[0] + Math.sin(g) * d + bx, z: q[1] + Math.cos(g) * d + bz, y: q[5] };
  },
  passo(dt, I) {
    const W = Praca, C = this.on, P = I ? I.press : {}, H = I ? I.held : {}; W.t += dt; C.t += dt; C.T += dt; if (C.dica > 0) C.dica -= dt; if (Object.keys(P).length) C.dica = 2.4;
    if (!H.jump && !H.ok) C.solto = 1; C.seg = C.solto && (H.jump || H.ok) ? C.seg + dt : 0; if (P.pause || C.seg > .75) { Sound.play('ok'); return this.pula(); }
    if ((P.ok || P.fire || P.use || P.jump) && C.t > .15) { const q = this.L.find(q => C.t >= q.a && C.t < q.b); if (q && C.t < q.a + q.s.length / 38) C.t = q.a + q.s.length / 38; else { const n = q && this.L[this.L.indexOf(q) + 1]; if (n) C.t = n.a; else if (this.L.length && C.t < this.L[0].a) C.t = this.L[0].a; else if (!this.p.firme) C.t = Math.max(C.t, this.d); } }
    const f = this.L.find(q => C.t >= q.a && C.t < q.b - .2); this.fala = f; if (f && C.t < f.a + f.s.length / 38 && Game.t % 4 === 0) Sound.play('fala');
    if (this.p.faz) this.p.faz(this, C.t, dt, W); if (this.on !== C) return;
    for (const n in this.A) this.ator(n, this.A[n], dt); if (W.torcida && Math.abs(W.cam.x + 82) < 24) for (const e of W.torcida) { e.b.toca(W.tocaPalma ? 'festa' : 'senta', { f: .3 }); e.posa(dt); }
    W.passoEfeitos(dt); W.passoClima(dt); Mato3.passo(dt); if (W.tr > 0) W.tr = Math.max(0, W.tr - dt * .9); const L = Lugar; L.sinoA += L.sinoV * dt; L.sinoV += -L.sinoA * 38 * dt; L.sinoV *= .988; if (Cena3.flash > 0) Cena3.flash = Math.max(0, Cena3.flash - dt * 1.3);
    this.mira(clamp(C.t / this.d, 0, 1)); if (C.t >= this.d) this.prox();
  },
  ator(n, e, dt) {
    if (e.off) return; const q = e.alvo, falando = this.fala && this.fala.w === (e.quem || n) && C_FALA(this); if (q) { const dx = q.x - e.x, dz = q.z - e.z, d = Math.hypot(dx, dz); if (d < q.v * dt * 1.5 + .02) { e.x = q.x; e.z = q.z; e.vx = e.vz = 0; e.alvo = null; e.clipe = q.dep; e.b.toca(q.dep, { f: .24 }); if (q.gf !== undefined) e.gq = q.gf; } else { e.g = giroPara(e.g, Math.atan2(dx, dz), dt * 8); e.vx = dx / d * q.v; e.vz = dz / d * q.v; e.x += e.vx * dt; e.z += e.vz * dt; e.pisa(dt, q.v); } } else { e.vx = e.vz = 0; if (e.gq !== undefined) e.g = giroPara(e.g, e.gq, dt * 6); if (e.clipe === 'parado') e.b.toca(falando ? 'fala' : 'parado', { f: .3 }); }
    if (e.h0 === undefined) e.y = Praca.altura(e.x, e.z); else e.y = e.h0; if (e.k === 'caio') { e.oc = 0; e.fecha(dt); } else e.posa(dt);
  },
  /** Pular a cena inteira: tudo o que ela mudaria fica como no fim */
  pula() { this.encerra(); Input.press = {}; },
  /* ---- papel ---- */
  pinta(h) {
    if (this.veu > 0) { h.globalAlpha = Math.min(1, this.veu); h.fillStyle = '#07040f'; h.fillRect(0, 0, VW, VH); h.globalAlpha = 1; if (!this.on) this.veu -= .035; } const C = this.on; if (!C) return; const p = this.p, t = C.t, d = this.d, de = p.de ?? 0, pra = p.pra ?? 0; if (this.veu > 0) this.veu = Math.max(0, this.veu - .05);
    let a = 0; if (de && t < de) a = 1 - t / de; if (pra && t > d - pra) a = Math.max(a, (t - d + pra) / pra); if (p.preto) a = 1; if (a > 0) { h.globalAlpha = clamp(a, 0, 1); h.fillStyle = '#07040f'; h.fillRect(0, 0, VW, VH); h.globalAlpha = 1; }
    const b = C.i === 0 && !p.preto ? macio(clamp(C.T * 2.2, 0, 1)) : 1, S = 18 * b, B = 47 * b; h.fillStyle = '#07040f'; h.fillRect(0, 0, VW, S); h.fillRect(0, VH - B, VW, B + 1);
    if (p.pinta) p.pinta(h, t, d, this); const f = this.fala; if (f) { const n = Math.floor((t - f.a) * 38), L = Fala.linhas(f.s, 58), sai = clamp((f.b - .2 - t) * 8, 0, 1), meio = !f.w; h.globalAlpha = sai; const y0 = p.preto ? 92 : VH - 34 + (L.length < 2 ? 5 : 0); if (f.w) { const nm = NOMES[f.w] || f.w, w = Font.width(nm); h.fillStyle = COR_FALA[f.w] || '#ffd45e'; h.fillRect(VW / 2 - w / 2 - 12, y0 - 7, 6, 1); h.fillRect(VW / 2 + w / 2 + 6, y0 - 7, 6, 1); Font.draw(h, nm, VW / 2, y0 - 10, COR_FALA[f.w] || '#ffd45e', { align: 'c', shadow: '#000' }); } Fala.texto(h, L, n, VW / 2, y0 + (f.w ? 2 : L.length < 2 ? -1 : -3), meio ? '#d9cdf2' : '#fff6e4', '#000', 1); h.globalAlpha = 1; }
    if (C.dica > 0 && !p.semDica && Input.modo !== 'toque') { h.globalAlpha = clamp(C.dica, 0, 1) * .9; const m = Input.modo, s = C.seg > 0 ? 'PULANDO' : 'SEGURE: PULAR A CENA', w = Font.width(s), k = /pad|toque/.test(m) ? 'OK' : 'I', kw = Comando.desenha(h, 0, 0, k, 0, 1, 1), x = VW - 10 - w; Livro.tecla(h, x - kw - 4, 3, k, C.seg > 0, 1); Font.draw(h, s, x, 6, '#b9a4e8', { shadow: null }); if (C.seg > 0) { h.fillStyle = '#f5b53a'; h.fillRect(x, 15, w * clamp(C.seg / .75, 0, 1), 1); } h.globalAlpha = 1; }
  }
};
const C_FALA = c => { const f = c.fala; return f && c.on.t < f.a + f.s.length / 38 + .2; };
/** Letreiros */
const Letra = {
  titulo(h, t, d) { const a = macio(clamp((t - .5) / 1.1, 0, 1)) * clamp((d - t) * 1.6, 0, 1), s = 'FOLGUEDO'; h.globalAlpha = a; const w = Font.width(s, 6); for (let i = 0; i < 5; i++) { h.fillStyle = ['#d3486f', '#f2b53a', '#2a9a8c', '#5b7fd8', '#f3ead6'][i]; } for (let i = 0; i < 21; i++) { const x = VW / 2 - 105 + i * 10, y = 66 + Math.sin(i / 20 * Math.PI) * 7 + Math.sin(Game.t / 26 + i) * .8; h.fillStyle = ['#d3486f', '#f2b53a', '#2a9a8c', '#5b7fd8', '#f3ead6'][i % 5]; for (let j = 0; j < 5; j++) { h.fillRect(x + (j > 2 ? j - 2 : 0), y + j, 2 - (j > 3 ? 1 : 0) + (j < 3 ? 1 : 0), 1); h.fillRect(x + 6 - (j > 2 ? j - 2 : 0) - (j < 3 ? 1 : 0), y + j, 1 + (j < 3 ? 1 : 0), 1); } h.fillRect(x, y - 1, 8, 1); } Font.draw(h, s, VW / 2 - w / 2, 84, '#ffd45e', { scale: 6, shadow: '#7a1c3a' }); h.globalAlpha = a * clamp((t - 1.5) * 1.4, 0, 1); Font.draw(h, 'A PRAÇA', VW / 2, 132, '#d9cdf2', { align: 'c', scale: 1, shadow: null }); h.fillStyle = '#d08a1c'; h.fillRect(VW / 2 - 62, 135, 34, 1); h.fillRect(VW / 2 + 28, 135, 34, 1); h.globalAlpha = 1; },
  tempo(s) { return (h, t, d) => { const a = clamp(t * 1.8, 0, 1) * clamp((d - t) * 2, 0, 1); h.globalAlpha = a; Font.draw(h, s, VW / 2, 96, '#fff3d6', { align: 'c', scale: 2, shadow: null }); const w = 70 * macio(clamp(t / 1.2, 0, 1)); h.fillStyle = '#d08a1c'; h.fillRect(VW / 2 - w, 120, w * 2, 1); h.globalAlpha = 1; }; },
  chefe(n, s) { return (h, t, d) => { const e = macio(clamp((t - .5) * 2.4, 0, 1)); if (e <= 0) return; h.globalAlpha = e; const sc = Font.width(n, 3) > VW - 60 ? 2 : 3, w = Font.width(n, sc), x = 26 - (1 - e) * 30, y = VH - 90; h.fillStyle = 'rgba(7,4,15,.66)'; h.fillRect(0, y - 9, x + w + 26, 47); h.fillStyle = '#b5322f'; h.fillRect(0, y - 9, 6, 47); h.fillStyle = '#d08a1c'; h.fillRect(0, y - 10, (x + w + 26) * e, 1); h.fillRect(0, y + 38, (x + w + 26) * e, 1); Font.draw(h, n, x, y, '#ffd45e', { scale: sc, shadow: '#3a1030' }); Font.draw(h, s, x, y + 25, '#d9cdf2', { shadow: null }); h.globalAlpha = 1; }; }
};
/* ---------- encaixes no jogo ---------- */
{ const v = Praca.pinta; Praca.pinta = function () { const C = Cine; if (!C.on) return v.call(this); const L = Object.values(C.A).filter(e => !e.off), c = L.find(e => e.k === 'caio'), G = this.gente, O = this.ocos, E = this.espera, P = this.p, S = this.soltos, B = this.bola; this.gente = L.filter(e => e !== c); this.ocos = []; this.espera = {}; if (C.on.R.limpa) this.soltos = []; if (c) this.p = c; else P.oculto = 1; try { v.call(this); } finally { this.gente = G; this.ocos = O; this.espera = E; this.p = P; this.soltos = S; this.bola = B; P.oculto = 0; } }; }
{ const v = Praca.roda; Praca.roda = function (dt, I) { if (Cine.on) return Cine.passo(dt, I); return v.call(this, dt, I); }; }
{ const v = Papel.hud; Papel.hud = function (h) { if (Cine.on) return; v.call(this, h); }; }
{ const v = Praca.nova; Praca.nova = function (sv) { Racha.k = 1; Racha.luz = 0; this.rodaQ = undefined; this.tocaPalma = 0; v.call(this, sv); }; }
