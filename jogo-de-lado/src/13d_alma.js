/* =====================================================================
   MÓDULO 11B — ALMA: jornada gravada, descanso na rede, saudade,
   amuletos e o duelo com o Primeiro Guerreiro
   ===================================================================== */
const Jornada = {
  nova: () => ({ v: 1, mapa: 4, stage: 0, al: 0, lv: [0, 0, 0, 0], ab: {}, hpUp: 0, bag: {}, am: [], eq: [], mort: 0, spawn: null, shade: null, done: {}, broken: {}, flags: {}, redes: {}, found: {}, seen: {}, hab: [] }),
  ler() { const s = Store.get('jornada', null); if (!s || s.v !== 1) return null; const q = { ...this.nova(), ...s }; if (s.mapa !== 4) { q.mapa = 4; for (const k of ['done', 'broken', 'redes', 'seen', 'flags']) { q[k] = { ...q[k] }; delete q[k][0]; delete q[k][2]; } if (q.stage !== 1) { q.spawn = null; q.shade = null; } } return q; }, gravar(s) { if (!s.teste) Store.set('jornada', s); },
  lembradas: s => new Set(Object.values(s.found).flat()).size
};
const FORTE = [['VIGOR', 'MAIS UM CORAÇÃO'], ['FÔLEGO', 'GOLPEAR E ROLAR POR MAIS TEMPO'], ['FORÇA', 'A ESPADA FERE MAIS'], ['ENCANTO', 'MAIS BRILHO, PODERES MAIS FORTES']];
/** Habilidades compradas com alento, na rede */
const HABIL = {
  giro: ['GIRO DO GUERREIRO', 80, 'FECHA A SEQUÊNCIA GIRANDO. J, J, J, J'], estoc: ['ESTOCADA', 120, 'GOLPE QUE ATRAVESSA A DISTÂNCIA. CORRENDO, J'], merg: ['MERGULHO', 150, 'CAI DE PONTA E QUICA NO INIMIGO. NO AR, BAIXO + J'],
  forte: ['CORTE DE RAIZ', 190, 'SEGURE U PARA CARREGAR E SOLTE. OU J, J, J, U'], contra: ['RESPOSTA', 230, 'DEPOIS DE APARAR, O PRÓXIMO GOLPE FERE O DOBRO']
};
const custo = s => Math.round(60 * Math.pow(1.27, s.lv.reduce((a, b) => a + b, 0)));
const AMULETO = {
  fita: { n: 'FITA ROSA', d: 'CADA CRIATURA DEIXA MAIS ALENTO.', l: 'AMARRADA NUM PULSO QUE JÁ NÃO EXISTE.' },
  pena: { n: 'PENA DE CARCARÁ', d: 'ROLAR GASTA MENOS FÔLEGO.', l: 'O CARCARÁ NÃO FOGE. ELE ESCOLHE A HORA.' },
  bilro: { n: 'BILRO DE RENDA', d: 'O BRILHO VOLTA SOZINHO MAIS RÁPIDO.', l: 'AINDA QUENTE, COMO SE ALGUÉM TIVESSE ACABADO DE LARGAR.' },
  concha: { n: 'CONCHA FURADA', d: 'O CALDO É BEBIDO NUM GOLE SÓ.', l: 'SERVIA DE COLHER PRA QUEM NÃO PODIA PARAR.' },
  trinco: { n: 'ESPELHO TRINCADO', d: 'FICA MAIS FÁCIL APARAR GOLPES.', l: 'REFLETE UM INSTANTE ANTES DO QUE DEVIA.' },
  dente: { n: 'DENTE DE CALANGO', d: 'O GIRO DO GUERREIRO FERE MUITO MAIS.', l: 'CRISTAL POR FORA. POR DENTRO, FOME.' }
};
const amuSpr = k => spr(`amu:${k}`, () => { const P = new Fig(22, 24, 11, 14); P.tube([[-4, -10, .5], [0, -5, .5], [4, -10, .5]], R.leather); if (k === 'fita') { soft(P, [{ p: curve([[-1, -4, 1.4], [-5, -1, 1.8], [-1, 1, 1.2]], 5), m: R.rosa }, { p: curve([[1, -4, 1.4], [5, -1, 1.8], [1, 1, 1.2]], 5), m: R.rosa }, { p: curve([[0, 0, 1.2], [-3, 7, .8]], 3), m: R.rosa }, { p: curve([[0, 0, 1.2], [3, 6, .8]], 3), m: R.rosa }]); } if (k === 'pena') soft(P, [{ p: curve([[0, -5, .8], [1.6, 1, 2.6], [-1, 8, .5]], 6), m: (t, x) => x > .8 ? R.leather : R.white }]); if (k === 'bilro') { P.limb(0, -4, 0, 5, 1, 1.4, R.wood); P.ball(0, 6, 2.4, 2, R.wood); for (let i = -3; i < 2; i++) P.line(-1.4, i, 1.4, i + .5, R.white[4]); } if (k === 'concha') { P.shape([[-4.4, 1], [-2, -4], [2, -4], [4.4, 1], [0, 6]], R.sand, { r: 3 }); P.ball(0, -1.6, 1, 1, INK); } if (k === 'trinco') { P.ball(0, 1, 4.6, 4.6, R.yellow); P.ball(0, 1, 3.6, 3.6, R.glass); P.line(-2, -2, 1, 1, INK); P.line(1, 1, 0, 4, INK); P.q(-1.6, -.6, R.white[4]); } if (k === 'dente') shard(P, 0, -4, 1.5, 12, 2.6, R.sal); return P.outline(.8); });
/** Amuleto caído: dá para usar dois por vez, escolhidos na rede */
class Amulet extends Entity {
  constructor(w, x, y, id) { super(w, x, y, 12, 14); this.id = AMULETO[id] ? id : 'fita'; }
  update() { const W = this.world, p = W.player; this.t++; if (p && !p.gone && overlap(this, p.tank || p)) { this.dead = true; W.mark(this); const a = AMULETO[this.id], s = W.sv; if (!s.am.includes(this.id)) s.am.push(this.id); if (s.eq.length < 2) s.eq.push(this.id); Sound.play('power'); W.parts.sparks(this.cx, this.cy, -1.5, 20, R.volt); W.say([['', `AMULETO: ${a.n}. ${a.d}`], ['', a.l]], () => W.persist()); } }
  draw(g, cx, cy) { const x = this.cx - cx, y = this.by - cy - 8 + Math.sin(this.t / 16) * 2; for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + this.t / 50; g.fillStyle = '#c79bf5'; g.fillRect(x + Math.cos(a) * 12 | 0, y + Math.sin(a) * 12 | 0, 1, 1); } amuSpr(this.id).draw(g, x, y); }
}
/** Saudade: o alento que ficou onde você caiu */
class Saudade extends Entity {
  constructor(w, s) { super(w, s.x, s.y, 16, 30); this.al = s.al; }
  static s(f) { return spr(`saud:${f}`, () => { const h = Hero.hat; Hero.hat = true; const P = colaF(new Fig(112, 100, 54, 70), Hero.get('sleep', f), 0, 0); Hero.hat = h; P.recolor(c => { const l = (c & 255) * .3 + (c >> 8 & 255) * .6 + (c >> 16 & 255) * .1; return R.volt[clamp(l / 52 | 0, 0, 4)]; }); return P; }); }
  update() { this.t++; const W = this.world, p = W.player; if (this.t % 5 === 0) W.parts.dot(this.cx + rnd(-9, 9), this.by - rnd(0, 20), 0, -.6, R.volt, 40, 0); if (p && !p.gone && this.t > 20 && overlap(this, p.tank || p)) { this.dead = true; W.pts += this.al; W.sv.shade = null; W.parts.text(this.cx, this.y - 6, '+' + this.al, '#6be8e6'); W.tip = { a: 'SAUDADE RECOLHIDA', b: 'O QUE ERA SEU VOLTOU PRA VOCÊ', t: 170 }; Sound.play('rescue'); W.parts.sparks(this.cx, this.cy, -1.5, 26, R.volt); W.persist(); } }
  draw(g, cx, cy) { g.globalAlpha = .55 + Math.sin(this.t / 18) * .2; Saudade.s((this.t >> 4) & 7).draw(g, this.cx - cx, this.by - cy - 3 + Math.sin(this.t / 24) * 2); g.globalAlpha = 1; }
}

/* ---------- DUELO COM O PRIMEIRO GUERREIRO ---------- */
class Duelo extends Foe {
  constructor(w, x, y) { super(w, x, y, 14, 32, 1, 6000); this.isBoss = true; this.title = 'O PRIMEIRO GUERREIRO'; const h = [190, 240, 290][w.diff]; this.parts = { a: { hp: h, max: h } }; this.maxAll = h; this.ph = 0; this.st = 'espera'; this.k = 0; this.cd = 60; this.home = x; this.gy = y; this.lt = 0; this.f = 1; this.hits = 0; }
  go(s) { this.st = s; this.k = 0; } boxes() { return this.ph && this.ph < 4 ? [{ x: this.x - 2, y: this.y - 4, w: this.w + 4, h: this.h + 4 }] : []; }
  stagger(n = 90) { if (this.ph > 3) return; this.go('aberto'); this.open = n; this.vx = -this.f * 1.6; this.world.parts.text(this.cx, this.y - 16, 'ABERTO!', '#fbd348'); }
  hurt(d, kind, dir, x, y) {
    if (!this.ph || this.ph > 3) return; const W = this.world, a = this.parts.a; if (this.st === 'aberto') d *= 1.8; else if (this.st === 'ronda' && kind === 'blade' && dir === -this.f && ++this.hits > 2 && chance(.55)) { this.hits = 0; this.go('guarda'); Sound.play('clang'); W.parts.sparks(x, y, dir > 0 ? Math.PI : 0, 10, R.white); W.player.vx = dir * -2.4; return; }
    a.hp -= d; this.flash = 4; Sound.play('hit'); if (a.hp <= 0) return this.fim(); if (this.ph === 1 && a.hp < a.max / 2) { this.ph = 2; this.go('fase'); W.shake(8); W.flash = 4; Sound.play('roar'); W.shots.push(new Bullet(W, 'W', this.cx, this.by, 0, 1), new Bullet(W, 'W', this.cx, this.by, Math.PI, 1)); W.banner = { s: 'A DOR ELE LEMBRA', t: 120 }; }
  }
  corta(r = 38) { const p = this.world.target(true); if (p && Math.abs(p.cx - this.cx) < r && Math.sign(p.cx - this.cx || this.f) === this.f && p.by > this.y - 6 && p.y < this.by) this.world.player.hurt(1, this.f, this); }
  update() {
    const W = this.world, p = W.target(); this.t++; this.k++; if (this.flash) this.flash--; if (!this.ph) { const q = W.player; if (q && !q.gone && Math.abs(q.cx - this.cx) < 150 && Math.abs(q.by - this.by) < 40) { this.ph = 1; this.go('ronda'); W.lock = { x: clamp(this.home - VW / 2, 0, W.map.w * T - VW), y: null, boss: 1 }; W.boss = this; Music.play('duelo'); Story.scene.duelo(W); } this.phys(); return; }
    if (this.ph === 4) { this.vx = 0; this.phys(); if (this.k % 6 === 0) W.parts.dot(this.cx + rnd(-8, 8), this.y + rnd(0, 26), 0, -.8, pick([R.volt, R.yellow, R.rosa]), 60, 0, 2); if (this.k === 90) { W.over = false; Story.scene.fimduelo(W); this.ph = 5; } if (this.ph === 5) return; return; } if (this.ph === 5) { if (!W.dlg) { this.fade = (this.fade || 0) + 1; if (this.fade > 70) { this.dead = true; W.lock = null; W.boss = null; W.mark(this); W.ents.push(new Pickup(W, this.cx, this.by - 10, 'heart', .1)); Music.play(THEMES[W.map.theme].music); W.persist(); } } return; }
    if (!p || W.player.gone) { this.vx = 0; this.phys(); return; } const dx = p.cx - this.cx, D = Math.abs(dx), q = [1.3, 1, .8][W.diff] * (this.ph === 2 ? .8 : 1), F = () => { this.f = Math.sign(dx) || 1; }; if (this.cd > 0) this.cd--; const k = this.k;
    switch (this.st) {
      case 'ronda': F(); this.vx = approach(this.vx, D > 46 ? this.f * (this.ph === 2 ? 1.5 : 1.1) : D < 26 ? -this.f * .8 : 0, .2); if (this.cd <= 0) { const o = D < 56 ? ['corte', 'corte', 'salto', 'recuo'] : ['bote', 'bote', 'salto', this.ph === 2 ? 'lua' : 'bote', this.ph === 2 ? 'lua' : 'ronda']; let s = pick(o.filter(v => v !== this.last)); this.last = s; this.hits = 0; if (s === 'ronda') this.cd = 30; else { this.go(s); if (s !== 'recuo') { W.parts.text(this.cx, this.y - 18, '!', '#ff9460'); Sound.play('cloak'); } } } break;
      case 'corte': { const w = Math.round(24 * q), g = Math.round(20 * q), i = k < w ? -1 : Math.floor((k - w) / g), r = (k - w) % g, n = this.ph === 2 ? 4 : 3; if (k < w || r > 9) F(); if (i >= 0 && i < n && r === 0) { this.vx = this.f * 3; Sound.play('sword'); } if (i >= 0 && i < n && r < 6) this.corta(); this.vx *= .88; if (i >= n) this.fimAtk(46); break; }
      case 'bote': { const w = Math.round(32 * q); if (k < w) { F(); this.vx *= .8; } else if (k === w) { this.vx = this.f * 7; Sound.play('whoosh'); } else if (k < w + 16) { this.corta(30); if (k % 2) W.parts.dot(this.cx, this.cy, 0, 0, R.oco, 18, 0, 2); } else this.vx *= .8; if (k > w + 44) this.fimAtk(40); break; }
      case 'salto': if (k < 20) { F(); this.vx = 0; } else if (k === 20) { this.vy = -7.6; this.ground = false; this.vx = clamp(dx / 46, -4, 4); Sound.play('jump'); } else if (this.ground && k > 26 && !this.caiu) { this.caiu = true; this.vx = 0; this.k = 100; W.shake(8); Sound.play('stomp'); for (const s of [-1, 1]) W.shots.push(new Bullet(W, 'W', this.cx + s * 12, this.by, s > 0 ? 0 : Math.PI, 1, { life: 70 })); if (D < 26 && Math.abs(p.by - this.by) < 26) W.player.hurt(1, Math.sign(dx) || 1); } if (this.caiu && this.k > 138) { this.caiu = false; this.fimAtk(40); } break;
      case 'lua': F(); this.vx = 0; { const w = Math.round(26 * q); if (k >= w && (k - w) % 22 === 0 && k < w + 60) { const a = Math.atan2(p.cy - this.cy, dx); W.shots.push(new Bullet(W, 'm', this.cx + this.f * 12, this.cy, a, 1, { spd: 3.7, life: 80, dmg: 1 })); Sound.play('sword'); } if (k > w + 84) this.fimAtk(50); } break;
      case 'recuo': if (k === 1) { this.vx = -this.f * 4; Sound.play('whoosh'); } this.vx *= .93; if (k > 24) { this.cd = 8; this.go('ronda'); } break;
      case 'guarda': this.vx *= .8; if (k > 22) this.go('corte'); break; case 'fase': this.vx = 0; if (k > 60) { this.cd = 20; this.go('ronda'); } break;
      case 'aberto': this.vx *= .85; if (k > this.open) { this.cd = 24; this.go('ronda'); } break;
    }
    this.phys(this.st === 'salto' ? .32 : .3, 7); const L = W.camBounds(); this.x = clamp(this.x, L[0] + 8, L[1] - this.w - 8); this.lt += Math.abs(this.vx) * .13;
  }
  fimAtk(c) { this.cd = c * [1.3, 1, .8][this.world.diff] * (this.ph === 2 ? .7 : 1) | 0; this.go('ronda'); }
  fim() { const W = this.world; this.ph = 4; this.k = 0; this.st = 'fim'; W.over = true; W.slow = 40; W.shake(6); W.flash = 6; W.shots = W.shots.filter(s => !s.team); Music.stop(); Sound.play('roar'); W.score(this.pts, this.cx, this.y - 20); }
  /** Clipe e quadro, casados com o instante em que o golpe fere */
  quadro() {
    const s = this.st, k = this.k, q = [1.3, 1, .8][this.world.diff] * (this.ph === 2 ? .8 : 1), por = (c, u) => [c, Math.min(VELHO[c].n - 1, Math.floor(clamp(u, 0, 1) * VELHO[c].n))], giro = c => [c, Math.floor(this.t / VELHO[c].dur * VELHO[c].n) % VELHO[c].n]; if (this.ph > 3 || s === 'aberto') return giro('open'); if (s === 'guarda') return por('guard', k / 22); if (s === 'fase') return por('fase', k / 60); if (s === 'recuo') return por('recuo', k / 24);
    if (s === 'corte') { const w = Math.round(24 * q), g = Math.round(20 * q), m = k - w + 4; if (m < 0) return por('prep', k / (w - 4)); const i = Math.floor(m / g), r = m % g, n = this.ph === 2 ? 4 : 3; return i >= n ? giro('idle') : por('c' + i % 3, r / 17); }
    if (s === 'bote') { const w = Math.round(32 * q); return k < w - 2 ? por('dprep', k / (w - 2)) : por('d', (k - w + 2) / 40); } if (s === 'salto') return k < 20 ? por('dprep', k / 20) : this.caiu ? por('pousa', (k - 100) / 38) : por('j', (this.vy + 7.6) / 14);
    if (s === 'lua') { const w = Math.round(26 * q), m = k - w + 5; return m < 0 ? por('prep', k / (w - 5)) : m < 65 + 5 ? por(Math.floor(m / 22) & 1 ? 'c1' : 'c0', m % 22 / 21) : giro('idle'); } return Math.abs(this.vx) > .3 ? ['run', Math.floor(this.lt / .13 / 27 * 12) % 12] : giro('idle');
  }
  draw(g, cx, cy) { const [a, f] = this.quadro(), x = this.cx - cx, y = this.by - cy; for (const q of [30, 21, 13]) { g.globalAlpha = .07; g.fillStyle = this.ph === 2 ? '#d33a7f' : '#6be8e6'; g.beginPath(); g.arc(x, y - 18, q + Math.sin(this.t / 16) * 1.5, 0, TAU); g.fill(); } g.globalAlpha = 1; if (this.fade) g.globalAlpha = Math.max(0, 1 - this.fade / 70); if (this.st === 'bote' && this.k > 34) for (const o of [18, 9]) { g.globalAlpha = .25; Antigo.get(a, f).draw(g, x - this.f * o, y, this.f < 0); g.globalAlpha = 1; } Antigo.get(a, f).draw(g, x, y, this.f < 0, this.flash > 2); g.globalAlpha = 1; }
}

/* ---------- menus dentro do mundo: rede de descanso e escolhas ---------- */
const World_ext = {
  /** Marca algo como resolvido para sempre nesta jornada */
  mark(e) { const i = e.src && e.src.i; if (i === undefined) return; const d = this.sv.done; (d[this.key] = d[this.key] || []).push(i); this.done.add(i); },
  persist() { const s = this.sv; s.al = this.pts; s.hpUp = this.hpUp; s.ab = { ...this.ab }; s.flags[this.key] = [...this.flag]; s.found[this.key] = [...this.found]; s.seen[this.key] = Array.from(this.atlas.seen).join(''); Jornada.gravar(s); },
  /** As criaturas voltam quando você descansa ou adormece */
  recall() {
    const B = t => t.startsWith('boss') || t === 'duelo', F = t => ENT[t]?.foe || B(t) || t === 'tank'; if (this.player.tank) this.player.tank.exit(); this.ents = this.ents.filter(e => !(e.foe || e instanceof Tank || e instanceof Wreck || e instanceof Lob || e instanceof Saudade || (e instanceof Pickup && e.life < 1e9))); this.pending = this.pending.filter(e => !F(e.t)); for (const e of this.map.ents) if (F(e.t) && !this.done.has(e.i)) this.pending.push(e); this.shots = []; this.boss = null; this.lock = null; this.crowd = 0; this.over = false; this.banner = null; for (const e of this.ents) if (e instanceof CamLock) e.reset(); const s = this.sv.shade; if (s && s.k === this.key) this.ents.push(new Saudade(this, s));
  },
  rest(c) { const p = this.player; c.on = true; const r = this.sv.redes; r[this.key] = r[this.key] || []; if (c.src && !r[this.key].includes(c.src.i)) r[this.key].push(c.src.i); this.sv.spawn = { k: this.key, x: c.cx, y: c.by }; this.spawn = { x: c.cx, y: c.by }; p.hp = p.maxHp; p.mp = p.maxMp; p.fol = p.maxFol; p.fl = p.maxFl; p.vx = 0; p.x = c.cx - p.w / 2; p.act = null; this.recall(); this.persist(); this.rede = c; this.menu = { k: 'rede', i: 0 }; Sound.play('check'); this.parts.sparks(c.cx, c.y, -1.5, 16, R.yellow); },
  ask(q, o) { this.menu = { k: 'ask', q, o, i: 0 }; },
  opts() { const M = this.menu, s = this.sv; if (M.k === 'rede') return ['LIVRO DO GUERREIRO', 'VIAJAR', 'LEVANTAR']; if (M.k === 'hab') return [...Object.keys(HABIL).map(k => HABIL[k][0] + (s.hab.includes(k) ? '  *' : '  ' + HABIL[k][1])), 'VOLTAR']; if (M.k === 'forte') return [...FORTE.map((f, i) => f[0] + '  ' + s.lv[i]), 'VOLTAR']; if (M.k === 'amu') return [...s.am.map(k => (s.eq.includes(k) ? '* ' : '') + AMULETO[k].n + (s.eq.includes(k) ? ' *' : '')), 'VOLTAR']; return M.o.map(o => o[0]); },
  menuStep(I) {
    const P = I.press, M = this.menu, L = this.opts(), n = L.length, s = this.sv; this.t++; if (P.up) { M.i = (M.i + n - 1) % n; Sound.play('menu'); } if (P.down) { M.i = (M.i + 1) % n; Sound.play('menu'); } if (P.pause) { if (M.k === 'rede') return this.menu = null; if (M.k !== 'ask') return this.menu = { k: 'rede', i: { forte: 0, hab: 1, amu: 3 }[M.k] }; return; } if (!(P.ok || P.jump || P.fire || P.use)) return; const i = M.i;
    if (M.k === 'rede') { Sound.play('ok'); if (i === 0) { this.persist(); Livro.abre(this, 1); } else { this.menu = null; if (i === 1) { this.atlas.open(); Game.enter('map'); } } }
    else if (i === n - 1 && M.k !== 'ask') { Sound.play('ok'); this.menu = { k: 'rede', i: { forte: 0, hab: 1, amu: 3 }[M.k] }; this.persist(); }
    else if (M.k === 'hab') { const k = Object.keys(HABIL)[i], c = HABIL[k][1]; if (s.hab.includes(k) || this.pts < c) return Sound.play('clang'); this.pts -= c; s.hab.push(k); Sound.play('power'); this.persist(); }
    else if (M.k === 'forte') { const c = custo(s); if (this.pts < c || s.lv[i] >= 9) return Sound.play('clang'); this.pts -= c; s.lv[i]++; const p = this.player; p.fit(); p.hp = p.maxHp; p.mp = p.maxMp; p.fol = p.maxFol; Sound.play('power'); this.persist(); }
    else if (M.k === 'amu') { const k = s.am[i], j = s.eq.indexOf(k); if (j >= 0) s.eq.splice(j, 1); else if (s.eq.length < 2) s.eq.push(k); else return Sound.play('clang'); Sound.play('ok'); } else { this.menu = null; Sound.play('ok'); M.o[i][1](); }
  },
  drawMenu(g) {
    const M = this.menu, L = this.opts(), s = this.sv, C = (t, x, y, c, o) => Font.draw(g, t, x, y, c, { outline: 1, ...o }); g.globalAlpha = .72; g.fillStyle = '#0a0618'; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; const T0 = { rede: 'REDE DE DESCANSO', forte: 'FORTALECER', hab: 'HABILIDADES', amu: 'AMULETOS ' + s.eq.length + '/2', ask: '' }[M.k]; if (T0) { C(T0, VW / 2, 34, '#fbd348', { align: 'c', scale: 2 }); g.fillStyle = '#5a35a0'; g.fillRect(VW / 2 - 90, 54, 180, 1); } else wrap(M.q, 50).forEach((l, i) => C(l, VW / 2, 50 + i * 12, '#ffffff', { align: 'c' }));
    const y0 = M.k === 'ask' ? 96 : 68; L.forEach((t, i) => { const on = i === M.i, y = y0 + i * 14; if (on) { g.globalAlpha = .6; g.fillStyle = '#5a35a0'; g.fillRect(VW / 2 - 100, y - 3, 200, 13); g.globalAlpha = 1; C('→', VW / 2 - 94, y, '#fbd348'); } C(t, VW / 2, y, on ? '#ffffff' : '#9a90c8', { align: 'c' }); }); let d = ''; if (M.k === 'rede') d = ['RUNAS, GOLPES, FORÇA E AMULETOS', 'SONHE ATÉ OUTRA REDE', 'O OCO ACORDOU DE NOVO LÁ FORA'][M.i]; if (M.k === 'forte') d = M.i < 4 ? FORTE[M.i][1] : ''; if (M.k === 'hab') { const k = Object.keys(HABIL)[M.i]; d = k ? HABIL[k][2] : ''; if (k) C(s.hab.includes(k) ? 'APRENDIDA' : 'CUSTO ' + HABIL[k][1] + '   VOCÊ TEM ' + this.pts, VW / 2, 188, s.hab.includes(k) ? '#fbd348' : this.pts >= HABIL[k][1] ? '#6be8e6' : '#ff9460', { align: 'c' }); } if (M.k === 'amu') { const k = s.am[M.i]; d = k ? AMULETO[k].d : s.am.length ? '' : 'NENHUM ENCONTRADO AINDA'; if (k) C('"' + AMULETO[k].l + '"', VW / 2, 188, '#8d5fd0', { align: 'c' }); } if (M.k === 'ask') d = M.o[M.i][2] || ''; wrap(d, 58).forEach((l, i) => C(l, VW / 2, 168 + i * 11, '#c2cbdd', { align: 'c' })); if (M.k === 'forte') C('CUSTO ' + custo(s) + '   VOCÊ TEM ' + this.pts, VW / 2, 188, this.pts >= custo(s) ? '#6be8e6' : '#ff9460', { align: 'c' });
  }
};
const SUSSURRO = ['O BOI TAMBÉM CAI.', 'NINGUÉM APRENDE A DANÇAR EM PÉ.', 'A VILA AINDA SABE O SEU NOME.', 'RESPIRE. OUÇA. DE NOVO.', 'O QUE FICOU LÁ AINDA É SEU.', 'BENTO TAMBÉM CAIU. SÓ QUE NINGUÉM CHAMOU.'];
/** Penumbra: um clarão em volta de Caio, e o resto o Oco engole */
let _pen = null;
function penumbra(g, x, y, a) { if (!_pen) { _pen = document.createElement('canvas'); _pen.width = VW; _pen.height = VH; const c = _pen.getContext('2d'), im = c.createImageData(VW, VH); for (let j = 0; j < VH; j++) for (let i = 0; i < VW; i++) { const d = Math.hypot((i - VW / 2) * 2, (j - VH / 2) * 2), v = clamp((d - 62) / 200, 0, 1), q = Math.floor(v * 7 + bayer(i, j)) / 7, k = (j * VW + i) * 4; im.data[k] = 9; im.data[k + 1] = 5; im.data[k + 2] = 26; im.data[k + 3] = clamp(q, 0, 1) * 255; } c.putImageData(im, 0, 0); } g.globalAlpha = a; g.drawImage(_pen, Math.round(x - VW), Math.round(y - VH), VW * 2, VH * 2); g.globalAlpha = 1; }
