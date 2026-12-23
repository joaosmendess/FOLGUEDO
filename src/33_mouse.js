/* =====================================================================
   MÓDULO 33 — COMANDOS: mouse, teclas perto do WASD e cursor próprio
   ===================================================================== */
Object.assign(Input.map, {
  Mouse0: 'fire', Mouse0F: 'sword', Mouse2: 'guard', Space: 'jump', KeyQ: 'nade', KeyL: 'nade', KeyR: 'heal', KeyF: 'heal', KeyE: 'use', KeyC: 'swap', ShiftLeft: 'forte', ShiftRight: 'forte',
  Digit1: 'a1', Digit2: 'a2', Digit3: 'a3', Digit4: 'a4', Digit5: 'a5', Digit6: 'a6'
});
/** Com o que a pessoa está jogando: 'rato' (mouse e WASD), 'teclas' (só teclado) ou 'pad' */
Input.modo = 'rato';
const Comando = {
  nomes: { rato: { J: 'CLIQUE', U: 'SHIFT + CLIQUE', I: 'ESPAÇO', H: 'BOTÃO DIREITO', L: 'Q', Q: 'RODINHA', F: 'R' }, teclas: { Q: 'C', I: 'I' }, pad: { J: 'X', U: 'RT', I: 'LB', H: 'LT', L: 'B', Q: 'R3', F: 'RB', E: 'Y' } },
  nome(k) { return this.nomes[Input.modo][k] || k; },
  /** No mouse, o golpe pesado são dois sinais: shift e clique */
  sinais(ks) { if (Input.modo !== 'rato') return ks; const R = []; let sh = 0; for (const k of ks) { if (k === 'U') { if (!sh) R.push('^'); sh = 1; R.push('J'); } else { sh = 0; R.push(k); } } return R; },
  /** Desenha um sinal e devolve a largura. cheia: escreve SHIFT e ESPAÇO por extenso */
  desenha(h, x, y, s, on, cheia, so) {
    const m = Input.modo, d = on ? 1 : 0, im = n => { if (!so) Arte.tk(h, n, x - 2, y - 2 + d); return 15; }, cap = (t, cor = '#2b1626') => { const w = Math.max(15, Font.width(t) + 9); if (!so) { Arte.cap(h, on, x - 2, y - 2 + d, w); Font.draw(h, t, x - 2 + Math.floor((w + 1 - Font.width(t)) / 2), y + 2 + d, cor, { shadow: null }); } return w; };
    const risco = L => { if (!so) { Arte.cap(h, on, x - 2, y - 2 + d, 15); h.fillStyle = '#2b1626'; L.forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') h.fillRect(x + 2 + i, y + 2 + d + j, 1, 1); })); } return 15; };
    if (m === 'pad' && NOPAD[s]) return im(NOPAD[s]);
    if (m === 'rato') { if (s === 'J') return im('ratoE'); if (s === 'H') return im('ratoD'); if (s === 'Q') return im('roda'); if (s === '*') return im('ratoE'); if (s === 'U') { const w = this.desenha(h, x, y, '^', on, cheia, so); return w + this.desenha(h, x + w, y, 'J', on, 0, so); } if (s === '^') return cheia ? cap('SHIFT') : risco(['...#...', '..#.#..', '.#...#.', '###.###', '..#.#..', '..###..']); if (s === 'I' && this.nomes.rato.I === 'ESPAÇO') return cheia ? cap('ESPAÇO') : risco(['.......', '.......', '.......', '#.....#', '#.....#', '#######']); if (s === 'ESC') return im('ratoD'); }
    return cap(this.nomes[m][s] || s);
  }
};
Livro.tecla = function (h, x, y, s, on, cheia) { if (s === '+' || s === '...') { Font.draw(h, s, x + 1, y + 3, COR.tinta, { shadow: null }); return s.length * 6 + 3; } return Comando.desenha(h, x, y, s, on, cheia); };
/* ---------- cursor ---------- */
const Cursor = {
  im: null, url: {}, est: '', bate: 0,
  liga() { const i = new Image(); i.onload = () => { this.im = i; }; i.src = 'data:image/png;base64,' + CURSOR_IM.im; },
  /** Um desenho por tamanho de tela; quem mostra é o navegador, então não atrasa nada em relação à mão */
  css(n) {
    const d = devicePixelRatio || 1, e = /ponta|toca/.test(n) ? (Game.k < 3 ? 1 : Game.k < 6 ? 2 : Game.k < 9 ? 3 : 4) : Game.k < 4 ? 1 : Game.k < 7 ? 2 : Game.k < 10 ? 3 : 4, k = n + e + ':' + d; if (this.url[k]) return this.url[k]; const L = CURSOR_IM.l, c = document.createElement('canvas'); c.width = c.height = L * e; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(this.im, CURSOR_IM.n.indexOf(n) * L, 0, L, L, 0, 0, L * e, L * e);
    const u = c.toDataURL(), ponta = /ponta|toca/.test(n), q = (ponta ? 1.5 : CURSOR_IM.c + .5) * e / d | 0, f = ponta ? 'default' : 'crosshair'; return this.url[k] = [`url("${u}") ${Math.min(q * d, L * e - 1) | 0} ${Math.min(q * d, L * e - 1) | 0}, ${f}`, `image-set(url("${u}") ${d}x) ${q} ${q}, ${f}`];
  },
  estado() {
    const G = Game, W = Praca; if (G.state === 'carga') return 'ponta'; if (Input.modo === 'toque') return ''; if (G.state !== 'jogo' || (W.menu && !W.dlg)) { if (Input.modo === 'pad') return ''; const x = G.rx * VW, y = G.ry * VH; return (G.hits || []).some(q => inBox(x, y, q)) ? 'toca' : 'ponta'; }
    if (Input.modo !== 'rato') return ''; if (W.dlg || W.cartaz || W.mapa) return 'ponta'; const f = this.bate > 0 ? '1' : '', x = G.rx * LW, y = G.ry * LH;
    if (W.ocos.some(e => { if (e.morto || e.some > .5) return false; const p = Cena3.tela([e.x, e.y + .85 * e.f.S, e.z]); return Math.abs(p[0] - x) < 15 * e.f.S && Math.abs(p[1] - y) < 27 * e.f.S; })) return 'alvo' + f;
    return (W.p.brilho >= W.custo() && !W.p.pand ? 'magia' : 'mira') + f;
  },
  passo() {
    if (this.bate > 0) this.bate--; if (!this.im || !Game.pp) return; const n = this.estado(), k = n + Game.k; if (k === this.est) return; this.est = k; const s = Game.pp.style; if (!n) { s.cursor = 'none'; return; } const [a, b] = this.css(n); s.cursor = a; if ((devicePixelRatio || 1) !== 1) s.cursor = b;
  }
};
Cursor.liga();
/* ---------- mouse ---------- */
const Rato = {
  liga(pp) {
    const pos = e => { const r = pp.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, a = Game.rx === undefined ? 1 : Math.hypot((x - Game.rx) * r.width, (y - Game.ry) * r.height); Game.rx = x; Game.ry = y; if (a > 2) { Game.ratoT = Game.t; if (/touch|pen/.test(e.pointerType)) Input.modo = 'toque'; else if (Input.modo === 'pad') { if ((Game.rAc = (Game.rAc || 0) + a) > 40) { Input.modo = 'rato'; Game.rAc = 0; } } else if (Input.modo === 'toque' || a > 10) Input.modo = 'rato'; } }, sobre = () => (Game.hits || []).find(q => inBox(Game.rx * VW, Game.ry * VH, q)), noMenu = () => Game.state === 'jogo' && Praca.menu && !Praca.dlg;
    pp.addEventListener('pointermove', e => {
      pos(e); if (noMenu()) { const q = sobre(), M = Praca.menu; if (q && !q.l && M.k !== 'armas' && M.i !== q.i) { M.i = q.i; M.mexe = 12; Sound.play('menu'); } return; }
      if (Game.state !== 'jogo') { const q = sobre(); if (q && Game.menu !== q.i) { Game.menu = q.i; Sound.play('menu'); } }
    });
    pp.addEventListener('pointerdown', e => {
      const dedo = /touch|pen/.test(e.pointerType); Sound.unlock(); pos(e); Input.modo = dedo ? 'toque' : 'rato'; Cursor.bate = 8; try { pp.setPointerCapture(e.pointerId); } catch (x) { } const b = e.button, L = Input.latch;
      if (noMenu()) { const M = Praca.menu, q = sobre(); if (b === 2) { L.pause = true; return; } if (b || !q) return; if (q.l) { L[q.l] = true; return; } if (dedo && /forte|viajar/.test(M.k) && (M.k === 'forte' || M.i !== q.i)) { if (M.i !== q.i) { M.i = q.i; M.mexe = 12; Sound.play('menu'); } return; } if (M.k === 'armas') { if (q.g) { M.g = q.i; M.alvo = 'golpe'; } else if (M.i === q.i) { L.ok = true; return; } else { M.i = q.i; M.alvo = 'arma'; } Game.clickM = q.i; } else { M.i = q.i; Game.clickM = q.i; } return; }
      if (Game.state !== 'jogo') { const q = sobre(); if (b === 2) { if (Game.state !== 'capa') L.pause = true; } else if (!b && q) { Game.menu = q.i; Game.click = q.i; } else if (!b && Game.state === 'ajuda') Game.click = 0; return; }
      if (dedo && !Praca.mapa) { if (Praca.dlg || Praca.cartaz || Cine.on) L.ok = true; return; } if (Praca.mapa && b === 2) { L.map = true; return; } if (b === 0) { const c = e.shiftKey || Input.keys.ShiftLeft || Input.keys.ShiftRight ? 'Mouse0F' : 'Mouse0'; Input.keys[c] = true; L[Input.map[c]] = true; } if (b === 2) { Input.keys.Mouse2 = true; L.guard = true; } if (b === 1) { e.preventDefault(); L.swap = true; }
    });
    const solta = e => { if (e.type === 'pointercancel' || e.button === 0) { delete Input.keys.Mouse0; delete Input.keys.Mouse0F; } if (e.type === 'pointercancel' || e.button === 2) delete Input.keys.Mouse2; }; pp.addEventListener('pointerup', solta); pp.addEventListener('pointercancel', solta);
    pp.addEventListener('contextmenu', e => e.preventDefault()); addEventListener('contextmenu', e => e.preventDefault());
    let ja = 0; pp.addEventListener('wheel', e => { e.preventDefault(); const t = performance.now(); if (Math.abs(e.deltaY) < 4 || t - ja < 130) return; ja = t; const d = e.deltaY > 0, L = Input.latch; if (Input.modo === 'pad') Input.modo = 'rato'; if (Game.state === 'jogo' && Praca.mapa) { Input.modo = 'rato'; return Mapa.aproxima(d ? -1 : 1); } if (Game.state !== 'jogo') L[d ? 'down' : 'up'] = true; else if (noMenu()) L[d ? 'right' : 'left'] = true; else if (!Praca.dlg) L[d ? 'swap' : 'volta'] = true; }, { passive: false });
  }
};
/** Marca no chão que mostra para onde o golpe vai */
const Rumo = { a: 0, k: 0, pinta(S) { const W = Praca, p = W.p, on = Input.modo === 'rato' && Game.rx !== undefined && Game.state === 'jogo' && !W.dlg && !W.menu && !W.cartaz && p.act !== 'morto' && (W.lutando || W.tensao || Game.t - (Game.ratoU || -999) < 150); this.k = lerp(this.k, on ? 1 : 0, .15); if (this.k < .05 || !W.mira) return; const g = Math.atan2(W.mira[0] - p.x, W.mira[1] - p.z), s = Math.sin(g), c = Math.cos(g), y = (p.y || 0) + .03, P = (f, l) => [p.x + s * f + c * l, y, p.z + c * f - s * l], r = .78 + .06 * Math.sin(W.t * 5), k = this.k; for (const l of [-1, 1]) S.quad(P(r + .26 * k, 0), P(r + .15 * k, 0), P(r - .06, l * .2 * k), P(r + .02, l * .25 * k), T_('riscoO')); } };
