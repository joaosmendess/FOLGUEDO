/* =====================================================================
   MÓDULO 13E — RUNAS: o poder sai do golpe, custa brilho e se conquista
   Só um capitão dos Ocos guarda uma runa. Duas cabem na lâmina por vez.
   ===================================================================== */
const ARTE = {
  F: { n: 'RUNA DO FOGO-CORREDOR', c: 's3', D: 34, at: 14, custo: 38, d: 'UM TALHO QUE CAI NO CHÃO E SOLTA A BOLA DE FOGO DA ESTRADA.', p: 'QUEIMA QUEM ESTIVER EM FILA.' },
  H: { n: 'RUNA DA MARÉ', c: 'lanca', D: 34, at: 9, custo: 42, d: 'UM CORTE DE BAIXO PRA CIMA QUE LEVANTA A LAGOA INTEIRA.', p: 'EMPURRA E ABALA A POSTURA.' },
  S: { n: 'RUNA DO REDEMOINHO', c: 's2', D: 34, at: 8, custo: 36, d: 'O GIRO DO GUERREIRO NÃO PARA: VIRA VENTO E CAMINHA SOZINHO.', p: 'PRENDE QUEM CHEGA PERTO.' },
  R: { n: 'RUNA DO BOI DE LUZ', c: 'corrida', D: 40, at: 8, custo: 52, d: 'VOCÊ AVANÇA, E O BOI AVANÇA JUNTO.', p: 'ATRAVESSA INIMIGOS E QUEBRA GUARDAS.', vx: 6 },
  L: { n: 'RUNA DA ESTRELA', c: 'pesa3', D: 50, at: 20, custo: 64, d: 'O SALTO MAIS ALTO, O GOLPE MAIS PESADO, E O CÉU DESCE JUNTO.', p: 'CHUVA QUE CAI NA TELA TODA.' }
};
const ORDEM = ['F', 'H', 'S', 'R', 'L'], ondeRuna = { F: 'UM CAPITÃO GUARDA A CASA QUE AFUNDOU.', H: 'UM CAPITÃO TOMOU A ESCOLINHA.', S: 'UM CAPITÃO ESPERA NA PONTA DO TRAPICHE.', R: 'O CAPITÃO DO PORTÃO, NO SALÃO DE CRISTAL.', L: 'ATRÁS DO ESPINHEIRO, NO FUNDO DO SALÃO.' };
Object.defineProperty(Player.prototype, 'powers', { get() { const s = this.world.sv; s.usa = (s.usa || []).filter(k => this.bag[k]); return s.usa.length ? s.usa : ['P']; } });
Object.assign(Player.prototype, {
  swap() { const l = this.powers; if (l.length < 2) return; this.wep = l[(l.indexOf(this.wep) + 1) % l.length]; this.world.parts.text(this.cx, this.y - 10, ARTE[this.wep].n, '#8be4e6'); Sound.play('menu'); },
  /** Começa a arte: círculo no chão, golpe próprio, e a força sai da ponta da lâmina */
  solta() {
    const k = this.wep, A = ARTE[k], W = this.world, nao = s => { W.parts.text(this.cx, this.y - 10, s, '#c79bf5'); Sound.play('clang'); }; if (!A) return nao('SEM RUNA NA LÂMINA'); if (this.mp < A.custo) return nao('SEM BRILHO. LUTE PARA JUNTAR'); if (!this.ground && k !== 'S') return; const d = (W.I && W.I.held.right ? 1 : 0) - (W.I && W.I.held.left ? 1 : 0); if (d) this.f = d; this.act = 'arte'; this.arte = A; this.at = 0; this.idle = 0; this.inv = Math.max(this.inv, 8); this.quieto = 10; Sound.play('power');
  },
  /** Passo da arte em curso */
  arteia() { const A = this.arte, W = this.world; if (this.at === A.at) { const c = POWER[this.wep].cost; POWER[this.wep].cost = 0; this.mp -= A.custo; this.up = false; this.cast(); POWER[this.wep].cost = c; W.clarao(this.cx + this.f * 14, this.by - 14, 150, ELEM[this.wep][2], 24); W.shake(5); W.nota('arte'); if (A.vx) { this.vx = this.f * A.vx; this.inv = Math.max(this.inv, 20); this.quieto = 20; } } else if (this.at < A.at) this.vx *= .8; else if (A.vx && this.at < 26) this.vx = this.f * A.vx * (1 - (this.at - A.at) / 26); }
});
{ // runa conquistada: grava, encaixa se houver lugar, sonha
  const g0 = Player.prototype.give; Player.prototype.give = function (k) { const s = this.world.sv, novo = ARTE[k] && !this.bag[k], w = this.wep, r = g0.call(this, k); if (ARTE[k]) { s.usa = s.usa || []; s.rn = s.rn || {}; if (novo) { s.rn[k] = 1; if (s.usa.length < 2) s.usa.push(k); } this.wep = s.usa.includes(k) ? k : w; } return r; };
}
