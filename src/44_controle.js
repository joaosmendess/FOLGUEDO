/* =====================================================================
   MÓDULO 44 — CONTROLE: dois jeitos de segurar, cada tela com os seus
   botões e os sinais certos para Xbox, PlayStation e Switch
   ===================================================================== */
const Pad = {
  i: -1, id: '', tipo: 'xbox', mudo: {}, ant: '', rep: 0, repD: '',
  /** botão do controle → ação durante o jogo */
  L: {
    souls: { 0: 'use', 1: 'dash', 2: 'heal', 3: 'swap', 4: 'guard', 5: 'fire', 6: 'nade', 7: 'sword', 8: 'map', 9: 'pause', 12: 'map', 13: 'heal', 14: 'volta', 15: 'swap' },
    acao: { 0: 'dash', 1: 'nade', 2: 'fire', 3: 'use', 4: 'dash', 5: 'heal', 6: 'guard', 7: 'sword', 8: 'map', 9: 'pause', 11: 'swap', 12: 'map', 13: 'heal', 14: 'volta', 15: 'swap' }
  },
  M: { 0: 'ok', 1: 'pause', 9: 'pause', 12: 'up', 13: 'down', 14: 'left', 15: 'right' },
  F: { 0: 'ok', 1: 'ok', 2: 'ok', 5: 'ok', 9: 'pause' },
  P: { 0: 'ok', 1: 'pause', 2: 'nade', 3: 'use', 4: 'volta', 5: 'swap', 6: 'volta', 7: 'swap', 8: 'map', 9: 'pause', 12: 'up', 13: 'down', 14: 'left', 15: 'right' },
  /** Em que tela a mão está */
  onde() { const W = Praca, G = Game; if (G.state !== 'jogo') return G.state === 'carga' ? 'carga' : 'menu'; if (Cine.on) return 'cena'; if (W.dlg || W.cartaz) return 'fala'; if (W.menu) return 'menu'; return W.mapa ? 'mapa' : 'luta'; },
  jeito() { return Opc.d && Opc.d.ctl === 'acao' ? 'acao' : 'souls'; },
  tabela(o) { return o === 'luta' ? this.L[this.jeito()] : o === 'mapa' ? this.P : o === 'menu' ? this.M : this.F; },
  /** Controle sem mapeamento padrão (genérico, Firefox, DirectInput): cada botão vai para o lugar do Xbox.
      b: posição padrão → botão cru ('aN' = gatilho num eixo); a: eixos LX, LY, RX, RY; d: cruz em dois eixos */
  R: {
    ps: { b: [1, 2, 0, 3, 4, 5, 6, 7, 8, 9, 10, 11, -1, -1, -1, -1, 12], a: [0, 1, 2, 5] },
    nin: { b: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, -1, -1, -1, -1, 12], a: [0, 1, 2, 3] },
    xb: { b: [0, 1, 2, 3, 4, 5, 'a2', 'a5', 6, 7, 9, 10, -1, -1, -1, -1, 8], a: [0, 1, 3, 4], d: [6, 7] },
    gen: { b: [2, 1, 3, 0, 4, 5, 6, 7, 8, 9, 10, 11, -1, -1, -1, -1, 12], a: [0, 1, 2, 3] }
  },
  hat: {}, gat: {},
  norm(g) {
    if (g.mapping === 'standard') return g;
    const id = g.id || '', k = /054c|playstation|dualshock|dualsense/i.test(id) ? 'ps' : /057e|nintendo|switch|joy-con/i.test(id) ? 'nin' : /045e|xbox|x-box|xinput/i.test(id) ? 'xb' : 'gen', R = this.R[k], ax = g.axes || [], solto = { pressed: false, value: 0 }, B = [];
    for (let s = 0; s < 17; s++) {
      const r = R.b[s]; if (typeof r === 'string') { const n = +r.slice(1), v = ax[n], c = id + n; if (v !== undefined && v < -.9) this.gat[c] = 1; const q = this.gat[c] ? (v + 1) / 2 : 0; B[s] = { pressed: q > .4, value: q }; } else B[s] = r >= 0 && g.buttons[r] || solto;
    }
    // cruz: chapéu num eixo só (fica em ~1.29 parado) ou dois eixos
    for (let i = 0; i < ax.length; i++) if (!R.a.includes(i) && ax[i] > 1.05) this.hat[id] = i;
    let up = 0, dn = 0, lf = 0, rt = 0; const h = this.hat[id];
    if (h !== undefined && ax[h] <= 1.05) { const d = ((Math.round((ax[h] + 1) * 3.5) % 8) + 8) % 8; up = d === 7 || d < 2; rt = d > 0 && d < 4; dn = d > 2 && d < 6; lf = d > 4; }
    else if (R.d) { const x = ax[R.d[0]] || 0, y = ax[R.d[1]] || 0; up = y < -.5; dn = y > .5; lf = x < -.5; rt = x > .5; }
    [up, dn, lf, rt].forEach((v, j) => { if (v) B[12 + j] = { pressed: true, value: 1 }; });
    return { index: g.index, id, mapping: 'arrumado', connected: true, buttons: B, axes: R.a.map(i => ax[i] || 0) };
  },
  /** O controle em uso; muda quando alguém aperta outro */
  acha() {
    let L = []; try { L = navigator.getGamepads ? [...navigator.getGamepads()].filter(g => g && g.connected && g.buttons && g.buttons.length > 3).map(g => this.norm(g)) : []; } catch (e) { } if (!L.length) { this.i = -1; return null; }
    const vivo = g => g.buttons.some(b => b.pressed || b.value > .5) || Math.hypot(g.axes[0] || 0, g.axes[1] || 0) > .5; let g = L.find(q => q.index === this.i); if (!g || !vivo(g)) g = L.find(vivo) || g || L[0]; if (g.index !== this.i || g.id !== this.id) { this.i = g.index; this.id = g.id || ''; this.tipo = /054c|dualsense|dualshock|playstation|wireless controller/i.test(this.id) && !/xbox/i.test(this.id) ? 'ps' : /057e|nintendo|switch|joy-con/i.test(this.id) ? 'nin' : 'xbox'; this.aplica(); } return g;
  },
  le() {
    const g = this.acha(), out = {}; if (!g) { Input.eixoP = null; this.vivo = 0; return out; } const o = this.onde(), T = this.tabela(o), b = i => { const q = g.buttons[i]; if (!q) return false; return i === 6 || i === 7 ? q.value > .4 || (q.pressed && !q.value) : q.pressed || q.value > .4; }; if (o !== this.ant) { this.ant = o; this.mudo = {}; for (let i = 0; i < 17; i++) if (b(i)) this.mudo[i] = 1; }
    const ax = g.axes[0] || 0, ay = g.axes[1] || 0, l = Math.hypot(ax, ay), q = l > .2 ? Math.min(1, (l - .2) / .72) : 0; Input.eixoP = { x: q ? ax / l : 0, y: q ? ay / l : 0, l: q }; let n = q > .1;
    for (let i = 0; i < 17; i++) { if (!b(i)) { delete this.mudo[i]; continue; } n = true; if (this.mudo[i]) continue; let a = T[i]; if (o === 'luta' && i === 0 && this.jeito() === 'acao' && Praca.pode) a = 'use'; if (o === 'menu' && Game.state === 'capa' && i === 9) a = 'ok'; if (o === 'menu' && Game.state === 'jogo' && (i === 4 || i === 5)) a = i === 4 ? 'left' : 'right'; if (a) out[a] = 1; }
    // no menu vale o lado mais forte, para a diagonal não pular duas vezes
    const k = o === 'menu' ? .55 : .42; if (o !== 'fala' && l > k) { if (o === 'menu') { if (Math.abs(ax) > Math.abs(ay)) out[ax > 0 ? 'right' : 'left'] = 1; else out[ay > 0 ? 'down' : 'up'] = 1; } else { if (Math.abs(ax) > .4) out[ax > 0 ? 'right' : 'left'] = 1; if (Math.abs(ay) > .4) out[ay > 0 ? 'down' : 'up'] = 1; } }
    if (o === 'mapa') { const r = g.axes[3] || 0; if (Math.abs(r) > .6) { if (!this.zz) { this.zz = 22; Mapa.aproxima(r > 0 ? -1 : 1); } else this.zz--; } else this.zz = 0; }
    this.vivo = n; return out;
  },
  /** Troca os sinais desenhados na tela */
  aplica() {
    const s = this.jeito() === 'souls', T = this.tipo, B = T === 'ps' ? { A: 'pX', B: 'pO', X: 'pQ', Y: 'pT', LB: 'L1', RB: 'R1', LT: 'L2', RT: 'R2' } : T === 'nin' ? { A: 'B', B: 'A', X: 'Y', Y: 'X' } : {}, N = T === 'ps' ? { A: 'XIS', B: 'BOLA', X: 'QUADRADO', Y: 'TRIÂNGULO', LB: 'L1', RB: 'R1', LT: 'L2', RT: 'R2' } : T === 'nin' ? { A: 'B', B: 'A', X: 'Y', Y: 'X', LB: 'L', RB: 'R', LT: 'ZL', RT: 'ZR' } : {};
    const J = s ? { J: 'RB', U: 'RT', I: 'B', H: 'LB', L: 'LT', Q: 'Y', F: 'X', E: 'A' } : { J: 'X', U: 'RT', I: 'A', H: 'LT', L: 'B', Q: 'R3', F: 'RB', E: 'Y' }; const nm = Comando.nomes.pad = { OK: N.A || 'A' }; for (const k in J) { NOPAD[k] = B[J[k]] || J[k]; nm[k] = N[J[k]] || J[k]; } const f = (k, v) => { NOPAD[k] = B[v] || v; }; f('OK', 'A'); f('VOLTA', 'B'); f('ZOOM', 'RB'); f('EU', 'X'); f('ANDAR', 'Y'); NOPAD.DIR = 'anda';
  }
};
/* ---------- leitura de tudo junto ---------- */
Input.cru = {};
Input.poll = function () {
  const now = Pad.le(); if (Pad.vivo) { if (this.modo !== 'pad') { this.modo = 'pad'; Pad.aplica(); } Game.rAc = 0; if (Object.keys(now).some(k => !this.cru[k])) Sound.unlock(); }
  const lt = this.latch; for (const k in this.keys) now[this.map[k]] = 1; Toque.le(now); for (const k in lt) now[k] = 1; this.eixo = this.modo === 'pad' ? Input.eixoP : Toque.eixo; this.latch = {}; this.press = {};
  for (const k in now) if (!this.cru[k] || lt[k]) this.press[k] = 1; this.cru = now; this.held = Toque.corre ? { ...now, dash: 1 } : now;
  // segurar a direção num menu continua andando
  const d = Pad.onde() === 'menu' ? ['up', 'down', 'left', 'right'].find(k => now[k]) : 0; if (d && d === Pad.repD) { if (++Pad.rep > 24 && Pad.rep % 7 === 0) this.press[d] = 1; } else { Pad.repD = d; Pad.rep = 0; }
};
{ const c = Input.clear; Input.clear = function () { c.call(this); this.cru = {}; Toque.larga(); }; }
/* ---------- sinais na tela ---------- */
{ const V = { sinais: Comando.sinais, desenha: Comando.desenha, teclas: Varal.teclas, nome: Comando.nome }, junta = ks => { const R = []; for (const k of ks) { const q = /^[WASD]$/.test(k) && ks.length === 4 ? 'DIR' : k; if (q !== 'DIR' || !R.includes('DIR')) R.push(q); } return R; };
  Comando.nomes.toque = { J: 'GOLPE', U: 'PESADO', I: 'ROLAR', H: 'GUARDA', L: 'MAGIA', Q: 'TROCA', F: 'CALDO', E: 'USAR', TAB: 'MAPA', ESC: 'PAUSA', OK: 'TOQUE' };
  Comando.sinais = function (ks) { return Input.modo === 'pad' || Input.modo === 'toque' ? junta(ks) : V.sinais.call(this, ks); };
  Comando.nome = function (k) { return Input.modo === 'rato' && k === 'OK' ? 'CLIQUE' : k === 'OK' && Input.modo === 'teclas' ? 'J' : V.nome.call(this, k); };
  Comando.desenha = function (h, x, y, s, on, cheia, so) {
    const m = Input.modo; if (m === 'toque') { if (!so) Toque.sinal(h, x - 2, y - 2 + (on ? 1 : 0), s, on); return 16; } if (m !== 'pad') { if (s === 'OK') s = 'J'; if (s === 'VOLTA') s = 'ESC'; if (s === 'ZOOM') s = 'Q'; if (s === 'EU') s = 'L'; if (s === 'ANDAR') s = 'E'; }
    return V.desenha.call(this, h, x, y, s, on, cheia, so);
  };
  /** Rodapé dos menus: no controle são os botões de menu; no toque, só o que dá para tocar */
  Varal.teclas = function (h, L, x, y) {
    if (Input.modo === 'pad') { const mp = Praca.mapa && !Praca.menu; L = L.map(([k, s]) => [k.map(q => q === 'J' ? 'OK' : q === 'ESC' ? 'VOLTA' : mp ? { Q: 'ZOOM', L: 'EU', E: 'ANDAR' }[q] || q : q), s]); if (mp) { L = L.map(([k, s]) => [k.length === 4 ? ['DIR'] : k, s]); } }
    if (Input.modo === 'toque') { let X = x; for (const [ks, s] of L) { const l = s === 'VOLTAR' ? 'pause' : s === 'USAR' || s === 'IR' ? 'ok' : 0; if (l) X += Toque.rotulo(h, s, X, y - 7, l) + 6; } return; } V.teclas.call(this, h, L, x, y);
  };
}
/* ---------- voltar da escolha na capa ---------- */
{ const V = { op: Game.opcoes, es: Game.escolhe, passo: Game.passo };
  Game.opcoes = function () { const L = V.op.call(this); return this.state === 'capa' && this.porOnde ? [...L, 'VOLTAR'] : L; };
  Game.escolhe = function (s) { if (s === 'VOLTAR' && this.state === 'capa') { Sound.play('menu'); this.porOnde = this.apaga = 0; this.menu = 0; return; } V.es.call(this, s); if (this.state === 'jogo') Toque.tela(); };
  Game.passo = function () { V.passo.call(this); if (this.state === 'capa' && Input.press.pause && (this.apaga || this.porOnde)) { Sound.play('menu'); this.apaga = this.porOnde = 0; this.menu = 0; Input.press = {}; } };
}
/* ---------- som: o navegador só deixa tocar depois de um clique ou tecla ---------- */
{ const pt = Game.pinta; Game.pinta = function () { pt.call(this); const c = Sound.ctx; if (this.state !== 'capa' || Input.modo !== 'pad' || Sound.muted || !c || c.state === 'running') return; const h = this.h; h.setTransform(this.k, 0, 0, this.k, 0, 0); Font.draw(h, 'CLIQUE NA TELA OU APERTE UMA TECLA PARA LIGAR O SOM', VW / 2, 6, '#ffd45e', { align: 'c' }); }; }
Pad.aplica();
