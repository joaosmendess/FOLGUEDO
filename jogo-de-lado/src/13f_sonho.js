/* =====================================================================
   MÓDULO 13F — O PRIMEIRO SONHO: tutorial jogável
   Cada véu só abre quando o corpo aprende. Nada de texto que se pula.
   ===================================================================== */
const DICAS = {
  andar: ['SETAS OU A/D: ANDAR', 'VENHA ATRÁS DE MIM. SEM PRESSA'], pular: ['K OU ESPAÇO: PULAR', 'CORRA CONTRA UM DEGRAU: O CORPO PASSA SOZINHO'], borda: ['PULE CONTRA A PAREDE E SEGURE A SETA', 'AS MÃOS AGARRAM A BEIRADA'], deslizar: ['CORRENDO, APERTE PARA BAIXO', 'DESLIZE POR DEBAIXO DA PEDRA'],
  leve: ['J, J, J: SEQUÊNCIA LEVE', 'BATA JUNTO COM A ZABUMBA: DÓI MAIS E DÁ BRILHO'], pesado: ['U: GOLPE PESADO. SEGURE O RITMO: U, U, U', 'ESCUDO NÃO SE CORTA. ESCUDO SE QUEBRA'], rolar: ['I + DIREÇÃO: ROLAR ATRAVÉS DO GOLPE', 'I PARADO: ESQUIVA PRA TRÁS. DEPOIS, J'], aparar: ['H OU SHIFT: GUARDA', 'APERTE QUANDO A LÂMINA BRILHAR: VOCÊ APARA'], fatal: ['INIMIGO ABERTO: CHEGUE PERTO E APERTE J', 'GOLPE FATAL'], lancar: ['J E DEPOIS U (SEGURE): LANÇA PRO ALTO', 'LÁ EM CIMA: J, J, J. U: MARTELO'], arte: ['L: ARTE DA RUNA', 'O BRILHO SÓ VOLTA QUANDO VOCÊ LUTA'], descanso: ['E: DEITAR NA REDE', 'F: BEBER CALDO E CURAR']
};
/** Pedra escrita: mostra o ensinamento enquanto você está perto */
class Dica extends Entity {
  constructor(w, x, y, id) { super(w, x, y, 16, 26); this.id = DICAS[id] ? id : 'andar'; }
  update() { const W = this.world, p = W.player; this.t++; if (p && !p.gone && Math.abs(p.cx - this.cx) < 58 && Math.abs(p.by - this.by) < 60) { const D = DICAS[this.id]; W.tip = { a: D[0], b: D[1], t: 4 }; if (this.id === 'arte' && !p.bag.F && W.key === 2) { p.bag.F = 1; W.sv.usa = ['F']; p.wep = 'F'; p.mp = p.maxMp; Sound.play('power'); } } }
  draw(g, cx, cy) { spr('pedraD', () => { const P = new Pix(26, 34, 13, 32); P.poly([[-9, 0], [-10, -16], [-5, -26], [4, -27], [9, -18], [8, 0]], (x, y) => R.stone[clamp(Math.round(2.4 - x / 9 + (vnoise(x / 3, y / 4) - .5) * 2), 0, 4)]); return P.outline(); }).draw(g, this.cx - cx, this.by - cy); const x = this.cx - cx, y = this.by - cy - 15, b = Math.sin(this.t / 14) > 0 ? '#fff6c8' : '#ffd45e'; g.fillStyle = b; g.fillRect(x - 1 | 0, y - 5 | 0, 2, 10); g.fillRect(x - 5 | 0, y - 1 | 0, 10, 2); g.fillRect(x - 3 | 0, y + 7 | 0, 6, 1); }
}
const VEU = { deslizar: ['desl', 1], leve: ['s3', 1, 'brincante'], pesado: ['pesa2', 1, 'guarda'], rolar: ['rolou', 2, 'lanceiro'], aparar: ['apara', 1, 'brincante'], fatal: ['fatal', 1, 'brincante'], lancar: ['ar', 2, 'brincante'], arte: ['arte', 1, 'brincante'] };
/** Véu do sonho: parede de luz que escuta o que você faz */
class Veu extends Entity {
  constructor(w, x, y, id) { super(w, x, y, 10, 96); this.id = VEU[id] ? id : 'leve'; this.n = 0; }
  update() {
    const W = this.world, p = W.player, [k, q, foe] = VEU[this.id]; this.t++; if (this.abre) { if (++this.abre > 40) this.dead = true; return; } const D = this.cx - p.cx; if (D > 210 || D < -20) return; if (!this.ini) { this.ini = 1; this.base = (W.feito || {})[k] || 0; } this.n = Math.max(0, ((W.feito || {})[k] || 0) - this.base); if (p.cx > this.x - 8) { p.x = this.x - 14; p.vx = Math.min(0, p.vx); }
    if (this.n >= q) { this.abre = 1; Sound.play('gate'); Sound.play('power'); W.clarao(this.cx, this.cy, 160, '#ffe9a0', 40); W.parts.sparks(this.cx, this.cy, -1.5, 26, R.yellow); W.mark(this); return; } if (this.id === 'arte' && p.mp < 38 && this.t % 60 === 0) p.brilha(12);
    if (foe) { if (this.alvo && this.alvo.dead) { if (++this.esp > 50) this.alvo = null; } if (!this.alvo) { this.esp = 0; const e = new Oco(W, this.cx - 60, this.by, foe); e.treino = 1; if (this.id === 'leve' || this.id === 'lancar' || this.id === 'arte') { e.manso = 1; e.hp = e.mx = 40; } if (this.id === 'pesado') e.manso = 1; if (this.id === 'aparar' || this.id === 'fatal' || this.id === 'rolar') { e.hp = e.mx = 60; } W.ents.push(e); this.alvo = e; W.parts.puff(e.cx, e.cy, 0, -.4, 'nevoa', 6); } if (p.hp < 3) p.hp = p.maxHp; }
  }
  draw(g, cx, cy) { const x = this.cx - cx, y = this.by - cy, a = this.abre ? 1 - this.abre / 40 : 1; for (let i = 0; i < 7; i++) { const s = Math.sin(this.t / 16 + i) * 3; g.globalAlpha = a * (.25 + .1 * Math.sin(this.t / 9 + i * 2)); g.fillStyle = i & 1 ? '#c79bf5' : '#8be4e6'; g.fillRect(x - 7 + i * 2 + s | 0, y - 96, 2, 96); } g.globalAlpha = a; const [, q] = VEU[this.id]; for (let i = 0; i < q; i++) { g.fillStyle = i < this.n ? '#ffe680' : '#3c2c78'; g.fillRect(x - q * 4 + i * 8 | 0, y - 58, 6, 6); } g.globalAlpha = 1; }
}
Levels.names.push('O PRIMEIRO SONHO'); { const o = Levels.official; Levels.official = function (i) { return i === 2 ? this.sonho() : o.call(this, i); }; }
Levels.sonho = function () {
  const c = new Carver(236, 44, 'jungle', 'PRÓLOGO - O PRIMEIRO SONHO', 5), E = (...a) => c.e(...a), D = (...a) => c.d(...a), K = (id, x) => E('dica', x, 24, { id }), V = (id, x) => E('veu', x, 24, { id }); c.land([[0, 30], [236, 30]]); c.m.ents.length = 0; c.col(0, 26, 236, 18, 1); c.col(0, 0, 2, 26, 12);
  E('start', 6, 24); E('guia', 15, 24); E('cena', 196, 24, { id: 'sonho1' }); K('andar', 11); K('pular', 20); c.col(24, 25, 2, 1, 12).col(28, 24, 2, 2, 12); K('borda', 33); c.col(38, 21, 5, 5, 12); D(25, 45, 24); K('deslizar', 50); c.col(55, 8, 6, 17, 12); V('deslizar', 63);
  K('leve', 68); V('leve', 80); K('pesado', 84); V('pesado', 96); K('rolar', 100); V('rolar', 113); K('aparar', 117); V('aparar', 129); K('fatal', 133); V('fatal', 145); K('lancar', 149); V('lancar', 162); K('arte', 166); V('arte', 178); K('descanso', 184); E('checkpoint', 188, 24); E('capitao', 214, 24, { id: 'sonho' }); for (const [t, x] of [['pote', 13], ['moringa', 14], ['pote', 48], ['barril', 65], ['pote', 82], ['tambor', 115], ['pote', 148], ['cristal', 170], ['pote', 192]]) E('c_' + t, x, 24); c.col(232, 0, 4, 26, 12);
  for (const x of [15, 47, 66, 98, 131, 164, 181, 204, 224]) D(9, x, 24); for (const x of [31, 73, 90, 107, 122, 138, 155, 171, 196, 209, 228]) D([36, 35, 33, 25, 15][x % 5], x, 24); D(29, 220, 24); c.area('O PRIMEIRO SONHO', 0, 0, 200, 44).area('O QUE ESPERA EMBAIXO', 200, 0, 36, 44); c.dress((x, y, g) => [1, 3, 0, 36, 1, 0][g(6) | 0]); return c.m;
};
Object.assign(ENT, { dica: { n: 'Pedra escrita (dica)' }, veu: { n: 'Véu do sonho (treino)' }, fiscal: { n: 'Fiscal da Concessão', foe: 1 }, lampada: { n: 'O Homem da Lâmpada', foe: 1 } });
