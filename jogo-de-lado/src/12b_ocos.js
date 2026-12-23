/* =====================================================================
   MÓDULO 12B — OS OCOS: cinco papéis, uma regra
   Rondam seu posto, notam, cercam e atacam um de cada vez, sempre com
   preparo visível. Têm postura: golpe pesado e aparada quebram a guarda.
   passo do ataque: c clipe, D duração, m tempo do jogo -> tempo do clipe,
   de/ate quando fere, al alcance, vai/vx quando e quanto avança
   ===================================================================== */
const PASSOS = {
  corte: { c: 'corte', D: 58, m: [[0, 0], [30, 4.8], [37, 12], [58, 25]], de: 33, ate: 37, al: 32, vai: 30, vx: 2.4 },
  volta: { c: 'volta', D: 46, m: [[0, 0], [15, 4], [24, 12], [46, 25]], de: 18, ate: 24, al: 32, vai: 15, vx: 2 },
  talho: { c: 'talho', D: 74, m: [[0, 0], [22, 9], [36, 10.6], [42, 16], [74, 34]], de: 39, ate: 43, al: 36, vai: 36, vx: 3.2, forte: 1 },
  lanca: { c: 'lanca', D: 66, m: [[0, 0], [24, 13], [34, 16.4], [38, 19], [46, 26], [66, 40]], de: 37, ate: 41, al: 42, baixo: 1, vai: 35, vx: 3 },
  lanca2: { c: 'lanca', D: 50, m: [[0, 8], [16, 16.4], [20, 19], [28, 26], [50, 40]], de: 19, ate: 23, al: 42, baixo: 1, vai: 17, vx: 3.2 },
  esbarra: { c: 'esbarra', D: 46, m: [[0, 0], [20, 10], [25, 14], [46, 30]], de: 23, ate: 27, al: 28, vai: 21, vx: 3.4 },
  rapido: { c: 'corte', D: 38, m: [[0, 1], [18, 4.8], [24, 12], [38, 25]], de: 20, ate: 24, al: 26, vai: 17, vx: 3 },
  rapido2: { c: 'volta', D: 32, m: [[0, 0], [9, 4], [16, 12], [32, 25]], de: 11, ate: 16, al: 26, vai: 9, vx: 2.6 },
  salto: { c: 'salto', D: 86, m: [[0, 0], [22, 10], [28, 15], [46, 22], [58, 27], [66, 31], [86, 44]], de: 54, ate: 67, al: 30, vai: 23, salta: -5.2, forte: 1 },
  pesado: { c: 'pesado', D: 92, m: [[0, 0], [26, 10], [46, 14.4], [54, 22], [92, 42]], de: 50, ate: 54, al: 58, vai: 46, vx: 3.6, forte: 1, chao: 1 },
  varre: { c: 'corte', D: 70, m: [[0, 0], [36, 4.8], [44, 12], [70, 25]], de: 39, ate: 44, al: 54, vai: 36, vx: 2.6 },
  varre2: { c: 'volta', D: 56, m: [[0, 0], [20, 4], [30, 12], [56, 25]], de: 23, ate: 30, al: 54, vai: 20, vx: 2.4 }
};
const OCO = {
  brincante: { n: 'BRINCANTE', hp: 14, pos: 26, w: 14, h: 31, anda: .5, corre: 1.45, cerco: 44, pts: 140, ataques: [{ s: ['corte'], max: 42, p: 3 }, { s: ['corte', 'volta'], max: 38, p: 3 }, { s: ['talho'], max: 46, p: 1 }] },
  guarda: { n: 'GUARDA', hp: 22, pos: 44, w: 16, h: 32, anda: .42, corre: .95, cerco: 40, pts: 260, escudo: 1, ataques: [{ s: ['corte'], max: 42, p: 2 }, { s: ['esbarra', 'corte'], max: 38, p: 2 }, { s: ['esbarra'], max: 34, p: 1 }] },
  lanceiro: { n: 'LANCEIRO', hp: 15, pos: 24, w: 14, h: 33, anda: .5, corre: 1.2, cerco: 52, pts: 200, l: 'l', ataques: [{ s: ['lanca'], max: 58, p: 3 }, { s: ['lanca', 'lanca2'], max: 56, p: 2 }] },
  papangu: { n: 'PAPANGU', hp: 11, pos: 18, w: 13, h: 29, anda: .6, corre: 1.95, cerco: 74, pts: 190, foge: 1, ataques: [{ s: ['rapido', 'rapido2'], max: 40, p: 2 }, { s: ['salto'], min: 46, max: 110, p: 4 }, { s: ['rapido', 'rapido2', 'rapido'], max: 36, p: 1 }] },
  capitao: { n: 'CAPITÃO', hp: 84, pos: 95, w: 22, h: 44, anda: .5, corre: 1.15, cerco: 62, pts: 1500, elite: 1, ataques: [{ s: ['varre'], max: 68, p: 2 }, { s: ['varre', 'varre2'], max: 64, p: 3 }, { s: ['pesado'], max: 74, p: 2 }, { s: ['varre', 'varre2', 'pesado'], max: 58, p: 1, raiva: 1 }] }
};
class Oco extends Foe {
  constructor(w, x, y, tp, o = {}) { const F = OCO[tp]; super(w, x, y, F.w, F.h, F.elite ? [60, 84, 100][w.diff] * (tp === 'lampada' ? 1.35 : 1) : F.hp, F.pts); this.tp = tp; this.F = F; this.melee = true; this.casa = x; this.f = o.f ? 1 : -1; this.st = 'posto'; this.k = 0; this.cd = 0; this.pm = F.pos; this.pos = F.pos; this.ph = irnd(0, 90); this.passada = 0; this.calm = true; }
  vai(s) { this.st = s; this.k = 0; }
  boxes() { return [{ x: this.x - 1, y: this.by - (this.st === 'aberto' ? this.h * .74 : this.h), w: this.w + 2, h: this.st === 'aberto' ? this.h * .74 : this.h }]; }
  chaoAdiante(d) { const m = this.world.map, x = this.cx + d * (this.w / 2 + 6); return !!Phys.surf(m, x, this.by, 14, 26) || Phys.oneWay(m, Math.floor(x / T), Math.floor((this.by + 4) / T)); }
  /** Só um ou dois atacam ao mesmo tempo; os outros esperam a vez */
  vez() { return this.world.ents.filter(e => e instanceof Oco && e !== this && !e.dead && e.st === 'ataque').length < (this.world.diff > 1 ? 2 : 1); }
  /** Lançado para o alto: fica à mercê do combo aéreo */
  ergue(v) { if (this.F.elite || this.dead) return; this.vai('voo'); this.vy = -v; this.vx = 0; this.ground = false; }
  stagger() { this.quebra(100, 'APAROU!'); }
  quebra(n, s) { if (this.dead) return; this.vai('aberto'); this.abre = n; this.pos = this.pm; this.vx = -this.f * 1.8; if (s !== 'APAROU!' && (this.F.escudo || this.F.elite)) this.world.parts.text(this.cx, this.y - 8, 'GUARDA QUEBRADA!', '#fbd348'); Sound.play('crack'); }
  hurt(d, kind, dir, x, y) {
    if (this.dead) return; const W = this.world, p = W.player, lam = kind === 'blade', G = lam ? GOLPE_J[p.combo] : null, abalo = lam ? (p.act === 'crava' ? 24 : G.pos) : kind === 'boom' ? 26 : 10; this.calm = false; this.descanso = 0; this.bar = 180;
    if (this.F.escudo && dir === -this.f && this.st !== 'ataque' && this.st !== 'aberto' && this.st !== 'dor' && kind !== 'boom') { this.pos -= abalo; W.parts.sparks(x, y, dir > 0 ? Math.PI : 0, 7, R.yellow); Sound.play('clang'); this.vx = dir * 1.1; this.rebate = 8; if (this.st === 'posto' || this.st === 'nota') this.vai('cerca'); if (this.pos <= 0) this.quebra(110); return; }
    if (this.st === 'aberto') { d *= 2.2; W.parts.text(x, y - 10, 'EM CHEIO!', '#ff9460'); this.abre = Math.min(this.abre, 34); } else this.pos -= abalo;
    super.hurt(d, kind, dir, x, y); if (this.dead) return; W.parts.puff(x, y, dir * .8, -.3, 'nevoa', 3);
    if (this.st === 'voo') { this.vy = Math.min(this.vy, -1.9); this.k = 0; this.vx = dir * .35; if (G && G.nome === 'martelo') this.vy = 7; return; } if (G && G.nome === 'rasteira' && !this.F.elite) { this.vai('voo'); this.vy = -2.6; this.vx = dir * 1.4; this.ground = false; return; } if (this.st !== 'aberto') { if (this.pos <= 0) return this.quebra(this.F.elite ? 120 : 95); const firme = this.F.elite || (this.st === 'ataque' && this.k >= this.P.vai - 2); if (!firme) { this.vai('dor'); this.f = -dir || this.f; this.vx = dir * (G && G.para > 4 ? 3.2 : 1.9); } else this.vx += dir * .5; }
  }
  escolhe(Q) { let s = rnd(Q.reduce((a, b) => a + b.p, 0)); for (const a of Q) if ((s -= a.p) <= 0) return a; return Q[0]; }
  /** Se eu começar agora, o ferro chega em cima da batida? */
  noTempo(de) { const f = (Music.fase(this.world) + de) % BATIDA; return f < 1.5 || f > BATIDA - 1.5; }
  /** Quadro em que emenda o próximo golpe: a pancada seguinte cai 15, 30, 45 ou 60 quadros depois */
  emenda() { const P = this.P, N = PASSOS[this.seq[this.i + 1]]; for (const g of [15, 30, 45, 60]) if (P.de + g - N.de > P.ate + 2) return P.de + g - N.de - 1; return P.D; }
  ataca(A) { this.vai('ataque'); this.seq = A.s; this.i = 0; this.P = PASSOS[A.s[0]]; this.pegou = false; }
  update() {
    const W = this.world, F = this.F, p = W.target(), J = W.player; this.t++; this.k++; if (this.flash) this.flash--; if (this.rebate > 0) this.rebate--; if (this.cd > 0) this.cd--; if (++this.descanso > 90 && this.pos < this.pm) this.pos = Math.min(this.pm, this.pos + .4);
    if (!p) return this.phys(); const dx = p.cx - this.cx, dy = p.by - this.by, D = Math.abs(dx), lado = Math.sign(dx) || 1, q = [1.35, 1, .78][W.diff], livre = !J.gone; let ax = 0, olha = 0;
    switch (this.st) {
      case 'posto': { // ronda curta em volta do posto
        this.calm = true; const c = (this.t + this.ph) % 420; if (!F.elite && c > 130 && c < 210) { ax = F.anda; olha = 1; } else if (!F.elite && c > 330 && c < 410) { ax = -F.anda; olha = -1; } if (olha) { this.f = olha; if (!this.chaoAdiante(olha) || (this.cx - this.casa) * olha > 44) ax = 0; }
        if (livre && Math.abs(dy) < 46 && (D < 46 || (D < (F.elite ? 130 : 158) && lado === this.f && W.onScreen(this)))) { this.vai('nota'); this.f = lado; this.calm = false; Sound.play('cloak'); for (const e of W.ents) if (e instanceof Oco && e !== this && e.st === 'posto' && Math.abs(e.cx - this.cx) < 90 && Math.abs(e.by - this.by) < 40) { e.vai('nota'); e.k = -12; e.f = Math.sign(p.cx - e.cx) || 1; } } break; }
      case 'nota': this.f = lado; if (this.k > 24) { this.vai('cerca'); this.cd = irnd(4, 18); } break;
      case 'cerca': if (this.manso) { this.f = lado; ax = 0; break; } { // gira na distância certa e entra quando chega a vez
        this.calm = false; if (!livre || Math.abs(dy) > 90 || Math.abs(this.cx - this.casa) > 330) { if (++this.perdeu > 80 || !livre) { this.vai('volta'); this.perdeu = 0; break; } } else this.perdeu = 0; this.f = lado; const pode = this.cd <= 0 && this.ground && Math.abs(dy) < 40 && W.onScreen(this) && this.vez(), Q = F.ataques.filter(a => D >= (a.min || 0) - 4 && D <= a.max && (!a.raiva || this.hp < this.mx * .5));
        if (pode && Q.length && (this.mira || (this.mira = Q[0] && this.escolhe(Q))) && !Q.includes(this.mira)) this.mira = null; if (pode && this.mira && this.noTempo(PASSOS[this.mira.s[0]].de)) { const A = this.mira; this.mira = null; this.ataca(A); break; } if (0) { let s = rnd(Q.reduce((a, b) => a + b.p, 0)), A = Q[0]; for (const a of Q) if ((s -= a.p) <= 0) { A = a; break; } this.ataca(A); break; }
        const alvo = this.cd <= 0 && this.vez() ? Math.min(F.cerco, F.ataques[0].max - 8) : F.cerco + 16 + (this.ph % 20); if (D > alvo + 6) ax = lado * (D > alvo + 46 ? F.corre : F.anda * 1.3); else if (D < alvo - 12) ax = -lado * F.anda * 1.2; break; }
      case 'ataque': { const P = this.P, k = this.k; if (k < P.vai - 8) this.f = lado; if (k === P.vai - 9 || (k === 1 && P.vai < 10)) { this.brilho = 10; Sound.play('menu'); } if (k === P.vai) { this.vx = this.f * (P.salta ? clamp((D - 14) / 40, .8, 2.6) : P.vx); if (P.salta) { this.vy = P.salta; this.ground = false; } Sound.play(P.forte ? 'whoosh' : 'sword'); }
        if (k >= P.de && k <= P.ate && !this.pegou && !J.gone) { const b = { x: this.f > 0 ? this.cx - 4 : this.cx + 4 - P.al, y: this.by - (P.baixo ? 24 : this.h + 8), w: P.al, h: P.baixo ? 18 : this.h + 8 }; if (overlap(b, p)) { this.pegou = true; if (J.hurt(P.forte && F.elite ? 2 : 1, this.f, this) === false && this.st === 'aberto') break; } }
        if (k === P.de + 1 && P.chao) { W.shake(5); Sound.play('stomp'); for (let i = 0; i < 6; i++) W.parts.puff(this.cx + this.f * (18 + i * 7), this.by - 2, this.f * .5, -.5, 'sand', 3); }
        if (k > (this.i < this.seq.length - 1 ? this.emenda() : P.D) && this.ground) { if (++this.i < this.seq.length && D < 92) { this.P = PASSOS[this.seq[this.i]]; this.k = 0; this.pegou = false; } else { this.cd = irnd(24, 62) * q * (F.elite ? .7 : 1); this.vai(F.foge && chance(.7) ? 'recua' : 'cerca'); if (this.st === 'recua') { this.vx = -this.f * 3.2; this.vy = -2.8; this.ground = false; } } } ax = null; if (this.ground) this.vx *= .86; break; }
      case 'recua': ax = null; this.vx *= .96; if (this.k > 14 && this.ground) this.vai('cerca'); break;
      case 'voo': ax = null; if (this.vy > 0 && this.vy < 1.2) this.vy -= .12; if (this.ground && this.k > 4) { this.vai('caido'); W.parts.puff(this.cx, this.by - 2, 0, -.2, 'sand', 3); Sound.play('land'); } break;
      case 'caido': ax = null; this.vx *= .8; if (this.k > 46) { this.vai('cerca'); this.cd = 20; } break;
      case 'dor': ax = null; this.vx *= .84; if (this.k > 16) { this.vai('cerca'); this.cd = Math.max(this.cd, irnd(8, 30)); } break;
      case 'aberto': ax = null; this.vx *= .84; if (this.t % 16 === 0) W.parts.dot(this.cx + rnd(-8, 8), this.y + 4, 0, -.4, R.yellow, 18, 0); if (this.k > this.abre) this.vai('cerca'); break;
      case 'volta': { const h = this.casa - this.cx; this.f = Math.sign(h) || this.f; ax = this.f * F.anda * 1.6; if (Math.abs(h) < 6 || this.k > 500 || this.hitX) { this.casa = this.cx; this.hp = this.mx; this.vai('posto'); } if (livre && D < 90 && Math.abs(dy) < 40) this.vai('cerca'); break; }
    }
    if (ax !== null) { if (ax && this.ground && !this.chaoAdiante(Math.sign(ax))) ax = 0; if (ax && this.hitX && this.ground && this.st === 'cerca') this.vy = -4.8; this.vx = approach(this.vx, ax, .12); }
    if (this.ground && (this.st === 'ataque' || this.st === 'dor') && Math.abs(this.vx) > .4 && !this.chaoAdiante(Math.sign(this.vx))) this.vx = 0; this.phys(); this.passada += this.vx * this.f; if (this.brilho > 0) this.brilho--;
    if (this.st !== 'ataque') for (const e of W.ents) if (e instanceof Oco && e !== this && !e.dead && Math.abs(e.cx - this.cx) < 18 && Math.abs(e.by - this.by) < 8) this.x += (this.cx < e.cx || (this.cx === e.cx && this.ph < e.ph) ? -1 : 1) * .35;
  }
  quadro() {
    const l = this.F.l || '', ci = (k, per) => [k, ((this.passada / per * OCL[k].n) % OCL[k].n + OCL[k].n) % OCL[k].n], tm = k => [k, (this.t + this.ph) / OCL[k].dur * OCL[k].n % OCL[k].n], fr = (k, t) => [k, clamp(t / OCL[k].dur, 0, 1) * (OCL[k].n - 1)], v = Math.abs(this.vx) > .16, per = this.F.elite ? 32 : 22;
    if (this.st === 'ataque') return fr(this.P.c, trecho(this.P.m, this.k)); if (this.st === 'dor') return fr('dor', this.k); if (this.st === 'voo') return fr('cai', 9 + Math.min(4, this.k * .3)); if (this.st === 'caido') return this.k < 28 ? fr('cai', 26) : fr('cai', 26 - (this.k - 28) * .9); if (this.st === 'aberto') return tm('aberto'); if (this.st === 'recua') return fr('salto', 18); if (!this.ground) return fr('salto', this.vy < 0 ? 16 : 22);
    if (this.F.escudo && (this.st === 'cerca' || this.st === 'nota')) return v ? ci('gua', per) : tm('gpara'); if (Math.abs(this.vx) > .85) return ci(l + 'corre', this.F.elite ? 104 : 74); if (this.st === 'posto' || this.st === 'volta') return v ? ci(l + 'anda', per) : tm(l + 'idle'); return v ? ci(l + 'cerca', per) : tm(l ? 'lcerca' : 'cerca');
  }
  kill(kind, dir) { const W = this.world; this.dead = true; W.score(this.pts, this.cx, this.y - 4); W.kills++; W.ents.push(new Desfaz(this, dir)); Sound.play('crack'); if (this.F.elite) { const id = this.src && this.src.id; if (id === 'sonho') { W.fimSonho = 1; } else if (id && ARTE[id]) { const p = W.player; W.clarao(this.cx, this.cy, 220, ELEM[id][2], 60); p.give(id); } W.shake(8); W.freeze = 8; W.mark(this); W.ents.push(new Pickup(W, this.cx, this.y + 10, 'gem', dir), new Pickup(W, this.cx, this.y + 10, 'V', -dir)); W.tip = { a: this.tp === 'lampada' ? 'O TERNO CAIU VAZIO' : 'CAPITÃO DESFEITO', b: this.tp === 'lampada' ? 'NO BOLSO, OS NOMES. TODOS ELES. AGORA SÃO DA VILA DE NOVO' : id && ARTE[id] ? 'A ' + ARTE[id].n + ' É SUA. ABRA O LIVRO COM T' : 'A ROUPA CAIU. NÃO TINHA NINGUÉM LÁ DENTRO', t: 260 }; } }
  draw(g, cx, cy) {
    const x = this.cx - cx, y = this.by - cy, [st, f] = this.quadro(); OcoArt.vivo(g, this, st, f, x + (this.rebate ? (this.rebate & 2) - 1 : 0), y, this.f < 0, this.flash > 0 && this.flash & 2);
    if (this.brilho > 0) { const r = 7 * Math.sin(this.brilho / 10 * Math.PI) | 0, X = x + this.f * 9 | 0, Y = y - this.h - 2 | 0; g.fillStyle = this.P && this.P.forte ? '#ff9460' : '#fffbe0'; g.fillRect(X - r, Y, r * 2 + 1, 1); g.fillRect(X, Y - r, 1, r * 2 + 1); g.fillRect(X - 1, Y - 1, 3, 3); }
    if (this.F.elite && this.st !== 'posto' && this.st !== 'volta') { const w = 180, X = VW / 2 - w / 2; if (Luz.on && g === Luz.meio) g = Luz.painel; Font.draw(g, this.F.n + (this.tp === 'capitao' ? ' DOS OCOS' : ''), VW / 2, VH - 22, '#ff9460', { align: 'c', outline: 1 }); g.fillStyle = '#0d0a18'; g.fillRect(X - 1, VH - 12, w + 2, 5); g.fillStyle = '#e65a3a'; g.fillRect(X, VH - 11, w * this.hp / this.mx, 3); g.fillStyle = '#fbd348'; g.fillRect(X, VH - 7, w * this.pos / this.pm, 1); }
    else { const b = this.bar; this.vida(g, x, y - this.h - 14); if (b > 0) { g.fillStyle = '#fbd348'; g.fillRect(x - 9 | 0, y - this.h - 11 | 0, 18 * Math.max(0, this.pos) / this.pm | 0, 1); } }
  }
}
/** A fantasia esvazia, cai e vira fita */
class Desfaz { constructor(e, dir) { Object.assign(this, { e, x: e.x, y: e.y, w: 1, h: 1, cx: e.cx, cy: e.cy, by: e.by, t: 0, enfeite: 1, W: e.world }); e.vx = dir * 1.6; e.semVida = 1; } update() { const e = this.e, W = this.W; this.t++; e.t++; e.vx *= .9; if (Math.abs(e.vx) > .1) Phys.move(e, W.map, e.vx, 2); this.by = e.by; this.cx = e.cx; if (this.t > 16 && this.t % 2) W.parts.dot(e.cx + rnd(-10, 10), e.by - rnd(0, 14), rnd(-.4, .4), rnd(-1.3, -.5), pick([R.rosa, R.yellow, R.volt, R.agua]), irnd(26, 50), -.01, 1); if (this.t > 60) this.dead = true; } draw(g, cx, cy) { const e = this.e, C = OCL.some; OcoArt.vivo(g, e, 'some', clamp(this.t / C.dur, 0, 1) * (C.n - 1), e.cx - cx, e.by - cy, e.f < 0, this.t < 3, { a: this.t > 30 ? 1 - (this.t - 30) / 30 : 1, apaga: this.t > 10 }); } }
OCO.fiscal = { n: 'FISCAL', hp: 18, pos: 30, w: 14, h: 32, anda: .55, corre: 1.3, cerco: 46, pts: 220, ataques: [{ s: ['corte', 'volta'], max: 40, p: 3 }, { s: ['corte', 'volta', 'talho'], max: 38, p: 2 }, { s: ['talho'], max: 46, p: 1 }] };
OCO.lampada = { n: 'O HOMEM DA LÂMPADA', hp: 30, pos: 60, w: 16, h: 40, anda: .5, corre: 1, cerco: 60, pts: 400, elite: 1, ataques: [{ s: ['corte', 'volta'], max: 44, p: 3 }, { s: ['corte', 'volta', 'talho'], max: 44, p: 2 }, { s: ['salto'], min: 50, max: 120, p: 3 }, { s: ['rapido', 'rapido2', 'talho'], max: 40, p: 2, raiva: 1 }] };
