/* =====================================================================
   MÓDULO 37 — A LEMBRANÇA: o avô ensina Caio a lutar como quem dança
   ===================================================================== */
ATQ.licao = { c: 'golpeG', prep: 1.05, pv: .3, h: [.33, .52], r: 1.95, arco: 1.7, d: 0, av: 3.2, fim: 1.05, pausa: 1.25 };
TIPO.vo = { n: 'VÔ', hp: 1e6, po: 1e6, vel: 2.3, dist: 1.6, atq: [['licao']], luz: [1, .85, .5] };
TIPO.boneco = { n: 'JOÃO DE PALHA', hp: 9000, po: 9000, vel: 0, dist: 1.5, atq: [['corte']], luz: [1, .8, .4] };
TIPO.bonecoE = { ...TIPO.boneco, po: 78, escudo: 1 };
/** Quem treina com Caio: fica parado até ser chamado e não se machuca */
class Par extends Oco3 {
  constructor(k, x, z) { super(k, x, z, [k, x, z, 0, 'parado']); this.some = 1; this.st = 'cerca'; this.lugar = [x, z]; this.ativo = 0; this.vis = 0; }
  nota() { this.vai('cerca'); }
  get acordado() { return !!this.ativo || this.st === 'quebrado'; }
  passo(dt) {
    const p = Praca.p, T = Treino; if (this.sai) { this.some = Math.min(1, this.some + dt * 1.6); if (Math.random() < .7) Praca.brilho3(this.x + rnd(-.4, .4), rnd(.1, 1.6), this.z, pick(['ouro', 'riscoO']), 1); if (this.some >= 1) this.fora = 1; this.posa(dt); return; } if (this.some > 0) this.some = Math.max(0, this.some - dt * 2); this.vis = 0;
    if (this.st === 'quebrado') { if (T.passoAtual === 'fatal' && this.k0 > .9) this.k0 = .9; this.b.v = this.k0 > .8 ? .06 : .52; }
    if (!this.ativo && !this.morto && !/quebrado|leva|ataque|pausa/.test(this.st)) { this.st = 'cerca'; const dx = this.lugar[0] - this.x, dz = this.lugar[1] - this.z, d = Math.hypot(dx, dz); this.gp = lerp(this.gp || 0, 0, .3); this.b.giraP = this.gp; if (d > .12) { const v = Math.min(2.4, d * 4); this.g = giroPara(this.g, Math.atan2(dx, dz), dt * 8); this.vx = dx / d * v; this.vz = dz / d * v; this.x += this.vx * dt; this.z += this.vz * dt; this.pisa(dt, v); this.b.sobre(null); } else { this.vx = this.vz = 0; this.g = giroPara(this.g, Math.atan2(p.x - this.x, p.z - this.z), dt * 5); this.b.toca(this.k === 'vo' ? (T.falando > 0 ? 'fala' : 'parado') : 'bracos', { f: .3, v: this.k === 'vo' ? 1 : .001 }); if (this.T.escudo) this.b.sobre('escudo', {}); } const q = Math.hypot(this.x - p.x, this.z - p.z), m = this.r + p.r; if (q < m && q > .01 && !/rola|desvia/.test(p.act || '')) { p.x += (p.x - this.x) / q * (m - q); p.z += (p.z - this.z) / q * (m - q); } this.y = Praca.altura(this.x, this.z); this.fl > 0 && 0; this.posa(dt); return; }
    const antes = this.st; super.passo(dt); if (antes !== 'ataque' && this.st === 'ataque') this.levou = 0; if (antes === 'ataque' && this.st === 'pausa') { if (!this.levou && this.giro) T.ev('rolou'); this.giro = 0; } if (/ataque/.test(this.st) || (this.st === 'prep' && this.k0 > this.A.prep * .45)) { if (/rola|desvia/.test(p.act || '')) this.giro = 1; } else if (this.st !== 'ataque') this.giro = 0;
  }
  tomaPo(q) { if (this.k === 'vo') { this.po = this.pm; return false; } if (this.k === 'boneco') return false; const r = super.tomaPo(q); if (r) Treino.ev('abriu'); return r; }
  leva(G, src, d) {
    const n = Praca.p.n, T = Treino; if (this.some > .5 || this.sai) return false; if (this.k === 'vo') { const a = Math.atan2(src.x - this.x, src.z - this.z); if (/ataque|prep/.test(this.st) && !this.ativo) return false; this.b.sobre('bloq', { t: .02, ate: .5 }); setTimeout(() => this.b.sobre(null), 380); this.b.tranco(G.forte ? -4 : -2.4, rnd(-1, 1), 0, -1.2); Sound.play('clang'); Praca.faisca(lerp(this.x, src.x, .4), 1.15, lerp(this.z, src.z, .4), G.forte ? 16 : 9, 'riscoO'); this.x -= Math.sin(a) * .16; this.z -= Math.cos(a) * .16; T.ev('acertou'); return true; }
    const e = this.T.escudo && this.st !== 'quebrado', r = super.leva(G, src, .01); this.hp = this.mx; this.vis = 0; if (!e) { T.ev(G.fatal ? 'fatal' : 'golpe'); if (n === 'l3') T.ev('combo'); } if (G.fatal) { this.morto = 1; this.vai('morre'); this.kx = Math.sin(src.g) * 6; this.kz = Math.cos(src.g) * 6; this.b.toca('voa', { f: .06, v: 1.1, de0: 1 }); this.b.sobre(null); Praca.retalho(this, 22); Praca.para(10); Praca.treme(.24); } return r;
  }
}
const LICAO1 = [
  { id: 'anda', t: 'CHEGUE PERTO', k: ['W', 'A', 'S', 'D'], n: 1, ev: 'perto', s: 'VEM CÁ PRO MEIO, PERTO DE MIM.', ok: 'ISSO. PÉ LEVE.' },
  { id: 'golpe', t: 'O GOLPE', k: ['J'], n: 3, ev: 'golpe', s: 'ESSE É O JOÃO DE PALHA. PODE BATER, ELE NÃO RECLAMA.', ok: 'BOA! ELE NEM PISCOU.', ini: T => T.par('boneco') },
  { id: 'combo', t: 'O RITMO', k: ['J', 'J', 'J'], n: 2, ev: 'combo', s: 'TRÊS SEGUIDOS, SEM PARAR. O TERCEIRO FECHA A DANÇA.', ok: 'OUVIU? TEM MÚSICA AÍ DENTRO.', ini: T => T.par('boneco') },
  { id: 'pesado', t: 'O PESO', k: ['U'], n: 1, ev: 'abriu', s: 'ESCUDO NÃO OUVE GOLPE LEVE. BATA PESADO ATÉ ELE ABRIR.', ok: 0, ini: T => T.par('bonecoE') },
  { id: 'fatal', t: 'A BRECHA', k: ['J'], n: 1, ev: 'fatal', s: 'ABRIU! CHEGA PERTO E BATE AGORA.', ok: 'COITADO DO JOÃO. ERA PALHA MESMO.' },
  { id: 'rola', t: 'O GIRO', k: ['I'], n: 2, ev: 'rolou', s: 'AGORA SOU EU. QUANDO O ANEL FECHAR, GIRE PRA LONGE.', ok: 'LIGEIRO FEITO SAGUI!', ini: T => T.chamaVo(), erro: 'PEGOU! ESPERE O ANEL FECHAR E GIRE.' },
  { id: 'guarda', t: 'A GUARDA', k: ['H'], n: 1, ev: 'guardou', s: 'NEM TUDO SE FOGE. SEGURE A GUARDA E AGUENTE.', ok: 'FIRME. MAS CANSA, VIU?', ini: T => T.chamaVo(), erro: 'DE FRENTE PRA MIM, COM A GUARDA SEGURA.' },
  { id: 'apara', t: 'NA HORA CERTA', k: ['H'], n: 2, ev: 'aparou', s: 'MELHOR É ERGUER A GUARDA NA HORA EM QUE O ANEL FECHA.', ok: 'AÍ! ASSIM É O OUTRO QUE CANSA.', ini: T => T.chamaVo(), erro: 'TARDE. ERGA QUANDO O ANEL FECHAR.' },
  { id: 'caldo', t: 'O CALDO', k: ['F'], n: 1, ev: 'bebeu', s: 'TÁ PÁLIDO, MENINO. BEBE UM CALDO DE ZEFINHA.', ok: 'ESSE CALDO LEVANTA ATÉ DEFUNTO.', ini: T => { T.calma(); const p = Praca.p; p.hp = 2; p.caldo = 3; } },
  { id: 'magia', t: 'O ENCANTO', k: ['L'], n: 1, ev: 'magia', s: 'O BRILHO ENCHEU. O CHÃO TÁ TE EMPRESTANDO FORÇA. SOLTE!', ok: 'VIU? NÃO É VOCÊ SÓ. É O CHÃO TODO.', ini: T => { T.par('boneco'); Praca.p.brilho = 100; } },
  { id: 'roda', t: 'A RODA', k: [], n: 5, ev: 'acertou', s: 'AGORA TUDO JUNTO. ME ACERTE CINCO VEZES, SE CONSEGUIR.', ok: 'JÁ TÔ VELHO PRA ISSO. VEM CÁ, CAIO.', ini: T => T.chamaVo(), erro: 'OLHA O PAU! GIRE OU APARE.' }
];
const Treino = {
  on: 0, i: 0, n: 0, falando: 0,
  get passoAtual() { return this.on && !this.feito ? LICAO1[this.i].id : ''; },
  /** fim: o que acontece quando a lembrança termina. so: treino pelo menu, sem história */
  abre(fim, so) {
    const W = Praca; W.nova(null); Object.assign(this, { on: 1, i: -1, n: 0, t: 0, fim, so, feito: 0, falando: 0, frase: '', pulso: 0, acaba: 0 }); W.treino = 1; W.abre1 = 0; W.entra = 0; W.obj = ''; W.objT = 99; W.ocos = []; W.soltos = W.soltos.filter(q => Math.abs(q.x) > 15 || q.z > 12); W.espera = {}; Racha.k = 0; W.rodaQ = 5; Cena3.roda = 5; W.quer = 'festa'; W.saltaClima = 1; Cena3.fundo = [.03, .05, .12];
    const p = W.p; Lugar.poe(p, .5, 2.7); p.g = Math.PI; p.f = Figura.get('caio_pau'); p.b.f = p.f; p.nos = []; p.leva = (d, src, forte) => { const r = Caio.prototype.leva.call(p, 0, src, forte); this.levou(r, src); return r; }; W.cam = { x: p.x, z: p.z - .4 }; Lugar.arena = [-4.7, -4.3, 4.7, 4.5];
    W.gente = []; povoFesta((n, k, x, z, g, c, o = {}) => { const e = new Gente3(k, x, z); e.g = e.g0 = g; e.festa = c; e.fv = o.v || 1; e.b.toca(c, { v: e.fv, t: rnd(0, 1) }); W.gente.push(e); }); MESTRES.forEach((k, i) => { const a = [-1.9, 2.95, -2.95, 1.95, 3.6][i], r = 5.5, e = new Gente3(k, Math.sin(a) * r, Math.cos(a) * r); e.g = e.g0 = a + Math.PI; e.festa = 'danca'; e.fv = .95 + i * .04; W.gente.push(e); });
    this.vo = new Par('vo', -.4, -.6); this.vo.some = 0; W.ocos.push(this.vo); this.luzes = FOGUEIRAS.map(([x, z]) => ({ x, y: .9, z: z + .3, r: 6.4, c: [1, .56, .22], i: .95 })).concat([{ x: 0, y: 1.2, z: 0, r: 8, c: [.4, 1, .85], i: .3 }, { x: 0, y: 2.6, z: -6.6, r: 8, c: [1, .7, .4], i: .45 }]); Cine.luzes = this.luzes; Cine.itens = FOGUEIRAS.map(([x, z]) => ({ m: PecaCena.get('fogueira'), o: mo(x, 0, z), cl: 2 })); Music.play('alegre'); W.musQ = 'x'; Input.press = {}; this.prox();
  },
  prox() { this.i++; this.n = 0; this.feito = 0; this.t = 0; const L = LICAO1[this.i]; if (!L) { this.acaba = .01; return; } this.diz(L.s); if (L.ini) L.ini(this); else if (L.id === 'anda') this.calma(); },
  diz(s) { if (this.frase !== s) { this.frase = s; this.c = 0; } this.falando = .7 + s.length / 30; },
  /* ---- quem está no meio da roda ---- */
  par(k) { const W = Praca; this.calma(); const b = this.b; if (b && !b.fora && !b.morto && b.k === k && !b.sai) return; if (b && !b.morto) b.sai = 1; const p = W.p; this.b = new Par(k, 0, p.z < .2 ? 1.6 : -1.1); W.ocos.push(this.b); W.po(this.b.x, this.b.z, 10); Sound.play('cloak'); },
  calma() { const v = this.vo; if (!v) return; v.ativo = 0; Praca.atac.delete(v); if (this.i > 0) v.lugar = [-2.9, -2.3]; },
  chamaVo() { const v = this.vo; if (this.b && !this.b.morto) this.b.sai = 1; v.ativo = 1; v.esp = 1.5; if (v.st !== 'cerca') v.vai('cerca'); },
  /* ---- o que conta ---- */
  ev(k) { if (!this.on || this.feito || this.i < 0) return; const L = LICAO1[this.i]; if (!L || L.ev !== k || this.t < .3) return; this.n++; this.pulso = 1; Sound.play(this.n >= L.n ? 'check' : 'bip'); if (this.n >= L.n) { this.feito = .01; if (this.i >= 5) this.vo.esp = 9; if (L.ok) this.diz(L.ok); const p = Praca.p; Praca.brilho3(p.x, 1.2, p.z, 'ouro', 10); } else if (L.id === 'golpe') this.falando = 0; },
  levou(r, src) { const L = LICAO1[this.i]; if (src === this.vo) this.vo.levou = r === 'levou' ? 1 : 0; if (r === 'aparou') { this.ev('aparou'); this.ev('guardou'); } else if (r === 'guardou') { this.ev('guardou'); if (L && L.id === 'apara' && !this.feito) this.diz('CEDO DEMAIS. SOLTE E ERGA QUANDO O ANEL FECHAR.'); } else if (r === 'levou') { Praca.dor = .35; if (L && L.erro && !this.feito) this.diz(L.erro); } else if (r === 'livre' && L && L.id === 'apara' && !this.feito) this.diz('SEM FUGIR. AGORA É NA GUARDA.'); },
  passo(dt) {
    const W = Praca, p = W.p, L = LICAO1[this.i], P = Cine.luzes; this.t += dt; if (this.falando > 0) this.falando -= dt; if (this.c < this.frase.length) { this.c += .75; if (Game.t % 4 === 0) Sound.play('fala'); } if (this.pulso > 0) this.pulso = Math.max(0, this.pulso - dt * 3); for (const [x, z] of FOGUEIRAS) brasas(W, x, z); P[0].i = .9 + Math.sin(W.t * 11) * .1; P[1].i = .9 + Math.sin(W.t * 13 + 2) * .1; if (Math.random() < .05) W.pt({ x: rnd(-8, 8), y: 5, z: rnd(-7, 7), vx: rnd(-.4, .4), vy: -.6, vz: .1, g: .3, a: .99, l: 5, s: .06, m: T_(pick(['rosa', 'ouro', 'mata', 'lona', 'laranja'])), gira: rnd(3, 9), chao: 1 }); W.S.al = 0; W.almas = [];
    if (this.acaba) { this.acaba += dt; if (this.acaba > .5 && !this.apagou) { this.apagou = 1; Cine.veu = .01; } if (this.apagou) Cine.veu = Math.min(1, Cine.veu + .07); if (this.acaba > 1) { this.apagou = 0; this.fecha(1); } return; } if (!L) return;
    if (L.id !== 'caldo' && p.hp < p.mx && !p.act) p.hp = p.mx; if (L.id === 'caldo' && !this.feito) { if (p.caldo < 3) this.ev('bebeu'); else p.hp = 2; } else if (p.caldo < 3 && p.act !== 'bebe') p.caldo = 3; if (L.id === 'magia' && !this.feito) { if (p.act === 'arte') { if (p.soltou) this.ev('magia'); } else p.brilho = 100; } if (L.id === 'anda' && Math.hypot(p.x - this.vo.x, p.z - this.vo.z) < 1.75) this.ev('perto');
    if (L.id === 'fatal' && !this.feito && this.b && this.b.st !== 'quebrado' && !this.b.morto) { this.i = 2; this.prox(); this.diz('FECHOU DE NOVO. BATA PESADO ATÉ ABRIR.'); }
    if (this.feito) { this.feito += dt; if (this.feito > (L.ok ? Math.max(1.5, L.ok.length / 17) : .05)) this.prox(); }
  },
  fecha(completa) { const W = Praca, f = this.fim; this.on = 0; W.treino = 0; Lugar.arena = null; Cine.luzes = []; Cine.itens = []; this.vo = this.b = null; Store.set('viu', 1); if (f) f(completa); },
  /* ---- papel ---- */
  pinta(h) {
    const L = LICAO1[this.i], W = Praca; if (this.i >= 0) { const n = LICAO1.length, x0 = VW / 2 - n * 5; h.drawImage(Fala.noite(n * 10 + 18, 32), x0 - 9, 4); for (let i = 0; i < n; i++) { const x = x0 + i * 10 + 5, y = 13, k = i < this.i || (i === this.i && this.feito), a = i === this.i, r = a ? 4 : 3; for (const [q, c] of [[r + 1.5, COR.tinta], [r, k ? '#86eed2' : a ? '#f5b53a' : '#33265e']]) { h.fillStyle = c; h.beginPath(); h.moveTo(x, y - q); h.lineTo(x + q, y); h.lineTo(x, y + q); h.lineTo(x - q, y); h.fill(); } } if (L) Font.draw(h, L.t, VW / 2, 23, '#ffd45e', { align: 'c', shadow: '#0b0620' }); }
    /* o anel que fecha na hora do golpe do avô */
    const v = this.vo; if (v && v.ativo && v.A && (v.st === 'prep' || (v.st === 'ataque' && v.at < v.A.h[0])) && !this.feito) { const T = v.A.prep + (v.A.h[0] - v.A.pv) / 1.05, u = v.st === 'prep' ? v.k0 : v.A.prep + (v.at - v.A.pv) / 1.05, k = clamp(1 - u / T, 0, 1), [x, y] = Papel.pos(v.x, 1.1, v.z), r = 11 + k * 34, ja = T - u < .24; h.lineWidth = 3.4; h.strokeStyle = 'rgba(11,6,32,.7)'; h.beginPath(); h.arc(x, y, 11, 0, TAU); h.stroke(); h.beginPath(); h.arc(x, y, r, 0, TAU); h.stroke(); h.lineWidth = 1.6; h.strokeStyle = '#fff3d6'; h.beginPath(); h.arc(x, y, 11, 0, TAU); h.stroke(); h.strokeStyle = ja ? '#86eed2' : '#ffd45e'; h.lineWidth = ja ? 3 : 1.8; h.beginPath(); h.arc(x, y, r, 0, TAU); h.stroke(); if (ja && L && L.k[0]) Livro.tecla(h, x - 7, y - 32, L.k[0], 1); }
    { const a = !L || this.feito ? null : L.id === 'anda' ? v : /golpe|combo|pesado|fatal|magia/.test(L.id) ? this.b : null; if (a && !a.morto && a.some < .5) { const [x, y0] = Papel.pos(a.x, 2.15, a.z), y = y0 + Math.sin(W.t * 6) * 2 - (a.st === 'quebrado' ? 14 : 0); for (const [q, c] of [[6, COR.tinta], [4, '#ffd45e']]) { h.fillStyle = c; h.beginPath(); h.moveTo(x - q, y - q * .8); h.lineTo(x + q, y - q * .8); h.lineTo(x, y + q * .7); h.fill(); } } }
    if (!this.frase) return; const tq = Input.modo === 'toque', lg = Toque.larga1, X = tq && lg ? 44 : 8, w = 236, H = 51, y = tq && !lg && Toque.W > Toque.H ? 38 : VH - H - 6; h.fillStyle = 'rgba(8,4,24,.4)'; h.fillRect(X + 2, y + 3, w, H); h.drawImage(Fala.folha(w, H, '#b5322f'), X, y); h.save(); h.fillStyle = COR.tinta; h.fillRect(X + 5, y + 7, 38, 38); h.fillStyle = '#d08a1c'; h.fillRect(X + 6, y + 8, 36, 36); h.fillStyle = '#7e1c30'; h.fillRect(X + 7, y + 9, 34, 34); h.beginPath(); h.rect(X + 7, y + 9, 34, 34); h.clip(); h.imageSmoothingEnabled = false; if (!Retrato.cara(h, 'vo', Retrato.quadro(this.c < this.frase.length, Game.t), X + 7, y + 9, 34, 34, 0, 4, 4, 56, 56)) { const S = bustoG('vo', this.c < this.frase.length && Game.t % 14 < 7 ? 'talk' : Game.t % 170 < 7 ? 'blink' : 'ok'); h.translate(X + 24, y + 31); h.scale(1.4, 1.4); S.draw(h, 0, 0); } h.restore();
    const ls = wrap(this.frase, 30); Fala.texto(h, ls, this.c | 0, X + 49, y + 9, COR.tinta); if (L && !this.feito) { let x = X + 49; const on = Game.t % 44 < 9; if (L.k.length) for (const k of Comando.sinais(L.k)) x += Livro.tecla(h, x, y + 32, k, on, 1); else Font.draw(h, 'DO SEU JEITO', x, y + 35, '#8a6a58', { shadow: null }); }
    if (L && L.n > 1 || this.feito) { const N = L ? L.n : 1; for (let i = 0; i < N; i++) { const x = X + w - 11 - (N - 1 - i) * 11, on = i < this.n, r = on && i === this.n - 1 ? 4 + this.pulso * 3 : 4; h.fillStyle = COR.tinta; h.beginPath(); h.arc(x, y + 38, r + 1, 0, TAU); h.fill(); h.fillStyle = on ? '#1f9a7a' : '#d9c48c'; h.beginPath(); h.arc(x, y + 38, r, 0, TAU); h.fill(); if (on) { h.strokeStyle = '#eafff8'; h.lineWidth = 1.4; h.beginPath(); h.moveTo(x - 2, y + 38); h.lineTo(x - .5, y + 39.6); h.lineTo(x + 2.2, y + 36.2); h.stroke(); } } }
  }
};
/* ---------- encaixes ---------- */
{ const V = { roda: Praca.roda, nova: Praca.nova, usa: Praca.usa, guarda: Praca.guarda, zona: Praca.passoZona, gente: Praca.passoGente, lic: Praca.passoLicao, hud: Papel.hud, med: Papel.medalhao };
  Object.assign(Praca, {
    nova(sv) { Treino.on = 0; this.treino = 0; Cine.itens = []; Cine.luzes = []; V.nova.call(this, sv); },
    roda(dt, I) { if (this.treino && !Cine.on && I) { const P = { ...I.press }; for (const k of ['map', 'swap', 'volta', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6']) delete P[k]; I = { ...I, press: P }; } V.roda.call(this, dt, I); if (this.treino && !Cine.on && !(this.stop > 0)) Treino.passo(dt); },
    usa() { return this.treino ? null : V.usa.call(this); }, guarda() { if (!this.treino) V.guarda.call(this); },
    passoZona(dt) { if (!this.treino) return V.zona.call(this, dt); this.zona = 'praca'; this.quer = 'festa'; this.lugarT = 0; Cena3.fundo = [.03, .05, .12]; },
    passoGente(dt) { if (!this.treino) return V.gente.call(this, dt); for (const e of this.gente) { e.y = this.altura(e.x, e.z); if (Treino.feito && Treino.feito < .1) e.b.toca('festa', { f: .2, v: 1.1 }); else if (!Treino.feito) e.b.toca(e.festa, { f: .4, v: e.fv }); e.g = e.g0 + Math.sin(this.t * 1.3 + e.x) * .2; e.posa(dt); } const v = this.investe; if (v) V.gente.call(this, 0); },
    passoLicao(dt, I) { if (!this.treino) V.lic.call(this, dt, I); }
  });
  Papel.hud = function (h) { V.hud.call(this, h); if (Praca.treino && !Cine.on && !Praca.dlg) Treino.pinta(h); };
  Papel.medalhao = function (h) { if (Praca.treino && Treino.i < 8) return; V.med.call(this, h); };
}
/* ---------- a jornada, do começo ---------- */
const Jornada = {
  comeca() { Praca.nova(null); Praca.abre1 = 0; Praca.entra = 0; Cine.toca('festa', () => Treino.abre(c => { Praca.nova(null); Praca.abre1 = 0; Cine.toca('tremor', () => this.volta(c)); })); },
  volta(sabe) { const W = Praca; W.nova(null); W.abre1 = 0; W.entra = 0; if (sabe) for (const k of ['anda', 'rola', 'fatal', 'escudo', 'caldo', 'apara', 'combo', 'magia']) W.S.lic[k] = 1; Cine.toca('chegada', () => { const p = W.p; Lugar.poe(p, 4.2, 17.35); p.g = Math.PI; W.cam = { x: p.x, z: p.z - 1 }; W.objT = 0; W.zona = null; W.rodaQ = undefined; Music.base = null; W.musQ = null; }); }
};
{ const V = { op: Game.opcoes, es: Game.escolhe };
  Object.assign(Game, {
    opcoes() { const L = V.op.call(this); if (this.state === 'pausa' && Praca.treino) return ['CONTINUAR', Treino.so ? 'TERMINAR O TREINO' : 'PULAR A LEMBRANÇA', L[1], 'SAIR']; if (this.state === 'pausa') return L; if (this.porOnde) return ['COM A LEMBRANÇA', 'DIRETO PARA A VILA']; if (this.apaga) return L; const i = L.indexOf('COMO SE LUTA'); L.splice(i, 0, 'TREINAR COM VÔ'); return L; },
    escolhe(s) {
      const nova = f => { this.apaga = 0; this.porOnde = 0; this.menu = 0; Store.set('praca2', null); this.state = 'jogo'; this.iris = 1.4; f(); }; if (this.state === 'pausa' && Praca.treino) { if (s === 'CONTINUAR') { Sound.play('ok'); this.state = 'jogo'; return; } if (/^(PULAR|TERMINAR)/.test(s)) { Sound.play('ok'); this.state = 'jogo'; return Treino.fecha(0); } if (s === 'SAIR') { Sound.play('ok'); return this.abreCapa(); } return V.es.call(this, s); }
      if (s === 'TREINAR COM VÔ') { Sound.play('ok'); this.state = 'jogo'; this.iris = .02; return Treino.abre(() => { Cine.veu = 1; this.abreCapa(); }, 1); } if (s === 'COM A LEMBRANÇA') { Sound.play('ok'); return nova(() => Jornada.comeca()); } if (s.startsWith('DIRETO')) { Sound.play('ok'); return nova(() => Jornada.volta(0)); }
      if (s === 'SIM, COMEÇAR DE NOVO' || (s === 'NOVA JORNADA' && !Store.get('praca2', null))) { Sound.play('ok'); if (Store.get('viu', 0)) { this.porOnde = 1; this.apaga = 1; this.menu = 0; return; } return nova(() => Jornada.comeca()); } V.es.call(this, s);
    }
  });
  const a = Game.abreCapa; Game.abreCapa = function () { this.porOnde = 0; this.apaga = 0; Cine.on = null; Cena3.angulo(); Cena3.zoom = 1; a.call(this); };
}
